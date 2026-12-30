'use strict'
function personKey412(name){
 const key=Object.keys(actors43).find(k=>clean(actors43[k][1])===clean(name))
 return key?'actors/'+key:'artists/'+talents412.findIndex(t=>t[0]===name)
}
function personLink412(name,cls='link'){
 const a=talents412.find(t=>t[0]===name)
 return a?a411(personKey412(name),a[1],cls):'<bdi>'+esc(name)+'</bdi>'
}
function titles412(j){const f=films411[j];return f.title+' · '+(f.year?asFa(f.year):'در توسعه')+' · '+f.kind}
function credits412(name){
 return films411.flatMap((f,j)=>Object.entries(f.cast).filter(([n,v])=>v===name).map(([n])=>[j,+n]))
}
function talent412(sub){
 const a=talents412[sub]
 if(!Array.isArray(a)||!/^\d+$/.test(sub||''))return cinema411('')
 const [en,fa,nat,img,url,credit]=a
 document.title=fa+' | سینما'
 main.innerHTML='<div class="center">'+a411('actors','هنرمندان','link')+'<section class="sheet actor43">'+(img?'<div><img class="head43" alt="'+esc(fa)+'" src="cinema/'+img+'.webp">'+ext(credit,'منبع عکس و مجوز')+'</div>':'')+'<div><h1>'+esc(fa)+'</h1><bdi>'+esc(en)+'</bdi><p>'+esc(nat)+'</p>'+ext(url,'منبع')+'</div></section><h2>نقش‌ها در سرزمین میانه</h2>'+credits412(en).map(([j,i])=>'<section class="sheet">'+a411('cinema/'+films411[j].key,titles412(j),'link')+'<p>'+type412(j,i)+' · '+linkId(i)+'</p>'+(!img?imageOfRole412(j,i):'')+ext(films411[j].src,'مرجع اثر')+'</section>').join('')+'</div>'
}
function type412(j,i){return j===14?'راوی':j===7&&i===30?'صدای راوی':films411[j].kind==='پویانمایی'?'صداپیشه':j>=16?'نقش اعلام‌شده':'بازیگر'}
function otherRoles412(i){
 return films411.flatMap((f,j)=>f.cast[i]?['<div>'+a411('cinema/'+f.key,titles412(j),'link')+'<br>'+type412(j,i)+' · '+personLink412(f.cast[i])+imageOfRole412(j,i)+ext(f.src,'منبع نقش')+'</div>']:[]).join('')
}
function artists412(){
 const input=$('actorQuery')
 if(!input)return
 const work=$('actorWork'),panel=document.createElement('section')
 panel.className='block411';panel.id='other412'
 $('actorResults').before(panel)
 function draw(){
  const q=clean(input.value)
  const links=talents412.filter(([en,fa])=>!work.value&&personKey412(en).startsWith('artists/')&&(!q||clean(fa+' '+en).includes(q)||credits412(en).some(([j,i])=>clean(titles412(j)+data[i][1]+data[i][2]).includes(q))))
  const at=panel.firstChild?.open||!!q
  const n=$('actorResults').querySelectorAll('a[href^="#actors/"]').length
  $('actorCount').textContent=num(n+links.length)+' هنرمند'
  panel.innerHTML=links.length?'<details class="sheet" '+(at?'open':'')+'><summary>دیگر بازیگران و صداپیشگان · '+num(links.length)+'</summary><div class="flow">'+links.map(([en])=>personLink412(en,'chip')).join('')+'</div></details>':''
 }
 input.addEventListener('input',draw);work.addEventListener('change',draw);draw()
}
function findSeason412(q){
 const m=q.match(/^(?:حلقههایقدرت)?(?:فصل|season|s)0?([1234]|یکم|اول|دوم|سوم|چهارم)$/)
 return m?({یکم:1,اول:1,دوم:2,سوم:3,چهارم:4}[m[1]]||+m[1]):0
}
function matchFilm412(f,q){
 const j=films411.indexOf(f)
 if(q==="گاندالف")q="گندالف"
 if(!q)return true
 if(q==='peterjackson'||q==='پیترجکسون')return j<6
 if(j<7&&ids43.some(i=>[data[i][1],data[i][2]].some(t=>clean(t)===q)&&cinemaRoles411(i,j).length))return true
 const list=[f.title,f.en,f.creator,f.book,f.year,...Object.values(f.meta),...Object.values(f.cast),...(j===3?['سفر غیرمنتظره']:[])]
 for(const [id,name] of Object.entries(f.cast)){
  const p=talents412.find(t=>t[0]===name)
  list.push(data[id][1],data[id][2],p?.[1]||'')
 }
 return list.some(x=>clean(x).includes(q))
}
function suggest412(q){
 if(!q)return []
 const season=findSeason412(q)
 const films=films411.flatMap((f,j)=>matchFilm412(f,q)?[a411('cinema/'+f.key,'سینما · '+titles412(j))]:[])
 const tours=tours411.filter(t=>clean(t.name).includes(q)).map(t=>a411('journeys/'+t.id,'مسیر · '+t.name))
 const artists=talents412.flatMap(([en,fa])=>personKey412(en).startsWith('artists/')&&[en,fa].some(x=>clean(x).includes(q))?[a411(personKey412(en),'هنرمند · '+fa)]:[])
 return [...(season?[a411('cinema/s'+season,'حلقه‌های قدرت · فصل '+num(season))]:[]),...tours,...artists,...films]
}
function control412(i){
 if(i!==6)return controls411(filmId411(i),i>=16)
 const count=episodes47.filter((e,j)=>shelf411['episode-'+(j+1)]===3).length
 const n=episodes47.findIndex((e,j)=>shelf411['episode-'+(j+1)]!==3)
 return '<p>'+num(count)+' از ۲۴ قسمت دیده شده</p><div class="flow"><button class="chip" data-key411="film-rings" value="1" aria-pressed="'+(shelf411['film-rings']===1)+'">'+(shelf411['film-rings']===1?'حذف از فهرست تماشا':'می‌خواهم ببینم')+'</button>'+(n>=0?a411('cinema/ep'+(n+1),'اولین قسمت دیده‌نشده ←','pill'):'')+'<button class="chip" data-key411="all" value="'+(count===24?0:3)+'">'+(count===24?'پاک‌کردن تماشای همه':'همه را دیده‌ام')+'</button></div>'
}
const season4url412='https://www.aboutamazon.com/news/entertainment/lord-of-the-rings-rings-of-power-season-4-prime-video'
function coming412(){return '<section class="sheet"><h2>حلقه‌های قدرت · فصل چهارم</h2><p>در پیش‌تولید · اعلام در ۲۴ نوامبر ۲۰۲۶</p><p>بازگشت مجموعه برای فصل چهارم تأیید شده است. زمان پخش و فهرست قطعی قسمت‌ها در این نسخه در دسترس نیست. این فصل در پیشرفت ۲۴ قسمت منتشرشده محاسبه نمی‌شود.</p>'+ext(season4url412,'اطلاعیهٔ رسمی پرایم ویدئو')+'</section>'}
function season412(n){
 document.title='حلقه‌های قدرت · فصل '+num(n)
 main.innerHTML='<div class="center">'+a411('cinema/rings','حلقه‌های قدرت','link')+(n===4?coming412():'<h1>'+document.title+'</h1>'+hidden('<p>'+esc(stories[n-1][2])+'</p>')+'<div class="grid411">'+episodes47.filter(e=>e.s===n-1).map(e=>epCard411(e,e.s*8+e.j+1)).join('')+'</div>')+flow411([1,2,3,4].filter(k=>k!==n).map(k=>a411('cinema/s'+k,'فصل '+num(k))).join(''))+'</div>'
}

