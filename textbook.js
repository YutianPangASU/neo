'use strict';
// The pinned textbook host accepts Range but doesn't expose Accept-Ranges
// to cross-origin JavaScript. Supply PDF.js with the known sizes instead.
class Textbook {
 constructor(url,bytes,parts=1){
  this.url=url;
  this.bytes=bytes;
  this.controller=new AbortController();
  // ChinaTextbook splits large books at 35 MiB. PDF.js sees a single file.
  const size=parts===1?bytes:35*1024*1024;
  this.files=Array.from({length:parts},(_,i)=>({
   url:parts===1?url:url+'.'+(i+1),offset:i*size,size:Math.min(size,bytes-i*size)
  }));
 }
 close(){
  clearTimeout(this.next);
  this.controller.abort();
  this.task?.destroy().catch(()=>{});
 }
 fetch(file,headers){
  return fetch(file.url,{headers,signal:this.controller.signal,referrerPolicy:'no-referrer'})
 }
 // Keep the complete file only for a download or a server without range support.
 full(file,response){
  return file.blob??=(async()=>{
   const r=response||await this.fetch(file);
   if(r.status!==200)throw Error('Book request failed '+r.status);
   const blob=await r.blob();
   if(blob.size!==file.size)throw Error('Incomplete textbook');
   return blob
  })().catch(e=>{file.blob=null;throw e})
 }
 async download(){
  const files=await Promise.all(this.files.map(file=>this.full(file)));
  const blob=new Blob(files,{type:'application/pdf'});
  if(blob.size!==this.bytes||await blob.slice(0,5).text()!=='%PDF-')throw Error('Invalid PDF');
  return blob
 }
 async slice(file,start,end){
  if(!file.blob){
   let r;
   try{
    r=await this.fetch(file,{Range:`bytes=${start}-${end-1}`});
    if(r.status===206){
     const data=await r.arrayBuffer();
     if(data.byteLength===end-start)return data
    }
   }catch(e){
    if(this.controller.signal.aborted)throw e;
    // Some networks reject requests with Range. Retry as a normal GET.
   }
   // Reuse the response when a proxy ignores Range.
   if(r?.status===200)await this.full(file,r)
  }
  return (await this.full(file)).slice(start,end).arrayBuffer()
 }
 async read(begin,end){
  const files=this.files.filter(f=>f.offset<end&&f.offset+f.size>begin);
  const chunks=await Promise.all(files.map(f=>
   this.slice(f,Math.max(0,begin-f.offset),Math.min(end-f.offset,f.size))));
  const data=new Uint8Array(chunks.length===1?chunks[0]:await new Blob(chunks).arrayBuffer());
  if(data.length!==end-begin||begin===0&&String.fromCharCode(...data.subarray(0,5))!=='%PDF-')
   throw Error('Invalid textbook data');
  return data
 }
 async open(){
  const base=new URL('./pdf/',document.baseURI).href,chunk=65536;
  const [pdf,first]=await Promise.all([
   import(base+'legacy/build/pdf.min.mjs'),this.read(0,chunk)
  ]);
  this.controller.signal.throwIfAborted();
  pdf.GlobalWorkerOptions.workerSrc=base+'legacy/build/pdf.worker.min.mjs';
  const book=this;
  class Pages extends pdf.PDFDataRangeTransport{
   async requestDataRange(begin,end){
    try{
     const data=await book.read(begin,end);
     if(!book.controller.signal.aborted)this.onDataRange(begin,data)
    }catch(e){book.fail(e)}
   }
  }
  this.task=pdf.getDocument({
   range:new Pages(this.bytes,first),rangeChunkSize:chunk,disableStream:true,disableAutoFetch:true,
   isEvalSupported:false,cMapUrl:base+'cmaps/',cMapPacked:true,
   standardFontDataUrl:base+'standard_fonts/',wasmUrl:base+'wasm/'
  });
  return this.task.promise
 }
 draw(canvas,page,scale){
  clearTimeout(this.next);
  // Range transports have no error callback. Reject the pending draw so the
  // reader can show its retry button even if a later page request fails.
  this.failed??=new Promise((_,reject)=>{this.fail=reject});
  this.document??=this.open();
  return Promise.race([this.paint(canvas,page,scale),this.failed])
 }
 async paint(canvas,page,scale){
  const doc=await this.document;
  if(!canvas.isConnected)return;
  const leaf=await doc.getPage(page);
  if(!canvas.isConnected)return;
  const viewport=leaf.getViewport({scale:scale(leaf)});
  canvas.width=viewport.width;canvas.height=viewport.height;
  await leaf.render({canvasContext:canvas.getContext('2d'),viewport}).promise;
  // Only look one page ahead, after the reader has stopped flipping pages.
  // Skip previews, hidden tabs and metered connections with Data Saver on.
  const network=navigator.connection;
  if(page===doc.numPages||network?.saveData||network?.effectiveType?.includes('2g')||
     !canvas.isConnected||!canvas.closest('.reader'))return;
  this.next=setTimeout(async()=>{
   if(document.hidden||!canvas.isConnected||this.controller.signal.aborted)return;
   try{
    const next=await doc.getPage(page+1);
    await next.getOperatorList();
    next.cleanup()
   }catch{ /* A book switch can cancel this optional read. */ }
  },1800)
 }
}
