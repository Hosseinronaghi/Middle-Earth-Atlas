'use strict'
for(const [i,x] of data.entries())if(!names413[i])names413[i]=x[1]
milestones.push(['۴.۱۵.۰','روایت‌های پیوستهٔ آردا','۳۰ فصل، پرسش‌های مستند، سرگذشت‌ها و میدان‌های جنگ','cosmos'])
Object.assign(books413,refs415)
const list415=s=>s.split(' ').map(Number)
const unique415=a=>[...new Set(a)]
const work415=(kind,heading,body,ref)=>[kind,heading,body,Array.isArray(ref)?ref:ref.split(' ')]
const ids415=(a,k)=>a.ids=unique415([...a.ids,...k])
const origin415=(k,id)=>k+'-'+id
// Preserve paragraph anchors that older readers stored as numeric positions.
for(const [k,a] of Object.entries(tales413)){
 a.anchors=a.parts.map((_,n)=>origin415(k,n))
 a.origins=[]
}
extended415.forEach(([h,t,src,map,r],j)=>{
 const a=tales413['w'+(j+1)]
 a.parts.push(work415(1,h,t,src));a.anchors.push('w'+(j+1)+'-case')
 a.map415=+map;a.route415=+r
})
world415.forEach(([name,title,en,ids,links,refs,...p],j)=>{
 const k='w'+(21+j),[map415,route415]=list415(links)
 const a=tales413[k]={name,title,en,g:5,ids:list415(ids),parts:[],map415,route415,anchors:[],origins:[],path:[p[0],p[2],p[4]],other:en}
 for(let n=0;n<p.length;n+=2){
  a.parts.push(work415(n<6?0:1,p[n],p[n+1],refs))
  a.anchors.push(k+'-scene'+n/2)
 }
})
// Narrative cuts link a person's decisions to other witnesses. Preserve the original source
// notes of each passage and explicitly name the source of a shared scene.
const studies415={
 689:[22,11,29],112:[22,25,29],98:[23,9,2],99:[4,16,2],100:[1,6,15],101:[22,15,11],121:[13,12,16],730:[23,9,24],3:[23,17,27],2:[24,21,27],
 113:[16,19,26],114:[13,8,19],115:[13,14,19],151:[28,16,13],116:[16,26,19],117:[26,16,14],120:[19,29,8],119:[19,29,20],158:[16,14,6],118:[16,14,6],
 202:[14,18,5],39:[18,23,5],5:[27,18,6],4:[17,18,27],6:[20,17,18],34:[17,22,28],7:[13,24,30],0:[20,17,16],1:[14,21,30],22:[14,26,30],
 16:[15,12,28],18:[6,15,9],9:[20,17,30],13:[17,19,21],10:[21,17,30],24:[16,17,30],25:[21,19,30],26:[27,24,30],11:[28,15,30],23:[15,28,30],
 8:[12,24,26],12:[24,22,27],21:[27,14,30],27:[17,27,19],28:[17,27,30],32:[27,19,5],29:[19,28,30],30:[19,5,30],31:[19,30,28],950:[17,19,8]
}
const cuts415={}
for(const [id,[h,t,src,h2,t2,src2]]of Object.entries(lives415)){
 const k='l'+id,a=tales413[k],last=a.parts.findIndex(p=>p[0]!==0)
 const core=a.parts.slice(1,last-1),remaining=a.parts.slice(last)
 const parts=[work415(0,h,t,src),...core,work415(0,h2,t2,src2)]
 const anchors=[k+'-opening',...a.anchors.slice(1,last-1),k+'-closing']
 a.legacy=[anchors[0],...anchors.slice(1,-1),anchors.at(-1),...a.anchors.slice(last)]
 a.parts=parts.concat(remaining);a.anchors=anchors.concat(a.anchors.slice(last))
 const [question,body,refs]=turns415[id]
 a.parts.push(work415(1,question,body,refs));a.anchors.push(k+'-turn')
 a.coreCount=a.parts.length
 a.title=h+' · '+h2
 cuts415[k]=parts.map((p,j)=>[p,anchors[j]])
 for(const ch of studies415[id])ids415(tales413['w'+ch],[+id])
}
for(const [id,ch]of Object.entries(studies415)){
 const k='l'+id,a=tales413[k]
 // Two reading modes: close biography or the full interleaved account.
 const names=a.readAlong.filter(n=>n[0]==='l')
 const sources=unique415([...names,...ch.map(n=>'w'+n),...a.readAlong])
 const add=(key,p,ref)=>{
  a.origins[a.parts.length]=key
  a.anchors.push(k+'-via-'+ref)
  a.parts.push([0,p[1],p[2],p[3]])
 }
 for(const key of sources){
  if(key[0]==='l'){
   const options=cuts415[key],match=options.filter(([p])=>p[2].includes(a.name.split(' ')[0]))
   const take=match.length>=2?match:options
   for(const [p,ref] of take.slice(0,3))add(key,p,ref)
  }else{
   const v=tales413[key]
   for(const [j,p]of v.parts.entries())if(!p[0])add(key,p,v.anchors[j])
  }
  if(a.parts.reduce((n,p)=>n+p[2].trim().split(/\s+/).length,0)>=1550)break
 }
}
function sourceLink415(k){
 return '<a class="via415" href="'+href414(k)+'">'+(k[0]==='l'?'روایت موازی · ':'زمینهٔ جهان‌شناختی · ')+esc(tales413[k].name)+' ←</a>'
}
function links415(a){
 const m=a.map415,r=tours411[a.route415],events=unique415(a.ids.flatMap(i=>forItem44.get(i)||[])).filter(n=>!times44[n].station414&&times44[n].a<5&&!(n in merged47)&&times44[n].ids.filter(i=>a.ids.includes(i)).length>=2).sort(orderTimes44)
 return flow411(a411('atlas/'+m+',-1','نقشهٔ '+charts[m].title)+route416(a)+a411('time','گاه‌شمار'),'کاوش فصل')+(events.length?'<details class="tr-toc"><summary>رخدادهای مشترک شخصیت‌های فصل</summary>'+events.slice(0,10).map(n=>a411('time/e'+n,times44[n].y+' · '+times44[n].n)).join('')+'</details>':'')
}
edit416()
edit417()
const qa415=Object.entries(tales413).flatMap(([k,a])=>a.parts.flatMap(([kind,title,body,refs],n)=>kind===1?[{k,n,title,body,refs}]:[]))
function questionsLink415(){return '<div class="flow">'+a411('cosmos/questions','رازها و پرسش‌های آردا · '+num(qa415.length)+' پرسش ←')+'</div>'}
function questions415(){
 document.title='رازها و پرسش‌های آردا | اطلس'
 main.innerHTML='<div class="tr-root tr-read"><div class="flow">'+a411('cosmos','۴۵ فصل جهان‌شناسی')+a411('people','شخصیت‌ها')+'</div><h1>رازها و پرسش‌های آردا</h1>'+(protect()?'<button data-action="unlock" class="pill">نمایش پرسش‌ها و پاسخ‌ها</button>':'<div class="tr-bar"><input id="ask415" type="search" placeholder="نام یا بخشی از پرسش" aria-label="جست‌وجوی پرسش"><select id="type415" aria-label="نوع پرسش"><option value="">همه</option><option value="w">جهان‌شناسی</option><option value="l">شخصیت‌ها</option>'+clusters419.map(([label],i)=>'<option value="c'+i+'">'+label+'</option>').join('')+' </select></div><p id="total415" aria-live="polite"></p><div id="answers415"></div>')+'</div>'
 if(protect())return
 function draw(){
  const q=warFind414($('ask415').value)
  const type=$('type415').value
  const list=qa415.filter(x=>(type.startsWith('c')?x.k.startsWith('w')&&clusters419[+type.slice(1)][1].includes(+x.k.slice(1)):x.k.startsWith(type))&&warFind414([x.title,x.body,tales413[x.k].name,tales413[x.k].en].join(' ')).includes(q))
  $('total415').textContent=num(list.length)+' پاسخ'
  $('answers415').innerHTML=list.map(x=>'<details class="tr-qa"><summary><small>'+esc(tales413[x.k].name)+'</small>'+esc(x.title)+'</summary><p>'+esc(x.body)+'</p><small>'+x.refs.map(k=>esc(books413[k])).join(' · ')+'</small><div>'+remember414(x.k,x.n,'در متن بخوانید ←')+'</div></details>').join('')||'عبارت کوتاه‌تری را جست‌وجو کنید.'
 }
 $('ask415').oninput=$('type415').onchange=draw;draw()
}
function exportReader415(){
 const {size,height,pos,marks,last}=settings414
 const anchors={}
 for(const k of Object.keys(tales413)){
  const a=tales413[k].anchors,p=pos[k],m=marks[k]||[]
  if(a[p]||m.length)anchors[k]={pos:a[p]||null,marks:m.map(n=>a[n]).filter(Boolean)}
 }
 return {edition:417,size,height,pos,marks,last,anchors}
}
function validReader415(x){
 const dict=v=>!!v&&typeof v==='object'&&!Array.isArray(v)
 const valid=(k,n)=>Number.isInteger(n)&&n>=0&&n<tales413[k].parts.length
 return dict(x)&&[415,416,417].includes(x.edition)&&[16,18,20,22,24].includes(x.size)&&[1.8,2.15,2.5].includes(x.height)&&(!x.last||Object.prototype.hasOwnProperty.call(tales413,x.last))&&['pos','marks','anchors'].every(t=>dict(x[t])&&Object.keys(x[t]).every(k=>Object.prototype.hasOwnProperty.call(tales413,k)))&&Object.entries(x.pos).every(([k,n])=>valid(k,n))&&Object.entries(x.marks).every(([k,v])=>Array.isArray(v)&&v.length<=tales413[k].parts.length&&v.every(n=>valid(k,n)))&&Object.entries(x.anchors).every(([k,v])=>dict(v)&&(!v.pos||tales413[k].anchors.includes(v.pos))&&Array.isArray(v.marks)&&v.marks.every(z=>tales413[k].anchors.includes(z)))
}
function migrate415(){
 const s=settings414
 for(const [k,a]of Object.entries(tales413)){
  const saved=s.anchors?.[k]
  const old=n=>s.edition===417?n:s.edition===415&&a.pre416?a.anchors.indexOf(a.pre416[n]):!s.edition&&a.legacy?a.anchors.indexOf(a.legacy[n]):a.anchors.indexOf(a.before417[n])
  const n=saved?.pos?a.anchors.indexOf(saved.pos):old(s.pos[k])
  if(Number.isInteger(n)&&a.parts[n])s.pos[k]=n;else delete s.pos[k]
  s.marks[k]=unique415((Array.isArray(saved?.marks)?saved.marks.map(z=>a.anchors.indexOf(z)):Array.isArray(s.marks[k])?s.marks[k].map(old):[]).filter(x=>Number.isInteger(x)&&x>=0&&a.parts[x]))
 }
 s.edition=417
}
migrate415()
const warEvent415={}
function event415(slug,y,n,ids,src,year=0){
 const w=wars414.find(w=>w[0]===slug)
 const pos=times44.length
 addTime44(w[1],y,n,ids,'جنگ‌ها',src,year)
 Object.assign(times44[pos],{kind48:year?'exact':'unknown',wars415:slug})
 ;(warEvent415[slug]??=[]).push(pos)
}
for(const w of wars414)w[8]=unique415(w[8].concat(front415[w[0]][1]))
for(const [key,src,year] of [['first','S1',0],['lamps','S1',0],['powers','S3',0],['pharazon','AK',0],['west','AK',3319]]){
 const w=wars414.find(w=>w[0]===key)
 event415(key,w[3],w[2]+' · '+w[7],w[8],src,year)
}
const newBattles415=[
 ['osgiliath-3018','حمله به اوزگیلیات','Sauron’s attack on Osgiliath','۲۰ ژوئن ۳۰۱۸',3018,491,'موردور و نگهبانان گوندور','برای گذر از آندوین، شکستن مراقبت گوندور بر پل‌ها اهمیت داشت. هم‌زمان با جست‌وجوی حلقه، حملهٔ آشکار به رود نگاه مدافعان را به جبهه‌ای گسترده کشاند.','در جانب شرقی شهر دفاع درهم شکست. آن سوی رود هنوز در دست گوندور بود. بورومیر و فارامیر در گروهی بودند که تا واپسین لحظه از پل دفاع کردند. وقتی پل را شکستند تنها چهار تن توانستند با شنا خود را به کرانهٔ دیگر برسانند.','گوندور عبور آزادانه از پل را متوقف کرد ولی دفاع از شهر دوپاره در بهار بعد با قایق‌هایی که دشمن آماده کرده بود آزموده شد. این همان درگیری است که بورومیر در شورای الروند به یاد می‌آورد.',[27,28,3,55],'پب ی۲.۲ شکار','B2',4],
 ['sarn-ford','شکستن نگهبانی گدار سارن','Black Riders at Sarn Ford','۲۲ سپتامبر ۳۰۱۸',3018,633,'تکاوران شمال و سواران سیاه','برای پاسداری از شایر، گروهی از تکاوران در گدار جنوبی برندی‌واین نگهبانی می‌دادند. هابیت‌های درون مرزها شناخت اندکی از این نگهبانی دور از خانه داشتند.','پیشقراولان دشمن با مقاومت روبه‌رو شدند. با گرد آمدن نیروی سواران سیاه نگهبانی فرو پاشید. بخشی از تکاوران به شمال رفتند تا خبر را برسانند. گذشتن شبانه برای مهاجمان راه‌های ورود از جنوب را گشود.','فردای آن روز فرودو بگ‌اند را ترک کرد. گدار سارن در اریادور را نباید با سارن آتراد در تاریخ دوریات یکی دانست. در این واقعه هدف تعقیب کسی بود که دشمن هنوز از محل دقیقش خبر نداشت.',[950,10,51],'پب شکار','B2',3],
 ['osgiliath-3019','دفاع فارامیر از اوزگیلیات','Faramir’s defence of Osgiliath','۱۲ مارس ۳۰۱۹',3019,491,'سپاه مورگول و مدافعان فارامیر','راه نزدیک شدن به میناس تیریت از دشت به نگه داشتن گذرگاه‌ها بستگی داشت. در شورای شهر بر سر بهای دفاع دور از دیوارها اختلاف بود. فارامیر مسئولیت بازگشت به خط مقدم را پذیرفت.','قایق‌هایی که برای گذر آماده شده بودند به سپاه شرق امکان دادند هم‌زمان در چند نقطه به کرانه برسد. مهاجمان تنها به بقایای پل وابسته نبودند. فارامیر عقب نشست و در راه راماس و دشت، صف‌های گوندور زیر فشار تعقیب و هراس نزگول قرار گرفتند.','زخمی شدن فارامیر در مرحلهٔ عقب‌نشینی و رسیدن او به شهر از لحظهٔ سقوط گذرگاه جداست. در روایت سینمایی، حملهٔ سواره در ویرانه‌ها تصویر متفاوتی از این تصمیم به دست می‌دهد.',[28,32,2,55,950],'پب ب۵.۴','E4',4]
]
for(const [slug,name,en,y,year,place,side,c,m,o,party,refs,src,map]of newBattles415){
 const i=data.length
 data.push(['نبرد',name,en,'دوران ۳',m]);battles414.push(i)
 const ids=[i,place,...party]
 refs42[i]=[src];names413[i]=name;aliases[i]=place===491?'اوسگیلیات اوزگیلیات Osgiliath':'Sarn Ford گدار سارن'
 front415[slug]=[map,party,'ادامهٔ خط نبرد',slug==='sarn-ford'?'برای دیدن مرحلهٔ بعد، مسیر جست‌وجوی حامل تا گدار بروینن را دنبال کنید.':'تفاوت موقعیت دو ساحل را روی نقشهٔ گوندور و در دو گزارش جداگانهٔ نبرد شهر دنبال کنید.']
 wars414.push([slug,3,name,y,side,c,m,o,ids,refs])
 for(const key of ['ring',place===491?'south':'riders'])wars414.find(w=>w[0]===key)[8].push(i)
 event415(slug,y,name+' · '+m,ids,src,year)
}
const namedRoutes415={ring:[0,2,3,6,7,8,9,10,11,20,22,26,28,29,30,31,39],south:[3,8,9,30],rohirrim:[49],isengard:[6,7],lammoth:[17],orcs:[11],west:[38,41],alliance:[19],wrath:[16],oath:[17,48],erebor:[1,23],gladden:[34],riders:[26],'sarn-ford':[24,26],'osgiliath-3018':[30],'osgiliath-3019':[30,9]}
function relatedWars415(key,ids,age){
 const extra=namedRoutes415[key]||[]
 return tours411.filter(r=>extra.includes(r.id)||(r.age===age&&r.places.some(i=>ids.includes(i))&&r.party.some(i=>ids.includes(i))))
}
function warMap415(w){
 const slug=w[0],m=front415[slug][0],ids=w[8]
 const maps=unique415([m,...charts.flatMap((c,j)=>c.points.some(([i])=>ids.includes(i)&&data[i][0]==='مکان')?[j]:[])])
 let lines=maps.map(n=>a411('atlas/'+n+',-1',charts[n].title)).join('')
 const others={ring:['south','north','isengard','shire','sarn-ford','osgiliath-3018','osgiliath-3019'],south:['osgiliath-3018','osgiliath-3019'],riders:['sarn-ford'],'sarn-ford':['riders','ring'],'osgiliath-3018':['osgiliath-3019','south'],'osgiliath-3019':['osgiliath-3018','south']}
 return flow411(lines,'نقشه‌های مرتبط')+flow411((others[slug]||[]).map(s=>a411('wars/'+s,wars414.find(u=>u[0]===s)[2])).join(''),'پرونده‌های پیوسته')
}
function warTimes415(w){
 const [slug,age,,,,,,,ids]=w
 const numbers=times44.flatMap((e,n)=>e.a===age&&!(n in merged47)&&!e.station414&&(e.wars415===slug||e.ids.some(i=>ids.includes(i)&&data[i][0]==='نبرد')||slug==='rohirrim'&&e.year>=2754&&e.year<=2759&&e.ids.some(i=>ids.includes(i)))?[n]:[]).sort(orderTimes44)
 return flow411(numbers.map(n=>a411('time/e'+n,times44[n].y+' · '+times44[n].n)).join(''),'در گاه‌شمار')
}
const dates415={
 0:['۲۳ سپتامبر ۳۰۱۸','۲۹ سپتامبر ۳۰۱۸','۲۵ اکتبر ۳۰۱۸','۱۳ تا ۱۵ ژانویهٔ ۳۰۱۹','۱۵ ژانویه تا ۱۶ فوریهٔ ۳۰۱۹','۲۶ فوریهٔ ۳۰۱۹','۱ و ۲ مارس ۳۰۱۹','۵ مارس ۳۰۱۹','۷ مارس ۳۰۱۹','۱۳ تا ۱۵ مارس ۳۰۱۹','۲۵ مارس ۳۰۱۹'],
 20:['۵ اکتبر','۶ اکتبر','۲۸ اکتبر','۳۰ اکتبر','۳ نوامبر','۳ نوامبر'],
 24:['۲۳ سپتامبر','۲۳ سپتامبر','۲۴ سپتامبر','۲۵ سپتامبر','۲۵ سپتامبر','۲۵ سپتامبر','۲۵ سپتامبر','۲۵ سپتامبر'],
 27:['۲۵ دسامبر ۳۰۱۸','','۱۱ و ۱۲ ژانویهٔ ۳۰۱۹','۱۱ و ۱۲ ژانویهٔ ۳۰۱۹','۱۳ ژانویهٔ ۳۰۱۹','۱۳ تا ۱۵ ژانویهٔ ۳۰۱۹','۱۵ ژانویهٔ ۳۰۱۹','۱۵ ژانویهٔ ۳۰۱۹','۱۷ ژانویهٔ ۳۰۱۹'],
 28:['۲۹ فوریه','۱ و ۲ مارس','۵ مارس','۶ مارس','۷ و ۸ مارس','۱۰ مارس','۱۰ تا ۱۲ مارس','۱۳ مارس'],
 29:['۵ مارس','۶ مارس','','','۹ مارس','','','۹ مارس'],
 30:['۸ مارس','','','۱۰ مارس','۱۰ مارس','۱۲ مارس','۱۳ مارس','۱۳ مارس','۱۵ مارس'],
 31:['۷ مارس','۸ مارس','۸ مارس','','۱۱ مارس','','۱۳ مارس','۱۵ مارس'],
 2:['۲۳ سپتامبر','۲۵ سپتامبر','۲۵ سپتامبر','۲۶ سپتامبر','۲۸ سپتامبر','۲۹ سپتامبر','۶ اکتبر','','۲۰ اکتبر'],
 3:['۶ مارس','۷ مارس','۸ مارس','۸ مارس','۱۳ مارس','۱۵ مارس','۱۵ مارس','۲۵ مارس'],
 6:['۲۶ فوریه','۳۰ فوریه','۱ مارس','۲ مارس','۳ و ۴ مارس','۵ مارس'],
 7:['۲۶ فوریه','','۲۹ فوریه','۲۹ فوریه','','۳ مارس'],
 8:['۱۰ مارس','','','','۱۴ مارس','۱۵ مارس','۱۵ مارس'],
 9:['۱۸ مارس','','','','۲۵ مارس'],
 10:['۱۵ مارس','','','','۲۵ مارس','۲۵ مارس'],
 11:['۱۳ ژانویه','۱۳ ژانویه','۱۳ ژانویه','','۱۵ ژانویه','۱۵ ژانویه','۱۵ ژانویه','۱۵ ژانویه','۱۵ ژانویه','۱۵ ژانویه'],
 12:['۱۵ ژانویه','۱۵ ژانویه','','','۲۵ ژانویه'],
 21:['۲۱ سپتامبر','۲۲ سپتامبر','','۲۹ سپتامبر'],
 22:['۱۶ فوریه','۱۶ فوریه','۲۵ فوریه','۲۵ فوریه','۲۶ فوریه','۲۶ فوریه'],
 25:['۲۶ سپتامبر','۲۶ سپتامبر','۲۶ سپتامبر','۲۶ تا ۲۸ سپتامبر','۲۸ سپتامبر','۲۹ سپتامبر','۲۹ سپتامبر'],
 26:['۳۰ سپتامبر','۳۰ سپتامبر','','','۶ اکتبر','۱۳ اکتبر','','۲۰ اکتبر','۲۰ اکتبر'],
 39:['۳۰ اکتبر','','','','۳ نوامبر','','۳ نوامبر']
}
const routeTime415={}
for(const r of tours411){
 for(const [j,s]of r.stations.entries()){
  const e=times44[s.record414],stamp=dates415[r.id]?.[j]
  if(stamp){
   const value=stamp+([0,27].includes(r.id)?'':' '+r.year)
   e.year=value.includes('۳۰۱۸')?3018:r.id===21?3021:3019
   e.y=value;e.kind48=/ (تا|و) /.test(stamp)?'range':'exact'
   e.note48='سال‌شمار پیوست ب · تاریخ به تقویم متن است. ماه فوریه در این تقویم سی روز دارد.'
   s.date415=value
  }
  if(e.a===5)continue
  const years=(r.year.match(/[۰-۹]+/g)||[]).map(x=>Number(x.replace(/[۰-۹]/g,v=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(v))))
  if(!years.length)continue
  const y=years[0],z=years.at(-1)
  const candidates=(forItem44.get(s.place)||[]).filter(n=>{
   const v=times44[n]
   return v&&!v.station414&&v.a===r.age&&v.year&&v.year>=y&&v.year<=z&&v.ids.some(i=>s.party.includes(i))&&!(n in merged47)&&!s.ev.includes(n)
  })
  s.related415=unique415(candidates).slice(0,3)
 }
}
function routeNotes415(r){
 const lines=r.stations.map((s,j)=>{
  const date=s.date415||times44[s.record414].y
  const other=(s.related415||[]).map(n=>a411('time/e'+n,times44[n].y+' · '+times44[n].n)).join('')
  const label=s.date415?date+' · '+times44[s.record414].date416.accuracy:'ایستگاه '+num(j+1)+' · '+(r.age===5?'اقتباس':'ترتیب سفر')+' · '+r.year
  return '<li>'+a411(tourUrl411(r,j),data[s.place][1])+' '+a411('time/e'+s.record414,label)+'<p>'+esc(s.note)+'</p>'+(other?flow411(other,'هم‌زمان در همین مکان'):'')+'</li>'
 })
 return '<details class="sheet more415"><summary>تقویم و شواهد مسیر · '+num(lines.length)+' ایستگاه</summary><p>تاریخ روزها از پیوست ب است. در نبود روز مشخص، بازهٔ سفر یا ترتیب روایت آمده است. رخدادهای هم‌زمان ممکن است موضوع دیگری داشته باشند.</p><ol>'+lines.join('')+'</ol></details>'
}
function finish415(){
 const sub=atlasRoute.hash.split('/')[1]||''
 if(page==='item'&&tales413['l'+sub]&&!protect())AtlasReader413.embed(+sub)
 if(page==='people'){
  const btn=main.querySelector('#full415')
  if(btn)btn.onclick=()=>{btn.setAttribute('aria-pressed',btn.getAttribute('aria-pressed')==='true'?'false':'true');show()}
 }
 if(!protect())context415(sub)
 if(page==='journeys'&&/^\d+$/.test(sub)&&tours411[+sub]&&!protect())main.querySelector('.steps411')?.insertAdjacentHTML('beforebegin',routeNotes415(tours411[+sub]))
 if(page==='cinema'&&/^ep\d+$/.test(sub)&&!protect()){
  const n=+sub.slice(2),lens=epLens414[n-1]
  if(lens){
   const direct=tours411.filter(r=>r.episodes.includes(n))
   const r=tours411[lens[1]],links=direct.length?direct:[r]
   main.querySelector('h1')?.insertAdjacentHTML('afterend',flow411(journeyLinks411(links),direct.length?'مسیر مستند این قسمت':'برای مقایسه · مسیر پیشنهادی'))
  }
 }
 if(page==='cosmos'&&sub==='w21'&&!protect())main.querySelector('.tr-heading')?.insertAdjacentHTML('afterend',flow411(linkId(43)+linkId(899)+linkId(448),'در جنگل کهن'))
 if(page==='item'&&tales413['l'+sub]&&!protect()){
  const a=tales413['l'+sub],n=a.coreCount,p=main.querySelector('#tr-p'+n)
  const count=parts=>num(parts.reduce((s,x)=>s+x[2].trim().split(/\s+/).length,0))
  if(p){
   const box=document.createElement('details');box.className='sheet more415 parallel415'
   box.innerHTML='<summary>روایت‌های مرتبط و زمینهٔ جهان‌شناختی · '+num(a.parts.length-n)+' بند</summary>'
   p.before(box)
   for(let j=n;j<a.parts.length;j++)box.append($('tr-p'+j))
   main.querySelector('.bio415 .tr-sub')?.insertAdjacentHTML('afterend','<small class="stats415">روایت و پرسش‌ها · '+count(a.parts.slice(0,n))+' واژه　|　با روایت‌های موازی · '+count(a.parts)+' واژه</small>')
  }
 }
}

