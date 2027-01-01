/* Подборка дня: по 3 блюда на завтрак, обед и ужин с открытых сайтов рецептов. Телефон сам берёт страницы, здесь они разбираются и проверяются по вкусу. Полный рецепт открывается на сайте. */
const SITE={
 menu:{n:'1000.menu',o:'https://1000.menu',l:{0:['/catalog/yaichnica','/catalog/pp-zavtrak'],1:['/catalog/vtorye-bluda-iz-kuricy','/catalog/kurica-s-kartoshkoi','/catalog/pp-obed','/catalog/kurica-na-skovorode','/catalog/plov','/catalog/pp-sup'],2:['/catalog/ujin-iz-kuricy','/catalog/kurinye-bedryshki-v-duxovke','/catalog/krylyshki-v-duxovke','/catalog/kurica-v-kefire','/catalog/kurica-s-gribami','/catalog/lyogkii-ujin']},pg:(u,p)=>p>1?u+'/'+p:u},
 povar:{n:'povar.ru',o:'https://povar.ru',l:{0:['/list/yaichnica/','/list/grenki/'],1:['/list/kurica/','/list/goryachie_bliuda/','/list/plov/'],2:['/list/kurica/','/list/shaurma/']},pg:(u,p)=>p>1?u+p+'/':u},
 food:{n:'food.ru',o:'https://food.ru',l:{1:['/recipes/vtorye-bliuda/bliuda-iz-kuricy','/recipes/vtorye-bliuda/plov','/recipes/pervye-bliuda/soljanka'],2:['/recipes/vtorye-bliuda/kurica-v-duhovke','/recipes/vtorye-bliuda/shashlyk-iz-kuricy','/recipes/salaty/salaty-s-kuricei']},pg:(u,p)=>p>1?u+'?page='+p:u}};
