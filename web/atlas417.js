'use strict'
// Stable section IDs let us extend a narrative without moving existing bookmarks.
function edit417(){
 milestones.push(['۴.۱۷.۰','مدخل‌های پیوسته و دریافت اطلس','۷۳ سرگذشت، واژه‌نامهٔ ۳۰ فصل و شرح ۶۱ نبرد','downloads'])
 Object.assign(books413,{'نق':'شکل‌گیری سرزمین میانه، آمبارکانتا و نقشه‌های پیوست','د۴.۴':'دو برج، کتاب ۴، فصل ۴، خوراک خرگوش با سبزی'})
 Object.assign(places415,places417)
 for(const [id,panel] of Object.entries(newFields417)){
  fields416[id]=panel
  const note=eventNotes415[id]
  note[1]=unique415(note[1].concat(panel[0].flatMap(t=>t[1].map(m=>m[0]).filter(i=>i!=null))))
  note[2]=panel.slice(1,4).join(' ')
 }
 for(const [id,[g,ids,w,parts]] of Object.entries(persons417)){
  const k='l'+id
  tales413[k]={g,ids,parts,anchors:parts.map((p,n)=>k+'-417-'+n),origins:[],coreCount:parts.length,
    title:parts[0][1]+' · '+parts[parts.length-2][1],name:data[id][1],en:data[id][2],other:'',readAlong:['w'+w]}
  ids415(tales413['w'+w],[+id])
 }
 for(const [k,a] of Object.entries(tales413)){
  const id=k.slice(1)
  a.before417=a.anchors.slice()
  if(k.startsWith('w')){
   const [term,definition,note]=world417[id-1]
   a.term417=[term,definition,k]
   // Keep the 4.16 comparison as a separate reading note.
   a.parts.push([2,...note.slice(1)]);a.anchors.push(k+'-417-reading')
   continue
  }
  if(!extra417[id])continue
  const insert=(at,p,tag)=>{
   a.parts.splice(at,0,p);a.anchors.splice(at,0,k+'-417-'+tag)
   if(a.origins.length)a.origins.splice(at,0,null)
   a.coreCount++
  }
  for(const [at,p] of extra417[id].slice().reverse())insert(at,p,p[1])
  if(ask417[id])insert(a.coreCount,ask417[id],'question')
 }
 const fronts={
  doriath:'صنعتگران درگیر در تالار و سپاهی که بعدتر از نوگرود آمد دو گروه‌اند. برای فرماندهٔ سپاه دوم نامی در گزارش سیلماریلیون نیامده است.',
  corsairs:'سپاه شاهان جنوب، بازماندگان نومه‌نوری و شورشیان گوندور در دوره‌های متفاوت از اومبار استفاده کردند. نسبت دادن همهٔ یورش‌ها به یک خاندان درست نیست.',
  wagons:'در گزارش کیریون و ائورل، نام فرماندهان گوندور ثبت شده ولی برای همهٔ ستون‌های ارابه‌رانان فرماندهٔ فردی معرفی نشده است.',
  ithil:'از محاصرهٔ دوساله و سقوط شهر خبر داریم، اما سالنامهٔ دوران سوم نام فرماندهٔ پادگان را ذکر نمی‌کند.',
  celebrant:'بالکوت از شرق گذشتند و اورک‌ها از سوی کوه رسیدند. نام فرماندهٔ مشترکی برای دو نیروی مهاجم ثبت نشده است.',
  gladden:'در گزارش دشت‌های گلادن، انگیزهٔ اورک‌ها و احتمال ارتباطشان با فرمان‌های قدیمی سائورون بررسی می‌شود. از فرماندهٔ محلی نامی نداریم.',
  'early-gondor':'خلاصهٔ سالنامه‌ها چند نسل و دو جبهه را در بر می‌گیرد. شاهان گوندور با یک سپاه ثابت روبه‌رو نبودند.',
  greenfields:'فرماندهٔ گابلین‌های کوه گرام گلفیمبول نام داشت. هابیت در فصل نخست سرگذشت او را در قالب خاطره‌ای طنزآمیز نقل می‌کند.',
  poros:'سالنامه از یورش هاراد و مرگ دو شاهزادهٔ روهان یاد می‌کند و نام فرماندهٔ سپاه مهاجم را نمی‌آورد.',
  orcs:'کتاب مزربول خبر آخرین مدافعان را حفظ کرده است. گزارش از صدای طبل و نزدیک شدن دشمن می‌گوید و نام فرماندهٔ مهاجمان را نمی‌دهد.',
  'sarn-ford':'تکاوران هنگام تعقیب حلقه در چند محل خدمت می‌کردند. آراگورن هنگام حمله به گدار در آنجا نبود و فرماندهٔ حاضر به نام معرفی نشده است.'}
 for(const [k,t]of Object.entries(fronts))campaigns415[k].push(['آنچه از فرماندهان می‌دانیم',t])
}
function calendar417(){
 const days=new Map()
 // The old captions covered several dates. Label the dated moment explicitly.
 times44[882].n='گندالف پس از نبرد بر فراز زیراک‌زیگیل به زندگی بازگشت. دیدار او با آراگورن، لگولاس و گیملی در فانگورن در اول مارس رخ داد.'
 times44[1106].n='یاران در راه گذرگاه شاخ سرخ با برف روبه‌رو شدند. ناکامی در این گذر آنان را در روزهای بعد به سوی دروازهٔ غربی موریا کشاند.'
 times44[783].n='نخستین حمله به لورین از دول گولدور. دو حملهٔ دیگر در ۱۵ و ۲۲ مارس رخ داد.'
 times44[787].n='آغاز گردهمایی انت‌ها در درن‌دینگل'
 times44[1114].n='آغاز نبرد شبانه در هورنبرگ. دفاع روهیریم تا سپیده‌دم چهارم مارس ادامه یافت.'
 for(const [j,e]of times44.entries()){
  if(j in merged47||e.date416.accuracy!=='روز مشخص')continue
  const {day,month,year}=e.date416.start
  if(!day||!month||!year)continue
  if(/^[۰-۹0-9]+$/.test(e.y))e.y=asFa(day)+' '+months416[month-1]+' '+asFa(year)
  const key=[e.a,year,month,day].join('/')
  if(!days.has(key))days.set(key,[])
  days.get(key).push(j)
  e.same417=days.get(key)
 }
 // Explicitly identified accounts only. Shared dates do not imply shared events.
 for(const [child,root]of [[799,771],[1037,771]]){
  const e=times44[child],parent=times44[root]
  if(!e.same417?.includes(root))continue
  e.parent416=root;parent.related416=unique415([...(parent.related416||[]),child])
 }
}
function parallel417(e){
 const other=(e.same417||[]).filter(n=>times44[n]!==e&&n!==e.parent416&&!e.related416?.includes(n)&&!e.links416?.includes(n))
 if(!other.length)return ''
 return '<details class="also417"><summary>همین روز در آردا · '+num(other.length)+' روایت دیگر</summary>'+other.map(n=>{
  const v=times44[n],place=v.ids.find(i=>data[i]?.[0]==='مکان')
  return '<a href="#time/e'+n+'"><small>'+esc(place==null?v.cat:data[place][1])+'</small>'+esc(v.n)+' ←</a>'
 }).join('')+'</details>'
}
const repository417='https://github.com/Hosseinronaghi/Middle-Earth-Atlas'
const embedded417={v:'4.23',date:'2027-01-01',sizes:[283,289]}
let latest417=embedded417,loading417=false
function linkSet417({v,date,sizes}){
 const tag='v'+v+'.0',url=repository417+'/releases/download/'+tag+'/Middle-Earth-Atlas-'+v
 const files=[['-Full.apk','اندروید کامل','APK'],['-Web.zip','زیپ کامل وب','ZIP']]
 const link=(href,text)=>'<a href="'+href+'">'+text+'</a>'
 return '<div class="edition417">نسخهٔ '+asFa(v)+'　·　<bdi dir="ltr">'+asFa(date)+'</bdi></div><div class="files417">'+files.map(([suffix,name,ext],i)=>link(url+suffix,ico('downloads',20)+'<span>'+name+'<small><bdi>'+ext+'</bdi> · '+num(sizes[i])+' مگابایت</small></span>')).join('')+'</div><div class="extras417">'+link(repository417+'/tree/'+tag,'سورس کامل')+link(repository417+'/releases/tag/'+tag,'تغییرات نسخه')+link(repository417+'/releases/download/'+tag+'/SHA256SUMS','<bdi>SHA256</bdi>')+'</div>'
}
function downloads417(full=false){
 const h=full?'h1':'h2'
 const install=localApp?'<a class="chip" href="https://durin.ir/">باز کردن سایت</a>':'<button type="button" class="chip" id="install417">نصب نسخهٔ وب</button>'
 return '<section class="sheet delivery417"><div class="line"><'+h+'>دریافت اطلس</'+h+'>'+install+'</div><div id="release417">'+linkSet417(latest417)+'</div><p id="offline417" role="status"></p><details id="setup417" '+(full?'open':'')+'><summary>راهنمای نصب و بارگذاری</summary><p><b>اندروید</b>　فایل APK را مستقیماً روی دستگاه باز کنید. برای ارتقا از ۴.۱۷ نیازی به حذف برنامه نیست. پیش از هرگونه حذف، از بخش تنظیمات نسخهٔ پشتیبان بگیرید.</p><p><b>نصب وب</b>　در مرورگر اندروید یا رایانه، از منوی مرورگر «نصب برنامه» را بزنید. در سافاری آیفون، اشتراک‌گذاری و سپس «افزودن به صفحهٔ اصلی» را انتخاب کنید. برای دریافت همهٔ داده‌های آفلاین به '+a411('settings','تنظیمات','link')+' بروید.</p><p><b>هاست</b>　زیپ وب را استخراج کنید و همهٔ فایل‌ها و پوشه‌ها را در کنار <bdi>index.html</bdi> نگه دارید. برای نصب و استفادهٔ آفلاین به HTTPS نیاز دارید.</p></details></section>'
}
function offline417(){
 const s=$('offline417');if(s)s.textContent=navigator.onLine?'':'برای دریافت فایل‌ها به اینترنت وصل شوید.'
}
function bind417(){
 offline417()
 const button=$('install417')
 if(button)button.onclick=async()=>{
  if(installPrompt){const prompt=installPrompt;installPrompt=null;try{await prompt.prompt();if((await prompt.userChoice)?.outcome==='accepted')return}catch{}}
  const el=$('setup417');if(el){el.open=true;el.querySelector('summary').focus();el.scrollIntoView({block:'center'})}
 }
 if(page==='home'||localApp||!navigator.onLine||loading417||location.protocol==='file:')return
 loading417=true
 // Only adopt releases with matching full Android and hosting artifacts.
 fetch('https://api.github.com/repos/Hosseinronaghi/Middle-Earth-Atlas/releases/latest',{credentials:'omit',referrerPolicy:'no-referrer'}).then(r=>r.ok?r.json():null).then(r=>{
  if(!r||r.prerelease||r.draft)return
  const v=/^v(\d+\.\d+)\.0$/.exec(r.tag_name)?.[1]
  if(!v||v.split('.').map(Number).reduce((a,b)=>a*10000+b)<40023||!/^\d{4}-\d\d-\d\dT/.test(r.published_at))return
  const files=['Full.apk','Web.zip'].map(end=>r.assets.find(a=>a.name==='Middle-Earth-Atlas-'+v+'-'+end&&a.state==='uploaded'&&a.size>0))
  if(files.some(x=>!x))return
  latest417={v,date:r.published_at.slice(0,10),sizes:files.map(x=>Math.round(x.size/1e6))}
  if($('release417')&&!$('release417').contains(document.activeElement))$('release417').innerHTML=linkSet417(latest417)
 }).catch(()=>{loading417=false})
}
window.addEventListener('offline',offline417)
window.addEventListener('online',()=>{if($('release417')){loading417=false;bind417()}})
function tools417(){
 const root=main.querySelector('.tr-read'),bar=root?.querySelector('.bar414')
 if(!bar)return
 const group=document.createElement('div')
 group.id='display417';group.hidden=true
 const toggle=document.createElement('button')
 toggle.textContent='تنظیمات خواندن';toggle.type='button';toggle.setAttribute('aria-controls',group.id)
 const open=value=>{group.hidden=!value;toggle.setAttribute('aria-expanded',String(value))}
 toggle.onclick=()=>open(group.hidden)
 bar.addEventListener('keydown',e=>{if(e.key==='Escape'&&!group.hidden){open(false);toggle.focus()}})
 for(const id of ['smaller414','larger414','gap414'])group.append($(id))
 bar.append(toggle,group);open(false)
 bar.before($('resume414'))
 if(page==='item'){
  const id=atlasRoute.hash.split('/')[1],a=tales413['l'+id]
  if(!a)return
  const words=a.parts.slice(0,a.coreCount).reduce((s,p)=>s+(p[0]===0?p[2].trim().split(/\s+/).length:0),0)
  root.querySelector('.stats415')?.remove()
  root.querySelector('.tr-sub')?.insertAdjacentHTML('afterend','<small class="stats415">متن اصلی · '+num(words)+' واژه · حدود '+num(Math.ceil(words/180))+' دقیقه مطالعه</small>')
 }
}
function suggest417(){
 const q=clean($('q')?.value||'')
 if(!['people','places','search'].includes(page)||!q||q.length<3||q.length>30||!$('results')?.querySelector('.empty'))return
 const pool=page==='places'?placeIds44:page==='people'?ids43:ids43.concat(placeIds44)
 const distance=t=>{
  const r=Array.from({length:q.length+1},(_,i)=>i)
  for(const c of t){let p=r[0]++;for(let j=1;j<r.length;j++){let v=r[j];r[j]=Math.min(p+Number(c!==q[j-1]),v+1,r[j-1]+1);p=v}}
  return r[q.length]
 }
 const close=pool.map(i=>[i,clean(data[i][1])]).filter(z=>Math.abs(z[1].length-q.length)<3).map(([i,n])=>[i,distance(n)]).filter(x=>x[1]<=(q.length>6?2:1)).sort((a,b)=>a[1]-b[1]).slice(0,4)
 if(close.length)$('results').insertAdjacentHTML('beforeend',flow411(close.map(([i])=>linkId(i)).join(''),'نام‌های نزدیک در اطلس'))
}
function finish417(){
 if(page==='home'){
  main.querySelector('.journeys')?.insertAdjacentHTML('afterend',downloads417())
 }
 if($('release417'))bind417()
 if(protect())return
 if(page==='item'){
  const i=+atlasRoute.hash.split('/')[1]
  if(data[i]?.[0]==='شخصیت'&&bios[i]&&!bios[i].slice(4,6).some(Boolean)){
   const note=bios[i][0]==='آینور'?'برای آینور، آغاز هستی و زمان ورود به آردا با تولد جسمانی تفاوت دارد.':(forItem44.get(i)||[]).every(n=>times44[n].a===5)?'این شناسنامه بر پایهٔ اقتباس است. سال نمایش اثر، تاریخ تولد شخصیت نیست.':'برای تولد و مرگ در این شناسنامه تاریخ مستقلی ثبت نشده است.'
   main.querySelector('.dates44,.quick416,.part45')?.insertAdjacentHTML('beforeend','<small class="note417">'+note+'</small>')
  }
  const quick=main.querySelector('.quick416')
  if(quick){
   const tray=document.createElement('div');tray.className='tray417'
   for(const el of quick.querySelectorAll('.related416,.tools416'))tray.append(el)
   if(tray.children.length)quick.after(tray)
   if(!quick.querySelector(':scope > :not(summary)'))quick.remove()
  }
 }
 if(page==='time'){
  const n=/^#time\/e(\d+)$/.exec(atlasRoute.hash)?.[1]
  if(times44[n])main.querySelector('#chron article')?.insertAdjacentHTML('beforeend',parallel417(times44[n]))
 }
 tools417()
}
features.downloads=['دریافت اطلس','اندروید کامل، زیپ وب و سورس','M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',()=>{main.innerHTML='<div class="center">'+downloads417(true)+'</div>'}]
