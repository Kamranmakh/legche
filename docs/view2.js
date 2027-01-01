'use strict';
/* Убирает с экранов всё, что записывает */
const HIDE='plus shot noeat addw water trgo trlog trswap trdays fat gowo ex steps band podeat podnext podno podgo scaleon btset wyes wno trfeel own setup'.split(' '),LOCK='edit editw delex food tralt'.split(' ');
const OPEN=new Set('bg close tab cal mon goday dash stepinfo trplan trex trprog trsel rng morew pod podtab podopen trfit fit fitgo meal wo vsync vlink vsave voff voffq'.split(' '));
function tidy(){
  for(const r of[$('#m'),$('#ov'),$('#nav')]){
    r.querySelectorAll('.go[data-a="trgo"]').forEach(e=>{e.dataset.a='trplan';const t=e.querySelector('.pill');if(t&&t.firstChild)t.firstChild.textContent='План '});
    r.querySelectorAll('[data-a]').forEach(e=>{const a=e.dataset.a;
      if(a==='food'&&!e.classList.contains('rnd')&&!e.classList.contains('btn')){const m=e.querySelector('.mut');if(m)m.textContent='Не записано';e.removeAttribute('data-a')}
      else if(LOCK.includes(a)&&a!=='food'){if(a==='tralt'&&!e.classList.contains('on'))e.remove();else e.removeAttribute('data-a')}
      else if(!OPEN.has(a))e.remove()});
    const q=r.querySelector('#trm');if(q)q.closest('label').remove();const l=r.querySelector('#lsc');if(l)l.remove();
    r.querySelectorAll('.card').forEach(e=>{const h=e.querySelector('h2');if(h&&h.textContent==='Жир и мышцы'&&/Нужны талия/.test(e.textContent))e.remove()});const b=r.querySelector('#bst');if(b&&b.parentNode.innerHTML.includes('Этот телефон'))b.parentNode.innerHTML=b.parentNode.innerHTML.replace('Этот телефон','Oppo');const d=r.querySelector('#pod');if(d&&!podToday().length)d.closest('.card').remove();
  }
}
const vErr=()=>({net:'Нет связи. Показаны последние загруженные записи.',bad:'Таблица не отвечает как надо. Проверьте ссылку.',empty:'В таблице пока нет записей с Oppo.'})[VIEW.err]||'';
const vWhen=()=>VIEW.busy?'Обновляю...':vErr()||(VIEW.at?'Oppo сохранил: '+when(VIEW.at):VIEW.ok?'Обновлено '+when(VIEW.ok):'');
const draw0=render;
render=keep=>{
  if(S.p){draw0(keep);if(tab==='home'||tab==='day'){const h=$('#m .week');if(h)h.insertAdjacentHTML('afterend',`<p class="mut num vw">${vWhen()}</p>`)}}
  else{document.documentElement.className='dark a0';$('#nav').style.display='none';
    $('#m').innerHTML=VIEW.link?`<div class="vh"><h1>Легче</h1><p>${VIEW.busy?'Загружаю записи с Oppo...':vErr()||'Записей пока нет.'}</p>${VIEW.busy?'':'<button class="btn" data-a="vsync">Повторить</button><button class="btn txt" data-a="vlink">Вставить другую ссылку</button>'}</div>`
      :'<div class="vh"><h1>Легче</h1><p>Здесь видно всё, что записано на Oppo: еда, вода, вес, шаги и тренировки.</p><button class="btn" data-a="vlink">Вставить личную ссылку</button></div>'}
  tidy()};
vMe=()=>{const t=plan();return`<div class="head"><h1>Профиль</h1></div><section class="card"><h2>${S.name?esc(S.name):'Просмотр'}</h2><p class="mut num" style="margin:4px 0 14px">${vWhen()}</p><button class="btn" data-a="vsync">Обновить</button></section>
  <section class="card num"><h2 style="margin-bottom:6px">Цели</h2>${[['Еда',fmt(t.k)+' ккал'],['Вода',fmt(t.water)+' мл'],['Шаги',fmt(S.stepGoal)],['Сжечь',fmt(burnGoal())+' ккал'],['Вес',f1(S.p.goal)+' кг']].map(x=>`<div class="li"><span>${x[0]}</span><b>${x[1]}</b></div>`).join('')}</section>
  <section class="card"><p class="mut">Записывайте на Oppo, здесь всё появится само. iPhone ничего не меняет.</p><button class="btn txt" data-a="vlink">Вставить другую ссылку</button><button class="btn txt" data-a="voffq">Убрать записи с этого iPhone</button></section>`};
/* берём свежую копию в S и перерисовываем, если ничего не открыто */
function vTake(){let o=null;try{o=JSON.parse(VIEW.data)}catch(e){}if(o&&o.p){delete o.cp;S=Object.assign(fresh(),o);migrate();ST=null}if(!$('#ov').innerHTML)render()}
async function vSync(hand){if(!VIEW.link||VIEW.busy)return;const p=VIEW.sync();if(!$('#ov').innerHTML)render();await p;vTake();if(hand)toast(vErr()||'Обновлено')}
Object.assign(A,{vsync:()=>vSync(true),
  vlink:()=>{st={t:'vl'};sheet(head('Личная ссылка')+'<p class="mut" style="margin:8px 0">Та же ссылка на таблицу, что в "Легче" на Oppo. Она откроет ваши записи, никому её не показывайте.</p><label>Ссылка<input id="vl" type="password" autocomplete="off" placeholder="https://script.google.com/..."></label><button class="btn" style="margin-top:14px" data-a="vsave">Открыть записи</button>')},
  vsave:()=>{if(!VIEW.set($('#vl').value.trim()))return toast('Ссылка не та. Она начинается с script.google.com, а в конце есть ?k=');S=fresh();tab='home';close();render(false);vSync()},
  voffq:()=>{st={t:'vq'};sheet(head('Убрать записи?')+'<p style="margin:12px 0 18px">С iPhone всё сотрётся. На Oppo и в таблице записи останутся.</p><button class="btn" data-a="voff">Убрать</button>')},
  voff:()=>{VIEW.off();S=fresh();tab='home';close();render(false)}});
new MutationObserver(tidy).observe($('#ov'),{childList:true,subtree:true});
window.refresh=()=>{if(!$('#ov').innerHTML)render()};window.onShow=()=>{};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-VIEW.ok>60000)vSync()});
setInterval(()=>{if(!document.hidden)vSync()},300000);
render(false);vSync();
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
