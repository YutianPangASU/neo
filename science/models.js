const switches=[
 ['塑料夹/Plastic clip','铁夹/Iron clip'],['北极对北极/North to north','北极对南极/North to south'],
 ['货物靠左/Load left','均匀摆放/Spread evenly'],['看全身/Whole body','找六条足/Find six legs'],
 ['断开/Open','闭合/Closed'],['起点/Start','五秒后/After 5 s'],
 ['低音/Low pitch','高音/High pitch'],['太阳低/Low Sun','太阳高/High Sun'],
 ['错开/Offset','对齐/Aligned'],['靠近支点/Near pivot','远离支点/Farther out'],
 ['开始时/At first','一段时间后/Later'],['急流/Fast','缓流/Slow']
].map(row=>row.map(x=>x.split('/')));
const ocean='#4eb6ce',navy='#1d4356',red='#ee6446',blue='#3884c9',yellow='#ffbc37',green='#157d69';
const circle=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const rect=(x,y,w,h,f,r=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const path=(d,s,w=3,f='none')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const label=(x,y,t,f=navy,size=17)=>`<text x="${x}" y="${y}" fill="${f}" text-anchor="middle" font-size="${size}" font-weight="bold">${t}</text>`;
const times=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const water=(y)=>path('M0 '+y+' '+('q15 -9 30 0t30 0 '.repeat(8))+'V230H0Z','none',0,ocean);
const magnet=(x,leftNorth)=>rect(x,86,122,50,leftNorth?blue:red)+rect(x,86,61,50,leftNorth?red:blue)+label(x+30,118,leftNorth?'N':'S','white',23)+label(x+91,118,leftNorth?'S':'N','white',23);
function scene(i,v){
 let s='';
 switch(i){
 case 0:
  s=water(145)+path('M240 0V29',navy)+rect(222,22,36,41,red,5)+rect(222,48,36,15,navy)+
   `<g transform="translate(240 ${v?94:176})">`+path('M-26 0 -62 -22V22Z',red,2,red)+
   '<ellipse rx="47" ry="25" fill="#ffac35"/>'+circle(27,-5,7,'white')+circle(29,-6,4,navy)+
   path('M-10 -23q20 23 0 46M-24 -20q20 20 0 40','#ffebaa',5)+
   path('M0 -19v-8q7-7 14 0v12q-6 5-8 0v-9',v?navy:'#9755b8',4)+'</g>'+
   times(4,k=>circle(318+k*16,195-14*k,4+k,'#b6eeee'));break;
 case 1:
  s=magnet(v?117:48,false)+magnet(v?241:310,!v)+
   path(v?'M141 56h61l-12 -10m12 10-12 10 M339 56h-61l12 -10m-12 10 12 10':'M153 56H92l12 -10M92 56l12 10 M327 56h61l-12 -10m12 10-12 10',green,5)+
   label(240,177,v?'N  → ←  S':'N  ← →  N');break;
 case 2:
  s=water(151)+`<g transform="rotate(${v?0:-12} 240 147)">`+
   path('M80 116H400L350 174H130Z',navy,4,'#e07a43')+rect(75,108,330,12,navy)+
   times(3,k=>{const x=(v?136:94)+k*(v?81:46);return rect(x,65,42,43,yellow)+path('M'+(x+6)+' 71l30 30m-30 0 30 -30','#bc7124')})+'</g><g opacity=".46">'+water(157)+'</g>';break;
 case 3:
  s=path('M107 99L64 62 33 57M107 121L64 158 33 163',navy,4)+
   times(2,k=>`<g transform="translate(0 ${k?220:0}) scale(1 ${k?-1:1})">`+
   times(3,j=>path('M'+(178+25*j)+' 107l'+((j-1)*52)+' -54 '+((j-1)*35+21)+' -29',v?red:navy,6))+'</g>')+
   '<ellipse cx="326" cy="110" rx="81" ry="54" fill="#244653"/><ellipse cx="204" cy="110" rx="54" ry="36" fill="'+(v?'#f58633':navy)+'"/>'+
   circle(118,110,45,navy)+circle(101,90,8,'white')+circle(94,91,4,navy)+circle(101,130,8,'white')+circle(94,129,4,navy)+
   (v?label(204,119,'6','white',25):'');break;
 case 4:
  s=path('M209 181H82V64H154M222 64H398V181H271',v?green:navy,5)+
   path('M154 64L222 '+(v?64:22),v?green:red,7)+circle(154,64,8,navy)+circle(222,64,8,navy)+
   rect(206,162,66,38,navy)+rect(252,162,20,38,yellow)+label(220,187,'−','white')+label(262,187,'+')+
   (v?circle(319,64,56,'#ffe69a'):'')+circle(319,64,37,navy)+circle(319,64,33,v?yellow:'#f7fffd')+path('M299 44l40 40m-40 0 40-40',navy);break;
 case 5:
  s=times(7,k=>label(62+k*58,195,k+' m',navy,14)+path('M'+(62+k*58)+' 34v140','#afd6d0',1))+
  times(2,k=>`<g transform="translate(62 ${k?143:72})">`+path('M-30 5H388','#8caaa8',4)+
    `<g style="${v?'animation:race 5s linear both;--distance:'+(k?232:348)+'px':''}">`+
    rect(-32,-22,63,19,k?blue:red,7)+rect(-20,-35,35,17,k?blue:red,5)+rect(-13,-31,22,8,'white')+
    circle(-19,-4,9,navy)+circle(18,-4,9,navy)+'</g></g>');break;
 case 6:
  s=times(5,k=>path('M25 '+(30+40*k)+'h430','#c2dbd9',1))+path('M25 110H455',navy,2)+
   path('M30 110'+times(420,k=>'L'+(31+k)+' '+(110-70*Math.sin((k+1)*Math.PI*(v?8:4)/420)).toFixed(2)),green,5);break;
 case 7:{
  const x=v?188:110,y=v?25:52,tip=255+(255-x)*76/(105-y);
  s=rect(0,181,480,50,'#b4d890')+path('M'+x+' '+y+'L'+tip+' 181','#f7b036',2)+circle(x,y,22,yellow)+
    rect(248,105,14,79,'#ab6239')+path('M254 185H'+tip,'#527168',8);break}
 case 8:
  s=rect(25,87,56,46,navy)+rect(71,82,13,56,yellow)+
   times(3,k=>{const y=k===1&&!v?57:110,x=152+93*k;return rect(x,22,16,y-31,green)+rect(x,y+9,16,182-y,green)})+
   rect(423,32,12,156,navy)+path('M84 110H'+(v?424:245),'#ef8535',6)+(v?circle(422,110,11,yellow):'');break;
 case 9:
  s=path('M240 139l-33 55h66Z',navy,3,navy)+path('M53 196H427',navy)+
   `<g transform="rotate(${v?0:-13} 240 139)">`+rect(49,131,382,16,'#c88249')+
   times(9,k=>circle(80+k*40,139,3,'#ffdf97'))+rect(128,71,64,60,blue)+label(160,108,'2 kg','white')+
   rect(v?373:293,91,54,40,red)+label(v?400:320,117,'1 kg','white')+circle(240,139,8,navy)+'</g>';break;
 case 10:
  s=times(2,k=>{const x=k?310:31,w=k?105:210,h=(k?100:50)*(v?(k?.8:.5):1);return rect(x,184-h,w,h,ocean,0)+
   path('M'+x+' '+(k?48:100)+'V184h'+w+'V'+(k?48:100),navy,4)+times(k?2:5,j=>path('M'+(x+35+j*35)+' '+(169-h)+'q-12 -10 0 -20t0 -22','#5aabaf',3))});break;
 case 11:
  s=rect(0,46,480,150,'#80d0df')+rect(0,184,480,40,'#b79567')+
   times(4,j=>path('M'+(20+j*110)+' 80h'+(v?30:90)+'l-9 -8m9 8-9 8','white',4))+
   times(36,k=>circle(12+((k*71)%450),v?181-(k*13%22):110+(k*53%70),4+k%4,'#976132'));break;
 }
 return '<svg class="model" viewBox="0 0 480 220" aria-hidden="true">'+s+'</svg>'
}
