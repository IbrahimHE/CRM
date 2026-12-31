{
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let lang='ar';try{lang=localStorage.repLang||'ar'}catch{}
let help=true;try{help=localStorage.repHelp!='off'}catch{}
// explanations: hp() is a line of help, bt() a button that says what it does; both go away with "Hide help"
const hp=t=>t&&`<p class="hp">${t}</p>`,PIC={sun:'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600 7 7M17 17l1.400 1.400M18.400 5.600 17 7M7 17l-1.400 1.400',moon:'M19.500 14.500A8 8 0 0 1 9.500 4.500a8 8 0 1 0 10 10z',clock:'M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 7.500V12l3 2',doc:'M12 11.500a3.800 3.800 0 1 0 0-7.600 3.800 3.800 0 0 0 0 7.600zM4.500 20.500c.5-4 3.500-6 7.500-6s7 2 7.500 6',site:'M5.500 20.500v-16h13v16M3.500 20.500h17M12 7.500v5M9.500 10h5M10 20.500V16.500h4v4',phar:'M5.600 12.100l6.500-6.500a4.460 4.460 0 0 1 6.300 6.300l-6.500 6.500a4.460 4.460 0 0 1-6.300-6.300zM8.900 8.900l6.300 6.300',ref:'M4 8h13M13.500 4.500 17 8l-3.500 3.500M20 16H7M10.500 12.500 7 16l3.500 3.500',ok:'M5.500 12.500l4.500 4.500 8.500-9.500',today:'M4 11.5 12 5l8 6.5V20h-5.5v-5h-5v5H4z',plan:'M5 6.5h14V20H5zM5 11h14M9 4v4M15 4v4',list:'M9 6.5h11M9 12h11M9 17.5h11M4.5 6.5h.01M4.5 12h.01M4.5 17.5h.01',rep:'M6.5 3.5h7L18 8v12.5H6.5zM13.5 3.5V8H18M9.5 12.5h5M9.5 16h5',gear:'M4 7.5h9M17 7.5h3M4 16.5h3M11 16.5h9M15 5.5v4M9 14.5v4',prev:'M14.5 6 8.5 12l6 6',next:'M9.5 6l6 6-6 6',x:'M6.5 6.5l11 11M17.5 6.5l-11 11',pin:'M12 20.5s-6.5-5.6-6.5-10.4a6.5 6.5 0 0 1 13 0c0 4.8-6.5 10.4-6.5 10.4zM12 12.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4z',user:'M10 11.5a3.6 3.6 0 1 0 0-7.2 3.6 3.6 0 0 0 0 7.2zM3.5 20c.4-3.6 3-5.5 6.5-5.5 1.6 0 3 .4 4.100 1.200M18 14v6M15 17h6',paste:'M8 5.500H5.500v15h13v-15H16M9 4h6v3.500H9zM9 12h6M9 16h4',find:'M11 17.500a6.500 6.500 0 1 0 0-13 6.500 6.500 0 0 0 0 13zM16 16l4 4',plus:'M12 5.500v13M5.500 12h13',sync:'M19 9A7.500 7.500 0 0 0 5.500 8.500M5 4.500v4.200h4.200M5 15A7.500 7.500 0 0 0 18.500 15.500M19 19.500v-4.200h-4.200',tel:'M7 4.500h3l1.500 4-2 1.500a10 10 0 0 0 4.500 4.500l1.500-2 4 1.500v3a2 2 0 0 1-2 2A14.500 14.500 0 0 1 5 6.500a2 2 0 0 1 2-2z',edit:'M5 19l.8-3.600L15.500 5.700l2.800 2.800L8.600 18.200z'};
const ic=n=>`<svg class="ic i-${n}" viewBox="0 0 24 24" aria-hidden="true"><path d="${PIC[n]}"/></svg>`;
// folding parts. An explanation is open the first time it is met, then waits behind its "?"; other parts start closed. What is opened or closed stays so while the app is open
const opn=new Map,auto=new Set;let seenH=null;
function isO(k,first){if(opn.has(k))return opn.get(k);if(!first||!help)return false;if(!seenH)try{seenH=JSON.parse(kept('repSeen')||'{}')||{}}catch{seenH={}}
  if(seenH[k])return false;seenH[k]=1;keep('repSeen',JSON.stringify(seenH));opn.set(k,true);auto.add(k);return true}
const foldAuto=()=>{for(const k of auto)opn.set(k,false);auto.clear()};
document.addEventListener('click',e=>{const d=e.target.closest?.('summary')?.parentNode;if(d?.dataset.k){opn.set(d.dataset.k,!d.open);auto.delete(d.dataset.k)}},true);
// a heading with its explanation behind "?"; fold(): a part that opens under its title; more(): extra buttons behind "More"
const tip=(k,head,x)=>x?`<details class="sx" data-k="${esc(k)}" ${isO(k,true)?'open':''}><summary>${head}<span class="qm" aria-hidden="true">${L('؟','?')}</span></summary><div class="hp">${x}</div></details>`:`<div class="sx">${head}</div>`;
const fold=(k,head,body,c='',first)=>`<details class="fx ${c}" data-k="${esc(k)}" ${isO(k,first)?'open':''}><summary>${head}</summary><div>${body}</div></details>`;
const more=(k,x,t)=>[`<button class="q" data-a="more" data-i="${esc(k)}" aria-expanded="${isO(k)}">${t||L('المزيد','More')}</button>`,`<div class="row mx" ${isO(k)?'':'hidden'}>${x}</div>`];
const bt=(a,t,x,c='')=>`<button class="big ${c}" data-a="${a}"><b>${t}</b><small class="hp">${x}</small></button>`;
const L=(a,e)=>lang=='ar'?a:e,nm=x=>Array.isArray(x)?x[lang=='ar'?0:1]:x??'';
const fmt=(d,o)=>new Intl.DateTimeFormat(lang=='ar'?'ar-EG-u-nu-latn':'en-GB',o).format(d);
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const dt=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)},add=(s,n)=>{const d=dt(s);d.setDate(d.getDate()+n);return iso(d)};
const today=()=>iso(new Date()),uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
// the only territory this rep covers; anything else is refused on import and in the forms
const TERR=[['الخرطوم','Khartoum'],['شمال أم درمان','North Omdurman']];
function terr(s){const n=norm(s);if(/بحري|شرق النيل|امبد|bahri|khartoum north|north khartoum|omb?bada|umbada/.test(n))return null;
  if(/ام ?درمان|omdurman/.test(n))return/جنوب|south/.test(n)?null:TERR[1];return/خرطوم|khartoum/.test(n)?TERR[0]:null}
const MINL=28,MAXL=42; // a plan is 4 to 6 weeks
// month: total doctor visits wanted per 30 days; 0 = working days x visits a day
const wd30=c=>workDays({...c,len:30},c.start).length||1,monthOf=c=>Math.min(c.month||1e9,wd30(c)*c.per);
const capOf=(c,n)=>Math.min(n*c.per,c.month?Math.floor(n*c.month/wd30(c)+1e-6):Infinity);
// A and B are promised per month, so a plan longer than about a month needs more of them; C is once per plan
const freqOf=(c,len)=>{const up=n=>Math.max(n,Math.ceil(n*len/30-.2));return{A:up(c.freq.A),B:up(c.freq.B),C:c.freq.C}};
const FR=()=>freqOf(S.settings,(S.plan||S.settings).len);
const short=r=>r.cut.A+r.cut.B+r.cut.C+r.left;
// automatic length: the shortest plan that fits every visit, else the one that leaves out fewest
function fit(c,from,x){let best=null;for(let len=c.len;;len++){const dates=workDays({...c,len},from),r=buildPlan({...x,dates,max:capOf(c,dates.length),per:c.per,pper:c.pper,rper:c.rper,freq:freqOf(c,len)});
  if(!best||short(r)<short(best.r))best={r,len};if(!c.auto||!short(r)||len>=MAXL)return best}}
const terrI=c=>{const t=terr(nm(c));return t?String(TERR.indexOf(t)):''};
const DEF=()=>({start:today(),auto:true,len:MINL,month:0,per:8,pper:4,rper:2,freq:{A:2,B:2,C:1},off:[5]});
const blank=()=>({doctors:{},sites:{},plan:null,settings:DEF(),visits:{},units:{},events:{},report:{}});
const gps='geolocation'in navigator&&isSecureContext;
let S=blank(),mode='demo',view='today',day=today(),lim=60,seen=today();

/* ---- sample ---- */
function demo(){
  const s=blank(),AR=[[...TERR[1],[['الثورة','Al Thawra'],['المنارة','Al Manara'],['الجرافة','Al Jarafa']]],[...TERR[0],[['العمارات','Al Amarat'],['أركويت','Arkaweet'],['الرياض','Al Riyadh']]]];
  const F=[['أحمد','Ahmed'],['سارة','Sara'],['محمد','Mohamed'],['هبة','Hiba'],['عمر','Omer'],['ريم','Reem'],['خالد','Khalid'],['منى','Muna'],['ياسر','Yasir'],['آمنة','Amna'],['طارق','Tarig'],['نهى','Nuha'],['حسن','Hassan']],G=[['عثمان','Osman'],['الطيب','Eltayeb'],['بابكر','Babiker'],['إدريس','Idris'],['صالح','Salih'],['النور','Elnour'],['موسى','Musa'],['عبد الله','Abdalla'],['حامد','Hamid'],['يوسف','Yousif'],['آدم','Adam']],P=[['باطنية','Internal medicine'],['أطفال','Paediatrics'],['قلب','Cardiology'],['عظام','Orthopaedics']];
  const pl=[];let n=0;
  for(const[ca,ce,ars]of AR)for(const a of ars){const z={area:a,city:[ca,ce]};
    // made-up spots around each area, so that the map can be tried too
    const at=(q,r=.006)=>({lat:+([15.700,15.665,15.730,15.573,15.548,15.590][n]+Math.sin(q*2.4)*r).toFixed(5),lng:+([32.490,32.470,32.505,32.541,32.565,32.575][n]+Math.cos(q*2.4)*r).toFixed(5)});
    [['hospital','مستشفى ','Hospital'],['clinic','مجمع عيادات ','Clinics'],['hospital','مركز ','Medical Centre']].forEach(([k,x,y],i)=>{const id='s'+n+'_'+i;s.sites[id]={kind:k,name:[x+a[0],a[1]+' '+y],...z,...at(i)};pl.push(id)});
    for(let i=0;i<3;i++)s.sites['r'+n+'_'+i]={kind:'referral',name:['عيادة تحويل '+a[0]+' '+(i+1),a[1]+' Referral Clinic '+(i+1)],...z,...at(i+3,.009)};
    for(let i=0;i<16+(n<4);i++)s.sites['p'+n+'_'+i]={kind:'pharmacy',name:['صيدلية '+a[0]+' '+(i+1),a[1]+' Pharmacy '+(i+1)],...z,cls:'ABCC'[i%4],...i%6?at(i+6,.004+i%5*.002):{}};
    s.sites['c'+n]={kind:'pharmacy',name:['صيدلية مستشفى '+a[0],a[1]+' Hospital Pharmacy'],...z,of:'s'+n+'_0',cls:'A'};n++}
  for(let i=0;i<150;i++){const f=F[i%13],g=G[i%11];s.doctors['d'+i]={name:['د. '+f[0]+' '+g[0],'Dr '+f[1]+' '+g[1]],cls:i%12==0?'A':i%5==1?'B':'C',spec:P[i%4],site:pl[(i*7)%18],...i%5==3?{days:[[6,1,3],[0,2,4],[1,4]][i%3]}:{},...i%4==1?{time:'AM'}:i%4==2?{time:'PM'}:{}}}
  // a few work at a hospital in the morning and at the clinics of the same area in the evening
  for(let i=7;i<150;i+=20){const d=s.doctors['d'+i],h=d.site.split('_')[0];Object.assign(d,{site:h+'_0',time:'AM',alt:[{site:h+'_1',time:'PM'}]})}
  s.settings.start=add(today(),-20);
  const flat=o=>Object.fromEntries(Object.entries(o).map(([k,x])=>[k,{...x,area:nm(x.area),city:nm(x.city)}]));
  const{r,len}=fit(s.settings,s.settings.start,{docs:s.doctors,sites:flat(s.sites)});s.settings.len=len;
  s.plan={start:s.settings.start,len,days:r.days,info:info(r)};let k=0;
  for(const d in r.days){const m=s.visits[d.slice(0,7)]??={},x=r.days[d];if(d<today())[...x.d,...x.p,...x.r].forEach((id,i)=>{if(!(++k%19))return;const v=m[d+'_'+id]={at:d+(i%8<5?'T'+String(9+i%5).padStart(2,'0'):'T'+(17+i%3))+':15'};
    if(s.doctors[id]){v.prod='Product '+(k%4+1);if(k%3==0)v.rem='Product '+(k%4+2);if(k%3==1)v.res=['int','yes','smp','no'][k%4];if(k%11==0){v.note='Asked for samples';v.res='smp'}}
    else if(s.sites[id].kind=='pharmacy'){if(k%2)v.order=(k%5+1)*10+' boxes';if(k%7==0)v.note='Prefers credit'}})}
  (r.days[today()]?.d||[]).slice(0,2).forEach((id,i)=>{for(const n of i?[3]:[4,10]){const d=add(today(),-n);(s.visits[d.slice(0,7)]??={})[d+'_@!'+id]={at:d+'T10:20',why:i?'busy':'out'}}});
  Object.keys(r.days).filter(d=>d<today()).forEach((d,i)=>{if(i%2==0)s.units['u'+i]={date:d,name:'Sur - Unit '+(i%3+1),hosp:nm(s.sites[pl[i%18]].name),reg:'1',med:'2',ho:'',msg:'Product '+(i%4+1)}});
  s.events={e1:{kind:'event',title:'Product presentation',date:add(today(),2),time:'11:00',who:'s0_0',made:''},e2:{kind:'rem',title:'',date:add(today(),1),who:'d7',made:''}};
  s.report={name:'Sample Rep',company:'Sample Company'};
  return s}
const info=r=>({need:r.need,cap:r.cap,cut:r.cut,left:r.left,pleft:r.pleft,rshort:r.rshort,lost:r.lost});
function workDays(c,from){const o=[];for(let i=0;i<c.len;i++){const d=add(c.start,i);if(d>=from&&!c.off.includes(dt(d).getDay()))o.push(d)}return o}

/* ---- storage: everything lives in localStorage on this device, the real list in repData and the sample in repSample ---- */
let tellT;
let undoS=null; // everything as it was before the last deletion; any later change drops it
const buzz=(p=15)=>{try{navigator.vibrate?.(p)}catch{}}; // a light touch when something is recorded
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const tell=(t,ms,u)=>{clearTimeout(tellT);$('undo').hidden=!u;$('msg').hidden=!t;$('msgT').textContent=t||'';if(ms)tellT=setTimeout(()=>tell(''),ms)};
const slot=()=>mode=='demo'?'repSample':'repData'; // the sample never touches the real list
function persist(){undoS=null;$('undo').hidden=true;olMark();try{localStorage[slot()]=JSON.stringify(S);if(mode=='local')localStorage.repRev=(+localStorage.repRev||0)+1}catch{tell(L('آخر تعديل ما اتحفظ في الجهاز ده. نزّل نسخة احتياطية هسه.','The last change was not saved on this device. Back up now.'))}}
const patch=(name,o)=>{for(const k in o)o[k]===null?delete S[name][k]:S[name][k]=o[k];persist()};
const setDoc=(name,v)=>{S[name]=v;persist()};
const visit=(date,id,v)=>{const m=date.slice(0,7),k=date+'_'+id;S.visits[m]??={};v?S.visits[m][k]=v:delete S.visits[m][k];persist()};
const isEmpty=s=>!Object.keys(s.doctors).length&&!Object.keys(s.sites).length;
function load(raw){ // throws on anything that is not our data
  const r=JSON.parse(raw),ob=x=>x&&typeof x=='object'&&!Array.isArray(x);
  if(!ob(r)||!ob(r.doctors)||!ob(r.sites)||!ob(r.visits))throw Error('not planner data');
  const tidy=x=>{if(x.days&&!(Array.isArray(x.days)&&x.days.every(z=>z>=0&&z<7)))delete x.days;if(x.time!='AM'&&x.time!='PM')delete x.time;return x};
  for(const d of Object.values(r.doctors)){if(!/^[ABC]$/.test(d.cls))d.cls='C';tidy(d);if(d.alt){d.alt=Array.isArray(d.alt)?d.alt.filter(z=>ob(z)&&r.sites[z.site]).map(tidy):[];if(!d.alt.length)delete d.alt}}
  return{doctors:r.doctors,sites:r.sites,visits:r.visits,units:ob(r.units)?r.units:{},events:ob(r.events)?r.events:{},report:ob(r.report)?r.report:{},plan:ob(r.plan)&&ob(r.plan.days)?r.plan:null,settings:{...DEF(),...r.settings}}}
const kept=k=>{try{return localStorage[k]||null}catch{return null}},keep=(k,v)=>{try{v==null?delete localStorage[k]:localStorage[k]=v}catch{}};
// opens the real list or the sample: the one asked for, else the one used last, else the sample when there is no real list
function connect(m){
  mode=m||(kept('repUse')=='sample'||!kept('repData')&&kept('repUse')!='real'?'demo':'local');
  undoS=null;sel=null;near='';fresh=null;const r=kept(slot());
  try{S=r?load(r):mode=='demo'?demo():blank();olWas=mode=='local'?olFlat(S):null;if(r)olQuiet(morning)}
  catch{S=mode=='demo'?demo():blank();olWas=mode=='local'?olFlat(S):null;if(mode=='local'){keep('repDataDamaged',r);tell(L('البيانات المحفوظة فيها مشكلة. استرجع آخر نسخة احتياطية من الإعدادات.','The saved data is damaged. Restore your last backup from Settings.'))}}
  olQuiet(suggest);render()}
function use(m){keep('repUse',m=='demo'?'sample':'real');tell('');if(m=='local')navigator.storage?.persist?.().catch(()=>{});connect(m)}
function save(name,data,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}
const lastBk=()=>{try{return localStorage.repBackup||''}catch{return''}};
const bkDue=()=>mode=='local'&&!(syOn()&&kept('repSentAt')&&D0(today())-D0(kept('repSentAt').slice(0,10))<7)&&(lastBk()?D0(today())-D0(lastBk())>=7:all().length>=10);
function backup(){
  if(mode=='demo'){tell(L('دي بيانات تجريبية، ما في شي نحفظه لسه.','This is sample data, so there is nothing to back up yet.'),6000);return}
  save('rep-backup-'+today()+'.json',JSON.stringify(S),'application/json');try{localStorage.repBackup=today()}catch{}render()}
async function restore(file){let s; // a backup is always real data
  try{s=load(await file.text())}catch{tell(L('الملف ده ما نسخة احتياطية من البرنامج.','That file is not a backup from this planner.'));return}
  const n=Object.keys(s.doctors).length;if(mode=='demo')use('local');
  if(mode=='local'&&!isEmpty(S)&&!confirm(L(`النسخة فيها ${n} دكتور، وحتمسح كل البيانات الموجودة هسه وتحل محلها. نواصل؟`,`This backup has ${n} doctors. It will replace everything here now. Continue?`)))return;
  S=s;mode='local';olHow='back';persist();olHow='';tell(L('النسخة رجعت.','Backup restored.')+(syOn()&&olGet().cur?L(' وأي شي محفوظ أونلاين وما موجود في النسخة حيرجع براه.',' Anything saved online that is not in the backup will come back by itself.'):''),9000);render()}

/* ---- automatic copy to the app's developer. Off until a connection code is pasted on this device; the code is never in these files ---- */
const CODE=/^https:\/\/script\.google\.com\/(?:a\/macros\/[\w.-]+|macros)\/s\/[\w-]+\/exec#[\w-]{20,}$/;
let syBusy=false,syErr='',syNext=0;
// each device is kept apart at the receiving side: a number made once on this device, and a name people can read
const syDev=()=>{let i=kept('repDev');if(!/^[0-9a-f]{12}$/.test(i||'')){i=[...crypto.getRandomValues(new Uint8Array(6))].map(b=>b.toString(16).padStart(2,'0')).join('');keep('repDev',i)}return i},
  syName=()=>kept('repName')||((S.report?.name||'')+(window.Android?' (app)':' (browser)')).trim();
const syOn=()=>CODE.test(kept('repTo')||''),syDirty=()=>!kept('repSentAt')||kept('repRev')!=kept('repSentRev');
async function sync(now){ // the real list only, a little after each change, and again later when there is no internet
  if(!syOn()||syBusy||!now&&(!syDirty()||Date.now()<syNext))return;
  let d;try{d=load(kept('repData'));if(isEmpty(d))return}catch{return}
  const to=kept('repTo'),[url,key]=to.split('#'),rev=kept('repRev'),own=kept('repName');syBusy=true;syErr='';syShow();
  try{const j=await(await fetch(url,{method:'POST',body:JSON.stringify({key,dev:syDev(),name:syName(),sent:stamp(),data:d}),signal:AbortSignal.timeout(60000)})).json();
    if(!j.ok){if(j.why=='wipe')return wiped(url,key);syErr=['key','gone'].includes(j.why)?j.why:'srv'}else if(kept('repTo')==to){keep('repSentRev',kept('repName')==own?rev:'-');keep('repSentAt',stamp())}}
  catch{syErr='net'}
  syBusy=false;syNext=Date.now()+(syErr?3e5:12e4);syShow()}
// the manager removed this device from the project and asked for its list to be cleared: the real list goes, the sample and the settings of the screen stay
async function wiped(url,key){const dev=syDev();try{for(const k of['repData','repOn','repOnEd','repTo','repRev','repSentRev','repSentAt','repBackup','repName','repUse','repMorning','repDataDamaged','repStat','repStatS'])localStorage.removeItem(k);window.Android?.mirror('')}catch{}
  try{await fetch(url,{method:'POST',body:JSON.stringify({key,dev,done:true}),signal:AbortSignal.timeout(20000)})}catch{}
  keep('repGone','1');location.reload()}
function syShow(){olShow();uShow();saveLine();const on=syOn(),at=kept('repSentAt'),w=at?fmt(dt(at.slice(0,10)),{day:'numeric',month:'short'})+' '+at.slice(11,16):'';
  $('syT').textContent=L('نسخة تلقائية للمطور: ','Automatic copy to the developer: ')+(on?L('شغالة','on'):L('مقفولة','off'));$('syIn').hidden=on;if(document.activeElement!=$('syN'))$('syN').value=kept('repName')||'';$('syNow').hidden=$('syOff').hidden=!on;
  $('syS').textContent=!on?'':(syBusy?L('بنرسل…','Sending…'):syErr=='key'?L('الكود ما صحيح. وقّف وأدخل كود جديد.','The code was not accepted. Stop, then enter a new one.'):syErr=='gone'?L('الجهاز ده اتشال من المشروع، فما بيترسل منه شي. قائمتك لسه هنا في الجهاز.','This device was removed from the project, so nothing is sent from it. Your list is still on this device.'):syErr=='srv'?L('الاستقبال فيه مشكلة. بنحاول تاني.','The receiving side had a problem. It will try again.'):syErr?L('ما قدرنا نرسل: يا النت مقطوع يا جهة الاستقبال ما جاهزة. بنحاول تاني براه.','Could not send: no internet, or the receiving side is not ready. It will try again by itself.'):syDirty()?L('في تعديلات لسه بتترسل.','Recent changes are about to be sent.'):L('كل شي وصل.','Everything has been sent.'))+(w?L(' آخر إرسال: ',' Last sent: ')+w+'.':'')}
$('syGo').onclick=()=>{const c=$('syC').value.trim();if(!CODE.test(c)){$('syS').textContent=L('الكود ده ما كامل. انسخه كله زي ما وصلك.','That code is not complete. Copy all of it, exactly as you received it.');return}
  keep('repTo',c);keep('repSentAt',null);keep('repSentRev',null);$('syC').value='';both(true);syShow()};
$('syN').oninput=()=>{keep('repName',$('syN').value.trim()||null);keep('repSentRev','-')}; // kept while typing: a phone may close the page before the box is left
$('syN').onchange=()=>{$('syN').oninput();both(true);syShow()}; // the new name goes out at once, to the copy and to the list of devices
$('syNow').onclick=()=>both(true);$('syOff').onclick=()=>{for(const k of['repTo','repSentAt','repStat','repStatS'])keep(k,null);syErr='';syShow()};
setInterval(()=>both(),30000);addEventListener('online',()=>{syNext=olNext=0;both()});setTimeout(()=>both(),3000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-olAt>12e4){olAt=0;both()}});

/* ---- the same list online, for the rep's other devices or a new phone. It works through the same connection code, once the developer has given this device to a rep.
   The list is seen as separate records (a doctor, a place, a visit...). Only records that changed are sent, and only what others changed comes back.
   repOn: how far this device has read (cur), and a short mark of every record as it was online (base). repOnEd: when a record was changed here ---- */
const OLK={d:'doctors',s:'sites',u:'units',e:'events'},olNew=()=>({cur:0,rep:'',base:{},wait:{},rev:'-'}),olRead=(k,z)=>{try{return JSON.parse(kept(k))||z}catch{return z}},olGet=()=>({...olNew(),...olRead('repOn',{})});
let olWas=null,olHow='',olBusy=false,olErr='',olTo='',olNext=0,olAt=0;
const both=async now=>{await sync(now);await online(now);const x=syErr||olErr;if(x!=uLast&&x&&!['off','wait','rep','gone'].includes(x))uCount('s',x);uLast=x;await uSend(now)};
/* ---- usage counts, to improve the app: how often a page, a button or a window is used, for how long the app is open, and errors. Only numbers and names of buttons: never what is typed, nor who it is about.
   Only on a device connected to the developer, on the real list, and until it is turned off in Settings. repStat: a record for each day {o: opened, m: minutes, h: [first, last], v: pages, a: buttons, f: windows [opened, saved, left after typing], e: errors, s: sending problems, w: app or web, l: language} ---- */
const uOn=()=>syOn()&&mode=='local'&&kept('repStatOff')!='1',uGet=()=>olRead('repStat',{}),uD=()=>({o:0,m:0,h:[],v:{},a:{},f:{},e:{},s:{}});
let uBusy=false,uNext=0,uAct=0,uLast=''; // uLast: a long time without internet counts once
function uDay(f){if(!uOn())return;try{const all=uGet(),t=today(),d=all[t]??=uD(),h=stamp().slice(11);d.h=[d.h[0]||h,h];d.w=window.Android?'app':'web';d.l=lang;f(d);for(const k of Object.keys(all).sort().slice(0,-30))delete all[k];keep('repStat',JSON.stringify(all))}catch{}}
function uCount(k,n){uDay(d=>{const o=d[k];if(n in o||Object.keys(o).length<60)o[n]=(o[n]||0)+1})}
function uForm(id,i){uDay(d=>{(d.f[id]??=[0,0,0])[i]++})}
async function uSend(now){if(!uOn()||uBusy||!now&&Date.now()<uNext)return;const all=uGet(),sent=olRead('repStatS',{}),days=Object.fromEntries(Object.entries(all).map(([k,v])=>[k,JSON.stringify(v)]).filter(([k,v])=>sent[k]!=olHash(v)));if(!Object.keys(days).length)return;
  const[url,key]=kept('repTo').split('#');uBusy=true;uNext=Date.now()+18e5;
  try{const j=await(await fetch(url,{method:'POST',body:JSON.stringify({op:'use',key,dev:syDev(),days}),signal:AbortSignal.timeout(60000)})).json();
    if(j.ok&&uOn()){for(const k in days)sent[k]=olHash(days[k]);for(const k in sent)if(!(k in all))delete sent[k];keep('repStatS',JSON.stringify(sent))}else if(j.why=='format')uNext=Date.now()+216e5}catch{}uBusy=false} // an older receiving side does not know these yet
function uShow(){const off=kept('repStatOff')=='1';$('usB').textContent=off?L('شغّل','Turn on'):L('وقّف','Turn off');$('usT').textContent=off?L('موقوف. ما بيترسل شي.','Off. Nothing is counted.'):!syOn()?L('بتبدا لما تشغّل النسخة التلقائية للمطور تحت. أرقام بس، بدون أسماء.','Starts when the automatic copy below is on. Numbers only, no names.'):L('أرقام بس: ياتو صفحات وأزرار بتستخدم وكم مرة، والأخطاء. بدون أسماء ولا أي شي بتكتبه.','Numbers only: which pages and buttons are used and how often, and errors. No names and nothing you type.')}
$('usB').onclick=()=>{const off=kept('repStatOff')=='1';keep('repStatOff',off?null:'1');if(!off){keep('repStat',null);keep('repStatS',null)}uShow()};
// minutes: only while the app is on screen and was touched in the last two minutes
for(const e of['pointerdown','keydown','scroll'])addEventListener(e,()=>{uAct=Date.now()},{passive:true,capture:true});
setInterval(()=>{if(!document.hidden&&Date.now()-uAct<12e4)uDay(d=>{d.m=+(d.m+.25).toFixed(2)})},15000);
let uHid=0;document.addEventListener('visibilitychange',()=>{if(document.hidden)uHid=Date.now();else if(Date.now()-uHid>3e5)uDay(d=>{d.o++})});
addEventListener('error',e=>{if(e.message)uCount('e',(e.error?.name||'Error')+' '+String(e.filename||'').split('/').pop().split('?')[0]+':'+e.lineno)}); // where it broke, not the message: a message can hold a piece of the list
addEventListener('unhandledrejection',e=>uCount('e',(e.reason?.name||'Error')+' later'));
function olHash(s){let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}
  a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909);return(4294967296*(2097151&b)+(a>>>0)).toString(36)}
function olFlat(o){const f={};for(const p in OLK)for(const[i,x]of Object.entries(o[OLK[p]]))f[p+'/'+i]=JSON.stringify(x);
  for(const m of Object.values(o.visits))for(const[k,x]of Object.entries(m))f['v/'+k]=JSON.stringify(x);
  f['x/settings']=JSON.stringify(o.settings);if(o.plan)f['x/plan']=JSON.stringify(o.plan);if(Object.keys(o.report).length)f['x/report']=JSON.stringify(o.report);return f}
function olBuild(f){const o=blank();for(const k in f){const p=k[0],i=k.slice(2),x=JSON.parse(f[k]);if(p=='x')o[i]=x;else if(p=='v')(o.visits[i.slice(0,7)]??={})[i]=x;else o[OLK[p]][i]=x}
  // never keep a planned visit to someone who is gone
  for(const d of Object.values(o.plan?.days||{}))for(const c of'dpr')if(d[c]?.some(i=>!o.doctors[i]&&!o.sites[i]))d[c]=d[c].filter(i=>o.doctors[i]||o.sites[i]);
  return load(JSON.stringify(o))}
// what the app changes by itself (the morning's list) gives way to what a person changed on another device
const olQuiet=f=>{const w=olHow;olHow='auto';try{f()}finally{olHow=w}};
// notes the time of every change. Only a deletion noted here is ever sent as a deletion: a list lost from the phone deletes nothing online
function olMark(){if(mode!='local'||!syOn()&&!kept('repOn'))return;const f=olFlat(S),w=olWas||f,ed=olRead('repOnEd',{}),fresh=olHow=='back'&&!olGet().cur;olWas=f;let n=0;
  for(const k of new Set([...Object.keys(f),...Object.keys(w)]))if(f[k]!==w[k]){if(olHow=='back'&&(fresh||!(k in f)))delete ed[k];else ed[k]=olHow=='auto'?ed[k]||.5:Date.now();n++}
  if(n)keep('repOnEd',JSON.stringify(ed))}
const olType=()=>{const a=document.activeElement;return!!document.querySelector('dialog[open]:not(#dMenu)')||a?.matches('textarea,input:not([type=checkbox])')&&!['q','syN','syC'].includes(a.id)};
async function online(now){
  if(!syOn()||olBusy||olType())return;const dirty=kept('repRev')!=olGet().rev||syName()!=olGet().name;
  if(!now&&(Date.now()<olNext||!dirty&&(document.hidden||Date.now()-olAt<6e5)))return;
  const to=kept('repTo'),[url,key]=to.split('#');const name=syName();olBusy=true;olErr='';syShow();let came=0,none=false;
  try{for(let n=0;n<200;n++){
    const raw=kept('repData'),st=olGet(),ed=olRead('repOnEd',{});let f={},some=false;
    if(raw){const o=load(raw);some=!isEmpty(o);f=olFlat(o)}if(!n)none=!some;
    let ch=[],lost=false;for(const k in f){if(st.base[k]!==olHash(f[k]))ch.push([k,f[k],Math.floor(ed[k]||0)])}
    for(const k in st.base)if(!(k in f)){if(ed[k])ch.push([k,null,Math.floor(ed[k])]);else{delete st.base[k];lost=true}}
    if(lost)st.cur=0;if(!some&&!Object.keys(st.base).length&&!ch.some(c=>c[1]===null))ch=[]; // an empty new phone has nothing to add, only to receive
    // places before the doctors in them, and deleted places last
    const w=c=>c[0][0]!='s'?1:c[1]===null?2:0;ch.sort((a,b)=>w(a)-w(b));let size=0;const part=ch.slice(0,300).filter((c,i)=>(size+=(c[1]||'').length)<3e5||!i),rest=ch.length>part.length;
    const j=await(await fetch(url,{method:'POST',body:JSON.stringify({op:'sync',key,dev:syDev(),name,rep:st.rep,cur:st.cur,now:Date.now(),ch:part,rest}),signal:AbortSignal.timeout(60000)})).json();
    if(!j.ok){if(j.why=='wipe')return wiped(url,key);olErr=j.why=='format'?'off':j.why||'srv';
      if(olErr=='rep'){ // the developer typed another name for this device: ask which (asking sends no records and changes nothing), and offer to move there
        const q=await(await fetch(url,{method:'POST',body:JSON.stringify({op:'sync',key,dev:syDev(),name,rep:'',cur:0,now:Date.now(),ch:[],rest:true}),signal:AbortSignal.timeout(60000)})).json(),old=olTo;olTo=q.ok&&q.rep||'';
        if(olTo&&olTo!=old)tell(L(`الجهاز ده بقى باسم «${olTo}». افتح الإعدادات، نسخة تلقائية للمطور، عشان تواصل.`,`This device now has the name “${olTo}”. Open Settings, Automatic copy to the developer, to continue.`),12000)}
      break}if(!Array.isArray(j.rows)){olErr='off';break}
    if(kept('repTo')!=to||olType()&&j.rows.length)break; // asked again later: sending the same thing twice changes nothing
    st.name=name;came+=olTake(j,st,f,part);if(!rest&&!j.more){olAt=Date.now();break}}}
  catch(e){olErr=e instanceof TypeError||e.name=='TimeoutError'||e.name=='SyntaxError'?'net':'srv'}
  olBusy=false;olNext=Date.now()+(olErr=='off'?6e5:olErr=='net'||olErr=='srv'?3e5:12e4);
  if(came){if(mode=='local')render();else if(kept('repUse')!='sample')use('local');if(none&&mode=='local'&&!isEmpty(S))tell(L(`قائمتك رجعت من الأونلاين: ${Object.keys(S.doctors).length} دكتور.`,`Your list came back from online: ${Object.keys(S.doctors).length} doctors.`),12000)}
  syShow()}
