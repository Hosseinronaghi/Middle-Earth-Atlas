'use strict'
// Each paragraph has a stable key. Indexes change as chapters grow.
function edit416(){
 milestones.push(['۴.۱۶.۰','زندگی، جغرافیا و تاریخ','۶۵ سرگذشت، ۴۰ مکان تازه‌پرداخته و دوازده میدان نبرد','people/full'])
 Object.assign(books413,sources416)
 Object.assign(places415,geography416)
 for(const [id,entry] of Object.entries(newLives416)){
  const key='l'+id
  tales413[key]={...entry,coreCount:entry.parts.length,anchors:entry.parts.map((_,n)=>key+'-416-'+n),origins:[]}
 }
 for(const [id,[start,end]] of Object.entries(scenes416)){
  const k='l'+id,a=tales413[k]
  a.pre416=a.anchors.slice()
  const after=a.parts.slice(0,a.coreCount).filter(p=>!p[0]).length
  // Retain the earlier eyewitness and question anchors, including shared excerpts.
  const insert=(n,p,s)=>{
   a.parts.splice(n,0,p);a.anchors.splice(n,0,k+'-416-'+s)
   if(a.origins.length)a.origins.splice(n,0,null)
   a.coreCount++
  }
  insert(after,end,'end')
  insert(0,start,'start')
  // Assemble each life around its own chronology. Keep earlier framing passages
  // as named reading notes so existing bookmarks still open exactly the same text.
  const last=after+1
  const order={
   0:[2,0,3,4,5,last],1:[0,3,last,5],2:[2,3,0,4,1,5,6,last],
   3:[0,3,4,5,6,last],4:[2,3,0,4,last],5:[0,3,last,5],6:[2,0,4,5,last],
   7:[2,0,4,last],8:[2,0,4,last],9:[2,0,4,last],10:[2,0,3,4,5,last],
   11:[0,3,4,last,5],12:[2,3,0,4,last],13:[0,3,4,5,last],16:[0,3,4,last],18:[0,3,4,last],
   21:[0,4,5,last],22:[0,3,4,last],23:[0,3,4,last],24:[0,3,last,5],
   25:[0,3,last,5],26:[0,3,4,last],27:[0,3,4,last],28:[0,3,4,last],29:[2,0,4,last],
   30:[0,3,4,last],31:[2,0,4,last],32:[0,3,last,5],34:[2,0,4,last],39:[0,3,last,4],
   98:[2,0,4,last],99:[2,0,4,last],100:[0,3,last,5],101:[0,3,4,last],
   112:[0,3,4,last,6],113:[0,3,4,last],114:[0,3,last],115:[0,3,last],116:[0,3,last,5],
   117:[0,3,4,last],118:[0,3,4,last],119:[0,3,4,last],120:[0,3,last,5],121:[0,3,4,last],
   151:[0,3,4,last],158:[0,3,last],202:[0,3,last,5],689:[0,3,4,last],730:[0,3,4,last],950:[2,0,4,last]
  }[id]
  const mainOrder=unique415(order.filter(n=>n<=last))
  const notes=a.parts.slice(0,last+1).map((_,j)=>j).filter(j=>!mainOrder.includes(j))
  const seq=[...mainOrder,...notes,...a.parts.map((_,n)=>n).slice(last+1)]
  a.parts=seq.map(n=>notes.includes(n)?[3,...a.parts[n].slice(1)]:a.parts[n])
  a.anchors=seq.map(n=>a.anchors[n])
  a.origins=seq.map(n=>a.origins[n]||null)
  a.title=start[1]+' · '+end[1]
 }
 const people={17:13,19:30,33:13,43:21,110:13,330:19,333:19,132:16,141:13,166:26,185:14,273:15,343:19,891:19,927:15}
 for(const [id,w] of Object.entries(people))ids415(tales413['w'+w],[+id])
 for(const [id,[term,note,mode]]of Object.entries(chapters416)){
  const a=tales413['w'+id]
  if(+id>20)a.parts.forEach((p,n)=>p[3]=references416[id-21][n])
  a.parts.push(note);a.anchors.push('w'+id+'-416')
  a.term416=term;a.mode416=mode
 }
 for(const [id,[teams,initial,attack,outcome]]of Object.entries(fields416)){
  const entry=eventNotes415[id]
  entry[1]=unique415([...entry[1],...teams.flatMap(t=>t[1].map(m=>m[0]).filter(i=>i!=null))])
  entry[2]=[initial,attack,outcome].join(' ')
 }
}
function named416(i){
 const map={483:'هلمز دیپ|هلمزدیپ|گودی هلم|Helms Deep',484:'هورن‌بورگ|هورنبرگ|دژ شاخ‌آواز|Hornburg',988:'محاصره هلمز دیپ|جنگ هلم|زمستان طولانی|جنگ روهیروم',572:'نبرد هلمز دیپ|نبرد گودی هلم|Battle of Helms Deep',330:'هلم پتک دست|هلم چکش‌دست|هلم همرهند',43:'تام بامبادیل|تام بامبدیل|یاروان|ایارواین',927:'ریش درخت|درخت ریش|Treebeard',0:'گالادریل|گالادریِل',3:'سائرون|سائورون|سارون|سایرون|ساورون',7:'سیردان|کیردان',730:'ائونوِه|ائونوه|ایونوه|ائون‌وه',34:'کلبریمبور|کله بریمبور',491:'اوسگیلیات|اوزگیلیات',475:'کاراس گالادون|کاراس گالادهون',391:'هلکاراکسه|هلکاراکزه',53:'دول گولدور|دول گلدور',112:'ملکور|مورگوت|ملکور مورگوت'}
 return (map[i]||'').split('|').filter(Boolean)
}
function unify416(s){
 return s.replace(/ارگورن/g,"اراگورن").replace(/تومبامبادیل/g,"تامبامبادیل").replace(/سایورن|ساورن|سایرن|سایورون|سایرون|سارون|ساورون/g,'ساورون').replace(/هورنبورگ|هورنبرگ|دژشاخاواز/g,'هورنبرگ').replace(/هلمزدیپ|هلمسدیپ|گودیهلم|درههلم|helmsdeep/g,'هلمزدیپ').replace(/روهیروم|روهیریم|روهیریان|rohirrim/g,'روهیریم').replace(/اوسگیلیات/g,'اوزگیلیات').replace(/گاندالف/g,'گندالف').replace(/کلبریمبور/g,'کلهبریمبور')
}
function index416(){
 for(let i=0;i<data.length;i++){
  const other=[...named416(i),...({891:['ولف','وُلف'],46:['ریوندال','ریون دل'],0:['گالادریال'],7:['سیردان','کیردان'],252:['داین پا آهنین'],102:['یاوانّا'],20:['رادگاست','راداگاست قهوه ای']}[i]||[])]
  if(data[i][0]==='مکان')other.push(...data[i][1].split('/'),...(typeof aliases[i]==='string'?[aliases[i]]:[]))
  if(other.length)names46[i]=unique415([...(names46[i]||[]),...other.map(clean)])
 }
}
function matchBattle416(i,q){
 const value=warFind414(q)
 if(!value)return true
 if(['هلمزدیپ','هورنبرگ','hornburg'].includes(value))return i===988||i===572
 if(value==='جنگهلم'||value==='جنگروهیریم')return [988,989].includes(i)
 const [key,ids]=eventNotes415[i]
 const w=wars414.find(x=>x[0]===key)
 return [i,battles[i]?.[1],...ids].some(j=>j!=null&&match47(j,value))||[w[2],key].some(v=>warFind414(v).includes(value))
}
function field416(i){
 const [teams,intro,action,end,refs,adj]=fields416[i]
 const w=wars414.find(v=>v[0]===eventNotes415[i][0])
 const lines=teams.map(([name,roles])=>'<section><h3>'+name+'</h3>'+roles.map(([id,s])=>'<div class="role416">'+(id==null?'':linkId(id))+'<span>'+s+'</span></div>').join('')+'</section>').join('')
 return '<section class="sheet more415 battle415"><h2>سیر نبرد و پیامد آن</h2><p>'+intro+'</p><div class="fronts415"><div>'+lines+'</div></div><h3>در میدان</h3><p>'+action+'</p><h3>نتیجه و پیامدها</h3><p>'+end+'</p><details><summary>مآخذ نبرد</summary>'+refs.map(r=>'<p>'+books413[r]+'</p>').join('')+'</details>'+flow411(adj.map(linkId).join('')+a411('wars/'+w[0],w[2]+' ←'),'پیوندهای تاریخی')+'</section>'
}
const months416='ژانویه فوریه مارس آوریل مه ژوئن ژوئیه اوت سپتامبر اکتبر نوامبر دسامبر'.split(' ')
// Shire calendar, including 30 February. Never pass these through JS Date.
function stamp416(e){
 const text=String(e.y||'').replace(/[۰-۹٠-٩]/g,c=>c.charCodeAt(0)&15).replace(/[ِٔ]/g,'').replace(/جولای/g,'ژوئیه').replace(/می /g,'مه ')
 const found=text.match(/(?:^|\s)(\d{1,2})\s+(?:(\S+)\s+)?(?:(?:و|تا)\s+(\d{1,2})\s+)?(ژانویه|فوریه|مارس|آوریل|مه|ژوئن|ژوئیه|اوت|سپتامبر|اکتبر|نوامبر|دسامبر)(?:\s|$)/)
 let start=e.day46||null,end=null
 if(found&&e.a!==5){
  const [,a,b,c,d]=found
  const m=months416.indexOf(b||d)+1,n=months416.indexOf(d)+1
  if(m&&+a>0&&+a<=30){start=m*100+Number(a);if(c)end=n*100+Number(c)}
 }
 if(start&&e.year&&e.a!==5){
  e.day46=start
  if(e.station414||end)e.kind48=end?'range':'exact'
 }
 const day=(year,v)=>({year:year||null,month:v?Math.floor(v/100):null,day:v?v%100:null})
 e.date416={age:e.a,start:day(e.year,start),end:end||e.end48||e.until?day(e.end48||e.until||e.year,end):null,
  accuracy:e.a===5?'اقتباس':end?'بازهٔ روزها':start?'روز مشخص':e.station414?'ترتیب سفر':kinds48[e.kind48]}
}
function timeIndex416(){
 if(charts[4].points.some(p=>p[0]===484))charts[4].title='روهان، گوندور و موردور'
 const attach=(n,j)=>{
  const e=times44[n],parent=times44[j]
  if(!parent||!e||j===n||e.a!==parent.a||j in merged47)return
  e.parent416=j
  if(!parent.related416)parent.related416=[]
  if(!parent.related416.includes(n))parent.related416.push(n)
 }
 for(const e of times44)stamp416(e)
 for(const r of tours411)for(const s of r.stations){
  const n=s.record414,e=times44[n]
  if(!e||e.a===5)continue
  const related=s.ev.filter(j=>times44[j]&&!times44[j].station414&&times44[j].a===e.a&&!(j in merged47))
  const exact=related.filter(j=>times44[j].day46===e.day46&&e.day46&&times44[j].year===e.year)
  if(exact.length===1)attach(n,exact[0])
  e.links416=related
 }
 for(const n of [884,1671,1739])attach(n,771)
}
function compare416(l,r){
 const a=times44[l],b=times44[r]
 const year=e=>e.order48||e.year||99999
 return a.a-b.a||year(a)-year(b)||(a.day46||9999)-(b.day46||9999)||Number(!!a.station414)-Number(!!b.station414)||l-r
}
function eventLinks416(e){
 const ids=unique415([e.parent416,...(e.related416||[]),...(e.links416||[])].filter(n=>n!=null))
 return ids.length?flow411(ids.map(j=>a411('time/e'+j,(j===e.parent416?'رویداد اصلی · ':'')+times44[j].n)).join(''),'روایت‌ها و ایستگاه‌های مرتبط'):''
}
const routeByWorld416={3:13,5:4,6:15,7:6,8:8,9:16,10:21,12:19,13:35,14:47,15:7,16:4,17:34,18:38,19:8,21:25,23:16,24:12,25:7,26:15,27:3,28:11,30:42}
function route416(a){
 const n=Number(Object.keys(tales413).find(k=>tales413[k]===a)?.slice(1))
 const r=tours411[routeByWorld416[n]]
 return r?a411('journeys/'+r.id,'مسیر برای مطالعهٔ «'+a.term416+'» · '+r.name):''
}
function init416(){
 const nav=$('nav'),btn=$('menu')
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&nav.classList.contains('open')&&!box.open){closeMenu();btn.focus({preventScroll:true});return}
  if(e.key!=='Tab'||!nav.classList.contains('open')||innerWidth>=1120||box.open)return
  const list=[...nav.querySelectorAll('a[href],button'),btn].filter(e=>e.getClientRects().length)
  const n=list.indexOf(document.activeElement)
  e.preventDefault()
  list[n<0?0:(n+(e.shiftKey?-1:1)+list.length)%list.length]?.focus()
 },true)
 const preview=document.createElement('aside')
 preview.id='peek416';preview.hidden=true;preview.setAttribute('role','tooltip');document.body.append(preview)
 let timer
 const hide=()=>{clearTimeout(timer);preview.hidden=true}
 const reveal=e=>{
  if(protect()||box.open||!matchMedia('(hover:hover)').matches)return
  const a=e.target.closest('a[href^="#item/"],a[data-route424^="#item/"]')
  const id=a&&/^#item\/(\d+)$/.exec(atlasRoute.link(a))?.[1],d=data[id]
  if(!d||!['شخصیت','مکان'].includes(d[0])||a.closest('.card .pad,.dock45,.term418,dialog'))return
  hide()
  timer=setTimeout(()=>{
   if(!a.isConnected)return
   const r=a.getBoundingClientRect()
   preview.innerHTML='<strong>'+esc(d[1])+'</strong> · '+esc(d[0])+'<div>'+esc(d[4])+'</div>'
   preview.hidden=false
   preview.style.left=Math.max(10,Math.min(innerWidth-preview.offsetWidth-12,r.right-preview.offsetWidth))+'px'
   preview.style.top=(r.bottom+preview.offsetHeight+15<innerHeight?r.bottom+6:Math.max(8,r.top-preview.offsetHeight-6))+'px'
  },430)
 }
 for(const type of ['mouseover','focusin'])main.addEventListener(type,reveal)
 for(const type of ['mouseout','focusout','click'])main.addEventListener(type,hide)
 window.addEventListener('scroll',hide,{passive:true});window.addEventListener('hashchange',hide)
 window.addEventListener('keydown',e=>{if(e.key==='Escape')hide()})
}
function navigation416(){
 const root=main.querySelector('.tr-read')
 if(!root)return
 const toc=root.querySelector('.tr-toc'),bar=root.querySelector('.bar414')
 if(!bar||!toc)return
 const b=document.createElement('button')
 b.textContent='فهرست بندها';b.type='button';b.className='toc416'
 b.onclick=()=>{
  toc.open=true
  toc.querySelector('summary').focus({preventScroll:true})
  toc.scrollIntoView({block:'start'})
 }
 bar.prepend(b)
 const sub=atlasRoute.hash.split('/')[1]
 if(page==='cosmos'&&chapters416[sub?.slice(1)]){
  const glossary=[
   ['ائا','جهانِ آفریده‌شده که زمان و آردا را در بر می‌گیرد.','w1'],
   ['آردا','قلمرویی در ائا که تاریخ فرزندان ارو در آن می‌گذرد.','w6'],
   ['آینور','هستی‌های روحانی برآمده از اندیشهٔ ایلوواتار.','w1'],
   ['والار','بزرگان آینوری که به جهان آمدند و سامان آن را بر عهده گرفتند.','w2'],
   ['مایار','آینوری از همان سرشت والار و در مرتبه‌ای پایین‌تر از آنان.','w3'],
   ['ایستاری','فرستادگانی از مایار که در پیکر جادوگران به یاری مردم آمدند.','w24'],
   ['ماندوس','نام تالارهای انتظار و نامی که برای نامو، داور والار، به کار می‌رود.','w26'],
   ['الدار','الف‌هایی که دعوت کوچ به سوی غرب را پذیرفتند.','w13'],
   ['اداین','در تاریخ بلریاند، به‌ویژه سه خاندان آدمیانِ دوستدار الف‌ها.','w14'],
   ['سیلماریل','یکی از سه گوهر ساختهٔ فئانور که نور دو درخت را در خود نگاه داشتند.','w16'],
   ['پالانتیر','یکی از سنگ‌های بینا برای دیدن دوردست و ارتباط میان سنگ‌ها.','w27'],
   ['آمان','خشکی غربی که والینور بخشی از آن بود.','w18'],
   ['فئا','روح شخص که با مرگ از تن جدا می‌شود.','w5'],
   ['هروآ','پیکر مادی در اصطلاح نوشته‌های مربوط به تن و روح.','w5']
  ].filter(([key])=>tales413[sub].parts.some(p=>p[2].includes(key)))
  const term=tales413[sub].term417
  const duplicate=glossary.findIndex(g=>g[0]===term[0]);if(duplicate>=0)glossary.splice(duplicate,1)
  glossary.unshift(term)
  if(glossary.length)toc.insertAdjacentHTML('afterend','<details class="tr-toc"><summary>واژه‌های این فصل</summary><dl>'+glossary.map(([word,info,k])=>'<dt><b>'+word+'</b></dt><dd>'+info+' '+(k===sub?'':a411('cosmos/'+k,'فصل '+num(worldOrder419.indexOf(k)+1)+' ←'))+'</dd>').join('')+'</dl></details>')
  const a=tales413[sub],last=root.querySelector('#tr-p'+(a.parts.length-1))
  if(last){last.open=true;last.classList.add('analysis416')}
 }
}
function finish416(){
 const sub=atlasRoute.hash.split('/')[1]||''
 const head=main.querySelector('.entryTitle')
 if(page==='item'&&head){
  const pad=head.parentElement,tab=main.querySelector('.tabs45')
  if(tab){
   tab.setAttribute('role','group')
   // Keep the sticky section switcher in its full-height scrolling parent.
   const tools=main.querySelector('.center>.flow.picks')
   const panels=[...pad.querySelectorAll(':scope > .block411')]
   if(panels.length){
    const more=document.createElement('details')
    more.className='related416'
    more.innerHTML='<summary>جنگ‌ها و نبردها · '+num(panels.reduce((n,p)=>n+p.querySelectorAll('a').length,0))+'</summary>'
    pad.append(more);more.append(...panels)
   }
   if(tools&&tools.nextElementSibling?.classList.contains('part45')){
    const menu=document.createElement('details')
    menu.className='tools416'
    menu.innerHTML='<summary>یادداشت، پوشه و ابزارها</summary>'
    menu.append(tools);pad.append(menu)
   }
   const jump=pad.querySelector('.tr-direct')
   if(jump){
    const first=jump.querySelector('button')
    if(first)first.textContent='خواندن سرگذشت ↓'
    const en=jump.nextElementSibling
    if(en?.tagName==='SMALL')head.after(en)
    const summary=document.createElement('details')
    summary.className='quick416'
    summary.innerHTML='<summary>مشخصات و پیوندهای شناسنامه</summary>'
    const detail=[...pad.children].filter(n=>n.matches('.tag,.badges45,small:not([dir]),.related416,.tools416'))
    pad.append(summary);summary.append(...detail)
    if(detail.length===0)summary.remove()
    const open=pad.querySelector('.open48')
    if(open)summary.append(open)
    
    tab.querySelectorAll('button').forEach((b,j)=>{b.addEventListener('click',()=>{if(j===0)requestAnimationFrame(()=>main.querySelector('.bio415 .tr-part')?.scrollIntoView({block:'start'}))})})
   }
  }
 }
 if(page==='time'&&/^e\d+$/.test(sub)&&!protect()){
  const event=times44[Number(sub.slice(1))]
  if(event)main.querySelector('#chron article')?.insertAdjacentHTML('beforeend',eventLinks416(event))
 }
 if(page==='cosmos'&&!sub&&!protect()){
  const list=main.querySelector('.tr-intro')
  const categories=[['آفرینش و طبیعت آردا',[1,4,6,7,11,12,22,29]],['والار و مایار',[2,3,8,9,21,23,24]],['مردمان و سرنوشت',[5,13,14,15,19,25,26]],['یادگارها، زبان و تاریخ',[10,16,17,18,20,27,28,30]]]
  list?.insertAdjacentHTML('afterend','<details class="topics416"><summary>مطالعهٔ موضوعی در چهار مسیر</summary>'+categories.map(([title,ix])=>'<h3>'+title+'</h3><div class="flow">'+ix.map(i=>a411('cosmos/w'+i,num(i)+' · '+chapters416[i][0])).join('')+'</div>').join('')+'</details>')
 }
 if(page==='places'||page==='wars'){
  const isPlace=page==='places',body=main.querySelector(isPlace?'h1':'#warQ')
  const ids=isPlace?[437,380,497,512,507,490,505,511]:[998,999,973,976,1032,988,572,573]
  if(body&&!protect())(isPlace?body:body.parentNode).insertAdjacentHTML('afterend','<details class="topics416"><summary>'+(isPlace?'منتخب اطلس · هشت مکان':'منتخب اطلس · هشت نبرد')+'</summary><div class="flow">'+ids.map(linkId).join('')+'</div></details>')
 }
 if(page==='people'&&$('full415')){
  const link=$('full415')
  link.insertAdjacentHTML('afterend','<button type="button" id="fresh416" class="chip" aria-pressed="false">سرگذشت‌های تازه · ۱۰۰</button>')
  const fresh=$('fresh416')
  fresh.onclick=()=>{fresh.setAttribute('aria-pressed',fresh.getAttribute('aria-pressed')==='true'?'false':'true');link.setAttribute('aria-pressed','false');show()}
  link.addEventListener('click',()=>{fresh.setAttribute('aria-pressed','false')},true)
 }
 if(page==='places'||page==='people'||page==='search'){
  $('count')?.setAttribute('aria-live','polite')
 }
 if(page==='explore'&&!protect()){
  const link=main.querySelector('h1')
  const recent=lastRead.filter(i=>data[i]).slice(0,12)
  if(recent.length)link?.insertAdjacentHTML('afterend','<details class="topics416"><summary>آخرین مدخل‌های خوانده‌شده</summary><div class="flow">'+recent.map(linkId).join('')+'</div></details>')
 }
 if(!protect())navigation416()
}
