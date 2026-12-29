const localApp=navigator.userAgent.includes('AtlasLocal/')
function readPref(key,fallback){try{return JSON.parse(localStorage.getItem('atlas.'+key))??fallback}catch{return fallback}}
function savePref(key,val){try{localStorage.setItem('atlas.'+key,JSON.stringify(val))}catch{}}
const saved=new Set(readPref('saved',[]))
let spoilers=readPref('protect',false),fontScale=readPref('size',1),reveal=false
function fontChange(){document.documentElement.style.setProperty('--scale',fontScale)}
fontChange()
Object.assign(aliases,{
 0:'آلاتاریل بانوی نور Galadhriel Artanis Alatariel',1:'ال‌روند نیم الف Peredhel',2:'گاندالف اولورین میتراندیر جادوگر خاکستری غریبه Mithrandir Olorin the Stranger Gandalf the White',
 3:'ساورون سائرون هالبرند آناتار تاریکی نکرومانسر مایرون Halbrand Annatar Mairon Necromancer',4:'ایزیلدور',6:'گیل گالاد',7:'کیردان سیردان کشتی ساز',8:'بلای دورین بالراگ Balrog Durin’s Bane',9:'بیلبو بگینز بگینس',10:'فرودو بگینز بگینس',11:'لگولاس سبزبرگ Greenleaf',12:'سارومن کورونیر Curunir',13:'گلوم گولوم اسمیگل اسمیگول Smeagol',16:'تورین سپربلوط ثورین',18:'اسماوگ اسموگ',21:'استرایدر گامزن اله‌سار السار استل تورونگیل Strider Elessar Estel Thorongil',22:'ستاره شامگاهی Evenstar Undomiel',24:'سموایز گمجی Samwise Sam',25:'Merry مریادوک',26:'Pippin پیپین پریگرین',33:'سلبورن کلِبورن',34:'سلبریمبور کلبریمبور',43:'ایاروین Iarwain',44:'موریا خزد دوم خازاددوم دوروودلف Dwarrowdelf',45:'سرزمین‌های جنوبی موردور موردُر',46:'ایملادریس ریوِندل Imladris',47:'لورین لوتلورین Lórien',48:'نومنور آکالابت آتالانته Westernesse',51:'شایر Shire',52:'کوه تنها Lonely Mountain',54:'جنگل بزرگ سبز Greenwood the Great',56:'کاله‌ناردون Calenardhon',57:'میناس آنور Minas Anor',59:'اورودروین Orodruin آتش',61:'میتلوند Mithlond لنگرگاه خاکستری',71:'حلقهٔ یکتا انگشتر',77:'اندوریل آندوریل نارسیل'})
