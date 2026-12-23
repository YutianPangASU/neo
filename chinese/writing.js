"use strict";
// The reader and the Writing page use the same question sets. The book lists
// preserve repeated readings. Within a lesson a character only needs one tile.
const distinct=s=>[...new Set(s)].join('');
function lessonSets(b,i){
 const x=b.items[i],row=practice[b.key][i];
 const write=x.title==='写字表'?b.write:row.write||'';
 const recognize=x.title==='识字表'?b.recognize:row.recognize||'';
 const targets=distinct(write+recognize);
 const py={...row.py};
 if(row.readings){
  [...(write+recognize)].forEach((c,j)=>(py[c]??=[]).push(row.readings[j]))
 }
 const syllables=x.py.split(' ');
 if(syllables.length===x.word[0].length){
  [...x.word[0]].forEach((c,j)=>py[c]??=[syllables[j]])
 }
 return {write,recognize,targets,all:distinct(targets+x.word[0]+row.text),py}
}
function bookCharacters(b){
 return distinct(b.write+(b.recognize||'')+b.items.map((x,i)=>x.word[0]+practice[b.key][i].text).join(''))
}

let bank='lesson',pen=null,writer=null;
const ink=Object.create(null);
const writerHost=document.createElement('div');
// Keep the lesson character lists off the bookshelf and reading path.
let practiceLoad;
function loadPractice(container,resume){
 const status=document.createElement('div');
 status.setAttribute('role','status');
 status.innerHTML=pair('正在加载练字题…','Loading writing questions…');
 container.replaceChildren(status);
 practiceLoad??=new Promise((resolve,reject)=>{
  const script=document.createElement('script');
  script.src='practice.js';
  script.onload=()=>typeof practice==='object'?resolve():reject();
  script.onerror=reject;
  document.head.append(script)
 });
 practiceLoad.then(()=>{
  if(status.isConnected)resume()
 },()=>{
  practiceLoad=null;
  if(!status.isConnected)return;
  status.innerHTML=btn('retryPractice','重新加载练字题','Retry writing questions','','outline');
  status.querySelector('button').onclick=resume
 })
}
function selectBook(index){
 return `<select aria-label="选择课本 · Select book" id="choose">${books.map((b,i)=>`<option value="${i}" ${index===i?'selected':''}>${label(b).join(' · ')}</option>`).join('')}</select>`
}
function writing(index=record(state.current).index){
 if(typeof practice==='undefined')return loadPractice(main,()=>writing(index));
 B=state.current;book=books[B];L=index;lesson=book.items[L];
 if(bank==='recognize'&&!book.recognize)bank='write';
 const tabs=[['lesson','分课','Lessons'],['write','写字表','Writing list'],['recognize','识字表','Reading list'],['all','全册','Whole book'],['focus','课内词','Study words']];
 main.innerHTML=`<div class="page-title"><h1>${pair('汉字练习','Writing practice')}</h1>${selectBook(B)}</div>
 <div class="tabs banks">${tabs.filter(([id])=>id!=='recognize'||book.recognize).map(([id,zh,en])=>
  btn('bank:'+id,zh,en,'',id===bank?'chosen':'',`aria-pressed="${id===bank}"`)).join('')}</div>
 ${bank==='lesson'?`<div class="lessonpicker"><select id="chooseLesson" aria-label="选择课文 · Select lesson">
 ${book.items.map((x,i)=>`<option value="${i}" ${L===i?'selected':''}>${x.num?x.num+' ':''}${x.title} · ${x.en}</option>`).join('')}</select><div id="scope"></div></div>`:''}
 ${bank==='all'?`<form id="findLetter"><input required type="search" aria-label="查找汉字 · Find a character" placeholder="输入一个汉字 · Enter a character">
 ${btn('findLetter','查找','Find','search','outline','type="submit"')}</form>`:''}
 <div class="writing"><div class="workbench"></div><div class="listwrap"></div></div>`;
 if(bank==='all')$('#findLetter').onsubmit=e=>{
  e.preventDefault();
  const input=$('#findLetter input'),index=pen.chars.indexOf(input.value.trim());
  if(index<0||input.value.trim().length!==1)return toast('请输入本册中的一个汉字。','Enter one character from this book.');
  input.value='';input.blur();showQuestion(index);
  $('.writingbox').scrollIntoView({block:'nearest'})
 };
 if(bank==='focus'){
  const words=new Set();
  $('.listwrap').innerHTML='<div class="wordlist">'+book.items.map((x,i)=>{
   const word=x.word[0];
   if(words.has(word))return '';
   words.add(word);
   return btn('word:'+i,...x.word,'',(record(B).written.includes(word)?'complete ':'')+(lesson.word[0]===word?'chosen':''))
  }).join('')+'</div>';
 }
 beginWriting()
}
function beginWriting(expanded=false,index=0){
 if(typeof practice==='undefined')return loadPractice($('#lessonWriting'),()=>beginWriting(expanded,index));
 const inReader=section==='read',source=inReader?'lesson':bank;
 const sets=lessonSets(book,L);
 let chars,readings;
 if(source==='lesson')chars=expanded||!sets.targets?sets.all:sets.targets;
 else if(source==='focus')chars=lesson.word[0];
 else if(source==='all')chars=bookCharacters(book);
 else{
  chars=book[source];
  const title=source==='write'?'写字表':'识字表';
  readings=practice[book.key][book.items.findIndex(x=>x.title===title)].readings
 }
 pen={source,sets,chars,readings,index,expanded,entry:inReader?lesson:null};
 const scope=source==='lesson'&&sets.targets&&sets.all!==sets.targets?
  `<div class="scopes">${btn('scope:targets','本课生字 · '+sets.targets.length,'Lesson targets','','',`aria-pressed="${!expanded}"`)}
   ${btn('scope:all','全部汉字 · '+sets.all.length,'All characters','','',`aria-pressed="${expanded}"`)}</div>`:'';
 const done=new Set(record(B).written);
 const tiles=`<div class="wordlist bank ${inReader?'characters':''}">${[...chars].map((ch,i)=>
  `<button data-do="letter:${i}" class="${done.has(ch)?'complete':''}">${ch}</button>`).join('')}</div>`;
 const card='<div class="writingbox"></div>';
 if(inReader){
  $('#lessonWriting').innerHTML=scope+tiles+card;
 }else{
  if($('#scope'))$('#scope').innerHTML=scope;
  $('.workbench').innerHTML=(source==='focus'?wordBlock():'')+card+(source==='focus'?tiles:'');
  if(source!=='focus')$('.listwrap').innerHTML='<div id="penProgress"></div>'+tiles;
 }
 showQuestion(index)
}
function penProgress(){
 const done=new Set(record(B).written);
 const count=[...pen.chars].filter(ch=>done.has(ch)).length;
 const n=pen.chars.length;
 $('#penProgress').innerHTML=meter(count,n)+pair(`已练 ${count} / ${n} 字`,`${count} of ${n} practiced`)
}
function showQuestion(index){
 writer?.cancelQuiz();
 const {chars,sets,source,readings}=pen;
 pen.index=index;
 const ch=chars[index];
 const local=source==='lesson'||source==='focus';
 const py=readings?[readings[index]]:local&&sets.py[ch]||sounds[ch];
 const list=$('.wordlist.bank');
 list.classList.remove('concealed');
 list.querySelector('.chosen')?.classList.remove('chosen');
 const tile=list.children[index];
 tile.classList.add('chosen');
 // Keep the selection visible without moving the reader or the writing pad.
 const dy=tile.getBoundingClientRect().top-list.getBoundingClientRect().top;
 if(dy<0||dy+tile.offsetHeight>list.clientHeight)list.scrollTop+=dy-(list.clientHeight-tile.offsetHeight)/2;
 const tag=source==='lesson'&&sets.write.includes(ch)?['会写字','Writing list']:
  source==='lesson'&&sets.recognize.includes(ch)?['会认字','Reading list']:['请写','Write'];
 $('.writingbox').innerHTML=`<div class="bankhead">
  ${btn('letter:'+(index-1),'上一题','Previous','','flat',index?'':'disabled')}
  <strong>${index+1} / ${chars.length}</strong>
  ${btn('letter:'+(index+1),'下一题','Next','','flat',index===chars.length-1?'disabled':'')}</div>
  <div class="penprompt">${pair(...tag)}<b>${ch}</b>${pair(py.join(' · '),py.length>1?'Possible readings':'Pinyin')}</div>
  <div id="grid"></div><div class="penctrl"></div>
  <div id="feedback" aria-live="polite"></div>
  ${pen.entry||source==='focus'?'<div id="penProgress"></div>':''}`;
 penProgress();
 loadQuestion(ch,$('#grid'))
}
async function loadQuestion(ch,grid){
 // The public site serves one stroke model per character.
 if('嗛姞弶挓晞曈浥焜玠珹璟籰翃鹐'.includes(ch))return freehand(grid,ch);
 if(!ink[ch]){
  $('#feedback').innerHTML=pair('正在加载笔画…','Loading strokes…');
  try{
   const response=await fetch('ink/'+ch.codePointAt(0).toString(16)+'.json');
   if(response.ok)ink[ch]=await response.json()
  }catch{ /* Students can still copy the model offline. */ }
  if(!grid.isConnected)return;
  if(!ink[ch])return freehand(grid,ch)
 }
 grid.append(writerHost);
 if(writer)await writer.setCharacter(ch);
 else{
  writer=HanziWriter.create(writerHost,ch,{charDataLoader:(c,resolve)=>resolve(ink[c]),
   width:210,height:210,padding:14,strokeColor:'#193e39',drawingColor:'#097763',highlightColor:'#e75e36',
   outlineColor:'#cbded2',delayBetweenStrokes:240,strokeAnimationSpeed:.9,showCharacter:false,showOutline:true});
  await writer.getCharacterData()
 }
 if(!grid.isConnected)return;
 $('.penctrl').innerHTML=btn('demo','看笔顺','Strokes','','outline')+btn('trace','跟着写','Trace','','outline')+btn('memory','默写','Recall','','primary');
 trace(false)
}
function conceal(on){
 $('.wordlist.bank').classList.toggle('concealed',on);
 $('.writingbox').classList.toggle('recalling',on);
 $('.penprompt b').textContent=on?'？':pen.chars[pen.index]
}
function demo(){
 writer.cancelQuiz();conceal(false);
 writer.showOutline({duration:0});writer.animateCharacter();
 $('#feedback').innerHTML=pair('看完笔顺，选跟着写或默写。','Watch, then choose Trace or Recall.')
}
function trace(memory){
 const feedback=$('#feedback');
 conceal(memory);
 if(memory)writer.hideOutline({duration:0});else writer.showOutline({duration:0});
 feedback.innerHTML=memory?pair('凭记忆写出刚才的字。','Write the character from memory.'):pair('沿灰色笔画写，或选默写。','Trace the strokes or try Recall.');
 writer.quiz({showHintAfterMisses:2,onMistake:()=>{
  if(feedback.isConnected)feedback.innerHTML=pair('注意笔顺，再试一次。','Check the stroke order and try again.')
 },onComplete:()=>{
  if(feedback.isConnected)completeQuestion()
 }})
}
function completeQuestion(){
 conceal(false);
 const {index,chars,source}=pen,ch=chars[index],r=record(B);
 if(!r.written.includes(ch))r.written.push(ch);
 const list=$('.wordlist.bank');
 for(let i=chars.indexOf(ch);i!==-1;i=chars.indexOf(ch,i+1))list.children[i].classList.add('complete');
 if(source==='focus'){
  r.traces??={};r.traces[B+'-'+L+'-'+index]=true;
  if([...chars].every((_,i)=>r.traces[B+'-'+L+'-'+i])){
   if(!r.written.includes(chars))r.written.push(chars);
   $('.listwrap .chosen').classList.add('complete')
  }
 }
 save();penProgress();
 const done=new Set(r.written);
 let next=index+1;
 while(next<index+chars.length&&done.has(chars[next%chars.length]))next++;
 $('#feedback').innerHTML=next===index+chars.length?pair('这组字都练过了！','You’ve practiced the whole set!'):
  pair('写得好！','Well done!')+btn('letter:'+next%chars.length,'继续练习','Next unpracticed','','flat');
 talk(['完成了！','Well done!'])
}

