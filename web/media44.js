'use strict'
// v4.4 preserves every published item number and every saved image key.
const additions44=[
 [96,'تائوریل','Tauriel','الف','زن','هابیت','ta','فرماندهٔ نگهبانان جنگل','تائوریل از تالارهای تراندویل بیرون می‌رود تا اورک‌ها را دنبال کند. در شهر دریاچه، کیلی را با گیاه آتلاس درمان می‌کند. پیوند این دو به روایت سینمایی تعلق دارد.','Mirkwood'],
 [1012,'لورتز','Lurtz','اوروک','مرد','ارباب حلقه‌ها','ta','فرماندهٔ دستهٔ سارومان','در فیلم یاران حلقه مأموریت می‌گیرد هابیت‌ها را زنده به آیزنگارد ببرد. در آمون هن به بورومیر تیر می‌زند و در نبرد با آراگورن کشته می‌شود. در رمان، اورک‌های مهاجم چنین فرمانده نام‌داری ندارند.','Isengard'],
 [1013,'مادریل','Madril','انسان','مرد','ارباب حلقه‌ها','ta','تکاور ایتیلین','مادریل در دو برج در کنار فارامیر با تصمیم او دربارهٔ فرودو روبه‌رو می‌شود. در بازگشت پادشاه هنگام عقب‌نشینی مدافعان اوسگیلیات زخمی می‌شود و گوتموگ او را می‌کشد.','Ithilien'],
 [1014,'ائارین','Eärien','انسان','زن','حلقه‌های قدرت','sa','شاگرد صنف سازندگان','دختر الندیل در نومه‌نور آرزوی ورود به صنف سازندگان را دارد. با کمن آشنا می‌شود و اختلاف سیاسی دربارهٔ رابطه با الف‌ها، میان او و پدرش فاصله می‌اندازد.','Numenor'],
 [1015,'پاپی پرودفلو','Poppy Proudfellow','هارفوت','زن','حلقه‌های قدرت','sa','همراه نوری','پاپی پس از از دست دادن خانواده‌اش گاری را خود می‌کشد. نوری را در نگهداری از غریبه یاری می‌کند و در سفر به رون، آوازهای کوچ هارفوت‌ها را به نشانه‌های مسیر پیوند می‌زند.','Rhun'],
 [1016,'سادوک باروز','Sadoc Burrows','هارفوت','مرد','حلقه‌های قدرت','sa','مسئول مسیر کوچ','سادوک از روی ستاره‌ها و یادداشت‌های کهن راه کوچ را می‌سنجد. در پایان فصل اول برای یاری غریبه با نوری و همراهانش می‌رود و زخم مرگباری برمی‌دارد.','Rhovanion'],
 [1017,'خامول','Khamûl','انسان','مرد','قصه‌های ناتمام،ارباب حلقه‌ها،حلقه‌های قدرت','ta','سوار سیاه و فرماندهٔ دول گولدور','خامول شرقی از نه شبح حلقه بود و پس از شاه جادوپیشه جایگاه داشت. در روایت «شکار حلقه» فرماندهی دول گولدور را بر عهده گرفت و در جست‌وجوی بگینز به هابیتون رسید.','Dol Guldur'],
 [1018,'تراینِ خزد‌دوم','Prince Thrain','دورف','مرد','حلقه‌های قدرت','sa','شاهزادهٔ خاندان دورین','در فصل سوم، برادر بزرگ‌تر دورین چهارم در داستان جانشینی خزد‌دوم معرفی می‌شود. تراین یکم و تراین دوم، پدر تورین، در گاه‌شمار کتاب شخصیت‌هایی جدا هستند.','Khazad-dum Moria'],
 [1019,'جادوگر تاریک','Dark Wizard','جادوگر','مرد','حلقه‌های قدرت','sa','جادوگر رون','در روایت سریال پیروانش در شرق به دنبال غریبه می‌گردند. او در رون با غریبه روبه‌رو می‌شود. هویت او در این مدخل به هیچ‌یک از جادوگران نام‌دار کتاب نسبت داده نشده است.','Rhun'],
 [1020,'مارنوخ','Marnûkh','اورک','مرد','حلقه‌های قدرت','sa','اورک فصل سوم','در معرفی رسمی فصل سوم از این اورک به‌عنوان شخصیتی رازآلود یاد شده است. او در شجره‌نامهٔ شخصیت‌های کتاب جای ندارد.','']
]
for(const [i,n,en,r,gender,work,era,rank,txt,home] of additions44){
 data[i]=['شخصیت',n,en,work,rank+' در '+(i===1017?'دوران سوم':work)+'؛ '+txt.split('.')[0]+'.']
 bios[i]=[r,[],[],[],'','',home?[home]:[],'',[era]]
 if(i!==1017)standaloneAdaptations.add(i)
 notes42[i]=txt
 facts43[i]=[gender,null,rank,en]
 addFace(i,'face'+i)
 photos['face'+i][4]='اطلس ۴.۴ · هوش مصنوعی'
 if(i!==1017)(screens42[i]??=['',''])[era==='ta'?0:1]=txt
}
sources42.KH44=['قصه‌های ناتمام','بخش سوم · شکار حلقه','جست‌وجوی نازگول در شایر']
refs42[1017]=['KH44'];pages42.KH44=[1017]
aliases[1017]='Khamul خامول خامل نزگول نازگول'
aliases[1014]='Earien اری‌ین ائارین اریان'
aliases[1015]='پاپی پراودفلو'
aliases[1018]='Thráin پسر دورین سوم'
aliases[1020]='Marnukh مارنوک'
bios[1017][8]=['sa','ta']
bios[1017][5]='۳۰۱۹ دوران سوم'
screens42[1017]=['نه سوار در فیلم حضور دارند. انتساب یک چهرهٔ مشخص به خامول در این بخش قطعی نیست.','در فصل سوم، زوبین وارلا در نقش انسانی از رون ظاهر می‌شود.']
screens42[232][1]='در دو فصل نخست از رفتن آناریون به غرب نومه‌نور گفته می‌شود. اندرو ریچاردسون در فصل سوم نقش او را بازی می‌کند.'
screens42[33][1]='گالادریل از جدایی از همسرش می‌گوید. در فصل سوم جیمی کمپبل باور نقش کله‌بورن را بر عهده دارد.'
screens42[899][1]='آواز گلدبری با صدای رایا یاربرو در فصل دوم شنیده می‌شود.'
for(const [a,b,t,u] of [[5,1014,'دختر','پدر'],[4,1014,'خواهر','برادر'],[232,1014,'خواهر','برادر'],[36,1018,'برادر بزرگ‌تر','برادر کوچک‌تر'],[35,1018,'پسر','پدر']]){
 ;(adaptKin42[a]??=[]).push([b,t+' در سریال']);(adaptKin42[b]??=[]).push([a,u+' در سریال'])
}


