'use strict'
Object.assign(twins46,{161:'الف · دوریات',1029:'انسان · تکاور گوندور'})
Object.assign(also46,{161:'مابلونگ|مابلونگ دوریات|Mablung of Doriath',1029:'مابلونگ|مابلونگ تکاور|مابلونگ ایتیلین|Mablung|Mablung the Ranger|Mablung of Gondor'})
let nextPair49
function compareGo49(ids,j){
 const hash='#compare/'+ids.join(',')
 if(hash===atlasRoute.hash)return
 nextPair49=ids.length>2?{hash,j}:null
 atlasRoute.hash=hash
}
function consumePair49(){
 const target=nextPair49;nextPair49=null
 return target?.hash===atlasRoute.hash?target.j:null
}
function copyButtons49(panel,editor,i,texts){
 for(const [index,t]of texts.entries()){
  const p=document.createElement('section');p.innerHTML='<pre>'+esc(t||'متن خالی')+'</pre><div class="flow"><button type="button" class="chip">بازیابی در ویرایشگر</button><button type="button" class="link">حذف این نسخه</button></div>'
  const [read,remove]=p.querySelectorAll('button')
  read.onclick=()=>{
   if($('conflict48'))return
   const memo=$('memo43')
   if(memo.value&&memo.value!==t&&!confirm('متن ویرایشگر جایگزین شود؟ برای ثبت نهایی «ذخیره» را بزنید.'))return
   memo.value=t;memo.dispatchEvent(new Event('input',{bubbles:true}));memo.focus()
  }
  remove.onclick=()=>{
   if($('conflict48')||!confirm('این نسخه از دستگاه حذف شود؟ یادداشت اصلی تغییر نمی‌کند.'))return
   const remaining=texts.filter((_,n)=>n!==index)
   if(remaining.length)desk43.copies48[i]=remaining
   else delete desk43.copies48[i]
   if(write43()){
    renderCopies48(i,editor)
    if($('copies48'))$('copies48').open=true
    refreshNotes49()
   }
  }
  panel.append(p)
 }
}
function refreshNotes49(){
 const q=$('notes45');if(!q)return
 let target=$('noteCopies49')
 if(!target){target=document.createElement('section');target.id='noteCopies49';$('matches45').after(target)}
 const query=clean(q.value)
 const found=Object.entries(desk43.copies48||{}).filter(([i,v])=>v.length&&(!query||clean([data[i][1],data[i][2],...v].join(' ')).includes(query)))
 target.innerHTML=found.length?'<details class="sheet" '+(query?'open':'')+'><summary>نسخه‌های نگه‌داشته‌شده · '+num(found.reduce((s,[,v])=>s+v.length,0))+'</summary><div class="flow">'+found.map(([i,v])=>'<button class="chip" data-action="note43" data-i="'+i+'">'+esc(data[i][1])+' · '+num(v.length)+'</button>').join('')+'</div></details>':''
 if(query&&found.length&&!$('matches45').querySelector('.sheet'))$('matches45').textContent=''
}
function finish49(){
 if(page==='saved'&&$('notes45')){
  $('notes45').addEventListener('input',refreshNotes49);refreshNotes49()
 }
 if(page==='settings'&&$('exportData')){
  const n=Object.values(desk43.copies48||{}).flat().length
  if(n)$('exportData').parentElement.insertAdjacentHTML('beforebegin','<p>'+num(n)+' نسخهٔ نگه‌داشته‌شده نیز همراه یادداشت‌ها ذخیره می‌شود.</p>')
 }
 if(page==='compare'&&$('different45')){
  const bar=main.querySelector('.compare46'),picks=main.querySelector('.picks')
  const opt=document.createElement('details');opt.className='options49'
  opt.innerHTML='<summary>تنظیم مقایسه و انتخاب سریع</summary><div class="flow"></div>'
  opt.lastChild.append(...picks.querySelectorAll('a.chip'))
  picks.after(opt);opt.append(bar)
  if(!matchMedia('(max-width:740px)').matches)opt.open=true
  bar.addEventListener('click',()=>{opt.firstChild.textContent='تنظیم مقایسه · '+bar.querySelector('[aria-pressed=true]').textContent})
 }
 if(page!=='item'||protect())return
 const i=+atlasRoute.hash.split('/')[1],pad=main.querySelector('.card .pad')
 if(!pad)return
 if(region49[i]){
  const [chart,title,note]=region49[i]
  pad.insertAdjacentHTML('beforeend','<div class="context48"><b>'+title+'</b><p>'+note+'</p><a class="link" href="#atlas/'+chart+',-1">نقشهٔ '+charts[chart].title+' ←</a></div>')
 }
 if(!bios[i])return
 if(namesakes49[i]!==undefined){
  const other=namesakes49[i]
  pad.insertAdjacentHTML('afterend','<aside class="same49">هم‌نام دیگر · <a href="#item/'+other+'">'+data[other][1]+' · '+twins46[other]+' ←</a></aside>')
 }
 const tag=pad.querySelector('.tag'),quick=pad.querySelector('.open48'),en=pad.querySelector('small')
 if(quick&&en)en.after(quick)
 if(tag){
  tag.classList.add('works49')
  tag.innerHTML=data[i][3].split('،').map(x=>{
   const work=x.trim(),pos=works.indexOf(work)
   if(pos<0)return '<span>'+esc(work)+'</span>'
   return '<button type="button" class="chip" data-work="'+pos+'">'+esc(work)+'</button>'
  }).join('')
  for(const b of tag.querySelectorAll('button'))b.onclick=()=>{
   const work=+b.dataset.work
   const gallery=main.querySelector('.gallery47'),name=work===0?'سریال':'فیلم‌ها'
   const pick=[...gallery?.querySelectorAll('.flow button.chip')||[]].find(x=>x.textContent===name)
   if(pick&&roles43(i).some(r=>group43(r[1])===work&&r[2])){
    const fold=gallery.closest('.part45')?.querySelector('.fold47')
    if(fold?.getAttribute('aria-expanded')==='false')fold.click()
    gallery.open=true;pick.click()
    const row=roles43(i).find(r=>group43(r[1])===work&&r[2])
    const photo=gallery.querySelector('[data-pic="'+row[2]+'"]')
    if(photo){photo.focus({preventScroll:true});photo.scrollIntoView({block:'center'})}
   }else main.querySelectorAll('.tabs45 button')[work===0?2:3]?.click()
  }
 }
}
