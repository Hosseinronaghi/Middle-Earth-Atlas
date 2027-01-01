'use strict'
function offline44(){
 const status=$('status')
 if(localApp||location.protocol==='file:')return
 if(!navigator.serviceWorker){status.textContent='برای نصب و استفادهٔ آفلاین، نشانی امن HTTPS را در مرورگر سازگار باز کنید.';return}
 const installed=matchMedia('(display-mode: standalone)').matches||navigator.standalone
 status.insertAdjacentHTML('afterend','<div class="offline44">'+(installed?'<b>برنامه در حالت مستقل باز است.</b>':'<details><summary>راهنمای نصب روی دستگاه</summary><p>در کروم یا اج از گزینهٔ نصب در منوی مرورگر استفاده کنید. در آیفون و آیپد، در Safari گزینهٔ اشتراک‌گذاری و سپس «افزودن به صفحهٔ اصلی» را بزنید. در سافاری مک از منوی File گزینهٔ Add to Dock را انتخاب کنید.</p></details>')+'<p class="muted">در بار نخست، متن و رابط ذخیره می‌شود. عکس‌ها هنگام بازدید ذخیره می‌شوند. برای سفر و مطالعه بدون اینترنت، یکی از بسته‌های زیر را بگیرید. حجم‌ها بر پایهٔ فایل‌های بازمانده‌اند.</p><div class="flow"><button id="basic44" class="pill" disabled>بستهٔ سبک</button><button id="faces47" class="pill" disabled>چهره‌ها</button><button id="hd48" class="pill" disabled>نسخه‌های بزرگ</button><button id="download" class="pill" disabled>تمام عکس‌ها</button><button id="pause44" class="chip" hidden>توقف</button><button id="update44" class="link">بررسی نسخهٔ تازه</button></div><progress id="progress44" hidden></progress><p id="offlineResult" role="status"></p></div>')
 const faces=$('faces47'),small=$('basic44'),full=$('download'),stop=$('pause44'),result=$('offlineResult'),bar=$('progress44'),update=$('update44')
 const hd=$('hd48')
 const size=b=>(b/1e6).toLocaleString('fa-IR',{maximumFractionDigits:1})+' مگابایت'
 navigator.serviceWorker.ready.then(reg=>{
  const request=(type,fn)=>{const c=new MessageChannel();c.port1.onmessage=e=>fn(e.data);reg.active.postMessage(type,[c.port2])}
  const purge=document.createElement('button');purge.className='chip';purge.textContent='آزاد کردن فضای تصاویر';full.after(purge)
  purge.onclick=()=>{
   if(!confirm('تصاویر دانلودشده پاک شوند؟ متن و تصاویر اصلی صفحهٔ نخست، یادداشت‌ها و نشان‌ها می‌مانند. برای دریافت دوبارهٔ عکس‌ها اینترنت لازم است.'))return
   purge.disabled=true
   request('purge46',r=>{purge.disabled=false;result.textContent=r.done?'تصاویر اضافی پاک شدند.':r.busy?'ابتدا دریافت تصاویر را متوقف کنید.':'پاک‌سازی انجام نشد.';refresh()})
  }
  const refresh=()=>request('sizes',({stats})=>{
    if(!stats)return
    if(stats[4]){const n=stats[4][1];hd.disabled=!n;hd.textContent='تصاویر بزرگ و پوسترها · '+(n?size(n):'آماده ✓')}
    if(stats[3]){const n=stats[3][1];faces.disabled=!n;faces.textContent='پرتره‌ها و قاب‌های منتخب · '+(n?size(n):'آماده ✓')}
    purge.disabled=stats[2][0]-stats[2][1]<=stats[0][0]
    status.textContent=(stats[2][1]?'متن آماده · تصاویر ناقص · '+size(stats[2][1])+' باقی مانده · ':'آفلاین کامل · ')+size(stats[0][0])+' · کل اطلس '+size(stats[2][0])
    ;[small,full].forEach((b,i)=>{
     const pending=stats[i+1][1];b.disabled=!pending;b.textContent=(i?'همهٔ تصاویر':'بندانگشتی‌ها')+' · '+(pending?size(pending):'آماده ✓')
    })
  })
  refresh()
  function run(type){
   hd.disabled=faces.disabled=small.disabled=full.disabled=true;stop.hidden=false;bar.hidden=false;bar.value=0
   result.textContent='در حال بررسی فایل‌های موجود…'
   request(type,d=>{
    if(d.size){bar.max=d.size;bar.value=d.progress}
    if(!d.error&&!d.stopped&&!d.busy&&!d.done){
     result.textContent=num(d.loaded)+' از '+num(d.total)+' فایل · '+num(Math.floor(d.progress/d.size*100))+'٪';return
    }
    result.textContent=d.error?'اتصال یا فضای دستگاه را بررسی کنید. با انتخاب دوباره، دانلود ادامه پیدا می‌کند.':d.stopped?'دانلود متوقف شد. برای ادامه همان بسته را انتخاب کنید.':d.busy?'دانلود دیگری در جریان است.':type==='large'?'تصاویر بزرگ و پوسترها آماده‌اند.':type==='full'?'نسخهٔ کامل برای استفادهٔ آفلاین آماده است.':type==='portraits'?'بستهٔ چهره‌ها آماده است.':'بستهٔ سبک آماده است.'
    stop.hidden=true;refresh()
   })
  }
  hd.onclick=()=>run('large');faces.onclick=()=>run('portraits');small.onclick=()=>run('base');full.onclick=()=>run('full');stop.onclick=()=>reg.active.postMessage('pause')
  update.onclick=async()=>{
   try{result.textContent='در حال بررسی…';await reg.update();result.textContent=reg.installing?'نسخهٔ تازه در حال ذخیره است.':'بررسی انجام شد. برای دیدن آخرین تغییرها صفحه را دوباره باز کنید.'}
   catch{result.textContent='ارتباط با میزبان برقرار نشد.'}
  }
 }).catch(()=>{status.textContent='ذخیرهٔ آفلاین انجام نشد. دوباره با اینترنت امتحان کنید.'})
}
if(!localApp&&typeof navigator.serviceWorker!=='undefined'){
 let controlled=!!navigator.serviceWorker.controller
 let checked=Date.now()
 const refresh422=()=>{
  if(document.hidden||!navigator.onLine||Date.now()-checked<120000)return
  checked=Date.now()
  navigator.serviceWorker.getRegistration().then(reg=>reg&&reg.update()).catch(()=>{})
 }
 document.addEventListener('visibilitychange',refresh422)
 window.addEventListener('online',()=>{checked=0;refresh422()})
 window.addEventListener('focus',refresh422)
 navigator.serviceWorker.addEventListener('controllerchange',()=>{
  if(controlled&&!$('updateBanner44')){
   if(page==='home'&&!document.hidden&&navigator.onLine&&!document.querySelector('dialog[open],textarea,[contenteditable=true],input:focus')&&!$('q')?.value&&scrollY<30){
    try{
     if(!sessionStorage.getItem('autoRefresh422')){
      sessionStorage.setItem('autoRefresh422','1')
      location.reload()
      return
     }
    }catch(err){}
   }
   document.body.insertAdjacentHTML('beforeend','<button id="updateBanner44" class="pill">نسخهٔ تازه آماده است · بازخوانی</button>')
   $('updateBanner44').onclick=()=>location.reload()
  }
  controlled=true
 })
}
document.addEventListener('keydown',e=>{
 if(box.open||e.ctrlKey||e.metaKey||e.altKey||e.target.closest('textarea,input,select,[contenteditable]'))return
 if(e.key==='/'){e.preventDefault();const q=$('q')||$('when')||$('actorQuery');if(q)q.focus();else atlasRoute.hash='search'}
 if(e.key==='Escape')closeMenu()
 if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)||page==='atlas'||innerWidth<800||e.target.closest('input,select,video'))return
 const all=[...document.querySelectorAll('a[href],button:not(:disabled),summary,input:not([hidden]),select')].filter(a=>a.offsetWidth&&a.offsetHeight&&getComputedStyle(a).visibility!=='hidden'&&!a.closest('dialog:not([open])'))
 const o=document.activeElement
 if(!all.includes(o)){all.find(a=>a.closest('main'))?.focus();return}
 const r=o.getBoundingClientRect(),vert=/Up|Down/.test(e.key),sign=/Right|Down/.test(e.key)?1:-1
 let best=Infinity,next
 for(const a of all){
  if(a===o)continue
  const t=a.getBoundingClientRect(),x=t.left-r.left+(t.width-r.width)/2,y=t.top-r.top+(t.height-r.height)/2
  const d=sign*(vert?y:x),off=Math.abs(vert?x:y),score=d+off*2.4
  if(d>8&&score<best){best=score;next=a}
 }
 if(next){e.preventDefault();next.focus()}
})
