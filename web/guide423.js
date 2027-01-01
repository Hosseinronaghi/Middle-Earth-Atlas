'use strict'
milestones.push(['۴.۲۳.۰','اندیشه و انتخاب','۴۵۰ سرگذشت، ۲۰ فصل دربارهٔ اندیشهٔ تالکین، گرایش اخلاقی و مسیر حلقه‌ها','philosophy'])
function intent423(raw,q,rows,push,safe){
 const k=questionKey420(raw)
 const hit=(url,label,body='',group='پاسخ کوتاه')=>push({url,label,body:safe?'':body,group},1850)
 if(/^(فلسفه|اندیشه|پیامداستان|پیاماصلی|فلسفهواندیشه)/.test(k))hit('philosophy',features.philosophy[0],features.philosophy[1],'اندیشه')
 if(/^(گرایشاخلاقی|شخصیتشناسی|خیروشر|شخصیتهایشر|شخصیتهایخیر)/.test(k))hit('ethics',features.ethics[0],features.ethics[1],'شخصیت‌ها')
 if(k.length>=3)thoughts423.forEach(([title],i)=>{
  const t=questionKey420(title)
  if(t===k||t.includes(k))push({label:title,group:'فلسفه و اندیشه',body:'فصل '+num(i+1),url:'philosophy/'+(i+1)},t===k?1850:220)
 })
 const spelling=s=>s.trim().replace(/[\s‌ـَُِّٔ،؟?]/g,'').replace(/ي/g,'ی').replace(/ك/g,'ک').toLowerCase()
 const rawName=spelling(raw).replace(/(کیست|کیه|کهبود)$/,'')
 const exact=ids43.filter(i=>spelling(data[i][1])===rawName||spelling(data[i][2])===rawName)
 for(const i of exact)push({...rows[i],label:data[i][1]+(exact.length>1?' · '+data[i][2]:'')},1700)
 if(/^(اسمیگول|اسمیگل|سمیگول|سمیگل|smeagol)$/.test(k))push(rows[13],1700)
 if(safe)return
 if(/(نابود|ازبین|انداخت)/.test(k)&&/حلقه/.test(k)&&/چهکسی|کیکجا|کسی|کیحلقه|کیبود/.test(k))hit('rings/one','حلقه چگونه نابود شد؟','فرودو حلقه را تا شکاف هلاکت برد. گالوم در کشمکش آن را از او گرفت و با حلقه به آتش افتاد.')
 if(/^حلقه(های|ها|ی)?(دورفها|کوتولهها|دورف|انسانها|ادمیان|الفها|یگانه)$/.test(k)){
  const key=/دورف|کوتوله/.test(k)?'seven':/انسان|ادمی/.test(k)?'nine':k.includes('الف')?'three':'one'
  hit('rings/'+key,ringSets421.find(x=>x[0]===key)[2],'','حلقه‌ها')
 }
 if(/اراگورن|ارون/.test(k)&&/چندفرزند|چندبچه|دختران|فرزندان|بچههای/.test(k))hit('item/'+(k.includes('اراگورن')?21:22),'فرزندان آراگورن و آرون','نام پسرشان الداریون بود. دخترانی هم داشتند که نام و تعداد دقیقشان در کتاب نیامده است.')
 if(/(سرپرست|بزرگکرد)/.test(k)&&k.includes('اراگورن'))hit('item/1','الروند، سرپرست آراگورن','پس از مرگ آراتورن، آراگورن همراه مادرش گیلرائن در ریوندل زیر نظر الروند بزرگ شد.')
 if(k.includes('گیلگالاد')&&k.includes('پدر'))hit('item/6','دو روایت دربارهٔ پدر گیل‌گالاد','در سیلماریلیون منتشرشده فینگون و در نوشته‌های متأخر اورودرت پدر اوست.')
 if(k.includes('بیلبو')&&k.includes('فرودو')&&/نسبت|فامیل|خویشاوند/.test(k))hit('item/10','فرودو و بیلبو چه نسبتی داشتند؟','بلادونا، مادر بیلبو، و میرابلا، مادربزرگ مادری فرودو، خواهر بودند. از خاندان بگینز هم خویشاوند بودند. بیلبو فرودو را به فرزندی پذیرفت.')
 if(/اخلاق|شرور|خوببود|بدبود|شخصیتشناسی/.test(k))for(const [id,p] of Object.entries(portraits423))if(k.includes(questionKey420(data[id][1])))hit('item/'+id+'/ethics',data[id][1]+' · '+directions423[p.key][0],p.body,'شخصیت‌شناسی')
}
const custody423={
 one:[
 ['حدود ۱۶۰۰ دوران دوم، موردور',3,'در کوه هلاکت یگانه را ساخت تا صاحبان حلقه‌های دیگر را زیر فرمان بگیرد.'],
 ['۳۴۴۱ دوران دوم، دامنهٔ کوه هلاکت',4,'پس از نبرد، حلقه را از دست سائورون برید. سال ۲ دوران سوم در دشت‌های گلادن حلقه از انگشتش لغزید.'],
 ['حدود ۲۴۶۳ دوران سوم، آندوین',932,'هنگام ماهیگیری حلقه را در بستر رود پیدا کرد.'],
 ['همان روز، کنار رود',13,'دئاگول را کشت و حلقه را گرفت. سال‌ها بعد آن را در غارهای کوه‌های مه‌آلود گم کرد.'],
 ['۲۹۴۱، زیر کوه‌های مه‌آلود',9,'در تاریکی آن را از زمین برداشت و با خود به شایر برد.'],
 ['۳۰۰۱، بگ‌اند',10,'پس از جشن بیلبو حلقه را به ارث برد. هفده سال بعد آن را از شایر بیرون برد.'],
 ['مارس ۳۰۱۹، گذرگاه کیریت اونگول',24,'به گمان مرگ فرودو حلقه را برداشت و پس از نجات او در برج، آن را پس داد.'],
 ['۲۵ مارس ۳۰۱۹، شکاف هلاکت',13,'حلقه را همراه انگشت فرودو به دندان گرفت و با آن به آتش افتاد.']
 ],
 narya:[['دوران دوم، ارگیون و لیندون',34,'در یک روایت ناریا را مستقیم به گیردان سپرد. در روایتی دیگر حلقه نخست نزد گیل‌گالاد بود.'],['بندرگاه‌های خاکستری',7,'هنگام ورود جادوگران آن را به مسافر خاکستری سپرد.'],['حدود ۱۰۰۰ تا ۳۰۲۱ دوران سوم',2,'با آن امید را در دل دیگران بیدار می‌کرد. در پایان آن را با خود به غرب برد.']],
 vilya:[['دوران دوم، ارگیون',34,'حلقهٔ آبی را از دسترس سائورون دور کرد و به لیندون فرستاد.'],['لیندون',6,'ویلیا را به الروند سپرد. در روایت‌ها زمان دقیق این واگذاری یکسان نیست.'],['ریوندل تا ۳۰۲۱ دوران سوم',1,'حلقه را پنهان نگه داشت. پس از نابودی یگانه، ویلیا هم نیروی خود را از دست داد.']],
 nenya:[['دوران دوم، ارگیون',34,'حلقهٔ سفید را به گالادریل سپرد.'],['لورین و سپس غرب',0,'با ننیا از لورین نگهداری کرد و در ۳۰۲۱ دوران سوم با حلقهٔ بی‌نیرو به غرب رفت.']],
 thror:[['دوران دوم، بنا بر سنت دورف‌ها',35,'خاندان دورین می‌گفت حلقه را از آهنگران الف گرفت. نام همهٔ دارندگان میانی را نمی‌دانیم.'],['۲۷۹۰ دوران سوم',245,'پیش از رفتن به موریا حلقه را به پسرش سپرد.'],['۲۸۴۵، دول گولدور',248,'به اسارت افتاد و سائورون آخرین حلقهٔ باقی‌مانده از هفت حلقه را از او گرفت.']],
 seven:[['پس از غارت ارگیون',3,'در روایت رایج هفت حلقه را میان خاندان‌های دورف پخش کرد. خاندان دورین روایت جداگانه‌ای دارد.'],['دوران سوم، دول گولدور',248,'آخرین حلقه را از دست داد. چهار حلقه را اژدهایان نابود کردند و سه حلقه به دست سائورون برگشت.']],
 nine:[['دوران دوم، فرمانروایان و جنگاوران',3,'نه حلقه را به آدمیان داد. سه تن از دارندگان از بزرگان نومه‌نور بودند. نام هر نه نفر در دست نیست.'],['حدود ۲۲۵۱ دوران دوم',950,'نازگول در این حدود آشکار شدند. فرماندهٔ آنان بعدها در آنگمار فرمان راند.'],['دوران سوم، دول گولدور',1017,'خامول، سوار شرقی، از معدود کسانی است که نامشان را می‌دانیم. در زمان جنگ حلقه، سائورون نه حلقه را نزد خود داشت.']]
}
function guideRings423(sub){
 const box=main.querySelector('.rings421')
 if(!box||protect())return
 if(!sub){
 const rows=[['one','۱','سلطه بر دیگر حلقه‌ها','صاحبش را به قدرت وابسته می‌کرد.'],['three','۳','حفظ و التیام، زنده نگه داشتن امید','با نابودی یگانه توانشان را از دست دادند.'],['seven','۷','انباشت ثروت','آز و خشم را بیشتر کردند. دورف‌ها به اشباح فرمان‌بردار تبدیل نشدند.'],['nine','۹','قدرت و طول عمر','دارندگان به تدریج استقلال خود را از دست دادند.']]
 box.querySelector('.ringGrid421')?.insertAdjacentHTML('afterend','<section class="sheet"><h2>مقایسهٔ بیست حلقه</h2><table class="table423"><thead><tr><th>حلقه</th><th>توان</th><th>پیامد</th></tr></thead><tbody>'+rows.map(([key,n,use,cost])=>'<tr><th>'+a411('rings/'+key,({one:'یگانه',three:'سه حلقهٔ الف‌ها',seven:'هفت حلقهٔ دورف‌ها',nine:'نه حلقهٔ انسان‌ها'})[key])+'</th><td>'+use+'</td><td>'+cost+'</td></tr>').join('')+'</tbody></table>'+a411('philosophy/8','حلقه چه چیزی را در آدم‌ها تغییر می‌دهد؟ ←')+'</section>')
 }
 const rows=Object.hasOwn(custody423,sub)?custody423[sub]:null
 if(rows){
  const html='<h2>حلقه در دست چه کسانی بود؟</h2><ol class="ringTime421 hand423">'+rows.map(([when,i,why])=>'<li><b>'+when+'</b><br>'+linkId(i)+' '+why+'</li>').join('')+'</ol>'
  const old=box.querySelector('.ringTime421')
  if(old)old.outerHTML=html
  else box.querySelector('h1')?.nextElementSibling?.insertAdjacentHTML('afterend',html)
 }
 for(const a of box.querySelectorAll('.choices422 a'))if(a.hash===atlasRoute.hash)a.remove()
 for(const x of box.querySelectorAll('.choices422:empty'))x.remove()
}
function finish423(){
 const [,sub,focus]=atlasRoute.hash.split('/'),id=Number(sub)
 if(page==='rings')guideRings423(sub)
 if(protect())return
 if(page==='people'){
  const group=node418('div','','pick423')
  group.innerHTML='<select id="direction423" aria-label="گرایش اخلاقی"><option value="">همهٔ گرایش‌های اخلاقی</option>'+Object.entries(directions423).map(([v,[s]])=>'<option value="'+v+'">'+s+'</option>').join('')+'</select>'+a411('ethics','راهنمای گرایش‌ها')
  $('results')?.before(group)
  const field=$('direction423')
  if(field){
   field.onchange=()=>{history.replaceState({...history.state,ethic423:field.value},'');show()}
   if(history.state?.ethic423){field.value=history.state.ethic423;show()}
  }
 }
 if(page!=='item')return
 const family=main.querySelector('.family422')
 if(!family)return
 const ethics=portrait423(id,family)
 const lines=[...main.querySelectorAll('.life412,.tr-toc,details.more415')].filter(x=>x.querySelector('a[href^="#time/e"]')&&/خط زمانی|رویدادها و گذر/.test(x.firstElementChild?.textContent))
 const events=lines.find(t=>t.classList.contains('life412'))||lines[0]
 if(events){
  const seen=new Set([...events.querySelectorAll('a[href^="#time/e"]')].map(a=>a.hash))
  for(const other of lines)if(other!==events){
   for(const a of other.querySelectorAll('a[href^="#time/e"]'))if(!seen.has(a.hash)){
    const row=a.closest('li')||a
    events.append(row);seen.add(a.hash)
   }
   other.remove()
  }
  events.firstElementChild.textContent='رویدادهای زندگی · '+num(seen.size)
  if(!events.querySelector('a[href^="#time/i"]'))events.insertAdjacentHTML('beforeend',a411('time/i'+id,'نمایش در گاه‌شمار ←'))
 }
 const actions=main.querySelector('.actions421')
 function jump(x){
  if(!x)return
  for(let n=x;n;n=n.parentElement)if(n.tagName==='DETAILS')n.open=true
  x.tabIndex=-1;x.focus({preventScroll:true});x.scrollIntoView({block:'start'})
 }
 if(actions)for(const [target,label] of [[family,'خانواده'],[ethics,'شخصیت‌شناسی'],[events,'رویدادها']]){
  if(!target)continue
  const b=node418('button',label,'chip');b.onclick=()=>jump(target);actions.append(b)
 }
 if(focus==='ethics')requestAnimationFrame(()=>{if(ethics.isConnected)jump(ethics)})
 const add=new Map()
 for(const t of tours411)if(t.party?.includes?.(id))add.set('journeys/'+t.id,t.name)
 for(const w of wars414)if(w[8].some(n=>eventNotes415[n]?.[1]?.includes(id)))add.set('wars/'+w[0],w[2])
 if([35,245,248].includes(id))add.set('rings/thror','حلقهٔ ترور')
 const area=main.querySelector('.links420')||ethics
 for(const [k,v] of [...add].slice(0,6))if(!main.querySelector('a[href="#'+k+'"]'))area.insertAdjacentHTML('beforeend',a411(k,v))
 for(const x of main.querySelectorAll('.kinMore423,details.more415'))if(x.childElementCount===1&&x.firstElementChild?.tagName==='SUMMARY'&&x.textContent.trim()===x.firstElementChild.textContent.trim())x.hidden=true
}
