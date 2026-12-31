// Helpers, saved state, sync between devices, undo, photos and plain-language parsing.
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const clone=o=>o===undefined?undefined:JSON.parse(JSON.stringify(o));
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const cap=s=>s?s[0].toUpperCase()+s.slice(1):s;
const plural=(n,w,p)=>`${n} ${n==1?w:p||w+'s'}`;
// ----- dates (always local) -----
const ymd=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const dt=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d,12)};
const addD=(s,n)=>{const d=dt(s);d.setDate(d.getDate()+n);return ymd(d)};
const diffD=(a,b)=>Math.round((dt(b)-dt(a))/864e5);
const monday=s=>addD(s,-((dt(s).getDay()+6)%7));
const fmt=(s,o)=>dt(s).toLocaleDateString('en-CA',o);
const dayLong=s=>fmt(s,{weekday:'long',month:'long',day:'numeric'});
const dayMid=s=>fmt(s,{weekday:'short',month:'short',day:'numeric'}).replace(/\./g,'');
const DOW=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const near=s=>{const n=diffD(ymd(),s);return n==0?'today':n==1?'tomorrow':n==-1?'yesterday':dayMid(s)};
const clock=h=>{if(!h)return'';const[a,b]=h.split(':').map(Number);return`${a%12||12}:${String(b).padStart(2,'0')} ${a<12?'am':'pm'}`};
const range=(a,b)=>{if(!a)return'Dates to come';if(!b||a==b)return fmt(a,{month:'long',day:'numeric',year:'numeric'});const same=a.slice(0,7)==b.slice(0,7);return`${fmt(a,{month:'long',day:'numeric'})} to ${same?dt(b).getDate():fmt(b,{month:'long',day:'numeric'})}, ${b.slice(0,4)}`};
const CUR={CAD:'Canadian dollars',USD:'US dollars',EUR:'Euros',GBP:'British pounds',INR:'Indian rupees',AUD:'Australian dollars'};
const money=(n,whole)=>{const s={CAD:'$',USD:'$',AUD:'$',EUR:'€',GBP:'£',INR:'₹'}[S.money.cur]||'$';const v=Math.abs(n),t=v.toLocaleString('en-CA',{minimumFractionDigits:whole||v%1==0?0:2,maximumFractionDigits:whole?0:2});return(n<0?'−':'')+s+t};
// ----- state -----
const BARS={energy:['Energy',3.6],food:['Food',5.2],water:['Water',6],self:['Self-care',2.6],move:['Movement',2.4],fun:['Fun',2.2],people:['People',1.6],home:['Home',1.3]};
const CATS=[['food','Coffee and eating out','coffee tea latte cafe café tims starbucks lunch dinner breakfast brunch snack pizza burger sushi restaurant takeout bubble boba shawarma donut bagel matcha drink mcdonalds mcdonald mcds mcd hortons timmies timbits wendys popeyes subway kfc chipotle fries nuggets chicken wrap sandwich sandwhich sub tacos ramen pasta poutine smoothie juice dessert cookie icecream restaurant doordash ubereats skip eleven'],['grocery','Groceries','groceries grocery milk bread eggs walmart fruit vegetables supermarket costco nofrills freshco metro fortinos loblaws'],['move','Getting around','bus train go presto uber lyft taxi gas parking transit ticket flight fare'],['fun','Fun','movie cinema game concert party netflix spotify show event garba dance arcade'],['shop','Shopping','clothes shirt shoes dress jacket amazon makeup skincare lipstick bag jewelry gift present sephora shein zara dollarama ikea nails perfume'],['study','Study','book textbook course tuition pen notebook laptop printer software calculator'],['health','Health and gym','gym pharmacy medicine dentist doctor vitamins haircut hair yoga protein'],['home','Home and bills','rent phone bill internet laundry electricity soap detergent furniture'],['other','Everything else','']];
const LIFE=['Study','Work','Money','Health','People','Home','Fun','Growth'];
const blank=()=>({me:{name:'',look:null,word:''},set:{theme:'lilac',today:{},wake:7,sleep:23,allBars:false},bars:{},days:{},plans:{},recipes:[],meals:{},shop:{checks:{},extra:[]},money:{budget:0,cur:'CAD',cats:CATS.map(([id,name])=>({id,name,limit:0})),learn:{},jars:[]},buys:{},trips:[],dreams:{wheel:{},list:[]},people:[],skills:[],vision:[],someday:[],books:[],notes:{},opps:[],focus:{now:null,log:[]},journal:{},school:{courses:[]},income:{},reviews:{},place:{coins:0,own:{},on:{},wall:'#ece4ee',floor:'#8a5a3e'},cycle:{on:false,starts:[],len:28},job:{read:{}}});
let S=blank();
const SHARD={plans:4,buys:4,notes:4,journal:4};
const stable=v=>JSON.stringify(v,(k,x)=>x&&typeof x=='object'&&!Array.isArray(x)?Object.fromEntries(Object.keys(x).sort().map(q=>[q,x[q]])):x);
const same=(a,b)=>a===b||stable(a)===stable(b);
const plain=v=>v&&typeof v=='object'&&!Array.isArray(v),keyed=v=>Array.isArray(v)&&v.length>0&&v.every(x=>x&&typeof x=='object'&&x.id);
// Three-way merge: keeps what each side changed since `b`. Used for sync and for undo.
function merge3(b,l,r){if(same(l,r))return l;if(same(l,b))return r;if(same(r,b))return l;
 if(plain(l)&&plain(r)){const o={},q=plain(b)?b:{};for(const k of new Set([...Object.keys(l),...Object.keys(r)])){const v=merge3(q[k],l[k],r[k]);if(v!==undefined)o[k]=v}return o}
 if(Array.isArray(l)&&Array.isArray(r)&&(keyed(l)||!l.length)&&(keyed(r)||!r.length)){const m=a=>Object.fromEntries((a||[]).map(x=>[x.id,x])),B=m(Array.isArray(b)?b:[]),L=m(l),R=m(r);return[...new Set([...l,...r].map(x=>x.id))].map(i=>merge3(B[i],L[i],R[i])).filter(Boolean)}
 return l}