/* Что не предлагать. Начало слова, регистр не важен */
const NE=[['Куриная грудка','грудк|(?:курин|кур|птиц|цыпл)[а-я]* филе(?! бед)|филе (?:кур|птиц|цыпл|груд)'],['Баранина','баран|ягн'],['Свинина','свин|бекон|прошутто|рульк|сало|шпик|грудинк|карбонад'],['Печень и субпродукты','печен[ьи](?![а-я])|печён[кс]|печенк|сердечк|желудк|язык|почк|ливер'],['Индейка и утка','индей|индюш|утк|утин|гус[ьия]|крол|перепел'],['Рыба, кроме сельди','рыб|лосос|сёмг|семг|форел|скумбр|тунец|тунц|минта|треск|хек|судак|сазан|карп|горбуш|кет[аыу](?![а-я])|тилапи|камбал|шпрот|сардин|анчоус|икр'],['Морепродукты','кревет|кальмар|краб|мидии|мидий|осьмин|морепрод'],['Гречка','греч[а-я]*(?<!греческ[а-я]*)'],['Овсянка','овсян|геркулес'],['Булгур, перловка, киноа','булгур|перлов|кускус|кус-кус|киноа|полб|пшён|пшен[а-я]|манк|манн'],['Капуста, кроме квашеной','капуст(?!а квашен|ы квашен)|брокколи|кольраби'],['Тыква и кабачки','тыкв|кабач|цукини|патиссон'],['Редька и экзотика','редьк|дайкон|авокадо|спарж|артишок|тофу|кокос|руккол|шпинат|сельдер|каперс|лемонграсс|нори|кимчи|трюфел'],['Кукуруза','кукуруз'],['Хурма, груша, дыня','хурм|груш|дын'],['Сухофрукты','изюм|кураг|чернослив|фини[к]|сухофрукт|клюкв'],['Шоколад','шоколад|какао'],['Дорогие сыры','брынз|фет[аыу](?![а-я])|моцарел|пармез|камамбер|бри(?![а-я])|дорблю|горгонз|маскарпон|рикотт|творожный сыр|буррат'],['Алкоголь','вино(?![а-я])|вина(?![а-я])|пиво|коньяк|водк|ром(?![а-я])|херес|саке|мирин']];
const NODISH=/(?<![а-яё])(десерт|торт|напит|чай|какао|соус |смузи|маринад|заготов|на зиму|печень[ея]|пирог|пирож|кекс|маффин|вафл|блин|олад|сырник|паштет|бульон|пельмен|вареник|голубц|долм|холодец|студень|заливн|фаршированн|перец фарш|суп[а-я]* с лапш|лапша куриная|котлет|фрикад|тефтел|пюре для|для детей|прикорм|желе|варенье|творог|запеканка творож|сэндвич|лазан|тесто(?!м)|фарш для|лапша для|как |л[еэ]п[её]шк|конфет|бисквит|безе|кулич|пасха|пряник|канапе|тартал|мусс|макарун|макаронс|вариант|коктейл)/i;
const podWords=()=>(S.noEat||'').split(/[,;\n]/).map(x=>x.trim().toLowerCase()).filter(x=>x.length>2).map(x=>(x.length>4?x.slice(0,-1):x).replace(/[^а-яёa-z0-9 -]/g,''));
let podRe=null,podKey='';
const podBad=t=>{const k=(S.noEat||'')+'|'+(S.eat||[]).join();if(!podRe||k!==podKey){podKey=k;podRe=new RegExp('(?<![а-яё])(?:'+NE.filter(x=>!(S.eat||[]).includes(x[0])).map(x=>x[1]).concat(podWords()).filter(Boolean).join('|')+')','i')}return podRe.test(t.replace(/Ё/g,'Е'))};
const podAny=(t,r)=>new RegExp('(?<![а-яё])(?:'+r+')','i').test(t);
function podScore(c,m){
  const t=(c.n+' '+(c.ing||[]).join(', ')).toLowerCase(),n=c.n.toLowerCase();let s=0;
  if(m===0){if(podAny(n,'яичниц|глазун|болтун|скрэмбл|гренк|яйц'))s+=4;if(podAny(n,'омлет'))s-=4}
  else{if(podAny(t,'бедр|бёдр|крыл|голен|окороч'))s+=5;else if(podAny(t,'кур'))s+=3;if(podAny(t,'говя'))s+=1;if(podAny(n,'плов|лаваш|шаурм|донер|шашлык|цезарь|солянк|чечев|фасол|картош|картоф'))s+=2}
  if(podAny(t,'фарш'))s-=3;if(podAny(t,'макарон|спагет|паст[аыу](?! томат)'))s-=3;if(podAny(n,'солянк'))s+=4;if(podAny(t.replace(/(сол[её]н|марин)[а-я]* огур[а-я]*|огур[а-я]* (сол[её]н|марин)/g,''),'огур'))s-=1;if(podAny(t,'гриб|шампин'))s-=1;if(podAny(t,'сливк'))s-=1;
  if(/ПП|диет|легк|лёгк/i.test(c.n))s+=1;if(c.k)s+=c.k<140?2:c.k<180?1:0;if(c.ing&&c.ing.length>11)s-=(c.ing.length-11)*.7;return s}
const podOk=(c,m)=>{const t=c.n+', '+(c.ing||[]).join(', ');
  if(!c.n||c.n.length>90||NODISH.test(c.n)||podBad(t)||(S.podNo||[]).includes(c.u)||c.br&&!(S.eat||[]).includes('Куриная грудка'))return false;
  if(c.k&&(c.k<35||c.k>(m===0?240:c.h?290:215)))return false;
  if(c.ing&&c.ing.length){if(m===0&&!podAny(t,'яйц|яичн'))return false;if(m&&!podAny(t,'кур|бедр|бёдр|крыл|говя|фасол|чечев|сельд|сосис|колбас|яйц'))return false}
  return true};
const podN=s=>{const m=String(s||'').replace(',','.').match(/\d+(\.\d+)?/);return m?+m[0]:0},podT=s=>String(s||'').replace(/\s+/g,' ').trim();
const podU=(s,h)=>{try{const u=new URL(h,SITE[s].o+'/');return u.protocol==='https:'?u.href:''}catch(e){return''}};
const podIng=s=>podT(s).replace(/\s+[-–]?\s*(\d|по вкусу).*$/,'').replace(/ -$/,'');
const podClean=s=>{let t=podT(s).replace(/^(ПП|Cалат)\s+/,x=>x[0]==='П'?'':'Салат ');for(let i=0;i<3;i++)t=t.replace(/\s+(?:на\s+)?ПП(?:\s+(?:на\s+)?(?:обед|ужин|завтрак))?$|\s+л[её]гкий ужин$|\s+(?:на|к|в)\s+(?:нов\S+\s+)?(?:\d{4}\s+)?год(?:у|\s.*)?$|\s+на\s+(?:завтрак|обед|ужин|второе|праздник|праздничный стол|новогодний стол)$|\s+20\d\d$/i,'');return t.replace(/^./,c=>c.toUpperCase())};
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

