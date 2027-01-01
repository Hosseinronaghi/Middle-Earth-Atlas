'use strict'
const row43=(title,value)=>value?'<div><dt>'+title+'</dt><dd>'+value+'</dd></div>':''
const exact43={'0l':0,'0h':5,'1h':3,'1l':0,'2r':6,'3l':0,'3h':4,'4r':6,'5l':0,'6l':0,'7l':2,'9l':0,'10h':3,'10l':0,'11l':0,'12h':3,'13h':3,'13l':1,'v3-2':3,'v5-14':5,'27l':0,'33l':0,'zb54_1':1,'film43K4j_0':0,'film439b_0':3,'film43s13_0':3,'film43g21_0':0,'film43g18_0':4,'film43K313j_0':0,'film43K940j_0':1,'film43K16j_0':3,'film43K343j_0':1}
Object.assign(exact43,Object.fromEntries(Object.entries(evidence48).map(([k,v])=>[k,v[0]])))
const actorLink43=id=>id?'<a class="link" href="#actors/'+id+'">'+actors43[id][0]+'</a>':''
const roleLabel43=([id,s,k,type,src])=>{
 const single=k&&exact43[k]!==undefined?String(exact43[k]):s.length===1?s:''
 const extra=evidence48[k]?.[1]|| (k==='film44_1020_a0_3'?'نمای تبلیغاتی فصل سوم، هویت اورکِ داخل این قاب قطعی نیست':scenes44[k]?.[1])
 return '<b>'+(single?work43(single):titles43[medium43(+s[0])])+'</b>'+actorLink43(id)+(low48.has(k)?'<small>قاب آرشیوی با وضوح محدود · برای تصویرسازی به بخش زندگی بروید</small>':'')+(k?'<small>'+(hires46.has(k)?'عرض ۱۰۰۰ پیکسل یا بیشتر · ':'')+(k==='art45'||k==='film46_287'?'تابلوی داخل اثر':(/تبلیغاتی/.test((extra||'')+(type||''))?'نمای تبلیغاتی':/کارت|دسیفر/.test((extra||'')+(type||''))&&k!=='film46_903'?'تصویر کارت':/یادمان|مجسمه/.test(type||'')?'یادمان':type?.includes('صدا')?'تصویر نقش صوتی':'تصویر نقش'))+'</small>':'')+(extra?'<small>'+(attribution49[k]?'تطبیق تصویر · ':'')+esc(extra)+'</small>':'')+(type?'<small>'+esc(type)+'</small>':'')+(s.length>1?'<small>حضور در '+work43(s)+'</small>':'')+(k&&!single?'<small>منشأ دقیق این قاب تأیید نشده است. فهرست آثار مربوط به نقش است.</small>':'')+(!k?'<small>'+(type?.includes('آواز')||type?.includes('صدا')?'اجرای صوتی':'اطلاعات نقش، بدون قاب تأییدشده')+'</small>':'')+(attribution49[k]?.[2]?ext(attribution49[k][2],'شاهد تصویر'):'')+(src?ext(src,k?.startsWith('card49_')?'اصل کارت':'مرجع نقش'):'')
}
const frame43=(i,k,text)=>'<figure>'+(k?'<button type="button" class="zoom43" data-action="zoom43" data-i="'+i+'" data-pic="'+k+'" aria-label="مشاهدهٔ تصویر '+esc(data[i][1])+'">'+img(k)+'</button>':'')+'<figcaption>'+text+'</figcaption></figure>'
actions.zoom43=b=>{
 const group=b.closest('.gallery47')
 openPic(b.dataset.pic,+b.dataset.i,group?[...group.querySelectorAll('.zoom43')].map(x=>x.dataset.pic):null)
}
function roleBlock43(i){
 let rows=roles43(i)
 if(!rows.length)return ''
 return '<section class="sheet portrayals43"><div class="line"><h2>در فیلم و سریال</h2><a href="#actors" class="link">بازیگران</a></div><div class="frames43">'+rows.map(r=>frame43(i,r[2],roleLabel43(r))).join('')+(art44['weta44_'+i]?frame43(i,'weta44_'+i,'مدل وتا · '+data[i][1]):'')+'</div>'+(rows.some(r=>r[2])&&photos['face'+i]?'<button class="pill" data-action="duet43" data-i="'+i+'">مقایسه با تصویرسازی اطلس</button>':'')+'</section>'
}
actions.duet43=b=>{
 const i=+b.dataset.i,rs=roles43(i).filter(r=>r[2])
 const update=n=>{
 $('inside').innerHTML='<div class="line"><h2>'+data[i][1]+'</h2><button class="icon" onclick="box.close()" aria-label="بستن">'+ico('close')+'</button></div><div class="duet43">'+frame43(i,'face'+i,'تصویرسازی اطلس · هوش مصنوعی')+frame43(i,rs[n][2],roleLabel43(rs[n]))+'</div>'+(rs.length>1?'<div class="flow">'+rs.map((r,j)=>'<button class="chip '+(j===n?'active':'')+'" data-v="'+j+'">'+(actors43[r[0]]?.[0]||'')+' · '+titles43[medium43(+r[1][0])]+'</button>').join('')+'</div>':'')
 $('inside').querySelectorAll('[data-v]').forEach(x=>x.onclick=()=>update(+x.dataset.v))
 }
 update(0);box.showModal()
}
const face43=(id)=>missingFace44.has(id)?'<img loading="lazy" class="head43" src="thumb/'+index43[id][0][1][2]+'.webp" alt="قاب مرتبط با نقش · '+esc(actors43[id][0])+'">':'<img class="head43" loading="lazy" decoding="async" src="actors/'+id+'.webp" alt="'+actors43[id][0]+'">'
function actorsPage43(sub){
 if(Object.hasOwn(actors43,sub)){
  const [fa,en,nat,url]=actors43[sub],roles=index43[sub]
  const profile=profile46(sub,roles)
  document.title=fa+' | بازیگران اطلس'
  main.innerHTML='<div class="center"><a href="#actors" class="link">همهٔ بازیگران ←</a><section class="sheet actor43"><div>'+face43(sub)+'<small>'+(missingFace44.has(sub)?'قاب گروهی نقش · عکس شخصی تأیید نشده':actorPhoto49(sub)?actorPhoto49(sub):['1.27','moody'].includes(sub)?'تصویر بازیگر در نقش':'تصویر نمایهٔ بازیگر')+'</small></div><div><h1>'+fa+'</h1><bdi>'+esc(en)+'</bdi><p>'+nat+'</p>'+ext(url,'منبع نمایه')+'</div></section>'+profile+'<h2>نقش‌ها در سرزمین میانه</h2><div class="frames43">'+roles.map(([i,r])=>frame43(i,r[2],linkId(i)+roleLabel43(['',...r.slice(1)]))).join('')+'</div></div>'
  return
 }
 main.innerHTML='<h1>بازیگران سرزمین میانه</h1><div class="flow"><input id="actorQuery" type="search" aria-label="جست‌وجوی بازیگر" placeholder="نام بازیگر یا شخصیت"><select id="actorWork" aria-label="اثر"><option value="">همهٔ آثار</option>'+works43.map((w,j)=>'<option value="'+j+'">'+work43(''+j)+'</option>').join('')+'</select></div><p id="actorCount" class="muted"></p><div class="actors43" id="actorResults"></div>'
 const render=()=>{
  const q=clean($('actorQuery').value),w=$('actorWork').value
  const ids=Object.keys(actors43).filter(id=>index43[id].some(([i,r])=>r[1].includes(w)&&clean(actors43[id].slice(0,3).join(' ')+data[i][1]+data[i][2]+(r[3]||'')+(names46[i]||[]).join(' ')).includes(q))).sort((a,b)=>actors43[a][0].localeCompare(actors43[b][0],'fa'))
  alphabet47(ids)
  $('actorCount').textContent=num(ids.length)+' بازیگر'
  $('actorResults').innerHTML=ids.map(id=>'<a href="#actors/'+id+'">'+face43(id)+'<div><b>'+actors43[id][0]+'</b>'+(missingFace44.has(id)?'<small>قاب مرتبط با نقش</small>':'')+'<small dir="ltr">'+actors43[id][1]+'</small><small>'+[...new Set(index43[id].map(([i])=>data[i][1]))].join('، ')+'</small></div></a>').join('')
 }
 $('actorQuery').oninput=$('actorWork').onchange=render;render()
}
features.actors=['بازیگران','چهرهٔ بازیگر و نقش‌ها','M5 21v-2a7 7 0 0114 0v2M16 6a4 4 0 11-8 0 4 4 0 018 0',actorsPage43]
const digits43=t=>String(t).replace(/[۰-۹]/g,x=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(x))
function duration43(i){
 const [,,,,b,d]=bios[i]||[]
 if(specific44[i])return specific44[i]
 if(b?.includes('درختان')&&d)return 'تقویم درختان، بدون تبدیل قطعی به سال خورشیدی'
 const read=x=>digits43(x).match(/^(\d+) (دوران (?:اول|دوم|سوم|چهارم))$/)
 const p=read(b),q=read(d)
 let n=facts43[i]?.[1]
 if([13,3,39,4,22].includes(i))n=({13:589,39:null,4:234,22:2901})[i]
 if(i===39||i===3||!d)return ''
 if(!n&&p&&q&&p[2]===q[2]&&+q[1]>+p[1])return 'حدود '+num(q[1]-p[1])+' سال، بر پایهٔ اختلاف سال‌ها'
 return n?(i===13?'حدود ':'')+num(n)+' سال':''
}
function supplement43(i){
 const [gender,,rank,full]=facts43[i]||[],[birth,end]=fate43[i]||[]
 const labels=[...new Set(roles43(i).flatMap(r=>Array.from(r[1],Number)))].sort((a,b)=>a-b)
 const range=labels.length?[labels[0],labels.at(-1)].filter((x,j,a)=>a.indexOf(x)===j).map(x=>work43(''+x)).join(' ← '):''
 return row43('نام اصلی',esc(full||data[i][2]))+row43('ریشه و لقب',roots43[i]||bios[i][1].map(esc).join('، '))+row43('جنسیت',gender)+row43('جایگاه',rank)+row43('زادگاه',birth||'ثبت نشده')+row43('سن یا وضعیت نهایی',duration43(i)||'در اطلس سن قطعی ثبت نشده')+row43('رویدادها و سرانجام',end)+row43('خاندان‌ها',families43(i).join('، '))+row43('حضور در متن داستان',bounds43[i])+row43('نخستین و آخرین اقتباس ثبت‌شده',range)
}
const groups43=[
 ['یاران حلقه',[2,10,11,21,23,24,25,26,27]],['همراهان تورین',[2,9,14,15,16,263,264,265,266,267,268,269,270,271,272]],
 ['شورای سفید',[0,1,2,7,12,562]],['ایستاری',[2,12,20,558]],['آخرین اتحاد',[1,4,5,6,7,85]],['والار',[98,99,100,101,102,103,104,105,106,107,108,109,110,111,68]],
 ['مدافعان میناس تیریت',[2,26,28,29,30,31,57]],['سپاه غرب در دروازهٔ سیاه',[2,11,21,23,26,31]],['حاملان سه حلقه در پایان دوران سوم',[0,1,2,522]],['نگهبانان ریوندل',[1,166,371,372,46]],['یاران سفر به آمان',[0,1,2,9,10,61]],['مقاومت در برابر مورگوت',[114,115,141,120]],['خدمتگزاران مورگوت',[3,8,112,540,541]],['نومه‌نور در سریال',[4,5,38,39,48]],['خاندان بارد در فیلم',[19,281,282,283]],['سواران روهان',[29,31,343,346,347,938]],['حلقه‌به‌دوشان',[4,9,10,13,24,71]],['نبرد پنج سپاه',[16,17,19,252,273,86]]
]
const edges43={}
function edge43(i,j,t,u=t){
 if(!data[i]||!data[j]||+i===+j)return
 ;((edges43[i]??={})[t]??=new Set()).add(+j)
 if(u)edge43(j,i,u,'')
}
for(const [t,ids] of groups43)for(let i of ids)for(let j of ids)edge43(i,j,t,'')
for(let [t,sets] of [
 ['دوستی',[[2,9,10,21,1],[10,24,25,26],[11,23],[21,11,23],[9,15],[25,29],[26,28],[115,116],[119,160]]],
 ['هم‌پیمانی',[[2,29,31,0,20],[0,1,33,7],[19,17,252],[4,6,5],[21,29,31,28],[927,25,26],[116,117,542],[10,43,899],[273,9,2]]],
 ['دشمنی',[[2,3,8,12,950],[10,3,950,538],[24,538,13],[21,3,950,952],[30,950],[25,950],[11,3],[19,18],[16,18],[9,18],[3,0,1,4,5,6,34,115,116,117],[12,29,927],[112,113,114,116,117,120,141],[119,540],[245,274],[252,274],[273,275],[542,543],[345,29],[27,3]]],
 ['در اقتباس',[[96,11,264],[40,3,42],[36,1,37],[34,3],[43,2],[41,2]]]
])for(let [i,...ls] of sets)for(let j of ls)edge43(i,j,t)
for(let [i,ls] of Object.entries(gear))for(let j of ls)edge43(i,j,'اشیا و همراهان','پیوند با شخصیت')
for(let [i,ls] of Object.entries(kin42))for(let j of Object.keys(ls))edge43(i,j,'خویشاوندی','')
for(let [i,v] of Object.entries(landbook43))for(let j of v[4])edge43(j,i,'قلمرو','چهره‌های مرتبط')
const realms43={44:[35,36,37,15,233],45:[3,950,951,952,942,943],46:[1,22,21,9,371,372,945],47:[0,33,922,923,924],48:[4,5,38,39,202,228],49:[34],50:[6,7],51:[9,10,24,25,26,313,316,320],52:[14,15,16,18,23,245,248,252,263,264,265,266,267,268,269,270,271,272],54:[11,17,20,96],55:[21,27,28,32,354,940],56:[29,30,31,345,346,347,343,938],60:[953],62:[0,98,99,100,101,102,103,104,105,106,107,108,109,110,111],123:[117,121,151,160],448:[43,899],464:[19,279,280,281,282,283]}
for(let i of ids43)for(let home of bios[i]?.[6]||[]){
 let j=data.findIndex(x=>x[0]==='مکان'&&x[2].toLowerCase()===home.toLowerCase())
 if(j>=0)(realms43[j]??=[]).push(i)
}
for(let [j,ls] of Object.entries(realms43))for(let i of ls)edge43(i,j,'قلمرو','چهره‌های مرتبط')
const connections43=i=>Object.keys(edges43[i]||{})
function network43(sub){
 const i=+sub,root=edges43[i]?i:2
 main.innerHTML='<div class="center"><h1>شبکهٔ ارتباط‌ها</h1><div class="flow"><select id="root43" aria-label="مرکز شبکه">'+Object.keys(edges43).sort((a,b)=>data[a][1].localeCompare(data[b][1],'fa')).map(n=>'<option value="'+n+'" '+(+n===root?'selected':'')+'>'+data[n][1]+'</option>').join('')+'</select></div><div class="flow picks" id="groups43"></div><div id="nodes43"></div></div>'
 $('root43').onchange=e=>atlasRoute.hash='network/'+e.target.value
 const render=t=>{
 const groups=connections43(root)
 $('groups43').innerHTML=['',...groups].map((x,j)=>'<button class="chip '+(x===t?'active':'')+'" data-g="'+j+'">'+(x||'همه')+'</button>').join('')
 $('groups43').querySelectorAll('button').forEach(b=>b.onclick=()=>render(groups[+b.dataset.g-1]||''))
 const node=(j,center=false)=>'<a class="node43" href="#'+(center?'item':'network')+'/'+j+'">'+(byId(j)[0]?img(byId(j)[0]):ico('world'))+'<b>'+data[j][1]+'</b></a>'
 $('nodes43').innerHTML='<div class="root43">'+node(root,true)+'</div><p class="muted">با انتخاب هر چهره، شبکه را از آن‌جا ادامه بده. با لمس مرکز، شناسنامه باز می‌شود.</p>'+groups.filter(x=>!t||x===t).map(x=>'<section class="branch43"><h3>'+x+'</h3><div>'+[...edges43[root][x]].map(n=>node(n)).join('')+'</div></section>').join('')+(root===2?'<p>عصای گندالف نیز در کنار گلامدرینگ، ناریا و شدوفکس از نشانه‌های اوست.</p>':'')
 }
 render('')
}
features.network=['شبکهٔ ارتباط‌ها','دوستان، دشمنان و گروه‌ها','M12 4L5 18h14L12 4M4 15a3 3 0 100 6 3 3 0 000-6M20 15a3 3 0 100 6 3 3 0 000-6M12 1a3 3 0 100 6 3 3 0 000-6',network43]

