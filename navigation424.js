'use strict'
// Existing bookmarks, indexes and reader state use immutable internal keys.
milestones.push(['۴.۲۴.۰','نقشهٔ راه دوران','معرفی پنج دوره، منوی موضوعی و آدرس‌های مستقل','time'])
const eras424=__ERAS__
const public424=__KEYS__
const routes424=(()=>{
 const keys=Object.keys(public424)
 const paths=new Map(),inverse=new Map()
 const slugs=eras424.map(e=>e[0]).concat(['adaptations','other'])
 for(const key of keys){
  const [section,sub]=key.split('/')
  const path=key==='home'?'':section==='time'?'timeline/'+(sub?slugs[sub]+'/':''):
    section==='ethics'?key.replace('ethics','personality')+'/':key+'/'
  paths.set(key,path);inverse.set(path,key)
 }
 const ini=()=>{
  const base=document.querySelector('base')
  const root=new URL(base.href)
  const web=/^https?:$/.test(location.protocol)&&!navigator.userAgent.includes('AtlasLocal/')
  function known(k){
   return paths.has(k)||(/^item\/(0|[1-9]\d*)$/.test(k)&&!!data[+k.slice(5)])
  }
  function split(key){
   // The old names are still present in saved bookmarks and shared links.
   if(key==='stories/lives')key='people/full'
   if(/^stories\/l\d+$/.test(key)&&tales413[key.slice(8)])key='item/'+key.slice(9)+'/life'
   if(key==='stories/cosmos')key='cosmos'
   if(/^stories\/w\d+$/.test(key)&&paths.has('cosmos/'+key.slice(8)))key='cosmos/'+key.slice(8)
   if(known(key))return [key,'']
   const [part,id,...tail]=key.split('/')
   if(part==='item'&&known(part+'/'+id))return [part+'/'+id,tail.join('/')]
   if(paths.has(part)&&part!=='home')return [part,key.slice(part.length+1)]
   return ['home','']
  }
  function path(key){
   return paths.get(key)??('entry/'+key.slice(5)+'/')
  }
  function url(key,carry=false){
   const [main,view]=split(key)
   const u=new URL(path(main),root)
   if(carry)u.search=location.search
   u.searchParams.delete('view')
   if(view)u.searchParams.set('view',view)
   return u
  }
  function read(){
   if(location.hash)return location.hash
   if(!web)return base.dataset.atlasPage==='home'?'':'#'+base.dataset.atlasPage
   const dest=location.pathname.slice(root.pathname.length).replace(/index\.html$/,'')
   const key=inverse.get(dest)||(/^entry\/\d+\/$/.test(dest)?'item/'+dest.split('/')[1]:'home')
   const view=new URL(location.href).searchParams.get('view')
   return '#'+key+(view&&key!=='home'?'/'+view:'')
  }
  function align(){
   if(!web)return
   const key=read().slice(1)
   const next=url(key,true)
   if(location.href!==next.href)history.replaceState(history.state,'',next.href)
   const canonical=new URL(path(split(key)[0]),'https://durin.ir/').href
   document.querySelector('link[rel=canonical]').href=canonical
   document.querySelector('meta[property="og:url"]').content=canonical
   const robots=document.querySelector('meta[name=robots]')||document.createElement('meta')
   robots.name='robots'
   robots.content=/^(search|settings|saved|compare)(\/|$)/.test(key)||next.searchParams.has('view')?'noindex,follow':'index,follow'
   if(!robots.isConnected)document.head.append(robots)
  }
  const link=a=>a?.hash||a?.dataset?.route424||''
  function fix(a){
   const hash=a.getAttribute('href')
   if(!hash?.startsWith('#')||(!known(hash.slice(1).split('/')[0])&&!hash.startsWith('#item/')))return
   a.dataset.route424=hash
   a.href=url(hash.slice(1)).href
  }
  function scan(node){
   if(node.nodeType!==1)return
   if(node.matches('a[href^="#"]'))fix(node)
   node.querySelectorAll('a[href^="#"]').forEach(fix)
  }
  function start(){
   if(!web)return
   scan(document.body)
   new MutationObserver(changes=>{
    for(const c of changes){
     if(c.type==='attributes'){if(c.target.matches('a[href^="#"]'))fix(c.target)}
     else for(const n of c.addedNodes)if(n.isConnected)scan(n)
    }
   }).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['href']})
   document.addEventListener('click',e=>{
    if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
    const a=e.target.closest('a[data-route424]')
    if(!a||a.target||a.hasAttribute('download'))return
    e.preventDefault()
    if(a.href===location.href)return
    const oldURL=location.href
    history.pushState({inside:true},'',a.href)
    window.dispatchEvent(new HashChangeEvent('hashchange',{oldURL,newURL:location.href}))
   })
   // Native fragment navigation also fires popstate. Handle it only once.
   window.addEventListener('popstate',()=>{
    if(!location.hash)window.dispatchEvent(new HashChangeEvent('hashchange'))
   })
  }
  return {get hash(){return read()},set hash(key){location.hash=key},align,start,link}
 }
 return ini
})()
let atlasRoute
function eraIntro424(index){
 const era=eras424[index]
 if(!era)return
 const picks=main.querySelector('.picks')
 if(!picks)return
 const box=node418('section','','intro424')
 box.setAttribute('aria-labelledby','era424')
 box.innerHTML='<h2 id="era424">'+era[1]+'</h2><p>'+era[2]+'</p>'
 picks.after(box)
 picks.querySelector('.active')?.setAttribute('aria-current','page')
 main.querySelector('h1').textContent=timeNames44[index]
}
function meta424(key,title,desc){
 const [section,sub]=key.split('/')
 if(sub!==undefined&&Object.hasOwn(public424,key))return public424[key]
 if(section==='time'&&!sub)return public424.time
 return [title,desc]
}
function closeWide424(except){
 for(const b of $('nav').querySelectorAll('.wide424>button[aria-expanded=true]')){
  if(b===except)continue
  $(b.getAttribute('aria-controls')).hidden=true
  b.setAttribute('aria-expanded','false')
 }
}
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape'||innerWidth<1120)return
 const b=$('nav').querySelector('.wide424>button[aria-expanded=true]')
 if(b){closeWide424();b.focus()}
})
document.addEventListener('pointerdown',e=>{
 if(innerWidth>=1120&&!e.target.closest('.wide424'))closeWide424()
})
document.addEventListener('focusin',e=>{
 if(innerWidth>=1120&&!e.target.closest('.wide424'))closeWide424()
})
