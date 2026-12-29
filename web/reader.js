let quick,mediaTerms,lastRead=readPref('recent',[])
const validKey=k=>typeof k==='string'&&(/^[iq]\d+$/.test(k)?!!(k[0]==='q'?quotes:data)[k.slice(1)]:/^p[\w-]+$/.test(k)&&Object.hasOwn(photos,k.slice(1)))
function buildIndexes(){
 quick=data.map((d,i)=>clean([...d,aliases[i]||'',essays[i]||'',notes42[i]||'',...(screens42[i]||[]),format42(i),roots43[i]||'',fate43[i]?.join(' ')||'',facts43[i]?.[3]||'',battles[i]?.[2]||''].join(' ')))
 mediaTerms=Object.fromEntries(keys.map(k=>[k,clean([name(k),...(catalogInfo[k]||[]).map(n=>data[n][2]),photos[k][0],photos[k][3],photos[k][4],...(credits43[k]||[]).map(([i,r])=>[actors43[r[0]]?.[0],actors43[r[0]]?.[1],work43(r[1])].join(' ')),k,artist[k]||''].join(' '))]))
 prepareFaces()
 for(let [i,arr] of Object.entries(photoIndex)){
  const single=arr.find(k=>catalogInfo[k].length===1&&verified[k]!=='نمای چند سوژه')
  if(!byId(i).length&&single&&['شخصیت','مکان'].includes(data[i][0]))profileImages[i]=[single]
 }
}
function resumeBox(){
 if(!lastRead.length||!Array.isArray(lastRead))return
 const ids=lastRead.filter(n=>Number.isInteger(n)&&data[n]).slice(0,6)
 document.querySelector('.journeys').insertAdjacentHTML('afterend','<div class="line"><h2>ادامهٔ مطالعه</h2><button class="link" id="forget">پاک کردن</button></div><div class="flow">'+ids.map(linkId).join('')+'</div>')
 $('forget').onclick=()=>{forget43();home()}
}
function archivePrefs(){
 return JSON.stringify({format:'atlas-4',desk43,saved:[...saved],watched:[...watched],recent:lastRead,size:fontScale,protect:spoilers,theme:document.documentElement.dataset.theme,auto:readPref('auto',false)})
}
function restoreAtlas(s){
 try{
 const x=JSON.parse(s)
 if(x.format!=='atlas-4'||![x.saved,x.watched,x.recent].every(Array.isArray)||typeof x.auto!=='boolean'||typeof x.protect!=='boolean'||x.recent.length>12||x.watched.length>stories.length||x.saved.length>5000||!x.saved.every(validKey)||!x.recent.every(i=>Number.isInteger(i)&&data[i])||!x.watched.every(i=>Number.isInteger(i)&&stories[i])||![.9,1,1.16,1.32].includes(x.size)||!['light','dark'].includes(x.theme))throw Error()
 const extra=x.desk43===undefined?{...desk43,history:[...new Set([...x.recent,...desk43.history])].slice(0,300)}:x.desk43
 if(!valid43(extra))throw Error()
 localStorage.setItem('atlas.desk43',JSON.stringify(extra))
 for(const k of ['saved','watched','recent','size','protect','auto'])savePref(k,x[k])
 setMode(x.theme);location.reload()
 }catch{$('feedback').textContent='پرونده معتبر نیست. تنظیمات فعلی تغییر نکرد.'}
}
function readerSettings(){
 $('status').parentElement.insertAdjacentHTML('afterend','<section class="sheet"><h2>پشتیبان شخصی</h2><p>نشان‌ها، پوشه‌ها، یادداشت‌ها، سابقه، تنظیمات خواندن و آثار دیده‌شده ذخیره می‌شوند. بازیابی جای اطلاعات این دستگاه را می‌گیرد.</p><div class="flow"><button class="pill" id="exportData">دریافت JSON</button><button class="pill" id="importData">بازیابی از فایل</button><input type="file" id="backup" accept=".json,application/json" hidden></div><p id="feedback" role="status"></p></section>')
 $('exportData').onclick=()=>{
 let s=archivePrefs();if(window.AtlasFiles)return AtlasFiles.save(s)
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([s],{type:'application/json'}));a.download='atlas-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
 }
 $('importData').onclick=()=>window.AtlasFiles?AtlasFiles.open():$('backup').click()
 $('backup').onchange=async e=>{const f=e.target.files[0];if(f)restoreAtlas(f.size<=16000000?await f.text():'')}
 if(localApp||location.protocol==='file:'||!navigator.serviceWorker)return
 $('status').insertAdjacentHTML('afterend','<button id="download" class="pill">دانلود کامل تصاویر برای آفلاین</button><p id="offlineResult" role="status"></p>')
 $('download').onclick=async()=>{
  const btn=$('download'),report=$('offlineResult')
  btn.disabled=true
  try{
   let reg=await navigator.serviceWorker.ready
   const channel=new MessageChannel()
   channel.port1.onmessage=e=>{let {loaded,total,error}=e.data;report.textContent=error?'دانلود متوقف شد. برای ادامه دوباره بزن.':loaded===total?'نسخهٔ کامل آماده است.':num(loaded)+' از '+num(total);if(error||loaded===total)btn.disabled=false}
   reg.active.postMessage('full',[channel.port2])
  }catch{btn.disabled=false;report.textContent='ذخیره انجام نشد.'}
 }
}
function pageMeta(){
 const [s,t]=location.hash.slice(1).split('/'),[i,j,k]=String(t??'').split(',').map(Number)
 const r=s==='item'&&data[i],c=s==='atlas'&&charts[t===undefined?6:i],trip=c&&trips[j]?.map===i&&trips[j]
 let title=sections[s]?.[0]||'اطلس سرزمین میانه',desc=sections[s]?.[1]||'راهنمای فارسی شخصیت‌ها، نقشه‌ها، خاندان‌ها و تاریخ جهان تالکین'
 if(r){title=r[1]+' ('+r[2]+')';desc=r[0]+' · '+title+' | '+r[4]}
 if(c){title=trip?trip.name+' · '+geoName(trip.steps[k]?.[0]??trip.steps[0][0],i):'نقشهٔ '+c.title;desc=title+' · '+(trip?trip.time+'، '+tripParty[j]:c.note||'مکان‌ها و سفرها در جهان تالکین')}
 if(s==='tree'&&families[i]){title='شجره‌نامهٔ '+families[i][0];desc=title+'، والدین، فرزندان و شاخه‌های خاندان'}
 if(s==='time'&&t!==undefined&&ages[i]){title='خط زمانی '+ages[i][0];desc=title+'، سرگذشت شخصیت‌ها و نبردها'}
 if(s==='stories'&&t!==undefined&&stories[i]){title=stories[i][0];desc=title+' · '+stories[i][2]}
 if(s==='books'&&t!==undefined&&readings[i]){title=readings[i][0];desc=title+' · '+readings[i][1]}
 if(s==='search')title='جست‌وجو'
 document.title=title==='اطلس سرزمین میانه'||s==='home'?'اطلس سرزمین میانه':title+' | اطلس سرزمین میانه'
 document.querySelector('meta[name=description]').content=desc.slice(0,165)
 for(const [field,val] of [['title',document.title],['description',desc.slice(0,165)]]){
  let e=document.querySelector('meta[property="og:'+field+'"]')
  if(!e){e=document.createElement('meta');e.setAttribute('property','og:'+field);document.head.append(e)}
  e.content=val
 }
}