const roleArt412={330:1,1030:2,891:3,333:6,332:7,331:8}
function figure412([key,title,url]){
 return '<figure><a href="cinema/'+key+'.webp" target="_blank" rel="noopener"><img src="cinema/'+key+'.webp" alt="'+esc(title)+'" loading="lazy"></a><figcaption>'+esc(title)+ext(url,'منبع تصویر')+'</figcaption></figure>'
}
function showcase412(j){
 const a=stills412[j]||[]
 const official=j===7?ext('https://www.youtube.com/playlist?list=PLizFMbnOjAaVLysHSkuaQV2yjs6h0qOw5','پیش‌نمایش‌ها · کانال رسمی برادران وارنر ژاپن'):''
 return official+(a.length?hidden('<details class="sheet"><summary>گالری اثر و عوامل · '+num(a.length)+'</summary><div class="gallery412">'+a.map(figure412).join('')+'</div></details>'):'')
}
function imageOfRole412(j,i){
 if(j===7&&roleArt412[i])return '<div class="gallery412">'+figure412(stills412[7][roleArt412[i]])+'</div>'
 if((j===12&&[2,10].includes(+i))||(j===13&&[10,24].includes(+i))||(j===15&&+i===352))return '<div class="gallery412">'+figure412(stills412[j][0])+'</div>'
 const t=talents412.find(x=>x[0]===films411[j].cast[i])
 return t?.[3]?'<div class="gallery412">'+figure412([t[3],'عکس هنرمند · '+t[1],t[5]])+'</div>':''
}
