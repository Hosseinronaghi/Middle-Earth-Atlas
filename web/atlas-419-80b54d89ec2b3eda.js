;'use strict'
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
    const cat=/فیلم|سریال|پرتره|اقتباس|حلقه‌های|ارباب حلقه‌ها|هابیت/.test(label)?'تصاویر و اقتباس':/در کتاب|پیوندها/.test(label)?'خانواده و روابط':'شناسنامه'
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
 if(page==='item'&&[576,588,606].includes(+location.hash.split('/')[1])){
  const i=+location.hash.split('/')[1]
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

;'use strict'
// Retain old fragment identifiers even after combining two descriptions of one event.
const merged47={881:784,885:794}
for(const [from,to]of Object.entries(merged47)){
 const orig=times44[from],dest=times44[to]
 dest.ids=[...new Set([...dest.ids,...orig.ids])]
 dest.cat=orig.cat;dest.source=orig.source;dest.n=orig.n
}
Object.assign(times44[793],{source:'F5',day46:320,y:'۲۰ مارس ۳۰۱۹'})
Object.assign(times44[796],{source:'F6',day46:810,y:'۱۰ اوت ۳۰۱۹'})
for(const [i,others]of [[1021,[42,1022,1024]],[1022,[42,4,40,1024]],[1023,[39,1014,5]],[1024,[40,3]]]){
 for(const j of others)edge43(i,j,'در اقتباس')
 edge43(i,i===1023?48:45,'قلمرو','چهره‌های مرتبط')
}
for(const i of [1021,1022,1023,1024]){
 addTime44(5,'حلقه‌های قدرت',notes42[i],[i,...adaptKin42[i]?.map(x=>x[0])||[]],'اقتباس','',6)
}
function record47(a,y,ids,source,text,day=0){
 addTime44(a,y?asFa(y):'بدون سال قطعی',text,ids,y?'روایت':'زندگی و تبار',source,y)
 if(day)times44.at(-1).day46=day
}
const chronicle47=[
 [3,2290,[1025,846],'HE','باراهیر در خاندان هادور زاده شد.'],
 [3,2412,[1025,845],'RE','با درگذشت باراهیر، دیور عصای سفید کارگزاران را به دست گرفت.'],
 [3,109,[165,1],'Y','الروند و کلبریان، دختر گالادریل و کله‌بورن، ازدواج کردند.'],
 [3,130,[165,1,371,372],'Y','الادان و الروهیر، پسران دوقلوی کلبریان و الروند، به دنیا آمدند.'],
 [3,241,[165,1,22],'Y','آرون، دختر کلبریان و الروند، در ریوندل زاده شد.'],
 [3,2509,[165,371,372,1],'Y','اورک‌ها کلبریان را در راه لورین اسیر کردند. پسرانش او را رهانیدند و الروند زخم زهرآگینش را درمان کرد.'],
 [3,2510,[165,1],'Y','کلبریان پس از آن رنج، سرزمین میانه را ترک کرد و به غرب رفت.'],
 [1,316,[142],'S16','آرِدل از گوندولین خارج شد. او در جست‌وجوی پسران فئانور راه شرق را در پیش گرفت.'],
 [1,320,[142,159,150],'S16','در نان الموت، مایگلین فرزند آرِدل و ائول به دنیا آمد.'],
 [1,400,[142,159,150],'S16','آرِدل با مایگلین به گوندولین بازگشت. هنگام دفاع از پسرش با زوبین زهرآلود ائول زخمی شد.'],
 [1,466,[161,116],'S19','مابلونگ در شکار کارخاروت همراه برن بود و سیلماریل را از شکم گرگ بیرون آورد.'],
 [1,472,[161],'S20','مابلونگ و بلگ با اجازهٔ تینگول در نبرد اشک‌های بی‌شمار شرکت کردند.'],
 [1,499,[161,119,195],'S21','خبر مابلونگ دربارهٔ نیه‌نور، گفتهٔ براندیر را برای تورین تأیید کرد.'],
 [1,484,[163,164,119],'S21','سائروس پس از درگیری با تورین در گریز جان باخت. نلاس دربارهٔ حملهٔ نخست او شهادت داد.'],
 [1,469,[183,119],'S21','بیماری از شمال به دورلومین رسید. تورین جان به در برد، اما خواهر کوچکش لالایت از دنیا رفت.'],
 [1,0,[187,728],'S17','خاندان ماراخ از کوهستان آبی گذشت و در نزدیکی مردم بئور ساکن شد. شاخهٔ ایملاخ از این خاندان بود.'],
 [1,0,[189,713],'W','پیوند هارت با گالدور و ازدواج برادرش با گلوردل، دو خاندان هالت و هادور را به هم رساند.'],
 [1,0,[190,191,192],'S17','هالداد در دفاع از مردمش در تارگلیون کشته شد. هالدار در تلاش برای پس گرفتن پیکر او افتاد و هالت فرماندهی را بر عهده گرفت.'],
 [1,0,[190],'S17','هالت پیشنهاد کارانتیر را نپذیرفت و مردمش را به سوی غرب و سرانجام به برتیل برد.'],
 [1,495,[194,195],'S21','هاندیر در رویارویی با اورک‌ها کشته شد و پسرش براندیر رهبری مردم برتیل را به دست گرفت.'],
 [1,0,[197,701],'W','آندرت در جوانی در خانهٔ بلمیر با آدانل آشنا شد و سنت‌های خاندان ماراخ را از او آموخت.'],
 [1,0,[198,697,175],'W','پس از آنکه بئور با فینرود رفت، باران رهبری خاندان را بر عهده گرفت. شاخهٔ بورون از او ادامه یافت.'],
 [1,0,[199,197,704],'W','برگور، آندرت و بریل فرزندان بورومیر از خاندان بئور بودند. این تبار با خاندان فرمانروای گوندور تفاوت دارد.'],
 [1,0,[199,708,709,707,717],'W','گیلون و بریگیل از دختران برگور بودند. بریگیل با آراخون پیوند بست و بلدیس از این شاخه بود.'],
 [1,0,[703],'S17','برگ با ادامهٔ نبرد در شمال مخالفت کرد و گروهی از مردم بئور را به جنوب برد.'],
 [1,0,[712,186,714],'W','تبار ماگور از راه هاتول به هادور رسید. هادور و گیلدیس والدین گلوردل، گالدور و گوندور بودند.'],
 [1,0,[722,200],'W','بلت از شاخهٔ برگولاس بود. نسب ارندیس از راه او به خاندان بئور می‌رسید.'],
 [1,0,[760,759,119],'S21','برودا خانه و زمین خاندان هورین را تصاحب کرد. آئرین پنهانی به مورون یاری می‌رساند. تورین پس از بازگشت، برودا را کشت.'],
 [2,0,[206,231],'EL','با آنکه سیلمارین از برادرش بزرگ‌تر بود، قانون آن زمان تاج را به پسر می‌داد. پسر او والاندیل نخستین فرمانروای آندونیه شد.'],
 [2,0,[226,227,229],'AK','اختلاف گیمیلزور و اینزیلبت در میان فرزندانشان نیز ادامه یافت. گیمیلخاد با سیاست‌های برادر بزرگ‌ترش مخالفت کرد.'],
 [2,0,[872,211,880],'AL','آنکالیمه با هالاکار ازدواج کرد. تولد آناریون راه جانشینی سورونتو، خواهرزادهٔ آلداریون، را بست.'],
 [2,0,[879,869,207],'AL','آلمیل دختر منلدور و آلماریان بود. دو فرزند دیگر این خاندان آلداریون و آیلی‌نل بودند.'],
 [3,2590,[247],'DW','پس از حملهٔ اژدهایان به کوهستان خاکستری، گرور گروهی از دورف‌ها را به تپه‌های آهن برد.'],
 [3,2941,[250,263,264,16],'DW','فیلی و کیلی، پسران دیس، در نبرد پنج سپاه در دفاع از دایی‌شان تورین کشته شدند.'],
 [1,0,[258,260,119],'S21','میم در ازای جان خود پناهگاه آمون رود را به تورین نشان داد. ایبون پسر او نیز در آنجا بود.'],
 [3,2941,[277,278,16],'H15','رواک، پسر کارک، خبر مرگ اسماگ را به تورین رساند و کلاغ‌ها را برای رساندن پیام فرستاد.'],
 [3,2890,[287,288,9],'GT','بیلبو، تنها فرزند بونگو بگینز و بلادونا توک، به دنیا آمد.'],
 [3,2980,[289,290,10],'A1','دروگو و پریمولا هنگام قایق‌سواری در برندی‌واین غرق شدند و فرودو یتیم شد.'],
 [3,0,[294],'GT','بالْبو و بریلّا بافین در ابتدای تبارنامهٔ بگینزها جای دارند. شاخه‌های بیلبو و فرودو هر دو به آنان می‌رسند.'],
 [3,3019,[300,12],'F8','لوتو با خرید زمین و آسیاب در شایر قدرت گرفت، اما مردان سارومان کنترل امور را از او گرفتند.'],
 [3,0,[301,288],'H1','جرونتیوس، مشهور به توک پیر، پدر بلادونا بود. بیلبو از سمت مادر به توک‌ها می‌رسید.'],
 [3,2990,[304,305,306,26,303],'TT','با تولد پره‌گرین، سه دختر پالادین و اگلانتین صاحب برادری کوچک‌تر شدند.'],
 [3,2982,[308,25],'BT','مریادوک در خانوادهٔ سارادوک برندی‌باک و اسمرالدا توک به دنیا آمد.'],
 [3,0,[309,290,10],'A1','فرودو بخش مهمی از کودکی را در برندی‌هال، خانهٔ خاندان مادری‌اش و محل زندگی گوربادوک، گذراند.'],
 [3,0,[312,901,902,311,25],'BO','استلا و فردگار فرزندان اودوواکار و روزاموندا بودند. ازدواج استلا با مری، بولجرها را به برندی‌باک‌ها پیوند داد.'],
 [3,3018,[314,10],'A3','هامفست در پاسخ به پرس‌وجوی سوار سیاه گفت که فرودو از بگ‌اند رفته است.'],
 [3,3018,[320,10],'A4','کشاورز ماگوت، فرودو و همراهانش را با گاری تا نزدیکی گذرگاه باکلبری برد.'],
 [3,2929,[352,353,356,357],'AA','آراتورن و گیلرائن با وجود تردید دیر‌هائل و با پشتیبانی ایووروِن ازدواج کردند.'],
 [3,2930,[355,352],'AA','ترول‌ها آرادور را در تپه‌های سرد کشتند و آراتورن سرکردهٔ دونه‌داین شد.'],
 [3,2933,[352,353,21,1],'AA','پس از کشته شدن آراتورن، گیلرائن فرزندش آراگورن را به ریوندل برد. الروند او را با نام استل پرورد.'],
 [3,0,[855,856,363,364],'CE','ایورینیل خواهر بزرگ‌تر فیندویلاس و ایمراهیل بود. با ازدواج فیندویلاس با دنه‌تور، خاندان آدراهیل به کارگزاران گوندور پیوند خورد.'],
 [3,0,[859,861,363],'CE','آگلاهاد از نیاکان ایمراهیل بود. عنوان شاهزادهٔ دول آمروت پس از ایمراهیل به پسر ارشدش الفیر رسید.'],
 [3,1981,[883,884],'GC','نیم‌رودل در راه بندر گم شد. آمروت پس از آنکه باد کشتی را به دریا راند، در جست‌وجوی او به آب پرید.'],
 [3,3019,[941,25,26],'C3','گریشناخ کوشید دو هابیت اسیر را از حلقهٔ محاصره بیرون ببرد و به دست سواران روهان کشته شد.']
]
for(const row of chronicle47)record47(...row)

// Distinguish reigns from lifespans and point events.
for(const [i,b,d]of [[211,1280,1394],[215,1869,2029],[216,2029,2221],[217,2221,2386],[218,2386,2526],[219,2526,2637],[221,2737,2825],[222,2825,2899],[226,3102,3177]])reigns44.push([2,b,d,i,48])
for(const [i,b,d]of [[786,2247,2319],[789,2455,2523],[790,2523,2588],[791,2588,2654],[793,2719,2784],[794,2784,2848],[795,2848,2912],[355,2912,2930],[352,2930,2933]])reigns44.push([3,b,d,i,434])
for(const [i,b,d]of [[241,2289,2385],[242,2385,2488]])reigns44.push([3,b,d,i,null])
for(const [a,b,d,i,reg]of reigns44){
 if(!Number.isInteger(i)||!data[i])continue
 const old=times44.find(e=>e.a===a&&e.cat==='فرمانروایی'&&e.year===b&&e.ids[0]===i)
 if(!old){
  const title=reg===null?'شاه دورف‌ها در کوهستان خاکستری':order42[i]?.[0]||('فرمانروا در '+data[reg][1])
  const code=reg===null?'DW':reg===48?'EL':reg===56?'RO':reg===434||reg===437?'NO':reg===55?(i===21?'AA':'RE'):refs42[i]?.[0]||'Y'
  addTime44(a,asFa(b)+' تا '+asFa(d),data[i][1]+' · '+title,reg==null?[i]:[i,reg],'فرمانروایی',code,b)
 }
 ;(old||times44.at(-1)).until=d
}
const extras47=[
 [1,467,[723,724,725,726,196],'W','هونه‌تور، پسر ملت و آگاتور، به دنیا آمد. از راه مادرش، او نوهٔ هیریل و انتور بود.'],
 [1,0,[757,116],'S19','سائورون با نمایاندن شبح آیلینل، گورلیم را به دام کشید. گورلیم در خواب به برن دربارهٔ خیانت و خطری که همراهان پدرش را تهدید می‌کرد هشدار داد.'],
 [1,0,[758,117],'S19','لوتین در سفر به آنگباند از پوشش خفاش‌مانند تورینگ‌وتیل برای گذشتن از نگهبانان استفاده کرد.'],
 [3,830,[806,807],'GO','فالاستور بی‌فرزند از دنیا رفت و تاج گوندور به ائارنیل، فرزند برادرش تارکیریان، رسید.'],
 [3,1636,[822,823],'GO','پس از مرگ تله‌نار و فرزندانش در طاعون بزرگ، تاروندور، فرزند میناستان، شاه گوندور شد.'],
 [2,630,[206,863,231],'AL','والاندیل، فرزند الاتان و سیلمارین، در نومه‌نور زاده شد. خاندان فرمانروایان آندونیه از او ادامه یافت.'],
 [2,0,[864,230,5],'AK','از نسل نومندیل، پسرش آماندیل و نوه‌اش الندیل در میان وفاداران نومه‌نور جایگاهی محوری یافتند.'],
 [2,771,[871,881,209],'AL','ارندیس در خاندان برگار و نونت به دنیا آمد. از راه پدر، تبارش به مردم بئور می‌رسید.'],
 [2,1731,[873,214],'EL','پس از کناره‌گیری تلپری‌ین، برادرزاده‌اش میناستیر، پسر ایسیلمو، عصای شاهی را گرفت.'],
 [3,0,[889,31],'RO','ائوفور در آلدبورگ ماند. در پایان دوران سوم ائومر، از نسل او، در همان شهر اقامت داشت.'],
 [3,2759,[892,333],'RO','پس از زمستان دراز، فرئالاف پسر هیلد ادوراس را پس گرفت و شاخهٔ دوم شاهان روهان را بنیان گذاشت.'],
 [4,63,[895,31],'RO','پس از مرگ ائومر، الف‌وینه ملقب به زیبا بر تخت روهان نشست.'],
 [3,2910,[909,298],'GT','اوتو، فرزند کاملیا سکویل و لانگو بگینز، به دنیا آمد. نام هر دو خاندان در لقب او باقی ماند.'],
 [0,0,[127,128,113],'S6','میریل پس از زادن فئانور به باغ‌های لورین رفت و روحش به ماندوس پیوست. فینوه بعدها با ایندیس ازدواج کرد.'],
 [0,0,[131,743,113],'S6','نردانل نزد پدرش ماهتان با هنر آفرینش پیکره آشنا بود. فئانور نیز از ماهتان آهنگری آموخت.'],
 [0,0,[139,737,738,114],'SH','آنایره در آمان ماند. فیندیس نیز همراه مادرش ایندیس در غرب ماند، اما ایریمه با فین‌گولفین کوچ کرد.'],
 [0,0,[152,153,691,692],'GC','در یکی از روایت‌های تبار کله‌بورن، المو برادر اولوه و تینگول است. گالادون، پسر المو، پدر کله‌بورن و گالاتیل بود.'],
 [1,0,[162,117,116],'S19','دائرون راز دیدارهای لوتین و برن را برای تینگول آشکار کرد و بعدها در جست‌وجوی لوتین از دوریات رفت.'],
 [1,0,[169],'LM','پنگولود، دانشور گوندولین، از سقوط شهر جان به در برد و در دهانه‌های سیریون به گردآوری دانش الف‌ها پرداخت.'],
 [1,0,[170,171,185],'UT','ورونوه، پسر آرانوه، از دریانوردان گوندولین بود. او تور را از ساحل به راه پنهان شهر برد.'],
 [4,0,[201,28,21,22],'PR','داستان آراگورن و آرون در سنت دفتر سرخ به براهیر، نوهٔ فارامیر، نسبت داده شده است. بخشی کوتاه‌تر از آن در ضمیمهٔ الف آمده است.'],
 [2,0,[230,5],'AK','آماندیل پیش از سقوط نومه‌نور به امید درخواست بخشایش به غرب رفت. از سرانجام سفر او خبری نرسید.'],
 [0,0,[233,44],'DW','دورین بی‌مرگ در کنار آبگیر آینه‌گون جایگاه خزد‌دوم را برگزید. تاریخ بیداری او در تقویم خورشیدی تعیین نشده است.'],
 [2,1697,[35,34,44],'GC','در جریان ویرانی اره‌گیون، دورف‌ها از خزد‌دوم به یاری الف‌ها شتافتند. در سنت دورف‌ها، نخستین حلقهٔ دورف‌ها به دورین سوم منسوب است.'],
 [3,0,[36,234,235],'DW','نام دورین در چند نسل به نشانهٔ شباهت به نیای خاندان تکرار شد. برای دورین‌های دوم، چهارم و پنجم سال‌های فرمانروایی قطعی در دست نیست.'],
 [4,0,[237,44],'HE','در روایت بازگشت خاندان دورین، دورین هفتم مردمش را بار دیگر به خزد‌دوم برد. سال این بازگشت مشخص نیست.'],
 [1,0,[261],'S19','تلخار در نوگرود کارد آنگریست را ساخت. برن با همان تیغه سیلماریل را از تاج مورگوت جدا کرد.'],
 [3,2943,[340,339],'RO','مورونِ لوسارناخ با تنگل در گوندور ازدواج کرد. خانواده پس از مرگ فنگل به روهان بازگشت.'],
 [3,3019,[366,367,26],'E1','برگوند از پیپین در میناس تیریت استقبال کرد. برگیل، پسرش، او را برای دیدن سپاهیان ورودی به دروازه برد.',309],
 [3,3019,[368,21,28],'E8','یادآوری ایورت دربارهٔ دست‌های شفابخش شاه به فراخواندن آراگورن به خانه‌های درمان انجامید.',315],
 [3,0,[370,21],'E2','پیش از پایان پادشاهی شمال، مالبِت از گذر وارث ایسیلدور از راه مردگان سخن گفته بود. این پیشگویی در جنگ حلقه به یاد آورده شد.'],
 [2,0,[693,694,695,202],'EL','فرزندان الروس شامل وار‌دامیر، تیندومیل، منوندیل و آتانالکار بودند. عصای شاهی به شاخهٔ واردامیر رسید.'],
 [0,0,[696,115],'S15','آماریه از وانیار بود. هنگامی که فینرود به سرزمین میانه رفت، او در آمان ماند.'],
 [1,0,[744,172,173],'S21','گویلین پدر گویندور و گلمیر بود. سرنوشت هر دو پسر با جنگ‌های نارگوتروند گره خورد.'],
 [1,0,[745,746,747,118],'S24','آئراندیر، ارلونت و فالاتار همراه ائارندیل به غرب رفتند. در ساحل آمان منتظر ماندند و سپس به فرمان والار بازگردانده شدند.'],
 [0,0,[754],'S3','لنوه از گذر از کوهستان مه‌آلود منصرف شد و بخشی از تلری را در امتداد آندوین به جنوب برد. این گروه ناندور خوانده شدند.'],
 [1,0,[762],'UT','آرمیناس و گلمیر پیام اولمو را دربارهٔ خطر پیش روی نارگوتروند رساندند، ولی پل شهر برچیده نشد.'],
 [3,0,[805],'UT','در روایت گربه‌های ملکه، برودیل از گوندور رانده شد. کشتی او را در گذر از کنار اومبار دیدند.'],
 [3,0,[866,868],'GC','میت‌رلاس و ایمرازور دو فرزند به نام‌های گالادور و گیلمیت داشتند. خاندان شاهزادگان دول آمروت از گالادور ادامه یافت.'],
 [3,0,[885,886],'RO','فرام، پسر فرومگار، اژدهای اسکاتا را کشت. نزاع با دورف‌ها بر سر گنج اژدها در پی آن آمد.'],
 [3,3018,[898],'B1','در شورای الروند از فرمانروایی گریم‌بئورن بر مردم بئورن و امنیت راه گذرگاه بلند و معبر کاروک سخن رفت.'],
 [3,3019,[922,923,924,47],'B6','هالدیر و برادرانش رومیل و اوروفین در مرز لورین با یاران روبه‌رو شدند و گذر آنان را سامان دادند.',115],
 [3,3019,[926,928,929,927],'C4','درخت‌ریش از خواب طولانی فینگلاس، گوشه‌گیری فلادریف و جست‌وجوی بی‌نتیجهٔ خود برای فیمبرتیل گفت.'],
 [3,3019,[933,2,10,24],'F4','لاندرووال همراه گوایهیر و منلدور به سوی کوه آتش پرواز کرد تا فرودو و سم را نجات دهند.',325],
 [3,3019,[935,28,13],'D6','آنبورن زیر نظر فارامیر در کمین گالوم در آبگیر ممنوع ایستاد و در گرفتن او شرکت کرد.'],
 [3,3018,[945,9],'B1','لیندیر در تالار آتش پس از خوانده شدن سرودهٔ بیلبو دربارهٔ ائارندیل با او گفت‌وگو کرد.'],
 [3,3018,[954,25],'A10','ناب برای یافتن مری از مهمانخانه بیرون رفت و او را پس از برخورد با سایهٔ سوار سیاه یافت.'],
 [3,3018,[955,10],'A3','گیلدور و همراهانش در شایر به فرودو پناه دادند و دربارهٔ سواران سیاه به او هشدار دادند.'],
 [3,0,[956],'F8','ویل ویت‌فوت، شهردار شایر، هنگام اعتراض به اقدامات لوتو بازداشت شد. فرودو پس از آزادی او مدتی وظایفش را بر عهده گرفت.'],
 [3,2941,[959,9],'H9','گالیون، ساقی شاه الف‌ها، با نگهبان زندان به نوشیدن نشست. بیلبو از فرصت استفاده کرد و کلیدها را برداشت.']
]
for(const row of extras47)record47(...row)
forItem44.clear()
times44.forEach((e,k)=>{
 if(k in merged47)return
 for(const i of e.ids){
  if(!forItem44.has(i))forItem44.set(i,[])
  forItem44.get(i).push(k)
  if(e.source&&refs42[i]&&!refs42[i].includes(e.source)&&k>=1337&&e.cat!=='فرمانروایی'){
   refs42[i].push(e.source)
   ;(pages42[e.source]??=[]).push(i)
  }
 }
})

realms43[45].push(1021,1022,1024)
realms43[48].push(1023)
;(realms43[55]??=[]).push(1025)

;'use strict'
const guide47=[
 [
 ['سایه‌ای از گذشته','A Shadow of the Past','گالادریل در شمال به دنبال نشانی از سائورون است. در جنوب، برانوین و آروندیر از حادثه‌ای در هوردن باخبر می‌شوند. نوری سقوط شهاب را می‌بیند.',[0,3,6,41,42,45,1021,1022,1015]],
 ['سرگردان','Adrift','الروند برای جلب همکاری دورف‌ها به خزد‌دوم می‌رود. برانوین مردم را به ترک تیرحراد فرامی‌خواند و گالادریل در دریا با هالبرند آشنا می‌شود.',[0,1,3,36,37,44,45,1021,1022]],
 ['آدار','Adar','الندیل مسافران را به نومه‌نور می‌آورد. آروندیر در خندق‌های اورک‌ها برای رهایی هم‌رزمانش تلاش می‌کند و هارفوت‌ها آمادهٔ کوچ می‌شوند.',[0,3,4,5,38,39,41,42,48,1014,1016]],
 ['موج بزرگ','The Great Wave','میریل از رؤیای سقوط جزیره می‌گوید. تئو برای آذوقه به روستا بازمی‌گردد. والدرگ نشانی را که روی دستهٔ شمشیر دیده می‌شناسد.',[0,38,39,40,42,48,1021,1022,1023,1024]],
 ['جدایی‌ها','Partings','در نومه‌نور مخالفان لشکرکشی برای متوقف کردن کشتی‌ها دست به کار می‌شوند. در اوستیریت، والدرگ گروهی از مردم را از پناهگاه بیرون می‌برد.',[4,5,36,39,40,48,1014,1021,1022,1023,1024]],
 ['اودون','Udûn','پس از فرو ریختن برج، مدافعان در تیرحراد موضع می‌گیرند. سواره‌نظام نومه‌نور می‌رسد و باز شدن سد سرنوشت سرزمین‌های جنوبی را عوض می‌کند.',[0,3,4,5,38,40,42,45,1021,1022,1024]],
 ['چشم','The Eye','گالادریل و تئو راهشان را از میان خاکستر پیدا می‌کنند. در خزد‌دوم درخواست الروند برای میتریل شاه و شاهزاده را در برابر هم قرار می‌دهد.',[0,1,35,36,37,44,45,1021,1022]],
 ['هم‌پیمان','Alloyed','در اره‌گیون، پیشنهاد هالبرند راه تازه‌ای برای کار کلبریمبور می‌گشاید. نوری تصمیم می‌گیرد در سفر به شرق با غریبه همراه شود.',[0,1,2,3,34,41,49,1014,1015,1016]]
 ],[
 ['شاهان الف زیر آسمان','Elven Kings Under the Sky','گذشتهٔ سائورون و آدار آشکار می‌شود. الروند سه حلقه را نزد گیردان می‌برد و هالبرند خود را به اردوگاه اورک‌ها می‌رساند.',[0,1,3,6,7,40,45,1024]],
 ['جایی که ستاره‌ها غریب‌اند','Where the Stars Are Strange','کلبریمبور با مهمانش دربارهٔ حلقه‌های دورف‌ها گفت‌وگو می‌کند. زلزله راه نور را در خزد‌دوم می‌بندد. غریبه و هارفوت‌ها در رون گرفتار می‌شوند.',[2,3,34,35,36,37,41,44,49,1015,1019]],
 ['عقاب و عصا','The Eagle and the Sceptre','در مراسم تاج‌گذاری میریل، ائارین گوی جهان‌بین را آشکار می‌کند. ایسیلدور به پل‌آرگیر می‌رسد و با تئو آشنا می‌شود. سوگ برانوین میان آروندیر و تئو فاصله انداخته است.',[4,5,38,39,42,48,497,1014,1022]],
 ['پیرترین','Eldest','غریبه در رون تام بامبادیل را ملاقات می‌کند. یاران الروند در گورپشته‌ها گرفتار می‌شوند و جست‌وجو برای تئو به رویارویی با انت‌ها می‌انجامد.',[0,1,2,4,41,42,43,1015,1022]],
 ['تالارهای سنگی','Halls of Stone','دورین سوم از حلقه‌اش برای یافتن راه نور کمک می‌گیرد. در نومه‌نور، ورود کمن به آیین سوگواری به درگیری با وفاداران می‌انجامد.',[3,5,34,35,36,37,39,44,48,1023]],
 ['او کجاست؟','Where Is He?','آدار می‌کوشد گالادریل را به همکاری علیه سائورون وادارد. کلبریمبور در کارگاه از آنچه در شهر می‌گذرد بی‌خبر است. میریل داوری دریا را می‌پذیرد.',[0,3,5,34,38,39,40,48,49,1023]],
 ['محکوم به مرگ','Doomed to Die','الروند با سپاه الف‌ها به اره‌گیون می‌رسد. کلبریمبور پردهٔ فریب را کنار می‌زند و برای بیرون بردن نه حلقه از شهر به گالادریل اعتماد می‌کند.',[0,1,3,6,34,36,40,42,49]],
 ['سایه و شعله','Shadow and Flame','دورین در ژرفای کوه با بالروگ روبه‌رو می‌شود. پس از سقوط اره‌گیون، بازماندگان الف پناه می‌گیرند. در پل‌آرگیر کمن خواسته‌های تازهٔ نومه‌نور را اعلام می‌کند.',[0,1,2,3,4,34,35,36,37,40,42,44,49,497,1022,1023]]
 ],shows46
]
const urls47=['https://www.imdb.com/title/tt7631058/episodes/?season=1','https://www.primevideo.com/detail/0UB2ZI7XTDU5ENEYYH4GR048TQ',prime46]
const years47=[2022,2024,2026]
const episodes47=guide47.flatMap((g,s)=>g.map(([title,en,desc,ids],j)=>{
 const frames=frames47.filter(([i,w,n])=>+w===s+6&&n===j+1)
 return {s,j,title,en,desc,ids:[...new Set([...ids,...frames.map(r=>r[0])])],frames}
}))
function episode47({s,j,title,en,desc,ids,frames},compact=false){

 return '<details class="ep46 sheet"><summary>'+works43[s+6]+' · قسمت '+num(j+1)+' · '+title+'</summary>'+(s===2?'<img loading="lazy" src="img/ep46_'+(j+1)+'.webp" alt="تصویر معرفی قسمت '+num(j+1)+'">':'')+'<small>'+asFa(years47[s])+' · <bdi dir="ltr">'+en+'</bdi></small><p>'+(compact===true?'':desc)+'</p>'+(compact===true?'':'<div class="flow">'+ids.map(linkId).join(' ')+'</div>')+'<div class="frames43">'+frames.map(([i,w,n,k])=>frame43(i,k,linkId(i)+' · '+actorLink43(cast43[i].find(r=>r[2]===k)[0]))).join('')+'</div>'+a411('cinema/ep'+(s*8+j+1),'پروندهٔ قسمت')+ext(urls47[s],'راهنمای قسمت‌ها')+'</details>'
}
function episodeResults47(q,pg){
 if(protect()||!q||!['stories','search'].includes(pg)||pg==='stories'&&group&&group!=='حلقه‌های قدرت')return []
 const code=episodeCode410(q)
 return episodes47.filter(({s,j,title,en,desc,ids})=>code?code===s*8+j+1:clean(['حلقه‌های قدرت',works43[s+6],'فصل '+(s+1),'قسمت '+(j+1),title,en,desc].join(' ')).includes(q)||ids.some(i=>match47(i,q))).map(x=>episode47(x))
}
function seasons47(){
 return guide47.map((_,s)=>'<details class="sheet season46"><summary>حلقه‌های قدرت · ۸ قسمت '+works43[s+6]+' · '+asFa(years47[s])+'</summary><p>روایت سریال با ترجمهٔ عنوان‌ها در اطلس</p>'+episodes47.filter(x=>x.s===s).map(x=>episode47(x)).join('')+'</details>').join('')
}
function match47(i,q){
 return !!(data[i]&&[data[i][1],data[i][2],...(names46[i]||[])].some(t=>clean(t).includes(q)))
}
function suggestions47(q){
 if(q.length<4||q.length>32)return []
 const distance=t=>{
  const row=Array.from({length:q.length+1},(_,k)=>k)
  for(const c of t){
   let prev=row[0]++
   for(let j=1;j<row.length;j++){
    const old=row[j]
    row[j]=Math.min(prev+(q[j-1]!==c),row[j]+1,row[j-1]+1)
    prev=old
   }
  }
  return row[q.length]
 }
 return ids43.map(i=>[i,Math.min(...[clean(data[i][1]),clean(data[i][2]),...names46[i]].filter(t=>Math.abs(t.length-q.length)<=2).map(distance))]).filter(r=>r[1]<=(q.length>6?2:1)).sort((a,b)=>a[1]-b[1]).slice(0,4).map(([i])=>i)
}

;'use strict'
milestones.push(['۴.۷.۰','تاریخ و چهره‌ها','زندگی‌نامه، گاه‌شمار فرمانروایان، قاب‌های مستند و راهنمای سه فصل','time'])
const unsent47=new Map()
function forget47(i){
 unsent47.delete(i)
 try{localStorage.removeItem('atlas.draft47.'+i)}catch{}
}
function draft47(i){
 const key='atlas.draft47.'+i,editor=$('editor43'),memo=$('memo43'),name=$('new43')
 const folders=Array.from(editor.querySelectorAll('[data-folder]'))
 const snapshot=()=>JSON.stringify([memo.value,name.value,folders.filter(x=>x.checked).map(x=>desk43.folders[+x.dataset.folder].name)])
 const original=snapshot()
 const restore=s=>{
  const [m,n,f]=JSON.parse(s)
  if(typeof m!=='string'||typeof n!=='string'||!Array.isArray(f))return
  memo.value=m.slice(0,1500);name.value=n.slice(0,48)
  for(const x of folders)x.checked=f.includes(desk43.folders[+x.dataset.folder].name)
 }
 const info=document.createElement('small'),undo=document.createElement('button')
 info.setAttribute('role','status');undo.type='button';undo.className='link';undo.textContent='دور انداختن پیش‌نویس';undo.hidden=true
 memo.parentElement.after(info,undo)
 try{
  const saved=unsent47.get(i)||localStorage.getItem(key)
  if(saved){
   const [text,,,base]=JSON.parse(saved),current=JSON.parse(original)[0]
   if(text!==current&&(base===undefined?!!current:base!==current))
     conflict48(editor,saved,original,restore,()=>{save();undo.hidden=false},()=>{forget47(i);undo.hidden=true})
   else {restore(saved);info.textContent='پیش‌نویس این دستگاه بازیابی شد.';undo.hidden=false}
  }
 }catch{}
 const save=()=>{
  if($('conflict48'))return
  const s=snapshot()
  if(s===original){forget47(i);info.textContent='';undo.hidden=true;return}
  const draft=JSON.stringify([...JSON.parse(s),JSON.parse(original)[0]])
  unsent47.set(i,draft);undo.hidden=false
  try{localStorage.setItem(key,draft);info.textContent='پیش‌نویس روی این دستگاه محفوظ است.'}
  catch{info.textContent='فضا کافی نیست. پیش‌نویس فقط تا بستن برنامه در دسترس است.'}
 }
 editor.addEventListener('input',save)
 undo.onclick=()=>{if(confirm('پیش‌نویس را حذف و متن ذخیره‌شده را برگردانم؟')){restore(original);save();memo.focus()}}
 $('erase43').onclick=()=>{if(!memo.value||confirm('متن این یادداشت پاک شود؟')){memo.value='';save();memo.focus()}}
}
function download47(k){
 const a=$('file47')
 if(!a)return
 $('imageStatus48')?.remove();$('retry49')?.remove()
 a.href='img/'+k+'.webp';a.download=k+'.webp'
 a.onclick=e=>{
  if(window.AtlasFiles?.picture){e.preventDefault();window.AtlasFiles.picture(k)}
 }
 imageState48(a,k)
 const img=$('inside').querySelector('img')
 if(img){
  img.classList.add('zoom47')
  img.onclick=()=>img.classList.toggle('full47')
  a.parentElement.querySelector('[data-source48]')?.remove()
 if(/^https:\/\//.test(photos[k]?.[1]||'')){a.insertAdjacentHTML('afterend',ext(photos[k][1],'فایل منبع در وب'));a.nextElementSibling?.setAttribute('data-source48','')}
 }
}
function alphabet47(ids){
 const counter=$('actorCount')
 if(!counter)return
 let strip=$('alphabet47')
 if(!strip){
  strip=document.createElement('div');strip.id='alphabet47';strip.setAttribute('aria-label','پرش به حرف اول نام')
  counter.after(strip)
 }
 strip.replaceChildren()
 if(ids.length<15)return
 const letters=new Set()
 for(const [index,id]of ids.entries()){
  const l=actors43[id][0][0]
  if(letters.has(l))continue
  letters.add(l)
  const b=document.createElement('button');b.className='chip';b.textContent=l
  b.onclick=()=>{
   const a=$('actorResults').children[index]
   if(a){a.focus({preventScroll:true});a.scrollIntoView({block:'center'})}
  }
  strip.append(b)
 }
}
function afterResults47(list){
 if(page==='stories')for(const s of main.querySelectorAll('.season46'))s.hidden=!!$('q').value||!!group&&group!=='حلقه‌های قدرت'
 if(!list.length&&['people','search'].includes(page)){
  const ids=suggestions47(clean($('q').value))
  if(ids.length)$('results').insertAdjacentHTML('afterbegin','<section class="sheet"><b>منظورتان یکی از این‌هاست؟</b><div class="flow">'+ids.map(linkId).join(' ')+'</div></section>')
 }
}
function profile47(i,roles,src,tabs){
 const list=episodes47.filter(e=>e.s<2&&e.ids.includes(i))
 if(list.length)roles.insertAdjacentHTML('beforeend','<details class="sheet"><summary>قسمت‌های مرتبط از فصل اول و دوم · '+num(list.length)+'</summary>'+list.map(episode47).join('')+'</details>')
 const cast=roles43(i),gallery=document.createElement('details')
 gallery.className='sheet gallery47'
 const groups=[['تصویرسازی',frame43(i,'face'+i,artNotice('face'+i))],...['فیلم‌ها','سریال'].map((t,g)=>[t,cast.filter(r=>(+r[1][0]>=6)===!!g&&r[2]&&!r[2].startsWith('card49_')).map(r=>frame43(i,r[2],roleLabel43(r))).join('')]),['کارت‌ها',cast.filter(r=>r[2]?.startsWith('card49_')).map(r=>frame43(i,r[2],roleLabel43(r))).join('')],['بازیگران',[...new Set(cast.map(r=>r[0]).filter(Boolean))].map(id=>'<figure>'+face43(id)+'<figcaption>'+actorLink43(id)+(actorPhoto49(id)?'<small>'+actorPhoto49(id)+'</small>':'')+'</figcaption></figure>').join('')]]
 if(roleArt412[i])groups.splice(1,0,['جنگ روهیریم',imageOfRole412(7,i)+personLink412(films411[7].cast[i])+' · '+a411('cinema/rohirrim','جنگ روهیریم · ۲۰۲۴','link')])
 gallery.innerHTML='<summary>گالری '+esc(data[i][1])+'</summary><div class="flow"></div><div class="frames43"></div>'
 const bar=gallery.children[1],dest=gallery.lastChild
 for(const [label,html]of groups){
  if(!html)continue
  const b=document.createElement('button');b.className='chip';b.textContent=label
  b.onclick=()=>{for(const el of bar.children)el.setAttribute('aria-pressed',String(el===b));dest.innerHTML=html}
  bar.append(b)
 }
 gallery.ontoggle=()=>{if(gallery.open&&!dest.childElementCount)(bar.children[1]||bar.firstChild).click()}
 roles.firstElementChild.after(gallery)
 reading48(i,roles,src,tabs,gallery)
 for(const [j,el]of [...main.querySelectorAll('.part45')].entries()){
  const h=el.firstElementChild
  const b=document.createElement('button');b.className='link fold47';b.setAttribute('aria-expanded','true');b.textContent='جمع کردن'
  const wrapper=document.createElement('div');wrapper.className='body47'
  while(h.nextSibling)wrapper.append(h.nextSibling)
  h.append(b);el.append(wrapper)
  b.onclick=()=>{wrapper.hidden=!wrapper.hidden;b.textContent=wrapper.hidden?'باز کردن':'جمع کردن';b.setAttribute('aria-expanded',String(!wrapper.hidden))}
  b.setAttribute('aria-controls','body410-'+j);wrapper.id='body410-'+j
  if(j&&innerWidth<=740&&!(j===2&&history.state?.gallery48))b.click()
  tabs.children[j]?.addEventListener('click',()=>{if(wrapper.hidden)b.click()},true)
 }
}
function filters47(){
 const people=page==='people'
 const advanced=$('advanced43'),list=$('filters')
 if(!list||people&&!advanced)return
 const btn=document.createElement('button');btn.className='chip filters47';btn.textContent='فیلترها'
 const modal=document.createElement('dialog');modal.className='drawer47';modal.setAttribute('aria-label','فیلترها')
 modal.innerHTML='<div class="line"><b>فیلترها</b><button class="link">بستن</button></div><div class="choices47"></div><div class="line"><button class="chip">پاک کردن</button><button class="pill">نمایش نتیجه‌ها</button></div>'
 const host=modal.children[1]
 main.append(modal)
 const nodes=people?[advanced]:[$('work'),$('origin'),$('chooseSource45'),list]
 const marks=nodes.map(n=>{const m=document.createComment('filter');n.before(m);return m})
 const buttons=modal.querySelectorAll('button')
 const summary=()=>{
  btn.textContent='فیلترها'+((!people&&group||people&&group!=='شخصیت‌ها')?' · '+group:'')
  buttons[2].textContent='نمایش '+$('count').textContent
 }
 ;(people?advanced:main.querySelector('.actions')).after(btn)
 let prev=false
 btn.onclick=()=>{
  for(const n of nodes)host.append(n)
  if(people){prev=advanced.open;advanced.open=true}
  else{moreGallery45=true;filters();$('origin').hidden=false;$('chooseSource45').hidden=true}
  summary();modal.showModal()
 }
 modal.onclose=()=>{
  nodes.forEach((n,i)=>marks[i].after(n))
  if(people)advanced.open=prev
  else{moreGallery45=false;filters();$('origin').hidden=true;$('chooseSource45').hidden=false}
  summary();btn.focus({preventScroll:true})
 }
 buttons[0].onclick=buttons[2].onclick=()=>modal.close()
 buttons[1].onclick=()=>{reset();if(people)advanced.open=true;summary()}
 modal.addEventListener('change',summary);modal.addEventListener('click',summary)
 summary()
}
function finish47(){
 if(page==="atlas"&&(innerWidth<940||innerHeight<480))orient47()
 if(page==='time'&&$('when')&&!$('when').parentElement.hidden){
  const keep=()=>memo45()
  $('when').addEventListener('input',keep);$('eventKind').addEventListener('change',keep)
 }
 if(page==='people'||page==='archive')filters47()
 let top=$('top47')
 if(!top){
  top=document.createElement('button');top.id='top47';top.textContent='↑';top.setAttribute('aria-label','بازگشت به بالا')
  document.body.append(top)
  top.onclick=()=>{window.scrollTo(0,0);main.focus({preventScroll:true})}
  const update=()=>top.hidden=scrollY<innerHeight||main.classList.contains('fullmap')
  window.addEventListener('scroll',update,{passive:true});update()
 }
}
// Move existing controls on viewport changes without resetting the station.
function orient47(){
 const step=main.querySelector('.steps'),vp=$('viewport')
 if( typeof window.matchMedia!=='function'||page!=='atlas'||!step||!vp||!main.querySelector('.tour45'))return
 let p=main.querySelector('.trip46')
 if(!p){p=document.createElement('div');p.className='trip46';p.append(main.querySelector('.tour45'),step)}
 if(matchMedia('(max-height:480px)').matches)vp.before(p)
 else vp.after(p)
}
window.addEventListener('resize',orient47)

;'use strict'
// Never use a work ID or a display order as a year. Preserve previous event URLs.
const calendar48='https://tolkiengateway.net/wiki/Timeline/First_Age'
const link48=(j,...ids)=>times44[j].ids=[...new Set([...times44[j].ids,...ids])]
for(const j of [2,83,92,93,143,144,145,146,176]){
 const e=times44[j];e.order48=e.year;e.year=0
}
for(const [j,start,end,src,detail] of [
 [83,458,0,'S18','دفاع از برتیل پس از داگور براگولاخ'],
 [92,465,466,'S19','از آغاز جست‌وجو تا بازگشت با گوهر'],
 [93,465,0,'S19','نبرد هوان و سائورون، پیش از ورود به آنگباند'],
 [143,503,0,'S22','غارت منگروت در ترتیب رواییِ برگزیده'],
 [144,503,0,'S22','در پی غارت منگروت، پیش از پادشاهی دیور'],
 [145,506,507,'S22','در گاه‌شماری‌های مختلف مرز دو سال و زمان ویرانی دوریات تفاوت دارد.'],
 [146,538,0,'S24','در این ترتیب، الروند و الروس پیش از حمله به دنیا آمده‌اند.'],
 [176,545,587,'S24','از لشکرکشی غرب تا پایان نبردها. فرورفتن بلریاند در یک روز روی نداد.']
]){
 const e=times44[j]
 Object.assign(e,{year:start,order48:start,end48:end,source:src,y:asFa(start)+(end?' تا '+asFa(end):''),note48:detail,ref48:calendar48})
}
link48(10,162,161);link48(166,169,168);link48(93,749,758,542)
link48(145,155,154,158);link48(146,1,158);link48(2,130,139,131,128,737,738)
const scholarship48={
36:['DW','در روایت کتاب، نام دورین در نسل‌های متعدد بازمی‌گردد. تاریخ زندگی دورین چهارم از ترتیب عددی نام او به دست نمی‌آید. نسبت پدر و پسری او با دورین سوم در این اطلس از سریال است.'],
128:['SH','پس از مرگ میریل، ایندیس همسر فینوه شد. در کوچ نولدور در آمان ماند. روایات مربوط به خاندان فینوه تاریخ دقیقی برای پایان زندگی او نمی‌دهند.'],
130:['SH','ائارون، دختر اولوه، از تله‌ری بود. پس از کشتار بندر، فینارفین از راه شمال برگشت و فرمانروایی نولدورِ باقی‌مانده را بر عهده گرفت. زمان این جدایی با سال‌های خورشیدی یکی نیست.'],
131:['SH','نردانل پیش از کوچ با فئانور اختلاف پیدا کرد. در روایت نام‌های پسرانش از او خواست کوچک‌ترین فرزندان را در آمان بگذارد. فرجام یکی از دو پسر در روایت‌های مختلف یکسان نیست.'],
139:['SH','آنایره با وجود کوچ فینگولفین، در آمان ماند. دوستی او با ائارون در این انتخاب اثر داشت. از این تصمیم نمی‌توان زمان مرگ او را نتیجه گرفت.'],
152:['S9','اولوه در آلکوآلونده کشتی‌ها را به فئانور نسپرد. کشتی‌ها برای تله‌ری همان ارزشِ آثار یگانهٔ دست فئانور را داشتند. این واقعه پیش از طلوع خورشید است.'],
153:['GC','در یکی از تبارنامه‌ها، المو برادر تینگول و پدر گالادهون است. وجود این شاخه به روایت برگزیدهٔ تبار کله‌بورن وابسته است.'],
162:['S13','تینگول خود به جشن اتحاد نیامد. دائرون و مابلونگ پیام او را رساندند. پس از ناپدید شدن لوتین، دائرون به شرق رفت و تاریخ بازگشت یا مرگش معلوم نیست.'],
169:['QE','پنگولود پس از گریز از گوندولین در دهانه‌های سیریون به سنت‌های زبانی گروه‌های دیگر دست یافت. نجات از سقوط شهر یک نقطهٔ زمانی معلوم در زندگی اوست.'],
170:['UT','آرانوه پدر وورونوه بود. در دیدار با تور، هویت پسر از راه نام پدر روشن می‌شود. سال سفر وورونوه تاریخ زندگی آرانوه نیست.'],
201:['PR','براهیرِ نسل فارامیر را به نگارش سرگذشت آراگورن و آرون نسبت داده‌اند. این اثر بعد از مرگ شاه نوشته شد. این براهیر با کارگزار هم‌نام او فرق دارد.'],
227:['AK','اینزیلبت دو پسر داشت. اینزیلادون راه مادرش و دوستان الف‌ها را پی گرفت و گیمیلخاد به روش پدر گرایش داشت. سال تولد پسران شاهدی برای دورهٔ زندگی مادر است.'],
230:['AK','آماندیل پدر الندیل بود. روایت سفر غرب او را با سه همراه به دریا می‌فرستد و رسیدن آنان را قطعی نمی‌داند. آخرین سفر، تاریخ مرگ او نیست.'],
233:['DW','دورین بی‌مرگ پس از بیداری تا آبگیر آینه‌گون رفت و خزد‌دوم را بنیاد گذاشت. «بی‌مرگ» به عمر درازش اشاره دارد. سال دقیق بیداری در این روایت نیامده است.'],
234:['DW','دورین دوم نام نیای خاندان را به ارث برد. بر پایهٔ ترتیب نام‌ها میان نخستین دورین و دارندهٔ یکی از هفت حلقه قرار می‌گیرد. تاریخ ساخت دروازهٔ غربی، تاریخ قطعی پادشاهی او نیست.'],
235:['DW','جایگاه دورین پنجم پیش از دورین ششم روشن است. فاصلهٔ نسل‌ها در فهرست نام‌ها معین نشده و برای آغاز و پایان فرمانروایی او سال دقیقی ثبت نشده است.'],
237:['DM','در روایت بازگشت مردم دورین، دورین هفتم آنان را به موریا بازمی‌گرداند. «آخرین» به تکرار نام دورین اشاره دارد. سال بازگشت قطعی نیست.'],
260:['CH','ایبون همراه میم از تعقیب گروه تورین گریخت. با مرگ خیم، ایبون تنها پسر بازماندهٔ میم شد. تاریخ سرنوشت بعدی او در این داستان نیامده است.'],
261:['S19','آنگریست، ساختهٔ تلخار، از کوروفین به دست برن رسید. میان زمان ساخت تیغه و استفاده از آن در آنگباند باید تفاوت گذاشت.'],
315:['GM','بل گودچایلد و هامفست شش فرزند داشتند. سم‌وایز پنجمین فرزند آنان بود. تبارنامه برای فرزندان تاریخ‌هایی می‌دهد که جایگزین تاریخ تولد بل نیستند.'],
370:['NO','مالبت هنگام نام‌گذاری آروِدوی از دو سرنوشت ممکن برای شاه سخن گفت. پیشگویی دیگرش دربارهٔ راه مردگان بعدها با سفر آراگورن معنا یافت.'],
691:['GC','در شجرهٔ سینداری، گالادهون حلقهٔ میان المو و دو برادر، کله‌بورن و گالاتیل، است. روایت دیگرِ خاستگاه کله‌بورن را نمی‌توان بی‌توضیح با این شجره جمع کرد.'],
692:['GC','گالاتیل پدر نیملوت و در این روایت برادر کله‌بورن است. مرگ نیملوت در دوریات به‌تنهایی دلیلی بر حضور پدرش در نبرد نیست.'],
693:['EL','تیندومیل، دختر الروس، در فهرست فرزندان پس از واردامیر آمده است. فهرست شاهان برای او دورهٔ فرمانروایی ثبت نکرده است.'],
694:['EL','مانوندیل از فرزندان الروس و برادر پادشاه دوم است. ترتیب فرزندان خاندان جای سال تولد را نمی‌گیرد.'],
695:['EL','آتانالکار آخرین نام در فهرست فرزندان الروس است. دربارهٔ فرزندان یا زمان مرگش در این فهرست گزارشی نیست.'],
696:['S15','آماریه از وانیار بود و به تبعید نرفت. فینرود با یاد او در بلریاند ازدواج نکرد. جدایی به کوچ نولدور مربوط است.'],
707:['W','آراخون از تبار مردم بئور بود. پیوند او با برگیل و نسب دخترشان بلدیس از تبارنامهٔ اداین شناخته می‌شود.'],
714:['W','گیلدیس مادر گلورِدل، گالدور و گوندور بود. شاخهٔ دخترش به خاندان هالت رسید. زمان نبرد هادور را نباید پایان زندگی همسر او دانست.'],
737:['SH','فیندیس پس از کشته شدن فینوه همراه ایندیس میان وانیار ماند. نام او یادآور نام هر دو والد است.'],
738:['SH','ایریمه برخلاف خواهرش فیندیس همراه نولدور به تبعید رفت. شکل‌های مختلف نام او در یادداشت‌های خاندان به یک شخصیت اشاره دارند.'],
743:['SH','ماهتان هنر کار با فلز و سنگ را از آئوله آموخت و استاد فئانور شد. در روایت، آموزش او پیش از جدایی خاندان قرار می‌گیرد.'],
744:['S20','گویلین پدر گلمیر و گویندور بود. سرنوشت متفاوت دو پسرش در نبردهای بلریاند شناخته شده، ولی برای زندگی پدر تاریخ مستقلی نیامده است.'],
745:['S24','آئ‌راندیر از سه دریانوردی بود که در واپسین سفر ائارندیل همراه او ماندند. هنگام رفتن ائارندیل نزد والار، همراهان بر کشتی ماندند.'],
746:['S24','ارلونت در گذر وینگیلوت از دریاهای سایه همراه ائارندیل بود. پس از داوری والار، همراهان اجازهٔ بازگشت به شرق یافتند.'],
747:['S24','فالاتار از همراهان سفر غرب بود. سرنوشت او با ائارندیل که به سفر در آسمان‌ها رفت یکسان نبود.'],
749:['S19','دراگلوین پس از نبرد با هوان خود را به پای سائورون رساند و هویت دشمن را آشکار کرد. برن بعدها پوست او را برای ورود به آنگباند پوشید.'],
754:['S3','لنوه در کوچ بزرگ راه جنوب را در امتداد آندوین برگزید. پسرش دنه‌تور بعدها بخشی از این مردم را به بلریاند رساند.'],
757:['S19','گورلیم به امید دیدار دوبارهٔ آیلینل گرفتار شد. آنچه در خانه دید فریبی بود. هنگام بازجویی سائورون روشن شد همسرش پیش‌تر مرده است.'],
758:['S19','تورینگ‌وتیل پیام‌رسان سائورون بود. پس از سقوط دژ، لوتین در پوشش بالدار او همراه برن به آنگباند رفت. سال سفر فقط زمان کاربرد پوشش را نشان می‌دهد.'],
759:['CH','آئرین پنهانی به مورون یاری رساند. پس از کشته شدن برودا، تورین در دوردست شعله‌های تالار را دید. سرنوشت آئرین از روایت شاهدان برداشت می‌شود.'],
762:['UT','آرمیناس و گلمیر نخست راه پنهان را به تور نشان دادند و سپس هشدار اولمو را به نارگوتروند بردند. این گلمیر همان پسر گویلین نیست.'],
805:['IZ','گربه‌های برودیل برای او از رازهای شهر خبر می‌آوردند. داستان تبعید ملکه از پادشاهی تارانون گزارش می‌شود، ولی برای سفر کشتی او سالی ذکر نشده است.'],
864:['AK','نومندیل در تبار وفاداران آندونیه میان نسل‌های پیشین و آماندیل قرار دارد. با نومندیل‌های دیگر در فهرست خاندان شاهی اشتباه نشود.'],
866:['GC','گیلمیت خواهر گالادور بود. فهرست امیران دول آمروت جانشینی را از شاخهٔ برادر پی می‌گیرد و برای او سال مستقلی نمی‌دهد.'],
868:['GC','میت‌رلاس در روایت خاندان دول آمروت با ایمرازور پیوند بست و پس از تولد فرزندانش رفت. از رفتن او نمی‌توان سال مرگش را استنباط کرد.'],
869:['AL','آلماریان شاخهٔ اویولایره را هنگام سفرهای آلداریون به کشتی می‌داد. واگذاری این رسم به ارندیس در روایت نامزدی آنان اهمیت دارد.'],
885:['RO','فرومگار پس از سقوط آنگمار مردم خود را به بالادست آندوین برد. تاریخ کوچ معلوم است اما تاریخ مرگ او در گزارش کوچ نیامده است.'],
886:['RO','فرام از کشتن اسکاتا به گنج اژدها رسید. در یکی از روایت‌ها دورف‌ها او را بر سر همان گنج کشتند. تاریخ این واقعه قطعی نیست.'],
889:['RO','ائوفور، کوچک‌ترین پسر برگو، پس از انتقال مرکز شاهی به ادوراس در آلدبورگ ماند. خاندان ائوموند از نسل او بود.'],
956:['F8','ویل ویت‌فوت هنگام اعتراض به افراد لوتو زندانی شد. پس از آزادی مدتی فرودو وظایف شهردار را بر عهده گرفت تا ویل بهبود یابد.']
}

const records48=[
[1,20,[162,161,151],'S13','دائرون و مابلونگ از سوی تینگول به جشن اتحاد آمدند و پیام او را رساندند.'],
[1,510,[169,122,971],'QE','پنگولود به همراه بازماندگان گوندولین گریخت و به سوی دهانه‌های سیریون رفت.'],
[1,495,[762],'UT','گلمیر و آرمیناس در راه رساندن پیام اولمو، تور را به گذرگاه پنهان راه نمودند.'],
[2,3035,[227,228],'EL','اینزیلبت اینزیلادون را به دنیا آورد. او بعدها به نام تار پالانتیر بر تخت نشست.'],
[2,3316,[230,5],'AK','در گاه‌شماری سفر آماندیل، او پیش از لشکرکشی شاه برای درخواست یاری به غرب رفت. از فرجام سفر خبری نرسید.'],
[3,1864,[370,376],'NO','مالبت به هنگام تولد آروِدوی نام «آخرین شاه» را برای فرزند آرافانت پیشنهاد کرد.'],
[3,1977,[885],'RO','فرومگار مردم ائوتئود را به شمال برد و آنان در سرزمین سرچشمه‌های آندوین جای گرفتند.'],
[3,2004,[868,865],'GC','در روایت خاندان دول آمروت، گالادور فرزند میت‌رلاس و ایمرازور در این سال زاده شد.'],
[3,2980,[315,24,314],'GM','سم‌وایز، پسر بل گودچایلد و هامفست گمجی، در شایر زاده شد.'],
[3,3019,[956,10],'F8','چهارم نوامبر، فرودو به زندان‌ها رفت و زندانیان از جمله ویل ویت‌فوت آزاد شدند.',1104],
[0,0,[107,102],'S11','نیه‌نا بر پیکر دو درخت گریست و یاوانا در واپسین کوشش خود یک گل و یک میوه از درختان گرفت.'],
[0,0,[108,109,112],'S1','در جشن ازدواج تولکاس و نسا، ملکور از آسودگی والار بهره برد و پنهانی به آردا بازگشت.'],
[0,0,[111,732],'S11','آرین، نگهدارندهٔ گل‌های وانا، برای هدایت خورشید برگزیده شد و تیلیون ماه را به راه برد.'],
[1,0,[121,151],'S22','پس از مرگ تینگول، ملیان از دوریات رفت و حصاری که سرزمین را نگاه می‌داشت از میان رفت.'],
[1,510,[168,122],'FO','در روایت کهن سقوط گوندولین، گلدر و مردان خاندان درخت به پناهندگان در نبرد راه گریز یاری رساندند.'],
[3,2790,[262],'DW','نار از دروازهٔ موریا بازگشت و خبر کشته شدن ترور به دست آزوگ را به تراین رساند.'],
[3,2941,[279,19],'H14','پس از مرگ اسماگ، فرمانروای شهر دریاچه برای برگرداندن خشم مردم از خود، دورف‌ها را مسئول ویرانی خواند.'],
[3,3019,[347,348],'C7','گاملینگ پیر از رخنه در دیوار خبر داد. در سپیده‌دم، رسیدن ارکنبراند همراه گندالف ورق نبرد را برگرداند.',304],
[3,3019,[349,30],'E5','در راه میناس تیریت، مری همراه سواری به نام درنهلم در دستهٔ الفهلم پیش رفت.',313],
[4,0,[379,28,30],'HE','البورون در تبارنامهٔ خاندان کارگزاران فرزند ائوین و فارامیر است. جانشینی در ایتیلین از شاخهٔ او ادامه یافت.'],
[0,0,[689,101],'S2','ایلوواتار به ساخته‌های آئوله زندگی مستقل بخشید و بیداری آنان را تا پس از بیداری الف‌ها به تأخیر انداخت.'],
[0,0,[130,129,0],'SH','ائارون و فینارفین پدر و مادر گالادریل بودند. تبار مادری، گالادریل را به تله‌ریِ آلکوآلونده پیوند می‌داد.'],
[0,0,[740,99],'VA','در والاکوئنتا، ایلماره در شمار مایار بلندپایه و از خدمتگزاران وارداست. خدمت او به قلمرو ستارگان پیوند دارد.'],
[1,465,[749,758,116,117,526,261],'S19','برن و لوتین با پوشش دراگلوین و تورینگ‌وتیل خود را به آنگباند رساندند. آنگریست ساختهٔ تلخار برای جدا کردن گوهر به کار رفت.'],
[1,0,[750],'S20','اولفانگ با پسرانش در شرق بلریاند به کارانتیر پیوست. خیانت پسرانش در نبرد اشک‌های بی‌شمار آشکار شد.'],
[2,0,[876,877],'LM','در طرح متأخر، دو جادوگر آبی برای مقابله با نفوذ سائورون در شرق در دوران دوم می‌آیند. این طرح با روایت ورود ایستاری در دوران سوم تفاوت دارد.'],
[3,3018,[899,931,10],'A7','در خانهٔ تام، گلدبری به مسافران پناه داد. هابیت‌ها پس از خطر بید پیر، شبی در امنیت گذراندند.',926],
[4,0,[911],'GM','الانور و فاسترد در وست‌مارچ خانه کردند و خاندان فربرنِ زیر برج‌ها از آنان پدید آمد.'],
[3,2463,[932],'A2','اسمیگول حلقه را از دئاگول خواست و پس از شنیدن پاسخ منفی، او را در کنار رود کشت.'],
[3,3019,[934],'E5','غان‌بوری‌غان راه کهنهٔ ارابه‌ها را به سواران نشان داد و خواست مردمانش دیگر شکار نشوند.'],
[3,3019,[939,29],'F6','گلئوینه برای تئودن واپسین سروده‌اش را ساخت. سواران هنگام گردش به دور گور شاه آن را خواندند.',810],
[3,3019,[940,28],'D5','دامرود و مابلونگ کنار فرودو و سم ماندند تا فارامیر به کمین سپاه جنوب رفت.',307],
[3,3018,[946,1],'B2','ارستور در شورای الروند دربارهٔ سپردن حلقه به تام بامبادیل پرسید.',1025],
[3,3019,[947],'E1','دویین‌هیر با پسرانش و کمانداران درهٔ سیاه به یاری میناس تیریت آمد.'],
[3,3019,[951],'E6','پس از نابودی شاه جادوپیشه، گوتموگ ذخیره‌های سپاه موردور را به میدان فراخواند.',315],
[3,3019,[952,532],'E10','دهان سائورون زره میتریل را پیش فرماندهان غرب گرفت تا آنان را به تسلیم وادارد.',325],
[3,3019,[953],'F7','هنگام بازگشت هابیت‌ها به بری، باتربر از ناامنی راه و کم شدن نگهبانان گفت.'],
[3,2941,[523,79,78,9],'H2','پس از ماجرای ترول‌ها، دو شمشیر گلامدرینگ و اورکریست و تیغهٔ کوتاه بیلبو از گنج بیرون آمدند.'],
[1,0,[524,529,119,160],'S21','بله‌گ با شمشیر سیاه خود بند تورین را برید. تورین هراسان او را کشت و بلتروندینگ با صاحبش به خاک سپرده شد. تیغه بعدها گورتانگ نام گرفت.'],
[1,456,[525,114,112],'S18','فینگولفین در نبرد تن‌به‌تن با مورگوت با رینگیل او را زخمی کرد.'],
[3,3019,[527,29],'C6','تئودن در مدوسلد شمشیر خود هروگریم را بازخواست و بار دیگر آن را به دست گرفت.',302],
[3,3019,[528,31],'C7','در نبرد هورنبرگ، ائومر با فریاد نام شمشیرش گوتوینه در کنار آراگورن جنگید.'],
[3,2941,[530,19],'H14','بارد با تیر سیاه نقطهٔ بی‌دفاع سینهٔ اسماگ را هدف گرفت.'],
[1,0,[1005,1006,151],'S15','پس از آشکار شدن ماجرای آلکوآلونده، تینگول کاربرد کوئنیا را ممنوع کرد. سینداری زبان رایج گفت‌وگو در بلریاند شد.'],
[0,0,[1009,113],'WR','فئانور شیوهٔ نوشتن تنگوار را گسترش داد. ارزش آوایی هر نشانه می‌توانست با زبان تغییر کند.'],
[1,0,[1010,162,1006],'S10','دائرون در دوریات نشانه‌های کیرت را برای نگارش زبان سیندار سامان داد.'],
[3,3019,[1007,1008,1010,2],'B5','در آرامگاه بالین، گندالف نوشتهٔ سنگ را به دو زبان خواند. کیرت خط نوشته است و خوزدول و زبان مشترک زبان‌های آن‌اند.',115],
[3,3019,[531,0,10],'B7','فرودو به دعوت گالادریل در آینه نگریست. تصویرهای آینه تضمین نمی‌کردند که هر آنچه دیده می‌شود رخ خواهد داد.'],
[3,3019,[533,27],'C1','یاران در آمون هن صدای شاخ بورومیر را شنیدند. شاخ شکسته بعدها در آب‌های آندوین یافت شد.',226],
[3,3019,[535,538,78,24],'D10','سم در گذرگاه شلوب با استینگ به عنکبوت حمله کرد و سپس برای ادامهٔ راه آذوقه و حلقه را برداشت.'],
[3,3019,[544,2,546,547],'E4','گندالف سوار بر شدوفکس برای نجات سواران گوندور از حملهٔ نزگول به بیرون شهر رفت.'],
[3,3019,[548,28],'D4','سم در ایتیلین برای نخستین بار یکی از مومک‌های سپاه جنوب را دید.'],
[3,2941,[549,9,545],'H6','پس از پناه گرفتن مسافران بر درختان در برابر وارگ‌ها، عقاب‌ها آنان را از آتش بیرون بردند.'],
[0,0,[539,112],'S8','اونگولیانت با مکیدن شیرهٔ دو درخت به ملکور در تاریک کردن والینور یاری داد.'],
[1,0,[540,119],'S21','تورین در گذرگاه کابِد اَن آراس از زیر به گلائورونگ ضربه زد.'],
[1,0,[541,118],'S24','ائارندیل در جنگ خشم آنکالاگون را از آسمان فرو افکند و پیکر اژدها بر برج‌های تانگورودریم افتاد.'],
[1,472,[563,132],'S20','سازمان سپاه اتحادیهٔ مایدروس در نبرد اشک‌های بی‌شمار فرو پاشید.'],
[3,2463,[562,0],'Y','شورای سفید شکل گرفت و سارومان به ریاست آن رسید.'],
[3,2941,[559],'H18','با پایان نبرد پنج سپاه، داین فرمانروایی پادشاهی زیر کوه را بر عهده گرفت.'],
[3,3019,[560,561,21,28,537],'F5','فارامیر عصای کارگزاری را به آراگورن سپرد و آن را از شاه بازگرفت. فرمانروایی دو پادشاهی در شخص آراگورن پیوند خورد.',501]
]
records48.push(
 [3,2941,[536,9,1,16],'H3','الروند حروف مهتابی نقشهٔ ترور را خواند و راز یافتن در پنهان آشکار شد.'],
 [3,2941,[80,9,16],'H16','بیلبو آرکن‌استون را از کوه بیرون برد تا برای پایان دادن به محاصره راهی برای گفت‌وگو باز کند.'],
 [3,3019,[82,0,10],'B8','گالادریل شیشه‌ای از نور ستارهٔ ائارندیل به فرودو بخشید.',216],
 [3,3018,[77,21],'B3','پیش از عزیمت یاران، تیغهٔ نارسیل را در ریوندل از نو ساختند و آراگورن آن را آندوریل نامید.'],
 [3,3019,[81,21],'E2','آراگورن در سنگ اورتانک با سائورون روبه‌رو شد و شمشیر بازساخته را به او نشان داد.'],
 [3,3021,[534,24,10],'F9','فرودو کار تکمیل کتاب سرخ را به سم سپرد.'],
 [3,3019,[1011,2],'B5','گندالف بر پل خزد‌دوم عصای خود را بر سنگ کوبید و پل زیر پای بالروگ شکست.',115])
for(const row of records48)record47(...row)
for(const [j,e]of times44.entries()){
 if(e.a===5)continue
 if(e.a===1&&e.year===510&&e.ids.includes(169))e.ref48=tg44('Pengolodh')
 if(e.a===1&&e.year===20&&e.ids.includes(162))e.ref48=tg44('Daeron')
 if(e.a===2&&e.year===3316&&e.ids.includes(230))e.ref48=tg44('Amandil')
 if(!e.source)e.source=e.ids.flatMap(i=>refs42[i]||[])[0]||''
 e.kind48=e.end48||e.until>e.year?'range':!e.year?'unknown':/حدود|تقریب|نزدیک/.test(e.y)?'approx':'exact'
}

const filmURLs48=['tt0120737','tt0167261','tt0167260','tt0903624','tt1170358','tt2310332'].map(k=>'https://www.imdb.com/title/'+k+'/').concat(urls47)
const source48=(w,label)=>ext(filmURLs48[w],label||work43(String(w)))
for(const [i,neighbors,place]of [[1026,[4,42,1022],45],[1027,[34,3],49],[1028,[4,5,1023],48]]){
 for(const j of neighbors)edge43(i,j,'در اقتباس')
 edge43(i,place,'قلمرو','چهره‌های مرتبط');(realms43[place]??=[]).push(i)
 addTime44(5,'حلقه‌های قدرت',notes42[i],[i,...neighbors],'اقتباس')
}
for(const [i,s,parts] of [[1026,2,[3,4,8]],[1027,2,[1,5,6,7]],[1028,1,[3,5,6]],[1028,2,[3,5]],[112,1,[1]],[115,1,[1]],[228,1,[4]],[8,2,[8]],[899,2,[4]]]){
 for(const n of parts){
  const e=episodes47[(s-1)*8+n-1]
  if(!e.ids.includes(i))e.ids.push(i)
 }
}
for(const e of times44)if(e.a===5){
 const i=e.ids[0]
 e.works48=Array.from(new Set((cast43[i]||[]).flatMap(r=>[...r[1]]))).sort()
 e.y=e.works48.map(s=>work43(s)).join('، ');e.year=0;e.kind48='screen';e.order48=Number(e.works48[0])+1
}
for(const e of episodes47){
 const ids=e.ids.filter(i=>isScreen42(i))
 if(!ids.length)continue
 addTime44(5,works43[e.s+6]+' · قسمت '+asFa(e.j+1)+' · '+e.title,e.desc,e.ids,'قسمت')
 Object.assign(times44.at(-1),{works48:[String(e.s+6)],episode48:e.j+1,kind48:'screen',order48:e.s+7+(e.j+1)/10})
}
for(const [w,ids,n]of [
 [4,[96,11],'تائوریل با لگولاس در پی اورک‌ها از قلمرو جنگلی خارج می‌شود.'],
 [5,[96,264],'در ریون‌هیل، تائوریل و کیلی با بولگ روبه‌رو می‌شوند.'],
 [4,[280,279,19],'آلفرید به فرمانروای شهر دریاچه برای مقابله با نفوذ بارد مشورت می‌دهد.'],
 [5,[280,282,283,19],'پس از ویرانی شهر دریاچه، سیگرید و تیلدا همراه بازماندگان‌اند. آلفرید می‌کوشد سهمی از طلا را برای خود بردارد.'],
 [0,[1012,27,21],'در آمون هن، لورتز با تیر به بورومیر حمله می‌کند و به دست آراگورن کشته می‌شود. این نام در کتاب نیامده است.'],
 [2,[1013,28],'مادریل در عقب‌نشینی از اوسگیلیات مجروح می‌شود و گوتموگ او را می‌کشد.']
]){
 addTime44(5,work43(String(w)),n,ids,'صحنهٔ فیلم')
 Object.assign(times44.at(-1),{works48:[String(w)],kind48:'screen',order48:w+1.1})
}
forItem44.clear()
times44.forEach((e,j)=>{
 if(j in merged47)return
 for(const i of e.ids){
  if(!forItem44.has(i))forItem44.set(i,[])
  forItem44.get(i).push(j)
 }
})
for(const [id,[src]]of Object.entries(scholarship48)){
 const i=+id
 if(!refs42[i].includes(src))refs42[i].push(src)
 if(!pages42[src].includes(i))pages42[src].push(i)
}
const kinds48={exact:'سال مشخص',range:'بازهٔ زمانی',unknown:'بدون سال',approx:'تقریبی',screen:'اقتباس'}
function matchesYear48(e,y,t){
 if(e.a>=5||!e.year||!y)return false
 return e.year===y||e.year<=y&&(e.end48>=y||e.until>=y)
}
function citation48(e){
 if(e.source==='WAR412')return a411('cinema/rohirrim','جنگ روهیریم · سینما')+a411('refs/WAR412','منبع')
 if(e.works48)return (e.ep49!==undefined?episode47(episodes47[e.ep49],true):e.works48.map(w=>source48(w)).join(' '))
 const src=sources42[e.source]?'<a class="link" href="#refs/'+e.source+'">'+sourceLabel42(e.source)+'</a>':''
 const same=e.a>=0&&e.a<5&&e.kind48==='exact'?'<a class="chip" href="#time/'+e.a+','+e.year+'">همان سال · '+asFa(e.year)+'</a>':''
 return same+src+(e.ref48?ext(e.ref48,'مأخذ تاریخ'):'')+(e.note48?'<small>'+esc(e.note48)+'</small>':'')
}
function calendarTools48(a){
 const row=document.createElement('div');row.className='flow calendar48'
 $('watch44').before(row)
 function select(label,id,opts){
  const s=document.createElement('select');s.id=id;s.setAttribute('aria-label',label)
  s.add(new Option(label,''));for(const [v,t]of opts)s.add(new Option(t,v))
  s.onchange=()=>$('when').oninput();row.append(s);return s
 }
 if(a!==5){
  const kind=select('دقت تاریخ','precision48',Object.entries(kinds48).filter(([k])=>a===-1||k!=='screen'))
  const scope=select('نوع روایت','scope416',[['event','تاریخ کتاب‌ها'],['stop','ایستگاه‌های سفر'],['screen','اقتباس']].filter(([key])=>a===-1||key!=='screen'))
  kind.add(new Option('روز مشخص','day'))
  kind.add(new Option('بازهٔ روزها','days'))
  kind.add(new Option('فقط ترتیب سفر','sequence'))
  return e=>(!scope.value||scope.value===(e.a===5?'screen':e.station414?'stop':'event'))&&(!kind.value||(kind.value==='day'?e.date416.accuracy==='روز مشخص':kind.value==='sequence'?e.date416.accuracy==='ترتیب سفر':kind.value==='days'?e.date416.accuracy==='بازهٔ روزها':kinds48[kind.value]===e.date416.accuracy))
 }
 const w=select('فیلم یا فصل','work48',works43.map((t,j)=>[j,work43(String(j))]).concat([['war','جنگ روهیریم']]))
 const n=select('قسمت','ep48',Array.from({length:8},(_,i)=>[i+1,'قسمت '+num(i+1)]))
 w.onchange=()=>{n.disabled=w.value==='war'||w.value!==''&&+w.value<6;if(n.disabled)n.value='';$('when').oninput()}
 $('when').placeholder='اثر، شخصیت یا عنوان قسمت'
 return e=>e.a===5&&(!w.value||e.works48.includes(w.value))&&(!n.value||e.episode48===+n.value)
}


;'use strict'
milestones.push(['۴.۸.۰','سال‌ها و روایت‌ها','بازه‌های زمانی، مأخذ رویدادها، شخصیت‌های ارگیون و نومه‌نور و مقایسهٔ دونفره','time'])
Object.assign(also46,{1021:'برونوین|برون‌وین|بران‌وین',1024:'والدرِگ|والدرگ',1028:'والاندیل سریال|والاندیل نگهبان دریا|Valandil of Numenor|Valandil of the Sea Guard'})
Object.assign(actorNotes43,{
 c480:'نیا تاول نقش استرید را در بخش مربوط به پناهندگان سرزمین‌های جنوبی بازی می‌کند.',
 c481:'آملیا کنورثی در نقش میردانیا یکی از آهنگران کارگاه کله‌بریمبور است.',
 c482:'الکس تارنت در نقش والاندیل از همراهان ایسیلدور در سفر دریایی نومه‌نور است.'
})
function reading48(i,roles,src,tabs,gallery){
 const entry=scholarship48[i]
 if(entry){
  const [ref,note]=entry
  const fact=main.querySelector('.part45 .fact44')||main.querySelector('.part45')
  fact.insertAdjacentHTML('afterend','<section class="context48"><b>آنچه از زمان زندگی می‌دانیم</b><p>'+esc(note)+'</p>'+(timeContext49[i]?'<p>'+esc(timeContext49[i])+'</p>':'')+'<a class="link" href="#refs/'+ref+'">'+esc(sourceLabel42(ref))+'</a> '+(historicalLinks410[i]?ext(historicalLinks410[i],'شواهد تاریخی و منابع بیشتر'):'')+'</section>')
 }
 const count=new Set(roles43(i).map(r=>r[2]).filter(Boolean)).size
 if(count){
  const repeat=roles.querySelector('.portrayals43 .frames43')
  if(repeat){
   const disclosure=document.createElement('details')
   disclosure.innerHTML='<summary>فهرست کامل اجراها و منابع</summary>'
   repeat.replaceWith(disclosure);disclosure.append(repeat)
  }
 }
 const quick=document.createElement('button')
 quick.className='chip open48';quick.textContent='گالری · '+num(1+count+(roleArt412[i]?1:0))+' تصویر'
 quick.onclick=()=>{
  tabs.children[2].click();gallery.open=true
  if(count&&!gallery.lastElementChild.childElementCount)gallery.querySelector('.flow button:nth-child(2)')?.click()
  requestAnimationFrame(()=>{gallery.querySelector('summary').focus({preventScroll:true});gallery.scrollIntoView({block:'start'})})
 }
 main.querySelector('.card .pad')?.append(quick)
 gallery.addEventListener('click',e=>{
  const b=e.target.closest('button.chip')
  if(b)history.replaceState({...history.state,gallery48:b.textContent},'')
 })
 const prev=history.state?.gallery48
 if(prev){
  const b=[...gallery.querySelectorAll('button.chip')].find(b=>b.textContent===prev)
  if(b){gallery.open=true;b.click()}
 }
}
function compare48(){
 const m=main.querySelector('.matrix'),bar=main.querySelector('.sticky45')
 if(!m||!bar||bar.children.length<3)return
 const row=document.createElement('div');row.className='pair48 flow'
 bar.before(row)
 const list=[...bar.children].map(b=>b.textContent)
 const prefix=document.createElement('small');prefix.textContent='مقایسه با '+list[0];row.append(prefix)
 const pick=j=>{
  m.parentNode.scrollLeft=0
  for(const group of [bar,...m.querySelectorAll('.duo')]){
   for(const [n,x]of [...group.children].entries())x.classList.toggle('skip48',n!==j&&n>0)
  }
  for(const b of row.querySelectorAll('button'))b.setAttribute('aria-pressed',+b.value===j)
  history.replaceState({...history.state,pair48:j},'');$('different45')?.dispatchEvent(new Event('change'))
 }
 for(let i=1;i<list.length;i++){
  const b=document.createElement('button');b.className='chip';b.value=i;b.textContent=list[i]
  b.onclick=()=>pick(i);row.append(b)
 }
 pick(Math.min(consumePair49()||history.state?.pair48||1,list.length-1))
}
function tree48(){
 const svg=$('kin');if(!svg)return
 const wrap=svg.parentNode,mini=document.createElement('div')
 mini.className='mini48'
 const rect=document.createElement('span');mini.append(rect)
 const nodes=[...svg.querySelectorAll('a')],box=svg.viewBox.baseVal
 for(const node of nodes){
  const r=node.querySelector('rect'),dot=document.createElement('i')
  dot.style.left=((+r.getAttribute('x')+71)*100/box.width)+'%'
  dot.style.top=((+r.getAttribute('y')+21)*100/box.height)+'%'
  mini.append(dot)
 }
 mini.setAttribute('aria-hidden','true');wrap.before(mini)
 const button=document.createElement('button');button.className='link';button.textContent='مرکز روی فرد انتخابی'
 $('fitTree').after(button)
 button.onclick=()=>{
  const node=nodes.find(n=>n.getAttribute('href')===location.hash)||nodes[0]
  if(!node)return
  const b=node.getBoundingClientRect(),r=wrap.getBoundingClientRect()
  wrap.scrollLeft+=b.left+b.width/2-r.left-r.width/2
  wrap.scrollTop+=b.top+b.height/2-r.top-r.height/2
 }
 const sync=()=>{
  const a=wrap.getBoundingClientRect(),s=svg.getBoundingClientRect()
  mini.hidden=s.width<=a.width+2
  if(mini.hidden)return
  rect.style.width=Math.min(100,100*wrap.clientWidth/s.width)+'%'
  rect.style.left=Math.max(0,100*(a.left-s.left)/s.width)+'%'
 }
 mini.onclick=e=>{const r=mini.getBoundingClientRect();wrap.scrollLeft+=(e.clientX-r.left)/r.width*svg.getBoundingClientRect().width+svg.getBoundingClientRect().left-wrap.getBoundingClientRect().left-wrap.clientWidth/2}
 wrap.addEventListener('scroll',sync,{passive:true})
 const obs=new ResizeObserver(()=>{if(!wrap.isConnected)obs.disconnect();else sync()})
 obs.observe(svg);obs.observe(wrap);sync()
}
function conflict48(editor,draft,original,restore,keep,discard){
 const p=document.createElement('section');p.id='conflict48';p.className='context48'
 const old=JSON.parse(original)[0],local=JSON.parse(draft)[0].slice(0,1500)
 const controls=[...editor.querySelectorAll('input,textarea,button:not([onclick])')].filter(b=>b.id!=='close43')
 p.innerHTML='<b>دو متن متفاوت برای این مدخل دارید</b><p>متن ذخیره‌شده</p><pre>'+esc(old)+'</pre><p>پیش‌نویس این دستگاه</p><pre>'+esc(local||'متن خالی')+'</pre><div class="flow"></div>'
 $('memo43').parentElement.before(p)
 for(const x of controls)x.disabled=true
 for(const [n,t]of ['متن ذخیره‌شده','پیش‌نویس','هر دو متن'].entries()){
  const b=document.createElement('button');b.className='chip';b.type='button';b.textContent=t
  b.onclick=()=>{
   if(n===2){
    const id=editor.dataset.id
    const copies=desk43.copies48??={}
    ;(copies[id]??=[]).push(local)
    if(!write43())return
    renderCopies48(id,editor);refreshNotes49()
   }
   for(const x of controls)x.disabled=false
   p.remove();restore(n===1?draft:original)
   if(n===1)keep();else discard()
  };p.lastChild.append(b)
 }
}
function renderCopies48(i,editor){
 $('copies48')?.remove()
 const texts=desk43.copies48?.[i]
 if(!texts?.length)return
 const panel=document.createElement('details');panel.id='copies48';panel.className='context48'
 panel.innerHTML='<summary>نسخه‌های نگه‌داشته‌شده · '+num(texts.length)+'</summary>';copyButtons49(panel,editor,i,texts)
 editor.append(panel)
}
function validCopies48(x){
 return x===undefined||x&&typeof x==='object'&&!Array.isArray(x)&&Object.entries(x).every(([k,v])=>String(+k)===k&&!!data[k]&&Array.isArray(v)&&v.every(s=>typeof s==='string'&&s.length<=1500))
}
function imageState48(a,k){
 const img=$('inside').querySelector('img'),hint=document.createElement('small')
 hint.id='imageStatus48';hint.setAttribute('role','status');a.before(hint)
 if(localApp){hint.textContent='اصل تصویر در برنامه است';return}
 if(location.protocol==='file:')return
 const show=({original,preview})=>{
  if(!hint.isConnected)return
  retry.hidden=original
  hint.textContent=original?'اصل تصویر روی دستگاه ذخیره شده':preview?'فقط پیش‌نمایش روی دستگاه است':'برای دریافت اصل تصویر به اینترنت نیاز دارید'
  a.hidden=!original&&!navigator.onLine
 }
 const query=()=>{
  const worker=navigator.serviceWorker?.controller
  if(!worker){hint.textContent=navigator.onLine?'دریافت فایل اصلی':'اتصال را بررسی کنید';return}
  const channel=new MessageChannel();channel.port1.onmessage=e=>{show(e.data);channel.port1.close()}
  worker.postMessage({image48:'img/'+k+'.webp'},[channel.port2])
 }
 const retry=document.createElement('button');retry.type='button';retry.className='chip';retry.hidden=true
 retry.textContent='تلاش دوباره';retry.id='retry49';hint.after(retry)
 const refresh=async()=>{
  if(!hint.isConnected||!img||retry.disabled)return
  if(!navigator.onLine){query();return}
  retry.disabled=true
  try{
   const url=new URL(a.href);url.searchParams.set('refresh',Date.now())
   const response=await fetch(url,{cache:'reload'})
   if(!response.ok||response.headers.has('X-Atlas-Image'))throw Error()
   if(!hint.isConnected)return
   img.src=url.href;img.addEventListener('load',query,{once:true})
  }catch{hint.textContent='تصویر دریافت نشد. دوباره تلاش کنید.';retry.hidden=false}
  finally{retry.disabled=false}
 }
 retry.onclick=refresh
 query();img?.addEventListener('load',query,{once:true})
 const controller=new AbortController(),clean=()=>controller.abort()
 box.addEventListener('close',clean,{once:true})
 window.addEventListener('online',()=>{if(!hint.isConnected)return;query();if(!retry.hidden||a.hidden||!img?.naturalWidth)refresh()},{signal:controller.signal})
 window.addEventListener('offline',query,{signal:controller.signal})
 if(img)img.addEventListener('error',()=>{if(hint.isConnected)hint.textContent='تصویر بارگیری نشد. دسترسی به اینترنت را بررسی کنید.'},{once:true})
 a.onclick=async e=>{
  e.preventDefault()
  if(a.dataset.busy)return
  a.dataset.busy='1'
  try{
   const r=await fetch(a.href)
   if(!r.ok||r.headers.has('X-Atlas-Image'))throw Error()
   const blob=await r.blob(),b=document.createElement('a')
   const head=new Uint8Array(await blob.slice(0,12).arrayBuffer())
   if(String.fromCharCode(...head.slice(0,4))!=='RIFF'||String.fromCharCode(...head.slice(8))!=='WEBP')throw Error()
   b.href=URL.createObjectURL(blob);b.download=a.download;b.click();setTimeout(()=>URL.revokeObjectURL(b.href),30000);query()
  }catch{hint.textContent='اصل تصویر در دسترس نیست. اتصال را بررسی کنید و دوباره تلاش کنید.'}
  finally{delete a.dataset.busy}
 }
}
function finish48(){
 if(page==='compare')compare48()
 if(page==='tree')tree48()
 if(page==='home'){
  const j=main.querySelector('.journeys')
  if(j)j.insertAdjacentHTML('beforebegin','<section class="new48"><div class="line"><h2>از میان سرگذشت‌ها</h2><a href="#road" class="link">نسخهٔ ۴.۱۹ ←</a></div><div class="short48">'+[[10,'فرودو'],[24,'سم'],[21,'آراگورن'],[11,'لگولاس']].map(([i,t])=>'<a href="#item/'+i+'">'+img('face'+i,t)+'<span>'+t+'</span></a>').join('')+'</div><small>پرتره‌های هنری با هوش مصنوعی</small></section>')
 }
 if(page==='item'&&!protect()){
  const id=+location.hash.split('/')[1]
  if(data[id]&&!bios[id]&&forItem44.has(id)&&!main.querySelector('a[href="#time/i'+id+'"]'))main.querySelector('.card .pad')?.insertAdjacentHTML('beforeend','<a class="chip" href="#time/i'+id+'">گاه‌شمار این مدخل ←</a>')
 }
 if(page==='time')for(const e of main.querySelectorAll('.calendar48 select'))e.addEventListener('change',()=>memo45())
}


;'use strict'
// Extend the published indexes after the old calendar has assigned all permanent IDs.
milestones.push(['۴.۹.۰','پیوند روایت‌ها','از اشیای آردا تا تاریخچهٔ آن‌ها، چهره‌های تازه، راهنمای کامل قسمت‌ها و مدیریت نسخه‌های یادداشت','time'])
function cite49(i,...codes){
 for(const c of codes){
  if(!(refs42[i]??=[]).includes(c))refs42[i].push(c)
  if(!(pages42[c]??=[]).includes(i))pages42[c].push(i)
 }
}
const ranger49=1029
data[ranger49]=['شخصیت','مابلونگِ ایتیلین','Mablung of Ithilien','ارباب حلقه‌ها','تکاور گوندور که همراه دامرود از فرودو و سم مراقبت کرد.']
bios[ranger49]=['انسان',[],[],[],'','',['Gondor','Ithilien'],'',['ta']]
facts43[ranger49]=['مرد',null,'تکاور ایتیلین','Mablung (Ranger of Ithilien)']
notes42[ranger49]='در نبرد با سپاه جنوب، فارامیر نگهبانی از دو هابیت را به مابلونگ و دامرود سپرد. مابلونگ در گفت‌وگو با آنان از کار تکاوران در ایتیلین و مراقبت از مرزهای گوندور گفت. پس از نبرد دشت‌های پله‌نور، در طلایهٔ سپاه غرب خطر کمین را تشخیص داد.'
aliases[ranger49]='مابلونگ تکاور ایتیلین ایتلی‌ین Mablung Ranger of Ithilien Mablung of Gondor'
aliases[161]=(aliases[161]||'')+' مابلونگ دوریات Mablung of Doriath'
ids43.push(ranger49)
addFace(ranger49,'face1029')
for(const i of [128,130,139,152,1029,759,260,886,287,288,321,959])photos['face'+i][4]='اطلس ۴.۹ · هوش مصنوعی'
cite49(ranger49,'D4','E10');cite49(940,'D4')
for(const j of [940,28,10,24])edge43(ranger49,j,'همراهی')
for(const j of [55,493]){
 edge43(ranger49,j,'قلمرو','چهره‌های مرتبط')
 ;(realms43[j]??=[]).push(ranger49)
}
const namesakes49={161:1029,1029:161}
const paired49={
 0:[63],1:[517],2:[551],3:[65,83],4:[69],5:[552],6:[553,551],
 92:[517],143:[517,519],144:[517,519],174:[554],176:[68,83],
 217:[84,94],219:[72,73,74,522,94],224:[84],349:[67,558,93,97],
 624:[521,75],768:[87,90,91,95],771:[87],780:[1029,493],787:[70],
 861:[517],884:[87],892:[521,75],1518:[517,518],1565:[1029,10,24,493]
}
for(const [j,ids] of Object.entries(paired49))link48(+j,...ids)
Object.assign(times44[1565],{source:'D4',y:'۷ مارس ۳۰۱۹',day46:307})
function event49(a,y,ids,source,n,extra={}){
 record47(a,y,ids,source,n)
 const e=times44.at(-1)
 Object.assign(e,{kind48:y?'exact':'unknown'},extra)
 for(const i of ids)cite49(i,source)
 return e
}
event49(3,3019,[1029,493,55],'E10','در راه دروازهٔ سیاه، پیشاهنگان مابلونگ کمین اورک‌ها و شرقی‌ها را در ایتیلین کشف کردند.')
event49(1,496,[759,760,119],'CH','تورین پس از سقوط نارگوتروند، در تالار برودا از آئِرین سراغ مادر و خواهرش را گرفت. پس از رفتن او، شعله‌های آتش از تالار برخاست.',{ref48:tg44("Brodda\'s_hall"),note48:'سال بازگشت تورین به دورلومین است. تاریخ مستقلی برای مرگ آئِرین ثبت نشده است.'})
event49(1,486,[260,258,259,119],'CH','ایبون از دست گروه تورین گریخت. خیم از تیر آندروگ زخم خورد و در خانهٔ میم جان سپرد.',{ref48:tg44('Ibun'),note48:'سال از تاریخ مرگ خیم به دست آمده است.'})
event49(3,2000,[886,885],'RO','فرام، پسر فرومگار، اسکاتا را کشت. نزاع بر سر گنج اژدها میان او و دورف‌ها بالا گرفت.',{kind48:'approx',y:'حدود ۲۰۰۰',note48:'تاریخ تقریبی دوران فرام است. سال دقیق کشتن اژدها و مرگ او معلوم نیست.',ref48:tg44('Fram')})
event49(0,1185,[126,128],'SH','فینوه پس از مرگ میریل با ایندیس از وانیار ازدواج کرد.',{note48:'طبق گاه‌شماری سال‌های درختان در سالنامه‌های آمان. این عدد را نباید سال خورشیدی خواند.',ref48:tg44('Timeline/Years_of_the_Trees')})
event49(0,1162,[152,553,551],'S5','تله‌ری به سروری اولوه با کمک نولدور ساختن بندر آلکوآلونده را آغاز کردند.',{note48:'تاریخ در تقویم درختان به ساخت بندر مربوط است.',ref48:tg44('Alqualondë')})
event49(1,460,[756,757],'S19','گورلیم با دیدن سیمای آیلینل در دام سائورون افتاد. وعدهٔ دیدار دوبارهٔ همسرش فریبی برای یافتن یاران باراهیر بود.',{note48:'تاریخ مربوط به سرنوشت گورلیم است. آیلینل پیش از این رویداد کشته شده بود.'})
event49(1,472,[744,172],'S20','در آستانهٔ نبرد اشک‌های بی‌شمار، گلمیر پسر گویلین را پیش صف سپاه کشتند. گویندور با دیدن سرنوشت برادرش حمله کرد.',{note48:'رویداد خانوادگی است و حضور گویلین در میدان را نشان نمی‌دهد.'})
event49(3,2569,[889,323,888],'RO','برگو ساخت مدوسلد را به پایان رساند. بالدور برادر ائوفور در جشن تالار سوگند خورد راه مردگان را بپیماید.',{note48:'تاریخ جشن از سال‌شمار ضمیمهٔ ب است. از این گزارش نمی‌توان حضور ائوفور را قطعی دانست.'})
event49(2,0,[75,76,3,49,34],'RI','سائورون پس از تصرف ارگیون، هفت حلقه را به دورف‌ها و نه حلقه را به آدمیان داد. روایت خاندان دورین دربارهٔ نخستین حلقه متفاوت است.')
event49(3,0,[66,555,556,557],'PR','پیش از استقرار در شایر، هارفوت‌ها، استورها و فالوهیدها از راه‌های متفاوت از کوه‌های مه‌آلود گذشتند. این کوچ‌ها هم‌زمان نبودند.')
event49(3,3018,[92,9,10,46],'B1','پس از جشن تولد بیلبو در سال ۳۰۰۱ و واگذاری حلقه، فرودو سال‌ها در شایر ماند. در ۳۰۱۸ دو خویشاوند در ریوندل دوباره به هم رسیدند.',{source:'B1'})
cite49(92,'A1')
event49(3,3019,[88,89,1,22,21,5,550],'AA','با ازدواج آراگورن و آرون، دو شاخهٔ خاندان نیم‌الفان، از راه الروس و الروند، بار دیگر به هم رسیدند. آراگورن از نسل الندیل بود.',{note48:'الندیل به سبب پیوند تبار در اینجا آمده است.'})
event49(3,3018,[11,17,90,23,14,91,95],'B2','لگولاس از سوی تراندویل و گیملی همراه پدرش گلوین به ریوندل آمدند. حضور لگولاس در فیلم‌های هابیت افزودهٔ اقتباس است.')
event49(1,0,[118,517,518,519,745,746,747],'S24','گوهر بازمانده از گردنبند دوریات همراه الوینگ به وینگیلوت رسید. ائارندیل آن را بر پیشانی بست و با سه دریانورد به غرب رفت.')
event49(3,0,[93,94,97,558,2],'IZ','در گاه‌شماری رایج، جادوگران در دوران سوم از دریا می‌رسند. برای مقایسه با فشرده‌سازی زمان در سریال، به روایت اقتباس‌ها بروید.')
// Old film and episode URLs must not move when a new episode is added.
for(const ep of episodes47){
 const work=String(ep.s+6),n=ep.j+1
 let e=times44.find(t=>t.episode48===n&&t.works48?.includes(work))
 if(!e){
  addTime44(5,works43[ep.s+6]+' · قسمت '+asFa(n)+' · '+ep.title,ep.desc,ep.ids,'قسمت')
  e=times44.at(-1)
  Object.assign(e,{works48:[work],episode48:n,kind48:'screen',order48:ep.s+7+n/10})
 }
 e.title49=ep.en;e.ep49=ep.s*8+ep.j
 for(const i of ep.ids)for(const [actor,w,k,role,url]of roles43(i)){
  if((k==='5r'?work!=='6':w!==work)||!actor||!k||!role?.startsWith('قسمت '+asFa(n))||ep.frames.some(x=>x[3]===k))continue
  ep.frames.push([i,work,n,k,photos[k][1],url])
 }
}
forItem44.clear()
times44.forEach((e,j)=>{
 if(j in merged47)return
 for(const i of e.ids){
  if(!forItem44.has(i))forItem44.set(i,[])
  forItem44.get(i).push(j)
 }
})

// Distinguish dates for the subject from relatives, textual variants and undated lives.
const timeContext49={
 36:'دورین سوم با عصر حلقه‌ها پیوند دارد و دورین ششم در ۱۹۸۰ دوران سوم کشته شد. در فاصلهٔ این دو، برای فرمانروایی دورین چهارم سال مشخصی در ضمیمه نیامده است.',
 128:'در سالنامه‌های آمان برای پیوند ایندیس با فینوه سالی ثبت شده است. آن را از تاریخ تولد یا مرگ او جدا بخوانید.',
 130:'در این روایت، بازگشت فینارفین به آمان نشانهٔ زمانی ماست. ائارون در شمار تبعیدیان بلریاند نیست.',
 131:'آخرین گفت‌وگو دربارهٔ پسران پیش از حرکت نولدور رخ می‌دهد. زندگی نردانل پس از این جدایی در این روایت دنبال نمی‌شود.',
 139:'تصمیم آنایره به ماندن، هم‌زمان با جدایی خاندان‌های نولدور است. بازگشت فینارفین رویداد جداگانه‌ای است.',
 152:'تأسیس بندر و کشتار خویشاوندان دو رویداد جدا در زندگی اولوه‌اند. سال بنیان‌گذاری بندر از سالنامه‌های آمان گرفته شده است.',
 153:'این تبارنامه میان المو و نیملوت دو نسل، گالادهون و گالاتیل، قرار می‌دهد. نشانی از طول عمر المو در آن نیست.',
 170:'پسر آرانوه از تبار نولدورِ گوندولین و از سوی مادر خویشاوند مردم ساحل بود. دیدار با تور به زندگی پسر تعلق دارد.',
 201:'آراگورن در ۱۲۰ دوران چهارم درگذشت. بنا بر پیش‌گفتار، نگارش این روایت پس از آن بود. این تنها حد زمانی تألیف است.',
 233:'در ترانهٔ گیملی در موریا، ستارگان همچون تاجی بر فراز تصویر دورین در آب دیده می‌شوند. زبان ترانه برای تعیین تاریخ بنیاد شهر کافی نیست.',
 234:'در نسبت دادن ساخت بناها یا جنگ‌ها به او باید میان نام مشترک شاهان و اشارهٔ صریح به دارندهٔ دوم نام فرق گذاشت.',
 235:'سال ۱۹۸۰ دوران سوم به مرگ دورین ششم مربوط است. از این سال نمی‌توان پایان پادشاهی پنجم را حساب کرد.',
 237:'این روایت به آیندهٔ خاندان پس از جنگ حلقه می‌پردازد. خبر بازسازی خزد‌دوم روزشمار فتح شهر را در اختیار نمی‌گذارد.',
 260:'ملاقات با گروه تورین را می‌توان با سال مرگ خیم تطبیق داد. سخن میم دربارهٔ آخرین بازمانده بودنش فقط نشان می‌دهد که از ایبون بیشتر زیست.',
 691:'این شاخه بر روایت خویشاوندی کله‌بورن با تینگول تکیه دارد. آن را با تبارنامهٔ متفاوتی که کله‌بورن را از تله‌ری آمان می‌داند در هم نیامیزید.',
 692:'در این شاخه، گالاتیل از جانب دخترش نیملوت، نیای الوینگ است. تاریخ تولد الوینگ سن پدربزرگ را مشخص نمی‌کند.',
 693:'نخستین پادشاهی نومه‌نور با الروس آغاز می‌شود. دختر او در شاخهٔ خواهران و برادران واردامیر آمده و سال مستقلی کنار نامش نیست.',
 694:'مانوندیل در نسل بعد از الروس است. عنوان شاه و تاریخ‌های جانشینی واردامیر به برادرش منتقل نمی‌شود.',
 695:'فهرست فرزندان در پایان نام او را می‌آورد. این سکوت دربارهٔ فرزندانش دلیل بی‌فرزندی نیست.',
 696:'پاسخ فینرود به گالادریل دربارهٔ نداشتن وارث، از جدایی او و آماریه در تبعید خبر می‌دهد. دیدار دوبارهٔ آن دو تاریخ مستقلی در این فصل ندارد.',
 707:'ردّ این شاخه از راه بلدیس به خاندان بئور می‌رسد. در جدول، شجره از سرگذشت خود آراخون مفصل‌تر است.',
 714:'گیلدیس دو پسر به نام‌های گالدور و گوندور داشت. با جدا کردن گالدور و گوندور در نمودار می‌توان شاخهٔ هورین را از شاخهٔ خویشاوندان هالت بازشناخت.',
 737:'ماندن فیندیس در آمان پس از مرگ پدر، ترتیب رخدادها را روشن می‌کند. تاریخ پایان زندگی او در شیبولت نیامده است.',
 738:'در پروندهٔ نام‌ها، ایریمه و لالونده نام‌های یک تن‌اند. کوچ او همراه نزدیکانش به بلریاند از بازگشت فینارفین جداست.',
 743:'دو نسلِ استاد و شاگرد، ماهتان و فئانور، پیش از ساخت سیلماریل‌ها با یکدیگر پیوند داشتند. زمان آموزش به سال مشخصی محدود نیست.',
 744:'ماجرای گلمیر و گویندور سرگذشت خانواده را به نبرد سال ۴۷۲ پیوند می‌دهد. در این فصل از سرنوشت پدر گزارشی در دست نیست.',
 745:'او یکی از همراهان سفر دریایی به غرب بود. پای نهادن به ساحل و رفتن به پیشگاه والار کار خود ائارندیل بود.',
 746:'پس از رسیدن کشتی، ائارندیل از همراهان خواست بر عرشه بمانند. تاریخ جداگانه‌ای برای زندگی ارلونت پیش از سفر ذکر نشده است.',
 747:'در پایان روایت، همراهان ائارندیل با کشتی دیگری به شرق بازگردانده شدند. سفر آسمانی وینگیلوت را از این بازگشت جدا بخوانید.',
 754:'جدا شدن ناندور در شرق کوه‌های مه‌آلود پیش از آمدن گروهی از بازماندگانشان به بلریاند بود. نخستین کوچ با لنوه و کوچ بعدی با دنتور پیوند دارد.',
 757:'آنچه در پنجره دیده شد، تصویر فریبنده‌ای بود که برای به دام انداختن گورلیم ساخته بودند. سال گرفتاری او آخرین تاریخ قطعی زندگی آیلینل نیست.',
 759:'در گاه‌شمار سال ۴۹۶ برای بازگشت تورین درج شده است. آنچه تورین از دور دید آتش بود و برداشت او از سرنوشت آئِرین جداگانه گزارش می‌شود.',
 805:'زندگی ملکه با دورهٔ شاهی تارانون فالاستور در گوندور پیوند دارد. سال اخراج او از شهر در این روایت نیامده است.',
 864:'در زنجیرهٔ نسب، نومندیل پیش از آماندیل و الندیل قرار می‌گیرد. رویدادهای واپسین سال‌های نومه‌نور به نسل پسر و نوه‌اش تعلق دارد.',
 866:'زندگی این خواهر و برادر در آغاز خاندان امیران دول آمروت جای می‌گیرد. تاریخ‌های امارت گالادور دورهٔ زندگی گیلمیت نیست.',
 869:'در داستان آلداریون و ارندیس، آلماریان مادر دریانورد است. رسم شاخهٔ سبز را در پیوند با عزیمت کشتی‌ها دنبال کنید.',
 886:'پس از کوچ فرومگار به شمال، فرام در همان سرزمین فرمان راند. حدود سال ۲۰۰۰ را برای یافتن دورهٔ او به کار ببرید.',
 889:'خاندان ائوفور در آلدبورگ ماند. جشن ساخت مدوسلد نشان می‌دهد مرکز فرمانروایی پدرش چه زمانی در ادوراس استوار شد.',
 1029:'هر دو حضور شناخته‌شده در سال ۳۰۱۹ دوران سوم است. تاریخ زادروز و مرگ تکاور در این دو فصل نیامده است.'
}
scholarship48[1029]=['D4','مابلونگ از تکاوران گوندور بود. او با مابلونگِ الف، سردار تینگول در دوران اول، هم‌نام است.']
cite49(233,'B4');cite49(201,'AA');cite49(889,'RO');cite49(757,'S19')
const region49={
 576:[6,'نمای کلی آردا','آردا تمام جهان این نقشه را در بر می‌گیرد.'],
 588:[6,'دریاچهٔ بزرگ در آردای کهن','آلمارن پیش از ویرانی دو چراغ قرارگاه والار بود. خشکی‌ها دگرگون شده‌اند و این نقشه فقط برای شناخت گسترهٔ جهان است.'],
 606:[1,'درهٔ سیریون در بلریاند','تول سیریون، در گذرگاه میان کوه‌های سایه و بلندی‌های دورتونیون، پس از تصرف سائورون جزیرهٔ گرگینه‌ها نام گرفت.']
}

;'use strict'
Object.assign(twins46,{161:'الف · دوریات',1029:'انسان · تکاور گوندور'})
Object.assign(also46,{161:'مابلونگ|مابلونگ دوریات|Mablung of Doriath',1029:'مابلونگ|مابلونگ تکاور|مابلونگ ایتیلین|Mablung|Mablung the Ranger|Mablung of Gondor'})
let nextPair49
function compareGo49(ids,j){
 const hash='#compare/'+ids.join(',')
 if(hash===location.hash)return
 nextPair49=ids.length>2?{hash,j}:null
 location.hash=hash
}
function consumePair49(){
 const target=nextPair49;nextPair49=null
 return target?.hash===location.hash?target.j:null
}
function copyButtons49(panel,editor,i,texts){
 for(const [index,t]of texts.entries()){
  const p=document.createElement('section');p.innerHTML='<pre>'+esc(t||'متن خالی')+'</pre><div class="flow"><button type="button" class="chip">بازیابی در ویرایشگر</button><button type="button" class="link">حذف این نسخه</button></div>'
  const [read,remove]=p.querySelectorAll('button')
  read.onclick=()=>{
   if($('conflict48'))return
   const memo=$('memo43')
   if(memo.value&&memo.value!==t&&!confirm('متن ویرایشگر جایگزین شود؟ برای ثبت نهایی «ذخیره» را بزنید.'))return
   memo.value=t;memo.dispatchEvent(new Event('input',{bubbles:true}));memo.focus()
  }
  remove.onclick=()=>{
   if($('conflict48')||!confirm('این نسخه از دستگاه حذف شود؟ یادداشت اصلی تغییر نمی‌کند.'))return
   const remaining=texts.filter((_,n)=>n!==index)
   if(remaining.length)desk43.copies48[i]=remaining
   else delete desk43.copies48[i]
   if(write43()){
    renderCopies48(i,editor)
    if($('copies48'))$('copies48').open=true
    refreshNotes49()
   }
  }
  panel.append(p)
 }
}
function refreshNotes49(){
 const q=$('notes45');if(!q)return
 let target=$('noteCopies49')
 if(!target){target=document.createElement('section');target.id='noteCopies49';$('matches45').after(target)}
 const query=clean(q.value)
 const found=Object.entries(desk43.copies48||{}).filter(([i,v])=>v.length&&(!query||clean([data[i][1],data[i][2],...v].join(' ')).includes(query)))
 target.innerHTML=found.length?'<details class="sheet" '+(query?'open':'')+'><summary>نسخه‌های نگه‌داشته‌شده · '+num(found.reduce((s,[,v])=>s+v.length,0))+'</summary><div class="flow">'+found.map(([i,v])=>'<button class="chip" data-action="note43" data-i="'+i+'">'+esc(data[i][1])+' · '+num(v.length)+'</button>').join('')+'</div></details>':''
 if(query&&found.length&&!$('matches45').querySelector('.sheet'))$('matches45').textContent=''
}
function finish49(){
 if(page==='saved'&&$('notes45')){
  $('notes45').addEventListener('input',refreshNotes49);refreshNotes49()
 }
 if(page==='settings'&&$('exportData')){
  const n=Object.values(desk43.copies48||{}).flat().length
  if(n)$('exportData').parentElement.insertAdjacentHTML('beforebegin','<p>'+num(n)+' نسخهٔ نگه‌داشته‌شده نیز همراه یادداشت‌ها ذخیره می‌شود.</p>')
 }
 if(page==='compare'&&$('different45')){
  const bar=main.querySelector('.compare46'),picks=main.querySelector('.picks')
  const opt=document.createElement('details');opt.className='options49'
  opt.innerHTML='<summary>تنظیم مقایسه و انتخاب سریع</summary><div class="flow"></div>'
  opt.lastChild.append(...picks.querySelectorAll('a.chip'))
  picks.after(opt);opt.append(bar)
  if(!matchMedia('(max-width:740px)').matches)opt.open=true
  bar.addEventListener('click',()=>{opt.firstChild.textContent='تنظیم مقایسه · '+bar.querySelector('[aria-pressed=true]').textContent})
 }
 if(page!=='item'||protect())return
 const i=+location.hash.split('/')[1],pad=main.querySelector('.card .pad')
 if(!pad)return
 if(region49[i]){
  const [chart,title,note]=region49[i]
  pad.insertAdjacentHTML('beforeend','<div class="context48"><b>'+title+'</b><p>'+note+'</p><a class="link" href="#atlas/'+chart+',-1">نقشهٔ '+charts[chart].title+' ←</a></div>')
 }
 if(!bios[i])return
 if(namesakes49[i]!==undefined){
  const other=namesakes49[i]
  pad.insertAdjacentHTML('afterend','<aside class="same49">هم‌نام دیگر · <a href="#item/'+other+'">'+data[other][1]+' · '+twins46[other]+' ←</a></aside>')
 }
 const tag=pad.querySelector('.tag'),quick=pad.querySelector('.open48'),en=pad.querySelector('small')
 if(quick&&en)en.after(quick)
 if(tag){
  tag.classList.add('works49')
  tag.innerHTML=data[i][3].split('،').map(x=>{
   const work=x.trim(),pos=works.indexOf(work)
   if(pos<0)return '<span>'+esc(work)+'</span>'
   return '<button type="button" class="chip" data-work="'+pos+'">'+esc(work)+'</button>'
  }).join('')
  for(const b of tag.querySelectorAll('button'))b.onclick=()=>{
   const work=+b.dataset.work
   const gallery=main.querySelector('.gallery47'),name=work===0?'سریال':'فیلم‌ها'
   const pick=[...gallery?.querySelectorAll('.flow button.chip')||[]].find(x=>x.textContent===name)
   if(pick&&roles43(i).some(r=>group43(r[1])===work&&r[2])){
    const fold=gallery.closest('.part45')?.querySelector('.fold47')
    if(fold?.getAttribute('aria-expanded')==='false')fold.click()
    gallery.open=true;pick.click()
    const row=roles43(i).find(r=>group43(r[1])===work&&r[2])
    const photo=gallery.querySelector('[data-pic="'+row[2]+'"]')
    if(photo){photo.focus({preventScroll:true});photo.scrollIntoView({block:'center'})}
   }else main.querySelectorAll('.tabs45 button')[work===0?2:3]?.click()
  }
 }
}

;'use strict'
milestones.push(['۴.۱۰.۰','پرونده و گاه‌شمار','جست‌وجوی نام و قسمت، مقایسهٔ دونفره، تاریخ‌های مستند و قاب‌های تازه','people'])
// Normalize after clean() so Persian, Arabic and Western digits share one parser.
function episodeCode410(q){
 const rank=s=>({یک:1,اول:1,یکم:1,دو:2,دوم:2,سه:3,سوم:3,چهار:4,چهارم:4,پنج:5,پنجم:5,شش:6,ششم:6,هفت:7,هفتم:7,هشت:8,هشتم:8})[s]||Number(s)
 const v=q.replace(/^حلقههایقدرت/,'').replace(/[.·،:/_]/g,'')
 const m=v.match(/^(?:فصل|season|s)(.+?)(?:قسمت|episode|ep|e)(.+)$/)||v.match(/^(\d+)x(\d+)$/)
 if(!m)return 0
 const a=rank(m[1]),b=rank(m[2])
 return a>=1&&a<=3&&b>=1&&b<=8?(a-1)*8+b:0
}
let period410=null
function restorePeriod410(a,who){
 const x=period410;period410=null
 const fields=['when','eventKind','precision48','work48','ep48']
 if(x&&x.hash===location.hash){
  for(const id of fields){
   const e=$(id)
   if(!e||x[id]===undefined)continue
   if((a===5&&x.a!==5||x.a===5&&a!==5)&&['eventKind','precision48'].includes(id))continue
   if(id==='when'&&a===5&&/^\d+$/.test(asDigits(x[id])))continue
   e.value=x[id];if(e.selectedIndex===-1)e.selectedIndex=0
  }
  if($('work48'))$('ep48').disabled=$('work48').value!==''&&+$('work48').value<6
 }
 for(const el of main.querySelectorAll('.picks a[href^="#time"],a.chip[href^="#time"]')){
  el.addEventListener('click',ev=>{
   if(ev.metaKey||ev.ctrlKey||ev.shiftKey||el.hash===location.hash)return
   period410={hash:el.hash,a}
   for(const id of fields)if($(id))period410[id]=$(id).value
  })
 }
}
function finish410(){
 if(page==='compare'&&$('different45')){
  const mq=matchMedia('(max-width:740px)')
  const refresh=()=>{$('different45')?.dispatchEvent(new Event('change'))}
  mq.addEventListener('change',refresh)
  window.addEventListener('hashchange',()=>mq.removeEventListener('change',refresh),{once:true})
  for(const sel of main.querySelectorAll('.matrix select')){
   const op=sel.selectedOptions[0];if(!op)continue
   sel.title=op.textContent
   const en=document.createElement('bdi');en.className='en410';en.dir='ltr';en.textContent=data[+op.value][2]
   sel.after(en)
   const short=()=>{op.textContent=mq.matches?data[+op.value][1]:sel.title}
   short();mq.addEventListener('change',short)
   window.addEventListener('hashchange',()=>mq.removeEventListener('change',short),{once:true})
  }
 }
 if(page==='item'&&!protect()){
  const i=+location.hash.split('/')[1]
  if(!bios[i])return
  const counts=[0,Object.keys(kin42[i]||{}).length,roles43(i).length,refs42[i]?.length||0]
  main.querySelectorAll('.part45 h2:first-child>.fold47').forEach((b,j)=>{
   const n=counts[j]
   if(n)b.insertAdjacentHTML('beforebegin','<small class="num410">'+num(n)+['',' پیوند',' اجرا و تصویر',' ارجاع'][j]+'</small>')
   b.addEventListener('click',()=>memo45())
  })
 }
}


// Personal chronology. Do not turn inferred dates or dates of relatives into exact vital records.
const historicalLinks410={}
const people410=[36,130,131,139,153,170,201,233,234,235,237,691,692,693,694,695,696,707,714,737,738,743,745,746,747,754,805,864,866,869,20,145,167,100,943]
people410.forEach((i,j)=>historicalLinks410[i]=tg44(["Durin_IV","Eärwen","Nerdanel","Anairë","Elmo","Aranwë","Barahir_(grandson_of_Faramir)","Durin_I","Durin_II","Durin_V","Durin_VII","Galadhon","Galathil","Tindómiel","Manwendil","Atanalcar","Amarië","Arachon","Gildis","Findis","Írimë","Mahtan","Aerandir","Erellont","Falathar","Lenwë","Berúthiel","Númendil","Gilmith","Almarian","Radagast","Idril","Ecthelion_of_the_Fountain","Ulmo","Shagrat"][j]))
const chronology410={
36:['اواخر دوران دوم یا آغاز دوران سوم برای سلطنت او پیشنهاد شده است. ماجرای شاهزادهٔ جوان در سریال، مبنای تاریخ‌گذاری پادشاه کتاب نیست.'],
130:['ازدواج او با فینارفین در سال ۱۲۸۰ در گاه‌شماری درختان آمده است. پس هنگام این پیوند زنده بوده و باید پیش‌تر زاده شده باشد.','پیش از ۱۲۸۰ سال‌های درختان'],
131:['هنگام شورش نولدور راهش از فئانور جدا شد و در آمان ماند. روایت این جدایی به واپسین روزهای روشنایی دو درخت بازمی‌گردد.','دورهٔ دو درخت'],
139:['هنگام کوچ فینگولفین همراه او نرفت. دوستی با ائارون از دلایل ماندنش در آمان بود.','دورهٔ دو درخت'],
153:['اگر ترتیب بیداری و کوچ تله‌ری را مبنا بگیریم، تولد برادر تینگول را می‌توان میان ۱۱۰۵ و ۱۱۵۰ سال‌های درختان برآورد کرد.','میان ۱۱۰۵ و ۱۱۵۰ سال‌های درختان'],
170:['در ۴۹۵ دوران اول، ورونوه در راه گوندولین خود را پسر آرانوه معرفی کرد. این تاریخ به سفر پسر او تعلق دارد و زنده بودن پدر را در آن سال ثابت نمی‌کند.'],
201:['آراگورن در ۱۲۰ دوران چهارم درگذشت. بر این اساس نگارش داستان او و آرون به دست نوهٔ فارامیر را در سدهٔ دوم این دوران جای می‌دهند.'],
233:['در یکی از بازسازی‌های گاه‌شماری، بیداری او را میان ۱۱۳۲ و ۱۱۵۰ سال‌های درختان قرار داده‌اند. این بازه به بیداری او در گونداباد مربوط است.'],
234:['اواخر دوران اول یا آغاز دوران دوم را برای فرمانروایی او پیشنهاد کرده‌اند. نوشتهٔ دروازهٔ غربی شمارهٔ دورین را مشخص نمی‌کند.'],
235:['با توجه به جایگاه او میان دورین چهارم و ششم، احتمال می‌رود در بخش نخست دوران سوم فرمان رانده باشد.'],
237:['در یک بازسازی از ترتیب شاهان، بازگشت او به خزد‌دوم پس از ۱۷۱ دوران چهارم قرار می‌گیرد. سال ۱۷۱ تاریخ فتح موریا نیست.'],
691:['در یکی از تبارنامه‌های دوریات، گالادهون پسر المو و پدر کله‌بورن و گالاتیل است. با این نسب، او دو نسل پیش از نیملوت قرار می‌گیرد.'],
692:['در روایت دوریاتی، نیملوت دختر گالاتیل و الوینگ نوهٔ اوست. از این راه می‌توان نسل او را در خاندان الوینگ مشخص کرد.'],
693:['واردامیر، نخستین فرزند الروس، در ۶۱ دوران دوم زاده شد. از ترتیب فرزندان می‌توان دریافت که تیندومیل پس از او به دنیا آمد.','پس از ۶۱ دوران دوم'],
694:['نام مانوندیل در نسل نخست شاهزادگان نومه‌نور، پس از برادر بزرگ‌ترش واردامیر آمده است. سال ۶۱ زادروز برادر اوست.','پس از ۶۱ دوران دوم'],
695:['آتانالکار آخرین نام در فهرست فرزندان الروس است. تولد برادر ارشدش در ۶۱ دوران دوم، حد پایین این برآورد را به دست می‌دهد.','پس از ۶۱ دوران دوم'],
696:['با کوچ نولدور، فینرود به بلریاند رفت و آماریه در آمان ماند. فینرود در سرزمین میانه ازدواج نکرد.','دورهٔ دو درخت'],
707:['بلدیس، دختر آراخون و برگیل، مادر براندیر لنگ بود. پس آراخون از سوی مادری دو نسل پیش از فرمانروای برتیل قرار می‌گیرد.'],
714:['گیلدیس و هادور سه فرزند داشتند، گلوردل، گالدور و گوندور. با تبار گالدور می‌توان او را در نسل پدربزرگ‌ها و مادربزرگ‌های هورین جای داد.'],
737:['سال‌های ۱۱۸۵ تا ۱۱۹۰ برآوردی بر پایهٔ ترتیب فرزندان فینوه و ایندیس است. هنگام جدایی نولدور، فیندیس نزد مادرش در آمان ماند.','میان ۱۱۸۵ و ۱۱۹۰ سال‌های درختان'],
738:['بازهٔ پیشنهادی تولد او از ترتیب فرزندان فینوه به دست می‌آید. ایریمه همراه نولدور راه تبعید را در پیش گرفت.','میان ۱۱۹۰ و ۱۲۳۰ سال‌های درختان'],
743:['ماهتان در آمان فلزکاری را از آئوله آموخت. شاگردی فئانور نزد پدر نردانل، فعالیت او را به روزگار پیش از کوچ نولدور پیوند می‌دهد.'],
745:['آئ‌راندیر یکی از سه دریانوردی بود که پیش از جنگ خشم تا ساحل آمان با ائارندیل رفتند. او از آنجا به شرق بازگشت.'],
746:['ارلونت در واپسین سفر ائارندیل به غرب، هنگام رسیدن به آمان در کشتی ماند. زمان بازگشت همراهان را می‌توان پیش از جنگ خشم قرار داد.'],
747:['فالاتار با ارلونت و آئ‌راندیر به آب‌های شرق بازگشت. در آن هنگام ائارندیل در غرب مانده بود و جنگ خشم هنوز آغاز نشده بود.'],
754:['جدایی گروه او از کوچ بزرگ را حدود ۱۱۱۵ سال‌های درختان دانسته‌اند. از همین رو تولدش را میان بیداری الف‌ها و آن جدایی برآورد می‌کنند.','میان ۱۰۵۰ و ۱۱۱۵ سال‌های درختان'],
805:['تارانون فالاستور از ۸۳۰ تا ۹۱۳ دوران سوم پادشاه بود. ماجرای تبعید ملکه در همین دوره رخ می‌دهد، اما سال تبعید روشن نیست.'],
864:['نومندیل هفدهمین فرمانروای آندونیه و خویشاوند تارپالانتیر بود. هم‌نسلی آن دو جای او را در واپسین سده‌های نومه‌نور روشن می‌کند.'],
866:['با توجه به زمان زندگی گالادور، برادر گیلمیت و نخستین امیر دول آمروت، تولد او را نزدیک سال ۲۰۰۰ دوران سوم برآورد می‌کنند.','حدود ۲۰۰۰ دوران سوم'],
869:['در سال‌های ۷۴۰ تا ۸۸۳ دوران دوم، آلماریان در کنار منلدور ملکهٔ نومه‌نور بود. از روایت آلداریون برمی‌آید که پس از ۹۰۰ نیز زنده بود.','پیش از ۷۰۰ دوران دوم','پس از ۹۰۰ دوران دوم']
}
for(const [id,[note,start,end]] of Object.entries(chronology410)){
 timeContext49[id]=note
 if(start)bios[id][4]=start
 if(end)bios[id][5]=end
}
for(const [id,text] of Object.entries({
9:'هابیت اهل بگ‌اند که در سفر به کوه تنها، حلقه را در تاریکی غارهای گابلین‌ها یافت.',
10:'وارث بیلبو و حامل حلقه که با سم از شایر راهی موردور شد.',
11:'پسر تراندویل و نمایندهٔ الف‌ها در جمع نه‌نفرهٔ یاران حلقه.',
12:'رئیس شورای سفید که در جست‌وجوی حلقهٔ یگانه به یاران خود خیانت کرد.',
14:'پدر گیملی و یکی از همراهان تورین در سفر به اره‌بور. او و پسرش در شورای الروند شرکت کردند.',
139:'آنایره همسر فینگولفین بود و هنگام کوچ نولدور در آمان ماند.',
164:'نلاس از الف‌های دوریات بود و با شهادتش حقیقت مرگ سائروس را برای تینگول روشن کرد.',
173:'گویندور، شاهزادهٔ نارگوتروند، پس از گریز از آنگباند تورین را به شهر خود برد.',
175:'بئور رهبری نخستین گروه از آدمیانی را بر عهده داشت که فینرود در شرق بلریاند دید.',
177:'املدیر، مادر برن، بازماندگان خاندان بئور را از دورتونیون بیرون برد.',
183:'لالایت دختر خردسال هورین و مورون بود و در کودکی بر اثر بیماری همه‌گیر درگذشت.',
200:'برگولاس، برادر باراهیر، در نبرد شعلهٔ ناگهان جان باخت.',
203:'واردامیر پس از مرگ پدرش الروس، عصای پادشاهی را به پسر خود سپرد.',
216:'آتانا‌میر تا پایان عمر بر تخت نومه‌نور ماند و از واگذاری قدرت به وارثش سر باز زد.',
221:'کالماکیل پیش از پادشاهی نومه‌نور در سواحل سرزمین میانه فرماندهی سپاه را بر عهده داشت.',
223:'آدوناخور نخستین پادشاه نومه‌نور بود که آشکارا با نامی آدونایی بر تخت نشست.',
244:'داین یکم پادشاه مردم دورین بود و در کوهستان خاکستری به دست اژدهایی سرد کشته شد.',
258:'میم از دورف‌های خرداندام بود و تورین و یارانش را در خانه‌اش در آمون رود پناه داد.',
259:'خیم، پسر میم، بر اثر زخم تیر آندروگ جان باخت.',
267:'دوری از همراهان تورین بود و بیلبو را در دالان‌های گابلین‌ها بر دوش کشید.',
277:'رواک، کلاغ پیر اره‌بور، خبر مرگ اسماگ را برای تورین آورد.',
284:'تام یکی از سه ترول سنگی بود که تا دمیدن آفتاب بر سر پختن دورف‌ها بحث کردند.',
299:'لوبلیا، مادر لوتو، در برابر افراد شارکی ایستاد و به زندان افتاد.',
311:'فردگار بولجر ملقب به «فربه» در کریک‌هالو ماند تا رفتن فرودو را پنهان کند.',
320:'مگوت کشاورز سرزمین باتلاقی شایر بود و هابیت‌ها را با گاری تا نزدیکی گذرگاه برد.',
335:'والدا پادشاه روهان بود و در کمین اورک‌ها جان باخت.',
337:'فولواین پادشاه روهان و پدر دو شاهزادهٔ دوقلویی بود که به یاری گوندور رفتند.',
339:'تنگل، پدر تئودن، پیش از رسیدن به پادشاهی روهان سال‌ها در گوندور زیست.',
348:'ارکن‌براند فرماندهٔ وستفولد بود و همراه گندالف به یاری مدافعان هلمز دیپ شتافت.',
369:'هالباراد از تکاوران شمال بود و پرچم دوختهٔ آرون را برای آراگورن آورد.',
370:'مالبت پیشگوی دربار آرتداین بود و نام آروه‌دویی را برای آخرین پادشاه آن سرزمین برگزید.'
}))data[id][4]=text


// Enrich the existing events in place so old bookmarks still resolve.
link48(1536,185)
for(const j of [130,1536]){
 link48(j,100)
 times44[j].ref48=historicalLinks410[100]
}
sources42.TS410=['گاه‌شمار دست‌نویس تالکین','نسخهٔ مارکت ۴/۲/۱۸، به نقل از هاموند و اسکال، همراه خوانندهٔ ارباب حلقه‌ها، فصل سرزمین سایه، ص ۶۰۸']
cite49(943,'TS410','Y')
Object.assign(times44[815],{day46:317,y:'۱۷ مارس ۳۰۱۹',n:'شاگرات وسایل فرودو را به باراد دور رساند. در گاه‌شمار دست‌نویس تالکین، سائورون پس از شنیدن گزارش او را کشت.',note48:'ضمیمهٔ ب رسیدن وسایل را ثبت می‌کند. جزئیات سرنوشت شاگرات از یادداشت گاه‌شماری تالکین است.',source:'TS410',ref48:historicalLinks410[943]})
merged47[822]=886
link48(886,...times44[822].ids)
event49(3,3018,[20,2],'B2','راداگاست در نزدیکی بری پیام سارومان را به گندالف رساند. به درخواست گندالف، پرندگان را به گردآوری خبر فراخواند و همین کار پای گوایهیر را به اورتانک کشاند.',{ref48:historicalLinks410[20]})
event49(0,1479,[145],'SH','ایدریل، دختر تورگون و النوه، در آمان زاده شد.',{ref48:historicalLinks410[145],note48:'سال درختان، بر پایهٔ یکی از گاه‌شماری‌های والینور.',kind48:'approx',y:'حدود ۱۴۷۹'})
bios[145][4]='حدود ۱۴۷۹ سال‌های درختان'
event49(1,525,[145,185],'S23','ایدریل و تور با کشتی ائارامه راه غرب را در پیش گرفتند. از سرانجام این سفر روایت‌های متفاوتی بر جای مانده است.',{ref48:historicalLinks410[145]})
event49(1,472,[167],'S20','در نبرد اشک‌های بی‌شمار، اکتلیون و گلورفیندل از دو پهلوی سپاه تورگون هنگام عقب‌نشینی پاسداری کردند.',{ref48:historicalLinks410[167]})
for(const e of times44){
 if(e.a!==1||e.year!==510)continue
 if(e.ids.includes(167)&&e.n.startsWith('درگذشت'))Object.assign(e,{n:'اکتلیون در میدان چشمهٔ گوندولین با گوتموگ درگیر شد. هر دو در چشمه فرو رفتند و جان باختند.',ref48:historicalLinks410[167],source:'S23'})
 if(e.ids.includes(145)&&e.n.includes('سقوط شهر پنهان'))e.note48='گذرگاه مخفی‌ای که ایدریل از پیش آماده کرده بود به گروهی از بازماندگان راه گریز داد.'
}
event49(0,1280,[130,129],'SH','ائارون، دختر اولوه، در آمان با فینارفین ازدواج کرد.',{ref48:historicalLinks410[130],note48:'طبق گاه‌شماری سال‌های درختان.'})
event49(0,1115,[754],'S3','لنوه در مسیر کوچ بزرگ از ادامهٔ راه به غرب منصرف شد و پیروانش را در امتداد آندوین به جنوب برد.',{kind48:'approx',y:'حدود ۱۱۱۵',ref48:historicalLinks410[754]})
event49(2,740,[869],'AL','دورهٔ ملکه بودن آلماریان در زمان پادشاهی تارمنلدور.',{kind48:'range',end48:883,y:'۷۴۰ تا ۸۸۳',ref48:historicalLinks410[869]})
event49(3,830,[805],'IZ','تبعید بروتیل و گربه‌هایش در دورهٔ فرمانروایی تارانون فالاستور رخ داد.',{kind48:'range',end48:913,y:'میان ۸۳۰ و ۹۱۳',note48:'بازهٔ ممکن وقوع رویداد، سال دقیق تبعید ثبت نشده است.',ref48:historicalLinks410[805]})
event49(3,2000,[866],'GC','گیلمیت، دختر ایمرازور و میترلاس و خواهر گالادور، در این حدود زاده شد.',{kind48:'approx',y:'حدود ۲۰۰۰',ref48:historicalLinks410[866]})
forItem44.clear()
times44.forEach((e,j)=>{
 if(j in merged47)return
 for(const i of e.ids){
  if(!forItem44.has(i))forItem44.set(i,[])
  forItem44.get(i).push(j)
 }
})

// Mark explicit relationships only. An unclassified link does not imply attendance.
for(const j of [130,1536])times44[j].related410=[100]
for(const [j,ids] of [[1345,[165,1]],[1367,[200]],[1515,[693,694,695,202]],[1542,[315,314]],[1555,[130,129,0]]])times44[j].family410=ids
for(const [j,ids] of [[130,[185,171]],[1536,[185,762]],[886,[9,10,0,1,2,7,24]],[815,[943]]])times44[j].present410=ids
function eventPerson410(k,i){
 const e=times44[k]
 const note=e.related410?.includes(i)?'اشاره':e.family410?.includes(i)?'پیوند خانوادگی':e.present410?.includes(i)?'حضور':reason412(e,i)
 return note?'<span>'+linkId(i)+' <small>('+note+')</small></span>':linkId(i)
}

;'use strict'
charts[9].points.push([392,66,495])
for(const [map,name,party,steps] of [[6, "نخستین سفر آلداریون", "آلداریون و وئانتور", [[48, "آغاز سفر از نومه‌نور"], [392, "گذر از دریای بزرگ"], [50, "رسیدن به بندرگاه‌های خاکستری و دیدار با گیردان"]]], [6, "گریز ایسیلدور و آناریون", "ایسیلدور و آناریون، شاخهٔ جنوبی وفاداران", [[48, "گریز از جزیره پیش از فرورفتن آن"], [392, "توفان، کشتی‌ها را از ناوگان پدر جدا کرد"], [55, "رسیدن به دهانه‌های آندوین و برپایی قلمرو جنوبی"]]], [9, "غرب‌روی لگولاس و گیملی", "لگولاس و گیملی", [[493, "ساخت کشتی خاکستری در ایتلی‌ین"], [470, "پایین رفتن از رود بزرگ"], [392, "خروج از سرزمین میانه و سفر به غرب، بندر فرود مشخص نیست"]]]]){
 trips.push({name,map,steps,time:['۷۲۵ دوران دوم','۳۳۱۹ دوران دوم','۱۲۰ دوران چهارم'][trips.length-40]})
 tripParty.push(party)
}
const tours411=[[3, "۳۰۱۸ تا ۳۰۱۹", "A3 B3 B5 B10 D2 D10 F3", [771, 762, 790], "012", [10, 24, 13], "سفر حلقه با انتخاب فرودو از شایر آغاز می‌شود و در دامنهٔ اورودروین به پایان می‌رسد.", "59r"], [3, "۲۹۴۱", "H1 H4 H7 H9 H10 H12", [686, 875], "345", [9, 2, 14, 15, 16, 263, 264, 265, 266, 267, 268, 269, 270, 271, 272], "بیلبو با گروه تورین راهی کوه تنها می‌شود تا خانهٔ از دست رفتهٔ دورف‌ها را بازپس بگیرند.", "52h"], [3, "۳۰۱۸", "A3 A8 A10 A12", [762, 767, 764], "0", [10, 24, 25, 26, 21], "از جاده‌های فرعی شایر تا پناهگاه الروند، هر توقف راه گریز تازه‌ای پیش رو می‌گذارد.", "46l"], [3, "۳۰۱۹", "E2 E6 E10", [789, 791, 770], "2", [21, 11, 23, 369], "آراگورن برای رسیدن به جنوب، راهی را برمی‌گزیند که لشکر روهان از آن پرهیز دارد.", "za502_0"], [1, "حدود ۴۶۵ تا ۴۶۶", "S19", [92], "", [116, 117], "جست‌وجوی سیلماریل، برن و لوتین را از قلمرو تینگول تا دژ مورگوت می‌برد.", "za124_0"], [3, "۲۹۴۱", "H4 H6 H7 H8 H9 H10", [686], "34", [9, 2, 14, 15, 16, 263, 264, 265, 266, 267, 268, 269, 270, 271, 272], "مسیر میانی سفر بیلبو از گذرگاه کوهستان تا دریاچه و کوه تنهاست.", "za52_0"], [3, "۳۰۱۹", "C2 C5 C7", [772, 788], "1", [21, 11, 23], "سه همراه رد دو هابیت را در دشت‌های روهان می‌گیرند.", "58l"], [3, "۳۰۱۹", "C3 C4 C9", [787, 779], "1", [25, 26, 927], "گریز از چنگ اورک‌ها، مری و پیپین را به دل جنگل انت‌ها می‌رساند.", "land657"], [3, "۳۰۱۹", "E3 E5 E6", [883, 770], "2", [29, 31, 30, 25], "سواران تئودن راه محاصره را از میان جنگل دروآدان دور می‌زنند.", "zs495_0"], [3, "۳۰۱۹", "E9 E10", [773], "2", [21, 2, 31, 11, 23], "سپاه غرب برای منحرف کردن نگاه سائورون خود را به دروازهٔ سیاه می‌رساند.", "zs502_3"], [3, "۳۰۱۹", "F1 F2 F3", [792, 771], "2", [10, 24], "دو هابیت از برج تا دهانهٔ کوه در سرزمین دشمن پیش می‌روند.", "land679"], [3, "۳۰۱۹", "B4 B5", [775, 784], "0", [2, 10, 24, 25, 26, 21, 11, 23, 27], "یاران زیر کوه به راهی تاریک از میان تالارهای متروک پناه می‌برند.", "land638"], [3, "۳۰۱۹", "C5", [784, 882], "01", [2, 8], "گندالف از ژرفای موریا به بلندترین نقطهٔ کوه می‌رسد.", "land636"], [1, "۴۹۵", "UT S23", [130], "", [185, 171], "تور پیام اولمو را به کمک وورونوه به قلمرو تورگون می‌رساند.", "za122_0"], [1, "چند دوره از زندگی تورین", "S21", [122, 128, 136], "", [119, 160, 173], "فرازهای زندگی تورین در بلریاند با بازگشت او به سرزمین کودکی‌اش پیوند می‌خورد.", "land604"], [1, "پس از سقوط شهر در ۵۱۰", "S23", [166, 864], "", [185, 145, 166], "راه پنهانی ایدریل امید بازماندگان شهر است.", "land598"], [1, "پایان دوران اول", "S24", [980, 981, 982], "", [118, 158, 745, 746, 747], "ائارندیل برای دادخواهی راه غرب را در پیش می‌گیرد.", "62r"], [0, "پس از خاموشی دو درخت", "S9", [1062], "", [114, 0], "بخش شمالی راه تبعید نولدور تا یخ‌های خردکننده.", "za391_0"], [2, "۱۶۹۷", "GC Y", [224, 868], "7", [1], "الروند بازماندگان نبرد با سائورون را به دره‌ای امن می‌برد.", "46h"], [2, "۳۴۳۱ تا ۳۴۴۱", "Y", [285, 286, 290], "0", [6, 5, 4, 1], "سپاه الف‌ها و آدمیان از کوه می‌گذرد و به محاصرهٔ دژ سائورون می‌رسد.", "59l"], [3, "۳۰۱۹", "F7 F8", [774], "2", [10, 24, 25, 26, 2], "هابیت‌ها در راه خانه نشانه‌های دگرگونی شایر را می‌بینند.", "za444_0"], [3, "۳۰۲۱", "F9", [886], "2", [10, 9, 24, 2, 0, 1, 25, 26], "همراهان در جنگل به حاملان حلقه می‌پیوندند و تا بندر می‌روند.", "61r"], [3, "۳۰۱۹", "B8 B9 B10", [785, 776], "0", [10, 24, 25, 26, 21, 11, 23, 27], "پس از موریا، مسیر آبی یاران از کنار تندیس‌های آرگونات می‌گذرد.", "zs478_0"], [3, "۲۹۴۱", "H14", [688], "4", [18, 19], "پرواز اژدها بر فراز شهر چوبی، بارد را در برابر او قرار می‌دهد.", "za464_0"], [3, "۳۰۱۸", "A3 A4 A5", [762], "0", [10, 24, 26, 25], "نخستین شب‌های بیرون از بگ‌اند را قدم‌به‌قدم دنبال کنید.", "zs447_0"], [3, "۳۰۱۸", "A6 A7 A8 A9", [767], "0", [10, 24, 26, 25, 43], "در آن سوی پرچین، هابیت‌ها با تام و خطر گورپشته‌ها روبه‌رو می‌شوند.", "zs450_2"], [3, "۳۰۱۸", "A10 A11 A12", [763, 764], "0", [10, 24, 26, 25, 21, 166], "راه میان بری و گدار بروینن زیر سایهٔ سواران سیاه طی می‌شود.", "za46_0"], [3, "۳۰۱۸ تا ۳۰۱۹", "B3 B4 B5 B6", [769, 775], "0", [2, 10, 24, 25, 26, 21, 11, 23, 27], "بسته شدن راه کوهستان، یاران را به دروازهٔ غربی موریا می‌کشاند.", "za475_0"], [3, "۳۰۱۹", "D1 D2 D3 D4 D5 D8 D9 D10", [780, 790], "12", [10, 24, 13], "گالوم دو هابیت را در جست‌وجوی راه ورود به موردور همراهی می‌کند.", "zs505_1"], [3, "۳۰۱۹", "E1", [1121], "2", [26, 2], "گندالف و پیپین پیش از رسیدن سپاه دشمن به میناس تیریت می‌تازند.", "57l"], [3, "۳۰۱۹", "E4", [1104, 1105], "2", [28], "فارامیر میان خط دفاعی رود و شهر چند بار رفت‌وبرگشت می‌کند.", "land661"], [3, "۳۰۱۹", "E2 E6", [789, 791], "2", [21, 11, 23, 369], "تکاوران شمال از راه مردگان به بندر پلارگیر می‌رسند.", "zs495_2"], [3, "۳۰۱۹", "F6", [796], "2", [29, 31, 2, 21, 10, 24, 25, 26], "کاروان پیکر تئودن را از گوندور به روهان بازمی‌گرداند.", "za46_1"], [3, "۲۹۴۱ تا ۲۹۴۲", "H18 H19", [875], "5", [9, 2, 273], "بیلبو در بازگشت از بخش شمالی سیاه‌بیشه می‌گذرد.", "za46_2"], [3, "سال ۲", "Y", [293], "0", [4, 360, 361, 362], "ایسیلدور در مسیر شمال به دشت‌های زنبق می‌رسد و دوباره به رود بازمی‌گردد.", "za470_0"], [0, "پیش از برآمدن خورشید", "S3", [1058], "", [126, 690, 152], "گروه‌های الدار به یک‌باره و از یک راه نرفتند. این نقشه گذرگاه‌های اصلی کوچ را نشان می‌دهد.", "za380_0"], [1, "پس از ترک گوندولین", "S16", [1348, 1067], "", [142, 150], "آرِدل پس از دوری از شهر پنهان همراه پسرش به آن بازمی‌گردد.", "za122_1"], [1, "پس از نبرد شعلهٔ ناگهان", "S19", [92], "", [116], "برن پیش از ورود به دوریات سرزمین پدرش را ترک می‌کند.", "zs394_2"], [2, "۳۳۱۹", "AK", [275, 869], "", [5], "شاخهٔ شمالی ناوگان وفاداران پس از فرونشستن توفان به لیندون می‌رسد.", "za435_0"], [3, "۳۰۱۹", "F8", [774, 797], "", [10, 24, 25, 26], "نبرد بای‌واتر و بازگشت به هابیتون را در آخرین مرحلهٔ راه خانه دنبال کنید.", "za444_1"], [2, "۷۲۵", "AL", [193], "", [208, 870], "آلداریون نخستین بار با وئانتور از دریای بزرگ گذشت. مقصد روایی بندرگاه‌های خاکستری در لیندون است.", "50r"], [2, "۳۳۱۹", "AK GO", [275], "", [4, 232], "بر خلاف ناوگان الندیل، پسرانش به دهانه‌های آندوین رسیدند. گوندور پایان شماتیک راه است.", "55l"], [4, "۱۲۰", "Y", [857, 890], "", [11, 23], "لگولاس در ایتلی‌ین کشتی خاکستری ساخت و بر پایهٔ روایت ضمیمه، گیملی نیز همراه او از آندوین به دریا رفت.", "zs392_0"]].map(([age,year,src,ev,films,party,intro,art],id)=>{
 const t=trips[id],places=t.steps.map(([p])=>p)
 return {...t,id,age,year,src:src.split(' '),ev:[...new Set(ev.map(n=>merged47[n]??n))],films,party,intro,art,places,key:'journey-'+id}
})
for(const t of tours411)for(const n of t.ev){
 const e=times44[n];(e.tours411??=[]).push(t.id)
}
for(const r of tours411){
 r.category=[0,1,4,13,14,15,16,17,18,19,35,36,37,38,40,41,42].includes(r.id)?'سفر اصلی':'بخشی از سفر'
 r.stations=r.steps.map(([place,note],k)=>{
  if(r.id>=40&&data[place]?.[0]==='مکان')(journey44[place]??=[]).push([r.id,k,note])
  let party=r.party
  if(r.id===0)party=k===0||k===5?[10,24]:k===1?[10,24,25,26,21]:k<5?[2,10,24,25,26,21,11,23,27].filter(i=>k!==4||i!==2):[10,24,13]
  return {key:r.key+'-'+k,place,note,party}
 })
}

;'use strict'
const studies411={
36:['برآورد تبارشناختی','جایگاه او در ترتیب شاهان خزد‌دوم با پایان دوران دوم یا آغاز دوران سوم سازگار است. هم‌زمانی شاهزاده و پدرش در سریال از روایت اقتباس است.'],
170:['شاهد غیرمستقیم','در روایت آمدن تور به گوندولین، ورونوه خود را پسر آرانوه می‌خواند. تاریخ ۴۹۵ دوران اول به سفر ورونوه تعلق دارد و برای پدر فقط شاهدی بر نسل اوست.'],
201:['انتساب ادبی','طبق پیشگفتار، متن داستان آراگورن و آرون را به باراهیر، نوهٔ فارامیر، نسبت می‌دهند. نگارش روایت کامل را پس از رویدادهای سال ۱۲۰ دوران چهارم می‌دانند.'],
233:['روایت سنتی','بیداری در گونداباد با تولد یکسان نیست. سفر به دریاچهٔ آینه و بنیان خزد‌دوم پیش از طلوع خورشید جای می‌گیرد.'],
234:['برآورد نسبی','نام دومین دورین به سنت بازگشت شاهان ریش‌دراز تعلق دارد. پایان دوران اول تا اوایل دوران دوم محدودهٔ پیشنهادی فعالیت اوست.'],
235:['برآورد نسبی','او را پیش از دورین ششم و در دورهٔ رونق موریا در دوران سوم جای می‌دهند. ترتیب پادشاهان برای تعیین طول سلطنت کافی نیست.'],
237:['روایت متأخر','بازگشایی خزد‌دوم در دوران چهارم به او نسبت داده شده است. تاریخ آخرین نسل‌های ثبت‌شده فقط حد تقریبی به دست می‌دهد.'],
691:['وابسته به روایت','در تبارنامهٔ سینداری، پسر المو و پدر کله‌بورن و گالاتیل است. روایت تله‌ریِ نسب کله‌بورن با این شجره یکسان نیست.'],
692:['وابسته به روایت','از راه نیملوت، مادر الوینگ، به نسل دوریات در اواخر دوران اول پیوند دارد. سال‌های زندگی دخترش را نمی‌توان به پدر نسبت داد.'],
707:['تبارنامه','در شجرهٔ خاندان بئور همسر برگیل و پدر بلدیس است. از نسل پیش از هاندیر و براندیر است و زمان مستقل زندگی او ذکر نشده است.'],
714:['تبارنامه','همسر هادور و مادر گالدور است. سدهٔ پنجم دوران اول از نسل خاندان به دست می‌آید و زمان ازدواج به دقت معلوم نیست.'],
743:['توالی روایت','آموزش فلزکاری به فئانور در آمان جای او را در سال‌های درختان روشن می‌کند. تاریخ آموزش یا درگذشت او در روایت نیامده است.'],
745:['حضور روایی','در سفر نهایی پیش از جنگ خشم، آئ‌راندیر بر وینگیلوت ماند. گزارش بازگشت به شرق آخرین شاهد فعالیت اوست.'],
746:['حضور روایی','ارلونت در کنار فالاتار و آئ‌راندیر به ساحل غرب رسید. داستان پس از بازگرداندن همراهان به شرق از زندگی بعدی او خبری نمی‌دهد.'],
747:['حضور روایی','فالاتار یکی از سه نام ثبت‌شده در پایان سفر غرب است. از این شاهد می‌توان زمان خدمت او را تعیین کرد، اما سال مرگ روشن نیست.'],
864:['تبارنامه','نسل میان فرمانروایان پیشین آندونیه و آماندیل است. در اواخر دوران دوم می‌زیست و تبار الندیل از راه پسرش به او می‌رسد.']
}
for(const [i,[confidence,line]] of Object.entries(studies411))timeContext49[i]=[233,237].includes(+i)?timeContext49[i]+" "+confidence+" · "+line:confidence+' · '+line+' سال دقیق تولد و مرگ ثبت نشده است.'
for(const [k,i,kind] of [[130,170,'related410'],[856,201,'related410'],[143,151,'related410'],[1643,5,'family410'],[980,745,'present410'],[981,746,'present410'],[982,747,'present410']]){
 const e=times44[k]
 if(!e.ids.includes(i)){e.ids.push(i);forItem44.get(i).push(k)}
 if(!(e[kind]??=[]).includes(i))e[kind].push(i)
}
for(const [k,v] of Object.entries({
18:'اژدهای آتش‌نفسی که تالارهای اره‌بور و گنج دورف‌ها را در اختیار دارد.',
19:'کماندار شهر دریاچه و از بازماندگان فرمانروایان دیل است.',
24:'باغبان بگ‌اند و همراه فرودو در سفر حلقه است. دل‌بستگی او به شایر در سراسر راه پیداست.',
25:'هابیتی از خاندان برندی‌باک که در تدارک خروج دوستانش از شایر نقش دارد.',
26:'جوان‌ترین عضو یاران حلقه و وارث خاندان توک در شایر است.',
29:'شاه روهان و دایی ائومر و ائوین است. در تالار زرین ادوراس فرمان می‌راند.',
31:'خواهرزادهٔ تئودن و فرمانده سواران شرق روهان است.',
32:'کارگزار فرمانروای گوندور و پدر بورومیر و فارامیر است.',
41:'هارفوت کنجکاوی که در سریال حلقه‌های قدرت به جست‌وجوی ناشناخته‌ها می‌رود.',
137:'از پسران دوقلوی فئانور و نردانل و برادر آمراس است.',
138:'پسر فئانور و برادر دوقلوی آمرود است. در روایت سیلماریلیون به شکار در شرق بلریاند می‌پردازد.',
170:'الفی از نولدور گوندولین و پدر ورونوه، راهنمای تور، است.',
180:'از خاندان بئور، همسر هور و مادر تور است. زندگانی او با جنگ‌های بلریاند پیوند دارد.',
191:'پسر هالداد و برادر دوقلوی هالت از قوم هالادین است.',
192:'رهبر هالادین در دفاع از سکونتگاهشان در تَرگلیون و پدر هالت و هالدار است.',
198:'پسر بزرگ بئور و جانشین او در رهبری نخستین خاندان اداین است.',
225:'از شاهان نومه‌نور است که نام سلطنتی خود را به زبان آدونایی برگزید.',
243:'شاه ریش‌درازها در کوه‌های خاکستری و پدر داین یکم است.',
254:'دورفی از خاندان دورین و پدر بالین و دوالین، دو همراه بیلبو، است.',
255:'پسر فارین و پدر اوین و گلوین از خاندان دورین است.',
256:'از تبار دورین و نیای دو شاخهٔ خاندان فوندین و گروین است.',
281:'پسر بارد کماندار و فرمانروای دیل در فاصلهٔ سلطنت بارد و برند است.',
304:'دختر پالادین توک و خواهر بزرگ‌تر پیپین در خاندان توک است.',
305:'از دختران پالادین و اگلانتین و خواهر پیپین در شایر است.',
316:'دختر بزرگ سم و رزی است. نام او را از گل زرین لوتلورین گرفته‌اند.',
356:'از دونه‌داین شمال و پدر گیلرائن، مادر آراگورن، است.',
361:'پسر دوم ایسیلدور و یکی از همراهان او در راه بازگشت به شمال است.',
362:'سومین پسر ایسیلدور است و همراه پدر و برادرانش به سوی آرنور می‌رود.',
376:'آخرین پادشاه آرتداین و مدعی تاج‌وتخت گوندور از راه تبار ایسیلدور است.',
379:'پسر فارامیر و ائوین و وارث امارت ایتیلین در دوران چهارم است.'
}))data[k][4]=v

const portraits411=[22,23,27,28,113,115,166,121,29,30,25,26,36,233,234,235,237,170,201,691,692,707,714,743,745,746,747,864,14,15,16,17,31,32,33,34,112,114,116,117,118,119,120,43];for(const i of portraits411)photos['face'+i][4]='اطلس ۴.۱۱ · تصویرسازی با هوش مصنوعی'

;'use strict'
const films411=[
 {
  "key": "fellowship",
  "title": "یاران حلقه",
  "en": "The Lord of the Rings: The Fellowship of the Ring",
  "year": 2001,
  "kind": "فیلم",
  "creator": "پیتر جکسون",
  "book": "ارباب حلقه‌ها، جلد اول",
  "diff": "ماجرای تام بامبادیل کنار گذاشته شده و آرون در راه ریوندل نقشی از گلورفیندل گرفته است.",
  "meta": {
   "انتشار": "10 December 2001 ( Odeon Leicester Square ) 19 December 2001 (United States) 20 December 2001 (New Zealand)",
   "مدت": "178 minutes",
   "کارگردان": "Peter Jackson",
   "نویسنده": "Fran Walsh Philippa Boyens Peter Jackson",
   "تهیه‌کننده": "Barrie M. Osborne Peter Jackson Fran Walsh Tim Sanders",
   "موسیقی": "Howard Shore",
   "فیلم‌بردار": "Andrew Lesnie",
   "تدوین": "John Gilbert",
   "تولید": "WingNut Films New Line Cinema",
   "پخش": "New Line Cinema",
   "کشور": "New Zealand United States",
   "زبان": "English",
   "بازیگران و صداها": "Elijah Wood Ian McKellen Liv Tyler Viggo Mortensen Sean Astin Cate Blanchett John Rhys-Davies Billy Boyd Dominic Monaghan Orlando Bloom Christopher Lee Hugo Weaving Sean Bean Ian Holm Andy Serkis",
   "نسخهٔ بلند با تیتراژ": "228 دقیقه",
   "جایزهٔ اسکار": "4 جایزه",
   "بودجه / فروش جهانی تقریبی": "93 / 902 میلیون دلار"
  },
  "src": "https://en.wikipedia.org/wiki/The_Lord_of_the_Rings:_The_Fellowship_of_the_Ring",
  "art": "https://upload.wikimedia.org/wikipedia/en/f/fb/Lord_Rings_Fellowship_Ring.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail_unscaled",
  "cast": {}
 },
 {
  "key": "two-towers",
  "title": "دو برج",
  "en": "The Lord of the Rings: The Two Towers",
  "year": 2002,
  "kind": "فیلم",
  "creator": "پیتر جکسون",
  "book": "دو برج و بخش‌هایی از یاران حلقه",
  "diff": "داستان گودی هلم پررنگ‌تر است و سرگذشت فرودو در آستانهٔ لانهٔ شلوب به فیلم بعد می‌رسد.",
  "meta": {
   "انتشار": "5 December 2002 ( Ziegfeld Theatre ) 18 December 2002 (United States) 19 December 2002 (New Zealand)",
   "مدت": "179 minutes",
   "کارگردان": "Peter Jackson",
   "نویسنده": "Fran Walsh Philippa Boyens Stephen Sinclair Peter Jackson",
   "تهیه‌کننده": "Barrie M. Osborne Fran Walsh Peter Jackson",
   "موسیقی": "Howard Shore",
   "فیلم‌بردار": "Andrew Lesnie",
   "تدوین": "Michael J. Horton",
   "تولید": "WingNut Films New Line Cinema",
   "پخش": "New Line Cinema",
   "کشور": "New Zealand United States",
   "زبان": "English",
   "بازیگران و صداها": "Elijah Wood Ian McKellen Liv Tyler Viggo Mortensen Sean Astin Cate Blanchett John Rhys-Davies Bernard Hill Christopher Lee Billy Boyd Dominic Monaghan Orlando Bloom Hugo Weaving Miranda Otto David Wenham Brad Dourif Karl Urban Andy Serkis",
   "نسخهٔ بلند با تیتراژ": "235 دقیقه",
   "جایزهٔ اسکار": "2 جایزه",
   "بودجه / فروش جهانی تقریبی": "94 / 926.8 میلیون دلار"
  },
  "src": "https://en.wikipedia.org/wiki/The_Lord_of_the_Rings:_The_Two_Towers",
  "art": "https://upload.wikimedia.org/wikipedia/en/a/a1/Lord_Rings_Two_Towers.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail_unscaled",
  "cast": {}
 },
 {
  "key": "return",
  "title": "بازگشت پادشاه",
  "en": "The Lord of the Rings: The Return of the King",
  "year": 2003,
  "kind": "فیلم",
  "creator": "پیتر جکسون",
  "book": "بازگشت پادشاه و پایان دو برج",
  "diff": "بازگشت به شایر کوتاه‌تر است و فصل پاکسازی شایر بازسازی نشده است.",
  "meta": {
   "انتشار": "1 December 2003 ( Embassy Theatre ) 17 December 2003 (United States) 18 December 2003 (New Zealand)",
   "مدت": "201 minutes",
   "کارگردان": "Peter Jackson",
   "نویسنده": "Fran Walsh Philippa Boyens Peter Jackson",
   "تهیه‌کننده": "Barrie M. Osborne Fran Walsh Peter Jackson",
   "موسیقی": "Howard Shore",
   "فیلم‌بردار": "Andrew Lesnie",
   "تدوین": "Jamie Selkirk",
   "تولید": "WingNut Films New Line Cinema",
   "پخش": "New Line Cinema",
   "کشور": "New Zealand Germany United States",
   "زبان": "English",
   "بازیگران و صداها": "Elijah Wood Ian McKellen Liv Tyler Viggo Mortensen Sean Astin Cate Blanchett John Rhys-Davies Bernard Hill Billy Boyd Dominic Monaghan Orlando Bloom Hugo Weaving Miranda Otto David Wenham Karl Urban John Noble Andy Serkis Ian Holm",
   "نسخهٔ بلند با تیتراژ": "263 دقیقه",
   "جایزهٔ اسکار": "11 جایزه",
   "بودجه / فروش جهانی تقریبی": "94 / 1126.1 میلیون دلار"
  },
  "src": "https://en.wikipedia.org/wiki/The_Lord_of_the_Rings:_The_Return_of_the_King",
  "art": "https://upload.wikimedia.org/wikipedia/en/4/48/Lord_Rings_Return_King.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail_unscaled",
  "cast": {}
 },
 {
  "key": "unexpected",
  "title": "سفر غیرمنتظره",
  "en": "The Hobbit: An Unexpected Journey",
  "year": 2012,
  "kind": "فیلم",
  "creator": "پیتر جکسون",
  "book": "هابیت، فصل‌های ۱ تا ۶ و ضمایم ارباب حلقه‌ها",
  "diff": "برای آزوگ خط داستانی تعقیب گروه ساخته شده و نشست شورای سفید به ماجرا افزوده شده است.",
  "meta": {
   "انتشار": "28 November 2012 (Wellington premiere) 12 December 2012 (New Zealand) 14 December 2012 (United States)",
   "مدت": "169 minutes",
   "کارگردان": "Peter Jackson",
   "نویسنده": "Fran Walsh Philippa Boyens Peter Jackson Guillermo del Toro",
   "تهیه‌کننده": "Carolynne Cunningham Zane Weiner Fran Walsh Peter Jackson",
   "موسیقی": "Howard Shore",
   "فیلم‌بردار": "Andrew Lesnie",
   "تدوین": "Jabez Olssen",
   "تولید": "New Line Cinema Metro-Goldwyn-Mayer Pictures WingNut Films",
   "پخش": "Warner Bros. Pictures",
   "کشور": "New Zealand United States",
   "زبان": "English",
   "بازیگران و صداها": "Ian McKellen Martin Freeman Richard Armitage James Nesbitt Ken Stott Cate Blanchett Ian Holm Christopher Lee Hugo Weaving Elijah Wood Andy Serkis",
   "نسخهٔ بلند با تیتراژ": "182 دقیقه",
   "بودجه / فروش جهانی تقریبی": "200 / 1014.9 میلیون دلار"
  },
  "src": "https://en.wikipedia.org/wiki/The_Hobbit:_An_Unexpected_Journey",
  "art": "https://upload.wikimedia.org/wikipedia/en/b/b3/The_Hobbit-_An_Unexpected_Journey.jpeg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail_unscaled",
  "cast": {}
 },
 {
  "key": "smaug",
  "title": "برهوت اسماگ",
  "en": "The Hobbit: The Desolation of Smaug",
  "year": 2013,
  "kind": "فیلم",
  "creator": "پیتر جکسون",
  "book": "هابیت، فصل‌های ۷ تا ۱۲",
  "diff": "تائوریل شخصیت تازهٔ اقتباس است. فرار با بشکه‌ها و رویارویی دورف‌ها با اژدها گسترش یافته‌اند.",
  "meta": {
   "انتشار": "2 December 2013 (Los Angeles premiere) 12 December 2013 (New Zealand) 13 December 2013 (United States)",
   "مدت": "161 minutes",
   "کارگردان": "Peter Jackson",
   "نویسنده": "Fran Walsh Philippa Boyens Peter Jackson Guillermo del Toro",
   "تهیه‌کننده": "Carolynne Cunningham Zane Weiner Fran Walsh Peter Jackson",
   "موسیقی": "Howard Shore",
   "فیلم‌بردار": "Andrew Lesnie",
   "تدوین": "Jabez Olssen",
   "تولید": "New Line Cinema Metro-Goldwyn-Mayer Pictures WingNut Films",
   "پخش": "Warner Bros. Pictures",
   "کشور": "New Zealand United States",
   "زبان": "English",
   "بازیگران و صداها": "Ian McKellen Martin Freeman Richard Armitage Benedict Cumberbatch Evangeline Lilly Lee Pace Luke Evans Ken Stott James Nesbitt Orlando Bloom",
   "نسخهٔ بلند با تیتراژ": "186 دقیقه",
   "بودجه / فروش جهانی تقریبی": "250 / 959.4 میلیون دلار"
  },
  "src": "https://en.wikipedia.org/wiki/The_Hobbit:_The_Desolation_of_Smaug",
  "art": "https://upload.wikimedia.org/wikipedia/en/4/4f/The_Hobbit_-_The_Desolation_of_Smaug_theatrical_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail_unscaled",
  "cast": {}
 },
 {
  "key": "five-armies",
  "title": "نبرد پنج سپاه",
  "en": "The Hobbit: The Battle of the Five Armies",
  "year": 2014,
  "kind": "فیلم",
  "creator": "پیتر جکسون",
  "book": "هابیت، فصل‌های ۱۳ تا ۱۹",
  "diff": "نبرد از زاویهٔ دید چندین شخصیت روایت می‌شود. در کتاب بخش مهمی از آن از دید بیلبو پنهان است.",
  "meta": {
   "انتشار": "1 December 2014 (London premiere) 11 December 2014 (New Zealand) 17 December 2014 (United States)",
   "مدت": "144 minutes",
   "کارگردان": "Peter Jackson",
   "نویسنده": "Fran Walsh Philippa Boyens Peter Jackson Guillermo del Toro",
   "تهیه‌کننده": "Carolynne Cunningham Zane Weiner Fran Walsh Peter Jackson",
   "موسیقی": "Howard Shore",
   "فیلم‌بردار": "Andrew Lesnie",
   "تدوین": "Jabez Olssen",
   "تولید": "New Line Cinema Metro-Goldwyn-Mayer Pictures WingNut Films",
   "پخش": "Warner Bros. Pictures",
   "کشور": "New Zealand United States",
   "زبان": "English",
   "بازیگران و صداها": "Ian McKellen Martin Freeman Richard Armitage Evangeline Lilly Lee Pace Luke Evans Benedict Cumberbatch Ken Stott James Nesbitt Cate Blanchett Ian Holm Christopher Lee Hugo Weaving Orlando Bloom",
   "نسخهٔ بلند با تیتراژ": "164 دقیقه",
   "بودجه / فروش جهانی تقریبی": "250 / 940.3 میلیون دلار"
  },
  "src": "https://en.wikipedia.org/wiki/The_Hobbit:_The_Battle_of_the_Five_Armies",
  "art": "https://upload.wikimedia.org/wikipedia/en/e/e7/The_Hobbit_-_The_Battle_of_the_Five_Armies.png?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail_unscaled",
  "cast": {}
 },
 {
  "key": "rings",
  "title": "ارباب حلقه‌ها · حلقه‌های قدرت",
  "en": "The Lord of the Rings: The Rings of Power",
  "year": 2022,
  "kind": "سریال",
  "creator": "جی دی پین و پاتریک مک‌کی",
  "book": "ارباب حلقه‌ها و ضمایم، دوران دوم",
  "diff": "رویدادهای چندین سده فشرده شده‌اند. هارفوت‌ها و برخی شخصیت‌ها خط داستانی مستقل دارند.",
  "meta": {
   "انتشار": "September 1, 2022 – present",
   "مدت": "54–76 minutes",
   "کارگردان": "J. D. Payne Patrick McKay",
   "تهیه‌کننده": "Ron Ames Chris Newman Matthew Penry-Davey",
   "موسیقی": "Bear McCreary",
   "تولید": "Amazon MGM Studios New Line Cinema",
   "پخش": "Amazon Prime Video",
   "کشور": "United States",
   "زبان": "English"
  },
  "src": "https://en.wikipedia.org/wiki/The_Lord_of_the_Rings:_The_Rings_of_Power",
  "art": "https://thumb.wikimedia.org/wikipedia/en/thumb/1/1d/LOTR_The_Rings_of_Power_logo.jpg/250px-LOTR_The_Rings_of_Power_logo.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail",
  "cast": {}
 },
 {
  "key": "rohirrim",
  "title": "جنگ روهیریم",
  "en": "The Lord of the Rings: The War of the Rohirrim",
  "year": 2024,
  "kind": "پویانمایی",
  "creator": "کنجی کامی‌یاما",
  "book": "ضمیمهٔ الف، خاندان ائورل",
  "diff": "دختر بی‌نام هلم با نام هرا به مرکز روایت محاصرهٔ روهان می‌آید.",
  "meta": {
   "انتشار": "3 December 2024",
   "مدت": "134 minutes",
   "کارگردان": "Kenji Kamiyama",
   "نویسنده": "Jeffrey Addiss Will Matthews Phoebe Gittins Arty Papageorgiou",
   "تهیه‌کننده": "Philippa Boyens Jason DeMarco Joseph Chou",
   "موسیقی": "Stephen Gallagher",
   "تدوین": "Tsuyoshi Sadamatsu",
   "تولید": "New Line Cinema Warner Bros. Animation Sola Entertainment WingNut Films Domain Entertainment",
   "پخش": "Warner Bros. Pictures",
   "کشور": "New Zealand Japan United States",
   "زبان": "English",
   "بازیگران و صداها": "Brian Cox Gaia Wise Luke Pasqualino Laurence Ubong Williams Lorraine Ashbourne Miranda Otto",
   "اکران آمریکا": "13 December 2024",
   "بودجه / فروش جهانی تقریبی": "30 / 20.76 میلیون دلار"
  },
  "src": "https://en.wikipedia.org/wiki/The_Lord_of_the_Rings:_The_War_of_the_Rohirrim",
  "art": "https://thumb.wikimedia.org/wikipedia/en/thumb/5/5d/LOTR_The_War_of_the_Rohirrim_poster.jpg/250px-LOTR_The_War_of_the_Rohirrim_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail",
  "cast": {
   "330": "Brian Cox",
   "891": "Luke Pasqualino",
   "30": "Miranda Otto"
  }
 },
 {
  "key": "hobbit-1977",
  "title": "هابیت",
  "en": "The Hobbit",
  "year": 1977,
  "kind": "پویانمایی",
  "creator": "آرتور رنکین جونیور و جولز بس",
  "book": "هابیت",
  "diff": "این ویژه‌برنامهٔ تلویزیونی سفر بیلبو را در یک قسمت خلاصه می‌کند. توقف نزد بئورن حذف شده است.",
  "meta": {
   "انتشار": "November 27, 1977",
   "مدت": "78 minutes",
   "کارگردان": "Arthur Rankin Jr. Jules Bass",
   "نویسنده": "Romeo Muller",
   "تهیه‌کننده": "Jules Bass Arthur Rankin, Jr.",
   "موسیقی": "Maury Laws",
   "تولید": "Rankin/Bass Productions Topcraft Limited Company",
   "پخش": "NBC",
   "زبان": "English",
   "بازیگران و صداها": "Orson Bean Richard Boone Hans Conried John Huston Otto Preminger Cyril Ritchard Brother Theodore Glenn Yarbrough Paul Frees Don Messick John Stephenson Jack DeLeon"
  },
  "src": "https://en.wikipedia.org/wiki/The_Hobbit_(1977_film)",
  "art": "https://upload.wikimedia.org/wikipedia/en/9/9e/Hobbit_1977_Original_Film_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail_unscaled",
  "cast": {
   "9": "Orson Bean",
   "2": "John Huston",
   "16": "Hans Conried",
   "13": "Brother Theodore",
   "18": "Richard Boone"
  }
 },
 {
  "key": "bakshi",
  "title": "ارباب حلقه‌ها",
  "en": "The Lord of the Rings",
  "year": 1978,
  "kind": "پویانمایی",
  "creator": "رالف باکشی",
  "book": "یاران حلقه و بخشی از دو برج",
  "diff": "اقتباسی با روتوسکوپی که داستان را تا نبرد گودی هلم پیش می‌برد.",
  "meta": {
   "انتشار": "November 15, 1978 (United States) July 5, 1979 (United Kingdom)",
   "مدت": "133 minutes",
   "کارگردان": "Ralph Bakshi",
   "نویسنده": "Chris Conkling Peter S. Beagle",
   "تهیه‌کننده": "Saul Zaentz",
   "موسیقی": "Leonard Rosenman",
   "فیلم‌بردار": "Timothy Galfas",
   "تدوین": "Donald W. Ernst",
   "تولید": "Fantasy Films Saul Zaentz Film Productions",
   "پخش": "United Artists",
   "کشور": "United Kingdom United States",
   "زبان": "English",
   "بازیگران و صداها": "Christopher Guard William Squire Michael Scholes John Hurt Simon Chandler Dominic Guard Michael Graham Cox Anthony Daniels David Buck"
  },
  "src": "https://en.wikipedia.org/wiki/The_Lord_of_the_Rings_(1978_film)",
  "art": "https://thumb.wikimedia.org/wikipedia/en/thumb/4/40/The_Lord_of_the_Rings_%281978%29.jpg/250px-The_Lord_of_the_Rings_%281978%29.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail",
  "cast": {
   "10": "Christopher Guard",
   "24": "Michael Scholes",
   "21": "John Hurt",
   "2": "William Squire",
   "13": "Peter Woodthorpe"
  }
 },
 {
  "key": "return-1980",
  "title": "بازگشت پادشاه",
  "en": "The Return of the King",
  "year": 1980,
  "kind": "پویانمایی",
  "creator": "جولز بس و آرتور رنکین جونیور",
  "book": "بازگشت پادشاه",
  "diff": "در این ویژه‌برنامه، جشن تولد بیلبو چارچوب بازگویی سفر فرودو با آواز است.",
  "meta": {
   "انتشار": "May 11, 1980",
   "مدت": "98 minutes",
   "کارگردان": "Jules Bass Arthur Rankin Jr.",
   "نویسنده": "Romeo Muller",
   "تهیه‌کننده": "Arthur Rankin Jr. Jules Bass",
   "موسیقی": "Maury Laws",
   "تولید": "Rankin/Bass Productions Topcraft Limited Company",
   "پخش": "ABC",
   "زبان": "English",
   "بازیگران و صداها": "Orson Bean Theodore Bikel William Conrad John Huston Roddy McDowall Brother Theodore Paul Frees Glenn Yarbrough"
  },
  "src": "https://en.wikipedia.org/wiki/The_Return_of_the_King_(1980_film)",
  "art": "https://thumb.wikimedia.org/wikipedia/en/thumb/b/be/The_Return_of_the_King%2C_1980_film.jpg/250px-The_Return_of_the_King%2C_1980_film.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail",
  "cast": {
   "10": "Orson Bean",
   "9": "Orson Bean",
   "24": "Roddy McDowall",
   "2": "John Huston",
   "13": "Brother Theodore"
  }
 },
 {
  "key": "hunt-fan",
  "title": "شکار گالوم",
  "en": "The Hunt for Gollum",
  "year": 2009,
  "kind": "هواداری",
  "creator": "کریس بوشار",
  "book": "یاران حلقه، شورای الروند",
  "diff": "فیلم کوتاه هواداری، اشاره‌های آراگورن به جست‌وجوی گالوم را به روایتی مستقل تبدیل می‌کند.",
  "meta": {
   "انتشار": "3 May 2009",
   "مدت": "38 minutes",
   "کارگردان": "Chris Bouchard",
   "نویسنده": "Chris Bouchard Julianne Honey-Mennal Sabina Sattar Stuart Price",
   "تهیه‌کننده": "Chris Bouchard Brian Lavery Julianne Honey-Mennal Gladys San Juan Spencer Duru",
   "موسیقی": "Adam Langston Andrew Skrabutenas Chris Bouchard (uncredited)",
   "فیلم‌بردار": "Chris Child John-Paul Frazer Gareth Brough Mike Ritchie Neill Phillips Stein Stie",
   "تدوین": "Lewis Albrow",
   "تولید": "Rickety Shack Films Independent Online Cinema",
   "پخش": "Independent Online Cinema",
   "کشور": "United Kingdom",
   "زبان": "English",
   "بازیگران و صداها": "Adrian Webster Arin Alldridge Patrick O'Connor Rita Ramnani Gareth Brough",
   "راوی": "Patrick O'Connor"
  },
  "src": "https://en.wikipedia.org/wiki/The_Hunt_for_Gollum",
  "art": "https://thumb.wikimedia.org/wikipedia/en/thumb/a/a7/Huntforgollumposter1.jpg/250px-Huntforgollumposter1.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail",
  "cast": {
   "21": "Adrian Webster",
   "2": "Patrick O’Connor"
  }
 },
 {
  "key": "keepers",
  "title": "نگهبانان حلقه",
  "en": "Хранители · Khraniteli",
  "year": 1991,
  "kind": "تلویزیونی",
  "creator": "ناتالیا سربریاکووا",
  "book": "یاران حلقه",
  "diff": "اقتباس دو قسمتی تلویزیون لنینگراد ماجرای تام بامبادیل و گلدبری را حفظ می‌کند.",
  "meta": {
   "انتشار": "1991",
   "مدت": "115 minutes (2 episodes)",
   "کارگردان": "Natalya Serebryakova, Costel Tudor Voica",
   "نویسنده": "Natalya Serebryakova",
   "تهیه‌کننده": "Larisa Lebedeva",
   "موسیقی": "Andrei Romanov",
   "فیلم‌بردار": "Anatoliy Korinetskiy",
   "تولید": "Leningrad Television",
   "کشور": "Soviet Union",
   "زبان": "Russian",
   "راوی": "Andrei Romanov"
  },
  "src": "https://en.wikipedia.org/wiki/Khraniteli",
  "art": "https://thumb.wikimedia.org/wikipedia/en/thumb/0/03/Khraniteli_%D0%A5%D1%80%D0%B0%D0%BD%D0%B8%D1%82%D0%B5%D0%BB%D0%B8_title_screen.png/250px-Khraniteli_%D0%A5%D1%80%D0%B0%D0%BD%D0%B8%D1%82%D0%B5%D0%BB%D0%B8_title_screen.png?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail",
  "cast": {
   "10": "Valery Dyachenko",
   "2": "Viktor Kostetsky"
  }
 },
 {
  "key": "hobitit",
  "title": "هابیت‌ها",
  "en": "Hobitit",
  "year": 1993,
  "kind": "تلویزیونی",
  "creator": "تیمو توریکا",
  "book": "هابیت و ارباب حلقه‌ها",
  "diff": "در مجموعهٔ فنلاندی، سم سالخورده داستان را برای کودکان روایت می‌کند و تمرکز بر سفر هابیت‌هاست.",
  "meta": {
   "انتشار": "29 March – 24 May 1993",
   "مدت": "9 × 30 minutes",
   "کارگردان": "Timo Torikka",
   "نویسنده": "Timo Torikka",
   "تهیه‌کننده": "Olof Qvickström",
   "موسیقی": "Toni Edelmann [ fi ]",
   "تولید": "Yle Ryhmateatteri [ fi ]",
   "پخش": "Yle TV1",
   "کشور": "Finland",
   "زبان": "Finnish",
   "بازیگران و صداها": "Matti Pellonpää Martti Suosalo Vesa Vierikko Ville Virtanen Kari Väänänen Leif Wager"
  },
  "src": "https://en.wikipedia.org/wiki/Hobitit",
  "art": "https://thumb.wikimedia.org/wikipedia/en/thumb/2/28/Hobitit.jpg/250px-Hobitit.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail",
  "cast": {
   "24": "Pertti Sveholm",
   "10": "Taneli Mäkelä",
   "21": "Kari Väänänen",
   "13": "Kari Väänänen"
  }
 },
 {
  "key": "hobbit-1967",
  "title": "هابیت کوتاه",
  "en": "The Hobbit",
  "year": 1967,
  "kind": "پویانمایی",
  "creator": "جین دایچ",
  "book": "هابیت",
  "diff": "یک فیلم کوتاه با تصاویر ثابت و راوی که شاهزاده‌ای تازه به ماجرای اژدها می‌افزاید.",
  "meta": {
   "انتشار": "30 June 1967 ( New York )",
   "مدت": "11 min 42 sec",
   "کارگردان": "Gene Deitch",
   "نویسنده": "Gene Deitch",
   "تهیه‌کننده": "William Snyder",
   "موسیقی": "Václav Lidl",
   "فیلم‌بردار": "Adolf Born",
   "کشور": "United States Czechoslovakia",
   "زبان": "English",
   "راوی": "Herb Lass"
  },
  "src": "https://en.wikipedia.org/wiki/The_Hobbit_(1967_film)",
  "art": "https://thumb.wikimedia.org/wikipedia/en/thumb/0/09/Deitch_1967_The_Hobbit_title_screen.png/250px-Deitch_1967_The_Hobbit_title_screen.png?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail",
  "cast": {
   "9": "Herb Lass · narration"
  }
 },
 {
  "key": "born",
  "title": "زادهٔ امید",
  "en": "Born of Hope",
  "year": 2009,
  "kind": "هواداری",
  "creator": "کیت مدیسون",
  "book": "ضمیمهٔ الف، داستان آراگورن و آرون",
  "diff": "فیلم مستقل هواداری از سرگذشت پدر و مادر آراگورن الهام گرفته و یاران تازه‌ای برای آنان ساخته است.",
  "meta": {
   "انتشار": "1 December 2009",
   "مدت": "71 minutes",
   "کارگردان": "Kate Madison",
   "نویسنده": "Paula DiSante (as Alex K. Aldridge)",
   "تهیه‌کننده": "Kate Madison",
   "موسیقی": "Tobias Bublat Adam Langston Jacob Shelby Kevin Webster Rob Westwood Peter Bateman Arjan Kiel Toby and Cody McClure Martin Westlake",
   "فیلم‌بردار": "Neill Phillips",
   "تدوین": "Christopher Dane Kate Madison",
   "تولید": "Actors at Work Productions",
   "کشور": "United Kingdom",
   "زبان": "English",
   "بازیگران و صداها": "Christopher Dane Beth Aynsley Danny George Kate Madison Andrew McDonald Philippa Hammond Iain Marshall Howard Corlett"
  },
  "src": "https://en.wikipedia.org/wiki/Born_of_Hope",
  "art": "https://thumb.wikimedia.org/wikipedia/en/thumb/9/90/Poster_boh_ring.jpg/250px-Poster_boh_ring.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail",
  "cast": {
   "352": "Christopher Dane",
   "353": "Beth Aynsley"
  }
 },
 {
  "key": "hunt",
  "title": "شکار گالوم",
  "en": "The Lord of the Rings: The Hunt for Gollum",
  "year": 2027,
  "kind": "آینده",
  "creator": "اندی سرکیس",
  "book": "یاران حلقه، شورای الروند و ضمایم",
  "diff": "ماجرای جست‌وجوی گالوم پیش از سفر فرودو. مقایسهٔ نهایی با متن پس از انتشار ممکن است.",
  "meta": {
   "انتشار": "17 December 2027",
   "کارگردان": "Andy Serkis",
   "نویسنده": "Fran Walsh Philippa Boyens Phoebe Gittins Arty Papageorgiou",
   "تهیه‌کننده": "Peter Jackson Fran Walsh Philippa Boyens Zane Weiner",
   "موسیقی": "Nitin Sawhney",
   "فیلم‌بردار": "James Friend",
   "تدوین": "Stan Salfas",
   "تولید": "New Line Cinema WingNut Films The Imaginarium Studios",
   "پخش": "Warner Bros. Pictures",
   "کشور": "New Zealand United States",
   "زبان": "English",
   "بازیگران و صداها": "Andy Serkis Ian McKellen Kate Winslet Jamie Dornan Leo Woodall Lee Pace Anya Taylor-Joy Elijah Wood"
  },
  "src": "https://en.wikipedia.org/wiki/The_Lord_of_the_Rings:_The_Hunt_for_Gollum",
  "art": "",
  "cast": {
   "13": "Andy Serkis",
   "2": "Ian McKellen",
   "10": "Elijah Wood",
   "21": "Jamie Dornan",
   "17": "Lee Pace"
  }
 },
 {
  "key": "shadow",
  "title": "سایهٔ گذشته",
  "en": "The Lord of the Rings: Shadow of the Past",
  "year": 0,
  "kind": "آینده",
  "creator": "استیون کلبر، پیتر مک‌گی و فیلیپا بوینز",
  "book": "یاران حلقه، فصل‌های ۳ تا ۸",
  "diff": "پروژهٔ معرفی‌شده با تمرکز بر بخش‌هایی از راه شایر تا بری. نام و جزئیات نهایی ممکن است تغییر کنند.",
  "meta": {
   "وضعیت": "معرفی پروژه · اکران نامشخص"
  },
  "src": "https://au.variety.com/2026/film/news/lord-of-the-rings-movie-stephen-colbert-warner-bros-34612/",
  "art": "",
  "cast": {}
 }
]
const credits411=[
 [
  "2022-09-02",
  65,
  "J. A. Bayona",
  "J. D. Payne & Patrick McKay",
  "https://www.tvmaze.com/episodes/2141182/the-lord-of-the-rings-the-rings-of-power-1x01-a-shadow-of-the-past",
  "https://static.tvmaze.com/uploads/images/original_untouched/421/1052789.jpg"
 ],
 [
  "2022-09-02",
  67,
  "J. A. Bayona",
  "Gennifer Hutchison",
  "https://www.tvmaze.com/episodes/2276050/the-lord-of-the-rings-the-rings-of-power-1x02-adrift",
  "https://static.tvmaze.com/uploads/images/original_untouched/421/1052784.jpg"
 ],
 [
  "2022-09-09",
  69,
  "Wayne Che Yip",
  "Jason Cahill and Justin Doble",
  "https://www.tvmaze.com/episodes/2275060/the-lord-of-the-rings-the-rings-of-power-1x03-adar",
  "https://static.tvmaze.com/uploads/images/original_untouched/421/1053901.jpg"
 ],
 [
  "2022-09-16",
  71,
  "Wayne Che Yip",
  "Stephany Folsom and J. D. Payne & Patrick McKay",
  "https://www.tvmaze.com/episodes/2275061/the-lord-of-the-rings-the-rings-of-power-1x04-the-great-wave",
  "https://static.tvmaze.com/uploads/images/original_untouched/422/1056498.jpg"
 ],
 [
  "2022-09-23",
  72,
  "Wayne Che Yip",
  "Justin Doble",
  "https://www.tvmaze.com/episodes/2275062/the-lord-of-the-rings-the-rings-of-power-1x05-partings",
  "https://static.tvmaze.com/uploads/images/original_untouched/423/1057763.jpg"
 ],
 [
  "2022-09-30",
  69,
  "Charlotte Brändström",
  "Nicholas Adams & Justin Doble and J. D. Payne & Patrick McKay",
  "https://www.tvmaze.com/episodes/2275064/the-lord-of-the-rings-the-rings-of-power-1x06-udun",
  "https://static.tvmaze.com/uploads/images/original_untouched/424/1060200.jpg"
 ],
 [
  "2022-10-07",
  72,
  "Charlotte Brändström",
  "Jason Cahill",
  "https://www.tvmaze.com/episodes/2275065/the-lord-of-the-rings-the-rings-of-power-1x07-the-eye",
  "https://static.tvmaze.com/uploads/images/original_untouched/425/1062886.jpg"
 ],
 [
  "2022-10-14",
  72,
  "Wayne Che Yip",
  "Gennifer Hutchison and J. D. Payne & Patrick McKay",
  "https://www.tvmaze.com/episodes/2275059/the-lord-of-the-rings-the-rings-of-power-1x08-alloyed",
  "https://static.tvmaze.com/uploads/images/original_untouched/426/1065910.jpg"
 ],
 [
  "2024-08-29",
  76,
  "Charlotte Brändström",
  "Gennifer Hutchison",
  "https://www.tvmaze.com/episodes/2867111/the-lord-of-the-rings-the-rings-of-power-2x01-elven-kings-under-the-sky",
  "https://static.tvmaze.com/uploads/images/original_untouched/533/1333470.jpg"
 ],
 [
  "2024-08-29",
  62,
  "Charlotte Brändström Louise Hooper",
  "Jason Cahill",
  "https://www.tvmaze.com/episodes/2879210/the-lord-of-the-rings-the-rings-of-power-2x02-where-the-stars-are-strange",
  "https://static.tvmaze.com/uploads/images/original_untouched/533/1333471.jpg"
 ],
 [
  "2024-08-29",
  66,
  "Louise Hooper Charlotte Brändström",
  "Helen Shang",
  "https://www.tvmaze.com/episodes/2879211/the-lord-of-the-rings-the-rings-of-power-2x03-the-eagle-and-the-sceptre",
  "https://static.tvmaze.com/uploads/images/original_untouched/533/1333472.jpg"
 ],
 [
  "2024-09-05",
  65,
  "Louise Hooper Sanaa Hamri",
  "Glenise Mullins",
  "https://www.tvmaze.com/episodes/2957342/the-lord-of-the-rings-the-rings-of-power-2x04-eldest",
  "https://static.tvmaze.com/uploads/images/original_untouched/534/1335419.jpg"
 ],
 [
  "2024-09-12",
  61,
  "Louise Hooper Sanaa Hamri",
  "Nicholas Adams",
  "https://www.tvmaze.com/episodes/2957343/the-lord-of-the-rings-the-rings-of-power-2x05-halls-of-stone",
  "https://static.tvmaze.com/uploads/images/original_untouched/535/1338007.jpg"
 ],
 [
  "2024-09-19",
  63,
  "Sanaa Hamri",
  "Justin Doble",
  "https://www.tvmaze.com/episodes/2957344/the-lord-of-the-rings-the-rings-of-power-2x06-where-is-he",
  "https://static.tvmaze.com/uploads/images/original_untouched/536/1340391.jpg"
 ],
 [
  "2024-09-26",
  72,
  "Charlotte Brändström",
  "J. D. Payne & Patrick McKay and Justin Doble",
  "https://www.tvmaze.com/episodes/2957345/the-lord-of-the-rings-the-rings-of-power-2x07-doomed-to-die",
  "https://static.tvmaze.com/uploads/images/original_untouched/537/1342668.jpg"
 ],
 [
  "2024-10-03",
  73,
  "Charlotte Brändström",
  "J. D. Payne & Patrick McKay",
  "https://www.tvmaze.com/episodes/2957346/the-lord-of-the-rings-the-rings-of-power-2x08-shadow-and-flame",
  "https://static.tvmaze.com/uploads/images/original_untouched/537/1344782.jpg"
 ],
 [
  "2026-11-11",
  74,
  "Charlotte Brändström",
  "J. D. Payne & Patrick McKay",
  "https://www.tvmaze.com/episodes/3615601/the-lord-of-the-rings-the-rings-of-power-3x01-marnukh",
  "https://static.tvmaze.com/uploads/images/original_untouched/650/1627247.jpg"
 ],
 [
  "2026-11-11",
  69,
  "Charlotte Brändström",
  "Justin Doble",
  "https://www.tvmaze.com/episodes/3682718/the-lord-of-the-rings-the-rings-of-power-3x02-the-gift-of-men",
  "https://static.tvmaze.com/uploads/images/original_untouched/650/1627248.jpg"
 ],
 [
  "2026-11-11",
  58,
  "Sanaa Hamri",
  "J. D. Payne & Patrick McKay",
  "https://www.tvmaze.com/episodes/3682719/the-lord-of-the-rings-the-rings-of-power-3x03-the-secret-fire",
  "https://static.tvmaze.com/uploads/images/original_untouched/650/1627249.jpg"
 ],
 [
  "2026-11-11",
  57,
  "Sanaa Hamri",
  "Justin Doble",
  "https://www.tvmaze.com/episodes/3682720/the-lord-of-the-rings-the-rings-of-power-3x04-gundabad",
  "https://static.tvmaze.com/uploads/images/original_untouched/650/1627250.jpg"
 ],
 [
  "2026-11-18",
  55,
  "Sanaa Hamri",
  "J. D. Payne & Patrick McKay",
  "https://www.tvmaze.com/episodes/3682721/the-lord-of-the-rings-the-rings-of-power-3x05-the-lady-of-lorien",
  "https://static.tvmaze.com/uploads/images/original_untouched/652/1630607.jpg"
 ],
 [
  "2026-11-18",
  64,
  "Stefan Schwartz",
  "Justin Doble",
  "https://www.tvmaze.com/episodes/3682722/the-lord-of-the-rings-the-rings-of-power-3x06-from-valinor",
  "https://static.tvmaze.com/uploads/images/original_untouched/652/1630608.jpg"
 ],
 [
  "2026-11-24",
  67,
  "Stefan Schwartz",
  "J. D. Payne & Patrick McKay & Justin Doble",
  "https://www.tvmaze.com/episodes/3682723/the-lord-of-the-rings-the-rings-of-power-3x07-orodruin",
  "https://static.tvmaze.com/uploads/images/original_untouched/653/1633653.jpg"
 ],
 [
  "2026-11-24",
  70,
  "Charlotte Brändström",
  "J. D. Payne & Patrick McKay",
  "https://www.tvmaze.com/episodes/3682724/the-lord-of-the-rings-the-rings-of-power-3x08-the-doom-of-men",
  "https://static.tvmaze.com/uploads/images/original_untouched/653/1633654.jpg"
 ]
]

;'use strict'
const movieKey411=w=>films411[Math.min(w,6)].key
const movieOrder411=[6,7,3,4,5,16,0,1,2,17,14,8,9,10,12,13,15,11]
const storyFilm411=[6,6,6,3,4,5,16,0,1,2]
const want411=['بدون نشان','می‌خواهم ببینم','در حال تماشا','دیده‌ام']
const filmId411=i=>'film-'+films411[i].key
const storyStatus411=id=>id<3?(Array.from({length:8},(_,j)=>shelf411['episode-'+(id*8+j+1)]||0)):null
function status411(id){
 const s=storyStatus411(id)
 return s?s.every(x=>x===3)?3:s.some(x=>x>=2)?2:s.includes(1)?1:0:shelf411[filmId411(storyFilm411[id])]||0
}
function migrate411(){migrate412()}
function controls411(key,soon=false){
 const v=shelf411[key]||0
 return '<div class="flow watching411" role="group" aria-label="وضعیت تماشا">'+want411.map((name,k)=>k&&(!soon||k===1)?'<button class="chip" aria-pressed="'+(k===v)+'" data-key411="'+key+'" value="'+k+'">'+name+(v===k?' ✓':'')+'</button>':'').join('')+'</div>'
}
const cinemaRoles411=(i,key)=>roles43(i).filter(([a,w])=>[...w].some(n=>Math.min(+n,6)===key))
function filmLinks411(i,actor){
 return films411.map((f,j)=>((actor?ids43.some(n=>cinemaRoles411(n,j).some(r=>r[0]===actor)):(f.cast[i]||cinemaRoles411(i,j).length))?a411('cinema/'+f.key,f.title+' · '+(f.year?asFa(f.year):'آینده')):'')).join('')
}
function workMatch411(f,q){return matchFilm412(f,q)}
const poster411=i=>i>=16?'img/'+(i===16?'face13':'face10')+'.webp':'cinema/'+(i===6?'s16':'p'+i)+'.webp'
function movieCard411(i){
 const f=films411[i],v=i===6?statusSeries412():shelf411[filmId411(i)]
 return '<a class="card411 film411" href="#cinema/'+f.key+'"><img alt="" loading="lazy" src="'+poster411(i)+'"><div><small>'+f.kind+' · '+(f.year?asFa(f.year):'در توسعه')+'</small><h3>'+esc(f.title)+'</h3><span>'+esc(f.creator)+'</span><small>'+(v?want411[v]:i===6?'۳ فصل · ۲۴ قسمت':textFilm411(f.meta['مدت']||'زمان نامشخص'))+'</small></div></a>'
}
function epCard411(e,n){
 const v=shelf411['episode-'+n]
 return '<a class="card411" href="#cinema/ep'+n+'"><img loading="lazy" alt="" src="' + (protect()?'cinema/p6.webp':'cinema/e'+(n-1)+'.webp')+'"><div><small>'+works43[6+e.s]+' · قسمت '+num(e.j+1)+'</small><h3>'+(protect()?'حلقه‌های قدرت':esc(e.title))+'</h3><span>'+num(credits411[n-1][1])+' دقیقه</span><small>'+(v?want411[v]:'')+'</small></div></a>'
}
const textFilm411=v=>asFa(esc(String(v)).replace(/minutes|min\b/g,'دقیقه').replace(/sec\b/g,'ثانیه').replace('episodes','قسمت').replace(/English/g,'انگلیسی').replace(/United States/g,'آمریکا').replace(/United Kingdom/g,'بریتانیا').replace(/New Zealand/g,'نیوزیلند').replace('Finland','فنلاند').replace('Finnish','فنلاندی').replace('Soviet Union','اتحاد شوروی').replace('Russian','روسی').replace('present','ادامه دارد'))
const facts411=o=>'<dl class="facts411">'+Object.entries(o).map(([k,v])=>'<div><dt>'+k+'</dt><dd dir="auto">'+textFilm411(v)+'</dd></div>').join('')+'</dl>'
function episodeDetail411(n){
 const e=episodes47[n-1],[date,minutes,dir,writer,url,still]=credits411[n-1]
 document.title='حلقه‌های قدرت · '+works43[6+e.s]+' · قسمت '+num(e.j+1)
 return '<div class="center">'+a411('cinema/rings','حلقه‌های قدرت','link')+'<h1>'+document.title+'</h1>'+controls411('episode-'+n)+hidden('<img class="still411" alt="'+(protect()?'پوستر عمومی':'نمای قسمت')+'" src="cinema/'+(protect()?'p6':'e'+(n-1))+'.webp"><h2>'+esc(e.title)+'</h2><bdi>'+esc(e.en)+'</bdi><p>'+esc(e.desc)+'</p>'+facts411({'پخش':date,'مدت':num(minutes)+' دقیقه','کارگردان':dir,'نویسنده':writer})+flow411(e.ids.filter(i=>bios[i]).map(linkId).join(''),'شخصیت‌ها')+(flow411(e.ids.filter(i=>data[i][0]==='مکان').map(linkId).join(''),'مکان‌ها')||'<p class="muted">در خلاصهٔ ثبت‌شده مکان مشخصی نیامده است.</p>')+(flow411(journeyLinks411(tours411.filter(r=>r.episodes?.includes(n))),'مسیرهای قسمت')||flow411(journeyLinks411(tours411.filter(r=>r.places.some(i=>e.ids.includes(i))).slice(0,5)),'سفرهای دارای مکان مشترک با این قسمت')||a411('journeys','مرور همهٔ مسیرها'))+'<div class="frames43">'+e.frames.map(([i,w,j,k])=>frame43(i,k,linkId(i)+' · '+actorLink43(cast43[i].find(r=>r[2]===k)[0]))).join('')+'</div>'+flow411(times44.flatMap((t,k)=>t.ep49===n-1&&!(k in merged47)?[a411('time/e'+k,'گاه‌شمار قسمت')]:[]).join('')+a411('stories/'+e.s,'روایت فصل')))+flow411(ext(url,'مشخصات و تصویر · TVmaze')+ext(urls47[e.s],'راهنمای فصل')+ext(films411[6].src,'عوامل'))+flow411((n>1?a411('cinema/ep'+(n-1),'قسمت قبلی'):'')+(n<24?a411('cinema/ep'+(n+1),'قسمت بعدی ←'):''))+'</div>'
}
function seasonBlocks411(){
 return [0,1,2].map(s=>{
  const es=episodes47.filter(e=>e.s===s),count=storyStatus411(s).filter(x=>x===3).length
  return '<details class="sheet season411" '+(count>0&&count<8?'open':'')+'><summary>'+works43[s+6]+' · '+asFa(years47[s])+' · '+num(count)+' از ۸ قسمت دیده شده</summary>'+a411('cinema/s'+(s+1),'پروندهٔ فصل','link')+(s<2?'<img class="seasonArt411" src="cinema/s'+(16+s)+'.webp" alt="تصویر فصل">':'')+'<div class="grid411">'+es.map(e=>epCard411(e,s*8+e.j+1)).join('')+'</div></details>'
 }).join('')
}
function movieDetail411(i){
 const f=films411[i],next=movieOrder411[movieOrder411.indexOf(i)+1],sid=storyFilm411.indexOf(i)
 const codes=['tt0120737','tt0167261','tt0167260','tt0903624','tt1170358','tt2310332','tt7631058','tt14824600']
 const rs=ids43.flatMap(n=>cinemaRoles411(n,i).map(([a,w,k,cap])=>[n,a,w,k,cap]))
 const journeys=tours411.filter(r=>[...r.films].some(w=>Math.min(+w,6)===i)||r.otherFilms?.includes(i))
 const links=storyFilm411.flatMap((m,k)=>m===i?[a411('stories/'+k,k<3?works43[k+6]:'داستان اثر')]:[]).join('')
 const names=[...new Set(rs.map(([n,a])=>linkId(n)+' · '+(actorLink43(a)||'نام ثبت نشده'))),...Object.entries(f.cast).map(([n,a])=>linkId(+n)+' · '+type412(i,+n)+' · '+personLink412(a)+ext(f.src,'منبع نقش'))]
 document.title=f.title+' | سینما'
 const source=(i===6?ext('https://en.wikipedia.org/wiki/The_Lord_of_the_Rings:_The_Rings_of_Power_season_1','تصویر فصل اول')+ext('https://en.wikipedia.org/wiki/The_Lord_of_the_Rings:_The_Rings_of_Power_season_2','تصویر فصل دوم'):'')+ext(f.src,'منبع مشخصات')+(f.art?ext(f.art,'منبع تصویر'):'')+(codes[i]?ext('https://www.imdb.com/title/'+codes[i]+'/videogallery/','گالری ویدئوهای IMDb'):'')+(f.meta['بودجه / فروش جهانی تقریبی']?ext('https://www.the-numbers.com/movies/franchise/Peter-Jacksons-Lord-of-the-Rings','فروش · The Numbers'):'')+(i===6?ext('https://www.primevideo.com/detail/0TUVXIO58IUNEPNBF8363Z7YGL','Prime Video'):'')+(i===16?stories[6][5].map(([t,u])=>ext(u,t)).join(''):'')
 return '<div class="center">'+a411('cinema','سینما','link')+'<div class="poster411"><img src="'+poster411(i)+'" alt="'+(i>=16?'تصویرسازی اطلس':'تصویر معرفی اثر')+'"><div><small>'+f.kind+' · '+(f.year?asFa(f.year):'زمان نامشخص')+'</small><h1>'+esc(f.title)+'</h1><bdi>'+esc(f.en)+'</bdi><p>'+esc(f.creator)+'</p></div></div>'+(i>=16?'<small>تصویرسازی اطلس · اطلاعات اولیه و قابل تغییر</small>':'')+control412(i)+(i===6?seasonBlocks411()+flow411(a411('cinema/s4','فصل چهارم · در پیش‌تولید')):'')+showcase412(i)+flow411(links+a411('books','همراه کتاب‌ها'))+hidden((sid>=0&&i!==6?'<p>'+esc(stories[sid][2])+'</p>':'')+'<section class="sheet"><h2>'+esc(f.book)+'</h2><p>'+esc(f.diff)+'</p></section>')+'<h2>شناسنامهٔ اثر</h2>'+facts411(f.meta)+hidden((names.length?'<h2>نقش‌ها و '+(f.kind==='پویانمایی'?'صداپیشگان':'بازیگران')+'</h2><div class="names411">'+names.map(n=>'<div>'+n+'</div>').join('')+'</div>':'')+flow411(journeyLinks411(journeys),'مسیرهای مرتبط')+(rs.some(r=>r[3])?'<details class="sheet"><summary>گالری نقش‌ها</summary><div class="frames43">'+rs.filter(r=>r[3]&&(exact43[r[3]]===undefined||Math.min(6,exact43[r[3]])===i)).map(([n,a,w,k])=>frame43(n,k,linkId(n)+' · '+roleLabel43(cast43[n].find(r=>r[2]===k)))).join('')+'</div></details>':''))+flow411(source,'منابع و ویدئوها')+'<p class="muted">بازبینی ۳۰ دسامبر ۲۰۲۶ · فقط تاریخ‌ها و عوامل ثبت‌شده نمایش داده می‌شوند. منابع بیرونی به اینترنت نیاز دارند.</p>'+flow411(next!=null&&movieOrder411.indexOf(i)<9?a411('cinema/'+films411[next].key,'بعدی در ترتیب داستانی · '+films411[next].title):'')+'</div>'
}
function cinema411(sub){
 if(/^s[1-4]$/.test(sub||''))return season412(+sub[1])
 const i=films411.findIndex(f=>f.key===sub),ep=/^ep([1-9]|1\d|2[0-4])$/.exec(sub)
 if(i>=0||ep){
  if(ep)save411('recent-1',+ep[1]);else if(i!==6)save411('recent-2',i)
  main.innerHTML=i>=0?movieDetail411(i):episodeDetail411(+ep[1])
  main.querySelector('.center h1')?.insertAdjacentHTML('afterend',ep?lens414(+ep[1]-1,true):lens414(i))
  for(const b of main.querySelectorAll('[data-key411]'))b.onclick=()=>{
   const k=b.dataset.key411
   mark412(k,!+b.value||shelf411[k]===+b.value?null:+b.value,()=>{const y=scrollY;cinema411(sub);window.scrollTo(0,y)})
  }
  return
 }
 list411('سینما','اثر، قسمت، بازیگر یا کارگردان',[
  ['kind411','همهٔ آثار',[...new Set(films411.map(f=>f.kind)),'قسمت'].map(k=>[k,k])],
  ['sort411','ترتیب پیشنهادی',[['year','سال انتشار'],['new','جدیدترین']]],
  ['seen411','وضعیت تماشا',want411.map((k,i)=>[i,k])]
 ],(q,kind,sort,status)=>{
  const code=episodeCode410(q),season=findSeason412(q)
  const items=movieOrder411.filter(i=>{
   const f=films411[i]
   return !season&&!code&&(!kind||kind===f.kind)&&(!status||+status===(i===6?statusSeries412():shelf411[filmId411(i)]||0)||status==='1'&&shelf411[filmId411(i)]===1)&&(workMatch411(f,q)||Object.keys(f.cast).some(n=>clean(data[n][1]).includes(q))||ids43.some(n=>cinemaRoles411(n,i).some(([a])=>clean([data[n][1],data[n][2],...((actors43[a]||[]).slice(0,2))].join(' ')).includes(q))))
  })
  if(sort)items.sort((a,b)=>sort==='year'?(films411[a].year||9999)-(films411[b].year||9999):films411[b].year-films411[a].year)
  const eps=kind==='قسمت'||(!kind&&(q||status))?episodes47.flatMap((e,j)=>(!status||+status===(shelf411['episode-'+(j+1)]||0))&&(!q||season===e.s+1||code===j+1||!protect()&&clean(e.title+' '+e.en+' '+credits411[j][2]+' '+credits411[j][3]).includes(q))?[epCard411(e,j+1)]:[]):[]
  return season===4&&!status? [a411('cinema/s4','فصل چهارم · در پیش‌تولید')]:[...items.map(movieCard411),...eps]
 })
}

;'use strict'
milestones.push(['۴.۱۱.۰','سفرها و سینمای سرزمین میانه','فهرست سفرها، پروندهٔ آثار و قسمت‌ها، ادامهٔ مسیر و پیشرفت تماشا','journeys'])
features.journeys=['همهٔ مسیرها','سفرها، مسافران و ایستگاه‌ها','M5 7a3 3 0 1 0 0-6 3 3 0 1 0 0 6M5 7h12a3 3 0 1 1 0 6H7a3 3 0 0 0 0 6h9M19 22a3 3 0 1 0 0-6 3 3 0 1 0 0 6',journeys411]
features.cinema=['سینما','فیلم‌ها، سریال‌ها و عوامل','M3 4h18v16H3zM7 4v16M17 4v16M3 9h4m-4 6h4m10-6h4m-4 6h4M10 9l4 3-4 3z',cinema411]
const eras411=['سال‌های درختان','دوران اول','دوران دوم','دوران سوم','دوران چهارم']
const a411=(h,t,c='chip')=>'<a class="'+c+'" href="#'+h+'">'+esc(t)+'</a>'
const flow411=(s,title='')=>s?'<section class="block411">'+(title?'<h2>'+esc(title)+'</h2>':'')+'<div class="flow">'+s+'</div></section>':''
const opts411=(a)=>a.map(([v,t])=>'<option value="'+esc(String(v))+'">'+esc(t)+'</option>').join('')
const tourUrl411=(r,k=0)=>'atlas/'+r.map+','+r.id+','+k
const journeyLinks411=ls=>ls.map(r=>a411('journeys/'+r.id,r.name)).join('')
const tourMatch411=(r,q)=>[r.name,tripParty[r.id],r.year,eras411[r.age],charts[r.map].title,...r.party.concat(r.places).flatMap(i=>data[i].slice(1,3)),...r.src.map(sourceLabel42)].some(n=>clean(n).includes(q))
function validShelf411(o){return check412(o)}
const shelf411=readPref('shelf411',{})
function save411(key,v){return update412({[key]:v})}
const chipTime411=(r)=>eras411[r.age]+(r.year.includes('دوران')||r.year.includes('سال‌های')?'':' · '+r.year)
function tourCard411(r){
 const n=shelf411[r.key]
 const intro=protect()?eras411[r.age]:data[r.places[0]][1]+' ← '+data[r.places.at(-1)][1]
 return '<a class="card411" href="#journeys/'+r.id+'"><img loading="lazy" alt="" src="thumb/'+r.art+'.webp"><div><small>'+num(r.places.length)+' ایستگاه · '+esc(charts[r.map].title)+'</small><h3>'+esc(r.name)+'</h3><span>'+esc(intro)+'</span><small>'+(shelf411['pin-'+r.id]?'★ ':'')+(shelf411['best-'+r.id]===r.steps.length-1?'✓ رسیده · ':'')+(n!=null?'ایستگاه '+num(n+1)+' از '+num(r.places.length):eras411[r.age])+'</small></div></a>'
}
function list411(title,hint,filters,show){
 main.innerHTML='<h1>'+title+'</h1><div class="find411"><input type="search" autocomplete="off" id="lookup411" placeholder="'+hint+'" aria-label="'+hint+'">'+filters.map(([key,label,items])=>'<select id="'+key+'" aria-label="'+label+'">'+opts411([['',label],...items])+'</select>').join('')+'</div><div class="line"><p role="status" class="muted" id="size411"></p><button class="link" id="clear411">پاک کردن فیلترها</button></div><div class="grid411" id="list411"></div>'
 const fields=[$('lookup411'),...filters.map(f=>$(f[0]))]
 const render=()=>{const cards=show(...fields.map((e,j)=>j?e.value:clean(e.value)));$('size411').textContent=num(cards.length)+' نتیجه';$('list411').innerHTML=cards.join('')||'<p>نتیجه‌ای یافت نشد. فیلترها را پاک کنید یا نام دیگری بنویسید.</p>'}
 for(const x of fields)x.addEventListener(x.tagName==='SELECT'?'change':'input',render)
 $('clear411').onclick=()=>{fields.forEach(x=>x.value='');render()}
 render()
}
function journeys411(sub){
 const r=tours411[sub]
 if(!r||!/^\d+$/.test(sub||'')){
  list411('همهٔ مسیرها','نام سفر، مسافر یا ایستگاه',[
   ['era411','همهٔ دوران‌ها',eras411.map((x,i)=>[i,x])],
   ['atlas411','همهٔ نقشه‌ها',charts.map((c,i)=>[i,c.title]).filter(([i])=>tours411.some(r=>r.map===i))],
   ['source411','همهٔ منابع',[...new Set(tours411.flatMap(t=>t.src.map(k=>sources42[k][0])))].map(n=>[n,n])],
   ['scene411','همهٔ اقتباس‌ها',works43.map((n,i)=>[i,i>=6?'حلقه‌های قدرت · '+n:n]).filter(([i])=>tours411.some(r=>r.films.includes(String(i)))).concat(films411.flatMap((f,j)=>tours411.some(r=>r.otherFilms.includes(j))?[[('m'+j),titles412(j)]]:[]))],
   ['scope411','نوع مسیر',[['سفر اصلی','سفر اصلی'],['بخشی از سفر','بخشی از سفر']]],
   ['my411','همهٔ سفرها',[['pin','نشان‌شده'],['start','آغازشده'],['end','رسیده به مقصد']]]
  ],(q,era,map,src,scene,scope,mode)=>tours411.filter(t=>(!scope||scope===t.category)&&(!q||tourMatch411(t,q))&&(!era||+era===t.age)&&(!map||+map===t.map)&&(!src||t.src.some(k=>sources42[k][0]===src))&&(!scene||(scene.startsWith('m')?t.otherFilms.includes(+scene.slice(1)):t.films.includes(scene)))&&(!mode||(mode==='pin'?shelf411['pin-'+t.id]:mode==='end'?shelf411['best-'+t.id]===t.steps.length-1:(shelf411[t.key]!=null&&shelf411['best-'+t.id]!==t.steps.length-1)))).map(tourCard411))
  return
 }
 const step=shelf411[r.key]??0, pin='pin-'+r.id
 document.title=r.name+' | همهٔ مسیرها'
 main.innerHTML='<div class="center"><div class="line">'+a411('journeys','همهٔ مسیرها','link')+'<button class="chip" id="pin411"></button></div><div class="banner411"><img src="img/'+r.art+'.webp" alt=""><div><small>'+esc(r.category+' · '+chipTime411(r))+' · '+num(r.steps.length)+' ایستگاه</small><h1>'+esc(r.name)+'</h1></div></div><div class="flow">'+a411(tourUrl411(r,step),step?'ادامه از ایستگاه '+num(step+1):'نمایش روی نقشه','pill')+(step?a411(tourUrl411(r),'شروع از ابتدا'):'')+'</div>'+hidden('<p>'+esc(r.intro)+'</p><p class="muted">'+esc(tripParty[r.id])+'</p>'+flow411(r.party.map(linkId).join(''),'شخصیت‌های مسیر')+'<section class="sheet"><h2>ایستگاه‌ها</h2><p class="muted">خط بین نقاط شماتیک است. هر ایستگاه را برای دیدن نقشه انتخاب کنید.</p><ol class="steps411">'+r.steps.map(([i,n],k)=>'<li id="'+r.stations[k].key+'"><a href="#'+tourUrl411(r,k)+'"><img loading="lazy" alt="" src="'+(r.stations[k].art==='pin413'?'pin413.svg':'thumb/'+r.stations[k].art+'.webp')+'"><strong>'+esc(data[i][1])+'</strong><span>'+esc(n)+'</span></a>'+a411('item/'+i,'شناسنامهٔ مکان','link')+a411('time/e'+r.stations[k].record414,'رویداد ایستگاه','link')+'<details><summary>نقش‌ها و منابع '+(r.static?'مسیر':'این بخش')+'</summary><div class="flow">'+station412(r,k)+'</div></details></li>').join('')+'</ol></section>'+flow411(r.ev.map(n=>a411('time/e'+n,times44[n].y+' · '+times44[n].n)).join(''),'رویدادهای مرتبط')+flow411(r.src.map(k=>a411('refs/'+k,sourceLabel42(k))).join(''),'متن و فصل')+flow411([...r.films].map(n=>a411('cinema/'+(+n>=6?'s'+(+n-5):movieKey411(+n)),work43(n))).join(''),'آثار مرتبط با این سفر')+flow411(journeyLinks411(tours411.filter(t=>t!==r&&t.places.some(i=>r.places.includes(i))).slice(0,8)),'مسیرهایی با ایستگاه مشترک'))+'</div>'
 const btn=$('pin411'),sync=()=>{btn.setAttribute('aria-pressed',String(!!shelf411[pin]));btn.textContent=shelf411[pin]?'حذف نشان سفر':'نشان کردن سفر'}
 btn.onclick=()=>{save411(pin,shelf411[pin]?null:1);sync()};sync()
}
function map411(){
 const t=tours411[$('journey')?.value],aside=main.querySelector('.journeyPanel')
 if(!aside)return
 main.querySelector('.heading')?.after(Object.assign(document.createElement('div'),{className:'flow maplinks411',innerHTML:a411('journeys','همهٔ مسیرها')+(t?a411('journeys/'+t.id,'جزئیات سفر'):'')}))
 if(!t)return
 const k=Number(location.hash.split(',')[2])||0
 if(t.steps[k])update412({[t.key]:k,['best-'+t.id]:Math.max(k,shelf411['best-'+t.id]||0),'recent-0':t.id})
 const el=aside.querySelector('.focus')
 const summary=main.querySelector('.tour45')
 if(summary&&el)summary.after(el)
 const repeats=[...new Set(t.places.filter((i,j)=>t.places.indexOf(i)!==j))]
 const choose=i=>t.places.map((x,j)=>i===x?a411(tourUrl411(t,j),num(j+1)+' · '+data[i][1]+' · '+t.steps[j][1]):'').join('')
 if(repeats.length){
  const info=document.createElement('details');info.className='sheet';info.innerHTML='<summary>ایستگاه‌های رفت و برگشت</summary>'+flow411(repeats.map(choose).join(''))
  aside.prepend(info)
  for(const a of main.querySelectorAll('#terrain a.mark')){
   const id=t.places[Number(a.getAttribute('href').split(',')[2])]
   if(!repeats.includes(id))continue
   a.addEventListener('click',e=>{e.preventDefault();info.open=true;info.querySelector('.flow').innerHTML=choose(id);info.scrollIntoView({block:'center'})})
  }
 }
}
function finish411(){
 if(page==='atlas')map411()
 if(page==='item'&&!protect()){
  const i=+location.hash.split('/')[1],life=main.querySelector('.part45 .body47')
  const links=journeyLinks411(tours411.filter(t=>t.party.includes(i)))
  if(life&&links)life.insertAdjacentHTML('beforeend',flow411(links,'سفرهای مرتبط'))
  const roles=main.querySelectorAll('.part45 .body47')[2]
  if(roles)roles.insertAdjacentHTML('afterbegin',flow411(filmLinks411(i),'در سینما و تلویزیون'))
 }
 if(page==='actors'&&main.querySelector('.actor43')){
  const k=location.hash.split('/')[1]
  const orig={"0.10": "https://commons.wikimedia.org/wiki/File:John_Rhys-Davies_NASA_2025.jpg", "spence": "https://commons.wikimedia.org/wiki/File:Bruce_Spence_Photograph.jpg"}
  if(orig[k])main.querySelector('.actor43 small').insertAdjacentHTML('afterend',ext(orig[k],'اصل تصویر و مجوز'))
  main.querySelector('.actor43').insertAdjacentHTML('afterend',flow411(filmLinks411(-1,k),'آثار این هنرمند'))
 }
 if(page==='saved'&&!protect()){
  const links=journeyLinks411(tours411.filter(t=>shelf411['pin-'+t.id]))
  if(links)main.insertAdjacentHTML('afterbegin',flow411(links,'سفرهای نشان‌شده'))
 }
 if(page==='home'){
  $('q').addEventListener('input',()=>{
   const q=clean($('q').value);if(q.length<2)return
   $('instant').insertAdjacentHTML('afterbegin',suggest411(q).slice(0,3).join(''))
  })
 }
}
function suggest411(q){return suggest412(q)}

;'use strict'
data[1030]=['شخصیت','هرا','Héra','جنگ روهیریم','سوارکار روهان و دختر هلم پتک‌دست که با تصمیم‌گیری دیگران دربارهٔ ازدواجش مخالفت می‌کند.']
notes42[1030]='در ضمیمهٔ الف ارباب حلقه‌ها از دختر هلم نامی برده نمی‌شود. فیلم جنگ روهیریم نام هرا را برای او برگزیده و دفاع از مردم روهان در زمستان طولانی را از نگاه او روایت می‌کند. هالت و هاما برادران او هستند.'
facts43[1030]=['زن',null,'دختر هلم','Héra']
standaloneAdaptations.add(1030)
bios[1030]=['انسان',['Hera'],[330],[],'','',['Rohan'],'',['ta']]
screens42[1030]=['',notes42[1030]]
cast43[1030]=[];ids43.push(1030);cast[1030]=['','','',''];aliases[1030]='Hera هِرا'
addFace(1030,'face1030')
for(const i of [1030,39,950,19,38,42,1022,132,232,35,151,202,40,185,248,1021,1023,37,208,252,376,816,41,140,141,161,165,264,266,352,363,823,862,1014,1028,18,142,150,158,162,173,207,228,263,269,298,322,323,333])photos['face'+i][4]='اطلس ۴.۱۲ · تصویرسازی با هوش مصنوعی'
sources42.WAR412=['جنگ روهیریم · اقتباس','پویانمایی ۲۰۲۴، روایت ائووین']
for(const [y,n,ids] of [['آغاز درگیری','فِرکا از هلم می‌خواهد هرا را به همسری وولف درآورد. نام دختر و موضع او روایت فیلم است.',[1030,330,891]],['زمستان طولانی','در روایت پویانمایی، هرا در دژ شاخ‌آواز راه نجات مردم محاصره‌شده را جست‌وجو می‌کند.',[1030,483]]]){
 addTime44(5,y,n,ids,'اقتباس','WAR412')
 Object.assign(times44.at(-1),{kind48:'screen',works48:['war'],order48:11,present410:[1030]})
}

;'use strict'
const briefs412={
 "4": "وارث الندیل و یکی از بنیان‌گذاران گوندور است. حفظ میراث نومه‌نور او را به مقابله با سائورون می‌کشاند.",
 "8": "آفریده‌ای آتشین از خادمان مورگوت است که در ژرفای کوهستان مه‌آلود پنهان مانده است.",
 "17": "پادشاه الف‌های شمال سیاه‌بیشه و پدر لگولاس است. امنیت قلمرو جنگلی‌اش را در اولویت می‌گذارد.",
 "20": "از جادوگران غرب است و در روسگوبل از پرندگان و جانوران مراقبت می‌کند.",
 "23": "دورفی از خاندان دورین و پسر گلوین است که همراه پدرش برای رایزنی راهی ریوندل می‌شود.",
 "27": "فرماندهٔ گوندور و پسر بزرگ دنه‌تور است. برای یافتن پاسخی به رؤیای برادرش و راهی برای دفاع از کشورش به ریوندل می‌رود.",
 "28": "فرماندهٔ تکاوران ایتیلین و برادر بورومیر است. در مرز موردور باید میان وظیفهٔ نظامی و داوری خودش تصمیم بگیرد.",
 "30": "بانوی سپر به دست روهان است که در دربار تئودن از پادشاه مراقبت می‌کند و آرزوی حضور در میدان نبرد دارد.",
 "33": "سالار لوتلورین است و همراه گالادریل از قلمرو الف‌ها در کنار آندوین پاسداری می‌کند.",
 "36": "از شاهان خاندان دورین است. سریال حلقه‌های قدرت او را در جایگاه شاهزادهٔ خزد‌دوم و دوست الروند نشان می‌دهد.",
 "37": "شاهزاده‌بانوی خزد‌دوم در سریال است و با خواندن آواز به جست‌وجوی رگه‌های سنگ در دل کوه کمک می‌کند.",
 "38": "وارث تار پالانتیر در نومه‌نور است. در سریال هنگام بیماری پدر ادارهٔ جزیره را به عهده دارد.",
 "40": "فرماندهٔ اورک‌ها در سریال است که در سرزمین‌های جنوبی به دنبال خانه‌ای برای پیروانش می‌گردد.",
 "42": "نگهبان الف در سرزمین‌های جنوبی است و در سریال نشانه‌های بازگشت دشمن را پی می‌گیرد.",
 "104": "از والار است و سرگذشت جهان را بر پرده‌های تالارهای ماندوس می‌بافد.",
 "108": "نیرومندترین پهلوان والار است و برای یاری آنان در نبرد با ملکور به آردا می‌آید.",
 "109": "از والیر و خواهر اورومه است و با آهوها در دشت‌های والینور می‌دود.",
 "128": "از وانیار است و با ازدواج با فینوه دو خاندان بزرگ الف‌های آمان را به هم پیوند می‌دهد.",
 "130": "دختر اولوه از تلری است و در آمان با فینارفین از نولدور خانواده تشکیل می‌دهد.",
 "134": "سومین پسر فئانور و شکارچی ماهری است که زبان جانوران را از اورومه آموخت.",
 "142": "بانوی سفید نولدور و خواهر تورگون است که می‌خواهد از گوندولین بیرون برود و دوستان دیرینش را ببیند.",
 "145": "دختر تورگون و بانوی گوندولین است. دوراندیشی او در حفاظت از مردم شهر اهمیت دارد.",
 "148": "شاهزاده‌ای از خاندان فینارفین است و در دفاع از قلمروهای نولدور در بلریاند نقش دارد.",
 "149": "دختر اورودرت و از بانوان نارگوتروند است که داستانش با گویندور و تورین پیوند دارد.",
 "150": "پسر آرِدل و ائول است و هنر شناخت کانی‌ها و آهنگری را در نان الموت می‌آموزد.",
 "153": "برادر تینگول و اولوه است و شاخه‌ای از تبار سیندار به او می‌رسد.",
 "154": "فرزند برن و لوتین و وارث خاندان تینگول است که با سرزمین دوریات پیوند دارد.",
 "155": "از تبار المو و همسر دیور است و فرزندانشان در سرگذشت دوریات جای دارند.",
 "157": "یکی از پسران دیور و نیملوت است که کودکی‌اش در روزگار آشوب دوریات می‌گذرد.",
 "159": "آهنگر الف در جنگل نان الموت است که با دورف‌های کوهستان آبی دادوستد دارد.",
 "168": "سالار خاندان درخت در گوندولین است و در دفاع از شهر پنهان سهم دارد.",
 "169": "دانای الف از گوندولین است که روایت‌ها و زبان‌های مردمان بلریاند را ثبت می‌کند.",
 "172": "از الف‌های نارگوتروند و برادر گویندور است. سرگذشت او با نبرد اشک‌های بی‌شمار پیوند دارد.",
 "174": "از یاران فینرود است که در نارگوتروند برای همراهی پادشاه در سفر برن پیش‌قدم می‌شود.",
 "179": "از خاندان بئور و پدر ریان است و در گروه باراهیر در دورتونیون می‌جنگد.",
 "181": "بانویی از خاندان بئور است که در دورلومین هنگام جنگ مسئولیت خانهٔ هورین را بر عهده دارد.",
 "184": "برادر هورین است و در نوجوانی همراه او مدتی را در شهر پنهان گوندولین می‌گذراند.",
 "187": "پیشوای سومین گروه اداین است که مردمش را از کوهستان آبی به بلریاند می‌آورد.",
 "188": "از فرمانروایان خاندان هادور در دورلومین و پدر هورین و هور است.",
 "189": "دختر هالمیر از هالادین است که با ازدواج با گالدور به خاندان هادور می‌پیوندد.",
 "194": "سالار مردم جنگل بره‌تیل و پدر براندیر است که از گذرگاه‌های سرزمینش دفاع می‌کند.",
 "196": "از مردم بره‌تیل است و برای مقابله با اژدها به گروه کوچک تورین می‌پیوندد.",
 "199": "از بزرگان خاندان بئور در دورتونیون و پدر باراهیر و برگولاس است.",
 "205": "چهارمین فرمانروای نومه‌نور و نویسنده‌ای است که نوشته‌های پدربزرگش را گردآوری می‌کند.",
 "207": "شاه نومه‌نور است و علاقه‌اش به شناخت ستارگان با شوق دریانوردی پسرش آلداریون تفاوت دارد.",
 "212": "نهمین فرمانروای نومه‌نور است. پس از کناره‌گیری خواهران بزرگ‌ترش در صف جانشینی قرار می‌گیرد.",
 "215": "شاه کشتی‌ساز نومه‌نور است که ناوگانش برای به‌دست آوردن ثروت راهی سرزمین میانه می‌شود.",
 "218": "فرمانروای نومه‌نور است و به جست‌وجوی میتریل و گردآوری نقره شهرت دارد.",
 "224": "شاه نومه‌نور در دورهٔ رواج نام‌های سلطنتی آدونایی و پسر آدوناخور است.",
 "237": "آخرین پادشاهی است که در سنت دورف‌ها نام دورین را دارد و با بازگشت به خزد‌دوم پیوند می‌خورد.",
 "242": "از پادشاهان قوم دورین در کوهستان خاکستری و جانشین گلویین شاه است.",
 "245": "شاه دورف‌های اره‌بور و پدربزرگ تورین سپربلوط است. نقشه و کلید کوه به میراث او تعلق دارند.",
 "251": "پسر گرور از دورف‌های تپه‌های آهنین است و در نبرد آزانول‌بیزار حضور دارد.",
 "252": "فرمانروای دورف‌های تپه‌های آهنین است که تورین در بحران اره‌بور از او کمک می‌خواهد.",
 "257": "پسر ناین دوم و از نیاکان شاخه‌ای از خاندان دورین است که بالین به آن تعلق دارد.",
 "260": "یکی از پسران میم از دورف‌های خُرد است و در پناهگاه آمون رود زندگی می‌کند.",
 "261": "آهنگر دورف نوگرود است که ساخت تیغهٔ نارسیل را به او نسبت می‌دهند.",
 "263": "خواهرزادهٔ تورین است و همراه برادرش کیلی در سفر اره‌بور به شناسایی راه می‌پردازد.",
 "270": "از دورف‌های گروه تورین است و در سفر به کوه تنها با بوفور و بومبور همراه می‌شود.",
 "271": "برادر بومبور و یکی از مهمانان غیرمنتظرهٔ بیلبو در آغاز سفر اره‌بور است.",
 "278": "کلاغی از خاندان کلاغ‌های کوه تنهاست که دوستی آنان با دورف‌ها به روزگار ترور می‌رسد.",
 "282": "دختر بزرگ بارد در فیلم‌های هابیت است و در شهر دریاچه مراقب خواهر و برادرش است.",
 "285": "یکی از سه ترولی است که در داستان هابیت کنار آتش بر سر آماده‌کردن غذا بحث می‌کنند.",
 "287": "پدر بیلبو است و خانهٔ بگ‌اند را در هابیتون برای همسرش بلادونا بنا می‌کند.",
 "288": "دختر جرونتیوس توک و مادر بیلبو است. علاقهٔ بیلبو به ماجراجویی را به تبار مادری او نسبت می‌دهند.",
 "290": "از خاندان برندی‌باک در باکلند است و با دروگو بگینز پدر و مادر فرودو هستند.",
 "291": "از هابیت‌های خاندان بگینز و پدر دروگو است. تبار پدری فرودو از این شاخه می‌گذرد.",
 "293": "کوچک‌ترین فرزند فوسکو و عموی فرودو است. دخترش دیزی این شاخه را به خاندان بوفین پیوند می‌دهد.",
 "295": "از خاندان بگینز است و از طریق پسرش بانگو پدربزرگ بیلبو به شمار می‌آید.",
 "296": "برادر مانگو و پدر فوسکو است. شاخهٔ خاندان او در شایر به فرودو می‌رسد.",
 "297": "از بگینزهای شایر است که با ازدواج با کامیلیا سکویل دو خانواده را به هم پیوند می‌دهد.",
 "298": "از شاخهٔ سکویل‌بگینز و خویشاوند بیلبو است که به ارث بردن بگ‌اند امید دارد.",
 "300": "پسر اوتو و لوبلیا است که با خرید زمین و کارگاه در شایر نفوذ پیدا می‌کند.",
 "301": "بزرگ خاندان توک است که در شایر به طول عمر و شمار فرزندانش شهرت دارد.",
 "302": "پدر پیپین و تاین شایر است و با خانواده‌اش در سرزمین توک‌ها زندگی می‌کند.",
 "303": "از خاندان بنکس و همسر پالادین توک است و سه دختر و پسری به نام پیپین دارد.",
 "306": "از دختران پالادین توک در شایر و از میان خواهران پیپین نزدیک‌ترین به او از نظر سن است.",
 "307": "خواهر پالادین توک و مادر مری است که دو خاندان توک و برندی‌باک را به هم پیوند می‌دهد.",
 "308": "پدر مری و از سران خاندان برندی‌باک است که ادارهٔ باکلند را بر عهده دارد.",
 "309": "ارباب باکلند و پدربزرگ مادری فرودو است که تالار برندی در روزگار او خانهٔ خاندان بود.",
 "310": "از اربابان باکلند است که در جشن تولد بیلبو از مهمانان برجستهٔ خاندان برندی‌باک است.",
 "312": "از خاندان بولجر در شایر و خواهر فردگار است که با خاندان برندی‌باک پیوند دارد.",
 "313": "دختر کشاورز کاتن است و در بای‌واتر با خانوادهٔ سم گمجی رفت‌وآمد دارد.",
 "314": "باغبان بگ‌اند در هابیتون است که فن باغبانی را به پسرش سم می‌آموزد.",
 "315": "از خاندان گودچایلد و همسر هامفست است. خانوادهٔ آن‌ها در هابیتون زندگی می‌کند.",
 "317": "پسر بزرگ سم و رزی است که نامش یادآور دوستی پدرش با فرودو بگینز است.",
 "318": "از فرزندان خانوادهٔ گاردنر در شایر است که نام مادرش رزی کاتن را دارد.",
 "319": "کشاورزی در بای‌واتر و پدر رزی است. مزرعهٔ او از مراکز گردهمایی هابیت‌هاست.",
 "324": "سومین شاه روهان است که در دوران طولانی پادشاهی او آبادی‌های روهیریم گسترش یافت.",
 "325": "جانشین آلدور است و پس از انتظار طولانی در سن بالا تاج روهان را بر سر می‌گذارد.",
 "326": "پنجمین پادشاه روهان از نخستین شاخهٔ خاندان ائورل و فرزند فریا است.",
 "327": "ششمین شاه روهان از خاندان ائورل است که پیش از دئور در ادوراس فرمان می‌راند.",
 "329": "شاه روهان و پدر هلم پتک‌دست است. مرزهای غربی کشورش با تهدید روبه‌روست.",
 "332": "پسر هلم است و در زمان یورش وولف از تالار زرین ادوراس دفاع می‌کند.",
 "333": "خواهرزادهٔ هلم و فرماندهٔ گروهی از روهیریم است که در دونهارو پناه می‌گیرند.",
 "334": "فرزند فرئالاف و شاه روهان است که به بخشندگی نسبت به نیازمندان شهرت دارد.",
 "338": "شاه روهان پیش از تنگل است. ناسازگاری او با پسرش به دوری تنگل از دربار می‌انجامد.",
 "340": "بانویی از لسارناخ در گوندور است که با تنگل به روهان می‌آید و مادر تئودن است.",
 "342": "مارشال روهان و پدر ائومر و ائوین است. مسئولیت پاسداری از مرزهای شرقی را دارد.",
 "344": "همسر تئودن و مادر تئودرد است. نام او در تبارنامهٔ شاهان روهان آمده است.",
 "345": "مشاور تئودن در تالار زرین است و می‌کوشد بر تصمیم‌های شاه دربارهٔ جنگ اثر بگذارد.",
 "346": "دربان تالار زرین در ادوراس است و هنگام ورود مهمانان باید قانون تحویل سلاح را اجرا کند.",
 "347": "از مدافعان کهنه‌کار روهان در درهٔ هلم است و زبان دشمنان غربی را می‌شناسد.",
 "350": "پرچم‌دار تئودن است و در صف سواران روهان در نبرد دشت‌های پله‌نور حضور دارد.",
 "351": "دختر ایمراهیل از دول آمروت است که تبار شاهزادگان ساحلی را به خاندان سلطنتی روهان پیوند می‌دهد.",
 "352": "فرماندهٔ دونه‌داین شمال و پدر آراگورن است که با پسران الروند به نبرد اورک‌ها می‌رود.",
 "355": "از سران دونه‌داین شمال و پدر آراتورن دوم است که در سرزمین‌های شمال ریوندل فعالیت دارد.",
 "365": "کارگزار گوندور و پدر دنه‌تور است. برای رویارویی با موردور نیروهای دفاعی را تقویت می‌کند.",
 "372": "پسر الروند و کلبریان است و همراه برادر دوقلویش الادان با تکاوران شمال همکاری می‌کند.",
 "377": "دختر اوندوهر شاه گوندور است و ازدواجش با آرودوی دو خاندان پادشاهی را به هم پیوند می‌دهد.",
 "378": "پسر آرودوی و فیریل و نخستین رئیس دونه‌داین شمال است که میراث پادشاهان آرنور را حفظ می‌کند."
}
for(const [i,desc] of Object.entries(briefs412))data[i][4]=desc
const contexts412={
 "98": "در روایت آفرینش، مانوه پیش از شکل‌گیری جهان حضور دارد. فرمانروایی او بر آردا را نباید سال تولد او دانست.",
 "99": "افروختن ستارگان پیش از بیداری الف‌ها جایگاه واردا را در توالی رخدادها نشان می‌دهد. این تاریخ آغاز زندگی او نیست.",
 "101": "آفرینش دورف‌ها پیش از بیداری الف‌ها رخ می‌دهد. بیداری خود دورف‌ها به زمانی پس از الف‌ها موکول می‌شود.",
 "102": "رویاندن دو درخت پس از نابودی چراغ‌ها و پیش از طلوع خورشید است. یاوانا از پیش در آردا حضور داشت.",
 "104": "پرده‌های وایره گذر زمان در جهان را ثبت می‌کنند. والاکوئنتا برای خود او عمر سال‌شماری تعیین نمی‌کند.",
 "105": "ایرمو در لورینِ والینور و در روزگار والار شناخته می‌شود. این باغ‌ها با لوتلورین سرزمین میانه تفاوت دارند.",
 "106": "استه در شرح باغ‌های لورین در آمان معرفی می‌شود. این معرفی وصف جایگاه اوست و سال تولد ندارد.",
 "107": "سوگواری نیه‌نا پس از خاموشی دو درخت در توالی روایت جای دارد. سالی برای آغاز زندگی او تعیین نشده است.",
 "108": "تولکاس برای یاری والار در نخستین نبردها به آردا آمد. زمان ورود او با آغاز هستی او یکی نیست.",
 "109": "پیوند نسا و تولکاس در جشن بهار آردا پیش از ویرانی دو چراغ قرار می‌گیرد.",
 "110": "اورومه پس از بیداری الف‌ها آنان را در کوئی‌وینن یافت. این دیدار نقطه‌ای در تاریخ الف‌هاست.",
 "111": "وانا در توصیف والار و روزگار شکفتن گیاهان آردا شناخته می‌شود. در این مأخذ سال عددی برای زندگی او نیامده است.",
 "121": "ملیان پیش از دیدار تینگول از مایار بود. پیوند او با دوریات به دوران زندگی او در بلریاند مربوط است.",
 "689": "ایلوواتار در آینولینداله پیش از زمان جهان حضور دارد و در گاه‌شمار آردا سال تولد و مرگ ندارد.",
 "731": "آرین پیش از راهبری خورشید از گل‌های زرین باغ‌های وانا نگهداری می‌کرد. نخستین طلوع تاریخ تولد او نیست.",
 "732": "تیلیون پیش از برداشتن سکان ماه، شکارچی همراه اورومه بود. حرکت ماه پس از خاموشی دو درخت آغاز می‌شود.",
 "740": "ایلماره در شمار مایار و از همراهان واردا معرفی می‌شود. برای او در این مأخذ سال مستقلی ذکر نشده است.",
 "741": "ساخت شیپورهای اولمو به سالمار نسبت داده می‌شود. زمان ساخت را نمی‌توان جایگزین تاریخ زندگی سازنده کرد.",
 "876": "در یک سنت جادوگران در دوران سوم آمده‌اند. در یادداشت متأخر، مأموریت دو جادوگر آبی از دوران دوم آغاز می‌شود. دو گاه‌شمار جدا نگه داشته شده‌اند.",
 "877": "در روایت ایستاری پالاندو همراه آلاتار به شرق می‌رود. روایت متأخر، ورود دو جادوگر آبی را زودتر قرار می‌دهد و تاریخ قطعی در اینجا انتخاب نشده است."
}
Object.assign(timeContext49,contexts412)
for(const [i,text] of Object.entries(contexts412)){
 const ref=+i===741?'VA':refs42[i][0]
 if(+i===741)cite49(741,ref)
 scholarship48[i]=[ref,'بازهٔ روایت و زمان زندگی جداگانه بررسی شده‌اند.']
}
for(const [k,group,tag]of [[1060,[113],'present410'],[1343,[0,33],'family410'],[931,[1,371,372],'present410'],[965,[0,115],'related410'],[978,[113,101,131],'related410'],[920,[113],'related410'],[1,[113],'present410'],[4,[113],'present410'],[5,[151],'present410'],[8,[132,140],'present410'],[19,[115,175],'present410'],[578,[330,891],'present410'],[867,[202],'present410']]){
 const e=times44[k]
 for(const i of group){
  if(!e.ids.includes(i)){e.ids.push(i);forItem44.get(i).push(k)}
  if(!(e[tag]??=[]).includes(i))e[tag].push(i)
 }
}

;'use strict'
films411[3].title='سفری غیرمنتظره'
films411[6].meta['سازندگان و مدیران سریال']='J. D. Payne · Patrick McKay'
delete films411[6].meta['کارگردان']
films411[14].cast[9]='Herb Lass'
Object.assign(films411[7].cast,{
 "1030": "Gaia Wise",
 "333": "Laurence Ubong Williams",
 "331": "Yazdan Qafouri",
 "332": "Benjamin Wainwright"
})
const talents412=[
 [
  "Miranda Otto",
  "میراندا اتو",
  "صداپیشهٔ ائوین در ۱ اثر در اطلس.",
  "",
  "https://en.wikipedia.org/wiki/The_Lord_of_the_Rings:_The_War_of_the_Rohirrim#Cast",
  ""
 ],
 [
  "Brian Cox",
  "برایان کاکس",
  "صداپیشهٔ هلم پتک‌دست در ۱ اثر در اطلس.",
  "full1",
  "https://en.wikipedia.org/wiki/Brian_Cox_(actor)",
  "https://upload.wikimedia.org/wikipedia/commons/0/06/Brian_Cox_Edinburgh_2025.jpg"
 ],
 [
  "Luke Pasqualino",
  "لوک پاسکوالینو",
  "صداپیشهٔ وولف در ۱ اثر در اطلس.",
  "",
  "https://en.wikipedia.org/wiki/The_Lord_of_the_Rings:_The_War_of_the_Rohirrim#Cast",
  ""
 ],
 [
  "Gaia Wise",
  "گایا وایز",
  "صداپیشهٔ هرا در ۱ اثر در اطلس.",
  "",
  "https://en.wikipedia.org/wiki/The_Lord_of_the_Rings:_The_War_of_the_Rohirrim#Cast",
  ""
 ],
 [
  "Laurence Ubong Williams",
  "لارنس اوبونگ ویلیامز",
  "صداپیشهٔ فرئالاف در ۱ اثر در اطلس.",
  "",
  "https://en.wikipedia.org/wiki/The_Lord_of_the_Rings:_The_War_of_the_Rohirrim#Cast",
  ""
 ],
 [
  "Yazdan Qafouri",
  "یزدان قافوری",
  "صداپیشهٔ هاما پسر هلم در ۱ اثر در اطلس.",
  "",
  "https://en.wikipedia.org/wiki/The_Lord_of_the_Rings:_The_War_of_the_Rohirrim#Cast",
  ""
 ],
 [
  "Benjamin Wainwright",
  "بنجامین وین‌رایت",
  "صداپیشهٔ هالت پسر هلم در ۱ اثر در اطلس.",
  "",
  "https://en.wikipedia.org/wiki/The_Lord_of_the_Rings:_The_War_of_the_Rohirrim#Cast",
  ""
 ],
 [
  "John Huston",
  "جان هیوستون",
  "صداپیشهٔ گندالف در ۲ اثر در اطلس.",
  "full6",
  "https://en.wikipedia.org/wiki/John_Huston",
  "https://upload.wikimedia.org/wikipedia/commons/0/00/John_Huston_1979.jpg"
 ],
 [
  "Orson Bean",
  "اورسن بین",
  "صداپیشهٔ بیلبو، فرودو در ۲ اثر در اطلس.",
  "full4",
  "https://en.wikipedia.org/wiki/Orson_Bean",
  "https://upload.wikimedia.org/wikipedia/commons/d/d5/Orson_Bean_1965.JPG"
 ],
 [
  "Brother Theodore",
  "برادر تئودور",
  "صداپیشهٔ گالوم در ۲ اثر در اطلس.",
  "",
  "https://en.wikipedia.org/wiki/The_Hobbit_(1977_film)#Cast",
  ""
 ],
 [
  "Hans Conried",
  "هانس کانرید",
  "صداپیشهٔ تورین سپربلوط در ۱ اثر در اطلس.",
  "full7",
  "https://en.wikipedia.org/wiki/Hans_Conried",
  "https://upload.wikimedia.org/wikipedia/commons/f/ff/Hans_Conreid_1977.JPG"
 ],
 [
  "Richard Boone",
  "ریچارد بون",
  "صداپیشهٔ اسماگ در ۱ اثر در اطلس.",
  "full8",
  "https://en.wikipedia.org/wiki/Richard_Boone",
  "https://upload.wikimedia.org/wikipedia/commons/0/00/Richard_Boone_1959.JPG"
 ],
 [
  "William Squire",
  "ویلیام اسکوایر",
  "صداپیشهٔ گندالف در ۱ اثر در اطلس.",
  "full11",
  "https://en.wikipedia.org/wiki/William_Squire",
  "https://upload.wikimedia.org/wikipedia/en/7/73/Actor_William_Squire.jpg"
 ],
 [
  "Christopher Guard",
  "کریستوفر گارد",
  "صداپیشهٔ فرودو در ۱ اثر در اطلس.",
  "full10",
  "https://en.wikipedia.org/wiki/Christopher_Guard",
  "https://upload.wikimedia.org/wikipedia/commons/1/12/Chris_Guard_live.jpg"
 ],
 [
  "Peter Woodthorpe",
  "پیتر وودتورپ",
  "صداپیشهٔ گالوم در ۱ اثر در اطلس.",
  "full9",
  "https://en.wikipedia.org/wiki/Peter_Woodthorpe",
  "https://upload.wikimedia.org/wikipedia/en/a/a9/Peter_Woodthorpe.jpg"
 ],
 [
  "John Hurt",
  "جان هرت",
  "صداپیشهٔ آراگورن در ۱ اثر در اطلس.",
  "full3",
  "https://en.wikipedia.org/wiki/John_Hurt",
  "https://upload.wikimedia.org/wikipedia/commons/8/82/John_Hurt_at_the_2009_Tribeca_Film_Festival.jpg"
 ],
 [
  "Michael Scholes",
  "مایکل شولز",
  "صداپیشهٔ سم در ۱ اثر در اطلس.",
  "",
  "https://en.wikipedia.org/wiki/The_Lord_of_the_Rings_(1978_film)#Cast",
  ""
 ],
 [
  "Roddy McDowall",
  "رادی مک‌داول",
  "صداپیشهٔ سم در ۱ اثر در اطلس.",
  "full5",
  "https://en.wikipedia.org/wiki/Roddy_McDowall",
  "https://upload.wikimedia.org/wikipedia/commons/6/60/Roddy_McDowall_1997.jpg"
 ],
 [
  "Patrick O’Connor",
  "پاتریک اوکانر",
  "بازیگر نقش گندالف در ۱ اثر در اطلس.",
  "",
  "https://en.wikipedia.org/wiki/The_Hunt_for_Gollum#Cast",
  ""
 ],
 [
  "Adrian Webster",
  "آدریان وبستر",
  "بازیگر نقش آراگورن در ۱ اثر در اطلس.",
  "",
  "https://en.wikipedia.org/wiki/The_Hunt_for_Gollum#Cast",
  ""
 ],
 [
  "Viktor Kostetsky",
  "ویکتور کوستتسکی",
  "بازیگر نقش گندالف در ۱ اثر در اطلس.",
  "",
  "https://en.wikipedia.org/wiki/Khraniteli#Cast",
  ""
 ],
 [
  "Valery Dyachenko",
  "والری دیاچنکو",
  "بازیگر نقش فرودو در ۱ اثر در اطلس.",
  "",
  "https://en.wikipedia.org/wiki/Khraniteli#Cast",
  ""
 ],
 [
  "Taneli Mäkelä",
  "تانلی مکلا",
  "بازیگر نقش فرودو در ۱ اثر در اطلس.",
  "",
  "https://en.wikipedia.org/wiki/Hobitit#Cast",
  ""
 ],
 [
  "Kari Väänänen",
  "کاری وانانن",
  "بازیگر نقش گالوم، آراگورن در ۱ اثر در اطلس.",
  "",
  "https://en.wikipedia.org/wiki/Hobitit#Cast",
  ""
 ],
 [
  "Pertti Sveholm",
  "پرتی سووهولم",
  "بازیگر نقش سم در ۱ اثر در اطلس.",
  "full17",
  "https://en.wikipedia.org/wiki/Pertti_Sveholm",
  "https://upload.wikimedia.org/wikipedia/commons/1/12/Pertti_Sveholm.jpg"
 ],
 [
  "Herb Lass",
  "هرب لس",
  "راوی نسخهٔ کوتاه هابیت در ۱ اثر در اطلس.",
  "",
  "https://en.wikipedia.org/wiki/The_Hobbit_(1967_film)#Cast",
  ""
 ],
 [
  "Christopher Dane",
  "کریستوفر دین",
  "بازیگر نقش آراتورن دوم در ۱ اثر در اطلس.",
  "",
  "https://en.wikipedia.org/wiki/Born_of_Hope#Cast",
  ""
 ],
 [
  "Beth Aynsley",
  "بث اینزلی",
  "بازیگر نقش گیلرائن در ۱ اثر در اطلس.",
  "",
  "https://en.wikipedia.org/wiki/Born_of_Hope#Cast",
  ""
 ],
 [
  "Ian McKellen",
  "ایان مک‌کلن",
  "بازیگر نقش گندالف در ۱ اثر در اطلس.",
  "",
  "https://en.wikipedia.org/wiki/The_Lord_of_the_Rings:_The_Hunt_for_Gollum#Cast",
  ""
 ],
 [
  "Elijah Wood",
  "الایجا وود",
  "بازیگر نقش فرودو در ۱ اثر در اطلس.",
  "",
  "https://en.wikipedia.org/wiki/The_Lord_of_the_Rings:_The_Hunt_for_Gollum#Cast",
  ""
 ],
 [
  "Andy Serkis",
  "اندی سرکیس",
  "بازیگر نقش گالوم در ۱ اثر در اطلس.",
  "",
  "https://en.wikipedia.org/wiki/The_Lord_of_the_Rings:_The_Hunt_for_Gollum#Cast",
  ""
 ],
 [
  "Lee Pace",
  "لی پیس",
  "بازیگر نقش تراندویل در ۱ اثر در اطلس.",
  "",
  "https://en.wikipedia.org/wiki/The_Lord_of_the_Rings:_The_Hunt_for_Gollum#Cast",
  ""
 ],
 [
  "Jamie Dornan",
  "جیمی دورنان",
  "بازیگر نقش آراگورن در ۱ اثر در اطلس.",
  "full12",
  "https://en.wikipedia.org/wiki/Jamie_Dornan",
  "https://upload.wikimedia.org/wikipedia/commons/2/2f/Jamie_Dornan_January_2013.jpg"
 ]
]
const stills412={
 "0": [
  [
   "full35",
   "کارگردان · پیتر جکسون",
   "https://upload.wikimedia.org/wikipedia/commons/4/4a/Peter_Jackson_SDCC_2014.jpg"
  ]
 ],
 "1": [
  [
   "full35",
   "کارگردان · پیتر جکسون",
   "https://upload.wikimedia.org/wikipedia/commons/4/4a/Peter_Jackson_SDCC_2014.jpg"
  ]
 ],
 "2": [
  [
   "full35",
   "کارگردان · پیتر جکسون",
   "https://upload.wikimedia.org/wikipedia/commons/4/4a/Peter_Jackson_SDCC_2014.jpg"
  ]
 ],
 "3": [
  [
   "full35",
   "کارگردان · پیتر جکسون",
   "https://upload.wikimedia.org/wikipedia/commons/4/4a/Peter_Jackson_SDCC_2014.jpg"
  ]
 ],
 "4": [
  [
   "full35",
   "کارگردان · پیتر جکسون",
   "https://upload.wikimedia.org/wikipedia/commons/4/4a/Peter_Jackson_SDCC_2014.jpg"
  ]
 ],
 "5": [
  [
   "full35",
   "کارگردان · پیتر جکسون",
   "https://upload.wikimedia.org/wikipedia/commons/4/4a/Peter_Jackson_SDCC_2014.jpg"
  ]
 ],
 "7": [
  [
   "full34",
   "کارگردان · کنجی کامی‌یاما",
   "https://upload.wikimedia.org/wikipedia/commons/0/01/Kenji_Kamiyama_2023.jpg"
  ],
  [
   "war1",
   "نمای پویانمایی · هلم پتک‌دست",
   "https://wwws.warnerbros.co.jp/lotr-movie/img/character/ch1.jpg"
  ],
  [
   "war2",
   "نمای پویانمایی · هرا",
   "https://wwws.warnerbros.co.jp/lotr-movie/img/character/ch2.jpg"
  ],
  [
   "war3",
   "نمای پویانمایی · وولف",
   "https://wwws.warnerbros.co.jp/lotr-movie/img/character/ch3.jpg"
  ],
  [
   "war4",
   "نمای پویانمایی · تارگ",
   "https://wwws.warnerbros.co.jp/lotr-movie/img/character/ch4.jpg"
  ],
  [
   "war5",
   "نمای پویانمایی · اولوین",
   "https://wwws.warnerbros.co.jp/lotr-movie/img/character/ch5.jpg"
  ],
  [
   "war6",
   "نمای پویانمایی · فرئالاف",
   "https://wwws.warnerbros.co.jp/lotr-movie/img/character/ch6.jpg"
  ],
  [
   "war7",
   "نمای پویانمایی · هالت",
   "https://wwws.warnerbros.co.jp/lotr-movie/img/character/ch7.jpg"
  ],
  [
   "war8",
   "نمای پویانمایی · هاما",
   "https://wwws.warnerbros.co.jp/lotr-movie/img/character/ch8.jpg"
  ],
  [
   "war9",
   "نمای پویانمایی · لیف",
   "https://wwws.warnerbros.co.jp/lotr-movie/img/character/ch9.jpg"
  ],
  [
   "war10",
   "نمای پویانمایی · فرکا",
   "https://wwws.warnerbros.co.jp/lotr-movie/img/character/ch10.jpg"
  ],
  [
   "full27",
   "صداپیشه · لورین اشبورن",
   "https://upload.wikimedia.org/wikipedia/commons/a/a0/Lorraine_Ashbourne_%28cropped%29.jpg"
  ]
 ],
 "9": [
  [
   "full36",
   "کارگردان · رالف باکشی",
   "https://upload.wikimedia.org/wikipedia/commons/2/28/RalphBakshiJan09.jpg"
  ],
  [
   "full11",
   "عکس هنرمند · ویلیام اسکوایر",
   "https://upload.wikimedia.org/wikipedia/en/7/73/Actor_William_Squire.jpg"
  ],
  [
   "full10",
   "عکس هنرمند · کریستوفر گارد",
   "https://upload.wikimedia.org/wikipedia/commons/1/12/Chris_Guard_live.jpg"
  ],
  [
   "full9",
   "عکس هنرمند · پیتر وودتورپ",
   "https://upload.wikimedia.org/wikipedia/en/a/a9/Peter_Woodthorpe.jpg"
  ],
  [
   "full3",
   "عکس هنرمند · جان هرت",
   "https://upload.wikimedia.org/wikipedia/commons/8/82/John_Hurt_at_the_2009_Tribeca_Film_Festival.jpg"
  ]
 ],
 "14": [
  [
   "full38",
   "کارگردان · جین دایچ",
   "https://upload.wikimedia.org/wikipedia/commons/0/0b/Gene_Deitch.jpg"
  ]
 ],
 "17": [
  [
   "full37",
   "نویسنده · استیون کلبر",
   "https://upload.wikimedia.org/wikipedia/commons/8/8c/Stephen_Colbert_2025.jpg"
  ]
 ],
 "12": [
  [
   "c12_0",
   "تام بامبادیل و گلدبری در کنار هابیت‌ها",
   "https://upload.wikimedia.org/wikipedia/en/b/b1/Khraniteli_In_the_House_of_Tom_Bombadil.jpg"
  ]
 ],
 "13": [
  [
   "c13_0",
   "فرودو و سم در امین مویل",
   "https://upload.wikimedia.org/wikipedia/en/5/52/Hobitit_-_Frodo_and_Sam_realize_Gollum_is_on_their_trail_in_the_Emyn_Muil.jpg"
  ],
  [
   "c13_1",
   "تیمو توریکا، نویسنده و کارگردان",
   "https://upload.wikimedia.org/wikipedia/commons/5/5b/Timo_Torikka.jpg"
  ],
  [
   "full17",
   "عکس هنرمند · پرتی سووهولم",
   "https://upload.wikimedia.org/wikipedia/commons/1/12/Pertti_Sveholm.jpg"
  ]
 ],
 "15": [
  [
   "c15_0",
   "کیت مدیسون و کریستوفر دین در نقش الگارین و آراتورن",
   "https://upload.wikimedia.org/wikipedia/en/3/38/Kate_Madison_as_Elgarain_in_Born_of_Hope.jpg"
  ],
  [
   "c15_1",
   "روستای وست استو، محل فیلم‌برداری",
   "https://upload.wikimedia.org/wikipedia/commons/5/5f/West_Stow_Anglo-Saxon_village_2.jpg"
  ]
 ],
 "8": [
  [
   "full6",
   "عکس هنرمند · جان هیوستون",
   "https://upload.wikimedia.org/wikipedia/commons/0/00/John_Huston_1979.jpg"
  ],
  [
   "full4",
   "عکس هنرمند · اورسن بین",
   "https://upload.wikimedia.org/wikipedia/commons/d/d5/Orson_Bean_1965.JPG"
  ],
  [
   "full7",
   "عکس هنرمند · هانس کانرید",
   "https://upload.wikimedia.org/wikipedia/commons/f/ff/Hans_Conreid_1977.JPG"
  ],
  [
   "full8",
   "عکس هنرمند · ریچارد بون",
   "https://upload.wikimedia.org/wikipedia/commons/0/00/Richard_Boone_1959.JPG"
  ]
 ],
 "10": [
  [
   "full6",
   "عکس هنرمند · جان هیوستون",
   "https://upload.wikimedia.org/wikipedia/commons/0/00/John_Huston_1979.jpg"
  ],
  [
   "full4",
   "عکس هنرمند · اورسن بین",
   "https://upload.wikimedia.org/wikipedia/commons/d/d5/Orson_Bean_1965.JPG"
  ],
  [
   "full5",
   "عکس هنرمند · رادی مک‌داول",
   "https://upload.wikimedia.org/wikipedia/commons/6/60/Roddy_McDowall_1997.jpg"
  ]
 ],
 "11": [
  [
   "p11",
   "پوستر اثر",
   "https://thumb.wikimedia.org/wikipedia/en/thumb/a/a7/Huntforgollumposter1.jpg/250px-Huntforgollumposter1.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail"
  ]
 ],
 "16": [
  [
   "full12",
   "عکس هنرمند · جیمی دورنان",
   "https://upload.wikimedia.org/wikipedia/commons/2/2f/Jamie_Dornan_January_2013.jpg"
  ]
 ]
}

;'use strict'
const label412=['بدون نشان','می‌خواهم ببینم','در حال تماشا','دیده‌ام']
function check412(o){
 if(!o||typeof o!=='object'||Array.isArray(o))return false
 return Object.entries(o).every(([key,v])=>{
  if(!Number.isInteger(v))return false
  const m=/^(journey|best|pin|recent|episode)-(0|[1-9]\d*)$/.exec(key)
  if(m){
   const i=+m[2]
   if(m[1]==='episode')return i>=1&&i<=episodes47.length&&v>=1&&v<=3
   if(m[1]==='recent')return i===0?!!tours411[v]:i===1?v>0&&v<=episodes47.length:i===2&&!!films411[v]
   return !!tours411[i]&&(m[1]==='pin'?v===1:v>=0&&v<tours411[i].steps.length)
  }
  const j=films411.findIndex(f=>'film-'+f.key===key)
  return j!==-1&&v>=1&&v<=(j>=16?1:3)
 })
}
function update412(patch,notify=true){
 const next={...shelf411}
 for(const [k,v] of Object.entries(patch))if(v==null)delete next[k];else next[k]=v
 if(!check412(next))return false
 const old=JSON.stringify(shelf411)
 try{localStorage.setItem('atlas.shelf411',JSON.stringify(next))}
 catch{if(notify)warn412('ذخیره انجام نشد. فضای دستگاه را بررسی کنید.');return false}
 for(const k in shelf411)delete shelf411[k]
 Object.assign(shelf411,next)
 if(!sync412()){
  try{localStorage.setItem('atlas.shelf411',old)}catch{}
  for(const k in shelf411)delete shelf411[k]
  Object.assign(shelf411,JSON.parse(old))
  if(notify)warn412('ذخیره تغییرات ممکن نشد.')
  return false
 }
 return true
}
function sync412(){
 const selected=storyFilm411.map((v,j)=>j).filter(j=>j!==6&&status411(j)===3)
 try{localStorage.setItem('atlas.watched',JSON.stringify(selected))}catch{return false}
 watched.clear();selected.forEach(j=>watched.add(j));return true
}
function migrate412(){
 const patch={}
 for(const id of [...watched]){
  if(storyFilm411[id]==null||status411(id))continue
  if(id<3){for(let i=1;i<=8;i++)patch['episode-'+(id*8+i)]=3}
  else patch[filmId411(storyFilm411[id])]=id===6?1:3
 }
 for(const r of tours411)if(shelf411[r.key]!=null&&shelf411['best-'+r.id]==null)patch['best-'+r.id]=shelf411[r.key]
 update412(patch,false)
}
function warn412(msg,act){
 document.getElementById('notice412')?.remove()
 const b=document.createElement('div');b.id='notice412';b.setAttribute('role','status');b.textContent=msg
 if(act){const u=document.createElement('button');u.className='chip';u.textContent='بازگردانی';u.onclick=()=>{b.remove();act()};b.append(u)}
 const x=document.createElement('button');x.className='chip';x.textContent='بستن';x.onclick=()=>b.remove();b.append(x)
 document.body.append(b);setTimeout(()=>b.remove(),12000)
}
function mark412(key,v,refresh){
 const patch={}
 if(key.startsWith('season-')||key==='all'){
  const n=key==='all'?0:8*Number(key.split('-')[1]),count=key==='all'?24:8
  const ids=Array.from({length:count},(_,j)=>'episode-'+(n+j+1)).filter(k=>(shelf411[k]||null)!==v)
  if(!ids.length)return
  if(!confirm('وضعیت '+num(ids.length)+' قسمت به «'+label412[v||0]+'» تغییر کند؟'))return
  ids.forEach(k=>patch[k]=v)
 }else patch[key]=v
 const prev=Object.fromEntries(Object.keys(patch).map(k=>[k,shelf411[k]??null]))
 if(!update412(patch))return
 refresh()
 const hash=location.hash
 warn412('وضعیت تماشا ذخیره شد.',()=>{if(update412(prev)&&location.hash===hash)refresh()})
}
function statusSeries412(){
 const s=[0,1,2].map(status411)
 return s.every(x=>x===3)?3:s.some(x=>x>=2)?2:shelf411[filmId411(6)]||s.includes(1)&&1||0
}
function resume412(){
 const links=[],r=tours411[shelf411['recent-0']]
 if(r)links.push(a411(tourUrl411(r,shelf411[r.key]||0),r.name+' · ایستگاه '+num((shelf411[r.key]||0)+1)))
 const ep=shelf411['recent-1']
 let n=ep&&shelf411['episode-'+ep]!==3?ep:0
 if(!n&&ep)for(let z=1;z<=24;z++){let j=(ep+z-1)%24+1;if(shelf411['episode-'+j]!==3){n=j;break}}
 if(!n&&statusSeries412()===2)n=episodes47.findIndex((e,i)=>shelf411['episode-'+(i+1)]!==3)+1
 if(n)links.push(a411('cinema/ep'+n,'حلقه‌های قدرت · '+works43[episodes47[n-1].s+6]+' · قسمت '+num(episodes47[n-1].j+1)))
 const movie=films411[shelf411['recent-2']]
 if(movie)links.push(a411('cinema/'+movie.key,movie.title+' · '+(movie.year?asFa(movie.year):'در توسعه')))
 if(links.length)main.querySelector('.primary45')?.insertAdjacentHTML('afterend',flow411(links.join(''),'ادامه بده'))
}


;'use strict'
function personKey412(name){
 const key=Object.keys(actors43).find(k=>clean(actors43[k][1])===clean(name))
 return key?'actors/'+key:'artists/'+talents412.findIndex(t=>t[0]===name)
}
function personLink412(name,cls='link'){
 const a=talents412.find(t=>t[0]===name)
 return a?a411(personKey412(name),a[1],cls):'<bdi>'+esc(name)+'</bdi>'
}
function titles412(j){const f=films411[j];return f.title+' · '+(f.year?asFa(f.year):'در توسعه')+' · '+f.kind}
function credits412(name){
 return films411.flatMap((f,j)=>Object.entries(f.cast).filter(([n,v])=>v===name).map(([n])=>[j,+n]))
}
function talent412(sub){
 const a=talents412[sub]
 if(!Array.isArray(a)||!/^\d+$/.test(sub||''))return cinema411('')
 const [en,fa,nat,img,url,credit]=a
 document.title=fa+' | سینما'
 main.innerHTML='<div class="center">'+a411('actors','هنرمندان','link')+'<section class="sheet actor43">'+(img?'<div><img class="head43" alt="'+esc(fa)+'" src="cinema/'+img+'.webp">'+ext(credit,'منبع عکس و مجوز')+'</div>':'')+'<div><h1>'+esc(fa)+'</h1><bdi>'+esc(en)+'</bdi><p>'+esc(nat)+'</p>'+ext(url,'منبع')+'</div></section><h2>نقش‌ها در سرزمین میانه</h2>'+credits412(en).map(([j,i])=>'<section class="sheet">'+a411('cinema/'+films411[j].key,titles412(j),'link')+'<p>'+type412(j,i)+' · '+linkId(i)+'</p>'+(!img?imageOfRole412(j,i):'')+ext(films411[j].src,'مرجع اثر')+'</section>').join('')+'</div>'
}
function type412(j,i){return j===14?'راوی':j===7&&i===30?'صدای راوی':films411[j].kind==='پویانمایی'?'صداپیشه':j>=16?'نقش اعلام‌شده':'بازیگر'}
function otherRoles412(i){
 return films411.flatMap((f,j)=>f.cast[i]?['<div>'+a411('cinema/'+f.key,titles412(j),'link')+'<br>'+type412(j,i)+' · '+personLink412(f.cast[i])+imageOfRole412(j,i)+ext(f.src,'منبع نقش')+'</div>']:[]).join('')
}
function artists412(){
 const input=$('actorQuery')
 if(!input)return
 const work=$('actorWork'),panel=document.createElement('section')
 panel.className='block411';panel.id='other412'
 $('actorResults').before(panel)
 function draw(){
  const q=clean(input.value)
  const links=talents412.filter(([en,fa])=>!work.value&&personKey412(en).startsWith('artists/')&&(!q||clean(fa+' '+en).includes(q)||credits412(en).some(([j,i])=>clean(titles412(j)+data[i][1]+data[i][2]).includes(q))))
  const at=panel.firstChild?.open||!!q
  const n=$('actorResults').querySelectorAll('a[href^="#actors/"]').length
  $('actorCount').textContent=num(n+links.length)+' هنرمند'
  panel.innerHTML=links.length?'<details class="sheet" '+(at?'open':'')+'><summary>دیگر بازیگران و صداپیشگان · '+num(links.length)+'</summary><div class="flow">'+links.map(([en])=>personLink412(en,'chip')).join('')+'</div></details>':''
 }
 input.addEventListener('input',draw);work.addEventListener('change',draw);draw()
}
function findSeason412(q){
 const m=q.match(/^(?:حلقههایقدرت)?(?:فصل|season|s)0?([1234]|یکم|اول|دوم|سوم|چهارم)$/)
 return m?({یکم:1,اول:1,دوم:2,سوم:3,چهارم:4}[m[1]]||+m[1]):0
}
function matchFilm412(f,q){
 const j=films411.indexOf(f)
 if(q==="گاندالف")q="گندالف"
 if(!q)return true
 if(q==='peterjackson'||q==='پیترجکسون')return j<6
 if(j<7&&ids43.some(i=>[data[i][1],data[i][2]].some(t=>clean(t)===q)&&cinemaRoles411(i,j).length))return true
 const list=[f.title,f.en,f.creator,f.book,f.year,...Object.values(f.meta),...Object.values(f.cast),...(j===3?['سفر غیرمنتظره']:[])]
 for(const [id,name] of Object.entries(f.cast)){
  const p=talents412.find(t=>t[0]===name)
  list.push(data[id][1],data[id][2],p?.[1]||'')
 }
 return list.some(x=>clean(x).includes(q))
}
function suggest412(q){
 if(!q)return []
 const season=findSeason412(q)
 const films=films411.flatMap((f,j)=>matchFilm412(f,q)?[a411('cinema/'+f.key,'سینما · '+titles412(j))]:[])
 const tours=tours411.filter(t=>clean(t.name).includes(q)).map(t=>a411('journeys/'+t.id,'مسیر · '+t.name))
 const artists=talents412.flatMap(([en,fa])=>personKey412(en).startsWith('artists/')&&[en,fa].some(x=>clean(x).includes(q))?[a411(personKey412(en),'هنرمند · '+fa)]:[])
 return [...(season?[a411('cinema/s'+season,'حلقه‌های قدرت · فصل '+num(season))]:[]),...tours,...artists,...films]
}
function control412(i){
 if(i!==6)return controls411(filmId411(i),i>=16)
 const count=episodes47.filter((e,j)=>shelf411['episode-'+(j+1)]===3).length
 const n=episodes47.findIndex((e,j)=>shelf411['episode-'+(j+1)]!==3)
 return '<p>'+num(count)+' از ۲۴ قسمت دیده شده</p><div class="flow"><button class="chip" data-key411="film-rings" value="1" aria-pressed="'+(shelf411['film-rings']===1)+'">'+(shelf411['film-rings']===1?'حذف از فهرست تماشا':'می‌خواهم ببینم')+'</button>'+(n>=0?a411('cinema/ep'+(n+1),'اولین قسمت دیده‌نشده ←','pill'):'')+'<button class="chip" data-key411="all" value="'+(count===24?0:3)+'">'+(count===24?'پاک‌کردن تماشای همه':'همه را دیده‌ام')+'</button></div>'
}
const season4url412='https://www.aboutamazon.com/news/entertainment/lord-of-the-rings-rings-of-power-season-4-prime-video'
function coming412(){return '<section class="sheet"><h2>حلقه‌های قدرت · فصل چهارم</h2><p>در پیش‌تولید · اعلام در ۲۴ نوامبر ۲۰۲۶</p><p>بازگشت مجموعه برای فصل چهارم تأیید شده است. زمان پخش و فهرست قطعی قسمت‌ها در این نسخه در دسترس نیست. این فصل در پیشرفت ۲۴ قسمت منتشرشده محاسبه نمی‌شود.</p>'+ext(season4url412,'اطلاعیهٔ رسمی پرایم ویدئو')+'</section>'}
function season412(n){
 document.title='حلقه‌های قدرت · فصل '+num(n)
 main.innerHTML='<div class="center">'+a411('cinema/rings','حلقه‌های قدرت','link')+(n===4?coming412():'<h1>'+document.title+'</h1>'+hidden('<p>'+esc(stories[n-1][2])+'</p>')+'<div class="grid411">'+episodes47.filter(e=>e.s===n-1).map(e=>epCard411(e,e.s*8+e.j+1)).join('')+'</div>')+flow411([1,2,3,4].filter(k=>k!==n).map(k=>a411('cinema/s'+k,'فصل '+num(k))).join(''))+'</div>'
}

const roleArt412={330:1,1030:2,891:3,333:6,332:7,331:8}
function figure412([key,title,url]){
 return '<figure><a href="cinema/'+key+'.webp" target="_blank" rel="noopener"><img src="cinema/'+key+'.webp" alt="'+esc(title)+'" loading="lazy"></a><figcaption>'+esc(title)+ext(url,'منبع تصویر')+'</figcaption></figure>'
}
function showcase412(j){
 const a=stills412[j]||[]
 const official=j===7?ext('https://www.youtube.com/playlist?list=PLizFMbnOjAaVLysHSkuaQV2yjs6h0qOw5','پیش‌نمایش‌ها · کانال رسمی برادران وارنر ژاپن'):''
 return official+(a.length?hidden('<details class="sheet"><summary>گالری اثر و عوامل · '+num(a.length)+'</summary><div class="gallery412">'+a.map(figure412).join('')+'</div></details>'):'')
}
function imageOfRole412(j,i){
 if(j===7&&roleArt412[i])return '<div class="gallery412">'+figure412(stills412[7][roleArt412[i]])+'</div>'
 if((j===12&&[2,10].includes(+i))||(j===13&&[10,24].includes(+i))||(j===15&&+i===352))return '<div class="gallery412">'+figure412(stills412[j][0])+'</div>'
 const t=talents412.find(x=>x[0]===films411[j].cast[i])
 return t?.[3]?'<div class="gallery412">'+figure412([t[3],'عکس هنرمند · '+t[1],t[5]])+'</div>':''
}

;'use strict'
milestones.push(['۴.۱۲.۰','سفر، تماشا و تاریخ','همراهان هر ایستگاه، وضعیت مستقل قسمت‌ها، هرا، فصل آینده و پیوندهای تاریخی','cinema'])
features.artists=['هنرمند','پروندهٔ هنرمند و نقش‌ها',features.actors[2],talent412]
function finish412(){
 if(page==='home'&&!protect())resume412()
 if(page==='actors'){
  artists412()
  const a=actors43[location.hash.split('/')[1]]
  if(a)main.querySelector('.actor43')?.insertAdjacentHTML('afterend',flow411(credits412(a[1]).map(([j])=>a411('cinema/'+films411[j].key,titles412(j))).join(''),'دیگر آثار'))
 }
 if(page==='item'&&!protect()&&+location.hash.split('/')[1]===1030){
  main.querySelector('.card .pad')?.insertAdjacentHTML('beforeend','<p>'+a411('cinema/rohirrim','جنگ روهیریم · ۲۰۲۴','link')+'<br>صداپیشه · '+personLink412('Gaia Wise')+'</p>')
 }
 const q=$('lookup411')
 if(q){
  const grid=q.parentNode,box=document.createElement('details')
  box.className='filters412';box.innerHTML='<summary>فیلترها</summary><div></div>'
  const fields=[...grid.querySelectorAll('select')].slice(1)
  const title=()=>{let v=fields.filter(e=>e.value).length;box.firstChild.textContent='فیلترهای بیشتر'+(v?' · '+num(v):'')}
  for(const el of fields){box.lastChild.append(el);el.addEventListener('change',title)}
  grid.append(box);title();q.addEventListener('input',title)
  $('clear411').addEventListener('click',()=>{box.open=false;title();q.focus()})
 }
 if(page==='atlas'){
  const cur=main.querySelector('.focus'),vp=$('viewport'),steps=main.querySelector('.steps')
  if(cur&&vp&&steps){
   const top=document.createElement('div');top.className='current412';if(innerWidth<=740&&main.querySelector('.heading'))main.querySelector('.heading').after(top);else vp.before(top);top.append(cur,steps)
   const r=tours411[$('journey').value],k=+location.hash.split(',')[2]||0
   if(r&&r.stations[k]){
    const best=shelf411['best-'+r.id]
    cur.insertAdjacentHTML('beforeend','<small> '+(best===r.steps.length-1?'✓ به مقصد رسیده‌اید':'بیشترین پیشرفت · '+num((best||0)+1)+' از '+num(r.steps.length))+'</small>')
    main.querySelector('.journeyPanel')?.insertAdjacentHTML('afterbegin','<details class="sheet"><summary>نقش‌ها، رویداد و منبع</summary><div class="flow">'+station412(r,k)+'</div></details>')
   }
  }
 }
 if(page==='item'&&!protect()){
  const i=Number(location.hash.split('/')[1]),bodies=main.querySelectorAll('.part45 .body47')
  if(!bios[i])return
  const roles=otherRoles412(i)
  if(roles)bodies[2]?.insertAdjacentHTML('afterbegin','<section class="sheet"><h3>بازیگران و صداپیشگان دیگر آثار</h3><div class="names411">'+roles+'</div></section>')
  const life=bodies[0]
  const ids=[...new Set(forItem44.get(i)||[])].filter(k=>!(k in merged47)&&times44[k].a!==5).sort((a,b)=>date412(a)-date412(b))
  if(life&&ids.length)life.insertAdjacentHTML('beforeend','<details class="sheet life412"><summary>خط زمانی زندگی و پیوندها · '+num(ids.length)+'</summary><p class="muted">ارتباط با رویداد به‌تنهایی دلیل حضور نیست. تاریخ نامعلوم پس از سال‌های همان دوره آمده است.</p><ol>'+ids.map(k=>{
   const e=times44[k]
   return '<li><a href="#time/e'+k+'"><small>'+esc((timeNames44[e.a]||'روایت')+' · '+e.y+' · '+reason412(e,i))+'</small><br>'+esc(e.n)+'</a>'+citation48(e)+'</li>'
  }).join('')+'</ol></details>')
 }
 if(page==='refs'){
  const c=location.hash.split('/')[1]
  if(c==='WAR412'||/^TV412[123]$/.test(c||''))main.querySelector('h1')?.insertAdjacentHTML('afterend',c==='WAR412'?a411('cinema/rohirrim',titles412(7)):a411('cinema/s'+c.at(-1),sourceLabel42(c)))
 }
 if(page==='journeys'){
  const id=location.hash.split('/')[1],r=tours411[id]
  if(r&&r.stations){
   const list=main.querySelector('.steps411')
   list?.insertAdjacentHTML('afterend',flow411([...(r.episodes||[]).map(n=>a411('cinema/ep'+n,'حلقه‌های قدرت · '+works43[6+episodes47[n-1].s]+' · قسمت '+num(episodes47[n-1].j+1))),...(r.otherFilms||[]).map(j=>a411('cinema/'+films411[j].key,titles412(j)))].join(''),'اقتباس مرتبط'))
   if(list&&r.extra)list.insertAdjacentHTML('beforebegin','<p>'+esc(r.extra)+'</p>')
  }
 }
}
function reason412(e,i){
 if(e.station414)return 'ایستگاه سفر'
 if(e.family410?.includes(i))return 'تبار'
 if(e.related410?.includes(i))return 'اشاره'
 if(e.present410?.includes(i))return 'حضور'
 if(e.cat==='زندگی')return 'زندگی'
 return e.cat==='زندگی و تبار'?'زندگی و تبار':'ارتباط روایی'
}
function date412(k){
 const e=times44[k];return e.a*1e8+(e.year||99999)*500+(e.day46||0)
}
function station412(r,k){
 const s=r.stations[k]
 return roles414(r,k)+s.context414.map(n=>a411('time/e'+n,'زمینهٔ سفر · '+times44[n].n)).join('')+(s.note412?'<p>'+esc(s.note412)+'</p>':'')+(r.places.indexOf(s.place)!==r.places.lastIndexOf(s.place)?'<small>'+(k===r.places.indexOf(s.place)?'گذر نخست':'بازگشت')+'</small>':'')+s.ev.map(n=>a411('time/e'+n,times44[n].n)).join('')+sourceGroups413(r,s)
}


function sourceGroups413(r,s){
 const evidence=[...new Set(s.ev.map(n=>times44[n].source).filter(k=>k&&sources42[k]))]
 const row=(keys,t)=>keys.length?'<div class="refs413"><b>'+t+'</b>'+keys.map(k=>a411('refs/'+k,sourceLabel42(k),'link')).join(' ')+'</div>':''
 return (row(evidence,'مأخذ رویداد پیوندخورده')||'<small>مأخذ جداگانه‌ای برای این ایستگاه ثبت نشده است.</small>')+row(r.src,'منابع کل سفر')
}

;'use strict'
const placePhotos413={"122": "za122_0", "123": "za123_0", "124": "za124_0", "125": "zb27_0", "380": "za380_0", "383": "zs383_0", "384": "zs384_1", "385": "zs385_1", "391": "za391_0", "392": "zs392_0", "393": "za393_0", "394": "zs394_2", "406": "za406_0", "409": "za409_0", "410": "zs410_1", "433": "za433_1", "435": "za435_0", "443": "zs443_7", "444": "za444_0", "445": "zs445_0", "446": "zs446_0", "447": "zs447_0", "449": "zs449_1", "450": "zs450_2", "451": "zs451_5", "452": "zs452_1", "455": "zs455_1", "458": "za458_0", "459": "za459_0", "461": "v3-5", "464": "za464_0", "469": "zs469_0", "470": "za470_0", "471": "za471_0", "472": "zs472_3", "475": "za475_0", "476": "zs476_0", "477": "zs477_0", "478": "zs478_0", "479": "za479_0", "481": "za481_0", "483": "zs483_0", "486": "zs486_1", "488": "zs488_1", "491": "zs491_3", "492": "za492_0", "493": "za493_0", "494": "za494_0", "495": "zs495_0", "497": "zs497_5", "498": "zs498_1", "502": "za502_0", "503": "za503_0", "504": "za504_0", "505": "zs505_1", "506": "za506_0", "507": "zs507_0", "508": "zs508_4", "510": "za510_0", "514": "za514_0", "626": "v7-31", "663": "v8-3"}
function append412(map,title,age,year,src,party,steps,ev,films,episodes,intro){
 const id=trips.length,places=steps.map(s=>s[0]),art=atlasArt412(places.at(-1),party[0])
 const r={name:title,map,time:year,steps}
 trips.push(r)
 tripParty.push(party.map(i=>data[i][1]).join('، '))
 const o={...r,id,age,year,src,party,places,art,ev,films,episodes,intro,category:'سفر اصلی',key:'journey-'+id}
 o.stations=steps.map(([place,note],j)=>({place,note,key:o.key+'-'+j,party}))
 tours411.push(o)
 for(const n of ev)(times44[n].tours411??=[]).push(id)
 steps.forEach(([i,n],j)=>(journey44[i]??=[]).push([id,j,n]))
}
function atlasArt412(i,p){return ['land'+i,i+'r',i+'l',i+'h'].find(k=>photos[k])||'face'+p}
for(const s of [1,2,3])sources42['TV412'+s]=['حلقه‌های قدرت · اقتباس','فصل '+['اول','دوم','سوم'][s-1]]
append412(6,'ناوگان میریل به سرزمین‌های جنوبی',2,'روایت فصل اول',['TV4121'],[38,0,5,4],[[48,'ناوگان برای کمک به مردم سرزمین‌های جنوبی از جزیره حرکت کرد.'],[392,'کشتی‌ها با عبور از دریا به سوی ساحل سرزمین میانه رفتند.'],[577,'نیروی سواره از کرانه به سمت شرق پیش رفت.'],[45,'ورود سواران به نبرد روستا در سرزمین‌های جنوبی.']],[1608,1609,1610],'6',[5,6,7],'سریال · مسیر کلی نیروی اعزامی نومه‌نور. جهت حرکت شماتیک است و به‌عنوان سفر کتاب ثبت نشده است.')
append412(8,'الروند و کلبریمبور در راه خزد‌دوم',2,'روایت فصل اول',['TV4121'],[1,34,36],[[49,'گفت‌وگو دربارهٔ بنای کورهٔ بزرگ و نیاز به همکاری دورف‌ها.'],[44,'الروند برای دیدار دورین پشت دروازه می‌ماند و کلبریمبور بازمی‌گردد.']],[1605],'6',[2],'سریال · راه مذاکره برای همکاری آهنگران الف و دورف در روایت فصل اول.')
append412(8,'حرکت سپاه الروند به سوی ارگیون',2,'روایت فصل دوم',['TV4122'],[1,6],[[50,'تدارک حرکت سپاه برای دفاع از قلمروهای الفی.'],[49,'سپاه به میدان نبرد در سرزمین ارگیون می‌رسد.'],[635,'کوشش برای رساندن کمک به مدافعان شهر و رویارویی با آدار.']],[1618,1619],'7',[15,16],'سریال · لشکرکشی لیندون تا محاصرهٔ اوست این ادیل از دید روایت تصویری.')
append412(6,'راه نوری و غریبه به رون',2,'پایان فصل اول تا فصل دوم',['TV4121','TV4122'],[41,2],[[577,'نوری همراه غریبه به سوی شرق سرزمین میانه به راه افتاد.'],[510,'در سرزمین‌های خشک رون، همراهان از هم جدا شدند و غریبه با تام روبه‌رو شد.']],[1611,1612,1615],'67',[8,9,10,12],'سریال · همراهی نوری و غریبه در مسیر شرق. در متن کتاب چنین سفری روایت نشده است.')
const fresh412=(list)=>[...new Set(list)]
const stage412={
1:[[0,3,'*','در بخش غربی راه، گندالف راهنمای گروه است.'],[4,7,'-2','پیش از ورود به سیاه‌بیشه، گندالف از گروه جدا می‌شود.']],
2:[[0,0,[10,24,26]],[1,4,[10,24,25,26]],[5,7,'*','آراگورن در بری به راهنمایی هابیت‌ها می‌پیوندد.'],[8,8,'*','مقصد هابیت‌ها و راهنمایشان در درهٔ الروند.']],
3:[[6,7,'-369','هالباراد در نبرد پله‌نور کشته شد.']],
4:[[0,1,[116,117],'خواستگاری برن و شرط تینگول.'],[2,2,[116,115],'لوتین در این بخش همراه برن نیست. فینرود یاری او را می‌پذیرد.'],[3,3,[116,115,117],'فینرود و برن اسیر می‌شوند. لوتین برای نجات برن به اینجا می‌آید.'],[4,4,[116,117]]],
5:[[4,7,'-2','گندالف تا پیش از سیاه‌بیشه همراه گروه بود.']],
6:[[2,2,[21,11,23,2],'دیدار دوباره با گندالف سفید.'],[3,3,[21,11,23,2]],[4,4,[21,11,23,29],'گندالف برای گردآوری نیرو جدا می‌شود.'],[5,5,[21,11,23,2,29]]],
7:[[0,1,[25,26],'مری و پیپین اسیر اورک‌ها هستند.'],[2,5,'*','درخت‌ریش از فانگورن به بعد با سرگذشت آن دو پیوند دارد.']],
8:[[0,5,'*','مری و ائوین با هویت پنهان به سواره‌نظام پیوستند.'],[6,6,'*','کانون رویارویی در میدان نبرد است.']],
9:[[0,4,'*','فرماندهان و همراهان شاخص سپاه غرب، نه فهرست همهٔ جنگجویان.']],
10:[[4,5,[10,24,13],'گالوم تعقیب‌کننده است و در واپسین مرحله روبه‌روی حاملان قرار می‌گیرد.']],
11:[[7,9,'-2','یاران پس از سقوط گندالف بدون او از معدن بیرون رفتند.']],
12:[[0,4,[2,8],'دو سوی نبرد هستند و در برابر یکدیگر حرکت می‌کنند.']],
13:[[0,2,[185],'تور پیش از دیدار با وورونوه در ساحل.'],[3,6,[185,171],'وورونوه راهنمای تور به سوی شهر پنهان است.']],
14:[[0,1,[119],'تورین در کودکی از خانه دور می‌شود.'],[2,2,[119,160],'بله‌گ در این دوره به یاری تورین می‌آید.'],[3,3,[119,173],'گویندور راهنمای تورین تا نارگوتروند است.'],[4,6,[119],'بازگشت و سال‌های پایانی تورین.']],
15:[[0,1,[185,145,166],'گلورفیندل از پناهندگان دفاع کرد.'],[2,3,[185,145,118],'پس از نبرد گذرگاه، خانوادهٔ تور همراه پناهندگان به جنوب رفت.']],
16:[[0,0,'-158','الوینگ پس از آغاز سفر دریایی به کشتی پیوست.'],[1,1,'*'],[2,2,'*','سه دریانورد در کشتی می‌مانند.'],[3,3,[118,158],'ائارندیل به تنهایی برای رساندن پیام پیش رفت. الوینگ در غرب ماند.']],
17:[[0,3,'*','نام‌ها به شاخهٔ نولدورِ رهسپار شمال اشاره دارند. اقدام تک‌تک افراد در آلکوالونده در روایت‌ها یکسان نیست.']],
18:[[0,2,[1],'الروند و گروه بازماندگان؛ نام تمامی افراد ثبت نشده است.']],
19:[[0,1,[6,5,1],'حرکت سپاه شمال به سوی جنوب.'],[2,5,'*','نیروهای گوندور و فرماندهان اتحاد در جبههٔ مشترک.']],
20:[[3,5,[10,24,25,26],'گندالف پس از بری راه خود را جدا کرد.']],
21:[[0,0,[10,24],'خروج از بگ‌اند.'],[1,2,[10,24,9,0,1],'همراهی با سواران الف و بیلبو.'],[3,3,'*','سم، مری و پیپین بدرقه‌کننده‌اند و با این کشتی نرفتند.']],
22:[[5,5,[10,27],'فرودو و بورومیر از گروه کنار رود جدا شدند.']],
23:[[0,1,[18],'اسماگ به سوی شهر پرواز می‌کند.'],[2,2,[18,19],'بارد در شهر با اژدها روبه‌رو می‌شود.']],
24:[[0,4,[10,24,26]],[5,7,[10,24,25,26],'مری در کنار رود و گذر از آن با دوستانش همراه می‌شود.']],
25:[[0,0,'-43'],[1,4,'*','تام در بخش‌هایی از جنگل و گورپشته به کمک هابیت‌ها می‌آید.'],[5,6,'-43']],
26:[[6,7,[10,24,25,26,21,166],'گلورفیندل در روایت کتاب راهنمای بخش پایانی مسیر تا گدار است.'],[8,8,[10,24,25,26,21,166]]],
27:[[6,8,'-2','از دروازهٔ شرقی تا لورین، راه بدون گندالف ادامه دارد.']],
28:[[4,4,[10,24,28],'گالوم بیرون پناهگاه است. فارامیر میزبان دو هابیت است.'],[7,7,[10,24],'گالوم پیش از حملهٔ شلوب از آن‌ها دور می‌شود.']],
29:[[0,7,'*','پیپین و گندالف سواره، بر پشت شدوفکس، به سوی شهر می‌تازند.']],
30:[[0,1,[28,10,24],'هنث آنون محل دیدار است. فرودو و سم راه دیگری در پیش می‌گیرند.'],[2,6,[28],'فارامیر با نیروهای گوندور حرکت می‌کند.'],[7,7,[28,2],'گندالف برای پوشش عقب‌نشینی بیرون می‌آید.'],[8,8,[28,21],'آراگورن در خانه‌های درمان به بالین او می‌رسد.']],
31:[[0,7,[21,11,23,369,371,372],'گروه شمال با پسران الروند به آراگورن می‌پیوندد.']],
32:[[0,2,'*','پیکر تئودن برای خاک‌سپاری به روهان برده می‌شود.'],[3,7,[2,10,24,25,26],'پس از مراسم، گروه بازگشت راه شمال را در پیش می‌گیرد.']],
33:[[3,4,[9,2],'بئورن در منطقهٔ خانه‌اش می‌ماند.']],
34:[[4,4,[4],'ایسیلدور می‌کوشد از رود بگذرد. پسرانش در نبرد مانده‌اند.']],
35:[[0,3,'*','رهبران یادشده نمایندگان سه خاندان‌اند، حرکت آنان هم‌زمان نبود.'],[4,6,'*','وانیار و نولدور زودتر و گروه اولوه در سفر بعد از دریا گذشتند.']],
36:[[0,3,[142],'آرِدل از گوندولین راهی شرق شد. مائگلین هنوز زاده نشده بود.'],[4,4,[142,159,150],'آرِدل و ائول در نان الموت ساکن شدند و مائگلین آنجا بزرگ شد.'],[5,6,[142,150],'مادر و پسر با هم بازگشتند. ائول آنان را تعقیب می‌کرد.']],
37:[[0,3,[116],'برن در این بخش از مسیر به تنهایی راه جنوب را می‌پیماید.'],[4,5,[116,117],'دیدار لوتین در دوریات و رفتن به نزد شاه.']],
38:[[0,0,[5,4,232],'ناوگان خاندان الندیل در زمان گریز.'],[1,4,[5],'توفان راه کشتی‌های پسران الندیل را به جنوب جدا کرد.']],
39:[[3,3,[26],'پیپین برای گرد آوردن نیرو به سرزمین توک‌ها می‌رود.'],[4,6,[10,24,25,26],'چهار هابیت دوباره به هم می‌رسند.']],
40:[[2,2,[208,870,7],'گیردان در بندر میزبان دریانوردان بود.']],
41:[[0,0,[5,4,232],'آغاز سفر در کنار ناوگان پدر.'],[1,2,[4,232],'کشتی‌های جنوبی پس از جدایی به گوندور رسیدند.']],
42:[[0,2,[11,23],'همراهی گیملی در ضمیمه به صورت روایتی نقل‌شده آمده است.']],
43:[[0,1,[38,0,5,4,3],'هالبرند نیز در ناوگان حضور دارد.'],[2,3,[38,0,5,4,3],'میریل فرمانده است. همهٔ افراد نام‌برده در خط مقدم نبرد نیستند.']],
44:[[0,0,[1,34]],[1,1,[1,36,34],'دورین در خزد‌دوم میزبان الروند است. کلبریمبور تا دروازه می‌رود.']],
45:[[0,0,[1,6]],[1,2,[1,6,40],'آدار در جبههٔ مقابل سپاه الف‌هاست.']],
46:[[0,0,[41,2]],[1,1,[41,2,43],'تام در رون با غریبه دیدار کرد.']]
}

append412(6,'از بلریاند تا جزیرهٔ نومه‌نور',2,'آغاز دوران دوم',['AK','EL'],[202],[[125,'بازماندگان اداین پس از جنگ خشم مهیای رفتن شدند.'],[392,'عبور از دریا به سوی سرزمین تازه؛ مهاجرت طی چند سفر انجام شد.'],[48,'الروس در جزیره به پادشاهی رسید.']],[178,867],'',[],'کتاب · نقشه نمای کلی مهاجرت اداین را نشان می‌دهد. حضور الروس بر همهٔ کشتی‌ها مفروض نیست.')
append412(1,'گریز الوینگ به مصب سیریون',1,'پس از ویرانی دوریات',['S22','S24'],[158],[[394,'بازماندگان دوریات، الوینگ و سیلماریل را از منگروت بیرون بردند.'],[598,'در پناهگاه مصب سیریون، الوینگ با ائارندیل پیوند یافت.']],[145,146],'',[],'کتاب · دو سر مسیر شناخته شده است. راه دقیق میان منگروت و مصب بازسازی نشده است.')
append412(0,'پناهندگان روهان تا دژ شاخ‌آواز',3,'زمستان طولانی · ۲۷۵۸ تا ۲۷۵۹',['RO','WAR412'],[330,1030],[[481,'پس از حمله به قلمرو روهان، مدافعان به سوی دژ عقب نشستند.'],[483,'محاصرهٔ دژ در زمستان؛ روایت فیلم بر تصمیم‌های هرا تمرکز دارد.']],[578],'',[],'جنگ روهیریم · زمان محاصره بر پایهٔ ضمیمهٔ الف است. حضور هرا و جزئیات حرکت او متعلق به پویانمایی است.')
stage412[47]=[[0,1,[],'حرکت گروه‌های اداین، بدون فهرست قطعی مسافران هر کشتی.']]
stage412[48]=[[1,1,[158,118],'ائارندیل در مقصد با الوینگ همراه شد.']]
stage412[49]=[[0,0,[1030],'دختر هلم در روایت فیلم.'],[1,1,[1030,330,891],'وولف فرماندهٔ طرف محاصره‌کننده است.']]
append412(6,'سفر الروند و گیل‌گالاد به نومه‌نور',2,'روایت فصل سوم',['TV4123'],[1,6],[[577,'مبدأ کلی در سرزمین میانه است. بندر حرکت روی نقشه تعیین نشده است.'],[392,'فاصلهٔ دریایی میان سرزمین میانه و جزیره به‌صورت شماتیک نمایش داده شده است.'],[48,'ورود دو فرستاده به نومه‌نور در قسمت پنجم فصل سوم.']],[1647],'8',[21],'سریال · روایت سفر به نومه‌نور در قسمت بانوی لورین. بنادر و جزئیات راه در این نقشه بازسازی نشده‌اند.')
stage412[50]=[[0,2,[1,6],'الروند و گیل‌گالاد در روایت سریال.']]
const links412={0:[9,10,12,13],1:[8,14],2:[9,12],6:[9],11:[9],15:[],20:[10],21:[10],23:[8],33:[8],49:[7]}
const markers412={0:[10,0,9],1:[0,7],2:[0,5,8],3:[1,4,5],4:[4],5:[0],6:[4,3],7:[1,2],8:[0,6],9:[4],10:[0,5],11:[4,6],12:[0,4],13:[6],14:[1,3,6],15:[0,1],16:[2,2,2],17:[3],18:[0,2],19:[0,3,5],20:[4],21:[3],22:[0,5],23:[2],24:[0],25:[5],26:[4,7],27:[0,5],28:[3,7],29:[7],30:[2,8],31:[1,6],32:[2],33:[0],34:[3],35:[0],36:[0,4],37:[5],38:[0,4],39:[4,6],40:[2],41:[0],42:[0,2],43:[0,3,3],44:[1],45:[1,2],46:[0,1,1],47:[2,2],48:[0,1],49:[1],50:[2]}
for(const r of tours411){
 r.otherFilms=links412[r.id]||[]
 r.episodes??=[]
 r.extra=r.episodes.length?'مسیر اقتباسی · پیوند قسمت‌ها به روایت تصویری اشاره دارد.':'افراد هر ایستگاه شامل مسافر، میزبان یا طرف درگیری‌اند. برای جزئیات، نام‌ها و منابع همان بخش را باز کنید.'
 const index=Object.fromEntries(r.ev.map((e,j)=>[e,markers412[r.id]?.[j]??0]))
 r.ev.sort((a,b)=>index[a]-index[b]||date412(a)-date412(b))
 if(r.id===0)r.stations[5].party=[10,24]
 for(const [k,s]of r.stations.entries()){
  for(const [a,b,group,desc]of stage412[r.id]||[])if(k>=a&&k<=b){
   s.party=Array.isArray(group)?group:group==='*'?r.party:r.party.filter(i=>i!==-Number(group))
   s.note412=desc||''
  }
  s.ev=r.ev.filter(e=>index[e]===k)
  s.src=fresh412(s.ev.map(n=>times44[n].source).filter(v=>v&&sources42[v]).concat(r.src))
  s.art=atlasArt412(s.place,s.party[0]??r.party[0])
  if(s.art.startsWith("face"))s.art=placePhotos413[s.place]||"pin413"
 }
 r.party=fresh412(r.party.concat(r.stations.flatMap(s=>s.party)))
}


for(const r of tours411)for(const k of r.src)if(k.includes('412'))for(const i of r.party)cite49(i,k)
for(const i of [30,330,331,332,333,891,1030])cite49(i,'WAR412')
for(const [j,t]of [[330,'پدر'],[331,'برادر'],[332,'برادر'],[333,'خویشاوند'],[891,'دشمنی']])edge43(1030,j,t,'هرا در پویانمایی')

for(const [ep,places] of Object.entries({12:[510,449],17:[44],18:[48],19:[510],21:[48],22:[48],23:[59]})){
 const item=episodes47[ep-1]
 item.ids=[...new Set([...item.ids,...places])]
 for(const e of times44)if(e.ep49===+ep-1)e.ids=[...new Set([...e.ids,...places])]
}

;const tales413={
 "l689": {
  "name": "ارو ایلوواتار",
  "title": "وقتی موسیقی به جهان بدل شد",
  "en": "Eru",
  "other": "ایلوواتار ارو یگانه Ilúvatar",
  "ids": [
   98,
   101,
   112,
   39
  ],
  "g": 0,
  "parts": [
   [
    0,
    "آغاز پیش از زمان",
    "پیش از آنکه آسمانی باشد، ارو ایلوواتار آینور را از اندیشهٔ خود پدید آورد. هر یک تنها بخشی از اندیشهٔ او را می‌شناخت. در آغاز، جداگانه یا در گروه‌های کوچک می‌خواندند. به‌تدریج آموختند صدای یکدیگر را بشنوند. وقتی ارو مضمونی بزرگ پیش نهاد، توانستند آن را با سهمی از خلاقیت خود بپرورانند.",
    [
     "م"
    ]
   ],
   [
    0,
    "سه مضمون و یک نغمهٔ ناساز",
    "ملکور می‌خواست صدای دیگران را به دنبال خود بکشد. گروهی از خواندن بازایستادند و گروهی با او هم‌صدا شدند. ارو دو بار مضمون تازه‌ای آغاز کرد. در سومین مضمون، اندوهی عمیق بود و حتی نغمه‌های پیروزمندانهٔ ملکور به بخشی از طرحی بزرگ‌تر تبدیل می‌شدند. سرانجام ارو موسیقی را با یک آکورد پایان داد.",
    [
     "م"
    ]
   ],
   [
    0,
    "از چشم‌انداز تا هستی",
    "ارو به آینور نشان داد موسیقی‌شان اگر دیدنی می‌شد به چه می‌مانست. در آن چشم‌انداز، الف‌ها و آدمیان را دیدند که طرحشان از خود ارو بود. تصویر پیش از پایان تاریخ ناپدید شد. آن‌گاه ارو به جهان هستی بخشید. آینوری که وارد «ائا» شدند، تازه باید در گذر زمان آنچه را دیده بودند شکل می‌دادند. آردا قلمرویی درون این جهان است.",
    [
     "م"
    ]
   ],
   [
    1,
    "ارو کجای سلسله‌مراتب است؟",
    "ارو آفرینندهٔ آینور است. والار و مایار هر دو از آینورند و به جهان وارد شده‌اند. والار بزرگان این گروه‌اند و مایار هم‌سرشت آنان با مرتبه‌ای فروتر. مانوه مقام فرمانروایی دارد و ملکور در آغاز موهبت‌های کم‌نظیری داشت. این تقسیم‌بندی برای تعیین برندهٔ هر نبرد کافی نیست.",
    [
     "م",
     "و"
    ]
   ],
   [
    1,
    "چرا هنگام حمله به والینور خود ارو مداخله کرد؟",
    "وقتی سپاه فارازون به آمان پا گذاشت، مانوه ارو را خواند و والار اختیار ادارهٔ آردا را موقتاً واگذاشتند. در پاسخ، نومه‌نور فرو رفت و راه عادی دریانوردان به غرب بسته شد. این یکی از روشن‌ترین نمونه‌های تفاوت اختیار واگذارشده به والار با اختیار آفریننده است.",
    [
     "ن"
    ]
   ],
   [
    2,
    "آیا پس ملکور مسئول کارهایش نبود؟",
    "اینکه ارو می‌تواند از ناهماهنگی نتیجه‌ای پیش‌بینی‌نشده پدید آورد، انتخاب ملکور را بی‌اثر نمی‌کند. نمونهٔ خود روایت، برف و مه است. سرما و گرمایی که قرار بود کار اولمو را تباه کند، صورت‌های تازه‌ای از زیبایی آب را آشکار کرد. ویرانی‌های بعدی همچنان به ملکور نسبت داده می‌شوند.",
    [
     "م",
     "س۱"
    ]
   ]
  ]
 },
 "l112": {
  "name": "مورگوت",
  "title": "ملکور چگونه به مورگوت بدل شد؟",
  "en": "Morgoth",
  "other": "ملکور نگروت Melkor Bauglir جنگ خشم",
  "ids": [
   689,
   98,
   113,
   114,
   730,
   3
  ],
  "g": 0,
  "parts": [
   [
    0,
    "آنچه در خلأ نیافت",
    "ملکور در میان آینور بیشترین بهره را از موهبت‌های قدرت و دانایی داشت و از هنر برادرانش هم سهمی برده بود. بارها در خلأ به دنبال شعلهٔ جاودان گشت تا به خواست خود حیات بیافریند. آن را نیافت. در موسیقی آینور کوشید مضمون خود را بر دیگران چیره کند و در آردا نیز هر جا دیگران چیزی می‌ساختند، شکلش را به هم می‌زد.",
    [
     "م",
     "و",
     "س۱"
    ]
   ],
   [
    0,
    "از زنجیر تا تاج آهنین",
    "پس از بیداری الف‌ها، والار برای حفاظت از آنان به اوتومنو حمله کردند. تولکاس ملکور را بر زمین زد و با زنجیر آنگاینور بستند. سه عصر در ماندوس گذراند و سپس با اظهار پشیمانی آزادی یافت. در میان نولدور بدگمانی کاشت. با اونگولیانت دو درخت را به تباهی کشاند، فینوه را کشت و سیلماریل‌ها را برد. فئانور او را مورگوت، دشمن سیاه جهان، نامید.",
    [
     "س۳",
     "س۶",
     "س۷",
     "س۸",
     "س۹"
    ]
   ],
   [
    0,
    "فرمانروایی که از دژ بیرون نمی‌آمد",
    "مورگوت سه گوهر را بر تاجش نشاند. در بلریاند، دژ انگباند پایگاه سپاه او شد. با شعله و اژدها محاصرهٔ طولانی دژ را شکست. اندکی بعد فینگولفین مقابل دروازه نامش را فریاد زد. حاکمی که سپاه‌ها از او می‌ترسیدند، از مبارزه پروا داشت. سرانجام بیرون آمد، شاه الف را کشت و زخم‌هایی برداشت که بهبود نیافتند.",
    [
     "س۹",
     "س۱۸"
    ]
   ],
   [
    0,
    "پایان سلطه در جنگ خشم",
    "پس از سفر ائارندیل و الوینگ، سپاه غرب به بلریاند آمد. آخرین قمار مورگوت، اژدهایان بالدار، برای مدتی لشکر غرب را عقب راند. ائارندیل به یاری پرندگان بزرگ با آنان جنگید و آنکالاگون را از آسمان انداخت. برج‌های تانگورودریم فرو ریختند. فاتحان مورگوت را در ژرفای دژ یافتند، به زنجیر بستند و تاجش را طوق گردنش کردند. او را از دروازهٔ شب به خلأ راندند. بخش بزرگی از بلریاند در ویرانی جنگ زیر آب رفت.",
    [
     "س۲۴"
    ]
   ],
   [
    1,
    "بالاخره چه کسی او را شکست داد؟",
    "در اسارت نخست، تولکاس مستقیماً با او گلاویز شد. در شکست نهایی، ائارندیل راه کمک را گشود و بزرگ‌ترین اژدها را کشت. ائونوه پرچم‌دار مانوه و از چهره‌های اصلی سپاه غرب بود. متن منتشرشده نام کسی را که به‌تنهایی مورگوت را در نبرد آخر شکست داده باشد ذکر نمی‌کند.",
    [
     "س۳",
     "س۲۴"
    ]
   ],
   [
    1,
    "چرا با آن قدرت اولیه ضعیف شد؟",
    "تالکین در یادداشتی متأخر شرح می‌دهد که ملکور برای مهار ماده و موجودات، بخشی بزرگ از توان خود را در آردا پراکند. از این راه فسادش دامنه‌ای جهانی یافت، اما نیرویی که می‌توانست در یک پیکر متمرکز کند کاهش یافت. بیرون راندن او هم همهٔ اثرش را از جهان پاک نکرد.",
    [
     "ر"
    ]
   ],
   [
    2,
    "مورگوت و سائورون یک هدف داشتند؟",
    "در تحلیل تالکین، ملکور هرچه بیشتر از جهانی که مستقل از خواست او وجود داشت متنفر شد و به ویرانی گرایید. سائورون برای اداره و سامان دادن جهان به سلیقهٔ خود، موجودات و منابع آن را لازم داشت. همین تفاوت توضیح می‌دهد چرا دومی حتی هنگام فریب دشمن به ساختن و آموزش علاقه نشان می‌دهد.",
    [
     "ر",
     "ح"
    ]
   ],
   [
    1,
    "چه کسانی زیر فرمان او بودند؟",
    "سائورون از بزرگ‌ترین کارگزارانش بود و دژی مستقل اداره می‌کرد. گوتموگ، سالار بالروگ‌ها، در نبردهای بزرگ فرماندهی داشت. بالروگ‌ها از مایارِ کشیده‌شده به تاریکی بودند. گوتموگِ نبرد پله‌نور در دوران سوم فرماندهی از مورگول است و کتاب او را همان بالروگ دوران اول معرفی نمی‌کند.",
    [
     "و",
     "س۱۳",
     "س۲۰",
     "س۲۳",
     "ب۵.۶"
    ]
   ]
  ]
 },
 "l98": {
  "name": "مانوه",
  "title": "چگونه مانوه به برادرش اعتماد کرد؟",
  "en": "Manwe",
  "other": "مانوئه سولیـمو Manwë Súlimo",
  "ids": [
   689,
   112,
   99,
   730,
   2
  ],
  "g": 0,
  "parts": [
   [
    0,
    "دو برادر در اندیشهٔ ارو",
    "مانوه و ملکور در اندیشهٔ ایلوواتار برادر بودند. ملکور در آغاز نیروی بیشتری داشت، اما مانوه مقصود ارو را روشن‌تر درک می‌کرد. هنگامی که ملکور آردا را از آن خود خواند، مانوه ارواح دیگری را به یاری فراخواند. او به فرمانروایی آردا برگزیده شد و قلمروش بادها و هوای میان زمین و آسمان بود.",
    [
     "م",
     "و"
    ]
   ],
   [
    0,
    "دیده‌بانی از کوه سپید",
    "مانوه و واردا بر فراز تانیکوئتیل در تالارهای ایل‌مارین زندگی می‌کردند. هنگامی که واردا کنارش بود نگاه مانوه دورتر می‌رسید. پرندگان و به‌ویژه عقاب‌ها خبرها را می‌آوردند. در دوران تبعید نولدور نیز عقاب‌های توروندور بر کوهستان‌های شمال چشم داشتند و از کارهای مورگوت خبر می‌بردند.",
    [
     "و",
     "س۱۳"
    ]
   ],
   [
    0,
    "وقتی دشمن زانو زد",
    "پس از پایان دورهٔ اسارت، ملکور در برابر تخت مانوه از کارهایش اظهار پشیمانی کرد و وعده داد خرابی‌ها را جبران کند. نخست اجازه یافت در محدودهٔ والمار بماند. رفتارش چنان بود که مانوه محدودیت را برداشت. اولمو فریب نخورد و تولکاس هم همچنان به او بدگمان بود. آزادی تازه به ملکور فرصت داد در میان نولدور اختلاف بیندازد.",
    [
     "س۶",
     "س۷"
    ]
   ],
   [
    1,
    "چگونه فرمانروای والار فریب خورد؟",
    "راوی توضیح می‌دهد مانوه خود از بدی آزاد بود و نمی‌توانست پافشاری ملکور بر آن را از درون بفهمد. او نیت برادرش را به قیاس توانایی خود برای بازگشت از خطا سنجید. اینجا حتی نگاه تیزبین او به معنای آگاهی کامل از دل دیگران نیست.",
    [
     "س۶"
    ]
   ],
   [
    1,
    "سال‌ها بعد برای مقابله با سائورون چه کرد؟",
    "در یکی از روایت‌های شورای والار، مانوه اولورین را برای سفری به شرق خواست. اولورین از سائورون بیم داشت و خود را ناتوان می‌دید. مانوه همین را دلیلی برای رفتنش دانست. پیام‌آوران می‌بایست در وجود کسانی که با دشمن می‌جنگیدند امید و اراده بیدار کنند.",
    [
     "ا"
    ]
   ]
  ]
 },
 "l99": {
  "name": "واردا",
  "title": "ستاره‌هایی که الف‌ها نخست دیدند",
  "en": "Varda",
  "other": "البرت النتاری گیل‌تونیِل Varda Elbereth",
  "ids": [
   98,
   113,
   118,
   0,
   24
  ],
  "g": 0,
  "parts": [
   [
    0,
    "نوری پیش از خورشید",
    "واردا از همان پیش از ساخته شدن جهان ملکور را می‌شناخت و او را رد کرده بود. در آردا، نور حوزهٔ کار او بود. در بلندای تانیکوئتیل کنار مانوه می‌نشست. همان‌گونه که حضور واردا دید مانوه را نیرومندتر می‌کرد، واردا کنار او صداهایی را از فاصله‌های دور می‌شنید، حتی از جاهایی که راهی به آن‌ها نبود.",
    [
     "و"
    ]
   ],
   [
    0,
    "هنگام بیداری نخست‌زادگان",
    "آردا هنوز خورشید نداشت. واردا پیش از بیداری الف‌ها از شبنم سیمین تلپریون ستارگانی تازه و درخشان ساخت و بسیاری از ستاره‌های کهن را به صورت‌هایی تازه آراست. در شمال، هفت ستارهٔ والاکیرکا را همچون داسی در برابر ملکور نهاد. وقتی الف‌ها در کنار آب‌های کوئی‌وینن بیدار شدند، نخستین روشنایی که دیدند نور ستاره‌ها بود.",
    [
     "س۳"
    ]
   ],
   [
    0,
    "نور دست‌به‌دست می‌شود",
    "واردا سیلماریل‌های فئانور را تقدیس کرد. بعدها یکی از آن‌ها به پیشانی ائارندیل بسته شد و با کشتی او به آسمان رفت. در دوران سوم گالادریل از نور همان ستاره که در آب چشمه‌اش گرد آمده بود به فرودو هدیه داد. بدین ترتیب شیئی کوچک در دست یک هابیت به داستان دو درخت پیوند می‌خورد.",
    [
     "س۷",
     "س۲۴",
     "ی۲.۸"
    ]
   ],
   [
    1,
    "چرا در ترانه‌ها نام البرت را می‌شنویم؟",
    "البرت نام سینداری واردا و به معنای شهبانوی ستارگان است. الف‌های غربت‌نشین در سرزمین میانه هم با این نام او را می‌خواندند. فرودو آن را در آواز گروه گیلدور شنید و در ودرتاپ هنگام رویارویی با سایه‌های حلقه به زبان آورد.",
    [
     "و",
     "ی۱.۳",
     "ی۱.۱۱"
    ]
   ],
   [
    2,
    "آیا هر بار که نامش برده شد خودش مداخله کرد؟",
    "در گذرگاه کیریت اونگول، سم کلماتی الفی خطاب به البرت بر زبان می‌آورد و شیشه در دستش می‌درخشد. راوی شگفتی سم و عقب‌نشینی شلوب را نشان می‌دهد. از این صحنه نمی‌توان قاعده‌ای ساخت که گفتن یک نام همیشه نتیجهٔ مشخصی دارد.",
    [
     "د۴.۱۰"
    ]
   ]
  ]
 },
 "l100": {
  "name": "اولمو",
  "title": "راهی که اولمو از میان آب‌ها گشود",
  "en": "Ulmo",
  "other": "اولمو Ulmo Tuor گوندولین",
  "ids": [
   98,
   141,
   185,
   118,
   158
  ],
  "g": 0,
  "parts": [
   [
    0,
    "فرمانروایی بی‌تخت ثابت",
    "اولمو بیش از هر بخش دیگرِ موسیقی آینور به آب دل بست. با مانوه دوستی نزدیک داشت و در دریاها و رودهای آردا می‌گشت. به‌ندرت در شورای والار حاضر می‌شد. حتی در زمان خشم والار بر نولدور، صدا و رنج مردم سرزمین میانه از راه آب‌ها به او می‌رسید.",
    [
     "م",
     "و"
    ]
   ],
   [
    0,
    "دو پناهگاه پنهان",
    "در خواب، اندیشهٔ یافتن پناهگاهی پنهان را در دل فینرود و تورگون انداخت. فینرود غارهای ناروگ را یافت و نارگوتروند را ساخت. اولمو خود تورگون را به درهٔ توملادن راه نمود. پیش از کوچ مردم به گوندولین از شاه خواست زره و شمشیری در تالارهای متروک وینیامار باقی بگذارد. روزی نشانه‌ای برای شناخت پیام‌آورش می‌شدند.",
    [
     "س۱۳",
     "س۱۵"
    ]
   ],
   [
    0,
    "زرهی که هنوز اندازه بود",
    "سال‌ها بعد تور، انسانی از خاندان هادور، سلاح‌ها را یافت و به تن کرد. در کرانهٔ دریا اولمو از میان موج برخاست و او را با هشداری به گوندولین فرستاد. تور با راهنمایی ورونوه به شهر رسید. تورگون حاضر نشد شهر زیبایی را که ساخته بود رها کند. هنگام سقوط، راه پنهانی که ایدریل تدارک دیده بود گروهی از جمله تور و پسرشان ائارندیل را نجات داد.",
    [
     "ت",
     "س۲۳"
    ]
   ],
   [
    1,
    "چرا اولمو پس از نافرمانی تورگون به این خاندان کمک کرد؟",
    "کار او با یک هشدار پایان نیافت. وقتی پناهندگان به دهانه‌های سیریون رسیدند، اولمو در والینور از والار خواست مردم دو تبار را یاری کنند. راوی در این مرحله از ضرورت آمدن کسی سخن می‌گوید که از جانب هر دو تبار درخواست کند. ائارندیل فرزند همان انسان و شاهدخت الف بود.",
    [
     "س۲۳",
     "س۲۴"
    ]
   ],
   [
    1,
    "الوینگ چگونه به کشتی ائارندیل رسید؟",
    "در حمله به بندرگاه، الوینگ با گوهر به دریا پرید. اولمو او را از آب بالا آورد و هیئت پرنده‌ای سپید به او بخشید. با رسیدن الوینگ، هم همسرِ دریانورد و هم سیلماریلی که در گذر از دریاهای بسته یاری‌شان کرد، به عرشه رسیدند.",
    [
     "س۲۴"
    ]
   ]
  ]
 },
 "l101": {
  "name": "آئوله",
  "title": "چرا آئوله چکش را بالا برد؟",
  "en": "Aule",
  "other": "آوله آهنگر Aulë Mahal ماهال دورف",
  "ids": [
   689,
   100,
   3,
   12,
   23
  ],
  "g": 0,
  "parts": [
   [
    0,
    "استادِ مشتاق شاگرد",
    "آئوله به مادهٔ آردا شکل می‌داد. فلزها، سنگ‌ها و کوه‌ها با کار او پیوند داشتند. نولدور از او بسیار آموختند، اما پیش از بیداری الف‌ها، میل به داشتن شاگردانی که هنر خود را به آنان بیاموزد او را بی‌تاب کرد. دور از چشم دیگران، زیر کوهی در سرزمین میانه، هفت پدر دورف‌ها را ساخت و برایشان زبان پرداخت.",
    [
     "و",
     "س۲"
    ]
   ],
   [
    0,
    "محدودیت سازنده",
    "ارو از او پرسید با موجوداتی که فقط هنگام توجه سازنده حرکت می‌کنند چه خواهد کرد. آئوله پذیرفت که نمی‌تواند به ساخته‌هایش هستی مستقل بدهد. توضیح داد که اشتیاقش شبیه کودکی است که می‌خواهد کار پدر را بیازماید. سپس با اندوه چکش را بالا برد تا آنچه ساخته بود از میان ببرد.",
    [
     "س۲"
    ]
   ],
   [
    0,
    "هفت موجود که ترسیدند",
    "دورف‌ها از ضربه ترسیدند و به التماس افتادند. ارو توجه آئوله را به همین واکنش جلب کرد. اکنون آن‌ها مستقل از ارادهٔ سازنده عمل می‌کردند. ارو آنان را پذیرفته بود، با این شرط که پیش از نخست‌زادگان بیدار نشوند. آئوله آنان را در جایگاه‌هایی جداگانه به خواب سپرد.",
    [
     "س۲"
    ]
   ],
   [
    1,
    "چرا یاوانا از نتیجه نگران شد؟",
    "یاوانا می‌دانست شاگردان آئوله برای ساختن به چوب و مواد زمین نیاز خواهند داشت. در گفت‌وگو با مانوه از بی‌دفاعی درختان گفت. در پاسخ، از آمدن نگهبانان درختان آگاه شد. همین گفت‌وگوی خانوادگی سرآغاز توضیحِ حضور انت‌ها در تاریخ آرداست.",
    [
     "س۲"
    ]
   ],
   [
    2,
    "چرا هم سائورون و هم سارومان با آئوله پیوند دارند؟",
    "سائورون در آغاز از مایار آئوله بود و کورومو، همان سارومان، نیز به او وابسته بود. علاقه به فن میان هر سه مشترک است. تفاوت را می‌شود در صحنهٔ چکش دید. آئوله آماده بود از حاصل کارش بگذرد و برای شاگردانش اراده‌ای مستقل می‌خواست. دو شاگرد بعدها کوشیدند دیگران را تابع طرح خود کنند.",
    [
     "و",
     "ا",
     "ر"
    ]
   ]
  ]
 },
 "l121": {
  "name": "ملیان",
  "title": "مرزی که با رفتن ملیان ناپدید شد",
  "en": "Melian",
  "other": "ملیان Melian کمربند دوریات",
  "ids": [
   151,
   117,
   116,
   0
  ],
  "g": 0,
  "parts": [
   [
    0,
    "آواز در نان الموت",
    "ملیان از مایار بود. در والینور در باغ‌های لورین به سر می‌برد و آواز بلبل‌ها با او پیوند داشت. در سرزمین میانه، الوه در جست‌وجوی دوستش فینوه به جنگل نان الموت پا گذاشت. آواز ملیان را شنید و دستش را گرفت. سال‌ها گذشت و آن دو همان‌جا ماندند. در این فاصله بسیاری از همراهان الوه راه غرب را ادامه دادند.",
    [
     "و",
     "س۴"
    ]
   ],
   [
    0,
    "شهبانویی در میان الف‌ها",
    "الوه با نام تینگول بر مردمی که در بلریاند مانده بودند فرمان راند. ملیان به او در ساختن پناهگاه منگروت مشورت داد. پس از نخستین جنگ بلریاند، پیرامون جنگل‌های نلدورت و رگیون حصاری از افسون کشید. مسافری که اجازهٔ ورود نداشت سرگردان می‌شد. این سرزمین دوریات، سرزمین محصور، نام گرفت.",
    [
     "س۱۰"
    ]
   ],
   [
    0,
    "مهمان و شاگرد",
    "گالادریل در دوریات ماند و نزد ملیان دربارهٔ سرزمین میانه آموخت. ملیان متوجه شد در روایت آمدن نولدور بخش‌هایی ناگفته مانده است. بعدها وقتی برن به دربار رسید، بار دیگر چیزی را زودتر از شاه دریافت. بهایی که تینگول برای ازدواج لوتین تعیین کرد، سرنوشت دوریات را به سوگند پسران فئانور گره می‌زد.",
    [
     "س۱۵",
     "س۱۹"
    ]
   ],
   [
    1,
    "چگونه برن از حصار گذشت؟",
    "ملیان پیش‌بینی کرده بود که کسی از میان آدمیان از حصار خواهد گذشت. نیرویی از جنس سرنوشت بر این گذر مؤثر بود. برن پس از عبور از کوه‌های هول، خسته و سرگردان به جنگل رسید. این گذر استثنایی در روایت با سرنوشت او و لوتین پیوند دارد و دلیلی بر برتری او در جادوگری نیست.",
    [
     "س۱۷",
     "س۱۹"
    ]
   ],
   [
    1,
    "با مرگ تینگول چه شد؟",
    "ملیان پیش از رفتن از مابلونگ خواست خبر را به برن و لوتین برساند. پیوندی که او را در آن پیکر به سرزمین میانه بسته بود تغییر کرد. به غرب بازگشت و در لورین به سوگ نشست. دوریات دیگر زیر حفاظت او نبود و سپاه نوگرود توانست به منگروت برسد.",
    [
     "س۲۲"
    ]
   ]
  ]
 },
 "l730": {
  "name": "ائونوه",
  "title": "ائونوِه و دشمنی که برای داوری بازنگشت",
  "en": "Eönwë",
  "other": "ائونوِه ائونه ائونوه ایونوه Eonwe Eönwë فئونوه جنگ خشم",
  "ids": [
   98,
   112,
   3,
   2,
   118
  ],
  "g": 0,
  "parts": [
   [
    0,
    "پرچم‌دار چه اختیاری داشت؟",
    "ائونوِه از مایار و پیام‌آور و پرچم‌دار مانوه است. والاکوئنتا هنگام معرفی او بر مهارتش در کار با سلاح تأکید ویژه دارد. هر سه ویژگی در پایان دوران اول اهمیت پیدا می‌کنند. می‌تواند در جنگ پیشاپیش سپاه باشد، فرمانی را ابلاغ کند و در عین حال برای صدور بعضی حکم‌ها اختیار نداشته باشد.",
    [
     "و",
     "ح"
    ]
   ],
   [
    0,
    "جنگی که نقشه را تغییر داد",
    "پس از رسیدن ائارندیل و الوینگ به غرب، وانیار و آن دسته از نولدور که در آمان مانده بودند از دریا گذشتند. لشکر غرب نیروهای مورگوت را درهم شکست. ائارندیل در نبرد هوایی آنکالاگون را از پا درآورد. پس از سقوط دژ، دو سیلماریل باقی‌مانده از تاج مورگوت برداشته شد و به نگهبانی ائونوه درآمد.",
    [
     "س۲۴"
    ]
   ],
   [
    0,
    "دو پسر و دو گوهر",
    "مایدروس و ماگلور با تکیه بر سوگندشان گوهرها را خواستند. ائونوه پاسخ داد که به سبب کارهایشان حق گذشته را از دست داده‌اند و باید داوری والار را بپذیرند. آن دو شبانه وارد اردوگاه شدند و نگهبانان را کشتند. وقتی محاصره شدند، ائونوه اجازه نداد آن‌ها را بکشند. سیلماریل‌ها دست هر دو را سوزاندند.",
    [
     "س۲۴"
    ]
   ],
   [
    0,
    "درخواست سائورون",
    "پس از سقوط اربابش، سائورون در سیمایی زیبا نزد ائونوه آمد، سر فرود آورد و از اعمالش ابراز پشیمانی کرد. روایت احتمال می‌دهد که این پشیمانی در آغاز واقعی بوده باشد، هرچند از ترس سرچشمه می‌گرفت. ائونوه فرمان داد به آمان بازگردد. سائورون از خواری محکومیت و خدمت طولانی ترسید. وقتی ائونوه رفت، پنهان شد و دوباره به بدی بازگشت.",
    [
     "ح"
    ]
   ],
   [
    1,
    "چرا سائورون را نبخشید؟",
    "متن دلیل مشخصی می‌دهد. ائونوه اختیار نداشت یکی دیگر از موجودات هم‌مرتبهٔ خود را ببخشد. او از طرف مانوه سخن می‌گفت، اما اختیار داوری نهایی دربارهٔ یک مایا به او واگذار نشده بود. سائورون باید خود را برای شنیدن حکم به مانوه معرفی می‌کرد.",
    [
     "ح"
    ]
   ],
   [
    2,
    "چرا او را همان‌جا دستگیر نکرد؟",
    "متن صحنهٔ دستگیری یا تلاش برای فرار را روایت نمی‌کند. منع بخشیدن را می‌دانیم، ولی دربارهٔ مجوز بازداشت یا امکان بردن اجباری او چیزی به همین صراحت نداریم. می‌شود فرصت دادن برای بازگشت داوطلبانه را یک احتمال دانست. ادعای اینکه ائونوه حق دستگیری نداشت یا حتماً از سائورون ضعیف‌تر بود، از این گزارش به دست نمی‌آید.",
    [
     "ح"
    ]
   ],
   [
    2,
    "چرا به جای گندالف دوباره او را نفرستادند؟",
    "در شرح انتخاب ایستاری، مأموریت پیام‌آوران تقویت مقاومت مردم و پرهیز از تحمیل اراده به آنان است. در شورای الروند نیز از محدودیت توان غرب برای تکرار جنگ‌های روزگار کهن صحبت می‌شود. هیچ صورت‌جلسه‌ای از رد نام ائونوه برای این مأموریت نداریم. تفاوت مأموریت‌ها دلیل خوبی برای فهم انتخاب است، نه گزارشی از گفت‌وگویی ثبت‌شده دربارهٔ خود او.",
    [
     "ا",
     "ی۲.۲"
    ]
   ],
   [
    2,
    "اگر تن‌به‌تن می‌جنگیدند چه می‌شد؟",
    "در نبرد با سلاح، توصیف والاکوئنتا به سود ائونوه است. در داستان سائورون از فریب، تغییر شکل، آواز قدرت و حلقه هم خبری هست. معلوم نیست کدام دوره و کدام صورت از این قدرت‌ها باید مبنای مقایسه باشد. سر فرود آوردن سائورون پس از شکست سپاهش، گزارش یک دوئل نیست.",
    [
     "و",
     "س۱۹",
     "ح"
    ]
   ]
  ]
 },
 "l3": {
  "name": "سائورون",
  "title": "از کارگاه آئوله تا چشمِ باراددور",
  "en": "Sauron",
  "other": "مایرون می‌رون سائرون ساورون آناتار گورتائور Mairon Annatar",
  "ids": [
   101,
   112,
   730,
   34,
   4,
   2,
   10
  ],
  "g": 0,
  "parts": [
   [
    0,
    "صنعتگری که نظم می‌خواست",
    "سائورون در آغاز از مایار آئوله بود. در یادداشتی زبان‌شناختی نام نخستینش مایرون، به معنای ستودنی، آمده است. تالکین در نوشته‌ای دیگر از علاقه‌اش به نظم و بیزاری‌اش از اتلاف نیرو می‌گوید. توان ملکور در اجرای سریع طرح‌هایش برای او جاذبه داشت. به‌تدریج سامان دادن کارها به خواست فرمانروایی بی‌رقیب بدل شد.",
    [
     "و",
     "ل",
     "ر"
    ]
   ],
   [
    0,
    "جزیره‌ای که از فینرود گرفت",
    "در دوران اول، سائورون برج میناس تیریتِ بلریاند را گرفت و جزیره را به دژ گرگینه‌ها بدل کرد. فینرود و برن با ظاهر اورک از آن ناحیه می‌گذشتند. در پیکار آوازها، سائورون پوشش آنان را شکست اما هویت و قصدشان را کامل درنیافت. فینرود در سیاه‌چال جان داد. لوتین و هوآن سائورون را وادار به واگذاری دژ کردند و او گریخت.",
    [
     "س۱۸",
     "س۱۹"
    ]
   ],
   [
    0,
    "فرصت بازگشت و نقاب بخشنده",
    "پس از شکست مورگوت نزد ائونوه اظهار ندامت کرد، اما از بازگشت برای محاکمه در غرب سر باز زد. در دوران دوم، در قامت آناتار، خداوندگار هدایا، به الف‌ها نزدیک شد. در لیندون به او اعتماد نکردند. در ارگیون وعدهٔ زیبا ساختن سرزمین میانه خریدار داشت. در حدود سال ۱۶۰۰ حلقهٔ یگانه را در کوه هلاکت ساخت. با به دست کردنش، دارندگان سه حلقه از نقشه آگاه شدند.",
    [
     "ح",
     "پب"
    ]
   ],
   [
    0,
    "اسیری که پادشاه را به جنگ فرستاد",
    "در سال ۳۲۶۲ دوران دوم به‌عنوان اسیر فارازون به نومه‌نور رفت. به مشاور شاه بدل شد، پرستش ملکور را گسترش داد و ترس شاه از مرگ را به انگیزهٔ لشکرکشی به غرب تبدیل کرد. در سقوط جزیره پیکر زیبایش را از دست داد. به موردور برگشت و در پایان دوران، در نبرد با گیل‌گالاد و الندیل سرنگون شد. ایسیلدور حلقه را از دستش برید.",
    [
     "ن",
     "ح",
     "پب"
    ]
   ],
   [
    0,
    "آخرین اشتباه در دوران سوم",
    "پس از اقامت پنهانی در دول گولدور دوباره از باراددور فرمان راند. تصور می‌کرد رقیبی نیرومند حلقه را برای خود خواهد خواست. لشکرکشی آراگورن به دروازهٔ سیاه این گمان را تقویت کرد. تنها وقتی فرودو در قلب کوه حلقه را از آن خود خواند، خطر واقعی را دریافت. نزگول دیر رسیدند. با نابودی حلقه نیروی لازم برای برخاستن دوباره از دست رفت.",
    [
     "ح",
     "ب۵.۹",
     "ب۶.۳"
    ]
   ],
   [
    1,
    "چطور بعد از شکست‌های پیاپی بازمی‌گشت؟",
    "از دست دادن پیکر برای یک مایا لزوماً به معنای پایان وجودش نبود. تالکین توضیح می‌دهد که تا وقتی حلقه برقرار بود، توان سپرده‌شده به آن با سائورون پیوند داشت، حتی اگر آن را بر انگشت نداشت. نابودی حلقه این بخش عظیم از توانش را برای همیشه از دسترسش خارج کرد.",
    [
     "ن",
     "ن۱۳۱",
     "ب۵.۹"
    ]
   ],
   [
    1,
    "سه حلقه را هم او ساخت؟",
    "کله‌بریمبور سه حلقه را بدون دخالت مستقیم او ساخت. با این حال هنر ساختشان از دانشی می‌آمد که سائورون تعلیم داده بود. سه حلقه تابع یگانه بودند. پس از بریده شدن یگانه، نگهبانان از سه حلقه بهره بردند و با نابودی آن، نیروی سه حلقه نیز پایان یافت.",
    [
     "ح",
     "ی۲.۲",
     "ب۶.۹"
    ]
   ],
   [
    2,
    "از مورگوت قدرتمندتر شد؟",
    "در یادداشت «انگیزه‌ها» تالکین سائورونِ اوج دوران دوم را با مورگوتِ تضعیف‌شده در اواخر دوران اول می‌سنجد و در نیروی مؤثر برای سائورون برتری قائل می‌شود. اگر زمان مقایسه را به آغاز آفرینش ببریم، ملکور مرتبه‌ای بسیار بالاتر داشت. حذف زمان، معنای مقایسه را عوض می‌کند.",
    [
     "ر",
     "م"
    ]
   ]
  ]
 },
 "l2": {
  "name": "گندالف",
  "title": "چرا اولورین با عصا و پیکری پیر آمد؟",
  "en": "Gandalf",
  "other": "گاندالف اولورین میتراندیر گندالف سفید Olórin Mithrandir ایستاری",
  "ids": [
   730,
   3,
   12,
   7,
   8,
   10
  ],
  "g": 0,
  "parts": [
   [
    0,
    "شاگرد اندوه",
    "پیش از آنکه هابیت‌ها او را با آتش‌بازی بشناسند، اولورین در غرب میان مایار بود. در لورین می‌زیست و بسیار به خانهٔ نیه‌نا می‌رفت. از او شکیبایی و شفقت آموخت. گاه بی‌آنکه الف‌ها سرچشمهٔ الهامشان را بشناسند در میانشان می‌گشت. در یکی از روایت‌های انتخاب فرستادگان، خود او گفت از سائورون می‌ترسد. مانوه همین را نشانه‌ای به سود انتخابش دید.",
    [
     "و",
     "ا"
    ]
   ],
   [
    0,
    "پیری واقعی و رازی در بندر",
    "حدود سال هزار دوران سوم از دریا رسید. بدن فرستادگان خسته و گرسنه می‌شد و می‌توانست بمیرد. گیردان هنگام ورود، حلقهٔ آتش، ناریا، را به او سپرد تا در دل‌های رو به سردی امید بیفروزد. گندالف در شرق و غرب سفر کرد، از پذیرش ریاست شورای سفید سر باز زد و برخلاف سارومان پایگاهی برای حکومت برپا نکرد.",
    [
     "ا",
     "ح",
     "پب"
    ]
   ],
   [
    0,
    "دو سرنخ در تاریکی",
    "در دول گولدور تراینِ زندانی نقشه و کلید اره‌بور را به او سپرد. در همان سفر هویت دشمن را شناخت. سال‌ها بعد تورین را به همراه بردن بیلبو ترغیب کرد. حلقه‌ای که بیلبو در سفر یافت برای مدت‌ها معما ماند. گندالف نوشتهٔ ایسیلدور را در میناس تیریت خواند و سرانجام با آتش شومینهٔ فرودو نوشتهٔ پنهان حلقه را آشکار کرد.",
    [
     "ق",
     "پب",
     "ی۱.۲",
     "ی۲.۲"
    ]
   ],
   [
    0,
    "از پل تا قله",
    "در موریا پل را برابر بالروگ شکست. تازیانهٔ دشمن او را هم به ژرفا کشید. از آب‌های زیر کوه تا پلکان بی‌پایان و قلهٔ زیراک‌زیگیل به نبرد ادامه داد. حریف را افکند و خود نیز جان باخت. بازفرستاده شد، گواهیر او را از قله برد و در لورین جامهٔ سفید پوشید. سپس در فنگورن با آراگورن، لگولاس و گیملی دیدار کرد.",
    [
     "ی۲.۵",
     "د۳.۵",
     "ن۱۵۶"
    ]
   ],
   [
    0,
    "فرماندهی تا روزی که مردم خود تصمیم بگیرند",
    "پس از رهایی تئودن از نفوذ گریما و شکستن عصای سارومان، برای دفاع از میناس تیریت شتافت. هنگام تصمیم آخر توضیح داد که سپاه غرب بخت فتح موردور را ندارد، اما می‌تواند نگاه دشمن را منحرف کند. پس از تاج‌گذاری آراگورن کار خویش را پایان‌یافته دانست. در سال ۳۰۲۱ همراه دیگر نگهبانان حلقه‌ها به غرب رفت.",
    [
     "د۳.۶",
     "د۳.۱۰",
     "ب۵.۹",
     "ب۶.۹"
    ]
   ],
   [
    1,
    "اگر هر دو مایا بودند چرا سائورون قوی‌تر به نظر می‌رسید؟",
    "مایا بودن نام یک مرتبه از موجودات است و توانایی‌های افراد یکسان نیست. سائورون برای سلطه، دژ و سپاه و حلقه ساخت. گندالف در پیکری آسیب‌پذیر مأمور بود مخالفان او را گرد آورد و از زور برای تحمیل اطاعت استفاده نکند. با این وصف، دفاع از همراهان با نیروی مستقیم در موریا با مأموریتش سازگار بود.",
    [
     "و",
     "ا",
     "ی۲.۵"
    ]
   ],
   [
    1,
    "چه کسی او را بازگرداند؟",
    "گندالف در فنگورن به یارانش می‌گوید بازفرستاده شده تا کارش را تمام کند. تالکین در نامهٔ ۱۵۶ میان تدبیر اولیهٔ والار و مداخلهٔ مرجعی بالاتر پس از فداکاری گندالف فرق می‌گذارد. بازگشتش صرفاً ارتقای رتبه از سوی شورای سفید نبود.",
    [
     "د۳.۵",
     "ن۱۵۶"
    ]
   ],
   [
    2,
    "اگر آزاد از محدودیت‌ها با سائورون می‌جنگید چه؟",
    "تالکین نتیجهٔ نبرد اولورینِ بی‌محدودیت با سائورون را تعیین نکرده است. نامهٔ ۲۴۶ فرض دیگری را می‌سنجد. آیا گندالف با تصاحب یگانه می‌توانست پیوند سائورون با آن را شکست دهد؟ نتیجه حتی در آن فرض قطعی نیست. پیروزی با حلقه می‌توانست به سلطهٔ فرمانروایی بینجامد که خیر را با زور بر دیگران تحمیل می‌کند.",
    [
     "ن۲۴۶"
    ]
   ]
  ]
 },
 "l113": {
  "name": "فئانور",
  "title": "سه گوهر و سوگندی که از سازنده‌اش ماند",
  "en": "Feanor",
  "other": "کوروفینوه Fëanor",
  "ids": [
   114,
   112,
   115,
   118
  ],
  "g": 1,
  "parts": [
   [
    0,
    "هنری که تکرار نمی‌شد",
    "میریل پس از زادن فئانور از توان افتاد و به تالارهای ماندوس رفت. پدرش فینوه دوباره ازدواج کرد. فئانور به هنر روی آورد، خط تنگوار را پروراند و در ساخت گوهر به مهارتی بی‌مانند رسید. در سه سیلماریل روشنایی درهم‌آمیختهٔ دو درخت را جای داد. واردا آن‌ها را تقدیس کرد و او رفته‌رفته حتی نگاه دیگران به گوهرها را تاب نیاورد.",
    [
     "س۶",
     "س۷"
    ]
   ],
   [
    0,
    "تیغ در تیریون",
    "ملکور شایع کرد فینگولفین جای برادرش را خواهد گرفت. فئانور در برابر خانهٔ پدر شمشیر به روی برادر کشید و به فورمنوس تبعید شد. فینوه همراهش رفت. روز جشن آشتی، ملکور و اونگولیانت دو درخت را نابود کردند. یاوانا از فئانور خواست برای نجات درختان اجازهٔ شکستن گوهرها را بدهد. هنوز خبر قتل پدر و سرقت سیلماریل‌ها به او نرسیده بود.",
    [
     "س۷",
     "س۸",
     "س۹"
    ]
   ],
   [
    0,
    "کشتی‌هایی که برنگشتند",
    "فئانور و هفت پسرش سوگند خوردند هر کس را که گوهرها را از آنان بازدارد دشمن بدانند. برای عبور از دریا در آلکوالونده به خویشان خود حمله کردند. پس از رسیدن به لوسگار، فئانور کشتی‌ها را سوزاند و همراهان فینگولفین را آن سوی دریا گذاشت. در تعقیب شتاب‌زدهٔ اورک‌ها از سپاهش پیش افتاد و گوتموگ زخمی مرگبار بر او زد.",
    [
     "س۹",
     "س۱۳"
    ]
   ],
   [
    1,
    "چرا گوهرها را به یاوانا نداد؟",
    "برای او ساختن آن سه کار یگانه‌ای بود که تکرارش را در توان خود نمی‌دید. بیم داشت با شکستنشان خودش نیز بشکند. راوی تأکید دارد که هنگام پاسخ، گوهرها عملاً از دست رفته بودند و اثر یک پاسخ سخاوتمندانه بر سرنوشت فئانور را نمی‌دانیم.",
    [
     "س۹"
    ]
   ],
   [
    2,
    "چرا مرگ او به جنگ پایان نداد؟",
    "پسران هم به نام ارو سوگند خورده بودند. فئانور هنگام مرگ از آنان خواست پیمان را نگاه دارند. سال‌ها بعد حتی وقتی یک گوهر از چنگ مورگوت بیرون آمد، همان سوگند سبب شد پسران فئانور به دوریات و سپس به پناهندگان سیریون حمله کنند.",
    [
     "س۱۳",
     "س۲۲",
     "س۲۴"
    ]
   ]
  ]
 },
 "l114": {
  "name": "فینگولفین",
  "title": "از یخ‌های شمال تا دروازهٔ انگباند",
  "en": "Fingolfin",
  "other": "فین‌گولفین Fingolfin هِلکاراکسه",
  "ids": [
   113,
   112,
   115,
   120
  ],
  "g": 1,
  "parts": [
   [
    0,
    "برادری که پشت دریا ماند",
    "فینگولفین در جشن مانوه دست آشتی به سوی فئانور دراز کرد. بعد از تاریکی دو درخت، بخش بزرگ نولدور حاضر نبود زیر فرمان فئانور راه بیفتد. فینگولفین با وجود تردید همراه آنان رفت. آتش کشتی‌ها را از دور دید و راه بازگشت را نپذیرفت. مردمش با رنج و تلفات از گذرگاه یخی هلکاراکسه عبور کردند.",
    [
     "س۸",
     "س۹"
    ]
   ],
   [
    0,
    "دستی در برابر تاج",
    "فینگون، پسر فینگولفین، مایدروس پسر فئانور را از صخرهٔ تانگورودریم رهاند. مایدروس برای جبران رها کردن خویشان و به رسم بزرگ‌تر بودن عمو، فرمانروایی را به او واگذاشت. فینگولفین در هیتلوم مستقر شد. پس از پیروزی در نبرد باشکوه، نولدور نزدیک چهار سده راه خروج گستردهٔ سپاه مورگوت را بستند.",
    [
     "س۱۳",
     "س۱۴"
    ]
   ],
   [
    0,
    "آخرین سواری",
    "نبرد شعلهٔ ناگهانی جبههٔ شمال را شکافت. وقتی گزارش‌های شکست رسید، فینگولفین گمان برد همه‌چیز از دست رفته است. تنها به انگباند تاخت. هفت بار مورگوت را با رینگیل زخمی کرد. سرانجام در گودالی که ضربه‌های گروند ساخته بود افتاد. زیر پای دشمن نیز واپسین ضربه را به پای او زد. توروندور پیکر شاه را به کوهستان برد و تورگون آنجا آرامگاهی ساخت.",
    [
     "س۱۸"
    ]
   ],
   [
    1,
    "آیا جنگ را به امید کشتن مورگوت آغاز کرد؟",
    "راوی از خشم و نومیدی او سخن می‌گوید. پیش‌تر کوشیده بود شاهزادگان را برای حمله‌ای هماهنگ متقاعد کند. تاختن تنها به سوی دروازه پس از شنیدن اخبار فاجعه روی داد. نباید این دو تصمیم را یک برنامهٔ نظامی واحد تصور کرد.",
    [
     "س۱۸"
    ]
   ],
   [
    2,
    "زخمی کردن یک والا چه معنایی داشت؟",
    "مورگوت در آن زمان در پیکری آسیب‌پذیر گرفتار بود و پس از نبرد می‌لنگید. توانایی رساندن زخم، شجاعت و چالاکی شاه را نشان می‌دهد. نتیجهٔ رویارویی هم محدودیت او در برابری با توان و دوام حریف را روشن می‌کند.",
    [
     "س۱۸",
     "ر"
    ]
   ]
  ]
 },
 "l115": {
  "name": "فینرود",
  "title": "پادشاهی که برای یک پیمان تاجش را گذاشت",
  "en": "Finrod",
  "other": "فینرود فلاگوند Finrod Felagund",
  "ids": [
   116,
   3,
   0,
   117
  ],
  "g": 1,
  "parts": [
   [
    0,
    "دوستی در کنار آتش",
    "فینرود، برادر گالادریل، با راهنمایی تینگول غارهای مشرف به ناروگ را شناخت و با کمک دورف‌ها نارگوتروند را ساخت. در سفری به شرق صدای آواز گروهی ناآشنا را شنید. آدمیان خاندان بئور بودند. شب که خوابیدند، چنگشان را برداشت و از آفرینش و غرب خواند. آشنایی آن شب به پیوندی چندنسلی انجامید.",
    [
     "س۱۳",
     "س۱۵",
     "س۱۷"
    ]
   ],
   [
    0,
    "حلقه‌ای در میدان جنگ",
    "هنگام یورش ناگهانی مورگوت، فینرود از سپاهش جدا شد. باراهیر با گروهی از مردانش او را نجات داد. شاه حلقه‌اش را به نشانهٔ پیمان یاری به او و خاندانش داد. پس از کشته شدن باراهیر، برن دست پدر و حلقه را از اورک‌ها پس گرفت. این گواه را به نارگوتروند برد.",
    [
     "س۱۸",
     "س۱۹"
    ]
   ],
   [
    0,
    "در دژی که خودش ساخته بود",
    "دو پسر فئانور مردم را از خطر همراهی با جویندهٔ سیلماریل ترساندند. فینرود تاجش را واگذاشت و با ده همراه و برن رفت. در برجِ پیشین خود با سائورون به پیکار آواز پرداخت. یاد خون‌ریزی آلکوالونده در آواز حریف رخنه کرد و افسون پوشش فرو ریخت. در زندان، شاه زنجیرش را گسست و گرگینه‌ای را که به سوی برن آمده بود کشت. خودش از زخم‌ها مرد.",
    [
     "س۱۹"
    ]
   ],
   [
    1,
    "آیا حلقهٔ باراهیر قدرتی جادویی داشت؟",
    "در این داستان کار آن اثبات هویت و یادآوری قول شاه است. حلقه از راه خاندان برن و سپس شاهان نومه‌نور به وارثان شمال رسید. آراگورن آن را در لورین به نشانهٔ نامزدی به آرون داد.",
    [
     "س۱۹",
     "پا"
    ]
   ],
   [
    1,
    "آیا روایت او در سیاه‌چال تمام می‌شود؟",
    "پس از آزادی جزیره، فینرود را بر تپه‌ای دفن کردند. راوی در همان فصل سرنوشت دیگری هم برایش ثبت کرده است. او در الدامار همراه پدرش فینارفین زیر درختان راه می‌رود.",
    [
     "س۱۹"
    ]
   ]
  ]
 },
 "l151": {
  "name": "تینگول",
  "title": "بهایی که تینگول برای دست دخترش تعیین کرد",
  "en": "Thingol",
  "other": "الوه سینگولو Thingol Elwë",
  "ids": [
   121,
   117,
   116,
   113
  ],
  "g": 1,
  "parts": [
   [
    0,
    "سفیر غرب که در شرق ماند",
    "الوه یکی از سه سفیری بود که پس از بیداری الف‌ها به دیدن روشنایی آمان رفتند. در کوچ بزرگ به میان مردمش برگشت. دیدار با ملیان در جنگل سفرش را متوقف کرد. برادرش اولوه بخشی از تلری را به غرب برد و گروهی برای یافتن او ماندند. الوه در میان سیندار به نام تینگول، شاه خاکستری‌ردا، شناخته شد.",
    [
     "س۳",
     "س۴",
     "س۵"
    ]
   ],
   [
    0,
    "هزار غار",
    "با مشورت ملیان برای روزهای خطر آماده شد. دورف‌های کوهستان آبی تالارهای منگروت را در دل سنگ ساختند. پس از بازگشت نولدور، از کشتار تلری، خویشان خودش، در بندر آگاه شد و استفاده از زبان کوئنیا را در قلمرو خود ممنوع کرد. با این حال بعدها تورین، پسر هورین، را به فرزندی پذیرفت.",
    [
     "س۱۰",
     "س۱۵",
     "س۲۱"
    ]
   ],
   [
    0,
    "از یک خواستگاری تا ویرانی",
    "تینگول برای ازدواج برن با لوتین گوهری از تاج مورگوت خواست. سال‌ها بعد که سیلماریل به دستش رسیده بود، گردنبند ناوگلامیر را نیز از هورین گرفت. از صنعتگران نوگرود خواست گوهر را در آن بنشانند. بر سر مالکیت گردنبند نزاع شد. دورف‌ها شاه را در کارگاه کشتند. با رفتن ملیان راه هجوم به دوریات باز شد.",
    [
     "س۱۹",
     "س۲۲"
    ]
   ],
   [
    1,
    "چرا برن را همان‌جا نکشت؟",
    "به لوتین قول داده بود به برن آسیبی نرساند. خواسته‌ای را پیش کشید که به گمان او انسان از آن جان به در نمی‌برد. ملیان بلافاصله پیامد پیمانی را که با این کار به جهان خود راه داده بود به او گوشزد کرد.",
    [
     "س۱۹"
    ]
   ],
   [
    2,
    "چرا روایت مرگش نیاز به احتیاط دارد؟",
    "فصل ویرانی دوریات در سیلماریلیونِ منتشرشده حاصل کار تدوینی چشمگیری است. کریستوفر تالکین در «جنگ گوهرها» دشواری سازگار کردن نسخه‌ها را شرح می‌دهد. جزئیات بالا بر پایهٔ صورت منتشرشدهٔ سال ۱۹۷۷ است.",
    [
     "س۲۲",
     "ج"
    ]
   ]
  ]
 },
 "l116": {
  "name": "برن",
  "title": "برن چگونه با دستی خالی به عهد وفا کرد؟",
  "en": "Beren",
  "other": "برن یک‌دست Beren Erchamion",
  "ids": [
   117,
   115,
   151,
   3
  ],
  "g": 1,
  "parts": [
   [
    0,
    "آخرین بازماندهٔ گروه",
    "برن هنگام خیانت به مخفیگاه باراهیر برای دیده‌بانی بیرون بود. بازگشت و پدر و یارانش را کشته یافت. نشان پدر را از اورک‌ها گرفت و چند سال در دورتونیون تنها مقاومت کرد. سپس از سرزمین خطرناک نان دونگورتب گذشت و به دوریات رسید. در میان درختان لوتین را دید و نام تینوویِل، بلبل، بر او گذاشت.",
    [
     "س۱۹"
    ]
   ],
   [
    0,
    "طلبی که جان یک شاه را گرفت",
    "برای جلب رضایت تینگول پذیرفت سیلماریلی بیاورد. حلقهٔ پدرش راه یاری فینرود را باز کرد. در سیاه‌چال سائورون یک‌یک همراهانش را از دست داد. پس از مرگ فینرود، آواز لوتین را از بالای برج شنید و با آوازی از روزگار آشنایی‌شان پاسخ داد. لوتین و هوآن برای نجاتش آمده بودند.",
    [
     "س۱۹"
    ]
   ],
   [
    0,
    "دست در کام گرگ",
    "در انگباند، وقتی لوتین مورگوت را به خواب برد، برن با چاقوی آنگریست یک گوهر بیرون آورد. برای جدا کردن گوهری دیگر تیغه شکست و تکه‌ای به چهرهٔ دشمن خورد. هنگام گریز، کارخاروت دست راست حامل گوهر را بلعید. برن مقابل تینگول بازوی بی‌دستش را نشان داد. گوهر هنوز در دست او بود.",
    [
     "س۱۹"
    ]
   ],
   [
    1,
    "چه کسی گوهر را به دربار بازگرداند؟",
    "در شکار گرگ، برن خود را سپر تینگول کرد و زخم برداشت. هوآن گرگ را کشت و خود نیز جان داد. مابلونگ شکم گرگ را شکافت و گوهر را به دست بازماندهٔ برن داد. برن آن را به شاه سپرد و اندکی بعد مرد.",
    [
     "س۱۹"
    ]
   ],
   [
    1,
    "پس چطور پدر دیور شد؟",
    "پس از درخواست لوتین، هر دو به زندگی فانی بازگشتند و در تول گالن زیستند. دیور فرزند این دوره از زندگی آنان بود. برن سال‌ها بعد گردنبند حامل سیلماریل را از سپاه بازگشته از دوریات پس گرفت و به لوتین داد.",
    [
     "س۱۹",
     "س۲۲"
    ]
   ]
  ]
 },
 "l117": {
  "name": "لوتین",
  "title": "آواز لوتین از زندان درخت تا تالار ماندوس",
  "en": "Luthien",
  "other": "تینوویل تینوویِل Lúthien Tinúviel",
  "ids": [
   116,
   121,
   151,
   3,
   158
  ],
  "g": 1,
  "parts": [
   [
    0,
    "گریز از خانه",
    "لوتین دختر ملیانِ مایا و تینگولِ الف بود. وقتی ملیان آشکار کرد که برن در سیاه‌چال اسیر است، تصمیم به رفتن گرفت. پدرش برای حفاظت از او خانه‌ای بر درخت بلند هیریلورن ساخت. لوتین با هنر خود موهایش را بلند کرد، از آن‌ها پوشش و ریسمان ساخت، نگهبانان را خواباند و پایین آمد.",
    [
     "س۱۹"
    ]
   ],
   [
    0,
    "هم‌پیمانی که صاحبش را ترک کرد",
    "کلگورم و کوروفین او را در نارگوتروند نگه داشتند. هوآن، سگ شکاری کلگورم، برای نخستین بار با زبان سخن گفت و راه فرار نشانش داد. در جزیرهٔ گرگینه‌ها، هوآن سائورون را به دندان گرفت و لوتین تهدید کرد که پیکرش را از دست خواهد داد. پس از تسلیم او، لوتین با شکستن افسون دژ راه زندانیان را باز کرد.",
    [
     "س۱۹"
    ]
   ],
   [
    0,
    "دو تالار و دو آواز",
    "در هیئت موجودی بالدار به همراه برن از دروازهٔ انگباند گذشت. پیش چشم مورگوت هنر خود را عرضه کرد و خواب را بر تالار گسترد تا برن به تاج برسد. بعدها، پس از مرگ برن، خودش نیز از اندوه جان سپرد. در تالارهای ماندوس از رنج دو تبار خواند و داور مردگان به شفقت آمد.",
    [
     "س۱۹"
    ]
   ],
   [
    1,
    "آیا ماندوس به تنهایی سرنوشت انسان را عوض کرد؟",
    "ماندوس نمی‌توانست برن را برخلاف تقدیر آدمیان در جهان نگه دارد. از مانوه نظر خواست و مانوه در اندیشهٔ خود خواست ایلوواتار را جست. به لوتین امکان انتخاب میان ماندن نزد والار بدون برن و بازگشت فانی همراه او داده شد.",
    [
     "س۱۹"
    ]
   ],
   [
    2,
    "چرا انتخاب او در سرگذشت آرون تکرار می‌شود؟",
    "آرون از تبار لوتین است و آراگورن نخستین بار او را تینوویِل می‌خواند. شباهت در پذیرش جدایی از خویشان و مرگ است. لوتین با حکمی ویژه بازگشت و آرون از امکان انتخابی بهره برد که به خاندان ائارندیل رسیده بود.",
    [
     "س۱۹",
     "س۲۴",
     "پا"
    ]
   ]
  ]
 },
 "l120": {
  "name": "هورین",
  "title": "زندانی که دشمن انتخاب می‌کرد چه ببیند",
  "en": "Hurin",
  "other": "هورین تالیون Húrin Thalion مورون",
  "ids": [
   119,
   112,
   151,
   121
  ],
  "g": 1,
  "parts": [
   [
    0,
    "راز شهر پنهان",
    "هورین و برادرش هوئور در جوانی با یاری عقاب‌ها به گوندولین رسیدند. تورگون به آنان دل بست و سرانجام برخلاف رسم شهر اجازه داد با تعهد رازداری برگردند. هورین بعدها فرمانروای دورلومین شد. با مورون ازدواج کرد و پسرش تورین را در خانه‌ای پرورش داد که تا چند سال دیگر از دسترسش بیرون می‌رفت.",
    [
     "س۱۸",
     "ف۱"
    ]
   ],
   [
    0,
    "آخرین مدافعان راه",
    "در نبرد اشک‌های بی‌شمار، برادران پشت سپاه تورگون ایستادند تا راه عقب‌نشینی او باز بماند. هوئور کشته شد. هورین تا جایی جنگید که اورک‌ها با سنگینی تنشان او را گرفتند. در برابر مورگوت از گفتن جای گوندولین خودداری کرد. دشمن بر خاندانش نفرین نهاد و او را بر بلندی‌های تانگورودریم نشاند تا رنجشان را از دریچهٔ چشم او ببیند.",
    [
     "س۲۰",
     "س۲۱",
     "ف۳"
    ]
   ],
   [
    0,
    "آزادی پس از بیست‌وهشت سال",
    "پس از مرگ فرزندان، زندانبان آزادش کرد. هورین به کوهستان رفت و تورگون را به نام خواند. دیده‌بانان دشمن از فریادش به ناحیهٔ شهر پی بردند. کنار سنگ یادبود فرزندانش مورون را یافت و او همان شب در آغوشش مرد. سپس در ویرانه‌های نارگوتروند میم را کشت و ناوگلامیر را به دوریات برد.",
    [
     "س۲۲"
    ]
   ],
   [
    1,
    "چرا گردنبند را به پای تینگول انداخت؟",
    "هورین آن را به کنایه مزد نگهداری از خانواده‌اش خواند. ملیان به او یادآوری کرد که آنچه دیده زیر نفوذ مورگوت بوده است. هورین سرانجام گردنبند را از زمین برداشت و آن را به اختیار خود به شاه تقدیم کرد.",
    [
     "س۲۲"
    ]
   ],
   [
    2,
    "آیا سرنوشت نهایی او معلوم است؟",
    "در روایت منتشرشده، رفتنش از منگروت روشن است. افتادن او در دریای غربی به صورت خبری منقول می‌آید. تفاوت این دو بیان مهم است، چون راوی برای آخرین لحظهٔ هورین شاهد حاضر معرفی نمی‌کند.",
    [
     "س۲۲"
    ]
   ]
  ]
 },
 "l119": {
  "name": "تورین",
  "title": "تورامبار و نام‌هایی که از گذشته نجاتش ندادند",
  "en": "Turin",
  "other": "تورین تورامبار مورمگیل Túrin Turambar گلائرونگ نیه‌نور",
  "ids": [
   120,
   151,
   112,
   116
  ],
  "g": 1,
  "parts": [
   [
    0,
    "کودکی در تبعید",
    "پس از اسارت هورین، مورون پسرش را به دوریات فرستاد. تینگول او را چون فرزند پذیرفت و به‌لگ آموزگار و دوستش شد. سائروس دربارهٔ خانواده‌اش سخنی توهین‌آمیز گفت و روز بعد به او کمین زد. تورین بر او غلبه کرد. سائروس هنگام فرار به دره افتاد و مرد. تورین پیش از شنیدن حکم گریخت و حتی خبر بخشش شاه او را بازنگرداند.",
    [
     "س۲۱",
     "ف۵"
    ]
   ],
   [
    0,
    "شمشیر سیاه",
    "تورین به گروهی از طردشدگان پیوست. پس از خیانت میم، اورک‌ها او را بردند. به‌لگ و گویندور شبانه به اردوگاه رسیدند. تیغهٔ به‌لگ هنگام بریدن بندها پای اسیر را خراشید. تورین از خواب پرید و به خیال اینکه شکنجه‌گر بازگشته، با شمشیر خودِ دوستش او را کشت. در نارگوتروند تیغه را از نو ساختند و گورتانگ نام گرفت.",
    [
     "س۲۱"
    ]
   ],
   [
    0,
    "پلی برای اژدها",
    "با نفوذ تورین جنگ پنهانی جای خود را به نبرد آشکار داد. پل بزرگ برابر دروازهٔ نارگوتروند برای حرکت سپاه ساخته شد و هنگام حملهٔ گلائرونگ راه دشمن را هم باز کرد. اژدها با نگاهش تورین را زمین‌گیر کرد و سپس او را پی خانواده به دورلومین فرستاد. وقتی به دنبال فیندویلاس رفت، اسیران را کشته بودند.",
    [
     "س۲۱"
    ]
   ],
   [
    0,
    "نام واپسین",
    "در بره‌تیل خود را تورامبار، چیره بر سرنوشت، نامید. زنی بی‌حافظه را یافت، نینیل نامید و بعدها با او ازدواج کرد. هنگامی که از زیر شکاف شکم اژدها را شکافت، خون آن بیهوشش کرد. گلائرونگ دم مرگ حافظهٔ زن را برگرداند. او نیه‌نور، خواهر تورین، بود و خود را به رود افکند.",
    [
     "س۲۱"
    ]
   ],
   [
    1,
    "چرا خواهرش را نشناخت؟",
    "نیه‌نور پس از رفتن تورین از خانه متولد شد. آن دو پیش از بره‌تیل یکدیگر را ندیده بودند. افسون اژدها تنها کسی را که می‌توانست نام و خانوادهٔ خود را بازگو کند از همین توان محروم کرده بود.",
    [
     "ف۱",
     "ف۱۴",
     "س۲۱"
    ]
   ],
   [
    2,
    "نفرین چقدر از مسئولیت او کم می‌کند؟",
    "تورین خبر براندیر را دروغ پنداشت و او را کشت. پس از تأیید هویت خواهرش به دست مابلونگ، خود را با گورتانگ کشت. در این پایان، دروغ دشمن و تصمیم شتاب‌زدهٔ تورین کنار هم عمل می‌کنند. کتاب‌های مختلف این سهم‌ها را با عدد یا حکمی ساده از هم جدا نمی‌کنند.",
    [
     "س۲۱",
     "ف۱۸"
    ]
   ]
  ]
 },
 "l158": {
  "name": "الوینگ",
  "title": "الوینگ چگونه امید را از دهانه‌های سیریون برد؟",
  "en": "Elwing",
  "other": "الوینگ Elwing دیور",
  "ids": [
   118,
   117,
   202,
   1
  ],
  "g": 1,
  "parts": [
   [
    0,
    "دو حمله به یک خاندان",
    "الوینگ دختر دیور و نیملوت و نوهٔ برن و لوتین بود. وقتی پسران فئانور برای تصاحب سیلماریل به دوریات تاختند، پدر و مادرش کشته شدند. از سرنوشت برادران خردسالش الوُر و الورین خبر قطعی نرسید. بازماندگان، الوینگ و گوهر را به کنار دریا بردند. آنجا مردم گریخته از گوندولین نیز خانه گرفته بودند.",
    [
     "س۲۲",
     "س۲۳"
    ]
   ],
   [
    0,
    "پرنده‌ای بر عرشه",
    "الوینگ با ائارندیل ازدواج کرد و الروند و الروس به دنیا آمدند. شوهرش برای یافتن راهی به غرب در دریا بود که پسران فئانور دوباره حمله کردند. الوینگ با گوهر به آب زد. اولمو او را به هیئت پرنده‌ای سپید درآورد. خسته روی عرشهٔ وینگیلوت فرود آمد و بامداد ائارندیل همسرش را در آغوش دید.",
    [
     "س۲۴"
    ]
   ],
   [
    0,
    "سخن گفتن با خویشان",
    "در آمان، ائارندیل برای درخواست کمک به سوی والار رفت. الوینگ نزد تلری از رنج بلریاند گفت. کشتی‌سازان هنوز کشتار آلکوالونده را به یاد داشتند. به خاطر الوینگ که از خاندان خودشان بود پذیرفتند سپاه غرب را با کشتی ببرند، هرچند خود به جنگ زمینی نپیوستند.",
    [
     "س۲۴"
    ]
   ],
   [
    1,
    "پسران خردسالش چه شدند؟",
    "والدینشان از مرگ یا اسارت کودکان بیم داشتند. ماگلور که در حمله حضور داشت به آنان دل سوزاند و پرورششان داد. بعدها یکی غربت الف‌ها و دیگری زندگی فانی انسان‌ها را برگزید.",
    [
     "س۲۴"
    ]
   ],
   [
    1,
    "آیا الوینگ هم هر شب در آسمان است؟",
    "او از میان دو تبار، سرنوشت الف‌ها را برگزید و در برجی سفید کنار دریا جای گرفت. از پرندگان پرواز آموخت و گاه هنگام بازگشت ائارندیل به استقبالش می‌رفت. سفر مداوم با کشتی آسمانی سهم ائارندیل بود.",
    [
     "س۲۴"
    ]
   ]
  ]
 },
 "l118": {
  "name": "ائارندیل",
  "title": "ملوانی که ستارهٔ امید شد",
  "en": "Earendil",
  "other": "ائارندیل ارندیل Eärendil وینگیلوت آنکالاگون",
  "ids": [
   158,
   100,
   730,
   1,
   202
  ],
  "g": 1,
  "parts": [
   [
    0,
    "از کوهستان تا دریا",
    "ائارندیل فرزند تورِ انسان و ایدریل، دختر تورگون، بود. هنگام سقوط گوندولین هفت سال داشت. ماگلین قصد جانش را کرد و تور نجاتش داد. از راهی که ایدریل در خفا آماده کرده بود همراه گریختگان به جنوب رفت. پس از ناپدید شدن پدر و مادرش در غرب، رویای دریا و یافتن آن دو با امید نجات مردم بلریاند در او درآمیخت.",
    [
     "س۲۳"
    ]
   ],
   [
    0,
    "بار دیگر به غرب",
    "با یاری گیردان وینگیلوت را ساخت. در نخستین تلاش‌ها راه به جایی نبرد. با رسیدن الوینگ و سیلماریل از سرنوشت بندرگاه باخبر شد. اکنون دیگر خانه‌ای برای بازگشت نداشتند. روشنایی گوهر راه را در آب‌های ممنوعه گشود. در ساحل آمان ائارندیل تنها پیش رفت تا خطر شکستن ممنوعیت را خود به دوش بکشد.",
    [
     "س۲۴"
    ]
   ],
   [
    0,
    "درخواست دو تبار",
    "تیریون را خالی یافت چون الف‌ها برای جشن رفته بودند. در راه بازگشت ندای ائونوه را شنید. به حضور والار رفت و به نمایندگی از انسان‌ها و الف‌ها بخشایش و یاری خواست. به او و خانواده‌اش امکان انتخاب داده شد. به احترام الوینگ، با آنکه دلش به مردم پدرش نزدیک‌تر بود، سرنوشت الف‌ها را پذیرفت.",
    [
     "س۲۴"
    ]
   ],
   [
    1,
    "چه کسی آنکالاگون را کشت؟",
    "در جنگ خشم ائارندیل با کشتی خود و همراهی توروندور و پرندگان بزرگ با اژدهایان جنگید. او آنکالاگون سیاه را فرو افکند. درهم شکستن برج‌های شمال راه را برای پایان سلطهٔ مورگوت باز کرد.",
    [
     "س۲۴"
    ]
   ],
   [
    1,
    "چه ارتباطی با سم در موردور دارد؟",
    "والار کشتی را تقدیس کردند و گوهر بر پیشانی ملوان در آسمان به صورت ستاره دیده شد. نور شیشهٔ گالادریل از همان ستاره بود. سم در راه ورود به لانهٔ شلوب دریافت داستان آن گوهر و داستانی که خودش در آن قدم می‌زند هنوز به یکدیگر پیوسته‌اند.",
    [
     "س۲۴",
     "ی۲.۸",
     "د۴.۸"
    ]
   ]
  ]
 },
 "l202": {
  "name": "الروس",
  "title": "برادری که عمر انسان را برگزید",
  "en": "Elros",
  "other": "الروس تار مینیاتور Elros Tar-Minyatur",
  "ids": [
   1,
   118,
   158,
   39,
   5
  ],
  "g": 2,
  "parts": [
   [
    0,
    "دو کودک پس از حمله",
    "الروس و الروند فرزندان دوقلوی ائارندیل و الوینگ بودند. هنگامی که پدر در دریا بود فرزندان فئانور به پناهگاه سیریون حمله کردند. در روایت سیلماریلیون، ماگلور آن دو را پروراند و میانشان محبتی پدید آمد که حتی راوی در میانهٔ این خون‌ریزی آن را مایهٔ شگفتی می‌بیند.",
    [
     "س۲۴"
    ]
   ],
   [
    0,
    "دو راه از یک خانه",
    "پس از پایان دوران اول، فرزندان ائارندیل می‌توانستند به یکی از دو تبار تعلق یابند. الروس همراه آدمیان شد. اداین که در نبردهای بلریاند با الف‌ها هم‌پیمان بودند از دریا گذشتند و در جزیره‌ای میان سرزمین میانه و آمان جای گرفتند. الروس در سال ۳۲ دوران دوم به نام تار مینیاتور نخستین پادشاه نومه‌نور شد.",
    [
     "ن",
     "پا",
     "پب"
    ]
   ],
   [
    0,
    "چهار سده بر تخت",
    "الروس شهر آرمنلوس را مرکز فرمانروایی کرد. در سال ۴۴۲ دوران دوم در پانصدسالگی درگذشت. پسرش واردامیر در سالخوردگی نخواست حکومت کند و عصا را به پسر خود سپرد. با این حال نام واردامیر در فهرست رسمی شاهان پس از الروس ثبت شد. به این ترتیب شمار شاهان را نمی‌توان تنها از طول سلطنت‌ها به دست آورد.",
    [
     "ش"
    ]
   ],
   [
    1,
    "اگر انسان شد چرا پانصد سال زیست؟",
    "نومه‌نوریان از عمر بلند برخوردار شدند و سهم نخستین پادشاه از همه بیشتر بود. درازی عمر پایان آن را حذف نمی‌کرد. در آغاز، شاهان پیش از فرسودگی کامل از زندگی دست می‌کشیدند. ترس از این پایان بعدها سیاست جزیره را تغییر داد.",
    [
     "ن",
     "ش"
    ]
   ],
   [
    1,
    "چگونه دو شاخه دوباره به هم رسیدند؟",
    "از نسل الروس، شاخهٔ اربابان آندونیه به الندیل و از راه ایسیلدور به آراگورن رسید. آرون دختر الروند بود. ازدواج آن دو در آغاز پادشاهی آراگورن دو شاخهٔ بسیار دورِ فرزندان ائارندیل را دوباره پیوند داد.",
    [
     "پا",
     "ب۶.۵"
    ]
   ]
  ]
 },
 "l39": {
  "name": "فارازون",
  "title": "پادشاهی که اسیرش مشاور او شد",
  "en": "Pharazon",
  "other": "آر فارازون ار فارازون Ar-Pharazôn زرین",
  "ids": [
   3,
   5,
   4,
   202
  ],
  "g": 2,
  "parts": [
   [
    0,
    "گرفتن عصا",
    "فارازون پیش از پادشاهی در ساحل‌های سرزمین میانه جنگیده و با ثروت و هواداران بسیار به جزیره برگشته بود. پس از مرگ تار پالانتیر، حق فرمانروایی با دختر او میریل بود. در آکالابت، فارازون برخلاف خواست میریل و قانون ازدواج خویشاوندان نزدیک با او ازدواج می‌کند و عصا را به دست می‌گیرد.",
    [
     "ن",
     "ش"
    ]
   ],
   [
    0,
    "پیروزی در اومبار",
    "وقتی شنید سائورون خود را پادشاه آدمیان می‌خواند، سپاهی چنان بزرگ به اومبار آورد که پیروان دشمن از جنگ سر باز زدند. سائورون فروتنی نشان داد و در سال ۳۲۶۲ دوران دوم به صورت گروگان به نومه‌نور رفت. شاه تصور می‌کرد با حضور او در جزیره، قلمروهایش در شرق ایمن می‌مانند.",
    [
     "ن",
     "پب"
    ]
   ],
   [
    0,
    "آخرین ناوگان",
    "سائورون به مشاوری نزدیک بدل شد. در معبد ملکور انسان قربانی کردند و نیم‌لوت، درخت سپید، به آتش رفت. وقتی سالخوردگی شاه آشکار شد، مشاورش راه غلبه بر مرگ را در تصرف سرزمین غرب جلوه داد. سال ۳۳۱۹ ناوگان به آمان رسید. شاه لحظه‌ای تردید کرد، سپس پا به ساحل گذاشت. تپه‌ها بر سپاهش فروریختند و آب جزیره را پوشاند.",
    [
     "ن",
     "پب"
    ]
   ],
   [
    1,
    "آیا در غرب جاودانه می‌شد؟",
    "فرستادگان والار پیش‌تر توضیح داده بودند که ماندگاری ساکنان آمان از سرزمینی که در آن زندگی می‌کنند نمی‌آید. زندگی آدمیان در آنجا کوتاهی عمرشان را بیشتر به چشم می‌آورد. سائورون همین رابطه را در سخنش وارونه کرد.",
    [
     "ن"
    ]
   ],
   [
    1,
    "دربارهٔ پایان شاه چقدر می‌دانیم؟",
    "آکالابت از مدفون شدن او و جنگاورانش در غارهای فراموش‌شدگان تا نبرد آخر به صورت روایتی منقول یاد می‌کند. بازگشت شاه در زمان مشخص یا پیروزی او بر مرگ در این فصل گزارش نشده است.",
    [
     "ن"
    ]
   ]
  ]
 },
 "l5": {
  "name": "الندیل",
  "title": "نُه کشتی و دو پادشاهی در تبعید",
  "en": "Elendil",
  "other": "الندیل بلندبالا Elendil آماندیل",
  "ids": [
   4,
   39,
   6,
   21
  ],
  "g": 2,
  "parts": [
   [
    0,
    "کشتی‌هایی برای روز خطر",
    "الندیل پسر آماندیل، ارباب آندونیه و از تبار شاهان نومه‌نور بود. خاندانش با وجود آزار وفاداران پیوند با الف‌ها را حفظ کرد. آماندیل پیش از آنکه برای درخواست بخشایش راه غرب در پیش بگیرد به پسرش سفارش کرد کشتی آماده کند. از بازگشت یا رسیدن آن پدر خبری قطعی نرسید.",
    [
     "ن"
    ]
   ],
   [
    0,
    "آنچه از آب بیرون آمد",
    "با فرو رفتن جزیره، چهار کشتی الندیل، سه کشتی ایسیلدور و دو کشتی آناریون به سوی شرق رانده شدند. با خود سنگ‌های بینا و نهالی از تبار درخت سپید بردند. الندیل در شمال آرنور را بنیاد نهاد و در آنومیناس نشست. پسرانش در جنوب گوندور را اداره کردند. شاهی بر هر دو قلمرو با پدر بود.",
    [
     "ن",
     "ح"
    ]
   ],
   [
    0,
    "زیر کوه هلاکت",
    "پس از حمله به میناس ایتیل، الندیل و گیل‌گالاد آخرین اتحاد را تشکیل دادند. پیروزی داگورلاد به محاصرهٔ هفت‌سالهٔ باراددور انجامید. آناریون با سنگی که از برج پرتاب شد کشته شد. در رویارویی آخر الندیل افتاد و نارسیل زیر پیکرش شکست. گیل‌گالاد نیز کشته شد و سائورون از پا درآمد.",
    [
     "ح",
     "ی۲.۲"
    ]
   ],
   [
    1,
    "چرا ایسیلدور حلقه را خون‌بها دانست؟",
    "با تکهٔ نارسیل حلقه را از دست دشمن برید. در برابر پند الروند و گیردان، از مرگ پدر و برادرش یاد کرد و حلقه را حق خود گرفت. آنچه برای او یادگار فقدان خانواده بود، در چشم دو شاهد راه بازگشت دشمن را باز می‌گذاشت.",
    [
     "ی۲.۲"
    ]
   ],
   [
    1,
    "کدام یادگار به آراگورن رسید؟",
    "تکه‌های نارسیل از فاجعهٔ دشت‌های گلادن نجات یافت و در ریوندل ماند. آن را پیش از حرکت یاران حلقه از نو ساختند. آراگورن به شمشیر نام آندوریل داد و با آن به سوی قلمرو جنوبی خاندانش رفت.",
    [
     "گ",
     "ی۲.۳"
    ]
   ]
  ]
 },
 "l4": {
  "name": "ایسیلدور",
  "title": "ایسیلدور، از نجات درخت تا گم شدن حلقه",
  "en": "Isildur",
  "other": "ایزیلدور Isildur گلادن",
  "ids": [
   5,
   3,
   1,
   21
  ],
  "g": 2,
  "parts": [
   [
    0,
    "میوه‌ای پیش از آتش",
    "ایسیلدور از پدربزرگش آماندیل داستان درختان غرب را شنید. وقتی احتمال داد سائورون شاه را به بریدن نیم‌لوت وامی‌دارد، شبانه در هیئتی ناشناس به کاخ رفت. میوه‌ای از درخت گرفت و در گریز سخت زخمی شد. آماندیل میوه را کاشت و با باز شدن نخستین برگ نهال، ایسیلدور نیز از بستر برخاست.",
    [
     "ن"
    ]
   ],
   [
    0,
    "دو بار پناهنده",
    "نهال را از جزیرهٔ در حال غرق شدن آورد و در میناس ایتیل کاشت. هنگام هجوم سائورون به گوندور بار دیگر نهالی از درخت نجات داد و با خانواده نزد پدر رفت. پس از جنگ، در میناس آنور به یاد برادرش آناریون درخت سپیدی کاشت. سرگذشت درختان پادشاهی از این راه با گریزهای او پیوند خورد.",
    [
     "ح",
     "پا"
    ]
   ],
   [
    0,
    "دو سال نخست دوران سوم",
    "پس از برداشتن حلقه، در گوندور دربارهٔ گرما و نوشته‌های محوشوندهٔ آن نوشت. در راه شمال نزدیک گلادن به کمین اورک‌ها افتاد. به اوهتار فرمان داد تکه‌های نارسیل را ببرد. به اصرار پسرش الندور حلقه را پوشید و خود را به آندوین رساند. حلقه در آب از انگشتش لغزید و تیراندازان او را دیدند و کشتند.",
    [
     "ی۲.۲",
     "گ"
    ]
   ],
   [
    1,
    "آیا در پایان هنوز می‌خواست حلقه را نگه دارد؟",
    "در روایت «فاجعهٔ دشت‌های گلادن»، به پسرش می‌گوید توان مهار حلقه را ندارد و از برداشتن آن پشیمان است. قصد داشت به ریوندل برود و از الروند مشورت بگیرد. اینکه در صورت رسیدن واقعاً موفق به واگذاری حلقه می‌شد، آزموده نشد.",
    [
     "گ"
    ]
   ],
   [
    1,
    "چطور خاندان او باقی ماند؟",
    "سه پسر بزرگش در سفر کشته شدند. کوچک‌ترین پسر، والاندیل، با مادرش در ریوندل مانده بود. شاخهٔ شمال از راه او ادامه یافت. نوشتهٔ پدر هم نزدیک سه هزار سال بعد مدرکی برای شناسایی حلقه در دست گندالف شد.",
    [
     "پا",
     "ی۲.۲"
    ]
   ]
  ]
 },
 "l6": {
  "name": "گیل‌گالاد",
  "title": "آخرین شاه بزرگ نولدور و اخطار به جزیره",
  "en": "Gil-galad",
  "other": "ارینیون گیل گالاد Ereinion Gil-galad ایگلوس",
  "ids": [
   7,
   34,
   1,
   5
  ],
  "g": 2,
  "parts": [
   [
    0,
    "پادشاهی میان بازماندگان",
    "پس از سقوط گوندولین و مرگ تورگون، گیل‌گالاد در میان بازماندگان نولدور به شاهی رسید. هنگامی که بیشتر بلریاند دریا شد، قلمرو او در لیندون در غرب کوهستان آبی پابرجا ماند. در آنجا هم راه دریایی نومه‌نور اهمیت داشت و هم خبرهایی که از شرق می‌رسید.",
    [
     "س۲۳",
     "س۲۴",
     "ح"
    ]
   ],
   [
    0,
    "نامه‌ای به تار منلدور",
    "گیل‌گالاد به وسیلهٔ آلداریون، دریانورد نومه‌نوری، نامه‌ای محرمانه برای پدر او فرستاد. از دشمنی در حال قدرت گرفتن در شرق خبر داد و همکاری دریایی خواست. منلدور تا آن هنگام سفرهای طولانی پسرش را بیشتر یک گرفتاری خانوادگی می‌دید. پس از خواندن نامه تصمیم گرفت پیش از موعد جای خود را به او بدهد.",
    [
     "آ"
    ]
   ],
   [
    0,
    "دفاع در غرب",
    "گیل‌گالاد و الروند به فرستاده‌ای که آناتار نامیده می‌شد اعتماد نکردند. پس از حمله به ارگیون، الروند را به یاری فرستاد. کمک نومه‌نور ورق جنگ را برگرداند. سده‌ها بعد، در کنار الندیل، با نیزهٔ ایگلوس به نبرد آخر رفت. نوشتهٔ ایسیلدور از حرارت دست سائورون در مرگ او یاد می‌کند.",
    [
     "ح",
     "ی۲.۲"
    ]
   ],
   [
    1,
    "پدر او فینگون بود یا اورودرت؟",
    "در سیلماریلیون منتشرشده، پسر فینگون است. کریستوفر تالکین در یادداشت‌های مربوط به «شیبولت فئانور» توضیح می‌دهد که تبار او در طرح‌های پدرش تغییر کرد و در صورت متأخر به اورودرت می‌رسد. کنار هم گذاشتن هر دو به شکل دو پدر در یک شجره خطاست.",
    [
     "س۱۸",
     "ش‌ف"
    ]
   ],
   [
    1,
    "چرا نامش به شایر رسید؟",
    "در راه ودرتاپ، سم بخشی از سرود سقوط گیل‌گالاد را از حفظ خواند. بیلبو آن را به او یاد داده بود. آراگورن توضیح داد که این بخشی از ترجمهٔ بیلبو از یک سرود کهن است.",
    [
     "ی۱.۱۱"
    ]
   ]
  ]
 },
 "l34": {
  "name": "کله‌بریمبور",
  "title": "هنری که راه نفوذ آناتار را باز کرد",
  "en": "Celebrimbor",
  "other": "کلبریمبور کِلبریمبور Celebrimbor ارگیون",
  "ids": [
   3,
   0,
   6,
   1
  ],
  "g": 2,
  "parts": [
   [
    0,
    "نوه‌ای که راه پدر را ادامه نداد",
    "در روایت سیلماریلیون، کله‌بریمبور پسر کوروفین و نوهٔ فئانور بود. وقتی کوروفین و کلگورم به سبب ماجرای برن و لوتین از نارگوتروند رانده شدند، از رفتار پدر برید و ماند. در دوران دوم، میراث خانوادگی‌اش را بیش از هر چیز در صنعتگری می‌شد دید.",
    [
     "س۱۹",
     "ح"
    ]
   ],
   [
    0,
    "دروازه‌ای میان دو قوم",
    "در ارگیون، همسایگی خزد‌دوم به دوستی الف‌ها و دورف‌ها انجامید. روی دروازهٔ غربی موریا کتیبه‌ای بود که بعدها گندالف زیر نور ماه آشکار کرد. ناروی درها را ساخته و کله‌بریمبور نقش‌ها و نوشته را بر آن نشانده بود. پاسخ معمای ورود هم واژهٔ الفی «دوست» بود.",
    [
     "ی۲.۴"
    ]
   ],
   [
    0,
    "سه حلقه و یک اشتباه",
    "آهنگران ارگیون آموزش آناتار را پذیرفتند. حدود سال ۱۵۹۰ دوران دوم سه حلقهٔ بزرگ کامل شد. ده سال بعد با به دست کردن یگانه، سائورون شناخته شد. الف‌ها حلقه‌هایشان را درآوردند. در شرح مفصل‌تر، کله‌بریمبور با گالادریل مشورت کرد و حلقه‌ها را از دسترس دشمن دور ساخت.",
    [
     "ح",
     "پب",
     "ک"
    ]
   ],
   [
    1,
    "چرا سائورون پس از تصرف ارگیون او را زنده نگه داشت؟",
    "دنبال حلقه‌ها بود. در روایت «تاریخ گالادریل و کله‌بورن» او را در خانهٔ آهنگران گرفتند. زیر شکنجه جای هفت حلقه را گفت، اما جای سه حلقه را فاش نکرد. دشمن او را کشت و پیکرش را در پیشاپیش سپاه برد. سقوط ارگیون به سال ۱۶۹۷ ثبت شده است.",
    [
     "ک",
     "پب"
    ]
   ],
   [
    1,
    "اگر آناتار سه حلقه را لمس نکرد، چه خطری داشتند؟",
    "استقلال سازنده در واپسین مرحله، وابستگی هنر ساخت را برطرف نمی‌کرد. تا هنگامی که سائورون یگانه را در اختیار داشت استفاده از سه حلقه خطر افشای کارهای دارندگانشان را در پی داشت. همین پیوند علت خاموشی آن‌ها پس از نابودی یگانه نیز بود.",
    [
     "ح",
     "ی۲.۲"
    ]
   ]
  ]
 },
 "l7": {
  "name": "گیردان",
  "title": "کشتی‌سازی که هنگام رفتن دیگران ماند",
  "en": "Cirdan",
  "other": "کیردان سیردان گیردان Círdan Nówë ناریا",
  "ids": [
   118,
   6,
   2,
   1
  ],
  "g": 2,
  "parts": [
   [
    0,
    "دریایی که پشت سر گذاشته نشد",
    "در نوشته‌ای متأخر، نووه، که بعدها گیردان یا کشتی‌ساز خوانده شد، مدتی در جست‌وجوی الوه ماند. هنگامی که به ساحل رسید خویشانش را در حال دور شدن دید. می‌خواست روی آب به دنبالشان برود. پیامی از والار او را به ماندن فراخواند و در دوردست تصویر کشتی درخشانی را دید.",
    [
     "گ‌ک"
    ]
   ],
   [
    0,
    "ساحل‌های از دست رفته",
    "در بلریاند بر الف‌های ساحل و بندرهای بریتومبار و اگلاره‌ست فرمان داشت. پس از نبرد اشک‌های بی‌شمار دشمن بندرها را ویران کرد. بازماندگان به جزیرهٔ بالار و دهانه‌های سیریون رفتند. در آنجا گیردان در ساختن وینگیلوت به ائارندیل کمک کرد. سرانجام همان کشتی راهی را طی کرد که خودش در جوانی آرزو داشت.",
    [
     "س۲۰",
     "س۲۴"
    ]
   ],
   [
    0,
    "نگهبان بندرگاه‌های خاکستری",
    "با آغاز دوران دوم در خلیج لون بندرهای تازه پدید آمدند. گیردان در پایان دوران کنار گیل‌گالاد جنگید و همراه الروند از ایسیلدور خواست حلقه را از میان ببرد. در دوران سوم از راه دریا باز هم خبری رسید. فرستادگانی با هیئت پیرمرد از غرب آمدند و او به راز آنان پی برد.",
    [
     "ح",
     "ی۲.۲",
     "ا"
    ]
   ],
   [
    1,
    "چرا حلقهٔ ناریا را به گندالف داد؟",
    "دشواری و درازی راه او را پیش‌بینی کرد. خودش در بندر می‌ماند و گندالف باید در میان مردم خسته از خطر امید برمی‌انگیخت. چنین کاربردی با حلقهٔ آتش سازگار بود. واگذاری پنهانی ماند و هنگام عزیمت گندالف حلقه آشکار شد.",
    [
     "ح",
     "ا",
     "ب۶.۹"
    ]
   ],
   [
    1,
    "آیا در کشتی فرودو رفت؟",
    "در پایان بازگشت شاه، گیردان برای پذیرایی از مسافران به اسکله می‌آید. در گزارش پایان دوران سوم از ماندنش تا حرکت آخرین کشتی به صورت یک نقل سخن می‌رود. تاریخ دقیق سفر نهایی او در این صحنه داده نمی‌شود.",
    [
     "ح",
     "ب۶.۹"
    ]
   ]
  ]
 },
 "l0": {
  "name": "گالادریل",
  "title": "گالادریل و لحظه‌ای که تاج را نپذیرفت",
  "en": "Galadriel",
  "other": "گالادرئیل آرتانیس نروِن Galadriel نِنیا",
  "ids": [
   121,
   34,
   1,
   10,
   23
  ],
  "g": 2,
  "parts": [
   [
    0,
    "آرزوی قلمرویی از آن خود",
    "در روایت سیلماریلیون، دختر فینارفین در برابر سخنان فئانور سوگند نخورد. با این حال مشتاق دیدن سرزمین‌های وسیع و فرمانروایی به انتخاب خویش بود. از یخ‌های شمال گذشت و به دوریات رسید. در آنجا به کله‌بورن دل بست و از ملیان آموخت. در گفت‌وگو با استادش از گفتن همهٔ گذشتهٔ نولدور پرهیز کرد.",
    [
     "س۹",
     "س۱۵"
    ]
   ],
   [
    0,
    "نگهداری از آنچه می‌گذرد",
    "در دوران دوم، یکی از سه حلقه به او سپرده شد. ننیا با سنگ سفیدش در لورین به کار حفظ زیبایی و مقابله با فرسودگی آمد. در دوران سوم پس از ناپدید شدن آمروت، در یکی از روایت‌ها، گالادریل و کله‌بورن سرپرستی مردم جنگل را پذیرفتند و عنوان شاه و ملکه نگرفتند.",
    [
     "ک",
     "ح",
     "ی۲.۷"
    ]
   ],
   [
    0,
    "پیشنهاد کنار آینه",
    "فرودو در لورین دید که گالادریل از چشم جویندهٔ دشمن آگاه است. یگانه را به او پیشنهاد کرد. لحظه‌ای خود را در هیئت ملکه‌ای زیبا و هراس‌انگیز تصور کرد که همگان باید دوستش بدارند. سپس دستش را پایین آورد و پذیرفت از قدرتش کاسته شود و به غرب برود. به فرودو شیشهٔ نور و به سم خاک باغ و بذری داد.",
    [
     "ی۲.۷",
     "ی۲.۸"
    ]
   ],
   [
    0,
    "پس از سقوط باراددور",
    "لورین سه حمله را پشت سر گذاشت. پس از نابودی حلقه، کله‌بورن از آندوین گذشت و گالادریل دیوارهای دول گولدور را فرو ریخت. سال ۳۰۲۱ با الروند و گندالف سوار کشتی شد. آنچه سم از باغ او برده بود در شایرِ آسیب‌دیده جان گرفت.",
    [
     "پب",
     "ب۶.۹"
    ]
   ],
   [
    1,
    "چرا از موفقیت فرودو زیان می‌دید؟",
    "اگر سائورون پیروز می‌شد لورین زیر فرمان او می‌رفت. اگر یگانه نابود می‌شد نیروی نگهدارندهٔ ننیا هم پایان می‌یافت. گالادریل با آگاهی از احتمال محو شدن آنچه دوست داشت به فرودو کمک کرد.",
    [
     "ی۲.۷"
    ]
   ],
   [
    2,
    "آیا همهٔ دست‌نوشته‌ها یک سرگذشت دارند؟",
    "خیر. یکی از آخرین طرح‌ها آشنایی او و کله‌بورن را به آمان می‌برد و برای حرکتشان به شرق کشتی مستقلی در نظر می‌گیرد. آغاز روایت اینجا بر سیلماریلیون منتشرشده تکیه دارد. نمی‌توان هم‌زمان هر دو مسیر را سفر قطعی او دانست.",
    [
     "ک"
    ]
   ]
  ]
 },
 "l1": {
  "name": "الروند",
  "title": "الروند چگونه خانه‌ای برای وارثان غرب ساخت؟",
  "en": "Elrond",
  "other": "ال‌روند نیم‌الف Elrond Peredhel ایملادریس",
  "ids": [
   202,
   118,
   158,
   6,
   22,
   21
  ],
  "g": 2,
  "parts": [
   [
    0,
    "برادری در دو سوی مرگ",
    "الروند پس از یورش به سیریون با برادرش در پناه ماگلور رشد کرد. الروس سرنوشت انسان را پذیرفت و به نخستین شاه نومه‌نور بدل شد. الروند زندگی الف‌ها را برگزید. همین انتخاب به او فرصت داد شاهد برآمدن و سقوط پادشاهی برادر و رسیدن بازماندگانش به ساحل‌های شرق باشد.",
    [
     "س۲۴",
     "ن"
    ]
   ],
   [
    0,
    "پناهگاهی در دل عقب‌نشینی",
    "در دوران دوم برای یاری ارگیون اعزام شد. دیر رسید و با بازماندگان در دره‌ای پناه گرفت. سال ۱۶۹۷ ایملادریس یا ریوندل پدید آمد. بعدها پرچم‌دار گیل‌گالاد در آخرین اتحاد بود، سرنگونی سائورون را دید و شاهد تصمیم ایسیلدور شد. ویلیا، حلقهٔ هوا، به او رسید.",
    [
     "ک",
     "پب",
     "ی۲.۲",
     "ح"
    ]
   ],
   [
    0,
    "پدر و پرورش‌دهنده",
    "در سال ۱۰۹ دوران سوم با کله‌بریان دختر گالادریل ازدواج کرد. الادان، الروهیر و آرون فرزندان آنان بودند. پسرانش مادر را از اسارت اورک‌ها رهاندند. الروند زخم‌های او را درمان کرد، اما شادی‌اش بازنگشت و به غرب رفت. سده‌ها بعد الروند آراگورن خردسال را با نام استل در خانه پرورد.",
    [
     "پب",
     "پا"
    ]
   ],
   [
    1,
    "آیا شورا را از پیش برای انتخاب فرودو ترتیب داده بود؟",
    "نمایندگان به دلایل مختلف به ریوندل آمده بودند. لگولاس خبر گریز گالوم را داشت، بورومیر در پی تعبیر خواب بود و دورف‌ها از پیشنهادهای دشمن می‌گفتند. پس از بررسی راه‌ها، خود فرودو داوطلب شد. الروند پذیرفت که چنین باری را نمی‌توان بر کسی تحمیل کرد.",
    [
     "ی۲.۲"
    ]
   ],
   [
    1,
    "چرا ازدواج آرون برای او جدایی همیشگی بود؟",
    "هنگام رفتن الروند، فرزندانش باید دربارهٔ همراهی با او و سرنوشت خود تصمیم می‌گرفتند. آرون زندگی فانی را با آراگورن برگزید. پدر و دختر در کوهپایه‌های ادوراس وداع کردند و الروند در پایان دوران سوم بندرگاه را ترک کرد.",
    [
     "پا",
     "ب۶.۶",
     "ب۶.۹"
    ]
   ]
  ]
 },
 "l22": {
  "name": "آرون",
  "title": "آرون و بهای انتخابی که در لورین کرد",
  "en": "Arwen",
  "other": "آروِن آرون اوندومیل Arwen Undómiel",
  "ids": [
   1,
   21,
   117,
   0,
   10
  ],
  "g": 2,
  "parts": [
   [
    0,
    "نامی از یک ترانه",
    "آرون دختر الروند و کله‌بریان بود. مدتی طولانی در لورین نزد خویشان مادر به سر برد. وقتی به ریوندل بازگشت، آراگورن بیست‌ساله که تازه از اصل‌ونسبش آگاه شده بود، او را در میان درختان دید. مشغول خواندن ترانهٔ برن و لوتین بود و او را تینوویِل صدا زد. آرون از بسیاری نسل‌های خاندان او خاطره داشت.",
    [
     "پا"
    ]
   ],
   [
    0,
    "پیمان بر فراز کرین آمروت",
    "بیست‌ونه سال گذشت. آراگورن پس از سفرها و جنگ‌های بسیار به لورین رسید. در آنجا در شامگاه نیمهٔ تابستان سال ۲۹۸۰ با آرون پیمان بست و حلقهٔ باراهیر را به او داد. الروند گفت تنها وقتی آراگورن پادشاه هر دو قلمرو شود به این ازدواج رضایت می‌دهد.",
    [
     "پا",
     "پب"
    ]
   ],
   [
    0,
    "نشانی که از جنوب رسید",
    "آرون در ریوندل درفشی برای آراگورن دوخت. هالباراد آن را به روهان رساند. در نبرد پله‌نور وقتی کشتی‌های سیاه رسیدند، بر بلندترین دکل نشان درخت سپید و هفت ستاره و تاج آشکار شد. در میانهٔ تابستان پس از پیروزی، آرون به میناس تیریت آمد و با آراگورن ازدواج کرد.",
    [
     "ب۵.۲",
     "ب۵.۶",
     "ب۶.۵"
    ]
   ],
   [
    1,
    "آیا جای خود در کشتی را به فرودو بخشید؟",
    "آرون به فرودو پیشنهاد کرد اگر زخم‌هایش آزارش داد به جای او به غرب برود. در نامهٔ ۲۴۶ تالکین توضیح می‌دهد موضوع انتقال یک بلیت شخصی نبود. آرون به سود فرودو میانجی شد و برای پذیرش او اجازه لازم بود.",
    [
     "ب۶.۶",
     "ن۲۴۶"
    ]
   ],
   [
    1,
    "پس از درگذشت آراگورن چه شد؟",
    "تا آن هنگام رنج مرگ انسان‌ها برایش به این نزدیکی نبود. پس از وداع با الداریون و دخترانش به لورین خالی بازگشت. زمستان را تنها گذراند و بر همان تپهٔ کرین آمروت، جایی که روزی انتخابش را اعلام کرده بود، درگذشت.",
    [
     "پا"
    ]
   ]
  ]
 },
 "l16": {
  "name": "تورین سپربلوط",
  "title": "تورین از شاخهٔ بلوط تا بستر آخر",
  "en": "Thorin Oakenshield",
  "other": "تورین سپر بلوط Thorin Oakenshield اره‌بور",
  "ids": [
   18,
   9,
   2,
   23
  ],
  "g": 3,
  "parts": [
   [
    0,
    "شاهزادهٔ آواره",
    "وقتی اسماگ بر اره‌بور فرود آمد، تورین از کوه گریخت. در سال‌های آوارگی برای گذران زندگی آهنگری کرد. در نبرد آزانولبیزار جلوی دروازهٔ موریا، سپرش شکست و شاخه‌ای از بلوط را به جای آن گرفت. پدربزرگش ترور پیش‌تر کشته شده بود و با ناپدید شدن پدرش تراین، رهبری بازماندگان خاندان دورین به او رسید.",
    [
     "پا"
    ]
   ],
   [
    0,
    "دیدار در بری",
    "سال ۲۹۴۱ دوران سوم، گندالف را در حوالی بری دید. تورین نگران انتقام و بازپس‌گیری خانه بود. گندالف از آن می‌ترسید که سائورون از اژدها در شمال بهره ببرد. به‌جای لشکر، گروه کوچکی راه افتاد. تورین با اکراه بیلبو را به عنوان دزد پذیرفت. نقشه و کلیدِ باقی‌مانده از پدرش راهی جز دروازهٔ اصلی نشان می‌دادند.",
    [
     "ق",
     "ه۱"
    ]
   ],
   [
    0,
    "محاصره در خانه",
    "پس از مرگ اسماگ، بارد برای مردم بی‌خانهٔ دریاچه سهمی خواست. تورین پشت دیوار ماند و از داین کمک خواست. وقتی فهمید بیلبو آرکن‌استون را به طرف مقابل داده، نزدیک بود او را از دیوار بیندازد. ورود اورک‌ها دشمنان دیروز را هم‌پیمان کرد. تورین از کوه بیرون زد و در نبرد سخت زخمی شد.",
    [
     "ه۱۵",
     "ه۱۶",
     "ه۱۷"
    ]
   ],
   [
    1,
    "آیا پیش از مرگ آشتی کردند؟",
    "بیلبو پس از به هوش آمدن به چادر برده شد. تورین در واپسین گفت‌وگو ارزش شادی و دوستی را بالاتر از اندوختن زر دانست و سخنان تندش را پس گرفت. او را با آرکن‌استون بر سینه به خاک سپردند و شاه الف‌ها اورکریست را بر آرامگاهش گذاشت.",
    [
     "ه۱۸"
    ]
   ],
   [
    1,
    "چرا داین پادشاه شد؟",
    "فیلی و کیلی، خواهرزادگان تورین، هنگام دفاع از او کشته شدند. داین از شاخهٔ دیگری از خاندان دورین بود و با نیروهای تپه‌های آهن به امداد آمده بود. پس از نبرد او بر کوه فرمان راند و به تعهدات مالی در برابر بارد عمل کرد.",
    [
     "ه۱۸",
     "پا"
    ]
   ]
  ]
 },
 "l18": {
  "name": "اسماگ",
  "title": "اژدهایی که خودش نقطه‌ضعفش را نشان داد",
  "en": "Smaug",
  "other": "اسماوگ Smaug بارد دریاچه",
  "ids": [
   16,
   9,
   2,
   13
  ],
  "g": 3,
  "parts": [
   [
    0,
    "دودی از شمال",
    "ثروت اره‌بور و آوازهٔ هنر دورف‌ها خبر از گنجی عظیم می‌داد. در سال ۲۷۷۰ دوران سوم اسماگ در روز روشن به کوه تاخت. جنگاورانی را که بیرون آمدند کشت، از دروازه وارد شد و شهر دیل را ویران کرد. بازماندگان به اطراف گریختند و او نزدیک دو سده بر بستر طلا خوابید.",
    [
     "ه۱",
     "پا",
     "پب"
    ]
   ],
   [
    0,
    "جای یک جام خالی",
    "نخستین بار که بیلبو از راه پنهان پایین رفت، جامی دودسته برداشت. اسماگ به محض بیداری کمبود همان جام را در تودهٔ زر حس کرد. هنگام دیدار دوم بیلبو ناپیدا بود، ولی نفس و بوی او پنهان نمی‌ماند. اژدها با پرسیدن از شیوهٔ انتقال سهم گنج، اعتماد هابیت به همراهانش را سست کرد.",
    [
     "ه۱۲"
    ]
   ],
   [
    0,
    "زرهی از سنگ‌های قیمتی",
    "اسماگ برای فخرفروشی شکمش را نشان داد. خوابیدن روی گنج، زیر بدنش را با سنگ‌های سخت پوشانده بود. بیلبو روی سینهٔ چپ جای کوچکی بی‌پوشش دید. بیرون تونل دیده‌اش را برای همراهان تعریف کرد و توکای پیری که نزدیکشان بود شنید. اسماگ پس از ویران کردن ورودی پنهان، به سوی شهر دریاچه پرواز کرد.",
    [
     "ه۱۲"
    ]
   ],
   [
    1,
    "بارد چطور از آن نقطه خبر داشت؟",
    "توکا پیام را کنار گوش او رساند. بارد از تبار گیریون، فرمانروای دیل، زبان آن پرنده را می‌فهمید. تنها تیر سیاهش مانده بود. وقتی اژدها چرخید و جای خالی نمایان شد، از همان نقطه او را زد. تن اسماگ روی شهر فروافتاد.",
    [
     "ه۱۴"
    ]
   ],
   [
    2,
    "آیا اسماگ به دستور سائورون حمله کرده بود؟",
    "گندالف بعدها خطر استفادهٔ احتمالی دشمن از اژدها را توضیح می‌دهد. در داستان تصرف اره‌بور انگیزهٔ گنج به‌روشنی مطرح است. نگرانی از همکاری آینده سندی بر صدور فرمان حمله در گذشته نیست.",
    [
     "ق",
     "پا",
     "ه۱"
    ]
   ]
  ]
 },
 "l9": {
  "name": "بیلبو",
  "title": "بیلبو چه چیزی را از کوه برگرداند؟",
  "en": "Bilbo Baggins",
  "other": "بیلبو بگینز Bilbo Baggins نیش",
  "ids": [
   16,
   13,
   2,
   10
  ],
  "g": 3,
  "parts": [
   [
    0,
    "از قرارداد تا گم شدن",
    "بیلبو در بگ‌اند به زندگی مرتبش خو داشت. یک مهمانی پیش‌بینی‌نشده او را به سفر سیزده دورف کشاند. از گنج ترول‌ها تیغه‌ای به دست آورد که بعدها پس از کشتن عنکبوتی در سیاه‌بیشه، نیش نامید. پیش از آن، در تونل‌های کوهستان مه‌آلود از گروه جدا شد و چیزی سرد و گرد زیر دستش آمد.",
    [
     "ه۱",
     "ه۲",
     "ه۵",
     "ه۸"
    ]
   ],
   [
    0,
    "بازی کنار آب",
    "پیش از آنکه صاحب حلقه را ببیند آن را در جیب گذاشته بود. گالوم کنار دریاچه در بازی چیستان به او قول نشان دادن راه خروج داد. پرسش آخر بیلبو دربارهٔ محتوای جیبش اتفاقی بود. گالوم جواب را وقتی فهمید که به سراغ گنج خودش رفت. بیلبو در گریز دریافت حلقه او را ناپدید می‌کند. فرصت کشتن گالوم را داشت، اما از روی ترحم از بالای سرش پرید.",
    [
     "ه۵"
    ]
   ],
   [
    0,
    "دزدی برای رسیدن به صلح",
    "در اره‌بور، میان گنج، آرکن‌استون را پیدا کرد. وقتی دید رسیدن داین احتمال جنگ را بیشتر می‌کند، شبانه از دیوار پایین رفت و گوهر را به بارد و شاه الف‌ها داد تا امکان مذاکره پدید آید. با آگاهی از خشم تورین بازگشت. سهم نهایی‌اش از سفر فقط دو صندوق کوچک زر و سیم بود.",
    [
     "ه۱۳",
     "ه۱۶",
     "ه۱۸"
    ]
   ],
   [
    1,
    "چرا دو روایت از یافتن حلقه وجود دارد؟",
    "در چاپ نخست هابیت، گالوم حلقه را به صورت جایزه پیشنهاد می‌کرد. فصل پنجم بعداً بازنویسی شد. پیش‌درآمد روایی ارباب حلقه‌ها نسخهٔ قدیمی را به صورت داستانی که بیلبو برای موجه جلوه دادن مالکیتش گفته بود در تاریخ کتاب سرخ جای می‌دهد.",
    [
     "ه۵",
     "پیش"
    ]
   ],
   [
    1,
    "آیا بیلبو حلقه را به میل خود واگذاشت؟",
    "در صدویازدهمین سالگرد تولدش تصمیم به رفتن داشت. با کمک و پافشاری گندالف پاکت را رها کرد و بدون حلقه راه افتاد. در ریوندل زره میتریل و نیش را هم به فرودو سپرد. در سال ۳۰۲۱ هر دو با هم به غرب رفتند.",
    [
     "ی۱.۱",
     "ی۲.۳",
     "ب۶.۹"
    ]
   ]
  ]
 },
 "l13": {
  "name": "گالوم",
  "title": "یک دست لرزان بر زانوی فرودو",
  "en": "Gollum Smeagol",
  "other": "اسمیگول سمیگل Sméagol Gollum دئاگول",
  "ids": [
   9,
   10,
   24,
   2
  ],
  "g": 3,
  "parts": [
   [
    0,
    "هدیه‌ای که گرفته شد",
    "نزدیک گلادن، دئاگول هنگام ماهیگیری به آب افتاد و حلقه را از کف رود برداشت. اسمیگول به بهانهٔ روز تولدش آن را خواست و با مخالفت دوستش او را خفه کرد. از نامرئی شدن برای کشف راز دیگران بهره گرفت. خانواده طردش کردند و او سرانجام به زیر کوه پناه برد. صدای گلویش نام تازه‌ای به او داد.",
    [
     "ی۱.۲"
    ]
   ],
   [
    0,
    "بازگشت به روشنایی",
    "پس از گم شدن حلقه و دیدار با بیلبو، برای یافتن آن از کوه بیرون آمد. در موردور زیر شکنجه نام بگینز و شایر را فاش کرد. آراگورن بعدها او را گرفت و به قلمرو تراندویل برد. با حمله به نگهبانان گریخت و در موریا دوباره رد حلقه را یافت.",
    [
     "ی۱.۲",
     "ی۲.۲",
     "ی۲.۹"
    ]
   ],
   [
    0,
    "راه بلدِ مرداب‌ها",
    "فرودو در امین مویل از کشتنش خودداری کرد. او به گرانبها سوگند خورد که به صاحب آن خدمت کند، دو هابیت را از مرداب‌ها گذراند و کنار دروازهٔ سیاه راه دیگری پیشنهاد داد. در کنار آبگیر ممنوع، دخالت فرودو جانش را نجات داد، اما به دام افتادن به دست افراد فارامیر را خیانت دید.",
    [
     "د۴.۱",
     "د۴.۲",
     "د۴.۳",
     "د۴.۶"
    ]
   ],
   [
    1,
    "چه لحظه‌ای امکان بازگشت داشت؟",
    "در پلکان کیریت اونگول، پس از دیدار با شلوب، فرودو را خفته یافت و آرام زانویش را لمس کرد. سم بیدار شد و او را به دزدکی گشتن متهم کرد. تالکین در نامهٔ ۲۴۶ این صحنه را فرصتی برای توبه می‌خواند که از دست رفت. سم از اتفاق درونی آن لحظه خبر نداشت.",
    [
     "د۴.۸",
     "ن۲۴۶"
    ]
   ],
   [
    2,
    "آیا برای نجات جهان خود را قربانی کرد؟",
    "در روایت چاپ‌شده انگشت فرودو را گاز گرفت، از پس گرفتن حلقه به وجد آمد، قدمی بی‌احتیاط برداشت و فرو افتاد. در نامه، تالکین پایان دیگری را برای گالومی که شاید توبه می‌کرد تصور می‌کند. این امکان فرضی را نباید جای پایان کتاب گذاشت.",
    [
     "ب۶.۳",
     "ن۲۴۶"
    ]
   ]
  ]
 },
 "l10": {
  "name": "فرودو",
  "title": "فرودو و باری که در آخرین قدم تاب نیاورد",
  "en": "Frodo Baggins",
  "other": "فرودو بگینز Frodo Baggins حامل حلقه",
  "ids": [
   9,
   24,
   13,
   2,
   22
  ],
  "g": 3,
  "parts": [
   [
    0,
    "هفده سال در شایر",
    "فرودو در کودکی پدر و مادرش را در حادثه‌ای در رود برندی‌واین از دست داد. بیلبو او را به بگ‌اند آورد و وارث خود کرد. در سال ۳۰۰۱ دوران سوم، روزی که به سی‌وسه‌سالگی رسید، حلقه را به ارث برد. هفده سال تا خروجش از شایر گذشت. در این فاصله گندالف دربارهٔ شیئی که بیلبو به یادگار گذاشته بود تحقیق می‌کرد.",
    [
     "ی۱.۱",
     "ی۱.۲",
     "پب"
    ]
   ],
   [
    0,
    "زخمی که باقی ماند",
    "در ودرتاپ، شاه جادوپیشه با تیغهٔ مورگول به شانه‌اش زد. در ریوندل الروند ترکش را بیرون آورد. فرودو که برای رساندن حلقه تا آنجا آمده بود، پس از شنیدن گفت‌وگوهای شورا داوطلب شد راه را تا موردور ادامه دهد. در آمون هن، پس از تلاش بورومیر برای گرفتن حلقه، خواست تنها برود. سم به آب زد و فرودو برای نجاتش برگشت.",
    [
     "ی۱.۱۱",
     "ی۲.۱",
     "ی۲.۲",
     "ی۲.۱۰"
    ]
   ],
   [
    0,
    "راهی با سه مسافر",
    "وقتی گالوم را گرفتند، فرودو در او موجودی می‌دید که مدت‌ها همین بار را برده است. از او راهنمایی خواست و در آبگیر ممنوع هم جانش را نجات داد. پس از نیش شلوب و اسارت در برج، سم او را یافت. حتی لحظهٔ پس گرفتن حلقه از سم برای فرودو با بدگمانی همراه شد و بلافاصله از حرفش پشیمان شد.",
    [
     "د۴.۱",
     "د۴.۶",
     "د۴.۹",
     "ب۶.۱"
    ]
   ],
   [
    0,
    "در شکاف هلاکت",
    "روز ۲۵ مارس ۳۰۱۹، فرودو کنار آتش اعلام کرد حلقه را برای خود می‌خواهد. گالوم که پیش‌تر جان به در برده بود به او حمله کرد. با سقوط گالوم و حلقه، فرودو انگشتی را از دست داد و از سلطهٔ حلقه آزاد شد. در دامنهٔ کوه، برای سم از نقشی گفت که گالوم با وجود همهٔ رنج‌ها در پایان سفر داشت.",
    [
     "ب۶.۳",
     "پب"
    ]
   ],
   [
    1,
    "آیا مأموریتش از نظر تالکین شکست بود؟",
    "در نامهٔ ۲۴۶، تالکین میان انجام ندادن عمل نهایی و تقصیر اخلاقی فرق می‌گذارد. برای داوری باید فرسودگی، گرسنگی، زخم و بیشترین فشار حلقه در محل ساختش را در نظر گرفت. انتخاب‌های پیشین فرودو، به‌خصوص رحم به گالوم، امکان رسیدن به نتیجه را فراهم کرده بودند.",
    [
     "ن۲۴۶"
    ]
   ],
   [
    1,
    "چرا در شایری که نجات داده بود نماند؟",
    "درد شانه و یاد هراس‌ها در سالگرد زخم‌ها بازمی‌گشت. فرودو نوشته‌هایش را به سم سپرد و در سپتامبر ۳۰۲۱ به سوی غرب رفت. تالکین این سفر را فرصتی برای آسودگی و درمان پیش از مرگ توضیح می‌دهد. رفتن به غرب او را به الفی نامیرا بدل نکرد.",
    [
     "ب۶.۹",
     "ن۲۴۶"
    ]
   ]
  ]
 },
 "l24": {
  "name": "سم",
  "title": "باغبانی که حلقه را پس داد",
  "en": "Samwise Gamgee",
  "other": "سام سم‌وایز Samwise Gamgee ساموایز",
  "ids": [
   10,
   13,
   0,
   9
  ],
  "g": 3,
  "parts": [
   [
    0,
    "پشت پنجرهٔ بگ‌اند",
    "سم پسر باغبان بگ‌اند بود. بیلبو خواندن و نوشتن به او آموخته و با قصهٔ الف‌ها مجذوبش کرده بود. گندالف هنگام گفت‌وگوی محرمانه با فرودو او را زیر پنجره پیدا کرد. مأموریت همراهی فرودو برایش هم فرصت دیدن الف‌ها بود و هم قولی که بعدها کنار آندوین به یاد آورد. با آنکه شنا بلد نبود دنبال قایق رفت.",
    [
     "ی۱.۲",
     "ی۲.۱۰"
    ]
   ],
   [
    0,
    "وقتی تصمیم تنها به او رسید",
    "سم پس از حملهٔ شلوب با نیش و شیشهٔ نور از فرودو دفاع کرد. تن بی‌حرکت دوستش را دید و به تصور مرگ او حلقه را برداشت تا راه را ادامه دهد. صدای اورک‌ها را با حلقه بر انگشت شنید و فهمید زهر شلوب قربانی را زنده نگه می‌دارد. مسیرش را برگرداند و به برج رفت.",
    [
     "د۴.۱۰"
    ]
   ],
   [
    0,
    "از برج تا دامنهٔ کوه",
    "حلقه تصویر سم را به صورت قهرمانی با سپاه بسیار و باغ‌هایی به گستردگی یک قلمرو پیش چشمش گذاشت. عقل باغبان به او می‌گفت باغی به اندازهٔ دست‌های خودش کافی است. فرودو را پیدا کرد و حلقه را پس داد. در شیب آخر، وقتی فرودو دیگر توان بالا رفتن نداشت، او را با حلقه و همهٔ بارش بر پشت گرفت.",
    [
     "ب۶.۱",
     "ب۶.۳"
    ]
   ],
   [
    1,
    "کدام هدیهٔ گالادریل در شایر به کار آمد؟",
    "جعبه‌ای کوچک از خاک باغ لورین و یک بذر. سم خاک را در جای درختان بریده بخش کرد و بذر را در میدان مهمانی کاشت. مالورنی با برگ‌های طلایی رویید. شکوفایی شایر در سال بعد با آن هدیه و کار باغبانان پیوند خورد.",
    [
     "ی۲.۸",
     "ب۶.۹"
    ]
   ],
   [
    1,
    "آیا دوباره به دنبال فرودو رفت؟",
    "با رُزی کاتن خانواده تشکیل داد و هفت دوره شهردار شد. طبق سنت خاندانش، پس از مرگ رزی در سال ۱۴۸۲ گاه‌شماری شایر، کتاب سرخ را به الانور سپرد و به بندرگاه رفت. عبورش از دریا در جایگاه آخرین حامل حلقه در همین سنت نقل می‌شود.",
    [
     "ب۶.۹",
     "پب"
    ]
   ]
  ]
 },
 "l25": {
  "name": "مری",
  "title": "تیغه‌ای که راه ضربهٔ ائوین را گشود",
  "en": "Meriadoc Brandybuck",
  "other": "مری مریادوک Merry Brandybuck درن‌هلم",
  "ids": [
   26,
   30,
   29,
   10
  ],
  "g": 3,
  "parts": [
   [
    0,
    "رازدار شایر",
    "مریادوک برندی‌باک به‌تصادف ناپدید شدن بیلبو را دیده بود. پیش از خروج فرودو، با کمک سم از نقشهٔ دوستش باخبر شد. در کریک‌هالو، وقتی فرودو برای خداحافظی آماده می‌شد، مری آشکار کرد که همراهان از پیش برای رفتن تدارک دیده‌اند. در بلندی‌های گورپشته به دام افتاد و پس از نجات، تیغه‌ای کهن از تام بامبادیل گرفت.",
    [
     "ی۱.۵",
     "ی۱.۸"
    ]
   ],
   [
    0,
    "از اسارت تا خدمت",
    "در پارت گالن به اسارت اورک‌ها افتاد. هنگام یورش سواران روهان همراه پیپین گریخت. داستانشان را برای درخت‌ریش تعریف کردند و همراه انت‌ها تا آیزنگارد رفتند. پس از جدا شدن پیپین، در کنار تئودن ماند. شاه خاطرهٔ پسر از دست رفته‌اش را با او در میان گذاشت و مری شمشیرش را به خدمت او سپرد.",
    [
     "د۳.۳",
     "د۳.۴",
     "د۳.۹",
     "ب۵.۲"
    ]
   ],
   [
    0,
    "سوار پنهانی",
    "شاه نمی‌خواست هابیت را در تاخت طولانی به گوندور به خطر اندازد. سواری به نام درن‌هلم او را پنهانی برد. وقتی اسب شاه به زمین افتاد، مری دریافت آن سوار ائوین است. از پشت به شاه جادوپیشه نزدیک شد و تیغه را پشت زانویش فرو برد. پس از نبرد دستش بی‌جان شد و آراگورن به درمانش پرداخت.",
    [
     "ب۵.۳",
     "ب۵.۶",
     "ب۵.۸"
    ]
   ],
   [
    1,
    "چه چیز شمشیرش ویژه بود؟",
    "در قلمرو شمال، در روزگار جنگ با آنگمار ساخته شده بود. راوی اثر تیغه را شکستن افسونی می‌داند که اندام نامرئی دشمن را به اراده‌اش پیوند می‌داد. ضربهٔ مری و ضربهٔ نهایی ائوین دو بخش پیوستهٔ این رویارویی‌اند.",
    [
     "ب۵.۶"
    ]
   ],
   [
    1,
    "تجربهٔ جنگ در خانه به چه کار آمد؟",
    "با شیپور روهان مردم را گرد آورد و در بای‌واتر برای مقابله با مردان مسلح آرایش داد. بعدها ارباب باک‌لند و پژوهشگر سنت‌ها و واژه‌های قدیمی شد. رساله‌ای دربارهٔ گیاه‌شناسی شایر و پیشینهٔ علف چپق به او نسبت داده می‌شود.",
    [
     "ب۶.۸",
     "پیش",
     "پب"
    ]
   ]
  ]
 },
 "l26": {
  "name": "پیپین",
  "title": "پیپین و سه تصمیمی که مسیرش را عوض کرد",
  "en": "Peregrin Took",
  "other": "پره‌گرین توک Pippin Took پالانتیر",
  "ids": [
   25,
   27,
   32,
   28
  ],
  "g": 3,
  "parts": [
   [
    0,
    "ردی در چمنزار",
    "پیپین جوان‌ترین عضو یاران حلقه بود. الروند ترجیح می‌داد کسی از هابیت‌ها برای هشدار به شایر برگردد، اما پیپین اصرار داشت با دوستانش برود. پس از مرگ بورومیر، اسیر اورک‌ها شد. مدتی از صف بیرون دوید و سنجاق الفی ردایش را در علف‌ها انداخت. آراگورن آن نشانه را یافت و فهمید دست‌کم یکی از هابیت‌ها زنده و هوشیار بوده است.",
    [
     "ی۲.۳",
     "د۳.۲",
     "د۳.۳"
    ]
   ],
   [
    0,
    "نگاه در سنگ",
    "گوی سیاهی را که گریما از برج اورتانک پایین انداخت او برداشت. شب آن را از کنار گندالف ربود و در آن نگریست. در تماس با سائورون از هویت هابیتی خود پرده برداشت، اما فرصت نشد از فرودو سخنی بگوید. گندالف او را با شادوفکس از همراهان جدا کرد و به سوی میناس تیریت برد.",
    [
     "د۳.۱۰",
     "د۳.۱۱"
    ]
   ],
   [
    0,
    "سوگند به پدر بورومیر",
    "در برابر دنتور، به یاد جان‌فشانی بورومیر، خدمت خود را پیشنهاد داد. در لباس نگهبان ارگ با برگوند و پسرش برگیل آشنا شد. هنگامی که دنتور دستور آماده کردن هیزم برای خود و فارامیر را داد، پیپین نخست برگوند را باخبر کرد و بعد به جست‌وجوی گندالف رفت.",
    [
     "ب۵.۱",
     "ب۵.۴",
     "ب۵.۷"
    ]
   ],
   [
    1,
    "چرا دیدن او در سنگ به نفع یاران تمام شد؟",
    "سائورون گمان کرد هابیت اسیر سارومان است. همین سوءبرداشت فرصت کوتاهی به یاران داد. گندالف با دانستن خطر سنگ توانست آن را به وارث اصلی‌اش بسپارد. خود پیپین هنگام برداشتن گوی چنین نقشه‌ای نداشت.",
    [
     "د۳.۱۱",
     "ب۵.۲"
    ]
   ],
   [
    1,
    "در نبرد آخر چه کرد؟",
    "جلوی دروازهٔ سیاه، ترولی را که بر برگوند خم شده بود زد. زیر پیکر دشمن ماند تا گیملی از دیدن پای هابیت او را یافت. بعدها در شایر به مقام تاین رسید و همراه مری در سال‌های پایانی به گوندور بازگشت.",
    [
     "ب۵.۱۰",
     "ب۶.۴",
     "پب"
    ]
   ]
  ]
 },
 "l11": {
  "name": "لگولاس",
  "title": "لگولاس و صدایی که دیگر فراموش نکرد",
  "en": "Legolas",
  "other": "لگولاس سبزبرگ Legolas Greenleaf",
  "ids": [
   23,
   21,
   2,
   0
  ],
  "g": 4,
  "parts": [
   [
    0,
    "خبری ناخوش در ریوندل",
    "لگولاس، پسر تراندویل، برای رساندن خبر فرار گالوم به شورا آمد. نگهبانان به زندانی اجازه می‌دادند از درختی بالا برود. شبی که حاضر نشد پایین بیاید اورک‌ها حمله کردند. لگولاس در شورا دریافت این گریز با مسئله‌ای به بزرگی حلقه گره خورده است. سپس به نمایندگی الف‌ها به گروه نه‌نفره پیوست.",
    [
     "ی۲.۲",
     "ی۲.۳"
    ]
   ],
   [
    0,
    "از دشمنی کهن تا یک قایق",
    "دورف‌ها و الف‌های سیاه‌بیشه خاطرهٔ خوشی از زندان تراندویل نداشتند. در مرز لورین مسئلهٔ بستن چشم‌های گیملی تنش را دوباره آشکار کرد. آراگورن تصمیم گرفت چشم همه را ببندند. در خود لورین، لگولاس بیشتر وقتش را با گیملی گذراند و هنگام رفتن با او هم‌قایق شد.",
    [
     "ی۲.۶",
     "ی۲.۸"
    ]
   ],
   [
    0,
    "دو هشدار در یک سفر",
    "در روهان پیام گالادریل را شنید که او را از نوای مرغان دریایی بر حذر می‌داشت. پس از گذر از راه مردگان، کنار پلارگیر صدای آنان را شنید. لشکرکشی با کشتی‌ها به پله‌نور پیروزی به بار آورد، اما برای این الف جنگلی دری که به سوی اشتیاق دریا باز شده بود دیگر بسته نشد.",
    [
     "د۳.۵",
     "ب۵.۹",
     "ب۶.۴"
    ]
   ],
   [
    1,
    "چرا به غارهای هلمزدیپ بازگشت؟",
    "گیملی زیبایی غارها را برایش توصیف کرده بود. قرار گذاشتند اگر از جنگ جان بردند لگولاس غارها و گیملی فنگورن را ببیند. در بازگشت، هر یک در قلمرویی که دیگری دوست داشت مهمان شد.",
    [
     "د۳.۸",
     "ب۶.۶"
    ]
   ],
   [
    1,
    "چه زمانی کشتی ساخت؟",
    "پس از جنگ گروهی از الف‌های جنگلی را به ایتیلین آورد. تا مرگ آراگورن در سرزمین میانه ماند. در سال ۱۲۰ دوران چهارم کشتی خاکستری ساخت و از آندوین پایین رفت. همراهی گیملی با او در پایان گاه‌شمار به صورت نقل آمده است.",
    [
     "پا",
     "پب"
    ]
   ]
  ]
 },
 "l23": {
  "name": "گیملی",
  "title": "گیملی و سه تار موی بانوی لورین",
  "en": "Gimli",
  "other": "گیملی پسر گلوین Gimli آگلاروند",
  "ids": [
   11,
   0,
   16,
   21
  ],
  "g": 4,
  "parts": [
   [
    0,
    "خبر از کوه تنها",
    "گیملی با پدرش گلوین از اره‌بور آمد. فرستادهٔ موردور در برابر خبر گرفتن از بیلبو، دوستی و بازگرداندن حلقه‌های دورف‌ها را وعده داده بود. نگرانی دیگر، قطع خبر از بالین بود. در موریا، گیملی کنار سنگ آرامگاه بالین ایستاد و همراهان از روی دفتر نیمه‌تمام گروه او دریافتند امید برپایی دوبارهٔ شهر از میان رفته است.",
    [
     "ی۲.۲",
     "ی۲.۴",
     "ی۲.۵"
    ]
   ],
   [
    0,
    "نام‌هایی به زبان خانه",
    "در لورین، گالادریل از مکان‌های عزیز دورف‌ها با نام‌های زبان خودشان یاد کرد. گیملی که از آداب ورود به جنگل رنجیده بود به احترامش سر فرود آورد. وقت جدایی، ابتدا هدیه‌ای نخواست. با اصرار بانو آرزوی داشتن یک تار مو را گفت. گالادریل سه تار برید و گیملی گفت آن‌ها را در بلور نگاه خواهد داشت.",
    [
     "ی۲.۷",
     "ی۲.۸"
    ]
   ],
   [
    0,
    "پشت دیوارهای شاخ‌دژ",
    "با آراگورن و لگولاس در جست‌وجوی مری و پیپین دوید. در نبرد شاخ‌دژ ناچار به غارها عقب نشست. آنچه در آن تاریکی دید برایش از حساب اورک‌هایی که با لگولاس بر سر آن رقابت داشت ماندگارتر شد. از تالارهای درخشان برای دوستش گفت و آرزو کرد با ظرافت از آن‌ها نگهداری کند.",
    [
     "د۳.۲",
     "د۳.۷",
     "د۳.۸"
    ]
   ],
   [
    1,
    "آیا این همان خواستهٔ فئانور بود؟",
    "در یکی از نوشته‌های تکمیلی، فئانور سه بار از گالادریل رشته‌ای از موهایش خواسته و پاسخی نگرفته بود. آگاهی از این روایت به هدیهٔ گیملی معنای بیشتری می‌دهد. خود صحنهٔ وداع در یاران حلقه آن مقایسه را توضیح نمی‌دهد.",
    [
     "ک",
     "ی۲.۸"
    ]
   ],
   [
    1,
    "بعد از جنگ چه ساخت؟",
    "ارباب غارهای درخشان شد و دورف‌هایی از اره‌بور به آنجا آمدند. صنعتگرانش درهای شکستهٔ میناس تیریت را با درهایی از میتریل و فولاد جایگزین کردند. سنت دورف‌ها از سفر او همراه لگولاس به غرب نیز یاد می‌کند و آن را استثنایی شگفت می‌شمارد.",
    [
     "پا",
     "پب"
    ]
   ]
  ]
 },
 "l8": {
  "name": "بالروگ",
  "title": "بلای دورین، از اعماق موریا تا قله",
  "en": "Durins Bane Balrog",
  "other": "بالروگ دورین Durin's Bane Valaraukar موریا",
  "ids": [
   112,
   2,
   23,
   0
  ],
  "g": 0,
  "parts": [
   [
    0,
    "آتشی که پنهان ماند",
    "در میان مایاری که ملکور به خدمت گرفت ارواحی آتشین بودند که بعدها بالروگ نامیده شدند. پس از جنگ خشم اندک بازماندگان در ژرفای زمین ناپدید شدند. در ضمیمهٔ ارباب حلقه‌ها یکی از همین بالروگ‌ها در زیر کارادراس پنهان شده است. روایت برای او نام شخصی ثبت نمی‌کند.",
    [
     "و",
     "س۲۴",
     "پا"
    ]
   ],
   [
    0,
    "دو شاه در دو سال",
    "دورف‌ها در جست‌وجوی میتریل به ژرفای کوه رسیدند. در سال ۱۹۸۰ دوران سوم بالروگ دورین ششم را کشت. سال بعد ناینِ یکم نیز از پا درآمد و مردم شهر را رها کردند. سده‌ها بعد، پس از نبرد آزانولبیزار، داین از دروازه نگاه کرد و با وجود پیروزی بر اورک‌ها هشدار داد که هنوز هنگام بازگشت به موریا نرسیده است.",
    [
     "پا",
     "پب"
    ]
   ],
   [
    0,
    "از درِ سنگی تا پل",
    "پس از نبرد تالار مزربول، گندالف کوشید در را با افسون ببندد و از ضدافسون نیرومندی که به او پاسخ داد شگفت‌زده شد. کنار پل، لگولاس دشمن را شناخت و گیملی نام بلای دورین را بر زبان آورد. پل شکست و تازیانه پاهای گندالف را گرفت. فرود زیرزمینی پایان نبرد نبود.",
    [
     "ی۲.۵"
    ]
   ],
   [
    1,
    "آیا آب او را کشت؟",
    "آتش پیکرش خاموش شد اما همچنان جنگید. گندالف برای بیرون آمدن از تونل‌های بی‌نام در پی دشمن رفت. بالروگ راه پلکان بی‌پایان را می‌دانست. بر قله دوباره شعله‌ور شد. از سقوط در ۱۵ ژانویه تا شکست در ۲۵ ژانویهٔ ۳۰۱۹ ده روز فاصله بود.",
    [
     "د۳.۵",
     "پب"
    ]
   ],
   [
    1,
    "آیا این همان گوتموگ است؟",
    "گوتموگ، فرماندهٔ بالروگ‌های دوران اول، هنگام سقوط گوندولین با اکتلیون در چشمه کشته شد. بالروگ موریا از فاجعهٔ پایان آن دوران جان به در برده بود. لقب بلای دورین به کشته شدن شاه در دوران سوم اشاره دارد.",
    [
     "س۲۳",
     "پا"
    ]
   ]
  ]
 },
 "l12": {
  "name": "سارومان",
  "title": "سارومان از چه زمانی هم‌پیمان قابل اعتمادی نبود؟",
  "en": "Saruman",
  "other": "کورومو سارومان سفید Curumo Curunír Sharkey شارکی",
  "ids": [
   2,
   3,
   101,
   29,
   10
  ],
  "g": 0,
  "parts": [
   [
    0,
    "دانش حلقه‌ها",
    "کورومو از مایار آئوله و از فرستادگان غرب بود. در سرزمین میانه کورونیر، مرد ماهر، خوانده می‌شد. در سال ۲۴۶۳ دوران سوم ریاست شورای سفید را پذیرفت. دربارهٔ صنعت دشمن و به‌ویژه حلقه‌ها بسیار آموخت. یکی از کسانی که به او اعتماد داشتند گندالف بود و خبرهای خود را با او در میان می‌گذاشت.",
    [
     "ا",
     "ح",
     "پب"
    ]
   ],
   [
    0,
    "تأخیر حساب‌شده",
    "در سال ۲۸۵۰ گندالف هویت سائورون را در دول گولدور شناخت. یک سال بعد سارومان با پیشنهاد حمله مخالفت کرد. خودش در پی یافتن یگانه نزدیک گلادن بود. در سال ۲۹۴۱ وقتی دانست جست‌وجوی خادمان دشمن نیز به همان حوالی کشیده شده، به حمله رضایت داد. هنوز در شورا وانمود می‌کرد حلقه به دریا رفته است.",
    [
     "پب",
     "ح",
     "ی۲.۲"
    ]
   ],
   [
    0,
    "از اورتانک تا بگ‌اند",
    "به کمک سنگ اورتانک به دام ارتباط با سائورون افتاد. گندالف را از راه راداگاست فراخواند و پس از شنیدن پاسخ منفی بر بام زندانی کرد. ارتشش در روهان شکست خورد و انت‌ها آیزنگارد را ویران کردند. پس از شکستن عصایش، سرانجام توانست از آنجا برود. آخرین قلمرویی که به دست گرفت شایر بود و در آنجا شارکی صدایش می‌کردند.",
    [
     "ی۲.۲",
     "د۳.۱۰",
     "ب۶.۸"
    ]
   ],
   [
    1,
    "آیا واقعاً می‌خواست سائورون پیروز شود؟",
    "در گفت‌وگو با گندالف نخست از همراهی با نیروی برتر و اثر گذاشتن بر آن در درازمدت گفت. سپس پیشنهاد کرد خودشان حلقه را به دست آورند. فرمانِ رساندن هابیت‌ها به آیزنگارد هم با هدف نیروهای موردور در تعارض بود.",
    [
     "ی۲.۲",
     "د۳.۳"
    ]
   ],
   [
    2,
    "چرا فرودو اجازه داد برود؟",
    "حتی پس از تلاش سارومان برای زخمی کردنش، فرودو احتمال درمان او را کاملاً کنار نگذاشت. اندکی بعد گریما در واکنش به تحقیرهای او گلویش را برید. مهی از پیکر برخاست، به غرب نگریست و باد آن را پراکند. راوی گفت‌وگویی از داوری والار نقل نمی‌کند.",
    [
     "ب۶.۸"
    ]
   ]
  ]
 },
 "l21": {
  "name": "آراگورن",
  "title": "از استل تا اله‌سار، بازگشت وارث شمال",
  "en": "Aragorn",
  "other": "استرایدر استل تورونگیل Elessar Strider Estel Aragorn",
  "ids": [
   1,
   22,
   5,
   4,
   27,
   31
  ],
  "g": 4,
  "parts": [
   [
    0,
    "نامی برای پنهان ماندن",
    "آراگورن در سال ۲۹۳۱ دوران سوم متولد شد. پس از کشته شدن آراتورن، مادرش گیلرائن با او به ریوندل رفت. الروند کودک را استل، امید، نامید تا دشمن از هویتش باخبر نشود. در بیست‌سالگی حلقهٔ باراهیر و تکه‌های نارسیل را به او سپرد. عصای آنومیناس را نگاه داشت تا روزی که وارث شایستگی فرمانروایی بیابد.",
    [
     "پا",
     "پب"
    ]
   ],
   [
    0,
    "فرماندهی با نام دیگر",
    "سال‌ها در روهان و گوندور به نام تورونگیل خدمت کرد. در زمان اکتلیون، پدر دنتور، به ناوگان اومبار شبیخون زد و پیش از بازگشت پیروزمندانه از خدمت کناره گرفت. بعدها در لورین با آرون پیمان بست. همکاری با گندالف او را در پی گالوم تا نزدیکی‌های موردور برد و سرانجام در بری به هابیت‌ها رساند.",
    [
     "پا",
     "ی۱.۱۰",
     "ی۲.۲"
    ]
   ],
   [
    0,
    "انتخاب پس از مرگ بورومیر",
    "پس از سقوط گندالف راهبری یاران را بر عهده گرفت. در آمون هن میان رفتن به دنبال حامل حلقه و نجات دو اسیر ماند. با دیدن ناپدید شدن قایق و بار سم فهمید فرودو تنها نرفته است. به همراه گیملی و لگولاس در پی اورک‌ها دوید. این تصمیم او را به ائومر و سپس گندالف سفید رساند.",
    [
     "ی۲.۱۰",
     "د۳.۱",
     "د۳.۲",
     "د۳.۵"
    ]
   ],
   [
    0,
    "راه باریک به جنوب",
    "در سنگ اورتانک خود و شمشیر بازساخته را به سائورون نشان داد. خطر ناوگان جنوب را دید. به راه مردگان رفت و از سوگندشکنان خواست به پیمان با ایسیلدور وفا کنند. با هراس مردگان کشتی‌ها را در پلارگیر گرفت، آنان را آزاد کرد و با جنگاوران زندهٔ جنوب به پله‌نور رسید.",
    [
     "ب۵.۲",
     "ب۵.۶",
     "ب۵.۹"
    ]
   ],
   [
    1,
    "چرا بلافاصله پس از نبرد تاج نگذاشت؟",
    "برای پرهیز از نزاع بر سر فرمانروایی در میانهٔ جنگ بیرون شهر اردو زد. شبانه برای درمان مجروحان وارد شد. پس از پیروزی نهایی، فارامیر مردم را به پذیرش او فراخواند. به درخواست آراگورن، فرودو تاج را آورد و گندالف آن را بر سرش گذاشت.",
    [
     "ب۵.۸",
     "ب۶.۵"
    ]
   ],
   [
    1,
    "پایان سلطنت اله‌سار چه شد؟",
    "الروند عصا را آورد و آرون با او ازدواج کرد. در سال ۱۲۰ دوران چهارم، آراگورن در ۲۱۰سالگی پیش از فرسودگی کامل از زندگی دست کشید. تاج و عصا را به الداریون سپرد. آرون در این لحظه معنای تلخ انتخاب آدمیان را از نزدیک دریافت.",
    [
     "پا",
     "ب۶.۵"
    ]
   ]
  ]
 },
 "l27": {
  "name": "بورومیر",
  "title": "از رؤیای ایملادریس تا صدای آخر شیپور",
  "en": "Boromir",
  "other": "بورومیر Boromir آمون هن",
  "ids": [
   28,
   32,
   10,
   26,
   21
  ],
  "g": 4,
  "parts": [
   [
    0,
    "رؤیایی که نخست برادر دید",
    "پسر بزرگ دنتور فرمانده‌ای محبوب در گوندور بود. او و فارامیر هنگام سقوط پل اوزگیلیات از آندوین شناکنان برگشتند. در همان روزگار خوابی از شمشیر شکسته، نفرین ایسیلدور و یک نیم‌قد بارها به سراغ فارامیر آمد و یک بار به سراغ بورومیر. برادر بزرگ‌تر سفر پرخطر در جست‌وجوی ایملادریس را خود پذیرفت.",
    [
     "ی۲.۲",
     "ب۵.۱"
    ]
   ],
   [
    0,
    "آخرین مدافعان غرب",
    "در شورا از شهری سخن گفت که مدت‌ها بهای امنیت دیگران را پرداخته بود. پیشنهاد کرد حلقه در برابر دشمن به کار رود. پاسخ الروند این بود که آرزوی نیکی به‌تنهایی مانع تباهی دارنده نمی‌شود. در راه کارادراس، همان نیرویی که بورومیر به آن می‌بالید برای گشودن راه در برف و حمل هابیت‌ها به کار آمد.",
    [
     "ی۲.۲",
     "ی۲.۳"
    ]
   ],
   [
    0,
    "چند دقیقه در جنگل",
    "در آمون هن ابتدا کوشید فرودو را به آمدن به میناس تیریت راضی کند. استدلالش به خیال فرماندهی با حلقه و بعد به حمله انجامید. وقتی فرودو ناپدید شد، خشمش فرو نشست. کمی بعد برای نجات مری و پیپین جنگید. آراگورن با شنیدن شیپور رسید و او را آماج تیرها یافت.",
    [
     "ی۲.۱۰",
     "د۳.۱"
    ]
   ],
   [
    1,
    "آیا آراگورن فهمید چه اتفاقی افتاده؟",
    "بورومیر پیش از مرگ به تلاش برای گرفتن حلقه اعتراف کرد و از اسارت هابیت‌ها خبر داد. آراگورن به او اطمینان داد که میناس تیریت را رها نمی‌کند. یاران پیکرش را در قایق گذاشتند و همراه سلاح‌ها و شیپور شکسته به آب سپردند.",
    [
     "د۳.۱"
    ]
   ],
   [
    2,
    "چرا فارامیر رفتار او را حدس زد؟",
    "فارامیر برادر و علاقه‌اش به پیروزی را می‌شناخت. طفره رفتن فرودو از جزئیات جدایی و لغزش زبان سم راز حلقه را روشن کرد. راوی از شکست یک لحظه‌ای بورومیر و جان‌فشانی پس از آن هر دو گزارش می‌دهد.",
    [
     "د۴.۵",
     "د۳.۱"
    ]
   ]
  ]
 },
 "l28": {
  "name": "فارامیر",
  "title": "فارامیر در آبشار پنهان چه تصمیمی گرفت؟",
  "en": "Faramir",
  "other": "فارامیر Faramir ایتیلین هنت آنون",
  "ids": [
   27,
   32,
   10,
   30,
   21
  ],
  "g": 4,
  "parts": [
   [
    0,
    "نشانه‌ای روی آب",
    "فارامیر پسر کوچک‌تر دنتور بود و به دانش گذشته علاقه داشت. از گندالف در سفرهایش به شهر بسیار آموخت. هنگام نگهبانی نزدیک آندوین صدای شیپور برادرش را از دور شنید. چند شب بعد قایقی را دید که پیکر بورومیر در آن آرام گرفته بود. خبر گسستن یاران هنوز از راه معمول به او نرسیده بود.",
    [
     "د۴.۵",
     "پا"
    ]
   ],
   [
    0,
    "آزمون بی‌خبر",
    "در ایتیلین دو هابیت را یافت که از همراهی بورومیر خبر می‌دادند. پیش از شنیدن نام حلقه گفته بود اگر ابزار دشمن در راه افتاده باشد آن را برنمی‌دارد. در هنت آنون، سم ناخواسته موضوع را بر زبان آورد. اکنون فارامیر معنای دقیق قول خود را می‌دانست. به هابیت‌ها غذا و توشه داد و اجازه داد با هشدار دربارهٔ کیریت اونگول راهشان را ادامه دهند.",
    [
     "د۴.۵",
     "د۴.۶"
    ]
   ],
   [
    0,
    "بازگشت به خط دفاع",
    "دنتور از رها کردن حلقه خشمگین شد. فارامیر با آگاهی از برتری دشمن برای دفاع از گذرگاه رود بازگشت. در عقب‌نشینی زخمی شد و به تب افتاد. هنگامی که پدر او را به آرامگاه برد، دخالت پیپین، برگوند و گندالف جانش را نجات داد. در خانه‌های درمان، صدای آراگورن او را به هوش آورد.",
    [
     "ب۵.۴",
     "ب۵.۷",
     "ب۵.۸"
    ]
   ],
   [
    1,
    "چرا قانون را دربارهٔ گالوم اجرا نکرد؟",
    "دیدن آبگیر پنهان برای بیگانه کیفر مرگ داشت. فرودو مسئولیت راهنما را پذیرفت و او را نزد خود خواند. فارامیر پس از پرسش از گالوم، او را زیر حمایت فرودو گذاشت. همین کمین به اعتماد میان راهنما و حامل حلقه لطمه زد.",
    [
     "د۴.۶"
    ]
   ],
   [
    1,
    "با بازگشت شاه چه مقامی یافت؟",
    "هنگام تاج‌گذاری عصای سفید را پیش آورد، اما آراگورن منصب کارگزاری را برای او و خاندانش تأیید کرد. شاهزادهٔ ایتیلین شد و با ائوین، که هنگام نقاهت شناخته بود، در شرق رود زندگی تازه‌ای آغاز کرد.",
    [
     "ب۶.۵",
     "ب۶.۶",
     "پا"
    ]
   ]
  ]
 },
 "l32": {
  "name": "دنتور",
  "title": "دنتور در سنگ میناس تیریت چه دید؟",
  "en": "Denethor",
  "other": "دنه‌تور Denethor کارگزار پالانتیر",
  "ids": [
   27,
   28,
   26,
   21,
   2
  ],
  "g": 4,
  "parts": [
   [
    0,
    "سایهٔ یک فرماندهٔ ناشناس",
    "وقتی دنتور هنوز وارث منصب کارگزاری بود، پدرش اکتلیون از مشورت تورونگیل بسیار بهره می‌گرفت. در گوندور گفته می‌شد دنتور به هویت آن بیگانه و نقشهٔ گندالف برای آیندهٔ پادشاهی پی برده بود. پس از مرگ همسرش فیندویلاس سخت‌گیرتر شد. برای شناخت نیت دشمن به سنگ بینای برج سفید روی آورد.",
    [
     "پا",
     "پ"
    ]
   ],
   [
    0,
    "نشانه‌های مرگ پسر",
    "دو تکهٔ شیپور بورومیر در دو نقطهٔ رود پیدا شد. پیپین ماجرای مقاومت او را در برابر اورک‌ها برای دنتور تعریف کرد و به خدمتش درآمد. فارامیر که برگشت از دیدار با فرودو گفت. برای کارگزاری که دیگر پسر بزرگش را نداشت، از دست دادن امکان دستیابی به سلاح دشمن ضربهٔ دیگری بود.",
    [
     "ب۵.۱",
     "ب۵.۴"
    ]
   ],
   [
    0,
    "هیزم در خانهٔ مردگان",
    "پس از بازگشت فارامیرِ مجروح، دنتور به برج رفت. نشانه‌هایی از رویارویی با سنگ دیده شد. وقتی بازگشت ارادهٔ فرماندهی‌اش درهم شکسته بود. خود و پسرش را به آرامگاه برد. گندالف فارامیر را از هیزم‌ها جدا کرد، اما دنتور عصای کارگزاری را شکست و با سنگ در دست خود را به آتش سپرد.",
    [
     "ب۵.۴",
     "ب۵.۷"
    ]
   ],
   [
    1,
    "آیا سنگ تصویری دروغین به او نشان داد؟",
    "سنگ‌ها خود برای ساختن تصویر دروغ طراحی نشده بودند. سائورون می‌توانست آنچه را حریف می‌دید محدود یا جهت‌دار کند. دنتور از ناوگان سیاه در راه سخن گفت. کشتی‌ها واقعاً می‌آمدند، ولی فرمانشان دیگر در دست دشمن نبود.",
    [
     "پ",
     "ب۵.۷",
     "ب۵.۹"
    ]
   ],
   [
    2,
    "چرا سرنوشتش با سارومان فرق داشت؟",
    "دنتور حق استفاده از سنگ را به‌عنوان کارگزار داشت و ارادهٔ نیرومندی نشان داد. دشمن نتوانست او را به خدمت بگیرد. دانستن وسعت توان دشمن بدون دیدن همهٔ امکان‌های مقاومت، او را از درون به نومیدی کشاند.",
    [
     "پ",
     "پا"
    ]
   ]
  ]
 },
 "l29": {
  "name": "تئودن",
  "title": "تئودن از صندلی مدوسلد تا صف نخست سواران",
  "en": "Theoden",
  "other": "تئودن تئودن‌شاه Théoden روهان",
  "ids": [
   31,
   30,
   25,
   2,
   12
  ],
  "g": 4,
  "parts": [
   [
    0,
    "سال‌های خاموشی",
    "تئودن پسر تنگل و مورون در گوندور به دنیا آمد. پس از مرگ خواهرش تئودوین، فرزندان او ائومر و ائوین را با پسرش تئودرد در خانه پرورد. در واپسین سال‌های سلطنت، ضعفش بیشتر شد. گریمای مشاور، خبرهای بیرون را چنان به او می‌رساند که گوشه‌نشینی برایش عاقلانه‌ترین راه جلوه کند.",
    [
     "پا",
     "د۳.۶"
    ]
   ],
   [
    0,
    "پسر در گدارها، خواهرزاده در بند",
    "تئودرد در نخستین نبرد گدارهای آیزن کشته شد. ائومر پس از تعقیب اورک‌ها و رویارویی با گریما به بند افتاد. گندالف به مدوسلد آمد، گریما را خاموش کرد و شاه را به هوای آزاد برد. تئودن پس از دیدن دشت‌ها خواست شمشیرش هروگریم را دوباره به دست بگیرد. ائومر آزاد شد و شاه تصمیم به سواری گرفت.",
    [
     "د۳.۶",
     "گد"
    ]
   ],
   [
    0,
    "دو بار در سپیده‌دم",
    "با شنیدن خبر عقب‌نشینی مدافعان غرب، تئودن راه شاخ‌دژ را در پیش گرفت. بامداد همراه آراگورن از دروازه بیرون تاخت. بار دیگر در سپیده‌دم پله‌نور، پس از عبور از راه پنهانی جنگل دروآدان، شیپور دمید و با سوارانش از شمال به سپاه محاصره‌کننده زد.",
    [
     "د۳.۷",
     "ب۵.۵",
     "ب۵.۶"
    ]
   ],
   [
    1,
    "تفاوت بیدار شدن شاه در فیلم و کتاب چیست؟",
    "در فیلم «دو برج»، سارومان از زبان شاه سخن می‌گوید و بیرون راندن نفوذش تغییر جسمانی فوری دارد. در فصل «شاه تالار زرین» گفتار گندالف، تاریکی و تندر، خروج به روشنایی و تصمیم خود شاه برای برداشتن شمشیر را می‌خوانیم. گفت‌وگوی مستقیم سارومان از دهان او در فصل نیست.",
    [
     "د۳.۶",
     "فیل۲"
    ]
   ],
   [
    1,
    "آخرین سخنش با چه کسی بود؟",
    "پس از افتادن اسبش بر او، مری را دید و از او خداحافظی کرد. سپس ائومر رسید. شاه او را وارث خواند و درگذشت، بی‌آنکه دریابد ائوین همان نزدیکی برای دفاع از او با شاه جادوپیشه جنگیده است.",
    [
     "ب۵.۶"
    ]
   ]
  ]
 },
 "l30": {
  "name": "ائوین",
  "title": "ائوین از ترس قفس تا انتخاب درمانگری",
  "en": "Eowyn",
  "other": "ائووین درنهلم Éowyn Dernhelm بانوی سپر",
  "ids": [
   29,
   25,
   950,
   28,
   31
  ],
  "g": 4,
  "parts": [
   [
    0,
    "آنچه سواران نمی‌دیدند",
    "ائوین در خانهٔ دایی‌اش تئودن بزرگ شد. برادرش با دشمن می‌جنگید و او فرسوده شدن شاه را از نزدیک می‌دید و سخنان گریما را می‌شنید. وقتی تئودن از ادوراس بیرون رفت، به پیشنهاد هاما نگهداری از مردم را به او سپرد. مردم این انتخاب را پذیرفتند. خودش آرزو داشت در خطر و افتخار جنگ هم سهمی داشته باشد.",
    [
     "د۳.۶",
     "ب۵.۸"
    ]
   ],
   [
    0,
    "نام مستعار در صف سواران",
    "در دونهارو از آراگورن خواست همراهش به راه مردگان برود. به او گفت از گرفتار ماندن در قفس تا پایان فرصت‌ها می‌ترسد. پس از پاسخ منفی، در پوشش سواری به نام درن‌هلم به سپاه پیوست. مری را هم که از همراهی منع شده بود پشت سرش بر اسب ویندفولا نشاند.",
    [
     "ب۵.۲",
     "ب۵.۳"
    ]
   ],
   [
    0,
    "کنار اسب سفید",
    "در پله‌نور از کنار تئودنِ افتاده عقب ننشست. سر مرکب بالدار شاه جادوپیشه را زد. گرز دشمن سپرش را خرد کرد و بازویش شکست. لحظه‌ای که مری از پشت ضربه زد، ائوین تیغه‌اش را میان تاج و ردای دشمن فرو برد. پیکرش را در آغاز مرده پنداشتند، اما ایمراهیل نشانهٔ نفس را بر سطح صیقلی زرهش دید.",
    [
     "ب۵.۶"
    ]
   ],
   [
    1,
    "پیشگویی گلورفیندل دقیقاً چه نقشی داشت؟",
    "گلورفیندل پس از سقوط آنگمار گفته بود پایان دشمن به دست مرد نخواهد بود. او روش کشتن را آموزش نداد. در پله‌نور، همکاری زنی از روهان و هابیتی با شمشیر ساخت غربِ کهن، پیشگویی را به شکلی غیرمنتظره محقق کرد.",
    [
     "پا",
     "ب۵.۶"
    ]
   ],
   [
    2,
    "چرا درمانش با بیدار شدن تمام نشد؟",
    "آراگورن از اندوهی که پیش از میدان وجود داشت سخن گفت. ائوین در روزهای انتظار با فارامیر بر دیوارهای شهر قدم زد. پس از پایان جنگ از خواست خود برای پرورش زندگی گفت و با فارامیر به ایتیلین رفت. در روایت، این تغییر را خودش به زبان می‌آورد.",
    [
     "ب۵.۸",
     "ب۶.۵",
     "ب۶.۶"
    ]
   ]
  ]
 },
 "l31": {
  "name": "ائومر",
  "title": "ائومر و سه غریبه‌ای که باید بازداشت می‌کرد",
  "en": "Eomer",
  "other": "ایومر Éomer ائومر ائادیگ",
  "ids": [
   29,
   30,
   21,
   23
  ],
  "g": 4,
  "parts": [
   [
    0,
    "مارشال شرق",
    "پسر ائوموند پس از کشته شدن پدر و مرگ مادرش در تالار تئودن بزرگ شد. مسئول دفاع از مرز شرقی روهان شد و در آلدبورگ می‌زیست. با تئودرد، وارث شاه، رابطه‌ای نزدیک داشت. نفوذ گریما در دربار هر دو مردی را که می‌توانستند شاه را به مقاومت تشویق کنند در موقعیت دشواری قرار داده بود.",
    [
     "پا",
     "گد"
    ]
   ],
   [
    0,
    "دیدار در دشت",
    "ائومر گروه اورک‌ها را تا لبهٔ فنگورن تعقیب کرد و آنان را از میان برد. در بازگشت با آراگورن، لگولاس و گیملی روبه‌رو شد. پس از جدال لفظی بر سر بانوی لورین، نام و نشان آراگورن و هدف تعقیب را شنید. با مسئولیت خودش دو اسب به آنان سپرد و قول گرفت به ادوراس بروند.",
    [
     "د۳.۲"
    ]
   ],
   [
    0,
    "از خواهرزاده تا پادشاه",
    "پس از آزادی از بند در کنار تئودن در شاخ‌دژ جنگید. در پله‌نور واپسین کلام شاه را شنید. دیدن ائوینِ بی‌حرکت او را به حمله‌ای نومیدانه کشاند. وقتی به سوی کشتی‌های سیاه نگاه کرد، درفش آراگورن را شناخت. آن دو در میانهٔ نبرد بار دیگر به هم رسیدند، چنان که هنگام جدایی امید داشتند.",
    [
     "د۳.۶",
     "د۳.۷",
     "ب۵.۶"
    ]
   ],
   [
    1,
    "اختلافش با گیملی بر سر گالادریل چگونه تمام شد؟",
    "قول داده بود روزی که بانو را دید دربارهٔ زیبایی او داوری کند. هنگام بازگشت اعلام کرد آرون را زیباتر می‌داند. گیملی اختلاف را به ترجیح زیبایی بامداد و شامگاه تشبیه کرد و دوستی‌شان برقرار ماند.",
    [
     "د۳.۲",
     "ب۶.۶"
    ]
   ],
   [
    1,
    "چرا مردمش او را ائادیگ خواندند؟",
    "در روزگار فرمانروایی او روهان از ویرانی جنگ برخاست و مردم و اسب‌ها فزونی گرفتند. پیمان یاری به گوندور را تجدید کرد و در لشکرکشی‌های شاه اله‌سار شرکت داشت. پس از او پسرش الف‌وینه، از ازدواج با لوتیریل دختر ایمراهیل، به شاهی رسید.",
    [
     "پا",
     "پی"
    ]
   ]
  ]
 },
 "l950": {
  "name": "شاه جادوپیشه",
  "title": "فرمانروای آنگمار و پیشگویی میدان نبرد",
  "en": "Witch-king",
  "other": "ویچ کینگ نزگول Witch king Angmar پادشاه جادوگر",
  "ids": [
   30,
   25,
   3,
   10
  ],
  "g": 4,
  "parts": [
   [
    0,
    "بی‌نام در میان نه تن",
    "نه حلقه به انسان‌هایی رسید که به شاهان و جنگجویان و جادوگرانی قدرتمند بدل شدند. عمرشان دراز شد و سرانجام زیر سلطهٔ سائورون از دید عادی بیرون رفتند. نزگول در حدود سال ۲۲۵۱ دوران دوم ظاهر شدند. نام انسانی سرکردهٔ آن‌ها در این گزارش نیامده است.",
    [
     "ح",
     "پب"
    ]
   ],
   [
    0,
    "شمالی که از هم پاشید",
    "حدود سال ۱۳۰۰ دوران سوم در آنگمار فرمانروایی برپا کرد. با استفاده از تفرقهٔ بازماندگان آرنور به قلمروهای شمالی تاخت. در سال ۱۹۷۴ فورنوست را گرفت. سال بعد نیروهای گوندور و الف‌ها سپاهش را شکست دادند. گلورفیندل ائارنور را از تعقیب او بازداشت و دربارهٔ پایان دورش پیشگویی کرد.",
    [
     "پا",
     "پب"
    ]
   ],
   [
    0,
    "برج ماه و شهر سفید",
    "به موردور برگشت و همراه دیگر نزگول در سال ۲۰۰۲ میناس ایتیل را گرفت. شهر میناس مورگول نام گرفت. ائارنور را به نبرد تن‌به‌تن خواند و پس از پذیرفتن چالش دوم، دیگر خبری از شاه گوندور نرسید. فرمانروایی کارگزاران آغاز شد. قرن‌ها بعد همین فرمانده شکار حامل حلقه و سپس محاصرهٔ میناس تیریت را هدایت کرد.",
    [
     "پا",
     "پب",
     "ی۱.۱۱"
    ]
   ],
   [
    1,
    "آیا در دروازه گندالف را شکست داد؟",
    "پس از شکستن دروازه شاه جادوپیشه وارد شد و گندالف راهش را بست. بانگ خروس و شیپورهای روهان رسید. فرمانده برای مقابله با خطر بیرون برگشت. صحنهٔ شکستن عصای گندالف در نسخهٔ بلند فیلم رخ می‌دهد. در کتاب دوئل در دروازه نتیجه‌ای ندارد.",
    [
     "ب۵.۴",
     "ب۵.۶",
     "فیل۳"
    ]
   ],
   [
    1,
    "کدام ضربه او را از پا درآورد؟",
    "مری با تیغهٔ گورپشته به پشت زانویش زد و افسون اندامش را شکست. ائوین از پیش رو شمشیر را فرو برد. ردا و زره خالی بر زمین ماندند. این دو ضربه را خود روایت پشت سر هم شرح می‌دهد و برای نقش هر یک شاهد جداگانه داریم.",
    [
     "ب۵.۶"
    ]
   ]
  ]
 },
 "w1": {
  "name": "از سکوت تا آردا",
  "title": "ارو، موسیقی و مرزهای جهان",
  "en": "",
  "other": "",
  "ids": [
   689,
   112,
   100,
   101,
   98
  ],
  "g": 5,
  "parts": [
   [
    0,
    "تالارهای بی‌زمان",
    "سرگذشت آردا با نقشه آغاز نمی‌شود. در آینولینداله هنوز اندازه‌گیری زمان با شب و روز ممکن نیست. ارو، که الف‌ها او را ایلوواتار یا پدر همگان می‌خوانند، آینور را در اندیشهٔ خود پدید آورده است. هر یک با بخشی از اندیشهٔ او آشناتر است. آموختن از دیگری به آن‌ها امکان می‌دهد از شناخت جزئی به درک گسترده‌تری برسند.",
    [
     "م"
    ]
   ],
   [
    0,
    "موسیقی، چشم‌انداز، آفرینش",
    "سه مرحله را جدا بخوانید. نخست آینور مضمونی را که ارو پیش می‌نهد با آواز می‌پرورانند. سپس آن را همچون تاریخی دیدنی پیش روی خود می‌یابند. چشم‌انداز از نظر می‌رود و هنوز جهانی مستقل وجود ندارد. فرمان ارو به آن هستی می‌بخشد. آینوری که به جهان وارد شدند باید درون زمان آنچه را دیده‌اند به کار و کوشش پدید آورند.",
    [
     "م"
    ]
   ],
   [
    0,
    "ائا و آردا",
    "«ائا» نام جهان هستی‌یافته است. آردا قلمرو کوچک‌تری درون آن است که والار برای آمدن فرزندان ایلوواتار آماده می‌کنند. آمان و سرزمین میانه در جغرافیای این قلمرو جای می‌گیرند. خلأ بیرون از مرزهای جهان را نمی‌توان با دورترین دریا یا تالارهای ماندوس که در آمان قرار دارند یکی دانست.",
    [
     "م",
     "و",
     "س۲۴"
    ]
   ],
   [
    1,
    "شعلهٔ زوال‌ناپذیر چه می‌کند؟",
    "ملکور در جست‌وجوی سرچشمهٔ هستی‌بخشی به خلأ می‌رود. راوی شعله را نزد ایلوواتار می‌داند و از فرستادنش به قلب جهان می‌گوید. ماجرای دورف‌ها فرق میان شکل دادن به ماده و بخشیدن زندگی مستقل را در ابعاد کوچک‌تری نشان می‌دهد. آئوله پیکرها را می‌سازد و ارو استقلالشان را می‌پذیرد.",
    [
     "م",
     "س۲"
    ]
   ],
   [
    2,
    "اگر تاریخ در موسیقی بود، اختیار چه شد؟",
    "تصویری که آینور دیدند پیش از پایان کامل نبود. در روایت، فرزندان ارو از طرحی فراتر از سهم خوانندگان می‌آیند و آدمیان توان ویژه‌ای برای شکل دادن زندگی خود دارند. پاسخ به پرسش فلسفی جبر و اختیار از یک جدول زمانی به دست نمی‌آید. داستانِ انتخاب برن و عاقبت ترحم بیلبو دو نمونه برای دنبال کردن این مسئله‌اند.",
    [
     "م",
     "س۱",
     "س۱۹",
     "ی۱.۲"
    ]
   ]
  ]
 },
 "w2": {
  "name": "چهارده والار و قلمروهایشان",
  "title": "معرفی فرمانروایان و هشت بزرگ آردا",
  "en": "",
  "other": "",
  "ids": [
   98,
   99,
   100,
   101,
   102,
   103,
   104,
   105,
   106,
   107,
   108,
   109,
   110,
   111,
   112
  ],
  "g": 5,
  "parts": [
   [
    0,
    "چه کسی در شمار والار است؟",
    "والا مفرد و والار جمع است. در والاکوئنتا هفت فرمانروا و هفت بانو در شمار والارِ وفادار معرفی می‌شوند. ملکور در آغاز از بزرگ‌ترین ایشان بود، اما نامش دیگر در شمار آنان نمی‌آید. هشت تن را آراتار یا بزرگان می‌نامند. مانوه، واردا، اولمو، یاوانا، آئوله، ماندوس، نیه‌نا و اورومه. این هشت در بزرگی هم‌پایه شمرده می‌شوند و در فرمانروایی، مانوه برترین مقام را دارد.",
    [
     "و"
    ]
   ],
   [
    0,
    "باد، ستارگان و آب",
    "مانوه با باد و عقاب‌ها پیوند دارد و واردا، همسرش، با روشنایی و ستارگان. الف‌ها در هنگام خطر او را بسیار می‌خوانند. اولمو فرمانروای آب‌هاست، تنها می‌ماند و کمتر در شوراها حاضر می‌شود. در روزگار انزوای غرب، رودها هنوز راه رسیدن پیام اولمو به میان آدمیان و الف‌ها بودند.",
    [
     "و",
     "س۲۳"
    ]
   ],
   [
    0,
    "سنگ و ریشه",
    "آئوله به صورت و جنس جهان، از رشته‌کوه تا گوهر تراش‌خورده، علاقه دارد. همسرش یاوانا، بخشندهٔ میوه‌ها، به هر آنچه ریشه دارد یا می‌روید می‌اندیشد. وقتی آئوله از دورف‌ها خبر می‌دهد، یاوانا این پرسش را پیش می‌کشد که چه کسی از درختانِ بی‌دفاع در برابر تبر نگهبانی خواهد کرد. وعدهٔ چوپانان درختان از این گفت‌وگو پدید می‌آید.",
    [
     "و",
     "س۲"
    ]
   ],
   [
    0,
    "داوری، خاطره، رؤیا و سوگ",
    "نام اصلی ماندوس «نامو» است و نامی که بیشتر می‌شنویم از تالارهای او می‌آید. او داوری‌ها را به فرمان مانوه اعلام می‌کند. وایره، همسرش، سرگذشت زمان را در بافته‌ها ثبت می‌کند. ایرمو، برادر نامو، با رؤیا و آرزو و باغ‌های لورین پیوند دارد. استه، همسر ایرمو، آرامش و درمان می‌بخشد. خواهر آن دو برادر، نیه‌نا، از سوگ به شکیبایی و شفقت راه می‌گشاید. اولورین از شاگردان اوست.",
    [
     "و"
    ]
   ],
   [
    0,
    "شکار، رویش، نبرد و رقص",
    "اورومه سوار و شکارچی است. با اسبش ناهار به شرق می‌رود و نخستین الف‌ها را می‌یابد. وانا، همسر او و خواهر یاوانا، با شکفتن گل‌ها و آواز پرندگان همراه است. تولکاس دیرتر از دیگران برای نبرد با ملکور به آردا آمد و در زور تن سرآمد بود. نسا، همسر تولکاس و خواهر اورومه، از گوزنان تندرو پیش می‌افتد و در چمنزارهای غرب می‌رقصد.",
    [
     "و",
     "س۱",
     "س۳"
    ]
   ],
   [
    1,
    "پس چرا تولکاس از آراتار نیست؟",
    "نام او در فهرست هشت تن نیامده است. همان متن از توان بی‌مانندش در کشتی و دویدن می‌گوید. این دو گزاره کمک می‌کند دامنهٔ قدرت یک والا را از برتری در یک مهارت جدا کنیم. برای فهم اسارت نخست ملکور باید به روایت میدان نبرد هم رجوع کرد.",
    [
     "و",
     "س۳"
    ]
   ]
  ]
 },
 "w3": {
  "name": "مایار، از دریا تا میدان جنگ",
  "title": "یاران والار و صورت‌های گوناگون قدرت",
  "en": "",
  "other": "",
  "ids": [
   730,
   740,
   121,
   731,
   732,
   3,
   2,
   12,
   8
  ],
  "g": 5,
  "parts": [
   [
    0,
    "سرشت مشترک، کارهای متفاوت",
    "مایا و والا هر دو از آینورند. مایار در شمار بیشتری به آردا آمده‌اند و بسیاری هرگز برای فرزندان ارو نامی شناخته‌شده پیدا نکردند. وابستگی یک مایا به یک والا می‌تواند از راه آموزش، کار یا همراهی باشد. در والاکوئنتا، ایلماره از نزدیکان واردا و ائونوه پرچم‌دار و پیام‌آور مانوه است.",
    [
     "و"
    ]
   ],
   [
    0,
    "دریایی که دو رفتار دارد",
    "اوسه با آب‌های نزدیک ساحل و خیزش موج دوست است. اوینن، همسر او، آرام‌کنندهٔ دریاست و دریانوردان به او امید دارند. ملکور زمانی به اوسه وعدهٔ قلمرو اولمو داد. اوینن به درخواست آئوله او را برگرداند و اولمو او را بخشید. بازگشت او مانع علاقه‌اش به توفان نشد. تلری کشتی‌سازی و آواز دریا را از او آموختند.",
    [
     "و",
     "س۵"
    ]
   ],
   [
    0,
    "نگهبانان نور و جنگل",
    "آرین از ارواح آتشی بود که ملکور به فساد نکشید. هدایت خورشید را به او سپردند. تیلیون، شکارچی همراه اورومه، شیفتهٔ روشنایی سیمین بود و هدایت ماه را پذیرفت. ملیان راه متفاوتی برگزید. در میان الف‌ها ملکه شد و به واسطهٔ دخترش لوتین، نام مایار وارد تبارنامهٔ شاهان نومه‌نور شد.",
    [
     "و",
     "س۴",
     "س۱۱",
     "س۲۴"
    ]
   ],
   [
    1,
    "آیا همهٔ مایار پیکر یکسان داشتند؟",
    "آینور می‌توانستند برای دیده شدن صورتی اختیار کنند یا نادیدنی بمانند. ملیان با زندگی در دوریات و مادر شدن پیوندی ویژه با پیکر خود پیدا کرد. سائورون پس از سقوط نومه‌نور توان آراستن صورت زیبای گذشته را از دست داد. ایستاری با آسیب‌پذیری جسمانی مشخص به مأموریت آمدند. هر مورد را باید در موقعیت خودش خواند.",
    [
     "م",
     "س۲۲",
     "ن",
     "ا"
    ]
   ],
   [
    2,
    "کدام مایا می‌توانست سائورون را شکست دهد؟",
    "ائونوِه برای جنگ با سلاح شاهد متنی قوی دارد. ملیان قلمرویی را سده‌ها محافظت کرد. اوسه در آب‌های ساحلی و آرین در برابر تاریکی آسمان قدرتی دیگر نشان دادند. در داستان برن، هوآن با کمک لوتین سائورون را در هیئت گرگ شکست داد. آن شکست در شرایط معین روی داد. برای اعلام نتیجهٔ مبارزهٔ فرضی هر یک از این مایار با سائورونِ صاحب یگانه شواهد کافی نداریم.",
    [
     "و",
     "س۱۱",
     "س۱۹",
     "ح"
    ]
   ]
  ]
 },
 "w4": {
  "name": "جهان پیش از طلوع نخستین خورشید",
  "title": "از دو چراغ تا سه سیلماریل",
  "en": "",
  "other": "",
  "ids": [
   99,
   102,
   731,
   732,
   113,
   539,
   118,
   0
  ],
  "g": 5,
  "parts": [
   [
    0,
    "بهار آردا و سقوط چراغ‌ها",
    "آئوله به درخواست یاوانا دو چراغ بزرگ ساخت. واردا آن‌ها را پر کرد و مانوه تقدیسشان کرد. ایلوین در شمال و اورمال در جنوب بر ستون‌هایی عظیم قرار گرفتند. در جزیرهٔ آلمارن نور آن دو به هم می‌رسید. ملکور پنهانی در شمال دژ ساخت و پایه‌های چراغ‌ها را شکست. فرو افتادنشان جغرافیای جوان آردا را دگرگون کرد.",
    [
     "س۱"
    ]
   ],
   [
    0,
    "روشنایی زنده",
    "والار در غرب، پشت کوه‌های پلوری، والینور را ساختند. روی تپهٔ ازلوهار یاوانا خواند و نیه‌نا اشک ریخت. تلپریون گل‌های سیمین گشود و لائورلین روشنایی زرین بخشید. نورشان زیاد و کم می‌شد و ساعت‌هایی درهم می‌آمیخت. آن سوی دریا، سرزمین میانه عمدتاً زیر ستارگان ماند. بیداری الف‌ها در همین تاریکی روی داد.",
    [
     "س۱",
     "س۳"
    ]
   ],
   [
    0,
    "سه گوهر و دو یادگار زنده",
    "فئانور نور آمیخته را پیش از فاجعه در سه سیلماریل جای داد. پس از حملهٔ ملکور و اونگولیانت، درختان دیگر احیا نشدند. با کوشش آخر یاوانا و نیه‌نا، تلپریون یک گل و لائورلین یک میوه بخشیدند. آئوله و مردمش برایشان کشتی ساختند. نخست ماه به هدایت تیلیون برخاست و سپس خورشید به هدایت آرین. آدمیان هنگام نخستین برآمدن خورشید در شرق بیدار شدند.",
    [
     "س۷",
     "س۸",
     "س۱۱",
     "س۱۲"
    ]
   ],
   [
    1,
    "سه گوهر سرانجام کجا رفتند؟",
    "گوهرِ به دست آمده با کوشش برن و لوتین از راه دیور و الوینگ به آسمان رسید. مایدروس یکی از دو گوهر دیگر را با خود به شکاف آتش برد و ماگلور دیگری را به دریا انداخت. سه جایگاه، آسمان و زمین و آب، سرانجام یک هنر یگانه را میان خود تقسیم کردند.",
    [
     "س۱۹",
     "س۲۲",
     "س۲۴"
    ]
   ],
   [
    1,
    "رابطهٔ شیشهٔ فرودو با درخت سپید چیست؟",
    "شیشه از نور ستارهٔ ائارندیل و در نتیجه از نور حفظ‌شده در سیلماریل بهره داشت. راه درخت گوندور راه تبار بود. گالاتیلیون را یاوانا به صورت تلپریون ساخت، ولی خود نور نداشت. از نسلش کلبورن در تول ارسه‌آ، سپس نیم‌لوت در نومه‌نور و درختان سپید گوندور پدید آمدند.",
    [
     "س۵",
     "ن",
     "ح",
     "ی۲.۸"
    ]
   ]
  ]
 },
 "w5": {
  "name": "فرزندان ارو، پیکر و سرنوشت پس از مرگ",
  "title": "الف، انسان، دورف و انتخاب نیمه‌الف‌ها",
  "en": "",
  "other": "",
  "ids": [
   689,
   101,
   103,
   117,
   202,
   1,
   22,
   10
  ],
  "g": 5,
  "parts": [
   [
    0,
    "دو واژه برای یک زندگی",
    "در نوشته‌های تالکین دربارهٔ الف‌ها «فئا» را برای روح و «هروا» را برای پیکر به کار می‌برند. پیوند آن دو حالت طبیعی زندگی یک موجود تن‌دار است. از دست رفتن پیکر جدایی دردناکی به بار می‌آورد. این الگو را نباید بی‌کم‌وکاست بر مایایی که برای دیدار کسی صورت مرئی اختیار می‌کند جاری کرد.",
    [
     "فئا",
     "م"
    ]
   ],
   [
    0,
    "الف‌ها چگونه می‌میرند؟",
    "پیوند عمر الف‌ها با عمر آردا به معنای مصونیت از زخم و اندوه نیست. روح الفی که پیکرش از میان رفته به ماندوس فراخوانده می‌شود و ممکن است پس از انتظار به زندگیِ تن‌دار بازگردد. در نوشته‌های مختلف سازوکار بازگشت یکسان نیست. از فینرود مشخصاً گفته می‌شود که پس از مرگ در جزیره، دوباره در غرب با پدرش راه می‌رود.",
    [
     "س۱",
     "س۱۹",
     "فئا"
    ]
   ],
   [
    0,
    "هدیه‌ای که مایهٔ هراس شد",
    "آدمیان به مرزهای آردا برای همیشه مقید نیستند. پس از مرگ از جهان می‌گذرند و مقصد نهایی برای الف‌هایی که این تاریخ را نقل می‌کنند روشن نیست. ملکور از ندانستن و هراس بشر بهره برد. تاریخ نومه‌نور نشان می‌دهد چگونه کوشش برای طولانی‌تر کردن زندگی به حسادت به الف‌ها و شورش علیه غرب بدل شد.",
    [
     "س۱",
     "س۱۲",
     "ن"
    ]
   ],
   [
    0,
    "فرزندان پذیرفته‌شده",
    "دورف‌ها ساختهٔ آئوله و پذیرفتهٔ ارو هستند. خودشان باور داشتند ماهال، نامشان برای آئوله، آنان را پس از مرگ در تالارهایی جداگانه گرد می‌آورد و در بازسازی جهان به کار می‌گیرد. راوی اختلاف این باور با برخی روایت‌های الف‌ها را ثبت می‌کند. هابیت‌ها در توضیح آغاز ارباب حلقه‌ها از خویشان آدمیان‌اند.",
    [
     "س۲",
     "پیش"
    ]
   ],
   [
    1,
    "هر کسی با یک نیای الف حق انتخاب داشت؟",
    "حکم انتخاب در ماجرای سفر ائارندیل برای او، الوینگ و پسرانشان بیان می‌شود. فرزندان الروند نیز هنگام جدایی پدر با این انتخاب روبه‌رو شدند. نسل انسانی الروس مانند دیگر انسان‌ها میرنده بود. لوتین با درخواست ویژهٔ خودش پیش از این حکم، بازگشت فانی را برگزیده بود.",
    [
     "س۱۹",
     "س۲۴",
     "پا"
    ]
   ],
   [
    1,
    "چرا فرودو در غرب جاودانه نشد؟",
    "در آکالابت، فرستادگان غرب از تفاوت میان ساکن و سرزمین می‌گویند. تالکین در توضیح سفر فرودو نیز از فرصتی برای التیام و فهمیدن آنچه بر او گذشته سخن می‌گوید. رفتن به غرب برای درمان با تغییر تقدیر نوع بشر فرق دارد.",
    [
     "ن",
     "ن۲۴۶"
    ]
   ]
  ]
 },
 "w6": {
  "name": "از آمان تا موردور، کدام نقشه را باید دید؟",
  "title": "جابه‌جایی ساحل‌ها و راه مستقیم به غرب",
  "en": "",
  "other": "",
  "ids": [
   380,
   62,
   125,
   118,
   39,
   5,
   1,
   10
  ],
  "g": 5,
  "parts": [
   [
    0,
    "از غرب به شرق",
    "روی نقشهٔ دوران اول، در غرب به قارهٔ آمان می‌رسیم. والینور سرزمین والار در آمان و پشت رشته‌کوه پلوری است. الدامار خانهٔ الف‌ها در کرانهٔ شرقی آمان و جزیرهٔ تول ارسه‌آ در خلیج است. در شرق دریای بزرگ بلگائر، پهنهٔ سرزمین میانه گسترده می‌شود. در انتهای شمال، گذرگاه یخ‌های خردشوندهٔ هلکاراکسه راه هولناک تبعیدیان نولدور بود.",
    [
     "س۱",
     "س۵",
     "س۹"
    ]
   ],
   [
    0,
    "بلریاند کجا رفت؟",
    "در دوران اول بیشتر ماجراهای سیلماریلیون در غرب کوهستان آبی، در بلریاند و نواحی شمال آن، روی می‌دهند. سیریون از شمال به جنوب جاری است. دوریات در شرق آن، نارگوتروند کنار ناروگ در غرب و انگباند در شمال دور قرار دارند. جنگ خشم بیشتر این پهنه را زیر آب برد. بخشی از سرزمین غرب کوهستان در لیندون باقی ماند. بنابراین جست‌وجوی دوریات روی نقشهٔ شایر به نتیجه نمی‌رسد.",
    [
     "س۱۴",
     "س۲۴",
     "ح"
    ]
   ],
   [
    0,
    "جزیره‌ای میان دو ساحل",
    "نومه‌نور پس از جنگ خشم برای اداین آماده شد. ستاره‌ای پنج‌شاخه با کوه منل‌تارما در میان و بندرهای مهم در دو سوی جزیره بود. از بندر آندونیه و برج‌های غربی نگاه‌ها به سوی ارسه‌آ می‌رفت. دریانوردان از سمت شرق به سرزمین میانه بازمی‌گشتند. ممنوعیت والار متوجه پیشروی به غرب تا جایی بود که ساحل خودشان از نظر ناپدید شود.",
    [
     "ن",
     "نو"
    ]
   ],
   [
    0,
    "پس از فرو رفتن نومه‌نور",
    "مطابق آکالابت، با ورود سپاه شاه به آمان، نومه‌نور فرو رفت، سرزمین‌های غرب از دسترس معمول خارج شدند و دریاها بر جهان گرد امتداد یافتند. دریانوردی که پیوسته به غرب می‌رفت می‌توانست از شرق برگردد. کشتی‌هایی که اجازه داشتند از راه مستقیم می‌گذشتند. بندرهای خاکستری در پایان دوران سوم مبدأ یکی از همین سفرها بود.",
    [
     "ن",
     "ب۶.۹"
    ]
   ],
   [
    1,
    "مسیر حلقه روی کدام بخش است؟",
    "در دوران سوم از شایر در اریادور به ریوندل در پای غربی کوهستان مه‌آلود می‌رویم. آن سوی کوه، آندوین به جنوب می‌رود. روهان و بیشتر گوندور در غرب رود و ایتیلین و سپس کوه‌های مرزی موردور در شرق آن‌اند. جدایی یاران در کنارهٔ همین رود مسیرهای دو سوی نقشه را از هم باز می‌کند.",
    [
     "ی۲.۳",
     "ی۲.۹",
     "ی۲.۱۰",
     "د۴.۱"
    ]
   ],
   [
    2,
    "آیا تالکین همیشه همین شکل جهان را در نظر داشت؟",
    "در طرح‌های متأخر مجموعهٔ «اسطوره‌های دگرگون‌شده»، تالکین امکان گرد بودن جهان از ابتدا و سابقه‌ای بسیار کهن‌تر برای خورشید را آزمود. این طرح‌ها بازنویسی تمام فصل‌های پیشین نیستند. مسیر اصلی این راهنما از صورت منتشرشدهٔ سیلماریلیون و آکالابت پیروی می‌کند.",
    [
     "دگ",
     "ن"
    ]
   ]
  ]
 },
 "w7": {
  "name": "چگونه سال‌های آردا را بخوانیم؟",
  "title": "سال‌های درختان، چهار دوران و تقویم شایر",
  "en": "",
  "other": "",
  "ids": [
   99,
   112,
   118,
   202,
   4,
   9,
   10,
   21
  ],
  "g": 5,
  "parts": [
   [
    0,
    "پیش از سال‌های خورشیدی",
    "از زیستن آینور پیش از زمان تا برپایی چراغ‌ها و سپس رویش دو درخت، گاه‌شماری یکسانی وجود ندارد. در والینور چرخه‌های روشنایی درختان مبنای سنجش بودند. در طرح‌های مختلف، نسبت سال والاری به سال خورشیدی تفاوت می‌کند. اگر منبع فقط تقدم دو رویداد را می‌گوید، نسبت دادن یک سال خورشیدی دقیق به هر کدام گمراه‌کننده است.",
    [
     "م",
     "س۱",
     "ز"
    ]
   ],
   [
    0,
    "دوران اول و مرز آن",
    "بیداری الف‌ها در روزگار ستارگان و پیش از خورشید است. در جدول‌هایی که با طلوع خورشید آغاز می‌شوند، سال اول شمارش خورشیدی را نباید با آغاز وجود الف‌ها یکی گرفت. نبرد شعلهٔ ناگهانی، اشک‌های بی‌شمار، سقوط شهرهای پنهان، سفر ائارندیل و جنگ خشم ترتیب رویدادهای اصلی پایان این دوران‌اند. شکست مورگوت مرز بعدی است.",
    [
     "س۳",
     "س۱۱",
     "س۱۸",
     "س۲۰",
     "س۲۳",
     "س۲۴",
     "پب"
    ]
   ],
   [
    0,
    "دوران دوم در شش ایستگاه",
    "سال ۳۲، الروس شاه نومه‌نور شد. حدود ۱۲۰۰، سائورون برای نزدیک شدن به الف‌ها کوشید. حدود ۱۶۰۰، یگانه را ساخت. در ۱۶۹۷ ارگیون ویران شد. در ۳۳۱۹ نومه‌نور فرو رفت. در ۳۴۴۱ با سرنگونی سائورون و گرفتن حلقه به دست ایسیلدور، دوران دوم پایان یافت. این تاریخ‌ها فاصلهٔ زیاد میان نسل‌های آدمیان و تجربهٔ پیوستهٔ الروند را نشان می‌دهند.",
    [
     "پب",
     "ح"
    ]
   ],
   [
    0,
    "دوران سوم و چهارم",
    "در سال ۲ حلقه در آندوین گم شد. حدود سال ۱۰۰۰ جادوگران آمدند. سال ۲۹۴۱ سفر بیلبو و سال ۳۰۰۱ مهمانی وداع او بود. فرودو در ۳۰۱۸ حرکت کرد، در ۳۰۱۹ حلقه نابود شد و در ۳۰۲۱ نگهبانان سه حلقه به دریا زدند. با این سفر دوران سوم به پایان می‌رسد. در گوندور آغاز دوران چهارم را از ۲۵ مارس همان سال حساب کردند.",
    [
     "پب",
     "تق"
    ]
   ],
   [
    1,
    "چرا دو تاریخ برای یک مهمانی درست است؟",
    "سال اول شایر با ۱۶۰۱ دوران سوم هم‌زمان است. برای بخش مشترک این دو شمارش، از سال دوران سوم ۱۶۰۰ کم کنید. مهمانی سال ۳۰۰۱ در تقویم هابیت‌ها سال ۱۴۰۱ است. شایر پس از پایان دوران سوم هم شمارش خود را از نو آغاز نکرد. بنابراین این قاعده را نباید مستقیماً بر شمارهٔ سال دوران چهارم اعمال کرد.",
    [
     "پیش",
     "پب",
     "تق"
    ]
   ]
  ]
 },
 "w8": {
  "name": "سپاه تاریکی و دو گوتموگ",
  "title": "فرماندهان، خدمتگزاران و متحدان ناپایدار",
  "en": "",
  "other": "",
  "ids": [
   112,
   3,
   8,
   167,
   950,
   539,
   540,
   541,
   18
  ],
  "g": 5,
  "parts": [
   [
    0,
    "فرمانروای نخست",
    "مورگوت در آغاز کار از اوتومنو و سپس از انگباند قدرت خود را گستراند. در روایت نبردهای بلریاند، سپاهش یک رده از موجودات نیست. ارواحی از آغاز آفرینش، سپاهیان جسمانی، جانوران هولناک و انسان‌های هم‌پیمان یا زیر فشار در کنار هم دیده می‌شوند. فرمانبرداری از یک فرمانروا به معنای خاستگاه مشترک نیست.",
    [
     "و",
     "س۳",
     "س۱۸",
     "س۲۰"
    ]
   ],
   [
    0,
    "سائورون و گوتموگ",
    "سائورون هنگام اسارت نخست ملکور از چشم والار دور ماند. در دوران جنگ‌های بلریاند به عنوان فرمانده، افسونگر و نگهبان گذرگاه سیریون عمل کرد. گوتموگ در جایگاه سالار بالروگ‌ها در مرگ فئانور و کشته شدن فینگون نقش داشت. از این دو شرح نمی‌توان برای همهٔ عملیات‌ها یک زنجیرهٔ فرماندهی با رتبهٔ ثابت استخراج کرد.",
    [
     "و",
     "س۳",
     "س۱۳",
     "س۱۸",
     "س۲۰"
    ]
   ],
   [
    0,
    "دو فرمانده با یک نام",
    "گوتموگِ دوران اول با اکتلیون در چشمهٔ گوندولین از میان رفت. هزاران سال بعد گوتموگِ مورگول پس از سقوط شاه جادوپیشه در پله‌نور فرماندهی را گرفت. بازگشت شاه در همان بند از نژاد او چیزی نمی‌گوید. سیمای اورکی او در فیلم، انتخاب اقتباس است. بالروگی که گندالف در موریا دید هم نام شخصی ثبت‌شده‌ای ندارد.",
    [
     "س۲۳",
     "ب۵.۶",
     "فیل۳",
     "پا"
    ]
   ],
   [
    0,
    "از گلائورونگ تا آنکالاگون",
    "گلائورونگ در نبردهای زمینی و تباهی خاندان هورین از زره، آتش، نگاه و سخن بهره گرفت. در واپسین نبرد دوران، اژدهایان بالدار و آنکالاگون از انگباند برخاستند. اسماگ در زمانی دیگر برای تصاحب گنج شمال تاخت. گندالف نگران استفادهٔ سائورون از او بود. این نگرانی را نباید با فرمانبری ثبت‌شدهٔ گلائورونگ از مورگوت یکسان گرفت.",
    [
     "س۱۸",
     "س۲۱",
     "س۲۴",
     "ق"
    ]
   ],
   [
    1,
    "آیا اونگولیانت از فرماندهان سپاه بود؟",
    "در حمله به دو درخت با ملکور معامله کرد و در بازگشت بهای وعده‌داده‌شده را خواست. وقتی بر سر گوهرها درگیر شدند مورگوت را در تار گرفتار کرد و بالروگ‌ها به فریاد او رسیدند. این اتحاد شکننده با جایگاه خدمتگزاران دائمی تفاوت داشت. دربارهٔ منشأ دقیق اونگولیانت خود روایت نیز با احتیاط حرف می‌زند.",
    [
     "س۸",
     "س۹"
    ]
   ],
   [
    1,
    "چرا سائورون هم حلقه داشت و هم سپاه؟",
    "یگانه برای اعمال سلطه بر دارندگان حلقه‌های دیگر ساخته شد. الف‌ها نقشه را دریافتند، دورف‌ها به‌آسانی به سایه بدل نشدند و نه انسان به نزگول تبدیل شدند. کنترل حلقه‌ها همهٔ مردمان و سرزمین‌ها را به تسلیم درنیاورد. جنگ ارگیون، حمله به گوندور و جنگ آخر نشان می‌دهند چرا هنوز به سپاه نیاز داشت.",
    [
     "ح",
     "پا",
     "ب۵.۴"
    ]
   ]
  ]
 },
 "w9": {
  "name": "چرا والار یک سپاه دیگر نفرستادند؟",
  "title": "جنگ خشم، داوری و پنج جادوگر",
  "en": "",
  "other": "",
  "ids": [
   730,
   2,
   3,
   12,
   20,
   876,
   877,
   7
  ],
  "g": 5,
  "parts": [
   [
    0,
    "مأموریت در دوران اول",
    "ائارندیل و الوینگ به غرب رسیدند تا از طرف دو تبار یاری بخواهند. پاسخ، لشکرکشی بزرگی بود که با سرنگونی مورگوت و دگرگونی ساحل‌های بلریاند به پایان رسید. سپاه شامل الف‌های غرب بود. عنوان «سپاه والار» به‌تنهایی فهرست تمام والارِ حاضر در میدان را مشخص نمی‌کند.",
    [
     "س۲۴"
    ]
   ],
   [
    0,
    "میان جنگ و داوری",
    "ائونوِه هم از پسران فئانور خواست برای داوری به غرب بروند و هم از سائورون خواست به آمان بازگردد. در مورد سائورون، نداشتن اختیار بخشایش تصریح شده است. او مایایی همانند خود را به داوری مانوه حواله داد. اینکه چرا کار به بازداشت و اسکورت اجباری نکشید در گزارش نیامده است. اگر دنبال مسیر قدرت هستیم، اختیار قضایی را باید جدا از توان جنگی ببینیم.",
    [
     "س۲۴",
     "ح"
    ]
   ],
   [
    0,
    "پنج عصا و پنج راه",
    "در روایت مشهور، سارومانِ سفید از دانش و صنعت بهره داشت. گندالف خاکستری در میان اقوام سفر کرد. راداگاست قهوه‌ای به پرندگان و جانوران دل‌بسته بود و ناآگاهانه پیام سارومان را به گندالف رساند. دو جادوگر آبی در یکی از یادداشت‌ها آلاتار و پالاندو نام دارند. از کارشان در شرق در متن ارباب حلقه‌ها گزارشی هم‌اندازهٔ سه تن دیگر نداریم.",
    [
     "ا",
     "ی۲.۲"
    ]
   ],
   [
    1,
    "چرا پیر و آسیب‌پذیر؟",
    "مأموریت آنان این بود که مردمان با ارادهٔ خودشان در برابر سلطه بایستند. فرستادگان در بدن‌هایی واقعی، با خستگی، ترس و امکان گمراهی، به این آزمون وارد شدند. منع رقابت با سائورون در شیوهٔ سلطه با منع دفاع از جان دیگران یکسان نیست. شکست سارومان نشان می‌دهد موفقیت حتی برای یک مایا تضمین نشده بود.",
    [
     "ا",
     "ن۱۵۶",
     "د۳.۱۰"
    ]
   ],
   [
    2,
    "چرا ائونوه انتخاب نشد؟",
    "در یادداشت شورا از فراخواندن اولورین و ترس او سخن می‌رود. مدرکی برای نامزد شدن و رد صریح ائونوه در این روایت نداریم. می‌توان فهمید چرا والار راهنمایی و برانگیختن مقاومت را پسندیدند. اینکه به‌طور خاص از تکرار ویرانی بلریاند ترسیدند توضیحی تفسیری است. نسبت دادن این جمله به مانوه نیاز به شاهد دیگری دارد.",
    [
     "ا",
     "س۲۴",
     "ی۲.۲"
    ]
   ],
   [
    2,
    "آبی‌ها شکست خوردند یا شرق را نجات دادند؟",
    "در نامهٔ ۲۱۱، گمان تالکین دربارهٔ سرنوشت فرستادگان شرق بدبینانه است. در یادداشتی متأخرتر، مورینهتار و رومستامو بسیار زودتر، در دوران دوم، می‌روند و برای تضعیف نیروهای سائورون در شرق نقش مؤثر دارند. نام‌ها، تاریخ و داوری دربارهٔ نتیجه را باید با ذکر روایت خواند.",
    [
     "ن۲۱۱",
     "آبی",
     "ا"
    ]
   ]
  ]
 },
 "w10": {
  "name": "پس از آخرین کشتی چه می‌ماند؟",
  "title": "کاهش قدرت، پایان دوران سوم و آیندهٔ آردا",
  "en": "",
  "other": "",
  "ids": [
   112,
   3,
   2,
   1,
   0,
   7,
   21,
   24
  ],
  "g": 5,
  "parts": [
   [
    0,
    "چرا حلقه را به غرب نبردند؟",
    "در شورای الروند پیشنهاد می‌شود حلقه را به آن سوی دریا بفرستند. پاسخ این است که قدرت‌های غرب آن را نمی‌پذیرند. یافتن چاره به کسانی سپرده شده که در همین سرزمین زندگی می‌کنند. حتی انداختن حلقه در ژرفای دریا خطر را فقط به زمانی دیگر منتقل می‌کرد. شورا راه دشوارِ رفتن به محل ساخت حلقه را برگزید.",
    [
     "ی۲.۲"
    ]
   ],
   [
    0,
    "چهار پایان برای چهار قدرت",
    "مورگوت از جهان رانده شد و آثار آلودگی‌اش پابرجا ماند. سائورون پس از نابودی یگانه آن‌قدر از توان خود را از دست داد که دیگر نتوانست به صورت فرمانروایی با پیکر بازگردد. از پیکر سارومان مهی برخاست و پراکنده شد. گندالف با پایان وظیفه‌اش به غرب برگشت. هیچ‌یک از این چهار پایان را نباید بی‌دلیل بر دیگری منطبق کرد.",
    [
     "س۲۴",
     "ر",
     "ب۵.۹",
     "ب۶.۳",
     "ب۶.۸",
     "ب۶.۹"
    ]
   ],
   [
    0,
    "دنیای پس از سه حلقه",
    "درهٔ الروند و جنگل گالادریل با کمک قدرت حفظ‌کنندهٔ حلقه‌ها دیرتر دگرگون می‌شدند. پس از شکستن یگانه، ساختار حکومت الف‌ها و حضورشان در شرق به‌تدریج تغییر کرد. همه در یک روز نرفتند. کله‌بورن مدتی ماند، لگولاس در ایتیلین سکونت گرفت و گیردان به کار بندرگاه وابسته بود. در جنوب، قلمرو متحد انسان‌ها زیر فرمان اله‌سار شکل گرفت.",
    [
     "ح",
     "پا",
     "پب",
     "ب۶.۹"
    ]
   ],
   [
    1,
    "آخرین نبرد یا داگور داگورات کجای تاریخ است؟",
    "در متونی از سنت قدیمی‌تر، پیشگویی بازگشت مورگوت و نبردی واپسین با نقش تورین آمده است. فصل آخر کوئنتا در سیلماریلیون منتشرشده آن روایت مفصل را به عنوان پایان قطعی درج نمی‌کند. بنابراین این رویداد را نمی‌توان با سال و مکان قطعی در کنار جنگ خشم یا جنگ حلقه نشاند.",
    [
     "نب",
     "س۲۴"
    ]
   ],
   [
    2,
    "موسیقی دوم چه وعده‌ای می‌دهد؟",
    "آینولینداله از گفته‌ای دربارهٔ موسیقی بزرگ‌تر پس از پایان روزگار یاد می‌کند. فرزندان ایلوواتار نیز همراه آینور خواهند خواند و هر کس سهم دیگران را بهتر درک خواهد کرد. آنچه در آغاز تنها بخشی از اندیشه بود، در این تصویر پایانی به فهمی مشترک می‌رسد. جزئیات زمان و سازوکار آن همچنان بیرون از تاریخ روزمرهٔ آرداست.",
    [
     "م"
    ]
   ]
  ]
 }
}, books413={
 "م": "سیلماریلیون، آینولینداله (موسیقی آینور)",
 "و": "سیلماریلیون، والاکوئنتا",
 "ن": "سیلماریلیون، آکالابت (سقوط نومه‌نور)",
 "ح": "سیلماریلیون، دربارهٔ حلقه‌های قدرت و دوران سوم",
 "پیش": "ارباب حلقه‌ها، پیش‌درآمد، دربارهٔ هابیت‌ها و یافتن حلقه",
 "پا": "ارباب حلقه‌ها، پیوست الف، سالنامهٔ شاهان و فرمانروایان",
 "پب": "ارباب حلقه‌ها، پیوست ب، سال‌شمار سرزمین‌های غربی",
 "تق": "ارباب حلقه‌ها، پیوست د، گاه‌شماری",
 "ج": "جنگ گوهرها، بخش سوم، توضیحات ویراستار بر سرگردانی‌های هورین",
 "ر": "حلقهٔ مورگوت، اسطوره‌های دگرگون‌شده، متن ۷، یادداشت‌هایی دربارهٔ انگیزه‌ها",
 "دگ": "حلقهٔ مورگوت، اسطوره‌های دگرگون‌شده، طرح‌های کیهان‌شناختی",
 "ز": "سرشت سرزمین میانه، بخش یکم، زمان و سالخوردگی",
 "فئا": "حلقهٔ مورگوت، قوانین و آداب الدار و گفت‌وگوی فینرود و آندرت",
 "نب": "راه گمشده و نوشته‌های دیگر، کوئنتا سیلماریلیون، پیشگویی دوم ماندوس",
 "گ‌ک": "مردمان سرزمین میانه، آخرین نوشته‌ها، گیردان",
 "آبی": "مردمان سرزمین میانه، آخرین نوشته‌ها، پنج جادوگر",
 "ش‌ف": "مردمان سرزمین میانه، شیبولت فئانور، یادداشت مربوط به گیل‌گالاد",
 "ل": "یادداشت زبانی تالکین، پارما الدالامبرون، شمارهٔ ۱۷، ص ۱۸۳",
 "فیل۲": "اقتباس سینمایی دو برج، پیتر جکسون، ۲۰۰۲، تالار زرین",
 "فیل۳": "اقتباس سینمایی بازگشت شاه، نسخهٔ بلند، صحنه‌های میناس تیریت",
 "ا": "قصه‌های ناتمام، ایستاری",
 "ت": "قصه‌های ناتمام، دربارهٔ تور و آمدنش به گوندولین",
 "آ": "قصه‌های ناتمام، آلداریون و ارندیس",
 "ش": "قصه‌های ناتمام، تبار الروس، شاهان نومه‌نور",
 "ک": "قصه‌های ناتمام، تاریخ گالادریل و کله‌بورن و پیوست‌ها",
 "ق": "قصه‌های ناتمام، جست‌وجوی اره‌بور",
 "گ": "قصه‌های ناتمام، فاجعهٔ دشت‌های گلادن",
 "گد": "قصه‌های ناتمام، نبردهای گدارهای آیزن",
 "پ": "قصه‌های ناتمام، پالانتیرها",
 "پی": "قصه‌های ناتمام، کیریون و ائورل",
 "نو": "قصه‌های ناتمام، شرح جزیرهٔ نومه‌نور",
 "س۱": "کوئنتا سیلماریلیون، فصل ۱، آغاز روزگار",
 "س۳": "کوئنتا سیلماریلیون، فصل ۳، آمدن الف‌ها و اسارت ملکور",
 "س۶": "کوئنتا سیلماریلیون، فصل ۶، فئانور و آزادی ملکور",
 "س۷": "کوئنتا سیلماریلیون، فصل ۷، سیلماریل‌ها و ناآرامی نولدور",
 "س۸": "کوئنتا سیلماریلیون، فصل ۸، تاریک شدن والینور",
 "س۹": "کوئنتا سیلماریلیون، فصل ۹، کوچ نولدور",
 "س۱۸": "کوئنتا سیلماریلیون، فصل ۱۸، ویرانی بلریاند و سقوط فینگولفین",
 "س۲۴": "کوئنتا سیلماریلیون، فصل ۲۴، سفر ائارندیل و جنگ خشم",
 "س۱۳": "کوئنتا سیلماریلیون، فصل ۱۳، بازگشت نولدور",
 "س۲۰": "کوئنتا سیلماریلیون، فصل ۲۰، نبرد پنجم",
 "س۲۳": "کوئنتا سیلماریلیون، فصل ۲۳، تور و سقوط گوندولین",
 "ب۵.۶": "بازگشت شاه، کتاب ۵، فصل ۶",
 "ی۲.۸": "یاران حلقه، کتاب ۲، فصل ۸",
 "ی۱.۳": "یاران حلقه، کتاب ۱، فصل ۳",
 "ی۱.۱۱": "یاران حلقه، کتاب ۱، فصل ۱۱",
 "د۴.۱۰": "دو برج، کتاب ۴، فصل ۱۰",
 "س۱۵": "کوئنتا سیلماریلیون، فصل ۱۵، نولدور در بلریاند",
 "س۲": "کوئنتا سیلماریلیون، فصل ۲، آئوله و یاوانا",
 "س۴": "کوئنتا سیلماریلیون، فصل ۴، تینگول و ملیان",
 "س۱۰": "کوئنتا سیلماریلیون، فصل ۱۰، سیندار",
 "س۱۹": "کوئنتا سیلماریلیون، فصل ۱۹، برن و لوتین",
 "س۱۷": "کوئنتا سیلماریلیون، فصل ۱۷، آمدن آدمیان به غرب",
 "س۲۲": "کوئنتا سیلماریلیون، فصل ۲۲، ویرانی دوریات",
 "ی۲.۲": "یاران حلقه، کتاب ۲، فصل ۲",
 "ب۵.۹": "بازگشت شاه، کتاب ۵، فصل ۹",
 "ب۶.۳": "بازگشت شاه، کتاب ۶، فصل ۳",
 "ن۱۳۱": "نامه‌های تالکین، نامهٔ ۱۳۱",
 "ب۶.۹": "بازگشت شاه، کتاب ۶، فصل ۹",
 "ی۱.۲": "یاران حلقه، کتاب ۱، فصل ۲",
 "ی۲.۵": "یاران حلقه، کتاب ۲، فصل ۵",
 "د۳.۵": "دو برج، کتاب ۳، فصل ۵",
 "ن۱۵۶": "نامه‌های تالکین، نامهٔ ۱۵۶",
 "د۳.۶": "دو برج، کتاب ۳، فصل ۶",
 "د۳.۱۰": "دو برج، کتاب ۳، فصل ۱۰",
 "ن۲۴۶": "نامه‌های تالکین، نامهٔ ۲۴۶",
 "س۱۴": "کوئنتا سیلماریلیون، فصل ۱۴، بلریاند و قلمروهای آن",
 "س۵": "کوئنتا سیلماریلیون، فصل ۵، الدامار و شاهزادگان الدالیه",
 "س۲۱": "کوئنتا سیلماریلیون، فصل ۲۱، تورین تورامبار",
 "ف۱": "فرزندان هورین، فصل ۱",
 "ف۳": "فرزندان هورین، فصل ۳",
 "ف۵": "فرزندان هورین، فصل ۵",
 "ف۱۴": "فرزندان هورین، فصل ۱۴",
 "ف۱۸": "فرزندان هورین، فصل ۱۸",
 "د۴.۸": "دو برج، کتاب ۴، فصل ۸",
 "ب۶.۵": "بازگشت شاه، کتاب ۶، فصل ۵",
 "ی۲.۳": "یاران حلقه، کتاب ۲، فصل ۳",
 "ی۲.۴": "یاران حلقه، کتاب ۲، فصل ۴",
 "ی۲.۷": "یاران حلقه، کتاب ۲، فصل ۷",
 "ب۶.۶": "بازگشت شاه، کتاب ۶، فصل ۶",
 "ب۵.۲": "بازگشت شاه، کتاب ۵، فصل ۲",
 "ه۱": "هابیت، فصل ۱",
 "ه۱۵": "هابیت، فصل ۱۵",
 "ه۱۶": "هابیت، فصل ۱۶",
 "ه۱۷": "هابیت، فصل ۱۷",
 "ه۱۸": "هابیت، فصل ۱۸",
 "ه۱۲": "هابیت، فصل ۱۲",
 "ه۱۴": "هابیت، فصل ۱۴",
 "ه۲": "هابیت، فصل ۲",
 "ه۵": "هابیت، فصل ۵",
 "ه۸": "هابیت، فصل ۸",
 "ه۱۳": "هابیت، فصل ۱۳",
 "ی۱.۱": "یاران حلقه، کتاب ۱، فصل ۱",
 "ی۲.۹": "یاران حلقه، کتاب ۲، فصل ۹",
 "د۴.۱": "دو برج، کتاب ۴، فصل ۱",
 "د۴.۲": "دو برج، کتاب ۴، فصل ۲",
 "د۴.۳": "دو برج، کتاب ۴، فصل ۳",
 "د۴.۶": "دو برج، کتاب ۴، فصل ۶",
 "ی۲.۱": "یاران حلقه، کتاب ۲، فصل ۱",
 "ی۲.۱۰": "یاران حلقه، کتاب ۲، فصل ۱۰",
 "د۴.۹": "دو برج، کتاب ۴، فصل ۹",
 "ب۶.۱": "بازگشت شاه، کتاب ۶، فصل ۱",
 "ی۱.۵": "یاران حلقه، کتاب ۱، فصل ۵",
 "ی۱.۸": "یاران حلقه، کتاب ۱، فصل ۸",
 "د۳.۳": "دو برج، کتاب ۳، فصل ۳",
 "د۳.۴": "دو برج، کتاب ۳، فصل ۴",
 "د۳.۹": "دو برج، کتاب ۳، فصل ۹",
 "ب۵.۳": "بازگشت شاه، کتاب ۵، فصل ۳",
 "ب۵.۸": "بازگشت شاه، کتاب ۵، فصل ۸",
 "ب۶.۸": "بازگشت شاه، کتاب ۶، فصل ۸",
 "د۳.۲": "دو برج، کتاب ۳، فصل ۲",
 "د۳.۱۱": "دو برج، کتاب ۳، فصل ۱۱",
 "ب۵.۱": "بازگشت شاه، کتاب ۵، فصل ۱",
 "ب۵.۴": "بازگشت شاه، کتاب ۵، فصل ۴",
 "ب۵.۷": "بازگشت شاه، کتاب ۵، فصل ۷",
 "ب۵.۱۰": "بازگشت شاه، کتاب ۵، فصل ۱۰",
 "ب۶.۴": "بازگشت شاه، کتاب ۶، فصل ۴",
 "ی۲.۶": "یاران حلقه، کتاب ۲، فصل ۶",
 "د۳.۸": "دو برج، کتاب ۳، فصل ۸",
 "د۳.۷": "دو برج، کتاب ۳، فصل ۷",
 "ی۱.۱۰": "یاران حلقه، کتاب ۱، فصل ۱۰",
 "د۳.۱": "دو برج، کتاب ۳، فصل ۱",
 "د۴.۵": "دو برج، کتاب ۴، فصل ۵",
 "ب۵.۵": "بازگشت شاه، کتاب ۵، فصل ۵",
 "س۱۱": "کوئنتا سیلماریلیون، فصل ۱۱، خورشید و ماه و نهان شدن والینور",
 "س۱۲": "کوئنتا سیلماریلیون، فصل ۱۲، آدمیان",
 "ن۲۱۱": "نامه‌های تالکین، نامهٔ ۲۱۱"
}, names413={"0": "گالادریل", "1": "الروند", "2": "گندالف", "3": "سائورون", "4": "ایسیلدور", "5": "الندیل", "6": "گیل‌گالاد", "7": "گیردان", "8": "بالروگ", "9": "بیلبو", "10": "فرودو", "11": "لگولاس", "12": "سارومان", "13": "گالوم", "16": "تورین سپربلوط", "18": "اسماگ", "20": "راداگاست", "21": "آراگورن", "22": "آرون", "23": "گیملی", "24": "سم", "25": "مری", "26": "پیپین", "27": "بورومیر", "28": "فارامیر", "29": "تئودن", "30": "ائوین", "31": "ائومر", "32": "دنتور", "34": "کله‌بریمبور", "39": "فارازون", "62": "والینور", "98": "مانوه", "99": "واردا", "100": "اولمو", "101": "آئوله", "102": "یاوانا", "103": "ماندوس", "104": "وایره", "105": "ایرمو", "106": "استه", "107": "نیه‌نا", "108": "تولکاس", "109": "نسا", "110": "اورومه", "111": "وانا", "112": "مورگوت", "113": "فئانور", "114": "فینگولفین", "115": "فینرود", "116": "برن", "117": "لوتین", "118": "ائارندیل", "119": "تورین", "120": "هورین", "121": "ملیان", "125": "بلریاند", "141": "تورگون", "151": "تینگول", "158": "الوینگ", "167": "اکتلیون", "185": "تور", "202": "الروس", "380": "آمان", "539": "اونگولیانت", "540": "گلائورونگ", "541": "آنکالاگون", "689": "ارو ایلوواتار", "730": "ائونوه", "731": "آرین", "732": "تیلیون", "740": "ایلماره", "876": "آلاتار", "877": "پالاندو", "950": "شاه جادوپیشه"};

;'use strict'
Object.assign(books413,{"فیلم۱":"یاران حلقه، پیتر جکسون، پیش‌درآمد و روایت الروند در ریوندل","فیلم۲":"دو برج، پیتر جکسون، سفر به اوسگیلیات","فیلم۳":"بازگشت شاه، پیتر جکسون، نسخهٔ بلند، اورتانک","فیلم۵":"برهوت اسماگ، پیتر جکسون، رویارویی در اره‌بور","سریال":"حلقه‌های قدرت، پایان فصل اول و کارگاه ارگیون در فصل دوم","هرا":"جنگ روهیریم، کنجی کامیاما، ۲۰۲۴"})
Object.assign(tales413,{"w11":{"name":"آتش پنهان و آزادی اراده","title":"چرا آئوله می‌توانست دورف بسازد اما به تنهایی نمی‌توانست به او آزادی ببخشد؟","en":"Secret Fire free will","other":"اندیشه،شکل،اراده،مسئولیت","ids":[689,101,112,2,3,12,102],"g":5,"path":["اندیشه","شکل","اراده","مسئولیت"],"parts":[[0,"جست‌وجویی که مقصد مکانی نداشت","ملکور خلأ را می‌کاود تا شعلهٔ جاودان را به دست آورد. آنچه می‌خواهد سرعت بخشیدن به ساخت جهان و هستی دادن به چیزهایی است که خودش در ذهن دارد. روایت از همان آغاز راه جست‌وجو را می‌بندد. شعله با ایلوواتار است. وقتی بعدتر آتش به قلب جهان فرستاده می‌شود، در داستان هنوز کسی مشعلی پیدا نکرده که بتواند آن را از دیگری بدزدد.",["م"]],[0,"آزمون در زیر زمین","برای تشخیص تفاوت صنعت و آفرینش، به دست‌های آئوله نگاه کنید. تا وقتی حواسش به دورف‌هاست، حرکت می‌کنند. ارو از او می‌پرسد وقتی به چیزی دیگر بیندیشد چه بر سر آنان خواهد آمد. مسئله را نمی‌توان با ساختن مفصل‌های بهتر حل کرد. حتی اگر ساخته بی‌نقص باشد، هنوز همهٔ تصمیم‌ها به سازنده برمی‌گردد.",["س۲"]],[0,"جایی که صاحب اثر کنار می‌رود","آئوله چکش را بالا می‌برد تا حاصل کارش را از میان ببرد. دورف‌ها سر فرود می‌آورند و از ضربه می‌هراسند. اکنون خواست آنان با لحظه‌ای که سازنده تصمیم به نابودی گرفته فرق دارد. ارو به آئوله نشان می‌دهد که پیشنهاد واگذاری اثرش پذیرفته شده است. بیداری در تاریخ جهان اما به زمان دیگری موکول می‌شود.",["س۲"]],[0,"یخ، بخار و پیامد ناخواسته","در موسیقی، ملکور می‌کوشد آب را با سرمای بی‌اندازه از کار بیندازد. اولمو شکل زیبای برف را می‌بیند. گرما هم آب را به مه و ابر می‌رساند و قلمرو اولمو را به مانوه نزدیک می‌کند. چنین پیامدی به قصد ویرانگر مهاجم فضیلت نمی‌بخشد. داستان نشان می‌دهد نتیجهٔ یک کار ممکن است از کنترل فاعل بیرون برود.",["م","س۱"]],[1,"گندالف روی پل از چه سخن می‌گوید؟","او خود را خدمتگزار آتش پنهان می‌خواند. در چارچوب آینولینداله این معرفی وفاداری او را روشن می‌کند. ناریا یکی از سه حلقهٔ ساختهٔ الف‌هاست. تشابه تصویر آتش برای یکسان دانستن حلقه، شعلهٔ جاودان و آتشی که بالروگ را فرا گرفته کافی نیست.",["ی۲.۵","م"]]]},
"w12":{"name":"پیکر آینور و بهای بازگشت","title":"چرا پس از فروپاشی یک تن، یکسان به جهان بازنمی‌گردند؟","en":"Fana incarnation","other":"ظهور،وابستگی،شکست،امکان بازگشت","ids":[112,3,2,12,121,8,730],"g":5,"path":["ظهور","وابستگی","شکست","امکان بازگشت"],"parts":[[0,"دیدن کسی که تنش را برگزیده","آینور پیش از ورود به جهان حضور دارند. برای ارتباط با فرزندان ارو می‌توانند صورتی دیدنی برگزینند. در توصیف والار، قامت و شکوه و حتی بزرگی ظاهری راه‌هایی است که راوی تجربهٔ دیدار را قابل تصور می‌کند. محدود شدن به شکل انسانی را نمی‌توان از هر تصویر یک والا نتیجه گرفت.",["م","و"]],[0,"ملیان و زندگی در دوریات","ملیان همسر تینگول و مادر لوتین است. سرگذشت او با زایش، خویشاوندی و نگهبانی یک قلمرو گره خورده. وقتی تینگول کشته می‌شود، پیوندهای او با سرزمین تغییر می‌کنند. بازگشت او به غرب در همان زمانی رخ می‌دهد که حفاظت دوریات از میان می‌رود. در اینجا حضور تنانه چند نسل پیامد سیاسی دارد.",["س۴","س۲۲"]],[0,"پادشاهی که می‌لنگید","مورگوت بخش بزرگی از قدرتش را برای فرمان راندن بر ماده و موجودات به کار می‌اندازد. در پایان نبرد با فینگولفین جراحت پایش با او می‌ماند. تصویر فرمانروایی که خود در دژ پنهان شده و کار را به فرماندهان می‌سپارد با آغاز داستان، زمانی که حضورش شکل زمین را دگرگون می‌کرد، فاصله دارد.",["ر","س۱۸"]],[0,"دو شکست سائورون","پیکر سائورون در غرق شدن نومه‌نور نابود شد. او به موردور بازگشت و دیگر نتوانست چهرهٔ دلربای پیشین را برگزیند. پس از شکست در اتحاد واپسین، حلقه از دست او جدا شد اما از میان نرفت. بقای حلقه به معنای باقی ماندن امکان بازسازی قدرت بود. نابودی خود حلقه بار سوم شرایط مسئله را تغییر داد.",["ن","ح"]],[1,"چرا بازگشت گندالف فرق دارد؟","جادوگران با تن‌هایی آمدند که خستگی و ترس و گرسنگی را تجربه می‌کردند. گندالف پس از ایستادن در برابر بالروگ جان داد. بازگشت او با مسئولیتی تازه در نامهٔ ۱۵۶ به مداخله‌ای بالاتر از طرح اولیهٔ فرستندگان وابسته است. از این نمونه قاعده‌ای برای بازگشت خودکار همهٔ مایار درنمی‌آید.",["ا","ن۱۵۶"]]]},
"w13":{"name":"بیداری الف‌ها و شاخه‌های کوچ","title":"شناختن وانیار و نولدور و تلری با سه پرسش دربارهٔ سفر","en":"Quendi Eldar Avari Sindar","other":"کوئی‌وینن،دعوت،توقف در راه،ساحل آمان","ids":[99,110,151,121,7,113,0,114,6,514,125,380],"g":5,"path":["کوئی‌وینن","دعوت","توقف در راه","ساحل آمان"],"parts":[[0,"نور ستاره پیش از نام اقوام","الف‌ها کنار آب‌های کوئی‌وینن چشم گشودند. پیش از آنکه خودشان را با نام سرزمین‌های غربی بشناسند صدای آب و روشنایی ستاره‌ها را می‌شناختند. اورومه در شکار به آنان رسید. کسانی که از سایه و سواران هراس داشتند دعوت او را یکسان نپذیرفتند. برای داوری دربارهٔ غرب سه نماینده به آمان رفتند.",["س۳"]],[0,"کدام گروه دعوت را پذیرفت؟","اینگوه، فینوه و الوه از دیدار غرب برگشتند. گروه‌هایی که راه افتادند در روایت کوچ بزرگ الدار خوانده شدند. آواری از رفتن سر باز زدند. پس هر الفی که بعدها در شرق زندگی می‌کند الزاماً آواری نیست. ممکن است راه را آغاز کرده باشد و در یکی از منزل‌ها مانده باشد یا حتی از آمان بازگشته باشد.",["س۳","س۵"]],[0,"چرا همهٔ تلری به یک ساحل نرسیدند؟","هنگام روبه‌رو شدن با کوه‌های مه‌آلود، گروهی به رهبری لنوه در امتداد رود به جنوب رفتند. جدایی دیگری در غرب کوهستان روی داد. الوه در جنگل به ملیان رسید و کسانی از مردمش به جست‌وجوی او ماندند. آنان و دیگر تلریِ بلریاند بخشی از تاریخ سیندار شدند.",["س۳","س۴"]],[0,"ساحل‌نشینان و کشتی‌سازان","اولمو از جزیره برای عبور دادن گروه‌ها استفاده کرد. بخشی از تلری به آمان رسیدند و در آلکوآلونده خانه ساختند. در سوی دیگر دریا مردم گیردان در بندرهای فالاس ماندند. هر دو با کشتی و دریا شناخته می‌شوند، اما آسیب دیدن یکی در آمان و دیگری در بلریاند دو رخداد مستقل است.",["س۵","س۱۰"]],[1,"چرا گالادریل هم نولدو است و هم از خویشاوندان تلری؟","تعلق خانوادگی از هر دو سوی پدر و مادر می‌آید. پدرش فینارفین پسر فینوه بود و مادرش ائارون دختر اولوه. برای فهمیدن موضع او هنگام شورش نولدور باید این دو پیوند را با تفاوت روایت‌های مربوط به خروجش در نظر گرفت.",["س۵","س۹"]]]},
"w14":{"name":"آدمیان، اداین و انتخاب نیمه‌الف‌ها","title":"رد دو خاندان از بلریاند تا ازدواج آرون و آراگورن","en":"Edain Peredhil mortality","other":"اداین،دو پیوند خانوادگی،انتخاب فرزندان،اتحاد دوباره","ids":[115,116,117,120,119,118,158,202,1,22,21,5,4],"g":5,"path":["اداین","دو پیوند خانوادگی","انتخاب فرزندان","اتحاد دوباره"],"parts":[[0,"از شرق تا آواز فینرود","در روایت سیلماریلیون آدمیان در هیلدورین بیدار شدند. کتاب عمدهٔ گذشتهٔ شرقی آنان را باز نمی‌گوید. نخستین برخوردی که فینرود با قوم بئور دارد پس از مهاجرت آنان روی می‌دهد. برای همین تاریخ نخستین تماس با الدارِ بلریاند را نباید تاریخ پیدایش انسان به حساب آورد.",["س۱۲","س۱۷"]],[0,"سه خاندان و چند سرنوشت","خاندان بئور با دورتونیون پیوند خورد. هالت مردمان خود را پس از حمله و مرگ نزدیکانش به طرف غرب برد و برتیل خانهٔ هالادین شد. خاندان هادور در دورلومین جای گرفت. پیمان‌های محلی این مردمان تعیین کرد در نبردهای بزرگ از کدام راه دفاع کنند و فرزندانشان پس از شکست به کجا پناه ببرند.",["س۱۷","س۲۰"]],[0,"دو راه تا یک خانه","برن و لوتین پدر و مادر دیور بودند. دختر دیور، الوینگ، از ویرانی دوریات جان برد. در گوندولین، تور و ایدریل صاحب پسری به نام ائارندیل شدند. در دهانه‌های سیریون بازماندگان این دو فاجعه به هم رسیدند. فرزندان الوینگ و ائارندیل از هر دو راه با خاندان‌های اداین پیوند دارند.",["س۱۹","س۲۳","س۲۴"]],[0,"رودخانه در دو شاخه","الروس زندگی آدمیان را برگزید و نخستین شاه نومه‌نور شد. عمر دراز او همچنان پایان داشت. الروند در سرنوشت الف‌ها شریک شد. در طول عمر یک برادر، نسل‌های متعددی بر تخت برادر دیگر نشستند. وقتی آراگورن در ریوندل بزرگ می‌شود، میزبانش برادر نیای دور اوست.",["س۲۴","پا","ش"]],[1,"آیا هر دورگه‌ای می‌توانست سرنوشتش را عوض کند؟","اختیار مربوط به خاندان ائارندیل را باید در حدود حکمی خواند که دربارهٔ همان خانواده روایت شده است. برای فرزندان الروند رفتن یا ماندن پیامد ویژه دارد. فرزندان الروس با هر نسل دوباره سر یک دوراهی یکسان قرار نمی‌گیرند. کوشش شاهان نومه‌نور برای گریز از مرگ از همین‌جا معنای تلخش را پیدا می‌کند.",["پا"]]]},
"w15":{"name":"دورف‌ها، انت‌ها و حق زیستن","title":"وقتی کارگاه آئوله به جنگل یاوانا می‌رسد","en":"Dwarves Ents Eagles","other":"ساخت،بیداری،برخورد منافع،پاسداری","ids":[101,102,98,689,927,23,11,16,18,8,12,25,26,44,52],"g":5,"path":["ساخت","بیداری","برخورد منافع","پاسداری"],"parts":[[0,"هفت پدر در انتظار","آئوله دورف‌ها را برای جهانی ساخت که هنوز زیر تهدید ملکور بود. سختی و توان تاب آوردن به همین دوره مربوط می‌شود. پس از پذیرفته شدنشان آنان را به خواب سپرد تا پیش از نخست‌زادگان پا به تاریخ نگذارند. میان تاریخ ساخت و تاریخ بیداری باید فاصله گذاشت.",["س۲"]],[0,"پرسش یاوانا از مانوه","یاوانا در نگرانی از آیندهٔ گیاهان از تفاوت درخت با جانور سخن می‌گوید. جانور می‌تواند بگریزد یا دفاع کند. درخت ریشه دارد. مانوه در بازگشت به موسیقی پیوند اندیشهٔ یاوانا با صداهای دیگر را به یاد می‌آورد. پاسخ، خبر آمدن شبانان درختان و عقاب‌های بزرگ است.",["س۲"]],[0,"چه کسی زبان را آموخت؟","درخت‌ریش از علاقهٔ الف‌ها به بیدار کردن میل سخن گفتن در موجودات یاد می‌کند. در این خاطره توجه به زبان مهم است. انت‌ها برای نام‌های خود داستانی بلند دارند، چون نام با سال‌هایی که زیسته‌اند رشد می‌کند. این شیوهٔ شناخت با شتاب سارومان در بریدن و سوزاندن جنگل ناسازگار است.",["د۳.۴"]],[0,"شورایی که زمان می‌خواست","مری و پیپین خبرهایی از بیرون جنگل آوردند. انت‌ها پس از گردهمایی تصمیم گرفتند به آیزنگارد بروند. برای شکستن سازه‌هایی که ابزار معمولی تابشان را نداشتند از نیروی خود و از آب بهره گرفتند. همان ریشه داشتن که در آغاز نشانهٔ آسیب‌پذیری بود، در اینجا انگیزهٔ دفاع از یک خانه شد.",["د۳.۴","د۳.۹"]],[1,"آیا کار دورف همیشه با پاسداری از طبیعت در تضاد است؟","گیملی غارهای پشت دژ شاخ‌آواز را به چشم گنجی می‌بیند که دست زدن به آن باید زیبایی پنهانش را آشکار کند. از لگولاس می‌خواهد پیش از داوری آنجا را ببیند و خود نیز به دیدار جنگل تن می‌دهد. این پیمان کوچک صورت دیگری از رابطهٔ صنعت و رویش را نشان می‌دهد.",["د۳.۸","پا"]]]},
"w16":{"name":"سیلماریل‌ها و سفر نور","title":"چگونه نوری از والینور به دست سم در تونل شلوب رسید؟","en":"Silmarils Phial light","other":"دو درخت،گوهر،ستاره،شیشهٔ گالادریل","ids":[99,113,112,114,115,116,117,151,121,158,118,730,0,10,24],"g":5,"path":["دو درخت","گوهر","ستاره","شیشهٔ گالادریل"],"parts":[[0,"محفظه‌ای که راز ساختش گم شد","فئانور نور درختان را چنان در سه گوهر گرد آورد که درون پوسته‌ای سخت همچنان زنده می‌نمود. واردا آنها را تقدیس کرد. با خشک شدن درختان، یگانگی گوهرها معنای تازه‌ای یافت. یاوانا می‌توانست به کمک نور درونشان برای احیای درختان بکوشد، ولی این کار مستلزم شکستن اثر بود.",["س۷","س۸"]],[0,"بهای خواستگاری","وقتی تینگول گوهری از تاج مورگوت خواست، امید داشت برن دیگر بازنگردد. او در عمل خاندان خود را وارد منازعه‌ای کرد که پسران فئانور با سوگند ادامه می‌دادند. برن یک گوهر برید. کوشش برای بریدن دومی کارد را شکست و زمان گریز را کوتاه کرد.",["س۹","س۱۹"]],[0,"از دست برن تا گردن دیور","کارخاروت دست برن را با گوهر بلعید. شکار گرگ و بازیابی سیلماریل تازه آغاز سرگذشت آن در دوریات بود. قرار دادن گوهر در گردنبند دورف‌ها به اختلاف بر سر مالکیت کشید. پس از کشته شدن تینگول و بازپس‌گیری گردنبند، یادگار از برن و لوتین به دیور رسید.",["س۱۹","س۲۲"]],[0,"سه مقصد","الوینگ گوهر خانواده را به ائارندیل رساند. آن دو از راهی که دریانوردان دیگر در آن ناکام مانده بودند به غرب رسیدند. در پایان جنگ خشم دو گوهر باقی‌مانده دوباره به دست پسران فئانور افتاد. مایدروس با یکی در ژرفای آتش فرو رفت و ماگلور دیگری را به دریا انداخت. سومی در آسمان دیده می‌شد.",["س۲۴"]],[1,"آیا فرودو خود سیلماریل را حمل می‌کرد؟","گالادریل نور ستارهٔ ائارندیل را در آب چشمه‌اش گرد آورد. شیشه‌ای که به فرودو داد حامل بازتاب آن نور بود. در تاریکی گذرگاه، سم با به یاد آوردن قصه‌های قدیم خود و فرودو را در ادامهٔ همان روایت می‌یابد. فاصلهٔ میان جسم گوهر و نور آن برای فهمیدن این پیوند اهمیت دارد.",["ی۲.۸","د۴.۹","د۴.۱۰"]]]},
"w17":{"name":"حلقه‌های قدرت و جهان نادیدنی","title":"از صنعت ارگیون تا پایان قدرت سه حلقه","en":"Rings of Power Unseen Nazgul","other":"آموزش،ساخت،سلطه،زوال","ids":[3,34,0,1,7,2,6,4,16,9,13,10,24,12,950,49,59],"g":5,"path":["آموزش","ساخت","سلطه","زوال"],"parts":[[0,"خواست سازندگان چه بود؟","الف‌های ارگیون زیبایی غرب را به یاد داشتند و در عین حال حاضر نبودند جایگاه و آثار خود در سرزمین میانه را رها کنند. وعدهٔ حفظ داشته‌ها و افزودن بر مهارت برای چنین گروهی جذاب بود. سائورون در صورت آموزگار آمد. بی‌اعتمادی گیل‌گالاد و الروند مانع پذیرفته شدن او در میان صنعتگران نشد.",["ح","ک"]],[0,"ترتیب ساخت و ترتیب واگذاری","سه حلقه را کله‌بریمبور بی‌دخالت مستقیم سائورون ساخت. حلقهٔ یگانه بعدتر در کوه هلاکت ساخته شد. با گذاشتن آن بر دست، منظور سائورون آشکار شد و الف‌ها حلقه‌هایشان را کنار گذاشتند. هفت و نه را با کسانی به یاد می‌آوریم که سرانجام آنها را گرفتند. این شمارش به تنهایی ترتیب کار در کارگاه را نشان نمی‌دهد.",["ح","پب"]],[0,"یک ابزار و چند اثر","نه مرد بزرگ به تدریج زیر سلطهٔ یگانه رفتند و به اشباح حلقه بدل شدند. دورف‌ها به این صورت محو نشدند، ولی آز گنج و خشم بر سر دارایی برای آنان فاجعه ساخت. برخی حلقه‌هایشان در آتش اژدهایان از میان رفت و سائورون برخی را بازپس گرفت.",["ح","پا"]],[0,"ودرتاپ از دو سو","وقتی فرودو در ودرتاپ حلقه را بر دست می‌گذارد چهره و پوشش سواران را آشکارتر می‌بیند. هم‌زمان برای آنان آشکارتر می‌شود. تیغهٔ مورگول خطری مستقل دارد. تکهٔ باقی‌مانده در زخم اگر به قلب برسد می‌تواند او را به جهان اشباح بکشاند. به همین علت وقتی حلقه در جیب اوست باز هم باید به ریوندل برسد.",["ی۱.۱۱","ی۲.۱"]],[1,"چرا دارندگان سه حلقه نابودی یگانه را پذیرفتند؟","پایان حکومت سائورون به بهای از دست رفتن امکان حفظ ریوندل و لورین به صورت گذشته بود. در شورا راه مطمئنی برای نگاه داشتن آن قدرت و در عین حال دور ماندن از سلطهٔ او پیدا نشد. گالادریل این بها را هنگام رد پیشنهاد فرودو می‌شناسد. عزیمت از بندرگاه‌ها پیامد همان انتخاب است.",["ی۲.۲","ی۲.۷","ب۶.۹"]]]},
"w18":{"name":"نومه‌نور و دگرگونی راه غرب","title":"چرا رفتن به آمان عمر انسان را تغییر نمی‌داد؟","en":"Akallabeth Straight Road Númenor","other":"هدیهٔ جزیره،منع سفر،شکست ناوگان،راه مستقیم","ids":[202,39,5,4,3,6,1,7,9,10,24,11,23,48,380,61],"g":5,"path":["هدیهٔ جزیره","منع سفر","شکست ناوگان","راه مستقیم"],"parts":[[0,"کوهی در مرکز جزیره","نومه‌نور میان سرزمین میانه و آمان به اداین داده شد. در مرکز جزیره منل‌تارما قرار داشت. بر فراز آن برای نیایش ارو پرستشگاهی از سنگ نساختند. آیین‌هایی که شاه در سکوت مردم برگزار می‌کرد را می‌توان با معبدی سنجید که در روزگار نفوذ سائورون در پایتخت بنا شد.",["ن","نو"]],[0,"راه شرق و حد غرب","منع والار به سفر دریایی در همهٔ جهت‌ها مربوط نمی‌شد. در غرب نباید آن‌قدر پیش می‌رفتند که ساحل خود از دیده برود. در شرق، آلداریون بندر و پیوندهایی ساخت که برای گیل‌گالاد ارزش دفاعی داشتند. بعدها این مناسبات در بخش‌هایی از ساحل به مطالبهٔ خراج و فرمانروایی بر مردم محلی تغییر یافت.",["ن","آ"]],[0,"ترس از سپردن عصا","شاهان نخستین می‌توانستند پیش از فرسودگی کامل از پادشاهی و زندگی دست بکشند. با گذشت نسل‌ها نگاه داشتن عصا تا دم مرگ و بنای آرامگاه‌های بزرگ‌تر نشانهٔ تغییر نگاه به میرایی شد. نام سرزمین نامیرایان رابطهٔ علت و معلول را وارونه به گوش بعضی شاهان می‌رساند. ساکنان آمان دلیل نام آن بودند.",["ن","ش"]],[0,"فرورفتن جزیره و راه مستقیم","پس از لشکرکشی شاه، نومه‌نور در دریا ناپدید شد. در چارچوب روایت آکالابت، دریانوردی که در مسیر عادی به غرب برود سرانجام از سوی دیگر جهان بازمی‌گردد. راه مستقیم به غرب کهن در دسترس کشتی‌های عادی نیست. این تغییر را باید هنگام مقایسهٔ نقشهٔ دوران دوم و سوم در نظر گرفت.",["ن"]],[1,"فرودو در غرب جاودانه شد؟","اجازهٔ عبور حاملان حلقه پاسخی به رنج و نیاز به آرامش بود. در نامهٔ ۲۴۶ تالکین از امکان بهبود و اندیشیدن پیش از مرگ سخن می‌گوید. سرشت فانی فرودو با رسیدن کشتی عوض نمی‌شود. حتی برای چنین استثنایی باید میان مقصد سفر و سرنوشت مسافر فرق گذاشت.",["ب۶.۹","ن۲۴۶"]]]},
"w19":{"name":"تقدیر، سوگند و حدود پیشگویی","title":"از نفرین هورین تا سخن گلورفیندل دربارهٔ شاه جادوپیشه","en":"Doom oaths prophecy","other":"گفته،برداشت،تصمیم،پیامد","ids":[689,112,113,115,120,119,116,117,21,13,10,24,25,30,950,166],"g":5,"path":["گفته","برداشت","تصمیم","پیامد"],"parts":[[0,"سه نوع سخن دربارهٔ آینده","فئانور و پسرانش خود را به پیگیری گوهرها متعهد می‌کنند. در ساحل شمالی، سخنگوی والار پیامد راهی را که برگزیده‌اند اعلام می‌کند. فینارفین راه بازگشت را در پیش می‌گیرد. وقتی یک هشدار به گوش چند نفر می‌رسد و آنان راه‌های جدا انتخاب می‌کنند، داستان اجازه می‌دهد فرق سوگند و اعلام سرنوشت را ببینیم.",["س۹"]],[0,"نفرین به مثابه ابزار جنگ","مورگوت می‌خواهد هورین باور کند که هیچ راهی برای خانواده‌اش بیرون از ارادهٔ او نمی‌ماند. در میدان واقعی دشمنان از گمراه کردن، پنهان کردن خبر و تأخیر بهره می‌گیرند. وقتی گلائورونگ تورین را از پی گرفتن اسیران بازمی‌دارد، ترس پسر برای مادر و خواهرش بخشی از سازوکار دام است.",["س۲۰","س۲۱"]],[0,"پیمانی که به یاری نرسید","مردان کوهستان به ایسیلدور سوگند خورده بودند و هنگام نیاز به جنگ نرفتند. پس از سده‌ها، آراگورن در مقام وارث پیمان از راه مردگان عبور کرد. در روایت کتاب خدمت آنان با تسلیم ناوگان در پلارگیر تمام شد. آزادی پس از انجام تعهد، بخش پایانی ماجراست.",["پا","ب۵.۲"]],[0,"چیزی که ائارنور شنید","پس از شکست آنگمار، گلورفیندل ائارنور را از دنبال کردن دشمن بازداشت و از مرگ دور او سخن گفت. در پله‌نور، مری با تیغه‌ای از دشمنان روزگار آنگمار ضربه زد و ائوین ضربهٔ نهایی را فرود آورد. دانستن پایان داستان به خواننده امکان می‌دهد معنی گفته‌ای بسیار قدیمی را دوباره بسنجد.",["پا","ب۵.۶"]],[1,"آیا سقوط گالوم از پیش برای فرودو معلوم بود؟","فرودو خطر سوگند به حلقه را می‌فهمید و هشدار داد که حلقه می‌تواند پیمان را به زیان گالوم برگرداند. این با دانستن اتفاقی که دقیقاً در لبهٔ شکاف خواهد افتاد فرق دارد. بخشش بیلبو، ترحم سم، عهد گالوم و ناتوانی نهایی فرودو را باید کنار هم خواند.",["د۴.۱","ب۶.۳","ن۲۴۶"]]]},
"w20":{"name":"از روایت نخست تا نوشته‌های متأخر","title":"راه تشخیص نسخه‌های ناسازگار، دانسته‌های راوی و افزوده‌های اقتباس","en":"Myths transformed textual history adaptations","other":"پرسش،متن پایه،روایت جایگزین،اقتباس","ids":[0,1,2,3,6,7,12,22,28,32,27,29,30,31,34,39,118,158,330,1030],"g":5,"path":["پرسش","متن پایه","روایت جایگزین","اقتباس"],"parts":[[0,"دو پاسخ به سن خورشید","در سیلماریلیون منتشرشده، ماه و خورشید از آخرین گل و میوهٔ دو درخت پدید می‌آیند. در طرح‌هایی از نوشته‌های متأخر، تالکین پیامد وجود خورشیدی کهن‌تر و جهانی از آغاز گرد را بررسی می‌کند. اگر زمان بیداری اقوام را از طرح اول برداریم و مسیر حرکت آسمان را از طرح دوم، به روایتی می‌رسیم که هیچ‌یک از دو متن به تنهایی نگفته‌اند.",["س۱۱","دگ"]],[0,"دو پدر در یک خانه نمی‌گنجند","دربارهٔ گیل‌گالاد، روایت چاپ‌شده او را پسر فینگون معرفی می‌کند. یادداشت‌های منتشرشده در مردمان سرزمین میانه راه دیگری از شاخهٔ اورودرت نشان می‌دهند. در شجره‌نامه هر خط باید برچسب نسخهٔ خودش را داشته باشد. اختلاف دربارهٔ پدر مانع شرح دادن مرگ او در اتحاد واپسین نمی‌شود.",["س۱۸","ش‌ف"]],[0,"وقتی زندگی‌نامه چند آغاز دارد","در نوشته‌های گالادریل، چگونگی خروج او از آمان و پیشینهٔ کله‌بورن ثابت نمی‌ماند. قصه‌های ناتمام گزارش ویراستار از چند مرحلهٔ کار را در کنار متن‌ها می‌آورد. اگر بخشی از هر روایت را به قطعه‌ای از روایت دیگر بچسبانیم، ممکن است یک مسافر هم از یخ گذشته باشد و هم همان سفر را با کشتی انجام داده باشد.",["ک","س۹"]],[0,"اصلاح نسخه درون خود داستان","دو صورت ماجرای معماهای بیلبو نمونه‌ای ویژه است. تغییر متن هابیت با توضیحی در پیش‌درآمد ارباب حلقه‌ها پیوند می‌خورد که به گفته‌های متفاوت خود بیلبو توجه می‌دهد. در چنین موردی تفاوت چاپ‌ها در دنیای داستان هم معنایی پیدا کرده است. این توضیح را نمی‌توان به هر ناسازگاری تعمیم داد.",["پیش","ه۵"]],[1,"کدام تصویر برای شناخت شخصیت مناسب است؟","برای شناخت دختر هلم در تاریخ روهان باید از پیوست الف آغاز کرد. انیمیشن به او نام و نقش تازه‌ای می‌دهد. در صحنهٔ تالار زرین فیلم دو برج نیز شکل نمایش رهایی تئودن با بازگویی کتاب تفاوت دارد. تصویر یک بازیگر سند انتخاب اقتباس است. هنگام خواندن پرترهٔ خیال‌پردازانه هم باید به همین اندازه مراقب مرز تصویر و توصیف نوشتاری بود.",["پا","فیل۲","هرا"]]]}})
const strands414={"l689":[[1,11,5,18],[98,101,112],[0,"چرا چکش در هوا ماند؟","از همهٔ جاهایی که می‌توان حضور ارو را جست، یکی کارگاهی دور از نگاه دیگران است. آئوله در آنجا با شاگردانی سخن می‌گوید که خود ساخته است. ارو از او می‌خواهد لحظه‌ای توجهش را از آنها برگیرد. همین آزمایش کوچک فاصلهٔ میان ساختن و بخشیدن زندگی را آشکار می‌کند. برای فهم اینکه چرا آفریدگار جهان به کار یک آموزگار بی‌تاب توجه دارد باید به پیش از نخستین صدا برگشت.",["م","س۲","ن"]],[0,"سه بار که پاسخ یکسان نبود","هنگام ناهماهنگی ملکور، ارو مضمون تازه پیش می‌نهد و خوانندگان هنوز باید بخوانند. در برابر آئوله، پیشنهاد پس گرفتن کار را می‌پذیرد و ساخته‌ها به خواست خود از ضربه عقب می‌کشند. در ساحل آمان، پس از واگذاری فرمانروایی از جانب والار، خود شکل جهان تغییر می‌کند. در اولی مسئله سهم هر صداست، در دومی آزادی شاگرد و در سومی مرزی که فرمانروایان مجاز به تغییرش نبودند.",["م","س۲","ن"]]],"l112":[[1,8,12,16],[98,113,114,730],[0,"فاصلهٔ خلأ تا دروازهٔ آهنی","در نخستین تصویر، ملکور تنهاست و در پی چیزی می‌گردد که با آن به هرچه تصور می‌کند جان ببخشد. در یکی از آخرین تصویرها باز تنهاست. سراسر شمال به او تعلق دارد و یک سوار بیرون دروازه نامش را به خواری می‌برد. میان این دو لحظه چه بر سر توانایی او آمده که باید بسنجد بیرون رفتن از دژ به خطرش می‌ارزد یا نه؟",["م","س۳","س۸","س۱۸","س۲۴","ر"]],[0,"سه فرمانده در سه میدان","در محاصرهٔ اوتومنو، تولکاس خود ملکور را به زمین زد. قرن‌ها بعد در بلریاند، سائورون جزیرهٔ تور سیریون را تصرف کرد و گوتموگ، سالار بالروگ‌ها، در نبرد اشک‌های بی‌شمار در شکست سپاه الف‌ها سهم داشت. در حملهٔ آخرِ غرب، ائونوه پرچم‌دار سپاه مخالف بود. هیچ‌کدام از این گزارش‌ها صحنه‌ای از دوئل ائونوه با مورگوت به دست نمی‌دهد. نشانهٔ فرسودگی خود مورگوت را باید در پای زخمی و در وحشتش از نبرد تن‌به‌تن دید.",["م","س۳","س۸","س۱۸","س۲۴","ر"]]],"l98":[[2,9,11,18],[112,99,100,730],[0,"آنچه از بلندترین قله پیدا نبود","قلهٔ تانیکوئتیل جای دیدن دریاست و دشت‌های دور. مشکل مانوه آن روز که ملکور را پیش او آوردند دیدن فاصله‌های دور نبود. برادرش زانو زده بود و از همکاری حرف می‌زد. برای داوری باید چیزی را می‌شناخت که در خودش تجربه نکرده بود. یک فرمانروا تا کجا حق دارد کسی را که دوران محکومیتش تمام شده همچنان اسیر نگه دارد؟",["م","س۶","س۷","س۹","ن"]],[0,"اعتراض تولکاس و هشدار اولمو","تولکاس فراموش نکرده بود که برای دستگیری ملکور چه جنگی لازم شده است. اولمو نیز فریب ظاهر آشتی‌جوی او را نخورد. مانوه در آغاز ماندن ملکور در محدودهٔ والمار را خواست. پس از آن‌که رفتار او مدتی بی‌عیب نمود، مجال رفت‌وآمدش بیشتر شد. نتیجهٔ تصمیم در تیریون پیدا شد، وقتی همسایه‌ها گفتاری را که از یک منبع شنیده بودند گمان خود پنداشتند. مانوه این بار فئانور را به داوری فراخواند و فرمان جست‌وجوی دروغ‌پرداز را داد.",["م","س۶","س۷","س۹","ن"]]],"l99":[[2,4,13,16],[98,118,10,24],[0,"نامی که سوار سیاه شنید","در شایر صدای الف‌های رهگذر سوار سیاه را دور می‌کند. فرودو از میان واژه‌های آوازشان نام البِرت را بازمی‌شناسد. در زبان سینداری این نام ملکهٔ ستارگان است. برای هابیتی که هنوز به بری هم نرسیده، دانستن یک نام راهی به تاریخ نخستین مردمی می‌گشاید که زیر آسمانِ بی‌خورشید به خود آمدند.",["س۳","ی۱.۳","ی۱.۱۱","د۴.۱۰"]],[0,"ودرتاپ و برجی در موردور","در ودرتاپ فرودو همان نام را به هنگام ضربه زدن به سوار بر زبان آورد. آراگورن وقتی نتیجه را بررسی کرد میان اثر نام و اثر تیغه فرق گذاشت. بعدها در گذرگاه شلوب، سم با شیشه‌ای در دست کلماتی را بر زبان راند که زبانشان را درست نمی‌دانست. اکنون نور ستاره، خاطرهٔ آواز الف‌ها و شجاعت یک باغبان در یک صحنه جمع می‌شوند. در هیچ‌یک از این دو صحنه لازم نیست برای واردا حضور جسمانی در میدان فرض کنیم.",["س۳","ی۱.۳","ی۱.۱۱","د۴.۱۰"]]],"l100":[[2,6,11,13],[98,121,118,119],[0,"دو پیام، دو پناهگاه","فینرود و تورگون در سفری کنار سیریون خوابیدند. هر دو با احساسی از خطر برخاستند و تا مدتی از آنچه در رؤیا دیده بودند به هم چیزی نگفتند. اولمو در یک شب دو راه برای آینده باز کرده بود. یکی به غارهای کنار ناروگ می‌رسید و دیگری به دشتی در میان کوه‌ها. آن دو شهر را می‌توان با سرنوشت آخرین پیام‌هایی که از دریا آمد سنجید.",["س۱۵","س۲۱","س۲۳","ت"]],[0,"وقتی شنیدن با پذیرفتن فرق دارد","گلمیر و آرمیناس به نارگوتروند رسیدند و هشدار دادند راه آشکار ورود دشمن را از میان بردارند. تورین که پل را لازمهٔ جنگ در دشت می‌دانست در برابر اندرز ایستاد. در گوندولین، تور با راهنمایی وورونوه به شهری رسید که زرهش سال‌ها پیش برای آن سفر کنار گذاشته شده بود. تورگون هم دل از ساخته‌اش نکند. امیدی که باقی ماند از راه دیگری گذشت، از گذرگاه پنهان ایدریل و کودکی که بعدها به دریا رسید.",["س۱۵","س۲۱","س۲۳","ت"]]],"l101":[[2,11,15,17],[689,3,12,23],[0,"استادی در انتظار نخستین پرسش","آئوله می‌دانست چگونه از درون زمین چیزهایی بیرون بکشد که وجودشان را کسی حدس نمی‌زد. انتظار دشوارتر از ساختن بود. می‌خواست روبه‌روی کسی بنشیند و هنرش را بیاموزد. در خلوت دورف‌ها را ساخت و به آموزش زبان پرداخت. هنوز یک پرسش باقی بود. اگر شاگرد فقط همان چیزی را می‌گفت که استاد به ذهنش می‌آورد، آیا گفت‌وگویی بینشان روی داده بود؟",["س۲","و","ح","ا"]],[0,"دو شاگردی که از استاد جدا شدند","سائورون در آغاز از مایار آئوله بود. بعدها در ارگیون از میل استادکاران به دانستن استفاده کرد تا ابزار پیوند دادن اراده‌ها به خواست خویش بسازد. کورومو که به نام سارومان به شرق آمد نیز به آئوله وابسته بود. او در اورتانک از مطالعهٔ آثار رقیب به تقلید از او رسید. سرگذشت این دو یک لحظهٔ کارگاه را برجسته می‌کند. استاد پذیرفت از حق مالکیت بر ساخته‌اش بگذرد. شاگردانش توانایی شکل دادن را تا قلمرو تصمیم دیگران گسترش دادند.",["س۲","و","ح","ا"]]],"l121":[[3,12,13,16],[151,117,116,158],[0,"جنگلی که مانع گذشت زمان نشد","همراهان الوه در جست‌وجوی شاهشان بودند و دسته‌های بزرگی از تلری تصمیم داشتند پیش از دیر شدن راهی غرب شوند. در همان مدت، الوه و ملیان در نان الموت بی‌حرکت ایستاده بودند. برای آن دو، دیدار آغاز یک زندگی بود. برای کسانی که بیرون جنگل منتظر بودند، طول این دیدار به جدایی یک قوم انجامید.",["و","س۴","س۱۰","س۱۹","س۲۲"]],[0,"سه راه از مرز دوریات","حصار ملیان اجازه نمی‌داد بیگانگان هر زمان که خواستند به قلمرو وارد شوند. برن از آن گذشت و سرگذشت لوتین را تغییر داد. کارخاروت با قدرت سوزانی که در درونش بود از همان مرز گذشت و خطر را به قلب کشور آورد. پس از مرگ تینگول، ملیان حفاظت را کنار گذاشت و رفت. آنچه پیش‌تر استثنا بود حالا به آسیب‌پذیری پایدار بدل شد. هیچ جانشینی در منگروت با به ارث بردن تاج، توانایی ملیان را به ارث نبرد.",["و","س۴","س۱۰","س۱۹","س۲۲"]]],"l730":[[3,9,12,16],[3,112,98,118],[0,"مردی که باید از برابر داور کنار می‌رفت","در پایان جنگ، سائورون در برابر کسی سر فرود آورد که پرچم سپاه پیروز را در دست داشت. ظاهر ماجرا به پایان یک دادگاه می‌ماند. با این همه، کسی که می‌توانست از غرب فرمان بیاورد اکنون حکم بخشایش صادر نکرد. برای پیدا کردن دلیل باید دو بار به سرگذشت ائونوه برگشت، یک بار در فهرست مایار و بار دیگر هنگام ورود یک دریانورد به آمان.",["و","س۲۴","ح"]],[0,"سه درخواست در پایان یک دوران","ائارندیل برای دو تبار یاری می‌خواست و ائونوه او را برای حضور نزد والار فراخواند. پسران فئانور جواهرها را می‌خواستند و پاسخ شنیدند که ادعایشان باید در غرب بررسی شود. سائورون هم باید خود را به مانوه می‌سپرد. در ماجرای گوهرها حتی وقتی دزدها در محاصره افتادند ائونوه اجازهٔ کشتنشان را نداد. این سه تصمیم نمونه‌هایی از فرمانبری و حدود نمایندگی‌اند. از توصیف مهارت جنگی او نمی‌توان حکم قطعی دربارهٔ دستگیری اجباری یک مایا یا نتیجهٔ نبردی فرضی بیرون کشید.",["و","س۲۴","ح"]]],"l3":[[8,12,17,18],[112,730,34,39,4,2],[0,"رد پای یک صنعتگر در سه شکست","برای پیدا کردن سائورون می‌شود از سه چیز به جا مانده آغاز کرد. نخست برجی در جزیره که لوتین ویرانش کرد. سپس معبدی در نومه‌نور که همراه جزیره فرورفت. سرانجام باراد دور که تا وقتی حلقه باقی بود پی‌هایش را نمی‌شد از میان برد. در هر سه مکان او با ابزاری متفاوت اختیار دیگران را گرفته بود. هر بار هم بخشی از امکاناتش را در گریز جا گذاشت.",["ر","س۱۹","ن","ح","ی۲.۲","ب۶.۳"]],[0,"چرا چشم به دروازهٔ سیاه دوخته بود؟","سائورون نشانه‌هایی داشت که به ظاهر یکدیگر را تأیید می‌کردند. هابیتی در سنگ اورتانک دیده شده بود. وارث ایسیلدور با شمشیر بازساخته خود را نشان داده بود. سپاهی کوچک پس از پیروزی به طرف موردور می‌آمد. اگر فرمانده‌ای تازه می‌خواست شتاب‌زده از حلقه استفاده کند، رفتارش چه تفاوتی با این داشت؟ پاسخ را تنها زمانی دریافت که فرودو حلقه را در کوه به دست کرد. نزگول را فراخواند، اما فاصله‌ای که همواره محافظش بود حالا مانع رسیدن به موقع می‌شد.",["ر","س۱۹","ن","ح","ی۲.۲","ب۶.۳"]]],"l2":[[3,9,12,17],[3,12,7,8,10],[0,"دو مسافر در بری","پیش از آنکه در خانهٔ بیلبو دورف‌ها یک‌به‌یک از راه برسند، تورین و گندالف در بری به هم برخورده بودند. تورین به بازپس‌گیری خانه‌اش می‌اندیشید. ذهن گندالف درگیر شمالی بود که اگر جنگ تازه‌ای در می‌گرفت ممکن بود میان اژدها و قدرت دول گولدور بی‌پناه بماند. برای پیوند زدن این دو نگرانی او دست به انتخاب عجیبی زد. سراغ هابیتی رفت که سال‌ها بود سفری نکرده بود.",["ا","ق","ی۲.۵","د۳.۵","ن۱۵۶"]],[0,"فاصلهٔ مرگ تا بازگشت به کار","از زیراک‌زیگیل تا جنگل فنگورن بخشی از سفر در گزارش خود گندالف است و بخشی در شناخت تدریجی دوستانش. گوایهیر او را به لورین برد. در آنجا جامهٔ سفید پوشید و هنگامی که به سه شکارچی رسید ابتدا نام قدیمش را چنان شنید که گویی مدت‌ها از آن دور بوده. مأموریت اکنون روشن‌تر بود. باید به درباری می‌رسید که خبرهایش را گریما غربال می‌کرد و به شهری که فرمانروایش امید را از دست می‌داد.",["ا","ق","ی۲.۵","د۳.۵","ن۱۵۶"]]],"l113":[[4,13,16,19],[114,112,151,158],[0,"پسری که مادرش برنگشت","میریل پس از زادن فئانور نیروی خود را از دست داد و از بازگشت به تن سر باز زد. با ازدواج دوبارهٔ فینوه، فرزند ارشد در خانه‌ای بزرگ شد که پدر را بسیار دوست می‌داشت و با برادران ناتنی بر سر جایگاه خود در آن آسوده نبود. سال‌ها بعد وقتی ملکور در گوشش از غصب قدرت گفت، لازم نبود حس رقابت را از ابتدا در او بسازد.",["س۶","س۷","س۹","س۱۳"]],[0,"میراث آتشی در لوسگار","مایدروس پرسید نخست کدام کشتی برای آوردن دوستش فینگون بازمی‌گردد. فئانور دستور داد کشتی‌ها را بسوزانند. پسر از جمع آتش‌افروزان کنار کشید. اندکی بعد پدر که در تعقیب دشمن از سپاهش پیشی گرفته بود به محاصرهٔ بالروگ‌ها افتاد. فرزندان او را از میدان بیرون آوردند و در آستانهٔ مرگ بار دیگر خود را به دنبال کردن سوگند متعهد دیدند. مایدروس برای جبران آتش زدن کشتی‌ها می‌توانست تاج را واگذارد، اما هنوز باید با آن تعهد زندگی می‌کرد.",["س۶","س۷","س۹","س۱۳"]]],"l114":[[1,2,13,19],[113,112,0,120],[0,"کسی که به قول خود ماند","در برابر والار، فینگولفین دست دوستی به طرف برادر دراز کرد و پذیرفت که در پی او برود. وقتی نولدور برای کوچ جمع شدند، بسیاری فرمانده دیگری جز فینگولفین نمی‌خواستند. او هم میل نداشت مردمش را به تنهایی به دست تصمیم‌های شتاب‌زدهٔ فئانور بسپارد. آن وعده با مسئولیت نگهداری از جمعیتی بزرگ‌تر درآمیخت و تا کنارهٔ یخ‌های شمالی همراهش آمد.",["س۹","س۱۳","س۱۸"]],[0,"هزینه‌ای که هیچ تاجی جبران نکرد","در خانهٔ تورگون، پسر فینگولفین، خاطرهٔ راه با مرگ النوه ثبت شد. در سوی دیگر یخ، نجات مایدروس به دست فینگون برای ترمیم شکاف دو خاندان کاری کرد که هیچ مذاکره‌ای پیش از آن نکرده بود. سال‌ها بعد فینگولفین حمله‌ای پیشگیرانه به شمال می‌خواست و همراهی کافی نیافت. پس از شکستن محاصره، گزارش‌های شکست از چشم او معنای از دست رفتن همه چیز داشت. خواننده می‌داند هنوز شهرهای پنهان پابرجا بودند.",["س۹","س۱۳","س۱۸"]]],"l115":[[13,14,16,19],[116,117,3,0],[0,"سوگندی پیش از آنکه نیازی به آن باشد","گالادریل از برادرش پرسیده بود چرا در قلمرویی که بنا کرده همسری اختیار نمی‌کند. فینرود در پاسخ آینده‌ای را پیش چشم آورد که در آن باید تعهدی سنگین را به جا می‌آورد. هنوز نه برن به دروازهٔ او آمده بود و نه تاج در خطر بود. وقتی سال‌ها بعد دست باراهیر را گرفت، نشانه‌ای کوچک از خانهٔ پدری را در اختیار مردی از قوم دیگر گذاشت.",["س۱۵","س۱۷","س۱۸","س۱۹"]],[0,"ده همراه در برابر جمعیتی خاموش","در تالار نارگوتروند، کله‌گورم و کوروفین مردم را از جنگ با پسران فئانور ترساندند. فینرود تاج را بر زمین انداخت. ادراهیل خم شد و آن را برداشت تا به امانت سپرده شود. شاه با ده تن و برن راه افتاد و اورودرت را بر جای گذاشت. در سیاهچال، هر سکوت مهلتی برای دیگران می‌خرید. هنگامی که گرگ برای برن آمد فینرود زنجیر گسست. آنچه باراهیر در دشت برای او کرده بود، این بار برای پسر باراهیر تکرار شد.",["س۱۵","س۱۷","س۱۸","س۱۹"]]],"l151":[[13,14,16,19],[121,117,116,158],[0,"پادشاهی که زبان دربار را عوض کرد","الوه پیش از آنکه تینگولِ شاه شود غرب را دیده بود. سال‌ها بعد خبر آنچه نولدور در آلکوآلونده بر سر خویشاوندانش آورده بودند از راه‌های مختلف به او رسید. هنگامی که یقین یافت، کاربرد زبان نولدور را بر مردمش ممنوع کرد. از آن پس حتی فاتحانی که در سرزمین‌های تازه فرمان می‌راندند برای ارتباط با الف‌های محلی بیش از پیش به سینداری روی آوردند.",["س۴","س۱۰","س۱۹","س۲۲"]],[0,"سه حکم در منگروت","تینگول با دادن تکلیفی مرگبار می‌خواست میان دخترش و برن جدایی بیندازد. پس از بازگشت برن، پاسخ او به مردی که یک دستش را از دست داده بود تغییر کرد. سال‌ها بعد گوهری که زمانی ناممکن می‌پنداشت به دارایی محبوبش بدل شد. اختلاف بر سر گردنبند و تحقیر استادکاران به کشته شدنش انجامید. با مرگ او هم مرجع فرمان سیاسی از میان رفت و هم دلیل ماندن نگهبان جادویی مرزها.",["س۴","س۱۰","س۱۹","س۲۲"]]],"l116":[[14,16,19,5],[115,117,151,121],[0,"حلقه‌ای روی دست بریده","هنگامی که برن به مخفیگاه یاران پدر برگشت، کسی برای پاسخ دادن به او زنده نمانده بود. اورک‌ها دست باراهیر را با حلقه‌ای که به انگشت داشت به نشانهٔ پیروزی برده بودند. برن دسته را تعقیب کرد و آن دست را پس گرفت. او در آن لحظه میراثی خانوادگی را نجات می‌داد. مدت‌ها بعد در برابر شاهی از الف‌ها همان انگشتر گواه تعهدی قدیمی شد.",["س۱۸","س۱۹","س۲۲"]],[0,"زندگی دوم در کنار رود","پس از بازگشت از مرگ، برن و لوتین در تول گالن خانه کردند. این بخش آرام زندگی هم با خبر غارت دوریات تغییر کرد. برن با الف‌های سبز راه بازگشت غارتگران را در سارن آتراد بست و گردنبند را برای لوتین آورد. دیور بعدها وقتی فرستاده‌ای تنها یادگار والدینش را تحویل او داد، از روی همان هدیه فهمید که آنان این بار برای همیشه رفته‌اند.",["س۱۸","س۱۹","س۲۲"]]],"l117":[[5,14,16,19],[116,115,151,22],[0,"آنچه از بالای درخت می‌شد ساخت","پس از شنیدن خبر گرفتاری برن، لوتین تصمیم گرفت خود به جست‌وجوی او برود. تینگول خانه‌ای در ارتفاع درخت هیرولورن برای نگه داشتن دخترش آماده کرد. لوتین از موی خود ردایی با خاصیت خواب‌آوری و رشته‌ای برای فرود ساخت. این نخستین بار بود که وسیلهٔ حفاظت پدر به انگیزهٔ یافتن راهی تازه برای گریز بدل شد. در بیرون جنگل هم کسانی بودند که انتخاب همسر را حق خود می‌دانستند.",["س۱۹","س۲۲","پا"]],[0,"چه کسی باید از مرگ بازگردد؟","آواز لوتین در تالار ماندوس گذشتهٔ هر دو تبار را در کنار رنج خودش جای می‌دهد. می‌توانست در غرب بماند و برن از دسترس او بیرون رود. بازگشت مشترک فرصت کوتاه‌تری می‌داد و پایان آن خروج از جهان بود. آرون از نسل او نیز روزی میان ماندن و جدایی قرار گرفت. برای آرون این تصمیم در زمان زنده بودن محبوب گرفته شد و زندگی پس از مرگ او بخشی از بهایی بود که باید می‌پرداخت.",["س۱۹","س۲۲","پا"]]],"l120":[[14,19,8,5],[119,112,151,114],[0,"دو برادر که راه برگشت را نمی‌گفتند","هورین و هور هنگام خطر به یاری عقاب‌ها به گوندولین رسیدند. تورگون به آنان دل بست. بازگشت دو جوان به خانه مشروط به پنهان ماندن راز شهر بود. در نبرد پنجم هور از امیدی گفت که از پیوند خانه‌هایشان پدید خواهد آمد. در همان میدان جان داد. هورین زنده به دست کسی افتاد که برای یافتن راه شهر به یک پاسخ او نیاز داشت.",["س۲۰","س۲۱","س۲۲","ج"]],[0,"چشم اسیر و چشم خواننده","آنچه راوی از ذهن و رفتار تورین و نیه‌نور بازمی‌گوید لزوماً به همان صورت در اختیار پدر نیست. مورگوت به او چشم‌اندازی از رنج خانه‌اش تحمیل می‌کند. وقتی آزاد می‌شود، فریاد زدن نام تورگون نزدیک کوه‌ها به جاسوسان دشمن سرنخ می‌دهد. در پایان، مورون در کنار سنگ فرزندان از او می‌پرسد چرا دیر آمده است. برای دنبال کردن این سال‌ها باید میان صورت فشردهٔ سیلماریلیون و روایت ناتمام سرگردانی‌ها فاصله گذاشت.",["س۲۰","س۲۱","س۲۲","ج"]]],"l119":[[14,19,8,5],[120,112,100,151],[0,"مردی که خبر عفو را نپذیرفت","پس از مرگ سائرُس، تورین به انتظار داوری نماند. از دوریات گریخت و نزد یاغیان نام نایتان، ستمدیده، را برگزید. بله‌گ سرانجام پیدایش کرد و خبر بخشایش تینگول را آورد. برای بازگشت راهی باز بود. تورین در میان کسانی که اکنون از او فرمان می‌بردند ماند. بله‌گ بعدتر برای همراهی با او برگشت. این بار دوستی آنان به شهرت پناهگاه و رسیدن دشمن کمک کرد.",["س۲۱","ف۱۴","ف۱۸"]],[0,"نام‌هایی که گذشته را لو دادند","با کلاه‌خود اژدها، گورتول یا خودِ هراس شد. پس از کشتن ناخواستهٔ بله‌گ، در نارگوتروند خود را آگارواین پسر اومارت خواند، خون‌آلود فرزند شوربختی. الف‌ها او را آدان‌ادل می‌نامیدند و فیندویلاس به او نام ثورین به معنای رازدار، با املای Thurin، داد. آوازهٔ شمشیرش لقب مورمگیل را ساخت. در برتیل نام تورامبار را برای تسلط بر تقدیر برگزید. با پیدا شدن زن بی‌حافظه کنار گور فیندویلاس، دانستن همان نام خانوادگی که کنار گذاشته بود می‌توانست سرنوشت هر دو را تغییر دهد.",["س۲۱","ف۱۴","ف۱۸"]]],"l158":[[14,16,5,20],[118,1,202,117],[0,"دو بار در آستانهٔ یک فاجعه","در نخستین حمله، الوینگ کودکی بود که بازماندگان دوریات او را با خود بردند. برادرانش الورِد و الورین در جنگل رها شدند و جست‌وجوی مایدروس نتیجه‌ای نداد. در حملهٔ دوم، او خود مادر دو کودک بود. این بار هم گوهر در دست خاندانش بود و باز همان خاندان از بیرون خواستار تحویل آن بود. ائارندیل دور از ساحل در پی یافتن راهی برای نجات هر دو قوم بود.",["س۲۲","س۲۴"]],[0,"از بندر تا برجی رو به شمال","پس از آنکه اولمو او را از دریا برآورد، الوینگ به صورت پرنده به کشتی همسرش رسید. در غرب، ائارندیل تنها به جست‌وجوی والار رفت. او در این فاصله خود را به تلری شناساند و با آنان از سرنوشت خویشانشان گفت. تلری پذیرفتند کشتی‌ها را برانند ولی به خاک جنگ‌زده پا نگذاشتند. برای الوینگ در شمال برج سپیدی ساختند که از آنجا گاه برای استقبال از دریانورد به پرواز درمی‌آمد.",["س۲۲","س۲۴"]]],"l118":[[6,14,16,20],[158,730,1,202],[0,"پسری از شهری دور از دریا","ائارندیل نخستین سفرش را به عنوان ناخدا آغاز نکرد. کودکی بود که ایدریل برای بیرون بردنش از شهر راه پنهانی فراهم کرده بود. در گردنه، گلورفیندل در نبرد با بالروگ جان باخت تا بازماندگان عبور کنند. در مصب سیریون، جایی که شهر پنهان فقط در حافظهٔ بازماندگان زنده بود، ائارندیل به دریایی رسید که پدرش روزگاری در کنارش پیام اولمو را شنیده بود.",["س۲۳","س۲۴"]],[0,"سه سفر و سه مأموریت","با کمک گیردان وینگیلوت را ساخت. نخست در جست‌وجوی پدر و مادر و راه یاری به دریا زد و دست خالی بازگشت. در سفر سرنوشت‌ساز الوینگ با گوهر به او رسید و این بار راه غرب باز شد. پس از داوری، کشتی تقدیس شد و از دروازهٔ شب گذشت. در جنگ خشم همین دریانورد در آسمان با اژدها جنگید. ستاره‌ای که بعدتر راه مهاجران نومه‌نور را نشان داد از دید آنان یادگار سفر پدر نخستین شاهشان بود.",["س۲۳","س۲۴"]]],"l202":[[14,18,5,6],[1,118,158,5],[0,"شاهی که نماد راهش پدرش بود","هنگام حرکت اداین به سوی جزیره، نشانه‌ای که می‌توانستند در آسمان دنبال کنند همان گوهری بود که بارها خانوادهٔ فرمانروایشان را در معرض نابودی قرار داده بود. در ساحل تازه، نام تار مینیاتور برای الروس آغاز سلسله‌ای را نشان می‌داد که مشروعیتش را هم از انسان‌ها می‌گرفت و هم از خویشاوندی با آن سوی دریا. برادرش در ساحلی که ترک کرده بود ماند.",["س۲۴","ن","ش","پا"]],[0,"چهار فرزند و یک تصمیم برگشت‌ناپذیر","واردامیر، تیندو‌میل، مانوندیل و آتانالکار فرزندان او بودند. پس از چهارصد و ده سال پادشاهی پدر، وار‌دامیر خود چنان سالخورده بود که عصا را بی‌درنگ به آماندیل واگذاشت، هرچند در شمار شاهان آمد. پدر عمر انسان را انتخاب کرده بود. فرزندانش در این انتخاب شریک شدند بی‌آنکه همان پیشنهاد دوباره پیش آنان گذاشته شود. سده‌ها بعد دربار نومه‌نور دربارهٔ عدالت همین مرز می‌پرسید.",["س۲۴","ن","ش","پا"]]],"l39":[[18,5,6,9],[3,5,689,98],[0,"وارثی که کنار زده شد","وقتی تار پالانتیر مرد، بر اساس قانون جانشینی، دخترش میریل باید فرمان می‌راند. فارازون، پسر گیمیلخاد و برادرزادهٔ شاه، از پیروزی‌ها و ثروت خود در سرزمین میانه پشتوانه‌ای ساخته بود. او با میریل برخلاف خواست او و قانون ازدواج خویشاوندان نزدیک پیوند بست. عصا و نام سلطنتی تازه به دست او افتاد. در همان دربار، کسانی که به غرب وفادار مانده بودند روزبه‌روز منزوی‌تر شدند.",["ن","ش","پب"]],[0,"از تخت تا آخرین پله‌های کوه","اندکی پیش از حرکت ناوگان، نشانه‌های خطر حتی برای مردم پایتخت محسوس بود. فارازون در ساحل آمان لحظه‌ای درنگ کرد. در تمام لشکرکشی‌های پیشین، آنچه از دور می‌دید سرزمینی بود که می‌توانست با شمار مردان و کشتی‌ها بسنجد. این بار پیاده شدن نخستین سرباز مسئله را از اختیار او بیرون برد. در جزیره، میریل کوشید به فراز منل‌تارما برسد و موج پیش از رسیدن به قله او را گرفت.",["ن","ش","پب"]]],"l5":[[18,14,6,17],[4,39,6,1],[0,"پدری که خبر سفرش بازنگشت","آماندیل زمانی با فارازون دوست بود. وقتی راه سخن گفتن با شاه بسته شد، تصمیم گرفت برای مردمش از غرب درخواست یاری کند. الندیل باید منتظر کسی می‌ماند که شاید هرگز خبری از او نمی‌رسید. در عین حال وظیفه داشت کشتی‌ها را آماده نگه دارد. سکوت روایت دربارهٔ سرنوشت آماندیل تا پایان باقی است. نجات کشتی‌ها به خودی خود گزارش رسیدن او به والینور نیست.",["ن","ح","پب"]],[0,"چهار کشتی به شمال، پنج کشتی به جنوب","چهار کشتی الندیل را دریا به نزدیک لیندون رساند. سه کشتی ایسیلدور و دو کشتی آناریون در جنوب به دهانهٔ آندوین رسیدند. از پیوند با گیل‌گالاد تا کار با جماعت‌های نومه‌نوری ساکن ساحل، بازماندگان امکان ساخت دو پادشاهی را یافتند. سنگ‌های بینا فاصلهٔ شمال و جنوب را کوتاه می‌کردند. با هجوم سائورون، ناچار شدند از راه زمینی همان فاصله را این بار با سپاهی متحد بپیمایند.",["ن","ح","پب"]]],"l4":[[17,18,14,19],[5,6,1,21],[0,"مردی که دو یادگار را در دست گرفت","یک بار در جامهٔ مبدل به محوطهٔ ممنوعه رفت تا میوه‌ای از درخت سپید بردارد. بار دیگر روبه‌روی پیکر پدرش ایستاد و با بازماندهٔ شمشیر او حلقه‌ای از دست دشمن برید. در هر دو صحنه جانش را به خطر انداخت و چیزی از مرز نابودی گذراند. در اولی با روییدن جوانه از تب و جراحت برخاست. در دومی چیزی را با خود برد که هنگام شنا از دست او گریخت.",["ن","گ","ی۲.۲","پب","فیلم۱"]],[0,"تفاوت واپسین راه در کتاب و فیلم","فیلم مخالفت ایسیلدور با الروند را درون کوه به صحنه‌ای رو در رو تبدیل می‌کند. گزارش شورا در کتاب، توصیهٔ الروند و گیردان را بازمی‌گوید. در فاجعهٔ دشت‌های گلادن جزئیات دیگری می‌آید. ایسیلدور نزد پسرش الندور اعتراف می‌کند که توان فرمان دادن به حلقه را نیافته است. اوشتار با شکسته‌های نارسیل پیش از پایان نبرد از میدان خارج شد. بنابراین خاندان شمال توانست شمشیر را حفظ کند و حلقه در آب ناپدید ماند.",["ن","گ","ی۲.۲","پب","فیلم۱"]]],"l6":[[20,17,18,13],[1,5,4,34],[0,"نامه‌ای که شاه به پسرش نشان داد","در نومه‌نور منلدور می‌خواست بداند چرا آلداریون این همه سال از خانه دور می‌ماند. نامهٔ گیل‌گالاد به دست او رسید و از سایه‌ای در شرق خبر داد. شاه الف‌ها در فکر بندری امن و یاری آینده بود. خواندن نامه برای پدری که سفرهای فرزندش را بی‌اعتنایی به مسئولیت می‌دید دشوار بود. او تصمیم گرفت زودتر از موعد عصا را واگذارد. سیاست لیندون تا درون یک خانواده در آن سوی دریا رسیده بود.",["ش‌ف","س۱۸","آ","ح","پب","ی۱.۱۱"]],[0,"دو پشتیبانی با فاصلهٔ سده‌ها","وقتی سپاه سائورون به غرب اریادور رسید، نیروی دریایی نومه‌نور ورق را برگرداند. در آخر دوران، از آن قدرت بزرگ جز گروهی آواره بر کشتی‌ها نمانده بود. این بار گیل‌گالاد کسی بود که بازماندگان را در شمال پذیرفت. در راه موردور، الروند پرچم او را برد. پس از مرگ شاه، یادش در شعری ماند که قرن‌ها بعد سم در راه ودرتاپ بخشی از آن را به یاد می‌آورد.",["ش‌ف","س۱۸","آ","ح","پب","ی۱.۱۱"]]],"l34":[[17,13,16,20],[3,0,6,1],[0,"دو نام بر دری که از غرب باز می‌شد","مسافری که از ارگیون به دروازهٔ غربی موریا می‌رسید، بر در نام ناروی و کله‌بریمبور را می‌دید. استادکار دورف در را ساخته بود و صنعتگر الف نقش‌ها و نوشته را پدید آورده بود. واژه‌ای که در را باز می‌کرد در خود دستور خواندن نهفته بود. سال‌ها بعد گندالف مدتی طولانی آنجا ایستاد، چون در دورانی زندگی می‌کرد که انتظار معمایی امنیتی طبیعی‌تر از خوشامدگویی به یک دوست بود.",["ک","ح","پب","ی۲.۴","سریال"]],[0,"کدام حلقه اول ساخته شد؟","در ترتیب پیوست ب، هنر ساخت حلقه‌های بزرگ پیش از پایان کار سه حلقه پرورش می‌یابد. کله‌بریمبور سه را جداگانه می‌سازد و بعد سائورون در کوه هلاکت یگانه را می‌سازد. در سریال سه حلقه در پایان فصل نخست آماده می‌شوند و همکاری با آناتار برای حلقه‌های بعد در فصل دوم شکل می‌گیرد. برای همین وقتی از سهم سائورون می‌پرسیم باید میان حضور در لحظهٔ ساخت، دانشی که پیش‌تر آموخته و ترتیب روایت فرق بگذاریم.",["ک","ح","پب","ی۲.۴","سریال"]]],"l7":[[6,10,13,17],[2,118,0,1],[0,"کسی که فرصت رفتن را به تأخیر انداخت","گیردان مشتاق بود خود به غرب برسد. در روایتی متأخر تا ساحل رفت و دریافت که دیگر نمی‌تواند به مسافران برسد. اندیشه‌ای دربارهٔ ساختن کشتی به ذهنش آمد و پیامی او را به انتظار کاری بزرگ‌تر فراخواند. آنچه بعدها در بندرهای بلریاند ساخت، برای عبور خودش به کار نرفت. نخست کسانی به آن نیاز پیدا کردند که از جنگ‌های خشکی جان برده بودند.",["گ‌ک","س۲۰","س۲۴","ح","ب۶.۹"]],[0,"سه بندر برای سه وظیفه","پس از سقوط فالاس، جزیرهٔ بالار پناهگاه کسانی شد که از بندرهای قدیم گریخته بودند. در مصب سیریون مهارت او در اختیار ائارندیل قرار گرفت. در بندرگاه‌های خاکستری، این بار مسافری را شناخت که از غرب می‌آمد و ناریا را به او سپرد. هنگام رفتن گندالف همراه حاملان حلقه خود هنوز در ساحل بود. نباید آخرین سفر فرودو را با آخرین کشتی همهٔ الف‌ها یکی گرفت.",["گ‌ک","س۲۰","س۲۴","ح","ب۶.۹"]]],"l0":[[13,17,20,10],[34,1,2,10],[0,"سه تصویر از یک خواست","در آمان، گالادریل آرزوی سرزمینی داشت که بتواند در آن به تشخیص خودش حکومت کند. در دوریات به آنچه ملیان دربارهٔ جهان می‌دانست گوش سپرد. در لورین، هزاران سال بعد، مهمانی حلقه‌ای در برابرش گرفت که به کمک آن می‌توانست از هر فرمانروای سرزمین میانه نیرومندتر شود. اگر تنها تصویر سوم را ببینیم دشوار است بفهمیم چرا پاسخ دادن به فرودو را یک آزمون می‌خواند.",["ک","س۹","ی۲.۷","ی۲.۸","پب"]],[0,"دو مسیر جدا برای خروج از آمان","در روایت کوچ نولدور، او به همراه گروه فینگولفین رنج گذر از یخ را تحمل می‌کند و در بلریاند با کله‌بورن پیوند می‌یابد. در طرح متأخر، کله‌بورن از تلری آمان است و هر دو با کشتی خود راهی می‌شوند. در هر دو خوانش، پاسداری از سرزمینی در شرق سرانجام حدی پیدا می‌کند. گالادریل آخرین بار در جنگ به نابودی استحکامات دول گولدور یاری می‌رساند و سپس از بندر غربی می‌رود.",["ک","س۹","ی۲.۷","ی۲.۸","پب"]]],"l1":[[14,17,20,5],[202,22,21,6],[0,"خانه برای کسانی که خانه‌ای ندارند","کودکی که پس از حمله به سیریون به دست دشمنان خانه‌اش افتاد، سال‌ها بعد در عقب‌نشینی از ارگیون دره‌ای برای گرد آمدن فراریان یافت. ریوندل در آغاز پناهگاه گروهی محاصره‌شده بود. پس از جنگ، موقعیتش میان کوهستان و راه‌های غرب به آن کار تازه‌ای داد. یادگارهای پادشاهی از دست رفتهٔ شمال و کودکان خاندان فرمانروای آن هر دو نزد الروند امانت ماندند.",["س۲۴","ک","ی۲.۲","پا","پب"]],[0,"آنچه در شورا به رأی گذاشته نشد","الروند شاهد آخرین تصمیم ایسیلدور بود. وقتی در شورا از گذشته گفت، هدفش روشن کردن مسیر حلقه تا روز حاضر بود. پیشنهادهای پنهان کردن، سپردن و به کار بردن یک‌به‌یک کنار رفتند. او منتظر ماند تا کسی خود داوطلب شود. در خانه نیز نمی‌توانست سرنوشت فرزندانش را به جای آنان انتخاب کند. برای پیوند آرون شرط پادشاهی دو قلمرو را گذاشت، ولی حتی تحقق آن شرط برای پدر به معنای وداع بود.",["س۲۴","ک","ی۲.۲","پا","پب"]]],"l22":[[14,5,10,20],[21,1,117,10],[0,"دیداری که دو نفر سن یکسانی برایش نداشتند","آراگورن تازه نام و تبار خود را شناخته بود که در باغ ریوندل زنی را دید و او را با نام لوتین صدا کرد. آرون سال‌هایی دراز نزد خویشان مادری در لورین گذرانده بود. برای او مرد جوان فرزند یکی دیگر از نسل‌های خاندان شمال بود. میان این ملاقات و دیدار بعدی نزدیک به سه دهه گذشت. در این فاصله آراگورن در چند سرزمین با نام‌های مختلف جنگید.",["پا","ب۶.۵","ب۶.۶","ب۶.۹"]],[0,"چیزی که پس از تاج‌گذاری باقی ماند","بر کرین آمروت تعهدی بستند که هزینهٔ آن برای آرون هنگام وداع با پدر و بار دیگر در خانهٔ شاهان آشکار شد. پیش‌تر پرچمی را که در کشتی آراگورن برافراشته شد آماده کرده بود. پس از پیروزی به فرودو امکان رفتن به غرب را پیشنهاد کرد. سال‌ها بعد هنگامی که آراگورن زمان مرگ خود را برگزید، آرون برای نخستین بار ترس نومه‌نوریان را از درون تجربه کرد. او به تپه‌ای در لورین برگشت که روزی محل وعدهٔ مشترکشان بود.",["پا","ب۶.۵","ب۶.۶","ب۶.۹"]]],"l16":[[15,17,10,6],[9,18,2,23],[0,"شاخه‌ای به جای سپر","روز نبرد آزانولبیزار، تورین هنوز شاه زیر کوه نبود. تبعیدی جوانی بود که در جنگی برای خون پدربزرگش شرکت داشت. وقتی سپرش شکست شاخه‌ای از بلوط برداشت و ضربه‌ها را با آن دفع کرد. از آن روز نام سپربلوط با او ماند. پیروزی دورف‌ها نتوانست دروازهٔ موریا را به خانه‌ای امن تبدیل کند. خانوادهٔ تراین برای گذران زندگی به غرب رفت و تورین به کار آهنگری تن داد.",["پا","ق","ه۱","ه۱۶","ه۱۸"]],[0,"یک چهاردهم گنج و سنگی بی‌قیمت","بیلبو در قرارداد سفر سهمی از گنج داشت. وقتی سنگ آرکن را به بارد داد، امیدوار بود آن را معادل سهمش حساب کنند و تورین برای بازگرفتنش حاضر به گفت‌وگو شود. برای شاه، سنگ نشانهٔ بازگشت خاندان به خانه بود. فهمیدن اینکه کسی از درون دژ آن را بیرون برده خشم او را متوجه تنها مهمانی کرد که برای پایان محاصره خطر کرده بود. در آخرین گفت‌وگو دیگر نیازی به تعیین قیمت سنگ نبود.",["پا","ق","ه۱","ه۱۶","ه۱۸"]]],"l18":[[8,15,6,10],[16,9,2,23],[0,"چرا یک جام این همه اهمیت داشت؟","اسماگ بر گنجی خوابیده بود که مصرفی برای بیشتر آن نداشت. با این حال جای یک جام خالی را فهمید. نخست به دنبال راهی گشت که دزد از آن وارد شده بود. بیرون کوه به اسبچه‌ها حمله کرد و باز به تالار برگشت. از این پس بیلبو برای بار دوم با دشمنی روبه‌رو می‌شد که هم منتظر او بود و هم می‌دانست تا کدام فاصله بویش را تشخیص می‌دهد.",["ه۱۲","ه۱۳","ه۱۴","پا","فیلم۵"]],[0,"سه مکان و یک خبر کوچک","در تالار، بیلبو اژدها را به نمایش زره زیر شکمش واداشت. بیرون در پنهان، توکایی به شرح نقطهٔ آسیب‌پذیر گوش سپرد. در شهر روی آب، بارد زبان همان پرنده را فهمید و برای آخرین تیر هدفی یافت. میان صاحب راز و تیرانداز هیچ دیداری رخ نداده بود. در اقتباس سینمایی دورف‌ها هم درون کوه با اژدها روبه‌رو می‌شوند. در کتاب نجات شهر به رشتهٔ کوتاه شنیدن و رساندن خبر وابسته می‌ماند.",["ه۱۲","ه۱۳","ه۱۴","پا","فیلم۵"]]],"l9":[[17,10,19,20],[13,16,18,10],[0,"دو راه برای تعریف کردن یک معما","در صورت نخستین داستان، گالوم می‌خواست در صورت شکست هدیه‌ای بدهد و چون حلقه را نمی‌یافت راه خروج را نشان داد. در بازنگری، بیلبو پیش از دیدار حلقه را پیدا کرده و گالوم در جست‌وجوی ابزاری برای کشتن اوست. پیش‌درآمد ارباب حلقه‌ها اختلاف را وارد زندگی بیلبو می‌کند. برای مالک تازه راحت‌تر است به دوستانش بگوید چیزی را به انصاف برنده شده است.",["ه۵","ه۱۶","پیش","ی۱.۱","ی۲.۱","ب۶.۹"]],[0,"نویسنده‌ای که خانه‌اش را واگذار کرد","بازگشت به بگ‌اند با مزایدهٔ اثاث روبه‌رو شد. پس گرفتن قاشق‌ها و اعتبار اجتماعی آسان نبود. بعدها بیلبو خودش بخش بزرگی از همان خانه را به فرودو داد و در ریوندل مشغول شعر و ترجمه شد. هنگام دیدار دوباره برای لحظه‌ای خواست حلقه را ببیند، اما سرانجام شمشیر و زره را به مسافر جوان داد. با سپردن یادداشت‌ها به فرودو حتی نوشتن پایان کتابش نیز کار مشترک شد.",["ه۵","ه۱۶","پیش","ی۱.۱","ی۲.۱","ب۶.۹"]]],"l13":[[17,19,5,10],[9,10,24,2],[0,"نامی که هنوز به آن پاسخ می‌داد","برای بیشتر کسانی که صدایش را در تاریکی می‌شنیدند او گالوم بود. فرودو از گندالف نام پیشینش را آموخته بود. وقتی در صخره‌های امین مویل او را به همان نام صدا زد، طرف صحبتش برای چند لحظه کسی بود که می‌توانست خاطره‌ای از پیش از کوه داشته باشد. اعتماد کردن به چنین راهنمایی خطر داشت. بستن طناب هم هر قدم سفر را به شکنجه تبدیل کرده بود.",["ی۱.۲","د۴.۱","د۴.۶","د۴.۸","ب۶.۳","ن۲۴۶"]],[0,"دستی که روی زانوی فرودو نشست","در پلکان، گالوم برای لحظه‌ای به دو مسافر خوابیده نگاه کرد و دستش را به طرف فرودو برد. سم بیدار شد و آن حرکت را در ادامهٔ پنهان‌کاری‌های او فهمید. خواننده چیزی از حالت صورت پیر و خسته می‌بیند که سم ندیده است. نامهٔ ۲۴۶ امکان راهی دیگر را بررسی می‌کند. آن راه در کتاب رخ نمی‌دهد. با این همه، خود سم بعدها کنار کوه از کشتن او می‌گذرد، این بار پس از آنکه اندکی از بار حلقه را چشیده است.",["ی۱.۲","د۴.۱","د۴.۶","د۴.۸","ب۶.۳","ن۲۴۶"]]],"l10":[[17,19,10,18],[24,13,9,22],[0,"تصمیمی که ابتدا دربارهٔ شایر بود","فرودو هنگامی که خطر حلقه را شناخت می‌خواست هرچه زودتر آن را از شایر دور کند. برای فروش خانه و ساختن ظاهر یک نقل مکان معمولی وقت گذاشت. با رفتن به کریک‌هالو می‌توانست این نمایش را تمام کند. در ریوندل، پس از آن همه خطر و در حالی که می‌توانست ادامهٔ کار را به دیگران واگذارد، برای بار دوم داوطلب شد. اکنون می‌دانست بیرون کشیدن خطر از یک خانه پایان آن نیست.",["ی۱.۲","ی۲.۲","ب۶.۳","ب۶.۹","ن۲۴۶"]],[0,"سالگردهایی که سم دیر فهمید","ششم اکتبر یاد زخم ودرتاپ بازمی‌گشت. سیزدهم مارس با مسمومیت و اسارت در گذرگاه شلوب پیوند داشت. سم در میان کار باغ‌ها، عروسی و تولد النور همیشه از حال فرودو خبر نداشت. وقتی صفحات آخر کتاب به او سپرده شد، هنوز گمان می‌کرد سفر پیش رو دیداری کوتاه است. در بندرگاه دریافت که آنچه با پیروزی و برگشتن به بگ‌اند درمان نشده بود، به وداعی طولانی‌تر نیاز دارد.",["ی۱.۲","ی۲.۲","ب۶.۳","ب۶.۹","ن۲۴۶"]]],"l24":[[15,17,19,10],[10,13,0,9],[0,"باغبانی که می‌توانست فرمانروا باشد","وقتی سم حلقه را برداشت تصور می‌کرد فرودو مرده است. با شنیدن گفت‌وگوی اورک‌ها فهمید هنوز فرصت نجات دارد. حالا میان او و صاحب حلقه دروازه‌ای بسته بود. نزدیک موردور لحظه‌ای خود را صاحب سپاهی دید که می‌توانست درهٔ تاریک را به باغ بدل کند. تجربهٔ کار روی زمینی به اندازهٔ دو دست، به او نشان داد در آن تصویر چه چیزی درست نیست.",["د۴.۱۰","ب۶.۱","ب۶.۳","ب۶.۹","پب"]],[0,"یک دانه برای میدان جشن","در شایر سم خاک هدیهٔ گالادریل را برای درختانی به کار برد که باید در محله‌های مختلف دوباره می‌روییدند. دانهٔ نقره‌ای را در جای درخت جشن کاشت. او و رزی در بگ‌اند ساکن شدند و سیزده فرزند داشتند. پس از هفت دوره شهرداری و مرگ رزی، نزد النور رفت و کتاب سرخ را سپرد. خبر گذر او از دریا در خانوادهٔ دخترش حفظ شد. روایت پایانی کتاب سال‌ها پیش‌تر، با برگشتن او به خانه، تمام شده بود.",["د۴.۱۰","ب۶.۱","ب۶.۳","ب۶.۹","پب"]]],"l25":[[19,10,7,15],[26,29,30,950],[0,"شمشیری که راهی طولانی‌تر از صاحبش داشت","در بلندی‌های گورپشته، تام بامبادیل از میان اشیای کهن برای هابیت‌ها تیغه‌هایی برگزید. سازندگان یکی از آنها روزگاری با فرمانروای آنگمار جنگیده بودند. مری نمی‌توانست بداند صاحب دشمنی کهن آن فولاد را روزی در دشتی دور خواهد دید. حتی بامداد نبرد هم هنوز نگران بود که او را به سبب کوچکی قامت از همراهی شاه بازدارند.",["ی۱.۸","د۳.۴","ب۵.۶","ب۶.۸","پب","تق"]],[0,"بازگشت یک کارشناس شایر","دانستن راه‌ها و عادت‌های مردم پیش از سفر او را به سازمان‌دهندهٔ توطئهٔ دوستان بدل کرده بود. در بازگشت همان توان به بستن راه افراد شارکی و سامان دادن به دفاع کمک کرد. مری بعدها ارباب باکلند شد. دربارهٔ گیاه دودکردنی و تقویم‌ها نوشت و از ارتباط با روهان برای شناخت واژه‌های کهن بهره گرفت. آخرین سفرش را با پیپین آغاز کرد تا شاه پیر روهان را پیش از مرگ ببیند.",["ی۱.۸","د۳.۴","ب۵.۶","ب۶.۸","پب","تق"]]],"l26":[[19,10,7,15],[25,2,32,28],[0,"نشانه‌ای زیر دست و پای اورک‌ها","وقتی در اسارت فرصتی برای جدا شدن یافت، پیپین آن را صرف تلاشی کوتاه و ظاهراً بی‌نتیجه برای فرار کرد. در همان چند گام سنجاق شنلش را انداخت تا کسی بفهمد یکی از اسیران زنده مانده است. آراگورن نشانه را دید. در اورتانک باز دستش به سوی چیزی رفت که دیگری انداخته بود. این بار آنچه از زمین برداشت توجه کسی را بسیار دورتر به خودش جلب کرد.",["د۳.۳","د۳.۱۱","ب۵.۱","ب۵.۷","پب"]],[0,"معنای خدمت به یک خاندان","در تالار دنتور پیشنهاد خدمت از احساس دین به بورومیر می‌آمد. در خانهٔ مردگان اجرای فرمان نایب‌السلطنه می‌توانست به سوختن پسر دیگرش بینجامد. پیپین از برگوند خواست تا رسیدن گندالف وقت بخرد و خود به جست‌وجوی او رفت. پس از جنگ در شایر به مقام تاین رسید. نسخه‌ای از کتاب سرخ که به دربار جنوب برد به دست کاتبان گوندور رسید و مسیر دیگری برای ماندن روایت سفر ساخت.",["د۳.۳","د۳.۱۱","ب۵.۱","ب۵.۷","پب"]]],"l11":[[15,10,13,18],[23,21,7,13],[0,"پیام‌آور یک شکست کوچک","لگولاس برای گرفتن جایگاهی در جمع نه نفر از خانه راه نیفتاد. باید به شورا توضیح می‌داد چگونه نگهبانان پدرش گالوم را از دست داده‌اند. به اسیر اجازه می‌دادند از درخت بالا برود و در روز حمله حاضر نشده بود پایین بیاید. این خبر به سفر فرودو مربوط می‌شد، هرچند هیچ‌کس هنوز نمی‌دانست همان اسیر فراری راهنمای ورود به موردور خواهد شد.",["ی۲.۲","ی۲.۶","د۳.۸","ب۵.۹","پب"]],[0,"صدایی که با پیروزی خاموش نشد","در جنوب، فریاد مرغان دریایی هشداری را که گالادریل فرستاده بود برایش معنا کرد. با این حال در پایان نبرد در نخستین کشتی ننشست. با گیملی به غارها و فنگورن رفت و گروهی از مردم جنگل را به ایتیلین آورد. پس از مرگ آراگورن کشتی خاکستری ساخت. سالی که این دریانوردی را برایش ثبت کرده‌اند، تاریخ تولدش را به ما نمی‌دهد و از روی چهره یا خاطرهٔ جنگل نمی‌توان سن دقیقی برایش حساب کرد.",["ی۲.۲","ی۲.۶","د۳.۸","ب۵.۹","پب"]]],"l23":[[15,10,17,18],[11,0,16,21],[0,"درخواستی که در کوه بی‌پاسخ ماند","فرستادهٔ موردور در اره‌بور از هابیتی سراغ گرفته بود و وعدهٔ بازگرداندن حلقه‌ها را می‌داد. گلویین برای هشدار به بیلبو و گرفتن اندرز آمد و پسرش همراهش بود. گیملی در ریوندل راهی برای کمک به دوست پدر پیدا کرد. کمی بعد در موریا برای پرسش دیگری که از خانه آورده بود پاسخی یافت. نوشتهٔ کنار مقبره روشن کرد چرا دیگر خبری از بالین نرسیده است.",["ی۲.۲","ی۲.۴","ی۲.۷","ی۲.۸","د۳.۸","پا"]],[0,"از تار مو تا تالار سنگ","در لورین به جای انتخاب طلا از گالادریل اجازه خواست یک تار مو از او داشته باشد. سه تار گرفت و از جای دادنشان در بلور گفت. بعدتر در غارهای درخشان همین دقت را در برابر سنگ نشان داد. او پس از جنگ ارباب غارها شد و قومش در ساخت دروازه‌های تازهٔ میناس تیریت سهم گرفتند. گذر دریایی‌اش با لگولاس در پیوست به صورت سنتی شگفت روایت شده و شرح مستقلی از ورودش به غرب در دست نیست.",["ی۲.۲","ی۲.۴","ی۲.۷","ی۲.۸","د۳.۸","پا"]]],"l8":[[8,12,3,15],[112,2,23,0],[0,"بلای دورین نام چه کسی بود؟","مردمی که در سال ۱۹۸۰ دوران سوم شاه خود را از دست دادند تاریخ همهٔ موجودات خدمتگزار مورگوت را نمی‌دانستند. نامی که بر دشمن گذاشتند خاطرهٔ قربانی بود. پیوند دادن این مهاجم با بالروگ‌های روزگار نخست از اطلاعاتی می‌آید که خواننده بعدها کنار هم می‌گذارد. برای او نام شخصی، فرماندهی یک دستهٔ معین در بلریاند یا راه دقیق فرارش تا زیر کوه گزارش نشده است.",["و","س۲۴","پا","ی۲.۵","د۳.۵"]],[0,"سه شاهد و سه فاصله","دورف‌ها از فاجعه‌ای خبر می‌دهند که با مرگ ناین در سال بعد به ترک خانه انجامید. یاران در پل خزد‌دوم سایه و شعله و شکستن سنگ را دیدند و از ادامهٔ ماجرا بی‌خبر ماندند. خود گندالف پس از بازگشت از آب سرد، تونل‌ها، پلکان بی‌پایان و نبرد بر قله سخن گفت. آنچه در درون کوه روی داد خاطرهٔ شاهدی است که از پل پایین افتاد، نه چیزی که فرودو از سوی دیگر شکاف می‌توانست ببیند.",["و","س۲۴","پا","ی۲.۵","د۳.۵"]]],"l12":[[9,11,12,17],[2,3,29,26],[0,"پژوهشی که صاحبش پنهان کرد","در آغاز برای شورای سفید معقول بود که شناخت حلقه‌ها را به دانای این فن بسپارد. سارومان وقتی گندالف بر حمله به دول گولدور اصرار کرد به تأخیر انداختن آن را سودمند یافت. در همان حال دربارهٔ پایان سفر ایسیلدور در دشت‌های گلادن تحقیق می‌کرد. میان آنچه در جلسه به دیگران اطمینان می‌داد و آنچه جست‌وجوگرانش کنار رود دنبال می‌کردند فاصله افتاده بود.",["ا","پ","ی۲.۲","د۳.۱۰","ب۶.۸","فیلم۳"]],[0,"کوچک شدن قلمرو تا یک خانه","پس از سقوط آیزنگارد، صدا هنوز می‌توانست حاضران را وسوسه کند. وقتی در اورتانک هم بسته نماند، سارومان راه جایی را گرفت که پیش‌تر از راه خرید و خبرگیری شناخته بود. در شایر آخرین امکان آزار دادن پیروزشدگان را یافت. فرودو اجازه داد برود، ولی رفتار او با گریما آخرین همراهش را به قاتلش تبدیل کرد. نسخهٔ بلند فیلم مرگ او را به اورتانک برد و در نتیجه برخورد آخرش با فرودو را حذف کرد.",["ا","پ","ی۲.۲","د۳.۱۰","ب۶.۸","فیلم۳"]]],"l21":[[14,18,19,10],[22,1,27,32],[0,"استل، تورونگیل و استرایدر","در خانهٔ الروند نام استل راز نسب کودک را حفظ می‌کرد. در خدمت تنگل و سپس اکتلیون، نام تورونگیل به فرمانده‌ای تعلق داشت که راه دریا را برای حمله به امبار انتخاب کرد و پس از پیروزی از بازگشت برای گرفتن افتخار سر باز زد. در بری، مردم از روی گام‌های بلند مردی که در گوشهٔ مهمانخانه می‌نشست لقبی ساختند. دوستان نخستین او هر سه چهره را با هم نمی‌شناختند.",["پا","پ","ب۵.۲","ب۵.۸","ب۶.۵"]],[0,"دو بار آشکار کردن نام","در سنگ اورتانک، خود را به دشمن نشان داد تا او را به شتاب بیندازد و از تهدید ساحل آگاه شد. زیر کوه نام و نسبش برای فراخواندن کسانی لازم بود که به نیای او بدهکار بودند. در پایتخت پیش از تاج‌گذاری به عنوان درمانگر میان مردم رفت. پس از پادشاهی لقب قدیمی استرایدر را در صورت کوئنیایی تلکونتار برای خاندانش برگزید. لقب مردم بری حتی بر تخت هم همراه او ماند.",["پا","پ","ب۵.۲","ب۵.۸","ب۶.۵"]]],"l27":[[19,17,20,10],[28,32,10,21],[0,"چرا برادر بزرگ‌تر رفت؟","خواب جست‌وجوی شمشیر شکسته نخست و بارها به سراغ فارامیر آمد و تنها یک بار بورومیر آن را دید. راه دور و نامعلوم بود و او سفر را به عهده گرفت. پشت سرش برادری ماند که در دفاع از اوسگیلیات همراهش بود. در شورای الروند وقتی از استقامت گوندور سخن می‌گفت تجربهٔ عقب نشستن از پلی را به یاد داشت که برای متوقف کردن دشمن باید ویرانش می‌کردند.",["ی۲.۲","ی۲.۱۰","د۳.۱","د۴.۵","ب۵.۱"]],[0,"دو روایت از کنار آب","در آمون هن، فرودو صدای مردی را شنید که از پیشنهاد کمک به تهدید رسیده بود. آراگورن بعدتر از همان مرد اعترافی شنید که هابیت نشنیده بود. آنان در دو سر یک فاصلهٔ کوتاه دو تصمیم کاملاً متفاوت را می‌دیدند. فارامیر هیچ‌کدام را ندید. برای او نشانهٔ پایان برادر قایقی بود که از برابرش گذشت. پیپین در میناس تیریت باید برای پدر از دفاع پایانی کسی می‌گفت که جانش را به او مدیون بود.",["ی۲.۲","ی۲.۱۰","د۳.۱","د۴.۵","ب۵.۱"]]],"l28":[[19,20,10,17],[27,32,30,10],[0,"بازجویی مردی که نام برادرش را شنید","در ایتیلین، فارامیر بیش از آنچه به اسیرانش می‌گفت دربارهٔ سرنوشت بورومیر می‌دانست. وقتی فرودو از همراهی او با گروه گفت پرسش‌های فرمانده دو مقصود پیدا کرد. هم باید می‌فهمید دو غریبه چه خطری برای گوندور دارند و هم می‌خواست فاصلهٔ میان آخرین خبر از برادر و دیدن قایق را پر کند. لغزش زبان سم سرانجام نام چیزی را به او داد که پیش‌تر از گرفتنش چشم پوشیده بود.",["د۴.۵","د۴.۶","ب۵.۴","ب۶.۵","فیلم۲"]],[0,"از قانون آبگیر تا آبادانی ایتیلین","برای نجات گالوم از حکم مرگ، فارامیر به سخن فرودو اعتماد کرد. در فیلم این تصمیم با بردن هابیت‌ها تا اوسگیلیات به تأخیر می‌افتد. در کتاب پسر دوم به پایتخت می‌رود تا هزینهٔ تصمیم را پیش پدر بپذیرد. پس از درمان و دیدار ائوین، شاه منصب کارگزاری را در خاندانش نگه داشت و او را شاهزادهٔ ایتیلین کرد. سرزمینی که روزی باید در آن پنهان می‌ماند به خانه‌اش بدل شد.",["د۴.۵","د۴.۶","ب۵.۴","ب۶.۵","فیلم۲"]]],"l32":[[17,19,20,10],[27,28,21,26],[0,"رقیبی که پیش از پادشاهی شناخته بود","در روزگار اکتلیون بسیاری در گوندور به تورونگیل احترام می‌گذاشتند. او دوستی گندالف را توصیه می‌کرد، در حالی که دنتور به دانایی سارومان اعتماد بیشتری داشت. وقتی آن فرمانده رفت، رقیب ظاهری هم نماند. سال‌ها بعد مردی که دنتور احتمال می‌داد ادعایی بر تاج داشته باشد با همان جادوگر در یک جبهه بود. برای کارگزاری که تمام عمر شهر را آمادهٔ جنگ کرده بود، پیروزی هم می‌توانست به پایان فرمانروایی‌اش بینجامد.",["پا","پ","ب۵.۴","ب۵.۷"]],[0,"کشتی‌ها چه چیزی را ثابت می‌کردند؟","سنگ بینا چشم‌انداز یک ناوگان با بادبان‌های سیاه را به دست می‌داد. این تصویر به تنهایی نمی‌گفت چه کسی حالا بر عرشه فرمان می‌دهد. دنتور با خبر مرگ بورومیر و دیدن تن تب‌دار فارامیر آماده بود آن را آخرین شاهد شکست بداند. در همان ساعت کسانی که پسرش را هنوز زنده می‌دیدند برای رساندن خبر به گندالف تلاش کردند. تفاوت میان دیدن و دانستن این بار به اندازهٔ فرصت بیرون کشیدن یک مرد از آتش بود.",["پا","پ","ب۵.۴","ب۵.۷"]]],"l29":[[19,20,14,10],[30,31,25,12],[0,"پدری که برای سوگ فرصت نداشت","تئودن بخشی از کودکی را در گوندور، سرزمین مادرش مورون، گذراند. سال‌ها بعد در روهان با مرگ خواهرش، ائومر و ائوین را به خانه آورد. تئودرد پسر خودش در زمان بحران برای دفاع از گدارها به غرب رفت. هدف قرار دادن او راهی برای از کار انداختن فرماندهی میدان و به خطر انداختن جانشینی بود. روزی که گندالف به ادوراس رسید، شاه باید با مرگ فرزند و بی‌اعتمادی به خواهرزاده‌اش هم‌زمان روبه‌رو می‌شد.",["پا","گد","د۳.۶","ب۵.۵","ب۵.۶"]],[0,"پیمان قدیم و راه تازه","در دونهارو پیک گوندور پیکان سرخ را آورد. رساندن سواران به موقع از جمع کردن آنان دشوارتر بود. غان‌بوری‌غان راهی از میان جنگل نشان داد که از راه‌بندان سپاه دشمن می‌گذشت. شاه با رسیدن به دیوار بیرونی پله‌نور هنوز نمی‌دانست نیروی امداد دیر رسیده یا نه. در واپسین لحظه اسب سفیدش بر او افتاد. مری کنارش بود و او هرگز نفهمید سوار پنهانی که در همان نزدیکی از او دفاع کرد چه کسی بود.",["پا","گد","د۳.۶","ب۵.۵","ب۵.۶"]]],"l30":[[19,20,14,10],[29,31,25,28],[0,"مسئولیتی که در ترانه‌ها شنیده نمی‌شد","پس از مرگ والدین، ائوین و ائومر زیر سقف دربار بزرگ شدند. هنگامی که برادرش بیرون از شهر می‌جنگید، او از نزدیک شاهد کوچک شدن دنیای شاه به اندازهٔ تالاری بود که گریما در آن حرف می‌زد. وقتی بزرگان او را برای ادارهٔ مردم در غیاب شاه پیشنهاد کردند، اعتماد خود را نشان دادند. برای خود ائوین این افتخار بار دیگر به معنای ماندن هنگام رفتن دیگران بود.",["د۳.۶","ب۵.۲","ب۵.۶","ب۵.۸","ب۶.۵"]],[0,"آنچه بر دیوار خانه‌های درمان عوض شد","در پله‌نور بازویش شکست و سایهٔ نفس سیاه بر او افتاد. پس از به هوش آمدن باز می‌خواست به میدان برگردد. روی دیوارها با فارامیر به شرق نگاه کرد و روزهایی را گذراند که سرنوشتشان در جایی دور تعیین می‌شد. خبر پیروزی به تنهایی اندوهش را برنداشت. در گفت‌وگوهای بعدی میان میل به افتخار، دلبستگی به تصویری دور و خواست زندگی فرق گذاشت و تصمیم گرفت درمان و پرورش چیزهای زنده را بیاموزد.",["د۳.۶","ب۵.۲","ب۵.۶","ب۵.۸","ب۶.۵"]]],"l31":[[14,19,20,10],[29,30,21,23],[0,"اسب‌هایی که نباید می‌بخشید","ائومر در پی اورک‌هایی از مرز فرمان‌های دربار گذشت که ظاهراً بی‌اعتنا به دشمنی سارومان صادر می‌شدند. در دشت با سه غریبه روبه‌رو شد. هیچ‌یک اجازهٔ عبور نداشتند و برای حرفشان دربارهٔ دو اسیر کوچک شاهدی نبود. او با دادن اسب راه ادامهٔ جست‌وجو را باز گذاشت و قول گرفت که به ادوراس بازگردند. در آن لحظه هنوز نمی‌دانست یکی از همان سه نفر روزی طرف دیگر پیمان پادشاهان خواهد بود.",["پا","د۳.۲","د۳.۶","ب۵.۶","ب۶.۶","پب"]],[0,"از سواری خشم تا سال‌های پادشاهی","در پله‌نور با دیدن خواهرش به گمان مرگ او سواران را در حمله‌ای نومیدانه پیش برد. برافراشته شدن پرچم شاه بر کشتی دشمن خبر بازگشت دوست دشت را داد. پس از جنگ با لوتیریل، دختر ایمراهیل، ازدواج کرد. در دوران او سوگند یاری به گوندور در لشکرکشی‌های بعدی ادامه یافت. در واپسین سال زندگی هنوز به یاد هابیتی بود که روزگاری در خانهٔ دایی‌اش خدمت کرده بود و برای مری پیغام فرستاد.",["پا","د۳.۲","د۳.۶","ب۵.۶","ب۶.۶","پب"]]],"l950":[[8,17,19,12],[3,21,25,30],[0,"سه نام بر سه نقشه","در شمال نام او با آنگمار و سقوط فورنوست همراه است. در شرق گوندور از برجی فرمان می‌راند که پیش‌تر برج ماه بود. در شایر سوار سیاهی است که برای گرفتن خبری از یک نام خانوادگی از این در به آن در می‌رود. برای خواننده‌ای که از سفر فرودو شروع کرده، دشوار است حدس بزند فرماندهی چنین جنگ‌های درازی اکنون در راه‌های باریک دنبال هابیتی تنها می‌گردد.",["ح","پا","پب","ی۱.۱۱","ب۵.۴","ب۵.۶"]],[0,"دو آستانه در یک بامداد","پیش از سپیده، پس از شکستن دروازهٔ بزرگ میناس تیریت، میان او و گندالف رویارویی کوتاهی رخ داد. صدای خروس و شیپورهای روهان میدان را تغییر داد. نبردی که در دروازه آغاز به نظر می‌رسید پایان مشخصی در آنجا ندارد. در دشت، ضربهٔ مری از پشت فرصت ایستادن در برابر ائوین را گرفت. در این نقطه سرگذشت سلاحی ساخته‌شده برای جنگ‌های شمال، داستان سوار ناشناس روهان و تاریخ نه حلقه به هم رسیدند.",["ح","پا","پب","ی۱.۱۱","ب۵.۴","ب۵.۶"]]]}
;["موسیقی،چشم‌انداز،فرمان هستی،آردا","ارو،آینور،والار و مایار،مأموریت‌ها","سرشت،خدمت،انتخاب،سرنوشت","چراغ‌ها،دو درخت،گوهرها،ماه و خورشید","زندگی،جدایی از تن،ماندوس،سرنوشت دو تبار","آمان،بلگائر،سرزمین میانه،سرزمین‌های شرق","سال‌های درختان،دوران اول،دوران دوم،دوران سوم و چهارم","مورگوت،فرماندهان آنگباند،سائورون،نزگول","درخواست یاری،جنگ خشم،داوری،مأموریت ایستاری","نابودی یگانه،زوال سه حلقه،کشتی غرب،دوران آدمیان"].forEach((s,j)=>tales413['w'+(j+1)].path=s.split('،'))
for(const [k,[worlds,parallel,opening,closing]] of Object.entries(strands414)){
 const i=+k.slice(1),a=tales413[k]
 a.parts=[opening,...a.parts.filter(p=>!p[0]),closing,...a.parts.filter(p=>p[0])]
 a.ids=[...new Set([...a.ids,...parallel])].filter(n=>n!==i)
 for(const n of worlds){
  const w=tales413['w'+n]
  if(!w.ids.includes(i))w.ids.push(i)
 }
}
for(const [k,a] of Object.entries(tales413)){
 for(const i of a.ids)names413[i]=names413[i]||data[i][1]
 if(k[0]!=='l')continue
 const [worlds,parallel]=strands414[k]
 // Keep shared scenes as references to their canonical sources.
 a.readAlong=[...parallel.map(i=>'l'+i),...worlds.map(n=>'w'+n)]
}

;'use strict'
// slug, period, name, dating, belligerents, cause, sequence, result, links, source
books413['شیبولت']='مردمان سرزمین میانه، شیبولت فئانور، فرزندان فینگولفین'
const wars414=[
['first',0,'نخستین جنگ آردا','پیش از چراغ‌ها','والار در برابر ملکور','ملکور در ساخت جهان دخالت می‌کرد و هر صورتی را که دیگران به آب و خاک می‌دادند تغییر می‌داد.','با ورود تولکاس به آردا توازن نیروها تغییر کرد. ملکور عقب نشست. والار توانستند در روشنایی چراغ‌ها مدتی به سامان دادن زمین بپردازند.','آرامش بهار آردا ناپایدار بود. ملکور پنهانی بازگشت و در شمال سنگر ساخت.',[112,108,98,100,101],'م س۱'],
['lamps',0,'ویرانی دو چراغ','پایان بهار آردا','ملکور و پیروانش در برابر والار','در زمان جشن والار، ملکور استحکامات اوتومنو را آماده کرد.','با فرو ریختن ستون‌های ایلوین و اورمال، آتش و آشوب آرایش خشکی‌ها و دریاها را به هم زد. والار ناچار شدند نخست از ویرانی بیشتر جلوگیری کنند.','آلمارن از دست رفت. والار در آمان خانه ساختند و دوران دو درخت آغاز شد.',[112,98,101,102,380],'س۱'],
['powers',0,'جنگ قدرت‌ها','پس از بیداری الف‌ها','والار در برابر ملکور','اورومه الف‌ها را یافت. خطر اسارت آنان، والار را به رویارویی مستقیم کشاند.','سپاه غرب به شمال تاخت. محاصرهٔ اوتومنو به نبرد در ژرفای دژ کشید. تولکاس ملکور را افکند و او را با زنجیر آنگاینور بستند.','ملکور به ماندوس برده شد. همهٔ نهانگاه‌ها پاک نشدند و سائورون از دسترس بیرون ماند.',[110,108,112,103,3],'س۳'],
['beleriand',1,'جنگ‌های بلریاند','از بازگشت مورگوت تا جنگ خشم','الف‌ها، اداین و متحدانشان در برابر آنگباند','مورگوت پس از کشتن فینوه و ربودن سیلماریل‌ها به شمال بازگشت. سیندار پیش از رسیدن نولدور با سپاهش روبه‌رو شدند.','پیروزی‌های زیر ستارگان و نبرد باشکوه راه محاصرهٔ آنگباند را گشود. شعلهٔ ناگهان حلقهٔ محاصره را شکست. در نبرد اشک‌های بی‌شمار امید پیروزی در میدان باز از دست رفت.','شهرهای پنهان یکی پس از دیگری افتادند. سفر ائارندیل زمینهٔ مداخلهٔ غرب را فراهم کرد.',[960,564,962,565,566,963,964,965,567,966,967,971,568,112,114,118,125,124],'س۱۰ س۱۳ س۱۸ س۲۰ س۲۳ س۲۴'],
['oath',1,'سه کشتار خویشاوندان','از آمان تا مصب سیریون','پیروان سوگند فئانور در برابر دیگر الف‌ها','نخستین درگیری بر سر کشتی‌های تلری بود. دو کشتار بعدی در پی ادعای مالکیت گوهر روی داد.','در آلکوآلونده کشتی‌ها به زور گرفته شدند. در دوریات دیور کشته شد. در دهانه‌های سیریون حتی برخی از سپاهیان مهاجم از کشتار سر باز زدند.','گوهر به دست وارثان فئانور نیفتاد. الروند و الروس از خانواده جدا شدند.',[961,970,972,113,158,1,202,598],'س۹ س۲۲ س۲۴'],
['wrath',1,'جنگ خشم و سقوط آنگباند','پایان دوران اول','سپاه غرب و اداین در برابر مورگوت','ائارندیل از جانب دو تبار به غرب رسید تا برای بازماندگان درخواست یاری کند.','سپاه غرب به فرماندهی ائونوه پیشروی کرد. اژدهایان بالدار مدتی ورق را برگرداندند. ائارندیل و پرندگان بزرگ وارد جنگ شدند و آنکالاگون فرو افتاد.','مورگوت به بند افتاد. بخش بزرگی از بلریاند زیر آب رفت و جغرافیای دوران بعد شکل گرفت.',[568,730,118,112,125,124],'س۲۴'],
['eregion',2,'جنگ الف‌ها و سائورون','۱۶۹۳ تا ۱۷۰۱','سائورون در برابر الف‌ها، دورف‌ها و نومه‌نور','الف‌ها با آشکار شدن حلقهٔ یگانه از به کار بردن سه حلقه دست کشیدند. سائورون حلقه‌ها را می‌خواست.','ارگیون غارت شد. الروند با بازماندگان عقب نشست. فشار بر ریوندل و لیندون با رسیدن نیروی دریایی نومه‌نور کاهش یافت. در گواتلو راه عقب‌نشینی دشمن بسته شد.','سائورون گریخت. مرکز صنعت نولدور احیا نشد و ریوندل به پناهگاهی ماندگار تبدیل شد.',[569,973,974,49,46,50,1,6,3,34],'ک ح پب'],
['pharazon',2,'لشکرکشی فارازون به امبار','۳۲۶۱ تا ۳۲۶۲','نومه‌نور در برابر سائورون','ادعای سروری سائورون بر آدمیان به رقابت با شاه نومه‌نور انجامید.','ناوگان شاه در امبار نیرو پیاده کرد. با دیدن شکوه سپاه، نیروهای سائورون پراکنده شدند و خود او ظاهراً تسلیم شد.','شاه اسیرش را به جزیره برد. پیروزی بدون نبرد بزرگ به نفوذ دشمن در دربار انجامید.',[39,3,48],'ن پب'],
['west',2,'یورش به آمان و سقوط نومه‌نور','۳۳۱۹','شاه‌پرستان نومه‌نور در برابر منع والار','فارازون به امید گریز از مرگ فرمان ساخت ناوگان بزرگ را داد.','با پیاده شدن شاه در ساحل آمان، مانوه از ارو یاری خواست. دریا شکافت و ناوگان و جزیره از میان رفتند.','کشتی‌های وفاداران به شرق رسیدند. این فاجعه حاصل یک نبرد دریایی عادی نبود.',[39,689,98,48,380,5,4],'ن پب'],
['alliance',2,'جنگ اتحاد واپسین','۳۴۲۹ تا ۳۴۴۱','الندیل و گیل‌گالاد در برابر سائورون','سقوط میناس ایتیل و فرار ایسیلدور اتحاد پادشاهان الف و انسان را ضروری کرد.','سپاه متحد در داگورلاد پیروز شد. محاصرهٔ هفت‌سالهٔ باراد دور با خروج خود سائورون به میدان پایان گرفت.','هر دو شاه جان باختند. ایسیلدور حلقه را برداشت و با باقی ماندن آن امکان بازگشت سائورون باقی ماند.',[570,975,6,5,4,3,1,503,59],'ح پب ی۲.۲'],
['angmar',3,'جنگ‌های آنگمار','حدود ۱۳۰۰ تا ۱۹۷۵','شاه جادوپیشه در برابر پادشاهی‌های شمال','تقسیم آرنور، شمال را در برابر قدرت تازهٔ آنگمار آسیب‌پذیر کرد.','رودائور به دشمن پیوست و کاردولان زیر فشار رفت. سرانجام فورنوست سقوط کرد. سپاه اعزامی گوندور با نیروهای غرب و ریوندل ضدحمله کرد.','فرمانروای آنگمار گریخت. آرتداین بازسازی نشد و وارثانش زندگی تکاوران را آغاز کردند.',[983,984,950,440,436,166,46],'پا پب'],
['kin',3,'جنگ داخلی گوندور','۱۴۳۲ تا ۱۴۴۸','الداکار در برابر کاستامیر','مخالفان جانشینی الداکار، تبار شمالی مادرش را بهانه کردند. بنادر جنوب پایگاه شورش شدند.','اوسگیلیات سوخت و الداکار به شمال گریخت. ده سال بعد بازگشت و در گذرگاه‌های اروی کاستامیر را کشت. طرفداران کاستامیر در پلارگیر محاصره شدند.','شورشیان از راه دریا به امبار رفتند و دشمنی دریایی عمیق‌تر شد.',[816,978,55],'پا پب'],
['corsairs',3,'جنگ‌های امبار و یورش‌های دریایی','چندین لشکرکشی در دوران سوم','گوندور در برابر قدرت‌های دریایی جنوب','کنترل بندر امبار بر امنیت ساحل و دهانه‌های آندوین اثر داشت. طرف‌های جنگ در طول سده‌ها تغییر کردند.','محاصرهٔ امبار در دورهٔ نخست گسترش گوندور، گریز شورشیان پس از جنگ داخلی و یورش تورونگیل به کشتی‌ها سه مقطع جداگانه‌اند.','در جنگ حلقه، تصرف ناوگان در پلارگیر امکان رساندن نیروهای جنوب به پله‌نور را فراهم کرد.',[977,978,573,21,55],'پا ب۵.۹'],
['wagons',3,'جنگ‌های ارابه‌سواران','۱۸۵۱ تا ۱۹۴۴','اتحادهای شرقی در برابر گوندور و مردمان شمال','حمله از شرق، ارتباط گوندور با متحدان شمالی را گسست.','پس از شکست دشت‌ها، کالیمه‌تار دشمن را عقب راند. در هجوم بعدی، اوندوهر و پسرانش کشته شدند. ائارنیل پس از پیروزی در جنوب به اردوگاه فاتحان حمله کرد.','سپاه مهاجم درهم شکست و بحران جانشینی به پادشاهی ائارنیل دوم انجامید.',[979,980,981,982,55],'پا پب'],
['ithil',3,'بازگشت نزگول به موردور','۲۰۰۰ تا ۲۰۰۲','نه سوار در برابر نگهبانان میناس ایتیل','نزگول پس از سقوط آنگمار در موردور گرد آمدند. شهر شرقی راه ورودی گذرگاه را نگهبانی می‌کرد.','پس از دو سال محاصره، دژ و سنگ بینای آن به دست مهاجمان افتاد.','میناس ایتیل به میناس مورگول بدل شد. در غرب، میناس آنور نام میناس تیریت گرفت.',[985,950,45,57],'پا پب پ'],
['celebrant',3,'جنگ بالکوت و سواری ائورل','۲۵۱۰','گوندور و ائوتئود در برابر بالکوت و اورک‌ها','عبور مهاجمان از آندوین، کالن‌آردون را به خطر انداخت. کیریون پیک‌هایی به شمال فرستاد.','بوروندیر پیام را رساند. سواران ائورل پس از سفری شتابان هنگامی رسیدند که سپاه گوندور در دشت کلبرانت گرفتار شده بود.','کیریون سرزمین را به متحدان تازه سپرد. پیمان دو طرف مبنای اتحاد روهان و گوندور شد.',[986,56,55],'پی پا'],
['rohirrim',3,'جنگ روهیریم','۲۷۵۴ تا ۲۷۵۹','هلم و مردم روهان در برابر وولف و دونلندی‌ها','در ۲۷۵۴ فرکا به ادوراس رفت و دختر هلم را برای پسرش وولف خواست. گفت‌وگو به تهدید کشید. هلم بیرون تالار با یک ضربه فرکا را کشت و خاندان او را دشمن خواند. وولف چهار سال برای بازگشت فرصت داشت.','در ۲۷۵۸ هم‌زمان با هجوم از شرق، دونلندی‌ها از ایزن گذشتند. کمک گوندور هم به علت حمله به سواحلش به تعویق افتاد. هلم در گدارها شکست خورد و به دژ شاخ‌آواز پناه برد. هالت بر درگاه مدوسلد کشته شد. وولف در ادوراس بر تخت نشست.','در بهار ۲۷۵۹ فرئالاف، خواهرزادهٔ هلم، با گروهی اندک از دونهارو پایین آمد و وولف را در مدوسلد کشت. با رسیدن کمک گوندور دشمنان رانده شدند. فرئالاف نخستین شاه از شاخهٔ دوم خاندان ائورل شد. در جشن تاج‌گذاری او سارومان هدایایی آورد و اندکی بعد در آیزنگارد مستقر شد.',[330,890,891,331,332,333,56,488,486,481,483,484,988,989,12,58],'پا پب'],
['dwarves',3,'جنگ دورف‌ها و اورک‌ها','۲۷۹۳ تا ۲۷۹۹','خاندان‌های دورف در برابر اورک‌های کوهستان مه‌آلود','کشته شدن ترور به دست آزوگ در موریا قبایل پراکنده را گرد آورد.','جنگ از شمال به جنوب کشیده شد. در آزانولبیزار، تورین از شاخهٔ بلوط سپر ساخت و داین آزوگ را از پا درآورد.','تلفات چنان سنگین بود که پیروزی به اسکان دوبارهٔ موریا نینجامید. داین از خطری درون دروازه آگاه بود.',[571,16,44,8],'پا پب'],
['erebor',3,'از سقوط اره‌بور تا نبرد پنج سپاه','۲۷۷۰ تا ۲۹۴۱','دورف‌ها، الف‌ها و مردم دریاچه در برابر اورک‌ها و وارگ‌ها','اسماگ با گرفتن کوه تنها بازماندگان را به تبعید فرستاد. بازگشت تورین مسئلهٔ مالکیت گنج و جبران خسارت شهر را پیش کشید.','بارد اژدها را کشت. سپاه داین در آستانهٔ رویارویی با محاصره‌کنندگان بود که خبر رسیدن بولگ صف‌بندی را تغییر داد. ورود عقاب‌ها و بئورن به شکستن حمله کمک کرد.','تورین، فیلی و کیلی جان باختند. داین شاه شد و دیل از نو برخاست.',[990,993,86,16,18,19,9,52],'ه۱۴ ه۱۵ ه۱۷ ه۱۸ پا'],
['ring',3,'جنگ حلقه','۳۰۱۸ تا ۳۰۱۹','ملت‌های آزاد در برابر سائورون و نیروهای سارومان','جست‌وجوی حلقه هم‌زمان با تدارک یورش‌های آشکار به مرزها شدت گرفت.','در غرب، روهان از گدارها تا دژ شاخ‌آواز عقب نشست. در جنوب سرنوشت میناس تیریت در پله‌نور رقم خورد. حملات شمال مانع تمرکز همهٔ متحدان در یک جبهه شد.','حرکت سپاه غرب به دروازهٔ سیاه فرصتی برای حامل حلقه ساخت. نابودی حلقه قدرت سائورون را فرو ریخت، اما شایر هنوز در اشغال بود.',[994,995,996,997,998,999,572,1000,1001,573,1002,1003,1004,574,575,3,2,10,24,21,45],'پب ب۵.۱۰ ب۶.۳ ب۶.۸'],
['isengard',3,'جنگ آیزنگارد و روهان','فوریه و مارس ۳۰۱۹','روهیریم و انت‌ها در برابر سارومان','سارومان با نفوذ در دربار و تجهیز سپاه، گذرگاه‌های غرب روهان را هدف گرفت.','تئودرد در نبرد نخست کشته شد. پس از نبرد دوم بازماندگان پراکنده شدند. در دژ شاخ‌آواز مدافعان با شکاف دیوار روبه‌رو شدند. هم‌زمان انت‌ها آیزنگارد را ویران کردند.','با رسیدن نیروهای ارکنبراند و گندالف و بسته شدن راه گریختگان به دست هورن‌ها، روهان امکان یاری گوندور یافت.',[998,999,572,1000,12,29,31,927,483,58],'گد د۳.۷ د۳.۸ د۳.۹'],
['north',3,'جبهه‌های شمال و سقوط دول گولدور','مارس و آوریل ۳۰۱۹','مردم دیل، دورف‌ها و الف‌های جنگل در برابر شرقی‌ها و سپاه دول گولدور','در روزهای محاصرهٔ گوندور، سپاه‌های دیگری در شمال راه افتادند.','براند و داین کنار اره‌بور افتادند. مدافعان به کوه عقب نشستند. تراندویل زیر درختان جنگید و سه حمله به لورین دفع شد.','پس از سقوط سائورون، محاصرهٔ کوه شکست. کله‌بورن از رود گذشت و گالادریل دیوارهای دول گولدور را فرو ریخت.',[1002,1003,1004,0,52,53,47,54],'پب'],
['south',3,'نبردهای گوندور و آخرین لشکرکشی غرب','مارس ۳۰۱۹','گوندور و متحدان در برابر موردور، هاراد و ناوگان جنوب','با سقوط دفاع شرقی اوسگیلیات، راه عقب‌نشینی فارامیر و سربازانش به شهر زیر حمله قرار گرفت.','محاصره به شکستن دروازهٔ شهر انجامید. سواره‌نظام روهان از شمال و نیروهای آراگورن با کشتی‌های تصرف‌شده از جنوب رسیدند. سپاه پیروز سپس به سوی مورانون رفت.','در برابر دروازهٔ سیاه هدف خریدن وقت بود. فرودو و سم به شکاف هلاکت رسیدند و سقوط گالوم همراه حلقه جنگ را پایان داد.',[1001,573,574,57,495,21,28,29,30,31,950,13],'ب۵.۴ ب۵.۶ ب۵.۹ ب۵.۱۰ ب۶.۳'],
['shire',3,'آزادسازی شایر','نوامبر ۳۰۱۹','هابیت‌ها در برابر افراد شارکی','مقررات سخت، مصادرهٔ محصول و قطع درختان چهرهٔ شایر را در غیاب مسافران تغییر داده بود.','مری و پیپین مردم را به مقاومت خواندند. راه افراد مسلح را در بای‌واتر بستند. فرودو کوشید جلوی کشتن تسلیم‌شدگان را بگیرد.','مرگ سارومان پایان اشغال بود. سم بخشی از سال بعد را به بازکاشت درختان گذراند.',[575,51,25,26,10,24,12],'ب۶.۸ ب۶.۹'],
['lammoth',1,'لاموت و نبرد زیر ستارگان','بازگشت نولدور','سپاهیان فئانور و فینگولفین در برابر نیروهای شمال','دو گروه نولدور از دو راه متفاوت به ساحل رسیدند. گروه نخست پس از گذر با کشتی هنوز استحکامات کاملی نداشت.','سپاه فئانور زیر ستاره‌ها حمله را دفع کرد. تعقیب شتاب‌زده فرمانده‌اش را تا کمین بالروگ‌ها برد. گروه فینگولفین پس از گذر از یخ نیز در لاموت درگیر شد و آرگون، پسر فینگولفین، در روایت متأخر آنجا افتاد.','با برپایی اردوها در دو سوی دریاچهٔ میتریم، اختلاف بر سر رها کردن همراهان هنوز به قوت خود باقی بود.',[564,962,113,114,391,125],'س۹ س۱۳ شیبولت'],
['siege',1,'محاصرهٔ آنگباند','از نبرد باشکوه تا شعلهٔ ناگهان','خاندان‌های نولدور و هم‌پیمانان در برابر مورگوت','پس از پیروزی داگور آگلارب، الف‌ها به جای یورش مستقیم به اعماق دژ بر بستن راه خروج سپاه تمرکز کردند.','نگهبانی در بلندی‌ها راه جنوب را دشوار ساخت. گلائورونگ پیش از رسیدن به رشد کامل بیرون آمد و سواران فینگون او را عقب راندند. بعدها رودهای آتش و حملهٔ هماهنگ از شمال مواضع ثابت را ویران کرد.','دورتونیون سقوط کرد و جبههٔ شرقی از غرب جدا افتاد. مرگ فینگولفین یکی از پیامدهای همین گسست بود.',[565,566,112,114,115,124,406],'س۱۳ س۱۸'],
['doriath',1,'جنگ دوریات و نوگرود','پس از ماجرای فرزندان هورین','دورف‌های نوگرود در برابر سیندار و الف‌های سبز','در روایت چاپ‌شده، اختلاف بر سر گردنبند ناوگلامیر با قتل تینگول بالا گرفت. خبر کشته شدن استادکاران در نوگرود به بسیج سپاه انجامید.','پس از رفتن ملیان، مهاجمان وارد منگروت شدند و گردنبند را با سیلماریل بردند. برن از حمله خبر یافت. الف‌های سبز در گذرگاه رود گلیون راه بازگشت مهاجمان را بستند.','برن گردنبند را به لوتین رساند. بازسازی دوریات به دست دیور مدتی کوتاه دوام آورد. حملهٔ بعدی کار پسران فئانور بود.',[968,969,970,151,121,116,117,123,394,412],'س۲۲'],
['hidden',1,'سقوط شهرهای پنهان','پس از نبرد اشک‌های بی‌شمار','نیروهای مورگوت در برابر مدافعان نارگوتروند و گوندولین','شکست سپاه متحد از امکان یاری مشترک شهرها کاست. موقعیت پنهان و راه‌های دشوار هنوز برای دو شهر زمان می‌خرید.','در تومهالاد نیروهای نارگوتروند شکست خوردند و گلائورونگ از روی پل گذشت. سال‌ها بعد راه‌های گوندولین با خیانت مائگلین آشکار شد و حمله در هنگام جشن به شهر رسید.','از نارگوتروند اسیران را به شمال بردند. در گوندولین راه پنهان ایدریل به گروهی امکان گریز داد و در مصب سیریون امید تازه‌ای پدید آمد.',[967,971,119,150,185,118,100,393,122,598],'س۲۱ س۲۳'],
['gladden',3,'کمین در دشت‌های گلادن','سال ۲ دوران سوم','گروه ایسیلدور در برابر اورک‌های کوهستان','راه بازگشت به شمال از کنار آندوین می‌گذشت. دشمن از بلندای دامنه امکان زیر نظر گرفتن دسته‌ای را داشت که با تجهیزات سنگین در زمین باز حرکت می‌کرد.','آرایش دفاعی نخستین حمله را دفع کرد. در حملهٔ بعد، مهاجمان به سپرها چسبیدند و مدافعان را از صف جدا کردند. الندور از پدر خواست پیش از فروپاشی کامل حلقه را از میدان دور کند.','ایسیلدور هنگام عبور از آب حلقه را از دست داد و هدف تیر قرار گرفت. سه پسر بزرگش کشته شدند. والاندیل که در ریوندل مانده بود وارث شمال شد.',[976,4,360,361,362,469,470,46],'گ پب'],
['early-gondor',3,'جنگ‌های نخستین گوندور با شرق و جنوب','سده‌های پنجم تا دوازدهم','شاهان گوندور در برابر شرقی‌ها و قدرت‌های هاراد','راه‌های باز شرق و احتمال حمله از دریای جنوب دو مسئلهٔ متفاوت برای گوندور بودند. در دورهٔ اوستوهر نخستین یورش‌های بزرگ شرقی آغاز شد.','تاراستار که نام رومنداکیل گرفت شرقی‌ها را عقب راند. در دورهٔ شاهان دریا، ائارنیل اول بندر امبار را گرفت. کیریاندیل در نبرد با مردان هاراد کشته شد و پسر او کیریاهر با نیروی زمینی و دریایی محاصره را در هم شکست.','کیریاهر نام هیارمنداکیل، فاتح جنوب، را گرفت. تسلط بر مسیر ساحلی مدتی به اوج قدرت گوندور کمک کرد، ولی مرز جنوبی برای همیشه آرام نماند.',[977,512,55],'پا پب'],
['greenfields',3,'یورش گابلین‌ها به شایر','۲۷۴۷','هابیت‌های بخش شمالی در برابر گروه گلفیمبول','هم‌زمان با ناامنی راه‌های غرب کوهستان، گروهی از اورک‌ها تا بخش شمالی شایر پیش آمدند.','باندوبراس توک، مشهور به گاوغرّان، دفاع را بر عهده گرفت. در بازگویی هابیتی، سرِ فرماندهٔ مهاجمان با ضربهٔ چماق به درون سوراخی افتاد و راوی آن را به شوخی به پیدایش بازی گلف پیوند می‌زند.','یورش دفع شد. تا نبرد بای‌واتر در پایان جنگ حلقه، شایر میدان نبرد دیگری از این دست نشد.',[987,900,51,575,9],'ه۱ پیش ب۶.۸'],
['poros',3,'جنگ مرز هاراد و گدار پوروس','۲۸۸۵','گوندور و سواران روهان در برابر هاراد','بر سر قلمرو جنوب گوندور، سپاه هاراد از سمت جنوب به مرزها فشار آورد. گوندور به یاری متحدانش نیاز داشت.','فولکوینه آماده بود خود به جنگ برود. به اصرار مشاوران در خانه ماند و دو پسرش فولکرد و فاسترد را همراه سواران فرستاد. در نبرد کنار گذرگاه رود هر دو برادر کشته شدند.','متحدان پیروز شدند. بر فراز گور مشترک دو شاهزاده تپه‌ای ساختند که یاد پیمان و هزینهٔ آن در مرز جنوبی ماند.',[991,832,893,894,55,56],'پا پب'],
['dolguldur',3,'کشمکش شورای سفید با دول گولدور','۲۰۶۳ تا ۲۹۴۱','شورای سفید در برابر قدرت پنهان سیاه‌بیشه','گندالف برای شناخت نیرویی که جنوب جنگل را ناامن می‌کرد وارد دژ شد. عقب‌نشینی دشمن مدتی به صلح مراقبانه انجامید.','در ورود بعدی، گندالف هویت سائورون را شناخت و تراین را در سیاهچال یافت. سارومان نخست با حمله مخالفت کرد. در سال سفر بیلبو سرانجام شورا به دژ حمله کرد.','سائورون عقب‌نشینی را از پیش آماده کرده بود و به موردور رفت. نزگول بعدتر به دژ بازگشتند. پایان نظامی آن به نبردهای شمال در آخر جنگ حلقه موکول شد.',[992,1004,53,54,45,2,3,12,0],'ح پب ق'],
['orcs',3,'نبردهای پیش از جنگ حلقه در شمال','سال‌های پس از نبرد پنج سپاه','دورف‌های گروه بالین در برابر اورک‌های موریا','پس از بازسازی اره‌بور، بالین برای بازپس‌گیری خانهٔ کهن دورف‌ها راهی غرب شد. در ابتدا بخشی از تالارها و کارگاه‌ها به دست گروه افتاد.','بالین هنگام رفتن به کنار آبگیر کشته شد. دشمن از شرق فشار آورد و راه غربی هم بسته شد. آخرین نوشته‌های دفتر مزربول محاصره را از دید کسانی بازمی‌گوید که دیگر راهی برای رساندن پیام نداشتند.','خبر قطعی سال‌ها بعد با عبور یاران از تالار اسناد به بیرون رسید. نبرد کوتاه یاران در همان اتاق رخدادی جدا از نابودی گروه بالین بود.',[996,44,23,52,2],'ی۲.۲ ی۲.۵ پب'],
['riders',3,'تعقیب حامل حلقه تا گدار بروینن','سپتامبر و اکتبر ۳۰۱۸','نزگول در برابر حامل حلقه و محافظان او','سواران برای پیدا کردن شایر و نام بگینز راهی شمال شدند. عبور از مرزهای زیر مراقبت تکاوران راه را برای جست‌وجو باز کرد.','پس از ناکامی در بری، در ودرتاپ ضربهٔ تیغهٔ مورگول به فرودو رسید. گروه با کمک آراگورن و سپس گلورفیندل به گدار نزدیک شد. سیلاب اسب‌های تعقیب‌کنندگان را از پا انداخت.','ریوندل برای درمان فرودو و تشکیل شورا فرصت یافت. از میان رفتن مرکب‌ها به معنی نابودی خود نه سوار نبود.',[994,995,950,10,21,166,60,46],'ی۱.۱۱ ی۲.۱ ی۲.۲']
]
wars414.sort((a,b)=>a[1]-b[1])
const battles414=data.flatMap((x,i)=>x[0]==='نبرد'?[i]:[])
const era414=['پیش از خورشید','دوران اول','دوران دوم','دوران سوم']
const warFind414=s=>clean(s).replace(/اوسگیلیات/g,'اوزگیلیات').replace(/[‌\sـ]/g,'').replace(/روهیروم|روهیریم|روهیریان|rohirrim/gi,'روهیریم')
const warHit414=(w,q)=>warFind414([w[0],w[2],w[3],w[4],...w.slice(5,8),...campaigns415[w[0]].flat(),...sides415[w[0]].flat(4),...front415[w[0]].slice(2),w[0]==='isengard'?'هلمز دیپ هورنبرگ':w[0]==='rohirrim'?'جنگ هلم هلمز دیپ هورنبرگ زمستان بلند زمستان طولانی Long Winter Helm Hammerhand Wulf Frealaf':'',...w[8].map(i=>data[i].slice(1,3).join(' '))].join(' ')).includes(warFind414(q))
const warLinks414=i=>flow411(wars414.filter(w=>w[8].includes(i)).map(w=>a411('wars/'+w[0],w[2])).join(''),'در جنگ‌ها')
function warPage414(sub){
 const w=wars414.find(r=>r[0]===sub)
 document.title=(w?w[2]:'جنگ‌ها و نبردها')+' | اطلس سرزمین میانه'
 if(w){
  const [slug,a,t,y,s,c,m,o,ids,b]=w
  const helm=slug==='rohirrim'
  const refs=b.split(' ').map(k=>'<li>'+books413[k]+'</li>').join('')
  const related=relatedWars415(slug,ids,a)
  const ext=campaigns415[slug]
  const blocks=[['زمینهٔ درگیری',c],...ext.slice(0,helm?2:1),['جریان جنگ',m],...(helm?[ext[2],['زمستان بلند','راه‌ها از نوامبر زیر برف ماندند. در دژ، گرسنگی پناهندگان را تهدید می‌کرد. هاما با گروهی برای یافتن آذوقه بیرون رفت و در برف ناپدید شد. هلم شب‌ها با جامهٔ سفید از دژ بیرون می‌رفت و به اردوگاه محاصره‌کنندگان می‌تاخت. یک بامداد پیکرش را ایستاده و یخ‌زده بر فراز خاکریز یافتند. دژ تسلیم نشد.'],ext[3]]:ext.slice(1)),['نتیجه و پیامدها',o],helm?ext[4]:front415[slug].slice(2)]
  const toc='<details class="tr-toc"><summary>فهرست این جنگ · '+num(blocks.length)+' بخش</summary>'+blocks.map(([h],n)=>'<button type="button" data-warjump="'+n+'">'+h+'</button>').join('')+'</details>'
  main.innerHTML='<div class="tr-root tr-read war415">'+a411('wars','همهٔ جنگ‌ها')+'<p>'+era414[a]+' · '+y+'</p><h1>'+t+'</h1><strong>'+s+'</strong>'+hidden(order415(slug)+toc+blocks.map(([h,p],n)=>'<section tabindex="-1" class="tr-part" id="warpart'+n+'"><h2>'+h+'</h2><p>'+p+'</p></section>').join('')+(helm?'<section class="sheet"><h2>کتاب، انیمیشن و دو نبرد در یک دژ</h2><p>پیوست الف از دختر هلم نام نمی‌برد. در انیمیشن ۲۰۲۴ او را هرا می‌نامند و نقش اصلی دفاع و رویارویی نهایی با وولف را به او می‌دهند. در کتاب، فرئالاف وولف را در ادوراس می‌کشد. نبرد آیزنگارد با تئودن در همین دره، در سال ۳۰۱۹ و حدود ۲۶۰ سال بعد رخ داد.</p><div class="flow">'+a411('cinema/rohirrim','انیمیشن جنگ روهیریم')+linkId(1030)+a411('journeys/49','مسیر پناهندگان در اقتباس')+a411('wars/isengard','جنگ زمان تئودن')+'</div></section>':'')+['نبرد','شخصیت','مکان'].map((v,j)=>flow411(ids.filter(i=>data[i][0]===v&&!roster415(slug).includes(i)).map(linkId).join(''),['نبردها و رخدادها','دیگر چهره‌های مرتبط با این دوره','جغرافیای جنگ'][j])).join('')+warMap415(w)+warTimes415(w)+flow411(journeyLinks411(related),'مسیرها و سفرهای مرتبط')+'<h2>مآخذ کتاب</h2><ul>'+refs+'</ul>')+'</div>'
  main.querySelectorAll('[data-warjump]').forEach(btn=>btn.onclick=()=>{
   btn.closest('details').open=false
   const target=$('warpart'+btn.dataset.warjump)
   target.focus({preventScroll:true});target.scrollIntoView({block:'start'})
  })
  return
 }
 main.innerHTML='<div class="tr-root"><h1>جنگ‌ها و نبردها</h1><p>هر پرونده زمینه، طرف‌ها و پیامدهای یک جنگ یا مجموعه‌ای از درگیری‌ها را نشان می‌دهد. برای یک نبرد مشخص، فهرست نبردها را ببینید.</p><div class="flow">'+a411('wars/rohirrim','جنگ روهیریم ←')+a411('wars/ring','جنگ حلقه ←')+'<button class="chip" id="toBattles415">فهرست نبردها ↓</button>'+'</div><div class="tr-bar"><input id="warQ" type="search" aria-label="جست‌وجوی جنگ" placeholder="جنگ، مکان، فرمانده یا عبارت"><select id="warAge" aria-label="دوران">'+opts411([['','همهٔ دوران‌ها'],...era414.map((e,i)=>[i,e])])+'</select></div><div id="warList"></div></div>'
 const filter=()=>{
  let v=$('warAge').value,q=$('warQ').value
  let ws=wars414.filter(w=>(!v||w[1]===+v)&&warHit414(w,q))
  let bs=battles414.filter(i=>(!v||+v===(i===86?3:i<569||i>=960&&i<=972?1:[569,570,973,974,975].includes(i)?2:3))&&(matchBattle416(i,q)))
  $('warList').innerHTML=(['هلمزدیپ','هورنبرگ','hornburg'].includes(warFind414(q))?flow411(linkId(483)+linkId(484),'مکان‌ها'):'')+'<h2>'+num(ws.length)+' پرونده · '+num(bs.length)+' نبرد</h2><div class="tr-grid tr-wide">'+ws.map(w=>'<a class="sheet warCard" href="#wars/'+w[0]+'"><small>'+era414[w[1]]+' · '+w[3]+'</small><strong>'+w[2]+' ←</strong><span>'+w[4]+'</span></a>').join('')+'</div>'+(bs.length?'<h2 id="listBattles415">فهرست نبردها</h2><div class="tr-grid tr-wide">'+bs.map(i=>'<a href="#item/'+i+'" class="sheet warCard"><strong>'+data[i][1]+' ←</strong><span>'+esc(battles[i]?.[2]||data[i][3])+'</span></a>').join('')+'</div>':'')+(!ws.length&&!bs.length?'<p>نام کوتاه‌تر یا دوران دیگری را امتحان کنید.</p>':'')
 }
 $('toBattles415').onclick=()=>($('listBattles415')||$('warList')).scrollIntoView({block:'start'})
 $('warQ').oninput=filter;$('warAge').onchange=filter;filter()
}
features.wars=['جنگ‌ها و نبردها','از جنگ قدرت‌ها تا آزادسازی شایر','M3 3l5 1 13 16-1 1L4 8zM17 21l4-4M3 20l6-7M3 17l4 4M14 8l3-4 4-1-1 5-4 3',warPage414]

;'use strict'
milestones.push(['۴.۱۴.۰','جهان‌شناسی و جنگ‌ها','۲۰ فصل، ۵۰ سرگذشت، رویدادهای سفر و یادآوری بند مطالعه','cosmos'])
const newArt414=[689,98,99,101,730,102,103,107,110]
for(const i of newArt414)photos['face'+i][4]='اطلس ۴.۱۴ · تصویرسازی با هوش مصنوعی'
function readerImage414(i){return 'img/'+(newArt414.includes(i)?'face':'story')+i+'.webp'}
const settings414=(()=>{
 let obj
 try{obj=JSON.parse(localStorage.getItem('atlas.read414'))}catch{}
 const valid=o=>o&&typeof o==='object'&&!Array.isArray(o)
 return {edition:obj?.edition,anchors:obj?.anchors,size:[16,18,20,22,24].includes(obj?.size)?obj.size:18,height:[1.8,2.15,2.5].includes(obj?.height)?obj.height:2.15,pos:valid(obj?.pos)?obj.pos:{},marks:valid(obj?.marks)?obj.marks:{},last:obj?.last}
})()
function persist414(){
 try{localStorage.setItem('atlas.read414',JSON.stringify(exportReader415()))}catch{if($('status414'))$('status414').textContent='حافظهٔ محلی در دسترس نیست.'}
}
function href414(k){return k[0]==='w'?'#cosmos/'+k:'#item/'+k.slice(1)+'/life'}
let clearRead414=()=>{}, pending414=null
function remember414(k,n,label){return '<a class="tr-btn" href="'+href414(k)+'" data-resume414="'+k+'" data-step414="'+n+'">'+esc(label)+'</a>'}
document.addEventListener('click',ev=>{
 const a=ev.target.closest('[data-resume414]')
 if(a&&!ev.metaKey&&!ev.ctrlKey)pending414=[a.dataset.resume414,+a.dataset.step414]
})
function saved414(all){
 const s=settings414,k=s.last
 let l=''
 if(tales413[k]?.parts?.[s.pos[k]])l+=remember414(k,s.pos[k],'ادامهٔ '+tales413[k].name+' · بند '+num(1+s.pos[k]))
 if(all)for(const [key,arr]of Object.entries(s.marks)){
  if(!Array.isArray(arr))continue
  for(const n of arr)if(Number.isInteger(n)&&tales413[key]?.parts?.[n])l+=remember414(key,n,tales413[key].name+' · '+tales413[key].parts[n][1])
 }
 return flow411(l,all?'مطالعه و نشان‌های بندها':'')
}
function sequence414(steps){return '<ol class="trail414" aria-label="ترتیب خواندن">'+steps.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol>'}
function lifeTime414(i){
 let events=[...new Set(forItem44.get(i)||[])].filter(n=>!(n in merged47)&&times44[n].a!==5&&times44[n].station414==null).sort(orderTimes44)
 const parts=[['رویدادهای دارای تاریخ',events.filter(n=>times44[n].year>0)],['بدون سال قطعی',events.filter(n=>!times44[n].year)]]
 return '<details class="tr-toc"><summary>خط زمانی '+esc(data[i][1])+' · '+num(events.length)+' رویداد</summary>'+parts.map(([t,ns])=>ns.length?'<h3>'+t+'</h3>'+ns.map(n=>'<a class="line414" href="#time/e'+n+'"><small>'+esc(timeNames44[times44[n].a]+' · '+times44[n].y)+'</small>'+esc(times44[n].n)+' ←</a>').join(''):'').join('')+a411('time/i'+i,'همه در گاه‌شمار')+'</details>'
}
function reading414(k,a){
 clearRead414()
 const root=main.querySelector('.tr-read'),isW=k[0]==='w',i=+k.slice(1),s=settings414,parts=[...root.querySelectorAll('[id^=tr-p]')]
 const marks=Array.isArray(s.marks[k])?s.marks[k]:(s.marks[k]=[])
 const target=root.querySelector('.tr-toc')
 const found=a.parts[s.pos[k]]?s.pos[k]:0
 const pending=pending414?.[0]===k?pending414[1]:null
 pending414=null
 target.insertAdjacentHTML('beforebegin','<div class="bar414"><button type="button" id="resume414" '+(found?'':'hidden')+'>ادامه از بند '+num(found+1)+'</button><button id="smaller414" aria-label="الف− کوچک‌تر کردن متن">الف−</button><button id="larger414" aria-label="الف+ بزرگ‌تر کردن متن">الف+</button><button id="gap414">فاصلهٔ سطر</button><span id="status414" aria-live="polite"></span></div><div class="track414"><div></div></div><div class="tr-links" id="marks414"></div>')
 const draw=()=>{
  root.style.setProperty('--read-size',s.size+'px');root.style.setProperty('--read-gap',String(s.height))
  $('smaller414').disabled=s.size<=16;$('larger414').disabled=s.size>=24
  $('gap414').textContent='فاصلهٔ سطر · '+s.height.toLocaleString('fa-IR')
  $('marks414').innerHTML=marks.filter(n=>parts[n]).map(n=>'<button type="button" class="tr-btn" data-jump="'+n+'">★ '+esc(a.parts[n][1])+'</button>').join('')
 }
 const go=n=>{
  const el=parts[n];if(!el)return
  if(el.closest('.parallel415'))el.closest('.parallel415').open=true
  if(el.tagName==='DETAILS')el.open=true
  el.tabIndex=-1;el.focus({preventScroll:true});el.scrollIntoView({block:'start',behavior:'instant'})
  storeAt(n)
 }
 $('resume414').onclick=()=>go(found)
 $('marks414').onclick=e=>{if(e.target.dataset.jump!=null)go(+e.target.dataset.jump)}
 for(const [id,d]of [['smaller414',-2],['larger414',2],['gap414',0]])$(id).onclick=()=>{
  if(d)s.size=Math.max(16,Math.min(24,s.size+d))
  else s.height=s.height===1.8?2.15:s.height===2.15?2.5:1.8
  draw();persist414()
 }
 const storeAt=n=>{
  if(n<0||!parts[n])return
  $('status414').textContent='بند '+num(n+1)+' از '+num(parts.length)+' · '+num(Math.round(100*(n+1)/parts.length))+'٪'
  root.querySelector('.track414 div').style.width=((n+1)*100/parts.length)+'%'
  if(s.pos[k]!==n||s.last!==k){s.last=k;s.pos[k]=n;persist414()}
 }
 parts.forEach((el,n)=>{
  const b=document.createElement('button');b.type='button';b.className='save414'
  const update=()=>{const on=marks.includes(n);b.textContent=on?'★ نشان‌شده':'☆ نشان این بند';b.setAttribute('aria-pressed',String(on))}
  b.onclick=()=>{const j=marks.indexOf(n);if(j<0)marks.push(n);else marks.splice(j,1);update();draw();storeAt(n);persist414()}
  el.append(b);update()
 })
 draw()
 if(isW)target.insertAdjacentHTML('afterend',sequence414(a.path)+links415(a))
 else{
  target.insertAdjacentHTML('afterend',lifeTime414(i))
  if(page!=='item')parts[0].insertAdjacentHTML('afterbegin','<figure class="portrait414"><img src="'+readerImage414(i)+'" alt="'+a.name+'" width="500" height="500"><figcaption>'+(i===689?'برداشت نمادین · ':'')+'تصویرسازی با هوش مصنوعی</figcaption></figure>')
  parts[parts.length-1].insertAdjacentHTML('afterend',flow411(journeyLinks411(tours411.filter(r=>r.party.includes(i))),'مسیرهای مرتبط')+warLinks414(i))
 }
 let timer
 const track=()=>{
  if(!root.isConnected||parts[0].getBoundingClientRect().top>innerHeight*.6)return
  let n=-1
  parts.forEach((el,j)=>{if(el.getClientRects().length&&el.getBoundingClientRect().top<innerHeight*.38&&(el.tagName!=='DETAILS'||el.open))n=j})
  if(n>=0&&root.getBoundingClientRect().bottom>0)storeAt(n)
 }
 const watch=()=>{clearTimeout(timer);timer=setTimeout(track,150)}
 window.addEventListener('scroll',watch,{passive:true})
 clearRead414=()=>{clearTimeout(timer);window.removeEventListener('scroll',watch)}
 if(pending!==null)setTimeout(()=>{if(root.isConnected)go(pending)},120)
}
// Each stop has its own narrative record. Preserve older historical links separately.
const stopRefs414={
0:'A3 A9 B2 B5 B6 B10 D2 D3 D4 D10 F3',1:'H1 H3 H4 H7 H8 H9 H10 H12',2:'A3 A5 A5 A6 A8 A9 A11 A12 B1',3:'E2 E2 E2 E2 E9 E6 E8 E10',5:'H3 H4 H4 H7 H8 H9 H10 H12',6:'C1 C2 C5 C6 C7 C8',7:'C3 C3 C4 C4 C4 C9',8:'E3 E3 E5 E5 E5 E5 E6',9:'E9 E10 E10 E10 E10',10:'F1 F2 F2 F3 F3 F3',11:'B4 B4 B4 B4 B5 B5 B5 B5 B6 B6',13:'UT UT UT UT UT UT S23',18:'GC GC GC',20:'F7 F7 F7 F8 F8 F8',22:'B8 B8 B9 B9 B10 B10',24:'A3 A3 A3 A4 A4 A4 A5 A5',25:'A5 A6 A6 A7 A8 A9 A9',26:'A10 A11 A11 A11 A11 A12 A12 A12 B1',27:'B3 B3 B3 B3 B4 B5 B6 B6 B7',28:'D1 D2 D3 D4 D5 D8 D8 D9',31:'E2 E2 E2 E9 E9 E9 E9 E6',33:'H18 H18 H18 H19 H19',41:'AK AK GO',46:'TV4121 TV4122',47:'AK AK EL',48:'S22 S24',49:'WAR412 WAR412'}
function roles414(r,k){
 const s=r.stations[k]
 if(r.id===47&&k<2)return 'اداین · نام مسافران هر کشتی معلوم نیست'
 const fixed={12:{2:'مدافع یاران',8:'دشمن و طرف نبرد'},23:{18:'مهاجم',19:'مدافع شهر'},45:{40:'فرماندهٔ مهاجمان',1:'فرماندهٔ نیروی امداد',6:'شاه الف‌ها'},49:{891:'دشمن و محاصره‌کننده',330:'فرماندهٔ مدافعان',1030:'مدافع · روایت انیمیشن'},28:{28:'فرماندهٔ نگهبانان',13:'راهنمای دوگانه'},46:{43:'میزبان در رون'},44:{36:'میزبان'},36:{159:'تعقیب‌کننده در راه بازگشت'},26:{166:'نیروی کمکی در پایان راه'},7:{927:'پناه‌دهنده و هم‌پیمان'},25:{43:'میزبان و نجات‌دهنده'},43:{3:'هالبرند · هویت پنهان'},32:{29:'شاه درگذشته'}}
 return s.party.map(i=>{
  const role=fixed[r.id]?.[i]||(i===13?(s.place===59?'تعقیب‌کننده':'راهنما و رقیب'):(r.id===26?'در حال گریز':r.static?'مرتبط با سفر':'مسافر'))
  return '<span class="role414">'+linkId(i)+'<small>'+role+'</small></span>'
 }).join('')+(r.id===26?'<span class="role414">'+linkId(950)+'<small>فرماندهٔ تعقیب‌کنندگان</small></span>':'')
}
for(const r of tours411){
 const refs=stopRefs414[r.id]?.split(' ')
 for(const [k,s]of r.stations.entries()){
  if(r.id===26&&k<6)s.party=s.party.filter(i=>i!==166)
  const src=refs?.[k]||r.src[0],screen=[43,44,45,46,49,50].includes(r.id)
  const linked=s.ev.filter(n=>times44[n].ids.includes(s.place))
  s.context414=s.ev.filter(n=>!linked.includes(n))
  const n=times44.length
  addTime44(screen?5:r.age,'ایستگاه '+(k+1).toLocaleString('fa-IR')+' · '+r.name,data[s.place][1]+' · '+s.note,[s.place,...s.party],screen?'مسیر اقتباس':'ایستگاه سفر',sources42[src]?src:r.src[0])
  Object.assign(times44[n],{tours411:[r.id],station414:[r.id,k],kind48:screen?'screen':'unknown',note48:'ترتیب مسیر · '+r.year+' · تاریخ مستقل برای این توقف تعیین نشده است.'})
  if(screen)times44[n].works48=r.id===49?[]:r.id===50?['8']:r.id===45||r.id===46&&k===1?['7']:['6']
  s.ev=[...linked,n];s.record414=n
 }
}
const movieLens414=[
[10,2,'ring','در راه گدار، نقش آرون را با گلورفیندل و تصمیم خود فرودو در فصل «گریز تا گدار» مقایسه کنید.'],
[28,28,'isengard','فارامیر در کتاب پیش از ترک پناهگاه ایتیلین تکلیف حلقه را روشن می‌کند. انتقال مسافران به اوسگیلیات آزمون او را طولانی می‌کند.'],
[21,3,'south','در کتاب مردگان پس از پیروزی پلارگیر رها می‌شوند. نیرویی که با کشتی به شهر می‌رسد از مردم جنوب تشکیل شده است.'],
[16,1,'dwarves','زمان مرگ آزوگ در تاریخ خاندان دورین را با تعقیب گروه تورین کنار هم ببینید.'],
[18,5,'erebor','آنچه بیلبو در گفت‌وگو کشف می‌کند و راه رسیدن خبر به بارد را دنبال کنید.'],
[9,33,'erebor','بیهوش شدن بیلبو در کتاب میدان دید خواننده را محدود می‌کند. فیلم فرماندهان دو سو را جداگانه دنبال می‌کند.'],
[34,44,'eregion','ترتیب ساخت سه، هفت و نه را با گاه‌شمار دوران دوم مقایسه کنید.'],
[29,49,'rohirrim','پیشینهٔ پادشاهی تئودن را در جنگ وولف بخوانید. پایان وولف و نقش دختر هلم در دو روایت تفاوت دارند.'],
[9,1,'erebor','با دنبال کردن راه ریوندل تا سیاه‌بیشه می‌توان دید حذف توقف نزد بئورن چه بخشی از آماده شدن گروه را کوتاه کرده است.'],
[29,6,'isengard','برای پیدا کردن جای پایان این اقتباس در داستان، حرکت سه شکارچی را تا دژ دنبال کنید.'],
[24,10,'ring','برای مقایسهٔ روایت آوازمحور با کتاب، به لحظه‌ای برگردید که سم تنها با حلقه می‌ماند.'],
[13,2,'ring','سرنخ را از گزارش گندالف در شورای الروند بگیرید. رویدادهای ساختهٔ فیلم را از گزارش کوتاه تعقیب جدا نگه دارید.'],
[25,25,'shire','فصل خانهٔ تام و ماجرای تیغه‌های گورپشته را دنبال کنید. تیغهٔ مری در نبرد پله‌نور دوباره اهمیت پیدا می‌کند.'],
[24,0,'ring','از دید سم به جدایی در پارت گالن نگاه کنید. او چطور بدون شنیدن تصمیم فرودو جای او را پیدا می‌کند؟'],
[18,23,'erebor','این برداشت کوتاه را با ترتیب بیدار شدن اژدها و حمله به شهر در کتاب مقایسه کنید.'],
[21,26,'angmar','پیشینهٔ تکاوران را از سقوط شمال تا کودکی آراگورن و نام استل در پیوست الف دنبال کنید.'],
[13,2,'ring','پروندهٔ پیش از انتشار · گزارش شورای الروند برای آشنایی با دورهٔ داستان پیشنهاد می‌شود.'],
[10,25,'shire','پروندهٔ پیش از انتشار · مسیر جنگل کهن تا بری برای مرور متن کتاب است.']
]
const epLens414=[
[0,43,13,'جست‌وجوی گالادریل و جایگاه فینرود در خاندان فینارفین'],[34,44,17,'رابطهٔ الف‌های ارگیون با صنعتگران موریا'],[5,43,18,'خاندان الندیل و ارتباط با دربار جزیره'],[39,43,18,'رؤیای موج و معنای ممنوعیت سفر به غرب'],[5,43,18,'اختلاف دو جریان سیاسی دربارهٔ یاری به شرق'],[3,43,8,'سرزمین‌های جنوبی در روایت تلویزیونی و خاستگاه موردور'],[0,43,12,'زخم‌های بازماندگان و تغییر جغرافیای سرزمین‌های جنوبی'],[34,44,17,'تقدّم ساخت سه حلقه در سریال'],[7,46,17,'گیرندگان حلقه‌ها و نقش متفاوت گیردان'],[34,44,15,'نیاز دورف‌ها و وعدهٔ قدرت در کارگاه'],[4,43,18,'سنگ بینا و رقابت بر سر پادشاهی'],[2,46,9,'مأموریت غریبه و مسئلهٔ زمان ورود جادوگران'],[3,44,17,'راه‌های متفاوت تأثیر حلقه بر انسان و دورف'],[34,45,17,'دام اعتماد در کارگاه ارگیون'],[1,45,6,'مسیر سپاه امداد و محاصرهٔ شهر'],[8,18,12,'فاصلهٔ تاریخی سقوط ارگیون و بیداری بلای دورین در کتاب'],[0,45,20,'خاطرات گالادریل در برابر روایت‌های متأخر'],[39,50,18,'میرایی و سیاست در خاندان شاهی'],[2,46,9,'مأموریت در شرق و روایت‌های جادوگران آبی'],[1,44,15,'گونداباد و نقش کوهستان در حافظهٔ دورف‌ها'],[6,50,18,'پیوند لیندون با نومه‌نور و تفاوت سفر با مکاتبه'],[39,50,18,'پیشنهادهای دربار و تغییر موازنهٔ قدرت'],[3,10,17,'ساخت یگانه و بازگشت بعدی آن به همان کوه'],[39,43,18,'تسلیم سائورون و آغاز نفوذ او در نومه‌نور']]
const seasonLink414='https://en.wikipedia.org/wiki/The_Lord_of_the_Rings:_The_Rings_of_Power_season_3'
for(const [n,places]of [[20,[44]],[24,[512,45,503]]]){
 const e=episodes47[n-1];e.ids=[...new Set([...e.ids,...places])]
 const t=times44.find(x=>x.ep49===n-1)
 if(t)for(const i of places)if(!t.ids.includes(i)){t.ids.push(i);if(!forItem44.has(i))forItem44.set(i,[]);forItem44.get(i).push(times44.indexOf(t))}
}
function lens414(i,ep=false){
 const [p,r,w,t]=(ep?epLens414:movieLens414)[i]
 return hidden('<section class="sheet"><h2>از تصویر به کتاب</h2><p>'+t+'</p>'+(ep&&i===19?'<p>گالادریل و آروندیر به گونداباد می‌رسند. در خط موازی خزد‌دوم، جایگاه دورین به چالش کشیده می‌شود.</p>':'')+(ep&&i===23?'<p>ناوگان نومه‌نور در اومبار پیاده می‌شود. رویارویی بیرون موردور و درگیری در باراد دور را از روایت آکالابت جدا بخوانید.</p>':'')+'<div class="flow">'+a411('stories/l'+p,'سرگذشت '+tales413['l'+p].name)+a411('journeys/'+r,'برای مقایسه · '+tours411[r].name)+(ep?a411('cosmos/w'+w,tales413['w'+w].name):a411('wars/'+w,wars414.find(v=>v[0]===w)[2]))+(ep&&i>=16?ext(seasonLink414,'راهنمای قسمت‌ها'):'')+'</div></section>')
}
function finish414(){
 finish415()
 const sub=location.hash.split('/')[1]
 if(page==='item'&&!protect()){
  const i=+sub,target=main.querySelector('.card .pad')
  target?.insertAdjacentHTML('beforeend',warLinks414(i===1030?891:i))
  if(bios[i]){
   const dim=faceSizes414[i]
   target?.insertAdjacentHTML('beforeend','<small>پرترهٔ اطلس · تصویرسازی با هوش مصنوعی'+(dim?' · '+num(dim[0])+' × '+num(dim[1])+' پیکسل'+(Math.max(...dim)<480?' · اندازهٔ محدود':''):'')+'</small>')
  }
 }
 if(page==='time'&&/^e\d+$/.test(sub||'')){
  const e=times44[+sub.slice(1)]
  if(e?.station414){
   const [j,k]=e.station414,r=tours411[j]
   main.querySelector('#chron article')?.insertAdjacentHTML('beforeend',flow411(a411(tourUrl411(r,k),'همین ایستگاه روی نقشه')+roles414(r,k)+a411('refs/'+e.source,'منبع سفر'),'ایستگاه و نقش‌ها'))
  }
  if(e&&!protect())main.querySelector('#chron article')?.insertAdjacentHTML('beforeend',flow411(e.ids.filter(n=>tales413['l'+n]).map(i=>a411('item/'+i+'/life',tales413['l'+i].name)).join(''),'داستان شخصیت‌ها'))
 }
 if(!protect()&&['home','saved','stories','cosmos'].includes(page)&&!main.querySelector('.tr-read')){
  const anchor=main.querySelector('.primary45,.tr-intro,h1')
  anchor?.insertAdjacentHTML('afterend',saved414(page==='saved'))
 }
 if(page==='home')$('q')?.addEventListener('input',()=>{
  const q=$('q').value.trim();if(q.length>1)$('instant')?.insertAdjacentHTML('afterbegin',wars414.filter(w=>warHit414(w,q)).slice(0,2).map(w=>a411('wars/'+w[0],w[2])).join(''))
 })
 if(page==='journeys'&&/^\d+$/.test(sub||'')&&!protect()){
  const routes=tours411[+sub]
  if(routes){
   const ep=epLens414.flatMap((v,j)=>v[1]===routes.id?[a411('cinema/ep'+(j+1),episodes47[j].title)]:[])
   const works=movieLens414.flatMap((v,j)=>v[1]===routes.id?[a411('cinema/'+films411[j].key,films411[j].title+' · '+(films411[j].year||'در دست ساخت'))]:[])
   main.querySelector('.center')?.insertAdjacentHTML('beforeend',flow411([...ep,...works].join(''),'برای مقایسه با اقتباس‌ها'))
  }
 }
}

const faceSizes414={"0":[303,303],"1":[304,303],"2":[303,303],"3":[304,303],"4":[619,619],"5":[619,619],"6":[619,619],"7":[619,619],"8":[619,619],"9":[619,619],"10":[619,619],"11":[619,619],"12":[619,619],"13":[619,619],"14":[617,617],"15":[617,617],"16":[617,617],"17":[617,617],"18":[617,617],"19":[617,617],"20":[619,619],"21":[619,619],"22":[617,617],"23":[617,617],"24":[619,619],"25":[617,617],"26":[617,617],"27":[617,617],"28":[617,617],"29":[617,617],"30":[617,617],"31":[617,617],"32":[617,617],"33":[617,617],"34":[617,617],"35":[617,617],"36":[617,617],"37":[617,617],"38":[617,617],"39":[617,617],"40":[617,617],"41":[617,617],"42":[617,617],"43":[617,617],"96":[436,436],"98":[500,500],"99":[500,500],"100":[619,619],"101":[500,500],"102":[500,500],"103":[500,500],"104":[303,303],"105":[304,303],"106":[303,304],"107":[500,500],"108":[303,304],"109":[304,304],"110":[500,500],"111":[304,303],"112":[617,617],"113":[617,617],"114":[617,617],"115":[617,617],"116":[617,617],"117":[617,617],"118":[617,617],"119":[617,617],"120":[617,617],"121":[617,617],"126":[304,304],"127":[303,303],"128":[619,619],"129":[303,303],"130":[619,619],"131":[619,619],"132":[617,617],"133":[303,304],"134":[304,303],"135":[303,303],"136":[304,304],"137":[303,303],"138":[303,303],"139":[619,619],"140":[617,617],"141":[617,617],"142":[617,617],"143":[304,304],"144":[304,303],"145":[619,619],"146":[304,304],"147":[303,304],"148":[304,304],"149":[303,304],"150":[617,617],"151":[617,617],"152":[619,619],"153":[304,303],"154":[303,303],"155":[303,303],"156":[303,303],"157":[304,303],"158":[617,617],"159":[412,412],"160":[304,304],"161":[617,617],"162":[617,617],"163":[303,304],"164":[303,304],"165":[617,617],"166":[617,617],"167":[619,619],"168":[304,303],"169":[619,619],"170":[617,617],"171":[303,303],"172":[303,303],"173":[617,617],"174":[304,303],"175":[304,304],"176":[303,304],"177":[303,304],"178":[303,303],"179":[304,303],"180":[303,303],"181":[304,304],"182":[304,303],"183":[304,303],"184":[303,303],"185":[617,617],"186":[303,304],"187":[304,304],"188":[303,304],"189":[304,304],"190":[303,303],"191":[304,303],"192":[303,303],"193":[304,303],"194":[303,304],"195":[304,304],"196":[303,304],"197":[304,304],"198":[303,303],"199":[304,303],"200":[303,303],"201":[617,617],"202":[617,617],"203":[304,303],"204":[303,303],"205":[304,303],"206":[303,303],"207":[617,617],"208":[617,617],"209":[758,1014],"210":[758,1014],"211":[304,303],"212":[303,303],"213":[304,303],"214":[303,304],"215":[304,304],"216":[303,304],"217":[304,304],"218":[303,304],"219":[304,304],"220":[303,304],"221":[304,304],"222":[303,303],"223":[304,303],"224":[303,303],"225":[304,303],"226":[303,303],"227":[304,303],"228":[617,617],"229":[304,303],"230":[619,619],"231":[304,304],"232":[617,617],"233":[617,617],"234":[617,617],"235":[617,617],"236":[303,303],"237":[617,617],"238":[303,304],"239":[304,304],"240":[303,304],"241":[304,304],"242":[303,303],"243":[304,303],"244":[303,303],"245":[304,304],"246":[304,303],"247":[303,304],"248":[617,617],"249":[304,304],"250":[304,304],"251":[303,304],"252":[617,617],"253":[304,304],"254":[303,303],"255":[304,303],"256":[304,303],"257":[303,303],"258":[303,304],"259":[303,303],"260":[619,619],"261":[304,304],"262":[304,303],"263":[617,617],"264":[617,617],"265":[303,304],"266":[617,617],"267":[304,302],"268":[303,304],"269":[617,617],"270":[303,304],"271":[304,304],"272":[303,304],"273":[304,304],"274":[303,304],"275":[304,304],"276":[303,304],"277":[303,303],"278":[304,303],"279":[303,304],"280":[304,304],"281":[303,304],"282":[303,304],"283":[303,304],"284":[303,304],"285":[304,304],"286":[303,304],"287":[619,619],"288":[619,619],"289":[303,303],"290":[304,303],"291":[304,304],"292":[303,304],"293":[303,304],"294":[304,304],"295":[304,303],"296":[303,303],"297":[303,303],"298":[617,617],"299":[304,304],"300":[304,304],"301":[303,304],"302":[303,304],"303":[304,304],"304":[303,303],"305":[304,303],"306":[303,303],"307":[304,303],"308":[303,304],"309":[304,304],"310":[303,304],"311":[304,304],"312":[303,303],"313":[304,303],"314":[303,303],"315":[304,303],"316":[303,304],"317":[304,304],"318":[303,304],"319":[304,304],"320":[303,303],"321":[619,619],"322":[617,617],"323":[617,617],"324":[303,303],"325":[303,303],"326":[304,303],"327":[304,304],"328":[303,304],"329":[303,304],"330":[304,304],"331":[304,304],"332":[304,303],"333":[617,617],"334":[303,303],"335":[304,303],"336":[304,304],"337":[303,304],"338":[303,304],"339":[304,304],"340":[303,303],"341":[304,303],"342":[303,303],"343":[303,304],"344":[304,303],"345":[303,304],"346":[303,303],"347":[303,304],"348":[304,304],"349":[303,305],"350":[303,304],"351":[303,304],"352":[617,617],"353":[304,304],"354":[304,304],"355":[304,303],"356":[303,303],"357":[304,303],"358":[303,304],"359":[303,304],"360":[304,304],"361":[304,304],"362":[303,304],"363":[617,617],"364":[304,304],"365":[303,303],"366":[304,305],"367":[304,304],"368":[304,303],"369":[304,305],"370":[303,305],"371":[304,303],"372":[303,304],"373":[304,303],"374":[303,303],"375":[304,303],"376":[617,617],"377":[304,303],"378":[303,304],"379":[304,304],"689":[500,500],"690":[304,304],"691":[617,617],"692":[617,617],"693":[304,304],"694":[303,304],"695":[304,304],"696":[303,303],"697":[303,304],"698":[304,304],"699":[303,304],"700":[304,304],"701":[303,303],"702":[304,303],"703":[303,303],"704":[304,303],"705":[303,304],"706":[304,304],"707":[617,617],"708":[304,304],"709":[303,303],"710":[304,303],"711":[303,303],"712":[304,303],"713":[303,304],"714":[617,617],"715":[303,304],"716":[304,304],"717":[303,303],"718":[304,303],"719":[303,303],"720":[304,303],"721":[303,304],"722":[304,304],"723":[303,304],"724":[304,304],"725":[303,303],"726":[304,303],"727":[303,303],"728":[304,303],"729":[303,303],"730":[500,500],"731":[304,303],"732":[303,303],"733":[304,303],"734":[303,303],"735":[304,303],"736":[303,304],"737":[304,303],"738":[303,303],"739":[303,303],"740":[304,303],"741":[303,303],"742":[303,303],"743":[617,617],"744":[303,304],"745":[617,617],"746":[617,617],"747":[617,617],"748":[304,304],"749":[304,303],"750":[303,304],"751":[304,304],"752":[303,304],"753":[304,304],"754":[303,303],"755":[304,303],"756":[303,304],"757":[304,304],"758":[304,304],"759":[619,619],"760":[304,304],"761":[304,303],"762":[303,303],"763":[303,303],"764":[304,303],"765":[303,303],"766":[304,303],"767":[303,304],"768":[304,304],"769":[303,304],"770":[304,304],"771":[303,303],"772":[304,303],"773":[303,303],"774":[304,303],"775":[303,304],"776":[304,304],"777":[303,304],"778":[304,304],"779":[303,303],"780":[304,303],"781":[303,303],"782":[304,303],"783":[303,304],"784":[304,304],"785":[303,304],"786":[304,304],"787":[303,303],"788":[304,303],"789":[303,303],"790":[304,303],"791":[303,304],"792":[304,304],"793":[303,304],"794":[304,304],"795":[303,303],"796":[304,303],"797":[304,303],"798":[303,303],"799":[303,304],"800":[304,304],"801":[304,304],"802":[303,304],"803":[303,303],"804":[304,303],"805":[304,303],"806":[303,303],"807":[303,304],"808":[304,304],"809":[304,304],"810":[303,304],"811":[304,303],"812":[303,303],"813":[303,303],"814":[304,303],"815":[304,304],"816":[617,617],"817":[303,304],"818":[304,304],"819":[304,303],"820":[303,303],"821":[303,303],"822":[304,303],"823":[617,617],"824":[303,304],"825":[303,304],"826":[304,304],"827":[303,303],"828":[304,303],"829":[303,303],"830":[304,303],"831":[303,303],"832":[304,303],"833":[303,303],"834":[304,303],"835":[303,304],"836":[304,304],"837":[303,304],"838":[304,304],"839":[303,304],"840":[304,304],"841":[303,304],"842":[304,304],"843":[303,303],"844":[304,303],"845":[303,303],"846":[304,303],"847":[303,304],"848":[304,304],"849":[303,304],"850":[304,304],"851":[303,303],"852":[304,303],"853":[303,303],"854":[304,303],"855":[303,304],"856":[304,304],"857":[303,304],"858":[304,304],"859":[303,303],"860":[304,303],"861":[303,303],"862":[617,617],"863":[303,304],"864":[617,617],"865":[303,304],"866":[304,304],"867":[303,304],"868":[304,304],"869":[303,303],"870":[304,303],"871":[303,303],"872":[304,303],"873":[303,304],"874":[304,304],"875":[303,304],"876":[304,303],"877":[303,304],"878":[303,304],"879":[304,304],"880":[303,304],"881":[304,304],"882":[304,304],"883":[304,304],"884":[303,304],"885":[304,304],"886":[619,619],"887":[304,303],"888":[303,303],"889":[304,303],"890":[303,304],"891":[304,304],"892":[303,303],"893":[303,304],"894":[304,304],"895":[304,303],"896":[303,303],"897":[304,303],"898":[303,304],"899":[304,304],"900":[304,303],"901":[303,303],"902":[303,304],"903":[304,304],"904":[304,304],"905":[303,304],"906":[303,303],"907":[304,303],"908":[304,303],"909":[303,303],"910":[303,304],"911":[304,304],"912":[304,304],"913":[303,304],"914":[303,303],"915":[304,303],"916":[303,303],"917":[304,303],"918":[303,304],"919":[304,304],"920":[303,304],"921":[304,304],"922":[303,303],"923":[304,303],"924":[304,303],"925":[303,304],"926":[304,304],"927":[303,304],"928":[304,304],"929":[303,303],"930":[304,303],"931":[303,303],"932":[303,303],"933":[304,303],"934":[304,304],"935":[303,304],"936":[304,304],"937":[304,304],"938":[304,303],"939":[303,304],"940":[303,304],"941":[303,302],"942":[304,302],"943":[304,302],"944":[303,302],"945":[303,303],"946":[303,304],"947":[304,304],"948":[303,303],"949":[304,303],"950":[617,617],"951":[304,304],"952":[304,304],"953":[304,303],"954":[303,303],"955":[304,304],"956":[304,303],"957":[303,304],"958":[304,304],"959":[619,619],"1012":[436,436],"1013":[436,436],"1014":[617,617],"1015":[436,436],"1016":[436,436],"1017":[436,436],"1018":[436,436],"1019":[436,436],"1020":[436,436],"1021":[617,617],"1022":[617,617],"1023":[617,617],"1024":[412,412],"1025":[412,412],"1026":[410,410],"1027":[410,410],"1028":[617,617],"1029":[619,619],"1030":[650,650]}

