'use strict'
// Append-only dossier numbers keep old links, backups and annotations stable.
const newcomers47=[
 ['برانوین','Bronwyn','زن','درمانگر تیرحراد','برونوین برون‌وین','برانوین در تیرحراد به درمان مردم می‌پردازد و مادر تئو است. پس از دیدن ویرانی هوردن، همراه آروندیر دربارهٔ بازگشت اورک‌ها هشدار می‌دهد. در برج اوستیریت مردم را به مقاومت فرامی‌خواند. از نبرد روستا جان به در می‌برد، اما زخم‌هایش سرانجام جان او را می‌گیرند.','نازنین بنیادی','Nazanin Boniadi','ایران و بریتانیا'],
 ['تئو','Theo','مرد','پسر برانوین','تیو تئو','تئو در انبار والدرگ دستهٔ شمشیری را می‌یابد که با خون بیدار می‌شود. او برای نجات مادرش آن را به آدار می‌دهد. پس از فوران کوه آتش همراه گالادریل از میان خاکسترها می‌گذرد. در پل‌آرگیر، سوگ مادر و دیدار با ایسيلدور مسیر او را تغییر می‌دهند.','تایرو محافیدین','Tyroe Muhafidin','استرالیا'],
 ['کمن','Kemen','مرد','پسر فارازون','کِمِن کِمن','کمن با ائارین به اعزام سپاه نومه‌نور اعتراض می‌کند و برای جلوگیری از سفر به کشتی‌ها آسیب می‌زند. پس از قدرت‌گیری پدرش در معبد وفاداران با الندیل و والاندیل درگیر می‌شود. مأموریت بعدی او در پل‌آرگیر، منافع نومه‌نور را به زندگی پناهندگان گره می‌زند.','لئون وادهام','Leon Wadham','نیوزیلند'],
 ['والدرگ','Waldreg','مرد','مهمانخانه‌دار تیرحراد','والدرِگ والد‌رگ','والدرگ نشان سائورون را بر دستهٔ شکسته می‌شناسد. بخشی از پناهندگان را به تسلیم در برابر آدار ترغیب می‌کند و با به کار انداختن سازوکار سد، آب را به خندق‌های اورک‌ها می‌فرستد. در آغاز فصل دوم در موردور به هالبرندِ اسیر آزار می‌رساند.','جف مورل','Geoff Morrell','استرالیا'],
 ['باراهیر کارگزار','Barahir (Steward of Gondor)','مرد','هشتمین کارگزار فرمانروا','براهیر کارگزار Barahir of Gondor Steward','پس از هادور، باراهیر هفده سال در دورهٔ صلحِ مراقبانه ادارهٔ گوندور را بر عهده داشت. پسرش دیور جانشین او شد. ریان، دختر باراهیر، مادر دنه‌تور یکم بود. این کارگزار با باراهیر پدر برن و براهیرِ نوهٔ فارامیر هم‌نام است.']
]
newcomers47.forEach(([fa,en,gender,role,alt,txt,af,ae,nat],j)=>{
 const i=1021+j,screen=j<4,work=screen?'حلقه‌های قدرت':'ارباب حلقه‌ها، ضمیمهٔ الف'
 data[i]=['شخصیت',fa,en,work,role+' · '+txt.split('.')[0]+'.']
 aliases[i]=alt; notes42[i]=txt; facts43[i]=[gender,screen?null:122,role,en]
 if(screen){
  standaloneAdaptations.add(i)
  bios[i]=['انسان',[],[],[],'','',[j===2?'Numenor':'Southlands'],'',['sa']]
  screens42[i]=['',txt]
  const id='c47'+j
  actors43[id]=[af,ae,nat,portraitRefs47[id]]
  cast43[i]=[]
 }else{
  bios[i]=['انسان',[],[846],[845],'۲۲۹۰ دوران سوم','۲۴۱۲ دوران سوم',['Minas Tirith'],'',['ta']]
  refs42[i]=['RE','HE','Y'];for(const code of refs42[i])pages42[code].push(i)
  bios[846][3].push(i);bios[845][2].push(i)
  pair42(i,846,'والد','فرزند');pair42(845,i,'والد','فرزند')
  dyn42[4][1][7]=i;order42[846][2]=order42[845][1]=i;order42[i]=[dyn42[4][0],846,845]
  const g=families.findIndex(x=>x[0]==='کارگزاران گوندور')
  branch42(g,[i,845]);for(const a of [i,845])(familyIndex[a]??=new Set()).add(g)
  data[845][4]='دیور، فرزند باراهیر، نهمین کارگزار فرمانروا بود. پس از او دنه‌تور یکم، پسر خواهرش، جانشین وی شد.'
 }
 addFace(i,'face'+i);photos['face'+i][4]='اطلس ۴.۷ · هوش مصنوعی'
})
for(const i of [142,159,161,165])photos['face'+i][4]='اطلس ۴.۷ · هوش مصنوعی'
for(const [i,w,n,k,url,ref]of frames47){
 stills43[k]=[url,ref];hires46.add(k)
 cast43[i].push([i>=1021?'c47'+(i-1021):cast43[i][0][0],w,k,'قسمت '+String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]),ref])
}
for(const [a,b,x,y] of [[1021,1022,'پسر','مادر'],[39,1023,'پسر','پدر']]){
 ;(adaptKin42[a]??=[]).push([b,x+' در سریال']);(adaptKin42[b]??=[]).push([a,y+' در سریال'])
}
for(const [n,a,b]of [['سرزمین‌های جنوبی در سریال',1021,1022],['نومه‌نور در سریال',39,1023]]){
 const g=families.push([n,[[[a],[b]]]])-1
 for(const i of [a,b])(familyIndex[i]??=new Set()).add(g)
}
for(const [i,w,k,url,src,label] of films47){
 stills43[k]=[url,src]
 if(i===29||i===343)hires46.add(k)
 cast43[i].unshift([cast43[i][0][0],w,k,label,src])
}
// Prefer documented episode stills in the profile, retain the previous publicity references.
for(const id of new Set(frames47.map(x=>x[0]))){
 cast43[id].sort((a,b)=>Number(a[1].length>1)-Number(b[1].length>1)||+a[1][0]-b[1][0])
}
