/* Learning log of the January pages (jan.html, jan-pm.html).
   1) JLOG.q()/JLOG.mini(): the two pages note what happens on each question from now on (own key, the progress itself is never touched).
   2) On the home page and on those two pages: what is saved here is sent, silently, to the parent's own Google Apps Script,
      but only where the parent has already connected yoshu5.html. The address and the key are read from there and are not in any file of this site.
   One row per day and subject; a row is sent again only when it has changed. */
(()=>{
const LK='quest-jan-log-v1',SK='jan-send-v1',YK='y5-send-v1';
const get=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}},set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return 1}catch(e){return 0}};
/* ---------- 1) notes from the pages ---------- */
let act=0,last=Date.now(),L=null;
['pointerdown','pointermove','keydown','input','wheel','touchmove'].forEach(n=>addEventListener(n,()=>last=Date.now(),{passive:true,capture:true}));
setInterval(()=>{if(!document.hidden&&Date.now()-last<90000)act++},1000);
const load=()=>{const x=get(LK);L=x&&Array.isArray(x.ev)?x:{t0:Date.now(),ev:[]}};
/* read, change, write: a second tab loses nothing */
const keep=e=>{try{load();const i=L.ev.findIndex(x=>x.id==e.id);if(i<0)L.ev.push(e);else L.ev[i]=e;if(L.ev.length>1500)L.ev=L.ev.slice(-1500);set(LK,L);later()}catch(x){}};
const nid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,5);
/* p 'j'|'p' page, t question id, i variant, c where: n|r station, w1 b1 rv queues */
function q(p,t,i,c){const a0=act,e={id:nid(),p,t,i,c,at:Date.now(),w:[]},put=()=>{e.s=act-a0;keep(e)};
 return{bad(v){e.w.push(v);put()},hint(){e.h=(e.h||0)+1;put()},sol(){if(!e.ok){e.x=1;put()}},ok(){e.ok=1;put()}}}
function mini(p,d,o){keep({id:nid(),p,c:'m',d,at:Date.now(),...JSON.parse(JSON.stringify(o))})}
load();if(!get(LK))set(LK,L);

/* ---------- 2) plain text, one row per day and subject ---------- */
const P2=n=>String(n).padStart(2,'0');
const TF=t=>{const d=new Date(t+324e5);return`${d.getUTCMonth()+1}月${d.getUTCDate()}日 ${d.getUTCHours()}:${P2(d.getUTCMinutes())}`},YF=t=>{const d=new Date(t+324e5);return`${d.getUTCFullYear()}-${P2(d.getUTCMonth()+1)}-${P2(d.getUTCDate())} ${P2(d.getUTCHours())}:${P2(d.getUTCMinutes())}`};
const SS=x=>{x=Math.round(x||0);return x<60?x+'秒':`${Math.floor(x/60)}分${x%60?x%60+'秒':''}`};
const SUB={a:['算数','san'],r:['理科','rik'],s:['社会','sya'],k:['国語','kok']};
const big=t=>t>1e12?t:0;
function rows(){const Q=window.JANQ,J=get('quest-jan-v1'),M=get('quest-janpm-v1'),H=(get('quest-hero-v1')||{}).s||{},lg=get(LK)||{t0:0,ev:[]},out=[];
 for(const d of[1,2,3])for(const b of'arsk'){const S=b=='a'?J:M;if(!S)continue;const r=row(Q,d,b,S,((H[b=='a'?'jan':'janpm']||{}).dex)||{},lg);if(r)out.push(r)}
 return out}
