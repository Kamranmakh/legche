/* Подборка дня: 3 блюда с открытых сайтов рецептов. Телефон сам берёт страницы, здесь они разбираются и проверяются по вкусу. Полный рецепт открывается на сайте. */
const SITE={
 menu:{n:'1000.menu',o:'https://1000.menu',l:{0:['/catalog/yaichnica','/catalog/pp-zavtrak'],1:['/catalog/vtorye-bluda-iz-kuricy','/catalog/kurica-s-kartoshkoi','/catalog/pp-obed','/catalog/kurica-na-skovorode','/catalog/plov','/catalog/pp-sup'],2:['/catalog/ujin-iz-kuricy','/catalog/kurinye-bedryshki-v-duxovke','/catalog/krylyshki-v-duxovke','/catalog/kurica-v-kefire','/catalog/kurica-s-gribami','/catalog/lyogkii-ujin']},pg:(u,p)=>p>1?u+'/'+p:u},
 povar:{n:'povar.ru',o:'https://povar.ru',l:{0:['/list/yaichnica/','/list/grenki/'],1:['/list/kurica/','/list/goryachie_bliuda/','/list/plov/'],2:['/list/kurica/','/list/pp_recepty/','/list/shaurma/']},pg:(u,p)=>p>1?u+p+'/':u},
 food:{n:'food.ru',o:'https://food.ru',l:{1:['/recipes/vtorye-bliuda/bliuda-iz-kuricy','/recipes/vtorye-bliuda/plov','/recipes/vtorye-bliuda','/recipes/pervye-bliuda/soljanka'],2:['/recipes/vtorye-bliuda/kurica-v-duhovke','/recipes/vtorye-bliuda/shashlyk-iz-kuricy','/recipes/salaty/salaty-s-kuricei','/recipes/ot-redakcii-foodru/dostupnyi-zozh']},pg:(u,p)=>p>1?u+'?page='+p:u}};
