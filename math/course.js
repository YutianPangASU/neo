// Page numbers refer to the printed pages in 人教版 2022 年第 2 版.
let units=[], lessons=[];
const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
const cn='零一二三四五六七八九十';
const pair=(zh,en)=>[zh,en];
const Q=(prompt,visual,answer,options)=>({prompt,visual,answer,options});
const num=(n,min=0,max=20)=>times(3,i=>Math.max(min,Math.min(n-1,max-2))+i);
const math=(expression,answer,visual={},prompt=pair('算一算，结果是多少？','What is the answer?'))=>
  Q(prompt,{expression:expression+' = ?',...visual},answer,num(answer));
function unit(zh,en,pages){
  units.push({title:pair(zh,en),pages,list:[]});
}
function lesson(zh,en,pages,intro,example,explain,hint,questions){
  const section=units.at(-1);
  const l={title:pair(zh,en),pages,intro,example,explain,hint,questions,unit:units.length-1,id:lessons.length};
  section.list.push(l.id); lessons.push(l);
}
const animals=[pair('小兔','bunnies'),pair('小鸭','ducklings'),pair('小熊','bears')];
function count(n,a=0){
  return Q(pair('草地上有几只'+animals[a][0]+'？','How many '+animals[a][1]+' are in the meadow?'),{n,a},n,num(n,1,10));
}
unit('准备课','Getting Ready','2–8');
lesson('数一数','Counting','2–5',
  pair('点一点小兔，数一数，一共有几只？','Tap each bunny. How many are there?'),count(5),
  pair('一共有5只小兔！最后数到几，就有几只。','There are 5 bunnies! The last number tells us how many.'),
  pair('从左往右数，每只小动物点一次。','Count from left to right. Tap each animal once.'),
  [count(3,1),count(1,2),count(4),count(7,2),count(10,1)]);
const comparison=(a,b,signs=false)=>{
  const options=signs?['<','=','>']:[pair('小鸭多','More ducks'),pair('同样多','Same number'),pair('小兔多','More bunnies')];
  return Q(signs?pair('中间应该填哪个符号？','Which sign belongs in the middle?'):pair('小兔和小鸭，谁多呢？','Are there more bunnies or more ducks?'),
    {rows:[a,b],expression:signs?a+'  ?  '+b:''},options[Math.sign(a-b)+1],options);
};
const comparisons=signs=>[[2,4],[3,3],[5,2],[1,3],[4,4]].map(([a,b])=>comparison(a,b,signs));
lesson('比多少','More, less or equal','6–8',
  pair('把小兔和小鸭一对一排好，看看谁多。','Match each bunny with one duck. Which group has more?'),comparison(4,3),
  pair('多出一只小兔，所以小兔多，小鸭少。','One bunny is left over, so there are more bunnies and fewer ducks.'),
  pair('每只小兔配一只小鸭。都配上了，就是同样多。','Make pairs. If no one is left over, the groups are equal.'),comparisons(false));

unit('位置','Position','9–13');
const directions=[pair('左边','Left'),pair('右边','Right'),pair('上面','Above'),pair('下面','Below'),pair('前面','In front'),pair('后面','Behind')];
function place(d,reverse=false){
  const [a,b]=reverse?['小熊','小兔']:['小兔','小熊'];
  const prompt=pair((d>3?'大家向右走。':'')+a+'在'+b+'的哪一边？',(d>3?'They walk to the right. ':'')+'Where is the '+(reverse?'bear':'bunny')+' relative to the '+(reverse?'bunny':'bear')+'?');
  const options=d>3?directions.slice(4):directions.slice(0,4);
  return Q(prompt,{place:d},directions[reverse?d^1:d],options);
}
lesson('上、下、前、后','Above, below, in front and behind','9',
  pair('先找到小熊，再看小兔。小兔比小熊高。','Find the bear first. The bunny is higher than the bear.'),place(2),
  pair('小兔在小熊上面。向右走时，右边的在前面。','The bunny is above the bear. Moving right, the one on the right is in front.'),
  pair('先找第二个小动物。走在前面的离终点更近。','Find the second animal named. The one in front is closer to the finish.'),
  [place(3),place(2,true),place(4),place(5),place(5,true)]);
