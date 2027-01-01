'use strict'
milestones.push(['۴.۲۰.۰','خواندن و جست‌وجوی ساده‌تر','۴۵ فصل جهان‌شناسی، سرگذشت‌های بازنویسی‌شده و دسترسی مستقیم به پاسخ‌ها','cosmos'])
const questionKey420=s=>clean(prose419(s)).replace(/[؟?!.،]/g,'')
let answers420
function exact420(rows,raw){
 if(!answers420){
  answers420=new Map()
  for(const r of rows)if(r.step||r.url.startsWith('cosmos/'))answers420.set(questionKey420(r.label),{...r,score:1000})
 }
 return answers420.get(questionKey420(raw))
}
function intent420(raw,q,rows,push){
 const key=questionKey420(raw)

 const exact=(url,score=800)=>push(rows.find(r=>r.url===url),score)
 const world=n=>exact('cosmos/w'+n)
 const item=(n,body,score=750)=>push({...rows[n],body},score)
 if(/بالروگ/.test(q)&&/سائ?ورون|سارون/.test(q))world(34)
 if(/مورگوت|ملکور/.test(q)&&/سائ?ورون|سارون/.test(q)&&/قوی|نیرومند|قدرت|مقایسه|تفاوت|برنده/.test(q))world(32)
 if(/گندالف|گاندالف|گاندولف/.test(q)&&/سفید/.test(q)&&/چرا|چطور|چگونه|شد/.test(q))push({label:'چرا گندالف سفید شد؟',url:'item/2/life',group:'پرسش و پاسخ',masked:true,step:['l2',6],body:lessons420[8][9]},900)
 if(/حلقه/.test(q)&&/ساخت|سازنده|ساخته/.test(q)&&!/سهحلقه|هفتحلقه|حلقهها/.test(q))item(71,'سائورون حلقهٔ یگانه را در آتش کوه هلاکت ساخت تا بر دارندگان حلقه‌های دیگر مسلط شود.')
 if(/دورین/.test(q)&&/سوم|۳|3/.test(q)&&/چهارم|۴|4/.test(q)){
  item(35,'دورین سوم پادشاه دوران دوم بود. در سریال دورین چهارم پسر اوست. در کتاب زندگی هم‌زمان این دو شاه روایت نشده است.',820)
  item(36,lives418[36])
 }
 if(/تفاوت|فرق|مقایسه/.test(q)&&q.includes('کتاب')&&/فیلم|سریال/.test(q))push({url:'stories/screen',group:'اقتباس‌ها',label:'داستان در کتاب و روی پرده',body:'یک اثر را انتخاب کن تا روایت آن را در کنار داستان کتاب بخوانی.'},850)
 for(const w of wars414)if(q.includes(clean(w[2]))&&/چهسال|زمان|تاریخ|کیبود|چهدور|چهوقت|سالچند/.test(key))
  push({url:'wars/'+w[0],label:w[2],body:w[3]+' · '+theatres418[w[0]],group:'جنگ'},810)
 const cast=/بازیگر|نقش|فیلم|سریال|بازی.?کرد|صداپیشه|هنرپیشه/.test(key)
 const compare=/تفاوت|فرق|مقایسه/.test(key)
 const names=[]
 for(const i of ids43){
  const n=rows[i].key
  if(clean(data[i][2])===q||n===q)exact('item/'+i,620)
  if((cast||compare)&&n.length>=3&&key.includes(n))names.push(i)
 }
 names.sort((a,b)=>rows[b].key.length-rows[a].key.length)
 if(compare&&names.length>1){
  for(const [j,i] of names.slice(0,2).entries())push(rows[i],690-j)
  push({url:'compare/'+names.slice(0,2).join(','),label:'مقایسهٔ '+names.slice(0,2).map(i=>data[i][1]).join(' و '),group:'مقایسه'},705)
 }
 if(cast&&names.length){
  const i=names[0]
  for(const [id,works] of roles43(i)){
   if(!actors43[id])continue
   const list=[...new Set(Array.from(works,x=>Math.min(+x,6)))].filter(j=>films411[j]&&(!key.includes('سریال')||j===6)&&(!key.includes('فیلم')||j<6))
   if(!list.length)continue
   push({url:'actors/'+id,label:actors43[id][0]+' · '+(id==='6.143'?'کودکی ':'')+data[i][1],group:'بازیگر',body:list.map(j=>films411[j].title).join('، ')},id==='6.143'?828:830)
   for(const j of list)push({url:'cinema/'+films411[j].key,label:films411[j].title,group:'سینما',body:actors43[id][0]},700)
  }
  push(rows[i],650)
 }
}
function related420(){
 if(protect())return
 const sub=atlasRoute.hash.split('/')[1],i=Number(sub)
 const root=main.querySelector('.center,.war415')
 if(!root)return
 const links=new Map()
 const add=(url,label)=>links.set(url,label)
 let title
 if(page==='wars'){
  title='نبردهای این جنگ'
  const w=wars414.find(v=>v[0]===sub)
  if(w)for(const id of w[8])if(fields416[id])add('item/'+id,data[id][1])
 }else if(page==='item'&&fields416[i]){
  title='این نبرد در کدام جنگ بود؟'
  for(const w of wars414)if(w[8].includes(i))add('wars/'+w[0],w[2])
 }else if(page==='item'&&bios[i]){
  title='دربارهٔ '+data[i][1]
  for(const [id,works] of roles43(i))if(actors43[id]){
   add('actors/'+id,actors43[id][0]+' · بازیگر')
   for(const j of new Set(Array.from(works,v=>Math.min(+v,6))))if(films411[j])add('cinema/'+films411[j].key,films411[j].title)
  }
  for(const k of worldOrder419)if(tales413[k].ids.includes(i))add('cosmos/'+k,tales413[k].name)
  for(const w of wars414)if(w[8].includes(i))add('wars/'+w[0],w[2])
  const profile=root.querySelector('article.card .pad'),life=root.querySelector('.bio415,.dossier')
  if(profile&&life){
   const jump=node418('button','خواندن سرگذشت ←','link jump420')
   jump.onclick=()=>{life.closest('details')?.setAttribute('open','');life.tabIndex=-1;life.focus({preventScroll:true});life.scrollIntoView({block:'start'})}
   profile.querySelector('p')?.after(jump)
  }
 }else return
 if(!links.size)return
 const box=node418('details','','links420'),flow=node418('div','','flow')
 box.append(node418('summary',title+' · '+num(links.size)),flow)
 for(const [url,label] of links)flow.append(Object.assign(node418('a',label,'chip'),{href:'#'+url}))
 const after=root.querySelector('article.card,.facts418,.battle415')
 if(after)after.after(box);else root.prepend(box)
 if(page==='wars')box.open=true
}
const lists420='#actorResults,#refresult,#list411,#answers415,.warCardList420,#nodes43'
let watch420
function compact420(){
 watch420?.disconnect()
 if(!['actors','refs','journeys','cosmos','wars','network'].includes(page))return
 for(const n of main.querySelectorAll('.warCard'))n.parentNode.classList.add('warCardList420')
 const limits=history.state?.snap?.limits||[]
 const touched=new WeakSet()
 function draw(){
  main.querySelectorAll(lists420).forEach((list,j)=>{
   const rows=Array.from(list.children)
   if(rows.length&&rows[0]===list.first420)return
   list.first420=rows[0]
   list.nextElementSibling?.matches('.next420')&&list.nextElementSibling.remove()
   if(rows.length<=16)return
   const more=node418('button','','pill next420')
   let count=touched.has(list)?16:(limits[j]||16)
   touched.add(list)
   const show=()=>{
    rows.forEach((v,n)=>v.classList.toggle('later420',n>=count))
    list.dataset.limit=count
    more.textContent='نمایش بیشتر · '+num(Math.max(0,rows.length-count))+' مورد باقی مانده'
    if(count>=rows.length)more.remove()
   }
   more.onclick=()=>{const first=rows[count];count+=16;show();if(first){first.tabIndex=-1;first.focus({preventScroll:true})}}
   list.after(more);show()
  })
 }
 draw()
 watch420=new MutationObserver(draw)
 watch420.observe(main,{childList:true,subtree:true})
}
function finish420(){
 related420()
 compact420()
 // Preserve a word being typed while the full index starts up.
 const early=window.quick420
 if(early){
  if(early.focused&&page==='home')$('q')?.focus({preventScroll:true})
  early.stop?.();delete window.quick420
  if(early.pressed)requestAnimationFrame(()=>$(early.pressed)?.click())
  if(page==='home'&&$('q')&&early.input.value){
   $('q').value=early.input.value
   $('q').dispatchEvent(new Event('input'))
   
  }
 }
}
const pending420=new Set()
function apply423(key){
 const group=window.life423?.[key]
 if(!group)return
 for(const [id,parts] of Object.entries(group))tales413[id].parts=parts
 delete window.life423[key]
 index419=answers420=undefined
}
function waiting420(routeKey){
 const pageKey=routeKey
 if(routeKey==='item'){
  const id=atlasRoute.hash.split('/')[1]
  if(!tales413['l'+id])return false
  routeKey='life'+Math.floor(+id/100)
  apply423(routeKey)
 }
 if(!Object.prototype.hasOwnProperty.call(window.modules420||{},routeKey)||window.ready420[routeKey])return false
 main.innerHTML='<p role="status">در حال باز کردن '+(routeKey==='atlas'?'نقشه':pageKey==='item'?'شناسنامه':'سینما')+'…</p>'
 if(pending420.has(routeKey))return true
 pending420.add(routeKey)
 const script=document.createElement('script')
 script.src=window.modules420[routeKey]
 script.onload=script.onerror=()=>{
  pending420.delete(routeKey)
  if(atlasRoute.hash.slice(1).split('/')[0]!==pageKey)return
  if(window.ready420[routeKey])route()
  else{
   main.textContent='بارگذاری کامل نشد. '
   const button=node418('button','تلاش دوباره','pill')
   button.onclick=()=>route()
   main.append(button)
  }
 }
 document.head.append(script)
 return true
}
