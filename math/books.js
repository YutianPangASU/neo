// Each book is a separate course. Preserve the original lesson order and IDs.
const books = [{units, lessons}];
{
const B = () => { units=[]; lessons=[]; books.push({units, lessons}); };
const tr = text => text.split('|');
const U = (p,name) => unit(...tr(name),String(p));
const round = n => Math.round(n*1e6)/1e6;
const range = (start,step=1) => times(6,i=>start+i*step);
const gcd = (a,b) => b ? gcd(b,a%b) : Math.abs(a);
const frac = (n,d) => {
  const f=gcd(n,d);
  return d===f?String(n/f):`${n/f}/${d/f}`;
};
const labels = text => text.split(';').map(tr);
function options(a,i){
  const delta = typeof a==='number' ? 10**(-((String(a).split('.')[1]||'').length)) : 1;
  const pos=(i+lessons.length+Math.floor(i/3))%3;
  if(typeof a==='number'){
    // Include place-value errors for larger numbers and decimals.
    const step=delta<1&&a>=1 ? delta*10 : a>=100 ? 10**Math.max(1,Math.floor(Math.log10(a))-1) : delta;
    const candidates=[a,round(a+step),round(a>=step||a<0?a-step:a+2*step)];
    return [0,1,2].map(j=>candidates[(j+3-pos)%3]);
  }
  const [n,d=1]=a.split('/').map(Number);
  const candidates=[a,frac(n+1,d),frac(n>1?n-1:n+2,d)];
  return [0,1,2].map(j=>candidates[(j+3-pos)%3]);
}
// Build a worked example and five distinct questions. A model can include
// a diagram, the expression, a solution step, and custom distractors.
// Speak the expression in Mandarin and English while leaving conventional math notation on screen.
function mathReading(expr){
  const numerals='零一二三四五六七八九';
  const integer=n=>{
    if(n<10)return numerals[n];
    const d=n>=1000?1000:n>=100?100:10;
    const head=n<20?'':numerals[Math.floor(n/d)];
    const rest=n%d;
    return head+({1000:'千',100:'百',10:'十'})[d]+
      (rest?(rest<d/10?'零':'')+(d>10&&rest>=10&&rest<20?'一':'')+integer(rest):'');
  };
  const decimal=number=>{
    const [whole,tenths]=number.split('.');
    return integer(+whole)+(tenths?'点'+tenths.split('').map(x=>numerals[+x]).join(''):'');
  };
  return expr.replace(/(\d+)\/(\d+)/g,(_,n,d)=>integer(+d)+'分之'+integer(+n))
    .replace(/(\d+)%/g,(_,n)=>'百分之'+integer(+n))
    .replace(/\d+(?:\.\d+)?/g,decimal).replaceAll(' ','')
    .replaceAll('+','加').replaceAll('−','减').replaceAll('×','乘').replaceAll('÷','除以')
    .replaceAll('(','，小括号，').replaceAll(')','，小括号结束，')
    .replaceAll('[','，中括号，').replaceAll(']','，中括号结束，')
    .replace('=?','等于几？');
}
function mathEnglish(expr){
  const symbols={'+':'plus','−':'minus','×':'times','÷':'divided by','%':'percent',
    '(':'open parenthesis',')':'close parenthesis','[':'open bracket',']':'close bracket'};
  return 'What is '+expr.slice(0,-3).replace(/(\d+)\/(\d+)/g,'$1 over $2')
    .replace(/[+−×÷%()[\]]/g,s=>' '+symbols[s]+' ').trim().replace(/ +/g,' ')+'?';
}
function L(page,title,prompt,method,values,build){
  const ask=tr(prompt), how=tr(method);
  const tasks=values.map((row,i)=>{
    let [text,answer,work,pic,choices]=build(...(Array.isArray(row)?row:[row]),i);
    if(typeof answer==='number') answer=round(answer);
    const q=Q(ask,{card:true,text,work,pic},answer,choices||options(answer,i));
    if(typeof text==='string' && text.endsWith('= ?') && /^[\d .+−×÷/%=?()[\]]+$/.test(text) && !/\d{5}/.test(text)){
      q.narration=pair(mathReading(text),mathEnglish(text));
    }
    q.hint=how; q.feedback=pair('答对了！','Well done!');
    return q;
  });
  lesson(...tr(title),String(page),ask,tasks[0],how,how,tasks.slice(1));
}
const solve='算一算，结果是多少？|What is the answer?';
const fill='空格里应该填几？|Which number is missing?';
const form=(text,a,work,pic,opts)=>[text+' = ?',a,work,pic,opts];
function arithmetic(p,title,how,op,rows,work){
  L(p,title,solve,how,rows, (a,b)=>form(`${a} ${op} ${b}`,
    {'+':a+b,'−':a-b,'×':a*b,'÷':a/b}[op],work?.(a,b)));
}
function convert(p,title,how,from,to,k,values){
  L(p,title,'换一换单位，填几呢？|Convert to the unit on the right.',how,values,
    a=>[`${a} ${from} = ? ${to}`,a*k,k>=1?`${a} × ${k}`:`${a} ÷ ${round(1/k)}`]);
}
function table(p,title,values){
  L(p,title,'每行一样多，一共有几个？|Equal rows. How many in all?',
    '每行的个数乘行数，就是总数。|Multiply the number in each row by the number of rows.',
    values,(a,b)=>form(`${a} × ${b}`,a*b,Array(b).fill(a).join(' + '),['grid',a,b]));
}
function R(p,title='总复习|Final review'){
  U(p,title);
  const sections=units.slice(0,-1);
  const pick=i=>lessons[sections[i%sections.length].list.at(-1)];
  const intro=pick(0);
  lesson('综合挑战','Mixed challenge',String(p),intro.intro,intro.example,intro.explain,intro.hint,
    times(5,i=>pick(Math.round((i+1)*(sections.length-1)/5)).questions[4-i]));
}
const point=(x,y)=>`(${x}, ${y})`;
const compareOptions=['<','=','>'];
const compareQ=(a,b)=>[`${a}  ?  ${b}`,compareOptions[Math.sign(a-b)+1],null,null,compareOptions];
const sortPrompt='选出合适的符号。|Choose the correct sign.';
const bars=(a,b,c)=>['bars',a,b,c];
const parts=(a,b)=>['parts',a,b];
const diff=(a,b)=>`${a} − ${b}`;
const mul=(a,b)=>`${a} × ${b}`;
const dims=[[6,4],[7,3],[8,5],[9,4],[12,6],[10,7]];
const rect=(a,b)=>['rect',a,b];
const circle=r=>['circle',r];
const tri=(a,b)=>['tri',a,b];
const compass=labels('北|North;东|East;南|South;西|West');
const shapeNames=labels('三角形|Triangle;正方形|Square;长方形|Rectangle;圆|Circle');

// Grade 1, second semester
B();
U(2,'认识图形（二）|Flat shapes');
L(2,'认一认平面图形|Name the shape','这是什么平面图形？|Which flat shape is this?',
 '数数边和角。正方形有四条相等的边和四个直角。|Count sides and corners. A square has four equal sides and four right angles.',
 [0,1,2,3,0,2],(s,i)=>['',shapeNames[s],null,['flat',s,i],shapeNames]);
L(3,'拼一拼|Joining shapes','两个一样的三角形拼一个正方形。需要几个三角形？|Two matching triangles make one square. How many triangles are needed?',
 '每个正方形用两个三角形。两个两个地数。|Count two triangles for each square.',
 [2,1,3,5,4,6],n=>['',n*2,Array(n).fill(2).join(' + '),['tiles',n]]);
U(8,'20 以内的退位减法|Subtraction within 20');
const borrow=(p,title,items)=>L(p,title,solve,
 '把十几分成十和几。先从十里减，再加上剩下的个位数。|Split off ten. Subtract from ten, then add back the ones.',
 items,(a,b)=>form(diff(a,b),a-b,`(10 − ${b}) + ${a-10}`,['take',a,b]));
borrow(10,'十几减 9|Subtracting 9',[14,11,16,13,18,15].map(a=>[a,9]));
borrow(13,'十几减 8、7、6|Subtracting 8, 7 or 6',[[13,8],[12,6],[15,7],[16,8],[11,7],[14,6]]);
borrow(17,'十几减 5、4、3、2|Subtracting 2 to 5',[[12,5],[11,2],[13,4],[11,3],[14,5],[12,4]]);
L(20,'相差多少|How many more?','上排比下排多几个？|How many more are in the top row?',
 '上下对齐，多出来的就是两排的差。|Line up the rows. Count the extras to find the difference.',
 [[8,5],[9,3],[7,6],[10,6],[6,4],[9,4]],(a,b)=>['',a-b,diff(a,b),['pairs',a,b]]);
U(27,'分类与整理|Sorting and organizing');
L(27,'分一分，数一数|Sort and count','有几个圆？|How many circles are there?',
 '按形状分组。大小和颜色不同的圆也算在一起。|Sort by shape. Count circles of every size and color.',
 [3,2,5,1,4,6],n=>['',n,null,['sort',n]]);
U(33,'100 以内数的认识|Numbers to 100');
L(34,'十和一|Tens and ones','每捆十根，一共多少根？|Each bundle has ten sticks. How many sticks in all?',
 '先数整捆的十，再加上单根的数。|Count the tens in bundles, then add the loose ones.',
 [[3,4],[2,7],[6,1],[4,0],[9,5],[10,0]],(a,b)=>['',a*10+b,`${a*10} + ${b}`,['sticks',a,b]]);
L(42,'比较两位数|Compare two-digit numbers',sortPrompt,
 '先比十位，十位一样再比个位。|Compare tens first. If they match, compare ones.',
 [[42,37],[25,52],[64,61],[90,89],[71,71],[58,59]],compareQ);
L(51,'摆一摆，想一想|Beads and digits','十位和个位一共要放几颗珠子？|How many beads do the two digits need in all?',
 '十位上的数字和个位上的数字相加。|Add the tens digit and the ones digit.',
 [31,42,50,26,73,18],n=>[String(n),Math.floor(n/10)+n%10,`${Math.floor(n/10)} + ${n%10}`]);
U(52,'认识人民币|Chinese money');
L(53,'元和角|Yuan and jiao','合起来一共是多少角？|How many jiao is this altogether?',
 '一元等于十角。先把元换成角，再相加。|One yuan is ten jiao. Convert to jiao, then add.',
 [[2,5],[1,2],[3,6],[4,5],[6,1],[8,9]],(a,b)=>[[`${a} 元 ${b} 角`,`${a} yuan ${b} jiao`],10*a+b,`${a*10} + ${b}`]);
L(57,'买东西，找零钱|Making change','付十元，应该找回几元？|Pay with 10 yuan. How many yuan come back?',
 '付的钱减去标价，就是要找回的钱。|Subtract the price from the amount paid.',
 [6,3,8,5,9,2],n=>['',10-n,diff(10,n),['tag',n]]);
U(61,'100 以内的加法和减法（一）|Adding and subtracting to 100');
arithmetic(62,'整十数相加|Adding tens','个位不动，先算有几个十。|Keep the ones. Add the tens.','+',[[20,30],[30,40],[40,10],[50,40],[60,20],[70,30]],(a,b)=>`(${a/10} + ${b/10}) × 10`);
arithmetic(65,'凑十进位|Make the next ten','先补到下一个整十数，再加剩下的。|Make the next ten, then add what remains.','+',[[28,5],[36,7],[47,6],[65,9],[79,4],[56,8]],(a,b)=>`${a+10-a%10} + ${b+a%10-10}`);
arithmetic(70,'退位减法|Crossing a ten','先减到整十数，再减剩下的。|Subtract down to a multiple of ten. Then subtract the rest.','−',[[34,8],[21,6],[43,7],[52,9],[61,5],[80,3]],(a,b)=>diff(a-a%10,b-a%10));
U(83,'找规律|Patterns');
L(83,'重复的图案|Repeating patterns','接下来是哪个图形？|Which shape comes next?',
 '找到重复的一组，再从头看一遍。|Find the repeating group and start it again.',
 [[0,1],[2,3],[1,3,0],[3,2,2],[0,3,1],[3,0,2]],(...args)=>{const a=args.slice(0,-1);return ['',shapeNames[a[0]],null,['pattern',...a,...a],shapeNames]});
L(85,'数字规律|Number patterns',fill,'看看每次增加或减少几。|Check how much the number changes each time.',
 [[2,2],[10,5],[15,-2],[3,3],[90,-10],[40,4]],(a,b)=>[times(4,i=>a+i*b).join('  ·  ')+'  ·  ?',a+4*b,`${a+3*b} ${b>0?'+':'−'} ${Math.abs(b)}`]);
R(90);

// Grade 2, first semester
B();
U(2,'长度单位|Length');
L(3,'量一量|Read a ruler','线段长几厘米？|How many centimeters long is the line?',
 '用右端的刻度减去左端的刻度。|Subtract the left reading from the right reading.',
 [[2,7],[0,6],[3,10],[1,9],[4,8],[2,5]],(a,b)=>['',b-a,diff(b,a),['ruler',a,b]]);
convert(4,'米和厘米|Meters and centimeters','一米等于一百厘米。|One meter equals 100 centimeters.','m','cm',100,[1,2,5,3,4,6]);
U(11,'100 以内的加法和减法（二）|Two-digit addition and subtraction');
arithmetic(14,'两位数进位加|Carry a ten','个位相加满十，就向十位进一。|When the ones make ten, carry a ten.','+',[[36,27],[25,38],[47,26],[18,55],[59,14],[24,69]],(a,b)=>`${a+b-a%10-b%10} + (${a%10} + ${b%10})`);
arithmetic(19,'两位数退位减|Regroup a ten','个位不够减，就从十位借一当十。|Trade one ten for ten ones before subtracting.','−',[[52,28],[61,34],[93,48],[50,17],[83,56],[72,39]],(a,b)=>`${a-b-a%10+b%10-10} + (${10+a%10} − ${b%10})`);
L(28,'加减两步算|Two-step sums',solve,'先算前两项，再用结果减第三项。|Add the first two numbers, then subtract the third.',
 [[20,35,14],[19,26,30],[46,18,32],[25,25,17],[18,46,9],[54,38,55]],(a,b,c)=>form(`${a} + ${b} − ${c}`,a+b-c,diff(a+b,c)));
U(38,'角的初步认识|Angles');
const angleNames=labels('锐角|Acute;直角|Right;钝角|Obtuse');
L(40,'和直角比一比|Compare angles','这是哪一种角？|What kind of angle is shown?',
 '和直角比，小的是锐角，大于直角又小于平角的是钝角。|An acute angle is smaller than a right angle. An obtuse angle is between a right and a straight angle.',
 [45,90,125,60,140,30],a=>['',angleNames[1+Math.sign(a-90)],null,['angle',a],angleNames]);
U(46,'表内乘法（一）|Multiplication facts I');
table(47,'几个几|Equal groups',[[3,2],[4,3],[2,5],[1,6],[3,4],[2,3]]);
table(52,'二到六的口诀|Facts through six',[[5,4],[6,5],[4,4],[6,6],[5,5],[6,3]]);
L(58,'乘加和乘减|Multiply then add',solve,'先算几组一样多的，再加上多出的几个。|Multiply the equal groups first, then add the extras.',
 [[3,4,2],[5,4,3],[2,6,1],[6,4,5],[4,3,2],[5,5,4]],(a,b,c)=>form(`${a} × ${b} + ${c}`,a*b+c,`${a*b} + ${c}`));
U(68,'观察物体（一）|Looking from different sides');
L(68,'从哪面看|Which view?','从上面看，哪个图形是圆？|Which solid looks like a circle from above?',
 '圆柱的上下两个面是圆。从正上方看它的顶面。|A cylinder has circular ends. Look straight down at its top.',
 [1,0,2,1,0,2],(n,i)=>{const ids=i%2?[1,0]:[0,1];ids.splice(n,0,2);return ['',n+1,null,['solids',...ids],[1,2,3]]});
U(72,'表内乘法（二）|Multiplication facts II');
table(72,'七和八的口诀|Sevens and eights',[[7,4],[8,5],[7,6],[8,8],[7,7],[8,3]]);
table(78,'九的口诀|Nines',[[9,2],[9,6],[9,9],[9,3],[9,7],[9,8]]);
L(88,'量一量，比一比|Compare lengths','每段一样长，一共多少厘米？|Equal lengths. How many centimeters in all?',
 '每段的长度乘段数，得到总长度。|Multiply the length of one piece by the number of pieces.',
 [[5,3],[8,6],[7,4],[9,5],[6,6],[8,7]],(a,b)=>[Array(b).fill(a).join(' + '),a*b,mul(a,b)]);
U(90,'认识时间|Time');
L(90,'读钟面|Read the clock','分针从十二走了多少分钟？|How many minutes past the hour?',
 '分针每走一大格是五分钟。|Each large step of the minute hand is five minutes.',
 [15,25,40,5,55,30],(m,i)=>['',m,mul(m/5,5),['clock',3+i,m],[m,(m+5)%60,(m+55)%60].sort((a,b)=>a-b)]);
U(97,'数学广角 · 搭配（一）|Arrangements');
L(97,'排两位数|Build two-digit numbers','数字不能重复，能组成几个两位数？|How many two-digit numbers can you make without repeating a digit?',
 '轮流选十位，再从剩下的数字里选个位。|Take turns choosing the tens digit, then choose a remaining digit for the ones.',
 ['123','45','013','246','08','056'],s=>[s.split('').join('   '),(s.length-Number(s.includes('0')))*(s.length-1),s.split('').flatMap(a=>a==='0'?[]:s.split('').filter(b=>a!==b).map(b=>a+b)).join(' · ')]);
R(100);

// Grade 2, second semester
B();
U(2,'数据收集和整理|Organizing data');
const triplets=[[3,5,2],[4,7,3],[6,2,5],[2,5,7],[4,3,8],[7,6,3]];
L(2,'整理投票|Count the votes','每人投一票。共有几人投票？|One vote per person. How many people voted?',
 '每一栏是一组，把各组票数相加。|Add the votes from all three groups.',triplets,(a,b,c)=>['',a+b+c,`${a} + ${b} + ${c}`,bars(a,b,c)]);
U(7,'表内除法（一）|Division facts I');
const divHint='想乘法，除数乘几等于被除数？|What number times the divisor gives the dividend?';
function divide(p,title,rows){
 L(p,title,solve,divHint,rows,(a,b)=>form(`${a*b} ÷ ${a}`,b,mul(a,b)+' = '+a*b,['grid',a,b]));
}
divide(8,'平均分|Sharing equally',[[3,4],[4,3],[2,4],[5,2],[2,6],[3,5]]);
divide(18,'用口诀求商|Divide with facts',[[6,3],[5,4],[6,5],[4,4],[3,6],[6,6]]);
U(28,'图形的运动（一）|Moving shapes');
const movements=labels('平移|Slide;旋转|Turn;放大|Enlarge');
L(30,'平移和旋转|Slide or turn','左边的图案怎样变成右边的图案？|How does the left shape change into the right one?',
 '平移不改变朝向，旋转绕着一点转，放大会变大。|A slide keeps the orientation. A turn spins around a point. Enlargement changes size.',
 [0,90,0,180,270,360],(a,i)=>['',movements[a===360?2:+!!a],null,['turn',a,i],movements]);
U(36,'表内除法（二）|Division facts II');
divide(37,'七到九的除法|Divide by 7, 8 and 9',[[7,5],[9,7],[8,4],[7,8],[9,6],[8,8]]);
U(46,'混合运算|Order of operations');
L(47,'先乘除后加减|Multiply first',solve,'没有括号时，先算乘除，再算加减。|Without parentheses, multiply and divide before adding or subtracting.',triplets,(a,b,c)=>form(`${a} + ${b} × ${c}`,a+b*c,`${a} + ${b*c}`));
L(48,'小括号|Parentheses',solve,'先算小括号里的，再算外面的。|Calculate inside parentheses first.',triplets,(a,b,c)=>form(`(${a*b-c} + ${c}) ÷ ${a}`,b,`${a*b} ÷ ${a}`));
U(57,'有余数的除法|Remainders');
const remRows=[[14,4],[23,5],[18,7],[29,6],[37,8],[44,9]];
L(58,'剩下几个|Remainders','余数是多少？|What is the remainder?',
 '找不超过被除数的最大倍数。剩下的数要比除数小。|Find the greatest multiple that fits. The remainder must be smaller than the divisor.',
 remRows,(a,b)=>[`${a} ÷ ${b} = ${Math.floor(a/b)} … ?`,a%b,diff(a,a-a%b)]);
L(63,'坐船过河|How many boats?','左边是人数，右边是每船座位数。至少要几条船？|People on the left, seats per boat on the right. How many boats are needed?',
 '坐满的船算一算，有人剩下就再加一条船。|Count full boats. Add another if anyone is left.',remRows,(a,b)=>[`${a} ÷ ${b}`,Math.ceil(a/b),`${Math.floor(a/b)} + 1`]);
L(70,'小小设计师|Design a pattern','图案不断重复。指定位置是什么形状？|The pattern repeats. What shape goes in the given position?',
 '每三个一组。余几就看第几个，整除就看最后一个。|Use groups of three. The remainder gives the position. Zero means the last one.',
 [8,6,10,11,15,19],a=>[[`第 ${a} 个`,'Position '+a],shapeNames[(a-1)%3],`${a} ÷ 3 = ${Math.floor(a/3)} … ${a%3}`,['pattern',0,1,2,0,1,2],shapeNames.slice(0,3)]);
U(72,'万以内数的认识|Numbers to 10,000');
L(82,'千位和百位|Place value','百位上的数字是几？|Which digit is in the hundreds place?',
 '从右往左，第三位是百位。|Read from the right. The third digit is hundreds.',
 [4532,2051,3789,9120,6008,8450],n=>[String(n),Math.floor(n/100)%10,`${Math.floor(n/1000)*1000} + ${Math.floor(n/100)%10*100} + ${n%100}`]);
arithmetic(94,'整百数相加|Adding hundreds','先算有几个百，再把结果乘一百。|Add the hundreds, then multiply by 100.','+',[[500,700],[300,800],[1500,300],[2400,900],[800,600],[5300,700]],(a,b)=>`(${a/100} + ${b/100}) × 100`);
U(98,'克和千克|Grams and kilograms');
convert(100,'质量单位|Measuring mass','从千克换成克，要乘一千。|One kilogram equals 1,000 grams.','kg','g',1000,[2,3,1,5,4,8]);
U(106,'数学广角 · 推理|Reasoning');
L(106,'排除法|Elimination','每种图形只用一次。缺哪一个？|Use each shape once. Which is missing?',
 '从第一排里去掉第二排已有的图形。|Cross off the shapes already used in the second row.',
 [1,3,0,2,1,0],(a,i)=>['',shapeNames[a],null,['missing',a,i],shapeNames]);
R(110);

// Grade 3, first semester
B();
U(2,'时、分、秒|Hours, minutes and seconds');
convert(3,'分和秒|Minutes and seconds','一分钟有六十秒。|One minute is 60 seconds.','min','s',60,[3,2,5,8,4,10]);
L(4,'经过的时间|Elapsed time','从左边到右边经过几分钟？|How many minutes pass between these times?',
 '先算离整时还差几分钟，再加上整时后经过的分钟。|Count up to the next hour, then add the extra minutes.',
 [[45,5],[50,15],[35,10],[26,17],[40,25],[18,16]],(a,b)=>[`8:${a}  —  9:${String(b).padStart(2,'0')}`,60-a+b,`60 − ${a} + ${b}`]);
U(9,'万以内的加法和减法（一）|Mental arithmetic');
arithmetic(10,'拆开口算|Mental addition','把第二个数拆成整十数和个位数，分两次加。|Split the second number into tens and ones. Add them in turn.','+',[[37,26],[42,29],[75,19],[35,47],[56,33],[68,24]],(a,b)=>`${a+b-b%10} + ${b%10}`);
arithmetic(12,'整十数相减|Subtracting tens','先把两个数都看成几个十，相减后再乘十。|Subtract in tens, then multiply by ten.','−',[[520,180],[860,320],[430,270],[710,260],[780,490],[650,360]],(a,b)=>`(${a/10} − ${b/10}) × 10`);
U(21,'测量|Measurement');
convert(22,'厘米和毫米|Centimeters and millimeters','一厘米等于十毫米。|One centimeter is ten millimeters.','cm','mm',10,[4,7,9,14,32,23]);
convert(26,'千米和米|Kilometers and meters','从千米换成米，要乘一千。|One kilometer equals 1,000 meters.','km','m',1000,[5,3,6,2,9,7]);
convert(31,'吨和千克|Tonnes and kilograms','一吨等于一千千克。|One tonne equals 1,000 kilograms.','t','kg',1000,[3,1,6,4,7,5]);
U(36,'万以内的加法和减法（二）|Written addition and subtraction');
const three=[[475,269],[628,174],[803,267],[962,538],[745,486],[616,369]];
arithmetic(36,'三位数相加|Add three-digit numbers','相同数位对齐，哪一位满十就向前一位进一。|Line up place values. Carry whenever a column reaches ten.','+',three,(a,b)=>`${a+b-b%100} + ${b%100}`);
arithmetic(41,'三位数相减|Subtract three-digit numbers','不够减就退一。用差加减数来验算。|Regroup as needed. Add the difference back to check.','−',three,(a,b)=>`${a-b} + ${b} = ${a}`);
U(50,'倍的认识|Multiples');
L(51,'是几倍|How many times as many?','蓝条是红条的几倍？|How many times as long is the blue bar?',
 '把短条看作一份，长条里有几份就是几倍。|Count how many copies of the short bar fit the long one.',
 [3,2,4,6,5,7],a=>['',a,`${a*3} ÷ 3`,['multiple',a]]);
U(56,'多位数乘一位数|Multiplying by one digit');
const expand=(a,b)=>`${a-a%10} × ${b} + ${a%10} × ${b}`;
arithmetic(60,'笔算乘法|Written multiplication','从个位乘起，满几十就向前进几。|Start with the ones and carry the tens.','×',[[27,4],[123,3],[46,7],[256,4],[318,5],[184,6]],expand);
arithmetic(66,'有零的乘法|Multiplying with zeros','零乘任何数都是零。不要漏掉数位上的零。|Zero times any number is zero. Keep the place of each zero.','×',[[203,3],[105,6],[320,4],[402,5],[180,7],[607,3]],expand);
L(77,'数字编码|Number codes','前两位是年级，中间两位是班级。是几班？|The first pair gives the grade, the next gives the class. Which class?',
 '按两位分组，读中间的一组。|Group digits in pairs. Read the middle pair.',
 ['030521','020312','040709','060208','010411','050631'],s=>[s,+s.slice(2,4),s.match(/../g).join(' · ')]);
U(79,'长方形和正方形|Rectangles and squares');
L(83,'长方形周长|Rectangle perimeter','绕一周有多长？|What is the perimeter?',
 '长和宽各有两条，先相加再乘二。|Add length and width, then double the sum.',dims,(a,b)=>['',2*(a+b),`(${a} + ${b}) × 2`,rect(a,b)]);
L(84,'正方形周长|Square perimeter','正方形的周长是多少？|What is the perimeter of the square?',
 '四条边一样长，边长乘四。|All four sides are equal. Multiply one side by four.',
 [6,3,5,12,9,15],a=>['',4*a,mul(a,4),rect(a,a)]);
U(89,'分数的初步认识|First fractions');
const fractions=[[1,3],[2,5],[3,8],[3,4],[5,6],[4,7]];
L(90,'涂了几分之几|Shaded fractions','蓝色占整个长条的几分之几？|What fraction of the strip is blue?',
 '分母是平均分的份数，分子是涂色的份数。|The denominator counts all equal parts. The numerator counts shaded parts.',
 fractions,(a,b)=>['',frac(a,b),null,parts(a,b)]);
L(96,'同分母分数相加|Adding like fractions',solve,'每一份一样大，分母不变，分子相加。|The pieces have the same size. Add only the numerators.',
 [[1,2,5],[1,1,3],[2,3,7],[3,4,8],[2,1,4],[4,2,7]],(a,b,c)=>form(`${a}/${c} + ${b}/${c}`,frac(a+b,c),`(${a} + ${b})/${c}`,parts(a,c,b)));
U(104,'数学广角 · 集合|Sets');
L(104,'重复的部分|Overlapping sets','左边和右边的总人数已标出。两组一共有几人？|The group totals are shown. How many different people are there?',
 '两个总数相加，中间重复计算的人数减去一次。|Add the totals and subtract the overlap once.',
 [[7,5,2],[8,6,3],[9,4,1],[12,10,5],[16,14,4],[10,7,6]],(a,b,c)=>['',a+b-c,`${a} + ${b} − ${c}`,['venn',a,b,c]]);
R(108);

// Grade 3, second semester
B();
U(2,'位置与方向（一）|Directions');
L(3,'辨认方向|Compass points','地图上方是北。小旗在哪个方向？|North is up. Which direction is the flag from the center?',
 '上北下南，左西右东。|North is up, south down, west left and east right.',
 [0,1,3,0,2,1],(d,i)=>['',compass[d],null,['compass',d,36+4*i],compass]);
const diagNames=labels('东北|NE;东南|SE;西南|SW;西北|NW');
L(6,'斜着看方向|Diagonal directions','小旗在中心的什么方向？|Which direction is the flag from the center?',
 '北和东之间是东北。用相邻的两个方向来命名。|Between north and east is northeast. Combine the two directions.',
 [0,3,1,2,0,3],(d,i)=>['',diagNames[d],null,['compass',d+.5,36+4*i],diagNames]);
U(11,'除数是一位数的除法|One-digit divisors');
arithmetic(12,'口算除法|Mental division','把整十数看成几个十，除完再添回个位的零。|Divide the number of tens, then put the zero back.','÷',[[120,3],[240,6],[350,7],[630,9],[480,8],[200,4]],(a,b)=>`${a/10} ÷ ${b} × 10`);
arithmetic(15,'笔算除法|Long division','从高位除起。商乘除数，应当得到原数。|Divide from the highest place. Multiply back to check.','÷',[[84,4],[96,3],[156,6],[428,4],[735,7],[816,8]],(a,b)=>`${a/b} × ${b} = ${a}`);
U(34,'复式统计表|Two-way tables');
L(34,'读两行数据|Reading a table','第二列的两个数相差多少？|Find the difference in the second column.',
 '先找第二列，再用这一列的大数减小数。|Locate column two. Subtract the smaller entry from the larger one.',
 triplets,(a,b,c)=>['',Math.abs(b-c),diff(Math.max(b,c),Math.min(b,c)),['data',a,b,c]]);
U(38,'两位数乘两位数|Two-digit multiplication');
arithmetic(41,'分两次乘|Partial products','先乘个位，再乘整十数，把两次的积相加。|Multiply by the ones and by the tens. Add the partial products.','×',[[23,12],[34,21],[41,13],[26,35],[58,14],[72,28]],(a,b)=>`${a*(b%10)} + ${a*(b-b%10)}`);
U(54,'面积|Area');
L(60,'长方形面积|Rectangle area','这个长方形的面积是多少？|Find the rectangle’s area.',
 '长乘宽，得到里面有多少个单位正方形。|Multiply length by width to count unit squares.',dims,(a,b)=>['',a*b,mul(a,b),rect(a,b)]);
convert(63,'面积单位|Square units','一平方分米里有十行，每行十个一平方厘米。|A square decimeter has ten rows of ten square centimeters.','dm²','cm²',100,[2,4,6,9,12,5]);
U(70,'年、月、日|Calendar and time');
L(71,'月历里的天数|Days in a month','这一年这个月有多少天？|How many days are in this month?',
 '四、六、九、十一月三十天。二月平年二十八天，闰年二十九天。|April, June, September and November have 30 days. February has 28 or 29 in a leap year.',
 [[2024,2],[2025,4],[2023,2],[2024,7],[2028,2],[2026,11]],(y,m)=>[`${y} / ${m}`,m===2?(y%4?28:29):[4,6,9,11].includes(m)?30:31,null,null,[28,29,30,31]]);
L(76,'二十四时计时法|24-hour time','下午这个时间，用二十四时计时法是几点？|What hour is this in 24-hour time?',
 '下午一点到六点，把钟面上的小时数加十二。|From 1 to 6 p.m., add twelve to the hour.',
 [2,4,1,6,3,5],a=>[[`下午 ${a} 时`,`${a} p.m.`],12+a,`${a} + 12`]);
U(84,'小数的初步认识|Meet decimals');
L(85,'十分之几|Tenths','用小数表示涂色部分。|Write the shaded part as a decimal.',
 '把一平均分成十份，每份是零点一。|Split one into ten equal parts. Each is 0.1.',
 [3,1,7,6,9,4],a=>['',a/10,a+'/10',parts(a,10)]);
arithmetic(88,'小数加法|Adding decimals','小数点对齐，再按相同数位相加。|Line up the decimal points. Add like places.','+',[[1.2,3.4],[2.5,1.7],[.6,.8],[3.9,2.4],[4.2,1.6],[7.7,.5]],(a,b)=>`(${a*10} + ${b*10}) ÷ 10`);
U(94,'数学广角 · 搭配（二）|Combinations');
L(95,'衣服搭配|Outfit choices','上衣和裤子各选一件，有几种搭配？|Choose one top and one pair of pants. How many outfits?',
 '每件上衣都能配所有的裤子，两种数量相乘。|Each top goes with every pair of pants. Multiply the counts.',
 [[3,2],[2,4],[5,3],[4,3],[6,2],[3,5]],(a,b)=>[[`上衣 ${a} · 裤子 ${b}`,`${a} tops · ${b} pairs of pants`],a*b,mul(a,b)]);
L(99,'我们的校园|Our campus','花坛里每平方米种一株花，需要几株？|Plant one flower per square meter. How many flowers fill the bed?',
 '先求花坛的面积，每平方米种一株。|Find the area in square meters. Each square meter holds one flower.',
 [[12,4],[8,7],[15,6],[11,9],[16,8],[18,4]],(a,b)=>['m',a*b,mul(a,b),rect(a,b)]);
R(101);

// Grade 4, first semester
B();
U(2,'大数的认识|Large numbers');
L(5,'万位和数级|Ten-thousands','万位上的数字是几？|Which digit is in the ten-thousands place?',
 '从右往左数，第五位是万位。|The fifth digit from the right is the ten-thousands place.',
 [356712,409687,1563208,743219,890030,7248652],a=>[String(a),Math.floor(a/10000)%10,`${Math.floor(a/10000)}  |  ${String(a).slice(-4)}`]);
L(13,'四舍五入|Rounding','四舍五入到万位，约是多少万？|Round to the nearest ten thousand. How many ten-thousands?',
 '看千位，满五就向万位进一。|Look at the thousands digit. Round up for five or more.',
 [76230,34500,185136,43998,55000,994001],a=>[String(a),Math.round(a/10000),`${a} ≈ ${Math.round(a/10000)*10000}`]);
L(33,'一亿有多大|One hundred million','一亿里有多少个这样的数？|How many of this number fit into 100 million?',
 '用一亿除以每一组的数量。|Divide 100 million by the size of one group.',
 [10000,100000,1000000,10000000,1000,100],a=>[String(a),1e8/a,'100000000 ÷ '+a]);
U(34,'公顷和平方千米|Land area');
convert(34,'公顷|Hectares','边长一百米的正方形，面积是一公顷。|A square 100 meters on a side covers one hectare.','ha','m²',10000,[1,3,5,8,12,24]);
convert(35,'平方千米|Square kilometers','每平方千米有一百公顷。|Each square kilometer contains 100 hectares.','km²','ha',100,[2,5,7,9,10,4]);
U(38,'角的度量|Measuring angles');
L(40,'读量角器|Use a protractor','从右边的零刻度开始，这个角是多少度？|Starting at zero on the right, how many degrees?',
 '一条边对准零刻度，沿同一圈读另一条边的刻度。|Align one ray with zero and follow the same scale to the other ray.',
 [60,120,30,150,90,45],a=>['',a,null,['protractor',a],[a,180-a===a?60:180-a,a===90?120:90].sort((a,b)=>a-b)]);
L(42,'平角|A straight angle','平角分成两部分，另一部分是多少度？|One part of a straight angle is shown. How many degrees remain?',
 '平角是一百八十度，减去已知的角。|A straight angle is 180°. Subtract the known angle.',
 [70,25,58,130,92,46],a=>[a+'° + ? = 180°',180-a,diff(180,a),['angle',a]]);
U(47,'三位数乘两位数|Three digits times two');
arithmetic(47,'笔算乘法|Partial products','把两位数拆成整十数和个位数，分别乘再相加。|Multiply by the tens and the ones separately, then add.','×',[[123,14],[235,12],[306,23],[450,16],[172,25],[381,32]],(a,b)=>`${a*(b-b%10)} + ${a*(b%10)}`);
L(52,'速度和路程|Speed and distance','按这个速度行驶，能走多少千米？|At this speed, how many kilometers will you travel?',
 '路程等于速度乘时间。|Distance equals speed times time.',
 [[65,3],[80,5],[45,4],[60,7],[90,8],[105,6]],(a,b)=>[`${a} km/h · ${b} h`,a*b,mul(a,b)]);
U(56,'平行四边形和梯形|Quadrilaterals');
const quads=labels('梯形|Trapezoid;平行四边形|Parallelogram;三角形|Triangle');
L(64,'找平行的边|Parallel sides','图中是哪种图形？|Which shape is shown?',
 '梯形只有一组对边平行，平行四边形有两组。|A trapezoid has exactly one parallel pair. A parallelogram has two.',
 [1,0,1,2,0,1],(a,i)=>['',quads[a],null,['quad',a,i],quads]);
U(71,'除数是两位数的除法|Two-digit divisors');
arithmetic(73,'整十数作除数|Divide by tens','被除数和除数同时除以十，商不变。|Divide both numbers by ten to keep the same quotient.','÷',[[180,30],[360,40],[420,70],[560,80],[240,60],[450,90]],(a,b)=>`${a/10} ÷ ${b/10}`);
arithmetic(76,'试商与验算|Estimate and check','先把除数看成接近的整十数试商，再用乘法检验。|Estimate with a nearby multiple of ten. Check by multiplying.','÷',[[156,26],[408,34],[336,42],[625,25],[504,28],[684,38]],(a,b)=>`${a/b} × ${b} = ${a}`);
U(94,'条形统计图|Bar charts');
L(96,'一格表示几|Read the scale','最高的一栏比最低的多几？|How much taller is the highest bar than the lowest?',
 '先读纵轴每格表示几，再用最大值减最小值。|Read the scale first. Subtract the minimum from the maximum.',
 triplets,(a,b,c)=>{const m=Math.max(a,b,c)*2,n=Math.min(a,b,c)*2;return ['',m-n,diff(m,n),['scaled',a,b,c]]});
U(104,'数学广角 · 优化|Optimization');
L(104,'合理安排时间|Plan your time','两件事同时开始，都完成至少要几分钟？|Two tasks start together. How many minutes until both are done?',
 '能同时完成的事，等用时较长的那件做完就行。|For simultaneous tasks, wait for the longer one to finish.',
 [[5,8],[10,3],[6,9],[15,8],[4,7],[12,11]],(a,b)=>[`${a} min · ${b} min`,Math.max(a,b),null,['parallel',a,b],b%2?[a+b,b,a]:[a,b,a+b]]);
R(109);

// Grade 4, second semester
B();
U(2,'四则运算|Four operations');
L(5,'逆运算|Inverse operations',fill,'积除以一个因数，就得到另一个因数。|Divide the product by one factor to find the other.',
 dims,(a,b)=>[`? × ${b} = ${a*b}`,a,`${a*b} ÷ ${b}`]);
L(8,'先算括号里的|Nested expressions',solve,'先算小括号，再算中括号，最后算外面。|Work from the innermost parentheses out through the brackets.',
 triplets,(a,b,c)=>form(`${a} × [${b} + (${c+4} − 4)]`,a*(b+c),mul(a,b+c)));
const towers=[[2,1,0,2],[1,1,3,0],[2,2,1,3],[1,0,2,0],[3,2,1,2],[0,2,0,1]];
U(13,'观察物体（二）|Views of solids');
L(13,'从上面看|Top view','每格的数字是积木高度。从上面能看到几个顶面？|Numbers show stack heights. How many top faces can you see?',
 '只要这一格有积木，从上面就能看到一个顶面。|Every nonempty square shows one top face, however tall the stack.',
 towers,(...v)=>{v.pop();return ['',v.filter(Boolean).length,v.map(x=>+!!x).join(' + '),['stacks',...v]]});
U(17,'运算律|Arithmetic laws');
L(17,'凑整百|Make a hundred',solve,'交换加数的位置，先把能凑成整百的两个数相加。|Reorder the addends to make 100 first.',
 [[38,51],[47,63],[16,74],[28,93],[65,84],[37,72]],(a,b)=>form(`${a} + ${b} + ${100-a}`,100+b,`100 + ${b}`));
L(26,'乘法分配律|Distributive law',solve,'提取相同的因数，把另外两个数相加。|Factor out the shared number and add the other two.',
 dims,(a,b)=>form(`${a} × ${b} + ${a} × ${10-b}`,a*10,mul(a,10)));
U(32,'小数的意义和性质|Decimal place value');
L(40,'比较小数|Compare decimals',sortPrompt,'整数部分相同，从十分位开始依次比较。|If the whole parts match, compare from the tenths onward.',
 [[.7,.65],[1.09,1.1],[.35,.305],[2.8,2.79],[.99,1],[4.06,4.6]],compareQ);
L(43,'移动小数点|Moving the point',solve,'乘十向右移一位，乘一百向右移两位。|Move the point one place right for ten, two for a hundred.',
 [[3.71,10],[.05,100],[2.81,100],[.47,10],[.048,100],[5.12,10]],(a,b)=>form(mul(a,b),a*b));
L(52,'小数的近似数|Rounding decimals','保留一位小数，结果是多少？|Round to one decimal place.',
 '看百分位，满五就向十分位进一。|Look at the hundredths digit. Round the tenths up for five or more.',
 [236,541,658,823,176,472],a=>[`${a/100} ≈ ?`,Math.round(a/10)/10]);
U(57,'三角形|Triangles');
L(60,'三角形的三条边|Triangle inequality','第三边最长是几？只选能围成三角形的整数。|What is the longest whole-number third side?',
 '两边的和必须大于第三边。用和减一。|The third side must be less than the sum. Subtract one from the sum.',
 dims,(a,b)=>[`${a} · ${b} · ?`,a+b-1,`${a} + ${b} − 1`]);
L(65,'内角和|Angle sum','第三个角是多少度？|How many degrees is the third angle?',
 '三角形内角和是一百八十度，减去两个已知角。|Subtract both known angles from 180°.',
 [[40,75],[60,60],[90,25],[45,70],[38,54],[105,32]],(a,b)=>[`${a}° + ${b}° + ? = 180°`,180-a-b,`180 − ${a} − ${b}`]);
U(69,'小数的加法和减法|Decimal sums and differences');
const decRows=[[3.5,1.26],[5.06,2.3],[7.48,3.7],[9.2,4.55],[8.12,1.08],[6.41,3.27]];
for(const op of ['+','−'])arithmetic(op==='+'?69:72,op==='+'?'小数相加|Decimal addition':'小数相减|Decimal subtraction',
 '小数点对齐，末尾缺位的地方可以补零。|Line up the points. Add trailing zeros to fill empty places.',op,decRows,
 (a,b)=>`${a.toFixed(2)} ${op} ${b.toFixed(2)}`);
U(79,'图形的运动（二）|Symmetry and translation');
L(79,'轴对称|Mirror symmetry','两个对应点在对称轴两边，相距几格？|How far apart are the mirror points in grid steps?',
 '两个对应点到对称轴的距离相等。把一边的距离加倍。|Both points are equally far from the axis. Double one distance.',
 [2,1,4,3,6,5],a=>['',a*2,mul(a,2),['mirror',a]]);
U(87,'平均数与条形统计图|Averages and bar charts');
L(87,'求平均数|Find the mean','这三个数的平均数是多少？|What is the mean of the three values?',
 '先算总和，再除以数据的个数。|Find the sum, then divide by the number of values.',
 [[3,5,7],[4,8,6],[3,2,7],[8,7,6],[2,3,4],[5,9,10]],(a,b,c)=>['',(a+b+c)/3,`(${a} + ${b} + ${c}) ÷ 3`,bars(a,b,c)]);
L(97,'营养午餐|Lunch combinations','米饭配一道菜，最少花几元？|Choose rice and one dish. What is the lowest cost in yuan?',
 '米饭价格固定，再加上最便宜的菜价。|Add the price of rice to the cheapest dish.',
 triplets,(a,b,c)=>[[`米饭 ¥2 · 菜 ¥${a} / ¥${b} / ¥${c}`,`Rice ¥2 · Dishes ¥${a} / ¥${b} / ¥${c}`],2+Math.min(a,b,c),'2 + '+Math.min(a,b,c)]);
U(99,'数学广角 · 鸡兔同笼|Chickens and rabbits');
L(99,'数头和脚|Heads and feet','鸡和兔在一起。有几只兔？|How many of the animals are rabbits?',
 '假设全是鸡，多出的脚数除以二就是兔子数。|Give each animal two legs. Divide the extra legs by two.',
 dims,(a,b)=>[[`${a} 个头 · ${2*(a+b)} 只脚`,`${a} heads · ${2*(a+b)} legs`],b,`(${2*(a+b)} − ${a} × 2) ÷ 2`]);
R(103);

// Grade 5, first semester
B();
U(2,'小数乘法|Decimal multiplication');
arithmetic(3,'小数乘整数|Decimals times integers','先按整数乘，再按小数位数点上小数点。|Multiply as whole numbers. Restore the decimal places.','×',[[1.2,4],[3.6,7],[2.4,8],[4.7,5],[.9,6],[6.5,3]],(a,b)=>`${Math.round(10*a)} × ${b} ÷ 10`);
arithmetic(5,'小数乘小数|Multiplying decimals','两个因数一共有几位小数，就从积的右边数出几位。|Count decimal places in both factors. Use that total in the product.','×',[[2.3,1.4],[1.5,2.4],[.8,.7],[3.4,1.2],[.6,2.5],[1.8,3.7]],(a,b)=>`${Math.round(10*a)} × ${Math.round(10*b)} ÷ 100`);
U(19,'位置|Coordinates');
L(19,'数对|Ordered pairs','哪个数对表示紫点的位置？|Which ordered pair locates the purple dot?',
 '先读列，再读行。第一个数表示横着走几格。|Read column then row. The first number tells how far across.',
 [[4,2],[1,5],[3,2],[5,4],[2,1],[3,5]],(a,b,i)=>{const opts=[point(a,b),point(b,a),point(a===5?4:a+1,b)];return ['',opts[0],null,['coord',a,b],opts.slice(i%3).concat(opts.slice(0,i%3))]});
U(24,'小数除法|Decimal division');
arithmetic(24,'小数除以整数|Decimal divided by an integer','商的小数点要和被除数的小数点对齐。|Align the quotient’s decimal point with the dividend’s.','÷',[[7.2,3],[12.6,6],[8.1,9],[3.6,4],[1.5,5],[6.4,8]],(a,b)=>`${round(a/b)} × ${b} = ${a}`);
arithmetic(28,'除数是小数|Decimal divisors','同时移动两个小数点，先把除数变成整数。|Shift both points equally to make the divisor a whole number.','÷',[[4.8,.6],[5.4,.9],[7.2,1.2],[9.6,.8],[4.2,.7],[2.7,.3]],(a,b)=>`${Math.round(10*a)} ÷ ${Math.round(10*b)}`);
L(33,'循环小数|Repeating decimals','循环节有几位？|How many digits are in the shortest repeating block?',
 '找出从头开始不断重复的最短一组数字。|Find the shortest group of digits that keeps repeating.',
 ['27','3','142','09','1234','56'],s=>['0.'+s.repeat(3)+'…',s.length,s]);
U(44,'可能性|Probability');
const colors=labels('红色|Red;蓝色|Blue;一样可能|Equally likely');
L(45,'摸球的可能性|Drawing a ball','随机摸一个球，哪种颜色更可能？|Which color is more likely in a random draw?',
 '每个球被摸到的机会相同。哪种颜色多，就更可能摸到它。|Each ball has the same chance. The more common color is more likely.',
 [[3,2],[1,4],[5,2],[3,3],[2,4],[4,1]],(a,b)=>['',colors[a===b?2:+(a<b)],null,['balls',a,b],colors]);
L(50,'掷一掷|Roll two dice','两枚骰子点数之和如图。有几种有序结果？|How many ordered rolls give this sum with two dice?',
 '第一枚从一试到六，第二枚也必须在一到六之间。|Try one through six on die one. Die two must also be one through six.',
 [5,2,7,10,4,9],a=>['? + ?  =  '+a,6-Math.abs(7-a),times(6,i=>i+1).filter(i=>a-i>=1&&a-i<=6).map(i=>point(i,a-i)).join(' ')]);
U(52,'简易方程|Equations');
L(52,'用字母表示数|Using variables','把给出的数代入，结果是多少？|Substitute the given value. What is the result?',
 '把字母换成已知数，先乘再加。|Replace the letter with its value. Multiply before adding.',
 range(2),(a)=>[`x = ${a}    3x + 5 = ?`,3*a+5,`3 × ${a} + 5`]);
L(67,'解方程|Solve for x','方程中的未知数是多少？|What is the value of x?',
 '等式两边先减去相同的数，再同时除以未知数的系数。|Subtract the same number on both sides. Then divide by the coefficient of x.',
 triplets,(a,b,c)=>[`${a}x + ${b} = ${a*c+b}`,c,`x = (${a*c+b} − ${b}) ÷ ${a}`]);
U(84,'多边形的面积|Polygon areas');
const areaAsk='这个图形的面积是多少？|Find the area of the shape.';
L(87,'平行四边形面积|Parallelogram area',areaAsk,'沿高剪开，拼成长方形。面积等于底乘高。|Rearrange as a rectangle. Multiply base by perpendicular height.',dims,(a,b)=>['',a*b,mul(a,b),['para',a,b]]);
L(89,'三角形面积|Triangle area',areaAsk,'两个一样的三角形拼成平行四边形。底乘高再除以二。|Two copies make a parallelogram. Halve base times height.',dims,(a,b)=>['',a*b/2,mul(a,b)+' ÷ 2',tri(a,b)]);
L(93,'梯形面积|Trapezoid area',areaAsk,'上底加下底，乘高再除以二。|Add the parallel sides, multiply by the height, then halve.',dims,(a,b)=>['',(a+b)*4/2,`(${a} + ${b}) × 4 ÷ 2`,['trap',a,b,4]]);
U(104,'数学广角 · 植树问题|Planting trees');
const trees=[[20,5],[42,6],[30,5],[48,8],[72,9],[90,10]];
L(104,'两端都种|Plant both ends','路长和间隔如图。一侧两端都种，需要几棵？|Length and spacing are shown. How many trees along one side including both ends?',
 '路长除以间隔得到段数，两端都种要加一。|Divide length by spacing and add one for the extra endpoint.',
 trees,(a,b)=>[`${a} m ÷ ${b} m`,a/b+1,`${a} ÷ ${b} + 1`]);
L(106,'围成一圈|Around a loop','沿环形路种树，周长除以间隔，需要几棵？|How many trees around a loop? Divide circumference by spacing.',
 '首尾是同一点。棵数正好等于间隔数。|The start and finish coincide. There is one tree per interval.',
 trees,(a,b)=>[`${a} m ÷ ${b} m`,a/b,`${a} ÷ ${b}`]);
R(109);

// Grade 5, second semester
B();
U(2,'观察物体（三）|Views of solids');
L(2,'根据高度搭积木|Build from a plan','数字是各格堆放的层数。一共需要几块？|Each number gives a stack height. How many cubes do you need?',
 '从上往下看，每个格子是一摞。把各摞高度相加。|Each square marks a stack. Add the heights of all stacks.',
 towers,(...a)=>{a.pop();return ['',a.reduce((x,y)=>x+y),a.join(' + '),['stacks',...a]]});
U(5,'因数和倍数|Factors and multiples');
L(6,'找因数|Find the factors','这个数有几个不同的正因数？|How many distinct positive factors does this number have?',
 '从一开始成对找因数。相同的因数只算一次。|Find factor pairs starting at one. Count a repeated factor only once.',
 [12,8,9,15,18,25],a=>{const fs=times(a,i=>i+1).filter(i=>a%i===0);return [String(a),fs.length,fs.join(' · ')]});
L(10,'三的倍数|Multiples of three','哪个数是三的倍数？|Which number is divisible by three?',
 '各位数字的和是三的倍数，原数就是三的倍数。|Check whether the digit sum is divisible by three.',
 [123,405,72,312,681,504],(a,i)=>{const opts=times(3,n=>a+n-i%3);return [opts.join(' · '),a,String(a).split('').join(' + '),null,opts]});
const primeOpts=labels('质数|Prime;合数|Composite;都不是|Neither');
L(14,'质数和合数|Prime or composite?','这是质数还是合数？|Is this prime, composite or neither?',
 '质数只有两个正因数，合数有更多。一既不是质数也不是合数。|Primes have two factors. Composites have more. One is neither.',
 [7,1,13,21,29,35],a=>{const fs=times(a,i=>i+1).filter(i=>a%i===0);return [String(a),primeOpts[fs.length===1?2:+(fs.length>2)],fs.join(' · '),null,primeOpts]});
U(18,'长方体和正方体|Cuboids and cubes');
L(23,'长方体表面积|Surface area','长方体表面积是多少？|Find the surface area of this cuboid.',
 '三组相对的面分别相等。三个不同方向的面面积相加，再乘二。|Opposite faces match. Add one face from each pair and double.',
 triplets,(a,b,c)=>['',2*(a*b+b*c+c*a),`(${a*b} + ${b*c} + ${c*a}) × 2`,['box',a,b,c]]);
L(29,'长方体体积|Volume','长方体体积是多少？|Find the volume of this cuboid.',
 '长乘宽得到一层的面积，再乘高。|Multiply length by width for the base. Then multiply by height.',
 triplets,(a,b,c)=>['',a*b*c,`${a} × ${b} × ${c}`,['box',a,b,c]]);
convert(38,'容积单位|Capacity','一升等于一千毫升。|One liter is 1,000 milliliters.','L','mL',1000,[2,4,3.5,1.2,6,.75]);
L(44,'探索图形|Painted cubes','大正方体外面全涂色，按图切开。几块小正方体没有涂色？|Paint all faces and cut the cube as shown. How many small cubes have no paint?',
 '每个方向去掉两端的一层。剩下的边长连乘三次。|Remove one layer from each end in every direction. Cube the remaining side length.',
 [4,2,3,5,6,7],n=>[`${n} × ${n} × ${n}`,(n-2)**3,`(${n} − 2)³`,['cut',n]]);
U(45,'分数的意义和性质|Understanding fractions');
L(49,'分数与除法|Fractions and division','平均分，每人得到多少？用最简分数表示。|Share equally. Give the amount per person in simplest form.',
 '被除数作分子，除数作分母。|The dividend is the numerator and the divisor the denominator.',
 fractions,(a,b)=>form(`${a} ÷ ${b}`,frac(a,b),null,parts(a,b)));
L(57,'等值分数|Equivalent fractions',fill,'分子和分母同时乘相同的非零数，大小不变。|Multiply top and bottom by the same nonzero number.',
 fractions,(a,b,i)=>[`${a}/${b} = ?/${b*(i+2)}`,a*(i+2),mul(a,i+2)]);
const pairs=[[12,18],[8,12],[9,15],[12,16],[15,20],[18,24]];
L(60,'最大公因数|Greatest common factor','这两个数的最大公因数是多少？|What is their greatest common factor?',
 '找出能把两个数都整除的数，选最大的。|Find all numbers that divide both. Choose the largest.',
 pairs,(a,b)=>[`${a} · ${b}`,gcd(a,b),times(a,i=>i+1).filter(i=>!(a%i||b%i)).join(' · ')]);
L(65,'约分|Simplify fractions','约成最简分数。|Reduce to lowest terms.',
 '分子分母同时除以最大公因数。|Divide both parts by their greatest common factor.',
 pairs,(a,b)=>[a+'/'+b,frac(a,b),`(${a} ÷ ${gcd(a,b)}) / (${b} ÷ ${gcd(a,b)})`]);
L(68,'最小公倍数|Least common multiple','最小公倍数是多少？|What is the least common multiple?',
 '依次列出较大数的倍数，找到第一个能被较小数整除的数。|List multiples of the larger number until the smaller divides one.',
 pairs,(a,b)=>[`${a} · ${b}`,a*b/gcd(a,b),times(a/gcd(a,b),i=>(i+1)*b).join(' · ')]);
L(77,'分数化小数|Fractions to decimals','把分数写成小数。|Write the fraction as a decimal.',
 '用分子除以分母。|Divide the numerator by the denominator.',
 [[3,5],[1,4],[3,8],[2,5],[3,4],[7,10]],(a,b)=>[a+'/'+b,a/b,`${a} ÷ ${b}`]);
U(83,'图形的运动（三）|Rotation');
L(83,'顺时针旋转|Clockwise turns','从正上方开始顺时针旋转，转了多少度？|Starting at the top, how many degrees clockwise?',
 '转四分之一圈是九十度，半圈是一百八十度。|A quarter turn is 90 degrees and a half turn is 180.',
 [1,2,3,1.5,.5,2.5],a=>['',a*90,mul(a,90),['compass',a],(a%1?[a*90,a*90-45,a*90+45]:[a*90-45,a*90+45,a*90])]);
U(89,'分数的加法和减法|Adding and subtracting fractions');
const unlike=[[1,2,1,3],[2,3,1,4],[3,4,1,6],[4,5,1,2],[5,6,1,3],[3,5,1,4]];
for(const k of [1,-1]){
 const op=k===1?'+':'−';
 L(k===1?93:97,k===1?'异分母加法|Adding unlike fractions':'异分母减法|Subtracting unlike fractions',solve,
 '先通分，再把分子相加或相减，最后约分。|Find a common denominator, combine numerators and reduce.',
 unlike,(a,b,c,d)=>{const m=b*d/gcd(b,d);return form(`${a}/${b} ${op} ${c}/${d}`,frac(a*d+k*b*c,b*d),`${a*m/b}/${m} ${op} ${c*m/d}/${m}`)});
}
L(102,'怎样通知最快|Pass on the news','一人开始，每人每分钟通知一个新人。几分钟后共有几人知道？|Start with one. Each person tells one new person per minute. How many know after the time shown?',
 '每过一分钟，知道消息的人数就翻倍。|The number of people who know doubles every minute.',
 [3,1,2,4,5,6],a=>[a+' min',2**a,Array(a).fill(2).join(' × ')]);
U(104,'折线统计图|Line graphs');
L(104,'看变化|Read a change','从第一天到第三天增加了多少？|How much did the value increase from day one to day three?',
 '读出起点和终点的数，用终点的数减起点的数。|Read the two endpoints. Subtract the first from the last.',
 [[2,3,6],[1,8,7],[2,6,5],[3,1,8],[2,4,9],[1,7,3]],(a,b,c)=>['',c-a,diff(c,a),['line',a,b,c]]);
U(112,'数学广角 · 找次品|Find the lighter item');
L(112,'天平找次品|Balance puzzle','有一个较轻的次品。至少称几次一定能找到？|Exactly one item is lighter. How many weighings guarantee finding it?',
 '每次尽量分成三组，两组等量上秤。看三的几次方能覆盖总数。|Split into thirds and weigh equal groups. Find the first power of three reaching the total.',
 [9,3,8,12,27,30],a=>{const n=Math.ceil(Math.log(a)/Math.log(3)-1e-9);return [String(a),n,Array(n).fill(3).join(' × ')+' ≥ '+a]});
R(115);

// Grade 6, first semester
B();
U(2,'分数乘法|Multiplying fractions');
L(2,'分数乘整数|Fractions times integers',solve,'整数和分子相乘，分母不变。能约分的先约分。|Multiply the numerator by the integer. Cancel common factors first.',
 fractions,(a,b,i)=>form(`${a}/${b} × ${b*(i+2)}`,a*(i+2),mul(a,i+2)));
L(5,'分数乘分数|Multiplying fractions',solve,'分子相乘，分母相乘，最后写成最简分数。|Multiply numerators and denominators separately, then reduce.',
 unlike,(a,b,c,d)=>form(`${a}/${b} × ${c}/${d}`,frac(a*c,b*d),`(${a} × ${c}) / (${b} × ${d})`));
U(18,'位置与方向（二）|Direction and distance');
L(18,'方向角|Bearings','从正北向东量，方向角是多少度？|Measure east from north. What is the angle?',
 '从北向东转过一个直角。用九十度减去图中和东向的夹角。|North to east is a right angle. Subtract the marked angle from 90°.',
 [30,45,60,25,10,55],a=>['',90-a,diff(90,a),['bearing',a]]);
L(20,'图上距离|Map distance','图上一厘米代表五千米，实际距离是几千米？|One centimeter represents 5 km. How far is it in kilometers?',
 '把量出的厘米数乘五。|Multiply the number of centimeters by five.',
 [4,2,7,8,3,6],a=>['',5*a,mul(a,5),['ruler',0,a]]);
U(27,'分数除法|Dividing fractions');
L(28,'倒数|Reciprocals','这个分数的倒数是多少？|What is the reciprocal?',
 '乘积是一的两个数互为倒数。交换分子和分母。|Reciprocals multiply to one. Swap the numerator and denominator.',
 fractions,(a,b)=>[a+'/'+b,frac(b,a),`${a}/${b} × ${b}/${a} = 1`]);
L(31,'除以分数|Divide by a fraction',solve,'除以一个非零分数，等于乘它的倒数。|Divide by a nonzero fraction by multiplying by its reciprocal.',
 unlike,(a,b,c,d)=>form(`${a}/${b} ÷ ${c}/${d}`,frac(a*d,b*c),`${a}/${b} × ${d}/${c}`));
U(46,'比|Ratios');
L(48,'化简比|Simplifying ratios','化成最简整数比，前项是多少？|Reduce the ratio to whole numbers. What is its first term?',
 '比的前项和后项同时除以最大公因数。|Divide both terms by their greatest common factor.',
 pairs,(a,b)=>[`${a} : ${b}`,a/gcd(a,b),`${a/gcd(a,b)} : ${b/gcd(a,b)}`]);
L(52,'按比分配|Divide in a ratio','按图中的比分配总数。第一份是多少？|Share the total in the given ratio. How much is the first share?',
 '总数除以总份数，再乘第一项。|Divide by the sum of the terms. Multiply by the first term.',
 triplets,(a,b,c)=>[[`总数 ${(a+b)*c} · ${a} : ${b}`,`Total ${(a+b)*c} · ${a} : ${b}`],a*c,`${(a+b)*c} ÷ ${a+b} × ${a}`]);
U(55,'圆|Circles');
const radii=[3,5,2,4,10,6];
L(56,'半径和直径|Radius and diameter','这个圆的直径是多少？|What is the diameter?',
 '圆的直径是半径的两倍。|The diameter is twice the radius.',
 radii,r=>['',2*r,mul(r,2),circle(r)]);
L(62,'圆的周长|Circumference','求周长，圆周率取三点一四。|Find the circumference. Use 3.14 for pi.',
 '直径乘圆周率，就是圆的周长。|Multiply the diameter by pi.',
 radii,r=>['',6.28*r,mul(2*r,3.14),circle(r)]);
L(66,'圆的面积|Circle area','求面积，圆周率取三点一四。|Find the area. Use 3.14 for pi.',
 '半径乘半径，再乘圆周率。|Square the radius, then multiply by pi.',
 radii,r=>['',3.14*r*r,`3.14 × ${r}²`,circle(r)]);
L(78,'确定起跑线|Track stagger','两个半圆组成一个圆。半径增加后，一圈多几米？圆周率取三点一四。|The bends make one circle. How many extra meters per lap for this radius increase? Use 3.14.',
 '直道一样长。用半径之差乘二，再乘圆周率。|The straights are equal. Double the change in radius and multiply by pi.',
 [1,2,3,1.5,2.5,4],a=>['Δr = '+a+' m',6.28*a,`2 × ${a} × 3.14`]);
U(80,'百分数（一）|Percentages');
const percent=[[80,25],[240,15],[60,30],[180,20],[350,10],[120,75]];
L(82,'小数化成百分数|Write a percent',fill,'小数化成百分数，乘一百再添上百分号。|Multiply by 100 and write the percent sign.',
 [.35,.07,.8,1.2,.625,.91],a=>[a+' = ?%',100*a,mul(a,100)]);
L(85,'求一个数的百分之几|Percent of a number',solve,'把百分数化成小数，再乘总数。|Convert the percentage to a decimal. Multiply by the total.',
 percent,(a,b)=>form(`${a} × ${b}%`,a*b/100,mul(a,b/100)));
U(94,'扇形统计图|Pie charts');
L(94,'部分和整体|Part and whole','蓝色部分有多少？|How many does the blue sector represent?',
 '总数乘蓝色扇形所占的百分比。|Multiply the total by the percentage in blue.',
 percent,(a,b)=>[[`总数 ${a}`,'Total '+a],a*b/100,mul(a,b/100),['pie',b]]);
L(103,'节约用水|Saving water','每天节省这些水，一周能省几升？|Given these daily savings, how many liters are saved in a week?',
 '每天的节水量乘七。|Multiply the daily savings by seven.',
 [6,15,12,8,2.5,4.5],a=>[a+' L',a*7,mul(a,7)]);
U(105,'数学广角 · 数与形|Numbers and shapes');
L(105,'奇数之和|Sum of odd numbers',solve,'从一开始，前几个连续奇数之和，等于个数的平方。|Starting at one, the sum of consecutive odd numbers is the square of their count.',
 range(3),n=>form(times(n,i=>2*i+1).join(' + '),n*n,mul(n,n),['grid',n,n]));
R(110);

// Grade 6, second semester
B();
U(2,'负数|Negative numbers');
L(3,'零下温度|Below zero','从零度下降图示的度数，现在是几摄氏度？|Starting at zero, the temperature drops by the amount shown. What is it now in °C?',
 '零下温度用负数表示，在数字前写负号。|Use a minus sign for temperatures below zero.',
 [3,8,12,6,1,15],a=>['↓ '+a+' °C',-a,'0 − '+a]);
L(5,'比较负数|Compare negative numbers',sortPrompt,'数轴上越靠右的数越大。两个负数中离零近的更大。|Numbers grow to the right. Of two negatives, the one nearer zero is greater.',
 [[-3,-5],[-8,-1],[-2,0],[1,-4],[-5,-5],[-6,-9]],compareQ);
U(8,'百分数（二）|Applied percentages');
L(8,'折扣|Discounts','按标出的折扣出售，实付几元？|What price in yuan do you pay after the discount?',
 '几折就按原价的百分之几十付款。|Each zhe means paying another tenth of the original price.',
 [[80,8],[140,7],[300,9],[250,6],[60,5],[120,8]],(a,b)=>[[`¥${a} · ${b} 折`,`¥${a} · Pay ${b*10}%`],a*b/10,mul(a,b/10)]);
L(9,'成数|Growth in tenths','今年比去年增产几成？|How many tenths did production grow?',
 '增加量除以去年的产量，结果乘十就是增加的成数。|Divide the increase by last year’s output and multiply by ten.',
 [[100,3],[200,1],[50,2],[120,5],[80,4],[300,6]],(a,b)=>[[`去年 ${a} · 今年 ${a+a*b/10}`,`Last year ${a} · This year ${a+a*b/10}`],b,`${a*b/10} ÷ ${a} × 10`]);
L(10,'税率与税额|Tax rates','按题中的税率计算，税额是几元？|Using the rate shown, find the tax in yuan.',
 '应纳税额等于计税金额乘税率。|Multiply the taxable amount by the rate.',
 [[500,3],[800,5],[1200,6],[600,4],[750,2],[2000,7]],(a,b)=>[`¥${a} · ${b}%`,a*b/100,mul(a,b/100)]);
L(11,'利率|Simple interest','存款一年，按图示年利率计算，利息是几元？|Find one year of simple interest in yuan at this annual rate.',
 '利息等于本金乘年利率乘年数。|Multiply principal by annual rate and number of years.',
 [[1000,2],[800,3],[2000,1.5],[5000,2.5],[1500,4],[3000,2]],(a,b)=>[`¥${a} · ${b}%`,a*b/100,mul(a,b/100)]);
L(15,'生活与百分数|Everyday percentages','原价打八折，比原价少付几元？|Pay 80% of the price. How many yuan do you save?',
 '打八折付百分之八十，省下百分之二十。|Paying 80% means saving 20%.',
 [150,90,240,350,45,125],a=>['¥'+a,a*.2,mul(a,.2)]);
U(16,'圆柱与圆锥|Cylinders and cones');
L(20,'圆柱的侧面积|Cylinder lateral area','求圆柱侧面积，圆周率取三点一四。|Find the curved area. Use 3.14 for pi.',
 '把侧面展开成长方形。底面周长乘高就是侧面积。|Unroll the side into a rectangle. Multiply circumference by height.',
 dims,(h,r)=>['',6.28*r*h,`2 × 3.14 × ${r} × ${h}`,['cyl',r,h]]);
L(24,'圆柱的体积|Cylinder volume','求圆柱体积，圆周率取三点一四。|Find the cylinder volume. Use 3.14 for pi.',
 '先算圆形底面的面积，再乘高。|Find the circular base area, then multiply by height.',
 dims,(h,r)=>['',3.14*r*r*h,`3.14 × ${r}² × ${h}`,['cyl',r,h]]);
L(32,'圆锥的体积|Cone volume','求圆锥体积，圆周率取三点一四。|Find the cone volume. Use 3.14 for pi.',
 '同底等高的圆锥，体积是圆柱的三分之一。|A cone is one third of a cylinder with the same base and height.',
 [[2,6],[3,9],[5,6],[4,12],[6,3],[2,15]],(r,h)=>['',3.14*r*r*h/3,`3.14 × ${r}² × ${h} ÷ 3`,['cone',r,h]]);
U(38,'比例|Proportions');
L(40,'解比例|Solve a proportion','未知数是多少？|Find the unknown.',
 '比例的两个内项之积等于两个外项之积。|The two cross products in a proportion are equal.',
 triplets,(a,b,c)=>[`${a} : ${b} = x : ${b*c}`,a*c,`x = ${a} × ${b*c} ÷ ${b}`]);
L(42,'正比例|Direct proportion','单价不变，买右边的数量要几元？|At a constant unit price, what is the new cost in yuan?',
 '先求每件单价，再乘新的数量。|Find the unit price, then multiply by the new quantity.',
 triplets,(a,b,c)=>[[`${a} 件 ¥${a*b} · ${c} 件 ¥?`,`${a} for ¥${a*b} · ${c} for ¥?`],b*c,`${a*b} ÷ ${a} × ${c}`]);
L(45,'反比例|Inverse proportion','工作效率相同，换成人数较多的一组，几天完成？|At equal rates per person, how many days does the larger team need?',
 '工作总量不变。人数乘天数，再除以新人数。|Keep the work fixed. Divide the original person-days by the new team size.',
 dims,(a,b)=>[[`${a} 人 ${b*2} 天 · ${a*2} 人 ? 天`,`${a} people, ${b*2} days · ${a*2} people, ? days`],b,`${a} × ${b*2} ÷ ${a*2}`]);
L(49,'比例尺|Map scales','按图上长度和比例尺，实际有几千米？|Use the map length and scale. How many kilometers?',
 '图上厘米数乘比例尺的后项，再除以十万。|Multiply centimeters by the scale denominator. Divide by 100,000 for kilometers.',
 dims,(a,b)=>[`${a} cm · 1 : ${b*100000}`,a*b,mul(a,b)]);
L(65,'自行车里的数学|Bicycle gears','前轮盘和后齿轮的齿数如图。脚踏一圈，后轮转几圈？|Front and rear tooth counts are shown. How many rear wheel turns per pedal turn?',
 '用前轮盘齿数除以后齿轮齿数。|Divide front teeth by rear teeth.',
 [[48,16],[36,18],[40,16],[48,12],[42,14],[45,10]],(a,b)=>[`${a} : ${b}`,a/b,`${a} ÷ ${b}`]);
U(67,'数学广角 · 鸽巢问题|Pigeonhole principle');
L(68,'总有一个抽屉|Pigeonholes','任意放入抽屉。总有一个抽屉至少放几个球？|Distribute the balls any way. At least how many must one drawer contain?',
 '先平均分。只要有余数，就有一个抽屉至少再多一个。|Share evenly. A remainder forces at least one drawer to hold one more.',
 [[7,3],[11,5],[12,4],[17,4],[25,6],[31,10]],(a,b)=>[[`${a} 个球 · ${b} 个抽屉`,`${a} balls · ${b} drawers`],Math.ceil(a/b),`${a} ÷ ${b} = ${Math.floor(a/b)} … ${a%b}`]);
U(71,'整理和复习|Comprehensive review');
L(71,'数与代数|Numbers and algebra',solve,'把百分数化成小数，先乘后加。|Convert percent to decimal. Multiply first, then add.',percent,
 (a,b)=>form(`${a} + ${a} × ${b}%`,a+a*b/100,`${a} + ${a*b/100}`));
L(85,'图形与几何|Geometry',areaAsk,'正方形的边长等于周长除以四。边长乘边长求面积。|Divide the perimeter by four. Square the side to find area.',
 [4,7,5,9,12,15],a=>[[`正方形周长 ${4*a}`,'Square perimeter '+4*a],a*a,`(${4*a} ÷ 4)²`]);
L(95,'统计与概率|Statistics and chance','随机取一球，取到红球的可能性用百分数表示是多少？|What percent chance is there of drawing a red ball?',
 '红球数除以球的总数，再化成百分数。|Divide the red count by the total and convert to a percentage.',
 [4,2,7,5,8,3],a=>['? %',10*a,`${a} ÷ 10 × 100%`,['balls',a,10-a]]);
L(99,'数学思考|Mathematical thinking','每两人握一次手，共握几次？|Each pair shakes hands once. How many handshakes?',
 '每人和其余的人各握一次。每次握手算了两遍，所以除以二。|Each person greets everyone else. Divide by two to avoid counting each pair twice.',
 range(4),a=>[[`${a} 人`,a+' people'],a*(a-1)/2,`${a} × ${a-1} ÷ 2`]);
L(108,'有趣的平衡|Balance a lever','相同砝码按图摆放。右边要放几个才平衡？|Use equal weights. How many on the right will balance the lever?',
 '两边砝码个数和距离的乘积要相等。|The number of weights times the distance must match on both sides.',
 triplets,(a,b,c)=>[`${a} × ${b*c} = ? × ${b}`,a*c,`${a} × ${b*c} ÷ ${b}`]);
// Keep the first release's numeric storage keys, independent of the new page order.
for(const book of books)for(const l of book.lessons)l.saveId=l.id;
extendCurriculum({L,form,round,frac,gcd,range,convert,table,arithmetic,compareQ,
  compareOptions,sortPrompt,solve,fill,parts,rect,tri,dims,triplets,fractions,
  radii,compass,diagNames,labels,mul,diff,point,bars,percent,unlike,trees,remRows});
for (const book of books.slice(1)){
  const {units,lessons}=book;
  for (const l of lessons){
    if(l.saveId!==undefined)continue;
    l.saveId='skill-'+l.title[0];
    l.unit=units.findLastIndex(u=>Number(u.pages)<=Number(l.pages));
  }
  lessons.sort((a,b)=>Number(a.pages)-Number(b.pages));
  units.forEach(u=>u.list=[]);
  lessons.forEach((l,id)=>{l.id=id;units[l.unit].list.push(id);});
}
[units,lessons]=[books[0].units,books[0].lessons];
}