const scenes44={
 "8r": [
  "",
  "قسمت ۸ · رویارویی در خزد‌دوم"
 ],
 "film43t115_1": [
  "",
  "قسمت ۱ · والینور"
 ],
 "7l": [
  "",
  "بندرگاه‌های خاکستری، در پس‌زمینه"
 ],
 "film43K354j_0": [
  "",
  "چشم‌انداز آرون"
 ],
 "14h": [
  "",
  "پرترهٔ تبلیغاتی هابیت"
 ],
 "10h": [
  "",
  "بگ‌اند"
 ],
 "10l": [
  "",
  "شایر"
 ],
 "0r": [
  "6",
  ""
 ],
 "1r": [
  "6",
  ""
 ],
 "2h": [
  "3",
  ""
 ],
 "6r": [
  "6",
  ""
 ],
 "8l": [
  "0",
  ""
 ],
 "17h": [
  "4",
  ""
 ],
 "23l": [
  "2",
  ""
 ],
 "24l": [
  "2",
  ""
 ],
 "25l": [
  "1",
  ""
 ],
 "26l": [
  "2",
  ""
 ],
 "29l": [
  "1",
  ""
 ],
 "31l": [
  "1",
  ""
 ],
 "32l": [
  "2",
  ""
 ],
 "film4338b_0": [
  "6",
  ""
 ],
 "41r": [
  "6",
  ""
 ],
 "96x": [
  "4",
  ""
 ],
 "film43g281_2": [
  "5",
  ""
 ],
 "zb53_0": [
  "1",
  ""
 ],
 "12h": [
  "3",
  ""
 ],
 "15h": [
  "3",
  ""
 ],
 "film44_0_whichild_0": [
  "6",
  "قسمت ۱ · کنار آب"
 ],
 "film44_9_wboy_0": [
  "3",
  "جشن تابستان"
 ],
 "film44_248_Chauj0022": [
  "3",
  "پیش‌درآمد در اره‌بور"
 ],
 "film44_298_woth_0": [
  "5",
  "حراج بگ‌اند"
 ],
 "film44_1013_wma_0": [
  "2",
  "در اوسگیلیات همراه فارامیر"
 ]
}, art44={
 "weta44_284": [
  284,
  "https://www.thewetamuseum.com/hobbit_auj/statues/hobmini_trolltom01.jpg",
  "https://www.thewetamuseum.com/hobbit_auj/statues/hobmini_trolltom.html"
 ],
 "weta44_285": [
  285,
  "https://hobby-store.biz/images/products/additional/4061_a_3.jpg",
  "https://hobby-store.biz/product/description/4061/Hobbit-Bert-the-Troll-WETA-WETAHTB.html"
 ],
 "weta44_286": [
  286,
  "https://i0.wp.com/www.henneth-annun.ru/wp-content/uploads/2013/09/hobbittrollwilliamalrg2a.jpg?ssl=1",
  "https://www.henneth-annun.ru/index.php/2013/09/weta-troll-william/"
 ],
 "place44_46": [
  46,
  "https://assets.aboutamazon.com/14/f2/049b987e43689ba94d9d05a6a393/rivendell-hero-trop-amazon-news.png",
  "https://www.aboutamazon.com/news/entertainment/lord-of-the-rings-rings-of-power-season-3-prime-video"
 ],
 "place44_51": [
  51,
  "https://i.pinimg.com/originals/75/97/8e/75978e89b1aba3990fc53418413619ae.jpg",
  "https://www.pinterest.com/pin/553379872936693605/"
 ]
}, missingFace44=new Set([
 "5.44",
 "jason",
 "sonia"
])
Object.assign(actors43,{
 "1.20": [
  "جان باخ",
  "John Bach",
  "ولز",
  "https://www.themoviedb.org/person/29094-john-bach"
 ],
 "6.17": [
  "مگان ریچاردز",
  "Megan Richards",
  "انگلستان",
  "https://www.themoviedb.org/person/2145794-megan-richards"
 ],
 "6.20": [
  "اما هوروات",
  "Ema Horvath",
  "آمریکا",
  "https://www.themoviedb.org/person/1921268-ema-horvath"
 ],
 "6.27": [
  "زوبین وارلا",
  "Zubin Varla",
  "انگلستان",
  "https://www.themoviedb.org/person/27332-zubin-varla"
 ],
 "6.30": [
  "جیمی کمپبل باور",
  "Jamie Campbell Bower",
  "انگلستان",
  "https://www.themoviedb.org/person/83356-jamie-campbell-bower"
 ],
 "6.35": [
  "لنی هنری",
  "Lenny Henry",
  "انگلستان",
  "https://www.themoviedb.org/person/53519-lenny-henry"
 ],
 "6.41": [
  "ادی مارسن",
  "Eddie Marsan",
  "انگلستان",
  "https://www.themoviedb.org/person/1665-eddie-marsan"
 ],
 "6.62": [
  "اندرو ریچاردسون",
  "Andrew Richardson",
  "بریتانیا",
  "https://www.themoviedb.org/person/2007711-andrew-richardson"
 ],
 "6.143": [
  "آملی چایلد ویلیرز",
  "Amelie Child Villiers",
  "بریتانیا",
  "https://www.themoviedb.org/person/2957279-amelie-child-villiers"
 ],
 "6.234": [
  "سایمون پگ",
  "Simon Pegg",
  "انگلستان",
  "https://www.themoviedb.org/person/11108-simon-pegg"
 ],
 "6.22": [
  "کیاران هایندز",
  "Ciarán Hinds",
  "ایرلند شمالی",
  "https://www.themoviedb.org/person/8785-ciaran-hinds"
 ],
 "6.31": [
  "آدام یانگ",
  "Adam Young",
  "بریتانیا",
  "https://www.themoviedb.org/person/2223768-adam-young"
 ],
 "2.57": [
  "اما دیکین",
  "Emma Deakin",
  "",
  "https://www.themoviedb.org/person/2089102-emma-deakin"
 ],
 "5.44": [
  "برایان هاتر",
  "Brian Hotter",
  "",
  "https://www.themoviedb.org/person/2920366-brian-hotter"
 ],
 "sonia": [
  "سونیا فوربز آدام",
  "Sonia Forbes-Adam",
  "",
  "https://tolkiengateway.net/wiki/Belladonna_Took"
 ],
 "norman": [
  "نورمن فورسی",
  "Norman Forsey",
  "",
  "https://www.elfenomeno.com/en/info/ver/26854/norman-forsey"
 ],
 "jason": [
  "جیسون سکتو",
  "Jason Secto",
  "نیوزیلند",
  "https://tolkiengateway.net/wiki/Jason_Secto"
 ],
 "raya": [
  "رایا یاربرو",
  "Raya Yarbrough",
  "آمریکا",
  "https://commons.wikimedia.org/wiki/Category%3ARaya_Yarbrough"
 ]
})
Object.assign(stills43,{
 "film44_0_whichild_0": [
  "https://img.netzwelt.de/dw1200_dh675_sw1200_sh675_sx0_sy0_sr16x9_nu0/picture/original/2024/01/junge-galadriel--ringe-macht-394084.jpeg",
  "https://www.netzwelt.de/serien/herr-ringe-serie/226911-herr-ringe-unsterblich-ewig-jungso-altern-elben-03012025.html"
 ],
 "film44_9_wboy_0": [
  "https://tolkiengateway.net/w/images/archive/f/fa/20251025130033%21Little_Bilbo_in_2894.jpg",
  "https://tolkiengateway.net/w/index.php?t=20250609145532&title=File%3ALittle_Bilbo_in_2894.jpg"
 ],
 "film44_248_Chauj0022": [
  "https://framecaplib.com/lotrlib/images/hauj/hauj0022.jpg",
  "https://framecaplib.com/lotrlib/html/episodes/images/hauj/hauj0022.htm"
 ],
 "film44_298_woth_0": [
  "https://i.imgur.com/xYX3To1g.jpg",
  "https://imgur.com/gallery/sackville-bagginses-hoDaKS7"
 ],
 "film44_1012_whilurtz_0": [
  "https://m.media-amazon.com/images/M/MV5BZDIzYjIwOTUtOGE0YS00NWZmLTk0NTUtYjYwM2QyMDRhZDcwXkEyXkFqcGc%40._V1_.jpg",
  "https://www.imdb.com/title/tt0120737/characters/nm0538692/"
 ],
 "film44_1013_wma_0": [
  "https://m.media-amazon.com/images/M/MV5BYjA2MDZjZjktZDFjZi00OThlLWE5MTYtNTUxMTA3MGM3ODFhXkEyXkFqcGc%40._V1_.jpg",
  "https://www.imdb.com/title/tt0167260/characters/nm0045324/"
 ],
 "film44_1014_whiearien_0": [
  "https://imgix.bustle.com/uploads/image/2022/10/18/312b74cf-76eb-4c99-8509-b1c8f7323192-earien_-_the_rings_of_power-copy.jpg?crop=faces&dpr=2&fit=crop&h=266&w=374",
  "https://www.inverse.com/entertainment/rings-of-power-season-2-numenor-flood"
 ],
 "film44_1015_wpop_0": [
  "https://elcomercio.pe/resizer/v2/AIFJNU7VFBB5JDLZUHYZCWF23M.jpg?auth=fb7e696edb77ac88fab78b43eaae0efb0469df36de48da533a34bb4b1c2305c9&height=800&quality=75&smart=true&width=1200",
  "https://elcomercio.pe/mag/fama/quien-es-poppy-proudfellow-de-el-senor-de-los-anillos-los-anillos-de-poder-historia-serie-de-amazon-prime-video-nnda-nnlt-noticia/"
 ],
 "film44_1016_whisadoc_0": [
  "https://hips.hearstapps.com/hmg-prod/images/mh-9-6-lotr-1662479898.jpg?crop=0.448xw%3A0.896xh%3B0.552xw%2C0&resize=1200%3A%2A",
  "https://www.menshealth.com/entertainment/a41093204/rings-of-power-lenny-henry-ismael-cruz-cordova-racist-trolls/"
 ],
 "film44_1019_wgrand_0": [
  "https://cdn.mos.cms.futurecdn.net/v2/t%3A0%2Cl%3A420%2Ccw%3A1080%2Cch%3A1080%2Cq%3A80%2Cw%3A1080/FFaWwahqGWeFUWsxZ6ja8C.jpg",
  "https://www.gamesradar.com/entertainment/lord-of-the-rings-tv-shows/who-is-the-dark-wizard-the-rings-of-power/"
 ],
 "film44_1020_a0_3": [
  "https://assets.aboutamazon.com/dims4/default/9eac8bc/2147483647/strip/true/crop/2000x1125+0+0/resize/1320x743!/quality/90/?url=https%3A%2F%2Fassets.aboutamazon.com%2Fda%2F73%2Fb8d3d4154f66b8e3defbf86bda16%2Ftlotr-trop-sdcc-amazonnews-primevideo-cdlt-07-24-26.png",
  "https://www.aboutamazon.com/news/entertainment/lord-of-the-rings-rings-of-power-season-3-prime-video"
 ],
 "film44_0_a0_9": [
  "https://assets.aboutamazon.com/dims4/default/c06fecc/2147483647/strip/true/crop/1600x900+0+0/resize/1320x743!/quality/90/?url=https%3A%2F%2Fassets.aboutamazon.com%2F9e%2Fbc%2F468588ab4e3d86397c9fa8415cb4%2Ftrop-season-3-amazon-news-inline-4.png",
  "https://www.aboutamazon.com/news/entertainment/lord-of-the-rings-rings-of-power-season-3-prime-video"
 ],
 "film44_1_a0_8": [
  "https://assets.aboutamazon.com/dims4/default/ca8e941/2147483647/strip/true/crop/1600x900+0+0/resize/1320x743!/quality/90/?url=https%3A%2F%2Fassets.aboutamazon.com%2F03%2F45%2F695299324e2ea062e44aca9aa240%2Ftrop-season-3-amazon-news-inline-3.png",
  "https://www.aboutamazon.com/news/entertainment/lord-of-the-rings-rings-of-power-season-3-prime-video"
 ],
 "film44_2_a0_5": [
  "https://assets.aboutamazon.com/dims4/default/6636423/2147483647/strip/true/crop/1600x900+0+0/resize/1320x743!/quality/90/?url=https%3A%2F%2Fassets.aboutamazon.com%2F49%2F9a%2F1e72dbbf46cd896c9b09330cba08%2Ftrop-season-3-amazon-news-inline-2.png",
  "https://www.aboutamazon.com/news/entertainment/lord-of-the-rings-rings-of-power-season-3-prime-video"
 ],
 "film44_3_a0_7": [
  "https://assets.aboutamazon.com/dims4/default/74978d9/2147483647/strip/true/crop/1600x900+0+0/resize/1320x743!/quality/90/?url=https%3A%2F%2Fassets.aboutamazon.com%2F97%2F2b%2Ff33732a347feb1eb8d69bc9c2037%2Ftrop-season-3-amazon-news-inline-1.png",
  "https://www.aboutamazon.com/news/entertainment/lord-of-the-rings-rings-of-power-season-3-prime-video"
 ],
 "film44_33_a0_1": [
  "https://assets.aboutamazon.com/dims4/default/edd5963/2147483647/strip/true/crop/2000x1125+0+0/resize/1320x743!/quality/90/?url=https%3A%2F%2Fassets.aboutamazon.com%2Fe0%2Fbb%2Fc989f28049f595bcf8ab876d29bb%2Fthelordoftherings-theringsofpower-primevideo-amazonnews-cdlt-sdcc-07-24-26.png",
  "https://www.aboutamazon.com/news/entertainment/lord-of-the-rings-rings-of-power-season-3-prime-video"
 ]
})
for(const [key,p] of Object.entries({
 "0h": [
  "https://www.cultjer.com/img/ug_photo/2014_12/70944220141212141005.jpg",
  "https://www.cultjer.com/cate-blanchett-as-galadriel-close-up-the-battle-of-the-fiv"
 ],
 "7l": [
  "https://img.netzwelt.de/dw1200_dh900_sw1052_sh789_sx177_sy1_sr4x3_nu2/picture/original/2022/08/herr-ringe-rueckkehr-koenigs-grauen-anfurten-frodo-reist-westen-valinor-346574.png",
  "https://www.netzwelt.de/serien/herr-ringe-serie/237657-herr-ringe-unsterblichkeit-sichere-tod-bedeutet-frodo-bilbos-fahrt-unsterblichen-lande-0701.html"
 ],
 "8l": [
  "https://cdn.mos.cms.futurecdn.net/v2/t%3A0%2Cl%3A150%2Ccw%3A900%2Cch%3A675%2Cq%3A80%2Cw%3A900/88cWfXmUWKJLvwjSTmbnPS.png",
  "https://www.gamesradar.com/entertainment/movies/the-32-greatest-lord-of-the-rings-movie-moments/"
 ],
 "8r": [
  "https://ca-times.brightspotcdn.com/dims4/default/7af874a/2147483647/strip/true/crop/2452x1634%2B676%2B0/resize/2000x1333%21/quality/75/?url=https%3A%2F%2Fcalifornia-times-brightspot.s3.amazonaws.com%2F7f%2F50%2F01e35677497aa41dd6e3afca8c12%2Flordofthering-rpaz-s2-fg-01092616-still654-r1.jpg",
  "https://www.latimes.com/entertainment-arts/awards/story/2025-06-17/lord-of-the-rings-the-rings-of-power-balrog-one-shot"
 ],
 "10l": [
  "https://usercontent2.hubstatic.com/13901487_f520.jpg",
  "https://rebuildingchildhoodsboard.nspcc.org.uk/review/lotr-frodo-actor"
 ],
 "10h": [
  "https://m.media-amazon.com/images/M/MV5BNmI5YWE5NGYtNmE2Mi00MWRhLWJjNmUtY2E0NmZhZWM3ZjNmXkEyXkFqcGc%40._V1_.jpg",
  "https://www.imdb.com/title/tt0903624/characters/nm0000704/"
 ],
 "12h": [
  "https://images.alphacoders.com/674/674254.jpg",
  "https://wall.alphacoders.com/big.php?i=674254"
 ],
 "31l": [
  "https://cdn.moviepilot.de/files/fb014f21b57f5609336de862add132e85b3ccf714dafeeaa99fb82949164/limit/1600/1067/eomer.jpg",
  "https://www.moviepilot.de/news/geniale-herr-der-ringe-reunion-in-the-boys-jetzt-trifft-eomer-auf-denethor-1128981"
 ],
 "33l": [
  "https://i.pinimg.com/originals/da/6a/04/da6a04746829b16e9958f2be2ee58845.jpg",
  "https://www.pinterest.com/pin/galadriel-and-celeborn-fellowship-of-the-ring-lord-of-the-rings-cate-blanchett-marton-csokas--366691594635336837/"
 ],
 "35r": [
  "https://www.hypnoweb.net/photo/306/80/ok/1-Locksley.jpg",
  "https://seigneur-des-anneaux.hypnoweb.net/rings-of-power/les-personnages-de-la-serie-lord-of-the-rings-the-rings-of-power/durin-iii-personnage-de-la-serie.306.80/"
 ],
 "96x": [
  "https://marvelll.fr/wp-content/uploads/2014/11/Le-Hobbit-3-la-Bataille-des-Cinq-Armees-photo-scaled.jpg",
  "https://marvelll.fr/critique-le-hobbit-3-la-bataille-des-cinq-armees/"
 ],
 "film43t115_1": [
  "https://www.univision.com/api/image/x/us/entretenimiento/cine-y-series/the-rings-of-power-explicacion-de-finrod-hermano-de-galadriel-y-que-le-paso-en-la-serie",
  "https://www.univision.com/entretenimiento/cine-y-series/the-rings-of-power-explicacion-de-finrod-hermano-de-galadriel-y-que-le-paso-en-la-serie"
 ],
 "film43s275_0": [
  "https://i.imgur.com/cGom01d.jpg",
  "https://forums.revora.net/topic/104323-introducing-see-directors-cut-bolg/"
 ],
 "film43g281_2": [
  "https://www.cultjer.com/img/ug_photo/2014_12/81337120141212140145.jpg",
  "https://www.cultjer.com/bain-in-the-hobbit-the-battle-of-the-five-armies"
 ],
 "film43t299_0": [
  "https://www.elfenomeno.com/imag/266_imagenes_hobbit3_/Lobelia_Sacovilla_Bols__n_676200d61baaa.jpg",
  "https://www.elfenomeno.com/en/info/ver/24160/lobelia-bracegirdle-lobelia-sackville-baggins"
 ],
 "film43t346_0": [
  "https://thetolkien.forum/wiki-asset/?d=1625308487&pid=2001",
  "https://thetolkien.forum/wiki/H%C3%A1ma"
 ],
 "film43K354j_0": [
  "https://www.elfenomeno.com/imag/eldarion_lord_of_the_rings___Buscar_con_Google_67f69596334fc.jpg",
  "https://www.elfenomeno.com/en/info/ver/25643/eldarion-and-aragorn"
 ],
 "14h": [
  "https://www.elfenomeno.com/imag/usuarios/5/imagenes_hobbitactores_116.jpg",
  "https://www.elfenomeno.com/info/ver/21799/gloin"
 ],
 "15h": [
  "https://i.pinimg.com/736x/53/a6/e1/53a6e14dd3f24d4269115bc9a696667d.jpg",
  "https://www.pinterest.com/pin/jawdropping-balin-from-the-hobbit-a-masterpiece-in-facial-hair--434034482808055081/"
 ]
})){if(stills43[key])stills43[key]=p;else {photos[key][1]=p[0];photos[key][2]=p[1];photos[key][4]="تصویر اقتباس"}}
for(const [i,ls] of Object.entries({
 "0": [
  [
   "6.143",
   "6",
   "film44_0_whichild_0",
   "گالادریل در کودکی",
   "https://tolkiengateway.net/wiki/Amelie_Child_Villiers"
  ],
  [
   "6.0",
   "8",
   "film44_0_a0_9",
   "گالادریل",
   "https://www.aboutamazon.com/news/entertainment/lord-of-the-rings-rings-of-power-season-3-prime-video"
  ]
 ],
 "9": [
  [
   "",
   "3",
   "film44_9_wboy_0",
   "بیلبو در کودکی · نسخهٔ بلند",
   "https://tolkiengateway.net/wiki/Belladonna_Took"
  ]
 ],
 "288": [
  [
   "sonia",
   "3",
   "",
   "نسخهٔ بلند · جشن تابستان",
   "https://tolkiengateway.net/wiki/Belladonna_Took"
  ]
 ],
 "248": [
  [
   "2.38",
   "3",
   "film44_248_Chauj0022",
   "تراین جوان",
   "https://www.imdb.com/title/tt0903624/characters/nm0992718/"
  ]
 ],
 "298": [
  [
   "5.44",
   "35",
   "film44_298_woth_0",
   "نسخهٔ بلند فیلم نخست و بازگشت به شایر",
   "https://tolkiengateway.net/wiki/Otho_Sackville-Baggins"
  ]
 ],
 "314": [
  [
   "norman",
   "0",
   "",
   "مهمانخانهٔ اژدهای سبز · نسخهٔ بلند",
   "https://tolkiengateway.net/wiki/The_Gaffer"
  ]
 ],
 "311": [
  [
   "",
   "0",
   "",
   "جشن تولد بیلبو · نسخهٔ بلند · بازیگر در توضیحات صوتی با نام تام، دایی یا عموی فرن والش، معرفی شده است.",
   "https://tolkiengateway.net/wiki/Fredegar_Bolger"
  ]
 ],
 "903": [
  [
   "2.57",
   "2",
   "",
   "عروسی سم · شناسایی از روی کارت دسیفر، بدون نام در فیلم",
   "https://tolkiengateway.net/wiki/Diamond_of_Long_Cleeve"
  ]
 ],
 "924": [
  [
   "jason",
   "0",
   "",
   "نگهبان لورین",
   "https://tolkiengateway.net/wiki/Jason_Secto"
  ]
 ],
 "899": [
  [
   "raya",
   "7",
   "",
   "آواز گلدبری · قسمت ۴",
   "https://bearmccreary.com/the-lord-of-the-rings-old-tom-bombadil/"
  ]
 ],
 "287": [
  [
   "",
   "0",
   "",
   "تابلوی پدر بیلبو در بگ‌اند، با الگوبرداری از چهرهٔ پیتر جکسون",
   "https://tolkiengateway.net/wiki/Belladonna_Took"
  ]
 ],
 "353": [
  [
   "",
   "0",
   "",
   "یادمان مادر آراگورن در ریوندل · نسخهٔ بلند",
   "https://tolkiengateway.net/wiki/Gilraen"
  ]
 ],
 "1012": [
  [
   "4.26",
   "0",
   "film44_1012_whilurtz_0",
   "فرماندهٔ اوروک‌ها",
   "https://tolkiengateway.net/wiki/Lurtz"
  ]
 ],
 "1013": [
  [
   "1.20",
   "12",
   "film44_1013_wma_0",
   "تکاور گوندور",
   "https://tolkiengateway.net/wiki/Madril"
  ]
 ],
 "1014": [
  [
   "6.20",
   "67",
   "film44_1014_whiearien_0",
   "دختر الندیل",
   "https://www.themoviedb.org/person/1921268-ema-horvath"
  ]
 ],
 "1015": [
  [
   "6.17",
   "67",
   "film44_1015_wpop_0",
   "دوست نوری",
   "https://www.themoviedb.org/person/2145794-megan-richards"
  ]
 ],
 "1016": [
  [
   "6.35",
   "6",
   "film44_1016_whisadoc_0",
   "راهنمای هارفوت‌ها",
   "https://www.menshealth.com/entertainment/a41093204/rings-of-power-lenny-henry-ismael-cruz-cordova-racist-trolls/"
  ]
 ],
 "1017": [
  [
   "6.27",
   "8",
   "",
   "شرقیِ رون",
   "https://www.aboutamazon.com/news/entertainment/lord-of-the-rings-rings-of-power-season-3-prime-video"
  ]
 ],
 "1018": [
  [
   "6.41",
   "8",
   "",
   "شاهزادهٔ خزد‌دوم",
   "https://www.aboutamazon.com/news/entertainment/lord-of-the-rings-rings-of-power-season-3-prime-video"
  ]
 ],
 "1019": [
  [
   "6.22",
   "78",
   "film44_1019_wgrand_0",
   "جادوگر رون",
   "https://www.aboutamazon.com/news/entertainment/lord-of-the-rings-rings-of-power-season-3-prime-video"
  ]
 ],
 "1020": [
  [
   "6.31",
   "8",
   "film44_1020_a0_3",
   "اورک مرموز",
   "https://www.aboutamazon.com/news/entertainment/lord-of-the-rings-rings-of-power-season-3-prime-video"
  ]
 ],
 "1": [
  [
   "6.1",
   "8",
   "film44_1_a0_8",
   "الروند",
   "https://www.aboutamazon.com/news/entertainment/lord-of-the-rings-rings-of-power-season-3-prime-video"
  ]
 ],
 "2": [
  [
   "6.6",
   "8",
   "film44_2_a0_5",
   "گندالف",
   "https://www.aboutamazon.com/news/entertainment/lord-of-the-rings-rings-of-power-season-3-prime-video"
  ]
 ],
 "3": [
  [
   "6.4",
   "8",
   "film44_3_a0_7",
   "سائورون",
   "https://www.aboutamazon.com/news/entertainment/lord-of-the-rings-rings-of-power-season-3-prime-video"
  ]
 ],
 "33": [
  [
   "6.30",
   "8",
   "film44_33_a0_1",
   "کله‌بورن",
   "https://www.aboutamazon.com/news/entertainment/lord-of-the-rings-rings-of-power-season-3-prime-video"
  ]
 ],
 "232": [
  [
   "6.62",
   "8",
   "",
   "پسر الندیل",
   "https://www.aboutamazon.com/news/entertainment/lord-of-the-rings-rings-of-power-season-3-prime-video"
  ]
 ],
 "8": [
  [
   "6.234",
   "8",
   "",
   "صدای بالروگ",
   "https://www.aboutamazon.com/news/entertainment/lord-of-the-rings-rings-of-power-season-3-prime-video"
  ]
 ],
 "6": [
  [
   "6.7",
   "8",
   "",
   "فصل سوم",
   "https://www.aboutamazon.com/news/entertainment/lord-of-the-rings-rings-of-power-season-3-prime-video"
  ]
 ],
 "37": [
  [
   "6.3",
   "8",
   "",
   "فصل سوم",
   "https://www.aboutamazon.com/news/entertainment/lord-of-the-rings-rings-of-power-season-3-prime-video"
  ]
 ],
 "36": [
  [
   "6.2",
   "8",
   "",
   "فصل سوم",
   "https://www.aboutamazon.com/news/entertainment/lord-of-the-rings-rings-of-power-season-3-prime-video"
  ]
 ],
 "5": [
  [
   "6.10",
   "8",
   "",
   "فصل سوم",
   "https://www.aboutamazon.com/news/entertainment/lord-of-the-rings-rings-of-power-season-3-prime-video"
  ]
 ],
 "4": [
  [
   "6.14",
   "8",
   "",
   "فصل سوم",
   "https://www.aboutamazon.com/news/entertainment/lord-of-the-rings-rings-of-power-season-3-prime-video"
  ]
 ],
 "39": [
  [
   "6.12",
   "8",
   "",
   "فصل سوم",
   "https://www.aboutamazon.com/news/entertainment/lord-of-the-rings-rings-of-power-season-3-prime-video"
  ]
 ],
 "38": [
  [
   "6.11",
   "8",
   "",
   "فصل سوم",
   "https://www.aboutamazon.com/news/entertainment/lord-of-the-rings-rings-of-power-season-3-prime-video"
  ]
 ],
 "42": [
  [
   "6.5",
   "8",
   "",
   "فصل سوم",
   "https://www.aboutamazon.com/news/entertainment/lord-of-the-rings-rings-of-power-season-3-prime-video"
  ]
 ],
 "43": [
  [
   "6.39",
   "8",
   "",
   "فصل سوم",
   "https://www.aboutamazon.com/news/entertainment/lord-of-the-rings-rings-of-power-season-3-prime-video"
  ]
 ]
}))(cast43[i]??=[]).push(...ls)
cast43[14][0][3]='پرترهٔ تبلیغاتی'
