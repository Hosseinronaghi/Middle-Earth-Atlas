function pins(list){return list.split(';').filter(Boolean).map(s=>{const [key,x,y]=s.split(',');return [idOf(key),+x,+y]})}
function extend(m,list){charts[m].points.push(...pins(list))}
function addMap(title,land,list,ridges,water,woods,note){charts.push({title,land,points:pins(list),ridges,water,woods,note})}
extend(0,'Rohan,537,378;Eregion,445,198;Argonath,629,343;Anduin,588,210;Gladden Fields,572,180;Caradhras,507,220;Redhorn Gate,482,214;Emyn Muil,687,364;Osgiliath,708,461;Amon Hen,620,375;Hobbiton,226,152;Dale,768,88;Rauros,652,391;Eriador,336,113;Pelennor Fields,655,455;Fords of Isen,442,367;Dunland,394,324;Paths of the Dead,534,447;Orthanc,445,334;Misty Mountains,524,151;Eastemnet,581,360;White Mountains,464,452;Blue Mountains,201,91;Doors of Durin,470,255;Dimrill Dale,525,260;Caras Galadhon,576,300;Nen Hithoel,651,356')
extend(1,'Himring,778,213;Himlad,711,261;Aglon,689,220;Ladros,641,163;Tarn Aeluin,630,212;Ered Wethrin,353,152;Lake Mithrim,316,164;Vinyamar,185,258;Gates of Sirion,467,425;Mouths of Sirion,446,482;Arvernien,378,461;Nan Dungortheb,561,250;Taur-im-Duinath,584,502;Thargelion,825,291;Lake Helevorn,836,215;Cabed-en-Aras,398,322;Haudh-en-Ndengin,445,128;Thangorodrim,525,92;Sirion,443,284;Narog,355,347;Gelion,753,379;Mithrim,311,193;Brithombar,203,315;Eglarest,257,376;Bay of Balar,287,489;Arossiach,651,284;Echoriath,464,198')
extend(2,'Nindamos,546,423;Nisinen,373,310;Siril,519,380;Nunduinë,411,296;Noirinan,479,319;Bay of Eldanna,267,332')
extend(3,'Michel Delving,280,328;Tuckborough,347,355;Great Smials,320,365;Eastfarthing,424,284;Longbottom,381,396;Stock,435,329;Bamfurlong,419,360;Brandy Hall,476,334;Woody End,392,339;Withywindle,537,349;House of Tom Bombadil,572,309;Chetwood,682,219;Staddle,670,254;Archet,662,224;Midgewater Marshes,696,264;Last Bridge,780,249;Ford of Bruinen,890,204;Lake Evendim,423,143;Tower Hills,256,279;Elostirion,233,267;Ettenmoors,872,121;Sarn Ford,430,428;Lond Daer,500,544;Ost-in-Edhil,849,377;Shire,362,254;Brandywine,451,306;Prancing Pony,640,250;Carn Dum,833,48;Bruinen,858,272;Mitheithel,760,312;Arnor,603,107')
extend(4,'Eastfold,357,194;Eastemnet,391,87;Entwash,409,134;Aldburg,329,181;Aglarond,163,171;Gap of Rohan,150,122;Wellinghall,212,65;Derndingle,182,52;Amon Din,440,220;Druadan Forest,412,205;Rammas Echor,485,253;Houses of Healing,458,308;Rath Dinen,470,319;Emyn Muil,536,59;Nen Hithoel,486,41;Amon Lhaw,519,65;Field of Cormallen,559,162;Lossarnach,438,337;Lebennin,374,387;Lamedon,284,369;Linhir,325,402;Anorien,384,218;Fangorn,183,34;Fords of Isen,98,132;Hornburg,190,128;Meduseld,267,151;Westfold,225,150;Ithilien,592,254;Cair Andros,518,177;Belfalas,273,463;Amon Hen,467,69;Rauros,502,92;Mordor Southlands,890,300;Dagorlad,660,77;Orthanc,114,60')
extend(5,"Dimrill Dale,252,416;Mirrormere,263,397;Long Lake,754,257;River Running,829,300;Rhovanion,700,375;Redhorn Gate,217,367;Fanuidhol,199,390;Zirakzigil,173,399;Caras Galadhon,342,444;")
addMap('جهان آردا','M-5 81L68 68 120 37 167 61 198 51 214 94 192 139 209 163 181 198 199 225 192 269 218 305 197 360 170 405 184 428 159 474 112 518 78 510 19 538 -4 506Z M169 68L236 21 309 26 367 43 433 28 492 58 438 104 382 78 311 60 256 43 205 96Z M385 65L392 105 383 125 399 150 430 158 446 172 472 171 464 194 516 207 543 254 559 262 555 307 576 342 582 394 596 439 635 500 691 540 734 527 782 500 791 426 765 363 788 311 841 271 830 242 864 192 822 131 783 103 750 54 644 44 594 22 532 53 473 35Z M334 247L352 280 394 271 365 303 377 338 336 316 302 345 312 301 281 277 323 277Z M218 262l23 -9 8 15 -16 19 -21 -5Z M1010 31L953 73 940 132 961 207 926 265 937 331 902 410 934 476 951 570 1010 603Z',
 'Endor,696,229;Aman,105,219;Valinor,99,302;Araman,163,114;Helcaraxe,267,46;Tol Eressea,233,268;Numenor,337,296;Belegaer,352,414;Beleriand,426,130;Lindon,475,158;Eriador,510,147;Rhovanion,595,140;Rohan,552,209;Gondor,566,247;Mordor Southlands,615,225;Harad,647,374;Rhun,703,175;Khand,676,281;Cuivienen,776,199;Hildorien,764,274;Oronto,963,319;Ekkaia,858,540;Forodwaith,568,69;Mountains of the East,808,180;Umbar,573,323',
 '168,82 135,171 170,275 141,398 105,449|460,90 479,190|552,79 543,176 551,201|605,248 589,204 652,195|757,102 795,186 812,213|541,240 582,241',
 'M572 95Q546 176 583 223L561 269M614 110L677 161M640 468Q738 399 698 315L750 253',[[95,248,41,122],[593,148,22,47],[504,150,22,21],[691,445,47,59]],'نمای ترکیبی چند عصر. بلریاند عمدتاً در پایان دوران اول زیر آب رفت و نومه‌نور پس از آن پدید آمد. خشکی شرقی و زادگاه‌ها تقریبی‌اند.')
