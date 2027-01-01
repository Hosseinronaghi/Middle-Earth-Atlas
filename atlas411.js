'use strict'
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
 const k=Number(atlasRoute.hash.split(',')[2])||0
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
  const i=+atlasRoute.hash.split('/')[1],life=main.querySelector('.part45 .body47')
  const links=journeyLinks411(tours411.filter(t=>t.party.includes(i)))
  if(life&&links)life.insertAdjacentHTML('beforeend',flow411(links,'سفرهای مرتبط'))
  const roles=main.querySelectorAll('.part45 .body47')[2]
  if(roles)roles.insertAdjacentHTML('afterbegin',flow411(filmLinks411(i),'در سینما و تلویزیون'))
 }
 if(page==='actors'&&main.querySelector('.actor43')){
  const k=atlasRoute.hash.split('/')[1]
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
