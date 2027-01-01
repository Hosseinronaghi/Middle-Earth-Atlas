'use strict'
const label412=['بدون نشان','می‌خواهم ببینم','در حال تماشا','دیده‌ام']
function check412(o){
 if(!o||typeof o!=='object'||Array.isArray(o))return false
 return Object.entries(o).every(([key,v])=>{
  if(!Number.isInteger(v))return false
  const m=/^(journey|best|pin|recent|episode)-(0|[1-9]\d*)$/.exec(key)
  if(m){
   const i=+m[2]
   if(m[1]==='episode')return i>=1&&i<=episodes47.length&&v>=1&&v<=3
   if(m[1]==='recent')return i===0?!!tours411[v]:i===1?v>0&&v<=episodes47.length:i===2&&!!films411[v]
   return !!tours411[i]&&(m[1]==='pin'?v===1:v>=0&&v<tours411[i].steps.length)
  }
  const j=films411.findIndex(f=>'film-'+f.key===key)
  return j!==-1&&v>=1&&v<=(j>=16?1:3)
 })
}
function update412(patch,notify=true){
 const next={...shelf411}
 for(const [k,v] of Object.entries(patch))if(v==null)delete next[k];else next[k]=v
 if(!check412(next))return false
 const old=JSON.stringify(shelf411)
 try{localStorage.setItem('atlas.shelf411',JSON.stringify(next))}
 catch{if(notify)warn412('ذخیره انجام نشد. فضای دستگاه را بررسی کنید.');return false}
 for(const k in shelf411)delete shelf411[k]
 Object.assign(shelf411,next)
 if(!sync412()){
  try{localStorage.setItem('atlas.shelf411',old)}catch{}
  for(const k in shelf411)delete shelf411[k]
  Object.assign(shelf411,JSON.parse(old))
  if(notify)warn412('ذخیره تغییرات ممکن نشد.')
  return false
 }
 return true
}
function sync412(){
 const selected=storyFilm411.map((v,j)=>j).filter(j=>j!==6&&status411(j)===3)
 try{localStorage.setItem('atlas.watched',JSON.stringify(selected))}catch{return false}
 watched.clear();selected.forEach(j=>watched.add(j));return true
}
function migrate412(){
 const patch={}
 for(const id of [...watched]){
  if(storyFilm411[id]==null||status411(id))continue
  if(id<3){for(let i=1;i<=8;i++)patch['episode-'+(id*8+i)]=3}
  else patch[filmId411(storyFilm411[id])]=id===6?1:3
 }
 for(const r of tours411)if(shelf411[r.key]!=null&&shelf411['best-'+r.id]==null)patch['best-'+r.id]=shelf411[r.key]
 update412(patch,false)
}
function warn412(msg,act){
 document.getElementById('notice412')?.remove()
 const b=document.createElement('div');b.id='notice412';b.setAttribute('role','status');b.textContent=msg
 if(act){const u=document.createElement('button');u.className='chip';u.textContent='بازگردانی';u.onclick=()=>{b.remove();act()};b.append(u)}
 const x=document.createElement('button');x.className='chip';x.textContent='بستن';x.onclick=()=>b.remove();b.append(x)
 document.body.append(b);setTimeout(()=>b.remove(),12000)
}
function mark412(key,v,refresh){
 const patch={}
 if(key.startsWith('season-')||key==='all'){
  const n=key==='all'?0:8*Number(key.split('-')[1]),count=key==='all'?24:8
  const ids=Array.from({length:count},(_,j)=>'episode-'+(n+j+1)).filter(k=>(shelf411[k]||null)!==v)
  if(!ids.length)return
  if(!confirm('وضعیت '+num(ids.length)+' قسمت به «'+label412[v||0]+'» تغییر کند؟'))return
  ids.forEach(k=>patch[k]=v)
 }else patch[key]=v
 const prev=Object.fromEntries(Object.keys(patch).map(k=>[k,shelf411[k]??null]))
 if(!update412(patch))return
 refresh()
 const hash=atlasRoute.hash
 warn412('وضعیت تماشا ذخیره شد.',()=>{if(update412(prev)&&atlasRoute.hash===hash)refresh()})
}
function statusSeries412(){
 const s=[0,1,2].map(status411)
 return s.every(x=>x===3)?3:s.some(x=>x>=2)?2:shelf411[filmId411(6)]||s.includes(1)&&1||0
}
function resume412(){
 const links=[],r=tours411[shelf411['recent-0']]
 if(r)links.push(a411(tourUrl411(r,shelf411[r.key]||0),r.name+' · ایستگاه '+num((shelf411[r.key]||0)+1)))
 const ep=shelf411['recent-1']
 let n=ep&&shelf411['episode-'+ep]!==3?ep:0
 if(!n&&ep)for(let z=1;z<=24;z++){let j=(ep+z-1)%24+1;if(shelf411['episode-'+j]!==3){n=j;break}}
 if(!n&&statusSeries412()===2)n=episodes47.findIndex((e,i)=>shelf411['episode-'+(i+1)]!==3)+1
 if(n)links.push(a411('cinema/ep'+n,'حلقه‌های قدرت · '+works43[episodes47[n-1].s+6]+' · قسمت '+num(episodes47[n-1].j+1)))
 const movie=films411[shelf411['recent-2']]
 if(movie)links.push(a411('cinema/'+movie.key,movie.title+' · '+(movie.year?asFa(movie.year):'در توسعه')))
 if(links.length)main.querySelector('.primary45')?.insertAdjacentHTML('afterend',flow411(links.join(''),'ادامه بده'))
}