const hash=k=>{let h=0;for(const c of k)h=(h*31+c.charCodeAt(0))>>>0;return h};
function split(s){const o={};for(const k in s){if(SHARD[k]){for(let i=0;i<SHARD[k];i++)o[k+'-'+i]={};for(const id in s[k])o[k+'-'+hash(id)%SHARD[k]][id]=s[k][id]}else o[k]=s[k]}return o}
function join(d){const s=blank();for(const k in d){const m=k.match(/^(\w+)-(\d)$/);if(m&&SHARD[m[1]])Object.assign(s[m[1]],d[k]);else if(k in s)s[k]=plain(s[k])&&plain(d[k])?{...s[k],...d[k]}:d[k]}return s}
// ----- saving -----
const LS='planner27',Save={db:null,assets:null,downloads:null,uid:null,base:split(blank()),ready:false,at:null,state:'opening',busy:false,timer:0};
function localLoad(){try{const o=JSON.parse(localStorage.getItem(LS)||'null');if(o){S=join(o.d);Save.base=o.b||Save.base;Save.at=o.at;Save.uid=o.uid;return true}}catch(e){}return false}
function localSave(){try{localStorage.setItem(LS,JSON.stringify({d:split(S),b:Save.base,at:Save.at,uid:Save.uid}));return true}catch(e){return false}}
function savedText(){const t=Save.at?new Date(Save.at).toLocaleTimeString('en-CA',{hour:'numeric',minute:'2-digit'}).replace(/\./g,''):'';const day=Save.at&&ymd(new Date(Save.at))!=ymd()?near(ymd(new Date(Save.at)))+', ':'';
 return{opening:'Opening…',saving:'Saving…',saved:t?`Saved ${day}${t}`:'Nothing to save yet',local:t?`Saved here ${day}${t}`:'Saving on this device',off:'Offline, kept on this device',full:'Storage is full, back up now',fail:'Not saved, trying again'}[Save.state]}
const paintSaved=()=>$$('.saved').forEach(e=>{e.textContent=savedText();e.dataset.s=Save.state});
function changed(){const ok=localSave();if(!Save.db&&Save.ready){Save.at=Date.now();Save.state=ok?'local':'fail';localSave();paintSaved();return}if(!Save.ready){paintSaved();return}Save.state='saving';paintSaved();clearTimeout(Save.timer);Save.timer=setTimeout(push,600)}
// a save that never answers must not block every later one
const soon=p=>Promise.race([p,new Promise((_,no)=>setTimeout(()=>no({code:'no_answer'}),12000))]);
function saveNote(){let n=$('#unsaved');const on=(Save.miss||0)>=2;if(!on){n?.remove();return}if(!n){n=document.createElement('div');n.id='unsaved';n.setAttribute('role','status');document.body.append(n)}n.innerHTML=`<span>Your latest changes are not saved to your account yet. Keep this page open.<small>Reason: ${esc(Save.why)}</small></span><button type="button">Save now</button>`;n.querySelector('button').onclick=()=>{Save.busy=false;push()}}
async function push(){if(!Save.db||!Save.ready||Save.busy)return;clearTimeout(Save.timer);Save.busy=true;let err=null;const cur=split(S);
 for(const k in cur){if(same(cur[k],Save.base[k]))continue;const v=clone(cur[k]);try{await soon(Save.db.doc(`data/users/${Save.uid}/${k}`).set({v,t:Date.now()}));Save.base[k]=v}catch(e){err=e;if(['quota_exceeded','revoked','not_granted'].includes(e?.code))break}}
 Save.busy=false;const now=split(S),left=Object.keys(now).some(k=>!same(now[k],Save.base[k]));
 Save.miss=err?(Save.miss||0)+1:0;Save.why=err?String(err.code||err.message||'unknown').replace(/_/g,' ').slice(0,80):'';saveNote();if(err){Save.state=err.code=='quota_exceeded'?'full':navigator.onLine===false?'off':'fail';Save.timer=setTimeout(push,15000)}else if(left)Save.timer=setTimeout(push,300);else{Save.at=Date.now();Save.state='saved'}localSave();paintSaved()}