// puts an answer into the list on this device; the number of records that changed here
function olTake(j,st,f,part){const raw=kept('repData'),ed=olRead('repOnEd',{}),g=raw?olFlat(load(raw)):{},was={...g},same=k=>g[k]===f[k];let n=0;
  st.rep=j.rep;st.cur=j.cur;st.at=stamp();
  for(const[k,v]of part){if(v===null)delete st.base[k];else st.base[k]=olHash(v);if((g[k]??null)===v)delete ed[k]}
  const rows=new Map(Object.entries(st.wait));for(const[k,v]of j.rows)rows.set(k,v);st.wait={};
  const l=[...rows].filter(([k])=>/^([dsuev]\/.|x\/(plan|settings|report)$)/.test(k)&&!k.includes('__proto__')),gone=k=>k[0][0]=='s'&&k[1]===null;
  const refs=new Set,ref=()=>{for(const k in g)if(k[0]=='d')for(const z of slots(JSON.parse(g[k])))refs.add('s/'+z.site)};
  for(const[k,v]of l.filter(x=>!gone(x))){if(v===null)delete st.base[k];else st.base[k]=olHash(v);
    if(!same(k))continue; // changed here while the answer was on its way: that goes out next
    if(v===null)delete g[k];else g[k]=v;delete ed[k]}
  for(const[k,v]of l)if(k[0]=='d'&&v!==null&&g[k]===v&&!g['s/'+JSON.parse(v).site]){st.wait[k]=v;delete g[k];delete st.base[k]} // its place is not here yet
  ref();for(const[k]of l.filter(gone)){delete st.base[k];if(!same(k))continue;if(refs.has(k)&&g[k])ed[k]=Date.now();else{delete g[k];delete ed[k]}} // a place that still has a doctor here stays, and goes back online
  for(const k of new Set([...Object.keys(g),...Object.keys(was)]))if(g[k]!==was[k])n++;
  let h=g;if(n){const o=olBuild(g);h=olFlat(o);try{localStorage.repData=JSON.stringify(o)}catch{throw Error('full')}keep('repRev',(+kept('repRev')||0)+1);if(mode=='local'){S=o;olWas=h;undoS=null;$('undo').hidden=true;sel=null}}
  for(const k in ed)if(!(k in h)&&!(k in st.base))delete ed[k];
  const left=Object.keys(h).some(k=>st.base[k]!==olHash(h[k]))||Object.keys(st.base).some(k=>!(k in h));
  st.rev=left?'-':kept('repRev');keep('repOnEd',JSON.stringify(ed));keep('repOn',JSON.stringify(st));return n}
function olShow(){const st=olGet(),at=st.at,e=$('syD'),b=$('syMv'),mv=syOn()&&olErr=='rep'&&olTo;e.hidden=!syOn();b.hidden=!mv;b.disabled=olBusy;if(mv)b.textContent=L(`واصل باسم «${olTo}»`,`Continue as “${olTo}”`);
  e.textContent=olBusy?L('قائمتك أونلاين: بنشيك…','Your list online: checking…'):{off:L('القائمة أونلاين لسه ما اتفتحت من جهة المطور.','The online list has not been switched on by the developer yet.'),wait:L('القائمة أونلاين: منتظرين المطور يوافق على الجهاز ده.','Your list online: waiting for the developer to approve this device.'),rep:olTo?L(`الجهاز ده اتربط باسم مندوب تاني: «${olTo}». ما بيترسل شي لحدي ما تضغط الزر تحت. بعدها قائمة الجهاز ده بتتحفظ بالاسم ده، ولو الاسم عنده قائمة أونلاين الاتنين بيتجمعوا.`,`This device was given to another rep name: “${olTo}”. Nothing is sent until you press the button below. This device’s list is then saved under that name. If that name already has a list online, the two are joined.`):L('الجهاز ده اتربط بمندوب تاني، فما اترسل شي. كلّم المطور.','This device was given to another rep, so nothing was sent. Tell the developer.'),key:'',gone:'',net:L('القائمة أونلاين: ما في نت هسه. تعديلاتك محفوظة هنا وبتترسل بعدين.','Your list online: no connection now. Your changes are safe here and go later.')}[olErr]??(olErr?L('القائمة أونلاين فيها مشكلة هسه. تعديلاتك محفوظة هنا، وبنحاول تاني.','The online list had a problem. Your changes are safe here, and it will try again.'):!st.cur&&!at?'':kept('repRev')!=st.rev?L('قائمتك أونلاين: في تعديلات لسه بتترسل.','Your list online: recent changes are about to be sent.'):L('قائمتك محفوظة أونلاين، وبترجع ليك في أي موبايل جديد.','Your list is saved online and comes back on a new phone.'));
  if(at&&!olBusy&&olErr!='rep')e.textContent+=L(' آخر مرة: ',' Last time: ')+fmt(dt(at.slice(0,10)),{day:'numeric',month:'short'})+' '+at.slice(11,16)+'.'}
// start again under the new name: everything here goes there, and what is already there stays unless it was changed here later. The old name's list online is not touched
$('syMv').onclick=()=>{if(!olTo||olErr!='rep'||olBusy)return;keep('repOn',JSON.stringify({...olNew(),rep:olTo}));olTo='';olErr='';online(true)};
/* ---- helpers ---- */
const all=()=>Object.values(S.visits).flatMap(m=>Object.entries(m));
// visits counted: in the plan once there is one, before that in the last 30 days
function stats(plan){const last={},done={},c=plan||built()?S.plan||S.settings:{start:add(today(),-29),len:30},end=add(c.start,c.len);for(const[k,v]of all()){const d=k.slice(0,10),id=k.slice(11);if(id.startsWith('@'))continue;if(!last[id]||d>last[id])last[id]=d;if(d>=c.start&&d<end)done[id]=(done[id]||0)+1}return{last,done}}
const has=(d,id)=>S.visits[d.slice(0,7)]?.[d+'_'+id];
// an attempt: the rep was there and the doctor was not. Kept beside the visits under "@!", which nothing counts as a visit. RES: how a visit went
const away=(d,i)=>has(d,'@!'+i),isM=k=>k.startsWith('@!',11),awaysOf=i=>all().filter(([k])=>k.slice(11)=='@!'+i).sort((a,b)=>b[0].localeCompare(a[0]));
const WHY=()=>({out:L('ما موجود','Not there'),busy:L('مشغول','Too busy'),leave:L('في إجازة','On leave'),shut:L('المكان مقفول','Place was closed')}),RES=()=>({int:L('مهتم','Interested'),yes:L('بيكتبه أصلاً','Already prescribes'),smp:L('داير عينات','Wants samples'),no:L('ما مهتم','Not interested')});
// after two misses in four months: when to try instead. The part of the week they were met in most, else the other part of the day
function awayT(i){const from=add(today(),-120),ms=awaysOf(i).filter(([k])=>k.slice(0,10)>=from),n=ms.length;if(n<2)return'';
  const part=([k,v])=>v.late||!v.at?'':dt(k.slice(0,10)).getDay()+(+v.at.slice(11,13)<12?'AM':'PM'),cnt=l=>l.reduce((o,x)=>{const p=part(x);if(p)o[p]=(o[p]||0)+1;return o},{}),met=cnt(all().filter(([k])=>k.slice(11)==i&&k.slice(0,10)>=from)),bad=cnt(ms),b=Object.keys(met).filter(p=>met[p]>(bad[p]||0)).sort((x,y)=>met[y]-met[x])[0],h=new Set(Object.keys(bad).map(p=>p.slice(1)));
  return L(`ما كان موجود ${n} مرات في آخر 4 شهور.`,`Not there ${n} times in the last 4 months.`)+' '+(b?L(`غالباً بتقابله ${wday(+b[0],'long')} ${timeT(b.slice(1))}.`,`You mostly meet them on ${wday(+b[0],'long')} ${timeT(b.slice(1))}.`):h.size==1?[...h][0]=='AM'?L('جرّبه المساء.','Try the evening instead.'):L('جرّبه الصباح.','Try the morning instead.'):L('اسأل عن أيام شغله واكتبها في بياناته.','Ask which days they work and add them to their details.'))}
// where a doctor is seen on a day: where the visit was recorded, else where it is planned, else the first of their places open that day
function where(i,d){const x=S.doctors[i],v=has(d,i);if(v?.site&&S.sites[v.site])return v.site;if(!x?.alt?.length)return x?.site;const o=openAt(x,d,S.sites),w=S.plan?.days?.[d]?.w?.[i];return o.includes(w)?w:o[0]||x.site}
const atS=(i,s)=>slots(S.doctors[i]).some(z=>z.site==s),pv=(i,s)=>S.doctors[i]?.alt?.length&&s?{site:s}:{}; // pv: with several places, the visit keeps the one it was made at
// morning or evening at that place on that day; nothing when it is any time or both
const when=(i,d,s)=>{const t=new Set(slots(S.doctors[i]).filter(z=>z.site==s&&onDay(z,d)).map(z=>z.time||''));return t.size==1?[...t][0]:''};
const hr=()=>new Date().getHours(),timeT=t=>t=='AM'?L('الصباح','mornings'):t=='PM'?L('المساء','evenings'):'';
const wrongT=(i,s)=>{const w=when(i,today(),s);return w=='AM'&&hr()>=14?L('عادةً بيشتغل الصباح','usually works mornings'):w=='PM'&&hr()<12?L('عادةً بيشتغل المساء','usually works evenings'):''};
// a place seen in both parts of the day has two arrivals; this is the one for now
const arrK=s=>hr()>=14&&stops(today()).some(x=>x.k==s+'~PM')?s+'~PM':s;
const place=s=>[nm(s.area),nm(s.city)].filter(Boolean).join(L('، ',', '));
const KIND=()=>({hospital:L('مستشفى أو مركز','Hospital or centre'),clinic:L('عيادة','Clinic'),pharmacy:L('صيدلية','Pharmacy'),referral:L('عيادة تحويل','Referral clinic')});
const flatSites=()=>Object.fromEntries(Object.entries(S.sites).map(([k,x])=>[k,{...x,area:nm(x.area),city:nm(x.city)}]));
// pharmacies: one that belongs to a hospital, centre or clinic is shown with that place, the others stand alone
const par=i=>{const o=S.sites[i]?.of;return o&&S.sites[o]?o:null},phOf=s=>Object.keys(S.sites).filter(i=>S.sites[i].kind=='pharmacy'&&S.sites[i].of==s);
const solo=i=>{const p=par(i);return!p||!Object.keys(S.doctors).some(i=>atS(i,p))};
let stC=null;const phDue=i=>{const{done,last}=stC||stats();return(done[i]||0)<phNeed(S.sites[i])&&(!last[i]||D0(today())-D0(last[i])>=7)};
// WhatsApp needs the number with the country code; local Sudanese numbers get 249
function waN(t){let n=String(t??'').replace(/[٠-٩]/g,d=>d.charCodeAt(0)-1632).trim(),p=n.startsWith('+');n=n.replace(/\D/g,'');if(!p){if(n.startsWith('00'))n=n.slice(2);else if(/^0\d{9}$/.test(n))n='249'+n.slice(1);else if(/^[19]\d{8}$/.test(n))n='249'+n}n=n.replace(/^2490(?=\d{9}$)/,'249');return n.length>=10&&n.length<=15&&n[0]!='0'?n:''}
const waA=x=>{const n=waN(x?.tel);return n?`<a class="btn wa" href="https://wa.me/${n}" target="_blank" rel="noopener">${L('واتساب','WhatsApp')}${x.who?' · '+esc(x.who):''}</a>`:''};
// events and reminders. "Come back Monday" closes by itself when that doctor is visited on or after the day
const evOpen=e=>!e.done&&!(e.kind=='rem'&&S.doctors[e.who]&&all().some(([k,v])=>k.slice(11)==e.who&&k.slice(0,10)>=e.date&&(v.at||'')>(e.made||'')));
const evs=f=>Object.entries(S.events).filter(([,e])=>evOpen(e)&&f(e)).sort((a,b)=>(a[1].date+(a[1].time||'')).localeCompare(b[1].date+(b[1].time||'')));
const whoN=i=>nm((S.doctors[i]||S.sites[i])?.name),evT=e=>e.title||L('ارجع لـ ','Go back to ')+(whoN(e.who)||L('دكتور','a doctor'));
const promised=(i,from)=>evs(e=>e.who==i&&S.doctors[i]&&e.date>=from).map(x=>x[1].date);
function stops(d){const x=S.plan?.days?.[d]||{d:[],p:[]},ds=[...x.d],ps=[...x.p,...x.r||[]];
  for(const k in S.visits[d.slice(0,7)]||{}){if(!k.startsWith(d))continue;const id=k.slice(isM(k)?13:11);if(S.doctors[id]&&!ds.includes(id))ds.push(id);if(S.sites[id]&&!ps.includes(id))ps.push(id)}
  const ev=evs(e=>e.date==d&&(S.doctors[e.who]||S.sites[e.who])).map(x=>x[1].who);for(const i of ev){const l=S.doctors[i]?ds:['pharmacy','referral'].includes(S.sites[i].kind)?ps:null;if(l&&!l.includes(i))l.push(i)}
  const g={};for(const id of ds){const s=S.doctors[id]&&where(id,d);if(S.sites[s])(g[s]??={id:s,docs:[]}).docs.push(id)}
  // a referral clinic is visited itself and may also have doctors of ours in it
  for(const i of ev)if(S.sites[i]&&S.sites[i].kind!='pharmacy')g[i]??={id:i,docs:[]};
  for(const id of ps)if(S.sites[id]?.kind=='referral')(g[id]??={id,docs:[]}).rf=1;
  for(const x of Object.values(g))x.cp=phOf(x.id);
  for(const id of ps)if(S.sites[id]&&S.sites[id].kind!='referral'&&!g[par(id)])g[id]={id,docs:[],ph:1};
  for(const x of Object.values(g))x.docs.sort((a,b)=>S.doctors[a].cls.localeCompare(S.doctors[b].cls));
  // morning, any time, evening. A place with doctors at both ends of the day is a stop in each; its "any time" doctors go with the morning
  const L0=Object.values(g).flatMap(x=>{const pm=x.docs.filter(i=>when(i,d,x.id)=='PM'),am=x.docs.some(i=>when(i,d,x.id)=='AM');x.k=x.id;x.part=am?'AM':pm.length?'PM':'';
    return am&&pm.length?[{...x,docs:x.docs.filter(i=>!pm.includes(i))},{id:x.id,k:x.id+'~PM',part:'PM',docs:pm}]:[x]});
  for(const x of L0){x.ak=x.k!=x.id&&!has(d,'@'+x.k)&&has(d,'@'+x.id)?.at?.slice(11,13)>=14?x.id:x.k;x.ar=has(d,'@'+x.ak)}
  const ak=x=>nm(S.sites[x.id].city)+nm(S.sites[x.id].area),out=[];
  // stops already started come first in the order they happened
  const at=x=>[x.ar,(x.ph||x.rf)&&has(d,x.id),...[...x.docs,...x.cp||[]].map(i=>has(d,i)||away(d,i))].filter(Boolean).map(v=>v.at||'').sort()[0];
  for(const part of['AM','','PM']){const l=L0.filter(x=>x.part==part);for(const x of l)x.on=at(x);out.push(...l.filter(x=>x.on!=null).sort((a,b)=>a.on.localeCompare(b.on)));l.splice(0,l.length,...l.filter(x=>x.on==null));
  // then keep one area together, nearest known location next; the first stop is the closest to where the day starts
  while(l.length){const p=out.at(-1);l.sort((a,b)=>{if(!p){const f=z=>from0&&d==today()&&hasLoc(S.sites[z.id])?km(from0,S.sites[z.id]):1e4;return!a.ph-!b.ph?!b.ph-!a.ph:f(a)-f(b)||b.docs.length-a.docs.length}const f=z=>{const s=S.sites[z.id],t=S.sites[p.id];return(ak(z)==ak(p)?0:1e3)+(hasLoc(s)&&hasLoc(t)?km(s,t):z.ph?60:50)};return f(a)-f(b)});out.push(l.shift())}}
  return out}
// the weekdays a doctor works, in the order of the week here
const WK=[6,0,1,2,3,4,5],wday=(i,w='short')=>fmt(new Date(2026,0,4+i),{weekday:w}),dayT=d=>d?.days?.length?WK.filter(i=>d.days.includes(i)).map(i=>wday(i)).join(L('، ',', ')):'',
  slotT=z=>[dayT(z),timeT(z.time)].filter(Boolean).join(' '),daysT=d=>d?.alt?.length?slots(d).filter(z=>S.sites[z.site]).map(z=>whoN(z.site)+(slotT(z)?` (${slotT(z)})`:'')).join(L('، ',', ')):d?slotT(d):'';
const offT=(i,d)=>S.doctors[i]&&d&&!works(S.doctors[i],d)?L(`${nm(S.doctors[i].name)} ما بيشتغل يوم ${wday(dt(d).getDay(),'long')}. أيامه: ${daysT(S.doctors[i])}.`,`${nm(S.doctors[i].name)} does not work on ${wday(dt(d).getDay(),'long')}. Works ${daysT(S.doctors[i])}.`):'';
const never=d=>!!d&&slots(d).every(z=>z.days?.length&&z.days.every(x=>S.settings.off.includes(x)));
// "Sun Tue", "Sun-Thu", "الأحد والثلاثاء", "الأحد إلى الخميس"; null when a word is not a day
function parseDays(t){const W=[/^(sun|(ال)?ا?حد)/,/^(mon|(ال)?ا?[تث]نين)/,/^(tue|(ال)?[تث]لا?[تث])/,/^(wed|(ال)?اربع)/,/^(thu|(ال)?خميس)/,/^(fri|(ال)?جمع)/,/^(sat|(ال)?سبت)/],o=new Set;let p=null,r=false;
  const s=norm(t).replace(/[-–]|\bto\b|(^|\s)(الي|الى|لحد|لغايه)(?=\s)/g,' - ');if(/^(daily|all|every|any|يوميا|كل|اي)/.test(s))return[];
  for(const w of s.split(/[\s,،;\/+&|.]+/)){if(!w||/^(and|و|يوم|ايام)$/.test(w))continue;if(w=='-'){r=p!=null;continue}
    let i=W.findIndex(x=>x.test(w));if(i<0)i=W.findIndex(x=>x.test(w.replace(/^و/,'')));if(i<0)return null;
    if(r)for(let k=p;k!=i;k=(k+1)%7)o.add(k);o.add(i);p=i;r=false}
  return o.size==7?[]:[...o].sort()}
// AM/PM or morning/evening written among the days; both or neither means any time
function parseTime(t){const s=norm(t),a=/(^|[^a-z])(am|mornings?)(?![a-z])|صباح/.test(s),p=/(^|[^a-z])(pm|evenings?)(?![a-z])|مسا/.test(s);return a==p?'':a?'AM':'PM'}
const noTime=t=>norm(t).replace(/(^|[^a-z])(am|pm|mornings?|evenings?)(?![a-z])/g,'$1').replace(/[^\s,،;\/+&|.]*(صباح|مسا)[^\s,،;\/+&|.]*/g,'');
// the next planned visit to a doctor, after day ex; and the same in words, or why there is none
const inPlan=()=>S.plan&&today()>=S.plan.start&&today()<add(S.plan.start,S.plan.len),sday=d=>fmt(dt(d),{weekday:'short',day:'numeric',month:'short'});
const nextV=(i,ex='')=>[...Object.keys(S.plan?.days||{}).filter(d=>S.plan.days[d].d.includes(i)),...promised(i,today())].filter(d=>d>=today()&&d>ex&&!has(d,i)).sort()[0];
const around=n=>n<=today()?L('مستحق زيارة','due for a visit'):L('الزيارة الجاية حوالي ','next visit around ')+sday(n);
function nextT(i,ex,only){const n=nextV(i,ex);if(!built()&&!promised(i,today()).some(d=>d>ex)){const g=(!ex||has(ex,i))&&dueDay(i);return g?around(g):''}if(n)return L('الزيارة الجاية ','next visit ')+sday(n);if(only||!built()||!inPlan()||!S.doctors[i])return'';
  const f=FR()[S.doctors[i].cls]||0,k=stats().done[i]||0;
  if(k<f&&never(S.doctors[i]))return L('أيامه كلها أيام إجازتك','works only on your days off');
  return k>=f?L('زياراته في البلان ده كملت','all visits in this plan done'):missed()?L('الزيارة الجاية لسه ما اتحددت، اضغط "وزّع الباقي"','next visit not set yet, press Rearrange the days left'):L('ما فضل يوم مناسب ليه في البلان ده','no suitable day left in this plan')}
/* ---- plan and grow: until the full plan is built, each working morning gets one area, with who is due there and room for new doctors ---- */
const perT=()=>built()?L('في البلان ده','in this plan'):L('في آخر 30 يوم','in the last 30 days'),akey=x=>nm(x.city)+'|'+nm(x.area),every=i=>Math.round(30/(FR()[S.doctors[i].cls]||1));
// the day a doctor should be seen again: A and B about every 15 days, C once a month
const dueDay=i=>{const l=(stC||stats()).last[i];return l&&S.doctors[i]&&FR()[S.doctors[i].cls]?add(l,every(i)):''};
function dueNow(st=stats()){const t=today(),f=FR(),wait=new Set(evs(e=>S.doctors[e.who]&&e.date>t).map(x=>x[1].who));
  return Object.keys(S.doctors).filter(i=>{const d=S.doctors[i],n=f[d.cls]||0,age=st.last[i]?D0(t)-D0(st.last[i]):99;return slots(d).some(z=>S.sites[z.site])&&!wait.has(i)&&!away(t,i)&&works(d,t)&&(st.done[i]||0)<n&&age>=Math.floor(30/n*.65)})
    .sort((a,b)=>S.doctors[a].cls.localeCompare(S.doctors[b].cls)||(st.last[a]||'').localeCompare(st.last[b]||''))}
// areas, the best one for today first: promised visits, then who is due (A before B before C), then the area not worked for longest
function areaRank(){const t=today(),st=stats(),A={};
  for(const[i,x]of Object.entries(S.sites))(A[akey(x)]??={at:i,city:nm(x.city),area:nm(x.area),due:[],ago:99,s:0});
  for(const i in st.last){const x=S.sites[S.doctors[i]?where(i,st.last[i]):i];if(x){const a=A[akey(x)];a.ago=Math.min(a.ago,D0(t)-D0(st.last[i]))}}
  for(const i of dueNow(st))for(const k of new Set(openAt(S.doctors[i],t,S.sites).filter(s=>S.sites[s]).map(s=>akey(S.sites[s])))){const a=A[k],late=st.last[i]?(D0(t)-D0(st.last[i]))/every(i):2;a.due.push(i);if(a.due.length<=S.settings.per)a.s+={A:3,B:2,C:1}[S.doctors[i].cls]*(late<.8?.2:Math.min(2,late))}
  for(const[,e]of evs(e=>e.date==t)){const x=S.sites[S.doctors[e.who]?where(e.who,t):e.who];if(x)A[akey(x)].s+=20}
  for(const a of Object.values(A))a.s+=Math.min(14,a.ago)/14*1.5;
  return Object.values(A).sort((a,b)=>b.s-a.s||a.area.localeCompare(b.area))}
const offDay=()=>S.settings.off.includes(dt(today()).getDay());
// today's area: the one suggested or chosen, else where the first visit was
function dayArea(){const t=today(),x=S.plan?.days?.[t],k=x?.at||Object.entries(S.visits[t.slice(0,7)]||{}).filter(([k])=>k.startsWith(t)&&!isM(k)).sort((a,b)=>(a[1].at||'').localeCompare(b[1].at||'')).map(([k])=>k.slice(11).replace('@','')).map(i=>S.doctors[i]?where(i,t):i)[0],s=S.sites[k];return s?{at:k,city:nm(s.city),area:x?.at&&x.all?'':nm(s.area)}:null}
// the place to see a doctor today when working in that area; and the same for a whole list, kept only for those with several places
const spot=(i,ok)=>{const o=openAt(S.doctors[i],today(),S.sites);return o.find(s=>S.sites[s]&&ok(S.sites[s]))||o[0]||S.doctors[i].site};
const spots=(l,f)=>{const w=Object.fromEntries(l.filter(i=>S.doctors[i]?.alt?.length).map(i=>[i,f(i)]));return Object.keys(w).length?{w}:{}};
function growTo(city,area,say){
  const t=today(),c=S.settings,st=stats(),old=S.plan?.days?.[t]||{},isA=x=>nm(x.city)==city&&(!area||nm(x.area)==area),siteOf=i=>S.sites[S.doctors[i]?spot(i,isA):i],inA=i=>{const x=siteOf(i);return x&&isA(x)},at=Object.keys(S.sites).find(inA);
  if(!at)return;
  const seen=Object.keys(S.visits[t.slice(0,7)]||{}).filter(k=>k.startsWith(t)&&k[11]!='@').map(k=>k.slice(11)),stay=(l,ok)=>[...new Set([...(l||[]).filter(i=>has(t,i)||has(t,'@'+(S.doctors[i]?where(i,t):i))),...seen])].filter(ok),
    fill=(k,ids,max)=>[...k,...ids.filter(i=>!k.includes(i)&&inA(i)).slice(0,Math.max(0,max-k.length))],kind=k=>Object.keys(S.sites).filter(i=>S.sites[i].kind==k).sort((a,b)=>(S.sites[a].cls||'D').localeCompare(S.sites[b].cls||'D')||(st.last[a]||'').localeCompare(st.last[b]||''));
  const before=JSON.stringify(S),P=planOr(),kd=stay(old.d,i=>S.doctors[i]),d=fill(kd,dueNow(st),c.per),p=fill(stay(old.p,i=>S.sites[i]?.kind=='pharmacy'),kind('pharmacy').filter(i=>solo(i)&&phDue(i)),c.pper),r=fill(stay(old.r,i=>S.sites[i]?.kind=='referral'),kind('referral').filter(i=>!st.last[i]||D0(t)-D0(st.last[i])>=7),c.rper);
  setDoc('plan',{...P,days:{...P.days,[t]:{d,p,r,at,...spots(d,i=>kd.includes(i)?where(i,t):spot(i,isA)),...area?{}:{all:1}}}});
  if(say){undoS=before;const n=d.filter(i=>!has(t,i)).length;tell(L(`منطقة اليوم: ${area||city}. ${n} دكاترة مستحقين، ومكان لـ ${Math.max(0,c.per-d.length)} جداد.`,`Today’s area: ${area||city}. ${n} doctors due, room for ${Math.max(0,c.per-d.length)} new ones.`),15000,true)}}
function suggest(){const t=today();if(built()||isEmpty(S)||offDay()||S.plan?.days?.[t]?.at||Object.keys(S.visits[t.slice(0,7)]||{}).some(k=>k.startsWith(t)))return;const a=areaRank()[0];if(a)growTo(a.city,a.area)}
// enough known doctors to fill about 70% of a month: time for the full plan
const enough=()=>{const c={...S.settings,len:MINL,start:today()},f=FR();return Object.values(S.doctors).reduce((n,d)=>n+(f[d.cls]||0),0)>=.7*capOf(c,workDays(c,c.start).length)};
function growH(st){const a=dayArea(),l=areaRank(),ds=st.flatMap(s=>s.docs),due=ds.filter(i=>!has(today(),i)&&!away(today(),i)),room=Math.max(0,S.settings.per-ds.length),me=a&&l.find(x=>x.city==a.city&&(x.area==a.area||!a.area)),alt=l.filter(x=>!a||x.city!=a.city||x.area!=a.area).slice(0,3),none=TERR.filter(t=>!Object.values(S.sites).some(x=>terr(nm(x.city))==t)).map(nm);
  const about=(me&&!ds.length?me.ago<99?L(`ما في زول مستحق هسه. آخر مرة اشتغلت هنا قبل ${me.ago} يوم.`,`Nobody is due right now. You last worked here ${me.ago} days ago.`):L('لسه ما اشتغلت هنا.','You have not worked here yet.'):L('البرنامج بيقترح المنطقة الفيها أكتر دكاترة مستحقين، أو الما مشيتها من زمن.','The app suggests the area with the most doctors due, or the one you have not worked for longest.'))+(none.length?' '+L(`لسه ما في أماكن محفوظة في ${none.join(' و')}. لو مشيت هناك، سجّل أول مكان وبيدخل الاقتراحات.`,`Nothing is saved in ${none.join(' and ')} yet. Register the first place there and it joins the suggestions.`):'');
  return`<div class="near" id="grow">${tip('grow',`<span class="now">${L('منطقة اليوم','Today’s area')}</span>`,about)}<h2>${a?esc([a.area,a.city].filter(Boolean).join(L('، ',', '))):offDay()?L('الليلة إجازتك','Today is your day off'):L('اختار منطقة','Choose an area')}</h2>
  ${a?`<p><b>${L('مستحقين زيارة: ','Due for a visit: ')}${due.length}</b>${due.length?' · '+esc(due.map(i=>nm(S.doctors[i].name)).join(L('، ',', '))):''}</p><p><b>${L('دكاترة جداد: ','New doctors: ')}</b>${room?L(`مكان لـ ${room}. سجّل كل زول تقابله.`,`room for ${room}. Register everyone you meet.`):L('يومك مليان.','your day is full.')}</p>`:''}
  ${a&&room?`<div class="row"><button class="${st.length?'':'p'}" data-a="reg">${L('سجّل دكتور جديد','Register a new doctor')}</button></div>`:''}
  ${alt.length?`<p>${a?L('أو غيّرها لـ:','Or change to:'):''}</p><div class="row">${alt.map(x=>`<button data-a="garea" data-k="${esc(x.city+'|'+x.area)}">${esc(x.area)}${x.due.length?` (${x.due.length})`:''}</button>`).join('')}</div>`:''}
  ${enough()?`<div class="also"><p>${L('قائمتك بقت كافية لبلان شهر كامل.','Your list is now long enough for a full month’s plan.')}</p><button data-a="set">${L('اعمل البلان الكامل','Build the full plan')}</button></div>`:''}</div>`}
// a change that affects who is due (new doctor, class, unplanned visit) moves the coming days at once; today's list stays
// today's list alone (made by adding doctors while working) is not a plan yet
const built=()=>!!S.plan&&(S.plan.sig!=null||S.plan.info?.need>0);
const replan=()=>{if(inPlan()&&(S.plan.sig!=null||S.plan.info?.need>0))make(true)};
const pct=(a,b)=>b?Math.min(100,Math.round(a/b*100)):0;

// planned but not made since the last (re)plan; an extra visit to the same doctor makes up for one
function missed(){const c=S.plan,t=today(),n={};if(!built())return 0;const from=c.since||c.start,td=c.days[t]?.d||[];
  for(const d in c.days)if(d>=from&&d<t)for(const i of c.days[d].d)if(S.doctors[i]&&!away(d,i))n[i]=(n[i]||0)+1; // one who was not there has been moved already
  for(const[k]of all()){const d=k.slice(0,10),i=k.slice(11);if(n[i]&&d>=from&&(d<t||d==t&&!td.includes(i)))n[i]--}
  return Object.values(n).reduce((a,b)=>a+b,0)}

