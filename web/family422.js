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
 369:[['خویشاوند',21]],21:[['خویشاوند',369]],
 932:[['خویشاوند',13]],13:[['خویشاوند',932]]
}
const namedKin422={
 41:[['پدر در سریال','لارگو برندی‌فوت'],['خواهر در سریال','دیلی برندی‌فوت']],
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
  add('خواهر و برادر',sibs42[id])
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
 const list=node418('dl')
 for(const [role,ids] of rows){
  const pair=node418('div'),dd=node418('dd')
  for(const id of ids){
   const a=node418('a',data[id][1])
   a.href='#item/'+id
   dd.append(a)
  }
  if(role==='فرزندان'&&(i===21||i===22))dd.append(node418('span','نام دخترانشان در کتاب نیامده است.'))
  pair.append(node418('dt',role),dd)
  list.append(pair)
 }
 for(const [label,name] of namedKin422[i]||[]){
  const pair=node418('div')
  pair.append(node418('dt',label),node418('dd',name))
  list.append(pair)
 }
 if(list.childElementCount)panel.append(list)
 else panel.append(node418('small','در اطلس هنوز نسبت خانوادگی مشخصی برای این شخصیت ثبت نشده است.'))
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
