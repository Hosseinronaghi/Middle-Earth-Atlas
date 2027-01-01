'use strict'
const AtlasReader413=(()=>{
 const A=tales413, keys=Object.keys(A), standalone=!!document.getElementById('readerOnly413')
 const groups=['آینور و جادوگران','بلریاند','نومه‌نور و الف‌ها','هابیت‌ها و اره‌بور','جنگ حلقه','جهان‌شناسی']
 const norm=s=>unify416(String(s).normalize('NFKD').toLowerCase().replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/[\s\u200c\u064b-\u065f\u0300-\u036fـ‌’-]/g,'').replace(/گاندالف/g,'گندالف').replace(/سا[یئ]رون|سارون|سایورون|ساورون/g,'ساورون').replace(/ایونوه|ایونه|ایونوئه/g,'ایونوه'))
 const digits=n=>Number(n).toLocaleString('fa-IR')
 const hash=k=>!standalone&&k==='lives'?'#people':!standalone&&/^l[0-9]+$/.test(k)?href414(k):!standalone&&k==='cosmos'?'#cosmos':!standalone&&k.startsWith('w')?'#cosmos/'+k:'#stories/'+k, world=k=>k.startsWith('w')
 const txt=(a,m)=>norm([a.name,a.en,a.other,m?'':[a.title,...a.parts.slice(0,a.coreCount||a.parts.length).flatMap(p=>p.slice(1,3))]].join(' '))
 const index=Object.fromEntries(keys.map(k=>[k,txt(A[k],false)]))
 const match=(q,g,mask=false)=>keys.filter(k=>g===-1||A[k].g===g||g===6&&!world(k)).filter(k=>!q||(mask?txt(A[k],true):index[k]).includes(norm(q))).sort((a,b)=>score(b,q)-score(a,q))
 function score(k,q){if(!q)return 0;let a=A[k],n=norm(q);return [a.name,a.en].some(t=>norm(t)===n)?5:txt(a,true).includes(n)?4:norm(a.title).includes(n)?3:a.parts.some(p=>norm(p[1]).includes(n))?2:1}
 const img=k=>standalone?thumbs413[k]:'thumb/face'+k.slice(1)+'.webp'
 const profile=i=>standalone?'':'<a class="tr-btn" href="#item/'+i+'">شناسنامهٔ '+(A['l'+i]?.name||names413[i])+' ←</a>'
 const related=(i)=>A['l'+i]?'<a class="tr-btn" href="'+hash('l'+i)+'">'+A['l'+i].name+'</a>':profile(i)
 function nav(isW){return '<div class="tr-nav">'+(standalone?'':'<a href="#stories">داستان‌ها</a>')+'<a href="'+hash('lives')+'" '+(!isW?'aria-current="page"':'')+'>شخصیت‌ها</a><a href="'+hash('cosmos')+'" '+(isW?'aria-current="page"':'')+'>جهان‌شناسی</a></div>'}
 const badge=k=>world(k)?'<span class="tr-n">'+digits(worldOrder419.indexOf(k)+1)+'</span>':'<img alt="" loading="lazy" src="'+img(k)+'">'
 function tile(k,mask=false){const a=A[k];return '<a class="tr-tile" href="'+hash(k)+'">'+badge(k)+'<span><b>'+a.name+'</b><small>'+(mask?groups[a.g]:world(k)?a.title.split('.')[0]+'.':a.title)+'</small></span></a>'}
 function tree(){
  return '<section class="tr-tree"><h2>از آفریننده تا ساکنان آردا</h2><p>برای خواندن هر شاخه، روی نامش بزنید.</p><a href="#item/689/life">ارو ایلوواتار<small>آفریننده</small></a><i></i><div class="tr-fork"><div><a href="#cosmos/w1">آینور<small>ارواح برخاسته از اندیشهٔ ارو</small></a><i></i><div class="tr-fork"><a href="#cosmos/w2">والار<small>بزرگان آردا</small></a><a href="#cosmos/w3">مایار<small>یاران والار</small></a></div></div><div><a href="#cosmos/w5">فرزندان ارو<small>نخست‌زادگان و پیروان</small></a><i></i><div class="tr-fork"><a href="#cosmos/w5">الف‌ها<small>مقید به عمر جهان</small></a><a href="#cosmos/w5">آدمیان<small>گذرا در جهان</small></a></div></div></div><p>این نمودار نسبت گروه‌ها را نشان می‌دهد. همهٔ آینور وارد جهان نشدند. <a href="#item/101/life">دورف‌ها چگونه پذیرفته شدند؟ ←</a></p></section>'
 }
 let state={text:'',cat:6},wq=''
 function lens(k){
  if(!['w2','w3','w8','w9'].includes(k))return ''
  const rows={
   w2:[[98,'فرمانروایی','مانوه برگزیدهٔ ارو برای ادارهٔ آرداست.'],[112,'موهبت آغازین','ملکور سهم بزرگی از هنرهای دیگر آینور داشت.'],[100,'دامنهٔ عمل','اولمو از راه آب‌ها حتی به دوردست‌ها می‌رسید.']],
   w3:[[730,'نبرد با سلاح','از ائونوه در والاکوئنتا به‌ویژه در کار با سلاح یاد شده است.'],[121,'دفاع','حصار ملیان قرن‌ها از دوریات حفاظت کرد.'],[3,'صنعت و فریب','سائورون با آموزش فن ساخت حلقه‌ها در ارگیون اعتماد به دست آورد.']],
   w8:[[112,'دوران اول','مورگوت در انگباند فرمان می‌راند.'],[3,'دوران دوم','سائورون مرکز قدرت خود را در موردور بنا کرد.'],[950,'دوران سوم','سرکردهٔ نزگول از آنگمار تا پله‌نور فرماندهی کرد.']],
   w9:[[730,'پیام‌آور مانوه','جنگ خشم و فراخواندن سائورون به داوری'],[2,'جادوگر خاکستری','بیدار کردن امید و همراهی با مردمان آزاد'],[12,'جادوگر سفید','از پژوهش دربارهٔ دشمن تا تقلید از او']]
  }[k]
  return '<div class="tr-lens">'+rows.map(([n,t,b])=>'<a href="#item/'+n+'/life">'+badge('l'+n)+'<span><b>'+t+'</b><small>'+b+'</small></span></a>').join('')+'</div>'
 }
 function catalog(w,mask){
  document.title=(w?'جهان‌شناسی':'داستان ۱۵۰ شخصیت')+' | اطلس سرزمین میانه'
  main.innerHTML='<div class="tr-root">'+nav(w)+questionsLink415()+'<div class="tr-intro"><small>کتابخانهٔ اطلس　/　'+(w?'۳۰ فصل':'۱۵۰ شخصیت')+'</small><h1>'+(w?'جهان‌شناسی آردا':'داستان شخصیت‌ها')+'</h1><p>'+(w?'از آفرینش جهان تا پایان جنگ حلقه، بر پایهٔ روایت کتاب‌ها و دست‌نوشته‌های تالکین.':'از سرگذشت هر شخصیت به نقش او در داستان دیگران برسید. متن‌ها پایان داستان را آشکار می‌کنند.')+'</p></div><div class="tr-bar"><input type="search" aria-label="جست‌وجو در متن" id="tr-find" placeholder="'+(w?'جست‌وجو در فصل‌ها':'نام، لقب یا بخشی از روایت')+'">'+(w?'':'<select id="tr-filter" aria-label="گروه داستان‌ها"><option value="6">همهٔ گروه‌ها</option>'+groups.slice(0,5).map((g,j)=>'<option value="'+j+'">'+g+'</option>').join('')+'</select>')+'</div><div class="tr-line"><span id="tr-stat" aria-live="polite"></span><button type="button" id="tr-reset">پاک کردن فیلترها</button></div><div id="tr-list"></div>'+(w&&!mask?tree():'')+'<p class="tr-foot">بازگویی مستقل فارسی بر پایهٔ آثار جی. آر. آر. تالکین و متون تدوین‌شده به کوشش کریستوفر تالکین. عنوان‌های فارسی برای راهنمایی خواننده‌اند. تصویرها از مجموعهٔ تصویرسازی اطلس‌اند.</p></div>'
  const field=document.getElementById('tr-find'),cat=document.getElementById('tr-filter'),reset=document.getElementById('tr-reset')
  field.value=w?wq:state.text;if(cat)cat.value=String(state.cat)
  function draw(){
   if(w)wq=field.value;else state={text:field.value,cat:+cat.value}
   const ks=match(field.value,w?5:state.cat,mask)
   reset.hidden=!field.value&&(w||state.cat===6)
   document.getElementById('tr-stat').textContent=digits(ks.length)+(w?' فصل':' شخصیت')
   document.getElementById('tr-list').innerHTML=ks.length?w?worlds419(ks,k=>tile(k,mask)):'<div class="tr-grid '+(w?'tr-wide':'')+'">'+ks.map(k=>tile(k,mask)).join('')+'</div>':'<p>با این عبارت نتیجه‌ای پیدا نشد. نام کوتاه‌تر یا املای دیگری را امتحان کنید.</p>'
  }
  field.oninput=draw;if(cat)cat.onchange=draw;reset.onclick=()=>{field.value='';if(cat)cat.value='6';draw();field.focus()};draw()
 }
 function read(k,mask,mount){
  const a=A[k],w=world(k),i=+k.slice(1),cat=w?'cosmos':'lives',set=w?worldOrder419:keys.filter(x=>!world(x)),j=set.indexOf(k)
  const title=w?a.name:a.title
  if(mask){main.innerHTML='<div class="tr-root">'+nav(w)+questionsLink415()+'<section class="sheet"><h1>'+a.name+'</h1><p>جزئیات این روایت پایان داستان را فاش می‌کند.</p><button class="pill" data-action="unlock">نمایش داستان</button></section></div>';return}
  if(!mount)document.title=a.name+' | '+(w?'جهان‌شناسی':'سرگذشت')+' | اطلس'
  const allRefs=new Set(a.parts.flatMap(p=>p[3])), pages=keys.filter(x=>world(x)&&A[x].ids.includes(i))
  const parts=a.parts.map(([type,t,b,r],n)=>{
   let paragraph=(a.origins?.[n]?sourceLink415(a.origins[n]):'')+'<p>'+b+'</p><details class="tr-source"><summary>مآخذ این بخش · '+digits(r.length)+'</summary><ul>'+r.map(v=>'<li>'+books413[v]+'</li>').join('')+'</ul></details>'
   return type?'<details class="tr-qa" id="tr-p'+n+'"><summary><small>'+(type===1?'پرسش و پاسخ':type===3?'از نزدیک':(a.mode416||'تحلیل و حدود شواهد'))+'</small>'+t+'</summary>'+paragraph+'</details>':'<section class="tr-part" id="tr-p'+n+'"><h2><em>'+digits(n+1)+'</em>'+t+'</h2>'+paragraph+'</section>'
  }).join('')
  let rel=a.ids.map(related).join('')
  const step=(delta)=>{let b=set[j+delta];return b?'<a class="tr-btn" href="'+hash(b)+'">'+(delta<0?'قبلی · '+A[b].name:'بعدی · '+A[b].name+' ←')+'</a>':''}
  const cross=w?'':pages.length?pages.map(x=>'<a class="tr-btn" href="'+hash(x)+'">'+A[x].name+'</a>').join(''):'<a class="tr-btn" href="#cosmos">همهٔ فصل‌های جهان‌شناسی</a>'
  const container=mount||main
  container.innerHTML='<article class="tr-root tr-read">'+nav(w)+'<div class="tr-heading">'+badge(k)+'<div><small>'+groups[a.g]+'　/　'+digits(j+1)+' از '+digits(set.length)+'</small><h1>'+a.name+'</h1>'+(w?'':'<bdi dir="ltr">'+a.en+'</bdi>')+'</div></div><p class="tr-sub">'+(w?a.title:title)+'</p><div class="tr-links">'+(w?'':profile(i))+'<a href="'+hash(cat)+'" class="tr-btn">فهرست '+(w?'فصل‌ها':'شخصیت‌ها')+'</a><button type="button" class="tr-btn" id="tr-open" aria-pressed="false">باز کردن پاسخ‌ها</button></div><details class="tr-toc"><summary>در این '+(w?'فصل':'سرگذشت')+' · '+digits(a.parts.length)+' بخش و '+digits(allRefs.size)+' مأخذ</summary>'+a.parts.map((p,n)=>'<button data-idx="'+n+'">'+p[1]+'</button>').join('')+'</details>'+(k==='w1'?tree():lens(k))+parts+(rel?'<h2>'+(k==='w2'?'والار، ملکور و سرگذشت‌های مرتبط':'بیشتر بخوانید')+'</h2><div class="tr-links">'+rel+'</div>':'')+(cross?'<h2>در جهان‌شناسی</h2><div class="tr-links">'+cross+'</div>':'')+'<div class="tr-links tr-bottom">'+step(-1)+step(1)+'</div></article>'
  if(mount){
   const article=mount.firstElementChild
   article.classList.add('bio415')
   article.querySelector('.tr-nav').remove()
   article.querySelector('.tr-heading').outerHTML='<h2>سرگذشت '+a.name+'</h2>'
   const links=article.querySelector('.tr-links')
   for(const a of links.querySelectorAll('a'))a.remove()
   const bot=article.querySelector('.tr-bottom')
   if(bot)bot.remove()
   const back=document.createElement('button')
   back.className='tr-btn';back.textContent='بازگشت به بالای شناسنامه ↑'
   back.onclick=()=>main.querySelector('.entryTitle').scrollIntoView({block:'center'})
   article.append(back)
  }
  if(!standalone)reading414(k,a)
  const btn=document.getElementById('tr-open'), questions=[...container.querySelectorAll('.tr-qa')]
  btn.hidden=!questions.length
  const refresh=()=>{const all=questions.every(d=>d.open);btn.textContent=all?'بستن پاسخ‌ها':'باز کردن پاسخ‌ها';btn.setAttribute('aria-pressed',String(all))}
  questions.forEach(d=>d.ontoggle=refresh)
  btn.onclick=()=>{const on=questions.some(d=>!d.open);questions.forEach(d=>d.open=on);refresh()}
  container.querySelector('.tr-toc').onclick=e=>{let n=e.target.dataset.idx;if(n==null)return;const d=document.getElementById('tr-p'+n);if(d.closest('.parallel415'))d.closest('.parallel415').open=true;if(d.tagName==='DETAILS')d.open=true;e.target.closest('details').open=false;d.tabIndex=-1;d.focus({preventScroll:true});d.scrollIntoView({block:'start'})}
 }
 function route(sub,mask=false){
  if(sub==='cosmos'||sub==='lives')catalog(sub==='cosmos',mask)
  else if(Object.prototype.hasOwnProperty.call(A,sub))read(sub,mask)
  else return false
  return true
 }
 function finish(){
  if(page==='people'||page==='stories'&&!main.querySelector('.tr-root')){
   const h=main.querySelector('h1')
   h?.insertAdjacentHTML('afterend','<div class="flow picks">'+(page==='people'?'<button type="button" id="full415" class="chip" aria-pressed="'+(location.hash==='#people/full')+'">دارای سرگذشت مفصل · ۱۵۰</button>':'<a class="chip" href="#people">شخصیت‌ها</a>')+'<a class="chip" href="#cosmos">جهان‌شناسی</a><a class="chip" href="#cosmos/questions">رازها و پرسش‌ها</a></div>')
   if(location.hash==='#people/full')show()
  }
  if(page==='atlas'&&innerWidth<=740&&document.getElementById('viewport')&&!main.querySelector('.map413')){
   const vp=document.getElementById('viewport'),setup=document.createElement('details')
   setup.className='map413';setup.innerHTML='<summary>انتخاب مسیر و ابزار نقشه</summary>'
   const nodes=main.querySelectorAll('.maplinks411,#regionPick,.mapTools,.mapOpts45')
   vp.before(setup);nodes.forEach(el=>{if(!el.contains(setup))setup.append(el)})
  }
  if(page==='item'&&!protect()){
   const id=+location.hash.split('/')[1]
   if(data[id]?.[0]==='مکان'){
    const links=episodes47.flatMap((e,j)=>e.ids.includes(id)?[a411('cinema/ep'+(j+1),'فصل '+num(e.s+1)+' · قسمت '+num(e.j+1))]:[])
    if(links.length)(main.querySelector('.center')||main).insertAdjacentHTML('beforeend',flow411(links.join(''),'این مکان در حلقه‌های قدرت'))
   }
  }
  if(page==='item'){
   const i=+location.hash.split('/')[1],k='l'+i,a=A[k],pages=keys.filter(x=>world(x)&&A[x].ids.includes(i))
   const pad=main.querySelector('.card .pad'),target=pad?.querySelector('.entryTitle')||pad?.querySelector('h1')
   if(!pad||(!a&&!pages.length))return
   let h='<div class="tr-links tr-direct">'+(a&&!protect()?'<button id="biolink415" class="tr-btn">سرگذشت در همین صفحه ↓</button>':'')+'<a class="tr-btn" href="'+hash(i===43?'w21':pages[0]||'cosmos')+'">جهان‌شناسی</a></div>'
   if(target)target.insertAdjacentHTML('afterend',h);else pad.insertAdjacentHTML('afterbegin',h)
  }
 }
 function lookup(q,pg,mask){
  if(!q||!['search','stories'].includes(pg))return []
  const wh=typeof wars414==='undefined'?[]:wars414.filter(w=>warHit414(w,q))
  const wl=wh.length?[flow411(wh.map(w=>a411('wars/'+w[0],w[2])).join(''),'جنگ‌ها')]:[]
  const hits=match(q,-1,mask);if(!hits.length)return wl
  return [...wl,'<details class="tr-hits" '+(hits.length<=3?'open':'')+'><summary>سرگذشت و جهان‌شناسی · '+digits(hits.length)+' مدخل</summary><div class="tr-links">'+hits.map(k=>'<a class="tr-btn" href="'+hash(k)+'">'+A[k].name+'</a>').join('')+'</div></details>']
 }
 function embed(i){
  const target=main.querySelector('#body410-0')||main.querySelector('.part45')
  if(!target||target.querySelector('.bio415'))return
  const slot=document.createElement('div')
  target.prepend(slot)
  read('l'+i,false,slot)
  const open=()=>{
   if(target.hidden)target.previousElementSibling.querySelector('.fold47')?.click()
   slot.firstElementChild.scrollIntoView({block:'start'})
  }
  main.querySelector('#biolink415')?.addEventListener('click',open)
  if(location.hash.endsWith('/life'))requestAnimationFrame(()=>{if(slot.isConnected)open()})
 }
 return {route,finish,lookup,embed}
})()

if(typeof features!=='undefined'){
 features.cosmos=['جهان‌شناسی','۳۰ فصل از آفرینش تا پایان دوران‌ها','M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5Z M4 4l2 2m12 12 2 2M20 4l-2 2M6 18l-2 2',sub=>{
   if(sub==='questions'){questions415();return}
   AtlasReader413.route(/^w(?:[1-9]|[12][0-9]|30)$/.test(sub||'')?sub:'cosmos',protect())
 }]
}