lesson('左和右','Left and right','10–13',
  pair('举起你的左手。小兔在画面的左边。','Raise your left hand. The bunny is on the left.'),place(0),
  pair('小兔在小熊左边，小熊就在小兔右边。','The bunny is left of the bear, so the bear is right of the bunny.'),
  pair('伸出两只手，看看小动物靠近你的哪只手。','Hold out both hands. Which hand is nearer the animal?'),
  [place(1),place(0,true),place(0),place(1,true),place(2,true)]);

unit('5 以内数的认识和加减法','Numbers, addition and subtraction to 5','14–33');
function sequence(start,gap,step=1,length=4){
  const a=start+gap*step;
  return Q(pair('空格里应该填几？','Which number is missing?'),{seq:times(length,i=>i===gap?'?':start+i*step)},a,num(a));
}
lesson('认识 1 到 5','Numbers 1 to 5','14–16',
  pair('一边点小鸭，一边从1数到4。','Tap the ducklings as you count from 1 to 4.'),count(4,1),
  pair('有4只小鸭。再添一只，就是5只。','There are 4 ducklings. One more makes 5.'),
  pair('按顺序读一读，1、2、3、4、5。','Say the numbers in order from 1 to 5.'),
  [count(2),sequence(1,1),count(5,2),sequence(2,2),sequence(1,4,1,5)]);
lesson('比大小','Comparing numbers','17–19',
  pair('3比2大，用大于号。开口朝着大数。','3 is greater than 2. The open side faces the larger number.'),comparison(3,2,true),
  pair('3大于2，2小于3。两个数一样大，用等号。','3 > 2 and 2 < 3. Use = when the numbers are equal.'),
  pair('开口对大数，尖角对小数。一样大就选等号。','Open side to the larger number, point to the smaller one. Use = for a tie.'),comparisons(true));
function ordinal(pos,right=false){
  const n=right?6-pos:pos;
  return Q(pair('从'+(right?'右':'左')+'边数，小熊排第几？','Counting from the '+(right?'right':'left')+', where is the bear?'),{line:pos},n,num(n,1,5));
}
lesson('第几','Which position?','20',
  pair('从左边数，第一只是小兔，第二只是小熊。','From the left, the bunny is first and the bear is second.'),ordinal(2),
  pair('一共有5只小动物，小熊排第2。','There are 5 animals in all. The bear is second.'),
  pair('看清从哪边开始，数到小熊就停。','Start on the named side and stop at the bear.'),
  [ordinal(3),ordinal(1),ordinal(4,true),ordinal(5,true),ordinal(2,true)]);
function split(n,a){
  return Q(pair(n+'可以分成'+a+'和几？','Split '+n+' into '+a+' and what other number?'),{dots:[a,n-a],expression:a+' + ? = '+n},n-a,num(n-a));
}
lesson('分与合','Breaking numbers apart','21–23',
  pair('把5个圆片分成两组。红色有2个，蓝色呢？','Split 5 counters into two groups. There are 2 red ones. How many blue ones?'),split(5,2),
  pair('5可以分成2和3。2和3合起来是5。','5 splits into 2 and 3. Put 2 and 3 together to make 5.'),
  pair('先数红色，再数蓝色。合起来要等于总数。','Count each color. Together they must make the total.'),
  [split(3,1),split(4,3),split(4,2),split(5,1),split(5,3)]);
function calc(a,b){
  const sub=b<0;
  return math(a+(sub?' − ':' + ')+Math.abs(b),a+b,{dots:sub?[a+b,0,-b]:[a,b]});
}
const operations=arr=>arr.map(([a,b])=>calc(a,b));
const addHint=pair('先读第一个数，再往后接着数。','Start with the first number and count on.');
const subHint=pair('划掉的是拿走的，数一数剩下的。','The crossed-out ones are gone. Count what is left.');
lesson('加法','Addition','24–25',
  pair('把2个红圆片和1个蓝圆片合起来，用加法。','Join 2 red counters and 1 blue counter using addition.'),calc(2,1),
  pair('从2往后数一个是3。2加1等于3。','Count one more after 2 to get 3. So 2 + 1 = 3.'),addHint,
  operations([[1,1],[2,2],[1,4],[3,1],[3,2]]));
