'use strict'
function actorResults45(){
 const matched=actorMatch45($('q').value)
 if(!matched.length)return
 const a=$('results')
 if(a.querySelector('.empty'))a.replaceChildren()
 const head=matched.slice(0,6).map(k=>'<a class="sheet actorResult45" href="#actors/'+k+'">'+face43(k)+'<span>بازیگر<br><b>'+esc(actors43[k][0])+'</b><br>'+[...new Set((index43[k]||[]).map(([i])=>data[i][1]))].map(esc).join('، ')+'</span></a>').join('')
 const first=a.firstElementChild
 if(first&&clean(first.querySelector('h3')?.textContent||'')===clean($('q').value))first.insertAdjacentHTML('afterend',head)
 else a.insertAdjacentHTML('afterbegin',head)
 $('count').textContent+=' · '+num(matched.length)+' بازیگر'
}
function filter45(){
 if(!$('advanced43'))return
 const quick=document.createElement('div');quick.className='selectors43 fast45'
 const box=$('advanced43')
 box.querySelector('summary').after(quick)
 box.querySelector('summary').innerHTML='فیلترها و انتخاب اثر <span id="refined43"></span>'
 const options=document.createElement('div');options.className='filterOptions46'
 if($('work'))options.append($('work'))
 options.append($('filters'));quick.before(options)
 
 for(const key of ['era','race','family'])quick.append($('filter-'+key).parentElement)
 $('advanced43').after(Object.assign(document.createElement('div'),{id:'applied46',className:'flow'}));sync46()

}
function credit45(k){
 const set=credits43[k]||[]
 const note=[set.length>1?'تصویر گروهی':'',/تبلیغاتی/.test((scenes44[k]?.[1]||'')+set.map(r=>r[1][3]).join())?'تبلیغاتی':''].filter(Boolean)
 return (note.length?'<div class="badges45">'+note.map(n=>'<span>'+n+'</span>').join('')+'</div>':'')+set.map(([i,r])=>'<div class="credit45">'+linkId(i)+roleLabel43(r)+'</div>').join('')
}
let moreGallery45=false
function galleryFilters45(){
 const list=$('filters');list.classList.add('gallery45')
 for(const [n,b]of [...list.children].entries()){
  if(b.textContent==='کیفیت بالا')b.textContent+=' · عرض ۱۰۰۰ پیکسل و بیشتر'
  if(b.textContent==='آرشیو قدیمی')b.textContent+=' · '+num(keys.filter(k=>chooseCategory(k,'آرشیو قدیمی')).length)
  if(n===2)b.textContent='فیلم و سریال'
  if(n>2&&!moreGallery45&&!b.classList.contains('active'))b.hidden=true
  b.setAttribute('aria-pressed',b.classList.contains('active'))
 }
 const plus=document.createElement('button');plus.textContent=moreGallery45?'کمتر':'بیشتر';plus.className='chip';plus.setAttribute('aria-expanded',moreGallery45)
 plus.onclick=()=>{moreGallery45=!moreGallery45;filters();$('filters').lastChild.focus()};list.append(plus)
}
function galleryState45(){
 const label=$('current45');if(!label)return
 const selection=[group||'همه',$('work').value,$('origin').value,$('q').value].filter(Boolean)
 label.textContent=selection.join(' · ')
 $('clearPhoto45').hidden=selection.length===1&&!group
 $('chooseSource45').textContent=$('origin').value||'جست‌وجوی منبع'
}
function gallery45(){
 const h=main.querySelector('h1')
 h.nextElementSibling.textContent='برای دیدن تصویر بزرگ و منبع، عکس را انتخاب کنید.'
 const origin=$('origin');origin.hidden=true
 origin.insertAdjacentHTML('afterend','<button class="chip" id="chooseSource45"></button>')
 $('chooseSource45').onclick=()=>choose45('انتخاب منبع تصویر',Array.from(origin.options,o=>[o.value,o.textContent]),v=>{origin.value=v;show()})
 $('filters').insertAdjacentHTML('afterend','<div class="line current45"><strong id="current45"></strong><button class="link" id="clearPhoto45">پاک کردن</button><a class="link" href="#actors">نمایهٔ بازیگران ←</a></div>')
 $('clearPhoto45').onclick=reset;galleryState45()
}
function actor45(){
 const a=main.querySelector('.actor43')
 if(a){const h=main.querySelector('h2');if(h)h.textContent='تصاویر و اطلاعات نقش‌ها'
  a.classList.add('identity45')}
 else if($('actorQuery'))$('actorQuery').placeholder='نام فارسی یا انگلیسی بازیگر یا نقش'
}
function eventMap45(id,event){
 const m=charts.findIndex(c=>c.points.some(p=>p[0]===id))
 if(m<0||!event)return ''
 return '<a class="pill" href="#atlas/'+m+',-1,0,'+id+(event.year&&event.a>=1&&event.a<=4?','+event.a+','+event.year+','+($('eventKind')?.selectedIndex||0)+','+times44.indexOf(event):'')+'">روی نقشه · '+esc(data[id][1])+'</a>'
}
function time45(){
 const t=$('eventKind');if(!t||t.parentElement.hidden)return
 const actions=document.createElement('div');actions.className='flow quickTime45'
 t.parentElement.after(actions)
 for(const kind of ($('work48')?['','اقتباس','قسمت','صحنهٔ فیلم']:['','نبرد','سفر','زندگی'])){
  const b=document.createElement('button');b.className='chip';b.textContent=kind||'همه'
  b.onclick=()=>{t.value=kind;t.dispatchEvent(new Event('change'))}
  actions.append(b)
 }
 const sync=()=>[...actions.children].forEach((b,i)=>{const on=(i?b.textContent:'')===t.value;b.classList.toggle('active',on);b.setAttribute('aria-pressed',on)})
 t.addEventListener('change',sync);$('when').addEventListener('input',sync);sync()
 $('when').setAttribute('aria-label',$('when').placeholder)
}
function map45(m,t,k,trip,current,chart,svg){
 const opts=document.createElement('details');opts.className='mapOpts45'
 opts.innerHTML='<summary>تنظیمات نقشه</summary><div class="flow"></div>'
 const toolbar=$('lang').parentNode
 toolbar.append(opts);opts.lastChild.append($('lang'),$('mapShade'))
 if($('overlay'))opts.lastChild.append($('overlay'))
 $('lang').setAttribute('aria-label','تغییر زبان نام‌ها')
 $('mapShade').setAttribute('aria-label','رنگ نقشه')
 const aside=main.querySelector('.journeyPanel')
 if(trip){
  const steps=trip.steps
  aside.querySelector('h2').insertAdjacentHTML('afterend','<div class="tour45"><strong>از '+geoName(steps[0][0],m)+' تا '+geoName(steps.at(-1)[0],m)+'</strong><small>ایستگاه '+num(k+1)+' از '+num(steps.length)+'</small></div>')
 }
 const [, , , ,era,year]=atlasRoute.hash.split('/')[1]?.split(',').map(Number)||[]
 if(!(era>=1&&era<=4&&Number.isInteger(year)&&year>=0&&year<10000))return
 const category=Number(atlasRoute.hash.split(',')[6])||0,eventId=Number(atlasRoute.hash.split(',')[7]),ext=','+era+','+year+','+category+(Number.isInteger(eventId)?','+eventId:'')
 for(const a of main.querySelectorAll('.waypoints a,.mark')){const f=a.getAttribute('href');if(f&&f.split(',').length===4)a.setAttribute('href',f+ext)}
 const events=times44.filter((e,k)=>!(k in merged47)&&e.year===year&&e.a===era&&e.ids.includes(current))
 const rulers=reigns44.filter(([a,b,d,i,p])=>a===era&&b<=year&&year<=d&&p===current)
 aside.insertAdjacentHTML('afterbegin','<section class="note45"><a class="link" href="#time/'+ext.slice(1)+'">'+timeNames44[era]+' · '+asFa(String(year))+' در گاه‌شمار ←</a>'+(rulers.length?'<p>فرمانروایی و کارگزاری · '+rulers.map(x=>Number.isInteger(x[3])?linkId(x[3]):esc(x[3])).join('، ')+'</p>':'')+events.slice(0,3).map(e=>'<p>'+esc(e.n)+'</p>').join('')+'</section>')
}
function land45(){
 const i=+atlasRoute.hash.split('/')[1]
 if(page!=='item'||data[i]?.[0]!=='مکان')return
 const first=main.querySelector('.card');if(!first)return
 const n=times44.filter((e,k)=>!(k in merged47)&&e.ids.includes(i)).length
 if(n)first.insertAdjacentHTML('afterend','<a class="link" href="#time/i'+i+'">'+num(n)+' رخداد مرتبط در گاه‌شمار ←</a>')
}
function notebook45(){
 const h=main.querySelector('h1');if(!h||$('notes45'))return
 h.insertAdjacentHTML('afterend','<input id="notes45" type="search" class="field45" placeholder="جست‌وجو در متن یادداشت‌ها و نام مدخل‌ها" aria-label="جست‌وجوی یادداشت‌ها"><section id="matches45" aria-live="polite"></section>')
 $('notes45').oninput=()=>{
 const q=clean($('notes45').value)
 $('matches45').innerHTML=q?(Object.entries(desk43.notes).filter(([i,n])=>clean(data[i][1]+' '+data[i][2]+' '+n).includes(q)).map(([i,n])=>'<div class="sheet">'+linkId(+i)+'<p>'+esc(n)+'</p></div>').join('')||'<p>یادداشتی پیدا نشد.</p>'):''
 }
}
function backupDone45(){
 savePref('backupDate45',Date.now());backupLabel45()
}
function backupLabel45(){
 const date=readPref('backupDate45',0)
 if($('backup45'))$('backup45').textContent=date?(localApp?'آخرین پشتیبان ذخیره‌شده · ':'آخرین درخواست دانلود · ')+new Date(date).toLocaleString('fa-IR'):'هنوز درخواست ذخیرهٔ پشتیبان در این نسخه ثبت نشده است.'
}
function settings45(){
 $('exportData').parentElement.insertAdjacentHTML('beforebegin','<p id="backup45" class="muted"></p>')
 backupLabel45()
 if(localApp)$('status').textContent='آفلاین کامل · متن و تصاویر همراه برنامه نصب شده‌اند.'
}
function askRestore45(s){
 try{
 const x=JSON.parse(s)
 if(!restoreAtlas(s,true))return
 $('inside').innerHTML='<h2>بازیابی پشتیبان</h2><p>'+num(x.saved.length)+' نشان · '+num(Object.keys(x.desk43?.notes||{}).length)+' یادداشت · '+num(Object.values(x.desk43?.copies48||{}).flat().length)+' نسخهٔ نگه‌داشته‌شده · '+num(x.desk43?.folders.length||0)+' پوشه</p><p>اطلاعات شخصی این دستگاه جایگزین می‌شود.</p><div class="flow"><button class="pill" id="accept45">تأیید بازیابی</button><button class="chip" id="cancel45">انصراف</button></div>'
 $('accept45').onclick=()=>{box.close();restoreAtlas(s)};$('cancel45').onclick=()=>box.close();box.showModal()
 }catch{$('feedback').textContent='پرونده معتبر نیست.'}
}
const validRead45=h=>/^#(books|refs)\/[a-zA-Z0-9_-]{1,24}$/.test(h)
function book45(){
 const last=readPref('reading45','')
 if(validRead45(atlasRoute.hash))savePref('reading45',atlasRoute.hash)
 else if(validRead45(last))main.querySelector('h1')?.insertAdjacentHTML('afterend','<a class="pill" href="'+last+'">ادامهٔ آخرین مطالعه</a>')
 if(page==='books')main.querySelectorAll('details').forEach((d,i)=>d.addEventListener('toggle',()=>{if(d.open)savePref('reading45','#books/'+i)}))
}
function world45(){
 $('filters')?.classList.add('gallery45')
}
