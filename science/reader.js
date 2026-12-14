// Home Edition uses the local PDFs. Pages reads the same pinned edition from ChinaTextbook.
const hosted=['yutianpang.com','www.yutianpang.com','yutianpangasu.github.io'].includes(location.hostname);
const upstream='https://raw.githubusercontent.com/TapXWorld/ChinaTextbook/e2b3f62213c77bb8c33c5be355f97625ea1b8b61/';
function source(b){
 return hosted?upstream+encodeURI('小学/科学/人教鄂教版/'+b.file):'books/'+b.id+'.pdf'
}
// Keep one full book in memory, so page turns and downloads share a single fetch.
let currentPDF,renderId=0,scale=1;
function loadBook(b){
 if(currentPDF?.id===b.id)return currentPDF;
 const old=currentPDF;
 const handle={id:b.id,abort:new AbortController()};
 currentPDF=handle;
 if(old){
  old.abort.abort();
  old.task?.destroy().catch(()=>{});
 }
 handle.blob=(async()=>{
  const n=hosted?b.parts:1;
  const chunks=await Promise.all(Array.from({length:n},async(_,i)=>{
   const url=source(b)+(n>1?'.'+(i+1):'');
   const r=await fetch(url,{signal:handle.abort.signal,referrerPolicy:'no-referrer'});
   if(!r.ok)throw Error('Book request failed '+r.status);
   return r.blob()
  }));
  const blob=new Blob(chunks,{type:'application/pdf'});
  if(blob.size!==b.bytes||await blob.slice(0,5).text()!=='%PDF-')throw Error('Incomplete PDF');
  return blob
 })();
 handle.blob.catch(()=>{if(currentPDF===handle)currentPDF=null});
 return handle
}
async function downloadBook(b,button){
 button.disabled=true;
 try{
  const blob=await loadBook(b).blob;
  const link=document.createElement('a');
  link.href=URL.createObjectURL(blob);link.download=b.file;
  document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(link.href),60000)
 }catch(e){if(e.name!=='AbortError')toast(['下载未完成，请重试。','Download failed. Please retry.'])}
 finally{button.disabled=false}
}
async function drawPage(b,p){
 const id=++renderId,area=$('.page'),canvas=$('#paper');
 const handle=loadBook(b);
 try{
  if(!handle.doc)handle.doc=(async()=>{
   const [pdf,file]=await Promise.all([import('./pdf/legacy/build/pdf.min.mjs'),handle.blob]);
   const base=new URL('pdf/',document.baseURI).href;
   pdf.GlobalWorkerOptions.workerSrc=base+'legacy/build/pdf.worker.min.mjs';
   const data=new Uint8Array(await file.arrayBuffer());
   if(handle!==currentPDF)throw Error('Changed book');
   handle.task=pdf.getDocument({data,isEvalSupported:false,wasmUrl:base+'wasm/',cMapUrl:base+'cmaps/',cMapPacked:true,standardFontDataUrl:base+'standard_fonts/'});
   return handle.task.promise
  })();
  const doc=await handle.doc;
  if(id!==renderId||!canvas.isConnected)return;
  const leaf=await doc.getPage(p);
  if(id!==renderId||!canvas.isConnected)return;
  const viewport=leaf.getViewport({scale:1500/leaf.getViewport({scale:1}).width});
  canvas.width=viewport.width;canvas.height=viewport.height;
  await leaf.render({canvasContext:canvas.getContext('2d'),viewport}).promise;
  if(id!==renderId||!canvas.isConnected)return;
  area.classList.add('ready');canvas.dataset.page=p;
 }catch(e){
  if(id!==renderId||!canvas.isConnected)return;
  handle.doc=null;
  area.innerHTML='<div class="empty">'+bi(['课本暂时无法打开，仍可继续学习。','The book is unavailable. You can still use the lesson.'])+(area.tagName==='BUTTON'?bi(['点此重试','Tap to retry']):btn('retry','重新加载','Try again','back'))+'</div>'
 }
}
function textbook(b,p){
 const printed=p-b.offset;
 const tag=printed>=1&&p<b.count?['第 '+printed+' 页','Page '+printed]:['原书第 '+p+' 页','PDF page '+p];
 return '<div class="reader"><div class="tools">'+
  btn('page:-1','上一页','Previous','left','flat',p===1?'disabled':'')+
  btn('jump',...tag,'','soft')+btn('page:1','下一页','Next','next','flat',p===b.count?'disabled':'')+
  '<div class="spacer"></div>'+round('smaller','minus','缩小 · Zoom out')+'<b id="zoom">'+Math.round(scale*100)+'%</b>'+round('larger','plus','放大 · Zoom in')+'</div>'+
  '<div class="page"><div class="empty"><div class="spinner"></div>'+bi(['正在翻书…','Opening textbook… '+Math.round(b.bytes/1e6)+' MB'])+'</div><canvas id="paper" style="width:'+scale*100+'%" aria-label="'+b.zh+' PDF '+p+'"></canvas></div>'+
  '<div class="tools">'+btn('page:-1','上一页','Previous','left','flat',p===1?'disabled':'')+btn('jump','PDF '+p+' / '+b.count,'Go to page','','flat')+btn('page:1','下一页','Next','next','flat',p===b.count?'disabled':'')+'</div></div>'
}