function row(Q,d,b,S,dex,lg){const j=b=='a',D=j?Q.j:Q.p,rec=S.rec||{},sts=D.st.filter(s=>s.d==d&&(j||s.sb==b)),ty=D.ty,o=[],kai=15+d;
 const minis=j?Q.j.mini[d]:sts[0].mini,own=[...new Set((j?Q.j.warm[d]:[]).concat(...sts.map(s=>s.prac.concat(s.adv)),minis))];
 const home=t=>{for(const x of[1,2,3])if(D.st.some(s=>s.d==x&&s.prac.concat(s.adv).includes(t))||(j&&Q.j.warm[x].includes(t)))return x;return 0};
 const mine=e=>e.p==(j?'j':'p')&&(e.c=='m'?(j?e.d==d:e.d==sts[0].id):own.includes(e.t)&&(!j||home(e.t)==d));
 const ev=lg.ev.filter(mine);
 const hs=(j?(d==3?S.mh:(S.mhd||{})[d]):(S.mh||{})[sts[0].id])||[],mn=j?(d==3?S.mn:(S.mnd||{})[d]):(S.mn||{})[sts[0].id];
 if(!own.some(t=>rec[t]&&Object.keys(rec[t]).length)&&!hs.length&&!mn&&!ev.length&&!sts.some(s=>(S.seen||{})[s.id]))return null;
 const V=(t,i)=>{const v=(ty[t]||{v:[]}).v;return v[i]||v[0]||['','']},A=x=>x[2]?x[2][0]:x[1],tm=id=>big(dex[id])?`（${TF(dex[id])}打完）`:'';
 const done=l=>l.every(t=>(rec[t]||{}).ok),times=[];sts.forEach(s=>[s.m,s.m+'k'].forEach(i=>big(dex[i])&&times.push(dex[i])));
 const all=sts.every(s=>done(s.prac)&&done(s.adv))&&hs.length>0;
 o.push(`【四年级1月考试对策】第${d}天　4年下第${kai}回　${SUB[b][0]}「${sts.map(s=>s.t).join('／')}」`);
 o.push(`时间都是日本时间。${TF(lg.t0)}以前做的，页面只存了每题的对错和次数：没有存练习里填错的答案、有没有看提示和解法、每题用时。小测存了最后一次的答案和总用时。\n○没错过　△练习里一次答对、在别处错过　✕练习里第一次没答对　－没做`);
 const bs=(S.bs||{})[d],bid=j?Q.j.days[d-1].boss:'pm-b'+d,br=big((S.br||{})[d]);
 o.push(`进度：${j?`计算热身${(S.w8||{})[d]?'做完':'没做'}；`:''}${sts.map((s,i)=>`${j?`第${i+1}站`:''}练习${s.prac.filter(t=>(rec[t]||{}).ok).length}/${s.prac.length}${done(s.prac)?tm(s.m):''}、等级2 ${s.adv.filter(t=>(rec[t]||{}).ok).length}/${s.adv.length}${done(s.adv)?tm(s.m+'k'):''}`).join('；')}；小测${hs.length?`做了${hs.length}次（${hs.map(h=>`${h.ok}/${minis.length}，${SS(h.sec)}`).join('；')}）`:'没做'}；${j?'':'三科合在一起的'}弱点BOSS${bs?'打完'+tm(bid):'没打完'}${br?`；休息从${TF(br)}开始`:''}`);
 const line=(t,n)=>{const r=rec[t]||{},x=ty[t];if(!x)return'';const tw=r.tw||0,i=r.vn||0;
  const st=r.ok?(r.first?'一次答对':'第一次没答对，后来做对'):Object.keys(r).length?'还没在练习里做对':'没做';
  const more=[tw?`全部加起来错过${tw}次（练习${r.wrong||0}次，其余在${j?'热身、':''}小测、BOSS或错题再练里）`:'',r.rc?`之后在复习里答对${r.rc}次`:''].filter(Boolean).join('，');
  const k=x.k=='w'||x.k=='k'?'（写在纸上，对错是他自己按的）':'';
  return`  ${r.ok&&r.first?tw?'△':'○':r.ok||tw?'✕':'－'} ${n} ${x.n}：${st}${more?'；'+more:''}${k}${tw?`\n     题（${i?'换过数字的':'原题'}）：${V(t,i)[0]}　答案：${A(V(t,i))||'记述题'}`:''}`};
 sts.forEach((s,i)=>{o.push(`■ ${j?`第${i+1}站「${s.t}」`:''}练习`);s.prac.forEach((t,n)=>o.push(line(t,n+1)));o.push('■ '+(j?`第${i+1}站 `:'')+'等级2');s.adv.forEach((t,n)=>o.push(line(t,n+1)))});
 if(j){const w=Q.j.warm[d].filter(t=>(rec[t]||{}).tw);o.push(`■ 计算热身：${w.length?'':(S.w8||{})[d]?'没有错过':'没做'}`);w.forEach(t=>o.push(`  ✕ ${ty[t].n}：错过${rec[t].tw}次${rec[t].rc?`，答对${rec[t].rc}次`:''}　例题：${V(t,0)[0]}　答案：${V(t,0)[1]}`))}
 const only=minis.filter(t=>!sts.some(s=>s.prac.concat(s.adv).includes(t))&&(rec[t]||{}).tw);if(only.length){o.push('■ 练习里没有、只在小测里考的题，错过的');only.forEach(t=>o.push(`  ✕ ${ty[t].n}：在小测、BOSS或错题再练里错过${rec[t].tw}次${rec[t].rc?`，之后在复习里答对${rec[t].rc}次`:''}　例题：${V(t,0)[0]}　答案：${A(V(t,0))}`))}
 const miniT=(r,a,res,or)=>minis.map((t,i)=>{const n=(ty[t]||{v:[]}).v.length||1,x=V(t,r==0?n-1:r%n),k=(ty[t]||{}).k,e=a[i]===''||a[i]==null;
  const you=e?'没填':k=='c'?(x[2]&&or&&or[i]?x[2][or[i][a[i]]]:a[i]):k=='w'?'写在纸上（对错他自己按）':a[i];
  return`  ${res&&res[i]?'○':'✕'} ${i+1} ${(ty[t]||{}).n||t}${res&&res[i]?'':`：他的答案「${you}」，正确「${A(x)}」\n     题：${x[0]}`}`});
 if(mn&&mn.done&&mn.res){o.push(`■ 小测，最后一次（第${(mn.r||0)+1}次）：${mn.ok}/${minis.length}，${SS(mn.sec)}`);o.push(...miniT(mn.r||0,mn.a,mn.res,mn.o))}
 else if(mn&&mn.a){const f=mn.a.filter(x=>x!=='').length;if(f)o.push(`■ 小测正做到一半：填了${f}/${minis.length}题，${SS(mn.sec)}`)}
 /* from now on: every answer */
 const WH={n:'练习',r:'复仇（练习里错过的题）',rv:'错题全部再练'},wh=c=>WH[c]||(c[0]=='w'?`第${c[1]}天热身`:c[0]=='b'?`第${c[1]}天BOSS`:c);
 const ans=(e,v)=>{const x=V(e.t,e.i),k=(ty[e.t]||{}).k;return k=='c'?`「${x[2]?x[2][v]:v}」`:k=='w'?'自己按了❌':k=='k'?`写到${v}个要点`:`「${v}」`};
 const evs=ev.map(e=>{if(e.c=='m')return`  ${TF(e.at)} 小测第${(e.r||0)+1}次 ${e.ok}/${minis.length}，${SS(e.sec)}\n${miniT(e.r||0,e.a,e.res,e.o).join('\n')}`;
  const x=V(e.t,e.i);return`  ${e.ok&&!e.w.length?'○':'✕'} ${TF(e.at)} ${wh(e.c)}｜${ty[e.t].n}：${e.w.length?`错：${e.w.map(v=>ans(e,v)).join('→')}，${e.ok?'后来做对':'没做对就离开了'}`:e.ok?'一次答对':'没答就离开了'}${e.h?`；看了${e.h}条提示`:''}${e.x?'；做对以前看了解法':''}；${SS(e.s)}${e.w.length?`\n     题：${x[0]}　答案：${A(x)||'记述题'}`:''}`});
 const head=o.filter(Boolean).join('\n');let keepN=evs.length,tail='';
 if(evs.length){const mk=n=>`\n■ ${TF(lg.t0)}以后的逐题记录，共${evs.length}条${n<evs.length?`（太长，只放最近${n}条）`:''}\n${evs.slice(evs.length-n).join('\n')}`;tail=mk(keepN);while(keepN>1&&head.length+tail.length>19500)tail=mk(--keepN)}
 const rr={};own.forEach(t=>{if(rec[t])rr[t]=rec[t]});const R={src:j?'jan':'jan-pm',day:d,kai,sub:SUB[b][0],rec:rr,mini:hs,last:mn||null,dex:Object.fromEntries(Object.entries(dex).filter(([k])=>sts.some(s=>k==s.m||k==s.m+'k')||k==bid)),bs:bs||0,br:(S.br||{})[d]||0,t0:lg.t0,ev};
 let raw=JSON.stringify(R);while(raw.length>39000&&R.ev.length){R.ev=R.ev.slice(Math.ceil(R.ev.length/4));R.cut=1;raw=JSON.stringify(R)}
 const sec=hs.reduce((a,h)=>a+(h.sec||0),0)+ev.reduce((a,e)=>a+(e.c=='m'?0:e.s||0),0);
 /* tab 「第40回」: far from the 小5 lessons, whose own 第16〜18回 come later */
 return{n:`40-${SUB[b][1]}_20270100${kai}`,kai:40,sub:SUB[b][0],title:`【4年1月对策】第${d}天 4年下第${kai}回「${sts.map(s=>s.t).join('／')}」`,start:times.length?`${YF(Math.min(...times))} 打完第一关`:'没有存',sec,end:all?'做完':'没做完',quiz:hs.length?`${hs[0].ok}/${minis.length}`:'',txt:head+tail,raw}}