let finds={};
function pull(docs){let hit=false;const cur=split(S);for(const d of docs){if(!d.exists||d.metadata?.hasPendingWrites)continue;const k=d.id;if(/^f-/.test(k)){const x=d.data();x?.title&&!x.removed&&(finds[k]=x);continue}const v=clone(d.data()?.v);if(v===undefined||!(k in cur)||same(v,Save.base[k]))continue;const m=merge3(Save.base[k],cur[k],v);if(!same(m,cur[k])){cur[k]=m;hit=true}Save.base[k]=v;Save.at=Math.max(Save.at||0,d.data().t||0)}if(hit)S=join(cur);for(const id in finds)if(!S.opps.some(o=>o.id==id)){const x=finds[id];S.opps.push({id,t:String(x.title),note:String(x.note||'').replace(/^New find\.\s*/,''),url:String(x.url||''),st:x.status??4,pri:x.pri||2,from:x.from||null,to:x.to||x.from||null,due:x.due||null,gone:null});hit=true}finds={};return hit}
async function connect(onData){const C=window.claude;if(!C?.use){Save.downloads={async save(f){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([f.data],{type:'application/json'}));a.download=f.filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9000)}};Save.ready=true;Save.state='local';onData(false);return}
 const wait=setTimeout(()=>{if(!Save.ready){Save.state='off';onData(false)}},10000);
 const[db,user,assets,dl]=await Promise.all(['db','user','assets','downloads'].map(n=>C.use(n).catch(()=>null)));Save.assets=assets;Save.downloads=dl;const id=user?await user.id().catch(()=>null):null;
 if(!db||!id){clearTimeout(wait);Save.ready=true;Save.state='local';onData(false);return}
 if(Save.uid&&Save.uid!==id){S=blank();Save.base=split(blank());Save.at=null}Save.db=db;Save.uid=id;
 db.collection('data/users/'+id).onSnapshot(q=>{if(q.metadata.fromCache)return;clearTimeout(wait);const first=!Save.ready,hit=pull(first?q.docs:q.docChanges().filter(c=>c.type!='removed').map(c=>c.doc));Save.ready=true;const cur=split(S),left=Object.keys(cur).some(k=>!same(cur[k],Save.base[k]));if(left)changed();else if(first||hit){Save.state='saved';localSave()}paintSaved();if(first||hit)onData(hit)},()=>{clearTimeout(wait);Save.ready=true;Save.db=null;Save.state='local';onData(false)})}
addEventListener('visibilitychange',()=>{if(document.hidden&&Save.db)push()});addEventListener('online',()=>push());
// ----- one action = one message + one undo -----
function act(msg,fn,quiet){const before=clone(S);const r=fn();if(r===false)return;const after=clone(S);changed();render();if(msg&&!quiet)toast(msg,()=>{S=join(split(merge3(after,before,S)));changed();render()});return r}
let toastT;function toast(msg,undo){const t=$('#toast');clearTimeout(toastT);t.innerHTML=`<span>${esc(msg)}</span>${undo?'<button type="button" id="undo">Undo</button>':''}`;t.classList.add('on');if(undo)$('#undo').onclick=()=>{undo();toast('Undone');if(typeof redress=='function')redress()};toastT=setTimeout(()=>t.classList.remove('on'),undo?7000:3200)}
// ----- photos -----
const Pic={urls:{},idb:null,open(){return this.idb||=new Promise((ok,no)=>{const r=indexedDB.open('planner27',1);r.onupgradeneeded=()=>r.result.createObjectStore('p');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})},
 async put(k,b){const d=await this.open();return new Promise((ok,no)=>{const t=d.transaction('p','readwrite');t.objectStore('p').put(b,k);t.oncomplete=ok;t.onerror=()=>no(t.error)})},
 async get(k){const d=await this.open();return new Promise((ok,no)=>{const r=d.transaction('p').objectStore('p').get(k);r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})}};
