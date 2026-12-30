'use strict'
const movieKey411=w=>films411[Math.min(w,6)].key
const movieOrder411=[6,7,3,4,5,16,0,1,2,17,14,8,9,10,12,13,15,11]
const storyFilm411=[6,6,6,3,4,5,16,0,1,2]
const want411=['بدون نشان','می‌خواهم ببینم','در حال تماشا','دیده‌ام']
const filmId411=i=>'film-'+films411[i].key
const storyStatus411=id=>id<3?(Array.from({length:8},(_,j)=>shelf411['episode-'+(id*8+j+1)]||0)):null
function status411(id){
 const s=storyStatus411(id)
 return s?s.every(x=>x===3)?3:s.some(x=>x>=2)?2:s.includes(1)?1:0:shelf411[filmId411(storyFilm411[id])]||0
}
function migrate411(){migrate412()}
function controls411(key,soon=false){
 const v=shelf411[key]||0
 return '<div class="flow watching411" role="group" aria-label="وضعیت تماشا">'+want411.map((name,k)=>k&&(!soon||k===1)?'<button class="chip" aria-pressed="'+(k===v)+'" data-key411="'+key+'" value="'+k+'">'+name+(v===k?' ✓':'')+'</button>':'').join('')+'</div>'
}
const cinemaRoles411=(i,key)=>roles43(i).filter(([a,w])=>[...w].some(n=>Math.min(+n,6)===key))
function filmLinks411(i,actor){
 return films411.map((f,j)=>((actor?ids43.some(n=>cinemaRoles411(n,j).some(r=>r[0]===actor)):(f.cast[i]||cinemaRoles411(i,j).length))?a411('cinema/'+f.key,f.title+' · '+(f.year?asFa(f.year):'آینده')):'')).join('')
}
function workMatch411(f,q){return matchFilm412(f,q)}
const poster411=i=>i>=16?'img/'+(i===16?'face13':'face10')+'.webp':'cinema/'+(i===6?'s16':'p'+i)+'.webp'
function movieCard411(i){
 const f=films411[i],v=i===6?statusSeries412():shelf411[filmId411(i)]
 return '<a class="card411 film411" href="#cinema/'+f.key+'"><img alt="" loading="lazy" src="'+poster411(i)+'"><div><small>'+f.kind+' · '+(f.year?asFa(f.year):'در توسعه')+'</small><h3>'+esc(f.title)+'</h3><span>'+esc(f.creator)+'</span><small>'+(v?want411[v]:i===6?'۳ فصل · ۲۴ قسمت':textFilm411(f.meta['مدت']||'زمان نامشخص'))+'</small></div></a>'
}
function epCard411(e,n){
 const v=shelf411['episode-'+n]
 return '<a class="card411" href="#cinema/ep'+n+'"><img loading="lazy" alt="" src="' + (protect()?'cinema/p6.webp':'cinema/e'+(n-1)+'.webp')+'"><div><small>'+works43[6+e.s]+' · قسمت '+num(e.j+1)+'</small><h3>'+(protect()?'حلقه‌های قدرت':esc(e.title))+'</h3><span>'+num(credits411[n-1][1])+' دقیقه</span><small>'+(v?want411[v]:'')+'</small></div></a>'
}
const textFilm411=v=>asFa(esc(String(v)).replace(/minutes|min\b/g,'دقیقه').replace(/sec\b/g,'ثانیه').replace('episodes','قسمت').replace(/English/g,'انگلیسی').replace(/United States/g,'آمریکا').replace(/United Kingdom/g,'بریتانیا').replace(/New Zealand/g,'نیوزیلند').replace('Finland','فنلاند').replace('Finnish','فنلاندی').replace('Soviet Union','اتحاد شوروی').replace('Russian','روسی').replace('present','ادامه دارد'))
const facts411=o=>'<dl class="facts411">'+Object.entries(o).map(([k,v])=>'<div><dt>'+k+'</dt><dd dir="auto">'+textFilm411(v)+'</dd></div>').join('')+'</dl>'
function episodeDetail411(n){
 const e=episodes47[n-1],[date,minutes,dir,writer,url,still]=credits411[n-1]
 document.title='حلقه‌های قدرت · '+works43[6+e.s]+' · قسمت '+num(e.j+1)
 return '<div class="center">'+a411('cinema/rings','حلقه‌های قدرت','link')+'<h1>'+document.title+'</h1>'+controls411('episode-'+n)+hidden('<img class="still411" alt="'+(protect()?'پوستر عمومی':'نمای قسمت')+'" src="cinema/'+(protect()?'p6':'e'+(n-1))+'.webp"><h2>'+esc(e.title)+'</h2><bdi>'+esc(e.en)+'</bdi><p>'+esc(e.desc)+'</p>'+facts411({'پخش':date,'مدت':num(minutes)+' دقیقه','کارگردان':dir,'نویسنده':writer})+flow411(e.ids.filter(i=>bios[i]).map(linkId).join(''),'شخصیت‌ها')+(flow411(e.ids.filter(i=>data[i][0]==='مکان').map(linkId).join(''),'مکان‌ها')||'<p class="muted">در خلاصهٔ ثبت‌شده مکان مشخصی نیامده است.</p>')+(flow411(journeyLinks411(tours411.filter(r=>r.episodes?.includes(n))),'مسیرهای قسمت')||flow411(journeyLinks411(tours411.filter(r=>r.places.some(i=>e.ids.includes(i))).slice(0,5)),'سفرهای دارای مکان مشترک با این قسمت')||a411('journeys','مرور همهٔ مسیرها'))+'<div class="frames43">'+e.frames.map(([i,w,j,k])=>frame43(i,k,linkId(i)+' · '+actorLink43(cast43[i].find(r=>r[2]===k)[0]))).join('')+'</div>'+flow411(times44.flatMap((t,k)=>t.ep49===n-1&&!(k in merged47)?[a411('time/e'+k,'گاه‌شمار قسمت')]:[]).join('')+a411('stories/'+e.s,'روایت فصل')))+flow411(ext(url,'مشخصات و تصویر · TVmaze')+ext(urls47[e.s],'راهنمای فصل')+ext(films411[6].src,'عوامل'))+flow411((n>1?a411('cinema/ep'+(n-1),'قسمت قبلی'):'')+(n<24?a411('cinema/ep'+(n+1),'قسمت بعدی ←'):''))+'</div>'
}
function seasonBlocks411(){
 return [0,1,2].map(s=>{
  const es=episodes47.filter(e=>e.s===s),count=storyStatus411(s).filter(x=>x===3).length
  return '<details class="sheet season411" '+(count>0&&count<8?'open':'')+'><summary>'+works43[s+6]+' · '+asFa(years47[s])+' · '+num(count)+' از ۸ قسمت دیده شده</summary>'+a411('cinema/s'+(s+1),'پروندهٔ فصل','link')+(s<2?'<img class="seasonArt411" src="cinema/s'+(16+s)+'.webp" alt="تصویر فصل">':'')+'<div class="grid411">'+es.map(e=>epCard411(e,s*8+e.j+1)).join('')+'</div></details>'
 }).join('')
}
function movieDetail411(i){
 const f=films411[i],next=movieOrder411[movieOrder411.indexOf(i)+1],sid=storyFilm411.indexOf(i)
 const codes=['tt0120737','tt0167261','tt0167260','tt0903624','tt1170358','tt2310332','tt7631058','tt14824600']
 const rs=ids43.flatMap(n=>cinemaRoles411(n,i).map(([a,w,k,cap])=>[n,a,w,k,cap]))
 const journeys=tours411.filter(r=>[...r.films].some(w=>Math.min(+w,6)===i)||r.otherFilms?.includes(i))
 const links=storyFilm411.flatMap((m,k)=>m===i?[a411('stories/'+k,k<3?works43[k+6]:'داستان اثر')]:[]).join('')
 const names=[...new Set(rs.map(([n,a])=>linkId(n)+' · '+(actorLink43(a)||'نام ثبت نشده'))),...Object.entries(f.cast).map(([n,a])=>linkId(+n)+' · '+type412(i,+n)+' · '+personLink412(a)+ext(f.src,'منبع نقش'))]
 document.title=f.title+' | سینما'
 const source=(i===6?ext('https://en.wikipedia.org/wiki/The_Lord_of_the_Rings:_The_Rings_of_Power_season_1','تصویر فصل اول')+ext('https://en.wikipedia.org/wiki/The_Lord_of_the_Rings:_The_Rings_of_Power_season_2','تصویر فصل دوم'):'')+ext(f.src,'منبع مشخصات')+(f.art?ext(f.art,'منبع تصویر'):'')+(codes[i]?ext('https://www.imdb.com/title/'+codes[i]+'/videogallery/','گالری ویدئوهای IMDb'):'')+(f.meta['بودجه / فروش جهانی تقریبی']?ext('https://www.the-numbers.com/movies/franchise/Peter-Jacksons-Lord-of-the-Rings','فروش · The Numbers'):'')+(i===6?ext('https://www.primevideo.com/detail/0TUVXIO58IUNEPNBF8363Z7YGL','Prime Video'):'')+(i===16?stories[6][5].map(([t,u])=>ext(u,t)).join(''):'')
 return '<div class="center">'+a411('cinema','سینما','link')+'<div class="poster411"><img src="'+poster411(i)+'" alt="'+(i>=16?'تصویرسازی اطلس':'تصویر معرفی اثر')+'"><div><small>'+f.kind+' · '+(f.year?asFa(f.year):'زمان نامشخص')+'</small><h1>'+esc(f.title)+'</h1><bdi>'+esc(f.en)+'</bdi><p>'+esc(f.creator)+'</p></div></div>'+(i>=16?'<small>تصویرسازی اطلس · اطلاعات اولیه و قابل تغییر</small>':'')+control412(i)+(i===6?seasonBlocks411()+flow411(a411('cinema/s4','فصل چهارم · در پیش‌تولید')):'')+showcase412(i)+flow411(links+a411('books','همراه کتاب‌ها'))+hidden((sid>=0&&i!==6?'<p>'+esc(stories[sid][2])+'</p>':'')+'<section class="sheet"><h2>'+esc(f.book)+'</h2><p>'+esc(f.diff)+'</p></section>')+'<h2>شناسنامهٔ اثر</h2>'+facts411(f.meta)+hidden((names.length?'<h2>نقش‌ها و '+(f.kind==='پویانمایی'?'صداپیشگان':'بازیگران')+'</h2><div class="names411">'+names.map(n=>'<div>'+n+'</div>').join('')+'</div>':'')+flow411(journeyLinks411(journeys),'مسیرهای مرتبط')+(rs.some(r=>r[3])?'<details class="sheet"><summary>گالری نقش‌ها</summary><div class="frames43">'+rs.filter(r=>r[3]&&(exact43[r[3]]===undefined||Math.min(6,exact43[r[3]])===i)).map(([n,a,w,k])=>frame43(n,k,linkId(n)+' · '+roleLabel43(cast43[n].find(r=>r[2]===k)))).join('')+'</div></details>':''))+flow411(source,'منابع و ویدئوها')+'<p class="muted">بازبینی ۳۰ دسامبر ۲۰۲۶ · فقط تاریخ‌ها و عوامل ثبت‌شده نمایش داده می‌شوند. منابع بیرونی به اینترنت نیاز دارند.</p>'+flow411(next!=null&&movieOrder411.indexOf(i)<9?a411('cinema/'+films411[next].key,'بعدی در ترتیب داستانی · '+films411[next].title):'')+'</div>'
}
function cinema411(sub){
 if(/^s[1-4]$/.test(sub||''))return season412(+sub[1])
 const i=films411.findIndex(f=>f.key===sub),ep=/^ep([1-9]|1\d|2[0-4])$/.exec(sub)
 if(i>=0||ep){
  if(ep)save411('recent-1',+ep[1]);else if(i!==6)save411('recent-2',i)
  main.innerHTML=i>=0?movieDetail411(i):episodeDetail411(+ep[1])
  main.querySelector('.center h1')?.insertAdjacentHTML('afterend',ep?lens414(+ep[1]-1,true):lens414(i))
  for(const b of main.querySelectorAll('[data-key411]'))b.onclick=()=>{
   const k=b.dataset.key411
   mark412(k,!+b.value||shelf411[k]===+b.value?null:+b.value,()=>{const y=scrollY;cinema411(sub);window.scrollTo(0,y)})
  }
  return
 }
 list411('سینما','اثر، قسمت، بازیگر یا کارگردان',[
  ['kind411','همهٔ آثار',[...new Set(films411.map(f=>f.kind)),'قسمت'].map(k=>[k,k])],
  ['sort411','ترتیب پیشنهادی',[['year','سال انتشار'],['new','جدیدترین']]],
  ['seen411','وضعیت تماشا',want411.map((k,i)=>[i,k])]
 ],(q,kind,sort,status)=>{
  const code=episodeCode410(q),season=findSeason412(q)
  const items=movieOrder411.filter(i=>{
   const f=films411[i]
   return !season&&!code&&(!kind||kind===f.kind)&&(!status||+status===(i===6?statusSeries412():shelf411[filmId411(i)]||0)||status==='1'&&shelf411[filmId411(i)]===1)&&(workMatch411(f,q)||Object.keys(f.cast).some(n=>clean(data[n][1]).includes(q))||ids43.some(n=>cinemaRoles411(n,i).some(([a])=>clean([data[n][1],data[n][2],...((actors43[a]||[]).slice(0,2))].join(' ')).includes(q))))
  })
  if(sort)items.sort((a,b)=>sort==='year'?(films411[a].year||9999)-(films411[b].year||9999):films411[b].year-films411[a].year)
  const eps=kind==='قسمت'||(!kind&&(q||status))?episodes47.flatMap((e,j)=>(!status||+status===(shelf411['episode-'+(j+1)]||0))&&(!q||season===e.s+1||code===j+1||!protect()&&clean(e.title+' '+e.en+' '+credits411[j][2]+' '+credits411[j][3]).includes(q))?[epCard411(e,j+1)]:[]):[]
  return season===4&&!status? [a411('cinema/s4','فصل چهارم · در پیش‌تولید')]:[...items.map(movieCard411),...eps]
 })
}
