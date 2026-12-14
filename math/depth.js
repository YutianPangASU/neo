// Short, page-linked lessons for skills previously grouped under one heading.
// Each data series has a worked example followed by five practice cases.
function extendCurriculum({L,form,round,frac,gcd,range,convert,table,arithmetic,compareQ,
  compareOptions,sortPrompt,solve,fill,parts,rect,tri,dims,triplets,fractions,
  radii,compass,diagNames,labels,mul,diff,point,bars,percent,unlike,trees,remRows}){
const tr=text=>text.split('|');
const select=id=>{({units,lessons}=books[id]);};
const basic=[[5,2],[9,4],[8,3],[6,2],[7,5],[9,6]];
const six=range(2), ten=range(4), even=range(2,2);
const cases=[[6,3,2],[8,4,3],[5,2,4],[9,5,6],[7,4,2],[8,3,5]];
const gap=(p,t,h,rows,fn)=>L(p,t,fill,h,rows,fn);
const calc=(p,t,h,rows,fn)=>L(p,t,solve,h,rows,fn);
const signs=(p,t,h,rows,fn)=>L(p,t,sortPrompt,h,rows,fn);
const binary=labels('是|Yes;否|No;无法确定|Unsure');
const vs=[12,15,18,24,30,36];
const costRows=[[24,4],[36,6],[72,9],[48,8],[63,7],[35,5]];
const asTime=(h,m)=>`${h}:${String(m).padStart(2,'0')}`;
const names=labels('第一组|First;第二组|Second;第三组|Third');
const digit=(p,t,place,rows)=>L(p,t,tr(t)[0]+'。|Find the '+tr(t)[1].toLowerCase()+'.','从右边依次数到指定的数位。|Count places from the right to the named digit.',rows,
 n=>[String(n),Math.floor(n/place)%10,String(n).split('').join(' · ')]);
const unknown=(p,t,h,rows,fn)=>L(p,t,'求出未知数。|Find the unknown.',h,rows,fn);
const back=(p,t,h,from,to,k,rows)=>convert(p,t,h,from,to,1/k,rows);
const check=(a,b)=>`${a} × ${b} = ${round(a*b)}`;
const splitTens=(a,b)=>`${a+b-b%10} + ${b%10}`;
const groupTotal=(p,t,rows)=>L(p,t,'每袋一样多，合起来有多少个？|Each bag holds the same number. How many in all?',
 '每袋的个数乘袋数。|Multiply the amount in one bag by the number of bags.',rows,
 (a,b)=>[[`每袋 ${a} 个 · ${b} 袋`,`${a} per bag · ${b} bags`],a*b,mul(a,b)]);
const missingSide=(p,t)=>L(p,t,'长方形的宽是多少？|What is the width of the rectangle?','周长的一半是长与宽的和，减去长就是宽。|Halve the perimeter, then subtract the length to find the width.',dims,
 (a,b)=>[[`周长 ${2*(a+b)} · 长 ${a}`,`Perimeter ${2*(a+b)} · Length ${a}`],b,`${2*(a+b)} ÷ 2 − ${a}`]);
const share=(p,t,rows)=>L(p,t,'平均分给每个人，能分到多少个？|How many does each person get when shared equally?',
 '用总数除以人数，乘回去检查。|Divide by the number of people. Multiply back to check.',rows,
 (a,b)=>[[`${a} 个 · ${b} 人`,`${a} items · ${b} people`],a/b,`${a} ÷ ${b}`]);
const onePrice=(p,t,rows)=>L(p,t,'每件商品多少钱？|What is the price per item in yuan?',
 '总价除以数量，得到单价。|Divide total cost by quantity for the unit price.',rows,
 (a,b)=>[[`${b} 件共 ${a} 元`,`${b} items for ¥${a}`],a/b,`${a} ÷ ${b}`]);
const bigger=(p,t,rows)=>L(p,t,'谁的数量最多？|Which group has the most?',
 '先看图例，再找最高的一栏。|Match each label to a bar and find the tallest.',rows,
 (a,b,c)=>['',names[[a,b,c].indexOf(Math.max(a,b,c))],null,bars(a,b,c),names]);
const rightCount=(p,t,rows)=>L(p,t,'两条线段一共长几厘米？|What is the combined length in centimeters?',
 '单位相同，把两段的长度相加。|Use the same units and add the lengths.',rows,
 (a,b)=>[`${a} cm · ${b} cm`,a+b,`${a} + ${b}`]);
const sides=(a,b,c)=>`${a} · ${b} · ${c}`;
const expr=(a,o,b)=>`${a} ${o} ${b}`;
const countBy=(p,t,h,rows)=>gap(p,t,h,rows,(a,b)=>[`${a} · ${a+b} · ? · ${a+3*b}`,a+2*b,expr(a+b,b>0?'+':'−',Math.abs(b))]);
const byTen=(p,t,rows)=>gap(p,t,'从总数中去掉整十数，留下的就是个位数。|Remove all the tens. What remains is the ones digit.',rows,n=>[`${n-n%10} + ? = ${n}`,n%10,diff(n,n-n%10)]);

// 一年级下册
select(1);
L(4,'图形的边|Count sides','两张卡片一共有几条直边？|How many straight sides do these two shapes have?',
 '先分别数边，再把两次的结果加起来。圆没有直边。|Count each shape’s sides, then add. Circles have no straight sides.',
 [[0,1],[0,0],[1,3],[2,1],[3,0],[2,0]],(a,b)=>{const s=[3,4,4,0];return ['',s[a]+s[b],expr(s[a],'+',s[b]),['shapesRow',a,b]]});
gap(15,'想加算减|Use addition to subtract','想一想，减去的数加几等于原数？|What must you add to the subtracted number to get the starting number?',
 [[11,8],[14,7],[13,5],[16,9],[12,6],[15,8]],(a,b)=>[`${a} − ${b} = ?`,a-b,`${b} + ${a-b} = ${a}`]);
L(21,'还缺几个|How many more?','要装满礼盒，还缺几个？|How many more will fill the box?',
 '礼盒能装的总数减去已经放入的个数。|Subtract the number already in the box from its capacity.',
 [[12,8],[14,9],[11,4],[15,7],[13,6],[17,9]],(a,b)=>[[`能装 ${a} · 已放 ${b}`,`Fits ${a} · Holds ${b} now`],a-b,diff(a,b)]);
L(29,'按颜色分类|Sort by color','有几个蓝球？|How many balls are blue?',
 '只数蓝色，每个数一次。|Count each blue ball once.',[[2,3],[4,1],[1,5],[3,4],[6,2],[2,6]],(a,b)=>['',b,null,['balls',a,b]]);
L(31,'分类后的总数|Rejoin groups','两种颜色合起来有几个球？|How many balls of both colors?',
 '把红球数和蓝球数相加。|Add the red and blue counts.',basic,(a,b)=>['',a+b,expr(a,'+',b),['balls',a,b]]);
countBy(35,'十个十个数|Count by tens','每多一捆，数就多十。|Each new bundle adds ten.',[[10,10],[30,10],[50,10],[20,10],[70,10],[40,10]]);
digit(36,'找十位数字|Tens digit',10,[23,87,36,49,52,70]);
byTen(44,'整十数加几|Tens and extra ones',[35,61,49,78,26,83]);
L(46,'十个装一袋|Groups of ten','每十个装一袋，能装满几袋？|How many full bags of ten can you make?',
 '十位上是几，就能装满几袋。|The tens digit counts the full bags.',[32,17,29,43,68,95],n=>[String(n),Math.floor(n/10),expr(n-n%10,'+',n%10)]);
L(49,'快到一百了|Reach 100','再添几个就是一百？|How many more make 100?',
 '从这个数接着数到一百。|Count on from this number to one hundred.',[94,99,97,92,95,90],n=>[n+' + ? = 100',100-n,diff(100,n)]);
convert(54,'角和分|Jiao and fen','一角等于十分。|One jiao is ten fen.','角 / jiao','分 / fen',10,six);
L(56,'凑一元|Make one yuan','还差几角就是一元？|How many more jiao make one yuan?',
 '一元有十角，用十减去已有的角数。|Subtract the jiao you have from ten.',six,a=>[[`${a} 角`,a+' jiao'],10-a,diff(10,a)]);
L(58,'合起来多少钱|Total cost','买这两件东西一共要几元？|How many yuan for both items?',
 '把两个标价加起来。|Add the two prices.',basic,(a,b)=>[`¥${a} · ¥${b}`,a+b,expr(a,'+',b)]);
arithmetic(62,'整十数相减|Subtract tens','先用十位减十位，再添上个位的零。|Subtract the tens digits, then write the zero.','−',basic.map(([a,b])=>[10*a,10*b]),(a,b)=>diff(a/10,b/10)+' → '+(a-b));
arithmetic(64,'不进位加|Add without carrying','个位相加不满十，十位不变。|Add the ones. The tens stay the same.','+',[[32,5],[61,7],[83,4],[23,6],[75,2],[44,3]],(a,b)=>`${a-a%10} + ${a%10+b}`);
arithmetic(69,'不退位减|Subtract without borrowing','个位够减，只减个位。|Subtract from the ones when you have enough.','−',[[58,4],[76,5],[39,2],[84,1],[27,6],[65,3]],(a,b)=>`${a-a%10} + ${a%10-b}`);
arithmetic(70,'减整十数|Take away tens','只减去整捆的十，零散的个位不变。|Remove whole tens. Keep the loose ones.','−',[[58,20],[76,50],[39,20],[84,10],[27,10],[65,30]],(a,b)=>`${a-a%10-b} + ${a%10}`);
calc(74,'连减两次|Subtract twice','从左到右，先算第一次拿走后剩下的。|Go left to right. Find what remains after the first step.',cases,(a,b,c)=>form(`${20+a} − ${b} − ${c}`,20+a-b-c,diff(20+a-b,c)));
calc(75,'括号里的数|Parentheses first','把括号里的两个数加起来，再一次减掉。|Add inside the brackets. Subtract that sum.',cases,(a,b,c)=>form(`${30+a} − (${b} + ${c})`,30+a-b-c,diff(30+a,b+c)));
countBy(86,'倒着找规律|Count backwards','相邻两个数每次减少同样多。|Find the equal step down.',[[15,-3],[30,-5],[20,-2],[90,-10],[28,-4],[16,-3]]);
gap(93,'数表里的邻居|Number chart neighbors','在百数表中向下一行，同一列增加十。|Moving down one row in a hundred chart adds ten.',[15,67,82,49,51,38],n=>[[`${n} 的正下方`,'Directly below '+n],n+10,n+' + 10']);

// 二年级上册
select(2);
L(4,'从刻度出发|End mark','已知起点和长度，终点在哪个刻度？|Given the start and length, where does the line end?',
 '从起点开始加上线段长度。|Add the length to the starting mark.',[[2,4],[1,7],[3,2],[2,8],[4,3],[5,4]],(a,b)=>[[`起点 ${a} · 长 ${b} cm`,`Start ${a} · Length ${b} cm`],a+b,expr(a,'+',b)]);
rightCount(6,'拼接线段|Join segments',basic);
L(8,'一米还差多少|Complete a meter','还差几厘米才满一米？|How many centimeters short of a meter?',
 '一米有一百厘米。从一百里减。|Subtract the measured length from 100 centimeters.',[35,68,47,72,16,89],n=>[n+' cm',100-n,diff(100,n)]);
arithmetic(12,'两位数不进位加|No carrying','十位加十位，个位加个位。|Add tens to tens and ones to ones.','+',[[32,46],[41,35],[57,12],[33,24],[26,52],[62,16]],splitTens);
arithmetic(18,'两位数不退位减|No regrouping','把减数拆成几十和几，分两步减。|Subtract the tens first and the ones next.','−',[[86,24],[78,42],[59,16],[96,55],[68,23],[87,36]],(a,b)=>diff(a-b+b%10,b%10));
L(23,'比别人多几|More than a friend','小雨比小松多这些贴纸。小雨有几张？|Yu has extra stickers. How many does Yu have?',
 '小松的张数加上多出的张数。|Add the extra stickers to Song’s count.',dims,(a,b)=>[[`小松 ${a+23} · 多 ${b}`,`Song ${a+23} · Extra ${b}`],23+a+b,expr(23+a,'+',b)]);
L(24,'比别人少几|Fewer than a friend','小雨比小松少这些贴纸。小雨有几张？|Yu has fewer stickers. How many does Yu have?',
 '从较多的张数里减去相差的张数。|Subtract the difference from the larger count.',dims,(a,b)=>[[`小松 ${a+51} · 少 ${b}`,`Song ${a+51} · Fewer by ${b}`],51+a-b,diff(51+a,b)]);
calc(27,'三个数相加|Three addends','先凑成整十数再加。|Make whole tens first.',cases,(a,b,c)=>form(`${10+a} + ${10-a} + ${10*b+c}`,20+10*b+c,expr(20,'+',10*b+c)));
calc(28,'连续退位|Two subtractions','先减第一个两位数，再减第二个。|Subtract the first two-digit number, then the second.',cases,(a,b,c)=>form(`${80+a} − ${20+b} − ${10+c}`,50+a-b-c,diff(60+a-b,10+c)));
L(32,'公交车上有几人|Bus passengers','有人下车，又有人上车。现在车上有几人？|Some leave and others board. How many now?',
 '原有人数减下车人数，再加上车人数。|Subtract those getting off, then add those boarding.',cases,(a,b,c)=>[[`原有 ${a+30} · 下 ${b} · 上 ${c}`,`Start ${a+30} · Off ${b} · On ${c}`],30+a-b+c,`${30+a} − ${b} + ${c}`]);
L(39,'数角|Counting corners','图形一共有几个角？|How many corners altogether?',
 '三角形有三个角，长方形和正方形各有四个。|Triangles have three corners. Rectangles and squares have four.',
 [[0,1],[0,2],[1,1],[0,0],[1,3],[3,0]],(a,b)=>{const v=[3,4,4,0];return ['',v[a]+v[b],expr(v[a],'+',v[b]),['shapesRow',a,b]]});
L(41,'比角的大小|Compare angles','哪一个角更大？|Which angle is larger?',
 '看两条边张开的大小，和边长无关。|Compare the opening, ignoring ray lengths.',
 [[25,70],[85,50],[45,115],[60,60],[130,100],[90,120]],(a,b)=>{const o=labels('左边|Left;一样大|Equal;右边|Right');return ['',o[Math.sign(b-a)+1],null,['angles',a,b],o]});
calc(48,'连加变乘法|Repeated addition','看每次加几，再数有几个这样的数。|Identify the repeated number and count the groups.',basic,(a,b)=>form(Array(b).fill(a).join(' + '),a*b,mul(a,b)));
table(52,'五个五个数|Groups of five',range(1).map(n=>[5,n]));
gap(55,'缺少的因数|Missing factor','想口诀，哪个数和已知因数相乘得到积？|Recall the fact that gives this product.',[[2,3],[4,5],[3,3],[2,6],[5,5],[4,4]],(a,b)=>[`${a} × ? = ${a*b}`,b,check(a,b)]);
calc(58,'满排里少几个|Incomplete rows','先按满排计算，再减去空位。|Count full rows, then subtract empty places.',cases,(a,b,c)=>form(`${a} × ${b} − ${c}`,a*b-c,diff(a*b,c)));
L(69,'从正面看|Front view','哪个物体从正面看是圆？|Which object looks circular from the front?',
 '球从任何方向看都是圆。竖着的圆柱从正面看像长方形。|A sphere looks round from every direction. An upright cylinder looks rectangular from the front.',
 [2,0,1,2,0,1],(n,i)=>{const ids=i%2?[2,0]:[1,2];ids.splice(n,0,3);return ['',n+1,null,['solids',...ids],[1,2,3]]});
groupTotal(76,'每袋七个或八个|Groups of seven or eight',[[7,3],[8,5],[7,6],[8,4],[7,9],[8,7]]);
gap(81,'乘法口诀填空|Missing multiplication facts','先看积，再想七、八、九的口诀。|Use the product to recall a seven, eight or nine fact.',[[7,3],[8,5],[7,6],[9,4],[7,9],[8,7]],(a,b)=>[`? × ${a} = ${a*b}`,b,check(a,b)]);
L(84,'买几本书|Buying books','每本价格相同，带的钱正好够买几本？|How many books use exactly this amount?',
 '想几乘单价能得到总价。|Which number times the price equals the total?',costRows,(a,b)=>[[`共 ¥${a} · 每本 ¥${b}`,`Total ¥${a} · Each ¥${b}`],a/b,check(a/b,b)]);
L(91,'时针走到哪里|Read the hour','现在是几点多？|Which hour has just passed?',
 '短针走过几就是几点多。|Read the last hour mark passed by the short hand.',[2,5,9,11,1,7],(a,i)=>['',a,null,['clock',a,10+i*5]]);
L(92,'再过几分钟|Minutes later','再过十五分钟，分针指向几？|Which number will the minute hand point to in 15 minutes?',
 '十五分钟走三大格，过十二后从一开始。|Move three large steps, wrapping around after twelve.',[2,5,10,11,4,9],a=>['',(a+2)%12+1,null,['clock',5,a*5]]);
L(98,'握手不重复|Counting pairs','每人和其他人握一次手，共几次？|Each pair shakes hands once. How many handshakes?',
 '第一个人和其余人握手，第二个人少握一次，依次相加。|Count one fewer new partner for each person in turn.',six,n=>[[`${n} 人`,n+' people'],n*(n-1)/2,times(n-1,i=>n-1-i).join(' + ')]);
calc(102,'乘法巧算|Multiply by nine mentally','先算十倍，再减去一份。|Take ten groups and remove one.',range(3),n=>form(`${n} × 9`,9*n,diff(n*10,n)));

// 二年级下册
select(3);
bigger(3,'哪组最多|Find the largest group',triplets);
L(5,'读统计结果|Read the totals','第一组和第三组合起来有多少人？|How many people in groups one and three?',
 '看清组号，只把指定两组相加。|Read the group labels and add just those two.',triplets,(a,b,c)=>['',a+c,expr(a,'+',c),bars(a,b,c)]);
share(9,'每份有几个|Equal shares',[[12,4],[10,5],[16,4],[18,6],[15,3],[20,5]]);
L(10,'能分几组|How many groups?','按指定个数装盒，能装满几盒？|How many boxes can you fill?',
 '用总数除以每盒的个数。|Divide the total by the number per box.',[[15,5],[24,4],[18,3],[20,5],[12,3],[30,6]],(a,b)=>[[`共 ${a} · 每盒 ${b}`,`${a} total · ${b} per box`],a/b,`${a} ÷ ${b}`]);
gap(14,'找被除数|Missing dividend','商乘除数得到被除数。|Multiply quotient and divisor.',basic,(a,b)=>[`? ÷ ${a} = ${b}`,a*b,mul(a,b)]);
gap(19,'找除数|Missing divisor','被除数除以商，得到除数。|Divide the dividend by the quotient.',basic,(a,b)=>[`${a*b} ÷ ? = ${a}`,b,check(a,b)]);
onePrice(23,'文具的单价|Stationery prices',[[18,3],[24,6],[25,5],[12,4],[30,6],[20,5]]);
L(29,'对折与对称|Lines of symmetry','沿直线对折，能完全重合的折法有几种？|How many lines of symmetry does this shape have?',
 '试着沿中线和对角线折，看两边能否重合。|Test folds along the middle and along diagonals.',
 [[1,0],[2,0],[1,20],[2,45],[1,45],[2,90]],(s,d)=>['',s===1?4:2,null,['fold',s,d],[1,2,4]]);
L(31,'平移几格|Count the slide','从红点移到蓝点，平移了几格？|How many squares from red to blue?',
 '数两点间的空格，不数起点。|Count the gaps between the two points.',six,n=>['',n,null,['jump',1,1+n]]);
share(39,'七到九人平分|Larger groups',[[56,7],[63,9],[32,8],[49,7],[72,9],[48,8]]);
onePrice(42,'玩具的单价|Toy prices',costRows);
calc(46,'同级运算|Left to right','乘法和除法同级，按从左到右的顺序算。|Multiply and divide from left to right.',cases,(a,b,c)=>form(`${a*b} ÷ ${b} × ${c}`,a*c,mul(a,c)));
calc(47,'先除后减|Divide before subtracting','先求每份的数量，再从总数里减掉一份。|Find one share first. Subtract it from the total.',basic,(a,b)=>form(`${a*b} − ${a*b} ÷ ${a}`,a*b-b,diff(a*b,b)));
calc(53,'先合再分|Combine and share','先合并两组，再按人数平均分。|Add the groups, then divide equally.',cases,(a,b,c)=>form(`(${a*b} + ${a*c}) ÷ ${a}`,b+c,`${a*(b+c)} ÷ ${a}`));
L(59,'最多剩几个|Greatest remainder','每盒装这些，装不到一盒时最多剩几个？|How many can be left if there is not enough for another box?',
 '再添一个就能装满。最大余数比除数小一。|One more would fill the box. Subtract one from the divisor.',ten,a=>[[`每盒 ${a} 个`,a+' per box'],a-1,diff(a,1)]);
gap(61,'有余数的验算|Check division','商乘除数，再加上余数。|Multiply quotient by divisor and add the remainder.',remRows,(a,b)=>[`? ÷ ${b} = ${Math.floor(a/b)} … ${a%b}`,a,`${Math.floor(a/b)} × ${b} + ${a%b}`]);
L(64,'够买几件|Shopping with change','最多能买几件？|How many items can you afford?',
 '余下的钱不够再买一件，只取整数商。|Leftover money cannot buy a whole item. Use the quotient.',remRows,(a,b)=>[[`有 ¥${a} · 每件 ¥${b}`,`¥${a} · ¥${b} each`],Math.floor(a/b),`${a} ÷ ${b} = ${Math.floor(a/b)} … ${a%b}`]);
countBy(73,'跨过整百|Cross a hundred','九十九再添一，十个十合成一百。|After 99, trade ten tens for one hundred.',range(1).map(n=>[n*100-2,1]));
digit(81,'找千位数字|Thousands digit',1000,[4312,2607,8070,1542,6357,9851]);
gap(84,'中间有零的数|Zero as a placeholder','没有百和十，就在对应的位置写零。|Use zeros to hold the hundreds and tens places.',basic,(a,b)=>[`${a*1000} + ${b} = ?`,a*1000+b,`${a} 0 0 ${b}`]);
signs(90,'四位数比大小|Compare four-digit numbers','先比较千位，相同就继续比百位。|Start with thousands. If equal compare hundreds.',[[3728,3278],[2790,3090],[7700,7070],[4060,4060],[8921,8931],[6201,6199]],compareQ);
arithmetic(95,'整千整百数相减|Subtract hundreds','按几个百来算，再把百还原。|Subtract in hundreds. Convert the difference back.','−',dims.map(([a,b])=>[a*500,b*300]),(a,b)=>`(${a/100} − ${b/100}) × 100`);
back(101,'克换成千克|Grams to kilograms','把一千克重的物品看作一组，也就是一千个一克。|Group every thousand grams into one kilogram.','g','kg',1000,[2000,4000,1000,7000,6000,3000]);
L(104,'去掉包装|Net mass','去掉包装后，里面的东西重几克？|How many grams are inside the package?',
 '总质量减去包装的质量。|Subtract the packaging from the total.',basic,(a,b)=>[[`总重 ${a*100} g · 包装 ${b*10} g`,`Total ${a*100} g · Box ${b*10} g`],a*100-b*10,diff(a*100,b*10)]);
L(108,'数字推理|Missing in a grid','每行每列都用一到三，问号是几？|Each row and column uses 1 to 3. What is missing?',
 '先看这一行，再用这一列检查。|Look across the row, then check the column.',range(0),a=>['',(a%3)+1,null,['latin',a],[1,2,3]]);
gap(113,'乘除互查|Check multiplication','把积除以已知因数。|Divide the product by the known factor.',costRows,(a,b)=>[`? × ${b} = ${a}`,a/b,`${a} ÷ ${b}`]);

// 三年级上册
select(4);
convert(3,'小时化成分钟|Hours to minutes','每小时有六十分钟。|Each hour holds sixty minutes.','h','min',60,six);
L(4,'从出发到到达|Minutes between times','同一小时里经过几分钟？|How many minutes pass within the hour?',
 '用结束时的分钟数减去开始时的分钟数。|Subtract the starting minute from the ending minute.',basic,(a,b)=>[`${asTime(7,b*5)} — ${asTime(7,a*5)}`,(a-b)*5,diff(a*5,b*5)]);
L(6,'运动计时|Race times','跑完一圈共用了几秒？|How many seconds for the lap?',
 '先把分钟换成秒，再加余下的秒数。|Turn minutes into seconds and add the leftover seconds.',cases,(a,b,c)=>[`${b} min ${a*c} s`,b*60+a*c,`${b} × 60 + ${a*c}`]);
arithmetic(10,'口算两位数减法|Mental subtraction','先减整十数，再减个位数。|Take away tens first, then ones.','−',[[84,37],[62,26],[98,49],[71,32],[63,55],[52,14]],(a,b)=>diff(a-b+b%10,b%10));
arithmetic(12,'几百几十加法|Add groups of ten','先把两数同时缩小为几个十来相加。|Add the numbers of tens.','+',dims.map(([a,b])=>[a*50,b*30]),(a,b)=>`(${a/10} + ${b/10}) × 10`);
const near100=n=>Math.round(n/100)*100;
L(15,'估算总数|Estimate a sum','各自估到最接近的整百数再相加，约是多少？|Round each number to the nearest hundred, then add.',
 '看十位，满五向百位进一，再算整百数的和。|Use the tens digit to round each addend.',
 [[309,582],[187,369],[618,275],[402,163],[338,126],[556,286]],(a,b)=>[expr(a,'+',b),near100(a)+near100(b),expr(near100(a),'+',near100(b))]);
convert(23,'分米和厘米|Decimeters and centimeters','一分米有十厘米。|One decimeter is ten centimeters.','dm','cm',10,even);
back(24,'毫米换成厘米|Millimeters to centimeters','每十毫米合成一厘米。|Group each ten millimeters into a centimeter.','mm','cm',10,[80,60,150,330,40,520]);
L(28,'千米和米合起来|Mixed distances','这段路一共多少米？|How many meters in total?',
 '千米数乘一千，再加上米数。|Multiply kilometers by 1,000 and add meters.',basic,(a,b)=>[`${a} km ${b*100} m`,a*1000+b*100,expr(a*1000,'+',b*100)]);
back(33,'千克化成吨|Kilograms to tonnes','把千克数除以一千。|Divide the kilograms by 1,000.','kg','t',1000,[2000,5000,10000,9000,3000,4000]);
gap(39,'加法验算|Check a sum','和减去一个加数，得到另一个加数。|Subtract a known addend from the sum.',cases,(a,b,c)=>[`${a*100+c} + ? = ${a*100+b*10+2*c}`,b*10+c,diff(a*100+b*10+2*c,a*100+c)]);
arithmetic(42,'连续退位|Borrow across zeros','从百位借一，十位留九个十，个位得到十。|Borrow a hundred. Leave nine tens and move one ten to the ones.','−',basic.map(([a,b])=>[a*100,b*10+a]),(a,b)=>`${a-100} + (${100} − ${b})`);
gap(44,'找被减数|Find the starting amount','差加减数得到被减数。|Add the difference and the amount taken away.',cases,(a,b,c)=>[`? − ${b*100+c} = ${a*10}`,a*10+b*100+c,expr(b*100+c,'+',a*10)]);
L(52,'求几倍的量|A multiple of a quantity','蓝绳是红绳的几倍已知，蓝绳长几米？|Given the multiplier, how long is the blue rope in meters?',
 '一份的长度乘倍数。|Multiply the length of one part by the multiplier.',dims,(a,b)=>[[`红绳 ${a} m · ${b} 倍`,`Red ${a} m · × ${b}`],a*b,mul(a,b)]);
gap(53,'反过来求一份|Find one share','总长度除以倍数，就是一份的长度。|Divide the total by the multiplier.',basic,(a,b)=>[`? × ${b} = ${a*b}`,a,`${a*b} ÷ ${b}`]);
arithmetic(57,'整十整百数乘法|Multiply tens and hundreds','先算非零部分，再补上末尾的零。|Multiply the nonzero parts. Restore the ending zeros.','×',basic.map(([a,b])=>[a*100,b]),(a,b)=>`${a/100} × ${b} × 100`);
L(70,'估一估要花多少|Estimate cost','每张票估到最接近的整十元，总价约多少元？|Round each ticket to the nearest ten yuan. Estimate the total.',
 '先估单价，再乘张数。|Round the price before multiplying.',cases,(a,b,c)=>[[`每张 ¥${a*10-c} · ${b} 张`,`¥${a*10-c} each · ${b} tickets`],Math.round((a*10-c)/10)*10*b,mul(Math.round((a*10-c)/10)*10,b)]);
L(71,'先求一份|Unit rate','买同样的笔，右边这些要几元？|What is the cost in yuan for the new number of pens?',
 '总价除以原来的支数，再乘新的支数。|Find the cost per pen, then multiply.',cases,(a,b,c)=>[[`${b} 支 ¥${a*b} · ${c} 支`,`${b} for ¥${a*b} · Buy ${c}`],a*c,`${a*b} ÷ ${b} × ${c}`]);
missingSide(85,'知道周长求宽|Find the width');
L(86,'靠墙围篱笆|Fence three sides','长边靠墙，其他三边共需多少米篱笆？|One long side is a wall. How many meters of fence cover the rest?',
 '只围一个长和两个宽。|Use one length and two widths.',dims,(a,b)=>['',a+2*b,`${a} + 2 × ${b}`,rect(a,b)]);
signs(91,'比较几分之一|Compare unit fractions','同样大的整体，分的份数越多，每一份越小。|More equal parts of the same whole mean smaller pieces.',basic.map(([a,b],i)=>i%2?[b,a]:[a,b]),(a,b)=>[`1/${a} ? 1/${b}`,compareOptions[1+Math.sign(b-a)],null,null,compareOptions]);
calc(97,'从一里减分数|Subtract from one','把一写成分子分母相同的分数，再减。|Write one using the same denominator, then subtract.',fractions,(a,b)=>form(`1 − ${a}/${b}`,frac(b-a,b),`${b}/${b} − ${a}/${b}`,parts(b-a,b)));
L(100,'求几分之几|A fraction of a set','取出总数的这个分数，取出几个？|How many items are in this fraction of the set?',
 '先除以分母求一份，再乘分子。|Divide by the denominator, then multiply by the numerator.',fractions,(a,b,i)=>[[`${b*(i+2)} 个的 ${a}/${b}`,`${a}/${b} of ${b*(i+2)}`],a*(i+2),`${b*(i+2)} ÷ ${b} × ${a}`]);
L(106,'只参加一组|Only one group','只参加左边小组的有几人？|How many belong only to the left group?',
 '左组总数减去两组都参加的人数。|Subtract the overlap from the left total.',dims,(a,b)=>['',a-b+1,diff(a,b-1),['venn',a,b+1,b-1]]);

// 三年级下册
select(5);
const headings=[0,2,3,1,0,3];
function turn(p,t,h,k,dir=compass){
 L(p,t,'面朝小旗，按提示转身。现在面向哪里？|Face the flag. Follow the turn cue. Which way are you facing?',h,headings,
 (a,i)=>[tr(k===2?'转身半圈|Half turn':k===1?'向右转|Turn right':'向左转|Turn left'),dir[(a+k+4)%4],null,['compass',a+(dir===compass?0:.5),38+i*4],dir]);
}
turn(3,'辨认相反方向|Opposite directions','北和南相对，东和西相对。|North faces south. East faces west.',2);
turn(4,'向右转|Right turns','向右转是顺时针转四分之一圈。|Move a quarter turn clockwise.',1);
turn(7,'斜向的反方向|Opposite diagonals','东北和西南相对，西北和东南相对。|Northeast is opposite southwest. Northwest is opposite southeast.',2,diagNames);
share(13,'整百数平均分|Sharing hundreds',[[600,3],[800,2],[900,3],[800,4],[600,6],[800,8]]);
arithmetic(17,'首位不够除|Use the first two digits','最高位不够除，先看前两位。|If the leading digit is too small, use the first two digits.','÷',[[156,4],[216,3],[128,8],[315,5],[432,6],[168,7]],(a,b)=>check(a/b,b));
arithmetic(24,'商中间有零|Zero in the quotient','中间一位不够除，在商的这一位写零。|Write zero when the divisor does not fit the middle place.','÷',[[612,3],[408,2],[515,5],[824,4],[707,7],[936,9]],(a,b)=>check(a/b,b));
arithmetic(25,'商末尾有零|Trailing zero','除到个位还剩零，商的个位也要写零。|Keep the final zero in the quotient.','÷',[[840,4],[560,4],[780,6],[960,8],[660,3],[450,3]],(a,b)=>check(a/b,b));
L(27,'估算商|Estimate a quotient','把被除数看成最接近的整百数，商约是多少？|Round the dividend to the nearest hundred, then divide.',
 '先选整百数，再用口诀算。|Round first, then use division facts.',[[597,3],[813,4],[392,4],[915,3],[484,5],[629,6]],(a,b)=>[`${a} ÷ ${b} ≈ ?`,near100(a)/b,`${near100(a)} ÷ ${b}`]);
const sumTable=(p,t,rows)=>L(p,t,'第一行数据的总和是多少？|What is the total of the top row?',
 '横着读同一行，把三个数加在一起。|Read across the row and add the three entries.',rows,(a,b,c)=>['',a+b+c,`${a} + ${b} + ${c}`,['data',a,b,c]]);
sumTable(35,'按行读表|Row totals',triplets);
L(36,'按列读表|Column totals','第三列合计是多少？|What is the total of column three?',
 '找到第三列，竖着加。|Locate the third column and add down.',cases,(a,b,c)=>['',a+c,expr(c,'+',a),['data',a,b,c]]);
arithmetic(39,'乘整十数|Multiply by tens','先乘十位上的数，再乘十。|Multiply by the tens digit, then by ten.','×',basic.map(([a,b])=>[a+12,b*10]),(a,b)=>mul(a,b/10)+' × 10');
arithmetic(41,'两位数不进位乘|No carrying','先算两行部分积，再按数位相加。|Line up and add both partial products.','×',[[12,13],[21,14],[31,12],[11,24],[22,13],[32,12]],(a,b)=>expr(a*(b-10),'+',10*a));
L(49,'连续两次相乘|Packs in boxes','每箱有几盒，每盒有几支笔。一共有几支？|Find the total number of pens across all boxes and packs.',
 '先算一箱有几支，再乘箱数。|Multiply packs by pens per pack, then by boxes.',cases,(a,b,c)=>[[`${a} 箱 · 每箱 ${b} 盒 · 每盒 ${c} 支`,`${a} boxes · ${b} packs each · ${c} pens per pack`],a*b*c,`${b} × ${c} × ${a}`]);
L(50,'连续两次相除|Divide twice','书平均放在各架各层，每层几本？|Books are shared equally across all shelves. How many per shelf?',
 '先算每架的数量，再除以层数。|Divide by racks, then by shelves per rack.',cases,(a,b,c)=>[[`${a*b*c} 本 · ${b} 架 · 每架 ${c} 层`,`${a*b*c} books · ${b} racks · ${c} shelves each`],a,`${a*b*c} ÷ ${b} ÷ ${c}`]);
L(55,'数单位方格|Count area units','每格面积是一，整块面积是多少？|Each square is one unit. Find the area.',
 '先数每行几格，再乘行数。|Multiply squares per row by rows.',basic,(a,b)=>['',a*b,mul(a,b),['squares',a,b]]);
L(61,'正方形面积|Square area','边长如图，面积是多少？|Use the side length to find the area.',
 '正方形的边长乘边长。|Multiply side by side.',ten,a=>['',a*a,mul(a,a),rect(a,a)]);
convert(63,'平方米换平方分米|Square meters to dm²','边长扩大十倍，方格数量是原来的一百倍。|Ten rows of ten smaller units cover a square meter.','m²','dm²',100,six);
L(66,'铺地砖|Tiling a floor','每块砖面积是四平方分米，需要几块？|Each tile covers 4 dm². How many tiles?',
 '先算地面面积，再除以每块砖的面积。|Divide the floor area by one tile’s area.',dims,(a,b)=>['dm',a*b,`${2*a} × ${2*b} ÷ 4`,rect(2*a,2*b)]);
L(74,'全年天数|Days in a year','这一年有多少天？|How many days are in this year?',
 '通常四年一闰。整百年份要能被四百整除才是闰年。|Leap years are divisible by 4. Century years must be divisible by 400.',
 [2024,2025,2000,1900,2032,2027],y=>[String(y),y%4===0&&(y%100!==0||y%400===0)?366:365,null,null,[364,365,366]]);
L(78,'跨过中午|Across noon','从上午到下午经过几小时？|How many hours pass across noon?',
 '把下午的时刻换成二十四时计时法，再减。|Convert the afternoon hour to 24-hour time, then subtract.',basic,(a,b)=>[[`上午 ${a} 时至下午 ${b} 时`,`${a} a.m. to ${b} p.m.`],12+b-a,diff(12+b,a)]);
L(83,'活动日历|Weekdays','从周一开始，经过这些天后是星期几？|Start on Monday. Which weekday number is it after this many days?',
 '每七天回到同一星期几。周一记一，周日记七。|Remove whole weeks. Monday is 1 and Sunday is 7.',
 [9,7,16,20,26,29],d=>[[`经过 ${d} 天`,`${d} days later`],d%7+1,`${d} ÷ 7 = ${Math.floor(d/7)} … ${d%7}`,null,d%7===6?[5,6,7]:d%7===0?[1,2,3]:null]);
signs(86,'一位小数比大小|Compare tenths','先比整数部分，再比十分位。|Compare whole parts, then tenths.',[[3.4,3.8],[.9,1],[2.4,2.1],[4,4.3],[7.2,7.2],[3.1,2.9]],compareQ);
arithmetic(89,'小数减法|Subtract tenths','小数点对齐，十分位不够减就退一。|Align decimal points and regroup a whole as ten tenths.','−',[[4.5,1.8],[6.3,2.7],[9,3.9],[7.1,1.5],[5.4,2.6],[8.2,3.8]],(a,b)=>`(${Math.round(a*10)} − ${Math.round(b*10)}) ÷ 10`);
L(91,'购物找零|Decimal change','付十元，买两件后还剩几元？|Pay ten yuan for both items. What is left?',
 '先求总价，再从十元中减去。|Add the prices, then subtract from ten.',basic,(a,b)=>[`¥${a/2} · ¥${b/2}`,10-(a+b)/2,diff(10,(a+b)/2)]);
L(94,'选不同的数字|Digit choices','从这些非零数字中选两个，能排几个不同的两位数？|How many two-digit numbers without reuse?',
 '十位有几种选法，个位就少一种，再相乘。|Choose the tens digit. The ones place has one fewer choice.',range(3),a=>[rangeDigits(a),a*(a-1),mul(a,a-1)]);
function rangeDigits(n){return times(n,i=>i+1).join(' · ')}
L(96,'循环赛|Round robin','每两队比赛一次，共有几场？|Each pair of teams plays once. How many games?',
 '每队和其他队各赛一次，统计时每场算了两遍。|Each team plays all others. Divide the count by two.',ten,n=>[[`${n} 队`,n+' teams'],n*(n-1)/2,`${n} × ${n-1} ÷ 2`]);
gap(103,'乘除验算|Missing multiplier','积除以一个因数，得到另一个。|Divide the product by the known factor.',dims,(a,b)=>[`${a+10} × ? = ${(a+10)*(b+12)}`,b+12,`${(a+10)*(b+12)} ÷ ${a+10}`]);
L(106,'经过几个月|Months between dates','同一年，从前一个月初到后一个月初，经过几个月？|How many months between these month starts in the same year?',
 '用后一个月的月份减前一个月的月份。|Subtract the earlier month number from the later one.',dims,(a,b)=>[[`${b} 月初至 ${a} 月初`,`Month ${b} to month ${a}`],a-b,diff(a,b)]);

// 四年级上册
select(6);
digit(4,'找十万位数字|Hundred-thousands digit',100000,[2543830,345876,4590083,620458,139034,7820462]);
L(7,'从数位写数|Build a large number','把两级的数合起来。|Combine the two place-value groups.',
 '万级后面留四位，个位这一级不够四位就在前面补零。|Reserve four places after the ten-thousands group. Pad the lower group with zeros.',
 dims,(a,b)=>[[`${a} 万零 ${b} 十`,`${a} ten-thousands and ${b} tens`],a*10000+b*10,expr(a*10000,'+',b*10)]);
signs(11,'大数比大小|Compare large numbers','位数多的自然数大，位数相同从最高位开始比。|Compare digit counts, then compare from the left.',[[72340,73240],[81005,80999],[130045,130054],[105000,99999],[503201,503201],[69010,69100]],compareQ);
gap(12,'整万数改写|Write in ten-thousands','去掉末尾四个零，用万作单位。|Remove four final zeros and express in ten-thousands.',[38,209,41,1060,392,82],a=>[[`${a*10000} = ? 万`,`${a*10000} = ? × 10000`],a,a*10000+' ÷ 10000']);
countBy(17,'相邻自然数|Consecutive numbers','相邻两个自然数相差一。|Consecutive natural numbers differ by one.',[99,999,9999,99999,999999,9999999].map(a=>[a-1,1]));
gap(18,'十进制进率|Base ten','相邻数位之间，每十个低一级的单位换成一个高一级的单位。|Ten of a lower unit make one of the next higher unit.',six,a=>[[`${a} 千万 = ? 万`,`${a} ten-millions = ? ten-thousands`],1000*a,mul(a,1000)]);
gap(20,'改写成亿|Hundred-millions','每一亿有八个零。|One hundred million has eight zeros.',[3,7,12,45,63,91],a=>[[`${a*100000000} = ? 亿`,`${a*100000000} = ? × 100000000`],a,a*100000000+' ÷ 100000000']);
L(21,'近似到亿|Round in hundred-millions','四舍五入到亿位，约是几亿？|Round to the nearest hundred million. How many hundred-millions?',
 '看千万位，满五进一。|Round up for five or more in the ten-millions place.',[74,58,65,29,93,105],a=>[String(a*1e7),Math.round(a/10),a+' ÷ 10 ≈ '+Math.round(a/10)]);
countBy(26,'计算器找规律|Explore a pattern','比较相邻结果，找每次增加的数。|Compare consecutive terms to find the step.',six.map(a=>[111*a,111]));
back(35,'平方米换公顷|Square meters to hectares','平方米数除以一万。|Divide square meters by 10,000.','m²','ha',10000,even.map(n=>n*10000));
convert(36,'平方千米换平方米|Square kilometers to m²','一平方千米能排一千行，每行一千平方米。|A thousand rows of a thousand square meters make a square kilometer.','km²','m²',1000000,six);
const lineNames=labels('直线|Line;射线|Ray;线段|Segment');
L(38,'线段、射线和直线|Lines, rays and segments','根据端点判断这是什么线。|Identify the figure by its endpoints.',
 '直线没有端点，射线有一个，线段有两个。|A line has no endpoints, a ray has one, a segment has two.',
 [2,1,0,2,0,1],(a,i)=>['',lineNames[a],null,['ends',a,i],lineNames]);
gap(43,'周角|A full turn','绕一点转一周是三百六十度。减去已转的角度。|A full turn is 360°. Subtract the angle already turned.',
 [45,120,135,200,270,310],a=>[a+'° + ?° = 360°',360-a,diff(360,a)]);
gap(44,'拼一个直角|Complementary angles','两个角合成九十度。|A right angle totals 90 degrees.',[28,15,35,47,66,52],a=>[a+'° + ?° = 90°',90-a,diff(90,a)]);
arithmetic(48,'因数末尾有零|Factors ending in zero','先乘非零部分，再补回末尾的零。|Multiply without trailing zeros, then restore them.','×',dims.map(([a,b])=>[a*50,b*10]),(a,b)=>`${a/10} × ${b/10} × 100`);
L(51,'积的变化|Scaling a product','一个因数不变，另一个乘图中的倍数。新积是多少？|One factor stays fixed. Multiply the other by the factor shown. What is the new product?',
 '积也乘相同的倍数。|The product scales by that same factor.',cases,(a,b,c)=>[[`原积 ${a*b} · 倍数 ${c}`,`Old product ${a*b} · Scale ${c}`],a*b*c,mul(a*b,c)]);
onePrice(52,'总价和数量|Unit cost',dims.map(([a,b])=>[a*b*15,b]));
L(53,'路程求时间|Travel time','按给出的速度走完这段路要几小时？|How many hours does the journey take?',
 '路程除以速度得到时间。|Divide distance by speed.',dims,(a,b)=>[`${a*b*10} km · ${10*a} km/h`,b,`${a*b*10} ÷ ${10*a}`]);
const lines=labels('平行|Parallel;垂直|Perpendicular;斜交|Oblique');
L(57,'平行与垂直|Parallel or perpendicular','图中两条直线是什么关系？|How are these two lines related?',
 '同一平面内平行线不相交。相交成直角就是垂直。|Parallel lines never meet. Perpendicular lines meet at right angles.',
 [0,1,2,1,0,2],(a,i)=>['',lines[a],null,['lines',a,i],lines]);
L(61,'点到直线的距离|Point to line','哪段长度表示点到直线的距离？|Which length is the distance from the point to the line?',
 '垂线段最短，选最小的长度。|The perpendicular segment is shortest.',triplets,(a,b,c)=>[sides(a,b,c),Math.min(a,b,c),null,null,[a,b,c]]);
gap(65,'平行四边形的周长|Parallelogram perimeter','两组对边分别相等，相邻边之和乘二。|Opposite sides match. Double the sum of adjacent sides.',dims,
 (a,b)=>[[`邻边 ${a} 和 ${b} · 周长 ?`,`Adjacent sides ${a} and ${b} · Perimeter ?`],(a+b)*2,`(${a} + ${b}) × 2`]);
L(74,'商的位数|Quotient length','商是几位数？|How many digits are in the quotient?',
 '从最高位试除，第一位商写在哪一位，就有几位。|Start at the left. Find the place of the first quotient digit.',
 [[361,43],[942,21],[645,83],[954,37],[780,90],[846,18]],(a,b)=>[`${a} ÷ ${b}`,String(Math.floor(a/b)).length,String(Math.floor(a/b)),null,[1,2,3]]);
L(79,'试商后调小|Lower an estimate','找出整数商。|Find the whole-number quotient.',
 '试商乘除数超过被除数，就把试商调小。|Reduce a trial quotient if its product exceeds the dividend.',
 [[126,23],[214,34],[175,24],[247,43],[300,54],[357,44]],(a,b)=>[`${a} ÷ ${b}`,Math.floor(a/b),check(Math.floor(a/b),b)]);
L(82,'有余数除法|Two-digit remainders','余数是多少？|What is the remainder?',
 '被除数减去除数乘整数商的积。|Subtract divisor times whole quotient.',cases,(a,b,c)=>[`${a*(b+20)+c} ÷ ${b+20}`,c,diff(a*(b+20)+c,a*(b+20))]);
gap(87,'商不变的规律|Equivalent divisions','被除数和除数同时乘相同的非零数。|Scale the dividend and divisor equally.',dims,(a,b)=>[`${a*b} ÷ ${b} = ? ÷ ${b*10}`,a*b*10,mul(a*b,10)]);
bigger(95,'比较三组数据|Compare bars',cases.map(([a,b,c],i)=>i%3===0?[b,a,c]:i%3===1?[a,b,c]:[c,b,a]));
L(98,'条形图里的总量|Read a scaled total','三个柱子合计多少？|What is the total of the three bars?',
 '看清纵轴每格的数量，读数后再相加。|Use the scale on the vertical axis before adding.',cases,(a,b,c)=>['',2*(a+b+c),`${a*2} + ${b*2} + ${c*2}`,['scaled',a,b,c]]);
L(105,'烙饼的时间|Cooking in batches','一次能烙两张饼，每面一分钟。两面都烙，最快几分钟？|Two pancakes fit at once. Each side takes a minute. Minimum minutes for both sides?',
 '两张以上时，每分钟烙两个面，轮换排好就能一直烙满。|Rotate pancakes to cook two sides each minute without empty spaces.',six,n=>[[`${n} 张饼`,n+' pancakes'],n,`${n} × 2 ÷ 2`]);

L(106,'安排等候顺序|Minimize total waiting','三人排队，各需图中所示的分钟数。三人开始前总共最少等几分钟？|Three people need the minutes shown. What is the least total wait before service?',
 '用时短的先办。最短的时间算两次，中间的算一次。|Serve the quickest first. Count the shortest time twice and the middle time once.',triplets,(a,b,c)=>{const [x,y]=[a,b,c].sort((i,j)=>i-j);return [sides(a,b,c),2*x+y,`${x} + (${x} + ${y})`]});

const stacks=[[1,0,2,2],[3,1,1,0],[2,3,0,1],[3,0,0,3],[1,2,1,0],[0,1,1,2]];
const decimals=[234,609,753,875,106,348];
const tenths=dims.map(([a,b])=>[a/10,b/10]);
const angles=[[45,65,120],[80,100,90],[125,80,60],[60,130,100],[90,90,80],[75,95,115]];
const nearestInt=(a,b)=>Math.floor((a+b/2)/b);
const translate=(p,t,k)=>L(p,t,k?'向上平移后，纵坐标是多少？|After sliding up, what is the new y-coordinate?':'向右平移后，横坐标是多少？|After sliding right, what is the new x-coordinate?',
 '向右只增加横坐标，向上只增加纵坐标。|Right adds to x. Up adds to y.',triplets,(a,b,c)=>[point(a,b)+(k?' ↑ ':' → ')+c,(k?b:a)+c,expr(k?b:a,'+',c)]);

// 四年级下册
select(7);
gap(3,'被减数和减数|Missing subtrahend','被减数减去差，得到减数。|Subtract the difference from the starting number.',dims,(a,b)=>[`${a*12} − ? = ${b*7}`,a*12-b*7,diff(a*12,b*7)]);
gap(5,'有余数时求被除数|Recover the dividend','除数乘商，再加余数。|Multiply divisor by quotient and add the remainder.',cases,(a,b,c)=>[[`? ÷ ${a} = ${b} 余 ${c}`,`? ÷ ${a} = ${b} R ${c}`],a*b+c,`${a} × ${b} + ${c}`]);
calc(6,'零在算式里|Zero in calculations','零乘任何数得零，零除以非零数也得零。|Zero times any number is zero. Zero divided by a nonzero number is zero.',dims,(a,b,i)=>form(`${a*9} − 0 ${i%2?'×':'÷'} ${b}`,a*9,diff(a*9,0)));
calc(9,'中括号与小括号|Nested brackets','先算小括号，再算中括号，最后做除法。|Evaluate parentheses, then brackets, then divide.',cases,(a,b,c)=>form(`${a*b*(b+c)} ÷ [${b} × (${b} + ${c})]`,a,`${a*b*(b+c)} ÷ ${b*(b+c)}`));
L(14,'从正面看|Front view','数字是每格积木的高度。从正面看能看到几个正方形？|Numbers show stack heights. How many squares in the front view?',
 '从下往上看，每一列只看最高的一摞，再把高度相加。|Look from the bottom. Add the tallest height in each column.',stacks,(a,b,c,d)=>['',Math.max(a,c)+Math.max(b,d),expr(Math.max(a,c),'+',Math.max(b,d)),['stacks',a,b,c,d]]);
L(15,'从左面看|Left view','数字表示积木高度。从左面看能看到几个正方形？|Numbers show stack heights. How many squares in the left view?',
 '每一横行取最高的一摞，把两个高度相加。|Add the maximum heights of the two rows.',stacks,(a,b,c,d)=>['',Math.max(a,b)+Math.max(c,d),expr(Math.max(a,b),'+',Math.max(c,d)),['stacks',a,b,c,d]]);
gap(18,'加法交换律|Switch addends','交换加数的位置，和不变。|Switching addends keeps the sum.',dims,(a,b)=>[`${a*19} + ${b*13} = ${b*13} + ?`,a*19]);
calc(20,'连减简算|Subtract a sum','连续减去两个数，等于减去它们的和。|Subtract both numbers together.',dims,(a,b)=>form(`${a*100+b} − ${b*11} − ${100-b*11}`,a*100+b-100,diff(a*100+b,100)));
calc(25,'乘法结合律|Regroup factors','把二十五和四先乘，得到一百。|Group 25 and 4 to make 100.',ten,a=>form(`25 × ${a} × 4`,100*a,mul(100,a)));
calc(27,'提取相同因数|Factor a common term','找出共同的因数，再把另外两个数相加。|Keep the shared factor and add the other factors.',dims,(a,b)=>form(`${a} × ${b} + ${a} × ${100-b}`,a*100,mul(a,100)));
calc(29,'连除的规律|Successive division','连续除以两个数，等于除以它们的积。|Divide by the product of the two divisors.',ten,a=>form(`${a*100} ÷ 4 ÷ 25`,a,a*100+' ÷ 100'));
L(33,'小数的计数单位|Count hundredths','这个小数有多少个百分之一？|How many hundredths make this number?',
 '一里面有一百个百分之一，十分之一是十个百分之一。|One whole has 100 hundredths. One tenth has ten.',decimals,a=>[String(a/100),a,mul(a/100,100)]);
L(35,'小数的数位|Hundredths digit','百分位上是几？|Which digit is in the hundredths place?',
 '小数点右边第二位是百分位。|Look two places to the right of the decimal point.',decimals,a=>[String(a/1000),Math.floor(a/10)%10,String(a).split('').join(' · ')]);
gap(38,'小数末尾添零|Trailing zeros','在小数末尾添零，大小不变。|Appending zeros after the final decimal digit preserves the value.',decimals,a=>[`${a/100}00 = ?`,a/100]);
calc(45,'小数点向左移|Shift left twice','除以一百，小数点向左移动两位。|Move the decimal two places left to divide by 100.',decimals,a=>form(a+' ÷ 100',a/100));
convert(48,'米换厘米|Meters to centimeters','一米是一百厘米。|Multiply meters by 100.','m','cm',100,decimals.map(a=>a/100));
back(50,'克换千克|Grams to kilograms','把克数除以一千，就得到千克数。|There are 1,000 grams in a kilogram.','g','kg',1000,decimals);
L(53,'保留两位小数|Round to hundredths','保留两位小数，选出相等的数。|Round to two decimal places. Select the equivalent value.',
 '看千分位，满五就向百分位进一。|If the thousandths digit is at least five, raise the hundredths digit.',decimals,a=>[a/1000+' ≈ ?',nearestInt(a,10)/100]);
const triKinds=labels('锐角三角形|Acute;直角三角形|Right;钝角三角形|Obtuse');
L(62,'按角分三角形|Classify by angles','按最大的角分，这是什么三角形？|Classify the triangle by its largest angle.',
 '最大角小于、等于或大于九十度，分别对应锐角、直角和钝角三角形。|Compare the largest angle to 90°.',[65,90,125,80,115,90],(a,i)=>{const b= Math.floor((180-a)/2)+(i===5?10:0);return [`${a}° · ${b}° · ${180-a-b}°`,triKinds[Math.sign(a-90)+1],null,null,triKinds]});
L(63,'等腰三角形周长|Isosceles perimeter','已知腰和底，周长是多少？|Given the equal side and base, find the perimeter.',
 '两条腰一样长，腰长乘二再加底。|Double the equal side and add the base.',dims,(a,b)=>[[`腰 ${a} · 底 ${b}`,`Equal side ${a} · Base ${b}`],2*a+b,`2 × ${a} + ${b}`]);
L(66,'四边形内角和|Quadrilateral angles','第四个内角是多少度？|Find the fourth interior angle in degrees.',
 '用三百六十度减去其余三个角。|Subtract the other three angles from 360°.',angles,(a,b,c)=>[`${a}° · ${b}° · ${c}°`,360-a-b-c,diff(360,a+b+c)]);
calc(75,'小数加减混合|Mixed decimal sums','小数点对齐，从左往右计算。|Align decimal points and work left to right.',cases,(a,b,c)=>form(`${a/10} + ${b/100} − ${c/10}`,(10*a+b-10*c)/100,diff((10*a+b)/100,c/10)));
calc(76,'小数凑整|Make a whole','先找小数部分能凑成一的两个数。|Pair fractional parts that make one.',dims,(a,b)=>form(`${a+b/10} + ${b/100} + ${(10-b)/10}`,a+1+b/100,expr(a+1,'+',b/100)));
L(80,'对称点间的距离|Mirror distance','每格一厘米。两个对称点相距几厘米？|Each square is 1 cm. How far apart are the mirror points in cm?',
 '对称点到对称轴的距离相等，数一边再乘二。|Both points are equally far from the axis. Double one distance.',range(1),a=>['',2*a,mul(a,2),['mirror',a]]);
L(82,'连续平移|Two slides','先向右，再向左。最后在起点右边几格？|Slide right, then left. How many squares right of the start?',
 '相反方向的两次平移，步数相减。|Subtract the two slides in opposite directions.',dims,(a,b)=>[`→ ${a}   ← ${b}`,a-b,diff(a,b)]);
L(88,'由平均数求总数|Total from mean','每组平均分和组数如图。总分是多少？|Given the mean score and group count, find the total.',
 '平均数乘组数得到总数。|Multiply the mean by the number of groups.',dims,(a,b)=>[[`平均 ${a} 分 · ${b} 组`,`Mean ${a} · ${b} groups`],a*b,mul(a,b)]);
L(90,'比较两行数据|Compare two series','第一列的两个数据相差多少？|How far apart are the two numbers in the first column?',
 '先认准第一列，用较大数减较小数。|Read down the first column and subtract the smaller value.',cases,(a,b,c)=>['',a-b,diff(a,b),['data',a,b,c]]);
L(100,'假设全是兔|Suppose all are rabbits','鸡兔同笼，有几只鸡？|How many chickens are among the chickens and rabbits?',
 '假设全是兔，用多算的脚数除以二。|Assume all have four feet. Divide the extra feet by two.',dims,(a,b)=>[[`${a+b} 头 · ${2*a+4*b} 脚`,`${a+b} heads · ${2*a+4*b} feet`],a,`(${4*(a+b)} − ${2*a+4*b}) ÷ 2`]);

// 五年级上册
select(8);
const cash=[[125,4],[234,3],[158,6],[326,5],[208,8],[425,7]];

const valueSigns=(text,v,w)=>[text,compareOptions[Math.sign(v-w)+1],null,null,compareOptions];
const floorOrders=(p,t,h,ceil)=>L(p,t,ceil?'每箱最多装指定数量，装完至少要几箱？|How many boxes are needed to pack everything?':'每段绳子一样长，最多能剪几整段？|How many full lengths of rope can be cut?',
 h,remRows,(a,b)=>[ceil?[`共 ${a} kg · 每箱 ${b/10} kg`,`${a} kg · ${b/10} kg per box`]:[`共 ${a/10} m · 每段 ${b/10} m`,`${a/10} m · ${b/10} m each`],
 (ceil?Math.ceil:Math.floor)((ceil?a*10:a)/b),`${ceil?a:a/10} ÷ ${b/10} ≈ ${round((ceil?a*10:a)/b)}`]);
L(6,'积的小数位数|Decimal places in products','先不去掉积末尾的零，应点出几位小数？|Before trimming zeros, how many decimal places in the product?',
 '两个因数的小数位数相加。|Add the decimal place counts of the two factors.',[[23,2,1],[45,1,1],[74,3,1],[63,2,2],[53,1,2],[38,3,2]],(n,a,b)=>[`${n/10**a} × ${7/10**b}`,a+b,expr(a,'+',b)]);
signs(7,'积比原数大吗|Compare a product','正数乘小于一的正数，积变小。乘大于一的数，积变大。|A positive multiplier below one shrinks a positive number. Above one it grows.',[4,16,10,8,13,2],(a,i)=>valueSigns(`${i+3} × ${a/10} ? ${i+3}`,a,10));
L(11,'积的近似数|Round a product','计算后保留两位小数。|Round the product to hundredths.',
 '先求准确的积，再看千分位四舍五入。|Find the exact product and check the thousandths digit.',cash,(a,b)=>[`${a/100} × ${b/10} ≈ ?`,nearestInt(a*b,10)/100,String(a*b/1000)]);
calc(12,'小数乘法简算|Distribute decimals','把相同因数提出，先凑成十。|Factor out the repeated term and make ten.',tenths,(a,b)=>form(`${a} × ${b} + ${a} × ${10-b}`,10*a,mul(a,10)));
L(15,'购物找零|Shopping change','付五十元，找回多少元？|How much change from 50 yuan?',
 '先计算总价，再从五十元里减去。|Subtract total cost from 50 yuan.',cash,(a,b)=>[[`单价 ¥${a/100} · ${b} 件`,`¥${a/100} each · ${b} items`],50-a*b/100,diff(50,a*b/100)]);
L(16,'分段计费|Taxi fares','前三千米八元。以后每千米一点五元，共多少钱？|The first 3 km cost ¥8. Each extra km costs ¥1.50. Total fare in yuan?',
 '先减去起步里程，再算超出部分的费用，加上八元。|Charge only the extra distance at the new rate, then add ¥8.',ten,n=>[n+' km',8+(n-3)*1.5,`8 + ${n-3} × 1.5`]);
translate(20,'改变列数|Change the column',0);
translate(21,'改变行数|Change the row',1);
L(22,'同一行的距离|Horizontal distance','两个点在同一行，相距几格？|How many squares apart are these points in the same row?',
 '纵坐标相同，横坐标相减。|The y-values match. Subtract the x-values.',cases,(a,b,c)=>[point(b,c)+' · '+point(a,c),a-b,diff(a,b)]);
arithmetic(26,'商的中间补零|Zeros in decimal quotients','不够商一就写零占位，再继续除。|Write a zero where the divisor does not fit. Continue dividing.','÷',six.map(a=>[round(a*(a+0.01)),a]),(a,b)=>`${b*b} ÷ ${b} + 0.01`);
signs(30,'商的变化|Compare a quotient','正数除以小于一的正数，商变大。除以大于一的数，商变小。|Dividing a positive number by a positive number below one increases it. Above one it decreases.',[2,10,4,12,15,5],(a,i)=>valueSigns(`${i+2} ÷ ${a/10} ? ${i+2}`,10,a));
L(32,'商的近似数|Round a quotient','商保留一位小数。|Round the quotient to tenths.',
 '除到百分位，再四舍五入。|Divide through hundredths and round.',remRows,(a,b)=>[`${a} ÷ ${b} ≈ ?`,nearestInt(10*a,b)/10,String(round(a/b))]);
floorOrders(39,'进一法|Round up to pack','有剩余就要多用一箱。|Any leftover needs another box.',true);
floorOrders(40,'去尾法|Count whole pieces','只计算能剪出的整段。|Count only complete pieces.',false);
L(46,'比较摸球机会|Compare chances','同样大小的球中，随机摸一个，哪种颜色更可能？|Draw one equal-sized ball at random. Which color is more likely?',
 '比较两种球的数量。个数一样，机会就一样。|Compare the counts. Equal counts give equal chances.',[[4,2],[3,3],[2,5],[4,1],[3,4],[5,3]],(a,b)=>{const o=labels('红色|Red;一样|Equal;蓝色|Blue');return ['',o[Math.sign(b-a)+1],null,['balls',a,b],o]});
L(48,'一定、可能和不可能|Certainty','随机抽一张，会抽到星星吗？|Draw a card at random. Will it be a star?',
 '全是星星就一定抽到，一张星星也没有就不可能。|All stars means certain. No stars means impossible.',[[2,3],[0,5],[4,4],[3,6],[2,2],[0,3]],(a,b)=>{const o=labels('一定|Certain;可能|Possible;不可能|Impossible');return ['★'.repeat(a)+'●'.repeat(b-a),o[a===0?2:a===b?0:1],null,null,o]});
L(55,'代入公式|Substitute a value','把字母换成给出的数，结果是多少？|Substitute the given value. What is the result?',
 '字母前面的数和字母相乘，然后再加。|Multiply the letter’s value by its coefficient before adding.',cases,(a,b,c)=>[`x = ${a}   ·   ${b}x + ${c}`,a*b+c,`${b} × ${a} + ${c}`]);
gap(64,'等式两边同时减|Keep equations balanced','等式两边减去同一个数，等式仍成立。|Subtract the same number on each side.',dims,(a,b)=>[`x + ${b} = ${a}  →  x = ${a} − ?`,b]);
unknown(68,'除法方程|Division equations','两边都乘除数。|Multiply both sides by the divisor.',dims,(a,b)=>[`x ÷ ${b} = ${a}`,a*b,mul(a,b)]);
unknown(70,'先减后除|Two-step equations','两边先减去常数，再除以未知数的系数。|Subtract the constant, then divide by the coefficient.',cases,(a,b,c)=>[`${a}x + ${b} = ${a*c+b}`,c,`(${a*c+b} − ${b}) ÷ ${a}`]);
unknown(71,'含括号的方程|Equations with brackets','把括号看作整体，先除再减。|Treat the parentheses as a unit. Divide, then subtract.',cases,(a,b,c)=>[`${a}(x + ${b}) = ${a*(b+c)}`,c,`${a*(b+c)} ÷ ${a} − ${b}`]);
unknown(77,'合并两个未知项|Combine like terms','先把两个系数相加，再用等式右边的数去除以这个和。|Add the coefficients, then divide the total by their sum.',cases,(a,b,c)=>[`${a}x + ${b}x = ${(a+b)*c}`,c,`${(a+b)*c} ÷ ${a+b}`]);
L(79,'相遇问题|Meeting time','两人相向而行，几小时后相遇？|Two walkers approach each other. How many hours until they meet?',
 '路程除以两人的速度和。|Divide distance by the sum of the speeds.',cases,(a,b,c)=>[`${(a+b)*c} km · ${a} → ← ${b} km/h`,c,`${(a+b)*c} ÷ (${a} + ${b})`]);
gap(88,'由面积求底|Recover the base','平行四边形的面积除以高。|Divide parallelogram area by height.',dims,(a,b)=>[[`面积 ${a*b} · 高 ${b} · 底 ?`,`Area ${a*b} · Height ${b} · Base ?`],a,`${a*b} ÷ ${b}`]);
gap(91,'由面积求三角形的高|Triangle height','三角形面积乘二，再除以底。|Double triangle area and divide by the base.',dims,(a,b)=>[[`面积 ${a*b/2} · 底 ${a} · 高 ?`,`Area ${a*b/2} · Base ${a} · Height ?`],b,`${a*b/2} × 2 ÷ ${a}`]);
gap(95,'求梯形的高|Trapezoid height','面积乘二，再除以上下底的和。|Double the area and divide by the sum of the bases.',cases,(a,b,c)=>[[`面积 ${(a+b)*c/2} · 两底 ${a}、${b} · 高 ?`,`Area ${(a+b)*c/2} · Bases ${a}, ${b} · Height ?`],c,`${(a+b)*c/2} × 2 ÷ ${a+b}`]);
L(99,'组合图形面积|Composite area','长方形上加一个同底的三角形，总面积是多少？|A triangle sits on a rectangle of equal base. Total area?',
 '把长方形和三角形的面积加起来。|Add rectangle and triangle areas.',cases,(a,b,c)=>['',a*b+a*c/2,expr(a*b,'+',a*c/2),['house',a,b,c]]);
const avenue=(p,t,how,k)=>L(p,t,k?'直路一侧两端都不种，要种几棵？|Omit both ends. How many trees on one side?':'直路一侧只种一端，要种几棵？|Include just one end. How many trees on one side?',how,trees,(a,b)=>[[`路长 ${a} m · 间隔 ${b} m`,`Path ${a} m · Spacing ${b} m`],a/b+k,`${a} ÷ ${b}${k?' − 1':''}`]);
avenue(105,'两端都不种|Neither end planted','两端都不种，棵数比间隔数少一。|With both ends excluded, subtract one from the gaps.',-1);
avenue(106,'只种一端|One end planted','只种一端，棵数等于间隔数。|With one end included, count one tree per gap.',0);
L(107,'从棵数求间隔|Spacing between trees','直路一侧两端都种，相邻两棵间隔几米？|Trees include both ends on one side of a path. Spacing in meters?',
 '路长除以棵数减一的差。|Divide length by one less than the tree count.',trees,(a,b)=>[[`${a} m · ${a/b+1} 棵`,`${a} m · ${a/b+1} trees`],b,`${a} ÷ ${a/b}`]);

// 五年级下册
select(9);
const same=[[1,2,5],[3,1,6],[5,3,10],[2,4,7],[3,2,8],[1,5,9]];
const finites=[[1,4],[3,5],[7,8],[9,20],[1,2],[13,25]];
const box=(a,b,c)=>['box',a,b,c];
const divisor=(p,t,h,k,rows)=>L(p,t,'这个数是指定数的倍数吗？|Is this number a multiple of the divisor shown?',h,rows,n=>[`${n} ÷ ${k}`,binary[n%k?1:0],`${k} × ${Math.floor(n/k)} + ${n%k}`,null,binary]);
L(3,'补成立方体|Complete a cube','每格标的是积木高度。补成棱长为三的正方体，还缺几块？|Each number is a stack height. How many cubes are missing from a 3 by 3 by 3 cube?',
 '大正方体需要二十七块，减去已有的总块数。|A full cube needs 27 blocks. Subtract the current count.',stacks,(a,b,c,d)=>['',27-a-b-c-d,diff(27,a+b+c+d),['stacks',a,b,c,d]]);
L(7,'因数的对数|Factor pairs','不计顺序，两个正整数相乘得到这个数，有几种搭配？|How many unordered pairs of positive integers multiply to this number?',
 '从一开始试除，到两个因数交换位置时停下。|Start at one. Stop before repeating a reversed pair.',[12,18,16,20,24,36],n=>{const pairs=[];for(let i=1;i*i<=n;i++)if(n%i===0)pairs.push(i+'×'+n/i);return [String(n),pairs.length,pairs.join(' · ')]});
divisor(9,'二的倍数|Multiples of two','个位是零、二、四、六、八就是二的倍数。|Check whether the ones digit is even.',2,[123,458,645,290,107,808]);
divisor(9,'五的倍数|Multiples of five','只要看个位是不是零或五。|Look for a final zero or five.',5,[95,237,410,573,625,98]);
gap(11,'补成三的倍数|Make a multiple of three','把各位数字相加，选能让和成为三的倍数的最小非负数字。|Choose the smallest digit that makes the digit sum divisible by three.',[25,46,75,34,23,61],a=>[[`${a}? · 最小补数`,`${a}? · Smallest digit`],(3-a%3)%3,expr(Math.floor(a/10),'+',a%10),null,[0,1,2]]);
L(15,'分解质因数|Prime factorization','空格里缺哪个质数？|Which prime factor is missing?',
 '用原数依次除以已知的质因数。|Divide by each known prime factor.',[2,3,5,7,11,13],a=>[`${6*a} = 2 × 3 × ?`,a,`${6*a} ÷ 6`]);
L(19,'长方体棱长总和|Total edge length','所有棱加起来有多长？|Find the total length of all edges.',
 '长、宽、高各有四条。|There are four edges of each length.',triplets,(a,b,c)=>['',4*(a+b+c),`4 × (${a} + ${b} + ${c})`,box(a,b,c)]);
L(24,'无盖纸盒|Open box','上面没有盖子，用纸面积是多少？|Find the surface area without a lid.',
 '一个底面加上前后左右四个侧面。|Add one base and the four side faces.',triplets,(a,b,c)=>['',a*b+2*(a+b)*c,`${a*b} + 2 × (${a+b}) × ${c}`,box(a,b,c)]);
L(25,'正方体表面积|Cube surface area','六个面的总面积是多少？|What is the area of all six faces?',
 '求出一个正方形面的面积，再乘六。|Square the edge and multiply by six.',six,a=>['',6*a*a,`6 × ${a} × ${a}`,box(a,a,a)]);
L(30,'正方体的体积|Cube volume','正方体中能放几个单位小方块？|How many unit cubes fit inside?',
 '每层是棱长的平方，再乘层数。|Square the edge for one layer. Multiply by the number of layers.',six,a=>['',a**3,`${a} × ${a} × ${a}`,['cut',a]]);
gap(31,'体积求高|Height from volume','体积除以底面积就是高。|Divide volume by base area.',triplets,(a,b,c)=>[[`体积 ${a*b*c} · 底面积 ${a*b} · 高 ?`,`Volume ${a*b*c} · Base area ${a*b} · Height ?`],c,`${a*b*c} ÷ ${a*b}`]);
convert(34,'立方分米换立方厘米|Cubic units','每条棱扩大十倍，体积的单位进率是一千。|Ten smaller units on each edge make 1,000 in volume.','dm³','cm³',1000,decimals.map(n=>n/100));
L(40,'排水测体积|Water displacement','石块完全浸没。石块的体积是多少立方厘米？|The stone is submerged. Find its volume in cubic centimeters.',
 '水面上升的高度乘容器的底面积。|Multiply the rise by the container’s base area.',cases,(a,b,c)=>[[`底面积 ${a*10} cm² · 水深 ${b} → ${b+c} cm`,`Base ${a*10} cm² · Depth ${b} → ${b+c} cm`],a*10*c,mul(a*10,c)]);
L(46,'分数单位|Unit fractions','蓝色部分含有几个这样的分数单位？|How many unit fractions make the blue part?',
 '一小格表示一个分数单位，数一数蓝色格。|Each cell is one unit fraction. Count blue cells.',fractions,(a,b)=>['1/'+b,a,null,parts(a,b)]);
gap(53,'假分数化带分数|Whole part of a mixed number','分子除以分母，商作整数部分。|Divide numerator by denominator. The quotient is the whole part.',fractions,(a,b,i)=>[`${(i+2)*b+a}/${b} = ? + ${a}/${b}`,i+2,`${(i+2)*b+a} ÷ ${b}`]);
gap(54,'带分数化假分数|Improper fractions','整数乘分母再加分子，分母不变。|Multiply the whole part by the denominator and add the numerator.',fractions,(a,b,i)=>[`${i+1} + ${a}/${b} = ?/${b}`,(i+1)*b+a,`${i+1} × ${b} + ${a}`]);
L(62,'铺最大的方砖|Largest square tiles','用相同正方形整砖铺满长方形，边长最大是多少？|What is the largest square tile side that fits exactly?',
 '边长要同时整除长和宽，找最大公因数。|Find the greatest common factor of length and width.',dims,(a,b)=>['',gcd(3*a,3*b),null,rect(3*a,3*b)]);
L(70,'下一次同时出发|Next simultaneous start','两班车刚同时开出。再过几分钟又同时开出？|Two buses just left together. When will they next leave together in minutes?',
 '找两个发车间隔的最小公倍数。|Find the least common multiple of the intervals.',dims,(a,b)=>[`${a} min · ${b} min`,a*b/gcd(a,b),`${a} × ${b} ÷ ${gcd(a,b)}`]);
gap(73,'通分|Common denominators','分母扩大几倍，分子也扩大相同倍数。|Scale numerator and denominator equally.',unlike,(a,b,c,d)=>[`${a}/${b} = ?/${b*d}`,a*d,mul(a,d)]);
signs(75,'异分母比较|Compare unlike fractions','通分后比较分子。|Compare numerators over the same denominator.',unlike,(a,b,c,d,i)=>i%2?valueSigns(`${c}/${d} ? ${a}/${b}`,b*c,a*d):valueSigns(`${a}/${b} ? ${c}/${d}`,a*d,b*c));
gap(78,'小数化最简分数|Decimals to fractions','先写成分母是十、一百或一千的分数，再约分。|Use a power of ten as denominator, then reduce.',finites,(a,b)=>[a/b+' = ?',frac(a,b),`${1000*a/b}/1000`]);
L(84,'逆时针旋转|Counterclockwise turns','从正上方逆时针转到红点，要转多少度？|How many degrees counterclockwise from the top to the red dot?',
 '向左转到西是九十度，再到南是一百八十度。|Turn left to west for 90°, then south for 180°.',[1,2,3,1.5,.5,2.5],a=>['',a*90,mul(a,90),['compass',4-a]]);
for(const op of ['+','−']){
 const plus=op==='+';
 calc(plus?89:90,plus?'同分母分数加法|Like denominators · add':'同分母分数减法|Like denominators · subtract',
 plus?'分母不变，分子相加，最后约分。|Keep the denominator, add numerators and simplify.':'分母不变，大分子减小分子，最后约分。|Subtract numerators over the same denominator and simplify.',
 same,(a,b,d)=>form(`${Math.max(a,b)}/${d} ${op} ${Math.min(a,b)}/${d}`,frac(plus?a+b:Math.abs(a-b),d),`${plus?a+b:Math.abs(a-b)}/${d}`));
}
calc(99,'分数加减简算|Regroup fractions','先把分母相同的两项凑成一。|Group fractions that make one.',fractions,(a,b,i)=>form(`${a}/${b} + 1/${i+2} + ${b-a}/${b}`,frac(i+3,i+2),'1 + 1/'+(i+2)));
L(106,'折线图的最高点|Line graph peaks','第几次的读数最高？|Which observation has the highest value?',
 '找最高的点，向下看横轴。|Read the horizontal position of the highest point.',triplets,(a,b,c)=>['',[a,b,c].indexOf(Math.max(a,b,c))+1,null,['line',a,b,c],[1,2,3]]);
L(113,'天平平衡后|When the scale balances','只有一件较轻。左右各放相同件数后平衡，还有几件可疑？|One item is light. Equal groups balance. How many suspects remain?',
 '天平平衡，次品就在没称的那组。|Only the unweighed group can contain the light item.',dims,(a,b)=>[[`共 ${2*a+b} 件 · 每边 ${a} 件`,`${2*a+b} items · ${a} per side`],b,diff(2*a+b,2*a)]);

// 六年级上册
select(10);
const circleRule='圆周率取三点一四。|Use 3.14 for π.';
const piHint=how=>{const [zh,en]=tr(how);return zh+tr(circleRule)[0]+'|'+en+' '+tr(circleRule)[1]};
const pi=3.14;
const sale=[[160,20],[80,25],[90,10],[120,15],[300,30],[250,40]];
const pc=(n,p)=>round(n*p/100);
const growth=(p,t,more)=>L(p,t,more?'数量增加了百分之几？|What is the percent increase?':'数量减少了百分之几？|What is the percent decrease?',
 '变化量除以原来的数量，再化成百分数。|Divide the change by the original amount and convert to percent.',sale,(n,r)=>[`${n} → ${n+pc(n,r)*(more?1:-1)} · ?%`,r,`${pc(n,r)} ÷ ${n} × 100%`]);
const splitWhole=(p,t,gain)=>L(p,t,gain?'按给出的比例增加后，一共有多少？|What is the new amount after the increase?':'用去总量的这个分数，还剩多少？|What is left after this fraction is used?',
 gain?'把原数看作一，加上增加的分数，再乘原数。|Multiply the original by one plus the fraction.':'把总数看作一，用一减去用掉的分数，再乘总数。|Multiply the original by one minus the fraction.',
 fractions,(a,b,i)=>[[`原有 ${b*(i+4)} · ${gain?'增加':'用去'} ${a}/${b}`,`Start ${b*(i+4)} · ${gain?'Add':'Use'} ${a}/${b}`],(b+(gain?a:-a))*(i+4),`${b*(i+4)} × (1 ${gain?'+':'−'} ${a}/${b})`]);
calc(4,'重复相加与乘法|Repeated fractions','相同分数相加，可以用这个分数乘个数。|Multiply the fraction by its number of copies.',fractions,(a,b)=>form(`${a}/${b} + ${a}/${b} + ${a}/${b}`,frac(3*a,b),`${a}/${b} × 3`));
calc(8,'小数乘分数|Decimals times fractions','小数先除以分母，再乘分子。|Divide the decimal by the denominator and multiply by the numerator.',fractions,(a,b,i)=>form(`${b*(i+3)/10} × ${a}/${b}`,a*(i+3)/10,mul((i+3)/10,a)));
calc(9,'分数乘法分配律|Distribute fractions','先把分母相同的两部分凑成一，再乘共同因数。|Add the fractions to make one, then multiply.',fractions,(a,b,i)=>form(`${a}/${b} × ${i+3} + ${b-a}/${b} × ${i+3}`,i+3,mul(1,i+3)));
L(12,'连续求部分|Part of a part','先取总数的一半，再取这一半的指定分数，得到多少？|Take half the total, then the shown fraction of that half. How many?',
 '先求一半，再乘第二个分数。|Halve the total, then multiply by the fraction.',fractions,(a,b,i)=>[`${b*2*(i+4)} → 1/2 → ${a}/${b}`,a*(i+4),`${b*(i+4)} × ${a}/${b}`]);
splitWhole(14,'比原来多几分之几|Fractional increase',true);
splitWhole(15,'还剩几分之几|After using a fraction',false);
L(19,'返程方向|Return direction','从中心到红旗后，按原路返回应向哪个方向？|Travel from the center to the flag. Which direction takes you back?',
 '返程方向与去时相反，转半圈。|Turn half a circle to face the return direction.',[0,1,3,2,1,0],(n,i)=>['',diagNames[(n+2)%4],null,['compass',n+.5,38+i*4],diagNames]);
L(22,'路线总长|Route length','图上一厘米代表四千米，沿两段路线共走几千米？|Each centimeter represents 4 km. How long is the two-leg route in kilometers?',
 '先把两段图上距离相加，再乘每厘米代表的千米数。|Add the map lengths and multiply by four.',dims,(a,b)=>[`${a} cm → ${b} cm`,4*(a+b),mul(a+b,4)]);
calc(30,'分数除以整数|Divide by a whole number','除以非零整数，等于乘这个数的倒数。|Multiply by the reciprocal of the whole number.',fractions,(a,b,i)=>form(`${a}/${b} ÷ ${i+2}`,frac(a,b*(i+2)),`${a}/${b} × 1/${i+2}`));
calc(32,'整数除以分数|Whole divided by fraction','把除法转化为乘倒数，先约分。|Multiply by the reciprocal and cancel.',fractions,(a,b,i)=>form(`${a*(i+3)} ÷ ${a}/${b}`,b*(i+3),mul(i+3,b)));
calc(33,'分数连除|Successive fraction divisions','把两次除法都改成乘倒数。|Multiply by both reciprocals.',unlike,(a,b,c,d)=>form(`1 ÷ ${a}/${b} ÷ ${c}/${d}`,frac(b*d,a*c),`${b}/${a} × ${d}/${c}`));
L(37,'已知部分求整体|Find the whole','图中数量占总数的这个分数，总数是多少？|The amount shown is this fraction of the total. What is the total?',
 '部分量除以它占总数的分数。|Divide the part by its fraction of the whole.',fractions,(a,b,i)=>[`${a*(i+5)} ↔ ${a}/${b}`,b*(i+5),`${a*(i+5)} ÷ ${a}/${b}`]);
L(39,'求原计划|Original plan','实际比计划多四分之一。计划是多少？|The actual amount is a quarter above plan. What was planned?',
 '实际是计划的四分之五，用实际量除以四分之五。|Divide actual by five quarters.',vs,n=>[[`实际 ${n*5}`,`Actual ${n*5}`],4*n,`${5*n} ÷ 5/4`]);
L(42,'合作完成工程|Working together','两队各自完成需要图中天数，合作几天完成？|Each team takes the days shown alone. How many days together?',
 '总量看作一，除以每天完成的分数之和。|Divide one whole job by the sum of the daily rates.',[[6,3],[12,4],[12,6],[10,15],[12,18],[20,30]],(a,b)=>[[`${a} 天 · ${b} 天`,`${a} days · ${b} days`],frac(a*b,a+b),`1 ÷ (1/${a} + 1/${b})`]);
L(46,'求比值|Value of a ratio','这个比的比值是多少？|What is the value of this ratio?',
 '前项除以后项，写成最简分数或整数。|Divide the first term by the second and simplify.',dims,(a,b)=>[`${a} : ${b}`,frac(a,b),`${a} ÷ ${b}`]);
gap(49,'比的基本性质|Equivalent ratios','前项和后项同时乘相同的非零数，比值不变。|Multiply both terms by the same nonzero number.',cases,(a,b,c)=>[`${a} : ${b} = ? : ${b*c}`,a*c,mul(a,c)]);
L(53,'按比配制饮料|Mix a drink','糖与水的比如图，已知糖的质量，要加几克水？|Given the sugar-to-water ratio and grams of sugar, how many grams of water?',
 '糖的质量除以糖的份数，再乘水的份数。|Divide by sugar parts, then multiply by water parts.',cases,(a,b,c)=>[[`${b} : ${a} · 糖 ${b*c} g`,`${b} : ${a} · Sugar ${b*c} g`],a*c,`${b*c} ÷ ${b} × ${a}`]);
L(63,'周长求直径|Diameter from circumference','知道周长，直径是多少？|Find the diameter from the circumference.',piHint('周长除以圆周率。|Divide circumference by π.'),radii,a=>[`C = ${round(2*pi*a)}`,2*a,`${round(2*pi*a)} ÷ 3.14`]);
L(64,'车轮滚动|Rolling wheels','车轮不打滑，滚过多少厘米？|How many centimeters does the wheel roll without slipping?',piHint('直径乘圆周率，再乘圈数。|Multiply π by diameter and turns.'),dims,(a,b)=>[[`直径 ${a*10} cm · ${b} 圈`,`Diameter ${a*10} cm · ${b} turns`],a*10*pi*b,`3.14 × ${a*10} × ${b}`]);
L(68,'半圆面积|Semicircle area','图中圆的一半面积是多少？|What is half the area of this circle?',piHint('圆周率乘半径的平方，再除以二。|Halve π times radius squared.'),radii,a=>['',pi*a*a/2,`3.14 × ${a*a} ÷ 2`,['circle',a]]);
L(69,'圆环面积|Ring area','外圆和内圆之间的面积是多少？|What is the area between the two circles?',piHint('外圆面积减去内圆面积。|Subtract the inner area from the outer area.'),dims,(a,b)=>['',pi*(a*a-b*b),`3.14 × (${a*a} − ${b*b})`,['ring',a,b]]);
L(75,'扇形的圆心角|Central angles','蓝色扇形的圆心角是多少度？|Find the blue sector angle in degrees.',
 '用三百六十度乘扇形所占比例。|Multiply 360° by the sector share.',percent,(a,b)=>['',3.6*b,mul(360,b/100),['pie',b]]);
gap(83,'分数化百分数|Fractions to percentages','分子除以分母，把小数化成百分数。|Divide the numerator by the denominator, then convert.',finites,(a,b)=>[`${a}/${b} = ?%`,100*a/b,`${a/b} × 100%`]);
L(84,'达标率|Success rate','达标人数占总人数的百分之几？|What percent met the goal?',
 '达标人数除以总人数，再乘百分之百。|Divide successes by total and express as a percentage.',percent,(a,b)=>[[`达标 ${pc(a,b)} · 总数 ${a}`,`Met goal ${pc(a,b)} · Total ${a}`],b,`${pc(a,b)} ÷ ${a} × 100%`]);
growth(89,'增长率|Percent increase',true);
growth(90,'降低率|Percent decrease',false);
L(91,'已知增长求原数|Before an increase','增长后数量如图，原来是多少？|Given the amount after growth, find the original.',
 '原数乘一加增长率得到现数，反过来用除法。|Divide the new amount by one plus the growth rate.',sale,(a,b)=>[[`增长 ${b}% 后为 ${a+pc(a,b)}`,`${a+pc(a,b)} after ${b}% growth`],a,`${a+pc(a,b)} ÷ ${1+b/100}`]);
L(95,'扇形图求总数|Whole from a pie chart','已知蓝色区域的数量，总数是多少？|Given the blue count, find the total.',
 '蓝色部分的数量除以对应的百分数。|Divide the blue count by its share.',percent,(a,b)=>[[`蓝色 ${pc(a,b)}`,`Blue ${pc(a,b)}`],a,`${pc(a,b)} ÷ ${b}%`,['pie',b]]);
L(97,'扇形图的其余部分|Remaining share','其余部分占百分之几？|What percent remains?',
 '从百分之百里减去已知部分。|Subtract the known share from 100%.',percent,(a,b)=>['',100-b,diff(100,b),['pie',b]]);
L(106,'方阵添一圈|Grow a square','正方形每边多一格，需要增加几个小方格？|Increase each side by one square. How many new cells?',
 '用大正方形的格数减去原来格数。|Subtract the old square count from the new one.',six,n=>['',2*n+1,diff((n+1)**2,n**2),['squares',n,n]]);
L(107,'两份阶梯拼长方形|Staircase sums','从一加到图中的数，和是多少？|Find the sum from 1 to the number shown.',
 '两份阶梯拼成长方形，长乘宽再除以二。|Two staircases make a rectangle. Halve its area.',vs,n=>[`1 + 2 + … + ${n}`,n*(n+1)/2,`${n} × ${n+1} ÷ 2`]);

// 六年级下册
select(11);
const signed=n=>n>0?'+'+n:String(n);
const percentAfter=(p,t,ask,h,k)=>L(p,t,ask,h,sale,(a,b)=>[`¥${a} · ${b}%`,a+k*pc(a,b),mul(a,round(1+k*b/100))]);
const solids6=[[3,4],[5,6],[2,8],[4,9],[6,5],[7,3]];
L(2,'正负数表示收支|Income and spending','收入记为正，支出记为负。怎样记录这笔钱？|Income is positive and spending is negative. Record this amount.',
 '先看钱是进来还是出去，再写金额。|Choose the sign by the direction of the money.',[-80,40,-25,36,-50,70],n=>[n<0?['支出 ¥'+(-n),'Spent ¥'+(-n)]:['收入 ¥'+n,'Received ¥'+n],n,null,null,[Math.abs(n),0,-Math.abs(n)]]);
L(4,'海拔与海平面|Elevation','海平面记作零。这一点到海平面的垂直距离是几米？|Sea level is zero. Find the vertical distance to sea level in meters.',
 '无论高于还是低于海平面，距离都用正数或零表示。|Distance to zero is nonnegative on both sides.',[-25,47,-89,250,-356,-8],n=>[signed(n)+' m',Math.abs(n),null,null,[-n,0,n]]);
L(5,'跨过零点|Across zero','数轴上两个点之间有几个单位长度？|How many units apart are these two points?',
 '两点在零的两侧，把各自到零的距离相加。|On opposite sides of zero, add the distances to zero.',dims,(a,b)=>['',a+b,expr(a,'+',b),['acrossZero',a,b]]);
L(8,'折扣反求原价|Original price','按标出的比例付款，原价多少元？|The shown percent of the price was paid. Original price in yuan?',
 '实付款除以付款比例。|Divide the payment by the fraction paid.',sale,(a,b)=>[[`付 ${100-b}% · 实付 ¥${a-pc(a,b)}`,`Paid ${100-b}% · ¥${a-pc(a,b)}`],a,`${a-pc(a,b)} ÷ ${100-b}%`]);
percentAfter(10,'税后所得|After tax','这笔收入全部按图中税率计税，税后剩多少元？|A flat tax applies to all income shown. How many yuan remain?',
 '收入乘一减税率的差。|Multiply by one minus the tax rate.',-1);
L(12,'到期本息|Principal plus interest','按单利计算，到期共取回多少元？|Find the total in yuan at maturity with simple interest.',
 '本金加上本金、年利率和年数的乘积。|Add principal to principal times annual rate times years.',dims,(a,b)=>[[`¥${a*1000} · 年利率 2% · ${b} 年`,`¥${a*1000} · 2% yearly · ${b} years`],a*1000+20*a*b,expr(a*1000,'+',20*a*b)]);
L(13,'比较两种优惠|Compare two offers','打八折和直接减三十元相比，最低要付多少元？|Pay 80% or save ¥30. What is the lower price in yuan?',
 '分别算出两种实付金额，再选较小的。|Find both final prices and choose the smaller.',sale,a=>['¥'+a,Math.min(a*.8,a-30),`¥${pc(a,80)} · ¥${a-30}`]);
L(17,'展开圆柱侧面|Unroll a cylinder','沿高剪开侧面，底面一周对应的边长是多少？|Unroll the side. How long is the edge around the base?',piHint('这条边等于底面圆的周长。|Use the circumference of the base.'),solids6,(a,b)=>['',2*pi*a,`2 × 3.14 × ${a}`,['cyl',a,b]]);
L(21,'圆柱表面积|Cylinder surface area','封闭圆柱的表面积是多少？|What is the total surface area of a closed cylinder?',piHint('侧面积加上两个底面积。|Add both bases to the curved surface.'),solids6,(a,b)=>['',2*pi*a*(b+a),`${round(2*pi*a*b)} + 2 × ${round(pi*a*a)}`,['cyl',a,b]]);
L(22,'制作无盖水桶|Open cylinder','做一个无盖圆柱水桶，至少需要多少材料面积？|How much surface material for a cylindrical bucket without a lid?',piHint('只算侧面和一个底面。|Include the side and one base.'),solids6,(a,b)=>['',pi*a*(2*b+a),expr(round(2*pi*a*b),'+',round(pi*a*a)),['cyl',a,b]]);
gap(25,'由圆柱体积求高|Cylinder height','圆柱体积除以底面积。|Divide cylinder volume by base area.',solids6,(a,b)=>[[`体积 ${round(pi*a*a*b)} · 底面积 ${round(pi*a*a)} · 高 ?`,`Volume ${round(pi*a*a*b)} · Base area ${round(pi*a*a)} · Height ?`],b,`${round(pi*a*a*b)} ÷ ${round(pi*a*a)}`]);
L(26,'圆柱形容器的容量|Cylinder capacity','图中内尺寸以分米计，最多装几升水？|Inside measurements are in dm. How many liters fit?',piHint('底面积乘高，一立方分米等于一升。|Multiply base area by height. One cubic decimeter is one liter.'),solids6,(a,b)=>['',pi*a*a*b,mul(round(pi*a*a),b),['cyl',a,b]]);
L(31,'等底等高|Matching bases and heights','已知圆柱体积，等底等高的圆锥体积是多少？|Given a cylinder volume, find the cone volume with equal base and height.',
 '圆锥体积是等底等高圆柱体积的三分之一。|The cone occupies one third of the matching cylinder.',vs,n=>[[`圆柱体积 ${n*3}`,`Cylinder volume ${n*3}`],n,`${3*n} ÷ 3`]);
gap(33,'反求圆锥的高|Cone height','圆锥体积乘三，再除以底面积。|Triple cone volume and divide by base area.',solids6,(a,b)=>[[`体积 ${a*b} · 底面积 ${a*3} · 高 ?`,`Volume ${a*b} · Base area ${a*3} · Height ?`],b,`${a*b} × 3 ÷ ${3*a}`]);
signs(38,'比例是否成立|Test a proportion','两内项的积等于两外项的积，两个比才相等。|Compare cross products to test equality.',cases,(a,b,c,i)=>{const d=a*c+[0,-1,1,0,1,-1][i];return valueSigns(`${a} : ${b} ? ${d} : ${b*c}`,a*b*c,d*b)});
unknown(41,'分数形式的比例|Fraction proportions','交叉相乘，再除以未知数的系数。|Cross multiply, then divide by the coefficient of the unknown.',cases,(a,b,c)=>[`${a}/x = ${a*c}/${b*c}`,b,`${a} × ${b*c} ÷ ${a*c}`]);
L(44,'单价不变|Fixed price','单价不变，买第二组数量需要多少元？|The unit price stays fixed. What does the second quantity cost in yuan?',
 '总价和数量成正比例，先求单价。|Cost varies directly with quantity. Find the unit cost first.',cases,(a,b,c)=>[[`${b} 件 ¥${a*b} · ${c} 件 ¥?`,`${b} for ¥${a*b} · ${c} for ¥?`],a*c,`${a*b} ÷ ${b} × ${c}`]);
L(47,'人数与工期|Workers and time','每人效率相同。换成第二组人数，需要几天？|All work at the same rate. How many days with the new team?',
 '工作总量不变，人数乘天数的积不变。|Workers times days stays constant.',cases,(a,b,c)=>[[`${a} 人 ${b*c} 天 → ${b} 人`,`${a} people for ${b*c} days → ${b} people`],a*c,`${a} × ${b*c} ÷ ${b}`]);
gap(51,'求比例尺|Find map scale','实际距离换成厘米，再除以图上厘米数。|Convert meters to centimeters, then divide actual length by map length.',dims,(a,b)=>[`${b} cm ↔ ${a*b} m · 1 : ?`,100*a,`${a*b*100} ÷ ${b}`]);
L(55,'按比例放大|Scale area','正方形边长按给出的倍数放大，新面积是多少？|Scale a square’s side by the given factor. What is its new area?',
 '先算新边长，再用新边长乘自己。|Find the new side, then square it.',dims,(a,b)=>[[`边长 ${a} · 放大到 ${b} 倍`,`Side ${a} · Scale ×${b}`],(a*b)**2,mul(a*b,a*b)]);
L(66,'齿轮转数|Gear revolutions','前齿轮转一圈，后齿轮转几圈？|For one front gear turn, how many turns does the rear gear make?',
 '链条带过的齿数相等，用前齿数除以后齿数。|The chain passes the same number of teeth. Divide front by rear teeth.',dims,(a,b)=>[[`前 ${b*2*a} 齿 · 后 ${b*2} 齿`,`Front ${2*b*a} teeth · Rear ${2*b} teeth`],a,`${a*b*2} ÷ ${2*b}`]);
L(69,'保证同色|Guarantee a color match','每种球都足够多。至少取几个，才能保证有两个同色？|Each color is plentiful. How many draws guarantee a matching pair?',
 '最不巧时每种各取一个，再取一个就有重复。|At worst each color appears once before a repeat.',six,n=>[[`${n} 种颜色`,n+' colors'],n+1,expr(n,'+',1)]);
L(70,'保证三个同类|Guarantee three alike','至少有多少人，才能保证至少三人选同一项？|How many people guarantee at least three choose the same option?',
 '每项都先分两人，再来一人必有一项达到三人。|Put two people in each option. One more forces three.',ten,n=>[[`${n} 个选项 · 每人选一项`,`${n} options · One choice each`],2*n+1,`${n} × 2 + 1`]);
signs(74,'分数与小数比较|Fractions versus decimals','把分数化成小数再比较。|Convert the fraction to a decimal before comparing.',finites,(a,b,i)=>{const d=round(a/b+[.02,0,-.05,.1,-.02,0][i]);return valueSigns(`${a}/${b} ? ${d}`,a/b,d)});
calc(76,'分数小数混合运算|Fractions and decimals','先把分数化成小数，再按先乘后加的顺序算。|Convert the fraction to a decimal and multiply before adding.',finites,(a,b,i)=>form(`${a}/${b} + 0.5 × ${i+2}`,a/b+(i+2)/2,expr(a/b,'+',(i+2)/2)));
unknown(81,'方程中的百分数|Percentage equations','把一个未知数看作百分之百，合并后再除。|Treat x as 100% of itself. Combine the terms, then divide.',sale,(a,b)=>[`x + ${b}% × x = ${a+pc(a,b)}`,a,`${a+pc(a,b)} ÷ ${100+b}%`]);
L(87,'多边形的内角和|Polygon interior angles','从一个顶点分成三角形，内角和是多少度？|Split from one vertex. What is the angle sum in degrees?',
 '凸多边形的边数减二，得到三角形个数，再乘一百八十度。|Subtract two from the side count and multiply by 180°.',ten,n=>[[`凸 ${n} 边形`,`Convex polygon · ${n} sides`],(n-2)*180,mul(n-2,180)]);
L(91,'熔铸与体积|Reshaping solids','长方体熔成体积为二的小块，没有损耗，能做几块？|Recast the cuboid into blocks of volume two with no loss. How many?',
 '熔铸前后总体积不变，除以每块的体积。|Divide the unchanged total volume by each block volume.',triplets,(a,b,c)=>['',a*b*c,`${2*a*b*c} ÷ 2`,box(2*a,b,c)]);
L(96,'平均数找缺项|Missing data from the mean','已知三个数的平均数，缺少的数是多少？|Given the mean of three numbers, find the missing value.',
 '平均数乘三，减去两个已知数。|Triple the mean and subtract both known values.',cases,(a,b,c)=>[[`${a}、${b}、? · 平均 ${a+c}`,`${a}, ${b}, ? · Mean ${a+c}`],3*(a+c)-a-b,diff(3*(a+c),a+b)]);
L(101,'比赛场数|Round robin with rematches','每两队各赛两场，一共赛几场？|Each pair of teams plays twice. How many matches?',
 '每队和其余各队各赛主客场，按主场计数。|Each team hosts each other team once.',ten,a=>[[`${a} 支队伍`,a+' teams'],a*(a-1),mul(a,a-1)]);
L(105,'旅行预算|Trip budget','车费由大家平摊，另付个人门票。每人共付几元？|Share the bus cost equally and add one ticket per person. Cost per person in yuan?',
 '总车费除以人数，再加一张门票的钱。|Divide bus cost by travelers and add one ticket.',cases,(a,b,c)=>[[`${a*5} 人 · 车 ¥${a*5*b} · 票 ¥${c*5}`,`${a*5} people · Bus ¥${a*5*b} · Ticket ¥${c*5}`],b+c*5,`${a*5*b} ÷ ${a*5} + ${c*5}`]);
}