/* ---- the morning: move missed visits by itself, then say where to go ---- */
let from0=null;
const altK=d=>(d.alt||[]).map(z=>'/'+z.site+(z.days||'')).join('');
const sig=()=>{let h=0;for(const c of Object.keys(S.doctors).sort().map(i=>i+S.doctors[i].cls+S.doctors[i].site+(S.doctors[i].days||'')+altK(S.doctors[i])).concat(Object.keys(S.sites).filter(i=>S.sites[i].kind=='referral').sort(),Object.keys(S.sites).filter(i=>S.sites[i].kind=='pharmacy'&&(S.sites[i].cls=='A'||par(i))).map(i=>i+(S.sites[i].cls||'')+(par(i)||'')).sort()).join())h=(h*31+c.charCodeAt(0))|0;return h};
// a visit that was not on that day's list means later visits to that doctor should move
const extra=()=>all().some(([k])=>{const d=k.slice(0,10),i=k.slice(11);return S.doctors[i]&&d>=S.plan.since&&d<today()&&!S.plan.days[d]?.d.includes(i)});
function morning(){const t=today(),mk=mode=='demo'?'repMorningS':'repMorning';
  if(kept(mk)==t)return;keep(mk,t);
  if(!built())return; // the list is still being collected from daily work; the plan starts when "Build the plan" is pressed
  if(!S.plan?.since||t<S.plan.start||t>=add(S.plan.start,S.plan.len))return;
  // a promised day that passed without the visit: that doctor is due again
  const lapsed=evs(e=>S.doctors[e.who]&&e.date<t&&e.date>=S.plan.since).length;
  const n=missed();if(!n&&!lapsed&&!extra()&&S.plan.sig==sig())return;make();
  if(!n)tell(L('حدثنا البلان حسب زياراتك وقائمتك الجديدة.','The plan was updated for your recent visits and list changes.'),8000);
  else tell(L(`${n} زيارة فاتت، وزعناها على باقي البلان. لو كنت زرتهم ونسيت التيك، ارجع لليوم داك واعمل التيك، وبعدها "وزّع الباقي من جديد" من البلان.`,`${n} missed visits were moved into the rest of the plan. If you did make them and forgot to tick, go back to that day, tick them, then press Rearrange the days left in Plan.`))}
const dest=x=>hasLoc(x)?x.lat+','+x.lng:nm(x.name)+' '+place(x),maps='https://www.google.com/maps/dir/?api=1&destination=';
// the card at the top of Today: always one thing to do now, worked out from what has been ticked so far
const waiting=s=>(s.ph||s.rf)&&!has(day,s.id)?[s.id,...s.docs.filter(i=>!has(day,i)&&!away(day,i))]:[...s.docs.filter(i=>!has(day,i)&&!away(day,i)),...(s.cp||[]).filter(i=>!has(day,i)&&phDue(i))];
// after 2 in the afternoon the morning doctors have most likely left, so they come last
function nowS(st){const open=st.filter(s=>s.on==null),left=hr()>=14?[...open.filter(s=>s.part!='AM'),...open.filter(s=>s.part=='AM')]:open;return{left,nx:left[0],at:st.filter(s=>s.ar).sort((a,b)=>a.on.localeCompare(b.on)).at(-1)}}
// the same step in a bar above the menu, within reach of the thumb, for as long as the card's own button is out of sight
function actH(st,grow){const{nx,at}=nowS(st),bar=(t,n,b)=>`<div class="w"><span><small>${t}</small><b>${n}</b></span>${b}</div>`,w=at?waiting(at).length:0;
  if(w)return bar(L('إنت في','You are at'),esc(nm(S.sites[at.id].name)),`<button class="p" data-a="show" data-i="${esc(at.k)}">${L(`باقي ${w}`,`${w} to tick`)}</button>`);
  if(nx){const x=S.sites[nx.id];return bar(L('المكان الجاي','Next place'),esc(nm(x.name)),`<a class="btn dirB" href="${esc(maps+encodeURIComponent(dest(x)))}" target="_blank" rel="noopener" aria-label="${L('الطريق','Directions')}">${ic('pin')}</a><button class="p" data-a="arr" data-i="${esc(nx.ak)}">${L('وصلت','I’m here')}</button>`)}
  if(st.length)return bar(L('أماكن اليوم','Today’s places'),L('وصلتها كلها','All reached'),`<button class="p" data-a="rep">${L('التقرير','Report')}</button>`);
  return grow&&document.querySelector('#grow [data-a=reg]')?bar(L('قابلت دكتور؟','Met a doctor?'),L('سجّله في ثواني','Add them in seconds'),`<button class="p" data-a="reg">${L('سجّل','Register')}</button>`):''}
const barO=new IntersectionObserver(l=>document.body.classList.toggle('step',!!$('act').innerHTML&&!l.at(-1).isIntersecting),{rootMargin:'-60px 0px -70px'});
function goH(st){
  const{left,nx,at}=nowS(st),nowT=`<span class="now">${L('اعمل ده هسه','Do this now')}</span>`,now=`<p>${nowT}</p>`;
  const np=st.flatMap(s=>s.docs).filter(i=>has(day,i)&&!has(day,i).prod),prod=np.length?`<div class="also"><p>${L(`لسه ما كتبت المنتج الرئيسي لـ ${np.length} من الدكاترة الزرتهم. فورم الشركة محتاجه.`,`The main product is not written yet for ${np.length} of the doctors you met. The company form needs it.`)}</p><button data-a="edit" data-i="${esc(day+'_'+np[0])}">${L('اكتبه لـ ','Write it for ')}${esc(nm(S.doctors[np[0]].name))}</button></div>`:'';
  if(at&&waiting(at).length){const w=waiting(at),x=nx&&S.sites[nx.id];
    return`<div class="go">${tip('goat',nowT,at.ph?'':L('الدكتور ما موجود؟ اضغط "ما موجود" جنب اسمه، والبرنامج بيحوله ليوم تاني.','Doctor not there? Press Not there beside the name and the app moves the visit to another day.'))}<h2>${L('إنت في ','You are at ')}${esc(nm(S.sites[at.id].name))}</h2><p>${at.ph?L('علّم على الصيدلية بعد ما تزورها.','Tick the pharmacy once you have visited it.'):L(`علّم على كل زول قابلته. باقي ${w.length} هنا.`,`Tick everyone you meet. ${w.length} left here.`)}</p>
    <div class="cta"><button class="p" data-a="show" data-i="${esc(at.k)}">${L('وريني القائمة هنا','Show the list here')}</button></div>${x?`<div class="also"><p>${L('لما تخلص، المكان الجاي: ','When you finish, next is ')}<b>${esc(nm(x.name))}</b></p><a class="btn" href="${esc(maps+encodeURIComponent(dest(x)))}" target="_blank" rel="noopener">${L('الطريق للمكان الجاي','Directions to next place')}</a></div>`:''}${prod}</div>`}
  if(!nx){const un=st.flatMap(waiting).length,aw=st.flatMap(s=>s.docs).filter(i=>!has(day,i)&&away(day,i)).length,ds=st.flatMap(s=>s.docs).filter(i=>has(day,i)||!away(day,i)),hs=Object.entries(S.visits[day.slice(0,7)]||{}).filter(([k,v])=>k.startsWith(day)&&v.at&&!v.late).map(e=>e[1].at.slice(11,16)).sort(),w=nextW(),tl=(t,v)=>`<div><small>${t}</small><b>${v}</b></div>`;
    // the end of the day: what was done, and the report one tap away when nothing is missing from it
    return`<div class="go ${un?'':'win'}">${un?now:`<p><span class="now">${L('يوم موفق','Well done')}</span></p>`}<h2>${un?L('وصلت كل أماكن اليوم','You have reached every place today'):L('قائمة اليوم خلصت','Today’s list is done')}</h2><div class="vt">${ds.length?tl(L('الدكاترة','Doctors'),L(`${ds.filter(i=>has(day,i)).length} من ${ds.length}`,`${ds.filter(i=>has(day,i)).length} of ${ds.length}`)):''}${aw?tl(L('ما كانوا موجودين','Not there'),aw):''}${hs.length>1?tl(L('من – إلى','From – to'),`<bdi dir="ltr">${hs[0]} – ${hs.at(-1)}</bdi>`):''}${w?tl(L('يوم الشغل الجاي','Next working day'),esc([fmt(dt(w[0]),{weekday:'short',day:'numeric',month:'short'}),w[1][0]].filter(Boolean).join(L('، ',', ')))):''}</div><p>${un?L(`في ${un} ما علّمت عليهم. لو زرتهم علّم عليهم تحت.`,`${un} are not ticked. If you did visit them, tick them below.`):L('كل زيارات اليوم اتسجلت.','Every visit today is recorded.')} ${!built()&&st.flatMap(s=>s.docs).length<S.settings.per?L('لو لسه عندك وقت، فتّش على دكاترة جداد في المنطقة.','If you still have time, look for new doctors in the area.'):''} ${L('بعدها جهّز تقرير اليوم.','Then prepare today’s report.')}</p><div class="cta">${un||np.length?'':`<button class="p" data-a="sendD">${L('أرسل تقرير اليوم','Send today’s report')}</button>`}<button class="${un||np.length?'p':''}" data-a="rep">${L('افتح تقرير اليوم','Open today’s report')}</button></div>${prod}</div>`}
  const ars=[...new Set(left.filter(s=>!s.ph).map(s=>nm(S.sites[s.id].area)))],ds=left.flatMap(s=>s.docs),a=ds.filter(i=>S.doctors[i].cls=='A').length,ph=left.filter(s=>s.ph).length+left.flatMap(s=>s.cp||[]).filter(phDue).length,rf=left.filter(s=>s.rf).length,x=S.sites[nx.id],begun=left.length<st.length;
  const r=left.map(s=>S.sites[s.id]).filter(hasLoc).slice(0,10),route=r.length>1&&maps+encodeURIComponent(dest(r.at(-1)))+'&waypoints='+encodeURIComponent(r.slice(0,-1).map(dest).join('|'));
  return`<div class="go">${tip('go',nowT,L('اضغط "الطريق" عشان الخريطة توصلك. لما تصل اضغط "وصلت".','Press Directions and the map takes you there. When you arrive, press I’m here.')+' '+L(`الباقي اليوم: ${ds.length} دكاترة${a?` (${a} كلاس A\u200f)`:''} و${rf} عيادات تحويل و${ph} صيدليات`,`Left today: ${ds.length} doctors${a?` (${a} class A)`:''}, ${rf} referral clinics and ${ph} pharmacies`)+(ars.length?L(' في ',' in ')+esc(ars.join(L('، ',', '))):'')+'.')}<h2>${begun?L('امشي للمكان الجاي: ','Go to the next place: '):L('ابدأ بـ ','Start at ')}${esc(nm(x.name))}</h2><p class="mut">${esc(nm(x.area))}${nx.docs.length?' · '+esc(nx.docs.map(i=>nm(S.doctors[i].name)).join(L('، ',', '))):''}${nx.part?' · '+(nx.part=='AM'?L('الصباح','morning'):L('المساء','evening')):''}</p>
  <div class="cta"><button class="p" data-a="arr" data-i="${esc(nx.ak)}">${L('وصلت','I’m here')}</button><a class="btn" href="${esc(maps+encodeURIComponent(dest(x)))}" target="_blank" rel="noopener">${L('الطريق','Directions')}</a></div><div class="row lk">${route?`<a class="btn" href="${esc(route)}" target="_blank" rel="noopener">${r.length<left.length?L(`مشوار ${r.length} أماكن في الخريطة`,`Map route for ${r.length} stops`):L('المشوار كله في الخريطة','Whole route on the map')}</a>`:''}${gps&&!begun&&!from0?`<button data-a="order">${L('رتّب من موقعي','Start from where I am')}</button>`:''}</div>${prod}</div>`}
const collT=()=>L(`لحدي هسه ${Object.keys(S.doctors).length} دكاترة و${Object.values(S.sites).filter(x=>x.kind=='pharmacy').length} صيدليات. سجّل كل زول تزوره، ولما القائمة تكفي اعمل البلان.`,`So far: ${Object.keys(S.doctors).length} doctors and ${Object.values(S.sites).filter(x=>x.kind=='pharmacy').length} pharmacies. Register everyone you visit, and build the plan once the list is long enough.`);
// first days: the three steps to a working plan, with the finished ones marked
function setupH(){const s=isEmpty(S)?0:!built()?1:2;if(s==2)return'';
  return`<ol class="steps">${[[L('أدخل الدكاترة','Add your doctors'),L('الاسم والكلاس والمستشفى والمنطقة. الصقهم من Excel، أو أضفهم واحد واحد وإنت شغال.','Name, class, hospital and area. Paste them from Excel, or add them one by one as you work.')],[L('افتح "اليوم" كل صباح','Open Today every morning'),L('بيقترح ليك منطقة: منو مستحق زيارة هناك، وكم دكتور جديد تفتش عليه.','It suggests an area: who is due for a visit there, and how many new doctors to look for.')],[L('اعمل البلان الكامل لما القائمة تكفي','Build the full plan when the list is long enough'),L('وقتها البرنامج بيوزع الدكاترة على أيام الشهر حسب المنطقة والكلاس.','The app then spreads the doctors over the month by area and class.')]].map(([t,x],i)=>`<li class="${i<s?'ok':i==s?'on':''}"><b>${t}${i<s?' ✓':''}</b><span class="mut">${x}</span></li>`).join('')}</ol>`}
const nextW=()=>{const d=Object.keys(S.plan?.days||{}).sort().find(d=>d>today()&&S.plan.days[d].d.length);return d&&[d,[...new Set(S.plan.days[d].d.map(i=>nm(S.sites[where(i,d)]?.area)).filter(Boolean))]]};
function nextH(){const w=nextW();if(!w)return'';const[d,ar]=w;
  return`<p>${L('يوم الشغل الجاي: ','Next working day: ')}${esc(fmt(dt(d),{weekday:'long',day:'numeric',month:'long'})+(ar.length?L('، ',', ')+ar.join(L('، ',', ')):''))}</p>`}

/* ---- a newer version on the website: asked for in Settings, and quietly when the page is opened again after a while. The Android app has its own way, in android.js ---- */
let upSt='',upAt=Date.now();
function upShow(){if(window.Android)return;const w=$('upW').hidden?'':$('upT').textContent;$('upN').hidden=upSt!='new';$('upC').textContent=upSt=='new'?L('افتحها','Open it'):L('شيك','Check');
  $('upS').textContent={busy:L('بنشيك…','Checking…'),same:L('عندك آخر نسخة.','You have the latest version.'),new:L('في نسخة جديدة جاهزة.','A new version is ready.'),fail:L('ما قدرنا نشيك. اتأكد من النت.','Could not check. Are you online?'),file:L('إنت فاتح الملف من الجهاز، فما في تحديث. التحديث للموقع بس.','This page was opened from a file. Updates are only for the website.')}[upSt]||w}
async function upCheck(quiet){if(window.Android||upSt=='new'||upSt=='busy')return;if(!location.protocol.startsWith('http')){if(!quiet){upSt='file';upShow()}return}
  const was=upSt;upAt=Date.now();if(!quiet){upSt='busy';upShow()}
  try{const h=await fetch('./?v='+Date.now(),{method:'HEAD',cache:'no-store',signal:AbortSignal.timeout(20000)}),t=Date.parse(h.headers.get('Last-Modified'));if(!h.ok||!t)throw 0;/* GitHub's servers stamp one update a few seconds apart */upSt=t>Date.parse(document.lastModified)+20000?'new':quiet?was:'same'}catch{upSt=quiet?was:'fail'}upShow()}
if(!window.Android){$('upC').onclick=()=>upSt=='new'?location.reload():upCheck();setTimeout(()=>upCheck(true),4000);setInterval(()=>!document.hidden&&Date.now()-upAt>6e5&&upCheck(true),6e4);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-upAt>12e4)upCheck(true)})}
// the strip says a version is ready (website or Android): ask once, never on top of a window that is being filled in. "Later" keeps the strip, and it asks again the next time the app is opened
let upAsked=false;
setInterval(()=>{if(!upAsked&&!$('upN').hidden&&!document.hidden&&!document.querySelector('dialog[open]')){upAsked=true;open('dUp')}},1000);
document.addEventListener('visibilitychange',()=>{if(document.hidden){upAsked=false;$('dUp').close()}});