/* Что не предлагать. Начало слова, регистр не важен */
const NE=[['Куриная грудка','грудк|(?:курин|кур|птиц|цыпл)[а-я]* филе(?! бед)|филе (?:кур|птиц|цыпл|груд)'],['Баранина','баран|ягн'],['Свинина','свин|бекон|сало|шпик|грудинк|карбонад'],['Печень и субпродукты','печен[ьи](?![а-я])|печён[кс]|печенк|сердечк|желудк|язык|почк|ливер'],['Индейка и утка','индей|индюш|утк|утин|гус[ьия]|крол|перепел'],['Рыба, кроме сельди','рыб|лосос|сёмг|семг|форел|скумбр|тунец|тунц|минта|треск|хек|судак|сазан|карп|горбуш|кет[аыу](?![а-я])|тилапи|камбал|шпрот|сардин|анчоус|икр'],['Морепродукты','кревет|кальмар|краб|мидии|мидий|осьмин|морепрод'],['Гречка','греч[а-я]*(?<!греческ[а-я]*)'],['Овсянка','овсян|геркулес'],['Булгур, перловка, киноа','булгур|перлов|кускус|кус-кус|киноа|полб|пшён|пшен[а-я]|манк|манн'],['Капуста, кроме квашеной','капуст(?!а квашен|ы квашен)|брокколи|кольраби'],['Тыква и кабачки','тыкв|кабач|цукини|патиссон'],['Редька и экзотика','редьк|дайкон|авокадо|спарж|артишок|тофу|кокос|руккол|шпинат|сельдер|каперс|лемонграсс|нори|кимчи|трюфел'],['Кукуруза','кукуруз'],['Хурма, груша, дыня','хурм|груш|дын'],['Сухофрукты','изюм|кураг|чернослив|фини[к]|сухофрукт|клюкв'],['Шоколад','шоколад|какао'],['Дорогие сыры','брынз|фет[аыу](?![а-я])|моцарел|пармез|камамбер|бри(?![а-я])|дорблю|горгонз|маскарпон|рикотт|творожный сыр|буррат'],['Алкоголь','вино(?![а-я])|вина(?![а-я])|пиво|коньяк|водк|ром(?![а-я])|херес']];
const NODISH=/(?<![а-яё])(десерт|торт|напит|чай|какао|соус |смузи|маринад|заготов|на зиму|печень[ея]|пирог|пирож|кекс|маффин|вафл|блин|олад|сырник|паштет|бульон|пельмен|вареник|голубц|долм|холодец|студень|заливн|фаршированн|перец фарш|суп[а-я]* с лапш|лапша куриная|котлет|фрикад|тефтел|пюре для|для детей|прикорм|желе|варенье|творог|запеканка творож|сэндвич|лазан)/i;
const podWords=()=>(S.noEat||'').split(/[,;\n]/).map(x=>x.trim().toLowerCase()).filter(x=>x.length>2).map(x=>(x.length>4?x.slice(0,-1):x).replace(/[^а-яёa-z0-9 -]/g,''));
let podRe=null,podKey='';
const podBad=t=>{const k=(S.noEat||'')+'|'+(S.eat||[]).join();if(!podRe||k!==podKey){podKey=k;podRe=new RegExp('(?<![а-яё])(?:'+NE.filter(x=>!(S.eat||[]).includes(x[0])).map(x=>x[1]).concat(podWords()).filter(Boolean).join('|')+')','i')}return podRe.test(t.replace(/Ё/g,'Е'))};
const podAny=(t,r)=>new RegExp('(?<![а-яё])(?:'+r+')','i').test(t);
function podScore(c,m){
  const t=(c.n+' '+(c.ing||[]).join(', ')).toLowerCase(),n=c.n.toLowerCase();let s=0;
  if(m===0){if(podAny(n,'яичниц|глазун|болтун|скрэмбл|гренк|яйц'))s+=4;if(podAny(n,'омлет'))s-=4}
  else{if(podAny(t,'бедр|бёдр|крыл|голен|окороч'))s+=5;else if(podAny(t,'кур'))s+=3;if(podAny(t,'говя'))s+=1;if(podAny(n,'плов|лаваш|шаурм|донер|шашлык|цезарь|солянк|чечев|фасол|картош|картоф'))s+=2}
  if(podAny(t,'фарш'))s-=3;if(podAny(t,'макарон|спагет|паст[аыу](?! томат)'))s-=3;if(podAny(t,'огур'))s-=1;if(podAny(t,'гриб|шампин'))s-=1;if(podAny(t,'сливк'))s-=1;
  if(/ПП|диет|легк|лёгк/i.test(c.n))s+=1;if(c.k)s+=c.k<140?2:c.k<180?1:0;if(c.ing&&c.ing.length>11)s-=(c.ing.length-11)*.7;return s}
const podOk=(c,m)=>{const t=c.n+', '+(c.ing||[]).join(', ');
  if(!c.n||c.n.length>90||NODISH.test(c.n)||podBad(t)||(S.podNo||[]).includes(c.u)||c.br&&!(S.eat||[]).includes('Куриная грудка'))return false;
  if(c.k&&(c.k<35||c.k>(m===0?240:215)))return false;
  if(c.ing&&c.ing.length){if(m===0&&!podAny(t,'яйц|яичн'))return false;if(m&&!podAny(t,'кур|бедр|бёдр|крыл|говя|фасол|чечев|сельд|сосис|колбас|яйц'))return false}
  return true};
