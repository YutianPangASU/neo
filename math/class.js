// Guided instruction uses the same book and lesson as the board. A check
// never consumes a scored question or discards a partially completed quiz.
let checkState=0, bookLeaf=0, enlarged=false;
const workshop=()=>workshops[activeBook][lessonNow.id];
function relatedLesson(){
  // Review questions may come from another unit entirely.
  if(!question.hint||question.hint[0]===lessonNow.hint?.[0])return lessonNow;
  return lessons.find(l=>l.hint?.[0]===question.hint[0]&&l.id!==lessonNow.id);
}
function extraHelp(){
  const l=relatedLesson();
  if(!l)return '';
  const [idea,,,,,demo]=workshops[activeBook][l.id];
  return '<aside class="coach extraHelp"><div class="coach-head">'+bi(['一起回顾 · '+l.title[0],'Review · '+l.title[1]])+
    '<button class="listen" data-action="reviewIdea" aria-label="听讲解 · Listen">'+icon('volume',21)+'</button></div>'+
    bi(idea)+'<details><summary>'+bi(['回看例题步骤','Revisit the example steps'])+'</summary><div>'+notation(demo)+'</div></details></aside>';
}
const safeMath=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function notation(s){
  return s.includes('~') ? bi(safeMath(s).split('~')) : safeMath(s);
}
function teachIntro(){
  const page=lessonNow.pages;
  return '<section class="coach"><div class="coach-head">'+bi(['先弄明白','The big idea'])+
    '<button class="listen" data-action="hearIdea" aria-label="听讲解 · Listen to the explanation">'+icon('volume',22)+'</button>'+
    tile('pace','pace','',state.slow?'慢速':'常速',state.slow?'Slow':'Normal','aria-pressed="'+!!state.slow+'"')+
    (typeof pageCounts!=='undefined'?tile('bookPage','source','book','课本第 '+page+' 页','Textbook · p. '+page):'')+
    '</div>'+bi(workshop()[0])+'</section>';
}
function walk(){
  const trace=workshop()[5];
  const stages=trace.includes('~')?[trace]:trace.split(' → ');
  const ans=question.answer;
  const result=ans==null?'':Array.isArray(ans)?bi(ans.map(s=>safeMath(String(s)))):safeMath(String(ans))+(question.visual.hour?':00':'');
  return '<section class="walkthrough"><div class="working">'+bi(['例题分解','Work it out'])+
    '<ol>'+stages.map(s=>'<li>'+notation(s)+'</li>').join('')+'</ol>'+
    (result?'<div class="summaryanswer">'+icon('check',22)+result+'</div>':'')+
    manipulatives()+'</div><div id="mini">'+mini()+'</div></section>';
}
function mini(){
  const [,q,a,b,proof]=workshop();
  const order=(lessonNow.id+activeBook)%2?[b,a]:[a,b];
  return bi(['换一道试试','Try a new example'])+'<div class="cq">'+notation(q)+'</div><div class="choices">'+order.map((s,i)=>
    '<button data-action="checkIdea" data-index="'+i+'" class="'+(checkState&&((s===a)=== (checkState===1))?(s===a?'good':'oops'):'')+'" '+(checkState===1||checkState===-1&&s===b?'disabled':'')+'>'+notation(s)+'</button>').join('')+
    '</div><div role="status" class="reason">'+(checkState===1?icon('check',20)+notation(proof):checkState===-1?bi(['看看这一步，再试试。','Look at this clue and try again.'])+notation(proof):'')+'</div>';
}
function checkIdea(i){
  const good=i===(lessonNow.id+activeBook)%2;
  checkState=good?1:-1;
  $('mini').innerHTML=mini();
  speak(good?pair('答对了！','Well done!'):pair('再试一次。','Try again.'),...(!good?[workshop()[0]]:[]));
}
function pageTurn(p){
  stop();
  const dialog=$('textbook'),max=pageCounts[activeBook];
  bookLeaf=Math.min(max,Math.max(1,p));
  const page=bookLeaf-5;
  const label=page>=2&&bookLeaf<=max-2?['第 '+page+' 页','Page '+page]:['原书','Original book'];
  const go=(act,z,e,off)=>tile(act,'source','',z,e,off?'disabled':'');
  dialog.innerHTML='<div class="menu-head"><h2>'+bi(bookLabel())+'</h2>'+
    '<button data-action="exitBook" aria-label="关闭 · Close">'+icon('close')+'</button></div>'+
    '<div class="pager">'+go('backPage','上一页','Previous',bookLeaf===1)+
    '<label>'+bi(label)+'<select aria-label="翻页 · Go to page" id="leaf">'+times(max,i=>'<option value="'+(i+1)+'" '+(i+1===bookLeaf?'selected':'')+'>PDF '+(i+1)+'</option>').join('')+'</select></label>'+
    go('aheadPage','下一页','Next',bookLeaf===max)+go('zoomBook',enlarged?'还原':'放大',enlarged?'Fit':'Zoom')+'</div>'+
    '<div class="leaf"><img style="width:'+(enlarged?'210':'100')+'%" src="pages/'+activeBook+'/'+bookLeaf+'.webp" alt="'+label.join(' · ')+'"></div>'+
    '<div class="pager">'+go('unitPage','单元开头','Unit start')+go('bookPage','回到例题','Lesson page')+go('exitBook','继续上课','Back to class')+'</div>';
  $('leaf').onchange=e=>pageTurn(+e.target.value);
  if(!dialog.open)dialog.showModal();
}
function seeSteps(){
  const s=document.querySelector('.walkthrough');
  if(s&&s.getBoundingClientRect().bottom>innerHeight)s.scrollIntoView({block:'nearest'});
}