lesson('减法','Subtraction','26–29',
  pair('原来有5个圆片，拿走2个，用减法。','Start with 5 counters. Take away 2 using subtraction.'),calc(5,-2),
  pair('从5往回数两步，4、3。5减2等于3。','Count back two steps from 5, through 4 to 3. So 5 − 2 = 3.'),subHint,
  operations([[2,-1],[4,-1],[5,-4],[3,-1],[5,-1]]));
lesson('认识 0','Meet zero','30–31',
  pair('3个圆片全部拿走，还剩几个？','Take away all 3 counters. How many remain?'),calc(3,-3),
  pair('一个也没有，用0表示。3减3等于0。','Zero means there are none left. 3 − 3 = 0.'),
  pair('全部拿走剩0。加上0，数量不变。','Taking all away leaves 0. Adding 0 changes nothing.'),
  operations([[2,-2],[0,3],[4,0],[5,-5],[0,0]]));
const reviewHint=pair('看清题目，先试着用手指摆一摆。','Look at the question and model it with your fingers.');
lesson('5 以内的复习','Review to 5','32–33',
  pair('想一想，4再添几个就有5个？','How many more do we need to make 5 from 4?'),split(5,4),
  pair('4和1组成5。反过来，5减1等于4。','4 and 1 make 5. Going back, 5 − 1 = 4.'),reviewHint,
  [sequence(4,3,-1,5),comparison(4,5,true),ordinal(4),calc(2,3),calc(4,-4)]);

unit('认识图形（一）','Solid shapes','34–38');
const solids=[pair('正方体','Cube'),pair('长方体','Cuboid'),pair('圆柱','Cylinder'),pair('球','Sphere')];
function shape(i,property=false){
  const props=[pair('哪种立体图形的六个面都是相同的正方形？','Which solid has six identical square faces?'),pair('哪种图形像一块长长的砖？','Which solid looks like a long brick?'),pair('哪种图形有两个圆形的平面？','Which solid has two flat circular faces?'),pair('哪种图形可以向各个方向滚动？','Which solid can roll in every direction?')];
  return Q(property?props[i]:pair('这是什么立体图形？','What solid shape is this?'),{shapes:property?[0,1,2,3]:[i]},solids[i],solids);
}
lesson('认识立体图形','Meet the solids','34',
  pair('正方体像骰子，长方体像长长的纸盒。','A cube looks like a die. A cuboid can look like a long box.'),shape(2,true),
  pair('圆柱上下是圆的，球的表面到处都是弯的。','A cylinder has circular ends. A sphere is curved all over.'),
  pair('想想骰子、砖头、饮料罐和皮球的样子。','Think of a die, a brick, a drink can and a ball.'),
  [shape(1),shape(2),shape(3),shape(0),shape(1,true)]);
function shapeCount(ids,i){
  const n=ids.filter(x=>x===i).length;
  return Q(pair('数一数，有几个'+solids[i][0]+'？','How many '+solids[i][1].toLowerCase()+'s do you see?'),{shapes:ids},n,num(n));
}
lesson('滚一滚，搭一搭','Rolling and stacking','35–38',
  pair('平平的面可以搭稳。两个小正方体并排放。','Flat faces stack well. Put two small cubes side by side.'),Q(null,{shapes:[0,0],join:true}),
  pair('两个一样大的正方体，可以拼成一个长方体。','Two equal cubes side by side make a cuboid.'),
  pair('找找平面和曲面。搭积木时，把平面朝下。','Look for flat and curved surfaces. Stack with flat faces down.'),
  [shape(3,true),shape(0,true),shape(2,true),shapeCount([2,1,3,2],2),shapeCount([0,1,0,0,3],0)]);