/* ---------- sending ---------- */
const URLOK=/^https:\/\/script\.google\.com\/macros\/s\/[\w-]{20,200}\/exec$/,KEYOK=/^[\w-]{20,80}$/;
const link=()=>{const y=get(YK);return y&&URLOK.test(y.u)&&KEYOK.test(y.k)?y:null};
const hash=s=>{let a=5381,b=52711;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a,33)^c;b=Math.imul(b,31)+c|0}return(a>>>0).toString(36)+(b>>>0).toString(36)};
const st=()=>({to:'',dv:'',sent:{},ok:0,err:'',...get(SK)});
const has=()=>{const a=get('quest-jan-v1'),b=get('quest-janpm-v1'),f=x=>x&&Object.keys(x.rec||{}).length>0;return!!(f(a)||f(b))};
let qp=null;const needQ=()=>window.JANQ?Promise.resolve():qp=qp||new Promise((y,n)=>{const s=document.createElement('script');s.src='jan-q.js';s.onload=y;s.onerror=()=>{qp=null;n(Error('q'))};document.head.appendChild(s)});
function pending(S){return rows().map(r=>{const{n,...x}=r,h=hash(JSON.stringify(x));return{h,x:{id:`${n}_${S.dv}`,e:Date.now(),...x}}}).filter(r=>S.sent[r.x.id]!==r.h)}
function ready(y){const S=st();if(S.to!==y.u+hash(y.k)){S.to=y.u+hash(y.k);S.sent={}}if(!/^\w{2,8}$/.test(S.dv))S.dv=/^\w{2,8}$/.test(y.dv)?y.dv:'j'+Math.random().toString(36).slice(2,7);set(SK,S);return S}
async function post(y,r,o){const c=new AbortController(),t=setTimeout(()=>c.abort(),60000);
 try{const a=await fetch(y.u,{method:'POST',body:JSON.stringify({k:y.k,r}),credentials:'omit',redirect:'follow',referrerPolicy:'no-referrer',signal:c.signal,...o});return await a.json()}finally{clearTimeout(t)}}
