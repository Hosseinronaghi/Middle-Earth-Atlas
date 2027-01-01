'use strict'
milestones.push(['۴.۲۱.۰','خواندن و جست‌وجو','حلقه‌ها، ۲۵۰ سرگذشت، گالری مستقل و جست‌وجوی خانواده و سفرها','people/full'])
function intent421(raw,q,rows,push,safe){
 const k=questionKey420(raw),put=(url,label,group,body,score=930)=>push({url,label,group,body:safe?'':body},score)
 const pick=(id,n,group,score=920)=>{if(rows[id])push({...rows[id],group:group||rows[id].group,body:safe?'':n||rows[id].body},score)}
 if(/^(همه|تعداد|چند|چندتا|چندحلقه)?(حلقهها|حلقههایقدرت|حلقهقدرت|حلقه|انگشترها|ringsofpower|rings)/.test(k)&&!/سریال|بازیگر|فیلم|قسمت/.test(k)||/چندحلقه|تعدادحلقه|حلقههاچند|چندتاحلقه/.test(k))
   put('rings','حلقه‌ها','راهنمای حلقه‌ها','۲۰ حلقهٔ بزرگ، شامل سه حلقه برای الف‌ها، هفت حلقه برای دورف‌ها، نه حلقه برای انسان‌ها و حلقهٔ یگانه.',910)
 for(const [key,name,el] of gems421)if(k.includes(clean(name))||k.includes(clean('حلقه '+el))||k===key)put('rings/'+key,name+'، حلقهٔ '+el,'حلقه‌های الف‌ها','',940)
 for(const [word,path,label]of [['هفتحلقه','seven','هفت حلقهٔ دورف‌ها'],['نهحلقه','nine','نه حلقهٔ انسان‌ها'],['سهحلقه','three','سه حلقهٔ الف‌ها'],['حلقهترور','thror','حلقهٔ ترور'],['انگشترسارومان','other','انگشتر سارومان'],['حلقهباراهیر','other','حلقهٔ باراهیر']])if(k.includes(word))put('rings/'+path,label,'حلقه‌ها','',940)
 if(!safe){
  const kin=k.match(/(پدر|مادر|والدین|فرزندان|فرزند|خواهر|برادر|همسر|دختران|پسران|بچههای|پسر|دختر)(.+)/)
  if(kin){
   const term=kin[1],target=kin[2].replace(/(چهکسی|چهکسانی|کیستند|کیست|کیه|بودند|بود|هستند|هست|است|کیاست|کین|کیبود)$/g,'')
   const i=ids43.find(i=>rows[i].key===target||names46[i]?.some(n=>clean(n)===target))
   if(i!==undefined){
    const rel=/پدر|مادر|والدین/.test(term)?bios[i][2]:term==='همسر'?mates42[i]:/خواهر|برادر/.test(term)?sibs42[i]:bios[i][3]
    const sex=/پدر|پسر|برادر/.test(term)?'مرد':/مادر|خواهر|دختر/.test(term)?'زن':null
    for(const id of rel||[])if(!sex||facts43[id]?.[0]===sex)pick(id,null,term+' '+data[i][1],960)
   }
  }
  if(/بالروگ/.test(k)&&/مایا|آینور|چیست|چهجنس/.test(k))pick(8,'بالروگ‌ها از مایار بودند و به خدمت ملکور درآمدند.','چیستی بالروگ')
  if(/سائ?ورون|سارون/.test(k)&&/شکست|نابود|کشت/.test(k)&&/کی|چهکس|چطور|چگونه/.test(k)){
   put('wars/ring','پایان جنگ حلقه','جنگ','در پایان دوران سوم، گالوم با حلقه به آتش افتاد و قدرت سائورون فرو ریخت. در پایان دوران دوم، گیل‌گالاد و الندیل او را به زمین زدند و ایسیلدور حلقه را از دستش برید.')
   pick(3,null,'دو شکست سائورون',916)
  }
  if(/چرا|چطور|چگونه|کجا|چهشد|سرنوشت|چهبود/.test(k)){
   const names=ids43.filter(i=>rows[i].key.length>=3&&k.includes(rows[i].key)).sort((a,b)=>rows[b].key.length-rows[a].key.length)
   const id=names[0]
   if(id!==undefined){
    const words=raw.split(/\s+/).map(clean).filter(w=>w.length>=3&&!['چرا','کجا','چطور','چگونه',rows[id].key].includes(w))
    const part=tales413['l'+id]?.parts.map((p,n)=>({p,n,v:words.filter(w=>clean(p[1]+p[2]).includes(w)).length})).sort((a,b)=>b.v-a.v)[0]
    pick(id,part?.v?part.p[2]:null,'سرگذشت',part?.v?685:355)
   }
  }
 }
 if(/فیلم|انیمیشن|پویانمایی|سریال/.test(k)){
  const title=k.replace(/فیلم|پویانمایی|انیمیشن|سریال|درباره|چیست/g,'')
  if(title.length>=3)for(const f of films411)if(clean(f.title).includes(title))put('cinema/'+f.key,f.title,'سینما',f.en||'',945)
 }
 if(/مسیر|سفر|راه|ازکجا|چطوررفت/.test(k)){
  const parts=raw.split(/\s+/).map(clean).filter(w=>w.length>=3&&!['مسیر','سفر','راه','چطور','کجا','چگونه'].includes(w))
  for(const t of tours411){
   const title=clean(t.name),rest=clean(t.intro+' '+t.steps.map(s=>data[s[0]]?.[1]).join(' '))
   const m=parts.reduce((s,w)=>s+(title.includes(w)?3:rest.includes(w)?1:0),0)
   if(m>=2)put('journeys/'+t.id,t.name,'مسیر',t.intro,817+m)
  }
 }
}
function prepare421(){
 if(page!=='item'||protect())return
 const id=+atlasRoute.hash.split('/')[1]
 if(!bios[id])return
 const root=main.querySelector('.center'),pad=root?.querySelector('article.card .pad'),gallery=root?.querySelector('.gallery47'),button=root?.querySelector('.open48')
 if(!pad||!gallery||!button)return
 const name=data[id][1]
 const actions=node418('div','','actions421')
 pad.querySelector('.entryTitle').after(actions)
 actions.append(button)
 gallery.id='gallery421'
 gallery.querySelector('summary').textContent='تصاویر '+name
 button.setAttribute('aria-controls',gallery.id)
 actions.after(gallery)
 const state=()=>{gallery.hidden=!gallery.open;button.setAttribute('aria-expanded',String(gallery.open))}
 gallery.addEventListener('toggle',state)
 state()
 button.onclick=()=>{
  gallery.hidden=false
  gallery.open=!gallery.open
  state()
  if(gallery.open){
   if(!gallery.lastElementChild.childElementCount)gallery.querySelector('.flow button')?.click()
   requestAnimationFrame(()=>{gallery.querySelector('summary').focus({preventScroll:true});gallery.scrollIntoView({block:'nearest'})})
  }
 }
 for(const small of pad.querySelectorAll('small'))if(small.textContent.includes('پیکسل'))gallery.append(small)
 const extra=pad.querySelector('.quick416')
 if(extra){
  if(extra.querySelector('p')?.textContent===pad.querySelector(':scope>p')?.textContent)extra.querySelector('p').remove()
  if(!extra.querySelector(':scope>:not(summary)'))extra.remove()
 }
 const life=root.querySelector('.bio415,.dossier')
 if(life&&(newLives421.has(id)||newLives422.has(id)||newLives423.has(id))){
  root.querySelector('.context48')?.remove()
  root.querySelector('.dossier>p')?.remove()
 }
 const group=pad.querySelector('.tag')
 if(group&&!group.querySelector('button')&&group.textContent.length<60){
  const facts=pad.querySelector('.facts418')
  if(facts)facts.after(group)
 }
}
function finish421(){
 warMap421()
 if(page==="item")ringLink421(+atlasRoute.hash.split("/")[1])
 const actions=main.querySelector('.actions421'),jump=main.querySelector('.jump420')
 if(actions&&jump)actions.prepend(jump)
 if(page==='item'){
  const pad=main.querySelector('article.card .pad')
  const lead=pad?.querySelector(':scope>p')
  if(lead&&actions)actions.before(lead)
  const links=main.querySelector('.links420')
  if(links&&actions)main.querySelector('.center')?.append(links)
 }
 if(page==='cosmos'&&main.querySelector('.course419')){
  const groups=[...main.querySelectorAll('.course419')]
  if(groups.length>1){
   const bar=node418('div','','jumpList421')
   for(const g of groups){
    const title=g.querySelector('h2,h3,strong')?.textContent
    if(!title)continue
    const a=node418('button',title,'chip')
    a.onclick=()=>{g.tabIndex=-1;g.focus({preventScroll:true});g.scrollIntoView({block:'start'})}
    bar.append(a)
   }
   groups[0].before(bar)
  }
 }
}
const pendingImages421=new Set()
function recoverImage421(im){
 if(!im.isConnected){pendingImages421.delete(im);return}
 if(!navigator.onLine||!im.dataset.original421)return
 const u=new URL(im.dataset.original421,document.baseURI);u.searchParams.set('refresh',Date.now())
 im.src=u.href
}
document.addEventListener('error',e=>{
 const im=e.target
 if(im.tagName!=='IMG'||!im.isConnected||!/(img|thumb)\/.+\.webp/.test(im.src))return
 if(!im.dataset.original421){
  im.dataset.original421=im.src.split('?')[0];pendingImages421.add(im)
  if(im.src.includes('/img/'))im.src=im.src.replace('/img/','/thumb/')
  im.addEventListener('load',()=>{
   if(im.src.split('?')[0]===im.dataset.original421){
    pendingImages421.delete(im);delete im.dataset.original421;im.parentNode.querySelector('.retry421')?.remove()
   }
  })
  setTimeout(()=>recoverImage421(im),3500)
 }
 if(!im.parentNode.querySelector('.retry421')){
  const btn=node418('button','دریافت دوبارهٔ تصویر','chip retry421')
  btn.type='button';btn.onclick=e=>{e.preventDefault();e.stopPropagation();recoverImage421(im)}
  im.after(btn)
 }
},true)
window.addEventListener('online',()=>pendingImages421.forEach(recoverImage421))
window.addEventListener('hashchange',()=>{for(const im of pendingImages421)if(!im.isConnected)pendingImages421.delete(im)})
