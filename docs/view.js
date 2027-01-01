'use strict';
/* iPhone только показывает: читает копию из личной таблицы, ничего в неё не пишет */
{
const g=k=>{try{return localStorage.getItem(k)||''}catch(e){return''}},p=(k,v)=>{try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch(e){}};
const RE=/https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec\?k=[A-Za-z0-9]{8,64}/;
const V=window.VIEW={link:g('l-link'),data:g('l-data'),band:g('l-band'),at:+g('l-at')||0,ok:+g('l-ok')||0,err:'',busy:false};
const js=(s,d)=>{try{return JSON.parse(s)||d}catch(e){return d}},cp=()=>(js(V.data,{}).cp||{});
const ask=async q=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),30000);try{const r=await fetch(V.link+q+'&t='+Date.now(),{signal:c.signal,cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer'});return await r.text()}finally{clearTimeout(t)}};
V.sync=async()=>{
  if(!V.link||V.busy)return V.err;V.busy=true;
  try{const l=V.link,T=await Promise.all([ask('&a=load'),ask(''),ask('&a=info')]);if(l!==V.link)return V.err;
    const a=js(T[0],null),b=js(T[1],null),i=js(T[2],null);
    if(!a||!a.ok||!b||!b.ok)V.err='bad';else if(!a.data)V.err='empty';
    else{V.err='';V.data=JSON.stringify(a.data);V.band=T[1];V.at=i&&i.at||0;V.ok=Date.now();p('l-data',V.data);p('l-band',V.band);p('l-at',String(V.at));p('l-ok',String(V.ok))}
  }catch(e){V.err='net'}finally{V.busy=false}
  return V.err};
V.set=s=>{const m=RE.exec(s);if(!m)return false;V.off();V.link=m[0];p('l-link',V.link);return true};
V.off=()=>{V.link=V.data=V.band='';V.at=V.ok=0;V.err='';['l-link','l-data','l-band','l-at','l-ok'].forEach(k=>p(k,''))};
const no=()=>{};
window.App={load:()=>V.data,save:no,bars:no,vib:no,keep:no,setRem:no,stepsOn:no,scaleStart:no,scaleStop:no,bandSync:no,
  hasLink:()=>!!V.link,band:()=>JSON.stringify(js(V.band,{}).days||{}),bandMore:()=>JSON.stringify(js(V.band,{}).more||{}),bandAt:()=>String(js(V.band,{}).at||0),
  steps:()=>JSON.stringify(cp().st||{}),stepState:()=>'on',podStore:()=>JSON.stringify(cp().pod||null),open:u=>{window.open(u,'_blank','noopener')}};
}