/* ---------- праздники и сезон, Узбекистан ---------- */
const UZB=['/catalog/uzbekskaya-kuxnya','/catalog/shashljki'],FEST={menu:['/catalog/prazdnichnji-stol','/catalog/prazdnichnje-salatj'],povar:['/list/na_prazdnichnyj_stol/','/list/prazdnichnyj_obed/'],food:['/recipes/prazdniki/prazdnichnye-gorjachie-bliuda','/recipes/prazdnichnye-salaty']},
 NATI={menu:UZB,povar:['/list/plov/','/list/na_prazdnichnyj_stol/'],food:['/recipes/vtorye-bliuda/plov','/recipes/vtorye-bliuda/shashlyk-iz-kuricy']};
/* с какого дня, по какой, главные дни, подпись, разделы сайтов */
const HOL=[['12-27','12-31',['12-31'],'Новый год',{menu:['/catalog/novogodnie-salatj-i-zakuski','/catalog/prazdnichnji-stol'],povar:['/list/new_year/'],food:['/recipes/novyi-god/gorjachie-bliuda-na-novyi-god','/recipes/novyi-god']}],['01-01','01-02',['01-01'],'Новый год',{menu:['/catalog/novogodnie-salatj-i-zakuski'],povar:['/list/new_year/'],food:['/recipes/novyi-god/gorjachie-bliuda-na-novyi-god']}],
 ['01-14','01-14',[],'День защитников',FEST],['03-07','03-08',['03-08'],'8 марта',{menu:FEST.menu,povar:['/list/8_marta/'],food:['/recipes/prazdniki/vosmoe-marta']}],['03-19','03-22',['03-21'],'Навруз',NATI],['05-09','05-09',[],'9 мая',FEST],['08-31','09-01',['09-01'],'День независимости',NATI],['10-01','10-01',[],'День учителя',FEST],['12-08','12-08',[],'День Конституции',FEST]];
let islF=null;const isl=k=>{try{islF=islF||new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{month:'numeric',day:'numeric'});const p={};islF.formatToParts(dt(k)).forEach(x=>p[x.type]=+x.value);return p.month<=12&&p.day<=30?p.month*100+p.day:0}catch(e){return 0}};
/* Хайиты считаются по лунному календарю. Точный день объявляют накануне, поэтому берём с запасом в день */
function podHol(k){const a=isl(k),b=isl(shift(k,1)),q=k.slice(5);
  if(b===1001||a>=1001&&a<=1003)return{n:'Рамазан хайит',l:NATI,top:a===1001};if(b===1210||a>=1210&&a<=1212)return{n:'Курбан хайит',l:NATI,top:a===1210};
  const h=HOL.find(x=>q>=x[0]&&q<=x[1]);return h?{n:h[3],l:h[4],top:h[2].includes(q)}:null}
const podFest=(k,m,j)=>{const h=m?podHol(k):null;return h&&(j===0||h.top&&(m===2||j===1))?h:null};
/* Что дешёвое и свежее на базаре по месяцам: начало слова и подпись */
const SEA=[[[12,1,2],[['св[её]кл','свёкла'],['квашен','квашеная капуста'],['сол[её]н[а-я]* огур|огур[а-я]* сол','соленья'],['апельс|мандар','цитрусы'],['фасол','фасоль'],['чечев','чечевица'],['маш(?![а-я])','маш'],['яблок','яблоки'],['картоф|картош','картошка']],'баклаж|помидоры черри|черри|клубник|малин|свеж[а-я]* огур|виноград|кишмиш|молод[а-я]* картоф'],
 [[3,4],[['зел[её]н[а-я]* лук|лук[а-я]* зел','зелёный лук'],['редис','редис'],['щавел','щавель'],['укроп|петруш|кинз|зелень','свежая зелень']],'баклаж|клубник|малин|виноград|кишмиш'],
 [[5,6],[['молод[а-я]* картоф','молодая картошка'],['редис','редис'],['огур','огурцы'],['помидор|томат','помидоры'],['укроп|петруш|кинз|зелень','свежая зелень']],'квашен'],
 [[7,8,9],[['баклаж','баклажаны'],['болгарск|сладк[а-я]* перец|перец[а-я]* сладк','болгарский перец'],['помидор|томат','помидоры'],['виноград|кишмиш','виноград']],'квашен'],
 [[10,11],[['св[её]кл','свёкла'],['яблок','яблоки'],['айв','айва'],['болгарск','болгарский перец'],['фасол','фасоль'],['морков','морковь'],['картоф|картош','картошка']],'клубник|малин|черри']];