addMap('آمان','M-10 -10H790L703 73 696 125 628 220 673 259 638 294 701 375 649 425 568 489 522 620H-10Z M729 277l67 -12 36 32 -40 52 -77 -30Z',
 'Valinor,327,297;Araman,644,100;Avathar,558,478;Taniquetil,557,325;Ilmarin,566,302;Formenos,354,125;Valmar,382,254;Ezellohar,362,282;Mahanaxar,408,279;Pelori,542,184;Calacirya,535,258;Tuna,572,240;Tirion,591,264;Alqualonde,647,182;Eldamar,662,290;Tol Eressea,768,297;Avallone,819,309;Halls of Mandos,118,195;Lorien of Aman,229,362;Belegaer,880,405;Helcaraxe,819,51',
 '590,0 545,133 513,232|527,282 561,338 476,486 453,582','M224 231Q374 366 574 275L658 261',[[236,331,68,93],[426,150,55,36],[109,464,73,46]],'والینور در غرب کوه‌های پلوری است. تالارها و باغ‌ها به‌صورت نسبی نمایش داده می‌شوند.')
for(const [title,list,extra,note] of [
 ['دوران دوم',[50,49,44,46,47,55,45,59,503,61,469,470,459,442,490,510,512,507,434,435,491,57,492],'Ost-in-Edhil,437,214;Lond Daer,243,324;Arnor,315,109;Annuminas,230,93;Dagorlad,774,327;Rhun,934,208;Umbar,607,554','مکان‌های شاخص در طول دوران دوم. ریوندل پس از سقوط ارگیون و قلمروهای تبعیدی پس از غرق نومه‌نور شکل گرفتند.'],
 ['دوران چهارم',[51,46,61,50,55,56,57,58,59,44,47,52,54,465,481,493,435,470,459,442,443,444,456,496,512,476,483,497,496,491,460,490,464],'Annuminas,230,93;Ithilien,726,416;Dale,784,90;Dol Amroth,503,487;Pelargir,605,504;Aglarond,443,422;Tower Hills,207,159;Umbar,607,554','بازسازی شمال و جنوب در زمان اله‌سار. جنگل سیاه به ارین لاسگالن تغییر نام داد. برج تاریک ویران شده بود.']
]){
 let c=charts[0],a=[...c.points.filter(p=>list.includes(p[0])),...pins(extra)]
 charts.push({...c,title,points:a.filter(([id],i)=>a.findIndex(p=>p[0]===id)===i),note})
}
addMap('گذرگاه‌های موریا','M0 0H1000V600H0Z',"Doors of Durin,167,325;Sirannon,54,366;West Pool,101,315;Twenty-first Hall,464,215;Chamber of Mazarbul,550,171;Second Hall,655,333;Bridge of Khazad-dum,732,333;East-gate,820,321;Dimrill Dale,901,337;Mirrormere,905,438;Durin's Stone,849,411;Endless Stair,454,405;Durin's Tower,418,62;Zirakzigil,355,69;The First Deep,537,516;Moria,346,294",
 '192,140 359,53 548,119 761,76 931,188','M5 394T106 315M850 448q55 -56 99 0t-99 0',[],'برش شماتیک مسیر غرب به شرق، با ارتفاع نسبی. شاخهٔ عمودی، راه پلکان تا قله را نشان می‌دهد. این طرح نقشهٔ طبقات نیست.')
