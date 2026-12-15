"use strict";
const $=s=>document.querySelector(s), main=$('#main'),modal=$('#dialog');
const glyph={
 book:'M12 6C10 4 5 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-3-1-8-1-10 1v14',
 shelf:'M3 4h4v16H3z M10 4h3v16h-3z M16 5l3-1 4 15-3 1z',
 pen:'M4 16L16.5 3.5a2.8 2.8 0 0 1 4 4L8 20l-6 2z M13 7l4 4M4 16l4 4',
 chart:'M4 20V9M12 20V4M20 20v-7M2 20h20',
 speaker:'M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8M19 5q7 7 0 14',
 mute:'M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6',
 list:'M8 6h13M8 12h13M8 18h13M3 6h.6M3 12h.6M3 18h.6',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0zm-2 5 6 6',
 close:'M6 6l12 12M18 6 6 18',
 check:'M4 12l5 5L20 6',plus:'M5 12h14M12 5v14',minus:'M5 12h14',
 download:'M3 16v5h18v-5M12 3v13m-5-5 5 5 5-5',
 star:'M12 3l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',
 mark:'M6 3h12v18l-6-4-6 4z',
 play:'M6 3v18l15-9z',
 home:'M3 11l9-8 9 8v10h-7v-6h-4v6H3z',
 quiz:'M9 5H4v16h16V5h-5 M9 3h6v4H9zM8 14l3 3 5-6',
 pause:'M8 5v14M16 5v14',
 };
