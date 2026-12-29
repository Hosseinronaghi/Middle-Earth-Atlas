'use strict'
const viewMark='مناظر اطلس',isView=k=>/^(?:land|view44_)\d+$/.test(k)
for(const id of land42){
 const k='land'+id
 photos[k]=[data[id][1],'img/'+k+'.webp','index.html#item/'+id,'چشم‌انداز خیال‌پردازانه','اطلس ۴.۲ · هوش مصنوعی']
 profileImages[id]=[k];topics[k]=[id];verified[k]=viewMark;artist[k]='تصویرسازی مکان با هوش مصنوعی'
}
milestones.push(['۴.۲.۰','روایت‌ها و تبارها','۱۵۲ چشم‌انداز تازه، زندگی‌نامه‌ها، مسیر خویشاوندی و ارجاع به فصل‌ها','refs'])
const roles42={0:'بانوی لورین و نگهبان ننیا، از خاندان فینارفین.',1:'نیمه‌الف، بنیان‌گذار ریوندل و نگهبان ویلیا.',2:'از ایستاری، مشهور به میتراندیر و گندالف خاکستری.',3:'سازندهٔ حلقهٔ یگانه و فرمانروای موردور.',4:'پسر الندیل و نیای شاهان شمال.',5:'بنیان‌گذار پادشاهی‌های دونه‌داین در تبعید.',6:'شاه بزرگ نولدور در لیندون و از رهبران اتحاد آخر.',7:'کشتی‌ساز بندرگاه‌های خاکستری و نخستین نگهبان ناریا.',13:'اسمیگل، یابندهٔ راز راه پنهان به موردور و حامل پیشین حلقه.',33:'همسر گالادریل و فرمانروای لورین.',35:'شاه خزد‌دوم هنگام پیوند آهنگران با ارگیون.',36:'چهارمین شاهِ همنام دورین بی‌مرگ.',38:'وارث نومه‌نور و دختر تارپالانتیر.',43:'میزبان هابیت‌ها در مرز جنگل کهن و بلندی‌های گورپشته.',201:'نوهٔ فارامیر که روایت زندگی آراگورن و آرون به او نسبت داده شده است.',237:'آخرین دورین در سنت مردم خزد‌دوم.',366:'نگهبان ارگ میناس تیریت و دوست پیپین.'}
for(const [k,v] of Object.entries(roles42))data[k][4]=v
bios[15][5]='۲۹۹۴ دوران سوم'
const mates42={},sibs42={},kin42={},order42={},cross42={},edge42=(a,b,s)=>{(kin42[a]??={})[b]=s}
function pair42(a,b,s,t=s){edge42(a,b,s);edge42(b,a,t)}
for(let [a,b] of [[233,236],[253,237],[379,201],[886,887]]){
 bios[a][3]=bios[a][3].filter(x=>x!==b);bios[b][2]=bios[b][2].filter(x=>x!==a)
}
const spouse42=(a,b)=>{
 for(let [i,j] of [[a,b],[b,a]])(mates42[i]??=new Set()).add(j)
 pair42(a,b,'همسر')
}
for(let k of Object.keys(bios)){
 let i=+k,p=bios[k][2]
 if(p.length===2)spouse42(...p)
 for(let j of p)pair42(i,j,'والد','فرزند')
}
for(let [a,b] of [[43,899],[98,99],[101,102],[103,104],[105,106],[108,109],[110,111],[38,39],[25,312],[316,911],[904,905],[700,701],[756,757],[759,760],[804,805]])spouse42(a,b)
function kinGroup42(g,label='خواهر یا برادر'){
 for(let i of g)for(let j of g)if(i!==j){
  if(label==='خواهر یا برادر')(sibs42[i]??=new Set()).add(j)
  edge42(i,j,label)
 }
}
for(let b of Object.values(bios))kinGroup42(b[3])
for(let g of [[151,152,153],[197,199,704],[302,307,901],[922,923,924],[271,272]])kinGroup42(g)
for(let g of [[98,112],[103,105,107],[110,109],[102,111]])kinGroup42(g,'هم‌تبار در اندیشهٔ ایلوواتار')
for(let [a,b,x,y] of [[28,201,'نوه','پدربزرگ'],[697,199,'نوه','پدربزرگ'],[697,197,'نوه','پدربزرگ'],[697,704,'نوه','پدربزرگ'],[845,844,'خواهرزاده','دایی'],[827,830,'خواهرزاده','دایی'],[846,845,'نوه','پدربزرگ'],[840,837,'نتیجه','پدرِ مادربزرگ'],[889,342,'از نسل او','از نیاکان'],[270,271,'خویشاوند','خویشاوند'],[270,272,'خویشاوند','خویشاوند'],[927,929,'جفت','جفت'],[883,884,'دلداده','دلداده'],[115,696,'دلداده','دلداده'],[147,197,'دلداده','دلداده']]){
 (cross42[a]??=[]).push([b,x]);(cross42[b]??=[]).push([a,y])
 if(!['دلداده','خویشاوند'].includes(x))pair42(a,b,x,y)
}
const adaptKin42={}
for(let [a,b,r,s] of [[35,36,'پسر در سریال','پدر در سریال'],[36,37,'همسر در سریال','همسر در سریال'],[19,282,'دختر در فیلم','پدر در فیلم'],[19,283,'دختر در فیلم','پدر در فیلم'],[281,282,'خواهر در فیلم','برادر در فیلم'],[281,283,'خواهر در فیلم','برادر در فیلم'],[282,283,'خواهر در فیلم','خواهر در فیلم'],[267,268,'برادر در فیلم','برادر در فیلم'],[268,269,'برادر در فیلم','برادر در فیلم'],[267,269,'برادر در فیلم','برادر در فیلم']]){
 (adaptKin42[a]??=[]).push([b,r]);(adaptKin42[b]??=[]).push([a,s])
}
for(let [title,seq] of dyn42)seq.forEach((id,j)=>{if(typeof id==='number')order42[id]=[title,seq[j-1],seq[j+1]]})
// Keep all old tree addresses stable. Rebuild parent nodes from the audited data.
function branch42(group,cs){
 const rows=families[group][1]
 for(let i of cs){
   const p=bios[i][2]; if(!p.length)continue
   const row=rows.find(([ps])=>ps.length===p.length&&ps.every(a=>p.includes(a)))
   if(!row)rows.push([[...p],[i]])
   else if(!row[1].includes(i))row[1].push(i)
 }
}
families.forEach(([title,rows],j)=>{families[j][1]=[];branch42(j,rows.flatMap(r=>r[1]))})
for(let [j,cs] of [[0,[130,131,737,738]],[3,[238,239,240,241,242,243,244,257,256]],[4,[212,213,873,...span(214,226)]],[5,[230]],[8,[365,375]],[11,[921,905,...span(912,920)]],[12,[703,705,706,708,717,722]],[13,[723,725,727,196]],[14,[701]],[23,[846]]])branch42(j,cs)
for(let [title,cs] of [['خاندان گویلین',[172,173]],['آهنگران و خاندان نارگوتروند',[149,131,113,...span(132,138),34]],['ورونوه و دریانوردان',[171,118,1,202]],['میم و پسرانش',[259,260]],['فرزندان بور و اولفانگ',[734,735,736,751,752,753]],['جنگل و سرزمین سبز',[755,17,11]],['آزوگ و بولگ',[275]],['کلاغان اره‌بور',[277]],['کارگزاران پس از صلح',[843,373,842,841,840,839,838]],['تا پایان کارگزاری',[836,835,834,833,832,831,365,32,27,28,379]],['ائوتئود و همسایگان روهان',[886,322,891]],['دودمان آندونیه',[230,5,4,232,358,359]],['نوادگان هالمیر',[189,193,718,723,725,727,196,719,720,721]]]){
 families.push([title,[]]);branch42(families.length-1,cs)
}
for(let j=0;j<families.length;j++)for(let i of families[j][1].flat(2))(familyIndex[i]??=new Set()).add(j)
const pages42={}
for(let [id,ls] of Object.entries(refs42))for(let code of ls)(pages42[code]??=[]).push(+id)
const sourceLabel42=c=>sources42[c].join(' · ')
const isScreen42=i=>i===96||standaloneAdaptations.has(+i)
const format42=i=>(refs42[i]||[]).map(sourceLabel42).join('، ')
const screenText42=(i,j)=>screens42[i]?.[j]||(typeof cast43!=='undefined'&&roles43(i).filter(r=>(+r[1][0]>=6)===!!j).map(([id,s])=>work43(s)+(id?' · '+actors43[id][0]:'')).join('، '))||(!bios[i]&&i!==96?'برای این مدخل تطبیق مستقلی ثبت نشده است.':'')||(j===0?'در شش فیلم جکسون نقش مستقلی برای این شخصیت ثبت نشده است.':'تا پایان فصل سوم حضور مستقلی ثبت نشده است.')
const refButtons42=i=>(refs42[i]||[]).map(c=>'<a class="source42" href="#refs/'+c+'"><small>'+sources42[c][0]+'</small><b>'+sources42[c][1]+'</b></a>').join('')
function refBlock42(i){
 if(!refs42[i])return ''
 return '<div class="refblock42"><div class="line"><h3>برای مطالعه در کتاب</h3><a class="link" href="#refs">همهٔ فصل‌ها</a></div><div class="refgrid42">'+refButtons42(i)+'</div><small>این بخش‌ها برای دنبال کردن داستان، تبار یا زمینهٔ تاریخی مدخل انتخاب شده‌اند. نام برخی شخصیت‌ها فقط در جدول‌ها و یادداشت‌ها می‌آید.</small></div>'
}
const listLinks42=ls=>[...(ls||[])].map(linkId).join(' ')
const labelled42=ls=>(ls||[]).map(([i,t])=>'<span>'+t+' '+linkId(i)+'</span>').join(' ')
function relative42(i){
 const r=order42[i],display=x=>Number.isInteger(x)?linkId(x):x||''
 let s=[['همسر',listLinks42(mates42[i])],['خواهر و برادر',listLinks42(sibs42[i])],['پیوندهای دیگر',labelled42(cross42[i])],['فقط در اقتباس',labelled42(adaptKin42[i])]]
 const grands=[...new Set(bios[i][2].flatMap(x=>bios[x][2]))],young=[...new Set(bios[i][3].flatMap(x=>bios[x][3]))]
 if(grands.length)s.push(['پدربزرگ و مادربزرگ',listLinks42(grands)])
 if(young.length)s.push(['نوه‌ها',listLinks42(young)])
 if(r)s.push(['پیش و پس از او',r[0]+'<br>'+(r[1]!==undefined?'پیش از او '+display(r[1])+' ':'')+(r[2]!==undefined?'پس از او '+display(r[2]):'')])
 return s.filter(x=>x[1]).map(x=>'<div><dt>'+x[0]+'</dt><dd>'+x[1]+'</dd></div>').join('')
}
function media42(i){
 return '<section class="sheet media42"><h2>کتاب و اقتباس‌ها</h2><div class="panel42"><h3>کتاب</h3><p>'+(isScreen42(i)?'همتای نام‌داری در متن اصلی ندارد.':([...new Set(refs42[i].map(c=>sources42[c][0]))].join('، ')+(bios[i]?' · زندگی‌نامه بر پایهٔ روایت‌های مکتوب':'')))+'</p></div>'+[0,1].map((j)=>'<div class="panel42"><h3>'+(j?'سریال حلقه‌های قدرت':'فیلم‌های هابیت و ارباب حلقه‌ها')+'</h3><p class="'+(screens42[i]?.[j]?'':'muted')+'">'+screenText42(i,j)+'</p></div>').join('')+'<small>دامنهٔ بررسی شامل شش فیلم پیتر جکسون و نسخه‌های بلند آن‌ها و سه فصل نخست سریال است. ثبت نشدن نقش، حضور گذرا یا اشاره به نام را رد نمی‌کند.</small>'+refBlock42(i)+'</section>'
}
function momentsBlock42(i){
 const times=moments42[i]||[]
 if(!times.length)return ''
 return '<details class="life42"><summary>رویدادهای مرتبط در گاه‌شمار · '+num(times.length)+'</summary>'+times.map(k=>{
   const e=events4[k]
   return '<div><small>'+ages[e.a][0]+' · '+e.y+'</small><br>'+(i===e.i?e.n:'<a href="#item/'+e.i+'">'+e.n+' <svg class="go45" aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M15 5 L8 12 L15 19"/></svg></a>')+'</div>'
 }).join('')+'<a href="#time" class="link">همهٔ دوران‌ها</a></details>'
}
function intro42(i){
 let txt=notes42[i],ext=essays[i]
 return '<h3>'+(isScreen42(i)?'سرگذشت در اقتباس':'زندگی‌نامه')+'</h3><p>'+txt+'</p>'+(ext?'<details><summary>یادداشت تکمیلی اطلس</summary><p>'+ext+'</p></details>':'')+life44(i)+(Object.keys(kin42[i]||{}).length?'<a class="pill" href="#kinship/'+i+'">یافتن مسیر خویشاوندی</a>':'')
}
function trail42(start){
 let a=Number(start)
 if(!kin42[a])a=10
 const queue=[a],via={[a]:-1}
 for(let i of queue)for(let j of Object.keys(kin42[i]||{}).map(Number))if(via[j]===undefined){via[j]=i;queue.push(j)}
 const choose=queue.slice(1).sort((x,y)=>data[x][1].localeCompare(data[y][1],'fa'))
 main.innerHTML='<div class="center"><button class="link" onclick="goBack()">بازگشت</button><h1>مسیر خویشاوندی</h1><p>از '+linkId(a)+' تا یکی از '+num(choose.length)+' نفر متصل در تبارنامه‌های کتاب. پیوندهای ازدواج هم در مسیر به حساب می‌آیند.</p><section class="sheet"><label for="relfind">جست‌وجوی نام فارسی یا انگلیسی</label><input class="relinput" type="search" id="relfind"><select class="relinput" aria-label="خویشاوند مقصد" id="relto"></select><div id="relroute"></div></section><small>کوتاه‌ترین مسیر ثبت‌شده نشان داده می‌شود. پیوندهای ویژهٔ فیلم و سریال در این مسیر نیستند.</small></div>'
 const draw=()=>{
  let n=$('relto').value
  if(!n){$('relroute').textContent='نامی با این مشخصات در شبکهٔ این خاندان پیدا نشد.';return}
  let path=[+n]
  while(path[0]!==a)path.unshift(via[path[0]])
  $('relroute').innerHTML=path.map((p,j)=>(j?'<div class="step42">↓ '+kin42[path[j-1]][p]+'</div>':'')+'<a class="relative42" href="#item/'+p+'">'+img('face'+p)+'<b>'+data[p][1]+'</b><small dir="ltr">'+data[p][2]+'</small></a>').join('')+'<a class="link" href="#kinship/'+n+'">شروع از '+data[n][1]+'</a>'
 }
 const refresh=()=>{
  let q=clean($('relfind').value)
  $('relto').innerHTML=choose.filter(n=>clean(data[n][1]+data[n][2]+(aliases[n]||'')).includes(q)).map(n=>'<option value="'+n+'">'+data[n][1]+' · '+data[n][2]+'</option>').join('')
  draw()
 }
 $('relto').onchange=draw;$('relfind').oninput=refresh;refresh()
}
function library42(sub){
 const c=Object.hasOwn(sources42,sub)?sub:null
 const books=[...new Set(Object.values(sources42).map(v=>v[0]))]
 main.innerHTML='<div class="center"><div class="line"><button class="link" onclick="goBack()">بازگشت</button><a class="link" href="#books">همراه کتاب‌ها</a></div><h1>'+(c?sources42[c][1]:'نمایهٔ فصل‌ها')+'</h1><p>'+(c?sources42[c][0]+' · '+num(pages42[c].length)+' مدخل مرتبط':'نام فصل یا ضمیمه را پیدا کنید و پرونده‌های مرتبط را کنار هم بخوانید. شمارهٔ دفتر و فصل در ترجمه‌های مختلف از شمارهٔ صفحه پایدارتر است.')+'</p>'+(c?'<a class="pill" href="#refs">فهرست کامل</a>':'<select class="relinput" id="selectBook" aria-label="کتاب"><option value="">همهٔ کتاب‌ها</option>'+books.map(b=>'<option>'+b+'</option>').join('')+'</select>')+'<input class="relinput" type="search" id="findRef" aria-label="جست‌وجو در نمایه" placeholder="'+(c?'جست‌وجوی مدخل':'جست‌وجوی فصل یا کتاب')+'"><div id="refresult" class="refgrid42"></div></div>'
 const run=()=>{
   const q=clean($('findRef').value).replace(/[۰-۹]/g,n=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(n)),book=$('selectBook')?.value
   const results=c?pages42[c].filter(i=>clean(data[i].slice(0,3).join(' ')).includes(q)).map(i=>'<a class="source42" href="#item/'+i+'"><small>'+data[i][0]+'</small><b>'+data[i][1]+'</b><small dir="ltr">'+data[i][2]+'</small></a>'):Object.keys(sources42).filter(k=>(!book||book===sources42[k][0])&&clean(sourceLabel42(k)).replace(/[۰-۹]/g,n=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(n)).includes(q)).map(k=>'<a href="#refs/'+k+'" class="source42"><small>'+sources42[k][0]+'</small><b>'+sources42[k][1]+'</b><small>'+num(pages42[k].length)+' مدخل</small></a>')
   $('refresult').innerHTML=results.join('')||'<p>موردی پیدا نشد.</p>'
 }
 $('findRef').oninput=run;if(!c)$('selectBook').onchange=run;run()
}
features.refs=['نمایهٔ فصل‌ها','منابع و پرونده‌های مرتبط',features.books[2],library42]
features.kinship=['خویشاوندی','مسیر میان دو شخصیت',features.tree[2],trail42]