const urlOf=ref=>!ref?'':Pic.urls[ref]||(ref.startsWith('a:')?'/_blob/'+encodeURIComponent(ref.slice(2)):'');
async function urlWait(ref){if(!ref)return'';const u=urlOf(ref);if(u)return u;try{const b=await Pic.get(ref);if(b)return Pic.urls[ref]=URL.createObjectURL(b)}catch(e){}return''}
const img=(ref,alt='',cls='')=>`<img class="${cls}" data-ref="${esc(ref)}" ${urlOf(ref)?`src="${esc(urlOf(ref))}"`:''} alt="${esc(alt)}" draggable="false" decoding="async">`;
const hydrate=()=>$$('img[data-ref]:not([src])').forEach(async e=>{const u=await urlWait(e.dataset.ref);if(u)e.src=u;else e.classList.add('gone')});
async function shrink(file){let b;try{b=await createImageBitmap(file,{imageOrientation:'from-image'})}catch(e){b=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=URL.createObjectURL(file)})}
 const w0=b.width,h0=b.height,k=Math.min(1,1600/Math.max(w0,h0)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(w0*k));c.height=Math.max(1,Math.round(h0*k));const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(b,0,0,c.width,c.height);const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.82));return{blob,w:c.width,h:c.height}}
async function store(blob){if(Save.assets){for(let i=0;i<2;i++)try{const r=await Save.assets.upload(blob,{type:'image/jpeg'});Pic.urls['a:'+r.id]=r.url;return'a:'+r.id}catch(e){if(e?.code=='quota_or_state'){toast('Photo storage is full, so this one stays on this device');break}await new Promise(r=>setTimeout(r,600))}}
 const k='l:'+uid();await Pic.put(k,blob);Pic.urls[k]=URL.createObjectURL(blob);return k}
async function takePhotos(files){const l=[...files].filter(f=>f.type.startsWith('image/')||/\.(jpe?g|png|webp|heic|heif|gif)$/i.test(f.name||'')),out=[];let bad=0;for(let i=0;i<l.length;i++){toast(l.length>1?`Adding photo ${i+1} of ${l.length}`:'Adding your photo');try{const{blob,w,h}=await shrink(l[i]);out.push({id:uid(),ref:await store(blob),w,h})}catch(e){bad++}}if(bad)setTimeout(()=>toast(`${plural(bad,'photo')} could not be opened. Try saving ${bad==1?'it':'them'} as JPEG first.`),out.length?7200:0);return out}
function pickFiles(cb,many=true){const i=$('#files');i.multiple=many;i.value='';i.onchange=()=>i.files.length&&cb([...i.files]);i.click()}
// ----- bars -----
function awake(a,b){const w=S.set.wake,s=S.set.sleep;let h=0,t=new Date(a);if(b-a>14*864e5)return 999;while(t<b){const n=new Date(t);n.setMinutes(0,0,0);n.setHours(n.getHours()+1);const e=Math.min(n,b),H=t.getHours();if(w<s?H>=w&&H<s:H>=w||H<s)h+=(e-t)/36e5;t=new Date(e)}return h}
// every bar starts empty at midnight, fills with what you log and drops slowly while you are awake; what it reached goes in that day's log
const START=0;
const bar=k=>{const b=S.bars[k];return b&&ymd(new Date(b.t))==ymd()?Math.round(Math.max(0,b.v-BARS[k][1]*awake(b.t,Date.now()))):START};
const lowest=(n=4)=>Object.keys(BARS).sort((a,b)=>bar(a)-bar(b)).slice(0,n);
const asleepNow=()=>{const h=new Date().getHours(),w=S.set.wake,s=S.set.sleep;return w<s?h<w||h>=s:h>=s&&h<w};
function bump(k,n){S.bars[k]={v:clamp(bar(k)+n,0,100),t:Date.now()};logDay()}
function logDay(){const d=S.days[ymd()]||={};d.b=Object.fromEntries(Object.keys(BARS).map(k=>[k,bar(k)]))}
const mood=()=>S.days[ymd()]?.m||0,MOOD=[0,12,34,55,72,92];
const coins=n=>S.place.coins=Math.max(0,S.place.coins+n);
// ----- plans -----
function repeats(p,d){if(!p.rep)return p.d==d;if(d<p.d||p.until&&d>p.until||p.sk?.[d])return false;return p.rep.w?p.rep.w.includes(dt(d).getDay()):p.rep.m==dt(d).getDate()}
function plansOn(d){const o=[];for(const p of Object.values(S.plans))if(repeats(p,d))o.push({id:p.id,t:p.t,h:p.h||'',done:!!(p.rep?p.dn?.[d]:p.done),d,rep:!!p.rep,kind:'plan',n:p.n||'',e:p.e||'',c:p.c,s:p.s,m:p.m,fx:p.fx,pr:p.pr});
 for(const t of S.trips)if(t.days?.[d]?.trim()&&t.start<=d&&d<=(t.end||t.start))o.push({id:t.id,t:t.days[d].trim().split('\n')[0],h:'',done:!!t.dn?.[d],d,kind:'trip',trip:t.name});o.push(...joinOn(d),...classesOn(d),...workOn(d));return o.sort((a,b)=>(a.h||'99')<(b.h||'99')?-1:(a.h||'99')>(b.h||'99')?1:0)}