const ico=(name,n=21)=>name?`<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${glyph[name]}"/></svg>`:'';
const pair=(zh,en)=>`<span class="pair"><span>${zh}</span><small lang="en">${en}</small></span>`;
const btn=(action,zh,en,icon='',cls='',attr='')=>`<button class="${cls}" data-do="${action}" ${attr}>${ico(icon)}${pair(zh,en)}</button>`;
const round=(act,i,label,cls='')=>`<button data-do="${act}" class="round ${cls}" title="${label}" aria-label="${label}">${ico(i)}</button>`;
const escapeHTML=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const numerals='零一二三四五六七八九十';
const grade=b=>Number(b.key[0]), first=b=>b.key[1]==='a';
const label=b=>[numerals[grade(b)]+'年级'+(first(b)?'上册':'下册'),'Grade '+grade(b)+' · Book '+(first(b)?1:2)];
const dataKey='neochinese-v1';
let state={saved:{},current:0,muted:false};
try{Object.assign(state,JSON.parse(localStorage.getItem(dataKey)||'{}'));}catch{}
let timer;
function toast(zh,en){
 clearTimeout(timer);$('#status').innerHTML=pair(zh,en);
 timer=setTimeout(()=>$('#status').replaceChildren(),2600)
}
function save(){
 try{localStorage.setItem(dataKey,JSON.stringify(state))}
 catch{toast('进度只能在本次访问中保留','Progress will last only for this session.')}
}
const record=i=>state.saved[i]??={index:0,done:[],seen:[],notes:{},scores:{},marks:[],written:[]};
const total=key=>books.reduce((a,b,i)=>a+record(i)[key].length,0);
let B,L,book,lesson,page,filter=0,zoom=1,section='shelf',tab='learn',quiz=null,writer=null,wordIndex=0;
for(const k in clips)if(k.startsWith('zh'))clips[k]+='?voice=zf006';
const audio=$('#audio');
let turn=0;
function stop(){
 turn++;audio.onended=audio.onerror=null;audio.pause();window.speechSynthesis?.cancel();
 document.querySelectorAll('.speaking').forEach(el=>el.classList.remove('speaking'));
}
function talk([zh,en],el){
 stop();
 if(state.muted)return;
 const token=turn;el?.classList.add('speaking');
 const queue=[['zh',zh],['en',en]];
 function next(){
  if(token!==turn)return;
  audio.onerror=audio.onended=null;
  if(!queue.length){el?.classList.remove('speaking');return}
  const [lang,text]=queue.shift();let used=false;
  const fallback=()=>{
   if(used||token!==turn)return;
   used=true;audio.onerror=audio.onended=null;
   if(!window.speechSynthesis)return next();
   const u=new SpeechSynthesisUtterance(text);
   u.lang=lang==='zh'?'zh-CN':'en-US';u.rate=state.slow?.7:.86;u.onend=u.onerror=next;
   speechSynthesis.speak(u)
  };
  if(!clips[lang+text])return fallback();
  audio.onended=()=>{used=true;next()};audio.onerror=fallback;
  audio.src=clips[lang+text];
  audio.playbackRate=state.slow?.82:1;
  audio.play().catch(e=>{if(e.name!=='AbortError')fallback()})
 }
 next()
}
function header(){
 $('#nav').innerHTML=[['shelf','书架','Bookshelf','book'],['write','练字','Writing','pen'],['progress','进度','Progress','chart']].map(
 ([id,zh,en,ic])=>btn(id,zh,en,ic,section===id||id==='shelf'&&section==='read'?'active':'')).join('');
 $('#sound').innerHTML=btn('sound',state.muted?'静音':'双语朗读',state.muted?'Muted':'Chinese + English',state.muted?'mute':'speaker','sound',`aria-pressed="${!state.muted}"`);
}
const meter=(v,t)=>`<div class="meter"><i style="width:${v*100/t}%"></i></div>`;
function route(path){if(location.hash==='#'+path)render();else location.hash=path}
function openBook(i,j=record(i).index,p=books[i].items[j].page){
 route(`read/${i}/${j}/${p}`)
}
function resume(i){openBook(i,record(i).index,record(i).page)}
function shelf(){
 B=state.current;book=books[B];const rec=record(B);
 L=rec.index;lesson=book.items[L];
 main.innerHTML=`<section class="hero"><div class="hero-in">
 <div class="level">${ico('mark',20)}${pair(...label(book))}</div>
 <h1 class="${lesson.title.length>7?"long":""}">${pair(lesson.title,lesson.en)}</h1>
 <div class="actions">${btn('resume',rec.page?'继续学习':'开始学习',rec.page?'Continue':'Start learning','book','primary')}
 ${btn('contents','课文目录','Contents','list','paper')}</div></div></section>
 <section class="shelfhead"><h2>${pair('我的课本','My textbooks')}</h2>
 <div class="filters">${Array.from({length:7},(_,i)=>btn('grade:'+i,i?numerals[i]+'年级':'全部',i?'Grade '+i:'All','',i===filter?'chosen':'',`aria-pressed="${i===filter}"`)).join('')}</div>
 ${round('search','search','搜索课文 · Find a lesson')}</section>
 <div class="library"></div>
 <footer>${pair('人教版 · 统编小学语文 · 全十二册','People’s Education Press · 12 elementary Chinese textbooks')}${onPages?`<div class="subjects"><a href="../science/">${pair('科学','Science')}</a></div>`:''}</footer>`;
 library();
}
function library(){
 $('.library').innerHTML=books.map((b,i)=>{
  if(filter&&grade(b)!==filter)return '';
  const r=record(i),n=r.done.length,t=b.items.length;
  return `<button class="volume" data-do="book:${i}">
   <div class="cover"><img src="covers/${b.key}.webp" width="543" height="767" alt="${label(b)[0]}">${r.page?'<i>'+ico('mark',18)+'</i>':''}</div>
   <div class="bookname">${pair(...label(b))}</div>
   <div class="bookscore">${meter(n,t)}<span>${n} / ${t}</span></div></button>`
 }).join('')
}
function progress(){
 main.innerHTML=`<section class="page-title"><h1>${pair('学习进度','Learning progress')}</h1></section>
 <section class="stats">${[['done','完成课目','Entries completed','check'],['seen','读过的页数','Pages opened','book'],['written','练过的字次','Writing activities','pen'],['marks','书签','Bookmarks','mark']].map(([key,zh,en,ic])=>`<div>${ico(ic,25)}<strong>${total(key)}</strong>${pair(zh,en)}</div>`).join('')}</section>
 <div class="rows">${books.map((b,i)=>{
  const r=record(i);return `<article><button class="summary" data-do="resume:${i}"><img src="covers/${b.key}.webp" width="54" alt="">
   ${pair(...label(b))}<div>${meter(r.done.length,b.items.length)}${pair(r.done.length+' / '+b.items.length+' 项',r.seen.length+' / '+b.count+' pages opened')}</div>${ico('book')}</button>
   ${r.marks.map(p=>btn('markpage:'+i+':'+p,bookPage(b,p)[0],bookPage(b,p)[1],'mark','marklink')).join('')}</article>`
 }).join('')}</div>
 <footer>${pair('进度保存在当前设备的浏览器中。','Progress is saved in this browser on this device.')}</footer>`;
}
let bank='focus',bankIndex=0;
function writing(){
 B=state.current;book=books[B];L=record(B).index;lesson=book.items[L];wordIndex=0;bankIndex=0;
 if(bank!=='focus'&&!book[bank])bank='focus';
 main.innerHTML=`<div class="page-title"><h1>${pair('汉字练习','Writing practice')}</h1>${selectBook(B)}</div>
 <div class="writing"><div class="workbench"></div><div class="listwrap"><div class="tabs">${[['focus','课内词','Lesson words'],['write','写字表','Writing list'],['recognize','识字表','Reading list']].map(([id,zh,en])=>
  id==='recognize'&&!book.recognize?'':btn('bank:'+id,zh,en,'',bank===id?'chosen':'')).join('')}</div><div class="wordlist"></div></div></div>`;
 drawWords()
}
function selectBook(index){return `<select aria-label="选择课本 · Select book" id="choose">${books.map((b,i)=>`<option value="${i}" ${index===i?'selected':''}>${label(b).join(' · ')}</option>`).join('')}</select>`}
function drawWords(){
 if(bank!=='focus'){
  const c=book[bank][bankIndex];
  wordIndex=0;L=bank+bankIndex;lesson={word:[c,''],py:sounds[c].join(' · ')};
  $('.wordlist').classList.add('bank');
  $('.wordlist').innerHTML=Array.from(book[bank],(ch,i)=>
   `<button data-do="letter:${i}" class="${i===bankIndex?'chosen ':''}${record(B).written.includes(ch)?'complete':''}">${ch}</button>`).join('');
  $('.workbench').innerHTML=`<div class="bankhead">${btn('letter:'+(bankIndex-1),'上一个','Previous','','flat',bankIndex?'':'disabled')}
    <strong>${bankIndex+1} / ${book[bank].length}</strong>${btn('letter:'+(bankIndex+1),'下一个','Next','','flat',bankIndex+1===book[bank].length?'disabled':'')}</div>
    <div class="readings">${pair(lesson.py,'Possible readings')}</div>${penBlock()}`;
  $('.wordlist .chosen')?.scrollIntoView({block:'nearest'});
 }else{
  const unique=new Set();
  $('.wordlist').innerHTML=book.items.map((x,i)=>{
   if(unique.has(x.word[0]))return '';
   unique.add(x.word[0]);
   return btn('word:'+i,x.word[0],x.word[1],'',(record(B).written.includes(x.word[0])?'complete ':'')+(lesson.word[0]===x.word[0]?'chosen':''))
  }).join('');
  $('.workbench').innerHTML=wordBlock()+penBlock();
 }
 startPen();
}
function bookPage(b,p){
 const end=b.items.at(-1).end;
 if(p===1)return ['封面','Cover'];if(p===2)return ['扉页','Title page'];if(p===3)return ['版权页','Imprint'];
 if(p<b.items[0].page)return ['目录','Contents'];
 if(p===b.count)return ['封底','Back cover'];
 if(p>end)return p===b.count-1-(['3a','4a','6a'].includes(b.key)?1:0)?['后记','Afterword']:['留白页','Blank page'];
 return [`第 ${p-5} 页`,`Page ${p-5}`]
}
function showDialog(html){
 modal.innerHTML=html;if(!modal.open)modal.showModal();modal.scrollTop=0;
}
function titleBar(zh,en){return `<div class="modalhead"><h2>${pair(zh,en)}</h2>${round('close','close','关闭 · Close')}</div>`}
function contents(i){
 const b=books[i],r=record(i);let group=-1;
 const link=(t,e,p)=>btn('jump:'+i+':'+p,t,e,'','edge');
 let html=titleBar(...label(b))+`<div class="more">${link('封面','Cover',1)}${link('扉页','Title page',2)}${link('版权页','Imprint',3)}${link('原书目录','Contents',4)}</div>`;
 html+=b.items.map((x,j)=>{
  let head='';
  if(x.unit!==group){
   group=x.unit;
   head=`<h3>${group===0?'附录 · Reference':group===9?'古诗词诵读 · Recitation':'第'+numerals[group]+'单元 · Unit '+group}</h3>`
  }
  return head+`<button class="tocline ${r.index===j?'here':''}" data-do="entry:${i}:${j}"><span>${r.done.includes(j)?ico('check'):x.num+(x.star?'*':'')}</span>${pair(x.title,x.en)}<b>${x.page-5}</b></button>`
 }).join('');
 html+=`<div class="more">${Array.from({length:b.count-b.items.at(-1).end},(_,j)=>{let p=b.items.at(-1).end+j+1;return link(...bookPage(b,p),p)}).join('')}</div>`;
 showDialog(html);
 if(r.page)modal.querySelector('.here')?.scrollIntoView({block:'center'})
}
function search(){
 showDialog(titleBar('搜索课文','Search all textbooks')+`<input id="searchbox" placeholder="课名、词语、拼音 · Title, word or pinyin"><div id="hits"></div>`);
 const input=$('#searchbox');input.focus();
 function find(){
  const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\s]/g,'');
  const q=norm(input.value);
  $('#hits').innerHTML=books.map((b,i)=>b.items.map((x,j)=>norm([x.title,x.en,...x.word,x.py].join(' ')).includes(q)?
   `<button class="tocline" data-do="entry:${i}:${j}">${pair(x.title,x.en)}${pair(...label(b))}</button>`:'').join('')).join('')||pair('没找到，再试试别的词。','Try another word.');
 }
 input.oninput=find;find()
}

