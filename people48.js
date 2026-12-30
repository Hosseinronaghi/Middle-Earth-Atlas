'use strict'
const additions48=[
 ['استرید','Estrid','زن','انسان','پناهندهٔ سرزمین‌های جنوبی','نیا تاول','Nia Towle','بریتانیا','استرید هنگام جست‌وجوی نامزدش هاگن با ایسیلدور روبه‌رو شد. داغ سوگند به آدار را پنهان کرده بود. وقتی آروندیر آن را دید، اعتماد همراهان به او سست شد. کمک او برای یافتن تئو و بازگشت هاگن، رابطه‌اش با ایسیلدور را تغییر داد.'],
 ['میردانیا','Mirdania','زن','الف','آهنگر ارگیون','آملیا کنورثی','Amelia Kenworthy','بریتانیا','میردانیا در کارگاه کله‌بریمبور به ساخت حلقه‌ها کمک کرد. با بر دست کردن یکی از حلقه‌ها، سایه‌ای هولناک دید. آناتار از ترس او برای جدا کردن آهنگران از استادشان بهره برد. هنگام محاصره، سائورون او را از فراز بارو به پایین افکند.'],
 ['والاندیلِ نومه‌نور','Valandil (Sea Guard)','مرد','انسان','دوست و هم‌دورهٔ ایسیلدور','الکس تارنت','Alex Tarrant','نیوزیلند','والاندیل همراه ایسیلدور و اونتامو برای خدمت در دریا آموزش دید. با سپاه نومه‌نور به سرزمین میانه رفت. پس از بازگشت، هنگام دفاع از حرمت نیایشگاه، کمن را خلع سلاح کرد. به فرمان الندیل از کشتنش گذشت، اما کمن از پشت به او ضربه زد. او با پسر ایسیلدور و امیر آندونیه هم‌نام است.']
]
additions48.forEach(([fa,en,g,r,role,af,ae,nat,txt],j)=>{
 const i=1026+j,id='c48'+j
 data[i]=['شخصیت',fa,en,'حلقه‌های قدرت',role+' · '+txt.split('.')[0]+'.']
 notes42[i]=txt;facts43[i]=[g,null,role,en];standaloneAdaptations.add(i)
 bios[i]=[r,[],[],[],'','',[['Southlands','Eregion','Numenor'][j]],'',['sa']]
 screens42[i]=['',txt];actors43[id]=[af,ae,nat,portraits48[id]];cast43[i]=[]
 addFace(i,'face'+i);photos['face'+i][4]='اطلس ۴.۸ · هوش مصنوعی'
})
actors43.sonia[3]='https://photogallery.indiatimes.com/celebs/international/james-nesbitt-splits-from-wife/articleshow/23723812.cms'
missingFace44.delete('sonia')
for(const [i,w,n,k,url,src]of stills48){
 stills43[k]=[url,src];hires46.add(k)
 cast43[i].unshift([i>=1026?'c48'+(i-1026):cast43[i][0][0],w,k,'قسمت '+asFa(n),src])
 frames47.push([i,w,n,k,url,src])
}
stills43.cinema48_5=elendil48;hires46.add('cinema48_5')
cast43[5].unshift(['0.20','0','cinema48_5','پیش‌درآمد · نبرد آخرین اتحاد',elendil48[1]])
for(const i of [5,287,288,321,959,162,131,169,36,230])photos['face'+i][4]='اطلس ۴.۸ · هوش مصنوعی'
const low48=new Set(['5l','15h','29l','film46_287','film46_288','fatty45','gaffer45','film43K321p_0','film43K343j_0','film46_903','orophin45','film43K959_0','film43K943j_0'])
// Evidence refers to the scene on the image, not the actor's full filmography.
const evidence48={
 '12l':[0,'برج اورتانک و سنگ بینا'],
 '22l':[0,'گریز به سوی گدار بروینن و رویارویی با سواران سیاه'],
 '30l':[1,'تمرین با شمشیر در تالار زرین ادوراس'],
 'film4334b_1':[7,'کارگاه ارگیون هنگام ساخت حلقه‌های نه‌گانه'],
 'film4337b_0':[6,'اجرای آواز برای صخره‌ها پس از فروریختن معدن'],
 'film43927_1':[1,'مری و پیپین در فانگورن'],
 'film44_1019_wgrand_0':[7,'جادوگر تاریک در تالار رون']
}

;[269,268,267,266,14,272,270,271,264,263,265,15,16,0,9,2].forEach((i,n)=>{
 const actor=cast43[i].find(r=>r[1].includes('3'))[0],k='poster48_'+i
 const url='https://thehobbitfilms.wordpress.com/2012/12/08/film-posters/'
 stills43[k]=[posters48[n],url]
 cast43[i].push([actor,'3',k,'پوستر تبلیغاتی شخصیت · ۲۰۱۲',url])
})
Object.assign(evidence48,{
 '11h':[5,'نمایهٔ لگولاس در صفحهٔ فیلم در IMDb'],
 'zb52_0':[4,'خانوادهٔ بارد در شهر دریاچه · نمایهٔ تیلدا در IMDb'],
 'film43347_0':[1,'گاملینگ در زره روهان · عنوان منبع عکس'],
 'zb51_0':[5,'نمایهٔ سیگرید در صفحهٔ فیلم در IMDb']
})
// These source pages actually embed the asset, and predate the second season.
Object.assign(evidence48,{
 film4336b_0:[6,'عکس فصل نخست · ال کومرسیو، ۶ سپتامبر ۲۰۲۲'],
 film43t42_0:[6,'عکس فصل نخست · ال کومرسیو، ۹ سپتامبر ۲۰۲۲'],
 film44_1015_wpop_0:[6,'عکس فصل نخست · ال کومرسیو، ۱۱ سپتامبر ۲۰۲۲'],
 film44_1014_whiearien_0:[6,'ائارین و سنگ بینا · اینورس، ۲۰ فوریهٔ ۲۰۲۴']
})
