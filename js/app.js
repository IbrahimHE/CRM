{
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let lang='ar';try{lang=localStorage.repLang||'ar'}catch{}
const L=(a,e)=>lang=='ar'?a:e,nm=x=>Array.isArray(x)?x[lang=='ar'?0:1]:x??'';
const fmt=(d,o)=>new Intl.DateTimeFormat(lang=='ar'?'ar-EG-u-nu-latn':'en-GB',o).format(d);
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const dt=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)},add=(s,n)=>{const d=dt(s);d.setDate(d.getDate()+n);return iso(d)};
const today=()=>iso(new Date()),uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
// the only territory this rep covers; anything else is refused on import and in the forms
const TERR=[['الخرطوم','Khartoum'],['شمال أم درمان','North Omdurman']];
function terr(s){const n=norm(s);if(/بحري|شرق النيل|امبد|bahri|khartoum north|north khartoum|omb?bada|umbada/.test(n))return null;
  if(/ام ?درمان|omdurman/.test(n))return/جنوب|south/.test(n)?null:TERR[1];return/خرطوم|khartoum/.test(n)?TERR[0]:null}
const MINL=28,MAXL=42; // a cycle is 4 to 6 weeks
// month: total doctor visits wanted per 30 days; 0 = working days x visits a day
const wd30=c=>workDays({...c,len:30},c.start).length||1,monthOf=c=>Math.min(c.month||1e9,wd30(c)*c.per);
const capOf=(c,n)=>Math.min(n*c.per,c.month?Math.floor(n*c.month/wd30(c)+1e-6):Infinity);
// A and B are promised per month, so a cycle longer than about a month needs more of them; C is once per cycle
const freqOf=(c,len)=>{const up=n=>Math.max(n,Math.ceil(n*len/30-.2));return{A:up(c.freq.A),B:up(c.freq.B),C:c.freq.C}};
const FR=()=>freqOf(S.settings,(S.plan||S.settings).len);
const short=r=>r.cut.A+r.cut.B+r.cut.C+r.left;
// automatic length: the shortest cycle that fits every visit, else the one that leaves out fewest
function fit(c,from,x){let best=null;for(let len=c.len;;len++){const dates=workDays({...c,len},from),r=buildPlan({...x,dates,max:capOf(c,dates.length),per:c.per,pper:c.pper,rper:c.rper,freq:freqOf(c,len)});
  if(!best||short(r)<short(best.r))best={r,len};if(!c.auto||!short(r)||len>=MAXL)return best}}
const terrI=c=>{const t=terr(nm(c));return t?String(TERR.indexOf(t)):''};
const DEF=()=>({start:today(),auto:true,len:MINL,month:0,per:8,pper:4,rper:2,freq:{A:2,B:2,C:1},off:[5]});
const blank=()=>({doctors:{},sites:{},plan:null,settings:DEF(),visits:{},units:{},report:{}});
const gps='geolocation'in navigator&&isSecureContext;
let S=blank(),mode='demo',view='today',day=today(),lim=60,seen=today();

/* ---- sample ---- */
function demo(){
  const s=blank(),AR=[[...TERR[1],[['الثورة','Al Thawra'],['المنارة','Al Manara'],['الجرافة','Al Jarafa']]],[...TERR[0],[['العمارات','Al Amarat'],['أركويت','Arkaweet'],['الرياض','Al Riyadh']]]];
  const F=[['أحمد','Ahmed'],['سارة','Sara'],['محمد','Mohamed'],['هبة','Hiba'],['عمر','Omer'],['ريم','Reem'],['خالد','Khalid'],['منى','Muna'],['ياسر','Yasir'],['آمنة','Amna'],['طارق','Tarig'],['نهى','Nuha'],['حسن','Hassan']],G=[['عثمان','Osman'],['الطيب','Eltayeb'],['بابكر','Babiker'],['إدريس','Idris'],['صالح','Salih'],['النور','Elnour'],['موسى','Musa'],['عبد الله','Abdalla'],['حامد','Hamid'],['يوسف','Yousif'],['آدم','Adam']],P=[['باطنية','Internal medicine'],['أطفال','Paediatrics'],['قلب','Cardiology'],['عظام','Orthopaedics']];
  const pl=[];let n=0;
  for(const[ca,ce,ars]of AR)for(const a of ars){const z={area:a,city:[ca,ce]};
    [['hospital','مستشفى ','Hospital'],['clinic','مجمع عيادات ','Clinics'],['hospital','مركز ','Medical Centre']].forEach(([k,x,y],i)=>{const id='s'+n+'_'+i;s.sites[id]={kind:k,name:[x+a[0],a[1]+' '+y],...z};pl.push(id)});
    for(let i=0;i<3;i++)s.sites['r'+n+'_'+i]={kind:'referral',name:['عيادة تحويل '+a[0]+' '+(i+1),a[1]+' Referral Clinic '+(i+1)],...z};
    for(let i=0;i<16+(n<4);i++)s.sites['p'+n+'_'+i]={kind:'pharmacy',name:['صيدلية '+a[0]+' '+(i+1),a[1]+' Pharmacy '+(i+1)],...z};n++}
  for(let i=0;i<150;i++){const f=F[i%13],g=G[i%11];s.doctors['d'+i]={name:['د. '+f[0]+' '+g[0],'Dr '+f[1]+' '+g[1]],cls:i%12==0?'A':i%5==1?'B':'C',spec:P[i%4],site:pl[(i*7)%18]}}
  s.settings.start=add(today(),-20);
  const flat=o=>Object.fromEntries(Object.entries(o).map(([k,x])=>[k,{...x,area:nm(x.area),city:nm(x.city)}]));
  const{r,len}=fit(s.settings,s.settings.start,{docs:s.doctors,sites:flat(s.sites)});s.settings.len=len;
  s.plan={start:s.settings.start,len,days:r.days,info:info(r)};let k=0;
  for(const d in r.days){const m=s.visits[d.slice(0,7)]??={},x=r.days[d];if(d<today())[...x.d,...x.p,...x.r].forEach((id,i)=>{if(!(++k%19))return;const v=m[d+'_'+id]={at:d+(i%8<5?'T'+String(9+i%5).padStart(2,'0'):'T'+(17+i%3))+':15'};
    if(s.doctors[id]){v.prod='Product '+(k%4+1);if(k%3==0)v.rem='Product '+(k%4+2);if(k%11==0)v.note='Asked for samples'}
    else if(s.sites[id].kind=='pharmacy'){if(k%2)v.order=(k%5+1)*10+' boxes';if(k%7==0)v.note='Prefers credit'}})}
  Object.keys(r.days).filter(d=>d<today()).forEach((d,i)=>{if(i%2==0)s.units['u'+i]={date:d,name:'Sur - Unit '+(i%3+1),hosp:nm(s.sites[pl[i%18]].name),reg:'1',med:'2',ho:'',msg:'Product '+(i%4+1)}});
  s.report={name:'Sample Rep',company:'Sample Company'};
  return s}
const info=r=>({need:r.need,cap:r.cap,cut:r.cut,left:r.left,pleft:r.pleft,rshort:r.rshort});
function workDays(c,from){const o=[];for(let i=0;i<c.len;i++){const d=add(c.start,i);if(d>=from&&!c.off.includes(dt(d).getDay()))o.push(d)}return o}

/* ---- storage: everything lives in localStorage on this device, the real list in repData and the sample in repSample ---- */
let tellT;
let undoS=null; // everything as it was before the last deletion; any later change drops it
const tell=(t,ms,u)=>{clearTimeout(tellT);$('undo').hidden=!u;$('msg').hidden=!t;$('msgT').textContent=t||'';if(ms)tellT=setTimeout(()=>tell(''),ms)};
const slot=()=>mode=='demo'?'repSample':'repData'; // the sample never touches the real list
function persist(){undoS=null;$('undo').hidden=true;try{localStorage[slot()]=JSON.stringify(S)}catch{tell(L('آخر تعديل ما اتحفظ في الجهاز ده. نزّل نسخة احتياطية هسه.','The last change was not saved on this device. Back up now.'))}}
const patch=(name,o)=>{for(const k in o)o[k]===null?delete S[name][k]:S[name][k]=o[k];persist()};
const setDoc=(name,v)=>{S[name]=v;persist()};
const visit=(date,id,v)=>{const m=date.slice(0,7),k=date+'_'+id;S.visits[m]??={};v?S.visits[m][k]=v:delete S.visits[m][k];persist()};
const isEmpty=s=>!Object.keys(s.doctors).length&&!Object.keys(s.sites).length;
function load(raw){ // throws on anything that is not our data
  const r=JSON.parse(raw),ob=x=>x&&typeof x=='object'&&!Array.isArray(x);
  if(!ob(r)||!ob(r.doctors)||!ob(r.sites)||!ob(r.visits))throw Error('not planner data');
  for(const d of Object.values(r.doctors))if(!/^[ABC]$/.test(d.cls))d.cls='C';
  return{doctors:r.doctors,sites:r.sites,visits:r.visits,units:ob(r.units)?r.units:{},report:ob(r.report)?r.report:{},plan:ob(r.plan)&&ob(r.plan.days)?r.plan:null,settings:{...DEF(),...r.settings}}}
const kept=k=>{try{return localStorage[k]||null}catch{return null}},keep=(k,v)=>{try{v==null?delete localStorage[k]:localStorage[k]=v}catch{}};
// opens the real list or the sample: the one asked for, else the one used last, else the sample when there is no real list
function connect(m){
  mode=m||(kept('repUse')=='sample'||!kept('repData')&&kept('repUse')!='real'?'demo':'local');
  undoS=null;sel=null;near='';fresh=null;const r=kept(slot());
  try{S=r?load(r):mode=='demo'?demo():blank();if(r)morning()}
  catch{S=mode=='demo'?demo():blank();if(mode=='local'){keep('repDataDamaged',r);tell(L('البيانات المحفوظة فيها مشكلة. استرجع آخر نسخة احتياطية من القوائم.','The saved data is damaged. Restore your last backup from Lists.'))}}
  render()}
function use(m){keep('repUse',m=='demo'?'sample':'real');tell('');if(m=='local')navigator.storage?.persist?.().catch(()=>{});connect(m)}
function save(name,data,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}
const lastBk=()=>{try{return localStorage.repBackup||''}catch{return''}};
const bkDue=()=>mode=='local'&&(lastBk()?D0(today())-D0(lastBk())>=7:all().length>=10);
function backup(){
  if(mode=='demo'){tell(L('دي بيانات تجريبية، ما في شي نحفظه لسه.','This is sample data, so there is nothing to back up yet.'),6000);return}
  save('rep-backup-'+today()+'.json',JSON.stringify(S),'application/json');try{localStorage.repBackup=today()}catch{}render()}
async function restore(file){let s; // a backup is always real data
  try{s=load(await file.text())}catch{tell(L('الملف ده ما نسخة احتياطية من البرنامج.','That file is not a backup from this planner.'));return}
  const n=Object.keys(s.doctors).length;if(mode=='demo')use('local');
  if(mode=='local'&&!isEmpty(S)&&!confirm(L(`النسخة فيها ${n} دكتور، وحتمسح كل البيانات الموجودة هسه وتحل محلها. نواصل؟`,`This backup has ${n} doctors. It will replace everything here now. Continue?`)))return;
  S=s;mode='local';persist();tell(L('النسخة رجعت.','Backup restored.'),6000);render()}