// GitHub Pages excludes books/. Use the same textbook revision as the packaged PDFs.
const onPages=['yutianpang.com','www.yutianpang.com','yutianpangasu.github.io'].includes(location.hostname);
function textbookPdf(b){
 if(!onPages)return 'books/'+b.key+'.pdf';
 const source='https://raw.githubusercontent.com/TapXWorld/ChinaTextbook/e2b3f62213c77bb8c33c5be355f97625ea1b8b61/';
 return source+encodeURI('小学/语文/统编版/义务教育教科书·语文'+label(b)[0]+'.pdf')
}
let pdfModule,docTask,docKey,drawId=0;
async function renderPage(){
 const canvas=$('#pdf'),area=$('.sheet'),token=++drawId;
 const p=page,b=book,i=B;
 try{
  const pdf=await (pdfModule??=import('./pdf/legacy/build/pdf.min.mjs'));
  if(token!==drawId)return;
  if(docKey!==b.key){
   if(docTask)docTask.destroy().catch(()=>{});
   // Resolve worker assets from the site, not the worker's nested directory.
   const assets=new URL('./pdf/',document.baseURI).href;
   pdf.GlobalWorkerOptions.workerSrc=assets+'legacy/build/pdf.worker.min.mjs';
   docKey=b.key;
   docTask=pdf.getDocument({url:textbookPdf(b),isEvalSupported:false,
    cMapUrl:assets+'cmaps/',cMapPacked:true,standardFontDataUrl:assets+'standard_fonts/',wasmUrl:assets+'wasm/'})
  }
  const doc=await docTask.promise;
  if(token!==drawId)return;
  const leaf=await doc.getPage(p);
  if(token!==drawId)return;
  const viewport=leaf.getViewport({scale:Math.min(4,Math.max(2.4,zoom*1.75))});
  canvas.width=viewport.width;canvas.height=viewport.height;
  await leaf.render({canvasContext:canvas.getContext('2d'),viewport}).promise;
  if(token!==drawId)return;
  area.classList.remove('loading');canvas.dataset.ready=p;
  const r=record(i);
  if(!r.seen.includes(p)){r.seen.push(p);save()}
  readCount()
 }catch(e){
  if(token!==drawId)return;
  console.error(e);docKey=null;area.classList.remove('loading');
  area.innerHTML=`<div class="pdferror">${pair('请打开原书阅读本页','Open this page in the original PDF.')}${pdfLink()}${btn('retryPage','重新加载','Reload','','outline')}</div>`
 }
}
function pdfLink(){
 const url=textbookPdf(book);
 if(onPages)return `<a class="pdfLink" href="${url}" download="语文${label(book)[0]}.pdf" rel="noreferrer">${ico('download',18)}${pair('下载原书','Download PDF')}</a>`
 return `<a class="pdfLink" href="${url}#page=${page}" rel="noopener" target="_blank">${ico('download',18)}${pair('原书 PDF','Full PDF')}</a>`
}
function readCount(){
 if(!$('#readCount'))return;
 let count=0;
 for(let p=lesson.page;p<=lesson.end;p++)if(record(B).seen.includes(p))count++;
 const size=lesson.end-lesson.page+1;
 $('#readCount').innerHTML=meter(count,size)+pair(`本课已打开 ${count} / ${size} 页`,`${count} of ${size} lesson pages opened`)
}
function reader(){
 const isLesson=page>=lesson.page&&page<=lesson.end,r=record(B);
 const title=isLesson?[lesson.title,lesson.en]:bookPage(book,page);
 document.title=label(book)[0]+' · '+title[0]+' · NeoChinese';
 main.innerHTML=`<div class="readhead">${btn('contents',...label(book),'list','outline')}
 <h1>${pair(...title)}</h1>${pdfLink()}</div>
 <div class="reader"><section class="viewer">
 <div class="toolbar">
 ${btn('prev','上一页','Previous','','flat',page===1?'disabled':'')}
 ${btn('jumpbox',...bookPage(book,page),'','folio')}
 ${btn('next','下一页','Next','','flat',page===book.count?'disabled':'')}
 <div class="tools">${round('minus','minus','缩小 · Zoom out')}<span id="zoom">${Math.round(zoom*100)}%</span>${round('plus','plus','放大 · Zoom in')}
 ${round('mark','mark','书签 · Bookmark',r.marks.includes(page)?'bookmarked':'')}</div></div>
 <div class="sheet loading"><div class="waiting">${pair('正在翻书…','Opening page…')}</div><canvas style="width:${zoom*100}%" role="img" aria-label="${title[0]} PDF ${page}" id="pdf"></canvas></div>
 <div class="bottom">${btn('prev','上一页','Previous','','flat',page===1?'disabled':'')}${btn('jumpbox','PDF '+page+' / '+book.count,'Go to page','','flat')}${btn('next','下一页','Next','','flat',page===book.count?'disabled':'')}</div></section>
 <aside class="companion"></aside></div>`;
 if(isLesson)drawGuide();
 else $('.companion').innerHTML=`<section class="panel extra"><img src="covers/${book.key}.webp" width="110" alt=""><h2>${pair(...label(book))}</h2>${btn('contents','课文目录','Contents','list','outline')}${btn('resumeHere','回到课文','Go to lesson','book','primary')}</section>`;
 renderPage()
}
function wordBlock(){
 return `<section class="word"><div><span class="py">${lesson.py}</span>${pair(...lesson.word)}</div>${round('hearWord','speaker','读词 · Listen to the word')}</section>`
}
function penBlock(){
 return `<div class="writingbox"><div class="characters">${[...lesson.word[0]].map((x,i)=>`<button data-do="char:${i}" class="${i===wordIndex?'chosen':''}">${x}</button>`).join('')}</div>
 <div id="grid"></div><div class="penctrl">${btn('demo','看笔顺','Strokes','play','outline')}${btn('trace','跟着写','Trace','pen','primary')}</div>
 <div id="feedback" aria-live="polite">${pair('先看笔顺，再动手写。','Watch the strokes, then try tracing.')}</div></div>`
}
function startPen(){
 if(writer)writer.cancelQuiz();
 const char=lesson.word[0][wordIndex],grid=$('#grid');
 grid.replaceChildren();
 writer=HanziWriter.create(grid,char,{charDataLoader:(c,resolve,reject)=>fetch('ink/'+c.codePointAt(0).toString(16)+'.json').then(r=>r.ok?r.json():Promise.reject(Error('no strokes for '+c))).then(resolve,reject),width:210,height:210,padding:14,strokeColor:'#193e39',drawingColor:'#097763',highlightColor:'#e75e36',outlineColor:'#cbded2',delayBetweenStrokes:240,strokeAnimationSpeed:.9,showOutline:true});
}
function trace(){
 const here=B,index=wordIndex,word=lesson.word[0],id=here+'-'+L+'-'+index;
 const feedback=$('#feedback');
 feedback.innerHTML=pair('沿着灰色笔画写。','Follow the gray outlines.');
 writer.quiz({showHintAfterMisses:2,onComplete:()=>{
  if(!feedback.isConnected)return;
  feedback.innerHTML=pair('写得好！','Well done!');
  const r=record(here);
  r.traces??={};r.traces[id]=true;
  if([...word].every((_,i)=>r.traces[here+'-'+L+'-'+i])&&!r.written.includes(word))r.written.push(word);
  save();talk(['完成了！','Well done!']);
  if(section==='write'&&r.written.includes(word))document.querySelector('.wordlist .chosen')?.classList.add('complete')
 }})
}
function drawGuide(){
 const tabs=[['learn','导读','Guide'],['write','写字','Write'],['quiz','练习','Quiz']];
 const r=record(B);
 $('.companion').innerHTML=`<div class="panel"><div class="tabs">${tabs.map(([id,zh,en])=>btn('tab:'+id,zh,en,'',tab===id?'chosen':'')).join('')}</div>
 <div class="panelmain">${tab==='quiz'?'<div id="quiz"></div>':wordBlock() + (['识字表','写字表'].includes(lesson.title)?btn('practiceList','练习本表全部汉字','Practice the full list','pen','outline listbtn'):'')+(tab==='write'?penBlock():
 modelCard()+`<div class="guide"><div>${pair('想一想','Think about it')}${round('hearGuide','speaker','读提示 · Listen to the guide')}</div>
 ${pair(...lesson.guide)}</div><label class="journal">${pair('我的笔记','My notes')}
 <textarea id="note" rows="3" placeholder="写在这里…   Write here…">${escapeHTML(r.notes[L]||'')}</textarea></label>`)}
 </div></div>
 <section class="panel donebox"><div id="readCount"></div>
 ${btn('finish',r.done.includes(L)?'已完成':'完成本课',r.done.includes(L)?'Completed':'Mark complete','check',r.done.includes(L)?'outline':'primary')}
 <div class="row">${btn('prevLesson','上一课','Previous lesson','','flat',!L?'disabled':'')}
 ${btn('nextLesson','下一课','Next lesson','','flat',L===book.items.length-1?'disabled':'')}</div></section>`;
 readCount();
 if(tab==='write')startPen();
 if(tab==='quiz')drawQuiz()
}
const questions=[['读一读，选出正确的拼音。','Read the word and choose its pinyin.'],['这个词是什么意思？','What does the word mean?'],['选出对应的汉字。','Choose the matching Chinese word.']];
function shuffle(a){
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a
}
function quizStart(){
 const others=shuffle(book.items.filter(x=>x.word[0]!==lesson.word[0]&&x.py!==lesson.py&&x.word[1]!==lesson.word[1]));
 const value=(x,q)=>[x.py,x.word[1],x.word[0]][q];
 quiz={q:0,wrong:[],correct:false,first:0,items:questions.map((prompt,q)=>{
  const answer=value(lesson,q);
  const choices=shuffle([answer,...[...new Set(others.map(x=>value(x,q)))].slice(0,2)]);
  return {prompt,display:q===2?lesson.word[1]:lesson.word[0],answer,choices}
 })};
}
function drawQuiz(){
 if(!quiz)quizStart();
 const {q,correct,wrong}=quiz,item=quiz.items[q];
 const area=$('#quiz');
 if(!item){
  const r=record(B);r.scores[L]=Math.max(r.scores[L]||0,quiz.first);save();
  area.innerHTML=`<div class="result">${ico('star',48)}<h2>${pair('完成了！','Well done!')}</h2>${pair('第一次就答对 '+quiz.first+' / 3','Correct on first try')}
  ${btn('again','再练一次','Try again','quiz','outline')}</div>`;
  talk(['完成了！','Well done!']);return
 }
 area.innerHTML=`<div class="quiztop"><strong>${q+1} / 3</strong>${round('hearQuiz','speaker','读题 · Listen')}</div>
 ${pair(...item.prompt)}<div class="target">${item.display}</div><div class="choices">
 ${item.choices.map((x,i)=>`<button data-do="answer:${i}" class="${correct&&x===item.answer?'right':wrong.includes(i)?'wrong':''}" ${correct||wrong.includes(i)?'disabled':''}>${x}</button>`).join('')}</div>
 <div class="qfeedback" role="status">${correct?pair('答对了！','That is right!'):wrong.length?pair('再想一想。','Try again.') :''}</div>
 ${correct?btn('nextQ',q===2?'查看结果':'下一题',q===2?'Results':'Next question','','primary'):''}`
}
function jump(i,p){
 let j=0;
 books[i].items.forEach((x,index)=>{if(x.page<=p&&x.page!==books[i].items[j].page)j=index});
 if(i===B&&lesson&&lesson.page<=p&&p<=lesson.end)j=L;
 openBook(i,j,p)
}
function jumpbox(){
 showDialog(titleBar('跳转页码','Go to page')+`<form id="jumpform">
 <label>${pair('选择页码类型','Numbering')}<select id="system">
 <option value="0">PDF · 1–${book.count}</option>
 <option value="5">课本 · Printed · ${book.items[0].page-5}–${book.items.at(-1).end-5}</option></select></label>
 <input aria-label="页码 · Page" id="number" type="number" min="1" max="${book.count}" value="${page}" required>
 ${btn('go','打开','Open','book','primary','type="submit"')}</form>`);
 $('#system').onchange=()=>{
  const offset=+$('#system').value,n=$('#number');
  n.min=offset?book.items[0].page-5:1;n.max=offset?book.items.at(-1).end-5:book.count;
  n.value=Math.max(+n.min,Math.min(+n.max,page-offset))
 };
 $('#jumpform').onsubmit=e=>{e.preventDefault();const dest=+$('#number').value+(+$('#system').value);modal.close();jump(B,dest)};
 $('#number').select()
}
function render(){
 stop();drawId++;if(modal.open)modal.close();writer?.cancelQuiz();writer=null;
 let [s,i,l,p]=location.hash.slice(1).split('/');
 section=['read','progress','write'].includes(s)?s:'shelf';
 if(section==='read'&&(!books[+i]?.items[+l]||!Number.isInteger(+p)||+p<1||+p>books[+i].count))section='shelf';
 document.title='NeoChinese · 小学语文';header();
 if(section==='read'){
  const same=+i===B&&+l===L&&$('.reader');
  if(!same){recall=null;tab='learn';wordIndex=0;quiz=null;zoom=1}
  B=+i;L=+l;page=+p;book=books[B];lesson=book.items[L];
  state.current=B;record(B).page=page;record(B).index=L;save();reader()
 }else if(section==='write')writing();else if(section==='progress')progress();else shelf();
 window.scrollTo(0,0)
}
function finish(){
 const r=record(B),done=r.done.includes(L);
 const unseen=Array.from({length:lesson.end-lesson.page+1},(_,i)=>lesson.page+i).find(p=>!r.seen.includes(p));
 if(unseen&&!done){
  showDialog(titleBar('还有页面没读','Pages still to read')+`<div class="confirm">${btn('jump:'+B+':'+unseen,'读第 '+(unseen-5)+' 页','Read page '+(unseen-5),'book','primary')}${btn('ack','我已经读过了','Already read elsewhere','','outline')}</div>`);return
 }
 if(done){r.done=r.done.filter(id=>id!==L);save();drawGuide()}else acknowledge()
}
function acknowledge(){
 if(!record(B).done.includes(L))record(B).done.push(L);
 save();drawGuide();toast('本课已完成','Lesson complete');talk(['完成了！','Well done!'])
}
document.addEventListener('input',e=>{if(e.target.id==='note'){record(B).notes[L]=e.target.value;save()}});
document.addEventListener('change',e=>{
 if(e.target.id==='choose'){state.current=+e.target.value;stop();save();writing()}
});
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-do]');if(!el)return;
 const [act,x,y]=el.dataset.do.split(':'),i=Number(x);
 if(act==='sound'){
  stop();state.muted=!state.muted;header();save();
  if(!state.muted&&section==='read'&&$('.panelmain'))talk(lesson.word);
  return
 }
 if(act==='go')return;
 stop();
 if(modal.open)modal.close();
 switch(act){
  case 'recall':case 'readAgain':case 'fill':case 'hearModel':case 'pace':studyAction(act,i,el);break;
  case 'shelf':case 'progress':case 'write':route(act);break;
  case 'grade':
   filter=i;document.querySelectorAll('.filters button').forEach((b,k)=>{b.classList.toggle('chosen',k===i);b.setAttribute('aria-pressed',String(k===i))});
   library();break;
  case 'search':search();break;
  case 'book':contents(i);break;
  case 'contents':contents(B);break;
  case 'entry':openBook(i,+y);break;
  case 'resume':resume(x===undefined?B:i);break;
  case 'resumeHere':openBook(B,L);break;
  case 'prevLesson':openBook(B,L-1);break;
  case 'nextLesson':openBook(B,L+1);break;
  case 'jump':case 'markpage':jump(i,+y);break;
  case 'next':case 'prev':jump(B,page+(act==='next'?1:-1));break;
  case 'retryPage':reader();break;
  case 'jumpbox':jumpbox();break;
  case 'plus':case 'minus':
   zoom=Math.min(3,Math.max(1,zoom+(act==='plus'?.25:-.25)));
   if($('#pdf'))$('#pdf').style.width=zoom*100+'%';
   $('#zoom').textContent=Math.round(zoom*100)+'%';break;
  case 'mark':{
   const r=record(B),on=r.marks.includes(page);
   r.marks=on?r.marks.filter(p=>p!==page):[...r.marks,page];save();
   el.classList.toggle('bookmarked',!on);toast(...(on?['书签已移除','Bookmark removed']:['书签已保存','Bookmark saved']));break
  }
  case 'tab':writer?.cancelQuiz();tab=x;wordIndex=0;drawGuide();break;
  case 'bank':bank=x;writing();break;
  case 'letter':bankIndex=i;drawWords();if(innerWidth<=710)$('.workbench').scrollIntoView({block:'start'});break;
  case 'practiceList':bank=lesson.title==='写字表'?'write':'recognize';route('write');break;
  case 'word':L=i;lesson=book.items[i];wordIndex=0;drawWords();if(innerWidth<=710)window.scrollTo(0,0);break;
  case 'char':wordIndex=i;section==='read'?drawGuide():drawWords();break;
  case 'demo':writer.cancelQuiz();writer.animateCharacter();break;
  case 'trace':trace();break;
  case 'finish':finish();break;
  case 'ack':acknowledge();break;
  case 'hearWord':case 'hearGuide':case 'hearQuiz':
   if(state.muted){state.muted=false;header();save()}
   talk(act==='hearWord'?lesson.word:act==='hearGuide'?lesson.guide:questions[quiz.q],el);break;
  case 'answer':{
   const item=quiz.items[quiz.q];
   if(item.choices[i]===item.answer){quiz.correct=true;if(!quiz.wrong.length)quiz.first++;talk(['答对了！','That is right!'])}
   else{quiz.wrong.push(i);talk(['再想一想。','Try again.'])}drawQuiz();break
  }
  case 'nextQ':quiz.q++;quiz.correct=false;quiz.wrong=[];drawQuiz();break;
  case 'again':quizStart();drawQuiz();break;
 }
});
document.addEventListener('keydown',e=>{
 if(section!=='read'||modal.open||e.target.closest('textarea,input,select')||e.altKey||e.ctrlKey||e.metaKey)return;
 if(e.key==='ArrowRight'&&page<book.count)jump(B,page+1);
 if(e.key==='ArrowLeft'&&page>1)jump(B,page-1)
});
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});
window.addEventListener('hashchange',render);
render();