const podN=s=>{const m=String(s||'').replace(',','.').match(/\d+(\.\d+)?/);return m?+m[0]:0},podT=s=>String(s||'').replace(/\s+/g,' ').trim();
const podU=(s,h)=>{try{const u=new URL(h,SITE[s].o+'/');return u.protocol==='https:'?u.href:''}catch(e){return''}};
const podIng=s=>podT(s).replace(/\s+[-–]?\s*(\d|по вкусу).*$/,'').replace(/ -$/,'');
const podClean=s=>podT(s).replace(/^ПП\s+/,'').replace(/\s+(на\s+)?ПП(\s+(обед|ужин|завтрак))?$|\s+легкий ужин$/i,'').replace(/^./,c=>c.toUpperCase());
function podList(s,html){
  const d=new DOMParser().parseFromString(html,'text/html'),L=[],q=(e,x)=>{const y=e.querySelector(x);return y?podT(y.textContent):''};
  if(s==='menu')d.querySelectorAll('.cn-item[data-cid]').forEach(e=>{const a=e.querySelector('a.h5'),i=e.querySelector('.photo img');if(a&&i)L.push({n:podClean(a.textContent),u:podU(s,a.getAttribute('href')),i:podU(s,i.getAttribute('src')),k:podN(q(e,'[title^="Калорийность"]')),t:q(e,'[title^="Время"]'),ing:q(e,'.add_keywords').split(',').map(podT).filter(Boolean)})});
  if(s==='povar')d.querySelectorAll('.recipe').forEach(e=>{const a=e.querySelector('.listRecipieTitle'),i=e.querySelector('.thumb img');if(a&&i)L.push({n:podClean(a.textContent),u:podU(s,a.getAttribute('href')),i:podU(s,i.getAttribute('src')),t:q(e,'.cook-time .value')})});
  if(s==='povar'&&!L.length)d.querySelectorAll('a[href^="/recipes/"]').forEach(e=>{const i=e.querySelector('img[alt]'),h=e.getAttribute('href');if(i&&i.alt&&/\.html$/.test(h)&&!L.some(x=>x.u.endsWith(h)))L.push({n:podClean(i.alt),u:podU(s,h),i:podU(s,i.getAttribute('src'))})});/* телефонная версия */
  if(s==='food')d.querySelectorAll('a[data-testid="card-material-link"]').forEach(e=>{const i=e.querySelector('img[alt]'),h=e.getAttribute('href')||'';if(/\/recipes\/\d/.test(h)&&i&&i.alt){const t=e.textContent,g=t.indexOf('Ингредиенты: ');L.push({n:podClean(i.alt),u:podU(s,h),t:q(e,'[aria-label="Время приготовления"]'),ing:g<0?[]:t.slice(g+13).replace(/ОК.*$/s,'').split(',').map(podT).filter(Boolean)})}});
  return L.filter(x=>x.u).map(x=>(x.s=s,x))}
function podFull(c,html){
  const d=new DOMParser().parseFromString(html,'text/html'),v=x=>{const e=d.querySelector(`[itemprop="${x}"]`);return e?e.getAttribute('content')||e.textContent:''},r=Object.assign({},c);let j=null;
  d.querySelectorAll('script[type="application/ld+json"]').forEach(x=>{try{const o=JSON.parse(x.textContent);if(o['@type']==='Recipe'&&o.recipeIngredient)j=o}catch(e){}});
  const nu=j&&j.nutrition||{},g=(a,b)=>podN(nu[a]||v(a)||b&&d.querySelector(b)&&d.querySelector(b).textContent),og=d.querySelector('meta[property="og:image"]');
  r.k=g('calories')||c.k||0;r.p=g('proteinContent','#nutr_p');r.f=g('fatContent','#nutr_f');r.c=g('carbohydrateContent','#nutr_c');
  if(!r.t){const t=/^PT(?:(\d+)H)?(?:(\d+)M)?/.exec(v('totalTime')||j&&j.totalTime||'');if(t){const n=(+t[1]||0)*60+(+t[2]||0);if(n)r.t=(n>=60?Math.floor(n/60)+' ч ':'')+(n%60?n%60+' мин':'')}}
  r.br=/грудк/i.test(j?JSON.stringify(j.recipeInstructions||''):[...d.querySelectorAll('[itemprop="recipeInstructions"]')].map(e=>e.textContent).join(' '));/* состав иногда пишет просто "курица" */
  const L=j?j.recipeIngredient:[...d.querySelectorAll('[itemprop="recipeIngredient"]')].map(e=>e.getAttribute('content')||e.textContent);
  r.full=L.map(podT).filter(Boolean).slice(0,30);if(r.full.length)r.ing=r.full.map(podIng);
  const im=og&&podU(c.s,og.getAttribute('content'))||j&&[].concat(j.image||[])[0];if(im&&/^https:/.test(im))r.i=im;return r}

