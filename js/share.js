// Turns the report on screen into an A4 PDF, on the device itself: nothing is uploaded.
// The report is laid out off screen, drawn page by page as a picture, and the pictures are placed in a small PDF.
const reportPdf=(()=>{
const W=760,M=11,A4=[210,297],PH=Math.floor(W*(A4[1]-2*M)/(A4[0]-2*M)),SC=2.2; // layout width and page height in px, margin in mm
const data=b=>new Promise((ok,no)=>{const r=new FileReader;r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(b)});
let font=null;
// a picture cannot load fonts by itself, so the Arabic and Latin ones are placed inside it; without them the phone's own font is used
function fonts(){return font??=(async()=>{const l=[...document.querySelectorAll('link[rel=stylesheet]')].find(x=>x.href.includes('fonts.googleapis.com'));if(!l)return'';
  const css=await(await fetch(l.href)).text(),f=(css.match(/@font-face\s*{[^}]*}/g)||[]).filter(x=>!/unicode-range/.test(x)||/U\+0600|U\+0000-00FF/i.test(x));
  return(await Promise.all(f.map(async x=>{const u=x.match(/url\(["']?([^"')]+)/)?.[1];if(!u)return'';const r=await fetch(u);if(!r.ok)return'';return x.replace(/url\([^)]*\)/,'url('+await data(await r.blob())+')')}))).join('')})().catch(()=>{font=null;return''})}
async function pages(el,one){
  const css=(await(await fetch(document.querySelector('link[href$="style.css"]').href)).text()).replace(/@media print/g,'@media not all')
    +`.pp{display:flow-root;width:${W}px;background:#fff;color:#10183a;font:14px/1.5 "IBM Plex Sans Arabic",system-ui,sans-serif}.pp .paper{margin:0;max-width:none}.pp .np{display:none!important}.pp .tw{overflow:visible}.pp .form table,.pp .log{min-width:0;width:100%}.pp .paper table{font-size:13px}.pp .facts{grid-template-columns:repeat(6,1fr)}`;
  const box=document.createElement('div');box.className='pp';box.lang=document.documentElement.lang;box.dir=document.documentElement.dir;box.append(el.cloneNode(true));box.querySelectorAll('.np').forEach(x=>x.remove());
  // measured in a frame of its own with the very same styles and fonts, so page breaks fall where the picture has them
  const face=await fonts(),fr=document.createElement('iframe');fr.style.cssText=`position:fixed;left:-9999px;top:0;width:${W}px;height:800px;border:0;visibility:hidden`;document.body.append(fr);
  const d=fr.contentDocument,st=d.createElement('style');st.textContent=face+css+'html,body{margin:0;overflow:hidden}';d.head.append(st);const m=d.importNode(box,true);d.body.append(m);
  await Promise.all([...d.fonts].map(f=>f.load().catch(()=>{})));m.getBoundingClientRect();await new Promise(r=>setTimeout(r,30));
  const top=m.getBoundingClientRect().top,H=Math.ceil(m.getBoundingClientRect().height)+2,cuts=[...m.querySelectorAll('tr,p,h2,h3,.facts,.sign,.warn')].map(x=>{const r=x.getBoundingClientRect();return{t:r.top-top,b:r.bottom-top,h:/^H/.test(x.tagName)}});fr.remove();
  const xml=new XMLSerializer().serializeToString(box);
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><foreignObject width="${W}" height="${H}"><style xmlns="http://www.w3.org/1999/xhtml">${(face+css).replace(/&/g,'&amp;').replace(/</g,'&lt;')}</style>${xml}</foreignObject></svg>`;
  const img=new Image;img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);await img.decode();await new Promise(r=>setTimeout(r,80)); // the fonts inside need a moment
  // the daily form is one sheet, so a slightly long one is made smaller; anything else breaks between rows
  const k=one&&H<=PH*1.35?Math.min(1,PH/H):1,ph=PH/k,out=[];
  for(let y=0;y<H-2;){let e=Math.min(H,y+ph);if(e<H){const c=cuts.filter(c=>c.b>y+ph*.4&&c.b<=e&&!c.h).map(c=>c.b).filter(b=>!cuts.some(c=>c.t<b-1&&c.b>b+1)).sort((a,b)=>b-a)[0];if(c)e=c+1}
    const v=document.createElement('canvas');v.width=Math.round(W*SC);v.height=Math.round((e-y)*SC);const g=v.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,v.width,v.height);g.drawImage(img,0,-y*SC,W*SC,H*SC);
    out.push({jpg:new Uint8Array(await(await new Promise(r=>v.toBlob(r,'image/jpeg',.9))).arrayBuffer()),w:v.width,h:v.height,mw:(A4[0]-2*M)*k,mh:(e-y)/W*(A4[0]-2*M)*k});y=e}
  return out}
function pdf(ps,title){
  const en=new TextEncoder,parts=[],at=[];let n=0;const put=x=>{const b=typeof x=='string'?en.encode(x):x;parts.push(b);n+=b.length},obj=(i,f)=>{at[i]=n;put(i+' 0 obj\n');f();put('\nendobj\n')},pt=x=>(x*72/25.4).toFixed(2);
  put('%PDF-1.4\n');put(new Uint8Array([37,226,227,207,211,10]));
  obj(1,()=>put('<</Type/Catalog/Pages 2 0 R>>'));obj(2,()=>put(`<</Type/Pages/Count ${ps.length}/Kids[${ps.map((_,i)=>4+i*3+' 0 R').join(' ')}]>>`));
  obj(3,()=>put('<</Title<FEFF'+[...title].map(c=>c.charCodeAt(0).toString(16).padStart(4,'0')).join('')+'>>>'));
  ps.forEach((p,i)=>{const a=4+i*3,c=`q ${pt(p.mw)} 0 0 ${pt(p.mh)} ${pt((A4[0]-p.mw)/2)} ${pt(A4[1]-M-p.mh)} cm /I Do Q`;
    obj(a,()=>put(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${pt(A4[0])} ${pt(A4[1])}]/Resources<</XObject<</I ${a+1} 0 R>>>>/Contents ${a+2} 0 R>>`));
    obj(a+1,()=>{put(`<</Type/XObject/Subtype/Image/Width ${p.w}/Height ${p.h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${p.jpg.length}>>stream\n`);put(p.jpg);put('\nendstream')});
    obj(a+2,()=>put(`<</Length ${c.length}>>stream\n${c}\nendstream`))});
  const x=n,N=4+ps.length*3;put(`xref\n0 ${N}\n0000000000 65535 f \n`+Array.from({length:N-1},(_,i)=>String(at[i+1]).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<</Size ${N}/Root 1 0 R/Info 3 0 R>>\nstartxref\n${x}\n%%EOF`);
  return new Blob(parts,{type:'application/pdf'})}
return async(el,title,one)=>pdf(await pages(el,one),title)})();
// Hands a file or a text to the share menu: the Android app's own, else the browser's. False when there is none.
async function shareOut({name,blob,text}){
  if(window.Android){if(!Android.share)return false;
    const b=blob?await new Promise(r=>{const f=new FileReader;f.onload=()=>r(f.result.split(',')[1]);f.readAsDataURL(blob)}):'';Android.share(name||'',blob?blob.type:'text/plain',b,text||'');return true}
  const d=blob?{files:[new File([blob],name,{type:blob.type})]}:{text};if(!navigator.share||blob&&!navigator.canShare?.(d))return false;
  try{await navigator.share(d)}catch(e){if(e.name!='AbortError')return false}return true}