function togglePlan(id,d,kind){if(kind=='work'){const{w}=workOf(id);w.done=!w.done;coins(w.done?5:-5);return w.done}if(kind=='trip'){const t=S.trips.find(x=>x.id==id);t.dn||={};if(t.dn[d]){delete t.dn[d];coins(-5)}else{t.dn[d]=1;coins(5)}return}const p=S.plans[id];let on;if(p.rep){p.dn||={};on=!p.dn[d];if(on)p.dn[d]=1;else delete p.dn[d]}else on=p.done=!p.done;coins(on?5:-5);if(p.step){const s=S.dreams.list.find(x=>x.id==p.step[0])?.steps.find(x=>x.id==p.step[1]);if(s)s.done=on}return on}
const addPlan=o=>{const id=uid();S.plans[id]={id,t:o.t,d:o.d,h:o.h||'',done:false,...(o.rep?{rep:o.rep}:{}),...(o.step?{step:o.step}:{}),...(o.m?{m:o.m}:{})};return id};
const repText=r=>!r?'Does not repeat':r.m?`Every month on day ${r.m}`:r.w.length==7?'Every day':r.w.length==5&&!r.w.includes(0)&&!r.w.includes(6)?'Every weekday':'Every '+r.w.slice().sort((a,b)=>(a+6)%7-(b+6)%7).map(i=>DOW[i]).join(', ').replace(/, (?!.*, )/,' and ');
// ----- plain-language parsing -----
const DN='mon(?:day)?|tue(?:s|sday)?|wed(?:s|nesday)?|thu(?:r|rs|rsday)?|fri(?:day)?|sat(?:urday)?|sun(?:day)?',MN='jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sep(?:t|tember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?';
const dowOf=s=>['sun','mon','tue','wed','thu','fri','sat'].indexOf(s.slice(0,3).toLowerCase()),monOf=s=>['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'].indexOf(s.slice(0,3).toLowerCase());
const MEAL={breakfast:'b',brunch:'b',lunch:'l',dinner:'d',supper:'d'},MNAME={b:'Breakfast',l:'Lunch',d:'Dinner'};
// "gym 1,200" and "12 mcdonalds" both hold an amount
const cashText=s=>{s=s.trim().replace(/(\d),(?=\d{3}(?!\d))/g,'$1');return/[$€£₹]|dollar|bucks/i.test(s)||/\D\s\d+(?:[.,]\d{1,2})?(?:\s|$)/.test(s)?s:s.replace(/^(\d+(?:[.,]\d{1,2})?)(?=\s|$)/,'$$$1')};
function parseQuick(raw,force){if(force=='buy')raw=cashText(raw);const em=!force&&raw.trim().match(/^(?:i\s+)?(?:earned|got paid|was paid|made|income)\s+(.+)$/i);if(em||force=='earn'){const w=(em?em[1]:raw).replace(/^(\d+(?:[.,]\d{1,2})?)(?=\s|$)/,'$$$1'),q=parseQuick(w.replace(/\b(?:from|for)\b/i,' '),'buy');if(q.amt||force)return{...q,type:'earn',text:q.text&&q.text!='Purchase'?q.text:'Income'}}let s=' '+raw.trim().replace(/\s+/g,' ')+' ',d=null,h='',rep=null,m;const t0=ymd(),cut=re=>{const x=s.match(re);if(x)s=s.replace(x[0],' ');return x},hh=(a,b,ap)=>{a=+a;if(ap){a%=12;if(/p/i.test(ap))a+=12}return a<24?`${String(a).padStart(2,'0')}:${String(b||0).padStart(2,'0')}`:''};
 const pre=s.trim().match(/^(note|book|wish|someday|plan|meal|spent|buy|bought|paid)\s*:\s*(.+)$/i)||s.trim().match(/^(note|wish|someday|spent|bought|paid)\s+(?:for\s+)?(.+)$/i);let type=pre?({note:'note',book:'book',wish:'wish',someday:'wish',plan:'plan',meal:'meal',spent:'buy',buy:'buy',bought:'buy',paid:'buy'})[pre[1].toLowerCase()]:null;if(pre)s=' '+pre[2]+' ';
 if((force||type)=='note')return{type:'note',text:s.trim()};
 const text0=s.trim();let bm;if(!type&&(bm=text0.match(/^(?:read|reading)\s+(?!chapter|chapters|pages?|notes|week|section)(.+)$/i))&&!new RegExp(`\\b(${DN}|\\d+\\s*(?:am|pm)|every|today|tomorrow)\\b`,'i').test(text0)||(force||type)=='book'){const b=(bm?bm[1]:text0).match(/^(.+?)(?:\s+by\s+(.+))?$/i);if(!force||force=='book')return{type:'book',text:cap(b[1]),author:b[2]||''}}
 if(!type&&(m=text0.match(/^(?:i\s+)?(?:want to|would love to|one day)\s+(.+)$/i)))type='wish',s=' '+m[1]+' ';
 if((force||type)=='wish')return{type:'wish',text:cap(s.trim())};
 if(!force&&!type&&(m=text0.match(/^(?:apply|sign up)\s+(?:to|for)\s+(.+)$/i))||(force||type)=='join'){const w=m?.[1]||text0,q=parseQuick(w.replace(/\s+(?:by|before|due)\s+/i,' '),'plan');return{type:'join',text:cap(q.text),due:q.d!=t0||/\btoday\b/i.test(w)?q.d:null}}
 // money first when it is unmistakable
 let amt=null;const mm=cut(/(?:^|\s)[$€£₹]\s?(\d+(?:[.,]\d{1,2})?)(?=\s)/)||cut(/\s(\d+(?:[.,]\d{1,2})?)\s?(?:[$€£₹]|dollars?|bucks|cad)(?=\s)/i);if(mm)amt=+mm[1].replace(',','.');
 // repeats
 if(m=cut(new RegExp(`\\s(?:on\\s+)?every\\s+((?:(?:${DN})s?(?:\\s*(?:,|and|&)\\s*|\\s+(?=(?:${DN})\\b))?)+)(?=\\s)`,'i')))rep={w:[...new Set(m[1].match(new RegExp(DN,'gi')).map(dowOf))]};
 else if(cut(/\s(?:every\s*day|daily|each day)(?=\s)/i))rep={w:[0,1,2,3,4,5,6]};else if(cut(/\severy\s+weekdays?(?=\s)/i))rep={w:[1,2,3,4,5]};else if(cut(/\severy\s+weekends?(?=\s)/i))rep={w:[0,6]};
 const weekly=cut(/\s(?:every week|weekly)(?=\s)/i),monthly=cut(/\s(?:every month|monthly)(?=\s)/i);
 // times
 if(m=cut(/\s(?:at\s+|from\s+)?(\d{1,2})(?::(\d\d))?\s*(am|pm)?\s*(?:-|–|to)\s*\d{1,2}(?::\d\d)?\s*(am|pm)(?=\s)/i))h=hh(m[1],m[2],m[3]||m[4]);else if(m=cut(/\s(?:at\s+|@\s*)?(\d{1,2})(?:[:.](\d\d))?\s*(am|pm|a\.m\.|p\.m\.)(?=\s)/i))h=hh(m[1],m[2],m[3]);else if(m=cut(/\s(?:at\s+|@\s*)?([01]?\d|2[0-3]):([0-5]\d)(?=\s)/))h=hh(m[1],m[2]);else if(m=cut(/\sat\s+(\d{1,2})(?=\s)/i)){const a=+m[1];h=hh(a<8?a+12:a,0)}else if(cut(/\s(?:at\s+)?noon(?=\s)/i))h='12:00';
 // dates
 if(cut(/\s(?:today|tonight)(?=\s)/i))d=t0;else if(cut(/\sday after tomorrow(?=\s)/i))d=addD(t0,2);else if(cut(/\s(?:tomorrow|tmrw|tmr)(?=\s)/i))d=addD(t0,1);else if(cut(/\syesterday(?=\s)/i))d=addD(t0,-1);
 else if(m=cut(/\s(?:on\s+)?(\d{4})-(\d\d)-(\d\d)(?=\s)/))d=`${m[1]}-${m[2]}-${m[3]}`;else if(m=cut(/\sin\s+(\d+)\s+(day|week)s?(?=\s)/i))d=addD(t0,+m[1]*(/w/i.test(m[2])?7:1));
 else{const a=cut(new RegExp(`\\s(?:on\\s+)?(${MN})\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?(?:,?\\s+(20\\d\\d))?(?=\\s)`,'i')),b=a?null:cut(new RegExp(`\\s(?:on\\s+)?(\\d{1,2})(?:st|nd|rd|th)?\\s+(?:of\\s+)?(${MN})\\.?(?:,?\\s+(20\\d\\d))?(?=\\s)`,'i')),q=a?[a[1],a[2],a[3]]:b?[b[2],b[1],b[3]]:null;
  if(q){let y=+(q[2]||t0.slice(0,4));const mk=y=>ymd(new Date(y,monOf(q[0]),+q[1],12));d=mk(y);if(!q[2]&&diffD(d,t0)>30)d=mk(y+1);cut(new RegExp(`\\s(?:${DN}),?(?=\\s)`,'i'))}
  else if(m=cut(new RegExp(`\\s(?:on\\s+)?(next\\s+|this\\s+)?(${DN})(?=\\s)`,'i'))){const n=(dowOf(m[2])-dt(t0).getDay()+7)%7;d=/next/i.test(m[1]||'')?addD(monday(t0),7+(dowOf(m[2])+6)%7):addD(t0,n)}
  else if(cut(/\snext week(?=\s)/i))d=addD(t0,7)}
 if(weekly)rep={w:[dt(d||t0).getDay()]};if(monthly)rep={m:dt(d||t0).getDate()};if(rep&&!d){d=t0;if(rep.w)while(!rep.w.includes(dt(d).getDay()))d=addD(d,1)}
 if(amt===null&&!h&&!rep){m=s.match(/\s(\d+[.,]\d{1,2})(?=\s)/)||(!d||type=='buy'||force=='buy'?s.match(/^(?!.*\b(?:chapter|page|week|unit|lecture|part|quiz|lab|room|level|assignment|section|number|problem|exercise)s?\s+\d+\s*$).*\s(\d+)\s*$/i):null);if(m&&s.replace(m[1],'').trim()){amt=+m[1].replace(',','.');s=s.replace(m[1],' ')}}
 s=s.replace(/\s+/g,' ').trim().replace(/^(?:for|on|at)\s+|\s+(?:for|on|at)$/gi,'').replace(/^[,;:-]+|[,;:-]+$/g,'').trim();
 const mealM=s.match(/\b(breakfast|brunch|lunch|dinner|supper)\b/i);
 const kind=force||type||(amt!==null&&!h?'buy':mealM&&!h&&!rep&&s.replace(mealM[0],'').trim()&&!/\bwith\b|\bat\b|party|date/i.test(s.replace(mealM[0],'').trim().match(/^(with|at)\b|party|date/i)?.[0]||'')?'meal':'plan');
 if(kind=='buy')return{type:'buy',text:cap(s||'Purchase'),amt:amt??0,d:d||t0,cat:findCat(s)};
 if(kind=='meal'){const name=mealM?s.replace(mealM[0],'').replace(/^[\s:,-]+|[\s:,-]+$/g,'').replace(/^(?:for|have|eat)\s+/i,'').trim():s;return{type:'meal',text:cap(name),slot:mealM?MEAL[mealM[1].toLowerCase()]:'d',d:d||t0}}
 return{type:'plan',text:cap(s),d:d||t0,h,rep}}
