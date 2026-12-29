// Atlas 4.1.0. Every picture has a stable key. Existing bookmarks remain valid.
const atlasFaces = {}, atlasKeys = [], atlasMark='تصویرسازی اطلس', portraitSource='اطلس ۴.۱ · هوش مصنوعی'
const standaloneAdaptations=new Set([37,40,41,42,280,282,283])
const artFolder=i=>standaloneAdaptations.has(+i)?'برداشت از اقتباس':'برداشت از کتاب'
const isFace=k=>Object.hasOwn(atlasFaces,k)
const portraitKey=i=>'face'+i
function addFace(i,k){
 const title=data[i][1], label=artFolder(i)
 atlasFaces[k]=i;atlasKeys.push(k)
 photos[k]=[title,'img/'+k+'.webp','index.html#item/'+i,label,portraitSource]
 topics[k]=[i]
 verified[k]=atlasMark
 artist[k]='تصویرسازی با هوش مصنوعی برای اطلس سرزمین میانه'
 profileImages[i]=[k]
}
for(let [i,rec] of data.entries())if(rec[0]==='شخصیت')addFace(i,portraitKey(i))
// A close portrait is distinct from a still, a shared scene and an object.
Object.assign(topics,{'za208_0':[208,209],'zs138_1':[138,137],'zs154_1':[154,155],'v7-53':[21],'33r':[]})
for(let k of ['za208_0','zs138_1','zs154_1','book942_2'])verified[k]='نمای چند سوژه'
verified['33r']='قاب نیازمند تطبیق'
const knownShots={269:['','zb42_0',''],33:['','','33l']}
function screenKey(i,j){
 if(knownShots[i])return knownShots[i][j]
 const k=filmKey(i,j)
 return photos[k]?k:''
}
const artNotice=k=>'<span class="artNote">برداشت هنری با هوش مصنوعی · '+(standaloneAdaptations.has(atlasFaces[k])?'شخصیت اقتباسی':'طرح پیشنهادی بر پایهٔ روایت کتاب')+'</span>'
function faceReference(k){
 const i=atlasFaces[k]
 return '<div class="credit">'+artNotice(k)+'<br>'+esc(bookOf(i))+' · '+esc(data[i][2])+'<br>جزئیات چهره و پوشش تفسیری‌اند. این تصویر قاب فیلم یا تصویر رسمی نیست.</div>'
}
function primaryRow(i){
 const k=portraitKey(i)
 return '<button class="portraitBtn" aria-label="بزرگ‌نمایی تصویر '+esc(data[i][1])+'" onclick="openPic(\''+k+'\','+i+')">'+img(k)+'</button><small>'+photos[k][3]+'</small>'
}
function prepareFaces(){
 for(const k of atlasKeys){
  const i=atlasFaces[k],gallery=photoIndex[i]||[]
  photoIndex[i]=[...new Set([k,...(i===269?['zb42_0']:[]),...gallery])]
  mediaTerms[k]+=' '+clean([artFolder(i),bookOf(i),aliases[i]||'',bios[i]?.[0]||'',atlasMark].join(' '))
 }
}
const chooseCategory=(k,group)=>{
 const roles=credits43[k]||[]
 if(group==='بازآفرینی پرجزئیات')return /^face(?:[0-3]|311|314|924|903)$/.test(k)
 if(group==='کیفیت بالا')return hires46.has(k)
 if(group==='نمای چند سوژه'&&new Set(roles.map(r=>r[0])).size>1)return true
 if(group==='قاب قسمت‌ها')return roles.some(([,r])=>/^[678]/.test(r[1])&&/^قسمت [۰-۹0-9]/.test(r[3]))
 if(group==='تبلیغاتی')return /تبلیغاتی/.test((scenes44[k]?.[1]||'')+roles.map(r=>r[1][3]).join())
 if(group==='منشأ نامطمئن')return roles.some(([,r])=>r[1].length>1&&exact43[k]===undefined)

 if(group==='تصویرسازی')return isFace(k)||isView(k)||kind(k)==='تصویرگری'
 if(group==='فیلم‌ها'||group==='سریال')return credits43[k]?.some(([,r])=>(+r[1][0]<6)===(group==='فیلم‌ها'))
 if(!group)return true
 if(group===atlasMark)return isFace(k)
 if(group==='آرشیو قدیمی')return !stills43[k]&&!isFace(k)&&!isView(k)&&!collection[k]
 if(group==='برداشت از کتاب'||group==='برداشت از اقتباس')return isFace(k)&&photos[k][3]===group
 if(group==='تصویرگری')return kind(k)===group
 return kind(k)===group||photos[k][4]===group
}