const podSea=(t,k)=>{const s=SEA.find(x=>x[0].includes(+k.slice(5,7))),a=s[1].find(x=>podAny(t,x[0]));return{t:a?a[1]:'',r:(a?2:0)-(podAny(t,s[2])?3:0)+(+k.slice(5,7)>4&&+k.slice(5,7)<10?(podAny(t,'окрошк|чалоп')?2:0):(podAny(t,'окрошк')?-6:podAny(t,'суп|солянк|шурп|тушен|тушён')?1:0))}};

/* ---------- запас блюд ---------- */
/* ST хранится отдельно от дневника: его пополняет и приложение, и телефон сам, когда приложение закрыто */
const PDAYS=4,PSPARE=3;let ST=null,podBusy=false,podErr=0,podSeq=0,podHalt=false;const podWait={};let podPool={};
const stGet=()=>{if(!ST){try{ST=JSON.parse(N&&N.podStore&&N.podStore()||'null')}catch(e){}if(!ST||!ST.days||!ST.spare)ST={days:{},seen:[],spare:{0:[],1:[],2:[]}};if(S.pod){if(S.pod.L&&S.pod.L.length)ST.days[shift(today(),-1)]=S.pod.L.map(x=>(x.id==null&&(x.id=x.m*10),x));ST.seen=ST.seen.concat(S.podSeen||[]);delete S.pod;delete S.podSeen}}return ST};
const stPut=()=>{const T=today(),d=Object.keys(ST.days).sort();d.filter(k=>k<T).slice(0,-1).forEach(k=>delete ST.days[k]);ST.seen=[...new Set(ST.seen)].slice(-400);if(N&&N.setPodStore)N.setPodStore(JSON.stringify(ST))};
window.onWeb=(id,h)=>{const f=podWait[id];if(f){delete podWait[id];f(h)}};
const podGet=u=>new Promise((ok,no)=>{const id=++podSeq,t=setTimeout(()=>{delete podWait[id];no(Error('time'))},40000);podWait[id]=h=>{clearTimeout(t);h?ok(h):no(Error('net'))};N.web(id,u)});
const dnum=k=>Math.round(dt(k).getTime()/864e5);
const podKind=n=>{const k=[['w','крыл'],['b','бедр|бёдр|бедер|голен|ножк|окороч'],['p','плов'],['c','суп|солянк|окрошк|шурп|харчо'],['s','салат|цезар|оливье|винегр'],['k','шашлы|шаурм|шаверм|лаваш|донер'],['g','гренк|тост'],['m','омлет|менемен'],['t','шакшук|помидор|томат'],['e','глазун|болтун|скрэмбл'],['y','яичниц']].find(x=>podAny(n,x[1]));return k?k[0]:n};
/* Берёт список сайта, отсеивает лишнее, открывает лучшие рецепты по одному и проверяет полный состав */
async function podPick(k,m,s,lists,j,used,kinds,hol){
  const n=dnum(k)+m+j,u=lists[n%lists.length],pg=1+Math.floor(n/lists.length)%3,key=k+s+u+pg+m;let P=podPool[key];
  const sc=c=>podScore(c,m)+podSea(c.n+', '+(c.ing||[]).join(', '),k).r;
  if(!P){const L=podList(s,await podGet(SITE[s].o+SITE[s].pg(u,pg)));if(!L.length)throw Error('empty');P=podPool[key]=L.map(c=>(c.h=hol?hol.n:'',c.r=sc(c)+Math.random()*4,c)).sort((a,b)=>b.r-a.r)}
  for(let i=0;i<9&&!podHalt;i++){const fit=c=>podOk(c,m)&&!used.has(c.u);let x=P.findIndex(c=>fit(c)&&!kinds.includes(podKind(c.n)));if(x<0)x=P.findIndex(fit);if(x<0)break;
    const c=P.splice(x,1)[0];let r;try{r=podFull(c,await podGet(c.u))}catch(e){if(i>2)throw e;continue}
    if(r.k&&r.i&&r.ing&&r.ing.length&&podOk(r,m)&&podScore(r,m)>(hol?-5:m?1:0))return{m,s,n:r.n,u:r.u,i:r.i,t:r.t||'',k:r.k,p:r.p,f:r.f,c:r.c,ing:r.full,h:r.h||'',z:podSea(r.n+', '+r.full.join(', '),k).t}}
  return null}
