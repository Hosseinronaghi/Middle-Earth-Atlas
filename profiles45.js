'use strict'
function profile45(i){
 const b=bios[i];if(!b)return
 main.classList.add('cardpage45')
 const root=main.querySelector('.center'),card=root.querySelector('.card'),pad=card.querySelector('.pad')
 const era=eras43(i).map(x=>ageNames[x]).filter(Boolean).join('، ')||'دوران نامشخص'
 pad.querySelector('small').insertAdjacentHTML('afterend','<div class="badges45"><span>'+esc(b[0])+'</span><span>'+esc(era)+'</span><span>'+(isScreen42(i)?'ویژهٔ اقتباس':'روایت کتاب')+'</span></div>')
 const tools=root.querySelector('.flow.picks')
 
 const tabs=document.createElement('div');tabs.className='tabs45';tabs.setAttribute('aria-label','بخش‌های شناسنامه')
 card.after(tabs)
 const target={}
 const section=(k,label)=>{let el=document.createElement('section');el.className='part45';el.tabIndex=-1
 el.innerHTML='<h2>'+label+'</h2>';target[k]=el;root.appendChild(el)
 const btn=document.createElement('button');btn.textContent=label;btn.onclick=()=>{el.focus({preventScroll:true});el.scrollIntoView({block:'start'})}
 tabs.append(btn);return el}
 const bits=[...root.children].filter(x=>x!==tabs&&x!==tools&&x!==card&&x!==root.firstElementChild)
 const life=section('life','زندگی'),family=section('family','خانواده'),roles=section('roles','اقتباس‌ها'),src=section('refs','منابع')
 if(protect()){
  for(const el of bits)el.remove()
  const gate=document.createElement('section');gate.className='sheet'
  gate.innerHTML='<p>برای خواندن زندگی، روابط و سرانجام این شخصیت، جزئیات داستان را نمایش دهید.</p><button class="pill">نمایش جزئیات همین شخصیت</button>'
  gate.querySelector('button').onclick=()=>{unlocked='item';route();unlocked=''}
  for(const x of Object.values(target))x.remove()
  tabs.replaceWith(gate);return
 }
 const familyKeys=['همسر','خواهر و برادر','پیوندهای دیگر','فقط در اقتباس','پدربزرگ و مادربزرگ','نوه‌ها','پدر و مادر','فرزندان','خاندان‌ها']
 const seen=new Set(),other=[]
 family.insertAdjacentHTML('beforeend','<div class="flow">'+(kin42[i]?'<a class="pill" href="#kinship/'+i+'">نسبت با…</a>':'')+'<a class="chip" href="#network/'+i+'">همراهان و دشمنان</a></div><section class="sheet dossier"><dl></dl></section>')
 const dl=family.querySelector('dl')
 for(let x of bits){
 if(x.matches('.portrayals43,.media42')){roles.append(x);continue}
 if(x.matches('.dossier')){
  const social=x.querySelector('h2')?.textContent==='پیوندهای مرتبط'
  for(let row of [...x.querySelectorAll('dl>div')]){
   const label=row.querySelector('dt')?.textContent
   if(label==='بازیگران'){row.remove();continue}
   if(social||familyKeys.includes(label)){
    for(const a of row.querySelectorAll('a'))seen.add(a.hash)
    dl.append(row)
   }
  }
  if(social){x.remove();continue}
  for(const f of x.querySelectorAll(':scope>.flow'))src.append(f)
  const title=x.querySelector('h2');if(title)title.remove()
  life.append(x);continue
 }
 if(x.matches('.flow.picks')){
  for(const a of x.querySelectorAll('a[href^="#tree/"]'))family.append(a)
  if(x.children.length)tools.append(...x.children);if(!x.children.length)x.remove()
  continue
 }
 if(x.matches('.line')&&x.textContent.includes('پیوندهای مرتبط')){
  let n=x.nextElementSibling
  if(n?.classList.contains('flow')){other.push(...n.querySelectorAll('a'));n.remove()}
  x.remove();continue
 }
 if(x.matches('.flow')&&!x.isConnected)continue
 if(x.matches('.line')&&x.innerText.includes('تصاویر مرتبط')||x.matches('.strip'))roles.append(x)
 else src.append(x)
 }
 const more=other.filter(a=>!seen.has(a.hash))
 if(more.length){const r=document.createElement('div');r.innerHTML='<dt>دیگر پیوندها</dt><dd class="lattice45"></dd>';r.lastChild.append(...more);dl.append(r)}
 if(!dl.children.length)dl.parentElement.remove()
 if(!roles43(i).length)roles.firstChild.insertAdjacentHTML('afterend','<p class="muted">برای این شخصیت اجرای سینمایی یا تلویزیونی در اطلس ثبت نشده است.</p>')
 if(!src.querySelector('.refblock42')&&refs42[i]?.length)src.firstChild.insertAdjacentHTML('afterend',refBlock42(i))
 for(const a of root.querySelectorAll('a[href^="#tree/"]'))a.classList.add('familyGo45')
 enrich46(i,life,roles,tabs);profile47(i,roles,src,tabs)
 arrange45()
}
function choose45(label,items,onpick){
 $('inside').innerHTML='<div class="line"><h2>'+label+'</h2><button class="icon" id="close45" aria-label="بستن">'+ico('close')+'</button></div><input class="field45" id="pickSearch45" type="search" autocomplete="off" placeholder="نام فارسی یا انگلیسی" aria-label="جست‌وجو"><p id="pickCount45" role="status"></p><div id="options45"></div><button class="chip" id="extend45">نمایش بیشتر</button>'
 let limit=30
 function render(){
  const q=clean($('pickSearch45').value),rank=r=>Math.max(names46[+r[0]]?.includes(q)?2:0,...r[1].split(' · ').map(clean).map(t=>t===q?2:t.startsWith(q)?1:0)),ls=items.filter(([v,t])=>(clean(t).includes(q)||(/شخصیت|شبکه|نسبت/.test(label)&&match47(+v,q)))).sort((a,b)=>rank(b)-rank(a))
  $('options45').replaceChildren()
  for(const [v,t]of ls.slice(0,limit)){
   const btn=document.createElement('button');btn.textContent=t;btn.onclick=()=>{box.close();onpick(v)};$('options45').append(btn)
  }
  $('extend45').hidden=limit>=ls.length;$('pickCount45').textContent=ls.length?num(ls.length)+' نتیجه':'نتیجه‌ای پیدا نشد.'
 }
 $('close45').onclick=()=>box.close();$('extend45').onclick=()=>{limit+=30;render()};$('pickSearch45').oninput=()=>{limit=30;render()}
 render();box.showModal();$('pickSearch45').focus()
}
function chooser45(el,title){
 if(!el)return
 const b=document.createElement('button');b.className='filterSearch45';b.type='button';b.innerHTML=ico('search',17)+' جست‌وجو';b.setAttribute('aria-label','جست‌وجو · '+title)
 b.onclick=()=>choose45(title,Array.from(el.options,o=>[o.value,o.textContent+(el.id==='root43'?' · '+data[o.value][2]:'')]),v=>{el.value=v;el.dispatchEvent(new Event('change',{bubbles:true}))})
 const wrap=document.createElement('div');wrap.className='choose45';el.replaceWith(wrap);wrap.append(el,b)
}
function compare45(){
 const matrix=main.querySelector('.matrix'),selects=[...matrix.querySelectorAll('select')],ids=selects.map(s=>+s.value)
 const add=$('addperson')
 if(add)add.onclick=()=>choose45('افزودن شخصیت',ids43.filter(i=>!ids.includes(i)).map(i=>[i,data[i][1]+' · '+data[i][2]]),v=>compareGo49([...ids,v],ids.length))
 const picks=main.querySelector('.picks')
 picks.insertAdjacentHTML('beforeend','<label class="diff45"><input type="checkbox" id="different45"> فقط تفاوت‌ها</label>')
 const bar=document.createElement('div');bar.className='sticky45';bar.style.setProperty('--n',ids.length);bar.innerHTML=ids.map(j=>'<b>'+esc(data[j][1])+'</b>').join('')
 const scroll=matrix.parentNode;scroll.before(bar)
 const update=()=>{const rect=scroll.getBoundingClientRect();bar.hidden=rect.top> -105||rect.bottom<100;bar.style.setProperty('--wide',matrix.offsetWidth+'px');bar.scrollLeft=scroll.scrollLeft}
 const controller=new AbortController()
 for(let [node,evt]of [[window,'scroll'],[window,'resize'],[scroll,'scroll']])node.addEventListener(evt,update,{passive:true,signal:controller.signal})
 window.addEventListener('hashchange',()=>controller.abort(),{once:true});update()
 for(const [j,s]of selects.entries())chooser45(s,'تغییر شخصیت '+num(j+1))
 const compareAll=[...matrix.querySelectorAll('.band')]
 $('different45').onchange=e=>{
  for(const title of compareAll){
   const cells=title.nextElementSibling
   const equal=new Set([...cells.children].filter(x=>innerWidth>740||!x.classList.contains('skip48')).map(x=>clean(x.textContent)+'|'+[...x.querySelectorAll('img')].map(m=>m.src))).size===1
   title.hidden=cells.hidden=e.target.checked&&equal
  }update()
 }
 
 let bands=[['تبار',i=>bios[i][0]],['دوران',i=>eras43(i).map(s=>ageNames[s]).join('، ')],['خاستگاه روایت',i=>isScreen42(i)?'اقتباس':'کتاب']]
 for(const [name,get]of bands){
  const band=document.createElement('div');band.className='band';band.textContent=name;const row=document.createElement('div');row.className='duo'
  row.innerHTML=ids.map(i=>'<div>'+esc(get(i)||'نامشخص')+'</div>').join('')
  matrix.children[2].after(band,row);compareAll.push(band)
 }
}
function network45(){
 chooser45($('root43'),'انتخاب مرکز شبکه')
 const colors=()=>{for(const e of main.querySelectorAll('.branch43,#groups43 button')){
 const name=e.querySelector('h3')?.textContent||e.textContent
 e.dataset.tone=/دشمن|ستیز|مقابل/.test(name)?'enemy':/هم‌پیمان|همراه|اتحاد|یاران/.test(name)?'ally':/دوست/.test(name)?'friend':/پدر|فرزند|مادر|همسر|خانواد|برادر|خواهر|خویشاوند/.test(name)?'kin':'other'
 }}
 colors();$('groups43').addEventListener('click',colors)
}
function kin45(){
 const el=$('relroute');if(!el)return
 const run=()=>{
 const who=[...el.querySelectorAll('a.relative42 b')].map(x=>x.innerText),rels=[...el.querySelectorAll('.step42')].map(x=>x.textContent.replace('↓','').trim())
 $('kinText45')?.remove()
 if(who.length<2)return
 const p=document.createElement('p');p.className='note45';p.id='kinText45'
 p.textContent=who.length===2?who[1]+'، '+rels[0]+' '+who[0]+' است.':'مسیر '+who[0]+' تا '+who.at(-1)+' از '+who.slice(1,-1).join('، ')+' می‌گذرد. '+who[1]+'، '+rels[0]+' '+who[0]+' است.'
 el.before(p)
 }
 run();$('relto').addEventListener('change',run);$('relfind').addEventListener('input',run)
}