/* ---- render ---- */
function render(){
  document.documentElement.lang=lang;document.documentElement.dir=lang=='ar'?'rtl':'ltr';$('lang').textContent=lang=='ar'?'English':'العربية';
  document.querySelectorAll('[data-en]').forEach(e=>{if(e.placeholder&&e.id=='q'){e.placeholder=L('ابحث','Search');return}e.dataset.ar??=e.textContent;e.textContent=L(e.dataset.ar,e.dataset.en)});
  document.body.classList.toggle('nohelp',!help);$('help').textContent=help?L('اخفي','Hide'):L('وريني','Show');
  $('setB').ariaLabel=L('الإعدادات','Settings');$('msgX').ariaLabel=L('اقفل','Close');document.querySelectorAll('.dh .x').forEach(b=>b.ariaLabel=L('إلغاء','Cancel'));document.querySelectorAll('.dh .bk').forEach(b=>b.ariaLabel=b.title=L('ارجع للتفاصيل','Back to the details'));
  // when the page on screen was published; the Android app shows its own line
  {const w=new Date(document.lastModified),ok=!window.Android&&!isNaN(w)&&performance.timeOrigin-w>6e4;$('upW').hidden=!ok;if(ok)$('upT').textContent=L('آخر تحديث للبرنامج: ','App last updated: ')+fmt(w,{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'})}
  upShow();
  $('demo').hidden=mode!='demo';$('toS').hidden=mode=='demo';$('start').textContent=kept('repData')?L('ارجع لقائمتي','Back to my list'):L('ابدأ بقائمتي','Start with my list');
  for(const v of['today','plan','list','rep'])$(v).hidden=v!=view;
  document.querySelectorAll('nav button').forEach(b=>b.dataset.v==view?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
  itC.clear();syIcon();stC=stats();try{pushEv()}catch{}
  barO.disconnect();document.body.classList.remove('step');$('act').innerHTML=$('segs').innerHTML=$('dayB').innerHTML=$('dayF').innerHTML=$('dayC').innerHTML='';({today:rToday,plan:rPlan,list:rList,rep:rRep})[view]();stC=null}
/* ---- the map of the day: the places with a saved location, in order. The streets behind come from OpenStreetMap and only once the map is opened; without internet the places, their order and the line stay ---- */
let mapK='',mapE=null,ringW=null;
// a place on the world map at a zoom, and back. The zoom can be a fraction, for pinching
const mpx=(x,z)=>{const n=256*2**z,s=Math.sin(x.lat*Math.PI/180);return[(+x.lng+180)/360*n,(.5-Math.log((1+s)/(1-s))/(4*Math.PI))*n]},mll=(X,Y,z)=>{const n=256*2**z;return{lat:Math.atan(Math.sinh(Math.PI*(1-2*Y/n)))*180/Math.PI,lng:X/n*360-180}};
// the street pictures for a view of W by H whose corner is at ox, oy. had: those already there, which only move
function tiles(e,ox,oy,z,W,H,had=new Map,seen){const t=Math.min(19,Math.max(0,Math.round(z))),s=256*2**(z-t),max=2**t,use=new Set;
  for(let x=Math.floor(ox/s);x*s<ox+W;x++)for(let y=Math.floor(oy/s);y*s<oy+H;y++){if(x<0||y<0||x>=max||y>=max)continue;const k=t+'/'+x+'/'+y;use.add(k);let i=had.get(k);
    if(!i){i=new Image;i.alt='';i.draggable=false;i.onload=()=>seen?.(true);i.onerror=()=>{i.remove();had.delete(k);seen?.(false)};i.src=`https://tile.openstreetmap.org/${k}.png`;had.set(k,i);e.prepend(i)}
    i.style.cssText=`left:${x*s-ox}px;top:${y*s-oy}px;width:${s+.5}px;height:${s+.5}px`}
  for(const[k,i]of had)if(!use.has(k)){i.onerror=null;i.remove();had.delete(k)}}
const OSM='<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a>',PIN='<svg class="pin" viewBox="0 0 40 50" aria-hidden="true"><path d="M20 49S37 32 37 18.500a17 17 0 0 0-34 0C3 32 20 49 20 49z"/><circle cx="20" cy="18.500" r="6"/></svg>';
function mapD(){
  const b=$('mapB');if(!b||!b.closest('details').open||b.firstChild)return;
  const st=stops(day),l=st.map((s,n)=>({s,n:n+1,x:S.sites[s.id],fin:s.on!=null&&!waiting(s).length})).filter(o=>hasLoc(o.x)),W=b.clientWidth,H=280,key=JSON.stringify([day,W,lang,l.map(o=>[o.s.k,o.n,o.x.lat,o.x.lng,o.fin,nm(o.x.name)])]);
  if(!W||!l.length)return;if(key==mapK)return b.append(mapE);
  const px=mpx;let z=17,p,X,Y;do{z--;p=l.map(o=>px(o.x,z));X=p.map(q=>q[0]);Y=p.map(q=>q[1])}while(z>4&&(Math.max(...X)-Math.min(...X)>W-70||Math.max(...Y)-Math.min(...Y)>H-80));
  const ox=(Math.max(...X)+Math.min(...X)-W)/2,oy=(Math.max(...Y)+Math.min(...Y)-H)/2,e=document.createElement('div');e.className='map';p=p.map(q=>[q[0]-ox,q[1]-oy]);
  tiles(e,ox,oy,z,W,H);
  // places very close together stand side by side: the nearest free spot around the real one, and the real one when there is none
  const put=[],spotsR=[[0,0]];for(let r=8;r<=200;r+=8)for(let t=0;t<12;t++)spotsR.push([r,t*Math.PI/6]);const m=l.map((o,i)=>{const[a,b]=p[i],[x,y]=spotsR.map(([r,t])=>[a+r*Math.cos(t),b+r*Math.sin(t)]).find(([x,y])=>x>=19&&x<=W-19&&y>=19&&y<=H-19&&!put.some(q=>Math.hypot(q[0]-x,q[1]-y)<31))||[a,b];put.push([x,y]);return`<button class="mp ${o.fin?'fin':o.s.ph?'ph':o.s.rf?'rf':''}" data-a="show" data-i="${esc(o.s.k)}" style="left:${x}px;top:${y}px" aria-label="${esc(o.n+'. '+nm(o.x.name))}">${o.n}</button>`});
  e.insertAdjacentHTML('beforeend',`<svg width="${W}" height="${H}" aria-hidden="true"><polyline points="${p.map(q=>q.map(Math.round).join()).join(' ')}"/></svg>${m.join('')}${OSM}`);
  mapK=key;mapE=e;b.append(e)}
document.addEventListener('toggle',e=>{if(e.target.dataset?.k=='map')mapD()},true);
/* ---- choosing a location on the map: the pin stays in the middle and the map moves under it. Nothing is saved until the form is saved ---- */
let pmFound='',pmLast='',pc=null,pz=16,pmOld=null,pmMe=null,pmHad=new Map,pmNet=null;const pmT=new Map;
// where to start: what is in the form, else the other places of that area, else of that city
function pmFrom(){const c=coords($('sl').value),old=S.sites[cur];pmOld=hasLoc(old||{})?{lat:+old.lat,lng:+old.lng}:null;if(c)return[c,17,pmOld?'':L('ده الموقع المكتوب في الفورم.','This is the location written in the form.')];
  const ci=nm(TERR[$('sc').value]||''),a=norm($('sa').value),l=Object.values(S.sites).filter(x=>hasLoc(x)&&(!ci||nm(x.city)==ci)),near=a?l.filter(x=>norm(x.area)==a):[],mid=l=>({lat:l.reduce((n,x)=>n+ +x.lat,0)/l.length,lng:l.reduce((n,x)=>n+ +x.lng,0)/l.length});
  if(near.length)return[mid(near),15,L('بدينا من أماكنك التانية في ','Starting from your other places in ')+$('sa').value.trim()+'.'];if(l.length)return[mid(l),13,L('بدينا من أماكنك التانية في ','Starting from your other places in ')+(ci||L('المدينة','the city'))+'.'];
  return[$('sc').value=='1'?{lat:15.70,lng:32.48}:{lat:15.565,lng:32.545},12.500,'']}
let pmHint='';
function pmDraw(){const e=$('pm'),W=e.clientWidth,H=e.clientHeight;if(!W||!pc)return;const[x,y]=mpx(pc,pz),ox=x-W/2,oy=y-H/2;
  tiles($('pmL'),ox,oy,pz,W,H,pmHad,ok=>{if(ok?pmNet!==true:pmNet==null){pmNet=ok;pmText()}});
  for(const[i,p]of[['pmO',pmOld],['pmD',pmMe]]){$(i).hidden=!p;if(p){const q=mpx(p,pz);$(i).style.left=q[0]-ox+'px';$(i).style.top=q[1]-oy+'px'}}pmText()}
const dist=k=>k<1?Math.round(k*1000/10)*10+L(' متر',' m'):k.toFixed(1)+L(' كم',' km');
function pmText(){const k=pmOld&&km(pmOld,pc);$('pmS').className=k>1?'late':'mut';
  $('pmS').textContent=pmNet===false?L('الخريطة محتاجة نت. تقدر تقفلها وتستخدم "خد موقعي هسه" أو تكتب الأرقام.','The map needs internet. You can close it and use Use my location, or type the numbers.'):k>.015?pmFound+L(`${dist(k)} من الموقع المحفوظ.`,`${dist(k)} from the saved location.`):pmFound?pmFound:pmOld?L('ده الموقع المحفوظ. حرّك الخريطة عشان تغيّره.','This is the saved location. Move the map to change it.'):pmHint||L('حرّك الخريطة لحدي ما الدبوس يكون فوق المكان.','Move the map until the pin is over the place.')}
function pmOpen(){[pc,pz,pmHint]=pmFrom();if(pmHint)pmHint+=' '+L('حرّك الخريطة لحدي ما الدبوس يكون فوق المكان.','Move the map until the pin is over the place.');pmMe=null;pmNet=null;pmFound=pmLast='';pmT.clear();$('pmQ').value=$('sn').value.trim();$('pmQ').placeholder=L('ابحث عن مكان','Search for a place');$('pmQ').ariaLabel=$('pmQ').placeholder;$('pmR').innerHTML='';pmG();$('pmN').textContent=$('sn').value.trim();$('pmMeB').hidden=!gps;$('pmMeB').textContent=L('موقعي هسه','My location');for(const[i,t]of[['pmI',L('قرّب','Zoom in')],['pmU',L('بعّد','Zoom out')]])$(i).ariaLabel=t;$('pm').ariaLabel=L('الخريطة. حرّكها بالأسهم','Map. Move it with the arrow keys');open('dMap');pmDraw()}
// zoom by d around a point of the map, the middle when none is given
function pmZoom(d,ax=0,ay=0){const z=Math.min(19,Math.max(6,pz+d)),[x,y]=mpx(mll(...(p=>[p[0]+ax,p[1]+ay,pz])(mpx(pc,pz)),pz),z);pz=z;pc=mll(x-ax,y-ay,z);pmDraw()}
// searching: OpenStreetMap by name inside the app, only when Search is pressed, or numbers copied from Google Maps. Names of doctors are never sent
const pmG=()=>{const q=$('pmQ').value.trim(),c=TERR[$('sc').value];$('pmGo').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent([coords(q)?'':q,$('sa').value.trim(),c?nm(c):''].filter(Boolean).join(' ')||'Khartoum')};
function pmTo(p,t){pc={lat:p.lat,lng:p.lng};pz=17;pmFound=t;$('pmR').innerHTML='';$('pmQ').blur();pmDraw()}
const pmNum=t=>{const c=coords(t);if(c)pmTo(c,L('الموقع من الأرقام. اتأكد من الدبوس. ','From the numbers. Check the pin. '));return!!c};
async function pmFind(){const q=$('pmQ').value.trim();if(!q||pmNum(q)||$('pmF').disabled)return;const r=$('pmR'),say=t=>r.innerHTML=`<p class="mut">${t}</p>`;if(q==pmLast&&r.innerHTML)return;
  $('pmF').disabled=true;$('pmQ').blur();say(L('بنبحث…','Searching…'));let l=null;
  try{const h=await fetch('https://nominatim.openstreetmap.org/search?format=jsonv2&limit=8&countrycodes=sd&viewbox=32.3,15.95,32.75,15.35&bounded=1&accept-language='+lang+'&q='+encodeURIComponent(q),{signal:AbortSignal.timeout(15000)});if(!h.ok)throw 0;l=await h.json()}catch{}
  $('pmF').disabled=false;if(!$('dMap').open)return;if(!Array.isArray(l)){pmLast='';return say(L('البحث محتاج نت. جرّب تاني، أو ابحث في Google Maps.','The search needs internet. Try again, or search in Google Maps.'))}
  pmLast=q;const o=[];for(const x of l){const p={lat:+x.lat,lng:+x.lon},n=x.name||String(x.display_name).split(',')[0];if(isFinite(p.lat)&&isFinite(p.lng)&&!o.some(y=>y.n==n&&km(y.p,p)<.3))o.push({p,n,a:String(x.display_name).split(/[,،]/).map(s=>s.trim()).filter(s=>s&&s!=n).slice(0,3).join(L('، ',', '))})}
  if(!o.length)return say(L('ما لقيناه في الخريطة دي. جرّب جزء من الاسم أو بلغة تانية، أو ابحث في Google Maps.','Not found on this map. Try part of the name or the other language, or search in Google Maps.'));
  r.innerHTML=`<div class="vl">${o.slice(0,5).map(x=>`<button type="button" class="vr" data-p="${x.p.lat},${x.p.lng}" data-n="${esc(x.n)}"><span>${esc(x.n)}<small>${esc(x.a)}</small></span>${ic('next')}</button>`).join('')}</div>`;r.scrollTop=0}
function pmPan(dx,dy){pmFound='';const[x,y]=mpx(pc,pz);pc=mll(x-dx,y-dy,pz);pmDraw()}
{const e=$('pm'),off=p=>{const r=e.getBoundingClientRect();return[p.x-r.left-r.width/2,p.y-r.top-r.height/2]};
 e.addEventListener('pointerdown',v=>{if(v.target.closest('button,a'))return;pmT.set(v.pointerId,{x:v.clientX,y:v.clientY});try{e.setPointerCapture(v.pointerId)}catch{}});
 e.addEventListener('pointermove',v=>{const o=pmT.get(v.pointerId);if(!o)return;const n={x:v.clientX,y:v.clientY};
  if(pmT.size==1){pmT.set(v.pointerId,n);return pmPan(n.x-o.x,n.y-o.y)}
  const b=[...pmT].find(x=>x[0]!=v.pointerId)[1],m0={x:(o.x+b.x)/2,y:(o.y+b.y)/2},m1={x:(n.x+b.x)/2,y:(n.y+b.y)/2},d0=Math.hypot(o.x-b.x,o.y-b.y),d1=Math.hypot(n.x-b.x,n.y-b.y);pmT.set(v.pointerId,n);pmPan(m1.x-m0.x,m1.y-m0.y);if(d0>10&&d1>10)pmZoom(Math.log2(d1/d0),...off(m1))});
 for(const t of['pointerup','pointercancel','lostpointercapture'])e.addEventListener(t,v=>pmT.delete(v.pointerId));
 e.addEventListener('wheel',v=>{v.preventDefault();pmZoom(v.deltaY<0?.5:-.5,...off({x:v.clientX,y:v.clientY}))},{passive:false});
 e.addEventListener('dblclick',v=>{if(!v.target.closest('button,a'))pmZoom(1,...off({x:v.clientX,y:v.clientY}))});
 e.addEventListener('keydown',v=>{const m={ArrowLeft:[40,0],ArrowRight:[-40,0],ArrowUp:[0,40],ArrowDown:[0,-40]}[v.key];if(m&&v.target==e){v.preventDefault();pmPan(...m)}else if(v.key=='+')pmZoom(1);else if(v.key=='-')pmZoom(-1)});
 $('pmI').onclick=()=>pmZoom(1);$('pmU').onclick=()=>pmZoom(-1);new ResizeObserver(()=>{if($('dMap').open)pmDraw()}).observe(e);
 $('pmF').onclick=()=>pmFind();$('pmQ').addEventListener('keydown',v=>{if(v.key=='Enter'){v.preventDefault();pmFind()}});
 $('pmQ').addEventListener('input',()=>{pmG();$('pmR').innerHTML='';if(!pmNum($('pmQ').value))pmLast=''});
 $('pmR').onclick=v=>{const b=v.target.closest('[data-p]');if(!b)return;const[lat,lng]=b.dataset.p.split(',').map(Number);pmTo({lat,lng},b.dataset.n+L('. اتأكد من الدبوس. ','. Check the pin. '))};
 $('pmGo').onclick=()=>{$('pmR').innerHTML=`<p class="mut">${L('في Google Maps اضغط مطولاً على المكان وانسخ الأرقام. بعدها ارجع هنا واضغط "الصق الأرقام".','In Google Maps, press and hold on the place and copy the numbers. Then come back here and tap Paste numbers.')}</p>`};
 // a phone may not let a page read what was copied; then it is pasted by hand into the same box
 $('pmP').onclick=async()=>{let t='';try{t=await navigator.clipboard.readText()}catch{t=null}if(!$('dMap').open)return;if(t&&pmNum(t))return;$('pmQ').value='';pmG();$('pmR').innerHTML=`<p class="mut">${t==null?L('اضغط مطولاً في مربع البحث واختار "لصق".','Press and hold in the search box, then choose Paste.'):L('ما لقينا أرقام لوكيشن في النسخته. انسخها من Google Maps، زي 15.6445, 32.4777','What you copied has no location numbers. Copy them from Google Maps, like 15.6445, 32.4777')}</p>`;if(t==null)$('pmQ').focus()};
 $('pmMeB').onclick=()=>{const b=$('pmMeB');b.disabled=true;$('pmS').textContent=L('بنقرأ موقعك…','Reading your location…');locate().then(p=>{if(!$('dMap').open)return;pmMe=pc=p;pz=17;pmFound='';pmHint=L(`ده موقعك، الدقة ${p.acc} متر.`,`This is where you are, accurate to ${p.acc} m.`);pmDraw()}).catch(()=>$('pmS').textContent=noGps()).finally(()=>b.disabled=false)};
 $('dMap').addEventListener('close',()=>{if($('dMap').open)return;pmT.clear();for(const i of pmHad.values())i.remove();pmHad.clear()});
 $('dMap').querySelector('form').onsubmit=v=>{v.preventDefault();$('sl').value=pc.lat.toFixed(6)+', '+pc.lng.toFixed(6);$('se').textContent='';$('sm').textContent=L('اخترت الموقع من الخريطة. اضغط "احفظ" عشان يتسجل.','Location chosen on the map. Press Save to keep it.');$('dMap').close();$('sl').scrollIntoView({block:'center'})}}
// the small map on the card of a place
function vMap(){const e=$('vM'),x=S.sites[curC];if(!e||!hasLoc(x||{}))return;const W=e.clientWidth,H=e.clientHeight,[a,b]=mpx(x,16);tiles(e,a-W/2,b-H/2,16,W,H)}
const mapH=st=>{const n=st.filter(s=>hasLoc(S.sites[s.id])).length;return n<2?'':fold('map',L('خريطة اليوم','Map of the day'),`<div id="mapB"></div><p class="mut">${L('الأرقام بترتيب اليوم. اضغط على رقم عشان تمشي لمكانه في القائمة.','The numbers follow the order of the day. Tap one to go to that place in the list.')}${n<st.length?' '+L(`${n} من ${st.length} أماكن عندها لوكيشن محفوظ. الباقين بيظهروا بعد ما تسجل لوكيشنهم.`,`${n} of ${st.length} places have a saved location. The others appear once theirs is saved.`):''}</p>`)};
function rToday(){
  const st=stops(day),ds=st.flatMap(s=>s.docs).filter(i=>has(day,i)||!away(day,i)),dn=ds.filter(i=>has(day,i)).length,ps=st.flatMap(s=>s.ph?[s.id]:(s.cp||[]).filter(i=>has(day,i)||phDue(i))),pd=ps.filter(i=>has(day,i)).length,rs=st.filter(s=>s.rf),rd=rs.filter(s=>has(day,s.id)).length,{done,last}=stats();
  $('ttl').textContent=fmt(dt(day),{weekday:lang=='ar'?'long':'short',day:'numeric',month:lang=='ar'?'long':'short',...Math.abs(D0(day)-D0(today()))>180?{year:'numeric'}:{}});
  $('dayC').innerHTML=`<label class="pick">${ic('plan')}<input type="date" id="dayP" value="${day}" aria-label="${L('امشي ليوم محدد','Go to a date')}"></label>`;
  for(const[e,n,i,t]of[['dayB',-1,'prev',L('اليوم السابق','Day before')],['dayF',1,'next',L('اليوم التالي','Day after')]])$(e).innerHTML=`<button class="ib" data-a="day" data-n="${n}" aria-label="${t}">${ic(i)}</button>`;
  const ars=[...new Set(st.filter(s=>!s.ph).map(s=>nm(S.sites[s.id].area)))],cs=[...new Set(st.map(s=>nm(S.sites[s.id].city)))].filter(Boolean);
  $('sub').textContent=st.length?[cs.join(L('، ',', ')),ars.join(L('، ',', '))].filter(Boolean).join(': '):'';
  if(st.length){const k=[[dn,ds.length,L('دكاترة','doctors'),'doc'],[rd,rs.length,L('عيادات تحويل','referral clinics'),'ref'],[pd,ps.length,L('صيدليات','pharmacies'),'phar']].filter(x=>x[1]),n=k.reduce((s,x)=>s+x[1],0),p=n?Math.floor(k.reduce((s,x)=>s+x[0],0)/n*100):0; // the ring is every visit of the day, the labels each kind
    $('segs').innerHTML=`<div class="ring ${p==100?'full':''}" style="--p:${p}%"><b>${p==100?ic('ok'):p+'%'}</b></div><div class="pills">${k.map(([a,b,t,i])=>`<span class="k-${i}">${ic(i)}<b>${L(`${a} من ${b}`,`${a} of ${b}`)}</b> <small>${t}</small></span>`).join(' ')}</div>`;
    if(ringW?.d==day&&ringW.p!=p&&!calm())document.querySelector('.ring').animate([{'--p':ringW.p+'%'},{'--p':p+'%'}],{duration:600,easing:'ease-out'});ringW={d:day,p}}
  const t=today(),miss=missed(),ended=S.plan&&t>=add(S.plan.start,S.plan.len);
  let h=day!=t?`<div class="row day"><button data-a="now">${L('ارجع لليوم','Back to today')}</button></div>`:'';
  const grow=day==t&&!built()&&!isEmpty(S);
  if(day==t&&st.length)h+=goH(st);if(grow)h+=growH(st); // what to do now is always first
  // what needs attention: one short line each, so that they do not compete with the step above
  const ws=day!=t?[]:[ended&&built()?[L('البلان انتهى','This plan has ended'),'set',L('بلان جديد','New plan')]:miss?[L(`${miss} زيارة فاتت`,miss==1?'1 visit was missed':`${miss} visits were missed`),'re',L('وزّعها','Rearrange')]:0,bkDue()&&[L('البيانات في الجهاز ده بس','Data is on this device only'),'bk',L('نسخة احتياطية','Back up')]].filter(Boolean);
  if(ws.length)h+=`<div class="warn thin">${ws.map(([x,a,b])=>`<div><p>${x}</p><button data-a="${a}">${b}</button></div>`).join('')}</div>`;
  // an event for today or an overdue one comes before the places, the coming ones after them
  const evTop=evs(e=>day==t?e.date<=t:e.date==day).length>0;if(!isEmpty(S)&&evTop)h+=evH();
  if(day!=t&&st.length)h+=hp(day<t?L('ده يوم فات. لو زرت زول ونسيت تعلّم عليه، علّم عليه هنا وبيتحسب.','This day is past. If you visited someone and forgot to tick, tick them here and it counts.'):L('ده البلان ليوم جاي. ممكن يتغير حسب زياراتك قبله، والزيارات بتتعلّم لما اليوم يجي.','This is the plan for a coming day. It can change with the visits you make before it, and visits are ticked when the day comes.'));
  if(!st.length&&day==t&&isEmpty(S))h+=setupH();

  if(st.length){const n=ds.filter(i=>S.doctors[i].cls=='A').length;const why=L('علّم على المربع لما تزور. اضغط على اسم الدكتور عشان تشوف كل تفاصيله، وعلى المكان عشان تفتحه أو تقفله. <b>وصلت</b> بتسجل وقت وصولك، وأول مرة بتحفظ موقع المكان. <b>المزيد</b> فيها إضافة دكتور أو صيدلية وتسجيل اللوكيشن.'+(st.some(s=>s.part)?' دكاترة الصباح فوق ودكاترة المساء تحت.':''),'Tick the box when you visit. Tap a doctor’s name to see everything about them, and a place to open or close it. <b>I’m here</b> records your arrival, and the first time it also saves where the place is. <b>More</b> has adding a doctor or pharmacy, and saving the location.'+(st.some(s=>s.part)?' Morning doctors are first and evening doctors last.':''));h+=tip('places',`<h2 class="sec">${day==t?L('أماكن اليوم بالترتيب','Today’s places, in order'):L('أماكن اليوم ده','Places on this day')}</h2>`,why+(day<t||!ds.length?'':'<br>'+L(`ليه ديل؟ لأنهم في ${ars.length>1?'مناطق قريبة من بعض في البلان':'نفس المنطقة'} ولسه محتاجين زيارة${n?`، ومنهم ${n} كلاس A وهم الأهم`:''}.`,`Why these? They are ${ars.length>1?'grouped by area':'in the same area'} and still need a visit${n?`. ${n} of them ${n>1?'are':'is'} class A, the most important`:''}.`)))+mapH(st)}
  if(!st.length&&!grow)h+=`<div class="empty"><span class="art">${ic(isEmpty(S)?'doc':'plan')}</span><h2>${isEmpty(S)?L('ابدأ بقائمة الدكاترة','Start with your doctors'):L('ما في زيارات في اليوم ده','No visits on this day')}</h2>${day==t?nextH():''}${isEmpty(S)?`<button class="p" data-a="imp">${L('الصق قائمة','Paste a list')}</button>${gps?`<button data-a="newp">${L('ما عندي قائمة، ابدأ من المكان الأنا فيه','No list yet, start from where I am')}</button>`:''}`:''}</div>`;
  const parts=st.some(s=>s.part),PT={AM:['sun',L('الصباح','Morning')],'':['clock',L('أي وقت','Any time')],PM:['moon',L('المساء','Evening')]};
  // what happened the last time, to read before going in
  const LV={},LM={};for(const[k,v]of all()){const d=k.slice(0,10),m=isM(k),i=k.slice(m?13:11),o=m?LM:LV;if(d<day&&S.doctors[i]&&!(o[i]?.d>=d))o[i]={d,v}}
  const lastT=i=>{const a=LV[i],m=LM[i],x=a&&[a.v.prod,RES()[a.v.res],a.v.note&&`“${a.v.note}”`].filter(Boolean).join(L('، ',', '));return[m&&!(a?.d>m.d)&&L('ما كان موجود يوم ','Not there on ')+fmt(dt(m.d),{day:'numeric',month:'short'})+(m.v.why&&m.v.why!='out'?` (${WHY()[m.v.why]||''})`:''),x&&L('آخر مرة: ','Last time: ')+x].filter(Boolean).join(' · ')};
  const nw=nowS(st),curK=nw.at&&waiting(nw.at).length?nw.at.k:nw.nx?.k; // only the place that matters now is open, the others are one line until tapped. On other days all are open
  h+='<div>'+st.map((s,n)=>{const x=S.sites[s.id],ar=s.ar,freq=FR(),ph0=parts&&st[n-1]?.part!==s.part?`<h3 class="part">${ic(PT[s.part][0])}${PT[s.part][1]}</h3>`:'';
    const dir=maps+encodeURIComponent(dest(x));
    // one row: the box to tick, and the name with one short line, which opens the card. A visit made has a pencil for its product and note
    const line=(id,name,sub,c)=>{const v=has(day,id),ed=S.doctors[id]||par(id),aw=!v&&S.doctors[id]&&away(day,id),lt=!v&&!aw&&S.doctors[id]&&lastT(id),w=!v&&!aw&&(offT(id,day)||day==t&&s.part=='AM'&&S.doctors[id]&&wrongT(id,s.id)),box=`<input type="checkbox" data-a="tick" data-i="${esc(id)}" data-p="${esc(s.id)}" aria-label="${esc(name)}" ${v?'checked':''} ${day>t&&!v?'disabled':''}>`,
        tx=`<b>${esc(name)}</b><small>${esc(v?[L('زرته','Visited')+(v.late||!v.at?'':' '+v.at.slice(11,16)),v.prod,RES()[v.res],S.doctors[id]&&nextT(id,day)].filter(Boolean).join(' · '):aw?[WHY()[aw.why]||WHY().out,nextT(id,day)].filter(Boolean).join(' · '):sub)}</small>${lt?`<small class="lt">${esc(lt)}</small>`:''}${w?`<small class="late">${esc(w)}</small>`:''}`,chip=c?`<span class="c ${c}">${c}</span>`:'';
      if(!v&&!ed)return`<div class="v"><label class="tk">${box}<span class="tx">${tx}</span></label>${chip}</div>`;
      return`<div class="v ${v?'ok':aw?'aw':''}"><label class="tk">${box}</label><button class="nb" data-a="view" data-i="${esc(id)}">${tx}</button>${aw?`<button class="q" data-a="unaw" data-i="${esc(id)}">${L('تراجع','Undo')}</button>`:!v&&S.doctors[id]&&day<=t&&(ar||day<t||s.k==curK)?`<button class="q" data-a="aw" data-i="${esc(id)}">${L('ما موجود','Not there')}</button>`:''}${v?`<button class="ib" data-a="note" data-i="${esc(id)}" aria-label="${L('تفاصيل الزيارة','Visit details')}">${ic('edit')}</button>`:''}${chip}</div>`};
    const btn={arr:day>t&&!ar?'':`<button data-a="arr" data-i="${esc(s.ak)}">${ar?L('ألغي الوصول','Undo arrival'):L('وصلت','I’m here')}</button>`,doc:s.ph?'':`<button data-a="adoc" data-i="${esc(s.id)}">${L('أضف دكتور هنا','Add doctor here')}</button>`,dir:`<a class="btn" href="${esc(dir)}" target="_blank" rel="noopener">${L('الطريق','Directions')}</a>`},
      [mb,mx]=more('m'+s.k,(ar?btn.dir+btn.arr:btn.doc)+(s.ph?'':`<button data-a="aph" data-i="${esc(s.id)}">${L('أضف صيدلية المكان','Add its pharmacy')}</button>`)+`<button data-a="loc" data-i="${esc(s.id)}">${hasLoc(x)?L('عدّل اللوكيشن','Edit location'):L('سجّل اللوكيشن','Save location')}</button>`);
    const fin=s.on!=null&&!waiting(s).length,ids=[...s.ph||s.rf?[s.id]:[],...s.docs,...s.cp||[]],got=ids.filter(i=>has(day,i)).length,ok='st:'+s.k,isOp=opn.has(ok)?opn.get(ok):day!=t||s.k==curK||!!ar&&!fin;
    const cnt=got?L(`${got} من ${ids.length} اتزاروا`,`${got} of ${ids.length} visited`):[s.docs.length&&L(`${s.docs.length} دكاترة`,s.docs.length==1?'1 doctor':`${s.docs.length} doctors`),s.cp?.length&&L('معاه صيدلية','with a pharmacy')].filter(Boolean).join(L('، ',', '));
    return ph0+`<div class="stop ${ar?'here':''} ${s.ph?'ph':s.rf?'rf':''} ${fin?'fin':''}" data-s="${esc(s.k)}"><span class="mk">${ic(fin?'ok':s.ph?'phar':s.rf?'ref':'site')}</span><details class="sd" data-k="${esc(ok)}" ${isOp?'open':''}><summary><span><h3>${esc(nm(x.name))}</h3><small class="cl">${esc([nm(x.area),cnt].filter(Boolean).join(' · '))}</small></span></summary><p class="mut">${esc(place(x))}${par(s.id)?' · '+L('تابعة لـ ','Belongs to ')+esc(whoN(par(s.id))):''}${ar?' · '+L('وصلت ','Arrived ')+esc(ar.at.slice(11,16)):''}</p>${s.ph?line(s.id,L('زرت الصيدلية','Pharmacy visited'),phSub(s.id,done),x.cls):(s.rf?line(s.id,L('زرت عيادة التحويل','Referral clinic visited'),L(`${done[s.id]||0} ${done[s.id]==1?'زيارة':'زيارات'} `,`${done[s.id]||0} ${done[s.id]==1?'visit':'visits'} `)+perT()):'')+s.docs.map(i=>{const d=S.doctors[i];return line(i,nm(d.name),[nm(d.spec),last[i]?L('آخر زيارة ','last seen ')+fmt(dt(last[i]),{day:'numeric',month:'short'}):L('ما اتزار قبل كده','never visited')].filter(Boolean).join(' · '),d.cls)}).join('')+(s.cp||[]).map(i=>`<div class="cp"><b class="tag">${L('صيدلية المكان','Pharmacy here')}</b>${line(i,nm(S.sites[i].name),phSub(i,done),S.sites[i].cls)}${waA(S.sites[i])}</div>`).join('')}
    <div class="row">${ar?btn.doc:btn.arr+btn.dir}${s.ph?waA(x):''}${mb}</div>${mx}</details></div>`}).join('')+'</div>';
  if(day==t&&!isEmpty(S))h+=othersH()+nearH();
  if(!isEmpty(S)&&!evTop)h+=evH();
  $('today').innerHTML=h;mapD();
  if(day==t){$('act').innerHTML=actH(st,grow);const b=document.querySelector('.go .cta,#grow [data-a=reg]');if(b)barO.observe(b)}}
const phSub=(i,done)=>L(`${done[i]||0} من ${phNeed(S.sites[i])} زيارات `,`${done[i]||0} of ${phNeed(S.sites[i])} visits `)+perT();
// events and reminders: today's card also keeps what is overdue and shows the coming week
function evH(){const t=today(),l=evs(e=>day==t?e.date<=add(t,7):e.date==day);
  return`<div class="near ev"><h2>${L('مواعيد وتذكيرات','Events and reminders')}</h2>${l.map(([i,e])=>{const late=e.date<t,d=S.doctors[e.who];return`<div class="v"><label><input type="checkbox" data-a="evd" data-i="${esc(i)}"><span style="flex:1">${esc(evT(e))}<small class="${late?'late':''}">${esc([late?L('فات: ','Overdue: ')+sday(e.date):e.date==t?L('الليلة','Today'):sday(e.date),e.time,e.title&&whoN(e.who),d&&nm(S.sites[where(e.who,e.date)]?.name)].filter(Boolean).join(' · '))}</small>${e.note?`<small>${esc(e.note)}</small>`:''}</span></label>${late&&d&&!inToday(e.who)?`<button class="q" data-a="addT" data-i="${esc(e.who)}">${L('أضفه لليوم','Add to today')}</button>`:''}<button class="ib" data-a="edit" data-i="${esc(i)}" aria-label="${L('عدّل','Edit')}">${ic('edit')}</button></div>`}).join('')||`<p class="mut">${L('ما في شي قريب.','Nothing coming up.')}</p>`}<div class="row"><button data-a="ev">${L('أضف موعد أو تذكير','Add an event or reminder')}</button></div></div>`}
// the Android app turns these into phone notifications; the website has no such thing. The sample leaves the real ones on the phone alone
function pushEv(){if(mode=='local')window.repEvents?.(evs(e=>e.date>=today()).map(([id,e])=>({id,title:evT(e),text:[e.time,e.title&&whoN(e.who),e.note].filter(Boolean).join(' · '),at:+dt(e.date)+(e.time?(+e.time.slice(0,2)*60+ +e.time.slice(3)-60)*6e4:8*36e5)})))}
/* ---- today's tasks follow the rep: the area chosen, or the area of the nearest saved place ---- */
const planOr=()=>S.plan||{start:S.settings.start,len:S.settings.len,days:{},info:{need:0,cap:0,cut:{A:0,B:0,C:0},left:0,pleft:0}};
function retarget(p){
  const t=today(),c=S.settings;let city,area;
  if(p){if(p.acc>2000)return tell(L('الـGPS ما دقيق هسه. اختار المنطقة من القائمة.','GPS is too rough right now. Choose the area from the list.'));
    const n=Object.values(S.sites).filter(hasLoc).map(x=>[km(p,x),x]).sort((a,b)=>a[0]-b[0])[0];
    if(!n)return tell(L('لسه ما في أماكن مسجل لوكيشنها، فاختار المنطقة من القائمة.','No places have a saved location yet, so choose the area from the list.'));
    if(n[0]>10)return tell(L(`أقرب مكان مسجل بعيد منك ${Math.round(n[0])} كم، فما غيرنا مهام اليوم. اختار المنطقة من القائمة.`,`The nearest saved place is ${Math.round(n[0])} km away, so today’s tasks were not changed. Choose the area from the list.`));
    city=nm(n[1].city);area=nm(n[1].area)}
  else[city,area]=near.split('|');
  const inC=x=>x&&nm(x.city)==city,inA=x=>!area||nm(x.area)==area,l=Object.values(S.sites).filter(x=>inC(x)&&inA(x)&&hasLoc(x)),
    o=p||(l.length?{lat:l.reduce((n,x)=>n+x.lat,0)/l.length,lng:l.reduce((n,x)=>n+x.lng,0)/l.length}:null),far=x=>o&&hasLoc(x)?km(o,x):999;
  if(!built())return growTo(city,area,true);
  const {last,done}=stats(),f=FR(),age=i=>last[i]?D0(t)-D0(last[i]):99,old=S.plan?.days?.[t]||{},siteOf=i=>S.sites[S.doctors[i]?spot(i,x=>inC(x)&&inA(x)):i];
  // what was visited today, or is waiting where the rep has already arrived, stays
  const seen=Object.keys(S.visits[t.slice(0,7)]||{}).filter(k=>k.startsWith(t)&&k[11]!='@').map(k=>k.slice(11));
  const stay=(l,ok)=>[...new Set([...(l||[]).filter(i=>has(t,i)||has(t,'@'+(S.doctors[i]?where(i,t):i))),...seen])].filter(ok);
  const fill=(kept,ids,max,rank)=>[...kept,...ids.filter(i=>!kept.includes(i)&&inC(siteOf(i))).sort((a,b)=>inA(siteOf(b))-inA(siteOf(a))||(inA(siteOf(a))?0:far(siteOf(a))-far(siteOf(b)))||rank(a,b)||far(siteOf(a))-far(siteOf(b))).slice(0,Math.max(0,max-kept.length))];
  const kd=stay(old.d,i=>S.doctors[i]),due=Object.keys(S.doctors).filter(i=>(done[i]||0)<(f[S.doctors[i].cls]||0)&&age(i)>=5&&works(S.doctors[i],t)),name=area||city;
  if(kd.length>=c.per)return tell(L(`وصلت حد اليوم (${c.per} دكاترة)، فما غيرنا المهام.`,`You are already at today’s limit of ${c.per} doctors, so the tasks were not changed.`));
  if(!due.some(i=>inC(siteOf(i))&&inA(siteOf(i))))return tell(L(`ما في دكاترة باقين في ${name} بيشتغلوا الليلة، فما غيرنا مهام اليوم.`,`No doctors due in ${name} work today, so today’s tasks were not changed.`));
  const d=fill(kd,due,c.per,(a,b)=>S.doctors[a].cls.localeCompare(S.doctors[b].cls)||(last[a]||'').localeCompare(last[b]||''));
  const kind=k=>Object.keys(S.sites).filter(i=>S.sites[i].kind==k),least=(a,b)=>(done[a]||0)-(done[b]||0)||(last[a]||'').localeCompare(last[b]||'');
  const ph=fill(stay(old.p,i=>S.sites[i]?.kind=='pharmacy'),kind('pharmacy').filter(i=>solo(i)&&phDue(i)),c.pper,least),r=fill(stay(old.r,i=>S.sites[i]?.kind=='referral'),kind('referral').filter(i=>age(i)>=3),c.rper,least);
  const before=JSON.stringify(S),P=planOr();setDoc('plan',{...P,days:{...P.days,[t]:{d,p:ph,r,...spots(d,i=>kd.includes(i)?where(i,t):spot(i,x=>inC(x)&&inA(x)))}}});
  const redo=S.plan.info?.need>0&&t>=S.plan.start&&t<add(S.plan.start,S.plan.len);if(redo)make(true); // a list without a built plan has nothing to rearrange
  const fresh=d.filter(i=>!kd.includes(i)),out=[...new Set(fresh.map(siteOf).filter(x=>!inA(x)).map(x=>nm(x.area)))];undoS=before;
  tell(L(`مهام اليوم بقت حسب ${name}: ${fresh.length} دكاترة`,`Today’s tasks now follow ${name}: ${fresh.length} doctors`)+(out.length?L(`، منهم ناس من ${out.join('، ')} عشان نكمل اليوم`,`, some from ${out.join(', ')} to fill the day`):'')+(redo?L('. باقي البلان اترتب من جديد.','. The rest of the plan was rearranged.'):'.'),20000,true)}
let near='';
function nearH(){
  const ar={};for(const x of Object.values(S.sites)){const c=nm(x.city),a=nm(x.area);(ar[c]??=new Set).add(a)}
  const opt=(v,t)=>`<option value="${esc(v)}" ${v==near?'selected':''}>${esc(t)}</option>`;
  return fold('near',L('شغال في منطقة تانية الليلة؟','Working in another area today?'),`${hp(L('اختار المنطقة، وقائمة اليوم بتتبدل بدكاترة المنطقة دي. الباقين بيتحولوا لأيام تانية، وتقدر تتراجع.','Choose it and today’s list changes to doctors there. The others move to other days, and you can undo it.'))}<select id="near" aria-label="${L('المنطقة','Area')}">${opt('',L('اختار المنطقة','Choose an area'))}${Object.keys(ar).sort().map(c=>opt(c+'|',L('كل ','All of ')+(c||L('المناطق','areas')))+[...ar[c]].sort().map(a=>opt(c+'|'+a,[a,c].filter(Boolean).join(L('، ',', ')))).join('')).join('')}${near=='@me'?opt('@me',L('الأقرب لموقعي','Closest to my location')):''}</select>${gps?`<div class="acts">${bt('me',L('حدّث المهام حسب موقعي','Update tasks from my location'),L('البرنامج يعرف المنطقة من الـGPS بدل ما تختارها.','The app finds the area by GPS instead of you choosing it.'))}${bt('track',watch?L('وقف التتبع','Stop tracking'):L('سجّل وصولي تلقائياً','Check me in automatically'),L('بيضغط "وصلت" بدلك بعد دقيقة في المكان. خلي الشاشة شغالة.','Presses I’m here for you after a minute at a place. Keep the screen on.'))}</div>`:''}`,'near')}
function othersH(){
  let h=`<div class="near"><h2>${L('قابلت دكتور ما في القائمة؟','Met a doctor who is not listed?')}</h2><div class="acts">${bt('reg',L('سجّل دكتور زرته هسه','Register a doctor I’m visiting'),L('بيتحفظ في قائمتك والزيارة بتتحسب.','Saves them in your list and counts the visit.'))}${gps?bt('newp',L('أنا في مكان جديد','I’m at a new place'),L('لمستشفى أو عيادة أو صيدلية ما محفوظة. بيحفظها بموقعك.','For a hospital, clinic or pharmacy you have not saved. Saves it with your location.')):''}</div>`;
  if(near){const me=near=='@me',[c,a]=near.split('|'),{last,done}=stats(),plan=S.plan?.days?.[today()]?.d||[],f=FR(),mid=l=>l.length&&{lat:l.reduce((t,p)=>t+p.lat,0)/l.length,lng:l.reduce((t,p)=>t+p.lng,0)/l.length},m=a&&mid(Object.values(S.sites).filter(x=>nm(x.city)==c&&nm(x.area)==a&&hasLoc(x)));
    const l=Object.entries(S.doctors).map(([id,d])=>openAt(d,today(),S.sites).map(s=>({id,d,s,x:S.sites[s]})).filter(o=>o.x&&(me?hasLoc(o.x):nm(o.x.city)==c)).map(o=>({...o,k:me?km(pos,o.x):!a||nm(o.x.area)==a?0:m&&hasLoc(o.x)?1+km(m,o.x):1e3})).sort((p,q)=>p.k-q.k)[0]).filter(o=>o&&!plan.includes(o.id)&&!has(today(),o.id)&&(done[o.id]||0)<(f[o.d.cls]||0)).sort((p,q)=>p.k-q.k||p.d.cls.localeCompare(q.d.cls)||(last[p.id]||'').localeCompare(last[q.id]||'')).slice(0,8);
    h+=l.length?`<p class="mut">${L('دكاترة تانيين قريبين منك ولسه عندهم زيارات:','Others near you with visits still due:')}</p>`+l.map(o=>`<div class="v"><span class="c ${esc(o.d.cls)}">${esc(o.d.cls)}</span><span style="flex:1">${esc(nm(o.d.name))}<small>${esc([nm(o.x.name),nm(o.x.area),me&&(o.k<1?Math.round(o.k*1000)+L(' متر',' m'):o.k.toFixed(1)+L(' كم',' km')),last[o.id]?L('آخر زيارة ','last visit ')+fmt(dt(last[o.id]),{day:'numeric',month:'short'}):L('ما اتزار','not visited')].filter(Boolean).join(' · '))}</small></span><button data-a="addT" data-i="${esc(o.id)}" data-p="${esc(o.s)}">${L('أضف لليوم','Add to today')}</button></div>`).join(''):`<p class="mut">${me?L('ما في دكاترة باقين في أماكن مسجل لوكيشنها.','No doctors are still due at places with a saved location.'):L('ما في دكاترة تانيين باقين هنا في البلان ده.','No other doctors are due here in this plan.')}</p>`}
  return h+'</div>'}
/* ---- the calendar in Plan: one row a week, each day with its main area in words and in colour. A tap shows the day under it. D: the days, each with doctors (d), referral clinics (r) and pharmacies (p); soon: only an estimate ---- */
let pd='';
function calH(D){
  const t=today(),ids=x=>[...x.d||[],...x.r||[],...x.p||[]].filter(i=>S.doctors[i]||S.sites[i]),docs=x=>(x.d||[]).filter(i=>S.doctors[i]),at=(i,d)=>S.sites[S.doctors[i]?where(i,d):i],ks=Object.keys(D).filter(d=>ids(D[d]).length).sort();if(!ks.length)return'';
  const ar={},n={};for(const d of ks){const c={};for(const i of docs(D[d]).length?docs(D[d]):ids(D[d])){const a=nm(at(i,d)?.area);if(a)c[a]=(c[a]||0)+1}ar[d]=Object.keys(c).sort((a,b)=>c[b]-c[a]);if(ar[d][0])n[ar[d][0]]=(n[ar[d][0]]||0)+1}
  const col=Object.keys(n).sort((a,b)=>n[b]-n[a]||a.localeCompare(b)),ws=d=>add(d,-((dt(d).getDay()+1)%7)),tot=d=>{const x=D[d];return[docs(x).length,(x.r||[]).length,(x.p||[]).length]},done=d=>{const l=docs(D[d]).length?docs(D[d]):ids(D[d]);return[l.filter(i=>has(d,i)).length,l.length]};
  if(!ks.includes(pd))pd=ks.find(d=>d>=t)||ks.at(-1);
  let h=WK.map(i=>`<span class="dw">${wday(i).replace(/^ال/,'')}</span>`).join(''),mon=true;
  for(let w=ws(ks[0]);w<=ks.at(-1);w=add(w,7)){const wk=[0,1,2,3,4,5,6].map(i=>add(w,i));if(!wk.some(d=>ar[d])){mon=true;continue}
    h+=wk.map(d=>{const x=D[d],m=mon||+d.slice(8)==1,no=m&&lang=='ar'?+d.slice(8)+'/'+ +d.slice(5,7):fmt(dt(d),m?{day:'numeric',month:'short'}:{day:'numeric'});mon=false;if(!ar[d])return`<span class="dc ${d==t?'now':''}"><b>${no}</b></span>`;
      const[a,b]=done(d),k=col.indexOf(ar[d][0]);
      return`<button class="dc k${k<0||k>7?8:k} ${d==t?'now':d<t?'past':''} ${x.soon?'soon':''}" data-a="pday" data-i="${d}" aria-pressed="${d==pd}" aria-label="${esc([fmt(dt(d),{weekday:'long',day:'numeric',month:'long'}),ar[d].join(L('، ',', ')),d<t?L(`زرت ${a} من ${b}`,`${a} of ${b} visited`):L(`${docs(x).length} دكاترة`,`${docs(x).length} doctors`)].filter(Boolean).join(L('، ',', ')))}"><b>${no}</b><span>${esc((ar[d][0]||'').replace(/^Al[ -]/,''))}</span>${d<t?a>=b?ic('ok'):`<i dir="ltr">${a}/${b}</i>`:''}</button>`}).join('')}
  const x=D[pd],[a,b]=done(pd),q=tot(pd),ci=nm(at(ids(x)[0],pd)?.city);
  return`<div class="mcal">${h}</div><div class="card pday"><h3>${esc(fmt(dt(pd),{weekday:'long',day:'numeric',month:'long'}))}${pd==t?` · ${L('الليلة','today')}`:''}</h3><p class="mut">${esc([ci,ar[pd].join(L('، ',', '))].filter(Boolean).join(': '))}</p><p>${x.soon?L('ديل بيجي دورهم حوالي اليوم ده:','Due around this day:'):pd<t?L(`زرت ${a} من ${b}`,`${a} of ${b} visited`):[q[0]&&L(`${q[0]} دكاترة`,q[0]==1?'1 doctor':`${q[0]} doctors`),q[1]&&L(`${q[1]} عيادات تحويل`,q[1]==1?'1 referral clinic':`${q[1]} referral clinics`),q[2]&&L(`${q[2]} صيدليات`,q[2]==1?'1 pharmacy':`${q[2]} pharmacies`)].filter(Boolean).join(L('، ',', '))}</p>${docs(x).length?`<div class="vl">${docs(x).map(i=>`<button class="vr" data-a="view" data-i="${esc(i)}"><span class="c ${esc(S.doctors[i].cls)}">${esc(S.doctors[i].cls)}</span><span>${esc(nm(S.doctors[i].name))}<small>${esc([has(pd,i)?L('زرته','Visited'):'',nm(at(i,pd)?.name)].filter(Boolean).join(' · '))}</small></span>${ic('next')}</button>`).join('')}</div>`:''}${x.soon?'':`<div class="row"><button data-a="go" data-d="${esc(pd)}">${L('افتح اليوم ده','Open this day')}</button></div>`}</div>`}
// while the list is still growing: the days worked so far, today, and who comes round when
function growD(){const t=today(),D={},put=(d,f,i)=>{const x=D[d]??={d:[],r:[],p:[]};if(!x[f].includes(i))x[f].push(i)},f=i=>S.doctors[i]?'d':S.sites[i]?.kind=='referral'?'r':'p',old=add(t,-28);
  for(const[k]of all()){const d=k.slice(0,10),i=k.slice(11);if(i[0]!='@'&&d>=old&&d<=t&&(S.doctors[i]||S.sites[i]))put(d,f(i),i)}
  const x=S.plan?.days?.[t];if(x)for(const i of[...x.d||[],...x.r||[],...x.p||[]])if(S.doctors[i]||S.sites[i])put(t,f(i),i);
  for(const i in S.doctors){const d=promised(i,t)[0]||dueDay(i);if(d>t){put(d,'d',i);D[d].soon=1}}
  return D}
function rPlan(){
  $('ttl').textContent=L('بلان الزيارات','Visit plan');const c=S.plan;$('sub').textContent=c?fmt(dt(c.start),{day:'numeric',month:'long'})+L(' إلى ',' to ')+fmt(dt(add(c.start,c.len-1)),{day:'numeric',month:'long',year:'numeric'}):'';
  const b=c?`<div class="acts">${bt('set',L('غيّر الإعدادات أو ابدأ بلان جديد','Change settings or start a new plan'),L('عدد الزيارات في اليوم، أيام الإجازة، وكم مرة تزور كل كلاس.','Visits a day, days off, and how often to see each class.'))}${bt('re',L('وزّع الباقي من جديد','Rearrange the days left'),L('بيرتب الأيام الجاية بعد ما تغيّر القائمة. الزيارات العملتها ما بتتغير.','Sorts the coming days again after you change your list. Visits you made stay as they are.'))}</div>`:`<div class="row"><button class="p" data-a="set">${L('اعمل البلان','Build the plan')}</button></div>`;
  if(c&&!built()){const by={};for(const[i,d]of Object.entries(S.doctors)){const x=S.sites[d.site];if(x)(by[akey(x)]??=[]).push([promised(i,today())[0]||dueDay(i)||today(),i])}
    $('sub').textContent=collT();$('plan').innerHTML=fold('howg',L('هسه بنزور ونكبّر القائمة','For now: visit and grow the list'),`<ul>${[L('كل صباح البرنامج بيقترح منطقة واحدة.','Each morning the app suggests one area.'),L('كلاس A و B بيرجع ليهم كل 15 يوم تقريباً، و C مرة في الشهر.','Classes A and B come round about every 15 days, C once a month.'),L(`الباقي من الـ${S.settings.per} للدكاترة الجداد.`,`The rest of the ${S.settings.per} is for new doctors.`)].map(x=>`<li>${x}</li>`).join('')}</ul>`,'hp how',true)+(cg=>cg&&tip('pcal',`<h2 class="sec">${L('الأيام','The days')}</h2>`,L('الأيام الاشتغلتها، واليوم، ومنو بيجي دوره ومتين (الإطار المقطّع تقدير). اضغط على يوم عشان تشوف دكاترته.','The days you worked, today, and who comes round when (a dashed frame is an estimate). Tap a day to see its doctors.'))+cg)(calH(growD()))+Object.keys(by).sort().map(k=>`<h2 class="sec">${esc(k.split('|').reverse().join(L('، ',', ')))}</h2><div class="card">${by[k].sort().map(([n,i])=>`<div class="v"><span class="c ${esc(S.doctors[i].cls)}">${esc(S.doctors[i].cls)}</span><span style="flex:1">${esc(nm(S.doctors[i].name))}<small>${esc(n<=today()?L('مستحق زيارة','due for a visit'):L('حوالي ','around ')+sday(n))}</small></span></div>`).join('')}</div>`).join('')+`<div class="near"><h2>${L('البلان الكامل','The full plan')}</h2><p>${enough()?L('قائمتك بقت كافية.','Your list is now long enough.'):L('بيوزع كل دكتور على أيام الشهر. الأحسن تستنى لما القائمة تكبر.','It gives every doctor a day in the month. Better to wait until the list is longer.')}</p><div class="row"><button class="${enough()?'p':''}" data-a="set">${L('اعمل البلان','Build the plan')}</button></div></div>`;return}
  if(!c){$('plan').innerHTML=setupH()+`<div class="empty"><h2>${L('ما في بلان لسه','No plan yet')}</h2>${b}</div>`;return}
  const{done}=stats(),f=FR(),se=S.settings,rows=['A','B','C'].map(k=>{const l=Object.entries(S.doctors).filter(e=>e[1].cls==k);return[L('كلاس ','Class ')+k,l.reduce((n,e)=>n+Math.min(f[k],done[e[0]]||0),0),l.length*f[k],l.length]});
  const ph=Object.keys(S.sites).filter(i=>S.sites[i].kind=='pharmacy');{const n=ph.reduce((t,i)=>t+phNeed(S.sites[i]),0);rows.push([L('الصيدليات','Pharmacies'),ph.reduce((t,i)=>t+Math.min(phNeed(S.sites[i]),done[i]||0),0),n,n])}
  const rc=Object.keys(S.sites).filter(i=>S.sites[i].kind=='referral'),rt=Object.values(c.days).reduce((n,x)=>n+(x.r||[]).length,0);rows.push([L('عيادات التحويل','Referral clinics'),rc.reduce((n,i)=>n+(done[i]||0),0),rt,rt]);
  const i=c.info,cut=i.cut.A+i.cut.B+i.cut.C;let w='';
  if(cut)w+=`<p>${L(`المطلوب ${i.need} زيارة، والأيام المتبقية بتشيل ${i.cap} بس. ما دخل البلان: ${i.cut.A} من كلاس A\u200f، ${i.cut.B} من كلاس B\u200f، ${i.cut.C} من كلاس C\u200f. زيد الزيارات في اليوم أو أيام الشغل، أو قلل زيارات كلاس. الأولوية دايماً A ثم B ثم C.`,`${i.need} visits are needed but the days left hold ${i.cap}. Left out: ${i.cut.A} class A, ${i.cut.B} class B, ${i.cut.C} class C. Add visits per day or working days, or lower a class. A always goes first, then B, then C.`)}</p>`;
  if(i.left)w+=`<p>${L(`${i.left} زيارة ما لقت يوم مناسب في نفس المدينة أو في أيام الدكتور.`,`${i.left} visits did not fit a day in their own city, or on the days the doctor works.`)}${i.lost?.length?' '+esc(i.lost.filter(x=>S.doctors[x]).slice(0,8).map(x=>nm(S.doctors[x].name)+(never(S.doctors[x])?L(' (أيامه كلها أيام إجازتك)',' (works only on your days off)'):daysT(S.doctors[x])?` (${daysT(S.doctors[x])})`:'')).join(L('، ',', '))+(i.lost.length>8?'…':'.')):''}</p>`;
  const rp=S.settings.rper;
  if(rp&&!rc.length)w+=`<p>${L(`ما في عيادات تحويل في قائمتك. أضفها من القوائم عشان يدخل البلان ${rp} في اليوم.`,`There are no referral clinics in your list. Add them in Lists so the plan can include ${rp} a day.`)}</p>`;
  else if(i.rshort)w+=`<p>${L(`${i.rshort} يوم فيها أقل من ${rp} عيادات تحويل، لأن العيادة الواحدة ما بتتكرر قبل 3 أيام وبتكون في نفس مدينة اليوم. أضف عيادات زيادة.`,`${i.rshort} days have fewer than ${rp} referral clinics, because the same one is not repeated within 3 days and only comes up on days in its city. Add more clinics.`)}</p>`;
  if(i.pleft)w+=`<p>${L(`${i.pleft} زيارة صيدلية ما دخلت البلان. كلاس A بيدخل أول.`,`${i.pleft} pharmacy visits are not in the plan. Class A goes in first.`)}</p>`;
  const dl=Object.values(c.days).map(x=>x.d.length),tot=dl.reduce((a,x)=>a+x,0),sum=`<p class="mut">${L(`${Object.keys(S.doctors).length} دكتور، ${tot} زيارة على ${dl.length} يوم شغل في ${c.len} يوم: من ${Math.min(...dl)} إلى ${Math.max(...dl)} زيارات في اليوم.`,`${Object.keys(S.doctors).length} doctors, ${tot} visits over ${dl.length} working days in a ${c.len}-day plan: ${Math.min(...dl)} to ${Math.max(...dl)} visits a day.`)}</p>`;
  const mk=today().slice(0,7),md=Object.keys(S.visits[mk]||{}).filter(k=>S.doctors[k.slice(11)]).length,mt=monthOf(S.settings);
  const mon=`<div class="cov"><div><b>${L('زيارات ','Visits in ')}${esc(fmt(dt(today()),{month:'long'}))}</b> <span class="mut">${L(`${md} من ${mt} في الشهر`,`${md} of ${mt} a month`)}</span><div class="bar"><i style="width:${pct(md,mt)}%"></i></div></div></div>`;
  const how=fold('how',L('البلان ده اتعمل كيف؟','How was this plan made?'),`<ul>${[L(`كل يوم في مدينة واحدة وأقل عدد من المناطق، وما أكتر من ${se.per} دكاترة.`,`Each day stays in one city and as few areas as possible, with at most ${se.per} doctors.`),L(`كلاس A\u200f: ${se.freq.A} زيارات في الشهر، كلاس B\u200f: ${se.freq.B} في الشهر، كلاس C\u200f: ${se.freq.C} في البلان كله.`,`Class A: ${se.freq.A} visits a month. Class B: ${se.freq.B} a month. Class C: ${se.freq.C} in the whole plan.`),L('لو الأيام ما كفت، A بيدخل أول، بعده B، بعده C.','If there are not enough days, A goes in first, then B, then C.'),L('الدكتور العنده أيام محددة بيدخل في أيامه بس.','A doctor with chosen work days is only planned on those days.'),L('الدكتور العنده أكتر من مكان بيتزار في المكان الأقرب لشغل اليوم، وبيتحسب دكتور واحد.','A doctor with more than one place is seen at the one that suits that day’s area, and counts as one doctor.'),L(`في اليوم كمان لحدي ${se.rper} عيادات تحويل و${se.pper} صيدليات.`,`Up to ${se.rper} referral clinics and ${se.pper} pharmacies are added each day.`),L('الصيدلية كلاس A بتتزار مرتين في البلان والباقي مرة. صيدلية المركز بتظهر مع دكاترته، زيادة على العدد ده.','Class A pharmacies are visited twice in a plan, the others once. A centre’s own pharmacy comes up with its doctors, on top of that number.'),L('الزيارة الفاتتك بتتحول ليوم جاي.','A visit you miss moves to a later day.')].map(x=>`<li>${x}</li>`).join('')}</ul>`,'hp how');
  const h2=(t,x)=>tip('p'+t,`<h2 class="sec">${t}</h2>`,x),cg=calH(c.days);
  $('plan').innerHTML=(w?`<div class="warn">${w}</div>`:'')+(cg?h2(L('الأيام','The days'),L('كل يوم مكتوب فيه منطقته، وكل منطقة ليها لون. اضغط على يوم عشان تشوف دكاترته. الإطار الأزرق هو الليلة. الأيام الفاتت فيها ✓ لو زرت الكل، أو العدد الزرته.','Each day shows its main area, and each area has its colour. Tap a day to see its doctors. The blue frame is today. Past days have a ✓ when everyone was visited, or how many were.'))+cg:'')+h2(L('وصلت وين','Your progress'),L('الخط الأزرق بيزيد مع كل زيارة تعلّم عليها.','The blue bars grow with every visit you tick.'))+`<div class="card">`+mon+(dl.length?sum:'')+`<div class="cov">${rows.map(r=>`<div><b>${r[0]}</b> <span class="mut">${L(`${r[1]} من ${r[2]} زيارة`,`${r[1]} of ${r[2]} visits`)}${r[3]!=r[2]?L(`، ${r[3]} دكتور`,`, ${r[3]} doctors`):''}</span><div class="bar"><i style="width:${pct(r[1],r[2])}%"></i></div></div>`).join('')}</div></div>`+how+b}
/* ---- lists: the search and the list come first, everything else is behind Add or Settings ---- */
let fC=new Set,fA='',kWas=''; // shown classes and area. Adding something clears them, so what was just added is never hidden
// a search looks in every section at once (kAll) until a section is chosen; emptying the search box goes back to that
let kAll=true;const itC=new Map,fN=s=>norm(s).replace(/ى/g,'ي'),KN=()=>[['doctor',L('الدكاترة','Doctors')],['hospital',L('المستشفيات والمراكز','Hospitals and centres')],['clinic',L('العيادات','Clinics')],['pharmacy',L('الصيدليات المستقلة','Pharmacies on their own')],['cpharm',L('صيدليات المستشفيات','Hospital pharmacies')],['referral',L('عيادات التحويل','Referral clinics')],['visit',L('الزيارات','Visits')],['event',L('المواعيد والتذكيرات','Events and reminders')]];
// the entries of one section, kept until the page is drawn again so that typing stays quick. a, b: the two lines under the name; f: everything the search looks in; ar: its areas
function items(k){if(itC.has(k))return itC.get(k);const doc=k=='doctor',cph=k=='cpharm',phs=k=='pharmacy'||cph,{last}=stC||stats(),J=l=>l.filter(Boolean).join(' · ');
  const r=k=='event'?evL():k=='visit'?visL():Object.entries(doc?S.doctors:S.sites).filter(([i,x])=>doc||(phs?x.kind=='pharmacy'&&!!par(i)==cph:x.kind==k)).map(([id,x])=>{const p=doc?S.sites[x.site]||{}:x,ls=!doc&&!cph&&(hasLoc(x)?L('اللوكيشن مسجل','Location saved'):L('بدون لوكيشن','No location yet')),of=cph&&L('تابعة لـ ','Belongs to ')+whoN(par(id)),a=doc?(x.alt?daysT(x):J([nm(p.name),nm(p.area)])):cph?J([of,nm(p.area)]):place(p),b=doc?J([cap(nextT(id,'',true)),nm(x.spec),!x.alt&&daysT(x)]):J([phs&&x.who,ls]);
    const w=waN(x.tel);return{id,n:nm(x.name),c:x.cls,a,b,t:w?x.tel+' +'+w+' 0'+w.replace(/^249/,''):'',s:J([a,b,place(p)]),ar:(doc?slots(x).map(z=>nm(S.sites[z.site]?.area)):[nm(x.area)]).filter(Boolean),l:last[id]||''}});
  for(const x of r){x.fn=fN(x.n);x.f=fN(x.n+' '+x.s+' '+(x.f||'')+' '+(x.t||''))}itC.set(k,r);return r}
const clrF=()=>{$('q').value='';kAll=true;fC.clear();fA='';lim=60},toList=k=>{view='list';$('lk').value=k;sel=null;clrF()},cap=t=>t&&t[0].toUpperCase()+t.slice(1);
function rList(){
  const nd=Object.keys(S.doctors).length,places=Object.entries(S.sites),loc=places.filter(e=>hasLoc(e[1])).length,ks=k=>places.filter(([,s])=>s.kind==k).length,cp=places.filter(([i,s])=>s.kind=='pharmacy'&&par(i)).length;
  const k=$('lk').value,s=fN($('q').value),al=!!s&&kAll&&!sel,doc=k=='doctor',vis=k=='visit'||k=='event',cph=k=='cpharm',phs=k=='pharmacy'||cph,cls=!al&&(doc||phs),K=KN();if(al){fC.clear();fA=''}
  // what matches in a section, those with the words in the name first
  const hit=k=>{const l=items(k).filter(x=>x.f.includes(s));return[...l.filter(x=>x.fn.includes(s)),...l.filter(x=>!x.fn.includes(s))]},found=s?Object.fromEntries(K.map(([i])=>[i,hit(i)])):null,sum=s?K.reduce((n,[i])=>n+found[i].length,0):0;
  $('ttl').textContent=L('القوائم','Lists');
  const kb=$('kinds'),x0=kb.scrollLeft,nums=found?i=>found[i].length:i=>({doctor:nd,pharmacy:ks('pharmacy')-cp,cpharm:cp,visit:all().filter(e=>e[0][11]!='@').length,event:Object.keys(S.events).length}[i]??ks(i)),kc=al?'all':k;
  kb.innerHTML=[...s?[['all',L('الكل','All'),sum]]:[],...K.map(([i,t])=>[i,t,nums(i)])].map(([i,t,n])=>`<button class="ch" data-a="kind" data-i="${i}" aria-pressed="${i==kc}">${t} <small>${n}</small></button>`).join('');
  kb.scrollLeft=x0;if(kWas!=kc){kWas=kc;kb.querySelector('[aria-pressed=true]').scrollIntoView({block:'nearest',inline:'center'})}  const about={doctor:L('كلاس A هو الأهم وبيتزار أكتر، بعده B، بعده C. اضغط على الاسم عشان تشوف كل تفاصيله.','Class A matters most and is visited most often, then B, then C. Tap a name to see everything about them.'),visit:L('كل زيارة علّمت عليها. اضغط عليها عشان تصلح التاريخ أو المنتج أو تحذفها.','Every visit you ticked. Tap one to correct the date or product, or to delete it.'),pharmacy:L('الصيدليات المستقلة. البرنامج بيوزعها على الأيام حسب المنطقة، وكلاس A مرتين. اضغط على الاسم عشان تعدّل.','Pharmacies on their own. The app spreads them over the days by area, class A twice. Tap a name to edit it.'),cpharm:L('صيدليات جوه مستشفى أو مركز أو عيادة. بتظهر مع دكاترة المكان.','Pharmacies inside a hospital, centre or clinic. They come up with the doctors there.'),event:L('كل المواعيد والتذكيرات، والخلصت كمان. اضغط عشان تعدّل.','All events and reminders, finished ones too. Tap one to edit it.'),referral:L('عيادات التحويل بتدخل البلان كل يوم زيادة على الدكاترة. اضغط على الاسم عشان تعدّل.','Referral clinics are added to each day on top of the doctors. Tap a name to edit it.')}[k]||L('الأماكن الفيها دكاترتك. اللوكيشن بيتسجل براه أول مرة تضغط "وصلت".','The places where your doctors work. The location is saved by itself the first time you press I’m here.')+' '+L(`اللوكيشن مسجل لـ ${loc} من ${places.length} مكان.`,`Location saved for ${loc} of ${places.length} places.`);
  const every=al?[]:items(k);
  const ars=vis||al?[]:[...new Set(every.flatMap(x=>x.ar))].sort((a,b)=>a.localeCompare(b,lang));if(!ars.includes(fA))fA='';
  $('lf').innerHTML=`<option value="">${L('كل المناطق','All areas')}</option>`+ars.map(x=>`<option ${x==fA?'selected':''} value="${esc(x)}">${esc(x)}</option>`).join('');$('lf').hidden=ars.length<2;
  $('fcs').innerHTML=cls?['A','B','C'].map(c=>`<button class="ch" data-a="fcls" data-i="${c}" aria-pressed="${fC.has(c)}" aria-label="${L('كلاس ','Class ')+c}">${c}</button>`).join(''):'';$('filt').hidden=!cls&&ars.length<2;
  const l=al?K.flatMap(([i])=>found[i]):every.filter(x=>(!s||x.f.includes(s))&&(!cls||!fC.size||fC.has(x.c))&&(!fA||x.ar.includes(fA)));
  const visits=!al&&(doc||phs||k=='referral');if(!vis&&!al)l.sort((a,b)=>(b.id==fresh)-(a.id==fresh)||($('ls').value=='old'&&visits&&a.l.localeCompare(b.l))||a.n.localeCompare(b.n,lang));$('ls').hidden=!visits;
  $('lh').innerHTML=tip(al?'lall':'l'+k,`<b id="cnt">${al?L(`${sum} نتيجة`,sum==1?'1 result':`${sum} results`):l.length==every.length?L(`${l.length} في القائمة`,`${l.length} in the list`):L(`${l.length} من ${every.length}`,`${l.length} of ${every.length}`)}</b>`,al?L('البحث في كل الأقسام: الدكاترة والأماكن والزيارات والمواعيد. اضغط على قسم فوق عشان تشوف نتائجه بس.','The search looks in every section: doctors, places, visits and reminders. Tap a section above to see only its results.'):about);
  const row=(x,visits,vis)=>`${sel?`<label class="li"><input type="checkbox" data-a="pick" data-i="${esc(x.id)}" ${sel.has(x.id)?'checked':''}>`:`<button class="li" data-a="${vis?'edit':'view'}" data-i="${esc(x.id)}">`}${x.c?`<span class="c ${esc(x.c)}">${esc(x.c)}</span>`:'<span></span>'}<span class="tx"><span class="nl"><span>${esc(x.n)}</span>${visits?`<small class="pl ${x.l?'on':''}">${x.l?`<span class="vh">${L('آخر زيارة ','Last visit ')}</span>`+esc(fmt(dt(x.l),{day:'numeric',month:'short'})):L('ما اتزار','Not visited')}</small>`:''}</span>${vis?`<small class="two">${esc(x.s)}</small>`:[x.a,x.b].filter(Boolean).map(t=>`<small>${esc(t)}</small>`).join('')}</span>${sel?'</label>':ic('next')+'</button>'}`;
  $('rows').innerHTML=al?K.filter(([i])=>found[i].length).map(([i,t])=>{const f=found[i],v=i=='visit'||i=='event';return`<h2 class="gh">${t} <small>${f.length}</small></h2>`+f.slice(0,5).map(x=>row(x,!v&&!['hospital','clinic'].includes(i),v)).join('')+(f.length>5?`<button class="li gm" data-a="kind" data-i="${i}">${L(`اعرض الـ ${f.length} كلهم`,`Show all ${f.length}`)}</button>`:'')}).join(''):l.slice(0,lim).map(x=>row(x,visits,vis)).join('');
  $('none').innerHTML=l.length?'':`<div class="empty">${al||every.length?`<p>${L('ما لقينا شي بالبحث ده.','Nothing matches this search.')}</p><button data-a="clr">${L('اعرض الكل','Show all')}</button>`:`<p>${doc?L('قائمتك لسه فاضية. أضف أول دكتور.','Your list is still empty. Add your first doctor.'):L('ما في شي هنا لسه.','Nothing here yet.')}</p>${vis?'':`<button class="${doc?'p':''}" data-a="add">${ic('plus')}${L('أضف','Add')}</button>`}`}</div>`;
  shown=l.map(x=>x.id);const B=(a,t,x='')=>`<button data-a="${a}" ${x}>${t}</button>`;
  $('selB').innerHTML=al||!l.length&&!sel?'':sel?`<b>${L(`اخترت ${sel.size}`,`${sel.size} selected`)}</b>${B('selAll',L(`اختار الكل (${l.length})`,`Select all (${l.length})`))}${sel.size?(cls?['A','B','C'].map(c=>B('selCls',L('خليهم كلاس ','Make class ')+c,`data-c="${c}"`)).join(''):'')+B('selDel',L('احذف المختار','Delete selected'),'class="del"'):''}${B('selOff',L('خلاص','Done'))}`:B('selOn',L('اختار','Select'),`class="q" aria-label="${L('اختار أكتر من واحد','Select several')}"`);
  $('more').hidden=al||l.length<=lim;
  $('bkT').textContent=mode=='local'?lastBk()?L('آخر نسخة احتياطية: ','Last backup: ')+fmt(dt(lastBk()),{day:'numeric',month:'long',year:'numeric'}):L('ما عملت نسخة احتياطية لسه.','No backup yet.'):'';
  $('nextB').innerHTML=nd&&!built()?`<div class="near"><p class="now">${L('الخطوة الجاية','Next step')}</p><p>${L('لما القائمة تكفي، اعمل البلان والبرنامج بيوزعها على الأيام.','When the list is long enough, build the plan and the app spreads it over the days.')}</p><div class="row"><button data-a="set">${L('اعمل البلان','Build the plan')}</button></div></div>`:'';
  syShow()}
// one line under the title: is my list safe? It turns amber when something is needed. A tap opens that part of Settings
function saveLine(){syIcon();if(view!='list')return;if(mode=='demo'){$('sub').textContent='';return}
  const[c,t,box]=syState(bkDue());$('sub').innerHTML=`<button class="svl ${c}" data-box="${box}"><i></i><span>${t}</span>${ic('next')}</button>`}
function syState(due){const st=olGet(),w=st.at?(st.at.slice(0,10)==today()?'':fmt(dt(st.at.slice(0,10)),{day:'numeric',month:'short'})+' ')+st.at.slice(11,16):'';
  return syOn()&&(syErr=='key'||olErr=='key')?['bad',L('كود الربط ما اتقبل','The connection code was not accepted'),'sy']:syOn()&&(syErr=='gone'||olErr=='gone')?['bad',L('الجهاز ده اتشال من المشروع','This device was removed from the project'),'sy']:syOn()&&olErr=='rep'?['bad',L('اسم الجهاز ده اتغيّر، محتاجين ردك','This device has a new name and needs your answer'),'sy']:syOn()&&!['','net','wait','off'].includes(olErr)?['bad',L('لسه ما اتحفظت أونلاين، بنحاول تاني','Not saved online yet, trying again'),'sy']:syOn()&&syErr=='srv'?['bad',L('النسخة للمطور لسه ما اترسلت، بنحاول تاني','Copy to the developer not sent yet, trying again'),'sy']
    :due?['bad',L('وقت النسخة الاحتياطية','Time for a backup'),'bkD']:!syOn()?['',L('محفوظة في الجهاز ده بس','Saved on this device only'),'bkD']:olBusy||syBusy?['',L('بنحفظ أونلاين…','Saving online…'),'sy']:olErr=='net'||syErr?['',L('ما في نت. تعديلاتك محفوظة هنا','No connection. Your changes are kept here'),'sy']:olErr=='wait'?['',L('منتظرين المطور يوافق على الجهاز','Waiting for the developer to approve this device'),'sy']
    :st.at&&kept('repRev')==st.rev?['ok',L('محفوظة أونلاين، ','Saved online, ')+w,'sy']:st.at?['',L('في تعديلات لسه بتترسل','Recent changes are about to be sent'),'sy']:['',L('بنرسل للمطور','Sending to the developer is on'),'sy']}
const toBox=x=>{for(const i of['bkD','sy'])$(i).open=i==x;syShow();open('dMenu');$(x).scrollIntoView({block:'nearest'})};
$('sub').addEventListener('click',e=>{const b=e.target.closest('[data-box]');if(b)toBox(b.dataset.box)});
// the sync button in the title row, on every page: its dot is green when the list is saved online, amber when something is wrong, grey otherwise; it turns while working.
// A tap sends and receives now, looks for a new version, and says how both went
let syTap=false;
function syIcon(){const b=$('syB'),[c,t]=syState();b.className='ib syb '+(syTap||syBusy||olBusy?'busy ':'')+c;b.ariaLabel=b.title=L('زامن وشيك التحديث. ','Sync and check for updates. ')+t}
$('syB').onclick=async()=>{if(!$('upN').hidden){open('dUp');return}if(syTap)return;syTap=true;syIcon();
  try{$('upC').click();await both(true);for(let n=0;n<100&&(syBusy||olBusy||/^(Checking|بنشيك)/.test($('upS').textContent));n++)await new Promise(r=>setTimeout(r,200))}finally{syTap=false;syIcon()}
  if(!$('upN').hidden){upAsked=true;if(!document.querySelector('dialog[open]'))open('dUp');return}
  if(syOn()&&(['key','rep'].includes(olErr)||syErr=='key')&&!document.querySelector('dialog[open]')){toBox('sy');return}
  tell((syOn()?syState()[1]:L('الجهاز ده ما مربوط، فقائمتك محفوظة فيه بس','This device is not connected, so your list is saved on it only'))+'. '+$('upS').textContent,7000)};
$('addB').onclick=()=>open('dAdd');$('lf').oninput=()=>{fA=$('lf').value;lim=60;rList()};

/* ---- report for the company: only visits that were ticked, never the plan ---- */
let rp={t:'day',d:'',p:'month',a:'',b:'',notes:false,miss:true};
function rSpan(){const t=today(),m=t.slice(0,8)+'01';let a=m,b=t;
  if(rp.p=='last'){b=add(m,-1);a=b.slice(0,8)+'01'}else if(rp.p=='week')a=add(t,-6);
  else if(rp.p=='cycle'&&S.plan){a=S.plan.start;b=add(a,S.plan.len-1)}else if(rp.p=='own'){a=rp.a||m;b=rp.b||t;if(a>b)[a,b]=[b,a]}
  if(b>t)b=t;if(a>b)a=b;return[a,b]}
const remT=v=>[v.rem,...v.more||[]].filter(Boolean).join(', '); // the form has two product columns, so any others join the reminder
function rData(){const[a,b]=rSpan(),o={a,b,days:{},docs:{},n:{d:0,p:0,r:0},gone:0,away:0};
  for(const[k,v]of all()){const d=k.slice(0,10),i=k.slice(11);if(d<a||d>b)continue;if(isM(k)&&S.doctors[i.slice(2)])o.away++;if(i[0]=='@')continue;
    const x=S.doctors[i],s=S.sites[x?where(i,d):i];if(!s){o.gone++;continue}
    const f=x?'d':s.kind=='referral'?'r':'p';(o.days[d]??={d:[],p:[],r:[]})[f].push({x,s,v});o.n[f]++;if(x)o.docs[i]=(o.docs[i]||0)+1}
  for(const z of Object.values(o.days))z.d.sort((p,q)=>p.x.cls.localeCompare(q.x.cls)||nm(p.x.name).localeCompare(nm(q.x.name)));
  return o}
const rType=()=>`<label>${L('نوع التقرير','Report type')}<select id="rT"><option value="day" ${rp.t=='day'?'selected':''}>${L('الفورم اليومي للشركة','Company daily form')}</option><option value="sum" ${rp.t=='sum'?'selected':''}>${L('ملخص فترة','Summary of a period')}</option></select></label>`;
const lastDay=()=>all().map(([k])=>k).filter(k=>k[11]!='@'&&k.slice(0,10)<=today()).sort().at(-1)?.slice(0,10);
const rDay0=()=>rp.d&&rp.d<=today()?rp.d:today();
function dayData(){const d=rDay0(),o={d,docs:[],ph:[],ref:0,units:Object.entries(S.units).filter(e=>e[1].date==d)};
  for(const[k,v]of Object.entries(S.visits[d.slice(0,7)]||{}).sort((a,b)=>(a[1].at||'').localeCompare(b[1].at||''))){const i=k.slice(11);if(!k.startsWith(d)||i[0]=='@')continue;
    const x=S.doctors[i],s=S.sites[i];if(x)o.docs.push({k,v,x});else if(s?.kind=='pharmacy')o.ph.push({k,v,x:s});else if(s?.kind=='referral')o.ref++}
  return o}
const dmy=d=>+d.slice(8)+'/'+ +d.slice(5,7)+'/'+d.slice(0,4),DEPT=()=>S.report?.dept??'Sales&Marketing';
// nothing recorded: a short message and one button in place of an empty form, which stays one tap away
const noRep=(t,x,main,more)=>`<div class="empty np"><span class="art">${ic('rep')}</span><h2>${t}</h2><p class="mut">${x}</p>${main}<div class="row">${more}</div></div>`,toT=c=>`<button class="${c}" data-a="toT">${L('امشي لليوم','Go to Today')}</button>`;
// same sections, columns and order as the company's paper "Daily visit" form, always in English
function rDay(){
  const o=dayData(),R=S.report||{},bi=t=>`<bdi>${esc(t)}</bdi>`,ed=(a,i)=>`<button class="q np" data-a="${a}" data-i="${esc(i)}">${L('عدّل','Edit')}</button>`;
  $('ttl').textContent=L('التقرير','Report');$('sub').textContent=fmt(dt(o.d),{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  const tb=(w,head,rows,min)=>`<div class="tw"><table><colgroup>${w.map(x=>`<col style="width:${x}%">`).join('')}</colgroup><thead><tr>${head.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.concat(Array(Math.max(0,min-rows.length)).fill(head.map(()=>''))).map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const ap=v=>['AM','PM'].map(s=>shift(v)==s?'✓':'');
  const noS=[...o.docs,...o.ph].filter(e=>!shift(e.v)).length,noP=o.docs.filter(e=>!e.v.prod).length,todo=[noS&&L(`${noS} زيارة بدون AM أو PM`,`${noS} visits without AM or PM`),noP&&L(`${noP} دكتور بدون منتج رئيسي`,`${noP} doctors without a main product`),o.ref&&L(`${o.ref} زيارة عيادة تحويل ما ليها مكان في الفورم، فما ظهرت`,`${o.ref} referral clinic visits, which the form has no section for, so they are not shown`)].filter(Boolean);
  const last=lastDay();if(!o.docs.length&&!o.ph.length&&!o.units.length&&rp.blank!=o.d){$('rep').innerHTML=`<div class="np g">${rType()}<label>${L('اليوم','Day')}<input type="date" id="rD" value="${o.d}" max="${today()}"></label></div>`+noRep(o.d==today()?L('لسه ما في زيارات الليلة','No visits yet today'):L('ما في زيارات في اليوم ده','No visits on this day'),L('الفورم بيتملي براه لما تعلّم على زياراتك في "اليوم".','The form fills itself in as you tick visits on Today.'),last?`<button class="p" data-a="lastD">${L('افتح آخر يوم فيه زيارات','Open the last day with visits')}</button>`:toT('p'),`<button class="q" data-a="unit">${L('أضف زيارة وحدة (Unit)','Add unit visit')}</button><button class="q" data-a="blank" data-i="${o.d}">${L('وريني الفورم الفاضي','Show the blank form')}</button>`);return}
  const miss1=o.docs.find(e=>!e.v.prod)||[...o.docs,...o.ph].find(e=>!shift(e.v));
  const [mb,mx]=more('send',`<button data-a="sendT">${L('أرسل كرسالة','Send as a message')}</button><button data-a="pdf">${L('اطبع أو احفظ PDF','Print or save as PDF')}</button><button data-a="xls">${L('نزّل ملف لـ Excel','Download for Excel')}</button>`,L('طرق تانية','Other ways'));if(!R.name)isO('who')||opn.set('who',true);
  $('rep').innerHTML=`<div class="np">${tip('rep',`<h2 class="sec">${L('بيتملي براه من زياراتك','Filled in from your visits')}</h2>`,`<ol><li>${L('اختار اليوم.','Choose the day.')}</li><li>${L('لو في حاجة ناقصة بتظهر في المربع الأصفر. كمّلها.','Anything missing is shown in the yellow box. Fill it in.')}</li><li>${L('اضغط "أرسل PDF" واختار واتساب أو أي تطبيق، وبعدها اختار الزول.','Press Send PDF, choose WhatsApp or another app, then choose who gets it.')}</li></ol>${L('<b>زيارة وحدة (Unit)</b>: لما تزور قسم في مستشفى وما دكتور واحد. بتظهر في جدول Units.','<b>Unit visit</b> is for a hospital department rather than one doctor. It appears in the Units table.')}`)}<div class="g">${rType()}<label>${L('اليوم','Day')}<input type="date" id="rD" value="${o.d}" max="${today()}"></label></div>
  ${fold('who',R.name?esc(R.name+' · '+DEPT()):L('اسمك والقسم','Your name and department'),`<div class="g"><label>${L('اسم المندوب (MR)','Your name (MR)')}<input id="rN" dir="auto" value="${esc(R.name)}"></label><label>${L('القسم (Department)','Department')}<input id="rDp" dir="auto" value="${esc(DEPT())}"></label></div>`)}
  ${!o.docs.length&&!o.ph.length&&!o.units.length?`<div class="warn">${L('ما في زيارات مسجلة في اليوم ده.','No visits are recorded on this day.')}${lastDay()?`<button data-a="lastD">${L('افتح آخر يوم فيه زيارات','Open the last day with visits')}</button>`:''}</div>`:todo.length?`<div class="warn"><b>${L('راجع قبل ما ترسل:','Check before sending:')}</b> ${esc(todo.join(L('، ','; ')))}.${miss1?`<button data-a="edit" data-i="${esc(miss1.k)}">${L('كمّل: ','Fill in: ')}${esc(nm(miss1.x.name))}</button>`:''}</div>`:''}
  <button class="p wide" data-a="send">${L('أرسل PDF (واتساب وغيره)','Send PDF (WhatsApp and more)')}</button><div class="row"><button data-a="unit">${L('أضف زيارة وحدة (Unit)','Add unit visit')}</button>${mb}</div>${mx}</div>
  <article class="paper form">${mode=='demo'?`<div class="warn"><b>Sample data, not a real report</b></div>`:''}
  <p><b>Date:</b> ${dmy(o.d)}<br><b>MR:</b> ${bi(R.name)}<br><b>Department:</b> ${bi(DEPT())}</p><p style="margin-top:12px"><b>Daily visit</b></p>
  <h3>Doctors</h3>${tb([32,10,10,18,14,16],['','AM','PM','Main product','Reminder','Remarks'],o.docs.map(({k,v,x})=>[bi(nm(x.name))+(nm(x.spec)?' - '+bi(nm(x.spec)):'')+ed('edit',k),...ap(v),bi(v.prod),bi(remT(v)),bi(v.note)]),12)}
  <h3>Pharmacy</h3>${tb([32,10,10,20,28],['','AM','PM','Order','Feedback'],o.ph.map(({k,v,x})=>[bi(nm(x.name))+ed('edit',k),...ap(v),bi(v.order),bi(v.note)]),12)}
  <h3>Units</h3>${tb([30,18,13,13,10,16],['','Hospital','Registrar','Medical','H.O','Message'],o.units.map(([i,u])=>[bi(u.name)+ed('unit',i),bi(u.hosp),bi(u.reg),bi(u.med),bi(u.ho),bi(u.msg)]),5)}</article>`}
function rRep(){
  if(rp.t=='day')return rDay();
  const o=rData(),ds=Object.keys(o.days).sort(),long={day:'numeric',month:'long',year:'numeric'},per=fmt(dt(o.a),long)+L(' إلى ',' to ')+fmt(dt(o.b),long),avg=ds.length?(o.n.d/ds.length).toFixed(1).replace('.0',''):0,R=S.report||{},sep=L('، ',', ');
  $('ttl').textContent=L('التقرير','Report');$('sub').textContent=per;
  const opt=(v,t)=>`<option value="${v}" ${rp.p==v?'selected':''}>${t}</option>`,fact=(n,t)=>`<div><b>${n}</b>${t}</div>`;
  const pSel=()=>`<label>${L('الفترة','Period')}<select id="rP">${opt('month',L('الشهر ده','This month'))}${opt('last',L('الشهر الفات','Last month'))}${opt('week',L('آخر 7 أيام','Last 7 days'))}${built()?opt('cycle',L('البلان الحالي','Current plan')):''}${opt('own',L('تواريخ محددة','Choose dates'))}</select></label>${rp.p=='own'?`<label>${L('من','From')}<input type="date" id="rA" value="${o.a}" max="${today()}"></label><label>${L('إلى','To')}<input type="date" id="rB" value="${o.b}" max="${today()}"></label>`:''}`;
  if(!ds.length&&rp.blank!='sum'){$('rep').innerHTML=`<div class="np g">${rType()}${pSel()}</div>`+noRep(L('ما في زيارات في الفترة دي','No visits in this period'),L('اختار فترة تانية من فوق، أو سجّل زياراتك في "اليوم".','Choose another period above, or record your visits on Today.'),toT('p'),`<button class="q" data-a="blank" data-i="sum">${L('وريني التقرير برضو','Show the report anyway')}</button>`);return}
  const cls=['A','B','C'].map(k=>{const l=Object.keys(S.doctors).filter(i=>S.doctors[i].cls==k),seen=l.filter(i=>o.docs[i]);return{k,n:l.length,seen:seen.length,two:l.filter(i=>o.docs[i]>1).length,v:seen.reduce((t,i)=>t+o.docs[i],0)}});
  const row=(c,t)=>`<tr><td>${t}</td><td>${c.n}</td><td>${c.seen}</td><td>${pct(c.seen,c.n)}%</td><td>${c.two}</td><td>${c.v}</td></tr>`,sum=cls.reduce((t,c)=>({n:t.n+c.n,seen:t.seen+c.seen,two:t.two+c.two,v:t.v+c.v}));
  const names=l=>l.map(e=>esc(nm(e.s.name))+(rp.notes&&e.v.note?`<br><span class="mut">${esc(e.v.note)}</span>`:'')).join('<br>');
  const un=['A','B','C'].map(k=>[k,Object.keys(S.doctors).filter(i=>S.doctors[i].cls==k&&!o.docs[i]).map(i=>nm(S.doctors[i].name)).sort()]).filter(x=>x[1].length);
  const [mb,mx]=more('send',`<button data-a="sendT">${L('أرسل كرسالة','Send as a message')}</button><button data-a="pdf">${L('اطبع أو احفظ PDF','Print or save as PDF')}</button><button data-a="xls">${L('نزّل ملف لـ Excel','Download for Excel')}</button>`,L('طرق تانية','Other ways'));
  $('rep').innerHTML=`<div class="np">${hp(L('ملخص لمديرك: كم دكتور زرت ومنو الفضل. بيحسب الزيارات العلّمت عليها بس.','A summary for your manager: how many doctors you saw and who is left. It only counts visits you ticked.'))}<div class="g" style="margin-top:12px">${rType()}${pSel()}</div>
  <div class="g" style="margin-top:12px"><label>${L('اسم المندوب','Your name')}<input id="rN" value="${esc(R.name)}"></label><label>${L('الشركة','Company')}<input id="rC" value="${esc(R.company)}"></label></div>
  <label class="chk"><input type="checkbox" id="rMiss" ${rp.miss?'checked':''}>${L('اكتب الدكاترة الما اتزاروا','List doctors not seen')}</label>
  <label class="chk"><input type="checkbox" id="rNotes" ${rp.notes?'checked':''}>${L('ضيف ملاحظات الزيارات (راجعها قبل ما ترسل)','Include visit notes (check them before sending)')}</label>
  <button class="p wide" data-a="send">${L('أرسل PDF (واتساب وغيره)','Send PDF (WhatsApp and more)')}</button><div class="row">${mb}</div>${mx}</div>
  <article class="paper">${mode=='demo'?`<div class="warn"><b>${L('بيانات تجريبية، وليس تقريراً حقيقياً','Sample data, not a real report')}</b></div>`:''}
  <h2>${L('تقرير زيارات المندوب الطبي','Medical representative visit report')}</h2><p>${esc(per)}</p>
  <p>${[R.name&&L('المندوب: ','Representative: ')+esc(R.name),R.company&&L('الشركة: ','Company: ')+esc(R.company),L('منطقة العمل: ','Territory: ')+TERR.map(nm).join(L(' و',' and '))].filter(Boolean).join('<br>')}</p>
  <div class="facts">${fact(o.n.d,L('زيارات الأطباء','doctor visits'))}${fact(sum.seen,L('أطباء تمت زيارتهم','doctors seen'))}${fact(ds.length,L('أيام الزيارات','days with visits'))}${fact(avg,L('متوسط الأطباء يومياً','doctors a day'))}${fact(o.n.r,L('زيارات عيادات التحويل','referral clinic visits'))}${fact(o.n.p,L('زيارات الصيدليات','pharmacy visits'))}</div>
  ${o.gone?`<p class="mut np" style="margin-top:12px">${L(`${o.gone} زيارة ما اتحسبت لأن الدكتور أو المكان اتحذف من القوائم.`,`${o.gone} visits are not counted because the doctor or place was deleted from your lists.`)}</p>`:''}
  ${o.away?`<p class="mut" style="margin-top:12px">${L(`محاولات ما كان فيها الطبيب موجوداً: ${o.away}`,`Attempts when the doctor was not available: ${o.away}`)}</p>`:''}
  <h3>${L('التغطية حسب الفئة','Coverage by class')}</h3><div class="tw"><table><thead><tr>${[L('الفئة','Class'),L('في القائمة','In list'),L('تمت زيارتهم','Seen'),L('التغطية','Coverage'),L('مرتان أو أكثر','Twice or more'),L('الزيارات','Visits')].map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${cls.map(c=>row(c,c.k)).join('')}${row(sum,`<b>${L('المجموع','Total')}</b>`)}</tbody></table></div>
  <div class="sign"><div>${L('توقيع المندوب والتاريخ','Representative signature and date')}</div><div>${L('توقيع المدير والتاريخ','Manager signature and date')}</div></div>
  <h3>${L('الزيارات اليومية','Visits day by day')}</h3>${ds.length?`<div class="tw"><table class="log"><thead><tr>${[L('التاريخ','Date'),L('المنطقة','Area'),L('الأطباء','Doctors'),L('عيادات التحويل','Referral clinics'),L('الصيدليات','Pharmacies')].map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${ds.map(d=>{const z=o.days[d];return`<tr><td>${esc(fmt(dt(d),{weekday:'short',day:'numeric',month:'short'}))}</td><td>${esc([...new Set([...z.d,...z.r,...z.p].map(e=>nm(e.s.area)))].join(sep))}</td><td>${z.d.map(e=>`${esc(nm(e.x.name))} (${esc(e.x.cls)}) <span class="mut">${esc(nm(e.s.name))}</span>${rp.notes&&e.v.note?`<br><span class="mut">${esc(e.v.note)}</span>`:''}`).join('<br>')}</td><td>${names(z.r)}</td><td>${names(z.p)}</td></tr>`}).join('')}</tbody></table></div>`:`<p class="mut">${L('لا توجد زيارات مسجلة في هذه الفترة.','No visits are recorded in this period.')}</p>`}
  ${rp.miss&&un.length?`<h3>${L('أطباء لم تتم زيارتهم في هذه الفترة','Doctors not seen in this period')}</h3>${un.map(([k,l])=>`<p><b>${L('الفئة ','Class ')}${k}${L('\u200f','')} (${l.length}):</b> ${esc(l.join(sep))}</p>`).join('')}`:''}</article>`}
$('rep').addEventListener('change',e=>{const i=e.target.id,v=e.target.value;
  if(i=='rT')rp.t=v;else if(i=='rD')rp.d=v;else if(i=='rP'){if(v=='own')[rp.a,rp.b]=rSpan();rp.p=v}else if(i=='rA')rp.a=v;else if(i=='rB')rp.b=v;else if(i=='rMiss')rp.miss=e.target.checked;else if(i=='rNotes')rp.notes=e.target.checked;
  else if(['rN','rC','rDp'].includes(i))setDoc('report',{...S.report,[{rN:'name',rC:'company',rDp:'dept'}[i]]:v.trim()});else return;
  // a tap on a button right after typing must still land, so wait for it
  setTimeout(()=>{if(view=='rep'){const f=document.activeElement?.id;rRep();if(f)$(f)?.focus({preventScroll:true})}},150)});
const rName=()=>{if(rp.t=='day')return'daily-visit-'+rDay0();const[a,b]=rSpan();return'visit-report-'+a+'-to-'+b};
function rPrint(){rRep();const t=document.title;document.title=rName();addEventListener('afterprint',()=>document.title=t,{once:true});print()}
// sending: the PDF shows exactly what is on screen, the message is the same report in words
let sending=false;
async function sendPdf(){if(sending)return;sending=true;rRep();tell(L('بنجهز الملف…','Preparing the file…'));
  try{const name=rName()+'.pdf',blob=await reportPdf(document.querySelector('#rep .paper'),rName(),rp.t=='day');
    if(await shareOut({name,blob}))tell('');else{save(name,blob,'application/pdf');tell(L('الجهاز ده ما فيه قائمة مشاركة، فالملف اتنزّل. أرسله من التنزيلات.','This device has no share menu, so the file was saved instead. Send it from your downloads.'),12000)}}
  catch(e){console.error(e);tell(L('ما قدرنا نجهز الملف. جرّب "اطبع أو احفظ PDF".','The file could not be prepared. Try Print or save as PDF.'))}
  finally{sending=false}}
function rText(){const j=l=>l.filter(Boolean).join(' - '),demo=mode=='demo'?['*Sample data, not a real report*']:[],nl=(t,l)=>l.length?['',`*${t} (${l.length})*`,...l.map((x,i)=>`${i+1}. ${x}`)]:[];
  if(rp.t=='day'){const o=dayData();return[...demo,'*Daily visit*','Date: '+dmy(o.d),S.report?.name&&'MR: '+S.report.name,'Department: '+DEPT(),
    ...nl('Doctors',o.docs.map(({v,x})=>j([nm(x.name),nm(x.spec),shift(v),v.prod&&'Main: '+v.prod,remT(v)&&'Reminder: '+remT(v),v.note]))),
    ...nl('Pharmacy',o.ph.map(({v,x})=>j([nm(x.name),shift(v),v.order&&'Order: '+v.order,v.note]))),
    ...nl('Units',o.units.map(([,u])=>j([u.name,u.hosp,u.msg])))].filter(x=>x!=null&&x!==false).join('\n')}
  const o=rData(),long={day:'numeric',month:'long',year:'numeric'},days=Object.keys(o.days).length,seen=Object.keys(o.docs),cl=k=>{const l=Object.keys(S.doctors).filter(i=>S.doctors[i].cls==k);return[k,l.filter(i=>o.docs[i]).length,l.length]};
  return[...demo,'*'+L('ملخص الزيارات','Visit summary')+'*',fmt(dt(o.a),long)+L(' إلى ',' to ')+fmt(dt(o.b),long),S.report?.name&&L('المندوب: ','Representative: ')+S.report.name,'',L('زيارات الأطباء: ','Doctor visits: ')+o.n.d,L('أطباء تمت زيارتهم: ','Doctors seen: ')+seen.length,L('أيام الزيارات: ','Days with visits: ')+days,L('زيارات عيادات التحويل: ','Referral clinic visits: ')+o.n.r,L('زيارات الصيدليات: ','Pharmacy visits: ')+o.n.p,o.away&&L('محاولات ما كان فيها الطبيب موجوداً: ','Doctor not available: ')+o.away,'',...['A','B','C'].map(cl).map(([k,a,b])=>L(`الفئة ${k}\u200f: ${a} من ${b}`,`Class ${k}: ${a} of ${b}`))].filter(x=>x!=null&&x!==false).join('\n')}
async function sendText(){const text=rText();if(await shareOut({text}))return;const a=document.createElement('a');a.href='https://wa.me/?text='+encodeURIComponent(text);a.target='_blank';a.rel='noopener';a.click()}
function dayCsv(){const o=dayData(),ap=v=>['AM','PM'].map(s=>shift(v)==s?'x':''),full=x=>[nm(x.name),nm(x.spec)].filter(Boolean).join(' - ');
  save(rName()+'.csv',toCsv([...mode=='demo'?[['Sample data, not a real report']]:[],['Date',dmy(o.d)],['MR',S.report?.name],['Department',DEPT()],[],['DOCTORS','AM','PM','Main product','Reminder','Remarks'],...o.docs.map(({v,x})=>[full(x),...ap(v),v.prod,remT(v),v.note]),[],['PHARMACY','AM','PM','Order','Feedback'],...o.ph.map(({v,x})=>[nm(x.name),...ap(v),v.order,v.note]),[],['UNITS','Hospital','Registrar','Medical','H.O','Message'],...o.units.map(([,u])=>[u.name,u.hosp,u.reg,u.med,u.ho,u.msg])]),'text/csv')}
function rCsv(){if(rp.t=='day')return dayCsv();const o=rData(),rows=[[L('التاريخ','Date'),L('النوع','Type'),L('الاسم','Name'),L('الكلاس','Class'),L('التخصص','Specialty'),L('المكان','Place'),L('المنطقة','Area'),L('المدينة','City'),...rp.notes?[L('ملاحظة','Note')]:[]]];
  if(mode=='demo')rows.unshift([L('بيانات تجريبية، ما تقرير حقيقي','Sample data, not a real report')]);
  for(const d of Object.keys(o.days).sort())for(const f of'drp')for(const{x,s,v}of o.days[d][f])rows.push([d,x?L('دكتور','Doctor'):KIND()[s.kind],nm((x||s).name),x?.cls,nm(x?.spec),nm(s.name),nm(s.area),nm(s.city),...rp.notes?[v.note]:[]]);
  save(rName()+'.csv',toCsv(rows),'text/csv')}

/* ---- managing entries: edit, delete with undo ---- */
let sel=null,shown=[],curV=null;
const visL=()=>all().filter(([k])=>k[11]!='@').sort((a,b)=>b[0].localeCompare(a[0])).map(([k,v])=>{const i=k.slice(11),x=S.doctors[i],p=S.sites[x?where(i,k.slice(0,10)):i];
  return{id:k,f:k.slice(0,10),c:x?.cls,n:nm((x||p)?.name)||L('دكتور أو مكان محذوف','Deleted doctor or place'),s:[fmt(dt(k.slice(0,10)),{weekday:'short',day:'numeric',month:'short',year:'numeric'}),x&&nm(p?.name),p&&nm(p.area),RES()[v.res],v.note].filter(Boolean).join(' · ')}});
const isV=i=>/^\d{4}-\d\d-\d\d_/.test(i),visitsOf=ids=>all().filter(([k])=>ids.includes(k.slice(11))).length;
const evL=()=>Object.entries(S.events).sort((a,b)=>b[1].date.localeCompare(a[1].date)).map(([id,e])=>({id,n:evT(e),s:[sday(e.date),e.time,e.title&&whoN(e.who),evOpen(e)?'':L('خلص','Done'),e.note].filter(Boolean).join(' · ')}));
function remove(ids){ // doctors, places and visits; true when something was deleted
  const linked=ids.filter(i=>S.sites[i]&&Object.keys(S.doctors).some(d=>atS(d,i)&&!ids.includes(d))),go=ids.filter(i=>!linked.includes(i)&&(S.doctors[i]||S.sites[i]||S.events[i]||isV(i)&&has(i.slice(0,10),i.slice(11))));
  const why=linked.length?L(`${linked.length} مكان فيه دكاترة، فما اتحذف. انقل الدكاترة أو احذفهم أول.`,`${linked.length} places still have doctors, so they were kept. Move or delete those doctors first.`):'';
  if(!go.length){if(why)tell(why);return false}
  const n=visitsOf(go.filter(i=>!isV(i))),one=go.length==1&&(nm((S.doctors[go[0]]||S.sites[go[0]])?.name)||S.events[go[0]]&&evT(S.events[go[0]])||L('الزيارة دي','this visit'));
  if(!confirm((one?L(`نحذف ${one}؟`,`Delete ${one}?`):L(`نحذف ${go.length}؟`,`Delete ${go.length} entries?`))+(n?L(` عندهم ${n} زيارة مسجلة، وما حتظهر في التقرير.`,` They have ${n} recorded visits, which will no longer appear in reports.`):'')))return false;
  const before=JSON.stringify(S);
  for(const i of go){if(isV(i))delete S.visits[i.slice(0,7)][i];else{delete S.doctors[i];delete S.sites[i];delete S.events[i];for(const[k,e]of Object.entries(S.events))if(e.who==i){if(e.title)S.events[k]={...e,who:''};else delete S.events[k]}for(const d of Object.values(S.plan?.days||{}))for(const f of'dpr')if(d[f])d[f]=d[f].filter(x=>x!=i)}}
  persist();if(go.some(i=>isV(i)||/^e/.test(i)))replan();undoS=before;tell(L(`اتحذف ${go.length}. `,`${go.length} deleted. `)+why,20000,true);return true}
$('undo').onclick=()=>{if(!undoS)return;S=load(undoS);persist();tell(L('رجعنا كل شي زي ما كان.','Everything is back as it was.'),6000);render()};
function editVisit(k){curV=k;const v=has(k.slice(0,10),k.slice(11));if(!v)return;const x=visL().find(z=>z.id==k);$('vn').textContent=x.n;$('vd').value=k.slice(0,10);$('vt').value=v.note||'';$('ve').textContent='';
  const i=k.slice(11),ph=S.sites[i]?.kind=='pharmacy';$('vs').value=shift(v);$('vp').value=v.prod||'';$('vr').value=v.rem||'';$('vm').value=(v.more||[]).join(', ');$('vor').value=v.order||'';$('vres').innerHTML=`<option value="">${L('ما محدد','Not set')}</option>`+Object.entries(RES()).map(([k,t])=>`<option value="${k}">${t}</option>`).join('');$('vres').value=v.res||'';$('vD').hidden=!S.doctors[i];$('vO').hidden=!ph;$('vtl').textContent=ph?L('رأي الصيدلية (Feedback)','Feedback'):L('ملاحظات (Remarks)','Remarks');prods();open('dVis')}
// morning or evening: what was chosen, else the time it was ticked, unless that was on another day
const shift=v=>v.shift||(v.late||!v.at?'':+v.at.slice(11,13)<12?'AM':'PM');
function prods(){const o=(i,l)=>$(i).innerHTML=[...new Set(l.filter(Boolean))].sort().map(x=>`<option value="${esc(x)}">`).join('');const u=Object.values(S.units);o('lpr',[...all().flatMap(([,v])=>[v.prod,v.rem,...v.more||[]]),...u.map(x=>x.msg)]);o('lun',u.map(x=>x.name))}
/* ---- straight after a doctor is ticked: which medicines were presented, and whether to come back ---- */
let pq=[],pD='',ps=[],pr='';
const resH=()=>$('pres').innerHTML=Object.entries(RES()).map(([k,t])=>`<button type="button" class="chip" data-r="${k}" aria-pressed="${pr==k}">${t}</button>`).join('');
const topP=()=>{const n={};for(const[,v]of all())for(const p of[v.prod,v.rem,...v.more||[]])if(p)n[p]=(n[p]||0)+1;return Object.keys(n).sort((a,b)=>n[b]-n[a]).slice(0,14)};
function askProd(ids,d){pq=ids.filter(i=>S.doctors[i]&&has(d,i));pD=d;if(pq.length)nextP()}
function nextP(){const v=has(pD,pq[0]);ps=[v.prod,v.rem,...v.more||[]].filter(Boolean);$('pn').textContent=nm(S.doctors[pq[0]].name);{const w=pD==today()&&wrongT(pq[0],where(pq[0],pD));$('pnw').textContent=w?w+L('. الزيارة اتسجلت عادي.','. The visit is recorded anyway.'):''}$('pi').value='';$('pb').value='';$('pbw').textContent='';$('pb').min=add(pD>today()?pD:today(),1);$('pall').hidden=pq.length<2;$('pall').textContent=L(`نفس الأدوية لكل الـ${pq.length}`,`Same medicines for all ${pq.length}`);pr=v.res||'';$('pnt').value=v.note||'';resH();chips();if(!$('dPr').open)open('dPr');else $('dPr').was=vals($('dPr'))}
function chips(){$('pc').innerHTML=[...new Set([...ps,...topP()])].map(p=>`<button type="button" class="chip" data-p="${esc(p)}" aria-pressed="${ps.includes(p)}">${ps.includes(p)?`<b>${ps.indexOf(p)+1}</b>`:''}${esc(p)}</button>`).join('')}
$('pres').onclick=e=>{const r=e.target.closest('[data-r]')?.dataset.r;if(r){pr=pr==r?'':r;resH()}};
const addP=()=>{for(const p of $('pi').value.split(/[,،]/).map(x=>x.trim()))if(p&&!ps.includes(p))ps.push(p);$('pi').value='';chips()};
$('pc').onclick=e=>{const p=e.target.closest('[data-p]')?.dataset.p;if(p==null)return;ps=ps.includes(p)?ps.filter(x=>x!=p):[...ps,p];chips()};
$('padd').onclick=addP;$('pi').onkeydown=e=>{if(e.key=='Enter'){e.preventDefault();addP()}};
$('pb').addEventListener('input',()=>$('pbw').textContent=offT(pq[0],$('pb').value));
function saveP(every){if(!$('pb').reportValidity())return;addP();const back=$('pb').value,i0=pq[0];for(const i of every?pq:[i0]){const v=has(pD,i);if(!v)continue;const n={...v};delete n.prod;delete n.rem;delete n.more;if(ps[0])n.prod=ps[0];if(ps[1])n.rem=ps[1];if(ps[2])n.more=ps.slice(2);if(i==i0){const t=$('pnt').value.trim();delete n.res;delete n.note;if(pr)n.res=pr;if(t)n.note=t}visit(pD,i,n)} // the result and the note are about this doctor alone
  if(back){patch('events',{[uid('e')]:{kind:'rem',title:'',date:back,who:i0,made:stamp()}});replan();tell(L('بنذكرك ترجع لـ ','You will be reminded to go back to ')+nm(S.doctors[i0].name)+L(' يوم ',' on ')+sday(back)+'.',8000)}
  pq=every?[]:pq.slice(1);if(pq.length)nextP();else $('dPr').close();render()}
/* ---- the doctor was not there: the attempt is kept with its reason, and the visit moves to another day ---- */
let mI='',mD='',mW='out';
const whyH=()=>{$('mw').innerHTML=Object.entries(WHY()).map(([k,t])=>`<button type="button" class="chip" data-w="${k}" aria-pressed="${mW==k}">${t}</button>`).join('');$('mbT').textContent=mW=='leave'?L('راجع متين؟','When are they back?'):L('عارف يوم أحسن؟ اختاره','Know a better day? Choose it')};
function askAway(i,d){mI=i;mD=d;mW='out';$('mn').textContent=nm(S.doctors[i].name);const h=awayT(i);$('mh').textContent=h;$('mh').hidden=!h;$('mb').value='';$('mb').min=add(today(),1);$('mbw').textContent='';whyH();open('dMiss')}
$('mw').onclick=e=>{const w=e.target.closest('[data-w]')?.dataset.w;if(w){mW=w;whyH()}};
$('mb').addEventListener('input',()=>$('mbw').textContent=offT(mI,$('mb').value));
const freeDay=i=>{for(let n=1;n<22;n++){const d=add(today(),n);if(!S.settings.off.includes(dt(d).getDay())&&works(S.doctors[i],d))return d}return add(today(),1)};
$('dMiss').querySelector('form').onsubmit=e=>{e.preventDefault();const i=mI,d=mD,x=S.doctors[i];if(!$('mb').reportValidity())return;if(!x){$('dMiss').close();return}
  const before=JSON.stringify(S),back=$('mb').value,due=evs(z=>z.who==i&&z.kind=='rem'&&!z.title&&z.date<=today()),to=back||(due.length?freeDay(i):'');visit(d,'@!'+i,{...d==today()?{at:stamp()}:{at:d+'T12:00',late:1},why:mW,...pv(i,where(i,d))});
  if(to)patch('events',Object.fromEntries(due.length?due.map(([k,z],n)=>[k,n?{...z,done:stamp()}:{...z,date:to,made:stamp()}]):[[uid('e'),{kind:'rem',title:'',date:to,who:i,made:stamp()}]])); // a promised day moves too
  replan();undoS=before;const n=nextT(i,d);tell(nm(x.name)+': '+(n||(built()?L('ما فضل يوم مناسب ليه في البلان ده','no suitable day left in this plan'):L('البرنامج بيقترحه تاني','the app will suggest them again')))+'. '+awayT(i),15000,true);$('dMiss').close();render()};
$('dPr').querySelector('form').onsubmit=e=>{e.preventDefault();saveP(false)};$('pall').onclick=()=>saveP(true);
/* ---- events and reminders ---- */
for(const i of['eW','eD'])$(i).addEventListener('input',()=>$('eE').textContent=offT($('eW').value,$('eD').value));
let curE=null;
function editEv(id,who){curE=id;const x=S.events[id]||{kind:who&&S.doctors[who]?'rem':'event',date:day>=today()?day:today(),who},o=(l,t)=>`<optgroup label="${t}">${l.map(([i,x])=>[i,nm(x.name)+(S.doctors[i]?' · '+[...new Set(slots(x).map(z=>whoN(z.site)))].join(L('، ',', ')):'')]).sort((a,b)=>a[1].localeCompare(b[1],lang)).map(([i,n])=>`<option value="${esc(i)}">${esc(n)}</option>`).join('')}</optgroup>`;
  $('eW').innerHTML=`<option value="">${L('ما مربوط بزول','Nobody in particular')}</option>`+o(Object.entries(S.sites),L('الأماكن','Places'))+o(Object.entries(S.doctors),L('الدكاترة','Doctors'));
  $('eK').value=x.kind;$('eT').value=x.title||'';$('eD').value=x.date;$('eH').value=x.time||'';$('eW').value=x.who||'';$('eN').value=x.note||'';$('eE').textContent='';$('ex').hidden=!id;open('dEv')}
$('ex').onclick=()=>{if(remove([curE])){$('dEv').close();render()}};
let curU=null;
function editUnit(id){curU=id;lists();prods();const x=S.units[id]||{};for(const[i,f]of[['un','name'],['uh','hosp'],['ur','reg'],['um','med'],['uo','ho'],['ug','msg']])$(i).value=x[f]||'';$('ux').hidden=!id;open('dUnit')}
$('un').addEventListener('change',()=>{const m=Object.values(S.units).find(x=>x.name==$('un').value);if(m&&!$('uh').value)$('uh').value=m.hosp});
$('ux').onclick=()=>{if(!confirm(L('نحذف الزيارة دي؟','Delete this unit visit?')))return;const b=JSON.stringify(S);delete S.units[curU];persist();undoS=b;tell(L('اتحذفت.','Deleted.'),20000,true);$('dUnit').close();render()};
$('vx').onclick=()=>{if(remove([curV])){$('dVis').close();render()}};
const inToday=i=>['d','p','r'].some(f=>S.plan?.days?.[today()]?.[f]?.includes(i));
function toggleT(i){if(!inToday(i)){addT(i);if(S.doctors[i])replan();return}const t=today(),x=S.plan.days[t],y={...x};for(const f of'dpr')if(y[f])y[f]=y[f].filter(z=>z!=i);setDoc('plan',{...S.plan,days:{...S.plan.days,[t]:y}});if(S.doctors[i])replan();tell(L('اتشال من قائمة اليوم.','Removed from today’s list.'),6000)}
const todayBtn=(b,i)=>$(b).textContent=i&&inToday(i)?L('شيله من اليوم','Remove from today'):L('أضفه لليوم','Add to today');

/* ---- actions ---- */
let cur=null,watch=null,pos=null;
const stamp=()=>{const n=new Date();return iso(n)+'T'+String(n.getHours()).padStart(2,'0')+':'+String(n.getMinutes()).padStart(2,'0')};
const open=d=>{const f=$(d),b=f.querySelector('.bk');if(b)b.hidden=!$('dView').open;f.was=null;f.showModal();f.scrollTop=0;f.sav=false;uForm(d,0);setTimeout(()=>{f.was=vals(f)})},vals=f=>[...f.querySelectorAll('input,select,textarea')].map(e=>e.type=='checkbox'||e.type=='radio'?e.checked:e.value).join('\n');
// a tap outside closes any window. It must start and end outside. When something was typed and not saved, it asks first
const shut=d=>{if(d.id!='dMenu'&&d.id!='dMap'&&d.was!=null&&d.was!=vals(d)&&!confirm(L('نقفل بدون ما نحفظ الكتبته؟','Close without saving what you changed?')))return;d.close()};
{let from=null;const out=e=>{const d=e.target;if(d?.tagName!='DIALOG'||!d.open)return null;const r=d.getBoundingClientRect();return e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom?d:null};
document.addEventListener('submit',e=>{const d=e.target.closest('dialog');if(d)setTimeout(()=>{if(!d.open&&!d.sav){d.sav=true;uForm(d.id,1)}})},true);
document.addEventListener('close',e=>{const d=e.target;if(d.tagName=='DIALOG'&&d.id!='dMenu'&&d.id!='dMap')setTimeout(()=>{if(!d.sav&&!d.open&&d.was!=null&&d.was!=vals(d))uForm(d.id,2)},60)},true);
document.addEventListener('pointerdown',e=>{from=out(e)});
document.addEventListener('click',e=>{const d=out(e),f=from;from=null;if(d&&d==f)shut(d)})}
function lists(){const o=(i,a)=>$(i).innerHTML=[...new Set(a.filter(Boolean))].map(x=>`<option value="${esc(x)}">`).join(''),s=Object.values(S.sites);o('lp',s.filter(x=>x.kind!='pharmacy').map(x=>nm(x.name)));o('la',s.map(x=>nm(x.area)));document.querySelectorAll('.terr').forEach(e=>e.innerHTML=`<option value="">${L('اختار','Choose')}</option>`+TERR.map((t,i)=>`<option value="${i}">${esc(nm(t))}</option>`).join(''))}
const norm=s=>nm(s).trim().toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/\s+/g,' ');
const findSite=(n,a,x=S.sites)=>Object.keys(x).find(i=>norm(x[i].name)==norm(n)&&norm(x[i].area)==norm(a));
const guess=n=>/عياد|clinic/i.test(n)?'clinic':/مستشف|مركز|hospital|cent/i.test(n)?'hospital':'clinic';
let fresh=null,atStop=null; // doctor just added (listed first), and the stop "Add doctor here" was pressed on
let hereP=null; // where the rep is standing while registering a visited doctor
let here=false,asVisit=false; // here: adding the place the rep is standing in
function editSite(id){cur=id;here=false;lists();const x=S.sites[id]||{kind:'pharmacy'};$('sn').value=nm(x.name);$('sk').value=x.kind;$('sa').value=nm(x.area);$('sc').value=terrI(x.city);$('sl').value=hasLoc(x)?x.lat+', '+x.lng:'';$('se').textContent=$('sm').textContent='';$('sg').hidden=!gps;$('sd').hidden=!id;$('st').hidden=!id||!['pharmacy','referral'].includes(x.kind);todayBtn('st',id);
  $('sof').innerHTML=`<option value="">${L('صيدلية مستقلة','On its own')}</option>`+Object.entries(S.sites).filter(([i,s])=>s.kind!='pharmacy'&&i!=id).sort((a,b)=>nm(a[1].name).localeCompare(nm(b[1].name),lang)).map(([i,s])=>`<option value="${esc(i)}">${esc(nm(s.name)+' · '+nm(s.area))}</option>`).join('');
  $('sof').value=par(id)||'';$('scl').value=x.cls||'';$('swho').value=x.who||'';$('stel').value=x.tel||'';kindF();open('dSite')}
function kindF(){const p=$('sk').value=='pharmacy';$('phF').hidden=!p;$('sph').hidden=p||!cur;if(!p&&cur){const l=phOf(cur);$('spl').textContent=l.length?L('صيدلياته: ','Its pharmacies: ')+l.map(whoN).join(L('، ',', ')):L('ما عنده صيدلية مسجلة.','No pharmacy saved for it yet.')}telF()}
// a doctor's number: WhatsApp everywhere; a call only in a browser, because the Android app opens web links only
const telA=x=>{const n=waN(x?.tel);return n?waA({tel:x.tel})+(window.Android?'':`<a class="btn" href="tel:+${n}">${L('اتصل','Call')}</a>`):''};
function telD(){const v=$('dtel').value.trim(),n=waN(v);$('dte').textContent=v&&!n?L('الرقم ما كامل. اكتبه زي 0912345678 أو بمفتاح الدولة +249','That number is not complete. Write it like 0912345678, or with the country code, +249'):'';$('dtr').innerHTML=telA({tel:v})}
$('dtel').oninput=telD;
function telF(){const n=waN($('stel').value);$('swa').hidden=!n;if(n){$('swa').href='https://wa.me/'+n;$('swa').textContent=L('افتح واتساب ','Open WhatsApp ')+'+'+n}$('ste').textContent=$('stel').value.trim()&&!n?L('الرقم ما كامل. اكتبه زي 0912345678 أو بمفتاح الدولة +249','That number is not complete. Write it like 0912345678, or with the country code, +249'):''}
$('sk').addEventListener('change',kindF);$('stel').addEventListener('input',telF);
$('sof').addEventListener('change',()=>{const p=S.sites[$('sof').value];if(p){$('sa').value=nm(p.area);$('sc').value=terrI(p.city);if(!$('sn').value)$('sn').value=L('صيدلية ','')+nm(p.name)+L('',' Pharmacy')}});
function newPh(s){editSite(null);$('sk').value='pharmacy';$('sof').value=s;$('sof').dispatchEvent(new Event('change'));kindF()}
$('sp').onclick=()=>{const s=cur;$('dSite').close();newPh(s)};
function register(){editDoc(null);$('dl').textContent=L('بنقرأ موقعك…','Reading your location…');
  const live=()=>$('dDoc').open&&!cur;
  locate().then(p=>{if(!live())return;
    if(p.acc>100){$('dl').textContent=L(`الـGPS ما دقيق (${p.acc} متر). اختار المكان بنفسك.`,`GPS is only accurate to ${p.acc} m. Choose the place yourself.`);return}
    hereP=p;const n=Object.values(S.sites).filter(x=>x.kind!='pharmacy'&&hasLoc(x)).map(x=>[km(p,x),x]).sort((a,b)=>a[0]-b[0])[0];
    if(n&&n[0]<.2){if(!$('dp').value){$('dp').value=nm(n[1].name);$('da').value=nm(n[1].area);$('dci').value=terrI(n[1].city)}
      $('dl').textContent=L('أقرب مكان محفوظ ليك: ','Nearest saved place: ')+nm(n[1].name)+L('. غيّره لو ما صح.','. Change it if that is wrong.')}
    else $('dl').textContent=L('ما في مكان محفوظ قريب. اكتب الاسم، وبيتسجل بموقعك لما تضغط "احفظ وزرته هسه".','No saved place nearby. Type its name; it is saved with your location when you tap Save as visited now.')})
  .catch(()=>{if(live())$('dl').textContent=noGps()+' '+L('اختار المكان بنفسك.','Choose the place yourself.')})}
$('dp').addEventListener('change',()=>{const m=Object.values(S.sites).filter(x=>x.kind!='pharmacy'&&norm(x.name)==norm($('dp').value));if(m.length==1&&!$('da').value){$('da').value=nm(m[0].area);$('dci').value=terrI(m[0].city)}});
function editDoc(id,site){cur=id;hereP=null;atStop=null;lists();{const f=S.settings.freq,t={A:L(`الأهم، ${f.A} في الشهر`,`most important, ${f.A} a month`),B:L(`مهم، ${f.B} في الشهر`,`important, ${f.B} a month`),C:L(`عادي، ${f.C} في البلان`,`regular, ${f.C} per plan`)};for(const o of $('dc').options)o.textContent=o.value+': '+t[o.value]}$('dh').hidden=!!id;$('dh2').hidden=!id;const x=S.doctors[id]||{cls:'C',site},p=S.sites[x.site]||{};$('dn').value=nm(x.name);$('dc').value=x.cls;$('dsp').value=nm(x.spec);$('dtel').value=x.tel||'';telD();$('dp').value=nm(p.name);$('da').value=nm(p.area);$('dci').value=terrI(p.city);$('dw').innerHTML=WK.map(i=>`<label><input type="checkbox" value="${i}" ${x.days?.includes(i)?'checked':''}>${dayS(i)}</label>`).join('');$('dtm').innerHTML=tmH('0',x.time);$('dAlt').innerHTML='';for(const z of x.alt||[])altAdd(z);altF();dwF();$('dd').hidden=$('dt').hidden=!id;todayBtn('dt',id);const{last,done}=stats(),l=last[id];$('dl').textContent=id?[l?L('آخر زيارة: ','Last visit: ')+fmt(dt(l),{day:'numeric',month:'long',year:'numeric'}):L('ما اتزار قبل كده','Never visited'),inPlan()&&L(`${done[id]||0} من ${FR()[x.cls]} زيارات `,`${done[id]||0} of ${FR()[x.cls]} visits `)+perT(),nextT(id)].filter(Boolean).join(L('، ',', '))+'.':'';open('dDoc')}
const dayS=i=>`<span>${wday(i).replace(/^ال/,'')}</span>`; // short enough for seven in one row
// morning, evening or any time; and the extra places or times of a doctor, each a small block of its own
const tmH=(n,v='')=>[['',L('أي وقت','Any time')],['AM',L('الصباح','Morning')],['PM',L('المساء','Evening')]].map(([k,t])=>`<label><input type="radio" name="tm${n}" value="${k}" ${k==v?'checked':''}><span>${t}</span></label>`).join('');
const readT=e=>e.querySelector(':checked')?.value||'';let altN=0;
function altAdd(z){const n=++altN,p=S.sites[z.site]||{},ci=z.site?terrI(p.city):$('dci').value;$('dAlt').insertAdjacentHTML('beforeend',`<div class="phf al"><div class="set"><b>${L('مكان أو وقت تاني','Another place or time')}</b><button type="button" class="del" data-x>${L('شيله','Remove')}</button></div>
  <label>${L('المستشفى أو العيادة','Hospital or clinic')}<input class="ap" list="lp" required value="${esc(nm(p.name))}"></label>
  <div class="g"><label>${L('المنطقة','Area')}<input class="aa" list="la" required value="${esc(nm(p.area))}"></label><label>${L('المدينة','City')}<select class="ac" required><option value="">${L('اختار','Choose')}</option>${TERR.map((t,i)=>`<option value="${i}" ${String(i)===ci?'selected':''}>${esc(nm(t))}</option>`).join('')}</select></label></div>
  <div><p>${L('أيامه هنا','Days there')}</p><div class="wk aw">${WK.map(i=>`<label><input type="checkbox" value="${i}" ${z.days?.includes(i)?'checked':''}>${dayS(i)}</label>`).join('')}</div></div>
  <div><p>${L('وقته هنا','Time there')}</p><div class="wk tm at">${tmH(n,z.time)}</div></div></div>`)}
const altF=()=>$('dAltB').hidden=$('dAlt').children.length>1; // a main place and two more
$('dAltB').onclick=()=>{const t=readT($('dtm'));altAdd({time:t=='AM'?'PM':t=='PM'?'AM':''});altF();dwF();$('dAlt').lastElementChild.querySelector('.ap').focus()};
$('dAlt').addEventListener('click',e=>{if(e.target.closest('[data-x]')){e.target.closest('.al').remove();altF();dwF();$('dAltB').focus()}});
$('dAlt').addEventListener('change',e=>{dwF();if(!e.target.matches('.ap'))return;const b=e.target.closest('.al'),m=Object.values(S.sites).filter(x=>x.kind!='pharmacy'&&norm(x.name)==norm(e.target.value));if(m.length==1&&!b.querySelector('.aa').value){b.querySelector('.aa').value=nm(m[0].area);b.querySelector('.ac').value=terrI(m[0].city)}});
const readW=(e=$('dw'))=>{const l=[...e.querySelectorAll('input:checked')].map(e=>+e.value).sort();return l.length&&l.length<7?l:null};
function dwF(){const a=[$('dw'),...$('dAlt').querySelectorAll('.aw')].map(e=>readW(e));$('dwt').textContent=a.every(l=>l&&l.every(x=>S.settings.off.includes(x)))?L('دي كلها أيام إجازتك، فما حيدخل البلان.','These are all your days off, so this doctor will not be planned.'):''}
$('dw').addEventListener('change',dwF);
function coords(t){t=t.replace(/[٠-٩]/g,d=>d.charCodeAt(0)-1632).replace(/٫/g,'.').replace(/،/g,',');const m=t.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/)||t.match(/(-?\d{1,2}\.\d+)\s*(?:,|%2C|\s)\s*\+?(-?\d{1,3}\.\d+)/i);if(!m)return null;const a=+m[1],b=+m[2];return Math.abs(a)<=90&&Math.abs(b)<=180?{lat:a,lng:b}:null}
const locate=()=>new Promise((ok,no)=>navigator.geolocation.getCurrentPosition(p=>ok({lat:+p.coords.latitude.toFixed(6),lng:+p.coords.longitude.toFixed(6),acc:Math.round(p.coords.accuracy)}),no,{enableHighAccuracy:true,timeout:15000}));
function setF(){const c=S.settings;$('cs').value=built()&&add(S.plan.start,S.plan.len)>today()?c.start:today();$('cl').value=c.auto?'auto':c.len;$('cp').value=c.per;monE=!!c.month;$('cm').value=c.month||'';$('cpp').value=c.pper;$('crp').value=c.rper;for(const k of'ABC')$('f'+k).value=c.freq[k];
  $('wk').innerHTML=[6,0,1,2,3,4,5].map(i=>`<label><input type="checkbox" id="w${i}" ${c.off.includes(i)?'checked':''}>${dayS(i)}</label>`).join('');capT();open('dSet')}
let monE=false; // the monthly total was typed in, not worked out
$('cm').addEventListener('input',()=>monE=+$('cm').value>0);
const readF=()=>({month:monE?+$('cm').value:0,start:$('cs').value||today(),auto:$('cl').value=='auto',len:+$('cl').value||MINL,per:+$('cp').value||1,pper:+$('cpp').value||0,rper:+$('crp').value||0,freq:{A:+$('fA').value||0,B:+$('fB').value||0,C:+$('fC').value||0},off:[0,1,2,3,4,5,6].filter(i=>$('w'+i).checked)});
function capT(){const c=readF(),docs=Object.keys(S.doctors).length;if(!monE&&document.activeElement!=$('cm'))$('cm').value=wd30(c)*c.per;
  let best=null;for(let len=c.len;len<=(c.auto?MAXL:c.len);len++){const n=workDays({...c,len},c.start).length,f=freqOf(c,len),need=Object.values(S.doctors).reduce((t,d)=>t+(f[d.cls]||0),0),cap=capOf(c,n),sh=Math.max(0,need-cap);if(!best||sh<best.sh)best={len,n,f,need,cap,sh}}
  c.len=best.len;const{n,f,need,cap}=best,full=wd30(c)*c.per;let room=cap;const out=['A','B','C'].map(k=>{const w=Object.values(S.doctors).filter(d=>d.cls==k).length*(f[k]||0),p=Math.min(w,room);room-=p;return[k,w-p]}).filter(x=>x[1]);
  const avg=n?Math.min(cap/n,need/n).toFixed(1).replace('.0',''):0;$('cap').textContent=L(`${docs} دكتور محتاجين ${need} زيارة. البلان حوالي ${c.len} يوم، منها ${n} يوم شغل، بمتوسط ${avg} زيارات في اليوم.`,`${docs} doctors need ${need} visits. The plan is about ${c.len} days with ${n} working days, averaging ${avg} visits a day.`)+(need>cap?L(` البلان بيشيل ${cap} بس. الأولوية A ثم B ثم C، فبتفضل بره البلان: `,` The plan only holds ${cap}. A goes first, then B, then C, so these are left out: `)+out.map(x=>x[1]+L(' من كلاس '+x[0]+'\u200f',' class '+x[0])).join(L('، ',', '))+'.':'')+(c.month>full?L(` ${c.per} في اليوم بتدي ${full} زيارة في الشهر بس.`,` ${c.per} a day only allows ${full} a month.`):'');$('cap').style.color=need>cap?'var(--hot)':''}
function make(fixed){ // fixed: today's list was just chosen, so plan from tomorrow // keeps finished days, plans the rest around visits already made
  const c=S.settings,t=today(),old=S.plan?.start==c.start?S.plan.days:{},busy=Object.keys(S.visits[t.slice(0,7)]||{}).some(k=>k.startsWith(t)&&!k.startsWith(t+'_@'));
  let from=c.start>t?c.start:t;if((busy||fixed)&&old[t]&&from==t)from=add(t,1);
  const keep=Object.fromEntries(Object.entries(old).filter(e=>e[0]<from));
  // those still on today's list count as seen today; one who was not there needs another day
  S.plan={start:c.start,len:c.len,days:{}};const{last,done}=stats(true);
  if(from>t&&keep[t])for(const i of keep[t].d)if(!has(t,i)&&!away(t,i)){done[i]=(done[i]||0)+1;last[i]=t}
  if(from>t&&keep[t]){for(const i of keep[t].p)if(!has(t,i)){done[i]=(done[i]||0)+1;last[i]=t}for(const i of keep[t].r||[])if(!has(t,i)){done[i]=(done[i]||0)+1;last[i]=t}}
  // a promised visit ("come back Monday") is already one of that doctor's visits, so the rest is planned after it
  for(const[,e]of evs(e=>S.doctors[e.who]&&e.date>=t))if(!(from>t&&e.date==t&&keep[t]?.d.includes(e.who))){done[e.who]=(done[e.who]||0)+1;if(!(last[e.who]>e.date))last[e.who]=e.date}
  const{r,len}=fit(c,from,{docs:S.doctors,sites:flatSites(),done,last});c.len=len;
  setDoc('plan',{start:c.start,len:c.len,since:c.start>t?c.start:t,sig:sig(),days:{...keep,...r.days},info:info(r)})}
const noGps=()=>window.Android?L('ما قدرنا نقرأ موقعك. افتح إذن اللوكيشن للتطبيق.','Could not read your location. Allow location for this app.'):L('ما قدرنا نقرأ موقعك. افتح إذن اللوكيشن للمتصفح.','Could not read your location. Allow location for this browser.');
function arrive(k){const id=k.replace('~PM','');visit(today(),'@'+k,{at:stamp()});if(!gps||hasLoc(S.sites[id]))return; // first arrival teaches the place's location
  const n=nm(S.sites[id].name);tell(L('بنسجل لوكيشن ','Saving the location of ')+n+'…');
  locate().then(p=>{if(!S.sites[id])return tell('');
    if(p.acc>100)return tell(L(`الـGPS ما دقيق هنا (${p.acc} متر)، ما سجلنا لوكيشن ${n}. اطلع بره واضغط "سجّل اللوكيشن".`,`GPS is only accurate to ${p.acc} m here, so ${n} was not saved. Step outside and tap Save location.`));
    patch('sites',{[id]:{...S.sites[id],lat:p.lat,lng:p.lng}});tell(L(`لوكيشن ${n} اتسجل (دقة ${p.acc} متر).`,`Location of ${n} saved (accurate to ${p.acc} m).`),6000);render()}).catch(()=>tell(noGps()))}
const fillLoc=()=>{$('se').textContent=L('بنقرأ موقعك…','Reading your location…');return locate().then(p=>{$('sl').value=p.lat+', '+p.lng;$('se').textContent=L(`الدقة ${p.acc} متر.`,`Accurate to ${p.acc} m.`)+(p.acc>100?L(' ما دقيق، حاول بره المبنى.',' That is too rough; try outside the building.'):'')}).catch(()=>$('se').textContent=noGps())};
/* auto check-in: nearest stop within 200 m, after staying there DWELL ms so driving past doesn't count */
const DWELL=60000,skip=new Set;let dwell=null,lock=null;
const awake=async()=>{try{lock=await navigator.wakeLock?.request('screen')}catch{}};
function stopTrack(){navigator.geolocation.clearWatch(watch);watch=null;clearTimeout(dwell?.t);dwell=null;lock?.release().catch(()=>{});lock=null}
function track(){if(watch){stopTrack();return}
  awake();tell(L('خلي البرنامج مفتوح والشاشة شغالة عشان التسجيل التلقائي يشتغل.','Keep this open on screen for automatic check-in to work.'),8000);
  watch=navigator.geolocation.watchPosition(p=>{if(p.coords.accuracy>100)return;const me={lat:p.coords.latitude,lng:p.coords.longitude},t=today();
    const n=stops(t).filter(s=>hasLoc(S.sites[s.id])).map(s=>[km(me,S.sites[s.id]),s.id]).sort((a,b)=>a[0]-b[0])[0];
    const k=n&&n[0]<.2&&arrK(n[1]),id=k&&!has(t,'@'+k)&&!skip.has(t+k)?k:null;
    if(id==dwell?.id)return;clearTimeout(dwell?.t);
    dwell=id?{id,t:setTimeout(()=>{dwell=null;if(watch&&S.sites[id.replace('~PM','')]&&!has(today(),'@'+id)){arrive(id);tell(L('وصلت ','Arrived at ')+whoN(id.replace('~PM','')),8000);render()}},DWELL)}:null},
   e=>{if(e.code!=1)return;stopTrack();tell(noGps());render()},{enableHighAccuracy:true})}
document.addEventListener('visibilitychange',()=>{if(watch&&!document.hidden)awake()});
const toStop=i=>{const e=[...document.querySelectorAll('.stop')].find(x=>x.dataset.s==i);if(!e)return;opn.set('st:'+i,true);e.querySelector('.sd').open=true;e.scrollIntoView({block:'start'})};
const A={
  more:b=>opn.set(b.dataset.i,!isO(b.dataset.i)),
  day:b=>{day=add(day,+b.dataset.n)},now(){day=today()},go:b=>{day=b.dataset.d;view='today';scrollTo(0,0)},
  tick(b){const i=b.dataset.i;if(b.checked&&away(day,i))visit(day,'@!'+i,null);if(!b.checked&&(has(day,i)?.note||has(day,i)?.prod||has(day,i)?.res||has(day,i)?.order)&&!confirm(L('الزيارة دي فيها تفاصيل مكتوبة. لو لغيتها التفاصيل حتتمسح. نلغيها؟','This visit has details written on it. Undoing the visit deletes them. Undo it?')))return;visit(day,i,b.checked?{...day==today()?{at:stamp()}:{at:day+'T12:00',late:1},...pv(i,b.dataset.p)}:null);
    if(S.doctors[i]&&(!S.plan?.days[day]?.d.includes(i)||day<today()&&day<S.plan.since))replan();if(b.checked&&S.doctors[i]){const d=day;setTimeout(()=>askProd([i],d))}}, // late: ticked on another day, so the time is not real
  aw:b=>askAway(b.dataset.i,day),unaw(b){visit(day,'@!'+b.dataset.i,null);replan()},
  unit:b=>editUnit(b.dataset.i),pdf:()=>rPrint(),send:()=>sendPdf(),sendT:()=>sendText(),xls:()=>rCsv(),
  garea(b){const[c,a]=b.dataset.k.split('|');growTo(c,a,true);scrollTo(0,0)},
  me(){tell(L('بنقرأ موقعك…','Reading your location…'));locate().then(p=>{pos=from0=p;near='@me';tell('');retarget(p);render()}).catch(()=>tell(noGps()))},
  order(){tell(L('بنقرأ موقعك…','Reading your location…'));locate().then(p=>{from0=p;tell(Object.values(S.sites).some(hasLoc)?'':L('لسه ما في لوكيشنات مسجلة، فالترتيب حيتحسن كل ما تسجل أماكن.','No places have a saved location yet. The order improves as you save them.'),8000);render()}).catch(()=>tell(noGps()))},
  pday(b){pd=b.dataset.i},toT(){view='today';day=today();scrollTo(0,0)},blank(b){rp.blank=b.dataset.i},sendD(){A.rep();render();sendPdf()},
  show:b=>toStop(b.dataset.i),rep(){view='rep';rp.t='day';rp.d=today();scrollTo(0,0)},
  aph:b=>newPh(b.dataset.i),ev:()=>editEv(null),evd(b){const i=b.dataset.i,before=JSON.stringify(S);patch('events',{[i]:{...S.events[i],done:stamp()}});if(S.doctors[S.events[i].who])replan();undoS=before;tell(L('خلص: ','Done: ')+evT(S.events[i]),12000,true)},
  adoc(b){editDoc(null,b.dataset.i);atStop=b.dataset.i},reg:()=>register(),lastD(){rp.d=lastDay()},newp(){editSite(null);here=true;$('sk').value='hospital';fillLoc()},bk:()=>backup(),
  arr:b=>{const i=b.dataset.i;if(has(day,'@'+i)){skip.add(day+i);visit(day,'@'+i,null)}else if(day==today())arrive(i);else visit(day,'@'+i,{at:day+'T12:00',late:1})},
  kind(b){const i=b.dataset.i;kAll=i=='all'||!$('q').value.trim();if(i!='all')$('lk').value=i;sel=null;fC.clear();fA='';lim=60;const y=document.querySelector('.srch').getBoundingClientRect().bottom+scrollY-60;if(scrollY>y)scrollTo(0,y)},fcls(b){const c=b.dataset.i;fC.has(c)?fC.delete(c):fC.add(c);lim=60},clr:()=>clrF(),add:()=>open('dAdd'),
  view:b=>card(b.dataset.i),loc:b=>editSite(b.dataset.i),selOn(){sel=new Set},selOff(){sel=null},pick:b=>b.checked?sel.add(b.dataset.i):sel.delete(b.dataset.i),
  selAll(){sel=new Set(sel.size==shown.length?[]:shown)},selDel(){if(remove([...sel]))sel=null},
  selCls(b){const o={};const p={};for(const i of sel)if(S.doctors[i])o[i]={...S.doctors[i],cls:b.dataset.c};else if(S.sites[i]?.kind=='pharmacy')p[i]={...S.sites[i],cls:b.dataset.c};const n=Object.keys(o).length+Object.keys(p).length;patch('doctors',o);patch('sites',p);replan();sel=null;tell(L(`${n} بقوا كلاس ${b.dataset.c}.`,`${n} are now class ${b.dataset.c}.`)+(inPlan()?L(' البلان اتحدث.',' The plan was updated.'):''),8000)},
  edit:b=>S.events[b.dataset.i]?editEv(b.dataset.i):isV(b.dataset.i)?editVisit(b.dataset.i):S.doctors[b.dataset.i]?editDoc(b.dataset.i):editSite(b.dataset.i),
  note:b=>editVisit(day+'_'+b.dataset.i),
  addT:b=>{addT(b.dataset.i,b.dataset.p);replan()},set:()=>setF(),re(){make()},imp:()=>impO(),track};
for(const z of['main','header','#act'])document.querySelector(z).addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const k=b.dataset.a,i=b.dataset.i,card=!!b.closest('.go,#act');uCount('a',k);A[k](b);if(['add','view','aw','aph','ev','show','loc','edit','note','set','imp','me','newp','order','adoc','reg','pdf','send','sendT','sendD','xls','unit'].includes(k))return;render();
  if(k=='tick'&&b.checked||k=='arr'&&has(day,'@'+i)){buzz(document.querySelector('.ring.full')?[20,60,20]:15);if(k=='tick')[...document.querySelectorAll('.v input[data-a=tick]')].find(x=>x.dataset.i==i)?.closest('.v').classList.add('pop')}if(i)[...document.querySelectorAll(`[data-a="${k}"]`)].find(x=>x.dataset.i==i)?.focus({preventScroll:true});if(k=='arr'&&card)toStop(i)});
document.querySelector('nav').onclick=e=>{const v=e.target.closest('[data-v]')?.dataset.v;if(v){uCount('v',v);if(v!=view){foldAuto();scrollTo(0,0)}view=v;if(v=='today'){day=today();olQuiet(suggest)}render()}};
$('help').onclick=()=>{help=!help;keep('repHelp',help?null:'off');if(help){keep('repSeen',null);seenH=null;opn.clear()}render()}; // shown again: open once more, as on the first day
document.querySelectorAll('[data-ic]').forEach(e=>e.innerHTML=ic(e.dataset.ic));$('setB').onclick=()=>{syShow();open('dMenu')};$('msgX').onclick=()=>tell('');
// every window: its title and a close button stay at the top while it scrolls. The title takes the focus, so the keyboard does not jump up
document.querySelectorAll('dialog form').forEach(f=>{const h=f.querySelector('h2'),x=f.querySelector('.x'),d=document.createElement('div');d.className='dh';h.tabIndex=-1;h.autofocus=true;h.before(d);d.append(h);if(x&&x.dataset.en=='Cancel'){x.removeAttribute('data-en');x.classList.add('ib');x.innerHTML=ic('x');d.append(x)}});
// the calendar beside the date: a tap anywhere on it opens the phone's own date picker
$('dayC').addEventListener('click',e=>{if(e.target.id=='dayP')try{e.target.showPicker()}catch{}});
$('dayC').addEventListener('change',e=>{const v=e.target.value;if(!/^\d{4}-\d\d-\d\d$/.test(v))return;day=v;render();scrollTo(0,0)});
$('upO').onclick=()=>$('upC').click();$('dUp').querySelector('form').onsubmit=e=>{e.preventDefault();$('dUp').close();$('upC').click()};
$('dMenu').querySelector('form').onsubmit=e=>e.preventDefault();
// the card of a doctor or a place: everything known about it, to read. Editing is one button
let curC=null;
function card(id,stay){const d=S.doctors[id],x=d||S.sites[id];if(!x){$('dView').close();return}curC=id;
  const{last,done}=stats(),short=k=>fmt(dt(k),{day:'numeric',month:'short',...k.slice(0,4)!=today().slice(0,4)?{year:'numeric'}:{}}),k=x.kind,vis=d||k=='pharmacy'||k=='referral',docs=d?[]:Object.keys(S.doctors).filter(i=>atS(i,id)).sort((a,b)=>S.doctors[a].cls.localeCompare(S.doctors[b].cls)||nm(S.doctors[a].name).localeCompare(nm(S.doctors[b].name),lang)),phs=d?[]:phOf(id);
  const go=(i,h)=>`<button type="button" class="vr" data-v="${esc(i)}">${h}${ic('next')}</button>`,fact=(i,t,v)=>v?`<div class="vr"><i>${ic(i)}</i><span><small>${t}</small>${v}</span></div>`:'',tile=(t,v)=>`<div><small>${t}</small><b>${v}</b></div>`;
  const n=vis&&nextV(id),g=d&&!n&&!built()&&dueDay(id),next=n?sday(n):g?g<=today()?L('مستحق هسه','Due now'):L('حوالي ','About ')+short(g):'',ln=docs.map(i=>last[i]).filter(Boolean).sort().at(-1);
  const tiles=vis?[tile(L('آخر زيارة','Last visit'),last[id]?esc(short(last[id])):L('ما اتزار','Not visited')),next&&tile(L('الزيارة الجاية','Next visit'),esc(next)),tile(L('زيارات ','Visits ')+perT(),d&&inPlan()?L(`${done[id]||0} من ${FR()[d.cls]}`,`${done[id]||0} of ${FR()[d.cls]}`):L(`${done[id]||0} زيارة`,`${done[id]||0} ${done[id]==1?'visit':'visits'}`))]:[tile(L('الدكاترة','Doctors'),docs.length),tile(L('الصيدليات','Pharmacies'),phs.length),tile(L('آخر زيارة','Last visit'),ln?esc(short(ln)):L('ما اتزار','Not visited'))];
  const vs=vis?all().filter(([z])=>z.slice(11)==id).sort((a,b)=>b[0].localeCompare(a[0])):[],li=(i,c,t,s)=>go(i,`${c?`<span class="c ${esc(c)}">${esc(c)}</span>`:''}<span>${esc(t)}${s?`<small>${esc(s)}</small>`:''}</span>`),sec=(t,h)=>h?`<h3>${t}</h3><div class="vl">${h}</div>`:'';
  const to=d?S.sites[d.site]||{}:x,links=telA(x)+(to.name?`<a class="btn" href="${maps+encodeURIComponent(dest(to))}" target="_blank" rel="noopener">${ic('pin')}${L('الاتجاهات','Directions')}</a>`:'');
  $('vN').textContent=nm(x.name);
  $('vB').innerHTML=`<p class="vk">${x.cls?`<span class="c ${esc(x.cls)}">${esc(x.cls)}</span>`:`<i>${ic(k=='pharmacy'?'phar':k=='referral'?'ref':'site')}</i>`}<span>${esc(d?nm(d.spec)||L('دكتور','Doctor'):[KIND()[k],place(x)].filter(Boolean).join(' · '))}</span></p>${links?`<div class="row vq">${links}</div>`:''}<div class="vt">${tiles.filter(Boolean).join('')}</div>`
    +sec(d?.alt?.length?L('أماكن الشغل','Where they work'):d?L('مكان الشغل','Where they work'):'',d?slots(d).filter(z=>S.sites[z.site]).map(z=>li(z.site,'',whoN(z.site),[place(S.sites[z.site]),slotT(z)||L('أي يوم وأي وقت','Any day, any time')].filter(Boolean).join(' · '))).join(''):'')
    +sec(L('التفاصيل','Details'),fact('tel',L('التلفون','Phone'),x.tel&&`<bdi dir="ltr">${esc(x.tel)}</bdi>`)+fact('user',L('المسؤول عن الطلبيات','Who handles orders'),esc(x.who||''))+(par(id)?go(par(id),`<i>${ic('site')}</i><span><small>${L('تابعة لـ','Belongs to')}</small>${esc(whoN(par(id)))}</span>`):''))+(d?'':`<h3>${L('اللوكيشن','Location')}</h3>${hasLoc(x)?`<div class="map sm" id="vM">${PIN}${OSM}</div>`:`<p class="mut">${L('لسه ما مسجل. بيتسجل براه أول مرة تضغط "وصلت".','Not yet. It is saved by itself the first time you press I’m here.')}</p>`}<div class="row"><button type="button" id="vL">${ic('pin')}${hasLoc(x)?L('عدّل اللوكيشن','Edit location'):L('حدده في الخريطة','Set it on the map')}</button></div>`)
    +sec(L('الدكاترة هنا','Doctors here'),docs.map(i=>li(i,S.doctors[i].cls,nm(S.doctors[i].name),[nm(S.doctors[i].spec),last[i]?L('آخر زيارة ','last visit ')+short(last[i]):L('ما اتزار','not visited')].filter(Boolean).join(' · '))).join(''))
    +sec(L('الصيدليات هنا','Pharmacies here'),phs.map(i=>li(i,S.sites[i].cls,nm(S.sites[i].name),S.sites[i].who||'')).join(''))
    +(d&&awayT(id)?`<div class="warn" style="margin-top:14px"><p>${esc(awayT(id))}</p></div>`:'')
    +sec(L('آخر الزيارات','Latest visits'),vs.slice(0,5).map(([z,v])=>li(z,'',fmt(dt(z.slice(0,10)),{weekday:'short',day:'numeric',month:'short',year:'numeric'})+(v.at&&!v.late?' · '+v.at.slice(11,16):''),[RES()[v.res],v.prod,v.rem,...v.more||[],v.order,v.note].filter(Boolean).join(' · '))).join(''))
    +(d?sec(L('ما كان موجود','Not there'),awaysOf(id).slice(0,3).map(([z,v])=>`<div class="vr"><span>${esc(fmt(dt(z.slice(0,10)),{weekday:'short',day:'numeric',month:'short',year:'numeric'})+(v.at&&!v.late?' · '+v.at.slice(11,16):''))}<small>${esc(WHY()[v.why]||'')}</small></span></div>`).join('')):'');
  $('vD2').hidden=!vis;todayBtn('vD2',id);if(!$('dView').open)open('dView');if(!stay)$('dView').scrollTop=0;vMap()}
$('smB').onclick=()=>pmOpen();
$('vB').addEventListener('click',e=>{if(e.target.closest('#vL')){editSite(curC);pmOpen();return}const i=e.target.closest('[data-v]')?.dataset.v;if(!i)return;if(isV(i))editVisit(i);else card(i)});
// editing opens over the card, so closing it, saving or the phone's back button all lead back to the card, brought up to date. A visit recorded from the form goes on to Today instead
$('vE').onclick=()=>{if(S.doctors[curC])editDoc(curC);else if(S.sites[curC])editSite(curC);else $('dView').close()};
for(const i of['dDoc','dSite','dVis']){const b=document.createElement('button');b.type='button';b.className='ib bk';b.hidden=true;b.innerHTML=ic('prev');b.onclick=()=>shut($(i));$(i).querySelector('.dh').prepend(b);$(i).addEventListener('close',()=>{if($('dView').open)curC?card(curC,true):$('dView').close()})}
$('vD2').onclick=()=>{toggleT(curC);render();card(curC,true)};
$('lang').onclick=()=>{lang=lang=='ar'?'en':'ar';try{localStorage.repLang=lang}catch{}render()};
document.querySelectorAll('dialog .x').forEach(b=>b.onclick=()=>b.closest('dialog').close());
const sub=(d,f)=>$(d).querySelector('form').onsubmit=e=>{e.preventDefault();if(f()!==false){$(d).close();render()}};
$('lk').addEventListener('input',()=>{sel=null}); // a selection never carries over to another list
$('q').addEventListener('input',()=>{if(!$('q').value.trim())kAll=true});
for(const i of['q','lk','ls'])$(i).addEventListener('input',()=>{lim=60;if(i!='q')itC.clear();if(view=='list')rList()});$('more').onclick=()=>{lim+=60;rList()};

const impO=()=>{impT();open('dImp')};
function parse(){const k=$('ik').value,o=[];for(const r of $('it').value.split(/\r?\n/)){if(!r.trim())continue;const c=r.split(r.includes('\t')?'\t':/[,،]/).map(x=>x.trim());if(!o.length&&/^(name|doctor|pharmacy|hospital|referral|clinic name|الاسم|اسم|الدكتور|الصيدلية|المستشفى)/i.test(c[0])&&(k!='doctor'||!/^[abc]$/i.test(c[1]||'')))  {if(k=='doctor'||/area|منطق/i.test(r))continue}
  let tel='';if(k=='doctor'){const i=c.findIndex((x,i)=>i>4&&/^[+\d٠-٩][\d٠-٩\s().-]{7,}$/.test(x)&&waN(x));if(i>0)tel=c.splice(i,1)[0]} // a phone number may stand anywhere after the city
  if(k=='doctor')o.push({tel,name:c[0],cls:(c[1]||'').toUpperCase(),site:c[2],area:c[3],city:terr(c[4]||''),spec:c[5]||'',days:parseDays(noTime(c.slice(6).join(' '))),time:parseTime(c.slice(6).join(' ')),ok:terr(c[4]||'')&&c[0]&&/^[abc]$/i.test(c[1]||'')&&c[2]&&c[3]});else if(k=='loc'){const p=coords(c.slice(1).join(',')),ids=Object.keys(S.sites).filter(i=>norm(S.sites[i].name)==norm(c[0]));o.push({p,id:ids[0],ok:p&&ids.length==1})}else o.push({name:c[0],area:c[1],city:terr(c[2]||''),ok:c[0]&&c[1]&&terr(c[2]||''),...k=='pharmacy'?{cls:/^[abc]$/i.test(c[3]||'')?c[3].toUpperCase():'',who:c[4]||'',tel:c[5]||'',at:c[6]||''}:{}})}return{k,o}}
function impT(){const{k,o}=parse(),bad=o.map((x,i)=>x.ok?0:i+1).filter(Boolean);$('ih').textContent=k=='loc'?L('كل سطر: اسم المكان زي ما هو في قائمتك، ثم رقمين اللوكيشن. مثال: مستشفى الثورة, 15.6445, 32.4777','Each line: the place name exactly as in your list, then the two location numbers. Example: Hospital 1, 15.6445, 32.4777'):k=='doctor'?L('ترتيب الأعمدة: الاسم، الكلاس (A أو B أو C)، المستشفى أو العيادة، المنطقة، المدينة، التخصص، أيام شغله (مثلاً: الأحد الثلاثاء)، صباح أو مساء، رقم تلفونه','Column order: name, class (A, B or C), hospital or clinic, area, city, specialty, days they work (such as Sun Tue), AM or PM, phone'):L('ترتيب الأعمدة: الاسم، المنطقة، المدينة','Column order: name, area, city');
  if(k=='pharmacy')$('ih').textContent+=L('، وبعدها لو موجودة: الكلاس، اسم المسؤول، رقمه، والمستشفى أو المركز التابعة ليه',', then if you have them: class, contact name, phone, and the hospital or centre it belongs to');
  if(k!='loc')$('ih').textContent+=L('. المدينة لازم تكون الخرطوم أو شمال أم درمان.','. The city must be Khartoum or North Omdurman.');
  const noTel=k=='pharmacy'?o.filter(x=>x.ok&&x.tel&&!waN(x.tel)).length:0,noDay=k=='doctor'?o.filter(x=>x.ok&&!x.days).length:0;
  const out=k=='loc'?0:o.filter(x=>x.city===null).length;
  $('ip').textContent=o.length?L(`${o.length-bad.length} جاهز للإضافة.`,`${o.length-bad.length} ready to add.`)+(bad.length?L(` ${bad.length} ناقص أو اسمه ما مطابق (صف ${bad.slice(0,8).join('، ')}) وما حيتضاف.`,` ${bad.length} incomplete or not matched (row ${bad.slice(0,8).join(', ')}) and will be skipped.`):'')+(out?L(` منهم ${out} بدون مدينة أو بره الخرطوم وشمال أم درمان.`,` ${out} of those have no city or are outside Khartoum and North Omdurman.`):'')+(noTel?L(` ${noTel} رقم ما كامل، حتتضاف الصيدلية بدونه.`,` ${noTel} phone numbers are not complete, so those pharmacies are added without one.`):'')+(noDay?L(` ${noDay} دكتور أيامهم ما مفهومة، حيتضافوا كأنهم كل يوم.`,` The days of ${noDay} doctors could not be read, so they are added as any day.`):''):''}
$('imp').onclick=()=>{$('dAdd').close();impO()};$('it').oninput=$('ik').oninput=impT;
// the name written in the welcome goes on the reports of the real list
const nameIn=()=>{const n=kept('repWel');if(n&&n!='1'&&mode=='local'&&!S.report?.name)setDoc('report',{...S.report,name:n})};
$('start').onclick=()=>{view='today';day=today();use('local');nameIn();if(isEmpty(S))impO()};
/* ---- the welcome: three short steps for someone new. It comes once, only on a device with nothing saved, and can be opened again from Settings ---- */
let wI=0,wNew=false;
function wel(i){wI=i;const li=(c,t,x)=>`<div class="wl"><i>${ic(c)}</i><span><b>${t}</b><small>${x}</small></span></div>`;
  $('wT').textContent=[L('أهلاً بيك','Welcome'),L('يومك في ثلاث خطوات','Your day in three steps'),wNew?L('نبدأ؟','Ready to start?'):L('جاهز','You are ready')][i];
  $('wB').innerHTML=[()=>`<span class="art">${ic('today')}</span><p>${L('البرنامج ده بيوريك تزور منو وتمشي وين كل يوم، ويسجل زياراتك، ويجهّز تقرير الشركة براه.','This app shows you who to visit and where to go each day, records your visits, and prepares the company’s report by itself.')}</p><div class="row wg">${[['ar','العربية'],['en','English']].map(([l,t])=>`<button type="button" class="ch" data-w="${l}" aria-pressed="${lang==l}">${t}</button>`).join('')}</div>`,
    ()=>li('pin',L('اضغط "وصلت"','Tap I’m here'),L('لما تصل المكان. الزر دايماً قدامك تحت.','When you reach a place. The button is always at the bottom.'))+li('ok',L('علّم على كل دكتور قابلته','Tick each doctor you meet'),L('والجديد سجّله في ثواني.','Register new ones in seconds.'))+li('rep',L('أرسل التقرير','Send the report'),L('آخر اليوم بيكون جاهز. أرسله واتساب.','It is ready at the end of the day. Send it by WhatsApp.')),
    ()=>wNew?`<label>${L('اسمك في التقرير (ممكن بعدين)','Your name on the report (can wait)')}<input id="wNm" dir="auto" maxlength="60" autocomplete="name" value="${esc(kept('repWel')=='1'?'':kept('repWel'))}"></label><p class="mut">${L('ابدأ بقائمتك، أو اتدرب أول بأسماء ما حقيقية. تقدر تبدّل في أي وقت.','Start with your own list, or practise first with made-up doctors. You can switch at any time.')}</p>`:`<p>${L('كل جزء في البرنامج جنبه علامة ؟ بتشرحه. والجولة دي بتلقاها في الإعدادات.','Every part of the app has a ? that explains it. You can find this tour again in Settings.')}</p>`][i]();
  $('wD').innerHTML=[0,1,2].map(n=>`<i class="${n==i?'on':''}"></i>`).join('');$('wD').ariaLabel=L(`خطوة ${i+1} من 3`,`Step ${i+1} of 3`);
  $('wN').textContent=i<2?L('التالي','Next'):wNew?L('ابدأ بقائمتي','Start with my list'):L('تمام','Done');$('wP').textContent=i==2&&wNew?L('اتدرب أول','Practise first'):L('السابق','Back');$('wP').hidden=!i;
  if(!$('dWel').open)open('dWel')}
$('dWel').querySelector('form').onsubmit=e=>{e.preventDefault();if(wI<2)return wel(wI+1);if(wNew){keep('repWel',$('wNm').value.trim()||'1');view='today';day=today();use('local');nameIn();render()}$('dWel').close()};
$('wP').onclick=()=>{if(wI==2&&wNew){keep('repWel',$('wNm').value.trim()||'1');$('dWel').close()}else wel(wI-1)};
$('wB').addEventListener('click',e=>{const l=e.target.closest('[data-w]')?.dataset.w;if(l&&l!=lang){$('lang').click();wel(0)}});
$('dWel').addEventListener('close',()=>{if(!kept('repWel'))keep('repWel','1');wNew=false});
$('welB').onclick=()=>{$('dMenu').close();wNew=false;wel(0)};
$('toS').onclick=()=>{$('dMenu').close();view='today';day=today();use('demo');scrollTo(0,0)};
$('resetS').onclick=()=>{if(!confirm(L('نمسح تعديلاتك في التجربة ونرجعها من الأول؟ قائمتك الحقيقية ما بتتأثر.','Clear your changes to the sample and start it again? Your real list is not affected.')))return;keep('repSample',null);day=today();use('demo')};
sub('dImp',()=>{const{k,o}=parse(),g=o.filter(x=>x.ok);if(!g.length){$('ip').textContent=L('ما في صفوف كاملة نضيفها.','There are no complete rows to add.');return false}if(mode=='demo'&&!confirm(L('إنت في القائمة التجريبية. نضيف الأسماء دي للتجربة، وما لقائمتك الحقيقية؟','You are in the sample list. Add these to the sample, not to your real list?')))return false;
  if(k=='loc'){patch('sites',Object.fromEntries(g.map(x=>[x.id,{...S.sites[x.id],...x.p}])));$('it').value='';return}
  const ps={},pd={},site=(n,a,c,kind)=>{const m={...S.sites,...ps};let i=findSite(n,a,m);if(!i){i=uid('s');ps[i]={name:n,area:a,city:c,kind}}return i};
  for(const x of g)if(k=='doctor'){const s=site(x.site,x.area,x.city,guess(x.site)),m={...S.doctors,...pd},i=Object.keys(m).find(j=>norm(m[j].name)==norm(x.name)&&slots(m[j]).some(z=>z.site==s))||uid('d'),o=m[i],upd=z=>({site:z.site,...x.days?.length?{days:x.days}:z.days?{days:z.days}:{},...x.time?{time:x.time}:z.time?{time:z.time}:{}});
      // a row for a doctor's other place changes that place only
      if(o&&o.site!=s)pd[i]={...o,cls:x.cls,spec:x.spec||o.spec,...x.tel?{tel:x.tel}:{},alt:o.alt.map(z=>z.site==s?upd(z):z)};else pd[i]={name:x.name,cls:x.cls,spec:x.spec,...x.tel||o?.tel?{tel:x.tel||o.tel}:{},...upd(o||{site:s}),...o?.alt?{alt:o.alt}:{}}}else{const i=site(x.name,x.area,x.city,k),o=S.sites[i];if(k=='referral'&&o&&o.kind!=k)ps[i]={...o,kind:k};
    if(k=='pharmacy'){const z=ps[i]||o,h=x.at&&Object.keys(S.sites).find(j=>S.sites[j].kind!='pharmacy'&&norm(S.sites[j].name)==norm(x.at)&&nm(S.sites[j].city)==nm(x.city)),add={};if(x.cls)add.cls=x.cls;if(x.who)add.who=x.who;if(waN(x.tel))add.tel=x.tel;if(h)add.of=h;if(z.kind=='pharmacy'&&Object.keys(add).length)ps[i]={...z,...add}}} // already saved as an ordinary clinic
  if(Object.keys(ps).length)patch('sites',ps);if(Object.keys(pd).length)patch('doctors',pd);if(k=='doctor'||k=='pharmacy')replan();$('it').value='';toList(k)});
$('addD').onclick=()=>{$('dAdd').close();editDoc(null)};$('addS').onclick=()=>{$('dAdd').close();editSite(null)};
sub('dDoc',()=>{const n=$('dp').value.trim(),a=$('da').value.trim();if(!$('dn').value.trim()||!n||!a)return false;const tel=$('dtel').value.trim();if(tel&&!waN(tel)){telD();$('dtel').focus();return false}const mk=(n,a,c)=>{let s=findSite(n,a);if(!s){s=uid('s');patch('sites',{[s]:{name:n,area:a,city:TERR[c],kind:guess(n)}})}return s};
  const ex=[...$('dAlt').children].map(b=>({n:b.querySelector('.ap').value.trim(),a:b.querySelector('.aa').value.trim(),c:b.querySelector('.ac').value,days:readW(b.querySelector('.aw')),time:readT(b.querySelector('.at'))}));if(ex.some(z=>!z.n||!z.a))return false;
  const s=mk(n,a,$('dci').value),old=!cur&&Object.keys(S.doctors).find(i=>atS(i,s)&&norm(S.doctors[i].name)==norm($('dn').value)),id=cur||old||uid('d');
  let m='';const key=i=>S.doctors[i].cls+S.doctors[i].site+(S.doctors[i].days||'')+altK(S.doctors[i]),was=cur&&key(cur),wd=readW(),tm=readT($('dtm')),sl=(s,d,t)=>({site:s,...d?{days:d}:{},...t?{time:t}:{}}),me=JSON.stringify(sl(s,wd,tm));
  const alt=old?[]:ex.map(z=>sl(mk(z.n,z.a,z.c),z.days,z.time)).filter((z,i,l)=>JSON.stringify(z)!=me&&l.findIndex(y=>JSON.stringify(y)==JSON.stringify(z))==i);
  if(old)m=nm(S.doctors[old].name)+L(' موجود في قائمتك من قبل',' was already in your list')+(asVisit?L('، سجلنا الزيارة.',', so only the visit was recorded.'):'.');
  if(old){if(tel&&!S.doctors[old].tel)patch('doctors',{[old]:{...S.doctors[old],tel}})}
  else patch('doctors',{[id]:{name:$('dn').value.trim(),cls:$('dc').value,spec:$('dsp').value.trim(),...tel?{tel}:{},...sl(s,wd,tm),...alt.length?{alt}:{}}});
  if(!cur){const n=nm(S.doctors[id].name);fresh=id;
    if(asVisit){if(!old)m=n+L(' اتسجل، والزيارة اتحسبت.',' was added and the visit recorded.')}
    else if(atStop==s&&day==today()){addT(id);m=n+L(' اتضاف لمكانه في قائمة اليوم.',' was added to this place on today’s list.')}
    else{toList('doctor');scrollTo(0,0);if(!old)m=n+L(' اتحفظ، وهو أول واحد في القائمة.',' was saved and is first in the list.')}}
  if(asVisit&&hereP){if(!hasLoc(S.sites[s]))patch('sites',{[s]:{...S.sites[s],lat:hereP.lat,lng:hereP.lng}});const k=arrK(s);if(!has(today(),'@'+k))visit(today(),'@'+k,{at:stamp()})}
  if(asVisit){curC=null;buzz();if(!has(today(),id))visit(today(),id,{at:stamp(),...pv(id,s)});view='today';day=today();if(!phAfter)setTimeout(()=>askProd([id],today()))}
  if(phAfter)setTimeout(()=>newPh(s));
  if(!cur||was!=key(id)){replan();if(cur&&inPlan())m=nm(S.doctors[id].name)+L(' اتعدل والبلان اتحدث.',' was changed and the plan updated.');const x=nextV(id);if(x)m+=L(' الزيارة الجاية: ',' Next visit: ')+sday(x)+'.';else if(!built()&&has(today(),id)&&dueDay(id))m+=L(' الزيارة الجاية حوالي ',' Next visit around ')+sday(dueDay(id))+'.'}
  if(m)tell(m,10000)});
let phAfter=false;$('dph').onclick=()=>{phAfter=true;$('dDoc').querySelector('form').requestSubmit();phAfter=false};
$('dv').onclick=()=>{asVisit=true;$('dDoc').querySelector('form').requestSubmit();asVisit=false};
$('dd').onclick=()=>{if(remove([cur])){$('dDoc').close();render()}};
function addT(cur,s){const t=today(),p=planOr(),x=p.days[t]||{d:[],p:[]};const f=S.sites[cur]?S.sites[cur].kind=='referral'?'r':'p':'d',l=x[f]||[];if(!l.includes(cur))setDoc('plan',{...p,days:{...p.days,[t]:{...x,[f]:[...l,cur],...s&&S.doctors[cur]?.alt?{w:{...x.w,[cur]:s}}:{}}}})}
$('st').onclick=()=>{curC=null;toggleT(cur);$('dSite').close();view='today';day=today();render()};
$('bkUp').onclick=()=>{$('dMenu').close();backup()};$('bkIn').onclick=()=>$('bkF').click();$('bkF').onchange=e=>{const f=e.target.files[0];e.target.value='';$('dMenu').close();if(f)restore(f)};
$('dt').onclick=()=>{curC=null;toggleT(cur);$('dDoc').close();view='today';day=today();render()};
$('today').addEventListener('change',e=>{if(e.target.id=='near'){near=e.target.value;if(near)retarget(near=='@me'?pos:null);render();$('near').focus({preventScroll:true})}});
sub('dSite',()=>{const n=$('sn').value.trim(),a=$('sa').value.trim(),t=$('sl').value.trim();if(!n||!a)return false;const p=t?coords(t):null;if(t&&!p){$('se').textContent=L('ما لقينا أرقام اللوكيشن. الرابط القصير ما بينفع، انسخ الأرقام نفسها زي 15.6445, 32.4777','No coordinates found. Short links don’t work; copy the numbers themselves, like 15.6445, 32.4777');return false}
  const ph=$('sk').value=='pharmacy',of=ph?$('sof').value:'',o0=!cur&&findSite(n,a),old=o0&&(!ph||S.sites[o0].kind!='pharmacy'||(par(o0)||'')==of)?o0:null,id=cur||old||uid('s'),t0=today(),was=S.sites[id]&&JSON.stringify([S.sites[id].kind,S.sites[id].of||'',S.sites[id].cls||'']);
  if(ph&&$('stel').value.trim()&&!waN($('stel').value)){telF();$('stel').focus();return false}
  if(old){if($('sk').value!='referral')$('sk').value=S.sites[old].kind;tell(n+L(' محفوظ من قبل، فما كررناه.',' was already saved, so it was not added twice.'),8000)}
  if(here&&!cur){visit(t0,'@'+id,{at:stamp()});if(['pharmacy','referral'].includes($('sk').value))visit(t0,id,{at:stamp()});else setTimeout(()=>editDoc(null,id))}
  const own={...S.sites[id]};for(const f of['of','cls','who','tel'])delete own[f];if($('sk').value=='pharmacy')for(const[f,v]of[['of',of],['cls',$('scl').value],['who',$('swho').value.trim()],['tel',$('stel').value.trim()]])if(v)own[f]=v;
  patch('sites',{[id]:{...own,name:n,kind:$('sk').value,area:a,city:TERR[$('sc').value],lat:p?p.lat:old?S.sites[old].lat??'':'',lng:p?p.lng:old?S.sites[old].lng??'':''}});
  if(ph&&was!=JSON.stringify(['pharmacy',own.of||'',own.cls||'']))replan();if(of&&!cur)tell(n+L(' اتحفظت، وبتظهر مع ',' was saved and comes up with ')+whoN(of)+'.',8000)});
sub('dEv',()=>{const w=$('eW').value,t=$('eT').value.trim();if(!t&&!w){$('eE').textContent=L('اكتب الموضوع، أو اختار دكتور أو مكان.','Write what it is, or choose a doctor or place.');return false}
  const o=S.events[curE]||{},e={kind:$('eK').value,title:t,date:$('eD').value,time:$('eH').value,who:w,note:$('eN').value.trim(),made:o.date==$('eD').value&&o.made||stamp()};if(o.done&&o.date==e.date)e.done=o.done;patch('events',{[curE||uid('e')]:e});if(S.doctors[w]||S.doctors[o.who])replan();tell(L('اتحفظ ليوم ','Saved for ')+sday(e.date)+'.',6000)});
$('sg').onclick=fillLoc;
$('sd').onclick=()=>{if(Object.keys(S.doctors).some(i=>atS(i,cur))){$('se').textContent=L('في دكاترة مربوطين بالمكان ده. انقلهم أو احذفهم أول.','Doctors are linked to this place. Move or delete them first.');return}if(remove([cur])){$('dSite').close();render()}};
$('dSet').oninput=capT;
sub('dSet',()=>{const c=readF();if(!workDays(c,c.start).length){$('cap').textContent=L('ما في أيام شغل في البلان ده.','There are no working days in this plan.');return false}setDoc('settings',c);make();view='plan'});
sub('dVis',()=>{const o=curV.slice(0,10),i=curV.slice(11),d=$('vd').value,v=has(o,i);if(!v)return;
  const no=t=>{$('ve').textContent=t;return false};
  if(d!=o&&d>today())return no(L('ما بينفع تاريخ لسه ما جا.','The date cannot be in the future.'));
  if(d!=o&&has(d,i))return no(L('في زيارة لنفس الاسم في اليوم ده.','There is already a visit to them on that day.'));
  const n={...v,note:$('vt').value.trim()};n.shift=$('vs').value;
  if(S.doctors[i]){n.prod=$('vp').value.trim();n.rem=$('vr').value.trim();n.more=$('vm').value.split(/[,،]/).map(x=>x.trim()).filter(Boolean);if(!n.more.length)delete n.more;n.res=$('vres').value}else n.order=$('vor').value.trim();
  for(const f of['note','shift','prod','rem','order','res'])if(!n[f])delete n[f];if(d!=o){n.at=d+'T12:00';n.late=1;visit(o,i,null)}visit(d,i,n);tell(L('الزيارة اتعدلت.','Visit updated.'),6000)});
sub('dUnit',()=>{const g=i=>$(i).value.trim();if(!g('un')||!g('uh'))return false;patch('units',{[curU||uid('u')]:{date:S.units[curU]?.date||rDay0(),name:g('un'),hosp:g('uh'),reg:g('ur'),med:g('um'),ho:g('uo'),msg:g('ug')}})});
$('exp').onclick=()=>{const rows=[['date','time','name','type','class','place','area','city','note','am_pm','main_product','reminder','other_products','order','result']];for(const[k,v]of all().sort((a,b)=>a[0].localeCompare(b[0]))){let id=k.slice(11),ar=id[0]=='@',aw=isM(k);if(ar)id=id.slice(aw?2:1).replace('~PM','');const d=S.doctors[id],s=d?S.sites[where(id,k.slice(0,10))]||{}:S.sites[id];if(!s)continue;rows.push([k.slice(0,10),v.late?'':v.at?.slice(11,16),nm((d||s).name),aw?'not there':ar?'arrival':d?'doctor':s.kind,d?.cls,nm(s.name),nm(s.area),nm(s.city),aw?v.why:v.note,...ar?[]:[shift(v),v.prod,v.rem,(v.more||[]).join(', '),v.order,v.res]])}
  save('visits.csv',toCsv(rows),'text/csv')};
const toCsv=rows=>'\ufeff'+rows.map(r=>r.map(x=>'"'+String(x??'').replace(/"/g,'""').replace(/^([=+\-@])/,"'$1")+'"').join(',')).join('\r\n');
setInterval(()=>{if(today()!=seen){if(day==seen)day=today();seen=today();from0=null;olQuiet(()=>{morning();suggest()});render()}},30000);
{const first=!['repWel','repUse','repData','repSample'].some(kept);connect();uDay(d=>{d.o++;d.v[view]=(d.v[view]||0)+1});if(uOn()&&!kept('repStatTold')&&$('msg').hidden){keep('repStatTold','1');tell(L('عشان نحسّن البرنامج، بنرسل للمطور أرقام عن استخدامه، بدون أسماء. بتقدر توقفها من الإعدادات.','To improve the app, it now sends the developer counts of how it is used, without names. You can turn this off in Settings.'),15000)}if(first){wNew=true;wel(0)}
  if(kept('repGone')){keep('repGone',null);tell(L('الجهاز ده اتشال من المشروع، والقائمة الكانت فيه اتمسحت.','This device was removed from the project and its list was cleared.'),20000)}}
if(gps)navigator.permissions?.query({name:'geolocation'}).then(p=>p.state=='granted'&&locate().then(p=>{from0=p;render()})).catch(()=>{});
addEventListener('storage',e=>{if(e.key==slot()&&e.newValue)connect(mode)}); // same planner open in another tab
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
/* ---- the home screen widget: find the place, then tick who was seen ---- */
const dH=document.createElement('dialog');dH.id='dHere';document.body.append(dH);
const hBtn=(a,t,c='')=>`<button type="button" data-h="${esc(a)}" class="${c}" style="width:100%">${esc(t)}</button>`,hX=()=>hBtn('x',L('إلغاء','Cancel'),'q');
let hP=null,hS=null;
const hShow=h=>{dH.innerHTML='<form style="display:grid;gap:10px">'+h+'</form>';if(!dH.open)dH.showModal();dH.scrollTop=0};
window.repArrive=()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());if(mode=='demo'&&kept('repData'))use('local'); // a press while working is a real visit, even if the sample was left open
  view='today';day=today();render();scrollTo(0,0);hP=hS=null;
  hShow(`<h2>${L('بنحدد موقعك…','Finding where you are…')}</h2>`+hX());
  locate().then(p=>{if(!dH.open||hS)return;hP=p;hPick()}).catch(()=>{if(dH.open&&!hS)hPick()})};
function hPick(){
  const all=Object.entries(S.sites).filter(e=>!par(e[0])),good=hP&&hP.acc<=100,near=good?all.filter(e=>hasLoc(e[1])).map(e=>[km(hP,e[1]),e[0]]).filter(x=>x[0]<.2).sort((a,b)=>a[0]-b[0]).map(x=>x[1]).slice(0,8):[];
  if(near.length==1)return hWho(near[0]);
  const td=[...new Set(stops(today()).map(s=>s.id))].filter(i=>!near.includes(i)&&(!good||!hasLoc(S.sites[i])));
  const b=i=>hBtn('s:'+i,nm(S.sites[i].name)+' · '+nm(S.sites[i].area));
  hShow(`<h2>${L('إنت وين؟','Where are you?')}</h2>`+(hP?good?'':`<p class="mut">${L(`الـGPS ما دقيق (${hP.acc} متر). اختار المكان بنفسك.`,`GPS is only accurate to ${hP.acc} m. Choose the place yourself.`)}</p>`:`<p class="mut">${esc(noGps())}</p>`)
    +near.map(b).join('')+(td.length?`<p class="mut">${good?L('أماكن اليوم اللي ما عندها لوكيشن:','Today’s places with no saved location:'):L('أماكن اليوم:','Today’s places:')}</p>`+td.map(b).join(''):'')+hBtn('new',L('مكان جديد','A new place'),'p')+hX())}
function hWho(i){hS=i;const s=S.sites[i],t=today(),one=s.kind=='pharmacy'||s.kind=='referral',pl=S.plan?.days?.[t]?.d||[];
  const ds=Object.entries(S.doctors).filter(e=>atS(e[0],i)).sort((a,b)=>pl.includes(b[0])-pl.includes(a[0])||a[1].cls.localeCompare(b[1].cls)||nm(a[1].name).localeCompare(nm(b[1].name),lang));
  const li=(id,n,sub,on)=>`<div class="v"><label><input type="checkbox" value="${esc(id)}" ${on?'checked':''}><span style="flex:1">${esc(n)}<small>${esc(sub)}</small></span></label></div>`;
  hShow(`<h2>${esc(nm(s.name))}</h2><p class="mut">${esc(place(s))}</p>`+(one?li(i,s.kind=='pharmacy'?L('زرت الصيدلية','Pharmacy visited'):L('زرت عيادة التحويل','Referral clinic visited'),'',true):'')
    +(ds.length?`<p>${L('قابلت منو؟','Who did you see?')}</p>`+ds.map(([id,d])=>li(id,nm(d.name),[d.cls,nm(d.spec),pl.includes(id)?L('في بلان اليوم','in today’s plan'):''].filter(Boolean).join(' · '),has(t,id))).join(''):'')
    +phOf(i).map(p=>li(p,whoN(p),[L('صيدلية المكان','Pharmacy here'),S.sites[p].cls,phSub(p,stats().done)].filter(Boolean).join(' · '),has(t,p))).join('')
    +hBtn('ok',L('احفظ','Save'),'p')+(s.kind=='pharmacy'?'':hBtn('doc',L('أضف دكتور جديد هنا','Add a new doctor here')))+hBtn('other',L('ده ما المكان','This is not the place'),'q')+hX())}
let hNew=[];
function hSave(){const t=today(),s=S.sites[hS];hNew=[];if(!s)return;
  if(hP&&hP.acc<=100&&!hasLoc(s))patch('sites',{[hS]:{...s,lat:hP.lat,lng:hP.lng}});
  const k=arrK(hS);if(!has(t,'@'+k))visit(t,'@'+k,{at:stamp()});
  for(const c of dH.querySelectorAll('input'))if(c.checked&&!has(t,c.value)){visit(t,c.value,{at:stamp(),...pv(c.value,hS)});if(S.doctors[c.value])hNew.push(c.value)}
  if(hNew.some(i=>!S.plan?.days[t]?.d.includes(i)))replan();
  render()}
dH.addEventListener('submit',e=>e.preventDefault());
dH.addEventListener('click',e=>{const a=e.target.closest('[data-h]')?.dataset.h;if(!a)return;
  if(a=='x')return dH.close();if(a.startsWith('s:'))return hWho(a.slice(2));
  if(a=='other'){const o=hS;hS=null;const near=hP&&hP.acc<=100&&Object.entries(S.sites).filter(x=>x[0]!=o&&hasLoc(x[1])&&km(hP,x[1])<.2);
    if(near&&near.length)return hPick();dH.close();return A.newp()}
  if(a=='new'){dH.close();return A.newp()}
  hSave();buzz();const i=hS;dH.close();if(a=='doc'){editDoc(null,i);atStop=i}else{tell(L('الزيارة اتسجلت: ','Visit recorded: ')+nm(S.sites[i].name),6000);askProd(hNew,today())}});
window.__rep={sync,online,both,get S(){return S},get mode(){return mode}};
}
