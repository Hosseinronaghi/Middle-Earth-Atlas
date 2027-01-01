'use strict'
// Keep a snapshot on the current browser history entry. It never goes in a shared URL.
function memo45(link){
 if(!['item','compare','atlas','kinship','search','people','archive','places','quotes','world','wars','cosmos','stories','actors','refs','time','network','tree','saved','home','journeys','cinema'].includes(page))return
 let fields={}
 for(const e of main.querySelectorAll('input[id],select[id]')){
  if(e.id==='folderName43'||e.type==='file')continue
  fields[e.id]=e.type==='checkbox'?e.checked:e.value
 }
 const snap={limits:Array.from(main.querySelectorAll(lists420),e=>+e.dataset.limit||16),searchGroup:$('filters')?.dataset.selected||'',fresh:$('fresh416')?.getAttribute('aria-pressed'),full:$('full415')?.getAttribute('aria-pressed'),folds:[...main.querySelectorAll('.body47')].map(o=>o.hidden),focus:atlasRoute.link(link)||atlasRoute.link(document.activeElement),cmp:main.querySelector('.compare46 [aria-pressed=true]')?.value,branch:main.querySelector('#groups43 .active')?.dataset.g,pan:main.querySelector('.matrix')?.parentNode.scrollLeft,expanded:main.querySelector('#groups43')?.classList.contains('all46'),fields,gallery:moreGallery45,y:scrollY,pg:page,cat:group,n:$('results')?.childElementCount||0,nt:$('chron')?.childElementCount||0,open:[...main.querySelectorAll('details')].map(x=>x.open),fx:$('filters')?.scrollLeft||0}
 try{history.replaceState({...history.state,snap},'')}catch{}
}
function recover45(s){
 if(!s||s.pg!==page)return
 if(s.folds)main.querySelectorAll('.body47').forEach((o,j)=>{if(s.folds[j]!==undefined&&o.hidden!==s.folds[j])o.previousElementSibling.querySelector('.fold47')?.click()})
 const {fields}=s;if(s.fresh)$('fresh416')?.setAttribute('aria-pressed',s.fresh);if(s.full)$('full415')?.setAttribute('aria-pressed',s.full)
 if($('q')&&page!=='home'){
  group=s.cat;if(page==="archive")moreGallery45=s.gallery;filters()
  if(page==='people')refined43={}
 }
 for(const [id,v]of Object.entries(fields)){
  const e=$(id);if(!e||!main.contains(e))continue
  if(e.type==='checkbox')e.checked=v;else e.value=v
  if(e.dataset.field&&v)refined43[e.dataset.field]=v
 }
 if($('work48'))$('ep48').disabled=$('work48').value==='war'||$('work48').value!==''&&+$('work48').value<6
 if($('results')){
  if($('refined43'))$('refined43').textContent=Object.keys(refined43).length?num(Object.keys(refined43).length)+' انتخاب':''
  show()
  if(page==='search'&&s.searchGroup){
   const b=[...$('filters').querySelectorAll('button')].find(x=>x.value===s.searchGroup)
   if(b){if(b.hidden)$('filters').firstElementChild.click();b.click()}
  }
  for(let n=24;n<(page==="search"?s.n-1:s.n)&&$('loadMore');n+=24)$('loadMore').click()
 }else{
  for(const k of ['actorQuery','findRef','when','findFamily45','notes45','q','lookup411','warQ','tr-find','ask415'])$(k)?.dispatchEvent(new Event('input'))
  for(let n=0;n<100&&$('more44')&&!$('more44').hidden&&$('chron').childElementCount<s.nt;n++)$('more44').click()
 }
 if(page==='network'&&s.branch){
  main.querySelector('#groups43 [data-g="'+s.branch+'"]')?.click()
  if(s.expanded)$('expand46')?.click()
 }
 if(page==='compare'){
  if(s.cmp)Array.from(main.querySelectorAll('.compare46 button')).find(b=>b.value===s.cmp)?.click()
  if(main.querySelector('.matrix'))main.querySelector('.matrix').parentNode.scrollLeft=s.pan||0
  $('different45')?.dispatchEvent(new Event('change'))
 }
 if(page==='kinship')$('relto')?.dispatchEvent(new Event('change'))
 main.querySelectorAll('details').forEach((d,i)=>{if(i<s.open.length)d.open=!!s.open[i]})
 if($('filters'))$('filters').scrollLeft=s.fx
 const hash=atlasRoute.hash;requestAnimationFrame(()=>{if(atlasRoute.hash===hash){if(s.focus)Array.from(main.querySelectorAll('a')).find(a=>atlasRoute.link(a)===s.focus&&a.getClientRects().length)?.focus({preventScroll:true});scrollTo({top:s.y,behavior:'instant'})}})
}
function init45(){
 history.scrollRestoration='manual';matchMedia('(min-width:1120px)').addEventListener('change',()=>{closeMenu();navigation45()})
 document.addEventListener('click',e=>{if(e.target.closest('a[href^="#"],a[data-route424],[data-action="random43"]'))memo45(e.target.closest('a'))},true)
 document.addEventListener('submit',memo45,true)
 document.addEventListener('click',e=>{
  if(e.target.closest('.matrix select,#groups43,.compare46,#different45,.tabs45'))requestAnimationFrame(memo45)
 },true)
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('nav').classList.contains('open')){closeMenu();$('menu').focus()}})
 document.body.insertAdjacentHTML('beforeend','<nav class="dock45" aria-label="دسترسی سریع"></nav>')
}
function navigation45(){
 let active=page
 document.querySelector('.dock45').innerHTML=[['home','خانه','home'],['search','جست‌وجو','search'],['atlas','نقشه','atlas'],['saved','کتابخانه','saved'],['more','فهرست','menu']].map(([k,label,icon])=>{
  const current=active===k?' aria-current="page"':''
  const txt=ico(glyph[icon]?icon:'search',20)+'<span>'+label+'</span>'
  return k==='more'?'<button type="button" id="moreNav45" aria-label="بیشتر">'+txt+'</button>':'<a href="#'+k+'"'+current+'>'+txt+'</a>'
 }).join('')
 $('moreNav45').onclick=()=>$('menu').click()
 const nav=$('nav')
 nav.innerHTML='<a href="#home" '+(page==='home'?'aria-current="page"':'')+'>'+ico('home',18)+' خانه</a>'+nav418()+'<a href="#explore">همهٔ بخش‌ها</a>'
 nav.onclick=e=>{
  const b=e.target.closest('button[aria-controls]')
  if(!b){if(e.target.closest('a'))closeMenu();return}
  const sub=$(b.getAttribute('aria-controls'))
  closeWide424(b)
  sub.hidden=!sub.hidden;b.setAttribute('aria-expanded',String(!sub.hidden))
  if(!sub.hidden&&innerWidth<1120){
   const top=b.parentElement.getBoundingClientRect().top-nav.getBoundingClientRect().top
   nav.scrollTop+=top-8
  }
 }
 document.body.classList.toggle('rail45',innerWidth>=1120&&readPref('rail45',true))
 $('menu').onclick=()=>{
  closeWide424()
  if(innerWidth<1120){nav.classList.toggle('open');$('menu').setAttribute('aria-expanded',nav.classList.contains('open'));if(nav.classList.contains('open'))nav.querySelector('a[aria-current],a')?.focus()}
  else{const opened=document.body.classList.toggle('rail45');savePref('rail45',opened);$('menu').setAttribute('aria-expanded',opened)}
 }
 $('menu').setAttribute('aria-expanded',document.body.classList.contains('rail45'))
}
features.explore=['بخش‌های اطلس','فهرست موضوعی',features.tree[2],()=>{
 main.innerHTML='<div class="center"><h1>بخش‌های اطلس</h1><a href="#search" class="searchLink45">'+ico('search')+'جست‌وجو در اطلس</a>'+nav418(true)+'</div>'
}]
function front45(){
 const hero=main.querySelector('.hero'),tr=main.querySelector('.journeys'),resume=$('forget')?.parentElement
 const open=main.querySelector('.explore44'),today=main.querySelector('.today43'),web=main.querySelector('.web44')
 const chips=document.createElement('div');chips.className='primary45'
 chips.innerHTML=[['people','شخصیت‌ها'],['cosmos','جهان‌شناسی'],['journeys','همهٔ مسیرها'],['cinema','سینما'],['wars','جنگ‌ها'],['time','گاه‌شمار']].map(([k,t])=>'<a href="#'+k+'">'+ico(k==='stories/lives'?'stories':k,24)+t+'</a>').join('')
 const parts=[hero,chips]
 if(resume)parts.push(resume,resume.nextElementSibling)
 const shortcuts=document.createElement('section');shortcuts.className='exploreGroup45'
 shortcuts.innerHTML='<div class="line"><h2>کاوش در اطلس</h2><a href="#explore" class="link">همهٔ بخش‌ها ←</a></div><div>'+['tree','atlas','archive','books','wars','cosmos'].map(k=>'<a href="#'+k+'">'+ico(k,22)+'<b>'+sections[k][0]+'</b></a>').join('')+'</div>'
 main.replaceChildren(...[...parts,shortcuts,tr,open,today,web].filter(Boolean))
 if(open)open.querySelector('small').textContent=num(ids43.length)+' شخصیت  ·  '+num(placeIds44.length)+' مکان'
 const q=$('q'),prev=q.oninput
 q.oninput=()=>{prev();const ids=actorMatch45(q.value);if(ids.length)$('instant').insertAdjacentHTML('afterbegin',ids.slice(0,2).map(k=>'<a href="#actors/'+k+'">بازیگر · '+actors43[k][0]+'</a>').join(''))}
}
const actorMatch45=q=>{const x=clean(q);return x.length<2?[]:Object.keys(actors43).filter(k=>actors43[k].slice(0,2).some(v=>clean(v).includes(x)))}
function route(){
 watch420?.disconnect();clear419()
 const oldLife=atlasRoute.hash.match(/^#stories\/l(\d+)$/)
 if(oldLife&&tales413['l'+oldLife[1]])history.replaceState(history.state,'','#item/'+oldLife[1]+'/life')
 if(atlasRoute.hash==='#stories/lives')history.replaceState(history.state,'','#people/full')
 // Keep links saved with the 4.13 reader usable without adding an extra history entry.
 const oldChapter=atlasRoute.hash.match(/^#stories\/(cosmos|w(?:4[0-5]|[123][0-9]|[1-9]))$/)
 if(oldChapter)history.replaceState(history.state,'',oldChapter[1]==='cosmos'?'#cosmos':'#cosmos/'+oldChapter[1])
 atlasRoute.align()
 main.classList.remove('front45','cardpage45')
 if(waiting420(atlasRoute.hash.slice(1).split('/')[0]))return
 clearRead414();draw45()
 navigation45()
 if(main.querySelector('[data-action="unlock"]'))return
 for(const x of main.querySelectorAll('input[placeholder],textarea[placeholder]'))if(!x.labels?.length&&!x.hasAttribute('aria-label'))x.setAttribute('aria-label',x.placeholder)
 if(page==='home'&&$('start')){main.classList.add('front45');front45()}
 if(page==='item'&&main.querySelector('.entryTitle'))profile45(+atlasRoute.hash.split('/')[1])
 if(page==='compare')compare45()
 if(page==='network')network45()
 if(page==='archive')gallery45()
 if(page==='people')filter45()
 if(page==='time')time45()
 if(page==='saved')notebook45()
 if(page==='settings')settings45()
 if(page==='road')about45()
 if(page==='refs'||page==='books')book45()
 if(page==='world')world45()
 if(page==='kinship')kin45()
 if(page==='actors')actor45()
 if(page==='places'||page==='item')land45()
 main.dataset.page=page;finish46();finish47();finish48();finish49();finish410();finish411();finish412();AtlasReader413.finish();finish414();finish416();finish417();finish418();finish419();prepare421();recover45(history.state?.snap);finish420();finish421();finish422();finish423()
}
function about45(){
 const h=main.querySelector('h1');if(!h)return
 h.textContent='دربارهٔ اطلس'
 h.insertAdjacentHTML('afterend','<section class="sheet"><h2>نسخهٔ ۴.۲۴ · گاه‌شمار و راهنمای شخصیت‌ها</h2><p>اطلس فارسی و مستقل سرزمین میانه برای مرور کتاب‌ها و اقتباس‌ها. نام‌ها و تصاویر به صاحبان آثار تعلق دارند. پرتره‌های اختصاصی اطلس با هوش مصنوعی ساخته شده‌اند.</p><p>'+num(data.length)+' مدخل · '+num(keys.length)+' تصویر · '+num(charts.length)+' نقشه · '+num(trips.length)+' مسیر</p><a href="#settings" class="link">راهنمای نصب و پشتیبان ←</a></section>')
}