for(const [en,a] of Object.entries({'Minas Morgul':'Minas Ithil میناس ایتیل','Ard-galen':'Anfauglith آنفاگلیث','Morgoth':'ملکور ملیکور Melkor','Lake-town':'Esgaroth اسگاروت','Weathertop':'Amon Sul آمون سول','Black Gate':'مورانون Morannon','Grey Mountains':'Ered Mithrin','Numenor':'نومه‌نور Westernesse Akallabeth آکالابت نومنور','Feanor':'فئانور فئانورو Feanaro','Beren':'ارخامیون Erchamion','Luthien':'تینوویل Tinuviel'}))aliases[idOf(en)]=a
const protect=()=>spoilers&&!reveal
function hidden(content){return protect()?'<details class="spoiler"><summary>نمایش جزئیات داستان</summary>'+content+'</details>':content}
const favIcon='M6 3h12v18l-6-4-6 4Z'
function saveButton(key){
 return '<button class="save" data-action="save" data-key="'+key+'" aria-label="'+(saved.has(key)?'حذف از نشان‌ها':'افزودن به نشان‌ها')+'" aria-pressed="'+saved.has(key)+'">'+ico('saved',19)+'</button>'
}
actions.save=b=>{
 let k=b.dataset.key
 if(saved.has(k)){saved.delete(k);if(k[0]==='i'){for(const f of desk43.folders)f.ids=f.ids.filter(n=>n!==+k.slice(1));write43()}}else saved.add(k)
 savePref('saved',[...saved])
 if(page==='saved'){bookmarks();return}
 for(let item of document.querySelectorAll('.save'))if(item.dataset.key===k)item.outerHTML=saveButton(k)
}
function bookmarks(){
 let list=[...saved].reverse().map(s=>{
  let key=s.slice(1)
  if(s[0]==='i'&&data[key])return card(+key)
  if(s[0]==='q'&&quotes[key])return quote(+key)
  if(s[0]==='p'&&photos[key])return review(key)
  return ''
 }).filter(Boolean)
 archiveList=[...saved].reverse().filter(s=>s[0]==='p'&&photos[s.slice(1)]).map(s=>s.slice(1))
 main.innerHTML='<h1>نشان‌های من</h1>'+deskView43()+'<p class="muted">پرونده‌ها، دیالوگ‌ها و عکس‌های ذخیره‌شده روی این دستگاه</p><div class="grid picks">'+(list.join('')||'<p class="empty">با دکمهٔ نشان روی کارت‌ها، آن‌ها را اینجا نگه دار. <a class="link" href="#people">دیدن شخصیت‌ها</a></p>')+'</div>'
 bindDesk43()
}
features.saved=['نشان‌ها','انتخاب‌های من',favIcon,bookmarks]
let installPrompt
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;if(page==='settings')settings()})
function settings(){
 main.innerHTML=`<div class="center"><h1>تنظیمات خواندن</h1><section class="sheet">
 <div class="line"><label for="textScale">اندازهٔ متن</label><select id="textScale">${[.9,1,1.16,1.32].map((n,j)=>'<option '+(n===fontScale?'selected':'')+' value="'+n+'">'+['کوچک','عادی','بزرگ','خیلی بزرگ'][j]+'</option>').join('')}</select></div>
 <p>در خانه‌ای زیر تپه، هابیتی زندگی می‌کرد.</p>
 <label class="line">پنهان کردن جزئیات داستان<input type="checkbox" id="guard" ${spoilers?'checked':''}></label>
 <p class="muted">شرح پرونده‌ها و دیالوگ‌ها بسته می‌ماند. برای دیدن مسیرها، خاندان‌ها، مقایسه و خط زمانی باید نمایش داستان را تأیید کنی. نام‌ها و تصاویر بندانگشتی همچنان دیده می‌شوند.</p>
 <div class="line"><label for="shade">پوسته</label><select id="shade"><option value="light">روز</option><option value="dark">شب</option><option value="auto">هماهنگ با دستگاه</option></select></div></section>
 <section class="sheet"><h2>دسترسی آفلاین</h2><p id="status"></p>${installPrompt?'<button class="pill" id="install">نصب روی دستگاه</button>':''}</section>
 <a class="link" href="#road">روند ساخت اطلس و منابع ←</a></div>`
 $('textScale').onchange=e=>{fontScale=Number(e.target.value);savePref('size',fontScale);fontChange()}
 $('guard').onchange=e=>{spoilers=e.target.checked;savePref('protect',spoilers)}
 $('shade').value=readPref('auto',false)?'auto':document.documentElement.dataset.theme
 $('shade').onchange=e=>{let auto=e.target.value==='auto';savePref('auto',auto);setMode(auto?systemShade():e.target.value)}
 $('status').textContent=localApp?'همهٔ تصاویر، نقشه‌ها و متن‌ها داخل برنامه‌اند. منابع بیرونی در مرورگر باز می‌شوند.':location.protocol==='file:'?'نسخهٔ محلی از همین پوشه خوانده می‌شود. برای نصب وب‌اپ، پوشهٔ وب را روی HTTPS باز کن.':'ذخیرهٔ فایل‌های آفلاین در اولین بازدید انجام می‌شود. برای نصب از منوی مرورگر استفاده کن.'
 if(!localApp&&location.protocol!=='file:'&&'serviceWorker' in navigator)navigator.serviceWorker.ready.then(()=>{if($('status'))$('status').textContent='متن، نقشه‌ها و بندانگشتی‌ها آفلاین‌اند. عکس‌های بزرگ هنگام مشاهده ذخیره می‌شوند.'})
 if($('install'))$('install').onclick=async()=>{await installPrompt.prompt();installPrompt=null;settings()}
}
features.settings=['تنظیمات','اندازهٔ متن و افشای داستان','M3 6h4m4 0h10M3 18h10m4 0h4M9 3v6m6 6v6M3 12h18',settings]
const milestones=[
 ['۲.۰.۰','نقطهٔ شروع','۴۴ شخصیت، ۱۹ مکان، ۱۱۸ تصویر و ۱۰ دیالوگ','home'],
 ['۲.۱.۰','گسترش اطلس','۳۲۲ شخصیت و ۱۶۰ مکان، از آمان تا موردور','people'],
 ['۲.۲.۰','مقایسه','انتخاب دو شخصیت و تطبیق نقش‌ها و بازیگران','compare'],
 ['۲.۳.۰','خاندان‌ها','۱۲ شجره‌نامه با شاخه‌های قابل انتخاب','tree'],
 ['۲.۴.۰','جغرافیا و زمان','۶ نقشه، ۶ سفر و خط زمانی پنج‌بخشی','atlas'],
 ['۲.۵.۰','دانشنامه','حلقه‌ها، سلاح‌ها، نبردها، فرمانروایی‌ها و موجودات','world'],
 ['۲.۶.۰','تصویر و گفت‌وگو','۶۰۰ تصویر و ۱۰۰ گزیدهٔ دوزبانه','archive'],
 ['۳.۰.۰','اطلس آفلاین','پوستهٔ روز و شب، تنظیم قلم، نشان‌ها، وب‌اپ و نسخهٔ اندروید','settings'],
 ['۳.۱.۰','بازبینی گالری','مرور ۶۰۰ تصویر و پیوند با سوژه‌ها','archive'],
 ['۳.۲.۰','تصویرگری و منابع','۱۶۹۷ تصویر و بندانگشتی‌های سبک برای مرور آفلاین','archive'],
 ['۳.۳.۰','نقشهٔ آردا','۱۲ نقشه با جست‌وجو و نام‌های فارسی و انگلیسی','atlas/6,-1'],
 ['۳.۴.۰','سفرها','۴۰ مسیر و ۲۶۴ ایستگاه، با امکان مقایسهٔ مسیرهای هم‌نقشه','atlas/0,0,0'],
 ['۳.۵.۰','پرونده‌های کتابی','۵۹۳ شخصیت و مقایسهٔ چهار نفر','people'],
 ['۳.۶.۰','خاندان‌ها','۳۰ تبارنامهٔ قابل بزرگ‌نمایی','tree'],
 ['۳.۷.۰','دانشنامه','۵۸ مدخل نبرد، محاصره و درگیری، تاریخ اشیا و زبان‌ها','world'],
 ['۳.۸.۰','تاریخ و داستان','خط زمانی قابل جست‌وجو و راهنمای هشت کتاب','books'],
 ['۳.۹.۰','کارایی و آفلاین','فهرست جست‌وجو، ذخیرهٔ مرحله‌ای تصاویر و پشتیبان شخصی','settings'],
 ['۴.۰.۰','انتشار وب و اندروید','صفحه‌های مستقل برای جست‌وجو و بستهٔ آفلاین','home']]