function roster415(key){
 return sides415[key].flatMap(([,people])=>people.map(([i])=>i).filter(i=>i!=null))
}
for(const w of wars414){
 const id=w[0]
 w[8]=unique415([...w[8],...roster415(id),...Object.values(eventNotes415).flatMap(([key,members])=>key===id?members:[])])
}
for(const [j,b]of newBattles415.entries())battles[1031+j]=['۳ · '+b[3],b[5],b[6]]
function order415(key){
 return '<section class="fronts415"><h2>طرف‌های درگیر و نقش‌ها</h2><div>'+sides415[key].map(([team,members])=>'<section><h3>'+team+'</h3>'+members.map(([i,role])=>i==null?'<p>'+role+'</p>':'<a href="#item/'+i+'"><b>'+data[i][1]+' ←</b><span>'+role+'</span></a>').join('')+'</section>').join('')+'</div></section>'
}
function battleNote415(i){
 if(fields416[i])return field416(i)
 const [key,people,p]=eventNotes415[i],w=wars414.find(x=>x[0]===key)
 return '<section class="sheet more415 battle415"><h2>سیر نبرد و پیامد آن</h2><p>'+p+'</p>'+flow411(people.map(linkId).join(''),'چهره‌های این رویداد')+a411('wars/'+key,'شرح جنگ و منابع · '+w[2]+' ←')+'</section>'
}
const detailsById415=new Map()
for(const [k,e]of times44.entries()){
 if(k in merged47)continue
 for(const i of e.ids){
  if(!detailsById415.has(i))detailsById415.set(i,[])
  detailsById415.get(i).push(k)
 }
}
function eventsAt415(i){
 const list=unique415(detailsById415.get(i)||[]).filter(k=>times44[k].a!==5).sort(orderTimes44)
 if(!list.length)return ''
 const rows=list.map(k=>{
  const e=times44[k]
  return '<li>'+a411('time/e'+k,(timeNames44[e.a]||'')+' · '+e.y+' ←')+'<div>'+esc(e.n)+'</div></li>'
 }).join('')
 return '<details class="sheet more415" '+(list.length<=3?'open':'')+'><summary>رویدادها و گذر مسافران · '+num(list.length)+'</summary><ol>'+rows+'</ol></details>'
}
function context415(sub){
 if(page==='item'){
  const i=+sub,head=main.querySelector('.center>.card')
  if(!head||!data[i])return
  const kind=data[i][0],info=places415[i]
  let add=''
  if(info){
   const [title,p,links,src]=info
   add='<section class="sheet more415 geo415"><h2>'+title+'</h2><p>'+(info[4]?p.slice(0,-info[4].length)+'</p><p>'+info[4]:p)+'</p>'+flow411(links.map(linkId).join(''))+'<small>مأخذ · '+src+'</small></section>'
  }
  if(kind==='مکان'){
   const linked=Object.keys(eventNotes415).map(Number).filter(n=>battles[n]?.[1]===i)
   if(linked.length)add+=flow411(linked.map(linkId).join(''),'نبردهای این مکان')
   const routes=tours411.filter(r=>r.stations.some(s=>s.place===i))
   if(routes.length)add+=flow411(journeyLinks411(routes),'مسیرهای گذر از اینجا')
   add+=eventsAt415(i)
  }
  if(kind==='شخصیت'){
   const battles=Object.keys(eventNotes415).filter(n=>eventNotes415[n][1].includes(i))
   if(battles.length)main.querySelector('.card .pad')?.insertAdjacentHTML('beforeend',flow411(battles.map(linkId).join(''),'نبردهای مرتبط'))
  }
  if(eventNotes415[i]){
   const b=main.querySelector('.battle')
   if(b)head.after(b)
   ;(b||head).insertAdjacentHTML('afterend',battleNote415(i)+eventsAt415(i))
  }else if(add)head.insertAdjacentHTML('afterend',add)
 }else if(page==='time'&&/^e\d+$/.test(sub)){
  const n=+sub.slice(1),e=times44[n],target=main.querySelector('#chron article')
  if(!e||!target)return
  const battle=e.ids.find(i=>eventNotes415[i])
  if(battle!=null)target.insertAdjacentHTML('beforeend',battleNote415(battle))
  else if(e.wars415){
   const w=wars414.find(u=>u[0]===e.wars415)
   target.insertAdjacentHTML('beforeend','<p>'+w[5]+'</p><p>'+w[6]+'</p>'+a411('wars/'+e.wars415,'پروندهٔ جنگ ←'))
  }
  const loc=e.ids.find(i=>places415[i])
  if(loc!=null)target.insertAdjacentHTML('beforeend','<details class="more415"><summary>جغرافیای رویداد · '+data[loc][1]+'</summary><p>'+places415[loc][1]+'</p>'+linkId(loc)+'</details>')
  const same=unique415(e.ids.flatMap(i=>detailsById415.get(i)||[])).filter(j=>times44[j].a===e.a&&times44[j].year&&e.year&&!times44[j].station414).sort(orderTimes44)
  const pos=same.indexOf(n)
  if(pos>=0)target.insertAdjacentHTML('beforeend',flow411([pos-1,pos+1].filter(j=>same[j]!=null).map(j=>a411('time/e'+same[j],(j<pos?'پیشین':'بعدی')+' · '+times44[same[j]].y+' · '+times44[same[j]].n.split(' · ')[0].slice(0,90))).join(''),'در همین دوران و با مدخل مشترک'))
 }
}