const podAll=()=>[].concat(...Object.values(ST.days),...Object.values(ST.spare));
async function podOne(k,m,j,L){
  const used=new Set(ST.seen.concat(podAll().map(x=>x.u),S.podNo||[])),kinds=L.filter(x=>x.m===m).map(x=>podKind(x.n));let bad=0,all=0;
  const go=async(src,hol)=>{const A=['menu','povar','food'].filter(s=>src[s]),o=(dnum(k)+m+j)%A.length;for(let i=0;i<A.length&&!podHalt;i++){all++;const s=A[(o+i)%A.length];try{const r=await podPick(k,m,s,src[s],j,used,kinds,hol);if(r)return r}catch(e){bad++}}return null};
  const hol=podFest(k,m,j);let r=hol?await go(hol.l,hol):null;
  if(!r){const src={};for(const s in SITE)if(SITE[s].l[m])src[s]=SITE[s].l[m];r=await go(src,null)}
  if(!r&&bad===all)throw Error('net');return r}
const podFullDay=k=>(ST.days[k]||[]).length>=9;
/* Сегодняшние блюда; пока они не готовы - последние готовые */
const podToday=()=>{const s=stGet(),T=today();if(podFullDay(T))return s.days[T];const o=Object.keys(s.days).filter(k=>k<T&&podFullDay(k)).sort().pop();return o?s.days[o]:s.days[T]||[]};
function podTasks(){const A=[],T=today(),f=podNow(),M=[f,(f+1)%3,(f+2)%3];
  for(let d=0;d<PDAYS;d++){const k=shift(T,d),L=ST.days[k]||[];for(const m of M)for(let j=0;j<3;j++)if(!L.some(x=>x.id===m*10+j))A.push([k,m,j]);
    if(d===0)for(const m of M)for(let j=(ST.spare[m]||[]).length;j<PSPARE;j++)A.push([T,m,j,1])}
  return A}
async function podLoad(force){
  if(!N||!N.web||!S.p)return;if(podBusy){podHalt=false;return}stGet();const A=podTasks();if(!A.length||!force&&Date.now()-podErr<6e5)return;
  podBusy=true;podHalt=false;podErr=0;podPool={};podShow();let net=0;
  for(const[k,m,j,sp]of A){if(podHalt||net>1)break;
    try{const L=sp?ST.spare[m]:ST.days[k]||[],r=await podOne(k,m,sp?j+5:j,L);if(podHalt)break;net=0;if(!r)continue;
      if(sp){r.h='';ST.spare[m].push(r)}else{r.id=m*10+j;(ST.days[k]=(ST.days[k]||[]).filter(x=>x.id!==r.id)).push(r);ST.days[k].sort((a,b)=>a.id-b.id)}
      ST.seen.push(r.u);stPut();if(N.podImg)N.podImg(r.i);if(k===today())podShow()}catch(e){net++;podErr=Date.now()}}
  podBusy=false;podPool={};podShow()}
const podStop=()=>{podHalt=true};
/* Замена берётся из запаса сразу, запас потом пополняется сам */
async function podSwap(id,no){
  if(!N||!N.web)return toast('Работает в телефоне');const L=podToday(),i=L.findIndex(x=>x.id===id),o=L[i];if(!o)return;
  if(no){S.podNo=(S.podNo||[]).concat(o.u).slice(-300);save()}
  const sp=(ST.spare[o.m]||[]).filter(x=>podOk({n:x.n,u:x.u,k:x.k,ing:x.ing.map(podIng)},o.m)),r=sp.shift();
  if(!r){toast(podBusy?'Запас пополняется, попробуйте через минуту':'Запас кончился, ищу новые блюда');if(no){L.splice(i,1);stPut();close();podShow()}return podLoad(true)}
  ST.spare[o.m]=sp;r.id=id;L[i]=r;stPut();st={t:'pod',id};podSheet(id);podShow();podLoad(true)}
/* Поменялся список "не ем": лишнее убираем из всех дней и запаса */
function podClear(){stGet();const g=(x)=>podOk({n:x.n,u:x.u,k:x.k,h:x.h,ing:x.ing.map(podIng)},x.m);for(const k in ST.days)ST.days[k]=ST.days[k].filter(g);for(const m in ST.spare)ST.spare[m]=ST.spare[m].filter(g);
  stPut()}