/* ---------- загрузка ---------- */
let podBusy=false,podErr=0,podSeq=0;const podWait={},podPool={};
window.onWeb=(id,h)=>{const f=podWait[id];if(f){delete podWait[id];f(h)}};
const podGet=u=>new Promise((ok,no)=>{const id=++podSeq,t=setTimeout(()=>{delete podWait[id];no(Error('time'))},40000);podWait[id]=h=>{clearTimeout(t);h?ok(h):no(Error('net'))};N.web(id,u)});
const podSites=m=>['menu','povar','food'].filter(s=>SITE[s].l[m]);
/* Берёт список сайта, отсеивает лишнее, открывает лучшие рецепты по одному и проверяет полный состав */
async function podPick(m,s,used){
  const day=Math.round(dt(today()).getTime()/864e5),A=SITE[s].l[m],k=m+s;let P=podPool[k];
  if(!P){const n=day+m,u=A[n%A.length],pg=1+Math.floor(n/A.length)%3;let L=podList(s,await podGet(SITE[s].o+SITE[s].pg(u,pg)));if(!L.length)throw Error('empty');
    P=podPool[k]=L.map(c=>(c.r=podScore(c,m)+Math.random()*4,c)).sort((a,b)=>b.r-a.r)}
  for(let i=0;i<9;i++){const x=P.findIndex(c=>podOk(c,m)&&!used.has(c.u));if(x<0)break;
    const c=P.splice(x,1)[0],r=podFull(c,await podGet(c.u));
    if(r.k&&r.i&&r.ing&&r.ing.length&&podOk(r,m)&&podScore(r,m)>(m?1:0))return{m,s,n:r.n,u:r.u,i:r.i,t:r.t||'',k:r.k,p:r.p,f:r.f,c:r.c,ing:r.full}}
  delete podPool[k];return null}
async function podOne(m,skip){
  const day=Math.round(dt(today()).getTime()/864e5),A=podSites(m),used=new Set((S.podSeen||[]).concat(skip||[])),o=(day+m)%A.length;let bad=0;
  for(let i=0;i<A.length;i++){try{const r=await podPick(m,A[(o+i)%A.length],used);if(r)return r}catch(e){bad++}}
  if(bad===A.length)throw Error('net');return null}
const podSeen=r=>{S.podSeen=(S.podSeen||[]).filter(u=>u!==r.u).concat(r.u).slice(-90)};
async function podLoad(force){
  if(!N||!N.web||!S.p||podBusy)return;const T=today(),have=S.pod&&S.pod.d===T?S.pod.L:[];
  if(have.length===3||!force&&Date.now()-podErr<6e5)return;
  podBusy=true;podErr=0;podShow();const L=have.slice();
  for(const m of[0,1,2]){if(L.some(x=>x.m===m))continue;try{const r=await podOne(m,L.map(x=>x.u));if(r){L.push(r);L.sort((a,b)=>a.m-b.m);podSeen(r);S.pod={d:T,L:L.slice()};save();podShow()}else podErr=Date.now()}catch(e){podErr=Date.now()}}
  podBusy=false;podShow()}
async function podSwap(m,no){
  if(podBusy||!S.pod)return;const o=S.pod.L.find(x=>x.m===m);if(!o)return;if(no){S.podNo=(S.podNo||[]).concat(o.u).slice(-300);save()}
  podBusy=true;st={t:'pod',m,w:1};podSheet(m);let r=null,e=0;try{r=await podOne(m,S.pod.L.map(x=>x.u))}catch(x){e=1}podBusy=false;
  if(r){podSeen(r);S.pod.L=S.pod.L.map(x=>x.m===m?r:x);save()}else toast(e?'Сайты не ответили. Проверьте интернет':'Больше ничего подходящего сегодня не нашлось');
  if(st.t==='pod'&&st.m===m){st.w=0;podSheet(m)}podShow()}

