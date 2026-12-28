// Only for the Android app (it provides window.Android). On the website this file does nothing.
// Runs before app.js: gives the page Android's own saving, printing, notifications and updates.
if(window.Android){
const blobs=new Map,make=URL.createObjectURL.bind(URL);let bk=null;
URL.createObjectURL=b=>{const u=make(b);blobs.set(u,b);setTimeout(()=>blobs.delete(u),6e4);return u};
const click=HTMLAnchorElement.prototype.click;
HTMLAnchorElement.prototype.click=function(){const b=this.download&&blobs.get(this.href);if(!b)return click.call(this);
  const name=this.download,isB=name.startsWith('rep-backup');if(isB)bk={old:localStorage.repBackup};
  const r=new FileReader;r.onload=()=>Android.save(name,(b.type||'application/octet-stream').split(';')[0],r.result.split(',')[1]||'');r.readAsDataURL(b)};
// a backup that was cancelled does not count as made
window.repSaved=ok=>{if(bk&&!ok){if(bk.old==null)delete localStorage.repBackup;else localStorage.repBackup=bk.old}bk=null};
window.print=()=>{Android.print(document.title);setTimeout(()=>dispatchEvent(new Event('afterprint')),1500)};
try{Object.defineProperty(navigator,'wakeLock',{configurable:true,value:{request:async()=>{Android.awake(true);return{release:async()=>Android.awake(false)}}}})}catch{}
try{Object.defineProperty(navigator,'serviceWorker',{configurable:true,value:{register:async()=>{}}})}catch{}
if(!localStorage.repData){const m=Android.mirrored();if(m){localStorage.repData=m;localStorage.repUse??='real'}}
let last='';window.repMirror=()=>{const d=localStorage.repData;if(d&&d!=last){last=d;Android.mirror(d)}};
setInterval(repMirror,3e4);document.addEventListener('visibilitychange',()=>document.hidden&&repMirror());
// "Put the button on my home screen", until it is there
{const b=document.createElement('button');b.id='pinW';b.className='p np';b.dataset.en='Add the “I’m here” button to my home screen';b.textContent='ضيف زر "وصلت" للشاشة الرئيسية';b.style.cssText='display:block;margin:16px auto 0';
const see=()=>b.hidden=Android.pinned();see();document.addEventListener('visibilitychange',()=>document.hidden||see());addEventListener('focus',see);
b.onclick=()=>{if(!Android.pin()){b.dataset.ar='اضغط مطولاً على الشاشة الرئيسية، اختار Widgets، وبعدها مخطط الزيارات';b.dataset.en='Touch and hold your home screen, tap Widgets, then Rep Planner';b.textContent=document.documentElement.lang=='ar'?b.dataset.ar:b.dataset.en}};
document.querySelector('main').after(b);const m=document.querySelector('main');m.style.paddingBottom='16px';b.style.marginBottom='64px'}
// which version is running, and a check for a newer page on GitHub
{const f=document.createElement('div');f.className='w np upd';f.innerHTML='<p class="mut"></p>';document.getElementById('pinW').after(f);
const p=f.firstChild,b=document.getElementById('upC'),ar=()=>document.documentElement.lang=='ar',L=(x,y)=>ar()?x:y;let st='';
const show=()=>{let v={};try{v=JSON.parse(Android.version())}catch{}const w=v.at&&new Date(v.at),d=w&&!isNaN(w)?w.toLocaleString(ar()?'ar-EG-u-nu-latn':'en-GB',{day:'numeric',month:'short',year:'numeric',...String(v.at).length==10?{}:{hour:'numeric',minute:'2-digit'}}):''; // a bare date has no time to show
  p.textContent=L('التطبيق ','App ')+(v.app||'')+(v.page?L('، الصفحة ',', page ')+v.page:'')+(d?L('. تحديث ','. Updated ')+d:'');
  // the button and its answer are in Settings; the strip at the top shows only when a version is ready
  document.getElementById('upN').hidden=!v.ready;document.getElementById('upS').textContent=v.ready?L('في نسخة جديدة جاهزة.','A new version is ready.'):{busy:L('بنشيك…','Checking…'),same:L('عندك آخر نسخة.','You have the latest version.'),fail:L('ما قدرنا نشيك. اتأكد من النت.','Could not check. Is the phone online?'),bad:L('آخر تحديث فيه مشكلة، فرجعنا للنسخة القبله.','The last update did not work, so the version before it is in use.')}[st]||(d?L('آخر تحديث: ','Last updated: ')+d:'');
  b.textContent=v.ready?L('افتحها','Open it'):L('شيك','Check');b.className=v.ready?'p':'';b.onclick=()=>{if(v.ready)return Android.apply();st='busy';show();Android.check()}};
window.repUpd=s=>{st=s;show()};window.repFoot=show;show();
// the app itself looks at most once an hour, so the page also asks: on opening, on coming back to it, and every 10 minutes
let lookAt=0;const look=()=>{if(!document.hidden&&Date.now()-lookAt>12e4){lookAt=Date.now();Android.check()}};
setTimeout(look,4000);setInterval(()=>Date.now()-lookAt>6e5&&look(),6e4);document.addEventListener('visibilitychange',()=>{if(!document.hidden){show();look()}});new MutationObserver(show).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})}
let evL='';window.repEvents=l=>{const j=JSON.stringify(l);if(j!=evL){evL=j;Android.remind(j,l.length>0)}};
window.repBack=()=>{const d=[...document.querySelectorAll('dialog[open]')].pop();if(d){d.close();return 1}if(document.getElementById('today').hidden){document.getElementById('tToday').click();return 1}return 0};
}