unit('6 到 10 的认识和加减法','Numbers and operations from 6 to 10','39–72');
function meet(n,pages){
  const m=n+1;
  lesson('认识 '+n+' 和 '+m,'Meet '+n+' and '+m,pages,
    pair('先找出5只，再接着数到'+n+'。','Find five first, then count on to '+n+'.'),count(n,n===6?0:1),
    pair(n+'比5多'+(n-5)+'。再添一只就有'+m+'只。',n+' is '+(n-5)+' more than 5. One more makes '+m+'.'),
    pair('先数满5只，再从6接着数。','Count five first, then continue from 6.'),
    [count(m,2),sequence(n-2,2),split(m,5),split(n,3),sequence(m,1,-1)]);
}
meet(6,'39–41');
const familyHint=pair('想一想，哪两个数合起来是总数？','Which two parts make the total?');
lesson('6 和 7 的加减法','Adding and subtracting to 7','42–45',
  pair('4和3组成7。把两种颜色换个位置呢？','4 and 3 make 7. What if the colors switch places?'),calc(4,3),
  pair('3加4也是7。从7里去掉3，还剩4。','3 + 4 is also 7. Take 3 away from 7 to get 4.'),familyHint,
  operations([[3,3],[6,-4],[5,2],[7,-1],[7,-5]]));
function story(a,b,original=false){
  const n=a+b;
  const prompt=original?pair('送出'+a+'个球，还剩'+b+'个。原来有几个？',a+' balls were given away and '+b+' are left. How many were there at first?'):
    b>0?pair('有'+a+'个球，又来了'+b+'个。一共有几个？','There are '+a+' balls and '+b+' more arrive. How many in all?'):
      pair('有'+a+'个球，拿走'+(-b)+'个。还剩几个？','There are '+a+' balls. Take away '+(-b)+'. How many are left?');
  return Q(prompt,{dots:b>0?[a,b]:[n,0,-b]},n,num(n));
}
const storyHint=pair('求一共用加法，求拿走后剩下的用减法。','Add to find the total. Subtract to find what is left.');
lesson('一共与剩下','Totals and leftovers','46–49',
  pair('有6个球，拿走2个。求剩下的，要用减法。','Take 2 balls from 6. Subtract to find how many are left.'),story(6,-2),
  pair('6减2等于4。要把两群球合起来，就用加法。','6 − 2 = 4. To join two groups of balls, use addition.'),storyHint,
  [story(2,4),story(7,-2),story(3,4),story(6,-3),story(7,-6)]);
meet(8,'50–52');
lesson('8 和 9 的加减法','Adding and subtracting to 9','53–58',
  pair('9可以分成5和4。拿走5，还剩几个？','9 splits into 5 and 4. Take away 5. How many remain?'),calc(9,-5),
  pair('9减5等于4。用4加5等于9来检查。','9 − 5 = 4. Check with 4 + 5 = 9.'),familyHint,
  [calc(4,4),calc(8,-3),story(6,3),story(9,-2),calc(9,-6)]);
lesson('认识 10','Meet ten','59–60',
  pair('上面5只，下面5只。点一点，看看一共有几只。','Five on top and five below. Tap to find the total.'),count(10,1),
  pair('5加5等于10。9再加1也等于10。','5 + 5 = 10. So does 9 + 1.'),
  pair('想想两只手合起来有几根手指。','Think of all the fingers on both hands.'),
  [count(10),sequence(7,3),split(10,6),split(10,2),split(10,7)]);
lesson('10 的加减法','Adding and subtracting to 10','61–64',
  pair('先放8个红圆片，补上2个蓝圆片，正好是10。','Start with 8 red counters. Add 2 blue ones to make 10.'),calc(8,2),
  pair('8加2等于10，10减2等于8。','8 + 2 = 10 and 10 − 2 = 8.'),familyHint,
  operations([[1,9],[10,-3],[6,4],[10,-5],[10,-8]]));
function chain(a,b,c){
  const signed=n=>n<0?' − '+(-n):' + '+n;
  return math(a+signed(b)+signed(c),a+b+c,{first:a+b});
}
const chainHint=pair('从左往右，先算前两个数，再算下一步。','Go left to right. Work out the first two numbers, then continue.');
lesson('连加、连减','Adding or subtracting twice','65–66',
  pair('先算2加3，得到5。再用5加4。','First add 2 and 3 to get 5. Then add 4 to 5.'),chain(2,3,4),
  pair('5加4等于9。连减也从左往右算。','5 + 4 = 9. For two subtractions, also work left to right.'),chainHint,
  [chain(1,3,2),chain(8,-2,-3),chain(4,1,5),chain(10,-3,-4),chain(3,2,3)]);
