const $=id=>document.getElementById(id);
const icons={
  book:'<path d="M12 6c-3-2-6-2.5-10-1v14c4-1.5 7-1 10 1 3-2 6-2.5 10-1V5c-4-1.5-7-1-10 1v14"/>',
  list:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  edit:'<path d="m4 15 12-12q1.6-1.6 3.5.3l1.2 1.2Q22.6 6.4 21 8L9 20l-7 2zM14 5l5 5M4 15l5 5"/>',
  volume:'<path d="M11 4 6 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h3l5 4zM15 8q4 4 0 8M18 4q8 8 0 16"/>',
  mute:'<path d="M11 4 6 8H3v8h3l5 4zM16 9l6 6M16 15l6-6"/>',
  repeat:'<path d="M4 10a8.5 8.5 0 1 1 1.2 7M4 4v6h6"/>',
  play:'<path d="M6 5a2 2 0 0 1 3-2l12 7.3q2 1.6 0 3.4L9 21a2 2 0 0 1-3-2Z" fill="currentColor" stroke="none"/>',
  tip:'<path d="M9 18c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9ZM10 22h4"/>',
  check:'<path d="m4 13 5 5L20 6"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',
  fold:'<path d="m6 9 6 6 6-6"/>',
  star:'<path d="M10.2 3q1.8-3 3.6 0l2.1 4.4 5 .8q3.2.6.9 3.1L18.2 15l.8 5q.3 3-2.5 1.7L12 19.4l-4.5 2.3Q4.7 23 5 20l.8-5-3.6-3.7Q0 8.8 3.1 8.2l5-.8Z" fill="#ffcb37" stroke="#f49a16" stroke-width="1.4"/><path d="m9 10 2-4" stroke="#fff5ab"/>'
};
const icon=(name,size=24)=>'<svg class="icon" aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>';
const bi=([z,e])=>'<span class="bi"><span>'+z+'</span><small lang="en">'+e+'</small></span>';
const tile=(action,cls,ico,z,e,extra='')=>'<button class="'+cls+'" data-action="'+action+'" '+extra+'>'+(ico?icon(ico):'')+bi([z,e])+'</button>';
const sprite=i=>'<img draggable="false" alt="" src="art/small/sprite'+i+'.webp">';
const baseKey='little-fox-grade-one-v1', lastKey='little-fox-active-book';
const bookKey=id=>id===0?baseKey:'little-fox-book-'+id+'-v1';
function read(id){
  try{return JSON.parse(localStorage.getItem(bookKey(id))||'null');}catch{return null;}
}
let activeBook=0,key=baseKey;
const saved=books.map((_,i)=>read(i));
function bookLabel(i=activeBook){
  const g=Math.floor(i/2)+1;
  return [cn[g]+'年级'+(i%2?'下册':'上册'),'Grade '+g+' · Book '+(i%2+1)];
}
let state={current:0,muted:false,records:{}};

