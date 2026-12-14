// Diagrams use the same parameter values as the calculations in books.js.
function modelCard(v,show,answer){
  const display=t=>Array.isArray(t)?bi(t):String(t).replaceAll('<','&lt;');
  const text=v.text?display(v.text):'';
  const line=show&&typeof v.text==='string'&&v.text.includes('?')&&v.text.split('?').length===2
    ?text.replace('?',display(answer)):text;
  const work=show&&v.work?'<div class="work">'+display(v.work)+'</div>':'';
  const result=show&&(!text.includes('?')||text.split('?').length!==2||Array.isArray(v.text))
    ?'<div class="result">'+icon('check',22)+display(answer)+'</div>':'';
  const title=line?'<div class="problem '+(line.length>17?'long':'')+'">'+line+'</div>':'';
  return '<div class="diagram model">'+(v.pic?picture(...v.pic):'')+
    '<div class="exhibit">'+title+work+result+'</div></div>';
}
function picture(kind,...args){
  const [a,b,c]=args;
  const blue='#3786e7',ink='#35295a',red='#ee7257',purple='#7453d9',green='#18a687',gold='#f4ab35',muted='#d6d2ed';
  const rep=(n,f)=>times(n,f).join('');
  const svg=(s,w=320,h=150)=>`<svg class="model-art" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
  const text=(x,y,t,size=17,color=ink)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" fill="${color}" font-family="system-ui,sans-serif" font-weight="700">${t}</text>`;
  const line=(x,y,u,v,color=ink,width=2,dash='')=>`<line x1="${x}" x2="${u}" y1="${y}" y2="${v}" stroke="${color}" stroke-width="${width}" stroke-dasharray="${dash}" stroke-linecap="round"/>`;
  const dot=(x,y,r,color)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
  const rect=(x,y,w,h,color,r=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}"/>`;
  const poly=(coords,color)=>`<polygon points="${coords}" stroke="${color}" stroke-width="3" fill="${color}" fill-opacity=".25" stroke-linejoin="round"/>`;
  const group=(s,x,y,scale=1,rotate=0)=>`<g transform="translate(${x} ${y}) rotate(${rotate}) scale(${scale})">${s}</g>`;
  const flat=(f,x,y,k=1,col=[red,purple,green,blue][f])=>group([poly('-21,18 0,-20 21,18',col),rect(-18,-18,36,36,col),rect(-24,-14,48,28,col),dot(0,0,19,col)][f],x,y,k);
  const polar=(deg,r,x=160,y=131)=>[x+r*Math.cos(deg*Math.PI/180),y-r*Math.sin(deg*Math.PI/180)];
  switch(kind){
    case 'ring':{
      const inner=66*b/a;
      return svg(dot(160,75,66,'#75baff')+dot(160,75,inner,'#fff')+
        line(160,75,226,75,purple,3)+line(160,75,160-inner,75,red,3)+dot(160,75,4,ink)+
        text(193,62,a,17,ink)+text(149,98,b,17,ink));
    }
    case 'acrossZero':{
      const k=264/(a+b),zero=28+a*k;
      return svg(line(12,74,308,74)+rep(a+b+1,i=>line(28+k*i,67,28+k*i,81))+
        dot(28,74,6,red)+dot(292,74,6,blue)+text(28,106,'−'+a)+text(zero,106,0)+text(292,106,'+'+b));
    }
    case 'house':{
      const k=Math.min(200/a,110/(b+c)),w=k*a,x=160-w/2,y=124-k*b;
      return svg(poly(`${x},124 ${x+w},124 ${x+w},${y} ${x},${y}`,blue)+
        poly(`${x},${y} ${x+w},${y} 160,${y-k*c}`,green)+line(160,y,160,y-k*c,ink,1.5,'4 3')+
        text(160,144,a)+text(x-15,(y+124)/2+6,b)+text(175,y-k*c/2+6,c));
    }
    case 'shapesRow':return svg(flat(a,84,75,2.3)+flat(b,236,75,2.3));
    case 'angles':return svg(args.map((deg,i)=>{
      const x=66+156*i;
      return line(x,110,x+75,110,blue,4)+line(x,110,...polar(deg,75,x,110),blue,4)+dot(x,110,5,red);
    }).join(''));
    case 'fold':return svg(group(flat(a,0,0,2.6),160,75,1,b));
    case 'jump':return svg(rep(11,i=>line(20+i*28,47,20+i*28,103,muted))+
      rep(3,i=>line(20,47+i*28,300,47+i*28,muted))+dot(20+28*a,75,8,red)+dot(20+28*b,75,8,blue));
    case 'latin':return svg(rep(9,i=>{
      const x=112+48*(i%3),y=26+48*Math.floor(i/3);
      const value=(i%3+Math.floor(i/3)+3-Math.floor(a/3))%3+1;
      return rect(x-22,y-22,44,44,i===a?'#ffe3b2':'#d9edff')+text(x,y+8,i===a?'?':value,22);
    }));
    case 'squares':{
      const k=Math.min(280/a,138/b);
      return svg(rep(a*b,i=>rect(160+k*(i%a-a/2),75+k*(Math.floor(i/a)-b/2),k-1.5,k-1.5,green,0)));
    }
    case 'ends':{
      const arrow=poly('100,0 88,-6 88,6',blue);
      return svg(group(line(-100,0,100,0,blue,4)+(a===2?dot(100,0,6,red):arrow)+
        (a>0?dot(-100,0,6,red):group(arrow,0,0,1,180)),160,75,1,(b-2)*10));
    }
    case 'lines':return svg(group(line(-96,a?0:-23,96,a?0:-23,blue,4)+
      (a===0?line(-96,23,96,23,red,4):line(...polar(a===1?90:40,65,0,0),...polar(a===1?270:220,65,0,0),red,4)),160,75,1,(b-2)*9));
    case 'flat':return svg(flat(a,160,74,2.8,[purple,blue,red,green][b%4]));
    case 'tiles':return svg(rep(a,i=>group(rect(0,0,55,55,blue)+poly('0,0 55,0 0,55',gold)+line(0,55,55,0,'white',3),65+i%3*70,11+Math.floor(i/3)*68)));
    case 'pairs':case 'take':case 'grid':case 'balls':{
      const cols=kind==='take'?10:kind==='grid'?a:kind==='balls'?Math.min(a+b,5):a;
      const n=kind==='grid'?a*b:kind==='take'?a:a+b;
      const r=Math.min(15,125/cols,60/Math.ceil(n/cols));
      return svg(rep(n,i=>{
        const x=160+(i%cols-(cols-1)/2)*r*2.25,y=75+(Math.floor(i/cols)-(Math.ceil(n/cols)-1)/2)*r*2.25;
        const crossed=kind==='take'&&i>=a-b;
        return dot(x,y,r*.9,crossed?muted:kind==='grid'||i>=a?blue:red)+(crossed?line(x-r,y+r,x+r,y-r,ink,2):'');
      }));
    }
    case 'sticks':return svg(rep(a,i=>group(rep(10,j=>line(1.9*j,0,1.9*j,56,gold,1.5))+rect(-2,23,21,9,red),22+i*29,16))+
      rep(b,i=>line(20+i*20,86,20+i*20,139,gold,4)));
    case 'sort':return svg(rep(10,i=>flat(((i*3)%10)<a?3:i%3,40+i%5*59,43+Math.floor(i/5)*65,.75+i%3*.18,[green,red,purple][i%3])));
    case 'tag':return svg(poly('90,60 135,12 223,12 223,106 135,106',gold)+dot(120,60,8,gold)+text(177,71,'¥'+a,32,ink),320,120);
    case 'pattern':return svg(args.map((f,i)=>flat(f,29+i*43,48,.76)).join('')+text(29+args.length*43,57,'?',30),320,96);
    case 'missing':{
      const row=[0,1,2,3].map(i=>(i+b)%4);
      return svg(row.map((n,i)=>flat(n,58+i*68,40)).join('')+row.filter(x=>x!==a).reverse().map((n,i)=>flat(n,58+i*68,110)).join('')+text(262,119,'?',28));
    }
    case 'ruler':return svg(rect(8,46,304,62,'#ffedb8',7)+rep(11,i=>line(25+27*i,46,25+27*i,70)+text(25+27*i,94,i,15))+rep(10,i=>line(38.5+27*i,46,38.5+27*i,59,ink,1.4))+line(25+a*27,31,25+b*27,31,purple,7)+[a,b].map(x=>line(25+27*x,20,25+27*x,46,purple,3)).join('')+text(285,130,'cm',14));
    case 'angle':case 'protractor':case 'bearing':{
      let s='';
      if(kind==='protractor'){
        s=rep(37,i=>line(...polar(i*5,108),...polar(i*5,108-(i%3?6:13)),ink,1.5))+
          rep(13,i=>text(...polar(i*15,128,160,136),i*15,12));
      }else if(kind==='bearing'){
        s=line(160,131,160,22,muted)+text(160,17,'N')+text(298,136,'E')+text(217,117,a+'°',15);
      }
      return svg(s+line(160,131,275,131,blue,4)+line(160,131,...polar(a,112),red,4)+dot(160,131,5,ink));
    }
    case 'solids':return '<div class="solids">'+args.map((id,i)=>'<div>'+solid(id)+'<div>'+(i+1)+'</div></div>').join('')+'</div>';
    case 'clock':return clockFace(a,b);
    case 'scaled':case 'bars':case 'line':{
      const max=Math.max(...args),scale=110/max;
      return svg(rep(max+1,i=>line(35,130-i*scale,296,130-i*scale,muted,1)+text(20,134-i*scale,i*(kind==='scaled'?2:1),12))+
        args.map((n,i)=>{const x=78+82*i,y=130-scale*n;
          return (kind==='line'?((i?line(x-82,130-args[i-1]*scale,x,y,blue,3):'')+dot(x,y,6,purple)):
            rect(x-24,y,48,130-y,[green,purple,blue][i]))+
            text(x,147,i+1,13)+(kind==='scaled'?'':text(x,y-7,n,16));}).join(''));
    }
    case 'turn':return svg([0,a].map((r,i)=>group(poly('-32,23 -32,-26 -11,-26 -11,3 30,3 30,23',i?green:blue),80+160*i,75+(i?1:-1)*(b%3-1)*16,r===360?1.95:1.4,r)).join('')+line(160,15,160,135,muted,2,'4 6'));
    case 'multiple':return svg(rect(20,22,37,36,red)+text(38,47,3,18,'white')+rep(a,i=>rect(20+i*39,78,37,36,blue))+text(20+a*19.5,138,a*3));
    case 'rect':case 'tri':case 'para':case 'trap':{
      const h=c||b,k=Math.min(178/a,96/h),w=a*k,H=h*k,x=155-w/2,y=122-H;
      const off=kind==='para'?38:0, edge=kind==='trap'?(a-b)*k/2:off;
      const top=kind==='tri'?x+off:x+w-edge+2*off;
      return svg(poly(`${x},122 ${x+w},122 ${top},${y} ${x+edge},${y}`,blue)+
        text(x+w/2,144,a)+line(x-12,y,x-12,122,red,2,'3 3')+text(x-29,69+y/2,h,17,red)+(kind==='trap'?text(155,y-6,b):''));
    }
    case 'parts':return svg(rep(b,i=>rect(10+i*300/b,24,300/b-3,60,i<a?blue:i<a+(c||0)?red:'#ded9f2')),320,110);
    case 'venn':return svg([117,203].map((x,i)=>`<circle cx="${x}" cy="76" r="66" stroke="${i?blue:green}" stroke-width="3" fill="${i?blue:green}" fill-opacity=".18"/>`).join('')+text(75,46,'Σ '+a)+text(245,46,'Σ '+b)+text(160,84,c,24));
    case 'compass':{
      const [x,y]=polar(90-90*a,b||49,160,75);
      const directions=['N','E','S','W'];
      return svg(rep(8,i=>line(160,75,...polar(90-i*45,55,160,75),muted))+rep(4,i=>text(...polar(90-i*90,66,160,80),directions[i],13))+
        line(160,75,x,y,purple,3)+dot(160,75,4,ink)+dot(x,y,6,red)+line(x,y,x,y-17,red,2)+poly(`${x},${y-17} ${x+12},${y-12} ${x},${y-8}`,red));
    }
    case 'data':case 'stacks':{
      const cols=kind==='data'?3:2,vals=kind==='data'?[a,b,c,b,c,a]:args;
      return svg(vals.map((n,i)=>{const col=i%cols,row=Math.floor(i/cols),x=160+(col-(cols-1)/2)*68;return rect(x-32,12+row*65,64,61,kind==='data'?(row?'#daf6ef':'#ece6ff'):['#f2f2fa','#e4dcfc','#cec0fa','#b099fc'][n])+text(x,51+row*65,n,23)}).join(''));
    }
    case 'quad':return svg(group(poly(['-92,45 92,45 52,-45 -42,-45','-98,45 58,45 98,-45 -58,-45','-86,48 92,48 -17,-55'][a],blue),160,76,1,b%2?10:0));
    case 'parallel':return svg([a,b].map((v,i)=>rect(10,20+50*i,300*v/Math.max(a,b),40,i?purple:green)+text(10+150*v/Math.max(a,b),46,v,19,'white')).join(''));
    case 'mirror':return svg(rep(13,i=>line(160+(i-6)*22,16,160+(i-6)*22,123,i===6?purple:muted,i===6?3:1))+line(28,70,292,70,ink)+dot(160-a*22,70,8,blue)+dot(160+a*22,70,8,red));
    case 'coord':return svg(rep(7,i=>line(82+25*i,10,82+25*i,130,muted,1)+text(82+25*i,146,i,12))+
       rep(6,i=>line(82,130-23*i,232,130-23*i,muted,1)+text(68,134-23*i,i,12))+dot(82+25*a,130-23*b,7,purple));
    case 'cut':{
      const step=100/a,skew=36/a;
      return svg(poly('90,44 190,44 190,144 90,144',blue)+poly('90,44 126,8 226,8 190,44',green)+poly('190,44 226,8 226,108 190,144',purple)+
        rep(a-1,i=>{const p=(i+1)*step,q=(i+1)*skew;
          return line(90+p,44,90+p,144,blue,1)+line(90,44+p,190,44+p,blue,1)+line(90+p,44,126+p,8,green,1)+
            line(90+q,44-q,190+q,44-q,green,1)+line(190+q,44-q,190+q,144-q,purple,1)+line(190,44+p,226,8+p,purple,1);}));
    }
    case 'box':return svg(poly('80,45 204,45 204,130 80,130',blue)+poly('80,45 120,12 244,12 204,45',green)+poly('204,45 244,12 244,97 204,130',purple)+text(143,147,a)+text(241,134,b)+text(63,94,c));
    case 'circle':return svg(dot(160,74,67,'#d9edff')+line(160,74,227,74,blue,3)+dot(160,74,4,ink)+text(191,66,a));
    case 'pie':return svg(dot(160,74,65,'#ded8f8')+`<path d="M160 74 V9 A65 65 0 ${a>50?1:0} 1 ${polar(90-3.6*a,65,160,74).join(' ')} Z" fill="${blue}"/>`+text(258,44,a+'%',18,blue));
    case 'cyl':case 'cone':{
      const ellipse=y=>`<ellipse cx="153" cy="${y}" rx="65" ry="18" fill="#c7e3ff" stroke="${blue}" stroke-width="2"/>`;
      return svg((kind==='cone'?poly('153,15 88,123 218,123',blue):poly('88,28 218,28 218,123 88,123',blue)+ellipse(28))+ellipse(123)+line(153,123,218,123,red,3)+text(186,119,a,16)+line(153,kind==='cone'?15:28,153,123,ink,2,'4 4')+text(136,83,b));
    }
    default:throw Error('Unknown diagram '+kind);
  }
}