/* ---- helpers ---- */
const all=()=>Object.values(S.visits).flatMap(m=>Object.entries(m));
function stats(){const last={},done={},c=S.plan||S.settings,end=add(c.start,c.len);for(const[k,v]of all()){const d=k.slice(0,10),id=k.slice(11);if(id.startsWith('@'))continue;if(!last[id]||d>last[id])last[id]=d;if(d>=c.start&&d<end)done[id]=(done[id]||0)+1}return{last,done}}
const has=(d,id)=>S.visits[d.slice(0,7)]?.[d+'_'+id];
const place=s=>[nm(s.area),nm(s.city)].filter(Boolean).join(L('، ',', '));
const KIND=()=>({hospital:L('مستشفى أو مركز','Hospital or centre'),clinic:L('عيادة','Clinic'),pharmacy:L('صيدلية','Pharmacy'),referral:L('عيادة تحويل','Referral clinic')});
const flatSites=()=>Object.fromEntries(Object.entries(S.sites).map(([k,x])=>[k,{...x,area:nm(x.area),city:nm(x.city)}]));
function stops(d){const x=S.plan?.days?.[d]||{d:[],p:[]},ds=[...x.d],ps=[...x.p,...x.r||[]];
  for(const k in S.visits[d.slice(0,7)]||{}){if(!k.startsWith(d))continue;const id=k.slice(11);if(S.doctors[id]&&!ds.includes(id))ds.push(id);if(S.sites[id]&&!ps.includes(id))ps.push(id)}
  const g={};for(const id of ds){const o=S.doctors[id];if(o&&S.sites[o.site])(g[o.site]??={id:o.site,docs:[]}).docs.push(id)}
  // a referral clinic is visited itself and may also have doctors of ours in it
  for(const id of ps)if(S.sites[id])S.sites[id].kind=='referral'?(g[id]??={id,docs:[]}).rf=1:g[id]={id,docs:[],ph:1};
  for(const x of Object.values(g))x.docs.sort((a,b)=>S.doctors[a].cls.localeCompare(S.doctors[b].cls));
  const l=Object.values(g),ak=x=>nm(S.sites[x.id].city)+nm(S.sites[x.id].area),out=[];
  // stops already started come first in the order they happened
  const at=x=>[has(d,'@'+x.id),(x.ph||x.rf)&&has(d,x.id),...x.docs.map(i=>has(d,i))].filter(Boolean).map(v=>v.at||'').sort()[0];
  for(const x of l)x.on=at(x);out.push(...l.filter(x=>x.on!=null).sort((a,b)=>a.on.localeCompare(b.on)));l.splice(0,l.length,...l.filter(x=>x.on==null));
  // then keep one area together, nearest known location next; the first stop is the closest to where the day starts
  while(l.length){const p=out.at(-1);l.sort((a,b)=>{if(!p){const f=z=>from0&&d==today()&&hasLoc(S.sites[z.id])?km(from0,S.sites[z.id]):1e4;return!a.ph-!b.ph?!b.ph-!a.ph:f(a)-f(b)||b.docs.length-a.docs.length}const f=z=>{const s=S.sites[z.id],t=S.sites[p.id];return(ak(z)==ak(p)?0:1e3)+(hasLoc(s)&&hasLoc(t)?km(s,t):z.ph?60:50)};return f(a)-f(b)});out.push(l.shift())}
  return out}
const pct=(a,b)=>b?Math.min(100,Math.round(a/b*100)):0;

// planned but not made since the last (re)plan; an extra visit to the same doctor makes up for one
function missed(){const c=S.plan,t=today(),n={};if(!c)return 0;const from=c.since||c.start,td=c.days[t]?.d||[];
  for(const d in c.days)if(d>=from&&d<t)for(const i of c.days[d].d)if(S.doctors[i])n[i]=(n[i]||0)+1;
  for(const[k]of all()){const d=k.slice(0,10),i=k.slice(11);if(n[i]&&d>=from&&(d<t||d==t&&!td.includes(i)))n[i]--}
  return Object.values(n).reduce((a,b)=>a+b,0)}

/* ---- the morning: move missed visits by itself, then say where to go ---- */
let from0=null;
const sig=()=>{let h=0;for(const c of Object.keys(S.doctors).sort().map(i=>i+S.doctors[i].cls+S.doctors[i].site).concat(Object.keys(S.sites).filter(i=>S.sites[i].kind=='referral').sort()).join())h=(h*31+c.charCodeAt(0))|0;return h};
// a visit that was not on that day's list means later visits to that doctor should move
const extra=()=>all().some(([k])=>{const d=k.slice(0,10),i=k.slice(11);return S.doctors[i]&&d>=S.plan.since&&d<today()&&!S.plan.days[d]?.d.includes(i)});
function morning(){const t=today(),mk=mode=='demo'?'repMorningS':'repMorning';
  if(kept(mk)==t)return;keep(mk,t);
  if(!S.plan?.since||t<S.plan.start||t>=add(S.plan.start,S.plan.len))return;
  const n=missed();if(!n&&!extra()&&S.plan.sig==sig())return;make();
  if(!n)tell(L('حدثنا البلان حسب زياراتك وقائمتك الجديدة.','The plan was updated for your recent visits and list changes.'),8000);
  else tell(L(`${n} زيارة فاتت، وزعناها على باقي السايكل. لو كنت زرتهم ونسيت التيك، ارجع لليوم داك واعمل التيك، وبعدها "وزّع الباقي من جديد" من البلان.`,`${n} missed visits were moved into the rest of the cycle. If you did make them and forgot to tick, go back to that day, tick them, then press Replan the rest in Plan.`))}
const dest=x=>hasLoc(x)?x.lat+','+x.lng:nm(x.name)+' '+place(x),maps='https://www.google.com/maps/dir/?api=1&destination=';
function goH(st){
  const left=st.filter(s=>s.on==null),nx=left[0];
  if(!nx)return`<div class="go"><h2>${L('وصلت كل أماكن اليوم','You have reached every stop today')}</h2></div>`;
  const ars=[...new Set(left.filter(s=>!s.ph).map(s=>nm(S.sites[s.id].area)))],ds=left.flatMap(s=>s.docs),a=ds.filter(i=>S.doctors[i].cls=='A').length,ph=left.filter(s=>s.ph).length,rf=left.filter(s=>s.rf).length,x=S.sites[nx.id],begun=left.length<st.length;
  const r=left.map(s=>S.sites[s.id]).filter(hasLoc).slice(0,10),route=r.length>1&&maps+encodeURIComponent(dest(r.at(-1)))+'&waypoints='+encodeURIComponent(r.slice(0,-1).map(dest).join('|'));
  return`<div class="go"><h2>${begun?L('المكان الجاي: ','Next: '):L('ابدأ بـ ','Start at ')}${esc(nm(x.name))}</h2><p class="mut">${esc(ars.join(L('، ',', ')))}${ars.length?' · ':''}${L(`باقي ${ds.length} دكاترة${a?` (${a} كلاس A\u200f)`:''} و${rf} عيادات تحويل و${ph} صيدليات`,`${ds.length} doctors${a?` (${a} class A)`:''}, ${rf} referral clinics and ${ph} pharmacies to go`)}</p>
  <ol>${left.map(s=>`<li>${esc(nm(S.sites[s.id].name))} <span class="mut">${s.ph?L('صيدلية','pharmacy'):esc([...s.rf?[L('عيادة تحويل','referral clinic')]:[],...s.docs.map(i=>nm(S.doctors[i].name))].join(L('، ',', ')))}</span></li>`).join('')}</ol>
  <div class="row"><a class="btn" href="${esc(maps+encodeURIComponent(dest(x)))}" target="_blank" rel="noopener">${L('الطريق للمكان ده','Directions there')}</a>${route?`<a class="btn" href="${esc(route)}" target="_blank" rel="noopener">${r.length<left.length?L(`مشوار ${r.length} أماكن في الخريطة`,`Map route for ${r.length} stops`):L('المشوار كله في الخريطة','Whole route on the map')}</a>`:''}${gps&&!begun&&!from0?`<button data-a="order">${L('رتّب من موقعي','Start from where I am')}</button>`:''}</div></div>`}
function nextH(){const d=Object.keys(S.plan?.days||{}).sort().find(d=>d>today()&&S.plan.days[d].d.length);if(!d)return'';
  const ar=[...new Set(S.plan.days[d].d.map(i=>nm(S.sites[S.doctors[i]?.site]?.area)).filter(Boolean))];
  return`<p>${L('يوم الشغل الجاي: ','Next working day: ')}${esc(fmt(dt(d),{weekday:'long',day:'numeric',month:'long'})+(ar.length?L('، ',', ')+ar.join(L('، ',', ')):''))}</p>`}

