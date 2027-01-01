/* Тренировки: рисованный человек с анимацией, планы на 3 раза в неделю и пошаговый проигрыватель */

/* ---------- человек: точки таза, рук и ног, локти и колени считаются сами ---------- */
const LT=38,LS=38,LB=50,LU=27,LF=27;
const jn=(a,b,l,m,s)=>{let x=b[0]-a[0],y=b[1]-a[1],d=Math.hypot(x,y)||.01;const D=Math.min(d,l+m-.2);x/=d;y/=d;const e=[a[0]+x*D,a[1]+y*D],p=(l*l-m*m+D*D)/(2*D),h=Math.sqrt(Math.max(0,l*l-p*p));return[[a[0]+x*p+s*y*h,a[1]+y*p-s*x*h],e]};
const L_=(p,w,c,o)=>`<polyline points="${p.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o?` opacity="${o}"`:''}/>`;
const R_=(x,y,w,h,c,r=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`,C_=(x,y,r,c)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${c}"/>`;
const FR='var(--f1)',PD='var(--f2)',SK='var(--sk)',SK2='var(--sk2)';
const dumb=(p)=>L_([[p[0]-8,p[1]],[p[0]+8,p[1]]],3,FR)+R_(p[0]-13,p[1]-7,7,14,PD,3)+R_(p[0]+6,p[1]-7,7,14,PD,3),kett=p=>L_([[p[0]-5,p[1]+6],[p[0],p[1]-1],[p[0]+5,p[1]+6]],3.5,PD)+C_(p[0],p[1]+13,9,PD);
const benchF=(x,y,w)=>R_(x,y,w,8,PD)+L_([[x+8,y+8],[x+8,182]],5,FR)+L_([[x+w-8,y+8],[x+w-8,182]],5,FR);
const mixP=(a,b,q)=>{const o={};for(const k in a){const x=a[k],y=b[k]===undefined?x:b[k];o[k]=Array.isArray(x)?[x[0]+(y[0]-x[0])*q,x[1]+(y[1]-x[1])*q]:typeof x==='number'?x+(y-x)*q:x}return o};
function poseAt(A,t){
  const u=((t/A.T)%1+1)%1;if(A.fn)return A.fn(u,t);
  const F=A.full||(A.full=A.fr.reduce((L,f)=>(L.push(Object.assign({},L[L.length-1]||{},f)),L),[])),n=F.length;if(n===2){const E=q=>q<.5?4*q*q*q:1-Math.pow(-2*q+2,3)/2,q=u<.04?0:u<.48?E((u-.04)/.44):u<.56?1:u<.93?1-E((u-.56)/.37):0;return mixP(F[0],F[1],q)}const x=u*n,i=Math.floor(x)%n,q=x-Math.floor(x),e=A.lin?q:q*q*(3-2*q);return mixP(F[i],F[(i+1)%n],e)}
/* Часть тела: сужается к концу и выпуклая там, где мышца. f - вперёд, k - назад */
const tp_=(a,b,ra,rb,f,k,c,x='')=>{let X=b[0]-a[0],Y=b[1]-a[1];const d=Math.hypot(X,Y)||.01;X/=d;Y/=d;const n=[Y,-X],P=(q,z)=>(q[0]+n[0]*z).toFixed(1)+' '+(q[1]+n[1]*z).toFixed(1),m=[a[0]+X*d*.4,a[1]+Y*d*.4];return`<path d="M${P(a,ra)}Q${P(m,f)} ${P(b,rb)}A${rb} ${rb} 0 0 1 ${P(b,-rb)}Q${P(m,-k)} ${P(a,-ra)}A${ra} ${ra} 0 0 1 ${P(a,ra)}Z" fill="${c}"${x}/>`};
const at=(a,b,q)=>[a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q];
/* Рисует кадр упражнения. hl - подсветить мышцы, которые работают */
function fig(id,t,hl){
  const A=AN[id];if(!A)return'';const p=poseAt(A,t),r=p.a*Math.PI/180,h=p.h,s=[h[0]+LB*Math.sin(r),h[1]-LB*Math.cos(r)],kn=A.kn||1,el=A.el||-1,g=p.g||[p.f[0]-9,p.f[1]],v=p.v||p.w;
  const hr=(p.a+(p.hd||0))*Math.PI/180,hc=[s[0]+22*Math.sin(hr),s[1]-22*Math.cos(hr)],nk=[s[0]+11*Math.sin(hr),s[1]-11*Math.cos(hr)];
  const lf=jn(h,p.f,LT,LS,kn),lg=jn(h,g,LT,LS,kn),aw=jn(s,p.w,LU,LF,A.ew||el),av=jn(s,v,LU,LF,A.ev||el);p.s=s;p.hw=aw[1];p.hv=av[1];p.kf=lf[0];p.kg=lg[0];
  const M=hl&&MUS[id]||{},on=m=>(M[m]||0)>=.4,gl=` opacity="${(.5+.4*Math.sin(t*2*Math.PI/A.T-1.2)).toFixed(2)}"`,HT='var(--mus)';
  const toe=(k,e)=>{const T=A.toe;if(A.tf)return[A.tf[0]-(e===lg[1]?6:0),A.tf[1]];if(T==='up')return[e[0]+2,e[1]-10];if(T==='out')return[e[0]+(e[0]-k[0])/LS*10,e[1]+(e[1]-k[1])/LS*10];return[e[0]+11,e[1]+2.500]};
  const leg=(L,near)=>{const[k,e]=L,sk=near?SK:SK2,T=toe(k,e),hem=at(h,k,.66);
    return tp_(k,e,6.4,4.2,5.4,near?10:9.500,sk)+(near&&on('c')?tp_(at(k,e,.1),at(k,e,.66),3,2.500,-1.500,8.200,HT,gl):'')+tp_(h,k,9.800,6.400,near?12.500:11.500,10.500,sk)+tp_(h,hem,near?11:10.500,near?9.600:9,13.200,12.200,near?'var(--go2)':'var(--p2)')
      +(near&&on('q')?tp_(at(h,k,.2),at(h,k,.88),4.500,3.500,11.500,-1,HT,gl):'')+(near&&on('h')?tp_(at(h,k,.02),at(h,k,.84),6,3,-1.500,11,HT,gl):'')
      +tp_(at(e,T,-.12),T,4.900,3.900,5.400,5,near?'var(--ink)':'var(--f3)')+(near?L_([at(e,T,.2),at(e,T,.62)],1.800,'var(--main)'):'')};
  const arm=(L,near)=>{const[k,e]=L,sk=near?SK:SK2;return tp_(s,k,7.200,4.700,6.600,7.200,sk)+(near&&on('a')?tp_(at(s,k,.24),at(s,k,.92),3.200,2.600,(M.a>=1||!on('ch'))?5.800:1,(M.a>=1||on('ch'))?5.800:1,HT,gl):'')+tp_(k,e,4.900,3.100,5.200,5.800,sk)+C_(e[0],e[1],4.700,sk)+(near&&on('s')?C_(s[0]+(k[0]-s[0])*.12,s[1]+(k[1]-s[1])*.12,6.400,HT).replace('/>',gl+'/>'):'')};
  /* корпус сбоку: грудь впереди, прогиб в пояснице, талия уже плеч */
  const ux=Math.sin(r),uy=-Math.cos(r),fx=-uy,fy=ux,B=(u,z)=>(h[0]+ux*u+fx*z).toFixed(1)+' '+(h[1]+uy*u+fy*z).toFixed(1),br=Math.sin(t*1.9)*.5,
   torso=`<path d="M${B(-8,-8)}C${B(4,-12.500)} ${B(14,-8)} ${B(24,-9)}C${B(36,-11.500)} ${B(46,-12)} ${B(54,-6)}C${B(58,-2)} ${B(57,4)} ${B(52,8)}C${B(46,13+br)} ${B(34,15+br)} ${B(24,11)}C${B(14,9)} ${B(4,10.500)} ${B(-7,9)}C${B(-12,4)} ${B(-12,-4)} ${B(-8,-8)}Z" fill="var(--main)"/>`
    +(on('ch')?`<path d="M${B(50,7)}C${B(47,13)} ${B(36,14.500)} ${B(29,11.500)}C${B(33,5)} ${B(43,2)} ${B(50,7)}Z" fill="${HT}"${gl}/>`:'')+(on('b')?`<path d="M${B(50,-8.500)}C${B(42,-12)} ${B(30,-10.500)} ${B(20,-8)}C${B(26,-2)} ${B(42,1)} ${B(50,-8.500)}Z" fill="${HT}"${gl}/>`:'')+(on('k')?`<path d="M${B(28,11)}C${B(18,9)} ${B(8,9.500)} ${B(0,9)}C${B(4,3)} ${B(20,2)} ${B(28,11)}Z" fill="${HT}"${gl}/>`:'');
  const q=A.eq?A.eq(p,t):{},face=A.face===undefined?1:A.face,ha=hr*180/Math.PI;
  const head=`<g transform="translate(${hc[0].toFixed(1)} ${hc[1].toFixed(1)}) rotate(${ha.toFixed(1)})${face>0?'':' scale(-1 1)'}"><path d="M-9.500 -3C-9.500 -11 -4 -13 1 -13C7 -13 10.500 -9 10.300 -3.500L12.800 1.500L10.400 2.800C10.800 6 10 10.500 6 11.500C1 12.500 -3 10 -5 7C-8 5 -9.500 1 -9.500 -3Z" fill="${SK}"/><path d="M-10.500 0C-12 -9 -7 -15.500 1.500 -15.500C7 -15.500 11 -12.500 11 -8.500C6 -9.500 1 -9 -1.500 -6C-2 -3 -3 -1 -4.500 -1C-5 2 -6 5 -7 6.500C-9 5 -10.200 3 -10.500 0Z" fill="var(--hr)"/><path d="M-3.500 .5a2.300 2.800 0 1 1 1 4.200" fill="${SK2}"/><circle cx="7" cy="-2.500" r="1.100" fill="var(--hr)"/></g>`;
  const body=(q.b||'')+arm(av,0)+leg(lg,0)+tp_(s,nk,6,5,5.500,6,SK)+head+torso+(q.m||'')+leg(lf,1)+arm(aw,1)+(q.f||'');
  return A.tilt?`<g transform="rotate(${A.tilt} 100 182)">${body}</g>`:body}
const floor=`<rect x="6" y="182" width="188" height="3" rx="1.500" fill="var(--line)"/>`;
const cookie='<path class="ck" d="M'+Array.from({length:120},(_,i)=>{const t=i*Math.PI/60,r=84+6*Math.cos(t*10);return(100+r*Math.cos(t)).toFixed(1)+' '+(88+r*Math.sin(t)).toFixed(1)}).join('L')+'Z"/>';
const figSvg=(id,c)=>`<svg class="an ${c||''}" data-an="${id}" viewBox="0 -14 200 204" aria-hidden="true">${c==='sm'||c==='runf'?'':cookie}${floor}<g>${fig(id,0,c==='hero2'||c==='runf')}</g></svg>`;
let anOn=0;
function anLoop(ts){const L=document.querySelectorAll('svg[data-an]');if(!L.length||document.hidden){anOn=0;return}
  requestAnimationFrame(anLoop);if(ts-anOn<(L.length>2?38:14))return;anOn=ts;const t=still?Math.floor(ts/1400)*.5:ts/1000,H=innerHeight;
  L.forEach(e=>{const b=e.getBoundingClientRect();if(b.bottom<0||b.top>H)return;const A=AN[e.dataset.an];if(A)e.lastChild.innerHTML=fig(e.dataset.an,still?t*A.T:t,e.classList.contains('hero2')||e.classList.contains('runf'))})}
const anGo=()=>{if(!anOn){anOn=1;requestAnimationFrame(anLoop)}};
new MutationObserver(anGo).observe(document.documentElement,{childList:true,subtree:true});document.addEventListener('visibilitychange',anGo);

/* ---------- упражнения ---------- */
const st0={h:[96,101],a:3,f:[103,176],g:[91,176],w:[104,104],v:[98,104]};
const walk=(u,o={})=>{const c=x=>{x=((x%1)+1)%1;const G=o.g||176,R=o.r||23;if(x<.5)return[100+R-4*R*x,G];const q=(x-.5)*2;return[100-R+2*R*q,G-(o.up||13)*Math.sin(Math.PI*q)]},s=Math.sin(u*2*Math.PI+.6);return{h:[98,102-2*Math.abs(Math.sin(u*2*Math.PI))+(o.dy||0)],a:o.a===undefined?6:o.a,f:c(u),g:c(u+.5),w:o.w||[103-24*s,97-Math.abs(s)*4+(o.dy||0)],v:o.v||[103+24*s,97-Math.abs(s)*4+(o.dy||0)]}};
const mill=(p,t)=>({b:L_([[34,180],[166,180]],9,FR)+L_([[158,178],[168,84]],6,FR)+L_([[148,88],[172,82]],7,PD),f:Array.from({length:4},(_,i)=>{const x=40+((i*30-t*52)%120+120)%120;return L_([[x,177],[x+9,177]],2.5,PD,.6)}).join('')});
const cable=(x,y)=>p=>L_([[x,y],p.hw],2,FR);
const pedal=(u,x,y)=>{const a=u*2*Math.PI,r=15;return[[x+r*Math.cos(a),y+r*Math.sin(a)-6],[x-r*Math.cos(a),y-r*Math.sin(a)-6]]};
const bikeEq=(p,t,A)=>{const c=[100,152],k=q=>[q[0],q[1]+6];return{b:L_([[44,180],[164,180]],6,FR)+L_([[c[0],c[1]],[74,106]],7,FR)+L_([[c[0],c[1]],[146,100]],7,FR)+L_([[144,102],[142,82],[156,80]],6,PD)+L_([[100,152],[60,180]],6,FR)+L_([[132,124],[148,180]],6,FR)+L_([[62,104],[88,104]],9,PD)+C_(144,146,24,FR)+C_(144,146,17,'var(--card)')+C_(144,146,5,FR)+L_([c,k(p.g)],5,PD),m:C_(100,152,7,PD),f:L_([c,k(p.f)],5,PD)}};
const wave=t=>{let d='M-104 104';for(let i=-5;i<=18;i++)d+=`Q${i*20-5} ${i%2?98:110} ${i*20+6} 104`;return{f:`<g transform="translate(${(-(t*16)%40).toFixed(1)} 0)"><path d="${d}V200H-104Z" fill="var(--water)" opacity=".42"/><path d="${d}" fill="none" stroke="var(--water)" stroke-width="3" opacity=".8"/></g>`}};
const kick=(u,x,y,h,n=3)=>[[x,y+h*Math.sin(u*2*Math.PI*n)],[x,y-h*Math.sin(u*2*Math.PI*n)]];
const circ=(c,r,q)=>[c[0]+r*Math.cos(q),c[1]+r*Math.sin(q)];
const AN={
/* ноги */
lp:{n:'Жим ногами',c:'Поясница прижата к спинке. Колени не выпрямляйте до щелчка.',T:3,toe:'up',kg:1,fr:[{h:[72,146],a:-48,f:[116,118],g:[113,122],w:[84,158]},{f:[136,104],g:[133,108]}],eq:p=>({b:L_([[26,102],[66,160]],16,PD)+L_([[58,164],[92,166]],10,PD)+L_([[40,182],[52,150]],6,FR)+L_([[90,180],[178,82]],6,FR),f:L_([[p.f[0]-6,p.f[1]-22],[p.f[0]+18,p.f[1]+14]],8,FR)+R_(p.f[0]+10,p.f[1]-22,11,26,PD)})},
gob:{n:'Приседания с гантелью',c:'Таз назад, пятки на полу, спина прямая.',T:3,kg:1,fr:[{h:[94,101],a:5,f:[104,176],g:[92,176],w:[113,74]},{h:[70,140],a:33,w:[113,116]}],eq:p=>({f:R_(p.hw[0]-6,p.hw[1]-10,13,7,PD,3)+L_([[p.hw[0],p.hw[1]-6],[p.hw[0],p.hw[1]+10]],4,FR)+R_(p.hw[0]-6,p.hw[1]+7,13,8,PD,3)})},
sq:{n:'Приседания',c:'Таз назад, колени смотрят туда же, куда носки.',T:2.6,fr:[{h:[96,101],a:3,f:[104,176],g:[92,176],w:[110,102]},{h:[70,140],a:35,w:[152,92]}]},
lext:{n:'Разгибание ног сидя',c:'Наверху задержка 1 секунда, вниз медленно.',T:3,toe:'up',kg:1,fr:[{h:[78,124],a:-8,f:[114,160],g:[110,161],w:[84,132]},{f:[152,122],g:[149,125]}],eq:p=>({b:L_([[62,72],[70,128]],13,PD)+L_([[70,136],[108,136]],11,PD)+L_([[80,142],[80,180]],7,FR)+L_([[56,180],[118,180]],6,FR),f:C_(p.f[0]+4,p.f[1]-6,7,PD)})},
rdl:{n:'Наклоны с гантелями',c:'Спина прямая, таз уходит назад. Гантели вдоль ног.',T:3.2,kg:1,fr:[{h:[96,101],a:3,f:[103,176],g:[92,176],w:[108,104],v:[102,104]},{h:[80,105],a:72,w:[122,140],v:[116,140]}],eq:p=>({b:dumb(p.v),f:dumb(p.hw)})},
lun:{n:'Выпады назад',c:'Шаг назад, колено почти до пола. Ноги по очереди.',T:3,fr:[{h:[104,101],a:2,f:[112,176],g:[100,176],w:[100,82],v:[96,82]},{h:[98,133],a:4,g:[58,172],f:[122,176],w:[96,114],v:[92,114]}]},
box:{n:'Шаги на тумбу',c:'Ставьте всю стопу. Вниз спокойно, без прыжка.',T:3.6,fr:[{h:[80,101],a:4,f:[90,176],g:[76,176],w:[88,102],v:[82,102]},{h:[86,102],a:12,f:[138,148],w:[78,100],v:[112,96]},{h:[134,74],a:4,g:[128,148],w:[140,74],v:[134,74]},{h:[86,102],a:12,g:[76,176],w:[78,100],v:[112,96]}],eq:()=>({b:R_(114,154,56,28,FR,5)+R_(114,154,56,8,PD,4)})},
br:{n:'Ягодичный мостик',c:'Поднимайте таз пятками, наверху задержка.',T:2.8,fr:[{h:[96,170],a:-90,f:[140,176],g:[136,176],w:[92,177]},{h:[99,143],a:-117,hd:24}]},
lcurl:{n:'Сгибание ног сидя',c:'Тяните пятки под себя, вверх отпускайте медленно.',T:3,toe:'up',kg:1,fr:[{h:[78,124],a:-8,f:[151,126],g:[148,128],w:[84,132]},{f:[108,158],g:[105,159]}],eq:p=>({b:L_([[62,72],[70,128]],13,PD)+L_([[70,136],[108,136]],11,PD)+L_([[80,142],[80,180]],7,FR)+L_([[56,180],[118,180]],6,FR),f:C_(p.f[0]-2,p.f[1]+9,7,PD)+L_([[96,110],[112,110]],9,PD)})},
calf:{n:'Подъёмы на носки',c:'Наверху задержка 1 секунда, вниз медленно.',T:2.4,tf:[111,178],kg:1,fr:[{h:[95,102],a:1,f:[102,177],g:[97,177],w:[138,82],v:[134,82]},{h:[99,89],a:1,f:[104,164],g:[99,164]}],eq:()=>({b:L_([[140,84],[140,180]],7,FR)+L_([[126,84],[154,84]],7,PD)})},
/* жимы */
cp:{n:'Жим от груди в тренажёре',c:'Лопатки сведены, локти чуть ниже плеч.',T:3,kg:1,fr:[{h:[74,128],a:-5,f:[112,176],g:[106,176],w:[92,90]},{w:[122,86]}],eq:p=>({b:L_([[56,74],[62,130]],13,PD)+L_([[62,140],[104,140]],11,PD)+L_([[78,146],[78,180]],7,FR)+L_([[44,180],[116,180]],6,FR)+L_([[150,20],[p.w[0]+4,p.w[1]]],6,FR)+L_([[150,20],[150,180]],6,FR),f:L_([[p.hw[0]+1,p.hw[1]-9],[p.hw[0]+1,p.hw[1]+9]],6,PD)})},
bp:{n:'Жим гантелей лёжа',c:'Опускайте до груди, вверх на выдохе.',T:3,kg:1,ew:1,ev:1,fr:[{h:[112,132],a:-90,f:[146,176],g:[140,176],w:[74,110],v:[68,110]},{w:[64,80],v:[58,80]}],eq:p=>({b:benchF(28,144,96)+dumb(p.v),f:dumb(p.hw)})},
sp:{n:'Жим гантелей над головой',c:'Сидя, спина прижата. Не прогибайтесь.',T:3,kg:1,ew:1,ev:1,fr:[{h:[88,132],a:0,f:[126,176],g:[120,176],w:[104,72],v:[98,72]},{w:[95,30],v:[89,30]}],eq:p=>({b:L_([[72,78],[72,134]],12,PD)+L_([[72,144],[112,144]],11,PD)+L_([[90,150],[90,180]],7,FR)+L_([[64,180],[116,180]],6,FR)+dumb(p.v),f:dumb(p.hw)})},
pui:{n:'Отжимания от скамьи',c:'Тело прямое, как доска. Тяжело - опора выше.',T:2.6,toe:'d',fr:[{h:[94,129],a:52,f:[34,174],g:[30,175],w:[138,146],v:[134,146]},{h:[103,145],a:66}],eq:()=>({b:benchF(118,150,60)})},
pu:{n:'Отжимания',c:'Тяжело - делайте с колен.',T:2.6,fr:[{h:[99,146],a:68,f:[28,174],g:[24,175],w:[150,177],v:[146,177]},{h:[103,165],a:84}]},
wpu:{n:'Отжимания от стены',c:'Тело прямое, локти назад.',T:2.6,fr:[{h:[81,106],a:22,f:[52,176],g:[46,176],w:[147,82]},{h:[94,113],a:34}],eq:()=>({b:R_(154,6,12,176,FR,3)})},
tp:{n:'Разгибание рук на блоке',c:'Локти прижаты к телу, двигаются только кисти.',T:2.6,kg:1,fr:[{h:[84,101],a:9,f:[94,176],g:[80,176],w:[116,72]},{w:[112,103]}],eq:p=>({b:L_([[146,2],[146,180]],8,FR)+L_([[116,4],[150,4]],7,FR)+L_([[118,6],p.hw||p.w],2,FR),f:L_([[p.hw[0]-9,p.hw[1]+1],[p.hw[0]+9,p.hw[1]+1]],5,PD)})},
fp:{n:'Тяга блока к лицу',c:'Локти высоко в стороны, сводите лопатки.',T:2.8,kg:1,ew:1,ev:1,fr:[{h:[82,101],a:-3,f:[96,176],g:[78,176],w:[130,42],v:[128,42]},{a:-6,w:[100,36],v:[98,36]}],eq:p=>({b:L_([[176,2],[176,180]],8,FR)+L_([p.hw||p.w,[174,40]],2,FR),f:L_([[p.hw[0]+2,p.hw[1]-7],[p.hw[0]+2,p.hw[1]+7]],5,PD)})},
/* тяги */
lat:{n:'Тяга верхнего блока',c:'Тяните к верху груди, спина прямая.',T:3,kg:1,ew:1,ev:1,fr:[{h:[78,136],a:-4,f:[116,176],g:[110,176],w:[98,38]},{a:-12,w:[92,84]}],eq:p=>({b:L_([[60,146],[104,146]],11,PD)+L_([[80,150],[80,180]],7,FR)+L_([[150,2],[150,180]],8,FR)+L_([[96,2],[152,2]],7,FR)+L_([[60,180],[160,180]],6,FR)+L_([[96,4],p.hw],2,FR),f:L_([[p.hw[0]-15,p.hw[1]+2],[p.hw[0]-6,p.hw[1]-1],[p.hw[0]+8,p.hw[1]-1],[p.hw[0]+17,p.hw[1]+2]],5,PD)+C_(112,128,7,PD)})},
row:{n:'Тяга блока к поясу',c:'Сведите лопатки, не раскачивайтесь.',T:3,toe:'up',kg:1,fr:[{h:[66,146],a:9,f:[134,156],g:[130,158],w:[126,106]},{a:-6,w:[84,120]}],eq:p=>({b:L_([[46,158],[106,158]],11,PD)+L_([[60,162],[60,180]],7,FR)+L_([[176,60],[176,180]],8,FR)+L_([[50,180],[180,180]],6,FR)+L_([[146,130],[146,176]],8,FR)+L_([p.hw,[174,112]],2,FR),f:L_([[p.hw[0]+2,p.hw[1]-7],[p.hw[0]+2,p.hw[1]+7]],6,PD)})},
gv:{n:'Подтягивания в гравитроне',c:'Платформа помогает. Каждую неделю убавляйте помощь.',T:3.2,kg:2,fr:[{h:[96,130],a:2,f:[66,170],g:[62,170],w:[106,30],v:[100,30]},{h:[96,92],a:-4,f:[66,132],g:[62,132]}],eq:p=>({b:L_([[150,2],[150,180]],8,FR)+L_([[90,26],[152,26]],6,FR)+L_([[70,180],[166,180]],6,FR)+L_([[150,p.kf[1]+13],[60,p.kf[1]+11]],8,PD),f:C_(p.hw[0],27,5,PD)})},
dbr:{n:'Тяга гантели к поясу',c:'Рука упирается в скамью, спина ровная. Потом другая рука.',T:2.8,kg:1,fr:[{h:[78,106],a:70,f:[86,176],g:[68,176],v:[142,136],w:[122,140]},{w:[108,106]}],eq:p=>({b:benchF(124,140,66),f:dumb(p.hw)})},
bc:{n:'Подъём гантелей на бицепс',c:'Локти на месте, не раскачивайтесь.',T:2.8,kg:1,fr:[{h:[94,101],a:0,f:[101,176],g:[89,176],w:[102,104],v:[97,104]},{w:[119,62],v:[114,62]}],eq:p=>({b:dumb(p.v),f:dumb(p.hw)})},
/* пресс */
pl:{n:'Планка',c:'Живот напряжён, таз не проваливается. Дышите.',T:3.5,fr:[{h:[99,157],a:79,f:[25,174],g:[22,175],w:[170,177],v:[166,177]},{h:[99,154],a:81}]},
spl:{n:'Боковая планка',c:'Половина времени на каждую сторону.',T:3.5,fr:[{h:[99,157],a:70,f:[27,175],g:[27,173],w:[112,142],v:[166,177]},{h:[99,152],a:74}]},
cr:{n:'Скручивания',c:'Поясница прижата к полу, шею не тяните.',T:2.6,fr:[{h:[102,171],a:-90,f:[146,176],g:[141,176],w:[74,158],v:[70,158]},{a:-60,hd:16,w:[86,140],v:[82,140]}]},
db:{n:'Мёртвый жук',c:'Лёжа на спине: рука и нога в стороны, поясница на полу.',T:4,toe:'out',ew:1,ev:1,fr:[{h:[104,170],a:-90,f:[144,136],g:[140,134],w:[58,120],v:[52,120]},{f:[176,162],v:[8,146]},{f:[144,136],v:[52,120]},{g:[176,162],w:[8,146]}]},
bic:{n:'Велосипед лёжа',c:'Локоть к колену, медленно.',T:2.4,toe:'out',fr:[{h:[104,170],a:-66,hd:14,f:[136,140],g:[174,156],w:[78,128],v:[72,130]},{f:[174,156],g:[136,140]}]},
kr:{n:'Подъём коленей в упоре',c:'Без раскачки, вниз медленно.',T:2.8,fr:[{h:[92,98],a:0,f:[92,172],g:[88,172],w:[124,66],v:[120,66]},{h:[92,98],a:-5,f:[126,116],g:[122,118]}],eq:()=>({b:L_([[70,10],[70,180]],8,FR)+L_([[78,34],[78,96]],12,PD)+L_([[72,78],[122,78]],6,FR)+L_([[56,180],[130,180]],6,FR),f:L_([[96,74],[124,74]],9,PD)})},
su:{n:'Супермен',c:'На животе: поднимайте руки и ноги вместе.',T:2.8,toe:'out',fr:[{h:[92,172],a:90,f:[18,174],g:[16,175],w:[192,174],v:[190,174]},{a:78,hd:-14,f:[20,160],g:[18,162],w:[190,144],v:[188,146]}]},
/* кроссфит и кардио */
rw:{n:'Гребля в тренажёре',c:'Сначала толкайте ногами, потом тяните руками.',T:2.6,toe:'up',fr:[{h:[92,148],a:24,f:[138,160],g:[134,162],w:[156,116]},{h:[66,148],a:-14,w:[84,118]}],eq:p=>({b:L_([[24,166],[150,166]],6,FR)+L_([[30,168],[30,180]],6,FR)+L_([[150,166],[150,180]],6,FR)+R_(p.h[0]-16,155,32,8,PD)+C_(172,132,24,FR)+C_(172,132,16,'var(--card)')+C_(172,132,5,FR)+L_([p.hw,[168,118]],2,FR)+L_([[144,140],[150,172]],7,PD),f:L_([[p.hw[0]+1,p.hw[1]-6],[p.hw[0]+1,p.hw[1]+6]],6,PD)})},
kb:{n:'Махи гирей',c:'Движение от таза, а не от рук. Спина прямая.',T:2,kg:1,fr:[{h:[74,116],a:64,f:[104,176],g:[90,176],w:[82,138]},{h:[97,101],a:-3,w:[147,64]}],eq:p=>{const d=[p.hw[0]-p.s[0],p.hw[1]-p.s[1]],l=Math.hypot(...d)||1;return{f:L_([p.hw,[p.hw[0]+d[0]/l*8,p.hw[1]+d[1]/l*8]],6,FR)+C_(p.hw[0]+d[0]/l*18,p.hw[1]+d[1]/l*18,11,PD)}}},
rope:{n:'Канаты',c:'Полуприсед, волны руками по очереди.',T:.9,fn:u=>{const s=Math.sin(u*2*Math.PI);return{h:[82,118+s],a:20,f:[98,176],g:[76,176],w:[142,92+20*s],v:[140,92-20*s]}},eq:(p,t)=>{const w=(q,k)=>{let d=[];for(let i=0;i<=16;i++){const x=q[0]+(196-q[0])*i/16;d.push([x,q[1]+(178-q[1])*Math.pow(i/16,.7)+Math.sin(i*.9-t*7+k)*9*Math.sin(Math.PI*i/16)])}return L_(d,5.5,PD)};return{b:w(p.hv,3),f:w(p.hw,0)}}},
bs:{n:'Броски мяча в пол',c:'Поднимите мяч над головой и бросьте вниз. Приседайте за ним.',T:2.2,ew:1,ev:1,fr:[{h:[96,101],a:-2,f:[104,176],g:[90,176],w:[112,8],v:[108,8]},{h:[74,134],a:52,w:[132,146],v:[128,146]}],eq:p=>({f:C_(p.hw[0]+7,p.hw[1]+(p.hw[1]>100?14:-2),13,PD)})},
bu:{n:'Бёрпи без прыжка',c:'Присели, ноги назад шагом, встали. Не спешите.',T:4.6,fr:[{h:[96,101],a:0,f:[100,176],g:[90,176],w:[108,50],v:[102,50]},{h:[80,138],a:76,f:[98,176],g:[90,176],w:[142,176],v:[138,176]},{h:[99,146],a:68,f:[28,174],g:[24,175],w:[150,177],v:[146,177]},{h:[80,138],a:76,f:[98,176],g:[90,176],w:[142,176],v:[138,176]}]},
mc:{n:'Скалолаз',c:'Колени к груди по очереди, таз не поднимайте.',T:1.5,fr:[{h:[99,142],a:68,f:[28,174],g:[106,168],w:[150,177],v:[146,177]},{f:[106,168],g:[28,174]}]},
fw:{n:'Ходьба с гантелями',c:'Плечи назад, шаги короткие.',T:1.4,kg:1,fn:u=>walk(u,{r:19,a:2,w:[103,106],v:[97,106]}),eq:(p,t)=>({b:dumb(p.hv),f:dumb(p.hw)+[0,1,2,3].map(i=>{const x=((i*50-t*46)%200+200)%200;return R_(x,186,16,2.5,FR,1)}).join('')})},
wk:{n:'Ходьба на дорожке',c:'Можете говорить, но не петь - темп правильный.',T:1.25,fn:u=>{const p=walk(u,{g:170,dy:-6});return p},eq:mill},
wi:{n:'Ходьба в горку',c:'Наклон 4-8, не держитесь за поручни.',T:1.35,tilt:-7,fn:u=>walk(u,{g:170,dy:-6,a:12}),eq:mill},
mar:{n:'Шаг на месте',c:'Поднимайте колени, руки двигаются.',T:1.5,fn:u=>{const s=Math.sin(u*2*Math.PI),k=x=>x>0?[104+16*x,176-44*x]:[100,176];return{h:[96,101],a:1,f:k(s),g:k(-s),w:[104-20*s,94],v:[104+20*s,94]}}},
bk:{n:'Велотренажёр сидя',c:'Колени не разводите, спина расслаблена.',T:.85,fn:u=>{const q=pedal(u,100,152);return{h:[80,94],a:36,f:q[0],g:q[1],w:[150,76],v:[146,76]}},eq:bikeEq},
bks:{n:'Велотренажёр стоя',c:'Встаньте с седла, вес на ногах, а не на руках.',T:1.15,fn:u=>{const q=pedal(u,100,152),s=Math.sin(u*4*Math.PI)*2;return{h:[98+s,82],a:34,f:q[0],g:q[1],w:[152,76],v:[148,76]}},eq:bikeEq},
/* разминка и растяжка */
ac:{n:'Круги руками',c:'10 вперёд, 10 назад.',T:2,fn:u=>{const q=u*2*Math.PI;return{h:[96,101],a:0,f:[103,176],g:[91,176],w:circ([96,51],52,q),v:circ([96,51],52,q+.5)}}},
stt:{n:'Растяжка ног и спины',c:'Тянитесь мягко, без боли. Дышите ровно.',T:6,fr:[{h:[90,101],a:20,f:[104,176],g:[92,176],w:[124,98]},{h:[80,103],a:104,hd:24,w:[116,158]}]},
sb:{n:'Наклоны в стороны',c:'Медленно, без рывков.',T:3.6,face:1,fr:[{h:[100,102],a:-22,f:[120,176],g:[80,176],w:[62,18],v:[104,86]},{a:22,w:[138,18],v:[96,86]}]},
/* вода */
sw1:{n:'Кроль',c:'Вдох в сторону, на каждый третий гребок. Устали - перейдите на брасс.',T:2.2,toe:'out',fn:u=>{const q=u*2*Math.PI,k=kick(u,17,106,7);return{h:[92,106],a:88,f:k[0],g:k[1],w:circ([142,104],50,q),v:circ([142,104],50,q+Math.PI)}},eq:(p,t)=>wave(t)},
sw2:{n:'Брасс',c:'Гребок руками, потом толчок ногами и скольжение.',T:3.2,toe:'out',fr:[{h:[92,108],a:86,f:[18,110],g:[18,112],w:[194,104],v:[194,106]},{a:76,w:[158,130],v:[156,132],f:[40,112],g:[38,114]},{a:72,w:[164,112],v:[162,114],f:[54,100],g:[52,104]},{a:86,w:[192,104],v:[192,106],f:[24,118],g:[24,116]}],eq:(p,t)=>wave(t)},
sw3:{n:'На спине',c:'Смотрите в потолок, таз у поверхности.',T:2.6,toe:'out',face:-1,kn:-1,fn:u=>{const q=-u*2*Math.PI,k=kick(u,17,108,7);return{h:[92,108],a:86,f:k[0],g:k[1],w:circ([142,104],50,q),v:circ([142,104],50,q+Math.PI)}},eq:(p,t)=>wave(t)},
sw4:{n:'Ноги с доской',c:'Держите доску, работают только ноги от бедра.',T:1.2,toe:'out',fn:u=>{const k=kick(u,20,108,11,2);return{h:[90,108],a:84,hd:-20,f:k[0],g:k[1],w:[186,102],v:[182,102]}},eq:(p,t)=>({m:R_(164,97,44,8,'var(--main)',4),f:wave(t).f})},
sw5:{n:'Ходьба в воде',c:'Вода по грудь, колени высоко, руками помогайте.',T:2,fn:u=>{const s=Math.sin(u*2*Math.PI),k=x=>x>0?[106+20*x,176-46*x]:[100+14*x,176];return{h:[96,102],a:8,f:k(s),g:k(-s),w:[112-26*s,84],v:[112+26*s,84]}},eq:(p,t)=>{const w=wave(t);return{f:`<g transform="translate(0 -26)">${w.f}</g>`}}}
};

/* ---------- программа на 12 недель ---------- */
/* 3 месяца по 4 недели, четвёртая легче. Дни 1 и 3 - всё тело в зале с разным упором, день 2 - бассейн или вело.
   Основные упражнения держатся весь месяц, чтобы рос вес; кроссфит каждую неделю другой. */
const TR={gym:{n:'Зал и кроссфит',met:6,u:'gym'},pool:{n:'Бассейн',met:6,u:'water-sports'},bike:{n:'Велостудия',met:6.8,u:'intense-classes'}};
const DAY=[['Ноги, грудь, спина','Перёд бедра, грудь, спина, плечи, икры, пресс'],['Сердце и выносливость','Дыхание, сердце, больше калорий'],['Ягодицы, плечи, спина','Ягодицы, зад бедра, плечи, спина, руки, икры, пресс']];
const MON3=[['Привыкаем','Учим движения. 12 повторов, вес лёгкий, техника важнее.'],['Набираем силу','10 повторов, веса растут, отдых дольше.'],['Сила и выносливость','8 повторов с весом потяжелее, кроссфит плотнее.']];
const PROG=[[[['lp','q'],['cp','ch'],['lat','b'],['lcurl','h'],['fp','s'],['calf','c']],[['rdl','h'],['sp','s'],['row','b'],['gob','q'],['bc','a'],['calf','c']]],
 [[['gob','q'],['bp','ch'],['gv','b'],['lcurl','h'],['fp','s'],['calf','c']],[['rdl','h'],['sp','s'],['dbr','b'],['lext','q'],['tp','a'],['calf','c']]],
 [[['lp','q'],['cp','ch'],['gv','b'],['br','h'],['fp','s'],['calf','c']],[['rdl','h'],['sp','s'],['row','b'],['lun','q'],['bc','a'],['calf','c']]]];
/* кем заменить, чтобы работали те же мышцы */
const GR={q:['lp','gob','lext','box','lun','sq'],h:['rdl','lcurl','br','kb'],ch:['cp','bp','pui','pu'],b:['lat','row','gv','dbr'],s:['sp','fp','rope'],a:['bc','tp'],k:['pl','cr','kr','db'],c:['calf','fw'],card:['rw','bu','mc','bs','fw']};
/* доля подхода для каждой группы: 1 - основная, 0.5 - помогает */
const MUS={lp:{q:1,h:.5},gob:{q:1,h:.5,k:.5},sq:{q:1,h:.5},lext:{q:1},lun:{q:1,h:1},box:{q:1,h:1,c:.5},rdl:{h:1,b:.5},lcurl:{h:1},br:{h:1},kb:{h:1,b:.5,k:.5},calf:{c:1},cp:{ch:1,a:.5,s:.5},bp:{ch:1,a:.5,s:.5},pui:{ch:1,a:.5,k:.5},pu:{ch:1,a:.5,k:.5},sp:{s:1,a:.5},fp:{s:1,b:.5},rope:{s:1,a:.5,k:.5},tp:{a:1},bc:{a:1},lat:{b:1,a:.5},row:{b:1,a:.5},gv:{b:1,a:.5},dbr:{b:1,a:.5},pl:{k:1},cr:{k:1},kr:{k:1},db:{k:1},bs:{k:1,s:.5,b:.5},bu:{ch:.5,q:.5,k:.5},mc:{k:1,s:.5},rw:{b:1,q:.5,h:.5},fw:{a:.5,k:.5,c:1},sw1:{b:3,s:3,a:1},sw2:{ch:3,q:1.5,h:1.5},sw3:{b:3,s:2},sw4:{q:2,h:2,k:1},sw5:{q:1,h:1},bk:{q:.4,h:.2,c:.3},bks:{q:.5,h:.3,c:.4}};
const MG={q:'Перёд бедра',h:'Ягодицы и зад бедра',ch:'Грудь',b:'Спина',s:'Плечи',a:'Руки',k:'Пресс',c:'Икры'};
const UNI={dbr:'на каждую руку',lun:'на каждую ногу',box:'на каждую ногу',db:'на каждую сторону',mc:'на каждую ногу',sb:'в каждую сторону'},TIM={pl:1,rope:1,rw:1,fw:1,mc:1,spl:1,su:1};
const DB=['rdl','gob','bp','sp','dbr','bc','kb','fw'],stp=a=>a==='lp'||a==='gv'?5:DB.includes(a)?1:2.5;
const MON1=()=>{const T=today();return shift(T,-((dt(T).getDay()+6)%7))};
/* Неделя программы идёт вперёд, если сделано хотя бы 2 дня из 3. Меньше - неделя повторяется, после долгого перерыва шаг назад */
function trS(){if(!S.tr)S.tr={};const t=S.tr;if(!t.kg)t.kg={};if(!Array.isArray(t.days))t.days=[1,3,5];if(!t.log)t.log={};
  if(!Array.isArray(t.d)||t.d.length!==3){t.w=0;t.d=[0,0,0];t.s={};t.wk=MON1();t.cyc=0;t.sw={};delete t.c;delete t.v}
  const m=MON1();if(t.wk!==m){const n=t.d.filter(Boolean).length,gap=Math.round((dt(m)-dt(t.wk))/6048e5);if(gap>0){if(n>=2)t.w++;if(gap>3)t.w=Math.max(0,t.w-1-(n>=2?1:0));if(t.w>11){t.w=0;t.cyc++}t.d=[0,0,0];t.s={}}t.wk=m}
  return t}
const trMon=t=>Math.floor(t.w/4),pickN=(L,n,no)=>{for(let i=0;i<L.length;i++){const x=L[(n+i)%L.length];if(!no.includes(x))return x}return L[n%L.length]};
/* шаг: a - упражнение, r - повторы или s - секунды, rest - отдых после, p - часть, k - какой подход, g - группа мышц */
function plan3(d,alt,wk){
  const t=trS(),w=wk===undefined?t.w:wk,M=Math.floor(w/4),q=w%4,l=Math.min(3,M+t.cyc),P=[],add=(p,a,o)=>P.push(Object.assign({p,a,rest:0},o));let title='',how='',type='gym';
  const sw=Object.assign({},t.sw['m'+t.cyc+M+d],t.sw['w'+t.cyc+w+d]),X=a=>sw[a]||a;
  if(d!==1){
    const L=PROG[M][d?1:0],used=L.map(x=>X(x[0])),main=[2,3,3,2][q]+(M===2&&(q===1||q===2)?1:0),ext=2,rep=[12,10,8][M],rest=[60,75,90][M];
    add('Разминка','wk',{s:300});add('Разминка','ac',{s:40});add('Разминка','sq',{s:40,e:'Легко, без веса'});
    L.forEach(([a,g],i)=>{const n=i<3?main:ext,R=i<3?rep:12;for(let j=0;j<n;j++)add('Сила',X(a),{r:R,o:a,g,k:`подход ${j+1} из ${n}`,rest:i<3?rest:45,last:j===n-1})});
    const F=(w+(d?2:0))%4,no=used.slice(),c4=d?[['q',['box','lun','sq']],['ch',['pui','pu']],['card',['rw','bu','mc','fw']],['k',['kr','pl','db','cr']]]:[['h',['kb','br']],w%2?['ch',['pui','pu']]:['s',['rope','sp']],['card',['bs','rw','fw','bu']],['k',['pl','cr','db','kr']]],four=c4.map(([g,A],i)=>{const a=pickN(A,w+i,no);no.push(a);return[a,g]});
    title=['Круги','Каждую минуту','Интервалы','Лесенка'][F];how=['Кроссфит: 10 раз, минута отдыха, следующее упражнение.','Кроссфит: каждую минуту новое упражнение, остаток минуты - отдых.','Кроссфит: работаете по таймеру, потом отдых.','Кроссфит: каждый круг повторов меньше.'][F];
    const ro=F===3?(q===3?3:4):q===3?2:3;
    for(let j=0;j<ro;j++)for(const[a,g]of four){const b=X(a),o={o:a,g,k:`круг ${j+1} из ${ro}`};
      if(F===0)add('Кроссфит',b,Object.assign(o,TIM[b]?{s:30+l*5}:{r:10},{rest:[60,50,40,40][l]}));
      else if(F===1)add('Кроссфит',b,Object.assign(o,{s:60,e:TIM[b]?`${30+l*5} секунд работы`:`${UNI[b]?6+l:10+l} раз`}));
      else if(F===2)add('Кроссфит',b,Object.assign(o,{s:[30,35,40,40][l],rest:[30,25,20,20][l]}));
      else add('Кроссфит',b,Object.assign(o,TIM[b]?{s:[40,35,30,25][j]}:{r:[10,8,6,4][j]},{rest:[45,40,30,30][l]}))}
    P[P.length-1].rest=0;add('Заминка','wi',{s:300});add('Заминка','stt',{s:60})}
  else if(alt==='bike'){type='bike';
    const V=[['Минута через две','bk',60,120,[6,7,8,9]],['Горки','bks',45,75,[7,8,9,10]],['Короткие ускорения','bk',20,60,[10,11,12,13]],['Длинные отрезки','bk',180,120,[4,4,5,5]]][Math.floor(w/2)%4],c=Math.max(3,V[4][l]+(q===2?1:0)-(q===3?2:0));title=V[0];how='Быстро - тяжело говорить. Легко - дыхание успокаивается. В конце пресс на коврике.';
    add('Разминка','bk',{s:300,e:'Легко'});for(let i=0;i<c;i++){add('Интервалы',V[1],{s:V[2],e:'Быстро',k:`${i+1} из ${c}`});if(i<c-1)add('Интервалы','bk',{s:V[3],e:'Легко',k:`${i+1} из ${c}`,z:1})}
    add('Интервалы','bk',{s:240,e:'Легко',z:1});for(let j=0;j<2;j++)for(const a of['pl','db','br'])add('Пресс и поясница',a,Object.assign({k:`круг ${j+1} из 2`,rest:30},a==='pl'?{s:30+l*5}:{r:a==='br'?12:8}));P[P.length-1].rest=0;add('Заминка','stt',{s:60})}
  else{type='pool';
    const V=[['Отрезки по 25 метров',[['sw1',8,25,30],['sw2',4,25,30],['sw4',4,25,30]]],['Смена стилей',[['sw1',5,25,30],['sw2',5,25,30],['sw3',5,25,30]]],['Ноги и ходьба',[['sw4',6,25,30],['sw1',4,25,30],['sw2',4,25,30],['sw5',4,25,20]]],['По 50 метров',[['sw1',4,50,45],['sw2',3,50,45],['sw3',3,25,30]]],['Лесенка',[['sw1',4,25,20],['sw2',3,50,40],['sw3',4,25,20]]],['Спокойный километраж',[['sw2',3,75,60],['sw1',3,50,45],['sw3',3,50,40]]]][Math.floor(w/2)%6];title=V[0];how='Телефон остаётся в шкафчике: запомните 3-4 строки или сфотографируйте.';
    add('Разминка','sw5',{s:180});add('Разминка','sw2',{e:'50 м спокойно',s:120});for(const v of V[1]){const c=Math.max(2,Math.round(v[1]*[1.1,1.35,1.6,1.8][l]*[.9,1,1.15,.75][q]));add('Основа',v[0],{e:`${c} по ${v[2]} м`,k:`отдых ${v[3]} сек`,s:c*(v[2]*1.5+v[3])})}add('Заминка','sw3',{e:'50 м спокойно',s:120})}
  const sec=P.reduce((a,x)=>a+(x.s||x.r*(UNI[x.a]?6:3.5))+x.rest+(x.p==='Сила'&&x.last?40:0),0);
  return{type,d,w,title,how,P,min:Math.round(sec/60)}}
function tally(P,o={}){for(const x of P)if(!/Разминка|Заминка/.test(x.p)&&!x.z)for(const m in MUS[x.a]||{})o[m]=(o[m]||0)+MUS[x.a][m];return o}
const weekPlan=w=>[0,1,2].map(d=>plan3(d,trAlt(),w)).reduce((o,p)=>tally(p.P,o),{});
let trSel=null;
const trAlt=()=>{const t=trS();return t.alt&&t.alt[0]===t.wk?t.alt[1]:t.w%2?'bike':'pool'};
const trDay=()=>{if(trSel!==null)return trSel;const d=trS().d,i=d.findIndex(x=>!x);return i<0?0:i};
const curPlan=()=>plan3(trDay(),trAlt());
const isTr=x=>/Зал и кроссфит|Бассейн|Велостудия|Тренаж|Силовая|Плавание|Велотренаж|Интенсивные|^Тренировка/.test(x.n)&&x.min>=12;
const WDS=['Вс','Пн','Вт','Ср','Чт','Пт','Сб'];
function trNext(){const t=trS(),T=today(),was=D(T).ex.some(isTr);for(let i=was?1:0;i<8;i++){const k=shift(T,i);if(t.days.includes(dt(k).getDay()))return i===0?'сегодня':i===1?'завтра':['в воскресенье','в понедельник','во вторник','в среду','в четверг','в пятницу','в субботу'][dt(k).getDay()]}return''}
function trDone(pl,P){const t=trS();tally(P,t.s);t.d[pl.d]=1;trSel=null}

/* одинаковые подходы подряд - одной строкой */
function groups(P){const G=[];P.forEach(x=>{const g=G.find(y=>y.p===x.p&&y.a===x.a&&y.e===x.e&&(x.p!=='Основа'));if(g)g.L.push(x);else G.push({p:x.p,a:x.a,o:x.o,g:x.g,e:x.e,L:[x]})});return G}
const secT=s=>s>=120?Math.round(s/60)+' мин':s===60?'1 мин':s+' сек';
const load=x=>/^(Быстро|Легко)$/.test(x.e)?secT(x.s)+' '+x.e.toLowerCase():x.e||(x.r?x.r+' раз':secT(x.s));
function gLoad(g){const x=g.L[0],c=g.L.length;if(x.p==='Основа')return g.e+', '+x.k;const rs=g.L.map(y=>y.r||y.s||0),df=!x.e&&new Set(rs).size>1,v=df?rs.join('-')+(x.r?' раз':' сек'):load(x),kg=x.p==='Сила'&&trS().kg[g.a];return(c>1&&!df?c+' x ':'')+v+(UNI[g.a]&&(x.r||x.e&&/раз/.test(x.e))?' '+UNI[g.a]:'')+(kg?`, ${AN[g.a].kg===2?'помощь ':''}${f1(kg)} кг`:'')}
/* ---------- карта тела ---------- */
function bodyMap(v){
  const c=k=>`var(--mus)" opacity="${(v[k]?.28+.72*Math.min(1,v[k]):.0).toFixed(2)}`,ln=(a,b,w,col)=>`<path d="M${a}L${b}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`,mir=(x,X)=>2*X-x;
  const base=X=>{let s=`<circle cx="${X}" cy="17" r="11" fill="var(--line)"/><rect x="${X-19}" y="33" width="38" height="58" rx="14" fill="var(--line)"/>`;for(const g of[1,-1])s+=`<path d="M${X+g*20} 42L${X+g*29} 70L${X+g*33} 98" stroke="var(--line)" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${X+g*9} 92L${X+g*11} 134L${X+g*11} 172" stroke="var(--line)" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;return s};
  const two=f=>f(1)+f(-1),F=62,B=178;
  return`<svg viewBox="16 0 208 184" class="bmap" role="img" aria-label="Карта тела: спереди и сзади">${base(F)}${two(g=>`<circle cx="${F+g*20}" cy="42" r="8" fill="${c('s')}"/>`+`<rect x="${g>0?F+1.5:F-17.5}" y="39" width="16" height="16" rx="6" fill="${c('ch')}"/>`+ln(`${F+g*24} 55`,`${F+g*28} 68`,9,c('a'))+ln(`${F+g*10} 100`,`${F+g*11} 126`,13,c('q')))}<rect x="${F-10}" y="59" width="20" height="28" rx="7" fill="${c('k')}"/>
  ${base(B)}<rect x="${B-17}" y="37" width="34" height="38" rx="12" fill="${c('b')}"/>${two(g=>`<circle cx="${B+g*20}" cy="42" r="7" fill="${c('s')}"/>`+ln(`${B+g*24} 55`,`${B+g*28} 68`,9,c('a'))+`<circle cx="${B+g*9}" cy="88" r="9" fill="${c('h')}"/>`+ln(`${B+g*10} 104`,`${B+g*11} 124`,12,c('h'))+ln(`${B+g*11} 144`,`${B+g*11} 156`,11,c('c')))}</svg>`}
const setsW=n=>{const r=Math.round(n);return r};
function bodyCard(){const t=trS(),W=weekPlan(t.w),v={};for(const m in MG)v[m]=(t.s[m]||0)/(W[m]||1);
  return`<section class="card num"><h2>Всё тело за неделю</h2><p class="mut" style="margin-top:4px">Сделано подходов из плана. Чем ярче, тем больше нагрузки.</p>${bodyMap(v)}<div class="mgs">${Object.keys(MG).map(m=>`<div><span>${MG[m]}</span><b>${Math.min(setsW(t.s[m]||0),99)} из ${setsW(W[m])}</b>${bar(t.s[m]||0,W[m],'var(--hot)')}</div>`).join('')}</div></section>`}
function goCard(){const t=trS(),n=t.d.filter(Boolean).length;if(n>2)return'';const pl=curPlan(),x=pl.P.find(y=>y.p!=='Разминка'),w=trNext();
  const go=w==='сегодня'&&pl.type!=='pool';return`<button class="go num" data-a="${go?'trgo':'trplan'}">${figSvg(x.a)}<span style="font-weight:600">Тренировка ${w||''}</span><span class="day3">${DAY[pl.d][0]}</span><span style="display:block">${pl.min} мин<br>${fmt(burn(TR[pl.type].met,pl.min))} ккал</span><span class="pill">${go?'Начать':'Открыть'} ${ic('r')}</span></button>`}
/* порядок занятия: этапы и упражнения в них */
const phases=P=>{const L=[];P.forEach(x=>{const p=x.p||'Основа',n=AN[x.a].n;let q=L[L.length-1];if(!q||q.p!==p)L.push(q={p,n:[]});if(!q.n.includes(n))q.n.push(n)});return L};
function trCard(){
  const t=trS(),d=trDay(),alt=trAlt(),pl=curPlan(),M=trMon(t),x=pl.P.find(y=>y.p!=='Разминка'),n=t.d.filter(Boolean).length,mus=Object.entries(tally(pl.P)).sort((a,b)=>b[1]-a[1]).map(z=>z[0]);
  return`<section class="card"><button class="row sp" style="width:100%" data-a="trprog"><span><h2>Неделя ${t.w+1} из 12</h2><span class="mut">Месяц ${M+1}: ${MON3[M][0].toLowerCase()}${t.w%4===3?', лёгкая неделя':''}</span></span>${ic('r')}</button>
  <div class="tri" role="img" aria-label="Сделано ${n} из 3">${t.d.map(q=>`<i class="${q?'on':''}"></i>`).join('')}</div>
  <div class="row sp" style="margin-top:4px"><span class="mut num">${n>2?'Неделя закрыта, новая с понедельника':`Сделано ${n} из 3${trNext()?', следующая '+trNext():''}`}</span><button class="mut" style="padding:0 0 0 10px;flex:none" data-a="trdays">Дни</button></div>
  <div class="chips one">${[0,1,2].map(i=>`<button data-a="trsel" data-i="${i}" class="${i===d?'on':''}">День ${i+1}${t.d[i]?' ✓':''}</button>`).join('')}</div>
  ${figSvg(x.a,'hero2')}<h2 style="font-size:22px;margin-top:6px">${DAY[d][0]}</h2><p class="mut num">${TR[pl.type].n}, ${pl.min} мин, примерно ${fmt(burn(TR[pl.type].met,pl.min))} ккал</p>
  ${d===1?`<div class="chips one" style="margin-top:12px">${[['pool','Бассейн'],['bike','Вело']].map(z=>`<button data-a="tralt" data-i="${z[0]}" class="${alt===z[0]?'on':''}">${z[1]}</button>`).join('')}</div>`:''}
  ${pl.type==='pool'?'<button class="btn" style="margin-top:14px" data-a="trplan">Открыть план</button>':'<button class="btn" style="margin-top:14px" data-a="trgo">Начать тренировку</button>'}
  <ol class="ord num">${phases(pl.P).map((q,i)=>`<li><i>${i+1}</i><span><b>${q.p}</b><span class="mut">${q.n.map((z,j)=>j?z.toLowerCase():z).join(', ')}</span></span></li>`).join('')}</ol>
  ${pl.type==='pool'?'':'<button class="btn alt" style="margin-top:8px" data-a="trplan">Подробный план</button>'}</section>`+bodyCard()}
function trPlan(){
  const pl=curPlan(),pool=pl.type==='pool',mus=Object.entries(tally(pl.P)).filter(z=>z[1]>=1).sort((a,b)=>b[1]-a[1]).map((z,i)=>i?MG[z[0]].toLowerCase():MG[z[0]]);st={t:'trp'};let p='';
  sheet(head('День '+(pl.d+1))+`<p class="num" style="margin-top:4px"><b>${DAY[pl.d][0]}</b>, ${pl.min} мин</p><p class="mut">Работают: ${mus.join(', ').toLowerCase().replace(/^./,c=>c.toUpperCase()).replace(/^./,c=>c.toLowerCase())}.</p>${pool?'':`<button class="btn" style="margin-top:14px" data-a="trgo">Начать тренировку</button>`}<div style="margin-top:6px">${groups(pl.P).map(g=>{const h=g.p!==p?`<h2 style="margin:18px 0 2px">${p=g.p}${g.p==='Кроссфит'?': '+pl.title.toLowerCase():''}</h2>${/Кроссфит|Интервалы|Основа/.test(g.p)?`<p class="mut" style="margin-bottom:6px">${pl.how.replace('Кроссфит: ','').replace(/^./,c=>c.toUpperCase())}</p>`:''}`:'';return h+`<button class="li" data-a="trex" data-i="${g.a}|${g.o||''}|${g.g||''}|${g.p}">${figSvg(g.a,'sm')}<span style="flex:1;white-space:normal"><b>${AN[g.a].n}</b><span class="mut num">${gLoad(g)}</span></span></button>`}).join('')}</div>
  <label>${pool?'Сколько минут плавали':'Занимались без телефона? Минуты'}<input id="trm" inputmode="numeric" value="${pl.min}"></label><button class="btn ${pool?'':'alt'}" style="margin-top:12px" data-a="trlog">Записать тренировку</button>
  <button class="btn txt" data-a="trfit">Найти в 1Fit</button><p class="mut" style="margin:6px 0 12px">Вес берите такой, чтобы последние 2 повтора были трудными, но ровными. Больно, кружится голова или давит в груди - остановитесь. Есть давление или болезнь сердца - сначала спросите врача.</p>`)}
function trEx(v){const[a,o,g,p]=v.split('|'),A=AN[a],t=trS(),L=t.log[a]||[],kg=t.kg[a];st={t:'trx',a,o,g,p};const ms=Object.entries(MUS[a]||{}).sort((x,y)=>y[1]-x[1]).map(z=>MG[z[0]].toLowerCase()).join(', ');
  sheet(head(A.n)+`${figSvg(a,'hero2')}${ms?`<p class="mut" style="margin-top:12px">Работают: ${ms}</p>`:''}<p style="margin:8px 0 14px;font-size:18px">${A.c}</p>${kg?`<p class="num" style="margin-bottom:14px">${A.kg===2?'Помощь':'Вес'} в следующий раз: <b>${f1(kg)} кг</b>${L.length>1?`<span class="mut" style="display:block">Начинали с ${f1(L[0][1])} кг</span>`:''}</p>`:''}${o?'<button class="btn alt" data-a="trswap">Заменить на похожее</button>':''}<button class="btn txt" data-a="trplan">Назад к плану</button>`)}
function trSwap(){const t=trS(),pl=curPlan(),{a,o,g,p}=st,G=GR[g]||[],use=pl.P.map(x=>x.a),i=G.indexOf(a),b=G.map((_,q)=>G[(i+q+1)%G.length]).find(x=>x!==a&&!use.includes(x));
  if(!b)return toast('Похожих упражнений больше нет');const k=p==='Сила'?'m'+t.cyc+trMon(t)+pl.d:'w'+t.cyc+t.w+pl.d;for(const q in t.sw)if(q[0]==='w'&&q!==k&&!q.startsWith('w'+t.cyc+t.w))delete t.sw[q];(t.sw[k]=t.sw[k]||{})[o]=b;save();trEx([b,o,g,p].join('|'))}
function trProg(){const t=trS();st={t:'trpr'};const pl=plan(),go=pl.lose?Math.min(weight()-S.p.goal,pl.real*Math.max(1,12-t.w)):0;sheet(head('Стратегия на 3 месяца')+`${go>.5?`<p class="num" style="margin:8px 0">К концу программы при вашей норме еды: примерно <b>${f1(weight()-go)} кг</b>.</p>`:''}<p style="margin:8px 0 4px">${strat()}</p><p class="mut" style="margin:6px 0 4px">Каждая группа мышц получает нагрузку каждую неделю. Основные упражнения держим месяц, чтобы рос вес. Кроссфит каждую неделю другой.</p>${MON3.map((m,i)=>`<div class="card num" style="${i===trMon(t)?'outline:2px solid var(--main);outline-offset:-2px':''}"><h2>Месяц ${i+1}: ${m[0].toLowerCase()}</h2><p class="mut" style="margin-top:2px">${m[1]}</p><div class="wks">${[0,1,2,3].map(q=>{const w=i*4+q;return`<i class="${w<t.w?'done':w===t.w?'now':''}">${w+1}</i>`}).join('')}</div>${[0,2].map(d=>`<p style="margin-top:10px"><b>День ${d+1}.</b> ${PROG[i][d?1:0].map(x=>AN[x[0]].n.toLowerCase()).join(', ')}</p>`).join('')}</div>`).join('')}
  <div class="card"><h2>Как это работает</h2><p style="margin-top:8px">День 2 - бассейн или вело, для сердца и калорий.</p><p style="margin-top:8px">Недели 4, 8 и 12 легче: тело восстанавливается.</p><p style="margin-top:8px">Неделя засчитана, если сделаны 2 дня из 3. Иначе она повторится.</p><p style="margin-top:8px">Раз в 2 недели меряйте талию и шею во вкладке "Вес": так видно, уходит жир или мышцы.</p><p style="margin-top:8px">Вес тела уходит в основном за счёт еды. Тренировки помогают терять жир, а не мышцы.</p></div>`)}
function trDays(){st={t:'trd'};sheet(head('Дни тренировок')+`<p class="mut" style="margin:6px 0 14px">Лучше через день: мышцам нужен отдых.</p><div class="chips">${[1,2,3,4,5,6,0].map(d=>`<button data-a="trday" data-i="${d}" class="${trS().days.includes(d)?'on':''}">${WDS[d]}</button>`).join('')}</div><button class="btn" style="margin-top:18px" data-a="close">Готово</button>`)}
/* После последнего подхода: легко - прибавить больше, нормально - чуть, тяжело - оставить. В гравитроне наоборот, помощь убавляется */
function trFeel(f){const t=trS(),a=tm&&tm.q;if(!a)return;tm.q=null;const kg=t.kg[a];if(kg){const L=t.log[a]=(t.log[a]||[]).filter(x=>x[0]!==today());L.push([today(),kg]);if(L.length>40)L.splice(1,1);const s=[2,1,0][f]*stp(a)*(AN[a].kg===2?-1:1),n=Math.max(0,kg+s);t.kg[a]=n||0;if(!n)delete t.kg[a];toast(s?`${AN[a].n}: в следующий раз ${n?f1(n)+' кг':'без помощи'}`:'Вес оставляю таким же')}else toast('Укажите вес кнопками + и -, тогда буду его растить');save();drawRun()}

/* ---------- проигрыватель ---------- */
const homePlan=w=>{const P=[];for(let q=0;q<w.r;q++)w.s.forEach(x=>P.push({p:'',a:x,s:w.work,rest:w.rest,k:`круг ${q+1} из ${w.r}`}));P[P.length-1].rest=0;return{type:'home',title:w.n,P,met:w.met,min:woMin(w),w}};
function runGo(pl){tm={pl,i:0,ph:'ready',end:Date.now()+8000,t0:Date.now(),work:0,pause:0,last:-1,n:0};if(N)N.keep(true);close();drawRun();tm.int=setInterval(tick,200)}
const cs=()=>tm.pl.P[tm.i];
function stepGo(){const x=cs();tm.q=null;tm.ph='work';tm.t1=Date.now();tm.end=x.s?Date.now()+x.s*1000:0;tm.last=-1;beep(880,.35);drawRun()}
function stepEnd(){const x=cs();tm.work+=Math.min((Date.now()-tm.t1)/1000,(x.s||x.r*8)+30);tm.n++;if(x.p==='Сила'&&x.last&&AN[x.a].kg)tm.q=x.a;(tm.did=tm.did||[]).push(x);if(tm.i+1>=tm.pl.P.length)return endWo(1);tm.i++;if(x.rest){tm.ph='rest';tm.end=Date.now()+x.rest*1000;tm.last=-1;beep(440,.35);drawRun()}else stepGo()}
function tick(){if(!tm||tm.pause||!tm.end)return;const l=Math.ceil((tm.end-Date.now())/1000);if(l<=0)return tm.ph==='work'?stepEnd():stepGo();
  if(l!==tm.last){if(l<=3&&tm.last>0)beep(660,.08);tm.last=l;const e=$('#rt');if(e){e.textContent=clock(l);if(l<=3&&!still){e.classList.remove('beat');void e.offsetWidth;e.classList.add('beat')}}}}
const clock=l=>l>=60?Math.floor(l/60)+':'+String(l%60).padStart(2,'0'):String(l);
function drawRun(){const x=cs(),A=AN[x.a],w=tm.ph==='work',T=tm.pl.P.length,kg=trS().kg[x.a],l=tm.pause?Math.ceil(tm.pause/1000):Math.max(0,Math.ceil((tm.end-Date.now())/1000));
  $('#ov').innerHTML=`<div class="timer run ${w?'':'rest'}"><div class="row"><span class="num" style="flex:1;text-align:left">${x.p||tm.pl.title}</span><span class="num mut">${tm.i+1} из ${T}</span><button class="rnd" style="background:var(--bg)" data-a="askwo" aria-label="Закончить">${ic('x')}</button></div><div class="pbar"><i style="width:${tm.i/T*100}%"></i></div>
  ${figSvg(x.a,'runf')}<p class="mut" style="font-size:16px">${w?(x.k||'&nbsp;'):tm.ph==='ready'?'Приготовьтесь':'Отдых, дальше:'}</p><h1 style="font-size:27px;margin:2px 0">${A.n}</h1>${!w&&tm.q?'':`<p style="min-height:46px">${A.c}</p>`}
  ${w&&x.r?`<p class="t num">${x.r}</p>`:`<div class="rt"><svg viewBox="0 0 150 150" aria-hidden="true"><circle cx="75" cy="75" r="69" stroke="var(--line)"/><circle class="rc" cx="75" cy="75" r="69" stroke="var(--${w?'main':'water'})" stroke-dasharray="433.500"/></svg><p class="t num" id="rt">${clock(l)}</p></div>`}<p class="num" style="font-size:18px;min-height:27px">${w?(x.r?'раз'+(UNI[x.a]?' '+UNI[x.a]:''):x.e||''):`${load(x)}${x.k?', '+x.k:''}`}</p>
  ${!w&&tm.q?`<div class="feel"><p>${AN[tm.q].n}: как пошло?</p><div>${['Легко','Нормально','Тяжело'].map((z,i)=>`<button data-a="trfeel" data-i="${i}">${z}</button>`).join('')}</div></div>`:A.kg&&x.r?`<div class="row kg num"><button class="rnd" data-a="kg" data-i="${-stp(x.a)}" aria-label="Меньше">${ic('minus')}</button><span>${A.kg===2?'Помощь':'Вес'}: <b>${kg?f1(kg)+' кг':'не указан'}</b></span><button class="rnd" data-a="kg" data-i="${stp(x.a)}" aria-label="Больше">${ic('plus')}</button></div>`:''}
  <div class="row" style="margin-top:auto;padding-top:12px">${w&&x.r?'':`<button class="btn alt" data-a="pausewo">${tm.pause?'Продолжить':'Пауза'}</button>`}<button class="btn" data-a="skipwo">${w?(x.r?'Готово':'Дальше'):'Начать'}</button></div></div>`;runRing(l)}
/* Кольцо отсчёта: убывает ровно за оставшееся время */
function runRing(l){const c=$('#ov .rc'),x=cs();if(!c)return;const T=tm.ph==='work'?x.s:tm.ph==='ready'?8:(tm.pl.P[tm.i-1]||{}).rest||l,z=v=>433.5*(1-Math.max(0,Math.min(1,v)));c.style.strokeDashoffset=z(l/T);if(!tm.pause&&!still&&c.animate)c.animate([{strokeDashoffset:z((tm.end-Date.now())/1000/T)},{strokeDashoffset:z(0)}],{duration:Math.max(1,tm.end-Date.now()),fill:'forwards'})}
function askWo(){if(!tm.pause&&tm.end)tm.pause=Math.max(1,tm.end-Date.now());tm.ask=1;$('#ov').innerHTML+=`<div class="back" style="z-index:9"><div class="sheet"><h2 style="font-size:23px">Закончить тренировку?</h2><p class="mut" style="margin:8px 0 16px">Сделанное запишу.</p><button class="btn" data-a="runback">Продолжить</button><button class="btn alt" style="margin-top:10px" data-a="stopwo">Закончить</button></div></div>`}
function runBack(){tm.ask=0;if(tm.pause){tm.end=Date.now()+tm.pause;tm.pause=0}drawRun()}
function runPause(){if(tm.pause)return runBack();tm.pause=Math.max(1,tm.end-Date.now());drawRun()}
function runNext(){tm.pause=0;tm.ph==='work'?stepEnd():stepGo()}
function endWo(){
  if(!tm)return;const r=tm;clearInterval(r.int);if(N)N.keep(false);tm=null;$('#ov').innerHTML='';const part=r.n/r.pl.P.length,min=Math.round(Math.min((Date.now()-r.t0)/60000,r.pl.min*1.6)),h=r.pl.type==='home';
  if(min>=1&&r.n>0){const T=TR[r.pl.type],k=burn(h?r.pl.met:T.met,min);DW(today()).ex.push({id:uid(),n:h?'Тренировка: '+r.pl.title.toLowerCase():T.n,min,k});if(!h){if(part>=.6)trDone(r.pl,r.did||[]);else tally(r.did||[],trS().s)}save();toast(`Записал ${min} мин, ${k} ккал`);if(part>=.6)burst()}
  render()}

/* ---------- состав тела: формула ВМС США для мужчин, ошибка около 4 процентов ---------- */
const lg=x=>Math.log(x)/Math.LN10,fatOf=b=>S.p.sex==='m'&&b.neck&&b.waist>b.neck?Math.max(4,Math.min(60,86.01*lg((b.waist-b.neck)/2.54)-70.041*lg(S.p.h/2.54)+36.76)):0;
const bodyL=()=>Array.isArray(S.body)?S.body:[];
/* Скорость за последние 4 недели: кг в неделю, минус - худеет */
function paceW(){const T=today(),L=S.weights.filter(x=>x.d>=shift(T,-28));if(L.length<4)return null;const n=L.map(x=>[dnum(x.d),x.w]),a=n[0][0],z=n[n.length-1][0];if(z-a<13)return null;const mx=n.reduce((q,x)=>q+x[0],0)/n.length,my=n.reduce((q,x)=>q+x[1],0)/n.length,u=n.reduce((q,x)=>q+(x[0]-mx)*(x[1]-my),0),d=n.reduce((q,x)=>q+(x[0]-mx)**2,0);return u/d*7}
function strat(){const v=paceW(),w=weight(),p=plan();if(!p.lose)return'Сейчас цель - держать вес и набирать силу.';
  if(v===null)return'Взвешивайтесь хотя бы 2 раза в неделю: через 2 недели увижу скорость и подскажу, что менять.';
  const k=f1(Math.abs(v));if(v<-w*.011)return`Уходит ${k} кг в неделю. Это слишком быстро: теряются и мышцы. Ешьте больше белка и не ниже нормы.`;
  if(v<-w*.003)return`Уходит ${k} кг в неделю. Хороший темп, ничего не меняйте.`;
  if(v<w*.002)return'Вес почти стоит. Две недели записывайте всю еду, включая масло и напитки, и добавьте 2000 шагов в день.';return`Вес растёт на ${k} кг в неделю. Проверьте, вся ли еда записана: чаще всего пропускают масло, хлеб и сладкие напитки.`}
function fatCard(){const L=bodyL(),b=L[L.length-1],a=L[0];let h='';
  if(b){const F=fatOf(b),old=(dt(today())-dt(b.d))/864e5>13;h=`<div class="two" style="gap:12px;margin-top:12px">${F?`<div><p style="font-size:24px;font-weight:650">${fmt(F)} %</p><p class="mut">жир, примерно</p></div>`:''}<div><p style="font-size:24px;font-weight:650">${f1(b.waist)} см</p><p class="mut">талия, цель ${fmt(S.p.h/2)}</p></div></div>`;
    if(F){const f=b.w*F/100;h+=`<p style="margin-top:12px">Жира ${fmt(f)} кг, остальное тело ${fmt(b.w-f)} кг.</p>`;
      if(L.length>1&&fatOf(a)){const f0=a.w*fatOf(a)/100,df=f-f0,dl=(b.w-f)-(a.w-f0),z=x=>(x<0?'минус ':'плюс ')+f1(Math.abs(x))+' кг';h+=`<p style="margin-top:8px">С ${dt(a.d).getDate()} ${MON[dt(a.d).getMonth()]}: жир ${z(df)}, мышцы и вода ${z(dl)}, талия ${z(b.waist-a.waist).replace('кг','см')}.</p>${df+dl<-2&&dl<(df+dl)*.35?'<p style="margin-top:8px">Уходит много мышц: добавьте белок и не пропускайте зал.</p>':''}`}}
    if(old)h+='<p style="margin-top:8px"><b>Пора измерить снова.</b></p>'}
  return`<section class="card num"><h2>Жир и мышцы</h2>${h||'<p class="mut" style="margin-top:6px">Весы не видят, что уходит: жир или мышцы. Нужны талия и шея, обычной лентой.</p>'}<button class="btn alt" style="margin-top:14px;background:var(--bg)" data-a="fat">${b?'Измерить снова':'Измерить'}</button></section>`}
function fatSheet(){const L=bodyL(),b=L[L.length-1]||{};st={t:'fat'};sheet(head('Замеры')+`<p style="margin:8px 0">Утром, до еды. Живот не втягивайте.</p><label>Талия на уровне пупка, см<input id="bw" inputmode="decimal" value="${b.waist?f1(b.waist):''}"></label><label>Шея под кадыком, см<input id="bn" inputmode="decimal" value="${b.neck?f1(b.neck):''}"></label><p class="err" id="err"></p><button class="btn" style="margin-top:12px" data-a="fatsave">Сохранить</button><p class="mut" style="margin:12px 0">Процент жира считается по формуле ВМС США. Ошибка около 4 процентов, поэтому смотрите на изменение, а не на саму цифру.</p>`)}
function fatSave(){const w=num($('#bw').value),n=num($('#bn').value);if(!(w>=50&&w<=220&&n>=25&&n<=70&&w>n+5)){$('#err').textContent='Проверьте цифры: талия 50-220 см, шея 25-70 см.';return}S.body=bodyL().filter(x=>x.d!==today()).concat({d:today(),waist:w,neck:n,w:weight()});save();close();render();toast('Замеры записаны')}