addMap('شرق و جنوب','M0 0H1000V600H295L259 533 191 456 209 394 164 320 105 285 48 294 0 244Z',
 'Rhun,578,126;Sea of Rhun,455,116;Dorwinion,388,82;Khand,499,299;Harad,323,413;Umbar,183,415;Near Harad,286,363;Far Harad,401,533;Harondor,204,324;Harnen,218,351;Poros,212,293;Gondor,111,251;Mordor Southlands,326,224;Sea of Nurnen,379,255;Ephel Duath,241,236;Ered Lithui,329,161;Udun,264,185;Isenmouthe,291,201;Morgai,266,247;Sammath Naur,316,216;Tower of Cirith Ungol,227,216;Mountains of the East,860,143;Cuivienen,777,133;Hildorien,823,276;Nurn,381,290;Black Gate,243,173;Ithilien,198,224;Osgiliath,162,234;Minas Tirith,136,244;Mount Doom,308,234;Barad-dur,354,195;Gorgoroth,317,260',
 '436,165 248,168 231,249 266,271 390,310|875,23 852,139 891,277|32,237 136,249','M142 0Q96 186 164 236L113 303M269 269L191 302L151 290M294 301L227 358L171 370M310 9L447 109',[[157,93,44,95],[601,464,97,68]],'فاصله‌ها و گسترهٔ هاراد و رون قطعی نیست. نشان‌های کوئی‌وینن و هیلدورین به دوران کهن مربوط‌اند.')