// A child can change one feature at a time and see what stays equal.
function manipulatives(switched=false){
  const key=activeBook+':'+lessonNow.id;
  const parts=(n,d,accent=0)=>'<span class="partition">'+times(d,i=>'<i class="'+(i<n?(i<n-accent?'used':'second'):'')+'"></i>').join('')+'</span>';
  const row=(label,bar)=>'<div class="modelrow"><strong>'+label+'</strong>'+bar+'</div>';
  let text,reverse,body;
  const fraction={
    '9:32':[1,2,1,3,'>'],'9:39':[1,2,1,3,'+'],'9:40':[1,2,1,3,'−'],
    '4:36':[1,5,1,2,'<'],'4:37':[1,5,2,5,'+'],'4:38':[1,1,1,3,'−']
  }[key];
  if(fraction){
    const [a,d,b,f,op]=fraction,den=d===f?d:d*f;
    const A=a*den/d,B=b*den/f;
    body=row(switched?A+'/'+den:a+'/'+d,parts(switched?A:a,switched?den:d))+
      row(op+' '+(switched?B+'/'+den:b+'/'+f),parts(switched?B:b,switched?den:f,B));
    if(switched&&['+','−'].includes(op)){
      const sum=op==='+'?A+B:A-B;
      body+=row('= '+sum+'/'+den,parts(sum,den,op==='+'?B:0));
    }
    text=['换成同样大的份','Use equal pieces'];reverse=['看原来的份','Original pieces'];
  }else if(['8:33','8:35','8:37'].includes(key)){
    const kind=lessonNow.id;
    const path=(d,c)=>'<path d="'+d+'" fill="'+c+'" stroke="#fff" stroke-width="2"/>';
    const labels=(a,x,y)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="#3b305b" font-size="15">'+a+'</text>';
    const base=kind===37?10:6;
    let shapes;
    if(kind===33){
      shapes=path('M85 20 H205 L165 100 H85Z','#7555d8')+path(switched?'M165 100 L205 20 V100Z':'M45 100 L85 20 V100Z','#148775');
    }else if(kind===35){
      shapes=path('M85 20 V100 H205Z','#7555d8')+(switched?path('M85 20 H205 V100Z','#148775'):'');
    }else{
      shapes=path('M50 100 L70 20 H150 L170 100Z','#7555d8')+(switched?path('M150 20 L170 100 H250 L270 20Z','#148775'):'');
    }
    body='<svg class="areaProof" viewBox="0 0 305 127" role="img" aria-label="面积拼图 · Area puzzle">'+shapes+
      labels(4,kind===37?38:kind===33&&!switched?45:68,62)+labels(switched?base:6,kind===37?(switched?160:110):kind===33&&!switched?105:145,119)+
      (kind===37&&!switched?labels(4,110,15):'')+'</svg>';
    if(switched)body+= '<strong>'+base+' × 4'+(kind===33?'':' ÷ 2')+' = '+question.answer+'</strong>';
    text=kind===33?['移动左边的小块','Move the left piece']:['拼上相同的一块','Join another copy'];
    reverse=['拆开看','Take apart'];
  }else if(['3:3','3:4','3:5','3:13','3:14','2:18','2:19','2:20','2:27','2:28','2:29'].includes(key)){
    const [groups,size]=({'3:3':[3,4],'3:4':[4,3],'3:5':[3,5],'3:13':[7,5],'3:14':[7,8],'2:18':[2,3],'2:19':[2,5],'2:20':[4,5],'2:27':[4,7],'2:28':[3,7],'2:29':[2,9]})[key];
    body='<div class="packets '+(switched?'separate':'')+'">'+times(groups,()=>'<span>'+times(size,()=>'<i></i>').join('')+'</span>').join('')+'</div><strong>'+(switched?groups+' × '+size+' = ':'')+groups*size+'</strong>';
    text=['分成一样多的组','Make equal groups'];reverse=['合在一起','Put together'];
  }else if(activeBook===0&&[31,32,33,35,38].includes(lessonNow.id)){
    let {frames,red}=question.visual;
    const a=Math.max(red,frames-red),b=frames-a;
    body=row(String(switched?10:a),parts(switched?10:a,10,switched?10-a:0))+
      row('+ '+(switched?frames-10:b),parts(switched?frames-10:b,10,b));
    text=['移几格凑成十','Move to fill ten'];reverse=['移回原处','Move back'];
  }else return '';
  return '<div class="changeable">'+body+tile('manipulate','source','repeat',...(switched?reverse:text),'aria-pressed="'+switched+'"')+'</div>';
}