function findCat(s){const w=s.toLowerCase(),mp=S.money.cats.find(c=>c.id=='mealplan');if(mp&&/meal ?plan|dining hall|home ?-?cook/.test(w))return mp.id;for(const k in S.money.learn)if(w.includes(k)&&S.money.cats.some(c=>c.id==S.money.learn[k]))return S.money.learn[k];const ws=w.split(/[^a-zé]+/);for(const c of S.money.cats){if(ws.includes(c.name.toLowerCase()))return c.id;const k=CATS.find(x=>x[0]==c.id)?.[2].split(' ');if(k&&ws.some(x=>x&&(k.includes(x)||x.length>4&&x.endsWith('s')&&k.includes(x.slice(0,-1)))))return c.id}return S.money.cats.find(c=>c.id=='other')?.id||S.money.cats.at(-1)?.id||'other'}
// ----- recipes and meal plans -----
const findRecipe=n=>S.recipes.find(r=>r.name.toLowerCase()==n.trim().toLowerCase());
function needRecipe(name,ing){let r=findRecipe(name);if(!r){r={id:uid(),name:cap(name.trim()),ing:ing||[]};S.recipes.push(r)}else if(ing?.length)r.ing=[...new Set([...r.ing,...ing])];return r}
function dish(txt){const s=txt.trim().replace(/^\*+|\*+$/g,'').trim();if(!s||/^[-–—.]+$|^(none|n\/a)$/i.test(s))return null;const m=s.match(/^(.*?)\s*[(\[]([^)\]]*)[)\]]?\s*$/);const name=(m?m[1]:s).trim();return name?{name,ing:m?m[2].split(/[,;]/).map(x=>x.trim()).filter(Boolean):[]}:null}
const cells=l=>{const o=[];let c='',n=0;for(const ch of l){if('(['.includes(ch))n++;if(')]'.includes(ch))n=Math.max(0,n-1);if((ch=='|'||ch=='\t'||ch==';')&&!n){o.push(c);c=''}else c+=ch}o.push(c);return o};
function parsePlan(text,week){const out=[],D=new RegExp(`^(?:${DN})$`,'i'),day=n=>addD(week,(n+6)%7),put=(d,s,t)=>{const x=dish(t);if(x&&d&&s)out.push({d,s,...x})};let cur=null,cols=null,colDays=null;
 for(let raw of text.split(/\r?\n/)){let l=raw.replace(/^\s*(?:[-*•]\s+)/,'').replace(/\*\*/g,'');if(!l.trim()||/^[\s|:+-]+$/.test(l)){continue}
  if(/^\s*\|.*\|\s*$/.test(l))l=l.trim().slice(1,-1);const c=cells(l).map(x=>x.trim());
  if(c.length>2||c.length>1&&/\t|\|/.test(l)){const ms=c.map(x=>MEAL[x.toLowerCase()]),ds=c.map(x=>D.test(x)?dowOf(x):-1);
   if(ms.filter(Boolean).length>=Math.max(1,c.filter(Boolean).length-1)&&ms.filter(Boolean).length>1){cols=ms;colDays=null;continue}
   if(ds.filter(x=>x>=0).length>1){colDays=ds;cols=null;continue}
   if(colDays&&MEAL[c[0].toLowerCase()]){c.forEach((x,i)=>i&&colDays[i]>=0&&put(day(colDays[i]),MEAL[c[0].toLowerCase()],x));continue}
   const f=c[0].replace(/:$/,'');if(D.test(f)){const o=cols||[null,'b','l','d'];c.forEach((x,i)=>i&&o[i]&&put(day(dowOf(f)),o[i],x));continue}}
  let m=l.match(new RegExp(`^\\s*(every\\s*day|daily|${DN}|${DN.replace(/\?:/g,'?:')})\\b(?:[^a-z(|:]*)\\s*(breakfast|brunch|lunch|dinner|supper)?\\s*[:\\-–]?\\s*(.*)$`,'i'));
  if(m){const days=/every|daily/i.test(m[1])?[1,2,3,4,5,6,0]:[dowOf(m[1])],sl=m[2]&&MEAL[m[2].toLowerCase()],rest=m[3].trim();if(!rest){cur=days;continue}
   if(sl){days.forEach(n=>put(day(n),sl,rest))}else{const im=rest.match(/^(breakfast|brunch|lunch|dinner|supper)\s*[:\-–]\s*(.+)$/i),k=cells(rest);if(im&&k.length==1)days.forEach(n=>put(day(n),MEAL[im[1].toLowerCase()],im[2]));else{const three=k.length>1?k:[null,null,rest];days.forEach(n=>three.forEach((x,i)=>{if(!x)return;const q=x.trim().match(/^(breakfast|brunch|lunch|dinner|supper)\s*[:\-–]\s*(.+)$/i);q?put(day(n),MEAL[q[1].toLowerCase()],q[2]):put(day(n),'bld'[i],x)}))}}continue}
  m=l.match(/^\s*(breakfast|brunch|lunch|dinner|supper)\s*(every\s*day)?\s*[:\-–]\s*(.+)$/i);if(m)(m[2]||!cur?[1,2,3,4,5,6,0]:cur).forEach(n=>put(day(n),MEAL[m[1].toLowerCase()],m[3]))}
 const ing={};for(const x of out)if(x.ing.length)ing[x.name.toLowerCase()]=[...new Set([...(ing[x.name.toLowerCase()]||[]),...x.ing])];
 return Object.values(Object.fromEntries(out.map(x=>[x.d+x.s,{...x,ing:ing[x.name.toLowerCase()]||[]}])))}