extend(6,'Annuminas,492,128')
extend(3,'Forochel,340,54')
extend(4,"Shelob's Lair,655,298")
extend(0,"Weathertop,372,166;Bag End,218,125;Trollshaws,426,151;Prancing Pony,345,196;Goblin-town,542,125;Tower of Cirith Ungol,814,441;Henneth Annun,712,386;Gorgoroth,839,399;Gap of Rohan,465,378;Dunharrow,531,429;Westfold,513,362")
// The overlay is a schematic locator, independent of the chosen age.
const terrainCache=new Map()
function relief(m){
 if(terrainCache.has(m))return terrainCache.get(m)
 const chart=charts[m]
 let base=terrain(chart)
 if(m===10)base+='<path d="M167 325L303 326 366 242 464 215 550 171 594 264 655 333H746L820 321L901 337M418 62L454 405 537 516M445 310L381 462 249 497" stroke="#735643" stroke-width="13" fill="none" stroke-linejoin="round" opacity=".72"/>'
 if(m===11)base+='<path d="M408 88l57 -26 35 48 -48 61 -34 -13Z M350 257l33 -27 38 14 -9 26 -45 4Z" fill="url(#sea)" stroke="#4e8995"/>'
 if(m===6)base+='<g class="ocean"><path d="M370 90L425 122 419 161 477 199 480 89 423 63Z" fill="#945e4b" opacity=".23"/><path d="M316 275L345 310 372 288" fill="none" stroke="#735643" stroke-dasharray="3 3"/></g>'
 if([0,8,9].includes(m))base+='<path d="M217 130L219 197 282 215 301 133Z M444 357L512 315 632 373 637 421 536 440 449 390Z M766 363L880 330 993 342V508L822 515 758 458Z" fill="#9d6744" fill-opacity=".08" stroke="#895e44" stroke-dasharray="6 5" opacity=".72" class="borders"/>'
 terrainCache.set(m,base);return base
}
aliases[403]=(aliases[403]||'')+' Tol-in-Gaurhoth جزیرهٔ گرگینه‌ها'
aliases[577]=(aliases[577]||'')+' Middle-earth Arda آردا'
let mapEn=false,mapPaper='paper'
const geoName=(id,m)=>mapEn?({8:{57:'Minas Anor',492:'Minas Ithil'},9:{54:'Eryn Lasgalen'}}[m]?.[id]||data[id][2].split(' Southlands')[0]):({8:{57:'میناس آنور',492:'میناس ایتیل'},9:{54:'ارین لاسگالن'}}[m]?.[id]||data[id][1].split(' / ')[0])
function mapControls(m,chart,vp,svg,scale){
 const bar=document.createElement('div')
 bar.className='mapTools second'
 bar.innerHTML='<input type="search" id="geo" aria-label="یافتن روی نقشه" placeholder="یافتن مکان…"><button class="pill" id="lang">'+(mapEn?'فا':'EN')+'</button><button class="pill" id="mapShade">رنگ</button><button id="expand" class="pill">تمام‌نما</button>'
 vp.before(bar);let popup=document.createElement('div');popup.className='geolist';bar.after(popup)
 $('geo').oninput=e=>{let q=clean(e.target.value);popup.innerHTML=!q?'':charts.flatMap((c,j)=>c.points.filter(([i])=>clean(data[i][1]+data[i][2]+(aliases[i]||"")+geoName(i,j)).includes(q)).map(([i])=>'<a class="chip" href="#atlas/'+j+',-1,0,'+i+'">'+data[i][1]+' · '+c.title+'</a>')).slice(0,8).join('')}
 $('lang').onclick=()=>{mapEn=!mapEn;atlas(atlasRoute.hash.split('/')[1])}
 vp.dataset.paper=mapPaper
 $('expand').textContent=main.classList.contains('fullmap')?'بازگشت':'تمام‌نما'
 if(main.classList.contains('fullmap'))main.scrollTop=0
 $('mapShade').onclick=()=>{mapPaper=({paper:'night',night:'white',white:'paper'})[mapPaper];vp.dataset.paper=mapPaper}
 $('expand').onclick=()=>{let full=main.classList.toggle('fullmap');$('expand').textContent=full?'بازگشت':'تمام‌نما';resizeMap()}
 vp.onwheel=e=>{if(e.ctrlKey||e.altKey||e.shiftKey){e.preventDefault();scale(e.deltaY>0?-.23:.23)}}
 let orig
 const pinch=e=>Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY)
 vp.addEventListener('touchstart',e=>{if(e.touches.length===2)orig=pinch(e)},{passive:true})
 vp.addEventListener('touchmove',e=>{if(e.touches.length===2&&orig){e.preventDefault();let d=pinch(e);scale((d-orig)/190);orig=d}},{passive:false})
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&main.classList.contains('fullmap'))$('expand').click()})