// A few rare characters in the body text have no Hanzi Writer stroke data.
// Offer a drawing surface and explicit self-assessment instead of grading them.
function freehand(grid,ch){
 const canvas=document.createElement('canvas');
 canvas.width=canvas.height=420;
 grid.append(canvas);
 const ctx=canvas.getContext('2d');
 ctx.lineWidth=10;ctx.lineCap='round';ctx.strokeStyle='#096c59';
 $('.penctrl').innerHTML=btn('clearInk','重写','Clear','','outline')+btn('checkInk','我写好了','Self-check','','primary','disabled');
 const check=$('[data-do="checkInk"]');
 $('#feedback').innerHTML=pair('照着上面的字写，写完自己核对。','Copy the model and check your own work.');
 let drawing=false;
 canvas.onpointerdown=e=>{
  canvas.setPointerCapture(e.pointerId);
  drawing=true;ctx.beginPath();ctx.moveTo(e.offsetX*2,e.offsetY*2)
 };
 canvas.onpointermove=e=>{
  if(!drawing)return;
  ctx.lineTo(e.offsetX*2,e.offsetY*2);ctx.stroke();check.disabled=false
 };
 canvas.onlostpointercapture=()=>{drawing=false};
 $('[data-do="clearInk"]').onclick=()=>{
  ctx.clearRect(0,0,420,420);check.disabled=true;
  $('#feedback').innerHTML=pair('照着上面的字写，写完自己核对。','Copy the model and check your own work.')
 }
 check.onclick=()=>{
  check.disabled=true;
  $('#feedback').innerHTML=pair('和“'+ch+'”一样吗？','Does it match the model?')+btn('matchInk','写对了','It matches','','flat');
  $('[data-do="matchInk"]').onclick=completeQuestion
 }
}
