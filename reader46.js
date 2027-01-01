'use strict'
const twins46={221:'شاه نومه‌نور',812:'شاه گوندور',240:'شاه دورف‌ها',847:'کارگزار گوندور',757:'همسر گورلیم',878:'دختر تار منلدور'}
const also46={
 1021:'برون‌وین|برونوین|بران‌وین',1022:'تیو',1025:'براهیر کارگزار|باراهیر کارگزار|Barahir of Gondor Steward',1026:'استرید|استرید جنوبی|استریدِ جنوب',1027:'میردانیا|میردانیاى ارگیون|میردانیا آهنگر',1028:'والاندیل سریال|والاندیل نگهبان دریا|Valandil of Numenor',
 0:'بانو گالادریل|بانوی لورین|Artanis|Nerwen|آرتانیس|نرون',1:'الراند|ال‌روند|Elrond Half-elven',2:'گندالف خاکستری|گندالف سفید|گاندالف|میت‌راندیر|اولورین|Gandalf the Grey|Gandalf the White|Mithrandir|Olórin',
 3:'آناتار|اناتار|هالبرند|سایه|سرور تاریکی|Annatar|Halbrand|Mairon|Dark Lord|مایرون',4:'ایسیلدور|ایزیلدور',6:'گیل گالاد|ارینیون|Ereinion',9:'بیلبو|بیلبو بگینز|Bilbo',10:'فرودو|فرودو بگینز|Frodo|Frodo Underhill',12:'سارومان سفید|Saruman the White|Curunír',13:'اسمیگل|اسمیگول|اسمیگُل|سمیگل|Smeagol|Gollum',16:'تورین سپربلوط|تورین دوم|Thorin II',
 21:'آراگورن دوم|آراگُرن|آراگورن ۲|Aragorn II|آراگورن پسر آراتورن|استرایدر|استل|ال‌سار|تله‌کونتار|Telcontar|Estel|Strider|Elessar|Thorongil|King Elessar|آراگورن',22:'آرون|آروِن|Evenstar',24:'سم|سام|سم وایز|سام وایز|سم‌وایز گمجی|Sam|Samwise|Sam Gamgee',25:'مری|Merry|Meriadoc',26:'پیپین|Pippin|Peregrin',43:'تام بامبادیل|یار وین|Iarwain Ben-adar',112:'ملکور|مورگوت|Melkor|Morgoth',903:'الماس|دیاموند|Diamond of Long Cleeve'
}
const names46={}
function indexNames46(){
 for(const i of ids43){
  const a=bios[i][1]
  const fa=data[i][1],en=data[i][2].split(' (')[0]
  const ord=['یکم','دوم','سوم','چهارم','پنجم','ششم','هفتم','هشتم','نهم','دهم','یازدهم','دوازدهم']
  const latin=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII']
  const n=latin.indexOf(en.split(' ').at(-1)),extra=[]
  if(n>=0){
   const stem=fa.replace(new RegExp(' ('+ord[n]+'|اول)$'),'')
   extra.push(stem+' '+ord[n],stem+' '+asFa(n+1),stem+' '+(n+1),en.replace(/ [IVX]+$/,' '+(n+1)))
  }
  names46[i]=[...new Set([...extra,...(Array.isArray(a)?a:[a]),...(also46[i]||'').split('|'),data[i][2].split(' (')[0]].filter(Boolean).map(clean))]
 }
}
function hint46(i){
 const b=bios[i]
 const t=twins46[i]||(i===234?'دوران اول یا دوم · احتمالی':'')||(b?[b[0],eras43(i).map(a=>ageNames[a]).filter(Boolean)[0]].filter(Boolean).join(' · '):data[i][0])
 return '<div class="hint46">'+esc(t)+'</div>'
}
function sync46(){
 const era=$('filter-era'),s=$('filter-status'),wrap=$('applied46')
 if(!era||!s)return
 s.disabled=!era.value||era.value==='unknown'
 if(s.disabled){s.value='';delete refined43.status}
 s.parentElement.title=s.disabled?'اول دوران را انتخاب کنید':''
 if(!wrap)return
 wrap.replaceChildren()
 const list=[...main.querySelectorAll('select[data-field]')].filter(el=>el.value)
 $('refined43').textContent=list.length?num(list.length)+' انتخاب':''
 if($('work')?.value)list.unshift($('work'))
 if(group&&group!=='شخصیت‌ها'){
  const b=document.createElement('button');b.className='chip';b.textContent=group+' ×'
  b.onclick=()=>{group='شخصیت‌ها';filters();show()};wrap.append(b)
 }
 for(const el of list){
  const b=document.createElement('button');b.className='chip';b.textContent=el.selectedOptions[0].textContent+' ×'
  b.setAttribute('aria-label','حذف فیلتر '+el.selectedOptions[0].textContent)
  b.onclick=()=>{el.value='';el.dispatchEvent(new Event('change',{bubbles:true}))};wrap.append(b)
 }
}
const prime46='https://www.primevideo.com/detail/0NGJWN4I3V9O8AY50RRY31MQV4'
const shows46=[
 ['مارنوخ','Marnûkh','هم‌زمان با نبرد الف‌ها و سائورون، خاطره‌ای قدیمی برای گالادریل زنده می‌شود. دورین در خزد‌دوم به پیشواز برادرش می‌رود.',[0,3,36,1018,1020]],
 ['موهبت آدمیان','The Gift of Men','در نومه‌نور آشوب بالا می‌گیرد. الف‌ها باید دربارهٔ مأموریتی پرخطر تصمیم بگیرند و دورف‌ها راه‌های پیش روی خود را می‌سنجند.',[4,39,1018,42]],
 ['آتش پنهان','The Secret Fire','گندالف می‌کوشد رون را از جنگ دور نگه دارد. مارنوخ راه گونداباد را به گالادریل و آروندیر نشان می‌دهد.',[2,1017,43,0,42,1020,5]],
 ['گونداباد','Gundabad','الروند پیام فوری خود را به گیل‌گالاد می‌رساند. دورین ناچار است از جایگاه خود بر تخت دفاع کند.',[1,6,36,37]],
 ['بانوی لورین','The Lady of Lórien','دیداری دوباره برای گالادریل با نزدیک شدن سائورون همراه می‌شود. الروند و گیل‌گالاد به نومه‌نور می‌رسند.',[0,33,3,1,6,2]],
 ['از والینور','From Valinor','درگیری‌ها در نومه‌نور به پیشنهادی غیرمنتظره می‌انجامند. تراین برای رسیدن به خواسته‌اش سخت‌گیرتر می‌شود.',[1018,0,3,232,5]],
 ['اورودروین','Orodruin','در کوه آتش، سائورون برای به پایان رساندن کار حلقهٔ یگانه می‌کوشد.',[3,5,38,232]],
 ['سرنوشت آدمیان','The Doom of Men','در آستانهٔ پیروزی سائورون، سپاه‌های دو جبهه برای تعیین سرنوشت سرزمین میانه گرد می‌آیند.',[3,6,39]]
]
const episode46=n=>'<details class="ep46 sheet"><summary>قسمت '+num(n)+' · '+shows46[n-1][0]+'</summary><img src="img/ep46_'+n+'.webp" loading="lazy" alt="تصویر معرفی قسمت '+num(n)+' در پرایم ویدیو"><bdi>'+shows46[n-1][1]+'</bdi><p>'+shows46[n-1][2]+'</p><div class="flow">'+shows46[n-1][3].map(linkId).join(' ')+'</div>'+ext(prime46,'معرفی قسمت و تصویر · Prime Video')+'</details>'
function enrich46(i,life,roles,tabs){
 history46(i,life)
 if(refs42[i]?.length){
  const jump=document.createElement('button');jump.className='link';jump.textContent='منابع کتابی همین شخصیت ←'
  jump.onclick=()=>tabs.lastElementChild.click();roles.append(jump)
 }
 const eps=episodes47.filter(e=>e.s===2&&e.ids.includes(i))
 if(eps.length)roles.insertAdjacentHTML('beforeend','<details class="sheet"><summary>قسمت‌های مرتبط از فصل سوم · '+num(eps.length)+'</summary>'+eps.map(x=>episode47(x)).join('')+'</details>')
 const select=()=>{
  if(!tabs.isConnected)return
  const sections=[...main.querySelectorAll('.part45')]
  const focus=sections.filter(x=>x.getBoundingClientRect().top<tabs.getBoundingClientRect().bottom+60).length-1
  ;[...tabs.children].forEach((x,j)=>x.setAttribute('aria-current',Math.max(0,focus)===j?'location':'false'))
 }
 const ctrl=new AbortController()
 window.addEventListener('scroll',select,{passive:true,signal:ctrl.signal})
 window.addEventListener('hashchange',()=>ctrl.abort(),{once:true});requestAnimationFrame(select)
}
function finish46(){
 if(page==='time'&&$('chron'))$('chron').setAttribute('aria-label','رویدادها به ترتیب زمان')
 if($('count'))$('count').setAttribute('role','status')
 if(page==='stories'&&!protect()){
  $('results')?.insertAdjacentHTML('afterend',seasons47())
 }
 if(page==='network'&&$('groups43')){
  const sync=()=>{
   const msg=main.querySelector('.root43 + p')
   if(msg)msg.textContent='مرکز برای شناسنامه، اطراف برای ادامهٔ شبکه'
  };sync();$('groups43').addEventListener('click',sync)
 }
 if(page==='network'&&$('groups43')?.children.length>4){
  const b=document.createElement('button');b.className='link';b.id='expand46'
  const sync=()=>{const on=$('groups43').classList.contains('all46');b.textContent=on?'بستن گروه‌ها':'همهٔ گروه‌ها · '+num($('groups43').childElementCount-1);b.setAttribute('aria-expanded',on)}
  b.onclick=()=>{$('groups43').classList.toggle('all46');sync()};$('groups43').after(b);sync()
 }
 if(page==='people'){
  const hint=main.querySelector('h1 + .muted');if(hint)hint.hidden=true;$('q').placeholder='نام، لقب یا املای انگلیسی'
 }
 if(page==='compare'&&$('different45')){
  const m=main.querySelector('.matrix')
  const bands=[...m.querySelectorAll('.band')]
  for(const b of bands.filter(b=>/فیلم|اقتباس|پرتره|سریال|فصل‌ها|کتاب$|لقب|گاه‌شمار|خاستگاه|اشیای|پیوندها|ارباب حلقه‌ها|هابیت|حلقه‌های قدرت/.test(b.innerText)&&!/^خاستگاه|در کتاب/.test(b.innerText)))m.append(b,b.nextElementSibling)
  for(const b of bands.filter(b=>/فیلم|اقتباس|پرتره|سریال|ارباب حلقه‌ها|هابیت|حلقه‌های قدرت/.test(b.innerText)))m.append(b,b.nextElementSibling)
  const bar=document.createElement('div');bar.className='flow compare46'
  const diff=$('different45'),before=diff.onchange
  let group=''
  function apply(){
   before({target:diff})
   for(const b of bands){
    const label=b.textContent
    const cat=label.includes("خانوادگی")?"خانواده و روابط":/فیلم|سریال|پرتره|اقتباس|حلقه‌های|ارباب حلقه‌ها|هابیت/.test(label)?'تصاویر و اقتباس':/در کتاب|پیوندها/.test(label)?'خانواده و روابط':'شناسنامه'
    if(group&&cat!==group)b.hidden=b.nextElementSibling.hidden=true
   }
   for(const b of bar.children)b.setAttribute('aria-pressed',b.value===group)
  }
  for(const name of ['','شناسنامه','خانواده و روابط','تصاویر و اقتباس']){
   const b=document.createElement('button');b.className='chip';b.value=name;b.textContent=name||'همه';b.onclick=()=>{group=name;apply()};bar.append(b)
  }
  main.querySelector('.picks').after(bar);diff.onchange=apply;apply()
 }
 if(page==='atlas'){
  const steps=main.querySelector('.steps'),vp=$('viewport')
  if(steps&&vp&&(innerWidth<940||innerHeight<480)){
   const panel=document.createElement('div');panel.className='trip46'
   const heading=main.querySelector('.tour45');if(heading)panel.append(heading)
   panel.append(steps);vp.after(panel)
  }
 }
 if(page==='item'&&[576,588,606].includes(+atlasRoute.hash.split('/')[1])){
  const i=+atlasRoute.hash.split('/')[1]
  const msg={576:'آردا تمام جهان را در بر می‌گیرد و به یک نقطه روی نقشه محدود نیست.',588:'آلمارن جزیره‌ای در دریاچهٔ بزرگ پیش از دگرگونی آردا بود. نقشه‌های دوران بعد جای دقیق آن را نشان نمی‌دهند.',606:'تول این گائورهوت نام مینِس تیریتِ فینرود روی جزیرهٔ تول سیریون پس از تصرف سائورون است. آن را با شهر گوندور اشتباه نگیرید.'}
  main.querySelector('.entryTitle')?.insertAdjacentHTML('afterend','<p class="note45">'+msg[i]+' <a class="link" href="#atlas">مرور نقشه‌ها ←</a></p>')
 }
}
milestones.push(['۴.۶.۰','ردّ نام‌ها و روایت‌ها','نمای دو ستونه، جست‌وجوی لقب، راهنمای قسمت‌ها، تاریخ و پیوندهای تازه','people'])
function detailPortrait46(k){
 if(!/^face(?:[0-3]|311|314|924|903)$/.test(k))return ''
 return '<button class="chip" data-action="portrait46" data-face="'+k+'" aria-pressed="false">بازآفرینی پرجزئیات با هوش مصنوعی · ۶۲۳ پیکسل</button>'
}
actions.portrait46=b=>{
 const pic=$('inside').querySelector('img'),mode=b.getAttribute('aria-pressed')!=='true',k=b.dataset.face
 if(!pic||!/^face(?:[0-3]|311|314|924|903)$/.test(k))return
 pic.src='img/'+(mode?'portrait46_'+k.slice(4):k)+'.webp'
 download47(mode?'portrait46_'+k.slice(4):k)
 pic.alt=name(k)+(mode?' · بازآفرینی پرجزئیات با هوش مصنوعی':'')
 b.setAttribute('aria-pressed',String(mode));b.textContent=mode?'نمایش پرترهٔ اصلی':'بازآفرینی پرجزئیات با هوش مصنوعی · ۶۲۳ پیکسل'
}
