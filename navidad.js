/* Escena navideña de la portada: Papá Noel y los elfos empaquetando regalos.
   Para sacarla después de las fiestas alcanza con borrar este archivo. */
(()=>{
const caja=document.getElementById('escena-navidad'),pie=document.getElementById('pie-navidad');
if(!caja)return;
let semilla=7;const azar=(a=0,b=1)=>{semilla=(semilla*16807)%2147483647;return a+(b-a)*semilla/2147483647;};
const n=v=>Math.round(v*10)/10;
const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`;
const L=(d,c,w=1,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const C=(x,y,r,f,e='')=>`<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${f}" ${e}/>`;
const E=(x,y,a,b,f,e='')=>`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${a}" ry="${b}" fill="${f}" ${e}/>`;
const R=(x,y,w,h,f,e='')=>`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${f}" ${e}/>`;
const G=(t,x='')=>`<g ${x}>${t}</g>`;
const lineal=(id,a,b,x2=0,y2=1)=>`<linearGradient id="${id}" x2="${x2}" y2="${y2}"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const radial=(id,a,b,c,cx=.35,cy=.3,r=.8)=>`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}"><stop stop-color="${a}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;
const LUCES=['#ff4757','#ffd54a','#4ade80','#5cc8ff','#ff8ad1','#ff9f43'];
const brillo=LUCES.map((c,i)=>`<radialGradient id="nb${i}"><stop stop-color="${c}" stop-opacity=".85"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join('');
const defs='<defs>'+lineal('npared','#5b2524','#2a1012')+lineal('npiso','#6b3a20','#2d150c')+lineal('nmesa','#b97a42','#7a4520')+lineal('nrojo','#ee3340','#980f1c')+lineal('nbarba','#ffffff','#cfdbe6')+lineal('nnoche','#0b1a43','#35589b')+lineal('noro','#fff0a8','#d19a26')+lineal('ntronco','#6b4020','#3a200f',1,0)
+radial('npiel','#ffe0c2','#f7c39b','#d9946b')+radial('nluna','#fffdf0','#fff1bd','#f0d383')+radial('nhalo','#ffd98a88','#ffb34d33','#ffb34d00',.5,.5,.5)
+[['r','#ff9aa2','#e02434','#7a0a16'],['o','#fff6c9','#f0b93a','#94600f'],['a','#b9e6ff','#2d87e0','#0d3a78'],['p','#ffffff','#cfd8e3','#7d8b9c'],['m','#f0c2ff','#a64bd8','#4f1773']].map(([k,...v])=>radial('nb'+k,...v)).join('')+brillo+'<clipPath id="nvent"><rect x="22" y="44" width="78" height="74" rx="3"/></clipPath></defs>';

/* Moño con lazos, nudo y colas */
const mono=(x,y,k,c,o)=>G(P('M0 0C-6-13-20-14-19-5-18 3-8 3 0 0Z',c)+P('M0 0C6-13 20-14 19-5 18 3 8 3 0 0Z',c)+P('M-3-3C-8-9-15-9-15-5-14-1-8-1-3-3Z',o)+P('M3-3C8-9 15-9 15-5 14-1 8-1 3-3Z',o)+P('M-1 1-12 13-7 12-6 17 2 3Z',c)+P('M1 1 12 13 7 12 6 17-2 3Z',c)+L('M-16-7C-13-11-8-9-5-5M16-7C13-11 8-9 5-5','#ffffff88',.9)+R(-3.5,-3.5,7,7,c,'rx="2.5"')+R(-1.5,-2.5,2,4,'#ffffff66','rx="1"'),`transform="translate(${x} ${y}) scale(${k})"`);
/* Regalo con papel estampado, tapa, cinta y moño */
function regalo(x,y,w,h,c,osc,cinta,som,dibujo=0,lazo=1){
  let t=E(x+w/2,y+1,w*.58,3,'#0006')+R(x,y-h,w,h,c,'rx="1.5"')+R(x+w*.72,y-h,w*.28,h,osc,'opacity=".55"');
  for(let i=0;i<Math.ceil(w/7);i++)for(let j=0;j<Math.ceil(h/7);j++){const a=x+4+i*7+(j%2)*3,b=y-h+8+j*7;if(a>x+w-2||b>y-2)continue;
    t+=dibujo===0?C(a,b,1,'#ffffffaa'):dibujo===1?P(`M${n(a)} ${n(b-1.8)}l.6 1.2 1.3.1-1 .9.4 1.3-1.3-.7-1.3.7.4-1.3-1-.9 1.3-.1z`,'#ffe9a8'):L(`M${n(a-1.5)} ${n(b)}h3M${n(a)} ${n(b-1.5)}v3`,'#ffffff99',.6);}
  t+=R(x+w/2-w*.08,y-h,w*.16,h,cinta)+R(x+w/2-w*.08,y-h,w*.05,h,'#ffffff55')+R(x-1.5,y-h-1,w+3,h*.2+1,c,'rx="1.5"')+R(x-1.5,y-h*.8-1,w+3,1.2,osc,'opacity=".7"')+R(x+w/2-w*.08,y-h-1,w*.16,h*.2+1,cinta)+R(x,y-h-.5,w,1,'#ffffff55');
  return t+(lazo?mono(x+w/2,y-h-1,w/46,cinta,som):'');
}
/* Bombita con casquillo, vidrio y resplandor */
const bombita=(x,y,i,k=1)=>G(C(0,6,13,`url(#nb${i%6})`,'class="nluz" style="animation-delay:'+n((i%5)*.37)+'s"')+R(-1.8,-1,3.6,4,'#1d5b38','rx="1"')+P('M-2.7 3C-4.5 7-3 12 0 14 3 12 4.5 7 2.7 3Z',LUCES[i%6])+E(-1.2,6.5,.8,2,'#ffffffcc'),`transform="translate(${n(x)} ${n(y)}) scale(${k})"`);
function guirnalda(x1,y1,x2,y2,caida,cant,ini){
  const q=t=>[(1-t)**2*x1+2*t*(1-t)*(x1+x2)/2+t*t*x2,(1-t)**2*y1+2*t*(1-t)*((y1+y2)/2+caida)+t*t*y2];
  let t=L(`M${x1} ${y1}Q${(x1+x2)/2} ${(y1+y2)/2+caida} ${x2} ${y2}`,'#123d27',1.6)+L(`M${x1} ${y1+.8}Q${(x1+x2)/2} ${(y1+y2)/2+caida+1.5} ${x2} ${y2+.8}`,'#2f7a4f',.7);
  for(let i=0;i<cant;i++){const [a,b]=q((i+.5)/cant);t+=bombita(a,b,i+ini,.8);}
  return t;
}
/* Árbol: ramas con agujas, guirnaldas, bolas, regalitos y luces */
function arbol(){
  let t=E(0,3,46,6,'#0007')+P('M-7-24h14l3 26h-20z','url(#ntronco)')+P('M-19-6h38l-5 13h-28z','url(#nrojo)')+R(-21,-9,42,5,'#f7e3a1','rx="2"');
  const pisos=[[56,-18,-66],[50,-42,-92],[43,-68,-116],[35,-94,-138],[26,-118,-158],[17,-140,-177]];
  pisos.forEach(([w,b,c],k)=>{
    let borde=`M0 ${c}`;for(let i=0;i<=8;i++){const x=w-(i*w/4),y=b+Math.abs(x)/w*-5+5;borde+=i?`Q${n(x+w/8)} ${n(y+7)} ${n(x)} ${n(y)}`:`Q${n(w*.35)} ${n((b+c)/2+4)} ${n(x)} ${n(y)}`;}
    borde+=`Q${n(-w*.35)} ${n((b+c)/2+4)} 0 ${c}Z`;
    t+=P(borde,['#0a4327','#0c4c2d','#0e5633','#106039','#136b40','#177748'][k]);
    ['#1d7f4d','#2f9d63','#0b3f25','#5dbb83'].forEach((col,m)=>{let d='';for(let i=0;i<(m===3?16:30);i++){const u=azar(-1,1),v=azar(.12,1),x=u*w*v*.93,y=c+(b-c)*v+azar(-2,4),l=azar(4,8);d+=`M${n(x)} ${n(y)}l${n(u*l)} ${n(l*.62)}`;}t+=L(d,col,m===3?.6:1.1,m===3?'opacity=".8"':'');});
    if(k<5){const y0=b-9;let p='';for(let i=0;i<=w/2.3;i++){const u=i/(w/2.3)*2-1;p+=C(u*w*.78,y0+(1-u*u)*7,1.15,i%3?'#f3c64f':'#fff3b8');}t+=p;}
  });
  const bolas=[[-40,-19,'r'],[-20,-13,'o'],[6,-11,'a'],[30,-15,'r'],[45,-22,'p'],[-33,-43,'a'],[-8,-37,'r'],[19,-38,'o'],[37,-45,'m'],[-26,-68,'o'],[2,-62,'p'],[25,-68,'r'],[-17,-93,'r'],[11,-89,'a'],[24,-96,'o'],[-11,-117,'m'],[9,-115,'r'],[-5,-138,'o'],[6,-141,'a']];
  bolas.forEach(([x,y,c],i)=>{const r=i<13?4.6:3.7;t+=R(x-1.2,y-r-2,2.4,2.5,'url(#noro)')+C(x,y,r,`url(#nb${c})`)+(i%3===0?L(`M${n(x-r*.9)} ${y}q${r*.9} 2.5 ${n(r*1.8)} 0`,'#ffffffaa',.7):'')+E(x-r*.35,y-r*.4,r*.24,r*.34,'#fffc');});
  [[-26,-24,'#1c66c9','#0d3f86','#ffd968'],[15,-54,'#d92332','#8a0f1b','#fff3cf'],[-16,-52,'#f0b93a','#b07a12','#c4182a'],[-1,-101,'#2b9c63','#125233','#ffe08a']].forEach(([x,y,a,b,c],i)=>{t+=L(`M${x+5} ${y-10}v-5`,'#f3d27a',.7)+regalo(x,y,10,9,a,b,c,'#0003',3,0)+mono(x+5,y-9,.24,c,'#0003');});
  [[-46,-14],[40,-12],[-12,-24],[18,-26],[-38,-36],[29,-55],[-30,-56],[5,-48],[-14,-80],[17,-79],[33,-83],[-22,-108],[4,-128],[17,-122],[-12,-150],[4,-160]].forEach(([x,y],i)=>{t+=C(x,y,6,`url(#nb${i%6})`,`class="nluz" style="animation-delay:${n((i%7)*.29)}s"`)+C(x,y,1.5,'#fffbe0');});
  let est='',bri='';for(let i=0;i<5;i++){const a=i*72*Math.PI/180,p=(r,g)=>`${n(Math.sin(g)*r)} ${n(-Math.cos(g)*r)}`;est+=P(`M0 0L${p(12,a)}L${p(5,a+.628)}Z`,'#ffe27a')+P(`M0 0L${p(12,a)}L${p(5,a-.628)}Z`,'#e0a021');}
  for(let i=0;i<8;i++)bri+=L(`M0-15v-6`,'#fff2b0',.9,`transform="rotate(${i*45})"`);
  return t+G(C(0,0,28,'url(#nhalo)','class="nluz"')+G(bri,'class="nluz"')+est,'transform="translate(0 -183)"');
}
/* Elfo de cuerpo entero; los brazos se pasan aparte */
function elfo(ropa,osc,gorro,osc2,brazos,pelo='#a4501f'){
  let m='';for(let i=0;i<5;i++)m+=R(-11,-26+i*5,8,2.5,'#fff')+R(3,-26+i*5,8,2.5,'#fff');
  const zapato=s=>G(P('M-5-4C-5 0-4 2 0 2H11C18 2 20-5 15-8 16-4 12-4 8-5L4-7Z',osc)+P('M-5-5h9v3h-9z','#fff1c4')+C(15,-9,1.9,'url(#noro)'),`transform="translate(${s*7} 0) scale(${s} 1)"`);
  return E(0,3,22,3.5,'#0006')+R(-11,-28,8,27,'#d92332','rx="2"')+R(3,-28,8,27,'#d92332','rx="2"')+m+zapato(-1)+zapato(1)
  +P('M-13-58C-17-44-19-34-20-26L-13-21-7-26 0-20 7-26 13-21 20-26C19-34 17-44 13-58Z',ropa)+P('M5-58C9-44 11-34 12-22L13-21 20-26C19-34 17-44 13-58Z',osc,'opacity=".6"')+R(-17,-40,34,5,'#3a2010')+R(-4,-41.5,8,8,'url(#noro)','rx="1.5"')+R(-2,-39.5,4,4,'#3a2010')+C(0,-47,1.3,'url(#noro)')+C(0,-52,1.3,'url(#noro)')
  +P('M-14-59-10-51-6-57 0-49 6-57 10-51 14-59 8-63H-8Z',gorro)
  +P('M-13-76C-20-83-27-85-30-83-27-77-20-72-13-70Z','url(#npiel)')+P('M13-76C20-83 27-85 30-83 27-77 20-72 13-70Z','url(#npiel)')+L('M-15-75c-4-3-8-5-11-5M15-75c4-3 8-5 11-5','#d08a62',.9)
  +P('M-15-80C-16-68-9-60 0-60S16-68 15-80Z','url(#npiel)')+R(-15,-86,30,10,'#f9cba6')+P('M-16-74C-17-84-14-88-8-88-13-83-13-79-14-73Z',pelo)+P('M16-74C17-84 14-88 8-88 13-83 13-79 14-73Z',pelo)
  +G(E(-5.5,-75,2.3,2.9,'#fff')+E(5.5,-75,2.3,2.9,'#fff')+C(-5.2,-74.6,1.6,'#2c6a3c')+C(5.8,-74.6,1.6,'#2c6a3c')+C(-5.2,-74.6,.8,'#111')+C(5.8,-74.6,.8,'#111')+C(-4.6,-75.4,.5,'#fff')+C(6.4,-75.4,.5,'#fff'),'class="nojo"')
  +L('M-8.5-79.5q3-2 6 0M2.5-79.5q3-2 6 0',pelo,1.2)+C(0,-71.5,1.9,'#ee9a74')+C(-9,-70,2.6,'#ff6f6f66')+C(9,-70,2.6,'#ff6f6f66')+P('M-5-67.5Q0-61 5-67.5Z','#8c2020')+P('M-3.8-67.3h7.6l-1 1.5h-5.6z','#fff')
  +P('M-17-83C-15-100-4-108 8-112 17-115 26-110 28-101 21-105 17-103 15-99 17-94 17-88 17-83Z',gorro)+P('M4-108C12-103 15-94 17-83H9C9-94 7-102 4-108Z',osc2,'opacity=".55"')+L('M-10-93q8-6 18-5M-4-101q6-4 12-3',osc2,.8)+P('M-18-86h36l-2 7-4-3-4 4-4-4-4 4-4-4-4 4-4-4-4 3z',ropa)+C(28,-99,3.2,'url(#noro)')+L('M26.5-98h3M28-98v2','#7c5410',.7)+brazos;
}
const brazo=(d,c,w=7)=>L(d,'#0003',w+1.5)+L(d,c,w);
const mano=(x,y)=>C(x,y,3.9,'url(#npiel)')+L(`M${x-1.5} ${y+1}l1 2M${x+1} ${y+1}l.5 2`,'#c98a62',.6);

/* ---------- Habitación ---------- */
let f=R(0,0,400,300,'url(#npared)');
for(let i=0;i<11;i++){f+=L(`M${i*40} 0V252`,'#1a0809',1.2)+L(`M${i*40+1.5} 0V252`,'#7d3a35',.5);let v='';for(let j=0;j<5;j++)v+=`M${n(i*40+azar(6,34))} ${n(azar(10,210))}q${n(azar(-3,3))} ${n(azar(8,16))} 0 ${n(azar(18,34))}`;f+=L(v,'#1d0a0b',.7,'opacity=".6"');}
f+=C(200,150,190,'url(#nhalo)');
f+=R(0,250,400,50,'url(#npiso)');for(let i=0;i<4;i++)f+=L(`M0 ${254+i*13}H400`,'#1c0d07',1)+L(`M${40+i*97} ${254+i*13}v13M${230+i*41} ${254+i*13}v13`,'#1c0d07',.8);
f+=E(200,281,176,15,'#7d1220')+E(200,281,176,15,'none','stroke="#e0b64c" stroke-width="2"')+E(200,281,160,11,'none','stroke="#f7e3a1" stroke-width=".8" stroke-dasharray="4 4"');
/* Ventana con luna, estrellas y trineo a lo lejos */
let v=R(22,44,78,74,'url(#nnoche)')+C(80,62,22,'url(#nhalo)')+C(80,62,9,'url(#nluna)')+C(77,60,1.5,'#ecd08a')+C(83,65,1.1,'#ecd08a');
for(let i=0;i<20;i++)v+=C(azar(24,98),azar(46,92),n(azar(.3,.9)),'#fff',i%3?'':'class="nluz"');
v+=P('M22 106Q40 90 60 100T100 94V120H22Z','#dcecf8')+P('M22 112Q50 100 100 110V120H22Z','#fff')+P('M36 103l5-13 5 13zM52 101l4-10 4 10z','#1c4a4a');
v+=G(P('M0 0c4 3 13 3 17-1l2 1c0 5-3 6-6 6H3C0 6-1 3 0 0Z','#0a1024')+C(5,-3,2.6,'#0a1024')+P('M9 1c-1-7 7-7 6 0Z','#0a1024')+L('M19 1 46-4M0 8h17','#0a1024',.7)+[24,33,42].map(x=>P(`M${x} -1c2-2 5-1 6-3l2-2 1 2-2 3-1 4h-1v-3h-3l-2 3h-1z`,'#0a1024')+L(`M${x+7}-6l-1-3m2 3 1-3`,'#0a1024',.5)).join(''),'class="ntrineo"');
f+=R(18,40,86,82,'#4a2614','rx="3"')+G(v,'clip-path="url(#nvent)"')+R(59.5,44,3,74,'#6e3c1f')+R(22,79,78,3,'#6e3c1f')+R(15,118,92,7,'#8a5029','rx="2"')+P('M17 118c6-6 12-2 18-4s12 1 18-1 14 3 20 0 14-1 20 1 8 2 12 4z','#f5fbff');
/* Repisa con vela, osito y caramelos */
f+=R(188,120,74,5,'#a5652f','rx="1.5"')+R(188,124,74,2,'#5a3015')+P('M196 126h5v9zM249 126h5l-5 9z','#7b431f')
+R(196,100,9,20,'#fff6e0','rx="1.5"')+P('M196 104c2 5 3 1 4 4s3-2 5-1v-7h-9z','#fff')+G(C(200.5,93,11,'url(#nhalo)')+P('M200.5 87c4 5 3 10 0 11-3-1-4-6 0-11z','#ffb13b')+P('M200.5 92c2 3 1 5 0 6-1-1-2-3 0-6z','#fff3b0'),'class="nllama"')
+G(E(0,-8,8,9,'#a86a36')+E(0,-7,5,6,'#d9a66c')+C(-6,-24,3,'#a86a36')+C(6,-24,3,'#a86a36')+C(0,-20,7.5,'#b5753e')+E(0,-17.5,3.6,2.8,'#e3b683')+C(-2.6,-21.5,1,'#1b0f07')+C(2.6,-21.5,1,'#1b0f07')+E(0,-18.8,1.3,1,'#1b0f07')+E(-6,-2,4,3,'#b5753e')+E(6,-2,4,3,'#b5753e')+mono(0,-12.5,.28,'#d92332','#8a0f1b'),'transform="translate(223 120)"')
+P('M240 104h15l-2 16h-11z','#bfe6ff66','stroke="#e6f6ff" stroke-width=".8"')+L('M244 110V98q0-5 4-5t3 5M251 111V101q0-5 4-4t2 5','#fff',2.4)+L('M244 110V98q0-5 4-5t3 5M251 111V101q0-5 4-4t2 5','#e02434',2.4,'stroke-dasharray="2 2.2"')+R(239,102,17,3,'#e02434','rx="1.5"');
/* Árbol con regalos */
f+=G(arbol(),'transform="translate(334 268) scale(1.08)"');
f+=regalo(286,281,30,25,'#1c66c9','#0c3a7d','#ffd968','#b98a1c',1)+regalo(352,279,36,30,'#d92332','#850d19','#fff3cf','#cdb98a',2)+regalo(318,290,32,20,'#2b9c63','#115031','#ff5a67','#a81525',0)+regalo(376,291,21,18,'#a64bd8','#571a7a','#ffe08a','#b98a1c',1);

/* ---------- Papá Noel ---------- */
let noel=P('M104 204C102 170 112 146 132 140H172C192 146 202 170 200 204Z','url(#nrojo)')+P('M176 142C192 148 202 172 200 204H186C188 178 186 158 176 142Z','#6f0a14','opacity=".55"')+R(145,150,14,54,'#fbfdff','rx="5"')+L('M147 156q5 3 10 0M147 166q5 3 10 0M147 176q5 3 10 0','#c9d6e2',.9)+R(104,192,96,8,'#1a1210')+R(143,189,18,14,'url(#noro)','rx="2.5"')+R(147,193,10,6,'#1a1210','rx="1"');
let barba='';for(let i=0;i<9;i++)barba+=`M${132+i*5} ${128+Math.abs(4-i)*-1.5}q${(i-4)*.8} 14 ${(i-4)*-.3} ${n(30-Math.abs(4-i)*3.5)}`;
const cara=P('M125 98C123 122 134 134 152 134S181 122 179 98Z','url(#npiel)')+C(125,112,5,'#f0b48c')+C(179,112,5,'#f0b48c')
+P('M123 108C117 128 122 150 136 160 143 166 148 165 152 172 156 165 161 166 168 160 182 150 187 128 181 108 178 122 168 120 152 120S126 122 123 108Z','url(#nbarba)')+L(barba,'#b7c7d6',1)
+G(E(143,108,3,3.6,'#fff')+E(161,108,3,3.6,'#fff')+C(143.5,109,2,'#2d6fb5')+C(160.5,109,2,'#2d6fb5')+C(143.5,109,1,'#101418')+C(160.5,109,1,'#101418')+C(144.2,108,.7,'#fff')+C(161.2,108,.7,'#fff'),'class="nojo"')
+C(143,109,6.5,'#ffffff18','stroke="#e3b341" stroke-width="1.3"')+C(161,109,6.5,'#ffffff18','stroke="#e3b341" stroke-width="1.3"')+L('M149.5 108q2.5-2 5 0M136.5 108l-9-2M167.5 108l9-2','#e3b341',1.2)
+P('M135 101q7-6 14-1-7-1-14 1zM155 100q7-5 14 1-7-2-14-1z','#fff')+C(134,117,4.5,'#ff5d5d55')+C(170,117,4.5,'#ff5d5d55')+E(152,115,4.6,3.9,'#ee9077')+E(150.7,113.6,1.4,1,'#ffd6c4')
+P('M146 126q6 6 12 0z','#8c2020')+P('M152 119C146 116 134 119 129 127 138 129 148 128 152 122 156 128 166 129 175 127 170 119 158 116 152 119Z','#fff')+L('M148 121q-7 1-13 5M156 121q7 1 13 5','#c5d3df',.9);
const gorroN=P('M125 96C126 74 140 62 158 62 178 61 194 72 199 92 201 100 200 106 198 110 193 98 186 91 178 90L179 98Z','url(#nrojo)')+P('M178 90C172 80 165 74 156 71 172 69 188 78 198 110 193 98 186 91 178 90Z','#7d0a15','opacity=".6"')+L('M136 84q8-12 22-13M146 86q8-8 18-6','#ff8088',.9,'opacity=".7"')
+[...Array(10)].map((_,i)=>C(126+i*5.8,96+Math.sin(i*1.1)*.8,5.4,i%2?'#ffffff':'#edf3f8')).join('')+[...Array(7)].map((_,i)=>C(198+Math.cos(i*.9)*4,113+Math.sin(i*.9)*4,3.6,i%2?'#fff':'#e6eef5')).join('');
noel+=[...Array(9)].map((_,i)=>C(130+i*5.5,143+Math.abs(4-i)*-.4,4.6,i%2?'#fff':'#e9f0f6')).join('')+G(cara+gorroN,'class="ncabeza"');
f+=noel;
/* Mesa de trabajo */
f+=P('M66 202h180l8 12H58z','url(#nmesa)')+L('M72 206h166M66 210h182','#8d5426',.8)+R(58,214,196,8,'#8a4f25','rx="1"')+R(58,214,196,1.5,'#d8995c')+R(66,222,11,50,'#6e3b1a')+R(235,222,11,50,'#6e3b1a')+R(66,222,4,50,'#9a5a2b')+R(77,222,158,24,'#5d3116')+L('M77 228h158M116 222v24M196 222v24','#3d1e0c',1)+C(97,235,2.3,'url(#noro)')+C(156,235,2.3,'url(#noro)')+C(216,235,2.3,'url(#noro)');
f+=[...Array(13)].map((_,i)=>P(`M${60+i*15} 222q7.5 11 15 0z`,i%2?'#d92332':'#f7f2e4')).join('')+L('M58 222h196','#e0b64c',1.3);
/* Regalo central: Papá Noel ata el moño */
f+=regalo(126,211,52,32,'#d92332','#850d19','#ffd968','#b98a1c',1,0);
f+=G(mono(152,178,1.25,'#ffd968','#b98a1c'),'class="nmono"');
f+=G(L('M126 152C104 160 98 190 124 184','#980f1c',20)+L('M126 152C104 160 98 190 124 184','#d92a38',17)+L('M113 160C105 168 103 176 106 182','#ff7a82',1.4,'opacity=".6"')+[0,1,2,3].map(i=>C(125+i*1.5,177+i*4,4.3,i%2?'#fff':'#e6eef5')).join('')+P('M128 179c6-4 11-3 12 1s-4 8-10 8z','#24563a')+L('M139 181 146 178','#24563a',3),'class="nmanoi"');
f+=G(L('M178 152C200 160 206 190 180 184','#7d0a15',20)+L('M178 152C200 160 206 190 180 184','#b81c2a',17)+L('M192 161C199 168 201 176 198 182','#e8505b',1.4,'opacity=".6"')+[0,1,2,3].map(i=>C(179-i*1.5,177+i*4,4.3,i%2?'#fff':'#e6eef5')).join('')+P('M176 179c-6-4-11-3-12 1s4 8 10 8z','#24563a')+L('M165 181 158 178','#24563a',3),'class="nmanod"');
/* Sobre la mesa: rollo de papel, tijera, cinta y otros regalos */
f+=regalo(204,210,26,22,'#2b9c63','#115031','#ff5a67','#a81525',0)+regalo(82,210,24,18,'#1c66c9','#0c3a7d','#fff3cf','#cdb98a',2)
+G(R(0,-5,26,8,'#f0b93a','rx="4"')+E(26,-1,2,4,'#fff1c4')+L('M4-5v8M10-5v8M16-5v8M22-5v8','#d92332',1.6),'transform="translate(180 213) rotate(-4)"')
+G(L('M0 0 13-5M0-5 13 0','#dfe7ee',1.6)+C(-2.5,-6,2.4,'none','stroke="#d92332" stroke-width="1.5"')+C(-2.5,1.5,2.4,'none','stroke="#d92332" stroke-width="1.5"'),'transform="translate(112 214)"');
/* Elfo que estira la cinta y elfo que lleva un regalo */
const carrete=G(E(0,-6,6.5,2.5,'#8d5426')+R(-4.5,-6,9,10,'#ffd968')+L('M-4.5-3h9M-4.5 0h9M-4.5 3h9','#c9962a',.7)+E(0,4,6.5,2.5,'#a86a36'),'transform="translate(-19 -43)"');
f+=G(L('M15-56C30-66 46-52 74-62','#ffd968',2.4,'class="ncinta"')+elfo('#2b9c63','#115031','#d92332','#7d0a15',brazo('M-12-54C-22-52-24-47-20-43','#23804f')+carrete+mano(-19,-37)+G(brazo('M12-54C20-50 24-52 28-59','#23804f')+R(24,-62,7,4,'#fff1c4','rx="2" transform="rotate(-50 27 -60)"')+mano(30,-63),'class="nmanod"')),'transform="translate(38 283)"');
f+=G(elfo('#d92332','#7d0a15','#2b9c63','#0c4427',G(regalo(-15,-34,30,23,'#f0b93a','#a86f10','#c4182a','#7d0a15',1)+brazo('M-13-54C-22-46-22-38-15-36','#b81c2a')+brazo('M13-54C22-46 22-38 15-36','#b81c2a')+mano(-13,-37)+mano(13,-37),'class="nlleva"'),'#d9a441'),'transform="translate(268 287) scale(.94)"');
/* Luces colgantes */
f+=guirnalda(-6,6,134,8,34,7,0)+guirnalda(134,8,268,8,34,7,3)+guirnalda(268,8,406,6,34,7,1)+[134,268].map(x=>mono(x,8,.6,'#d92332','#8a0f1b')).join('');

const estilo=`<style>
.nluz{animation:nluz 1.7s ease-in-out infinite alternate}@keyframes nluz{from{opacity:.25}to{opacity:1}}
.nojo{animation:nojo 5s infinite;transform-box:fill-box;transform-origin:center}@keyframes nojo{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}
.ncabeza{animation:ncabeza 4s ease-in-out infinite;transform-origin:152px 140px}@keyframes ncabeza{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2.5deg)}}
.nmono{animation:nmono 2.4s ease-in-out infinite;transform-origin:152px 178px}@keyframes nmono{0%,100%{transform:scale(.86,.92)}50%{transform:scale(1.06)}}
.nmanoi{animation:nmanoi 2.4s ease-in-out infinite}@keyframes nmanoi{0%,100%{transform:translate(3px,1px)}50%{transform:translate(-5px,-3px)}}
.nmanod{animation:nmanod 2.4s ease-in-out infinite}@keyframes nmanod{0%,100%{transform:translate(-3px,1px)}50%{transform:translate(5px,-3px)}}
.nlleva{animation:nlleva 1.8s ease-in-out infinite}@keyframes nlleva{50%{transform:translateY(-4px)}}
.ncinta{animation:nlleva 2.4s ease-in-out infinite}
.nllama{animation:nllama .7s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}@keyframes nllama{to{transform:scale(.88,1.08) skewX(4deg)}}
.ntrineo{animation:ntrineo 14s linear infinite}@keyframes ntrineo{from{transform:translate(-40px,86px) rotate(-8deg)}to{transform:translate(112px,58px) rotate(-8deg)}}
@media(prefers-reduced-motion:reduce){#escena-navidad *,#pie-navidad *{animation:none!important}}
</style>`;
caja.innerHTML=estilo+`<svg viewBox="0 0 400 300" role="img" aria-label="Papá Noel y dos elfos empaquetando regalos junto al árbol de Navidad">${defs}${f}</svg>`;
if(pie){
  semilla=99;const a=arbol();
  pie.innerHTML=`<svg viewBox="0 0 400 118" aria-hidden="true">${P('M0 84C60 58 110 78 170 74S300 86 400 60V118H0Z','#b9d3dd','opacity=".3"')}<g id="narbol" transform="translate(52 104) scale(.46)">${a}</g><use href="#narbol" x="0" transform="translate(296 -4)"/><use href="#narbol" transform="translate(70 31) scale(.72)"/><use href="#narbol" transform="translate(262 28) scale(.72)"/>${regalo(128,108,34,28,'#d92332','#850d19','#ffd968','#b98a1c',1)+regalo(166,110,28,22,'#1c66c9','#0c3a7d','#fff3cf','#cdb98a',2)+regalo(198,109,40,32,'#2b9c63','#115031','#ff5a67','#a81525',0)+regalo(242,110,26,20,'#f0b93a','#a86f10','#c4182a','#7d0a15',1)}${P('M0 106C50 96 110 108 170 104S310 110 400 98V118H0Z','#f4fafc')}</svg>`;
}
})();
