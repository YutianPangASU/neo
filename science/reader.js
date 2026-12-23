// Home Edition uses the local PDFs. Pages reads the same pinned edition from ChinaTextbook.
const hosted=['yutianpang.com','www.yutianpang.com','yutianpangasu.github.io'].includes(location.hostname);
const upstream='https://raw.githubusercontent.com/TapXWorld/ChinaTextbook/e2b3f62213c77bb8c33c5be355f97625ea1b8b61/';
function source(b){
 return hosted?upstream+encodeURI('小学/科学/人教鄂教版/'+b.file):'books/'+b.id+'.pdf'
}
let currentPDF,renderId=0,scale=1;
function loadBook(b){
 const url=source(b);
 if(currentPDF?.url!==url){
  currentPDF?.close();
  currentPDF=new Textbook(url,b.bytes,hosted?b.parts:1)
 }
 return currentPDF
}
async function downloadBook(b,button){
 button.disabled=true;
 try{
  const blob=await loadBook(b).download();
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
  await handle.draw(canvas,p,leaf=>1500/leaf.getViewport({scale:1}).width);
  if(id!==renderId||!canvas.isConnected)return;
  area.classList.add('ready');canvas.dataset.page=p;
 }catch(e){
  if(id!==renderId||!canvas.isConnected)return;
  handle.close();currentPDF=null;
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
  '<div class="page"><div class="empty"><div class="spinner"></div>'+bi(['正在翻书…','Opening page…'])+'</div><canvas id="paper" style="width:'+scale*100+'%" aria-label="'+b.zh+' PDF '+p+'"></canvas></div>'+
  '<div class="tools">'+btn('page:-1','上一页','Previous','left','flat',p===1?'disabled':'')+btn('jump','PDF '+p+' / '+b.count,'Go to page','','flat')+btn('page:1','下一页','Next','next','flat',p===b.count?'disabled':'')+'</div></div>'
}
