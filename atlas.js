// Hand-drawn schematic geography in local SVG coordinates. West is left, north is up.
const charts=[
 ['سرزمین میانه','M160 -15L145 49 170 85 147 124 184 155 147 148 92 111 103 172 137 218 129 270 173 297 173 319 242 324 295 385 321 447 367 456 399 505 464 516 503 493 561 515 605 575 615 624H1020V-15Z',
 'Grey Havens,156,143;Shire,247,158;Bree,324,181;Rivendell,468,123;Moria,497,251;Lothlorien,563,284;Parth Galen,643,370;Dead Marshes,735,336;Black Gate,796,371;Ithilien,726,416;Cirith Ungol,787,460;Mount Doom,854,427;Erebor,761,63;Lake-town,800,113;Mirkwood,682,159;Dol Guldur,661,236;Isengard,460,350;Edoras,528,405;Minas Tirith,682,469;Barad-dur,921,388;Gondor,550,505;Lindon,178,70;Angmar,400,56;Helm\'s Deep,449,397;Fangorn,549,336;High Pass,536,102;Beorn\'s Hall,598,129;Woodland Realm,734,115;Minas Morgul,753,484',
 '205,10 198,80 218,141 184,214|517,13 519,105 505,180 492,264 479,345|392,443 483,452 576,441 654,464|986,341 843,337 784,372 763,490 900,514',
 'M578 -5Q558 65 589 128T582 239Q580 288 626 325T671 403Q692 461 657 486T598 550M765 60Q778 103 801 114T963 182M485 120Q415 253 307 296T174 314',
 [[681,170,71,118],[554,286,45,37],[534,329,35,37],[257,194,51,24],[135,80,40,55]]],
 ['بلریاند','M197 -10L185 81 163 126 173 204 145 264 195 317 203 366 244 370 291 451 387 482 435 477 456 540 518 545 551 605H1010V-10Z M325 520l55 -8 27 34 -45 18 -52 -18Z',
 'Angband,505,74;Hithlum,300,124;Dor-lomin,269,181;Nevrast,197,225;Gondolin,452,228;Dorthonion,596,190;Doriath,558,315;Menegroth,611,358;Nargothrond,370,391;Brethil,423,296;Falas,224,365;Isle of Balar,357,543;Ossiriand,798,433;Nogrod,914,362;Belegost,910,286;Tol Sirion,402,196;Amon Rudh,445,359;Nan Elmoth,710,334;Tol Galen,791,507;Ard-galen,511,143',
 '230,56 341,70 379,140 335,226 244,245|433,82 548,84|405,225 451,193 503,231 447,262 405,225|900,8 869,152 887,248 885,382 911,537',
 'M397 100Q428 174 393 222T460 342Q512 389 447 486M320 232Q305 337 371 391T458 441M803 0Q770 68 747 156T749 344L688 590',
 [[568,312,109,70],[622,190,78,38],[414,294,47,46],[807,428,62,98],[714,338,35,30]]],
 ['نومه‌نور','M485 28L526 96 519 150 568 190 649 189 746 154 823 166 793 209 699 259 649 329 733 421 782 513 680 496 561 437 497 411 427 472 339 536 257 560 302 475 349 397 337 337 288 290 203 240 145 162 215 175 312 190 375 166 450 116Z',
 'Forostar,479,124;Andustar,295,247;Orrostar,688,221;Hyarnustar,368,447;Hyarrostar,657,440;Meneltarma,466,284;Armenelos,558,303;Romenna,642,319;Andunie,244,197;Eldalonde,336,319;Emerie,478,378;Mittalmar,520,226',
 '430,115 482,60 504,134|213,207 286,225 394,211|458,304 476,257 499,291|353,410 306,499',
 'M485 297Q489 340 534 376L553 432M452 294Q416 307 389 292L332 319',
 [[645,398,80,36],[357,266,43,35],[561,329,48,29]]],
 ['شایر و اریادور','M173 -10L128 84 149 168 232 222 154 194 109 221 164 292 209 345 218 397 302 454 364 465 459 563 548 620H1010V-10Z',
 'Grey Havens,175,206;Hobbiton,347,278;Bag End,315,229;Bywater,394,309;Buckland,469,306;Crickhollow,494,253;Old Forest,541,318;Barrow-downs,605,299;Bree,651,245;Weathertop,739,216;Trollshaws,818,228;Rivendell,916,170;Fornost,605,154;Annuminas,447,158;Angmar,818,86;Tharbad,666,470;Eregion,868,406;Lindon,152,108;Cardolan,572,399;Arthedain,532,86;Rhudaur,757,161',
 '247,4 208,114 257,207 216,332|927,29 959,159 942,339 900,470',
 'M423 128Q411 201 449 260T395 486M762 81Q859 289 738 345T674 464L502 560M946 168Q872 184 870 259L779 308',
 [[546,320,46,48],[831,237,51,65],[358,272,64,48],[581,139,46,29]]],
 ['گوندور و موردور','M-5 -5V426L75 437 165 539 288 520 317 456 364 465 478 559 569 595 1004 600V-5Z',
 'Isengard,102,81;Helm\'s Deep,174,146;Edoras,262,174;Dunharrow,264,227;Paths of the Dead,291,281;Erech,243,329;Pelargir,413,407;Minas Tirith,482,301;Pelennor Fields,444,257;Osgiliath,546,284;Minas Morgul,625,321;Cirith Ungol,677,279;Mount Doom,778,221;Barad-dur,873,176;Black Gate,669,125;Dead Marshes,590,89;Parth Galen,493,68;Henneth Annun,596,200;Nurn,852,408;Dol Amroth,235,442;Umbar,595,528;Rohan,346,124;Gorgoroth,783,307',
 '14,252 178,243 283,267 451,283|982,111 810,85 674,107 645,210 649,354 736,430 942,468|104,0 106,81',
 'M481 -2Q496 82 536 140T529 302Q485 381 414 409L350 479M94 88Q99 131 45 148L-5 185M692 315L547 276',
 [[596,209,32,83],[143,58,38,46],[332,358,42,68]]],
 ['سرزمین وحشی','M-5 -5H1005V605H-5Z',
 'Rivendell,94,175;High Pass,208,143;Goblin-town,222,199;Beorn\'s Hall,380,201;Mirkwood,533,211;Woodland Realm,643,160;Lake-town,746,231;Dale,762,161;Erebor,734,103;Iron Hills,897,114;Dol Guldur,523,405;Lothlorien,298,455;Caradhras,184,361;Moria,208,407;Gladden Fields,372,327;Fangorn,272,545;Anduin,333,91;Grey Mountains,507,72',
 '190,12 213,134 220,239 170,373 216,466 173,557|397,53 577,38 710,66|697,132 736,76 777,130|841,122 932,79',
 'M344 -4Q287 81 337 173T347 311Q316 361 362 479L398 610M738 110Q703 161 749 230T964 378',
 [[529,255,127,174],[316,452,62,40],[269,544,60,41]]]
].map(([title,land,pins,ridges,water,woods])=>({title,land,points:pins.split(';').map(s=>{let [n,x,y]=s.split(',');return [idOf(n),+x,+y]}),ridges,water,woods}))
const trips=[
 ['فرودو و سم',0,'۳۰۱۸ تا ۳۰۱۹ دوران سوم','Shire|ترک خانه با حلقه/Bree|دیدار با آراگورن در مهمانخانه/Rivendell|شورا و تشکیل گروه نه‌نفره/Moria|پس از بسته شدن راه کوهستان، عبور از زیر کوه/Lothlorien|استراحت و گرفتن قایق‌ها/Parth Galen|جدایی از یاران و عبور از رود/Dead Marshes|گالوم راهی میان مرداب‌ها نشان می‌دهد/Black Gate|دروازه بسته است. گروه به جنوب می‌پیچد/Ithilien|برخورد با فارامیر/Cirith Ungol|کمین شلوب و نجات فرودو از برج/Mount Doom|پایان سفر حلقه در ۲۵ مارس ۳۰۱۹'],
 ['بیلبو و دورف‌ها',0,'۲۹۴۱ دوران سوم','Shire|عزیمت از بگ‌اند/Rivendell|الروند نوشته‌های ماه را روی نقشه می‌خواند/High Pass|گابلین‌ها گروه را می‌گیرند و بیلبو در زیر کوه حلقه را می‌یابد/Beorn\'s Hall|بئورن آذوقه و اسب در اختیار گروه می‌گذارد/Mirkwood|رویارویی با عنکبوت‌ها/Woodland Realm|فرار از زندان در بشکه‌ها/Lake-town|آماده شدن برای صعود به کوه/Erebor|یافتن در مخفی و روبه‌رو شدن با اسماگ'],
 ['راه تا ریوندل',3,'آغاز سفر فرودو در کتاب','Bag End|آغاز حرکت پنهانی از خانه/Buckland|عبور از برندی‌واین/Crickhollow|دوستان از راز فرودو پرده برمی‌دارند/Old Forest|بید پیر و کمک تام بامبادیل/Barrow-downs|رهایی از گورپشته‌ها/Bree|پیوستن تکاور به هابیت‌ها/Weathertop|حملهٔ نزگول و زخم فرودو/Trollshaws|گذر از کنار ترول‌های سنگ‌شده/Rivendell|درمان در خانهٔ الروند'],
 ['آراگورن و سپاه مردگان',4,'مارس ۳۰۱۹ دوران سوم','Helm\'s Deep|آغاز حرکت دستهٔ خاکستری/Dunharrow|گذر از اردوگاه روهیریم/Paths of the Dead|فراخواندن سوگندشکنان/Erech|یادآوری پیمان در کنار سنگ سیاه/Pelargir|گرفتن کشتی‌ها و رها کردن مردگان در کتاب/Pelennor Fields|رسیدن نیروی کمکی از راه آندوین/Minas Tirith|درمان مجروحان/Black Gate|کشاندن سپاه سائورون به دروازه'],
 ['برن و لوتین',1,'دوران اول · ایستگاه‌های منتخب','Doriath|دیدار و دلبستگی برن و لوتین/Menegroth|درخواست سیلماریل از سوی تینگول/Nargothrond|برن از فینرود یاری می‌گیرد/Tol Sirion|اسارت برن و رسیدن لوتین و هوان/Angband|ربودن سیلماریل از تاج مورگوت'],
 ['دره‌ها و جنگل‌های شمال',5,'بخش میانی سفر بیلبو','Rivendell|استراحت پیش از کوهستان/High Pass|پناه گرفتن از توفان/Goblin-town|گم شدن بیلبو در تاریکی/Beorn\'s Hall|یافتن پناهگاه پس از پرواز عقاب‌ها/Mirkwood|جدا شدن گندالف در حاشیهٔ جنگل/Woodland Realm|رهایی از تالارهای شاه/Lake-town|رسیدن به اسگاروت/Erebor|بازگشت به خانهٔ نیاکان تورین']
].map(([name,map,time,stops])=>({name,map,time,steps:stops.split('/').map(s=>{let [n,desc]=s.split('|');return [idOf(n),desc]})}))
function terrain({land,water,ridges,woods}){
 let seed=231,rnd=()=>((seed=seed*16807%2147483647)/2147483647),decor=''
 for(let [cx,cy,w,h] of woods){
  for(let j=0;j<w*h/60;j++){
   let r=Math.sqrt(rnd()),a=rnd()*6.283,x=cx+w*r*Math.sin(a),y=cy+h*r*Math.cos(a)
   decor+='<use href="#fir" transform="translate('+x.toFixed(1)+' '+y.toFixed(1)+') scale('+(0.6+rnd()*.65).toFixed(2)+')"/>'
  }
 }
 for(let ridge of ridges.split('|')){
  let a=ridge.split(' ').map(s=>s.split(',').map(Number))
  for(let i=1;i<a.length;i++){
   let [x,y]=a[i-1],dx=a[i][0]-x,dy=a[i][1]-y,n=Math.ceil(Math.hypot(dx,dy)/12)
   for(let j=0;j<n;j++)decor+='<use href="#peak" transform="translate('+Math.round(x+dx*j/n+rnd()*12-6)+' '+Math.round(y+dy*j/n+rnd()*12-6)+') scale('+(0.65+rnd()*.7).toFixed(2)+')"/>'
  }
 }
 return `<defs><linearGradient id="land" x2="0.9" y2="1"><stop stop-color="#efe1be"/><stop offset=".55" stop-color="#e5d5a9"/><stop offset="1" stop-color="#ceb47e"/></linearGradient>
 <pattern id="sea" width="55" height="24" patternUnits="userSpaceOnUse"><rect width="55" height="24" fill="#9bbeb4"/><path d="M2 5q6 -4 12 0t12 0m4 13q4 -3 9 0t9 0" stroke="#688f87" fill="none" opacity=".55"/></pattern>
 <g id="peak" stroke="#796345" stroke-width="1.1"><path fill="#e7d9b9" d="M-14 10L0 -14 15 10"/><path fill="#967c52" d="M0 -13L3 -2 0 1 7 7 14 10Z"/><path fill="none" d="M-8 7L-3 1M-4 8L-1 5"/></g>
 <g id="fir" stroke="#385d42" stroke-width=".9"><path fill="#719065" d="M0 -9L-5 3H5Z"/><path d="M0 0V6"/></g></defs>
 <rect width="1000" height="600" fill="url(#sea)"/><path d="${land}" fill="none" stroke="#e3f0dc" stroke-width="12" opacity=".55"/><path d="${land}" fill="url(#land)" stroke="#50786d" stroke-width="3"/>
 ${decor}<path d="${water}" stroke="#4e8995" stroke-width="4" fill="none" stroke-linecap="round"/>
 <g transform="translate(57 75)" stroke="#304b42" stroke-width="1.5" fill="none"><circle r="26"/><circle r="21"/><path d="M-34 0H34M0 -37L7 0 0 37 -7 0Z" fill="#fff1ce"/><path d="M0 -37L0 0 7 0Z M0 37V0L-7 0Z" fill="#304b42"/><text x="0" y="-42" text-anchor="middle" font-family="serif" font-size="17" fill="#304b42">N</text></g>`
}
let zoom=1,lastChart=-1,resizeMap
window.addEventListener('resize',()=>{if(document.getElementById('terrain'))resizeMap?.()})
function atlas(sub){
 let [m,t,k,focus]=String(sub||'6,-1').split(',').map(Number)
 if(!charts[m])m=0
 if(lastChart!==m)zoom=innerWidth<680&&(trips[t]?.map===m||m===6)?0:1
 lastChart=m
 let chart=charts[m],trip=trips[t]?.map===m?trips[t]:null
 if(!trip)t=-1
 if(!trip?.steps[k])k=0
 let stops=trip?.steps||[],current=trip?stops[k][0]:chart.points.some(p=>p[0]===focus)?focus:chart.points[0][0]
 let points=stops.map(([id])=>chart.points.find(p=>p[0]===id))
 const line=arr=>arr.map(([,x,y],j)=>(j?'L':'M')+x+' '+y).join(' ')
 let path=trip?'<path d="'+line(points)+'" stroke="#ffefc6" stroke-width="9" fill="none"/><path d="'+line(points)+'" stroke="#97462a" stroke-dasharray="9 5" stroke-width="4" fill="none"/><path d="'+line(points.slice(0,k+1))+'" stroke="#923121" stroke-width="6" fill="none"/>':''
 const jump=j=>'#atlas/'+m+','+t+','+j
 const coords=new Map(),visible=trip?points:chart.points
 const boxes=visible.map(([,x,y])=>[x,y,trip?16:11,trip?16:11])
 for(let [id,x,y] of [...visible].sort((a,b)=>(b[0]===current)-(a[0]===current))){
  let name=geoName(id,m),w=name.length*(mapEn?5.9:5)+8
  let opts=[[0,29],[0,-28],[w+13,0],[-w-13,0],[w*.5,29],[-w*.5,29],[w*.5,-28],[-w*.5,-28],[0,-45],[0,45]]
  for(let [dx,dy] of opts){
   let ax=x+dx,ay=y+dy
   if(ax<w+4||ax>996-w||ay<18||ay>582||boxes.some(([bx,by,bw,bh])=>Math.abs(bx-ax)<bw+w+2&&Math.abs(by-ay)<bh+12))continue
   coords.set(id,[ax,ay]);boxes.push([ax,ay,w,12]);break
  }
 }
 const regional=new Set([380,577,48,392,578,125,511])
 let captions=''
 const marker=([i,x,y])=>{
  let on=i===current,j=on?k:stops.findIndex(s=>s[0]===i)
  if(trip&&j<0)return ''
  let label=geoName(i,m),width=label.length*10+20
  let [tx,ty]=coords.get(i)||[x,y+29]
  const url=trip?jump(j):'#atlas/'+m+',-1,0,'+i
  const near=Math.min(100,...visible.filter(p=>p[0]!==i).map(p=>Math.hypot(p[1]-x,p[2]-y)))
  const hit=Math.min(26,near*.47)
  const radius=Math.min(trip?13:8,Math.max(3.2,hit*.8))
  const overview=m===6&&!trip
  const tx2=Math.max(width*.65,Math.min(1000-width*.65,tx)),ty2=ty<25?y+36:ty
  captions+=`<text class="caption ${on?'focusLabel':''} ${overview&&regional.has(i)?'region':''}" x="${tx2}" y="${ty2+5}" visibility="${coords.has(i)||on?'visible':'hidden'}">${label}</text>`
  return `<a href="${url}" aria-label="${label}" class="mark ${on?'selected':''} ${overview&&regional.has(i)?'region':''}"><title>${label}</title><circle cx="${x}" cy="${y}" r="${hit}" fill="transparent"/><circle cx="${x}" cy="${y}" r="${radius}" stroke="#fff3cf" stroke-width="2.5" fill="${on?'#b83e1e':trip?'#7e3d26':'#2b5146'}"/>${trip?'<text x="'+x+'" y="'+(y+radius*.38)+'" style="font-size:'+radius*1.23+'px" fill="white">'+num(j+1)+'</text>':''}</a>`

 }
 const target=chart.points.find(p=>p[0]===current)
 main.innerHTML=`<div class="line heading"><h1>${trip?trip.name:chart.title}</h1><a class="link" href="#time">خط زمانی ←</a></div>
 <div class="flow picks mapTabs">${charts.map((c,i)=>'<a class="chip '+(i===m?'active':'')+'" href="#atlas/'+i+',-1">'+c.title+'</a>').join('')}</div>
 <select id="regionPick" aria-label="انتخاب نقشه">${charts.map((c,i)=>'<option value="'+i+'" '+(i===m?'selected':'')+'>'+c.title+'</option>').join('')}</select>
 <div class="voyage"><section><div class="mapTools"><select id="journey" aria-label="انتخاب مسیر"><option value="-1">همهٔ مکان‌های این نقشه</option>${trips.map((s,i)=>'<option value="'+i+'" '+(t===i?'selected':'')+'>سفر '+s.name+'</option>').join('')}</select><button class="pill" data-action="zoom" data-x="1" aria-label="بزرگ‌نمایی">+</button><button class="pill" data-action="zoom" data-x="-1" aria-label="کوچک‌نمایی">−</button><button class="pill" data-action="zoom" data-x="0">کامل</button></div>
 <div class="viewport" id="viewport"><svg id="terrain" viewBox="0 0 1000 600" xmlns="http://www.w3.org/2000/svg" aria-label="${chart.title}">${relief(m)}${path}${chart.points.filter(p=>p!==target).map(marker).join('')}${marker(target)}<g class="labels" pointer-events="none">${captions}</g></svg></div>
 <p class="muted">${chart.note||"شمال بالاست. مرزها و مسیرها شماتیک‌اند."} بزرگ‌نمایی با دو انگشت یا Shift و چرخ ماوس.</p></section>
 <aside class="journeyPanel"><small>${trip?trip.time:chart.title}</small><h2>${trip?trip.name:'قلمروها و شهرها'}</h2>
 <div class="focus"><a href="#item/${current}">${trip?num(k+1)+' · ':''}${geoName(current,m)} <svg class="go45" aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M15 5 L8 12 L15 19"/></svg></a><p>${trip?stops[k][1]:data[current][4]}</p></div>
 ${trip?'<div class="line steps">'+(k?'<a class="pill" href="'+jump(k-1)+'">قبلی</a>':'<span></span>')+num(k+1)+' از '+num(stops.length)+'<a class="pill" href="'+jump((k+1)%stops.length)+'">'+(k===stops.length-1?'از ابتدا':'بعدی')+'</a></div>':''}
 <div class="waypoints">${(trip?stops:chart.points).map(([id],j)=>'<a class="'+((trip?j===k:id===current)?'here':'')+'" href="'+(trip?jump(j):'#atlas/'+m+',-1,0,'+id)+'"><b>'+num(j+1)+'</b>'+geoName(id,m)+'</a>').join('')}</div></aside></div>`
 $('regionPick').onchange=e=>{atlasRoute.hash='atlas/'+e.target.value+',-1'}
 $('journey').onchange=e=>{let id=+e.target.value;atlasRoute.hash='atlas/'+(trips[id]?.map??m)+','+id+',0'}
 let vp=$('viewport'),svg=$('terrain')
 function size(){
  let width=zoom===0?vp.clientWidth:Math.max(vp.clientWidth,(vp.clientWidth>680?vp.clientWidth:Math.min(840,vp.clientWidth*2.05))*zoom)
  svg.style.width=width+'px';svg.classList.toggle('compact',width<600);svg.classList.toggle('overview',width<600&&m===6&&!trip);vp.scrollLeft=target[1]*width/1000-vp.clientWidth/2;vp.scrollTop=target[2]*width/1000-vp.clientHeight/2
 }
 const scale=v=>{zoom=v?Math.max(.45,Math.min(4,(zoom||.45)+v)):0;size()}
 actions.zoom=b=>scale(+b.dataset.x*.45)
 mapControls(m,chart,vp,svg,scale);routesUI(m,t,k,trip,jump,svg,chart);map45(m,t,k,trip,current,chart,svg)
 resizeMap=size;size();let row=main.querySelector('.here');row.parentElement.scrollTop=row.offsetTop-62
 let drag
 vp.onpointerdown=e=>{if(e.pointerType==='mouse')drag=[e.clientX,e.clientY,vp.scrollLeft,vp.scrollTop]}
 vp.onpointermove=e=>{if(drag&&e.buttons){vp.scrollLeft=drag[2]+drag[0]-e.clientX;vp.scrollTop=drag[3]+drag[1]-e.clientY}}
 vp.onpointerup=()=>drag=null
}
features.atlas=['نقشه و سفرها','مسیرها و ایستگاه‌ها','M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17M15 5v17',atlas]
const ages=[
 ['روزگاران کهن','پیش از خورشید|بیداری الف‌ها در کوئی‌وینن|Cuivienen','سال‌های درختان|ساخت سه سیلماریل به دست فئانور|Feanor','پایان سال‌های درختان|خاموشی دو درخت و کوچ نولدور|Valinor'],
 ['دوران اول','آغاز دوران خورشید|بیداری انسان‌ها در شرق|Hildorien','۴۵۵|نبرد شعلهٔ ناگهان و سوختن آردگالن|Ard-galen','پس از نبرد|جست‌وجوی گوهر به دست برن و لوتین|Doriath|4','۴۷۲|نبرد اشک‌های بی‌شمار و اسارت هورین|Hurin','۴۹۵|سقوط نارگوتروند|Nargothrond','۵۱۰|سقوط شهر پنهان|Gondolin','پایان دوران|جنگ خشم و فرورفتن بخش بزرگی از بلریاند|Beleriand'],
 ['دوران دوم','۳۲|آغاز پادشاهی الروس در نومه‌نور|Elros','۷۵۰|بنیان‌گذاری ارگیون|Eregion','حدود ۱۵۹۰|پایان ساخت سه حلقهٔ الف‌ها|Celebrimbor','حدود ۱۶۰۰|ساخت حلقهٔ یگانه|Mount Doom','۱۶۹۷|ویرانی ارگیون و بنای ریوندل|Rivendell','۳۳۱۹|سقوط نومه‌نور|Numenor','۳۳۲۰|تأسیس آرنور و گوندور|Arnor','۳۴۳۴|نبرد داگورلاد|Dagorlad','۳۴۴۱|شکست سائورون در پایان محاصره|Last Alliance'],
 ['دوران سوم','۲|از دست رفتن حلقه در آندوین|Gladden Fields','حدود ۱۰۰۰|ورود ایستاری در گاه‌شماری کتاب|Gandalf','۱۹۸۰|بیداری بلای دورین|Moria','۲۰۰۲|میناس ایتیل به میناس مورگول بدل می‌شود. میناس آنور نام میناس تیریت می‌گیرد|Minas Morgul','۲۵۱۰|پیمان ائورل و کیریون و شکل‌گیری روهان|Rohan','۲۷۷۰|اشغال اره‌بور به دست اسماگ|Erebor','۲۹۴۱|سفر بیلبو و نبرد پنج سپاه|Battle of Five Armies|1','۳۰۰۱|جشن تولد بیلبو|Bag End','۳۰۱۸|حرکت از شایر و تشکیل یاران|Shire|2','مارس ۳۰۱۹|نبرد پله‌نور|Pelennor Fields|3','۲۵ مارس ۳۰۱۹|نابودی حلقه|Mount Doom|0','۳۰۲۱|حرکت کشتی حاملان حلقه به غرب|Grey Havens'],
 ['دوران چهارم','آغاز دوران|پادشاهی متحد زیر فرمان اله‌سار|Aragorn','۱۲۰|پایان فرمانروایی آراگورن و جانشینی الداریون|Eldarion']
]
function timeline(s){
 main.innerHTML='<div class="center"><h1>خط زمانی</h1><p class="muted">گاه‌شماری کتاب‌ها · سال‌های دوران اول بسته به روایت متفاوت‌اند.</p><div class="flow picks"><a class="chip" href="#time">همه</a>'+ages.map(([a],j)=>'<a class="chip '+(+s===j?'active':'')+'" href="#time/'+j+'">'+a+'</a>').join('')+'</div>'+ages.map(([a,...items],j)=>s!==undefined&&j!==+s?'':'<h2>'+a+'</h2><div class="timeline">'+items.map(str=>{
 let [date,n,en,t]=str.split('|'),i=idOf(en),m=charts.findIndex(c=>c.points.some(p=>p[0]===i))
 return '<article><b>'+date+'</b><p>'+n+'</p>'+linkId(i)+(t?' <a class="link" href="#atlas/'+trips[t].map+','+t+',0">مسیر سفر ←</a>':m>=0?' <a class="link" href="#atlas/'+m+',-1,0,'+i+'">روی نقشه ←</a>':'')+'</article>'
 }).join('')+'</div>').join('')+'</div>'
}
features.time=['خط زمانی','از بیداری الف‌ها تا دوران چهارم','M12 3a9 9 0 1 0 .01 0M12 7v5l4 2',timeline]
const mapLinks=i=>i===576?'<a class="chip" href="#atlas/6,-1">جهان آردا</a>':i===606?mapLinks(403):charts.map((chart,j)=>chart.points.some(p=>p[0]===i)?'<a class="chip" href="#atlas/'+j+',-1,0,'+i+'">نقشهٔ '+chart.title+'</a>':'').join('')