let run=0,again=0,tries=0,tl=0,tr=0;
async function sync(){const y=link();if(!y||!has())return paint();if(run){again=1;return}run=1;let err='';
 try{await needQ();const S0=ready(y),all=pending(S0);
  for(let i=0;i<all.length;i+=3){const p=all.slice(i,i+3),a=await post(y,p.map(r=>r.x));if(!a||!a.ok){err=(a&&a.err)||'script';break}
   const S=st(),got=a.got||[];p.forEach(r=>{if(got.includes(r.x.id))S.sent[r.x.id]=r.h;else err='script'});S.ok=Date.now();set(SK,S)}}
 catch(e){err='net'}
 const S=st();S.err=err;set(SK,S);run=0;paint();
 if(again){again=0;sync()}else if(err=='net'||err=='busy'){if(tries++<6){clearTimeout(tr);tr=setTimeout(sync,20000*tries)}}else tries=0}
/* after an answer: wait until he has paused a little */
function later(){clearTimeout(tl);tl=setTimeout(sync,40000)}
function bye(){const y=link();if(!y||!window.JANQ||run||!has())return;try{const S=ready(y),b=[];let n=300;for(const r of pending(S)){const z=new Blob([JSON.stringify(r.x)]).size;if(n+z>55000)break;n+=z;b.push(r.x)}if(b.length)post(y,b,{keepalive:true}).catch(()=>{})}catch(e){}}
/* ---------- one small line for the parent, home page only ---------- */
const ERR={net:'没连上 Google',key:'钥匙不对，请重新连接',busy:'对方正忙',full:'表格满了',script:'脚本没有收下',big:'记录太大',json:'脚本没看懂'};
function paint(){if(!document.querySelector('meta[name=quest-home]')||!document.body)return;const y=link(),h=has();let e=document.getElementById('jl-st');if(!y&&!h){if(e)e.remove();return}
 const S=st();if(!e){e=document.createElement('div');e.id='jl-st';e.style.cssText='text-align:center;font-size:13px;line-height:1.6;color:#6b7280;margin:16px auto 0;max-width:440px';document.body.appendChild(e)}
 e.innerHTML=!h?'给家长：这个入口里没有1月对策的学习记录。':!y?'给家长：1月对策的学习记录在这里，但这个入口还没有连上表格。':S.err?`给家长：1月对策的学习记录还没全部送到（${ERR[S.err]||ERR.script}）。联网再打开一次会自动补送。`:run||!S.ok?'给家长：正在送1月对策的学习记录……':`给家长：1月对策的学习记录已送到表格（${TF(S.ok)}）。`}
window.JLOG={q,mini,rows:()=>needQ().then(rows),sync,S:st};
addEventListener('online',()=>{tries=0;sync()});addEventListener('pagehide',bye);
document.addEventListener('visibilitychange',()=>{if(document.hidden)bye();else{last=Date.now();sync()}});
const go=()=>{paint();sync()};if(document.readyState=='complete')go();else addEventListener('load',go);
})();