lesson('加减混合','Mixing addition and subtraction','67–68',
  pair('先算7减3等于4，再算4加2。','First do 7 − 3 = 4. Then add 2.'),chain(7,-3,2),
  pair('4加2等于6。先加后减也是从左往右算。','4 + 2 = 6. Work left to right even when addition comes first.'),chainHint,
  [chain(3,4,-2),chain(9,-3,1),chain(5,5,-6),chain(8,-7,2),chain(1,6,-4)]);
lesson('10 以内的复习','Review to 10','69–72',
  pair('先找规律。每次多2，空格里填几？','Find the pattern. Count by twos to fill the gap.'),sequence(2,3,2,5),
  pair('2、4、6、8、10。6加2等于8。','2, 4, 6, 8, 10. Add 2 to 6 to get 8.'),reviewHint,
  [sequence(1,2,2,5),split(9,2),story(10,-4),chain(8,-4,3),calc(3,7)]);

unit('11 到 20 各数的认识','Numbers from 11 to 20','73–83');
const tens=n=>Q(pair('数一数，一共有多少个圆片？','How many counters are there in all?'),{frames:n},n,num(n,10,20));
const tenHint=pair('满满一框是10，再接着数。','One full frame makes 10. Count on from there.');
lesson('认识 11 到 20','Counting to 20','73–74',
  pair('一框正好是10个，再添3个。','One full frame holds 10. Add 3 more.'),tens(13),
  pair('1个十和3个一合起来是13。2个十是20。','1 ten and 3 ones make 13. Two tens make 20.'),tenHint,
  [tens(11),tens(16),sequence(12,2),tens(19),tens(20)]);
function digit(n,ten=false){
  return Q(pair(n+'的'+(ten?'十':'个')+'位上是几？','What is the '+(ten?'tens':'ones')+' digit of '+n+'?'),{frames:n,expression:String(n)},ten?Math.floor(n/10):n%10,num(ten?Math.floor(n/10):n%10));
}
lesson('十位和个位','Tens and ones','75–77',
  pair('从右往左看，第一位是个位，第二位是十位。','From the right, the first digit is ones and the second is tens.'),digit(17),
  pair('17的十位是1，表示1个十。个位是7。','In 17, the 1 stands for one ten, and the 7 for seven ones.'),
  pair('左边是十位，右边是个位。20有2个十和0个一。','Tens on the left, ones on the right. 20 has 2 tens and 0 ones.'),
  [digit(12),digit(18,true),digit(16),digit(20,true),digit(20)]);
lesson('十几加几、减几','Adding and subtracting ones','78',
  pair('12加3，先把个位的2和3合起来。','For 12 + 3, add the ones, 2 and 3, first.'),calc(12,3),
  pair('2加3等于5。1个十和5个一就是15。','2 + 3 = 5. One ten and five ones make 15.'),
  pair('先算个位上的数，再和10合起来。','Work with the ones first, then put them back with 10.'),
  operations([[10,6],[15,-3],[11,7],[19,-9],[14,3]]));
function between(a,b){
  const n=b-a-1;
  return Q(pair('第'+a+'和第'+b+'之间有几人？','How many people are between positions '+a+' and '+b+'?'),{between:[a,b]},n,num(n));
}
lesson('中间有几人','How many in between?','79–81',
  pair('排队时，找第10和第14之间的人。两头都不算。','Look between positions 10 and 14. Leave out both ends.'),between(10,14),
  pair('第11、第12、第13，一共有3人。','Positions 11, 12 and 13 make 3 people.'),
  pair('只数中间的，两端的人不算。','Count only the middle positions. Skip the two ends.'),
  [between(3,6),between(9,13),between(12,14),between(15,20),between(10,16)]);
lesson('数学乐园','Math playground','82–83',
  pair('一起找规律！从20出发，每次往回走2步。','Look for a pattern. Start at 20 and move back 2 each time.'),sequence(20,2,-2),
  pair('20、18、16、14。每次都减2。','20, 18, 16, 14. Subtract 2 each time.'),reviewHint,
  [sequence(11,3,2),place(0),digit(14),chain(10,-4,2),between(9,14)]);

