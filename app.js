'use strict'
const $=id=>document.getElementById(id), main=$('main'),box=$('box'),num=n=>n.toLocaleString('fa-IR'),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
const glyph={home:'M3 10L12 3L21 10V21H15V14H9V21H3Z',menu:'M3 6h18M3 12h18M3 18h18',
search:'M20 20l-5-5 M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0',
sun:'M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
moon:'M20 15A9 9 0 0 1 9 3a9.4 9.4 0 1 0 11 12Z',
people:'M15 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M3 21v-2a6 6 0 0 1 6-5h4a6 6 0 0 1 6 5v2M18 4q5 3 0 7m1 3q3 1 3 5',
places:'M2 19l7-13 5 9 3-5 5 9H2ZM6 12l3 1 2-2m6-7v2M15 5h4',
stories:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5Q16 3 12 6v14',
world:'M16 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M22 14a7 7 0 1 1-14 0 7 7 0 1 1 14 0',
quotes:'M3 13q0-7 7-9v3q-4 2-4 5h4v7H3ZM14 13q0-7 7-9v3q-4 2-4 5h4v7h-7Z',
archive:'M3 4H21V20H3ZM3 17l6-6 5 5 3-3 4 4M18 9a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
close:'M6 6l12 12M18 6L6 18',next:'M15 5l-7 7 7 7',prev:'M9 5l7 7-7 7'}
const ico=(i,z=21)=>'<svg width="'+z+'" height="'+z+'" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+glyph[i]+'"/></svg>'
const sections={home:['خانه'],people:['شخصیت‌ها','چهره‌ها و نسبت‌ها'],places:['مکان‌ها','نقشه و قلمروها'],stories:['داستان‌ها','ترتیب وقایع و ارتباط‌ها'],world:['دانشنامه','حلقه‌ها، اشیا و تاریخ'],quotes:['نقل‌قول‌ها','دیالوگ‌ها و ترجمه‌ها'],archive:['گالری','همهٔ تصاویر و منابع']}
for(let [k,f] of Object.entries(features)){sections[k]=f.slice(0,2);glyph[k]=f[2]}
const titles=Object.keys(sections),keys=Object.keys(photos).sort((a,b)=>(parseInt(a)||0)-(parseInt(b)||0)),works=['حلقه‌های قدرت','هابیت','ارباب حلقه‌ها','شکار گالوم']
const rel={61:['61l','61r'],62:['62r','62s'],73:['73x','73a'],74:['74x','74a'],85:['5l','6l'],88:['5r','4r','21l'],89:['1l','22l'],90:['17h','11h'],91:['14h','23l'],92:['9h','10l'],93:['2r','2h'],94:['48r','4l'],95:['11h','11l'],97:['0r','0l']}
const byId=i=>profileImages[i]||extraPhotos[i]||rel[i]||['r','h','l','x'].map(t=>i+t).filter(k=>photos[k]), name=k=>picTitle(k),titleOf=i=>stories[i][0].split(' · ').slice(0,2).join(' · ')
const focal={'0h':32,'0l':30,'1h':23,'1r':43,'2h':62,'3h':49,'4r':69,'5r':69,'7l':69,'8r':56,'9l':43,'10h':43,'11h':60,'12h':58,'13h':70,'13l':40,'14h':31,'15h':40,'17h':64,'19h':33,'20h':72,'24l':53,'25l':43,'26l':36,'28l':30,'30l':62,'33l':49,'33r':43,'35r':51,'37r':65,'38r':65,'41r':72}
const img=(k,alt='',eager=false)=>'<img style="--x:'+(focal[k]||50)+'%" '+(eager?'':'loading="lazy"')+' decoding="async" src="'+(eager?'img/':'thumb/')+k+'.webp" alt="'+esc(alt||name(k))+'">'
const ext=(url,txt)=>'<a class="link" rel="noopener noreferrer" target="_blank" href="'+esc(url)+'">'+txt+' <svg class="go45" aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M15 5 L8 12 L15 19"/></svg></a>'
const clean=s=>unify416(String(s).normalize('NFKD').replace(/[٠-٩۰-۹]/g,c=>String(c.charCodeAt(0)&15)).replace(/\s+(XII|XI|IX|VIII|VII|VI|IV|V|III|II|X|I)(?=\s|$|\()/gi,(_,n)=>String(['','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'].indexOf(n.toUpperCase()))).replace(/[\u0300-\u036f\u064B-\u065f]/g,'').replace(/ي|ى/g,'ی').replace(/ك/g,'ک').replace(/[\s‌’'ـ-]/g,'').toLowerCase().replace(/اسپیگل/g,'اسمیگل').replace(/گاندالف/g,'گندالف').replace(/سایرون|سارون/g,'ساورون'))
function theme(n){document.documentElement.dataset.theme=n;let dark=n==='dark';$('mode').innerHTML=ico(dark?'sun':'moon');$('mode').title=dark?'حالت روز':'حالت شب';$('mode').setAttribute('aria-label',$('mode').title)}
theme(document.documentElement.dataset.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'))
$('mode').onclick=()=>{let n=document.documentElement.dataset.theme==='dark'?'light':'dark';theme(n);try{localStorage.atlasTheme=n}catch{}}
$('find').innerHTML=ico('search')
let archiveList=[];let page='',group='',slides=[],at=0
const searchbar='<label class="searchbar">'+ico('search')+'<input type="search" id="q" autocomplete="off" placeholder="نام فارسی یا انگلیسی را بنویسید" aria-label="جست‌وجو"></label>'
const anchor=i=>'#item/'+i
function home(){
 main.innerHTML='<section class="hero">'+img('48r','نومه‌نور',true)+'<h1>اطلس سرزمین میانه</h1><p>از بیداری الف‌ها تا پایان سفر حلقه</p><form id="start" style="width:min(430px,100%)">'+searchbar+'</form></section><div class="journeys"><a href="#atlas/0,0,0">'+img('51l')+'<span><small>مسیر اول · از شایر تا کوه هلاکت</small><strong>سفر فرودو و سم</strong></span>'+ico('next')+'</a><a href="#atlas/0,1,0">'+img('52h')+'<span><small>مسیر دوم · از شایر تا اره‌بور</small><strong>بیلبو و دورف‌ها</strong></span>'+ico('next')+'</a><a href="#atlas/6,-1">'+ico('atlas',34)+'<span><small>'+num(charts.length)+' نقشه و '+num(trips.length)+' مسیر</small><strong>همهٔ سرزمین‌ها</strong></span>'+ico('next')+'</a></div><div class="line"><h2>کاوش در اطلس</h2></div><div class="grid paths">'+['people','actors','network','compare','tree','time','world','places','books','refs','stories','quotes','archive','saved','settings','road'].map(k=>'<a class="tile" href="#'+k+'"><span>'+ico(k,29)+'</span><div><h3>'+sections[k][0]+'</h3><small>'+sections[k][1]+'</small></div><b>'+ico('next',16)+'</b></a>').join('')+'</div><div class="line"><h2>یک شخصیت، چند چهره</h2><a href="#people/shared" class="link">همهٔ مشترک‌ها ←</a></div><div class="grid">'+[0,1,3].map(i=>'<a class="sample" href="'+anchor(i)+'">'+img(i+'r')+'<span><b>'+data[i][1]+'</b><small dir="ltr">'+data[i][2]+'</small></span>'+img(i+'l')+'</a>').join('')+'</div><div id="instant"></div>'
 document.querySelector('.journeys').insertAdjacentHTML('afterend','<a class="faceIntro" href="#archive/portraits"><div><small>نگارخانهٔ اطلس</small><strong>چهره‌های اطلس</strong><span>' + num(atlasKeys.length) + ' پرترهٔ ساخته‌شده با هوش مصنوعی ←</span></div><div class="medallions">'+[209,134,233].map(i=>img(portraitKey(i))).join('')+'</div></a>')
 document.querySelector('.faceIntro').insertAdjacentHTML('beforebegin','<a class="views42" href="#archive/views">'+img('land'+land42[1])+'<div><small>مناظر اطلس</small><strong>چشم‌اندازهای سرزمین میانه</strong><span>' + num(keys.filter(isView).length) + ' تصویرسازی با هوش مصنوعی ←</span></div></a>')
 document.querySelector('.views42').insertAdjacentHTML('beforebegin','<a class="release43" href="#actors"><div><small>نسخهٔ ۴.۱۲</small><strong>چهره‌ها و نقش‌ها</strong><span>'+num(Object.keys(actors43).length)+' بازیگر و نقش‌هایشان ←</span></div><div>'+face43("0.12")+face43("6.0")+'</div></a>'+today43())
 home44();resumeBox();$('start').onsubmit=e=>{e.preventDefault();atlasRoute.hash='search/'+encodeURIComponent($('q').value)}
 let suggest=$('instant');$('start').after(suggest)
 $('q').oninput=()=>{let q=clean($('q').value);suggest.replaceChildren();if(!q)return
 suggest.innerHTML=matches(q).slice(0,4).map(i=>'<a href="'+anchor(i)+'">'+data[i][1]+' · '+data[i][2]+(twins46[i]?' · '+twins46[i]:'')+'</a>').join('')+'<button class="link" id="more">جست‌وجو در همهٔ بخش‌ها ←</button>'
 $('more').onclick=()=>$('start').requestSubmit()}
}
function photoButtons(i,full=false){
 const a=byId(i).slice(0,3)
 return '<div class="pics '+(isFace(a[0])?'faceCover'+(full?' fullFace':''):a.length>1?'multi':'')+'">'+a.map(k=>'<button onclick="openPic(\''+k+'\','+i+')" aria-label="'+esc((i>=88&&i<=92)||i===85?name(k):(isFace(k)||isView(k))?'تصویرسازی با هوش مصنوعی':k.startsWith('v')?photos[k][0]:photos[k][3])+ ' · بزرگ‌نمایی '+esc(name(k))+'">'+img(k,'',full)+'<span>'+esc((i>=88&&i<=92)||i===85?name(k):(isFace(k)||isView(k))?'تصویرسازی با هوش مصنوعی':k.startsWith('v')?photos[k][0]:photos[k][3])+'</span></button>').join('')+'</div>'
}
function card(i,full=false){
 let [type,n,en,tags,p]=data[i]
 return '<article class="card">'+(byId(i).length?photoButtons(i,full):seal(i))+'<div class="pad">'+saveButton("i"+i)+(full?'<h1 class="entryTitle">'+n+'</h1>':'<h3><a href="'+anchor(i)+'">'+n+'</a></h3>')+'<small dir="ltr">'+en+'</small>'+(full?'':hint46(i))+hidden('<p>'+p+'</p>')+(full?'<div class="tag">'+tags.replace(/،\s*/g,'، ')+'</div>':'<a class="link" href="'+anchor(i)+'">مشاهده ←</a>')+'</div></article>'
}
const matches=q=>{
 if(!q)return data.map((x,i)=>i)
 ensureText421()
 q=clean(q);const groups=[[],[],[],[],[],[]]
 for(let i=0;i<quick.length;i++){
  const alt=names46[i]||[];if(!quick[i].includes(q)&&!alt.some(n=>n.includes(q)))continue
  const a=clean(data[i][1]),b=clean(data[i][2])
  const rank=(a===q||b===q)?0:alt.includes(q)?1:(a.startsWith(q)||b.startsWith(q))?2:alt.some(n=>n.startsWith(q))?3:(a.includes(q)||b.includes(q))?4:5
  groups[rank].push(i)
 }
 const norm=s=>s.trim().toLowerCase().replace(/[ي]/g,'ی').replace(/ك/g,'ک').replace(/[‌ ]/g,'')
 const raw=$('q')?.value||''
 if(raw&&clean(raw)===q){
  const exact=i=>data[i].slice(1,3).some(x=>norm(x)===norm(raw))
  groups[0].sort((a,b)=>Number(exact(b))-Number(exact(a)))
 }
 return groups.flat()
}
function story(i,opened=false){
 let [t,en,p,a,pics,links]=stories[i]
 return '<details class="story" id="s'+i+'" '+(opened?'open':'')+'><summary>'+img(pics[0])+'<div><small>'+t.split(' · ')[0]+' · '+t.split(' · ').slice(2).join(' · ')+'</small><h3>'+t.split(' · ')[1]+'</h3></div></summary><div class="pad"><small dir="ltr">'+en+'</small><p>'+p+'</p><aside>'+a+'</aside><div class="flow">'+pics.map(k=>'<a class="chip" href="'+anchor(k==='hunt'?13:parseInt(k))+'">'+(k==='hunt'?'اسمیگل':name(k))+'</a>').join('')+'</div><div class="flow">'+links.map(([n,h])=>ext(h,n)).join('')+'</div>'+(i<9?'<a href="#stories/'+(i+1)+'">ادامه · '+titleOf(i+1)+' ←</a>':'')+'</div></details>'
}
function quote(j){
 let [i,n,fa,en,s]=quotes[j],key=filmKey(n,i<3?0:i<6?1:2),k=photos[key]?key:null
 return '<article class="quote">'+saveButton("q"+j)+'<div class="person">'+(k?img(k):ico('quotes',36))+'<div><b>'+(n<0?'فینرود':'<a href="'+anchor(n)+'">'+data[n][1]+'</a>')+'</b><br><small>'+titleOf(i)+'</small></div></div>'+hidden('<blockquote>«'+fa+'»</blockquote><div class="en">'+en+'</div>')+'<div class="line"><a href="#stories/'+i+'" class="link">داستان اثر</a>'+ext(sources[s],'متن مرجع')+'</div></article>'
}
function review(k){
 let p=photos[k]
 return '<article class="archive card '+(isFace(k)?'faceCard':'')+'"><button onclick="openPic(\''+k+'\')">'+img(k)+'</button><div class="pad">'+saveButton("p"+k)+'<h3>'+name(k)+'</h3><small>'+esc(k.startsWith('v')||p[4]==='TMDB'?p[0]:p[3]||name(k))+'</small><br><small>'+((isFace(k)||isView(k))?'تصویرسازی با هوش مصنوعی':esc(p[4])+' · '+kind(k))+'</small>'+credit45(k)+linksFor(k)+'<div>'+((isFace(k)||isView(k))?'':ext(p[2],'منبع عکس'))+'</div></div></article>'
}
function openPic(k,i,selection){
 slides=selection?[...new Set(selection)]:i===undefined?(page==='archive'?archiveList.slice():[k]):[...new Set([...byId(i),...(featured43[i]||[]),...(photoIndex[i]||[]).filter(x=>!duplicate49.has(x))])];if(!slides.includes(k))slides=[k];at=slides.indexOf(k);light();box.showModal()
}
function light(step=0){
 box.scrollTop=0;at=(at+step+slides.length)%slides.length;let k=slides[at],p=photos[k]
 $('inside').innerHTML='<div class="line"><strong>'+name(k)+'</strong><button class="icon" autofocus onclick="box.close()" aria-label="بستن">'+ico('close')+'</button></div>' +img(k,name(k),true)+detailPortrait46(k)+(credits43[k]?'<div class="caption43">'+credits43[k].map(([i,r])=>linkId(i)+roleLabel43(r)).join('<br>')+'</div>':'')+'<div class="line"><button class="icon" aria-label="قبلی" '+(slides.length===1?'disabled':'')+' onclick="light(-1)">'+ico('prev')+'</button><b>'+(p[3]||name(k))+' · '+num(at+1)+' از '+num(slides.length)+'</b><button class="icon" aria-label="بعدی" '+(slides.length===1?'disabled':'')+' onclick="light(1)">'+ico('next')+'</button></div><div class="pad"><small>'+((isFace(k)||isView(k))?'تصویرسازی با هوش مصنوعی':esc(p[4])+' · '+kind(k))+'</small>'+linksFor(k)+'<div class="flow">'+((isFace(k)||isView(k))?'':ext(p[2],'منبع عکس'))+'<a class="link" id="file47" download href="img/'+k+'.webp">ذخیرهٔ تصویر <svg class="go45" aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M15 5 L8 12 L15 19"/></svg></a>' +(isFace(k)?faceReference(k):provenance(k))+(p[5]?ext(p[5],'مرجع مقایسه'):'')+'</div></div>'
 download47(k)
}
let firstTouch=null
box.addEventListener('touchstart',e=>{firstTouch=e.touches.length===1&&e.target.tagName==='IMG'?[e.touches[0].clientX,e.touches[0].clientY]:null},{passive:true})
box.addEventListener('touchend',e=>{if(!firstTouch||!e.changedTouches.length)return;let [x,y]=firstTouch;firstTouch=null;let dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)>48&&Math.abs(dx)>1.5*Math.abs(dy))light(dx>0?1:-1)},{passive:true})
box.onclick=e=>{if(e.target===box)box.close()};box.onkeydown=e=>{if(!$('inside').querySelector('img')||e.target.matches('input,textarea'))return;if(e.key==='ArrowRight')light(-1);if(e.key==='ArrowLeft')light(1)}
const performerTerms413=new Map()
for(const [fa,en] of [...Object.values(actors43),...talents412.map(([en,fa])=>[fa,en])]){
 if(!en||!fa)continue
 performerTerms413.set(clean(fa),clean(en))
}
function results(q,pg,work){
 if(pg==='search')q=performerTerms413.get(q)||q
 let out=[],leading410=0
 if(pg==='archive')ensureMedia421()
 if(pg==='archive')return (archiveList=(group===atlasMark||group.startsWith('برداشت از')?atlasKeys:keys).filter(k=>chooseCategory(k,group)&&(!$('origin')?.value||photos[k][4]===$('origin').value)&&(!work||photos[k][0]===work)&&mediaTerms[k].includes(q))).map(k=>()=>review(k))
 if(!['stories','quotes'].includes(pg))for(let i of matches(q)){
  let [t,n,en,w]=data[i]
  if(pg==='people'&&group!=='روابط'){
   if(!ids43.includes(i)||!accepts43(i)||!acceptEthics423(i))continue
   if($('fresh416')?.getAttribute('aria-pressed')==='true'&&!newLives423.has(i))continue
   if($('full415')?.getAttribute('aria-pressed')==='true'&&!tales413['l'+i])continue
   if(work&&!roles43(i).some(r=>works[group43(r[1])]===work))continue
   if(group==='مشترک‌ها'&&new Set(roles43(i).map(r=>group43(r[1]))).size<2)continue
  }else if(work&&!w.split('،').includes(work))continue
  if(pg==='people'&&group==='روابط'&&t!=='روابط')continue
  if(pg==='world'&&(['شخصیت','روابط','مکان'].includes(t)||group&&group!==t))continue
  if(pg==='places'&&t!=='مکان')continue
  if(pg==='search'&&q&&(clean(n)===q||clean(en)===q||names46[i]?.includes(q)))leading410++
  out.push(()=>card(i))
 }
 if(pg==='stories'||pg==='search'&&q)stories.forEach((s,i)=>{if((clean(s.slice(0,4).join(' ')).includes(q)||pg==='stories'&&workMatch411(films411[storyFilm411[i]],q))&&(!group||(i===6?group==='شکار گالوم':s[0].startsWith(group))))out.push(story(i))})
 if(pg==='quotes'||pg==='search'&&q)quotes.forEach((r,j)=>{if(clean([r[2],r[3],data[r[1]]?.[1]||'فینرود',titleOf(r[0])].join(' ')).includes(q)&&(!group||titleOf(r[0]).startsWith(group)))out.push(quote(j))})
 if(q&&['stories','search'].includes(pg)&&protect()&&episodeCode410(q))return [a411('cinema/ep'+episodeCode410(q),'حلقه‌های قدرت · جزئیات قسمت برای جلوگیری از افشای داستان پنهان شده است.')]
 if(pg==='search'&&q&&!episodeCode410(q))out.splice(leading410,0,...suggest411(q))
 if(!group&&q&&!episodeCode410(q))out.splice(leading410,0,...AtlasReader413.lookup(q,pg,protect()))
 const eps=episodeResults47(q,pg)
 if(!eps.length)return out
 if(episodeCode410(q))return eps
 if(pg==='stories')return [...out,...eps]
 const count=eps.length
 const panel='<details class="sheet group410"><summary>قسمت‌های مرتبط · '+num(count)+'</summary>'+eps.join('')+'</details>'
 const first=Math.max(1,leading410)
 return out.length?[...out.slice(0,first),panel,...out.slice(first)]:eps
}
const renderRange=(a,start)=>a.slice(start,start+24).map(x=>typeof x==='function'?x():x).join('')
function show(){
 if(page==='search')return search419()
 if(page==='people')sync46()
 let list=results(clean($('q').value),page,$('work')?.value)
 $('count').textContent=num(list.length)+' نتیجه'
 $('results').innerHTML=(page==='stories'?list.join(''):renderRange(list,0))||'<p class="empty">نتیجه‌ای پیدا نشد. <button class="link" onclick="reset()">پاک کردن فیلترها</button></p>'
 afterResults47(list);if(!list.length)suggest417();if(page==='archive')galleryState45();decorate();$('loadMore')?.remove()
 let n=24
 if(page!=='stories'&&list.length>n){let btn=document.createElement('button');btn.className='pill';btn.id='loadMore';btn.textContent='نمایش بیشتر';$('results').after(btn);btn.onclick=()=>{ $('results').insertAdjacentHTML('beforeend',renderRange(list,n));n+=24;if(n>=list.length)btn.remove()}}
}
function reset(){if($('direction423')){$('direction423').value='';history.replaceState({...history.state,ethic423:''},'')}$('fresh416')?.setAttribute('aria-pressed','false');$('full415')?.setAttribute('aria-pressed','false');clear43();group=page==='people'?'شخصیت‌ها':'';$('q').value='';if($('work'))$('work').value='';if($('origin'))$('origin').value='';filters();show()}
function filters(){
 let options={people:['شخصیت‌ها','مشترک‌ها','روابط'],world:['','حلقه','گوهر','سلاح','اشیا','موجودات','نژاد','حکومت','نبرد','زبان و خط','تاریخ','تفاوت'],stories:['',...works],quotes:['',...works.slice(0,3)],archive:['','تصویرسازی',screenTitle43,'فیلم‌ها','سریال','تصویرگری',atlasMark,viewMark,'برداشت از کتاب','برداشت از اقتباس','نمای چند سوژه','تصویر مرتبط','پوستر','نمای اثر','اقتباس','قاب قسمت‌ها','تبلیغاتی','منشأ نامطمئن','بازآفرینی پرجزئیات','کیفیت بالا','آرشیو قدیمی',]}[page]||[]
 $('filters').innerHTML=options.map(o=>'<button class="chip '+(o===group?'active':'')+'">'+(o||'همه')+'</button>').join('')
 Array.from($('filters').children).forEach((b,i)=>b.onclick=()=>{group=options[i];if(page==='archive'&&[atlasMark,viewMark,'برداشت از کتاب','برداشت از اقتباس'].includes(group)){$('work').value='';$('origin').value=''}filters();show()})
 if(page==='archive')galleryFilters45();if(page==='people')$('filters').children[1].textContent='مشترک بین آثار'
}
function detail(i){
 remember43(i);lastRead=[i,...lastRead.filter(n=>n!==i)].slice(0,12);savePref('recent',lastRead)
 let links=new Set(),chapters=[];if([2,10,13,17,21].includes(i))chapters.push(6)
 for(let [k,v] of Object.entries(rel))if(v.some(s=>parseInt(s)===i)||+k===i){links.add(+k);v.forEach(s=>links.add(parseInt(s)))}
 stories.forEach((s,j)=>{if(s[4].some(k=>parseInt(k)===i)||(i<98&&s.slice(2,4).join(' ').includes(data[i][1].split(' / ')[0])))!chapters.includes(j)&&chapters.push(j)})
 links.delete(i)
 main.innerHTML='<div class="center"><div class="line" style="margin-top:0"><button class="link" onclick="goBack()">بازگشت</button><small>'+data[i][0]+'</small></div>'+card(i,true)+entry43(i)+'<div class="flow picks">'+(data[i][0]==='شخصیت'?'<a class="pill" href="#compare/'+i+','+(i===1?0:1)+'">مقایسه</a>':'')+familyLinks(i)+mapLinks(i)+readingLinks(i)+'</div>'+dossier(i)+loreView(i)+panelPhotos(i)+(links.size?'<div class="line"><h2>پیوندهای مرتبط</h2></div><div class="flow">'+[...links].map(x=>'<a class="chip" href="'+anchor(x)+'">'+data[x][1]+'</a>').join('')+'</div>':'')+(chapters.length?'<div class="line"><h2>در داستان‌ها</h2></div>'+chapters.map(j=>story(j)).join(''):'')+quotes.map((q,j)=>q[1]===i?quote(j):'').join('')+'</div>'
}
function goBack(){if(history.state?.inside)history.back();else atlasRoute.hash='home'}
function arrange45(){
 for(const dd of main.querySelectorAll('.dossier dd')){
  if(dd.children.length>1&&Array.from(dd.childNodes).every(n=>n.nodeType===3?!n.textContent.trim():n.matches?.('a.chip')))dd.classList.add('lattice45')
 }
}
function draw45(){
 main.classList.remove('comparing45')
 closeMenu();if(!/^#atlas(?:\/|$)/.test(atlasRoute.hash))main.classList.remove("fullmap");if(box.open)box.close()
 let [k,sub]=atlasRoute.hash.slice(1).split('/');let sameMap=page==='atlas'&&k==='atlas',oldY=scrollY;page=titles.includes(k)||['item','search'].includes(k)?k:'home'
 $('nav').innerHTML=['home','people','actors','atlas','compare','network','tree','time','world','places','books','refs','stories','quotes','archive','saved','settings','road'].map(t=>'<a class="'+(page===t?'active':'')+'" href="#'+t+'">'+sections[t][0]+'</a>').join('')

 scrollTo(0,0);document.title=(sections[page]?.[0]||'جست‌وجو')+' | اطلس سرزمین میانه'
 pageMeta();if(unlocked!==page)unlocked=''
 reveal=unlocked===page
 if(page!=='atlas'){travelling=-1;clearTimeout(playTimer)}if(guardPage())return
 if(page==='stories'&&AtlasReader413.route(sub,protect()))return
 if(page==='home')return home()
 if(features[page]){features[page][3](sub);if(page==='books'&&sub!==undefined&&!protect()){let d=main.querySelectorAll('details')[+sub];if(d){d.open=true;d.scrollIntoView()}}if(page==='settings')readerSettings();if(sameMap)scrollTo(0,Math.min(oldY,$('viewport')?.getBoundingClientRect().top||0));return}
 if(page==='item'){return data[+sub]?(detail(+sub),arrange45()):home()}
 group=page==='people'?(sub==='shared'?'مشترک‌ها':'شخصیت‌ها'):page==='archive'&&sub==='portraits'?atlasMark:page==='archive'&&sub==='views'?viewMark:''
 let hint={quotes:'برگردان فارسی ۱۰۰ گزیدهٔ کوتاه از گفت‌وگوها · ترجمهٔ مستقل اطلس',stories:'به ترتیب رویدادها · با باز کردن هر بخش، داستان فاش می‌شود.',archive:'پرتره‌ها و مناظر اطلس با هوش مصنوعی ساخته شده‌اند. برای مشاهدهٔ جزئیات، تصویر را باز کنید. تصاویر معرفی شامل پوستر و ترکیب‌های تبلیغاتی‌اند. برچسب منبع، زمان سکانس یا هویت همهٔ چهره‌ها را تأیید نمی‌کند.',people:'پرتره‌ها تصویرسازی با هوش مصنوعی هستند. برای مشاهدهٔ تصاویر مرتبط و مقایسه، پرونده را باز کنید.'}
 main.innerHTML='<h1>'+(sections[page]?.[0]||'جست‌وجو')+'</h1><p class="muted">'+(hint[page]||'')+'</p>'+(page==='places'?'<a class="pill" href="#atlas">نقشهٔ سرزمین‌ها و مسیر سفرها ←</a> <a class="link" href="#archive/views">مناظر اطلس</a>' :'')+'<div class="actions">'+searchbar+(page==='archive'?'<select id="work" aria-label="گالری فیلم"><option value="">همهٔ تصاویر</option>'+[...new Set(keys.filter(k=>!!stills43[k]||k.startsWith('v')||collection[k]?.[4]==='TMDB').map(k=>photos[k][0]))].map(n=>'<option>'+n+'</option>').join('')+'</select>':['people','places'].includes(page)?'<select id="work" aria-label="اثر"><option value="">همهٔ آثار</option>'+(page==='people'?works.slice(0,3):[...new Set([...works.slice(0,3),...data.filter(x=>x[0]==='مکان'&&!x[3].includes('،')).map(x=>x[3])])]).map(x=>'<option>'+x+'</option>').join('')+'</select>':'')+'</div><div id="filters" class="flow"></div><p class="muted count" id="count" aria-live="polite"></p><div id="results" class="'+(page==='stories'?'center':'grid '+(page==='archive'?'archive':''))+'"></div>'
 if(page==='archive'){
  $('work').insertAdjacentHTML('afterend','<select id="origin" aria-label="منبع تصویر"><option value="">همهٔ منابع</option>'+[...new Set(keys.map(k=>photos[k][4]))].sort((a,b)=>a.localeCompare(b,'fa')).map(s=>'<option>'+esc(s)+'</option>').join('')+'</select>')
  $('origin').onchange=show
  $('work').parentNode.classList.add('archiveControls')
 }
 if(page==='archive'&&sub){try{const work=decodeURIComponent(sub);if(Array.from($('work').options).some(o=>o.value===work))$('work').value=work}catch{}}
 if(page==='search'){try{$('q').value=decodeURIComponent(sub||'')}catch{}$('q').focus({preventScroll:true})}
 $('q').oninput=show;if($('work'))$('work').onchange=()=>{if(page==='archive'&&$('work').value&&[atlasMark,viewMark,'برداشت از کتاب','برداشت از اقتباس'].includes(group)){group='';filters()}show()};filterPanel43();filters();show();afterPage.forEach(fn=>fn())
 if(!protect()&&page==='stories'&&sub&&$('s'+sub)){$('s'+sub).open=true;$('s'+sub).scrollIntoView()}
}
document.addEventListener('click',e=>{let el=e.target.closest('[data-action]');if(el)actions[el.dataset.action]?.(el)})
atlasRoute=routes424();atlasRoute.start();
if(window.quick420)window.quick420.focused=document.activeElement===window.quick420.input;reindex();buildIndexes();boot();migrate411();init45();index416();timeIndex416();calendar417();init416();window.onhashchange=()=>{history.replaceState({...history.state,inside:true},'');route()};route()