function historyPage(){
 main.innerHTML='<div class="center"><h1>نقشهٔ راه اطلس</h1><p class="muted">روند توسعه از بستهٔ ۲.۰.۰</p><div class="timeline">'+milestones.map(([v,t,d,k])=>'<article><b>'+v+'</b><h3><a href="#'+k+'">'+t+' ←</a></h3><p>'+d+'</p></article>').join('')+'</div><section class="sheet"><h2>منابع و حدود اطلس</h2><p>مبنای روایت کتابی، هابیت، ارباب حلقه‌ها و ضمیمه‌های آن، سیلماریلیون، قصه‌های ناتمام و بخش‌هایی از تاریخ سرزمین میانه است. عنوان‌های فصل‌ها برگردان فارسی اطلس‌اند. ارجاع‌ها محل پیگیری سرگذشت یا زمینهٔ تاریخی را نشان می‌دهند. تاریخ‌های بخش داستان‌ها به اقتباس‌ها مربوط‌اند. شجره‌نامه‌ها گزیده‌اند و نقشه‌ها به مقیاس جغرافیایی رسم نشده‌اند.</p><p>این پروژهٔ هواداری مستقل است. حقوق آثار و عکس‌ها متعلق به صاحبان آن‌هاست. منابع هر عکس یا دیالوگ در پروندهٔ آن آمده است.</p><div class="flow">'+ext('https://lotrproject.com/','نقشه‌ها و تبارنامه‌ها')+ext('https://tolkiengateway.net/wiki/Timeline/Second_Age','گاه‌شماری دوران دوم')+ext('https://www.framecaplib.com/lotrlib.htm','نمایهٔ تصاویر فیلم‌ها')+'</div></section></div>'
}
features.road=['نقشهٔ راه','مراحل و منابع اطلس','M6 4v16m6-16h8m-8 8h8m-8 8h8M4 4h4M4 12h4M4 20h4',historyPage]
const systemShade=()=>matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'
function setMode(n){theme(n);try{localStorage.atlasTheme=n}catch{}}
function boot(){
 $('menu').innerHTML=ico('menu')
 $('menu').onclick=()=>{$('menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))}
 $('nav').onclick=closeMenu
 $('saved').innerHTML=ico('saved')
 $('mode').onclick=()=>{savePref('auto',false);setMode(document.documentElement.dataset.theme==='dark'?'light':'dark')}
 if(readPref('auto',false))theme(systemShade())
 matchMedia('(prefers-color-scheme:dark)').addEventListener('change',()=>{if(readPref('auto',false))theme(systemShade())})
 window.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()})
 if(!localApp&&location.protocol!=='file:'&&'serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(()=>{if($('status'))$('status').textContent='ذخیرهٔ آفلاین انجام نشد. فضای دستگاه و اتصال را بررسی کن.'})
}
function closeMenu(){$('nav').classList.remove('open');$('menu').setAttribute('aria-expanded','false')}
function guardPage(){
 if(protect()&&['tree','compare','time','atlas','archive','saved','books','refs','actors','network','kinship'].includes(page)){
  main.innerHTML='<div class="center sheet"><h2>این بخش داستان را فاش می‌کند</h2><p>نمایش جزئیات فقط برای همین بخش فعال می‌شود.</p><button class="pill" data-action="unlock">نمایش این بخش</button></div>'
  return true
 }
 return false
}
let unlocked=''
actions.unlock=()=>{unlocked=page;route()}