/* ---------- вид ---------- */
const podImg=(x,c)=>`<span class="ph ${c||''}">${ic('day')}${x?`<img src="${esc(x.i)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">`:''}</span>`;
const podIn=()=>{const L=S.pod&&S.pod.d===today()?S.pod.L:[];
  if(!L.length&&!podBusy)return`<p class="mut" style="margin-top:8px">${N&&N.web?'Сайты с рецептами не ответили. Нужен интернет.':'Подборка появится в телефоне.'}</p><button class="btn alt" style="margin-top:12px;background:var(--bg)" data-a="podgo">Повторить</button>`;
  return`<div class="pods">${[0,1,2].map(m=>{const x=L.find(y=>y.m===m);if(!x&&!podBusy)return'';return x?`<button data-a="pod" data-i="${m}">${podImg(x)}<span class="mut">${MEALS[m]}</span><b>${esc(x.n)}</b><span class="mut num">${fmt(x.k)} ккал в 100 г</span></button>`:`<div>${podImg(null,'ld')}<span class="mut">${MEALS[m]}</span><b>Ищу...</b></div>`}).join('')}</div>${L.length<3&&!podBusy?'<button class="btn txt" data-a="podgo">Найти остальные</button>':''}`};
const podCard=()=>cur===today()?`<section class="card"><div class="row sp"><h2>Идеи на сегодня</h2><button class="mut" style="padding:0 0 0 12px" data-a="noeat">Что не ем</button></div><div id="pod">${podIn()}</div></section>`:'';
function podShow(){const e=$('#pod');if(e){const o=e.querySelector('.pods'),x=o?o.scrollLeft:0;e.innerHTML=podIn();const n=e.querySelector('.pods');if(n)n.scrollLeft=x}}
function podSheet(m){const x=S.pod&&S.pod.L.find(y=>y.m===m);if(!x)return close();const w=st.t==='pod'&&st.w;st={t:'pod',m,w};
  if(w)return sheet(head(MEALS[m])+`${podImg(null,'big ld')}<p style="margin:18px 0 30px;font-size:18px">Ищу другое блюдо...</p>`);
  sheet(head(esc(x.n))+`${podImg(x,'big')}<p class="num" style="margin-top:14px"><b>${fmt(x.k)} ккал</b> в 100 г${x.t?`, готовить ${esc(x.t)}`:''}</p>${x.p||x.f||x.c?`<p class="mut num">Белки ${f1(x.p)}, жиры ${f1(x.f)}, углеводы ${f1(x.c)} г</p>`:''}<button class="btn" style="margin-top:14px" data-a="podopen" data-i="${m}">Рецепт на ${SITE[x.s].n}</button><div class="row" style="gap:8px;margin-top:8px"><button class="btn alt" style="padding:0 8px" data-a="podeat" data-i="${m}">Съел</button><button class="btn alt" style="padding:0 8px" data-a="podnext" data-i="${m}">Другое</button></div><button class="btn txt" data-a="podno" data-i="${m}">Не моё, больше не показывать</button><h2 style="margin:10px 0 4px">Продукты</h2>${x.ing.map(i=>`<p style="padding:4px 0">${esc(i)}</p>`).join('')}`)}
function noEat(){st={t:'noeat'};sheet(head('Что я не ем')+`<p class="mut" style="margin:6px 0 12px">Отмеченное в подборку не попадёт.</p><div class="chips">${NE.map((x,i)=>`<button data-a="ne" data-i="${i}" class="${(S.eat||[]).includes(x[0])?'':'on'}">${x[0]}</button>`).join('')}</div><label>Ещё, через запятую<input id="ne" maxlength="300" value="${esc(S.noEat||'')}" placeholder="например: оливки, имбирь"></label><button class="btn" style="margin-top:14px" data-a="nesave">Сохранить</button>`)}
