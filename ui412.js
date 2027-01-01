'use strict'
milestones.push(['۴.۱۲.۰','سفر، تماشا و تاریخ','همراهان هر ایستگاه، وضعیت مستقل قسمت‌ها، هرا، فصل آینده و پیوندهای تاریخی','cinema'])
features.artists=['هنرمند','پروندهٔ هنرمند و نقش‌ها',features.actors[2],talent412]
function finish412(){
 if(page==='home'&&!protect())resume412()
 if(page==='actors'){
  artists412()
  const a=actors43[atlasRoute.hash.split('/')[1]]
  if(a)main.querySelector('.actor43')?.insertAdjacentHTML('afterend',flow411(credits412(a[1]).map(([j])=>a411('cinema/'+films411[j].key,titles412(j))).join(''),'دیگر آثار'))
 }
 if(page==='item'&&!protect()&&+atlasRoute.hash.split('/')[1]===1030){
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
   const r=tours411[$('journey').value],k=+atlasRoute.hash.split(',')[2]||0
   if(r&&r.stations[k]){
    const best=shelf411['best-'+r.id]
    cur.insertAdjacentHTML('beforeend','<small> '+(best===r.steps.length-1?'✓ به مقصد رسیده‌اید':'بیشترین پیشرفت · '+num((best||0)+1)+' از '+num(r.steps.length))+'</small>')
    main.querySelector('.journeyPanel')?.insertAdjacentHTML('afterbegin','<details class="sheet"><summary>نقش‌ها، رویداد و منبع</summary><div class="flow">'+station412(r,k)+'</div></details>')
   }
  }
 }
 if(page==='item'&&!protect()){
  const i=Number(atlasRoute.hash.split('/')[1]),bodies=main.querySelectorAll('.part45 .body47')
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
  const c=atlasRoute.hash.split('/')[1]
  if(c==='WAR412'||/^TV412[123]$/.test(c||''))main.querySelector('h1')?.insertAdjacentHTML('afterend',c==='WAR412'?a411('cinema/rohirrim',titles412(7)):a411('cinema/s'+c.at(-1),sourceLabel42(c)))
 }
 if(page==='journeys'){
  const id=atlasRoute.hash.split('/')[1],r=tours411[id]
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
