// Keep the model explanation beside the text. Recall work is separate
// from the three vocabulary questions and from the reading completion flag.
let recall=null;
function modelCard(){
 const [[zh,en],word]=models[B][L];
 const kind=lesson.type;
 const title=kind==='汉语拼音'?['发音方法','How to pronounce it']:
  kind==='口语交际'?['示范说法','Speaking strategy']:kind==='习作'?['写作示范','Writing strategy']:
  kind==='单元'?['本单元学什么','Unit focus']:kind==='园地'||kind==='附录'?['方法示范','Study strategy']:['老师讲一讲','Read with a teacher'];
 const practice=recall&&!recall.done;
 const body=escapeHTML(zh).replace(escapeHTML(word),practice?'<span class="blank">＿＿</span>':'<mark>'+escapeHTML(word)+'</mark>');
 const completed=record(B).recall?.includes(L);
 return `<section class="guide lessonModel">
 <div>${pair(...title)}<span class="readAloud">${round('hearModel','speaker','听讲解 · Listen')}${btn('pace',state.slow?'慢速':'常速',state.slow?'Slow':'Normal','','pace','aria-pressed="'+!!state.slow+'"')}</span></div>
 ${pair(body,escapeHTML(en))}
 ${practice?`<div class="fillbox">${pair('补全老师的讲解','Fill in the missing words')}
 <div class="choices">${recall.choices.map((x,i)=>`<button data-do="fill:${i}" ${recall.missed.includes(i)?'disabled class="wrong"':''}>${escapeHTML(x)}</button>`).join('')}</div>
 <span role="status">${recall.missed.length?pair('听一遍完整句子，再选一次。','Listen to the whole sentence and try again.') : ''}</span>
 ${btn('readAgain','看完整讲解','Show explanation','','flat')}</div>`:
 `<div class="modelactions">${btn('recall',completed?'再试一次':'遮住关键词',completed?'Try again':'Test my recall','quiz','outline')}${completed?pair('已答对','Correct'):''}</div>`}
 </section>`;
}
function studyAction(act,i,el){
 const [line,key]=models[B][L];
 if(act==='pace'){
  state.slow=!state.slow;save();
 }else if(act==='recall'){
  const pool=shuffle([...new Set(models[B].map(m=>m[1]))].filter(w=>!line[0].includes(w)&&!w.includes(key)));
  recall={choices:shuffle([key,...pool.slice(0,2)]),missed:[]};
 }else if(act==='fill'){
  if(recall.choices[i]===key){
   recall.done=true;
   const done=record(B).recall??=[];
   if(!done.includes(L))done.push(L);
   save();
  }else recall.missed.push(i);
 }else if(act==='readAgain')recall=null;
 if(act!=='hearModel')$('.lessonModel').outerHTML=modelCard();
 if(act==='hearModel'||act==='pace'||act==='fill'){
  if(act!=='fill'&&state.muted){state.muted=false;header();save()}
  talk(line,$('[data-do="hearModel"]'));
 }
}
