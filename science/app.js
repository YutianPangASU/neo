'use strict';
const $=q=>document.querySelector(q),main=$('main'),modal=$('dialog'),audio=$('audio');
const shapes={
 book:'M12 6Q6 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20',
 lab:'M9 3H15M10 3V10L4 19Q3 21 6 21H18Q21 21 20 19L14 10V3M8 14H16',
 stats:'M4 20V13H7V20ZM11 20V8H14V20ZM18 20V3H21V20Z',
 sound:'M3 9H7L12 5V19L7 15H3ZM16 8Q20 12 16 16M19 5Q26 12 19 19',
 mute:'M3 9H7L12 5V19L7 15H3ZM16 9L22 15M16 15L22 9',
 next:'M5 12H19M13 6L19 12L13 18',left:'M19 12H5M11 6L5 12L11 18',
 list:'M8 6H21M8 12H21M8 18H21M3 6H3.2M3 12H3.2M3 18H3.2',
 search:'M10 18A8 8 0 1 1 10 2A8 8 0 1 1 10 18M16 16L22 22',
 star:'M12 2L15 9L22 10L17 15L18 22L12 18L6 22L7 15L2 10L9 9Z',
 check:'M4 12L10 18L21 6',x:'M5 5L19 19M19 5L5 19',plus:'M5 12H19M12 5V19',minus:'M5 12H19',
 quiz:'M8 5H5V21H19V5H16M8 3H16V7H8ZM9 14L11 16L16 11',
 down:'M12 2V16M6 10L12 16L18 10M3 16V21H21V16',
 back:'M4 10A9 9 0 1 1 5 17M4 4V10H10',
 flag:'M5 22V3M5 4Q9 1 13 4T21 4V14Q17 17 13 14T5 14',
 play:'M6 4L20 12L6 20Z',note:'M4 20L9 19L21 7L17 3L5 15ZM14 6L18 10M14 21H22',
 stop:'M6 6H18V18H6Z',sun:'M17 12A5 5 0 1 1 7 12A5 5 0 1 1 17 12M12 1V3M12 21V23M1 12H3M21 12H23M5 5L4 4M19 5L20 4M5 19L4 20M19 19L20 20'
};
const icon=(n,size=21)=>!n?'':`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${n==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${shapes[n]}"/></svg>`;
const bi=([zh,en])=>'<span class="bi"><span>'+zh+'</span><small lang="en">'+en+'</small></span>';
const btn=(act,zh,en,i='',cls='',more='')=>`<button data-do="${act}" class="${cls}" ${more}>${icon(i)}${bi([zh,en])}</button>`;
const round=(a,i,t)=>`<button class="round" data-do="${a}" aria-label="${t}" title="${t}">${icon(i)}</button>`;
const meter=(n,d)=>`<div class="meter"><i style="width:${100*n/d}%"></i></div>`;
const key='neo-science-v1',digits='零一二三四五六',N=books.reduce((n,b)=>n+b.lessons.length,0);
let st={last:[0,0],places:{},marks:{},notes:{},seen:{},muted:false,slow:false};
try{Object.assign(st,JSON.parse(localStorage.getItem(key)||'{}'))}catch{}
let timer;
function toast(message){clearTimeout(timer);$('#notice').innerHTML=bi(message);timer=setTimeout(()=>$('#notice').replaceChildren(),3000)}
function save(){try{localStorage.setItem(key,JSON.stringify(st))}catch{toast(['进度暂时无法保存','Cannot save in this browser'])}}
const id=(a,b)=>books[a].id+(b+1);
const done=(a,b)=>st.marks[id(a,b)]===3;
const count=a=>books[a].lessons.filter((_,j)=>done(a,j)).length;
const total=()=>books.reduce((n,b,a)=>n+count(a),0);
const words=s=>s.replace(/[\[\]]/g,'');
let turn=0,speaking=null;
function stop(){
 ++turn;audio.onended=audio.onerror=null;audio.pause();window.speechSynthesis?.cancel();
 speaking?.classList.remove('playing');speaking=null
}
function say(lines,el,force=false){
 const again=speaking===el&&el;
 stop();if(again)return;
 if(st.muted){if(!force)return;st.muted=false;save();voice()}
 const token=turn;
 speaking=el;el?.classList.add('playing');
 const queue=lines.flatMap(x=>[['zh',words(x[0])],['en',words(x[1])]]);
 function next(){
  if(token!==turn)return;
  audio.onended=audio.onerror=null;
  if(!queue.length){stop();return}
  const [lang,line]=queue.shift();let handled=false;
  const fallback=()=>{
   if(handled||token!==turn)return;
   handled=true;audio.onended=audio.onerror=null;
   if(!window.speechSynthesis)return next();
   const u=new SpeechSynthesisUtterance(line);
   u.lang=lang==='zh'?'zh-CN':'en-US';u.rate=st.slow?.72:.9;
   u.onend=u.onerror=next;speechSynthesis.speak(u)
  };
  if(!clips[lang+line])return fallback();
  audio.onended=()=>{handled=true;next()};audio.onerror=fallback;
  audio.src=clips[lang+line];audio.playbackRate=st.slow?.82:1;
  audio.play().catch(e=>{if(e.name!=='AbortError')fallback()})
 }
 next()
}
function voice(){
 $('#voice').innerHTML=btn('pace',st.slow?'慢速':'常速',st.slow?'Slow':'Normal','','pace')+
 btn('sound',st.muted?'静音':'双语朗读',st.muted?'Muted':'Chinese + English',st.muted?'mute':'sound','sound',st.muted?'aria-label="打开声音 · Unmute"':'aria-label="静音 · Mute"')
}
const names={shelf:['课本','Books'],lab:['实验室','Lab'],progress:['进度','Progress']};
function header(){
 $('#nav').innerHTML=Object.entries(names).map(([k,t],i)=>btn(k,...t,['book','lab','stats'][i],'nav '+(k===(view==='lesson'?'shelf':view)?'active':''))).join('');
 voice()
}
let view,grade=0,B,J,b,l,K,P,tab,labIdx,v,step,wrong,answered,order;
const go=h=>{if(location.hash==='#'+h)render();else location.hash=h};
const openLesson=(a,j,t='study',p='')=>go(['lesson',a,j,t,p].filter(x=>x!=='').join('/'));
const badge=(b,j)=>bi([b.zh+' · 第 '+(j+1)+' 课',b.en+' · Lesson '+(j+1)]);
function shelf(){
 const [a,j]=st.last,book=books[a],lesson=book.lessons[j];
 main.innerHTML=`<section class="hero">
 <div class="tag">${icon('flag',17)}${badge(book,j)}</div>
 <h1 class="${lesson.title[0].length>7?'long':''}">${bi(lesson.title)}</h1>
 <div class="actions">${btn('resume',...(st.started?['继续学习','Continue']:['开始探索','Start exploring']),'play','primary')}${btn('contents:'+a,'课程目录','Lessons','list','paper')}</div>
 </section>
 <div class="shelfhead"><h2>${bi(['我的科学课本','My science books'])}</h2><div class="grades"></div>${round('search','search','搜索课程 · Search lessons')}</div>
 <div class="shelf"></div>`;
 showBooks()
}
function showBooks(){
 $('.grades').innerHTML=Array.from({length:7},(_,i)=>btn('grade:'+i,i?digits[i]+'年级':'全部',i?'Grade '+i:'All','','grade '+(grade===i?'selected':''),'aria-pressed="'+(grade===i)+'"')).join('');
 $('.shelf').innerHTML=books.map((x,i)=>{
 if(grade&&+x.id[0]!==grade)return '';
 const n=count(i),d=x.lessons.length;
 return `<button data-do="contents:${i}" class="volume">
 <span class="cover"><img decoding="async" loading="lazy" src="thumbs/${x.id}.webp" width="490" height="686" alt="${x.zh}">${st.started&&st.last[0]===i?'<i>'+icon('flag',18)+'</i>':''}</span>
 ${bi([x.zh,x.en])}<span class="done">${meter(n,d)}<span>${n} / ${d}</span></span></button>`
 }).join('')
}
function dialog(title,html){
 modal.innerHTML='<div class="dhead"><h2>'+bi(title)+'</h2>'+round('close','x','关闭 · Close')+'</div><div class="dcontent">'+html+'</div>';
 if(!modal.open)modal.showModal();modal.scrollTop=0
}
function lessonRow(a,j,search=false){
 const x=books[a],y=x.lessons[j];
 return `<button data-do="open:${a}:${j}" class="row ${done(a,j)?'passed':''}"><i>${done(a,j)?icon('check',18):j+1}</i>${bi(y.title)}<span class="spacer"></span>${search?bi([x.zh,x.en]):'<span>p. '+y.page+'</span>'}</button>`
}
function contents(a){
 const x=books[a],n=count(a);
 let h='<div class="summary">'+bi([x.units.length+' 个单元 · '+x.lessons.length+' 课',x.units.length+' units · '+x.lessons.length+' lessons'])+btn('open:'+a+':'+(st.places[a]??0),...(st.places[a]!==undefined?['继续学习','Continue']:['开始探索','Start exploring']),'play','primary')+'</div>'+meter(n,x.lessons.length);
 let unit=-1;
 x.lessons.forEach((y,j)=>{
  if(unit!==y.unit){unit=y.unit;const u=x.units[unit];
   h+='<h3>'+bi(['第'+digits[unit+1]+'单元　'+u.name[0],'Unit '+(unit+1)+' · '+u.name[1]])+'</h3>'
  }
  h+=lessonRow(a,j)
 });
 dialog([x.zh,x.en],h)
}
function search(){
 dialog(['搜索课程','Search lessons'],'<input type="search" id="search" placeholder="磁铁、月亮、water…" aria-label="搜索 · Search"><section id="results"></section>');
 const f=$('#search');f.oninput=()=>{
  const term=f.value.trim().toLowerCase();
  $('#results').innerHTML=books.map((x,a)=>x.lessons.map((y,j)=>
   [...y.title,...y.see,...y.idea,...x.units[y.unit].name].join(' ').toLowerCase().includes(term)?lessonRow(a,j,true):'').join('')).join('')||bi(['没有找到，换个词试试。','Try a different word.'])
 };f.oninput();f.focus()
}
function progress(){
 const n=total(),stars=Object.values(st.marks).reduce((a,m)=>a+(m===3?2:1),0);
 main.innerHTML='<h1 class="title">'+bi(['我的学习进度','My progress'])+'</h1><section class="scores">'+
 [[n+' / '+N,'完成课程','Lessons complete','book'],[stars,'答题星星','Stars earned','star'],[Object.values(st.seen).filter(x=>x===3).length+' / '+labs.length,'完成实验','Labs explored','lab']].map(([v,z,e,i])=>'<article>'+icon(i,30)+'<strong>'+v+'</strong>'+bi([z,e])+'</article>').join('')+'</section><div class="progress">'+
 books.map((x,a)=>`<button class="bookrow" data-do="contents:${a}"><img decoding="async" loading="lazy" src="thumbs/${x.id}.webp" width="54" alt=""><span>${bi([x.zh,x.en])}${meter(count(a),x.lessons.length)}</span><b>${count(a)} / ${x.lessons.length}</b>${icon('next')}</button>`).join('')+'</div>';
 const ids=books.flatMap((x,a)=>x.lessons.flatMap((y,j)=>st.notes[id(a,j)]?[[a,j]]:[]));
 if(ids.length){
  main.insertAdjacentHTML('beforeend','<h2 class="title">'+bi(['我的发现','My observations'])+'</h2><div class="journal">'+ids.map(([a,j])=>lessonRow(a,j,true)+'<p></p>').join('')+'</div>');
  document.querySelectorAll('.journal p').forEach((p,i)=>p.textContent=st.notes[id(...ids[i])])
 }
}
const labAddress=x=>[books.findIndex(book=>book.id===x.key.slice(0,2)),Number(x.key.slice(2))-1];
function laboratory(){
 main.innerHTML='<h1 class="title">'+bi(['小小实验室','Science lab'])+'</h1><div class="labs">'+labs.map((x,i)=>{
  const [a,j]=labAddress(x);
  return '<button class="labcard" data-do="open:'+a+':'+j+'">'+scene(i,0)+'<div>'+bi(x.name)+icon(st.seen[x.key]===3?'check':'next')+'</div>'+badge(books[a],j)+'</button>'
 }).join('')+'</div>'
}
function model(){
 const m=labs[labIdx];st.seen[K]=(st.seen[K]||0)|(1<<v);save();
 return `<aside class="panel lab"><div class="line"><h2>${icon('lab')}${bi(m.name)}</h2>${round('hearLab','sound','听实验 · Listen')}</div>
 <div class="prompt">${bi(m.q)}</div>${scene(labIdx,v)}
 <div class="switches">${switches[labIdx].map((t,i)=>btn('sim:'+i,...t,'',i===v?'selected':'','aria-pressed="'+(i===v)+'"')).join('')}</div>
 <div class="result" aria-live="polite">${bi(m.info[v])}</div></aside>`
}
const marked=pair=>pair.map(x=>x.replace('[','<mark>').replace(']','</mark>'));
function note(){
 return '<label class="note"><span>'+icon('note')+bi(['我的发现','My observations'])+'</span><textarea id="notes" rows="3" maxlength="1400" placeholder="我发现…  I noticed…"></textarea></label>'
}
function guide(){
 return `<article class="panel guide">
 <div class="line"><h2>${icon('search')}${bi(['仔细观察','Look closely'])}</h2>${round('hearSee','sound','听一听 · Listen')}</div>
 <div class="bodytext">${bi(l.see)}</div>
 <hr>
 <div class="line"><h2>${icon('sun')}${bi(['老师讲一讲','How it works'])}</h2>${round('hearIdea','sound','听讲解 · Listen')}</div>
 <div class="bodytext">${bi(marked(l.idea))}</div>
 <div class="actions">${btn('narrate','听整课','Listen to both','sound','soft')}${btn('quiz','挑战一下','Try the quiz','quiz','primary')}</div>
 </article>`
}
function learn(){
 const u=b.units[l.unit],p=l.page+b.offset;
 main.innerHTML=`<div class="heading">${btn('contents:'+B,b.zh,b.en,'list','paper')}
 <h1>${bi(l.title)}</h1>${btn('download','下载原书','Download PDF','down','flat')}</div>
 <div class="unit">${bi(['第'+digits[l.unit+1]+'单元 · '+u.name[0]+'　 / 　第 '+(J+1)+' 课','Unit '+(l.unit+1)+' · '+u.name[1]+'　 / 　Lesson '+(J+1)])}</div>
 <div class="tabs">${[['study','学一学','Explore','search'],['read','课本第 '+l.page+' 页','Textbook · p. '+l.page,'book'],['quiz','练一练','Practice','quiz']].map(([k,z,e,i])=>btn(k,z,e,i,k===tab?'selected':'','aria-pressed="'+(tab===k)+'"')).join('')}</div>
 <div id="workspace"></div><div class="pager">${btn('prev','上一课','Previous lesson','left','flat',!B&&!J?'disabled':'')}${btn('next',...(J===b.lessons.length-1?['本册进度','Book progress']:['下一课','Next lesson']),'next','flat')}</div>`;
 const w=$('#workspace');
 if(tab==='quiz'){drawQuiz();return}
 if(tab==='read'){
  w.className='read';w.innerHTML=textbook(b,P)+'<div>'+guide()+note()+'</div>';drawPage(b,P)
 }else{
  w.className='study';w.innerHTML='<div>'+guide()+note()+'</div>'+(labIdx<0?
   `<section class="panel peek"><div class="line"><h2>${icon('book')}${bi(['课本观察窗','In the textbook'])}</h2>${btn('read','放大阅读','Read page','search','soft')}</div><button class="page" data-do="read"><span class="empty"><span class="spinner"></span>${bi(['打开课本第 '+l.page+' 页','Opening page '+l.page+'…'])}</span><canvas id="paper" aria-label="课本 ${l.page}"></canvas></button></section>`:model());
  if(labIdx<0)drawPage(b,p)
 }
 $('#notes').value=st.notes[K]||''
}
const success=['答对了！','That is right!'],retry=['再想想，看看提示。','Try again. Look at the hint.'],complete=['这一课完成了！','Lesson complete!'];
function startQuestion(n){
 step=n;wrong=new Set();answered=false;
 const choice=l.choices[step];
 order=choice.items.map((t,i)=>({t,correct:i===choice.answer}))
}
function drawQuiz(){
 const w=$('#workspace');w.className='practice';
 const q=step?l.q:l.idea.map(x=>x.replace(/\[.+?\]/,'<span class="blank">　?　</span>'));
 const result=answered?(step?complete:success):retry;
 const hint=answered||step?l.idea:l.see;
 w.innerHTML=`<section class="panel quiz"><div class="line"><h2>${icon('star')}${bi(step?['想一想','Apply the idea']:['补全句子','Fill the gap'])}</h2><b>${step+1} / 2</b></div>
 <div class="question">${bi(q)}${round('hearQ','sound',step?'听问题和选项 · Hear question and choices':'听选项 · Hear the choices')}</div>
 <div class="options">${order.map(({t,correct},i)=>btn('answer:'+i,...t,answered&&correct?'check':wrong.has(i)?'x':'',answered&&correct?'yes':wrong.has(i)?'no':'',answered||wrong.has(i)?'disabled':'')).join('')}</div>
 <div role="status">${answered||wrong.size?'<div class="feedback '+(answered?'good':'oops')+'"><strong>'+bi(result)+'</strong>'+bi(marked(hint))+'</div>':''}</div>
 <div class="actions">${btn('study','再看讲解','Review','book','soft')}${answered?step?btn('next',...(J===b.lessons.length-1?['本册进度','Book progress']:['下一课','Next lesson']),'next','primary'):btn('more','下一题','Next question','next','primary'):''}</div>
 </section>`
}
function answer(i){
 if(answered||wrong.has(i))return;
 if(order[i].correct){
  answered=true;st.marks[K]=(st.marks[K]||0)|(1<<step);save()
 }else wrong.add(i);
 drawQuiz();
 say([answered?(step?complete:success):retry,answered||step?l.idea:l.see]);
 $('.feedback')?.scrollIntoView({block:'nearest'})
}
function jumpBox(){
 dialog(['跳转页码','Go to page'],`<form id="jump"><label>${bi(['选择页码','Numbering'])}<select id="system"><option value="0">PDF · 1–${b.count}</option><option value="${b.offset}">课本 · Printed · 2–${b.count-b.offset-1}</option></select></label><input id="pageNum" aria-label="页码 · Page" value="${P}" type="number" required min="1" max="${b.count}"><button class="primary" type="submit">${bi(['打开','Open'])}</button></form>`);
 $('#system').onchange=()=>{const d=+$('#system').value,f=$('#pageNum');f.min=d?2:1;f.max=d?b.count-d-1:b.count;f.value=Math.max(+f.min,Math.min(+f.max,P-d))};
 $('#jump').onsubmit=e=>{e.preventDefault();const dest=+$('#pageNum').value + +$('#system').value;modal.close();turnPage(dest)};
 $('#pageNum').select()
}
function turnPage(p){
 if(p<1||p>b.count)return;
 P=p;history.replaceState(null,'','#lesson/'+B+'/'+J+'/read/'+p);
 $('.reader').outerHTML=textbook(b,P);drawPage(b,P);
 $('.reader').scrollIntoView({block:'nearest'})
}
function render(){
 stop();if(modal.open)modal.close();++renderId;
 const [mode,a,j,section,page]=location.hash.slice(1).split('/');
 view=mode==='lesson'&&books[+a]?.lessons[+j]?'lesson':['progress','lab'].includes(mode)?mode:'shelf';
 header();document.title='NeoScience · 小学科学';
 if(view==='lesson'){
  B=+a;J=+j;b=books[B];l=b.lessons[J];K=id(B,J);
  tab=['read','quiz'].includes(section)?section:'study';
  P=Number.isInteger(+page)&&+page>0&&+page<=b.count?+page:l.page+b.offset;
  labIdx=labs.findIndex(x=>x.key===K);v=0;scale=1;
  st.started=true;st.last=[B,J];st.places[B]=J;save();
  if(tab==='quiz')startQuestion(0);
  document.title=b.zh+' · '+l.title[0]+' · NeoScience';
  learn()
 }else if(view==='shelf')shelf();else if(view==='lab')laboratory();else progress();
 window.scrollTo(0,0)
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-do]');if(!el)return;
 const [a,num,num2]=el.dataset.do.split(':'),i=+num;
 if(a==='pace'){st.slow=!st.slow;audio.playbackRate=st.slow?.82:1;voice();save();return}
 if(a==='sound'){stop();st.muted=!st.muted;voice();save();return}
 if(a.startsWith('hear')||a==='narrate'){
  const list=a==='hearLab'?[labs[labIdx].q,labs[labIdx].info[v]]:a==='narrate'?[l.see,l.idea]:a==='hearQ'?(step?[l.q,l.choices[1].prompt]:[l.choices[0].prompt]):[a==='hearSee'?l.see:l.idea];
  say(list,el,true);return
 }
 stop();
 if(modal.open)modal.close();
 switch(a){
  case 'shelf':case 'progress':case 'lab':go(a);break;
  case 'search':search();break;
  case 'grade':grade=i;showBooks();break;
  case 'resume':openLesson(...st.last);break;
  case 'open':openLesson(i,+num2);break;
  case 'contents':contents(i);break;
  case 'study':case 'read':case 'quiz':openLesson(B,J,a);break;
  case 'next':if(J+1<b.lessons.length)openLesson(B,J+1);else contents(B);break;
  case 'prev':if(J)openLesson(B,J-1);else if(B)openLesson(B-1,books[B-1].lessons.length-1);break;
  case 'answer':answer(i);break;
  case 'more':startQuestion(1);drawQuiz();say([l.q,l.choices[1].prompt]);break;
  case 'download':downloadBook(b,el);break;
  case 'jump':jumpBox();break;
  case 'page':turnPage(P+i);break;
  case 'retry':render();break;
  case 'larger':case 'smaller':scale=Math.min(3,Math.max(.75,scale+(a==='larger'?.25:-.25)));$('#paper').style.width=scale*100+'%';$('#zoom').textContent=scale*100+'%';break;
  case 'sim':
   v=i;$('.lab').outerHTML=model();
   $('.switches').children[i].focus({preventScroll:true});
   say([labs[labIdx].info[i]]);break;
 }
});
document.addEventListener('input',e=>{
 if(e.target.id==='notes'){
  if(e.target.value.trim())st.notes[K]=e.target.value;else delete st.notes[K];save()
 }
});
document.addEventListener('keydown',e=>{
 if(view!=='lesson'||tab!=='read'||modal.open||e.target.closest('textarea,input,select')||e.metaKey||e.altKey||e.ctrlKey)return;
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();turnPage(P+(e.key==='ArrowLeft'?-1:1))}
});
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});
if(hosted)$('#subjects').innerHTML='<a href="../math/">'+bi(['数学','Math'])+'</a><a href="../chinese/">'+bi(['语文','Chinese'])+'</a>';
window.addEventListener('hashchange',render);
render()
