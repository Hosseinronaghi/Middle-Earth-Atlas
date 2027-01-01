'use strict'
// Shown above the narrative, without mixing family, allegiances or adaptations.
// These two attributions must never become a single undisputed family tree.
const kinNotes422={
 6:[['پدر در سیلماریلیون',140],['پدر در نوشته‌های متأخر',148]],
 140:[['پسر در سیلماریلیون',6]],148:[['پسر در نوشته‌های متأخر',6]],
 98:[['برادر در اندیشهٔ ایلوواتار',112]],112:[['برادر در اندیشهٔ ایلوواتار',98]],
 102:[['خواهر',111]],111:[['خواهر',102]],
 103:[['خواهر',107],['برادر',105]],105:[['خواهر',107],['برادر',103]],107:[['برادران',103,105]],
 273:[['فرزندان',898]],898:[['پدر',273]],
 19:[['از نیاکان',958]],958:[['از نوادگان',19,897,896]],897:[['از نیاکان',958]],896:[['از نیاکان',958]],
 7:[['خویشاوند',151,152]],151:[['خویشاوند',7]],152:[['خویشاوند',7]],
 369:[['خویشاوند',21]],21:[['سرپرست',1],['خویشاوند',369]],1:[['تحت سرپرستی',21]],
 932:[['خویشاوند',13]],13:[['خویشاوند',932]]
}
const namedKin422={
 21:[['فرزندان','دخترانی هم داشتند. نام و تعداد دقیقشان را نمی‌دانیم.']],
 22:[['فرزندان','دخترانی هم داشتند. نام و تعداد دقیقشان را نمی‌دانیم.']],
 320:[['همسر','خانم مگوت'],['فرزندان','سر سفره دست‌کم دو پسر و سه دختر او حضور داشتند.']],
 321:[['پدر','سندی‌من، آسیابان هابیتون']],
 900:[['پدر','ایزومبراس سوم'],['برادر','فرومبراس دوم']],
 211:[['فرزندان','دو دختر بزرگ‌تر از تار سوریون که از پادشاهی گذشتند.']],
 212:[['خواهران','دو خواهر بزرگ‌تر که نامشان در تبار الروس نیامده است.']],
 41:[['مادر در سریال','رز برندی‌فوت'],['نامادری در سریال','ماریگلد برندی‌فوت'],['پدر در سریال','لارگو برندی‌فوت'],['خواهر در سریال','دیلی برندی‌فوت']],
 13:[['مادربزرگ','بزرگ خاندان اسمیگول که نامش در داستان نیامده است.']],
 345:[['پدر','گالمود']],
 933:[['برادر','گوایهیر']],
 947:[['فرزندان','دویلین و دروفین']]
}
function familyRows422(id) {
 const groups=new Map(), seen=new Set([id])
 function add(label,ids) {
  for(const person of ids||[]) {
   if(seen.has(person)||!bios[person])continue
   if(!groups.has(label))groups.set(label,[])
   groups.get(label).push(person)
   seen.add(person)
  }
 }
 const parents=bios[id][2],children=bios[id][3]
 const gender=i=>facts43[i]?.[0]
 if(!isScreen42(id)){
  add('پدر',parents.filter(i=>gender(i)==='مرد'))
  add('مادر',parents.filter(i=>gender(i)==='زن'))
  add('والدین',parents)
  add(mates42[id]?.size>1?'همسران':'همسر',mates42[id])
  add('فرزندان',children)
  for(const n of sibs42[id]||[]){
   const shared=parents.filter(p=>bios[n][2].includes(p))
   const half=shared.length===1&&parents.length===2&&bios[n][2].length===2
   add(half?'خواهر و برادر ناتنی':'خواهر و برادر',[n])
  }
  add('پدربزرگ و مادربزرگ',parents.flatMap(i=>bios[i][2]))
  add('نوه‌ها',children.flatMap(i=>bios[i][3]))
  for(const [person,role] of cross42[id]||[]){
   if(role!=='دلداده')add(role==='نوه'?'نوه‌ها':role,[person])
  }
  for(const p of parents)for(const sibling of sibs42[p]||[]){
   const labels=gender(p)==='مرد'?['عمو','عمه']:['دایی','خاله']
   add(labels[gender(sibling)==='مرد'?0:1],[sibling])
  }
  for(const sibling of sibs42[id]||[]){
   add(gender(sibling)==='مرد'?'برادرزاده':'خواهرزاده',bios[sibling][3])
  }
  if(id===9)add('خویشاوند و وارث',[10])
  if(id===10)add('خویشاوند و سرپرست',[9])
 }
 // Héra is named only in the animated adaptation of Helm's story.
 if(id===330)add('دختر در فیلم',[1030])
 if(id===331||id===332)add('خواهر در فیلم',[1030])
 if(id===1030){add('پدر در فیلم',[330]);add('برادران در فیلم',[331,332])}
 for(const [person,role] of adaptKin42[id]||[])add(role,[person])
 for(const [role,...ids] of kinNotes422[id]||[])add(role,ids)
 if(!isScreen42(id)){
  for(const mate of mates42[id]||[]){
   add('پدر و مادر همسر',bios[mate][2])
   add('خواهر و برادر همسر',sibs42[mate])
  }
  for(const c of children)add('همسر فرزند',mates42[c])
  for(const n of sibs42[id]||[])add('همسر خواهر یا برادر',mates42[n])
  for(const p of parents)for(const n of sibs42[p]||[]){
   const term=gender(p)==='مرد'?(gender(n)==='مرد'?'عمو':'عمه'):(gender(n)==='مرد'?'دایی':'خاله')
   for(const c of bios[n][3])add((gender(c)==='مرد'?'پسر':'دختر')+term,[c])
  }
 }
 return groups
}
function familyPanel422(i,pad,relations) {
 if(protect())return null
 const panel=node418('section','','family422')
 const title=node418('h2','خانواده و خویشاوندان')
 title.id='familyTitle422'
 panel.setAttribute('aria-labelledby',title.id)
 const header=node418('div','','familyHead422')
 panel.append(header)
 header.append(title)
 const existing=relations.querySelector('a[href^="#kinship/"]')
 if(existing){existing.textContent='بررسی نسبت ←';header.append(existing)}
 const rows=familyRows422(i)
 const list=node418('dl'),more=node418('dl'),extended=node418('details','','kinMore423')
 const dest=label=>/^(پدر و مادر همسر|خواهر و برادر همسر|همسر فرزند|همسر خواهر)/.test(label)?more:/^(پدر |پدر$|والدین|مادر |مادر$|همسر|فرزند|نامادری|سرپرست|پسر در|دختر در)/.test(label)?list:more
 for(const [role,ids] of rows){
  const pair=node418('div'),dd=node418('dd')
  for(const id of ids){
   const a=node418('a',data[id][1])
   a.href='#item/'+id
   dd.append(a)
  }

  pair.append(node418('dt',role),dd)
  dest(role).append(pair)
 }
 for(const [label,name] of namedKin422[i]||[]){
  const current=[...dest(label).children].find(r=>r.firstChild.textContent===label)
  if(current){current.lastChild.append(node418('span',name));continue}
  const pair=node418('div')
  pair.append(node418('dt',label),node418('dd',name))
  dest(label).append(pair)
 }
 if(list.childElementCount)panel.append(list)
 if(!more.childElementCount&&!list.childElementCount){
  const reason=[2,3,8,12,20,689,730,731,732,740,741].includes(i)?'در روایت آفرینش، برای او پدر و مادر به معنای معمول خانواده‌های انسانی تعریف نشده است.':isScreen42(i)?'در این اقتباس نسبت مشخصی برای نمایش نداریم.':'در منابع بررسی‌شدهٔ اطلس اطلاعات کافی دربارهٔ خانوادهٔ او نداریم.'
  panel.append(node418('small',reason))
 }else{
  const ref=({320:'یاران حلقه، میان‌بری از میان قارچ‌ها',321:'یاران حلقه، سایهٔ گذشته',41:'حلقه‌های قدرت، فصل نخست',211:'قصه‌های ناتمام، تبار الروس',212:'قصه‌های ناتمام، تبار الروس',6:'سیلماریلیون و مردمان سرزمین میانه، تبار گیل‌گالاد',21:'بازگشت شاه، پیوست الف، آراگورن و آرون',22:'بازگشت شاه، پیوست الف، آراگورن و آرون',900:'بازگشت شاه، پیوست ج، خاندان توک'})[i]
  extended.append(node418('summary',more.childElementCount?'دیگر خویشاوندان و منابع':'شجره‌نامه و منابع'),more)
  if(ref)extended.append(node418('small',ref))
  const refs=tales413['l'+i]?.parts[0]?.[3]||[]
  if(!ref&&refs.length)extended.append(node418('small','برای پیگیری زندگی و تبار او، '+refs.map(k=>books413[k]).join('، ')))
  if(!ref&&!refs.length)extended.firstChild.textContent='پیوندهای خانوادگی'
  if(more.childElementCount||ref||refs.length||familyIndex[i]?.size)panel.append(extended)
 }
 if(i===6)panel.append(node418('small','این دو روایت دربارهٔ پدر گیل‌گالاد با هم اختلاف دارند. در شجره‌نامه آن‌ها را با هم ترکیب نکرده‌ایم.'))
 const moved=['پدر و مادر','همسر','فرزندان','خواهر و برادر','پدربزرگ و مادربزرگ','نوه‌ها','فقط در اقتباس']
 for(const dt of relations.querySelectorAll('dt')){
  if(moved.includes(dt.textContent)||dt.textContent==='پیوندهای دیگر'&&!(cross42[i]||[]).some(([,role])=>role==='دلداده'))dt.parentElement.remove()
 }
 for(const dl of relations.querySelectorAll('dl'))if(!dl.childElementCount)dl.closest('.dossier')?.remove()
 pad.querySelector('.entryTitle').after(panel)
 return panel
}
function compareFamily422(id,kind){
 const values=[]
 const wanted=label=>{
  if(kind==='screen')return /سریال|فیلم/.test(label)
  if(/سریال|فیلم/.test(label))return false
  if(/همسر فرزند|همسر خواهر|پدر و مادر همسر|خواهر و برادر همسر/.test(label))return !['parents','children'].includes(kind)
  if(kind==='parents')return /^(پدر|مادر)( |$)|والدین/.test(label)
  if(kind==='children')return /^(فرزندان|پسر در)/.test(label)
  return !/^(همسر|والدین|فرزندان|پسر در|(?:پدر|مادر)(?: |$))/.test(label)
 }
 for(const [role,ids] of familyRows422(id))if(wanted(role))values.push(esc(role)+' '+ids.map(i=>linkId(i)).join(' '))
 for(const [role,name] of namedKin422[id]||[])if(wanted(role))values.push(esc(role)+' '+esc(name))
 return values.join('<br>')||'—'
}
for(const [id,rels] of Object.entries(kinNotes422)){
 for(const [role,...ids] of rels){
  if(/سیلماریلیون|متأخر/.test(role))continue
  for(const other of ids)if(!kin42[id]?.[other])edge42(+id,other,role)
 }
}
