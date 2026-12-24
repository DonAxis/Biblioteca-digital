// Dibuja la escuela de la portada (public/escuela/escuela.svg).
// Uso: node scripts/escena.mjs   ·   Para cambiar el dibujo se edita aquí, no el .svg.
// Los recortes para celular (.webp) salen de ese .svg con: python scripts/recortes.py
import { writeFileSync } from 'node:fs'

const A=40,B=20,OX=440,OY=170;
const P=(x,y,z=0)=>[OX+(x-y)*A,OY+(x+y)*B-z*A];
const pts=a=>a.map(p=>p.map(n=>n.toFixed(1)).join()).join(' ');
const poly=(a,f,x='')=>`<polygon points="${pts(a)}" fill="${f}" ${x}/>`;
const piso=(x,y,X,Y,f,z=0,e='')=>poly([P(x,y,z),P(X,y,z),P(X,Y,z),P(x,Y,z)],f,e);
const murX=(y,x,X,z,Z,f,e='')=>poly([P(x,y,Z),P(X,y,Z),P(X,y,z),P(x,y,z)],f,e); // corre en x
const murY=(x,y,Y,z,Z,f,e='')=>poly([P(x,y,Z),P(x,Y,Z),P(x,Y,z),P(x,y,z)],f,e); // corre en y
const caja=(x,y,z,dx,dy,dz,[t,l,r])=>murX(y+dy,x,x+dx,z,z+dz,l)+murY(x+dx,y,y+dy,z,z+dz,r)+piso(x,y,x+dx,y+dy,t,z+dz);
const enX=(x,y,z,s)=>{const p=P(x,y,z);return `<g transform="matrix(1 .5 0 1 ${p[0]} ${p[1]})">${s}</g>`};
const enY=(x,y,z,s)=>{const p=P(x,y,z);return `<g transform="matrix(1 -.5 0 1 ${p[0]} ${p[1]})">${s}</g>`};
const MAD=['#d9a866','#b98445','#99682f'],AZ=['#35507f','#263c66','#1a2744'],OSC=['#8a5a30','#6f4624','#573519'];
function libros(x0,X,z){let s='',x=x0,i=0;const c=['#1a2744','#c9a84c','#8c3b3b','#3f6b5c','#ede3cf','#35507f','#a8683a'];
 while(x<X-.2){const w=.13+((i*7)%5)*.022,h=.48+((i*11)%6)*.035;if((i*5+Math.round(z*3))%13!==4)s+=murX(.5,x,x+w-.015,z,z+h,c[(i*3+Math.round(z*2))%7]);x+=w;i++}return s}