unit('认识钟表','Telling time','84–87');
function clock(hour,next=false){
  const n=next?hour%12+1:hour;
  return Q(next?pair('再过1小时是几时？','What time will it be in one hour?'):pair('钟面上是几时？','What time does the clock show?'),{hour},n,[n===1?12:n-1,n,n%12+1]);
}
const clockHint=pair('长针指着12，看短针指着几。','With the long hand at 12, read the short hand.');
lesson('认识整时','Reading the hour','84–85',
  pair('长针是分针，短针是时针。分针指着12。','The long hand shows minutes. The short hand shows hours. The minute hand points to 12.'),clock(7),
  pair('分针指着12，时针指着7，就是7时。','Minute hand at 12 and hour hand at 7 means seven o’clock.'),clockHint,
  [clock(3),clock(8),clock(6),clock(11),clock(12)]);
lesson('过一小时','One hour later','86–87',
  pair('现在是9时。过1小时，时针向前走一大格。','It is 9 o’clock. In one hour the short hand moves one number forward.'),clock(9,true),
  pair('9时过1小时是10时。12时的下一时是1时。','One hour after 9 is 10. After 12 comes 1.'),
  pair('顺着钟面往前读一个数。12后面是1。','Read the next number clockwise. After 12 comes 1.'),
  [clock(4,true),clock(7,true),clock(11,true),clock(12,true),clock(2,true)]);

unit('20 以内的进位加法','Making ten to add within 20','88–103');
const carry=(a,b)=>math(a+' + '+b,a+b,{frames:a+b,red:a});
const carrySet=list=>list.map(([a,b])=>carry(a,b));
const carryHint=pair('先把第一框凑满10，再加第二框里的数。','Fill the first frame to make 10, then add the rest.');
lesson('9 加几','Adding to 9','88–90',
  pair('算9加4，从4里拿出1，先把9凑成10。','For 9 + 4, take 1 from 4 and give it to 9 to make 10.'),carry(9,4),
  pair('4分成1和3。10再加3，等于13。','Split 4 into 1 and 3. Add the remaining 3 to 10 to get 13.'),carryHint,
  carrySet([[9,2],[9,5],[9,3],[9,8],[9,9]]));
lesson('8、7、6 加几','Adding to 8, 7 or 6','91–94',
  pair('算8加5，8还差2就到10。把5分成2和3。','For 8 + 5, 8 needs 2 to make 10. Split 5 into 2 and 3.'),carry(8,5),
  pair('8加2是10，10加3是13。7要补3，6要补4。','8 + 2 = 10, then 10 + 3 = 13. Give 7 three more and 6 four more.'),carryHint,
  carrySet([[8,3],[7,5],[6,7],[8,8],[7,8]]));
lesson('5、4、3、2 加几','Adding smaller numbers','95–96',
  pair('算4加8，也可以想成8加4。先给8补2。','Think of 4 + 8 as 8 + 4. Give 8 two more first.'),carry(4,8),
  pair('8加2是10，再加2是12。交换位置，和不变。','8 + 2 = 10, plus 2 is 12. Swapping the numbers keeps the sum.'),carryHint,
  carrySet([[5,7],[4,9],[3,8],[2,9],[5,9]]));
lesson('解决问题','Solving word problems','97–100',
  pair('送出7个球，还剩5个。要求原来有几个。','7 balls were given away and 5 remain. Find the original number.'),story(7,5,true),
  pair('送出的和剩下的合起来，就是原来的。7加5等于12。','Join the ones given away with those left. 7 + 5 = 12.'),
  pair('想一想，哪两部分合起来是原来的总数？','Which two parts make up the original total?'),
  [story(8,6),story(5,9,true),story(9,7),story(6,6,true),story(8,9,true)]);
lesson('进位加法复习','Review of making ten','101–103',
  pair('算6加8，看看6还差几就到10。','For 6 + 8, how many does 6 need to reach 10?'),carry(6,8),
  pair('把8分成4和4。先凑10，再加4，就是14。','Split 8 into 4 and 4. Make 10, then add 4 to get 14.'),carryHint,
  [carry(9,6),carry(7,7),carry(3,9),story(8,7,true),carry(8,9)]);

