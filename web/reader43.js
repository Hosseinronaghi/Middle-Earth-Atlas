'use strict'
const families43=i=>[...(familyIndex[i]||[])].map(j=>families[j][0])
const eraList43=Object.keys(ageNames)
const eras43=i=>bios[i]?.[8]?.length?bios[i][8]:[37,40,41,42].includes(i)?['sa']:[43,96,273,280,282,283,899,925,926,927,928].includes(i)?['ta']:[]
const dateEra43=s=>eraList43.findIndex(k=>s?.includes(ageNames[k]))
function state43(i,epoch){
 const n=eraList43.indexOf(epoch),d=dateEra43(bios[i]?.[5]),b=dateEra43(bios[i]?.[4])
 if(n<0)return d>=0?'درگذشته':'نامعلوم'
 if(b>n)return 'زاده نشده'
 if(d>=0&&d<=n)return 'درگذشته'
 if((b>=0&&b<=n&&d>n)||eras43(i).some(k=>eraList43.indexOf(k)>n)&&(b>=0||eras43(i).includes(epoch)))return 'زنده'
 return 'نامعلوم'
}
const books43=i=>[...new Set((refs42[i]||[]).map(k=>sources42[k][0]))]
let refined43={}
const sorted43=a=>[...new Set(a.filter(Boolean))].sort((a,b)=>a.localeCompare(b,'fa'))
function filterPanel43(){
 refined43={}
 if(page!=='people')return
 const textOptions=xs=>xs.map(x=>[x,x])
 const fields=[
 ['era','دوران',Object.entries(ageNames)],['status','وضعیت در پایان دوران',textOptions(['زنده','درگذشته','زاده نشده','نامعلوم'])],
 ['race','تبار',textOptions(sorted43(ids43.map(i=>bios[i]?.[0])))],['family','خاندان',textOptions(sorted43(ids43.flatMap(families43)))],
 ['book','کتاب',textOptions(sorted43(ids43.flatMap(books43)))],
 ['film','فیلم',works43.slice(0,6).map((x,j)=>[''+j,work43(''+j)])],['tv','سریال',[['6','حلقه‌های قدرت · اول'],['7','حلقه‌های قدرت · دوم']]],
 ['realm','قلمرو',Object.keys(realms43).map(i=>[i,data[i][1]]).sort((a,b)=>a[1].localeCompare(b[1],'fa'))],
 ['origin','خاستگاه',[['books','کتابی، بدون نقش ثبت‌شده'],['screen','ویژهٔ اقتباس'],['both','کتاب و اقتباس'],['multi','چند مجموعه']]],
 ['gender','جنسیت',textOptions(['زن','مرد'])]]
 $('filters').insertAdjacentHTML('afterend','<details id="advanced43" class="sheet"><summary>فیلتر پیشرفته <span id="refined43"></span></summary><div class="selectors43">'+fields.map(([id,t,choices])=>'<label>'+t+'<select data-field="'+id+'" id="filter-'+id+'"><option value="">همه</option>'+choices.map(([v,txt])=>'<option value="'+esc(v)+'">'+esc(txt)+'</option>').join('')+'</select></label>').join('')+'</div><small>وضعیت به پایان دوران انتخابی مربوط است. بدون انتخاب دوران، فقط مرگ‌های ثبت‌شده مشخص‌اند. دامنهٔ اقتباس‌ها شش فیلم جکسون و فصل‌های ۱ و ۲ حلقه‌های قدرت است.</small><button class="link" id="clear43">پاک کردن فیلترها</button></details>')
 $('advanced43').onchange=e=>{
  let s=e.target
  if(s.value)refined43[s.dataset.field]=s.value
  else delete refined43[s.dataset.field]
  $('refined43').textContent=Object.keys(refined43).length?num(Object.keys(refined43).length)+' انتخاب':''
  if(group==='روابط'){group='شخصیت‌ها';filters()}
  show()
 }
 $('clear43').onclick=reset
}
function clear43(){
 refined43={}
 if($('advanced43')){$('advanced43').querySelectorAll('select').forEach(s=>s.value='');$('refined43').textContent=''}
}
function accepts43(i){
 const f=refined43,r=roles43(i),b=bios[i],origin=isScreen42(i)
 if(f.era&&(!f.status||f.status==='نامعلوم')&&!eras43(i).includes(f.era))return false
 if(f.status&&state43(i,f.era)!==f.status)return false
 if(f.race&&(i===96?'الف':b?.[0])!==f.race||f.gender&&(i===96?'زن':facts43[i]?.[0])!==f.gender)return false
 if(f.family&&!families43(i).includes(f.family)||f.book&&!books43(i).includes(f.book))return false
 if(f.realm&&!realms43[f.realm].includes(i))return false
 if(f.film&&!r.some(a=>a[1].includes(f.film))||f.tv&&!r.some(a=>a[1].includes(f.tv)))return false
 if(f.origin==='books'&&(origin||r.length)||f.origin==='screen'&&!origin||f.origin==='both'&&(origin||!r.length)||f.origin==='multi'&&new Set(r.map(a=>group43(a[1]))).size<2)return false
 return true
}
const blank43=()=>({notes:{},folders:[],history:[]})
let desk43=readPref('desk43',blank43())
function valid43(d){
 const id=i=>Number.isInteger(i)&&i>=0&&i<data.length
 return d&&Array.isArray(d.history)&&d.history.length<=300&&d.history.every(id)&&d.notes&&typeof d.notes==='object'&&!Array.isArray(d.notes)&&Object.entries(d.notes).every(([k,s])=>String(+k)===k&&id(+k)&&typeof s==='string'&&s.length<=1500)&&Array.isArray(d.folders)&&d.folders.length<=80&&d.folders.every(x=>x&&typeof x.name==='string'&&x.name.length<=48&&x.name.trim()&&Array.isArray(x.ids)&&x.ids.length<=data.length&&x.ids.every(id))
}
function write43(){
 try{localStorage.setItem('atlas.desk43',JSON.stringify(desk43));return true}
 catch{desk43=readPref('desk43',blank43());alert('فضای ذخیره‌سازی کافی نیست.');return false}
}
function remember43(i){
 desk43.history=[i,...desk43.history.filter(j=>j!==i)].slice(0,300);write43()
}
function folders43(i){
 return desk43.folders.map((f,j)=>'<label class="chip"><input type="checkbox" data-folder="'+j+'" '+(f.ids.includes(i)?'checked':'')+'> '+esc(f.name)+'</label>').join('')
}
function tools43(i){
 return '<div class="flow picks"><button class="pill" data-action="note43" data-i="'+i+'">'+(desk43.notes[i]?'یادداشت من':'یادداشت و پوشه')+'</button><button class="chip" data-action="share43" data-i="'+i+'">اشتراک تصویر</button>'+(edges43[i]?'<a class="chip" href="#network/'+i+'">شبکهٔ ارتباط‌ها</a>':'')+'</div>'
}
actions.note43=b=>{
 let i=+b.dataset.i
 $('inside').innerHTML='<form id="editor43" class="editor43"><div class="line"><h2>'+data[i][1]+'</h2><button class="icon" type="button" onclick="box.close()" aria-label="بستن">'+ico('close')+'</button></div><label>یادداشت شخصی<textarea rows="5" maxlength="1500" id="memo43">'+esc(desk43.notes[i]||'')+'</textarea></label><h3>پوشه‌های من</h3><div class="flow">'+folders43(i)+'</div><input id="new43" maxlength="48" placeholder="نام پوشهٔ جدید" aria-label="پوشهٔ جدید"><small>با ذخیره، مدخل به پوشه‌های انتخاب‌شده و پوشهٔ جدید اضافه می‌شود.</small><button class="pill" type="submit">ذخیره</button> <button class="link" type="button" id="erase43">پاک کردن متن</button></form>'
 $('erase43').onclick=()=>{$('memo43').value='';$('memo43').focus()}
 $('editor43').onsubmit=e=>{
  e.preventDefault()
  const newName=$('new43').value.trim(),note=$('memo43').value.trim()
  if(newName&&desk43.folders.length>=80){alert('حداکثر ۸۰ پوشه');return}
  if(note)desk43.notes[i]=note;else delete desk43.notes[i]
  let added=false
  $('editor43').querySelectorAll('[data-folder]').forEach(c=>{
   const f=desk43.folders[+c.dataset.folder]
   f.ids=f.ids.filter(j=>j!==i)
   if(c.checked||f.name===newName){f.ids.unshift(i);added=true}
  })
  if(newName&&!desk43.folders.some(f=>f.name===newName)){desk43.folders.push({name:newName,ids:[i]});added=true}
  if(!write43())return
  if(added){saved.add('i'+i);savePref('saved',[...saved]);const button=document.querySelector('.save[data-key="i'+i+'"]');if(button){button.setAttribute('aria-pressed','true');button.setAttribute('aria-label','حذف از نشان‌ها')}}
  b.textContent=note?'یادداشت من':'یادداشت و پوشه';box.close()
 }
 box.showModal()
}
function deskView43(){
 const d=desk43,links=ids=>ids.map(linkId).join(' ')||'<small>هنوز مدخلی ثبت نشده است.</small>'
 return '<section class="sheet"><h2>پوشه‌ها</h2><form id="folderForm43" class="flow"><input id="folderName43" aria-label="نام پوشه" placeholder="نام پوشه" maxlength="48" required><button class="pill">ایجاد پوشه</button></form>'+d.folders.map((x,j)=>'<details><summary>'+esc(x.name)+' · '+num(x.ids.length)+'</summary><div class="flow">'+links(x.ids)+'</div><button data-action="delete43" data-j="'+j+'" class="link">حذف پوشه</button></details>').join('')+'<details><summary>یادداشت‌ها · '+num(Object.keys(d.notes).length)+'</summary>'+Object.entries(d.notes).map(([id,s])=>'<p>'+linkId(id)+'</p><p class="memo43">'+esc(s)+'</p>').join('')+'</details><details><summary>تاریخچهٔ مطالعه · '+num(d.history.length)+'</summary><button class="link" data-action="clearHistory43">پاک کردن سابقه</button><div class="flow">'+links(d.history)+'</div></details></section>'
}
function bindDesk43(){
 $('folderForm43').onsubmit=e=>{e.preventDefault();let n=$('folderName43').value.trim()
 if(!n||desk43.folders.some(f=>f.name===n)||desk43.folders.length>=80){alert('نام تازه‌ای وارد کنید. حداکثر ۸۰ پوشه مجاز است.');return}
 desk43.folders.push({name:n,ids:[]});write43();bookmarks()}
}
actions.delete43=b=>{if(confirm('پوشه حذف شود؟ نشان‌ها و یادداشت‌ها باقی می‌مانند.')){desk43.folders.splice(+b.dataset.j,1);write43();bookmarks()}}
function forget43(){desk43.history=[];write43();lastRead=[];savePref('recent',[])}
actions.clearHistory43=()=>{forget43();bookmarks()}
actions.random43=()=>location.hash='item/'+ids43[Math.floor(Math.random()*ids43.length)]
function today43(){
 const d=new Date(),i=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)%data.length
 return '<section class="today43"><a href="#item/'+i+'"><small>مدخل امروز</small><b>'+data[i][1]+'</b></a><button class="pill" data-action="random43">شخصیت تصادفی</button></section>'
}
actions.share43=async b=>{
 b.disabled=true
 try{
  const i=+b.dataset.i,k=byId(i)[0],pic=new Image(),canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
  canvas.width=1000;canvas.height=1240
  await document.fonts.ready
  ctx.fillStyle='#0a302a';ctx.fillRect(0,0,1000,1240)
  if(k){
   pic.src='img/'+k+'.webp';await pic.decode()
   const f=Math.min(920/pic.width,740/pic.height)
   ctx.drawImage(pic,500-pic.width*f/2,409-pic.height*f/2,pic.width*f,pic.height*f)
  }
  ctx.textAlign='center';ctx.direction='rtl';ctx.fillStyle='#fff8e2'
  ctx.font='bold 58px Noto';ctx.fillText(data[i][1],500,k?860:490,910)
  ctx.font='36px Noto';ctx.fillText(data[i][2],500,k?925:565,910)
  if(!protect()){
   ctx.font='32px Noto';let lines=['']
   for(const word of data[i][4].split(/\s+/)){
    if(ctx.measureText(lines.at(-1)+' '+word).width>885)lines.push('')
    lines[lines.length-1]+=word+' '
   }
   lines.slice(0,3).forEach((line,j)=>ctx.fillText(line+(j===2&&lines.length>3?'…':''),500,(k?995:685)+j*54,910))
  }
  ctx.fillStyle='#eac686';ctx.font='bold 30px Noto';ctx.fillText('اطلس سرزمین میانه  ·  '+(isFace(k)||isView(k)?'تصویرسازی با هوش مصنوعی':'نسخهٔ ۴.۳'),500,1190)
  const uri=canvas.toDataURL('image/png')
  if(window.AtlasFiles?.share)AtlasFiles.share(uri.split(',')[1])
  else{let a=document.createElement('a');a.href=uri;a.download='Atlas-'+i+'.png';a.click()}
 }catch{alert('تصویر آماده نشد. از نسخهٔ اندروید یا نسخهٔ وب میزبانی‌شده استفاده کنید.')}finally{b.disabled=false}
}
function entry43(i){
 const social=['دوستی','هم‌پیمانی','دشمنی','در اقتباس'].filter(t=>edges43[i]?.[t])
 return tools43(i)+hidden(roleBlock43(i)+(data[i][0]==='مکان'?location43(i):'')+(i===96?'<section class="sheet dossier"><h2>شناسنامهٔ تائوریل</h2><dl>'+row43('خاستگاه','ویژهٔ اقتباس سینمایی')+row43('جنسیت','زن')+row43('تبار','الف جنگلی')+row43('دوران','دوران سوم')+row43('قلمرو',linkId(54))+row43('جایگاه','فرماندهٔ نگهبانان تراندویل')+'</dl></section>':'')+(social.length?'<section class="sheet dossier"><h2>پیوندهای شخصیت</h2><dl>'+social.map(t=>row43(t,listLinks42(edges43[i][t]))).join('')+'</dl><a class="link" href="#network/'+i+'">کاوش در شبکه ←</a></section>':''))
}
milestones.push(['۴.۳.۰','چهره‌ها و پیوندها','بازیگران، شبکهٔ ارتباط‌ها، جست‌وجوی ترکیبی، یادداشت و پوشه‌های شخصی','actors'])