function escuelaFinal(vb){let s='';const H=3.5,L=17,F=12,X=8,Y=7;const V=['#fff6e2','#e9d8b8','#d2bd93'],ORO=['#d8b95c','#c9a84c','#a98a37'];
 const pos=(x,y,z,g)=>{const p=P(x,y,z);return `<g transform="translate(${p[0]} ${p[1]})">${g}</g>`};
 const som=(x,y,a,b)=>piso(x,y,a,b,'#3a2208',0,'opacity=".17"');
 const planta=(x,y)=>som(x-.3,y-.2,x+.5,y+.5)+caja(x-.25,y-.25,0,.5,.5,.45,AZ)+pos(x,y,.45,`<path d="M0 0Q-30-16-28-44Q-7-30 0 0Z" fill="#3f7a5c"/><path d="M0 0Q30-16 28-44Q7-30 0 0Z" fill="#2f6148"/><path d="M0 0Q-15-34 0-62Q15-34 0 0Z" fill="#569a74"/>`);
 const silla=(x,y,lado)=>{const r=lado=='y'?caja(x,y+.46,.42,.55,.09,.5,AZ):lado=='-y'?caja(x,y,.42,.55,.09,.5,AZ):'';const a=[[.03,.03],[.44,.03],[.03,.44],[.44,.44]].map(([i,j])=>caja(x+i,y+j,0,.08,.08,.38,OSC)).join('');return a+(lado=='-y'?r:'')+caja(x,y,.38,.55,.55,.09,AZ)+(lado=='y'?r:'')};
 const mesa=(x,y,a,b,h=.7)=>som(x+.15,y+.15,x+a+.25,y+b+.25)+[[.05,.05],[a-.17,.05],[.05,b-.17],[a-.17,b-.17]].map(([i,j])=>caja(x+i,y+j,0,.12,.12,h,OSC)).join('')+caja(x,y,h,a,b,.1,MAD);
 const hoja=(x,y,z=.8)=>piso(x,y,x+.42,y+.3,'#fffaf0',z);
 const lampara=(x,y)=>pos(x,y,.8,'<ellipse cy="2" rx="27" ry="12" fill="#fff0bd" opacity=".45"/><ellipse rx="7" ry="3.500" fill="#a98a37"/><path d="M0 0V-19" stroke="#c9a84c" stroke-width="3"/><path d="M-15-15Q0-32 15-15Z" fill="#2f6a55"/>');
 s+=caja(-.3,-.3,-.55,L+.6,F+.6,.54,['#2a3a62','#182544','#0f1830']);
 // pisos
 s+=piso(0,0,X,Y,'#e3bd84');for(let i=.5;i<Y;i+=.5)s+=piso(0,i,X,i+.025,'#cfa467');
 s+=piso(X,0,L,F,'#c58f55');for(let i=X+.5;i<L;i+=.5)s+=piso(i,0,i+.025,F,'#ad7942');
 for(let i=0;i<X;i++)for(let j=Y;j<F;j++)s+=piso(i,j,i+1,j+1,(i+j)%2?'#efe6d3':'#d8cbb0');
 // muros
 s+=murX(0,0,X,0,H,'#f7ecd6')+murX(0,X,L,0,H,'#e9d8b8')+murY(0,0,Y,0,H,'#e6d5b4')+murY(0,Y,F,0,H,'#dcc9a4');
 s+=murX(0,0,X,0,.28,'#b98445')+murY(0,0,F,0,.28,'#99682f');
 s+=caja(-.3,-.3,H,L+.3,.3,.14,ORO)+caja(-.3,0,H,.3,F,.14,ORO);
 // ventanas
 for(const y of [.5,2.7,4.9]){s+=murY(0,y,y+1.7,1.05,3,'#fff8e8')+murY(0,y+.12,y+.8,1.17,2.88,'url(#cielo)')+murY(0,y+.9,y+1.58,1.17,2.88,'url(#cielo)')+caja(0,y-.08,.97,.16,1.86,.08,V)}
 s+=pos(0,1.0,2.45,'<circle r="8" fill="#f4e3a8"/>');for(const [y,z] of [[1.8,2.4],[1.6,1.6],[3.1,2.6],[4,2.2],[3.8,1.5],[5.3,2.3],[6.1,2.6],[6,1.7]])s+=pos(0,y,z,'<circle r="1.500" fill="#fff"/>');
 // pizarrón, reloj
 s+=murX(0,1.5,6.9,1,3.05,'#a8763c')+murX(0,1.63,6.77,1.13,2.92,'#1f3d38')+caja(1.6,0,.95,5.2,.14,.07,MAD);
 s+=enX(1.63,0,2.92,`<g fill="none" stroke="#f4efe0" stroke-width="2" stroke-linecap="round"><path d="M112 12V58H188"/><path d="M114 56C140 54 160 40 182 16" stroke="#f0cf6a"/></g><g font-family="Georgia" font-size="17" fill="#f4efe0"><text x="12" y="30">½ + ¼</text><text x="12" y="54" fill="#f0cf6a">= ¾</text></g>`);
 // gaceta en el muro del vestíbulo
 s+=murY(0,7.5,11.4,.8,3,'#8a5a30')+murY(0,7.62,11.28,.92,2.88,'#c08d58');
 const pag=(x,w,h,y=7,t='GACETA')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fffdf6"/><text x="${x+w/2}" y="${y+11}" text-anchor="middle" font-family="Georgia" font-weight="700" font-size="8.500" fill="#1a2744">${t}</text><rect x="${x+5}" y="${y+16}" width="${w-10}" height="18" fill="#35507f"/><path d="M${x+5} ${y+40}h${w-10}M${x+5} ${y+46}h${w-10}M${x+5} ${y+52}h${w-20}" stroke="#8d8d8d" stroke-width="2"/><circle cx="${x+w/2}" cy="${y}" r="2.300" fill="#b23a3a"/>`;
 s+=enY(0,11.28,2.88,pag(7,44,62)+pag(97,42,62)+`<rect x="59" y="9" width="30" height="27" fill="#f4e3a8"/><path d="M64 17h20M64 23h20M64 29h12" stroke="#8a6a2a" stroke-width="1.800"/><rect x="59" y="43" width="30" height="24" fill="#cfe0ea"/><path d="M64 50h20M64 56h14" stroke="#35507f" stroke-width="1.800"/><circle cx="74" cy="9" r="2.300" fill="#b23a3a"/><circle cx="74" cy="43" r="2.300" fill="#b23a3a"/>`);
 // librero
 s+=caja(X+.5,0,0,8.2,.5,3.15,['#9a6838','#5a371c','#6f4624']);
 for(const z of [.12,.87,1.62,2.37])s+=murX(.5,X+.6,L-.42,z,z+.68,'#3b2413')+libros(X+.63,L-.45,z);
 for(let x=X+.5;x<L-.2;x+=2.02)s+=caja(x,.5,0,.13,.06,3.15,MAD);
 {const a=P(14.6,1.35),b=P(14.6,.58,2.95),c=P(15.05,1.35),d=P(15.05,.58,2.95);s+=`<g stroke="#e0b06c" stroke-width="4"><path d="M${a}L${b}M${c}L${d}"/>${[1,2,3,4,5,6,7].map(i=>{const t=i/8,q=(u,v)=>[u[0]+(v[0]-u[0])*t,u[1]+(v[1]-u[1])*t];return `<path stroke-width="3" d="M${q(a,b)}L${q(c,d)}"/>`}).join('')}</g>`}
 // --- salón
 s+=planta(.6,.65)+som(5.7,1,7.5,2)+caja(5.5,.95,0,1.7,.75,.85,MAD)+hoja(5.8,1.15,.86)+caja(6.6,1.1,.85,.4,.3,.09,['#8c3b3b','#6d2c2c','#f7ecd6']);
 for(const y of [2.35,3.85,5.35])for(const x of [.7,2.5,4.3,6.1])s+=mesa(x,y,1.15,.6,.62)+hoja(x+.35,y+.14,.73)+silla(x+.3,y+.68,'y');
 // --- biblioteca
 for(const x of [9.2,12.7]){for(const d of [.3,1.2,2.1])s+=silla(x+d,1.95,'-y');s+=mesa(x,2.65,2.95,1.2)+lampara(x+1.47,3.2)+caja(x+.4,3.05,.8,.5,.36,.09,['#8c3b3b','#6d2c2c','#f7ecd6'])+caja(x+.44,3.08,.89,.45,.33,.08,['#35507f','#263c66','#f7ecd6']);for(const d of [.3,1.2,2.1])s+=silla(x+d,3.98,'y')}
 s+=caja(X-.1,.4,0,.2,4.6,1.05,V);
 // libreros bajos que separan Orientación
 s+=caja(0,Y-.1,0,2.700,.2,1.05,V)+caja(5.3,Y-.1,0,2.800,.2,1.05,V);
 for(const x of [10.6,13.9]){s+=som(x,6.6,x+2.6,7.2)+caja(x,6.3,0,2.500,.45,1.05,['#b98445','#5a371c','#6f4624']);for(const z of [.1,.55])s+=murX(6.75,x+.1,x+2.400,z,z+.4,'#3b2413');for(const z of [.1,.55]){let a=x+.13,i=0;while(a<x+2.250){const w=.12+(i*7%4)*.02;s+=murX(6.75,a,a+w-.015,z,z+.28+(i*5%4)*.03,['#1a2744','#c9a84c','#8c3b3b','#3f6b5c','#ede3cf','#35507f'][(i*5+(z>.3?2:0))%6]);a+=w;i++}}}
 s+=planta(16.4,5.6);
 // --- orientación: escudo HALL y oficina
 {const c=P(10.95,9.75);s+=`<g transform="translate(${c[0]} ${c[1]}) scale(1 .5)"><circle r="126" fill="#1a2744"/><circle r="120" fill="#c9a84c"/><circle r="113" fill="#f7ecd6"/><g transform="scale(.198) translate(-512 -478)"><g fill="#b8963e"><g id="lau"><path transform="translate(205 745) rotate(-12)" d="M0 0C-26-18-26-52 0-78C26-52 26-18 0 0Z"/><path transform="translate(150 700) rotate(-62)" d="M0 0C-26-18-26-52 0-78C26-52 26-18 0 0Z"/><path transform="translate(165 668) rotate(-8)" d="M0 0C-26-18-26-52 0-78C26-52 26-18 0 0Z"/><path transform="translate(118 640) rotate(-58)" d="M0 0C-26-18-26-52 0-78C26-52 26-18 0 0Z"/><path transform="translate(128 608) rotate(8)" d="M0 0C-26-18-26-52 0-78C26-52 26-18 0 0Z"/><path transform="translate(92 578) rotate(-50)" d="M0 0C-26-18-26-52 0-78C26-52 26-18 0 0Z"/><path transform="translate(105 535) rotate(18)" d="M0 0C-26-18-26-52 0-78C26-52 26-18 0 0Z"/><path transform="translate(72 515) rotate(-42)" d="M0 0C-26-18-26-52 0-78C26-52 26-18 0 0Z"/><path transform="translate(95 470) rotate(28)" d="M0 0C-26-18-26-52 0-78C26-52 26-18 0 0Z"/><path transform="translate(70 445) rotate(-30)" d="M0 0C-26-18-26-52 0-78C26-52 26-18 0 0Z"/><path transform="translate(98 392) rotate(38)" d="M0 0C-26-18-26-52 0-78C26-52 26-18 0 0Z"/><path transform="translate(80 378) rotate(-12)" d="M0 0C-26-18-26-52 0-78C26-52 26-18 0 0Z"/><path transform="translate(112 335) rotate(45)" d="M0 0C-26-18-26-52 0-78C26-52 26-18 0 0Z"/><path transform="translate(92 315) rotate(-2)" d="M0 0C-26-18-26-52 0-78C26-52 26-18 0 0Z"/><path transform="translate(125 290) rotate(38)" d="M0 0C-26-18-26-52 0-78C26-52 26-18 0 0Z"/><path d="M235 760C130 680 80 480 112 300" fill="none" stroke="#b8963e" stroke-width="7"/></g><use href="#lau" transform="translate(1024 0) scale(-1 1)"/></g>
<path d="M512 10C600 92 700 110 843 110V500C843 640 780 720 690 800H334C244 720 183 640 183 500V110C324 110 424 92 512 10Z" fill="#1a2744"/><path d="M512 34C604 108 700 126 826 128V500C826 630 764 706 680 784H344C260 706 199 630 199 500V128C324 126 420 108 512 34Z" fill="none" stroke="#c9a84c" stroke-width="15"/>
<path d="M512 68C604 136 700 152 795 155V500H230V155C324 152 420 136 512 68Z" fill="#fbf4e4"/><path d="M230 517H795M512 517V760" stroke="#c9a84c" stroke-width="9"/>
<path d="M362 238H396A117 117 0 0 1 628 238H662L650 268H640V460L664 488H570L586 460V268H575L570 238A60 60 0 0 0 454 238L449 268H438V460L454 488H360L384 460V268H374Z" fill="#1a2744"/><path d="M400 238A112 112 0 0 1 624 238H604A92 92 0 0 0 420 238ZM390 268H410V474H388ZM614 268H634V474H612Z" fill="#c9a84c"/>
<path d="M442 306Q480 304 512 332Q544 304 582 306V404Q540 404 512 432Q484 404 442 404Z" fill="#fbf4e4" stroke="#1a2744" stroke-width="10"/><path d="M476 272H548L540 292H528L514 430L496 292H484Z" fill="#1a2744"/><path d="M512 186C520 212 546 222 542 246C540 262 526 268 512 268C496 268 482 260 482 242C482 226 498 222 512 186Z" fill="#c9a84c"/>
<path d="M108 714L250 752L230 905L156 858L78 838L152 802ZM916 714L774 752L794 905L868 858L946 838L872 802Z" fill="#142040"/><path d="M230 716Q512 786 794 716L832 862Q512 936 192 862Z" fill="#1a2744" stroke="#c9a84c" stroke-width="9"/><text x="522" y="868" text-anchor="middle" font-family="Georgia" font-weight="700" font-size="126" textLength="440" lengthAdjust="spacingAndGlyphs" fill="#fbf4e4">HALL</text></g></g>`}
 s+=som(13.6,7.4,16.7,11.3)+piso(13.5,7.3,16.6,11.2,'#263c66')+piso(13.62,7.42,16.48,11.08,'#c9a84c')+piso(13.68,7.48,16.42,11.02,'#263c66');
 s+=silla(14.8,7.6,'-y')+mesa(13.95,8.35,2.2,1)+hoja(14.15,8.75);
 s+=caja(15.05,8.55,.8,.35,.25,.04,['#d5d9e4','#9aa3b5','#7f8898'])+caja(14.85,8.62,.86,.8,.06,.5,['#4a5876','#1a2744','#131d36'])+pos(15.95,8.75,.8,'<path d="M-5 0h10l-1-9h-8z" fill="#fffaf0"/><path d="M0-8Q-9-14-7-22Q0-17 0-8Q0-18 7-23Q9-14 0-8Z" fill="#569a74"/>');
 s+=silla(14.2,9.75,'y')+silla(15.3,9.75,'y');
 // --- vestíbulo
 s+=som(.5,8.2,1.3,10.900)+caja(.4,8,0,.65,2.800,.42,MAD)+planta(.65,7.45)+planta(7.4,7.6);
 // arco del escudo
 {const x=4.300,y=F-.55,w=136;const cu='M0 0V-66A68 68 0 0 1 136-66V0H108V-66A40 40 0 0 0 28-66V0Z';
  s+=som(x,F-.9,x+3.4,F-.1);for(let d=0;d<.6;d+=.03)s+=enX(x,y+d,0,`<path d="${cu}" fill="#a98a37"/>`);
  s+=enX(x,F+.05,0,`<path d="${cu}" fill="#d8b95c"/><path d="M0-66H28M108-66H136" stroke="#a98a37" stroke-width="2.500"/><path d="M57-135h22l-4 30h-14z" fill="#f4e3a8"/><path d="M0 0h28v-9H0zM108 0h28v-9h-28z" fill="#f4e3a8"/>`);
  s+=caja(x-.1,F+.3,-.55,3.6,.4,.32,['#efe6d3','#cdbf9f','#b5a684'])+caja(x-.1,F+.7,-.55,3.6,.4,.16,['#efe6d3','#cdbf9f','#b5a684']);}
 return `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" width="1270" height="890"><defs><linearGradient id="cielo" x2="0" y2="1"><stop stop-color="#1b2c58"/><stop offset="1" stop-color="#3f5c9a"/></linearGradient></defs>${s}</svg>`}

const svg = escuelaFinal('-70 0 1270 890').replace(/-?\d+\.\d{2,}/g, (n) => String(+(+n).toFixed(1 + (Math.abs(+n) < 2))))
writeFileSync(new URL('../public/escuela/escuela.svg', import.meta.url), svg)
console.log('escuela.svg', Math.round(svg.length / 1024), 'KB')
