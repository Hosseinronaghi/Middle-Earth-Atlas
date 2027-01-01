(function(){
 const get=id=>document.getElementById(id)
 const home=document.querySelector('base').dataset.atlasPage==='home'&&(!location.hash||location.hash==='#home')&&!!get('quickStart420')
 const local=location.protocol==='file:'||navigator.userAgent.includes('AtlasLocal/')
 if(local)for(const a of document.querySelectorAll('a[data-route424]'))a.setAttribute('href',a.dataset.route424)
 let worker
 const fail=()=>{
  if(get('retry420'))return
  const b=document.createElement('button');b.id='retry420';b.className='pill';b.textContent='بارگذاری کامل نشد. تلاش دوباره';b.onclick=()=>location.reload();get('main').prepend(b)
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
 window.addEventListener('error',e=>{if(e.target.tagName==='SCRIPT'&&e.target.defer)fail()},true)
 if(local){
  const list=Object.values(window.modules420)
  document.write(list.map(f=>'<script defer src="'+f+'"><\/script>').join(''))
  return
 }
 if(!home)return
 const tools=document.querySelector('header .tools')
 for(const [id,icon,label]of [['menu','☰','فهرست'],['find','⌕','جست‌وجو'],['saved','☆','نشان‌ها'],['mode','☾','رنگ صفحه']]){
  get(id).textContent=icon;get(id).setAttribute('aria-label',label)
 }
 const press=e=>{
  const id=(e.target.closest('button')||{}).id
  if(!window.quick420||!['menu','mode'].includes(id))return
  window.quick420.pressed=id
 }
 tools.addEventListener('click',press)
})()
