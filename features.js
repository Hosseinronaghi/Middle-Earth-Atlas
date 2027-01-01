const features={},extraPhotos={},aliases={},actions={},afterPage=[]
const idOf=en=>{let i=data.findIndex(d=>d[2]===(en==='Moria'?'Khazad-dum Moria':en));if(i<0)throw Error(en);return i}
const linkId=i=>'<a class="chip" href="#item/'+i+'">'+data[i][1]+'</a>'
const linkName=n=>linkId(idOf(n))
const cast={
 0:['مورفید کلارک','کیت بلانشت','کیت بلانشت','در سریال در پی سائورون است. در اواخر دوران سوم، نگهبان لورین و یاور حامل حلقه است.'],
 1:['رابرت آرامایو','هوگو ویوینگ','هوگو ویوینگ','از دربار گیل‌گالاد در دوران دوم تا میزبانی شورای ریوندل در دوران سوم.'],
 2:['دنیل ویمن','ایان مک‌کلن','ایان مک‌کلن','سریال غریبه را در دوران دوم نشان می‌دهد. در گاه‌شماری ضمیمهٔ ب، ایستاری حدود سال ۱۰۰۰ دوران سوم از غرب می‌آیند.'],
 3:['چارلی ویکرز','بندیکت کامبربچ','سالا بیکر در پیش‌درآمد','آناتار در ارگیون، نکرومانسر در دول گولدور و ارباب موردور سه نمود از یک شخصیت‌اند.'],
 4:['ماکسیم بالدری','','هری سینکلر','اواخر دوران دوم و سال‌های نخست دوران سوم.'],
 5:['لوید اوون','','پیتر مک‌کنزی','از نومه‌نور تا نبرد اتحاد آخر.'],
 6:['بنجامین واکر','','مارک فرگوسن','دوران دوم و پیش‌درآمد فیلم نخست.'],
 7:['بن دنیلز','','مایکل الزورث','از بندرگاه‌های خاکستری تا پایان دوران سوم.'],
 9:['','مارتین فریمن و ایان هولم','ایان هولم','در سال ۲۹۴۱ دوران سوم به اره‌بور می‌رود. جشن صدویازده‌سالگی‌اش در سال ۳۰۰۱ است.'],
 10:['','الایجا وود','الایجا وود','حضورش در هابیت در قاب روایت بیلبوی سالخورده است.'],
 11:['','اورلاندو بلوم','اورلاندو بلوم','حضورش در سفر بیلبو افزودهٔ اقتباس سینمایی است.'],
 12:['','کریستوفر لی','کریستوفر لی','دیدار شورای سفید پیش از جنگ حلقه اتفاق می‌افتد.'],
 13:['','اندی سرکیس','اندی سرکیس','از معماهای غار تا راهنمایی فرودو و سم.']
}
function compare(sub){
 let [a,b]=(sub||'0,1').split(',').map(Number)
 if(data[a]?.[0]!=='شخصیت')a=0
 if(data[b]?.[0]!=='شخصیت'||b===a)b=a===1?0:1
 const select=(i,k)=>'<select aria-label="شخصیت '+k+'" id="c'+k+'">'+data.map(([t,n,en],j)=>t==='شخصیت'?'<option value="'+j+'" '+(i===j?'selected':'')+'>'+n+' · '+en+'</option>':'').join('')+'</select>'
 function row(label,fn){return '<div class="band">'+label+'</div><div class="duo">'+[a,b].map(i=>'<div>'+fn(i)+'</div>').join('')+'</div>'}
 main.innerHTML='<div class="center"><h1>مقایسهٔ شخصیت‌ها</h1><p class="muted">دو نفر را انتخاب کن. سریال و فیلم‌ها روایت‌های مستقلی دارند.</p><div class="flow picks">'+[0,1,2,3,9].map(i=>'<a class="chip '+(i===a?'active':'')+'" href="#compare/'+i+','+(b===i?a:b)+'">'+data[i][1]+'</a>').join('')+'</div><div class="duo">'+select(a,1)+select(b,2)+'</div><div class="matrix">'+row('پرونده',i=>linkId(i)+'<small dir="ltr">'+data[i][2]+'</small>')+works.slice(0,3).map((w,j)=>row(w+' · '+(j?'دوران سوم':'دوران دوم'),i=>{
 let k=i+['r','h','l'][j],act=cast[i]?.[j];return (photos[k]?'<button onclick="openPic(\''+k+'\','+i+')">'+img(k)+'</button>':'')+(act|| (data[i][3].split('،').includes(w)?'ذکر در اثر':'اطلاعاتی ثبت نشده'))
 })).join('')+row('دوره و روایت',i=>cast[i]?.[3]||data[i][3])+row('نقش و پیوندها',i=>data[i][4])+'</div></div>'
 for(let k of [1,2])$('c'+k).onchange=()=>{let x=+$('c1').value,y=+$('c2').value;if(x===y){x=b;y=a}atlasRoute.hash='compare/'+x+','+y}
}
features.compare=['مقایسه','بازیگران و تفاوت روایت‌ها','M3 5h7v14H3zM14 5h7v14h-7z',compare]
const families=[
 ['فینوه','Finwe+Miriel Serinde>Feanor','Finwe+Indis>Fingolfin+Finarfin','Feanor+Nerdanel>Maedhros+Maglor+Celegorm+Caranthir+Curufin+Amrod+Amras','Curufin>Celebrimbor','Fingolfin+Anaire>Fingon+Turgon+Aredhel+Argon','Finarfin+Earwen>Finrod+Angrod+Aegnor+Galadriel'],
 ['الف‌های دوریات','Thingol+Melian>Luthien','Luthien+Beren>Dior','Dior+Nimloth>Elured+Elurin+Elwing','Elwing+Earendil>Elrond+Elros'],
 ['الروند','Galadriel+Celeborn>Celebrian','Elwing+Earendil>Elrond+Elros','Elrond+Celebrian>Elladan+Elrohir+Arwen','Arwen+Aragorn>Eldarion'],
 ['دورین','Dain I>Thror+Fror+Gror','Thror>Thrain II','Thrain II>Thorin Oakenshield+Frerin+Dis','Dis>Fili+Kili','Gror>Nain son of Gror','Nain son of Gror>Dain Ironfoot','Dain Ironfoot>Thorin III','Farin>Fundin+Groin','Fundin>Balin+Dwalin','Groin>Gloin+Oin','Gloin>Gimli'],
 ['نومه‌نور','Elros>Vardamir','Vardamir>Tar-Amandil','Tar-Amandil>Tar-Elendil','Tar-Elendil>Silmarien+Tar-Meneldur','Silmarien>Valandil of Andunie','Tar-Meneldur>Aldarion','Aldarion+Erendis>Ancalime','Ar-Gimilzor+Inzilbeth>Tar-Palantir+Gimilkhad','Tar-Palantir>Miriel','Gimilkhad>Pharazon'],
 ['آراگورن','Amandil>Elendil','Elendil>Isildur+Anarion','Isildur>Elendur+Aratan+Ciryon+Valandil','Anarion>Meneldil','Arador>Arathorn II','Dirhael+Ivorwen>Gilraen','Arathorn II+Gilraen>Aragorn','Aragorn+Arwen>Eldarion'],
 ['بگینز','Balbo Baggins>Mungo+Largo','Mungo>Bungo+Longo','Bungo+Belladonna Took>Bilbo Baggins','Longo>Otho','Otho+Lobelia>Lotho','Largo>Fosco','Fosco>Drogo+Dora Baggins+Dudo','Drogo+Primula>Frodo Baggins'],
 ['روهان','Thengel+Morwen of Lossarnach>Theoden+Theodwyn','Theoden+Elfhild>Theodred','Theodwyn+Eomund>Eomer+Eowyn','Eowyn+Faramir>Elboron'],
 ['گوندور','Ecthelion II>Denethor','Denethor+Finduilas of Dol Amroth>Boromir+Faramir','Faramir+Eowyn>Elboron','Imrahil>Lothiriel','Beregond>Bergil'],
 ['گوندولین','Fingolfin+Anaire>Turgon+Aredhel','Turgon+Elenwe>Idril','Aredhel+Eol>Maeglin','Huor+Rian>Tuor','Tuor+Idril>Earendil','Earendil+Elwing>Elrond+Elros'],
 ['خاندان هادر','Hador>Galdor the Tall','Galdor the Tall+Hareth>Hurin+Huor','Hurin+Morwen>Turin+Lalaith+Nienor','Huor+Rian>Tuor'],
 ['گمجی','Hamfast+Bell Goodchild>Samwise Gamgee','Tolman Cotton>Rosie Cotton','Samwise Gamgee+Rosie Cotton>Elanor+Frodo Gardner+Rose Gardner']
].map(([title,...rows])=>[title,rows.map(s=>s.split('>').map(g=>g.split('+').map(idOf)))])
function family(sub){
 let [f,focus]=String(sub||'0').split(',').map(Number);if(!families[f])f=0
 const [title,rows]=families[f],members=new Set(rows.flat(2))
 if(!members.has(focus))focus=-1
 let x=focus<0?rows:rows.filter(r=>r.flat().includes(focus))
 const treeNode=i=>'<a class="node '+(i===focus?'chosen':'')+'" href="#tree/'+f+','+i+'">'+(byId(i)[0]?img(byId(i)[0]):'')+data[i][1]+'</a>'
 main.innerHTML='<div class="center"><h1>شجره‌نامه</h1><div class="flow picks">'+families.map(([name],j)=>'<a class="chip '+(j===f?'active':'')+'" href="#tree/'+j+'">'+name+'</a>').join('')+'</div><h2>'+title+'</h2><p class="muted">خط‌ها فرزندان مستقیم را نشان می‌دهند. شاخه‌های جدا با هم نسبت قطعی ندارند. یک نام را برای دیدن خانوادهٔ نزدیکش بزنید.</p>'+(focus>=0?'<div class="line">'+linkId(focus).replace(data[focus][1],'پروندهٔ '+data[focus][1])+'<a class="link" href="#kinship/'+focus+'">مسیر خویشاوندی</a><a class="link" href="#tree/'+f+'">کل خاندان</a></div>':'')+x.map(([parents,kids])=>'<section class="branch"><div>'+parents.map(treeNode).join('<b>+</b>')+'</div><small>فرزندان</small><div>'+kids.map(treeNode).join('')+'</div></section>').join('')+'</div>'
}
features.tree=['شجره‌نامه','شاخه‌های خانوادگی','M9 3h6v6H9zM12 9v4M5 16v-3h14v3M2 16h6v5H2zM16 16h6v5h-6z',family]
const familyLinks=i=>families.map(([name,x],j)=>x.flat(2).includes(i)?'<a class="chip" href="#tree/'+j+','+i+'">خاندان '+name+'</a>':'').join('')