unit('总复习','Final review','104–111');
lesson('数和计算','Numbers and operations','104–108',
  pair('想想十位和个位。一个十和八个一是多少？','Think about place value. What is one ten and eight ones?'),tens(18),
  pair('10加8等于18。18减8等于10。','10 + 8 = 18 and 18 − 8 = 10.'),reviewHint,
  [digit(20),between(7,11),calc(17,-6),chain(10,-5,2),carry(6,9)]);
lesson('图形、位置和钟表','Shapes, positions and time','109–110',
  pair('找一找，哪些积木有圆形的平面？','Which blocks have flat circular faces?'),shapeCount([2,0,3,2],2),
  pair('两个圆柱都有圆形的平面。球没有平面。','Both cylinders have flat circular ends. The sphere has no flat faces.'),pair('慢慢观察形状、方向和指针，再做选择。','Look closely at the shapes, directions and clock hands before choosing.'),
  [shape(0,true),place(1,true),shapeCount([3,1,2,3],3),clock(5),clock(10,true)]);
lesson('综合挑战','Final challenge','110–111',
  pair('最后一关！说一说，你会怎样算7加6？','Last challenge! Explain how you would add 7 and 6.'),carry(7,6),
  pair('先用3凑成10，还剩3，所以是13。','Use 3 to make 10. There are 3 left, so the total is 13.'),reviewHint,
  [sequence(2,2,2),ordinal(1,true),story(9,-4),story(6,8,true),carry(9,9)]);

// Give each exercise its own spoken math sentence and a stable order of choices.
function reading(exp){
  return exp.replaceAll(' ','').replaceAll('+','加').replaceAll('−','减').replaceAll('=','等于').replace('<','小于').replace('>','大于');
}
function feedback(q){
  const v=q.visual,n=q.answer;
  if(v.expression?.includes('?')){
    const exp=v.expression.replace('?',n);
    return pair('答对了！'+reading(exp)+'。','Well done! '+exp+'.');
  }
  if(v.n)return pair('答对了！一共有'+n+'只。','Well done! '+n+' in all.');
  if(v.hour)return pair('答对了！是'+n+'时。','Well done! It’s '+n+' o’clock.');
  if(v.shapes&&Array.isArray(n))return pair('答对了！是'+n[0]+'。','Well done! It’s a '+n[1].toLowerCase()+'.');
  return pair('答对了！','Well done!');
}
for(const l of lessons){
  l.questions.forEach((q,j)=>{
    const v=q.visual;
    if(v.expression?.endsWith('= ?')){
      q.prompt=pair(reading(v.expression).replace('?','几？'),'What is '+v.expression.slice(0,-4)+'?');
    }
    if(typeof q.answer==='number'){
      const offset=(l.id*7+j*2+Math.floor(j/2)+q.answer)%3;
      q.options=q.options.slice(offset).concat(q.options.slice(0,offset));
    }
    if(v.between)q.hint=lessons[27].hint;
    else if(v.hour)q.hint=lessons[v.hour===q.answer?29:30].hint;
    else if(v.place!=null)q.hint=lessons[v.place<2?3:2].hint;
    else if(v.shapes)q.hint=lessons[12].hint;
    else if(v.line)q.hint=lessons[6].hint;
    else if(v.red)q.hint=carryHint;
    else if(v.rows)q.hint=lessons[v.expression?5:1].hint;
    else if(v.first!=null)q.hint=chainHint;
    else if(v.n)q.hint=lessons[0].hint;
    else if(v.seq)q.hint=pair('读一读相邻的两个数，每次多几或少几？','Read two neighboring numbers. How much do they go up or down?');
    else if(v.frames)q.hint=v.expression?lessons[25].hint:tenHint;
    else if(v.dots&&!v.expression)q.hint=v.dots[2]?subHint:pair('把红色和蓝色的球合起来数。','Count the red and blue balls together.');
    else if(v.dots&&v.expression.includes('−'))q.hint=subHint;
    else if(v.dots&&v.expression.includes('+ ?'))q.hint=lessons[7].hint;
    else if(v.dots)q.hint=addHint;
    q.hint??=l.hint;
    q.feedback=feedback(q);
  });
}
