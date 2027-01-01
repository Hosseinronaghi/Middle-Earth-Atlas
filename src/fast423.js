'use strict'
const rows=__NAMES__
const norm=s=>s.normalize('NFKD').toLowerCase().replace(/ك/g,'ک').replace(/[ىي]/g,'ی').replace(/[\s‌ـً-ِ؟?\u0300-\u036f]/g,'')
const terms=rows.map(([id,n,en])=>[id,n,norm(n),norm(en)])
onmessage=({data})=>{
 const q=norm(data).replace(/(کیست|کهبود|کجاست|کیه|چیست)$/,'')
 const results=[]
 if(q)for(const [id,n,a,b] of terms){
  if(a.includes(q)||b.includes(q))results.push([a===q||b===q?0:a.startsWith(q)||b.startsWith(q)?1:2,id,n])
 }
 postMessage([data,results.sort((a,b)=>a[0]-b[0]).slice(0,5)])
}