/* ---- render ---- */
function render(){
  document.documentElement.lang=lang;document.documentElement.dir=lang=='ar'?'rtl':'ltr';$('lang').textContent=lang=='ar'?'English':'العربية';
  document.querySelectorAll('[data-en]').forEach(e=>{if(e.placeholder&&e.id=='q'){e.placeholder=L('ابحث','Search');return}e.dataset.ar??=e.textContent;e.textContent=L(e.dataset.ar,e.dataset.en)});
  $('demo').hidden=mode!='demo';$('toS').hidden=mode=='demo';$('start').textContent=kept('repData')?L('ارجع لقائمتي','Back to my list'):L('ابدأ بقائمتي','Start with my list');
  for(const v of['today','plan','list','rep'])$(v).hidden=v!=view;
  document.querySelectorAll('nav button').forEach(b=>b.dataset.v==view?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
  $('segs').innerHTML='';({today:rToday,plan:rPlan,list:rList,rep:rRep})[view]()}
function rToday(){
  const st=stops(day),ds=st.flatMap(s=>s.docs),dn=ds.filter(i=>has(day,i)).length,ps=st.filter(s=>s.ph),pd=ps.filter(s=>has(day,s.id)).length,rs=st.filter(s=>s.rf),rd=rs.filter(s=>has(day,s.id)).length,{done}=stats();
  $('ttl').textContent=fmt(dt(day),{weekday:'long',day:'numeric',month:'long'});
  const ars=[...new Set(st.filter(s=>!s.ph).map(s=>nm(S.sites[s.id].area)))],cs=[...new Set(st.map(s=>nm(S.sites[s.id].city)))].filter(Boolean);
  $('sub').textContent=st.length?[cs.join(L('، ',', ')),ars.join(L('، ',', '))].filter(Boolean).join(': ')+'. '+L(`زرت ${dn} من ${ds.length} دكاترة و${rd} من ${rs.length} عيادات تحويل و${pd} من ${ps.length} صيدليات`,`${dn} of ${ds.length} doctors, ${rd} of ${rs.length} referral clinics and ${pd} of ${ps.length} pharmacies visited`):'';
  $('segs').innerHTML=ds.map((_,i)=>`<i class="${i<dn?'on':''}"></i>`).join('');
  const t=today(),miss=missed(),ended=S.plan&&t>=add(S.plan.start,S.plan.len);
  let h=`<div class="row day"><button data-a="day" data-n="-1">${L('السابق','Previous')}</button>${day!=t?`<button data-a="now">${L('ارجع لليوم','Back to today')}</button>`:gps?`<button data-a="track">${watch?L('وقف التتبع','Stop tracking'):L('تتبع موقعي','Track my location')}</button>`:''}<button data-a="day" data-n="1">${L('التالي','Next')}</button></div>`;
  if(bkDue()&&day==t)h+=`<div class="warn"><p>${L('بياناتك محفوظة في الموبايل ده بس. نزّل نسخة احتياطية كل أسبوع.','Your data is only on this phone. Save a backup every week.')}</p><button data-a="bk" style="margin-top:8px">${L('نسخة احتياطية','Back up')}</button></div>`;
  if(ended&&day==t)h+=`<div class="warn"><p>${L('السايكل انتهى. ابدأ سايكل جديد.','This cycle has ended. Start a new one.')}</p><button data-a="set" style="margin-top:8px">${L('سايكل جديد','New cycle')}</button></div>`;
  else if(miss&&day==t)h+=`<div class="warn"><p>${L(`في ${miss} زيارة فاتت من الأيام السابقة. وزّعها على باقي السايكل.`,`${miss} earlier visits were missed. Spread them over the rest of the cycle.`)}</p><button data-a="re" style="margin-top:8px">${L('وزّع الباقي','Replan the rest')}</button></div>`;
  if(day==t&&st.length)h+=goH(st);
  if(day==t&&!isEmpty(S))h+=nearH();
  if(!st.length)h+=`<div class="empty"><h2>${isEmpty(S)?L('ابدأ بقائمة الدكاترة','Start with your doctors'):!S.plan?L('قائمتك جاهزة للبلان','Your list is ready to plan'):L('ما في زيارات في اليوم ده','No visits on this day')}</h2>${day==t?nextH():''}${isEmpty(S)?`<button class="p" data-a="imp">${L('الصق قائمة','Paste a list')}</button>${gps?`<button data-a="newp">${L('ما عندي قائمة، ابدأ من المكان الأنا فيه','No list yet, start from where I am')}</button>`:''}`:!S.plan?`<button class="p" data-a="set">${L('اعمل البلان','Build the plan')}</button>`:''}</div>`;
  h+='<div>'+st.map(s=>{const x=S.sites[s.id],ar=has(day,'@'+s.id),freq=FR();
    const dir=maps+encodeURIComponent(dest(x));
    const line=(id,name,sub,c)=>{const v=has(day,id),ed=S.doctors[id]?`<button class="q" data-a="edit" data-i="${esc(id)}">${L('عدّل','Edit')}</button>`:'';return`<div class="v"><label><input type="checkbox" data-a="tick" data-i="${esc(id)}" ${v?'checked':''}><span style="flex:1">${esc(name)}<small>${esc(sub)}</small>${v?.note?`<small>${esc(v.note)}</small>`:''}</span></label>${v?`<button class="q" data-a="note" data-i="${esc(id)}">${L('التفاصيل','Details')}</button>`:''}${ed}${c?`<span class="c ${c}">${c}</span>`:''}</div>`};
    return`<div class="stop ${ar?'here':''} ${s.ph?'ph':''}"><h3>${esc(nm(x.name))}</h3><p class="mut">${esc(place(x))}${ar?' · '+L('وصلت ','Arrived ')+esc(ar.at.slice(11,16)):''}</p>${s.ph?line(s.id,L('زرت الصيدلية','Pharmacy visited'),done[s.id]?L('اتزارت في السايكل ده','Seen this cycle'):L('أول زيارة في السايكل','First visit this cycle')):(s.rf?line(s.id,L('زرت عيادة التحويل','Referral clinic visited'),L(`${done[s.id]||0} زيارات في السايكل ده`,`${done[s.id]||0} visits this cycle`)):'')+s.docs.map(i=>{const d=S.doctors[i];return line(i,nm(d.name),[nm(d.spec),L(`${done[i]||0} من ${freq[d.cls]} زيارات`,`${done[i]||0} of ${freq[d.cls]} visits`)].filter(Boolean).join(' · '),d.cls)}).join('')}
    <div class="row"><button class="${ar?'':'p'}" data-a="arr" data-i="${esc(s.id)}">${ar?L('ألغي الوصول','Undo arrival'):L('وصلت','I’m here')}</button>${s.ph?'':`<button data-a="adoc" data-i="${esc(s.id)}">${L('أضف دكتور هنا','Add doctor here')}</button>`}<button data-a="loc" data-i="${esc(s.id)}">${hasLoc(x)?L('عدّل اللوكيشن','Edit location'):L('سجّل اللوكيشن','Save location')}</button><a class="btn" style="border-color:transparent" href="${esc(dir)}" target="_blank" rel="noopener">${L('الطريق','Directions')}</a></div></div>`}).join('')+'</div>';
  $('today').innerHTML=h}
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
  const {last,done}=stats(),f=FR(),age=i=>last[i]?D0(t)-D0(last[i]):99,old=S.plan?.days?.[t]||{},siteOf=i=>S.sites[S.doctors[i]?S.doctors[i].site:i];
  // what was visited today, or is waiting where the rep has already arrived, stays
  const seen=Object.keys(S.visits[t.slice(0,7)]||{}).filter(k=>k.startsWith(t)&&k[11]!='@').map(k=>k.slice(11));
  const stay=(l,ok)=>[...new Set([...(l||[]).filter(i=>has(t,i)||has(t,'@'+(S.doctors[i]?.site||i))),...seen])].filter(ok);
  const fill=(kept,ids,max,rank)=>[...kept,...ids.filter(i=>!kept.includes(i)&&inC(siteOf(i))).sort((a,b)=>inA(siteOf(b))-inA(siteOf(a))||(inA(siteOf(a))?0:far(siteOf(a))-far(siteOf(b)))||rank(a,b)||far(siteOf(a))-far(siteOf(b))).slice(0,Math.max(0,max-kept.length))];
  const kd=stay(old.d,i=>S.doctors[i]),due=Object.keys(S.doctors).filter(i=>(done[i]||0)<(f[S.doctors[i].cls]||0)&&age(i)>=5),name=area||city;
  if(kd.length>=c.per)return tell(L(`وصلت حد اليوم (${c.per} دكاترة)، فما غيرنا المهام.`,`You are already at today’s limit of ${c.per} doctors, so the tasks were not changed.`));
  if(!due.some(i=>inC(siteOf(i))&&inA(siteOf(i))))return tell(L(`ما في دكاترة باقين في ${name} في السايكل ده، فما غيرنا مهام اليوم.`,`No doctors are due in ${name} this cycle, so today’s tasks were not changed.`));
  const d=fill(kd,due,c.per,(a,b)=>S.doctors[a].cls.localeCompare(S.doctors[b].cls)||(last[a]||'').localeCompare(last[b]||''));
  const kind=k=>Object.keys(S.sites).filter(i=>S.sites[i].kind==k),least=(a,b)=>(done[a]||0)-(done[b]||0)||(last[a]||'').localeCompare(last[b]||'');
  const ph=fill(stay(old.p,i=>S.sites[i]?.kind=='pharmacy'),kind('pharmacy').filter(i=>!done[i]),c.pper,least),r=fill(stay(old.r,i=>S.sites[i]?.kind=='referral'),kind('referral').filter(i=>age(i)>=3),c.rper,least);
  const before=JSON.stringify(S),P=planOr();setDoc('plan',{...P,days:{...P.days,[t]:{d,p:ph,r}}});
  const redo=S.plan.info?.need>0&&t>=S.plan.start&&t<add(S.plan.start,S.plan.len);if(redo)make(true); // a list without a built plan has nothing to rearrange
  const fresh=d.filter(i=>!kd.includes(i)),out=[...new Set(fresh.map(siteOf).filter(x=>!inA(x)).map(x=>nm(x.area)))];undoS=before;
  tell(L(`مهام اليوم بقت حسب ${name}: ${fresh.length} دكاترة`,`Today’s tasks now follow ${name}: ${fresh.length} doctors`)+(out.length?L(`، منهم ناس من ${out.join('، ')} عشان نكمل اليوم`,`, some from ${out.join(', ')} to fill the day`):'')+(redo?L('. باقي السايكل اترتب من جديد.','. The rest of the cycle was rearranged.'):'.'),20000,true)}
let near='';
function nearH(){
  const ar={};for(const x of Object.values(S.sites)){const c=nm(x.city),a=nm(x.area);(ar[c]??=new Set).add(a)}
  const opt=(v,t)=>`<option value="${esc(v)}" ${v==near?'selected':''}>${esc(t)}</option>`;
  let h=`<div class="near"><label for="near">${L('أنا شغال وين هسه؟','Where am I working now?')} <span class="mut">${L('مهام اليوم بتتغير حسب اختيارك','Today’s tasks change to match')}</span></label><select id="near">${opt('',L('اختار المنطقة','Choose an area'))}${Object.keys(ar).sort().map(c=>opt(c+'|',L('كل ','All of ')+(c||L('المناطق','areas')))+[...ar[c]].sort().map(a=>opt(c+'|'+a,[a,c].filter(Boolean).join(L('، ',', ')))).join('')).join('')}${near=='@me'?opt('@me',L('الأقرب لموقعي','Closest to my location')):''}</select>`;
  h+=`<div class="row" style="margin-top:8px"><button class="p" data-a="reg">${L('سجّل دكتور زرته هسه','Register a doctor I’m visiting')}</button></div>`;
  if(gps)h+=`<div class="row" style="margin-top:8px"><button data-a="me">${L('حدّث المهام حسب موقعي','Update tasks from my location')}</button><button data-a="newp">${L('أنا في مكان جديد','I’m at a new place')}</button></div>`;
  if(near){const me=near=='@me',[c,a]=near.split('|'),{last,done}=stats(),plan=S.plan?.days?.[today()]?.d||[],f=FR(),mid=l=>l.length&&{lat:l.reduce((t,p)=>t+p.lat,0)/l.length,lng:l.reduce((t,p)=>t+p.lng,0)/l.length},m=a&&mid(Object.values(S.sites).filter(x=>nm(x.city)==c&&nm(x.area)==a&&hasLoc(x)));
    const l=Object.entries(S.doctors).map(([id,d])=>({id,d,x:S.sites[d.site]})).filter(o=>o.x&&(me?hasLoc(o.x):nm(o.x.city)==c)&&!plan.includes(o.id)&&!has(today(),o.id)&&(done[o.id]||0)<(f[o.d.cls]||0)).map(o=>({...o,k:me?km(pos,o.x):!a||nm(o.x.area)==a?0:m&&hasLoc(o.x)?1+km(m,o.x):1e3})).sort((p,q)=>p.k-q.k||p.d.cls.localeCompare(q.d.cls)||(last[p.id]||'').localeCompare(last[q.id]||'')).slice(0,8);
    h+=l.length?`<p class="mut">${L('دكاترة تانيين قريبين منك ولسه عندهم زيارات:','Others near you with visits still due:')}</p>`+l.map(o=>`<div class="v"><span class="c ${esc(o.d.cls)}">${esc(o.d.cls)}</span><span style="flex:1">${esc(nm(o.d.name))}<small>${esc([nm(o.x.name),nm(o.x.area),me&&(o.k<1?Math.round(o.k*1000)+L(' متر',' m'):o.k.toFixed(1)+L(' كم',' km')),last[o.id]?L('آخر زيارة ','last visit ')+fmt(dt(last[o.id]),{day:'numeric',month:'short'}):L('ما اتزار','not visited')].filter(Boolean).join(' · '))}</small></span><button data-a="addT" data-i="${esc(o.id)}">${L('أضف لليوم','Add to today')}</button></div>`).join(''):`<p class="mut">${me?L('ما في دكاترة باقين في أماكن مسجل لوكيشنها.','No doctors are still due at places with a saved location.'):L('ما في دكاترة تانيين باقين هنا في السايكل ده.','No other doctors are due here this cycle.')}</p>`}
  return h+'</div>'}
