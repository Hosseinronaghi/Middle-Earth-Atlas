'use strict'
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