const UNIT='g|kg|ml|l|cups?|tbsp|tsp|tablespoons?|teaspoons?|cans?|packs?|slices?|cloves?|pounds?|ounces?|lb|oz|bunch(?:es)?|litres?|grams?';
function shopping(week){const o={};for(let i=0;i<7;i++){const d=addD(week,i),m=S.meals[d]||{};for(const s of'bld'){const r=S.recipes.find(x=>x.id==m[s]);for(const g of r?.ing||[]){const q=g.match(new RegExp(`^(\\d+(?:[.,]\\d+)?|\\d+/\\d+)\\s*(${UNIT})?\\b\\s*(?:of\\s+)?(.+)$`,'i')),num=q?(q[1].includes('/')?q[1].split('/').reduce((a,b)=>a/b):+q[1].replace(',','.')):0,name=(q?q[3]:g).trim(),u=(q?.[2]||'').toLowerCase(),k=name.toLowerCase().replace(/(?<=[^s]{2})s$/,'')+'|'+u;const e=o[k]||={k,name:cap(name),u,num:0,n:0,free:0};e.n++;if(num)e.num+=num;else e.free++}}}
 return Object.values(o).map(e=>({...e,qty:[e.num?`${+e.num.toFixed(2)}${e.u?' '+e.u:''}`:'',e.free>1?`${e.num?'plus ':'for '}${e.free} meals`:e.free&&e.num?'plus a little':''].filter(Boolean).join(', ')})).sort((a,b)=>a.name.localeCompare(b.name))}