milestones.push(['۴.۱.۰','چهره‌های اطلس','۵۹۳ پرترهٔ جدید، گالری قابل جست‌وجو و مقایسهٔ تصویری','archive/portraits'])
// Confirmed screen shots in the 4.0 supplement. Retain their original attribution.
for (const [i,k] of Object.entries({263:'zb36_0',264:'zb37_0',265:'zb38_1',266:'zb39_0',267:'zb40_0',268:'zb41_0',270:'zb43_1',271:'zb44_0',272:'zb45_0',274:'zb47_1',275:'zb48_1',276:'zb49_0',282:'zb51_0',283:'zb52_0'})) knownShots[i]=['',k,'']
for (const [i,k] of Object.entries({343:'zb54_1',345:'zb53_0',346:'zb55_1',941:'book941_1'})) knownShots[i]=['','',k]
// Short biographies reviewed for the portrait edition.
for(const [id,description] of Object.entries({
156:'الورین پسر دیور بود. او و برادرش الورد را در جنگل رها کردند.',
163:'سائروس از درباریان تینگول بود و تورین را به سخره گرفت.',
182:'نیه‌نور خواهر تورین بود. گلائورونگ خاطراتش را از ذهن او پاک کرد.',
209:'ارندیس همسر آلداریون و مادر آنکالیمه بود. سفرهای دریایی طولانی آلداریون زندگی مشترکشان را دگرگون کرد.',
210:'آنکالیمه دختر ارندیس و آلداریون و نخستین ملکهٔ فرمانروای نومه‌نور بود.',
214:'ناوگان میناستیر، پادشاه نومه‌نور، الف‌ها را در نبرد با سائورون یاری کرد.',
217:'در دوران آنکالیمون، شکاف میان وفاداران و مردان شاه آشکار شد.',
220:'آلکارین پسر وانیملده بود. پدرش مدتی تخت او را تصاحب کرد.',
228:'تار پالانتیر، پدر میریل، خواهان آشتی با والار بود.',
240:'تورین یکم پسر تراین یکم بود و به کوه‌های خاکستری کوچ کرد.',
246:'فرور، پسر داین یکم، همراه پدرش کشته شد.',
249:'فررین، برادر تورین، در نبرد آزانولبیزار کشته شد.',
272:'بومبور از دورف‌های همراه تورین بود. در رود افسون‌شده به خواب رفت.',
286:'ویلیام یکی از سه ترولی بود که بیلبو با آن‌ها روبه‌رو شد. بیلبو دست در جیب او کرد.',
289:'دروگو، پدر فرودو، در رود برندی‌واین غرق شد.',
328:'دئور از شاهان روهان بود و با پیشروی دونلندی‌ها روبه‌رو شد.',
331:'هاما، پسر هلم، در جست‌وجوی آذوقه ناپدید شد.',
349:'الف‌هلم مارشال روهان بود. مری پنهانی با دستهٔ او همراه شد.',
353:'گیلرائن، مادر آراگورن، او را در ریوندل بزرگ کرد.',
357:'ایوورون، مادر گیلرائن، با ازدواج دخترش موافقت کرد.',
368:'ایورت در خانه‌های درمان کار می‌کرد. او سخن کهن دربارهٔ دست‌های شفابخش شاه را به یاد آورد.',
373:'کیریون از کارگزاران گوندور بود. او کاله‌ناردون را به ائورل واگذار کرد.'
}))data[id][4]=description
