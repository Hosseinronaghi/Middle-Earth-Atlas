// Runs before the deferred collections. Do not read saved notes or display spoilers here.
(function(){
 const get=id=>document.getElementById(id)
 const openHome=!location.hash||/^#home$/.test(location.hash)
 if(openHome){
  const field=get('q'),box=get('instant')
  get('quickStart420').hidden=false
  window.quick420={input:field}
  get('main').classList.add('front45')
  const rows=__NAMES__
  const clean=s=>s.toLowerCase().replace(/ك/g,'ک').replace(/[ىي]/g,'ی').replace(/[\s‌ـً-ِ؟?]/g,'')
  field.oninput=()=>{
   box.textContent=''
   const q=clean(field.value).replace(/(کیست|کهبود|کجاست|کیه)$/,'')
   if(!q)return
   const hits=[]
   rows.forEach(([id,name,en])=>{
    const f=clean(name),e=clean(en)
    if(f.includes(q)||e.includes(q))hits.push([f===q||e===q?0:f.startsWith(q)||e.startsWith(q)?1:2,id,name])
   })
   hits.sort((a,b)=>a[0]-b[0]).slice(0,5).forEach(([,id,name])=>{
    const a=document.createElement('a');a.textContent=name;a.href='#item/'+id;a.className='hit419';box.appendChild(a)
   })
  }
  get('start').onsubmit=e=>{e.preventDefault();location.hash='search/'+encodeURIComponent(field.value.trim())}
 }
 window.addEventListener('error',e=>{
  if(e.target.tagName!=='SCRIPT'||!e.target.defer||get('retry420'))return
  const b=document.createElement('button');b.id='retry420';b.className='pill';b.textContent='بارگذاری کامل نشد. تلاش دوباره';b.onclick=()=>location.reload();get('main').prepend(b)
 },true)
})()