function rPlan(){
  $('ttl').textContent=L('بلان السايكل','Cycle plan');const c=S.plan;$('sub').textContent=c?fmt(dt(c.start),{day:'numeric',month:'long'})+L(' إلى ',' to ')+fmt(dt(add(c.start,c.len-1)),{day:'numeric',month:'long',year:'numeric'}):'';
  const b=`<div class="row"><button class="p" data-a="set">${c?L('غيّر الإعدادات أو ابدأ سايكل','Change settings or start a cycle'):L('اعمل البلان','Build the plan')}</button>${c?`<button data-a="re">${L('وزّع الباقي من جديد','Replan the rest')}</button>`:''}</div>`;
  if(!c){$('plan').innerHTML=`<div class="empty"><h2>${L('ما في بلان لسه','No plan yet')}</h2>${b}</div>`;return}
  const{done}=stats(),f=FR(),rows=['A','B','C'].map(k=>{const l=Object.entries(S.doctors).filter(e=>e[1].cls==k);return[L('كلاس ','Class ')+k,l.reduce((n,e)=>n+Math.min(f[k],done[e[0]]||0),0),l.length*f[k],l.length]});
  const ph=Object.keys(S.sites).filter(i=>S.sites[i].kind=='pharmacy');rows.push([L('الصيدليات','Pharmacies'),ph.filter(i=>done[i]).length,ph.length,ph.length]);
  const rc=Object.keys(S.sites).filter(i=>S.sites[i].kind=='referral'),rt=Object.values(c.days).reduce((n,x)=>n+(x.r||[]).length,0);rows.push([L('عيادات التحويل','Referral clinics'),rc.reduce((n,i)=>n+(done[i]||0),0),rt,rt]);
  const i=c.info,cut=i.cut.A+i.cut.B+i.cut.C;let w='';
  if(cut)w+=`<p>${L(`المطلوب ${i.need} زيارة، والأيام المتبقية بتشيل ${i.cap} بس. ما دخل البلان: ${i.cut.A} من كلاس A\u200f، ${i.cut.B} من كلاس B\u200f، ${i.cut.C} من كلاس C\u200f. زيد الزيارات في اليوم أو أيام الشغل، أو قلل زيارات كلاس. الأولوية دايماً A ثم B ثم C.`,`${i.need} visits are needed but the days left hold ${i.cap}. Left out: ${i.cut.A} class A, ${i.cut.B} class B, ${i.cut.C} class C. Add visits per day or working days, or lower a class. A always goes first, then B, then C.`)}</p>`;
  if(i.left)w+=`<p>${L(`${i.left} زيارة ما لقت يوم مناسب في نفس المدينة.`,`${i.left} visits did not fit a day in their own city.`)}</p>`;
  const rp=S.settings.rper;
  if(rp&&!rc.length)w+=`<p>${L(`ما في عيادات تحويل في قائمتك. أضفها من القوائم عشان يدخل البلان ${rp} في اليوم.`,`There are no referral clinics in your list. Add them in Lists so the plan can include ${rp} a day.`)}</p>`;
  else if(i.rshort)w+=`<p>${L(`${i.rshort} يوم فيها أقل من ${rp} عيادات تحويل، لأن العيادة الواحدة ما بتتكرر قبل 3 أيام وبتكون في نفس مدينة اليوم. أضف عيادات زيادة.`,`${i.rshort} days have fewer than ${rp} referral clinics, because the same one is not repeated within 3 days and only comes up on days in its city. Add more clinics.`)}</p>`;
  if(i.pleft)w+=`<p>${L(`${i.pleft} صيدلية ما دخلت البلان.`,`${i.pleft} pharmacies are not in the plan.`)}</p>`;
  const dl=Object.values(c.days).map(x=>x.d.length),tot=dl.reduce((a,x)=>a+x,0),sum=`<p class="mut" style="margin-top:12px">${L(`${Object.keys(S.doctors).length} دكتور، ${tot} زيارة على ${dl.length} يوم شغل في ${c.len} يوم: من ${Math.min(...dl)} إلى ${Math.max(...dl)} زيارات في اليوم.`,`${Object.keys(S.doctors).length} doctors, ${tot} visits over ${dl.length} working days in a ${c.len}-day cycle: ${Math.min(...dl)} to ${Math.max(...dl)} visits a day.`)}</p>`;
  const mk=today().slice(0,7),md=Object.keys(S.visits[mk]||{}).filter(k=>S.doctors[k.slice(11)]).length,mt=monthOf(S.settings);
  const mon=`<div class="cov" style="margin-bottom:0"><div><b>${L('زيارات ','Visits in ')}${esc(fmt(dt(today()),{month:'long'}))}</b> <span class="mut">${L(`${md} من ${mt} في الشهر`,`${md} of ${mt} a month`)}</span><div class="bar"><i style="width:${pct(md,mt)}%"></i></div></div></div>`;
  $('plan').innerHTML=b+mon+(dl.length?sum:'')+(w?`<div class="warn">${w}</div>`:'')+`<div class="cov">${rows.map(r=>`<div><b>${r[0]}</b> <span class="mut">${L(`${r[1]} من ${r[2]} زيارة`,`${r[1]} of ${r[2]} visits`)}${r[3]!=r[2]?L(`، ${r[3]} دكتور`,`, ${r[3]} doctors`):''}</span><div class="bar"><i style="width:${pct(r[1],r[2])}%"></i></div></div>`).join('')}</div><div class="cal">${Object.keys(c.days).sort().map(d=>{const x=c.days[d],n=x.d.filter(z=>S.doctors[z]),cnt={};n.forEach(z=>{const a=nm(S.sites[S.doctors[z].site]?.area);cnt[a]=(cnt[a]||0)+1});const ar=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a]),ci=nm(S.sites[S.doctors[n[0]]?.site]?.city);
    return`<button data-a="go" data-d="${esc(d)}" class="${d==today()?'now':d<today()?'past':''}"><b>${esc(fmt(dt(d),{weekday:'short',day:'numeric',month:'short'}))}</b>${esc([ci,ar.slice(0,2).join(L('، ',', '))].filter(Boolean).join(': '))}<span class="mut" style="display:block">${d<today()?L(`زرت ${n.filter(z=>has(d,z)).length} من ${n.length}`,`${n.filter(z=>has(d,z)).length} of ${n.length} visited`):L(`${n.length} دكاترة، ${(x.r||[]).length} عيادات تحويل، ${x.p.length} صيدليات`,`${n.length} doctors, ${(x.r||[]).length} referral clinics, ${x.p.length} pharmacies`)}</span></button>`}).join('')}</div>`}
function rList(){
  const nd=Object.keys(S.doctors).length,ks=k=>Object.values(S.sites).filter(s=>s.kind==k).length,loc=Object.values(S.sites).filter(hasLoc).length,tot=Object.keys(S.sites).length;
  $('ttl').textContent=L('القوائم','Lists');$('sub').textContent=L(`${nd} دكتور، ${ks('pharmacy')} صيدلية، ${ks('referral')} عيادة تحويل، ${ks('hospital')+ks('clinic')} مستشفى وعيادة. اللوكيشن مسجل لـ ${loc} من ${tot} مكان.`,`${nd} doctors, ${ks('pharmacy')} pharmacies, ${ks('referral')} referral clinics, ${ks('hospital')+ks('clinic')} hospitals and clinics. Location saved for ${loc} of ${tot} places.`);
  $('bkT').textContent=mode=='local'?lastBk()?L('آخر نسخة احتياطية: ','Last backup: ')+fmt(dt(lastBk()),{day:'numeric',month:'long',year:'numeric'}):L('ما عملت نسخة احتياطية لسه.','No backup yet.'):'';
  const k=$('lk').value,s=$('q').value.trim().toLowerCase(),{last}=stats(),doc=k=='doctor',vis=k=='visit';$('ls').hidden=vis;
  let l=(vis?visL():Object.entries(doc?S.doctors:S.sites).filter(e=>doc||e[1].kind==k).map(([id,x])=>{const p=doc?S.sites[x.site]||{}:x;return{id,n:nm(x.name),c:x.cls,s:[doc&&nm(p.name),place(p),doc&&nm(x.spec),!doc&&(hasLoc(x)?L('اللوكيشن مسجل','Location saved'):L('بدون لوكيشن','No location yet'))].filter(Boolean).join(' · '),l:last[id]||''}})).filter(x=>!s||(x.n+' '+x.s+' '+(x.f||'')).toLowerCase().includes(s));
  const visits=doc||k=='pharmacy'||k=='referral';if(!vis)l.sort((a,b)=>(b.id==fresh)-(a.id==fresh)||($('ls').value=='old'&&visits&&a.l.localeCompare(b.l))||a.n.localeCompare(b.n,lang));
  $('cnt').textContent=L(`${l.length} نتيجة`,`${l.length} results`);
  $('rows').innerHTML=l.slice(0,lim).map(x=>`${sel?`<label class="li"><input type="checkbox" data-a="pick" data-i="${esc(x.id)}" ${sel.has(x.id)?'checked':''}>`:`<button class="li" data-a="edit" data-i="${esc(x.id)}">`}${x.c?`<span class="c ${esc(x.c)}">${esc(x.c)}</span>`:'<span></span>'}<span class="tx">${esc(x.n)}<small>${esc(x.s)}</small></span>${visits?`<small>${x.l?esc(fmt(dt(x.l),{day:'numeric',month:'short'})):L('ما اتزار','Not visited')}</small>`:''}${sel?'</label>':`<span class="ed">${L('عدّل','Edit')}</span></button>`}`).join('');
  shown=l.map(x=>x.id);const B=(a,t,x='')=>`<button data-a="${a}" ${x}>${t}</button>`;
  $('selB').innerHTML=!l.length&&!sel?'':sel?`<b>${L(`اخترت ${sel.size}`,`${sel.size} selected`)}</b>${B('selAll',L(`اختار الكل (${l.length})`,`Select all (${l.length})`))}${sel.size?(doc?['A','B','C'].map(c=>B('selCls',L('خليهم كلاس ','Make class ')+c,`data-c="${c}"`)).join(''):'')+B('selDel',L('احذف المختار','Delete selected'),'class="del"'):''}${B('selOff',L('خلاص','Done'))}`:B('selOn',L('اختار أكتر من واحد','Select several'));
  $('more').hidden=l.length<=lim}