function save(){
  saved[activeBook]=state;
  try{localStorage.setItem(key,JSON.stringify(state));localStorage.setItem(lastKey,String(activeBook));}catch{}
}
function chooseBook(id,voice=true){
  document.body.classList.remove('on-shelf');
  activeBook=id;key=bookKey(id);
  ({units,lessons}=books[id]);
  const muted=state.muted;
  state=saved[id]||{current:null,records:{}};
  state.muted=muted;
  teacher.playbackRate=teacher.defaultPlaybackRate=state.slow?.82:1;
  enter(Math.max(0,lessons.findIndex(l=>l.saveId===state.current)),voice);
  scrollTo(0,0);
}
// Link to the sister site only online. Home copies have no science folder beside them.
const online=['yutianpang.com','www.yutianpang.com','yutianpangasu.github.io'].includes(location.hostname);
function shelf(){
  stop();
  if($('menu').open)$('menu').close();
  document.body.classList.add('on-shelf');
  document.title='选择年级 · Little Fox Math';
  $('grade').innerHTML=bi(['一年级至六年级','Grades 1–6']);
  $('grade').disabled=true;
  $('grade').removeAttribute('aria-label');
  const row=(i)=>{
    const r=saved[i],n=books[i].lessons.length;
    const done=Object.values(r?.records||{}).filter(x=>x.stars===5).length;
    const here=!!r&&i===activeBook;
    const label=bookLabel(i);
    return '<button class="volume '+(here?'selected':'')+'" data-action="book" data-index="'+i+'" aria-label="'+label.join(' · ')+', '+done+'/'+n+'">'+
      '<span class="vol-title">'+icon('book',22)+bi([i%2?'下册':'上册','Book '+(i%2+1)])+'</span>'+
      '<span class="vol-info">'+(here?'<span class="resume">'+bi(['继续','Resume'])+'</span>':'')+
      '<span class="vol-score">'+done+' / '+n+'</span></span>'+
      '<span class="rail"><i style="width:'+100*done/n+'%"></i></span></button>';
  };
  $('main').innerHTML='<div class="welcome"><div>'+bi(['选一选，你要学哪一册？','Choose your grade and book.'])+'</div>'+sprite(0)+'</div>'+
    '<div class="shelf-label">'+icon('book',22)+bi(['人教版 · 小学数学','Elementary Math'])+
    '<div>'+bi(['已完成课数 / 总课数','Lessons completed / total'])+'</div></div>'+
    '<div class="shelf-grid">'+times(6,i=>'<section class="grade-group g'+i+'"><h2><b>'+(i+1)+'</b>'+bi([cn[i+1]+'年级','Grade '+(i+1)])+'</h2><div>'+row(2*i)+row(2*i+1)+'</div></section>').join('')+'</div>'+
    (online?'<div class="subjects"><a href="../science/">'+bi(['科学','Science'])+'</a></div>':'');
  scrollTo(0,0);
}
const record=id=>state.records[lessons[id].saveId]??={mode:'learn',step:0,stars:0,answered:false};
const total=()=>Object.values(state.records).reduce((a,r)=>a+r.stars,0);
const completed=ids=>ids.filter(id=>record(id).stars===5).length;
let lessonNow,progress,question,numbered=[],revealed=false,solved=false,wrong=[],message,help=false;
const teacher=$('teacher');
// One active queue per interaction. Starting a new action cancels both languages.
let speechId=0;
function stop(){
  speechId++;
  teacher.onended=teacher.onerror=null;
  teacher.pause();
  document.body.classList.remove('talking');
  if('speechSynthesis' in window)speechSynthesis.cancel();
}
function spokenLine(){
  return question?.narration && !finished() && !solved && !revealed && !help ? question.narration : message;
}
function speak(...pairs){
  stop();
  if(state.muted)return;
  const id=speechId;
  const queue=pairs.flatMap(([zh,en])=>[
    {lang:'zh-CN',text:zh,src:clips[zh]},
    {lang:'en-US',text:en,src:clips['en:'+en]}
  ]);
  function next(){
    if(id!==speechId)return;
    teacher.onended=teacher.onerror=null;
    const item=queue.shift();
    if(!item){document.body.classList.remove('talking');return;}
    let handled=false;
    function fallback(){
      if(id!==speechId||handled)return;
      handled=true;
      teacher.onended=teacher.onerror=null;
      if(!('speechSynthesis' in window))return next();
      const voice=new SpeechSynthesisUtterance(item.text);
      voice.lang=item.lang;
      voice.rate=state.slow?.7:.85;
      voice.onend=voice.onerror=next;
      speechSynthesis.speak(voice);
    }
    if(!item.src)return fallback();
    teacher.onended=()=>{if(teacher.ended){handled=true;next();}};
    teacher.onerror=()=>{if(teacher.error)fallback();};
    teacher.src=item.src;
    if(state.slow)teacher.playbackRate=.82;
    teacher.play().then(()=>{
      if(id===speechId&&!handled)document.body.classList.add('talking');
    }).catch(err=>{if(err.name!=='AbortError')fallback();});
  }
  next();
}
function spokenCount(n){return pair(String(n),String(n));}
function header(){
  const label=bookLabel();
  $('grade').disabled=false;
  $('grade').innerHTML=bi(label)+icon('fold',19);
  $('grade').ariaLabel=label.join(' · ')+' · 切换课本 · Switch books';
  document.title=label[0]+' · '+lessonNow.title[0]+' · Little Fox Math';
  $('directory').innerHTML=icon('list',21)+bi(['课程目录','Lessons']);
  $('stars').innerHTML=icon('star',28)+total();
  $('stars').setAttribute('aria-label','我的星星 '+total()+' · My stars');
  $('sound').innerHTML=icon(state.muted?'mute':'volume');
  $('sound').ariaLabel=state.muted?'开启声音 · Sound on':'关闭声音 · Sound off';
  $('sound').ariaPressed=String(!state.muted);
}
const learning=()=>progress.mode==='learn';
const finished=()=>progress.mode==='done';
function enter(id,voice=true){
  state.current=lessons[id].saveId; lessonNow=lessons[id];progress=record(id);reset(voice);
}
function reset(voice=true){
  stop();
  checkState=0;numbered=[];revealed=false;wrong=[];help=false;solved=false;
  question=learning()?lessonNow.example:lessonNow.questions[progress.step];
  solved=progress.mode==='practice'&&!!progress.answered;
  message=finished()?finishMessage():learning()?lessonNow.intro:solved?question.feedback:question.prompt;
  draw();save();
  if(voice)speak(spokenLine());
}
function finishMessage(){
  return total()===lessons.length*5?pair('你完成了全书的练习！','You finished the whole book!'):pair('真棒，这一课完成了！','Great work! Lesson complete!');
}
function promptHTML(){
  return '<div class="guide"><div class="fox">'+sprite(0)+'</div><div class="bubble">'+
    '<div role="status" id="message">'+bi(message)+'</div><button class="listen" aria-label="先听中文，再听英语 · Listen in Mandarin, then English" data-action="listen">'+icon('volume',25)+'</button></div></div>';
}
function meadow({n,a}){
  return '<div class="meadow '+(n>5?'double':'')+'" style="--n:'+n+'">'+times(n,i=>{
    const order=numbered.indexOf(i)+1, two=n>5;
    const row=two&&i>=5?1:0, col=two?i%5:i;
    const fit=two?(row?n-5:5):n;
    const x=50+(col-(fit-1)/2)*(fit===5?17:20);
    const y=two?(row?91:60):(i%2?66:85)-(i===2?2:0);
    const type=a?a+3:[1,2,3,1,2][i%5];
    return '<button class="animal '+(order?'counted ':'')+(type===1&&col>=2?'flip':'')+'" data-action="tap" data-index="'+i+'" aria-label="'+animals[a][0]+(order?' '+order:'')+'" aria-pressed="'+!!order+'" style="left:'+x+'%;top:'+y+'%;--size:'+(two?26:(i%2?34:40))+'%">'+sprite(type)+(order?'<b>'+order+'</b>':'')+'</button>';
  }).join('')+'</div>';
}
function clockFace(h,m=0){
  const angle=2*Math.PI*(h+m/60)/12;
  return '<svg role="img" aria-label="钟面 · Clock face" class="clock" viewBox="0 0 220 220"><circle cx="110" cy="110" r="104" fill="#fff" stroke="#8062dd" stroke-width="10"/>'+
    times(12,i=>'<text x="'+(110+80*Math.sin(i*Math.PI/6))+'" y="'+(117-80*Math.cos(i*Math.PI/6))+'" text-anchor="middle" font-size="20" font-weight="800" fill="#393261">'+(i||12)+'</text>').join('')+
    '<g stroke-linecap="round"><path transform="rotate('+6*m+' 110 110)" d="M110 110V48" stroke="#2982db" stroke-width="7"/><path d="M110 110L'+(110+43*Math.sin(angle))+' '+(110-43*Math.cos(angle))+'" stroke="#f87451" stroke-width="10"/></g><circle cx="110" cy="110" r="6" fill="#3d396b"/></svg>';
}
function solid(i){
  const cube=(x,y,w,h,a,b,c)=>'<path fill="'+a+'" d="M'+x+' '+y+'h'+w+'v'+h+'H'+x+'Z"/><path fill="'+b+'" d="M'+x+' '+y+'l22-17h'+w+'l-22 17Z"/><path fill="'+c+'" d="M'+(x+w)+' '+y+'l22-17v'+h+'l-22 17Z"/>';
  return '<svg class="solid" viewBox="0 0 130 110">'+[cube(19,26,73,73,'#ff967b','#ffc1a3','#ed685b'),cube(4,42,99,51,'#5faef6','#97deff','#3875cf'),
    '<path fill="#18ae8a" d="M22 25H108V86A43 17 0 0 1 22 86Z"/><ellipse fill="#7fefd1" cx="65" cy="25" rx="43" ry="17"/>',
    '<circle cx="65" cy="55" r="47" fill="url(#ball)"/>'][i]+'</svg>';
}
const dots=(n,color='red')=>times(n,()=>'<i class="'+color+'"></i>').join('');
function diagram(v,show){
  if(v.card)return modelCard(v,show,question.answer);
  if(v.n)return meadow(v);
  let art='',exp=v.expression||'';
  if(v.hour)art=clockFace(v.hour);
  if(v.shapes)art='<div class="solids '+(v.join?'join':'')+'">'+v.shapes.map(solid).join('')+'</div>';
  if(v.rows)art='<div class="rows">'+v.rows.map((n,i)=>'<div>'+times(n,()=>sprite(i?4:1)).join('')+'</div>').join('')+'</div>';
  if(v.place!=null){
    const d=v.place;
    art='<div class="position dir'+d+'">'+sprite(1)+sprite(5)+'</div>'+(d>3?'<div class="flag" aria-hidden="true">⚑</div>':'');
  }
  if(v.line)art='<div class="line">'+times(5,i=>sprite(i===v.line-1?5:1)).join('')+'</div>';
  if(v.between||v.seq){
    const list=v.seq||times(v.between[1]-v.between[0]+1,i=>v.between[0]+i);
    art='<div class="numbers">'+list.map((x,i)=>'<b class="'+(v.between&&(!i||i===list.length-1)?'edge':'')+'">'+(x==='?'&&show?question.answer:x)+'</b>').join('')+'</div>';
  }
  if(v.dots){
    const [a,b,c=0]=v.dots;
    art='<div class="dots">'+(a+b+c?dots(a)+dots(b,'blue')+dots(c,'gone'):'<span class="zero">0</span>')+'</div>';
  }
  if(v.frames){
    art='<div class="frames">'+times(2,k=>'<div>'+times(10,i=>{
      const j=10*k+i;
      return dots(1,j>=v.frames?'empty':j<(v.red??10)?'red':'blue');
    }).join('')+'</div>').join('')+'</div>';
  }
  if(exp&&show)exp=exp.replace('?',question.answer);
  if(v.first!=null&&(help||show)){
    const first=exp.split(' ').slice(0,3).join(' ');
    art='<div class="step">'+first+' = '+v.first+'</div>';
  }
  return '<div class="diagram">'+art+(exp?'<div class="equation">'+exp+'</div>':'')+'</div>';
}
function progressLine(){
  const u=units[lessonNow.unit],pos=u.list.indexOf(lessonNow.id)+1;
  return '<div class="progress">'+icon('book',21)+bi(['第'+cn[lessonNow.unit+1]+'单元 · '+u.title[0],'Unit '+(lessonNow.unit+1)+' · '+u.title[1]])+
    '<div class="track">'+u.list.map(id=>'<i class="'+(record(id).stars===5?'passed':id===lessonNow.id?'current':'')+'"></i>').join('')+'</div>'+
    bi(['第 '+pos+' / '+u.list.length+' 课','Lesson '+pos+' of '+u.list.length])+'</div>';
}
function draw(){
  header();
  $('main').innerHTML='<svg height="0" width="0" style="position:absolute"><defs><radialGradient id="ball" cx=".3" cy=".25" r=".75"><stop stop-color="#fff4aa"/><stop offset=".6" stop-color="#ffc038"/><stop offset="1" stop-color="#ef8d0e"/></radialGradient></defs></svg>'+
    '<div class="heading"><h1>'+bi(lessonNow.title)+'</h1>'+
    '<div class="tabs">'+tile('learn',learning()?'active':'','book','学一学','Learn','aria-pressed="'+learning()+'"')+tile('practice',!learning()?'active':'','edit','练一练','Practice','aria-pressed="'+!learning()+'"')+'</div></div>'+
    (learning()?teachIntro():'')+
    '<section class="lesson"><div class="scene '+(finished()?'finish':question.visual.n?'':'board')+'">'+promptHTML()+
    (finished()?'<div class="reward">'+times(5,()=>icon('star',75)).join('')+'</div>':diagram(question.visual,revealed||solved))+
    '</div>'+(learning()&&revealed?walk():!learning()&&help?extraHelp():'')+'<div class="controls"></div></section>'+progressLine();
  controls();
}
function controls(){
  let html;
  if(finished()){
    const next=nextId();
    html=tile('retry','minor','repeat','再练一次','Try again')+
      (next===-1?tile('shelf','primary','book','选择课本','Choose book'):tile('nextLesson','primary','book','下一课','Next lesson'));
  }else if(learning()){
    const n=question.visual.n;
    html=tile('reset','minor','repeat',n?'重新数':'再学一次',n?'Count again':'Replay')+
      (n?'<div class="counter '+(n>5?'many':'')+'">'+times(n,i=>'<b class="'+(i<numbered.length?'lit':'')+'">'+(i+1)+'</b>').join('')+'</div>':'')+
      (!revealed?tile('explain','primary','tip','看讲解','Show me'):tile('practice','primary','play',progress.step>0&&progress.step<5?'继续练习':'开始练习',progress.step>0&&progress.step<5?'Resume':'Start practice'));
  }else{
    html='<div class="fraction">'+bi(['第 '+(progress.step+1)+' / 5 题','Question '+(progress.step+1)+' of 5'])+'</div>'+
      '<div class="answers">'+question.options.map((opt,i)=>{
        const correct=solved&&opt===question.answer;
        return '<button data-action="answer" data-index="'+i+'" class="'+(correct?'right':wrong.includes(i)?'wrong':'')+'" '+(solved||wrong.includes(i)?'disabled':'')+'>'+(Array.isArray(opt)?bi(opt):opt+(question.visual.hour?':00':''))+'</button>';
      }).join('')+'</div>'+
      (solved?tile('next','primary','check',progress.step===4?'完成':'下一题',progress.step===4?'Finish':'Next'):tile('hint','minor','tip',help?'听题目':'提示',help?'Question':'Hint'));
  }
  document.querySelector('.controls').innerHTML=html;
}
function nextId(){
  return lessons.find((l,i)=>i>lessonNow.id&&record(i).stars<5)?.id??lessons.find(l=>record(l.id).stars<5)?.id??-1;
}
function tap(i){
  if(solved)return;
  const idx=numbered.indexOf(i);
  if(idx!==-1){speak(spokenCount(idx+1));return;}
  numbered.push(i);
  const last=numbered.length===question.visual.n;
  if(last&&learning()){revealed=true;message=lessonNow.explain;}
  const line=last&&learning()?[message]:[];
  if(!learning()&&help){message=question.prompt;help=false;}
  draw();speak(spokenCount(numbered.length),...line);
  if(last&&learning())seeSteps();
  $('status').textContent=String(numbered.length);
  document.querySelector('.animal[data-index="'+i+'"]').focus({preventScroll:true});
}
function answer(i){
  if(solved||wrong.includes(i))return;
  if(question.options[i]!==question.answer){
    wrong.push(i);help=true;message=question.hint;
    draw();speak(pair('再试一次。','Try again.'),message);return;
  }
  solved=true;progress.answered=true;help=false;
  progress.stars=Math.max(progress.stars,progress.step+1);
  message=question.feedback;
  save();draw();speak(spokenLine());
  document.querySelector('[data-action=next]').focus({preventScroll:true});
}
function directory(summary=false){
  stop();
  const dialog=$('menu');
  const count=completed(lessons.map(l=>l.id));
  dialog.innerHTML='<div class="menu-head"><h2 id="menu-title">'+bi(summary?['我的进度','My progress']:['课程目录','Lessons'])+'</h2><button data-action="close" aria-label="关闭 · Close">'+icon('close')+'</button></div>'+
    '<button class="which-book" data-action="shelf">'+icon('book',20)+bi(bookLabel())+bi(['切换课本','Switch books'])+'</button>'+
    '<div class="summary">'+bi(['已完成 '+count+' / '+lessons.length+' 课',count+' of '+lessons.length+' lessons complete'])+
    '<span>'+icon('star')+total()+' / '+lessons.length*5+'</span></div><progress value="'+total()+'" max="'+lessons.length*5+'"></progress>'+
    '<div class="contents">'+units.map((u,i)=>'<details '+(i===lessonNow.unit&&!summary?'open':'')+'><summary><b>'+(i+1)+'</b>'+bi(u.title)+'<span>'+completed(u.list)+' / '+u.list.length+'</span>'+icon('fold',19)+'</summary>'+
      u.list.map(id=>'<button class="lesson-link '+(id===lessonNow.id?'here':'')+'" data-action="open" data-index="'+id+'">'+bi(lessons[id].title)+
        '<span class="pages">'+(lessons[id].pages.includes('–')?'pp. ':'p. ')+lessons[id].pages+'</span><span class="earned">'+(record(id).stars===5?icon('check',20):record(id).stars+'/5 '+icon('star',17))+'</span></button>').join('')+'</details>').join('')+'</div>';
  dialog.showModal();
  if(!summary)dialog.querySelector('.here').scrollIntoView({block:'nearest'});
}
document.addEventListener('click',event=>{
  const button=event.target.closest('button');
  if(!button||button.disabled)return;
  const i=Number(button.dataset.index);
  switch(button.dataset.action){
    case 'reload':location.reload();break;
    case 'shelf':pendingBook=null;shelf();break;
    case 'book':
      if(lessonsReady)chooseBook(i);
      else{
        pendingBook=i;
        $('main').querySelector('.welcome>div').innerHTML=bi(['正在打开课本…','Opening book…']);
      }
      break;
    case 'menu':directory();break;
    case 'progress':directory(true);break;
    case 'close':$('menu').close();break;
    case 'open':$('menu').close();enter(i);break;
    case 'sound':state.muted=!state.muted;header();save();speak(spokenLine());break;
    case 'listen':state.muted=false;header();save();speak(spokenLine());break;
    case 'learn':progress.mode='learn';reset();break;
    case 'practice':
      if(!learning()&&!finished()){speak(spokenLine());break;}
      if(progress.step>=5){progress.step=0;progress.answered=false;}
      progress.mode='practice';reset();break;
    case 'tap':tap(i);break;
    case 'reset':reset();break;
    case 'manipulate':
      button.closest('.changeable').outerHTML=manipulatives(button.getAttribute('aria-pressed')!=='true');
      document.querySelector('[data-action=manipulate]').focus({preventScroll:true});break;
    case 'reviewIdea':
      state.muted=false;header();save();speak(workshops[activeBook][relatedLesson().id][0]);break;
    case 'pace':
      state.slow=!state.slow;
      teacher.playbackRate=teacher.defaultPlaybackRate=state.slow?.82:1;
      button.innerHTML=bi(state.slow?['慢速','Slow']:['常速','Normal']);
      button.setAttribute('aria-pressed',String(state.slow));
      state.muted=false;header();save();speak(workshop()[0]);break;
    case 'hearIdea':state.muted=false;header();save();speak(workshop()[0]);break;
    case 'checkIdea':checkIdea(i);break;
    case 'unitPage':pageTurn(parseInt(units[lessonNow.unit].pages)+5);break;
    case 'bookPage':enlarged=false;pageTurn(parseInt(lessonNow.pages)+5);break;
    case 'zoomBook':enlarged=!enlarged;pageTurn(bookLeaf);break;
    case 'exitBook':$('textbook').close();break;
    case 'backPage':pageTurn(bookLeaf-1);break;
    case 'aheadPage':pageTurn(bookLeaf+1);break;
    case 'explain':
      if(question.visual.n)numbered=times(question.visual.n,j=>j);
      revealed=true;message=lessonNow.explain;draw();speak(spokenLine());seeSteps();break;
    case 'answer':answer(i);break;
    case 'hint':help=!help;message=help?question.hint:question.prompt;draw();speak(spokenLine());break;
    case 'next':
      if(!solved)return;
      progress.answered=false;
      if(++progress.step===5)progress.mode='done';
      reset();break;
    case 'retry':progress.answered=false;progress.step=0;progress.mode='practice';reset();break;
    case 'nextLesson':enter(nextId());break;
  }
});
$('menu').addEventListener('click',e=>{
  if(e.target===$('menu')){
    const r=e.target.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close();
  }
});
let last=saved[0]?0:-1;
try{const stored=localStorage.getItem(lastKey);if(stored!==null&&saved[Number(stored)])last=Number(stored);}catch{}
// Build the shelf as soon as the course list is ready. The two larger
// narration and teaching scripts are deferred until after this script.
let lessonsReady=false,pendingBook=null;
if(last<0)shelf();
document.addEventListener('DOMContentLoaded',()=>{
  if(typeof workshops==='undefined'||typeof clips==='undefined'){
    $('main').innerHTML=tile('reload','primary','repeat','课本加载失败，重试','Books unavailable. Retry');
    return;
  }
  for(const k in clips)if(!k.startsWith('en:'))clips[k]+='?voice=zf006';
  lessonsReady=true;
  if(last>=0){
    state.muted=!!saved[last].muted;
    chooseBook(last,false);
  }else if(pendingBook!==null)chooseBook(pendingBook);
});