const podNow=()=>{const h=new Date().getHours();return h<11?0:h<16?1:2};

/* ---------- вид ---------- */
const podImg=(x,c)=>`<span class="ph ${c||''}">${ic('day')}${x&&x.i?`<img src="${esc(x.i)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">`:''}${x&&(x.h||x.z)?`<span class="tag">${x.h?esc(x.h):'Сезон: '+esc(x.z)}</span>`:''}</span>`;
let podTab=null;
const podIn=()=>{const A=podToday(),m=podTab==null?podNow():podTab,L=A.filter(x=>x.m===m);
  return`<div class="chips one" style="margin-top:12px">${[0,1,2].map(i=>`<button data-a="podtab" data-i="${i}" class="${i===m?'on':''}">${MEALS[i]}</button>`).join('')}</div>`+(!L.length&&!podBusy?`<p class="mut" style="margin-top:12px">${N&&N.web?'Сайты с рецептами не ответили. Нужен интернет.':'Подборка появится в телефоне.'}</p><button class="btn alt" style="margin-top:12px;background:var(--bg)" data-a="podgo">Повторить</button>`:
  `<div class="pods">${[0,1,2].map(j=>{const x=L.find(y=>y.id===m*10+j);if(!x&&!podBusy)return'';return x?`<button data-a="pod" data-i="${x.id}">${podImg(x)}<span class="pt"><b>${esc(x.n)}</b><span class="mut num">${fmt(x.k)} ккал в 100 г${x.t?', '+esc(x.t):''}</span></span></button>`:`<div>${podImg(null,'ld')}<span class="pt"><b>Скоро будет</b></span></div>`}).join('')}</div>${L.length<3&&!podBusy?'<button class="btn txt" data-a="podgo">Найти ещё</button>':''}`)};
const podCard=()=>cur===today()?`<section class="card"><div class="row sp"><h2>Идеи на сегодня</h2><button class="mut" style="padding:0 0 0 12px" data-a="noeat">Что не ем</button></div><div id="pod">${podIn()}</div></section>`:'';
let podHtml='';function podShow(){const e=$('#pod');if(e){const h=podIn();if(h===podHtml&&e.innerHTML)return;podHtml=h;const o=e.querySelector('.pods'),x=o?o.scrollLeft:0;e.innerHTML=h;const n=e.querySelector('.pods');if(n)n.scrollLeft=x}}
function podSheet(id){const x=podToday().find(y=>y.id===id);if(!x)return close();st={t:'pod',id};
  sheet(head(esc(x.n))+`${podImg(x,'lg')}<p class="num" style="margin-top:14px"><b>${fmt(x.k)} ккал</b> в 100 г${x.t?`, готовить ${esc(x.t)}`:''}</p>${x.p||x.f||x.c?`<p class="mut num">Белки ${f1(x.p)}, жиры ${f1(x.f)}, углеводы ${f1(x.c)} г</p>`:''}<button class="btn" style="margin-top:14px" data-a="podopen" data-i="${id}">Рецепт на ${SITE[x.s].n}</button><div class="row" style="gap:8px;margin-top:8px"><button class="btn alt" style="padding:0 8px" data-a="podeat" data-i="${id}">Съел</button><button class="btn alt" style="padding:0 8px" data-a="podnext" data-i="${id}">Другое</button></div><button class="btn txt" data-a="podno" data-i="${id}">Не моё, больше не показывать</button><h2 style="margin:10px 0 4px">Продукты</h2>${x.ing.map(i=>`<p style="padding:4px 0">${esc(i)}</p>`).join('')}`)}
function noEat(){st={t:'noeat'};sheet(head('Что я не ем')+`<p class="mut" style="margin:6px 0 12px">Отмеченное в подборку не попадёт.</p><div class="chips">${NE.map((x,i)=>`<button data-a="ne" data-i="${i}" class="${(S.eat||[]).includes(x[0])?'':'on'}">${x[0]}</button>`).join('')}</div><label>Ещё, через запятую<input id="ne" maxlength="300" value="${esc(S.noEat||'')}" placeholder="например: оливки, имбирь"></label><button class="btn" style="margin-top:14px" data-a="nesave">Сохранить</button>`)}