/* ---- report for the company: only visits that were ticked, never the plan ---- */
let rp={t:'day',d:'',p:'month',a:'',b:'',notes:false,miss:true};
function rSpan(){const t=today(),m=t.slice(0,8)+'01';let a=m,b=t;
  if(rp.p=='last'){b=add(m,-1);a=b.slice(0,8)+'01'}else if(rp.p=='week')a=add(t,-6);
  else if(rp.p=='cycle'&&S.plan){a=S.plan.start;b=add(a,S.plan.len-1)}else if(rp.p=='own'){a=rp.a||m;b=rp.b||t;if(a>b)[a,b]=[b,a]}
  if(b>t)b=t;if(a>b)a=b;return[a,b]}
function rData(){const[a,b]=rSpan(),o={a,b,days:{},docs:{},n:{d:0,p:0,r:0},gone:0};
  for(const[k,v]of all()){const d=k.slice(0,10),i=k.slice(11);if(d<a||d>b||i[0]=='@')continue;
    const x=S.doctors[i],s=x?S.sites[x.site]:S.sites[i];if(!s){o.gone++;continue}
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
// same sections, columns and order as the company's paper "Daily visit" form, always in English
function rDay(){
  const o=dayData(),R=S.report||{},bi=t=>`<bdi>${esc(t)}</bdi>`,ed=(a,i)=>`<button class="q np" data-a="${a}" data-i="${esc(i)}">${L('عدّل','Edit')}</button>`;
  $('ttl').textContent=L('التقرير','Report');$('sub').textContent=fmt(dt(o.d),{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  const tb=(w,head,rows,min)=>`<div class="tw"><table><colgroup>${w.map(x=>`<col style="width:${x}%">`).join('')}</colgroup><thead><tr>${head.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.concat(Array(Math.max(0,min-rows.length)).fill(head.map(()=>''))).map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const ap=v=>['AM','PM'].map(s=>shift(v)==s?'✓':'');
  const noS=[...o.docs,...o.ph].filter(e=>!shift(e.v)).length,noP=o.docs.filter(e=>!e.v.prod).length,todo=[noS&&L(`${noS} زيارة بدون AM أو PM`,`${noS} visits without AM or PM`),noP&&L(`${noP} دكتور بدون منتج رئيسي`,`${noP} doctors without a main product`),o.ref&&L(`${o.ref} زيارة عيادة تحويل ما ليها مكان في الفورم، فما ظهرت`,`${o.ref} referral clinic visits, which the form has no section for, so they are not shown`)].filter(Boolean);
  $('rep').innerHTML=`<div class="np"><div class="g">${rType()}<label>${L('اليوم','Day')}<input type="date" id="rD" value="${o.d}" max="${today()}"></label></div>
  <div class="g" style="margin-top:12px"><label>${L('اسم المندوب (MR)','Your name (MR)')}<input id="rN" dir="auto" value="${esc(R.name)}"></label><label>${L('القسم (Department)','Department')}<input id="rDp" dir="auto" value="${esc(DEPT())}"></label></div>
  <div class="row" style="margin-top:12px"><button class="p" data-a="pdf">${L('اطبع أو احفظ PDF','Print or save as PDF')}</button><button data-a="xls">${L('نزّل ملف لـ Excel','Download for Excel')}</button><button data-a="unit">${L('أضف زيارة وحدة (Unit)','Add unit visit')}</button></div>
  ${!o.docs.length&&!o.ph.length&&!o.units.length?`<div class="warn">${L('ما في زيارات مسجلة في اليوم ده.','No visits are recorded on this day.')}${lastDay()?`<div class="row" style="margin-top:8px"><button data-a="lastD">${L('افتح آخر يوم فيه زيارات','Open the last day with visits')}</button></div>`:''}</div>`:todo.length?`<div class="warn"><b>${L('راجع قبل ما ترسل:','Check before sending:')}</b> ${esc(todo.join(L('، ','; ')))}.</div>`:''}</div>
  <article class="paper form">${mode=='demo'?`<div class="warn"><b>Sample data, not a real report</b></div>`:''}
  <p><b>Date:</b> ${dmy(o.d)}<br><b>MR:</b> ${bi(R.name)}<br><b>Department:</b> ${bi(DEPT())}</p><p style="margin-top:12px"><b>Daily visit</b></p>
  <h3>Doctors</h3>${tb([32,10,10,18,14,16],['','AM','PM','Main product','Reminder','Remarks'],o.docs.map(({k,v,x})=>[bi(nm(x.name))+(nm(x.spec)?' - '+bi(nm(x.spec)):'')+ed('edit',k),...ap(v),bi(v.prod),bi(v.rem),bi(v.note)]),12)}
  <h3>Pharmacy</h3>${tb([32,10,10,20,28],['','AM','PM','Order','Feedback'],o.ph.map(({k,v,x})=>[bi(nm(x.name))+ed('edit',k),...ap(v),bi(v.order),bi(v.note)]),12)}
  <h3>Units</h3>${tb([30,18,13,13,10,16],['','Hospital','Registrar','Medical','H.O','Message'],o.units.map(([i,u])=>[bi(u.name)+ed('unit',i),bi(u.hosp),bi(u.reg),bi(u.med),bi(u.ho),bi(u.msg)]),5)}</article>`}
function rRep(){
  if(rp.t=='day')return rDay();
  const o=rData(),ds=Object.keys(o.days).sort(),long={day:'numeric',month:'long',year:'numeric'},per=fmt(dt(o.a),long)+L(' إلى ',' to ')+fmt(dt(o.b),long),avg=ds.length?(o.n.d/ds.length).toFixed(1).replace('.0',''):0,R=S.report||{},sep=L('، ',', ');
  $('ttl').textContent=L('التقرير','Report');$('sub').textContent=per;
  const opt=(v,t)=>`<option value="${v}" ${rp.p==v?'selected':''}>${t}</option>`,fact=(n,t)=>`<div><b>${n}</b>${t}</div>`;
  const cls=['A','B','C'].map(k=>{const l=Object.keys(S.doctors).filter(i=>S.doctors[i].cls==k),seen=l.filter(i=>o.docs[i]);return{k,n:l.length,seen:seen.length,two:l.filter(i=>o.docs[i]>1).length,v:seen.reduce((t,i)=>t+o.docs[i],0)}});
  const row=(c,t)=>`<tr><td>${t}</td><td>${c.n}</td><td>${c.seen}</td><td>${pct(c.seen,c.n)}%</td><td>${c.two}</td><td>${c.v}</td></tr>`,sum=cls.reduce((t,c)=>({n:t.n+c.n,seen:t.seen+c.seen,two:t.two+c.two,v:t.v+c.v}));
  const names=l=>l.map(e=>esc(nm(e.s.name))+(rp.notes&&e.v.note?`<br><span class="mut">${esc(e.v.note)}</span>`:'')).join('<br>');
  const un=['A','B','C'].map(k=>[k,Object.keys(S.doctors).filter(i=>S.doctors[i].cls==k&&!o.docs[i]).map(i=>nm(S.doctors[i].name)).sort()]).filter(x=>x[1].length);
  $('rep').innerHTML=`<div class="np"><div class="g">${rType()}<label>${L('الفترة','Period')}<select id="rP">${opt('month',L('الشهر ده','This month'))}${opt('last',L('الشهر الفات','Last month'))}${opt('week',L('آخر 7 أيام','Last 7 days'))}${S.plan?opt('cycle',L('السايكل الحالي','Current cycle')):''}${opt('own',L('تواريخ محددة','Choose dates'))}</select></label>
  ${rp.p=='own'?`<label>${L('من','From')}<input type="date" id="rA" value="${o.a}" max="${today()}"></label><label>${L('إلى','To')}<input type="date" id="rB" value="${o.b}" max="${today()}"></label>`:''}</div>
  <div class="g" style="margin-top:12px"><label>${L('اسم المندوب','Your name')}<input id="rN" value="${esc(R.name)}"></label><label>${L('الشركة','Company')}<input id="rC" value="${esc(R.company)}"></label></div>
  <label class="chk"><input type="checkbox" id="rMiss" ${rp.miss?'checked':''}>${L('اكتب الدكاترة الما اتزاروا','List doctors not seen')}</label>
  <label class="chk"><input type="checkbox" id="rNotes" ${rp.notes?'checked':''}>${L('ضيف ملاحظات الزيارات (راجعها قبل ما ترسل)','Include visit notes (check them before sending)')}</label>
  <div class="row"><button class="p" data-a="pdf">${L('اطبع أو احفظ PDF','Print or save as PDF')}</button><button data-a="xls">${L('نزّل ملف لـ Excel','Download for Excel')}</button></div></div>
  <article class="paper">${mode=='demo'?`<div class="warn"><b>${L('بيانات تجريبية، وليس تقريراً حقيقياً','Sample data, not a real report')}</b></div>`:''}
  <h2>${L('تقرير زيارات المندوب الطبي','Medical representative visit report')}</h2><p>${esc(per)}</p>
  <p>${[R.name&&L('المندوب: ','Representative: ')+esc(R.name),R.company&&L('الشركة: ','Company: ')+esc(R.company),L('منطقة العمل: ','Territory: ')+TERR.map(nm).join(L(' و',' and '))].filter(Boolean).join('<br>')}</p>
  <div class="facts">${fact(o.n.d,L('زيارات الأطباء','doctor visits'))}${fact(sum.seen,L('أطباء تمت زيارتهم','doctors seen'))}${fact(ds.length,L('أيام الزيارات','days with visits'))}${fact(avg,L('متوسط الأطباء يومياً','doctors a day'))}${fact(o.n.r,L('زيارات عيادات التحويل','referral clinic visits'))}${fact(o.n.p,L('زيارات الصيدليات','pharmacy visits'))}</div>
  ${o.gone?`<p class="mut np" style="margin-top:12px">${L(`${o.gone} زيارة ما اتحسبت لأن الدكتور أو المكان اتحذف من القوائم.`,`${o.gone} visits are not counted because the doctor or place was deleted from your lists.`)}</p>`:''}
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
function dayCsv(){const o=dayData(),ap=v=>['AM','PM'].map(s=>shift(v)==s?'x':''),full=x=>[nm(x.name),nm(x.spec)].filter(Boolean).join(' - ');
  save(rName()+'.csv',toCsv([...mode=='demo'?[['Sample data, not a real report']]:[],['Date',dmy(o.d)],['MR',S.report?.name],['Department',DEPT()],[],['DOCTORS','AM','PM','Main product','Reminder','Remarks'],...o.docs.map(({v,x})=>[full(x),...ap(v),v.prod,v.rem,v.note]),[],['PHARMACY','AM','PM','Order','Feedback'],...o.ph.map(({v,x})=>[nm(x.name),...ap(v),v.order,v.note]),[],['UNITS','Hospital','Registrar','Medical','H.O','Message'],...o.units.map(([,u])=>[u.name,u.hosp,u.reg,u.med,u.ho,u.msg])]),'text/csv')}
function rCsv(){if(rp.t=='day')return dayCsv();const o=rData(),rows=[[L('التاريخ','Date'),L('النوع','Type'),L('الاسم','Name'),L('الكلاس','Class'),L('التخصص','Specialty'),L('المكان','Place'),L('المنطقة','Area'),L('المدينة','City'),...rp.notes?[L('ملاحظة','Note')]:[]]];
  if(mode=='demo')rows.unshift([L('بيانات تجريبية، ما تقرير حقيقي','Sample data, not a real report')]);
  for(const d of Object.keys(o.days).sort())for(const f of'drp')for(const{x,s,v}of o.days[d][f])rows.push([d,x?L('دكتور','Doctor'):KIND()[s.kind],nm((x||s).name),x?.cls,nm(x?.spec),nm(s.name),nm(s.area),nm(s.city),...rp.notes?[v.note]:[]]);
  save(rName()+'.csv',toCsv(rows),'text/csv')}

/* ---- managing entries: edit, delete with undo ---- */
let sel=null,shown=[],curV=null;
const visL=()=>all().filter(([k])=>k[11]!='@').sort((a,b)=>b[0].localeCompare(a[0])).map(([k,v])=>{const i=k.slice(11),x=S.doctors[i],p=x?S.sites[x.site]:S.sites[i];
  return{id:k,f:k.slice(0,10),c:x?.cls,n:nm((x||p)?.name)||L('دكتور أو مكان محذوف','Deleted doctor or place'),s:[fmt(dt(k.slice(0,10)),{weekday:'short',day:'numeric',month:'short',year:'numeric'}),x&&nm(p?.name),p&&nm(p.area),v.note].filter(Boolean).join(' · ')}});
const isV=i=>/^\d{4}-\d\d-\d\d_/.test(i),visitsOf=ids=>all().filter(([k])=>ids.includes(k.slice(11))).length;
function remove(ids){ // doctors, places and visits; true when something was deleted
  const linked=ids.filter(i=>S.sites[i]&&Object.keys(S.doctors).some(d=>S.doctors[d].site==i&&!ids.includes(d))),go=ids.filter(i=>!linked.includes(i)&&(S.doctors[i]||S.sites[i]||isV(i)&&has(i.slice(0,10),i.slice(11))));
  const why=linked.length?L(`${linked.length} مكان فيه دكاترة، فما اتحذف. انقل الدكاترة أو احذفهم أول.`,`${linked.length} places still have doctors, so they were kept. Move or delete those doctors first.`):'';
  if(!go.length){if(why)tell(why);return false}
  const n=visitsOf(go.filter(i=>!isV(i))),one=go.length==1&&(nm((S.doctors[go[0]]||S.sites[go[0]])?.name)||L('الزيارة دي','this visit'));
  if(!confirm((one?L(`نحذف ${one}؟`,`Delete ${one}?`):L(`نحذف ${go.length}؟`,`Delete ${go.length} entries?`))+(n?L(` عندهم ${n} زيارة مسجلة، وما حتظهر في التقرير.`,` They have ${n} recorded visits, which will no longer appear in reports.`):'')))return false;
  const before=JSON.stringify(S);
  for(const i of go){if(isV(i))delete S.visits[i.slice(0,7)][i];else{delete S.doctors[i];delete S.sites[i];for(const d of Object.values(S.plan?.days||{}))for(const f of'dpr')if(d[f])d[f]=d[f].filter(x=>x!=i)}}
  persist();undoS=before;tell(L(`اتحذف ${go.length}. `,`${go.length} deleted. `)+why,20000,true);return true}
$('undo').onclick=()=>{if(!undoS)return;S=load(undoS);persist();tell(L('رجعنا كل شي زي ما كان.','Everything is back as it was.'),6000);render()};
function editVisit(k){curV=k;const v=has(k.slice(0,10),k.slice(11));if(!v)return;const x=visL().find(z=>z.id==k);$('vn').textContent=x.n;$('vd').value=k.slice(0,10);$('vt').value=v.note||'';$('ve').textContent='';
  const i=k.slice(11),ph=S.sites[i]?.kind=='pharmacy';$('vs').value=shift(v);$('vp').value=v.prod||'';$('vr').value=v.rem||'';$('vor').value=v.order||'';$('vD').hidden=!S.doctors[i];$('vO').hidden=!ph;$('vtl').textContent=ph?L('رأي الصيدلية (Feedback)','Feedback'):L('ملاحظات (Remarks)','Remarks');prods();open('dVis')}
// morning or evening: what was chosen, else the time it was ticked, unless that was on another day
const shift=v=>v.shift||(v.late||!v.at?'':+v.at.slice(11,13)<12?'AM':'PM');
function prods(){const o=(i,l)=>$(i).innerHTML=[...new Set(l.filter(Boolean))].sort().map(x=>`<option value="${esc(x)}">`).join('');const u=Object.values(S.units);o('lpr',[...all().flatMap(([,v])=>[v.prod,v.rem]),...u.map(x=>x.msg)]);o('lun',u.map(x=>x.name))}
let curU=null;
function editUnit(id){curU=id;lists();prods();const x=S.units[id]||{};for(const[i,f]of[['un','name'],['uh','hosp'],['ur','reg'],['um','med'],['uo','ho'],['ug','msg']])$(i).value=x[f]||'';$('ux').hidden=!id;open('dUnit')}
$('un').addEventListener('change',()=>{const m=Object.values(S.units).find(x=>x.name==$('un').value);if(m&&!$('uh').value)$('uh').value=m.hosp});
$('ux').onclick=()=>{if(!confirm(L('نحذف الزيارة دي؟','Delete this unit visit?')))return;const b=JSON.stringify(S);delete S.units[curU];persist();undoS=b;tell(L('اتحذفت.','Deleted.'),20000,true);$('dUnit').close();render()};
$('vx').onclick=()=>{if(remove([curV])){$('dVis').close();render()}};
const inToday=i=>['d','p','r'].some(f=>S.plan?.days?.[today()]?.[f]?.includes(i));
function toggleT(i){if(!inToday(i))return addT(i);const t=today(),x=S.plan.days[t],y={...x};for(const f of'dpr')if(y[f])y[f]=y[f].filter(z=>z!=i);setDoc('plan',{...S.plan,days:{...S.plan.days,[t]:y}});tell(L('اتشال من قائمة اليوم.','Removed from today’s list.'),6000)}
const todayBtn=(b,i)=>$(b).textContent=i&&inToday(i)?L('شيله من اليوم','Remove from today'):L('أضفه لليوم','Add to today');

/* ---- actions ---- */
let cur=null,watch=null,pos=null;
const stamp=()=>{const n=new Date();return iso(n)+'T'+String(n.getHours()).padStart(2,'0')+':'+String(n.getMinutes()).padStart(2,'0')};
const open=d=>{const f=$(d);f.showModal();f.scrollTop=0};
function lists(){const o=(i,a)=>$(i).innerHTML=[...new Set(a.filter(Boolean))].map(x=>`<option value="${esc(x)}">`).join(''),s=Object.values(S.sites);o('lp',s.filter(x=>x.kind!='pharmacy').map(x=>nm(x.name)));o('la',s.map(x=>nm(x.area)));document.querySelectorAll('.terr').forEach(e=>e.innerHTML=`<option value="">${L('اختار','Choose')}</option>`+TERR.map((t,i)=>`<option value="${i}">${esc(nm(t))}</option>`).join(''))}
const norm=s=>nm(s).trim().toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/\s+/g,' ');
const findSite=(n,a,x=S.sites)=>Object.keys(x).find(i=>norm(x[i].name)==norm(n)&&norm(x[i].area)==norm(a));
const guess=n=>/عياد|clinic/i.test(n)?'clinic':/مستشف|مركز|hospital|cent/i.test(n)?'hospital':'clinic';
let fresh=null,atStop=null; // doctor just added (listed first), and the stop "Add doctor here" was pressed on
let hereP=null; // where the rep is standing while registering a visited doctor
let here=false,asVisit=false; // here: adding the place the rep is standing in
function editSite(id){cur=id;here=false;lists();const x=S.sites[id]||{kind:'pharmacy'};$('sn').value=nm(x.name);$('sk').value=x.kind;$('sa').value=nm(x.area);$('sc').value=terrI(x.city);$('sl').value=hasLoc(x)?x.lat+', '+x.lng:'';$('se').textContent='';$('sg').hidden=!gps;$('sd').hidden=!id;$('st').hidden=!id||!['pharmacy','referral'].includes(x.kind);todayBtn('st',id);open('dSite')}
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
function editDoc(id,site){cur=id;hereP=null;atStop=null;lists();const x=S.doctors[id]||{cls:'C',site},p=S.sites[x.site]||{};$('dn').value=nm(x.name);$('dc').value=x.cls;$('dsp').value=nm(x.spec);$('dp').value=nm(p.name);$('da').value=nm(p.area);$('dci').value=terrI(p.city);$('dd').hidden=$('dt').hidden=!id;todayBtn('dt',id);const l=stats().last[id];$('dl').textContent=l?L('آخر زيارة: ','Last visit: ')+fmt(dt(l),{day:'numeric',month:'long',year:'numeric'}):'';open('dDoc')}
function coords(t){t=t.replace(/[٠-٩]/g,d=>d.charCodeAt(0)-1632).replace(/٫/g,'.').replace(/،/g,',');const m=t.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/)||t.match(/(-?\d{1,2}\.\d+)\s*(?:,|%2C|\s)\s*\+?(-?\d{1,3}\.\d+)/i);if(!m)return null;const a=+m[1],b=+m[2];return Math.abs(a)<=90&&Math.abs(b)<=180?{lat:a,lng:b}:null}
const locate=()=>new Promise((ok,no)=>navigator.geolocation.getCurrentPosition(p=>ok({lat:+p.coords.latitude.toFixed(6),lng:+p.coords.longitude.toFixed(6),acc:Math.round(p.coords.accuracy)}),no,{enableHighAccuracy:true,timeout:15000}));
function setF(){const c=S.settings;$('cs').value=S.plan&&add(S.plan.start,S.plan.len)>today()?c.start:today();$('cl').value=c.auto?'auto':c.len;$('cp').value=c.per;monE=!!c.month;$('cm').value=c.month||'';$('cpp').value=c.pper;$('crp').value=c.rper;for(const k of'ABC')$('f'+k).value=c.freq[k];
  $('wk').innerHTML=[6,0,1,2,3,4,5].map(i=>`<label><input type="checkbox" id="w${i}" ${c.off.includes(i)?'checked':''}>${fmt(new Date(2026,0,4+i),{weekday:'short'})}</label>`).join('');capT();open('dSet')}
let monE=false; // the monthly total was typed in, not worked out
$('cm').addEventListener('input',()=>monE=+$('cm').value>0);
const readF=()=>({month:monE?+$('cm').value:0,start:$('cs').value||today(),auto:$('cl').value=='auto',len:+$('cl').value||MINL,per:+$('cp').value||1,pper:+$('cpp').value||0,rper:+$('crp').value||0,freq:{A:+$('fA').value||0,B:+$('fB').value||0,C:+$('fC').value||0},off:[0,1,2,3,4,5,6].filter(i=>$('w'+i).checked)});
function capT(){const c=readF(),docs=Object.keys(S.doctors).length;if(!monE&&document.activeElement!=$('cm'))$('cm').value=wd30(c)*c.per;
  let best=null;for(let len=c.len;len<=(c.auto?MAXL:c.len);len++){const n=workDays({...c,len},c.start).length,f=freqOf(c,len),need=Object.values(S.doctors).reduce((t,d)=>t+(f[d.cls]||0),0),cap=capOf(c,n),sh=Math.max(0,need-cap);if(!best||sh<best.sh)best={len,n,f,need,cap,sh}}
  c.len=best.len;const{n,f,need,cap}=best,full=wd30(c)*c.per;let room=cap;const out=['A','B','C'].map(k=>{const w=Object.values(S.doctors).filter(d=>d.cls==k).length*(f[k]||0),p=Math.min(w,room);room-=p;return[k,w-p]}).filter(x=>x[1]);
  const avg=n?Math.min(cap/n,need/n).toFixed(1).replace('.0',''):0;$('cap').textContent=L(`${docs} دكتور محتاجين ${need} زيارة. السايكل حوالي ${c.len} يوم، منها ${n} يوم شغل، بمتوسط ${avg} زيارات في اليوم.`,`${docs} doctors need ${need} visits. The cycle is about ${c.len} days with ${n} working days, averaging ${avg} visits a day.`)+(need>cap?L(` السايكل بيشيل ${cap} بس. الأولوية A ثم B ثم C، فبتفضل بره البلان: `,` The cycle only holds ${cap}. A goes first, then B, then C, so these are left out: `)+out.map(x=>x[1]+L(' من كلاس '+x[0]+'\u200f',' class '+x[0])).join(L('، ',', '))+'.':'')+(c.month>full?L(` ${c.per} في اليوم بتدي ${full} زيارة في الشهر بس.`,` ${c.per} a day only allows ${full} a month.`):'');$('cap').style.color=need>cap?'var(--hot)':''}
function make(fixed){ // fixed: today's list was just chosen, so plan from tomorrow // keeps finished days, plans the rest around visits already made
  const c=S.settings,t=today(),old=S.plan?.start==c.start?S.plan.days:{},busy=Object.keys(S.visits[t.slice(0,7)]||{}).some(k=>k.startsWith(t)&&!k.startsWith(t+'_@'));
  let from=c.start>t?c.start:t;if((busy||fixed)&&old[t]&&from==t)from=add(t,1);
  const keep=Object.fromEntries(Object.entries(old).filter(e=>e[0]<from));
  S.plan={start:c.start,len:c.len,days:{}};const{last,done}=stats();
  if(from>t&&keep[t])for(const i of keep[t].d)if(!has(t,i)){done[i]=(done[i]||0)+1;last[i]=t}
  if(from>t&&keep[t]){for(const i of keep[t].p)done[i]=1;for(const i of keep[t].r||[])if(!has(t,i)){done[i]=(done[i]||0)+1;last[i]=t}}
  const{r,len}=fit(c,from,{docs:S.doctors,sites:flatSites(),done,last});c.len=len;
  setDoc('plan',{start:c.start,len:c.len,since:c.start>t?c.start:t,sig:sig(),days:{...keep,...r.days},info:info(r)})}
const noGps=()=>L('ما قدرنا نقرأ موقعك. افتح إذن اللوكيشن للمتصفح.','Could not read your location. Allow location for this browser.');
function arrive(id){visit(today(),'@'+id,{at:stamp()});if(!gps||hasLoc(S.sites[id]))return; // first arrival teaches the place's location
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
  awake();tell(L('خلي الصفحة مفتوحة والشاشة شغالة عشان التسجيل التلقائي يشتغل.','Keep this page open on screen for automatic check-in to work.'),8000);
  watch=navigator.geolocation.watchPosition(p=>{if(p.coords.accuracy>100)return;const me={lat:p.coords.latitude,lng:p.coords.longitude},t=today();
    const n=stops(t).filter(s=>hasLoc(S.sites[s.id])).map(s=>[km(me,S.sites[s.id]),s.id]).sort((a,b)=>a[0]-b[0])[0];
    const id=n&&n[0]<.2&&!has(t,'@'+n[1])&&!skip.has(t+n[1])?n[1]:null;
    if(id==dwell?.id)return;clearTimeout(dwell?.t);
    dwell=id?{id,t:setTimeout(()=>{dwell=null;if(watch&&S.sites[id]&&!has(today(),'@'+id)){arrive(id);tell(L('وصلت ','Arrived at ')+nm(S.sites[id].name),8000);render()}},DWELL)}:null},
   e=>{if(e.code!=1)return;stopTrack();tell(noGps());render()},{enableHighAccuracy:true})}
document.addEventListener('visibilitychange',()=>{if(watch&&!document.hidden)awake()});
const A={
  day:b=>{day=add(day,+b.dataset.n)},now(){day=today()},go:b=>{day=b.dataset.d;view='today';scrollTo(0,0)},
  tick(b){const i=b.dataset.i;if(!b.checked&&has(day,i)?.note&&!confirm(L('الزيارة دي فيها ملاحظة. لو لغيتها الملاحظة حتتمسح. نلغيها؟','This visit has a note. Undoing the visit deletes the note. Undo it?')))return;visit(day,i,b.checked?day==today()?{at:stamp()}:{at:day+'T12:00',late:1}:null)}, // late: ticked on another day, so the time is not real
  unit:b=>editUnit(b.dataset.i),pdf:()=>rPrint(),xls:()=>rCsv(),
  me(){tell(L('بنقرأ موقعك…','Reading your location…'));locate().then(p=>{pos=from0=p;near='@me';tell('');retarget(p);render()}).catch(()=>tell(noGps()))},
  order(){tell(L('بنقرأ موقعك…','Reading your location…'));locate().then(p=>{from0=p;tell(Object.values(S.sites).some(hasLoc)?'':L('لسه ما في لوكيشنات مسجلة، فالترتيب حيتحسن كل ما تسجل أماكن.','No places have a saved location yet. The order improves as you save them.'),8000);render()}).catch(()=>tell(noGps()))},
  adoc(b){editDoc(null,b.dataset.i);atStop=b.dataset.i},reg:()=>register(),lastD(){rp.d=lastDay()},newp(){editSite(null);here=true;$('sk').value='hospital';fillLoc()},bk:()=>backup(),
  arr:b=>{const i=b.dataset.i;if(has(day,'@'+i)){skip.add(day+i);visit(day,'@'+i,null)}else if(day==today())arrive(i);else visit(day,'@'+i,{at:day+'T12:00',late:1})},
  loc:b=>editSite(b.dataset.i),selOn(){sel=new Set},selOff(){sel=null},pick:b=>b.checked?sel.add(b.dataset.i):sel.delete(b.dataset.i),
  selAll(){sel=new Set(sel.size==shown.length?[]:shown)},selDel(){if(remove([...sel]))sel=null},
  selCls(b){const o={};for(const i of sel)if(S.doctors[i])o[i]={...S.doctors[i],cls:b.dataset.c};const n=Object.keys(o).length;patch('doctors',o);sel=null;tell(L(`${n} دكتور بقوا كلاس ${b.dataset.c}. البلان بيتحدث بكرة.`,`${n} doctors are now class ${b.dataset.c}. The plan updates tomorrow.`),8000)},
  edit:b=>isV(b.dataset.i)?editVisit(b.dataset.i):S.doctors[b.dataset.i]?editDoc(b.dataset.i):editSite(b.dataset.i),
  note:b=>editVisit(day+'_'+b.dataset.i),
  addT:b=>addT(b.dataset.i),set:()=>setF(),re(){make()},imp:()=>impO(),track};
document.querySelector('main').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const k=b.dataset.a,i=b.dataset.i;A[k](b);if(['loc','edit','note','set','imp','me','newp','order','adoc','reg','pdf','xls','unit'].includes(k))return;render();if(i)[...document.querySelectorAll(`[data-a="${k}"]`)].find(x=>x.dataset.i==i)?.focus({preventScroll:true})});
document.querySelector('nav').onclick=e=>{const v=e.target.dataset.v;if(v){view=v;if(v=='today')day=today();render()}};
$('lang').onclick=()=>{lang=lang=='ar'?'en':'ar';try{localStorage.repLang=lang}catch{}render()};
document.querySelectorAll('dialog .x').forEach(b=>b.onclick=()=>b.closest('dialog').close());
const sub=(d,f)=>$(d).querySelector('form').onsubmit=e=>{e.preventDefault();if(f()!==false){$(d).close();render()}};
$('lk').addEventListener('input',()=>{sel=null}); // a selection never carries over to another list
for(const i of['q','lk','ls'])$(i).addEventListener('input',()=>{lim=60;if(view=='list')rList()});$('more').onclick=()=>{lim+=60;rList()};

const impO=()=>{impT();open('dImp')};
function parse(){const k=$('ik').value,o=[];for(const r of $('it').value.split(/\r?\n/)){if(!r.trim())continue;const c=r.split(r.includes('\t')?'\t':/[,،]/).map(x=>x.trim());if(!o.length&&/^(name|doctor|pharmacy|hospital|referral|clinic name|الاسم|اسم|الدكتور|الصيدلية|المستشفى)/i.test(c[0])&&(k!='doctor'||!/^[abc]$/i.test(c[1]||'')))  {if(k=='doctor'||/area|منطق/i.test(r))continue}
  if(k=='doctor')o.push({name:c[0],cls:(c[1]||'').toUpperCase(),site:c[2],area:c[3],city:terr(c[4]||''),spec:c[5]||'',ok:terr(c[4]||'')&&c[0]&&/^[abc]$/i.test(c[1]||'')&&c[2]&&c[3]});else if(k=='loc'){const p=coords(c.slice(1).join(',')),ids=Object.keys(S.sites).filter(i=>norm(S.sites[i].name)==norm(c[0]));o.push({p,id:ids[0],ok:p&&ids.length==1})}else o.push({name:c[0],area:c[1],city:terr(c[2]||''),ok:c[0]&&c[1]&&terr(c[2]||'')})}return{k,o}}
function impT(){const{k,o}=parse(),bad=o.map((x,i)=>x.ok?0:i+1).filter(Boolean);$('ih').textContent=k=='loc'?L('كل سطر: اسم المكان زي ما هو في قائمتك، ثم رقمين اللوكيشن. مثال: مستشفى الثورة, 15.6445, 32.4777','Each line: the place name exactly as in your list, then the two location numbers. Example: Hospital 1, 15.6445, 32.4777'):k=='doctor'?L('ترتيب الأعمدة: الاسم، الكلاس (A أو B أو C)، المستشفى أو العيادة، المنطقة، المدينة، التخصص','Column order: name, class (A, B or C), hospital or clinic, area, city, specialty'):L('ترتيب الأعمدة: الاسم، المنطقة، المدينة','Column order: name, area, city');
  if(k!='loc')$('ih').textContent+=L('. المدينة لازم تكون الخرطوم أو شمال أم درمان.','. The city must be Khartoum or North Omdurman.');
  const out=k=='loc'?0:o.filter(x=>x.city===null).length;
  $('ip').textContent=o.length?L(`${o.length-bad.length} جاهز للإضافة.`,`${o.length-bad.length} ready to add.`)+(bad.length?L(` ${bad.length} ناقص أو اسمه ما مطابق (صف ${bad.slice(0,8).join('، ')}) وما حيتضاف.`,` ${bad.length} incomplete or not matched (row ${bad.slice(0,8).join(', ')}) and will be skipped.`):'')+(out?L(` منهم ${out} بدون مدينة أو بره الخرطوم وشمال أم درمان.`,` ${out} of those have no city or are outside Khartoum and North Omdurman.`):''):''}
$('imp').onclick=impO;$('it').oninput=$('ik').oninput=impT;
$('start').onclick=()=>{view='today';day=today();use('local');if(isEmpty(S))impO()};
$('toS').onclick=()=>{view='today';day=today();use('demo');scrollTo(0,0)};
$('resetS').onclick=()=>{if(!confirm(L('نمسح تعديلاتك في التجربة ونرجعها من الأول؟ قائمتك الحقيقية ما بتتأثر.','Clear your changes to the sample and start it again? Your real list is not affected.')))return;keep('repSample',null);day=today();use('demo')};
sub('dImp',()=>{const{k,o}=parse(),g=o.filter(x=>x.ok);if(!g.length){$('ip').textContent=L('ما في صفوف كاملة نضيفها.','There are no complete rows to add.');return false}if(mode=='demo'&&!confirm(L('إنت في القائمة التجريبية. نضيف الأسماء دي للتجربة، وما لقائمتك الحقيقية؟','You are in the sample list. Add these to the sample, not to your real list?')))return false;
  if(k=='loc'){patch('sites',Object.fromEntries(g.map(x=>[x.id,{...S.sites[x.id],...x.p}])));$('it').value='';return}
  const ps={},pd={},site=(n,a,c,kind)=>{const m={...S.sites,...ps};let i=findSite(n,a,m);if(!i){i=uid('s');ps[i]={name:n,area:a,city:c,kind}}return i};
  for(const x of g)if(k=='doctor'){const s=site(x.site,x.area,x.city,guess(x.site)),m={...S.doctors,...pd},i=Object.keys(m).find(j=>norm(m[j].name)==norm(x.name)&&m[j].site==s)||uid('d');pd[i]={name:x.name,cls:x.cls,spec:x.spec,site:s}}else{const i=site(x.name,x.area,x.city,k),o=S.sites[i];if(k=='referral'&&o&&o.kind!=k)ps[i]={...o,kind:k}} // already saved as an ordinary clinic
  if(Object.keys(ps).length)patch('sites',ps);if(Object.keys(pd).length)patch('doctors',pd);$('it').value='';view='list';$('lk').value=k});
$('addD').onclick=()=>editDoc(null);$('addS').onclick=()=>editSite(null);
sub('dDoc',()=>{const n=$('dp').value.trim(),a=$('da').value.trim();if(!$('dn').value.trim()||!n||!a)return false;let s=findSite(n,a);if(!s){s=uid('s');patch('sites',{[s]:{name:n,area:a,city:TERR[$('dci').value],kind:guess(n)}})}const old=!cur&&Object.keys(S.doctors).find(i=>S.doctors[i].site==s&&norm(S.doctors[i].name)==norm($('dn').value)),id=cur||old||uid('d');
  if(old)tell(nm(S.doctors[old].name)+L(' موجود في قائمتك من قبل',' was already in your list')+(asVisit?L('، سجلنا الزيارة.',', so only the visit was recorded.'):'.'),8000);
  else patch('doctors',{[id]:{name:$('dn').value.trim(),cls:$('dc').value,spec:$('dsp').value.trim(),site:s}});
  if(!cur){const n=nm(S.doctors[id].name);fresh=id;
    if(asVisit){if(!old)tell(n+L(' اتسجل، والزيارة اتحسبت.',' was added and the visit recorded.'),8000)}
    else if(atStop==s&&day==today()){addT(id);tell(n+L(' اتضاف لمكانه في قائمة اليوم.',' was added to this place on today’s list.'),8000)}
    else{view='list';$('lk').value='doctor';$('q').value='';lim=60;scrollTo(0,0);if(!old)tell(n+L(' اتحفظ، وهو أول واحد في القائمة. بيدخل البلان من بكرة.',' was saved and is first in the list. The plan includes them from tomorrow.'),8000)}}
  if(asVisit&&hereP){if(!hasLoc(S.sites[s]))patch('sites',{[s]:{...S.sites[s],lat:hereP.lat,lng:hereP.lng}});if(!has(today(),'@'+s))visit(today(),'@'+s,{at:stamp()})}
  if(asVisit){if(!has(today(),id))visit(today(),id,{at:stamp()});view='today';day=today()}});
$('dv').onclick=()=>{asVisit=true;$('dDoc').querySelector('form').requestSubmit();asVisit=false};
$('dd').onclick=()=>{if(remove([cur])){$('dDoc').close();render()}};
function addT(cur){const t=today(),p=planOr(),x=p.days[t]||{d:[],p:[]};const f=S.sites[cur]?S.sites[cur].kind=='referral'?'r':'p':'d',l=x[f]||[];if(!l.includes(cur))setDoc('plan',{...p,days:{...p.days,[t]:{...x,[f]:[...l,cur]}}})}
$('st').onclick=()=>{toggleT(cur);$('dSite').close();view='today';day=today();render()};
$('bkUp').onclick=backup;$('bkIn').onclick=()=>$('bkF').click();$('bkF').onchange=e=>{const f=e.target.files[0];e.target.value='';if(f)restore(f)};
$('dt').onclick=()=>{toggleT(cur);$('dDoc').close();view='today';day=today();render()};
$('today').addEventListener('change',e=>{if(e.target.id=='near'){near=e.target.value;if(near)retarget(near=='@me'?pos:null);render();$('near').focus({preventScroll:true})}});
sub('dSite',()=>{const n=$('sn').value.trim(),a=$('sa').value.trim(),t=$('sl').value.trim();if(!n||!a)return false;const p=t?coords(t):null;if(t&&!p){$('se').textContent=L('ما لقينا أرقام اللوكيشن. الرابط القصير ما بينفع، انسخ الأرقام نفسها زي 15.6445, 32.4777','No coordinates found. Short links don’t work; copy the numbers themselves, like 15.6445, 32.4777');return false}
  const old=!cur&&findSite(n,a),id=cur||old||uid('s'),t0=today();
  if(old){if($('sk').value!='referral')$('sk').value=S.sites[old].kind;tell(n+L(' محفوظ من قبل، فما كررناه.',' was already saved, so it was not added twice.'),8000)}
  if(here&&!cur){visit(t0,'@'+id,{at:stamp()});if(['pharmacy','referral'].includes($('sk').value))visit(t0,id,{at:stamp()});else setTimeout(()=>editDoc(null,id))}
  patch('sites',{[id]:{name:n,kind:$('sk').value,area:a,city:TERR[$('sc').value],lat:p?p.lat:old?S.sites[old].lat??'':'',lng:p?p.lng:old?S.sites[old].lng??'':''}})});
$('sg').onclick=fillLoc;
$('sd').onclick=()=>{if(Object.values(S.doctors).some(d=>d.site==cur)){$('se').textContent=L('في دكاترة مربوطين بالمكان ده. انقلهم أو احذفهم أول.','Doctors are linked to this place. Move or delete them first.');return}if(remove([cur])){$('dSite').close();render()}};
$('dSet').oninput=capT;
sub('dSet',()=>{const c=readF();if(!workDays(c,c.start).length){$('cap').textContent=L('ما في أيام شغل في السايكل ده.','There are no working days in this cycle.');return false}setDoc('settings',c);make();view='plan'});
sub('dVis',()=>{const o=curV.slice(0,10),i=curV.slice(11),d=$('vd').value,v=has(o,i);if(!v)return;
  const no=t=>{$('ve').textContent=t;return false};
  if(d!=o&&d>today())return no(L('ما بينفع تاريخ لسه ما جا.','The date cannot be in the future.'));
  if(d!=o&&has(d,i))return no(L('في زيارة لنفس الاسم في اليوم ده.','There is already a visit to them on that day.'));
  const n={...v,note:$('vt').value.trim()};n.shift=$('vs').value;
  if(S.doctors[i]){n.prod=$('vp').value.trim();n.rem=$('vr').value.trim()}else n.order=$('vor').value.trim();
  for(const f of['note','shift','prod','rem','order'])if(!n[f])delete n[f];if(d!=o){n.at=d+'T12:00';n.late=1;visit(o,i,null)}visit(d,i,n);tell(L('الزيارة اتعدلت.','Visit updated.'),6000)});
sub('dUnit',()=>{const g=i=>$(i).value.trim();if(!g('un')||!g('uh'))return false;patch('units',{[curU||uid('u')]:{date:S.units[curU]?.date||rDay0(),name:g('un'),hosp:g('uh'),reg:g('ur'),med:g('um'),ho:g('uo'),msg:g('ug')}})});
$('exp').onclick=()=>{const rows=[['date','time','name','type','class','place','area','city','note','am_pm','main_product','reminder','order']];for(const[k,v]of all().sort((a,b)=>a[0].localeCompare(b[0]))){let id=k.slice(11),ar=id[0]=='@';if(ar)id=id.slice(1);const d=S.doctors[id],s=d?S.sites[d.site]||{}:S.sites[id];if(!s)continue;rows.push([k.slice(0,10),v.late?'':v.at?.slice(11,16),nm((d||s).name),ar?'arrival':d?'doctor':s.kind,d?.cls,nm(s.name),nm(s.area),nm(s.city),v.note,...ar?[]:[shift(v),v.prod,v.rem,v.order]])}
  save('visits.csv',toCsv(rows),'text/csv')};
const toCsv=rows=>'\ufeff'+rows.map(r=>r.map(x=>'"'+String(x??'').replace(/"/g,'""').replace(/^([=+\-@])/,"'$1")+'"').join(',')).join('\r\n');
setInterval(()=>{if(today()!=seen){if(day==seen)day=today();seen=today();from0=null;morning();render()}},30000);
connect();
if(gps)navigator.permissions?.query({name:'geolocation'}).then(p=>p.state=='granted'&&locate().then(p=>{from0=p;render()})).catch(()=>{});
addEventListener('storage',e=>{if(e.key==slot()&&e.newValue)connect(mode)}); // same planner open in another tab
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
window.__rep={get S(){return S},get mode(){return mode}};
}
