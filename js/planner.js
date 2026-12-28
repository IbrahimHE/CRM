// Pure planner: dates 'YYYY-MM-DD', docs {id:{cls,site}}, sites {id:{kind,area,city,lat,lng,of,cls}} (of: the place a pharmacy belongs to)
const D0=s=>{const[a,b,c]=s.split('-').map(Number);return Date.UTC(a,b-1,c)/864e5};
const km=(a,b)=>{const r=Math.PI/180,x=(b.lng-a.lng)*r*Math.cos((a.lat+b.lat)/2*r),y=(b.lat-a.lat)*r;return Math.hypot(x,y)*6371};
const hasLoc=s=>s&&typeof s.lat=='number'&&typeof s.lng=='number';
// weekdays a doctor works, 0 = Sunday; none chosen means any day
const works=(d,date)=>!d?.days?.length||d.days.includes((D0(date)+4)%7);
const phNeed=s=>s.cls=='A'?2:1; // pharmacy visits wanted in one plan
function buildPlan({docs,sites,dates,per,pper,rper=0,freq,done={},last={},max=Infinity}){
  const N=dates.length,span=N?D0(dates[N-1])-D0(dates[0])+1:1,staffed=new Set(Object.values(docs).map(d=>d.site)),again=Math.max(7,Math.floor(span*.4)),key=s=>(s.city||'')+'|'+(s.area||''),areas={};
  for(const id in sites){const s=sites[id],k=key(s),a=areas[k]??={k,city:s.city||'',pts:[],docs:[],ph:[]};if(hasLoc(s))a.pts.push(s);// a place's own pharmacy is seen with that place's doctors; the others are stops of their own, class A twice
    const n=phNeed(s)-(done[id]||0);if(s.kind=='pharmacy'&&!(s.of&&sites[s.of]&&staffed.has(s.of))&&n>0)a.ph.push({id,n,o:s.cls?'ABC'.indexOf(s.cls):3,after:done[id]&&last[id]?D0(last[id])+again:0})}
  for(const a of Object.values(areas))a.ph.sort((x,y)=>x.o-y.o);
  for(const a of Object.values(areas))if(a.pts.length)a.mid={lat:a.pts.reduce((t,p)=>t+p.lat,0)/a.pts.length,lng:a.pts.reduce((t,p)=>t+p.lng,0)/a.pts.length};
  const far=(a,b)=>a===b?0:a.city!==b.city?1e4:a.mid&&b.mid?km(a.mid,b.mid):50;
  const rank=(c,k)=>'ABC'.indexOf(c)*100+k; // when there is not enough room: every A visit, then B, then C
  let want=[];
  for(const id in docs){const d=docs[id];if(!sites[d.site])continue;for(let k=(done[id]||0)+1;k<=(freq[d.cls]||0);k++)want.push({id,r:rank(d.cls,k)})}
  const need=want.length,cap=Math.min(N*per,max),cut={A:0,B:0,C:0};
  want.sort((a,b)=>a.r-b.r);for(const w of want.slice(cap))cut[docs[w.id].cls]++;
  const keep={},rem={},ls={...last};for(const w of want.slice(0,cap))rem[w.id]=keep[w.id]=(keep[w.id]||0)+1;
  for(const id in keep)areas[key(sites[docs[id].site])].docs.push(id);
  const refs=Object.keys(sites).filter(id=>sites[id].kind=='referral'),rn={},rl={};for(const id of refs){rn[id]=done[id]||0;rl[id]=last[id]}
  const days={};
  dates.forEach((date,i)=>{
    // even share of what is left over the days left, never above the daily limit
    const t=D0(date),ready=a=>a.ph.filter(x=>x.after<=t).length,score={},q=Math.min(per,Math.ceil(Object.values(rem).reduce((a,b)=>a+b,0)/(N-i)));
    for(const id in rem){if(!rem[id])continue;const gap=N/keep[id],min=Math.max(1,Math.floor(span/keep[id]*.65));
      if(ls[id]&&t-D0(ls[id])<min||!works(docs[id],date))continue;
      const due=(keep[id]-rem[id])*gap;let u=(i+1-due)/gap;if(rem[id]>1&&(rem[id]-1)*min>=D0(dates[N-1])-t-3)u+=3;
      score[id]=.3+Math.max(0,u)+(u>0?{A:2,B:1}[docs[id].cls]||0:0);
      // someone who works few days goes ahead of someone who can be seen any day
      if(docs[id].days?.length){const c=dates.slice(i).filter(x=>works(docs[id],x)).length;score[id]+=Math.min(3,6*rem[id]/c)}} // among doctors due now, A before B before C
    const top=a=>a.docs.filter(d=>d in score).sort((x,y)=>score[y]-score[x]).slice(0,q);
    let best=null,bs=0;for(const a of Object.values(areas)){const s=top(a).reduce((x,d)=>x+score[d],0);if(s>bs){bs=s;best=a}}
    const d=[],p=[];
    if(!best)best=Object.values(areas).filter(ready).sort((a,b)=>ready(b)-ready(a))[0];
    if(best){const near=Object.values(areas).filter(a=>far(best,a)<1e4).sort((a,b)=>far(best,a)-far(best,b));
      for(const a of near)for(const id of top(a))if(d.length<q){d.push(id);rem[id]--;ls[id]=date}
      const used=new Set(d.map(id=>key(sites[docs[id].site])));near.sort((a,b)=>used.has(b.k)-used.has(a.k));
      for(const a of near)while(p.length<pper&&ready(a)){const x=a.ph.splice(a.ph.findIndex(x=>x.after<=t),1)[0];p.push(x.id);if(--x.n)a.ph.push({...x,after:t+again})}}
    // referral clinics: in the day's areas first, then the least visited; a week apart when possible, never under 3 days
    const tired=i=>rl[i]&&t-D0(rl[i])<7?1:0,r=[],here=new Set(d.map(id=>key(sites[docs[id].site])));
    while(r.length<rper){const near=z=>best?here.has(key(z))||key(z)==best.k?0:far(best,areas[key(z)]):0;
      const id=refs.filter(i=>!r.includes(i)&&(!best||near(sites[i])<1e4)&&(!rl[i]||t-D0(rl[i])>=3)).sort((a,b)=>tired(a)-tired(b)||(near(sites[a])>0)-(near(sites[b])>0)||rn[a]-rn[b]||near(sites[a])-near(sites[b]))[0];
      if(!id)break;best??=areas[key(sites[id])];r.push(id);rn[id]++;rl[id]=date}
    days[date]={d,p,r}});
  // leftovers go into days with room in the same city, the same area first, then as far as possible from that doctor's other visits
  const site=id=>sites[docs[id].site],low=(l,id)=>l.filter(i=>docs[i].cls>docs[id].cls).sort((a,b)=>docs[b].cls.localeCompare(docs[a].cls))[0],open=(id,bump)=>{let b=null,bv=-1;const min=Math.max(3,Math.floor(span/keep[id]*.4)),mine=dates.filter(x=>days[x].d.includes(id));if(last[id])mine.push(last[id]);
    for(const x of dates){const l=days[x].d;if(!works(docs[id],x)||(bump?!low(l,id):l.length>=per)||l.includes(id)||(l.length&&(site(l[0]).city||'')!=(site(id).city||'')))continue;
      const g=Math.min(span,...mine.map(m=>Math.abs(D0(x)-D0(m))));if(g<min)continue;
      const v=g+(l.some(i=>key(site(i))==key(site(id)))?1e3:0)-l.length;if(v>bv){bv=v;b=x}}return b};
  const place=()=>{for(const id of Object.keys(rem).sort((a,b)=>docs[a].cls.localeCompare(docs[b].cls)))while(rem[id]){const x=open(id);if(!x)break;days[x].d.push(id);rem[id]--}};
  place();
  // an A (then B) visit still without a day takes the place of a lower class, which then looks for another day
  for(const c of'AB')for(const id in rem)while(docs[id].cls==c&&rem[id]){const x=open(id,true);if(!x)break;const l=days[x].d,o=low(l,id);l[l.indexOf(o)]=id;rem[id]--;rem[o]++}
  place();
  // still without a day: someone on one of that doctor's days who can also be seen on another day moves there
  const apart=(id,x)=>[...dates.filter(z=>days[z].d.includes(id)),...(last[id]?[last[id]]:[])].every(m=>Math.abs(D0(x)-D0(m))>=Math.max(3,Math.floor(span/keep[id]*.4)));
  const swap=id=>{for(const x of dates){const l=days[x].d;if(!l.length||!works(docs[id],x)||l.includes(id)||(site(l[0]).city||'')!=(site(id).city||'')||!apart(id,x))continue;
    for(let k=0;k<l.length;k++){const j=l[k];l[k]=id;const y=open(j);if(y){days[y].d.push(j);rem[id]--;return true}l[k]=j}}return false};
  for(const id of Object.keys(rem).sort((a,b)=>docs[a].cls.localeCompare(docs[b].cls)))while(rem[id]&&swap(id));
  // even out: move a visit from a full day to a light one, only within an area the light day already covers
  const fits=(id,x,y)=>works(docs[id],x)&&!days[x].d.includes(id)&&days[x].d.some(i=>key(site(i))==key(site(id)))&&[...dates.filter(z=>z!=y&&days[z].d.includes(id)),...(last[id]?[last[id]]:[])].every(m=>Math.abs(D0(x)-D0(m))>=Math.max(3,Math.floor(span/keep[id]*.4)));
  for(let n=0,go=true;go&&n<200;n++){go=false;const by=[...dates].sort((a,b)=>days[a].d.length-days[b].d.length);
    out:for(const x of by)for(const y of [...by].reverse()){if(days[y].d.length-days[x].d.length<2)break;
      const id=days[y].d.find(i=>fits(i,x,y));if(id){days[y].d.splice(days[y].d.indexOf(id),1);days[x].d.push(id);go=true;break out}}}
  const left=Object.values(rem).reduce((a,b)=>a+b,0),pleft=Object.values(areas).reduce((t,a)=>t+a.ph.reduce((n,x)=>n+x.n,0),0);
  const rshort=refs.length?dates.filter(x=>days[x].r.length<rper).length:0;
  return{days,need,cap,cut,left,pleft,rshort,lost:Object.keys(rem).filter(i=>rem[i])}
}
