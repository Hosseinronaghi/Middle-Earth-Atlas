(function(){
 const get=id=>document.getElementById(id)
 const home=!location.hash||location.hash==='#home'
 const local=location.protocol==='file:'||navigator.userAgent.includes('AtlasLocal/')
 const files=__BUNDLES__
 let busy=false,worker
 const fail=()=>{
  if(get('retry420'))return
  const b=document.createElement('button');b.id='retry420';b.className='pill';b.textContent='بارگذاری کامل نشد. تلاش دوباره';b.onclick=()=>location.reload();get('main').prepend(b)
 }
 const start=()=>{
  if(busy)return
  busy=true
  for(const src of files){
   const el=document.createElement('script')
   el.async=false;el.src=src;el.onerror=fail
   document.head.append(el)
  }
 }
 if(home){
  const field=get('q'),box=get('instant')
  get('quickStart420').hidden=false
  window.quick420={input:field,stop:()=>worker&&worker.terminate()}
  get('main').classList.add('front45')
  field.oninput=()=>{
   box.textContent=''
   if(local||!field.value.trim())return
   if(!worker)try{
    worker=new Worker('__WORKER__')
    worker.onmessage=({data:[q,results]})=>{
     if(!field.isConnected||q!==field.value)return
     box.textContent=''
     for(const [,id,name]of results){
      const a=document.createElement('a');a.textContent=name;a.href=Number.isInteger(id)?'#item/'+id:'#'+id;a.className='hit419';box.appendChild(a)
     }
    }
   }catch(err){return}
   worker.postMessage(field.value)
  }
  get('start').onsubmit=e=>{e.preventDefault();location.hash='search/'+encodeURIComponent(field.value.trim())}
 }
 if(local||!home){
  window.addEventListener('error',e=>{if(e.target.tagName==='SCRIPT'&&e.target.defer)fail()},true)
  const list=local?Object.values(window.modules420).concat(files):files
  document.write(list.map(f=>'<script defer src="'+f+'"><\/script>').join(''))
  return
 }
 const tools=document.querySelector('header .tools')
 for(const [id,icon,label]of [['menu','☰','فهرست'],['find','⌕','جست‌وجو'],['saved','☆','نشان‌ها'],['mode','☾','رنگ صفحه']]){
  get(id).textContent=icon;get(id).setAttribute('aria-label',label)
 }
 const press=e=>{
  const id=(e.target.closest('button')||{}).id
  if(!window.quick420||!['menu','mode'].includes(id))return
  window.quick420.pressed=id;start()
 }
 tools.addEventListener('click',press)
 window.addEventListener('hashchange',start,{once:true})
 window.addEventListener('pointerdown',start,{once:true,passive:true})
 window.addEventListener('DOMContentLoaded',()=>requestAnimationFrame(()=>{
  if(window.requestIdleCallback)requestIdleCallback(start,{timeout:350});else setTimeout(start,0)
 }),{once:true})
})()
