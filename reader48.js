'use strict'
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
  if(j)j.insertAdjacentHTML('beforebegin','<section class="new48"><div class="line"><h2>از میان سرگذشت‌ها</h2><a href="#road" class="link">نسخهٔ ۴.۱۶ ←</a></div><div class="short48">'+[[10,'فرودو'],[24,'سم'],[21,'آراگورن'],[11,'لگولاس']].map(([i,t])=>'<a href="#item/'+i+'">'+img('face'+i,t)+'<span>'+t+'</span></a>').join('')+'</div><small>پرتره‌های هنری با هوش مصنوعی</small></section>')
 }
 if(page==='item'&&!protect()){
  const id=+location.hash.split('/')[1]
  if(data[id]&&!bios[id]&&forItem44.has(id)&&!main.querySelector('a[href="#time/i'+id+'"]'))main.querySelector('.card .pad')?.insertAdjacentHTML('beforeend','<a class="chip" href="#time/i'+id+'">گاه‌شمار این مدخل ←</a>')
 }
 if(page==='time')for(const e of main.querySelectorAll('.calendar48 select'))e.addEventListener('change',()=>memo45())
}

