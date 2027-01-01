'use strict'
// Editorial leads are deliberately separate from source paragraphs and their stable anchors.
const chapters418 = [
 ['جهان تالکین چطور آفریده شد؟','ارو ایلوواتار نخست آینور را آفرید. آن‌ها با هم آواز خواندند و ارو به آن‌ها نشان داد که موسیقی‌شان اگر به شکل جهانی درآید، چه سیمایی خواهد داشت. سپس به آن جهان هستی بخشید.'],
 ['والار چه کسانی‌اند؟','گروهی از آینور وارد جهان شدند تا کوه‌ها، دریاها و سرزمین‌های آن را شکل دهند. بزرگ‌ترین آن‌ها را والار می‌نامند. مانوه بر بادها فرمان می‌راند و اولمو بیش از همه با آب‌ها سر و کار دارد.'],
 ['مایار چه کسانی‌اند؟','گندالف، سائورون و بالروگ موریا با همهٔ تفاوت‌هایشان از مایارند. این موجودات روحانی پیش از شکل‌گیری زمین وجود داشتند و بسیاری از آن‌ها در آغاز به والار کمک می‌کردند.'],
 ['پیش از خورشید چه چیزی جهان را روشن می‌کرد؟','نخست دو چراغ بزرگ زمین را روشن می‌کردند. پس از ویرانی چراغ‌ها، دو درخت در والینور روییدند. فئانور بخشی از نور آن‌ها را در سه گوهر به نام سیلماریل نگه داشت.'],
 ['پس از مرگ چه بر سر الف‌ها و انسان‌ها می‌آید؟','الف‌ها حتی پس از مرگ به آردا وابسته می‌مانند. انسان‌ها سرانجام از جهان بیرون می‌روند و الف‌ها نمی‌دانند پس از آن چه بر سرشان می‌آید.'],
 ['چرا نقشهٔ جهان در هر دوران فرق می‌کند؟','در پایان دوران اول بخش بزرگی از بلریاند زیر آب رفت. در پایان دوران دوم هم نومه‌نور در دریا فرو رفت و راه رسیدن به غرب تغییر کرد.'],
 ['سال‌ها و دوران‌ها را چطور بشماریم؟','در گاه‌شمار سرزمین میانه با آغاز هر دوران شمارش سال‌ها از نو شروع می‌شود. هابیت‌ها هم تقویم خودشان را دارند. برای فهمیدن زمان یک رویداد باید بدانیم تاریخ را چه کسی نوشته است.'],
 ['چه کسانی برای مورگوت می‌جنگیدند؟','مورگوت فرماندهانی مانند سائورون و گوتموگ داشت. در سپاهش اورک‌ها و اژدهایان هم می‌جنگیدند. بعضی از هم‌پیمانانش، از جمله اونگولیانت، هدف خودشان را دنبال می‌کردند.'],
 ['والار چه وقت به یاری مردم آمدند؟','در پایان دوران اول سپاهی از غرب برای شکست مورگوت آمد. هزاران سال بعد، برای رویارویی با سائورون، پنج جادوگر به سرزمین میانه فرستاده شدند تا مردم را به مقاومت تشویق کنند.'],
 ['با پایان دوران سوم چه چیزی تغییر کرد؟','با نابودی حلقهٔ یگانه، سه حلقهٔ الف‌ها هم قدرتشان را از دست دادند. نگهداری ریوندل و لورین به شیوهٔ گذشته دیگر ممکن نبود و بسیاری از الف‌ها راه غرب را در پیش گرفتند.'],
 ['دورف‌ها را چه کسی آفرید؟','آئوله هفت پدر دورف‌ها را ساخت. تا زمانی که ارو به آن‌ها زندگی مستقل نبخشیده بود، هر حرکتشان به ارادهٔ سازنده‌شان وابسته بود.'],
 ['چرا سائورون می‌توانست دوباره جسم پیدا کند؟','سائورون از مایار بود و می‌توانست برای خود تن بسازد. با هر شکست بخشی از توانش را از دست داد و بازگشتش دشوارتر شد.'],
 ['الف‌ها چطور به گروه‌های مختلف تقسیم شدند؟','وقتی والار الف‌ها را به غرب دعوت کردند، بعضی راه افتادند و بعضی ماندند. بسیاری از نام‌هایی که در داستان می‌خوانیم، نشان می‌دهند یک گروه در کجای این سفر از دیگران جدا شد.'],
 ['آراگورن و آرون چه نسبتی داشتند؟','الروند، پدر آرون، و الروس، نیای دور آراگورن، برادر بودند. یکی زندگی الف‌ها را برگزید و دیگری نخستین پادشاه انسان‌های نومه‌نور شد.'],
 ['انت‌ها چرا از درختان نگهبانی می‌کنند؟','یاوانا نگران بود که مردم برای ساختن خانه و ابزار، درختان را بی‌دفاع بیابند. در پاسخ به این نگرانی، برای جنگل‌ها نگهبانانی پدید آمدند که آن‌ها را انت می‌نامیم.'],
 ['نور شیشهٔ گالادریل از کجا آمد؟','گالادریل نور ستارهٔ ائارندیل را در آب چشمه‌اش گرد آورد. آنچه فرودو و سم در تاریکی به دست گرفتند، به نور دو درخت والینور می‌رسید.'],
 ['حلقهٔ یگانه چطور بر حلقه‌های دیگر اثر می‌گذاشت؟','سائورون هنگام ساخت حلقهٔ یگانه بخش بزرگی از قدرتش را در آن گذاشت تا بر صاحبان حلقه‌های دیگر فرمان براند. الف‌ها به محض آنکه مقصودش را فهمیدند، حلقه‌هایشان را از دست بیرون آوردند.'],
 ['آیا رفتن به سرزمین نامیرایان انسان را جاودانه می‌کرد؟','خیر. آمان را به خاطر ساکنان نامیرایش به این نام می‌خواندند. انسانی که به آنجا می‌رفت همچنان عمر محدودی داشت.'],
 ['سوگند، نفرین و پیشگویی چه فرقی دارند؟','فئانور با سوگندش خود و پسرانش را به پس گرفتن گوهرها متعهد کرد. مورگوت با نفرین هورین می‌خواست به خانوادهٔ او آسیب بزند. گلورفیندل هنگام سخن گفتن از مرگ شاه جادوپیشه از آینده خبر می‌داد.'],
 ['چرا یک داستان چند روایت دارد؟','تالکین بارها به نوشته‌های قبلی‌اش برگشت و آن‌ها را تغییر داد. گاهی از یک ماجرا چند پیش‌نویس مانده و گاهی هم فیلم یا سریال روایت تازه‌ای ساخته است.'],
 ['چرا حلقه را به تام بامبادیل ندادند؟','در شورای الروند، گندالف گفت تام احتمالاً اهمیت نگهداری از حلقه را درک نمی‌کند و شاید آن را فراموش کند یا دور بیندازد. اگر سائورون همه‌جا را می‌گرفت، پناهگاه تام هم سرانجام در خطر بود.'],
 ['مورگوت چطور شر را وارد جهان کرد؟','ملکور می‌خواست موسیقی دیگران را به میل خود تغییر دهد. وقتی به آردا آمد، همین خواسته را با دست بردن در کار دیگران و تسلط بر آفریده‌ها دنبال کرد.'],
 ['سائورون بعد از شکست مورگوت چه کرد؟','سائورون نزد ائونوِه رفت و از کارهایش ابراز پشیمانی کرد. وقتی فهمید باید در غرب به داوری والار تن بدهد، از رفتن سر باز زد و در سرزمین میانه پنهان شد.'],
 ['چرا گندالف و سارومان راه‌های متفاوتی رفتند؟','هر دو برای کمک به مردم در برابر سائورون آمدند. گندالف به همراهانش کمک کرد خودشان تصمیم بگیرند. سارومان کم‌کم به این نتیجه رسید که باید خودش بر دیگران فرمان براند.'],
 ['اورک‌ها از کجا آمدند؟','در سیلماریلیون داستان الف‌های اسیر و شکنجه‌شده را می‌خوانیم. تالکین دربارهٔ این توضیح تردید داشت و در نوشته‌های دیگر ریشه‌های دیگری برای اورک‌ها در نظر گرفت.'],
 ['الف‌ها چطور پس از مرگ بازمی‌گردند؟','روح یک الف پس از مرگ به تالارهای ماندوس فراخوانده می‌شود. بازگشت به زندگی جسمانی می‌تواند پس از مدتی انتظار و با اجازهٔ والار رخ دهد. گلورفیندل یکی از این بازگشتگان بود.'],
 ['پالانتیر چیست و چگونه کار می‌کند؟','پالانتیر سنگی است که با آن می‌شود دوردست را دید یا با کسی که سنگ دیگری دارد ارتباط گرفت. سائورون می‌توانست کاری کند که بیننده فقط بخشی از واقعیت را ببیند و خودش به نتیجهٔ اشتباه برسد.'],
 ['چرا یک شخصیت چند نام دارد؟','برای نمونه، الف‌ها گندالف را میتراندیر و دورف‌ها او را تارکون می‌خواندند. دانستن زبان گوینده گاهی کافی است تا بفهمیم دو نام به یک نفر اشاره می‌کنند.'],
 ['آیا مورگوت در پایان جهان برمی‌گردد؟','در برخی از نوشته‌های تالکین از بازگشت مورگوت و آخرین نبرد سخن رفته است. جزئیات این پیشگویی در همهٔ روایت‌ها یکسان نیست و سرنوشت نهایی آردا روشن نمی‌ماند.'],
 ['داستان هابیت‌ها را چه کسی نوشته است؟','در خود داستان، بیلبو سفرش را می‌نویسد و فرودو ماجرای جنگ حلقه را به آن می‌افزاید. سم کتاب را از فرودو تحویل می‌گیرد. این نوشته‌ها بخشی از کتاب سرخ می‌شوند.']
]
const lives418 = {
 689:'ارو ایلوواتار آفرینندهٔ جهان است. پیش از آنکه زمان آغاز شود، آینور را آفرید و از آن‌ها خواست با هم موسیقی بسازند.',
 112:'مورگوت همان ملکور است، قدرتمندترین آینور در آغاز آفرینش. او می‌خواست جهان را به ارادهٔ خود درآورد. سائورون زمانی از خدمتگزاران او بود.',
 98:'مانوه پادشاه والار و فرمانروای بادهاست. او و واردا بر بلندترین کوه آمان زندگی می‌کنند و از آنجا به آنچه در جهان می‌گذرد گوش می‌سپارند.',
 99:'واردا بانوی ستارگان است. الف‌ها وقتی برای نخستین بار چشم باز کردند نور ستارگان او را دیدند و به همین دلیل او را بیش از دیگر والار دوست داشتند.',
 100:'اولمو بر آب‌های جهان فرمان می‌راند. حتی وقتی راه غرب به روی الف‌ها بسته بود، او از راه رودها و دریاها از گرفتاری‌هایشان خبر داشت.',
 101:'آئوله از والار و استاد کار با سنگ و فلز است. او آن‌قدر مشتاق بود هنرش را به شاگردانی بیاموزد که دورف‌ها را پیش از بیداری الف‌ها ساخت.',
 121:'ملیان از مایار بود. شبی در جنگل نان الموت با آوازش تینگول را از سفر بازداشت. آن دو بعدها بر دوریات فرمان راندند و صاحب دختری به نام لوتین شدند.',
 730:'ائونوه از مایار و پرچم‌دار مانوه بود. در پایان دوران اول، سپاه غرب را برای رویارویی با مورگوت به بلریاند آورد.',
 3:'سائورون از مایار بود و در آغاز نزد آئوله صنعتگری آموخت. بعدها به مورگوت پیوست. پس از شکست او، سائورون حلقهٔ یگانه را ساخت تا صاحبان حلقه‌های دیگر را زیر فرمان بگیرد.',
 2:'گندالف یکی از پنج جادوگری بود که برای کمک به مردم سرزمین میانه در برابر سائورون فرستاده شدند. پیش از آنکه او را در قامت پیرمردی با عصا بشناسند، در غرب اولورین نام داشت و از مایار بود.',
 113:'فئانور صنعتگر الفی بود که نور دو درخت را در سه گوهر جا داد. وقتی مورگوت گوهرها را ربود، فئانور و هفت پسرش سوگند خوردند هر طور شده آن‌ها را پس بگیرند.',
 114:'فینگولفین برادر ناتنی فئانور بود. وقتی فئانور کشتی‌ها را در ساحل دیگر سوزاند، او ماند و مردمی که باید از میان یخ‌های شمال به سرزمین میانه می‌رساند.',
 115:'فینرود پادشاه نارگوتروند و برادر گالادریل بود. روزی در شرق بلریاند به گروهی از انسان‌ها رسید و با نواختن چنگ، دوستی دیرپایی را آغاز کرد.',
 151:'تینگول پادشاه الف‌های دوریات و پدر لوتین بود. وقتی برن به خواستگاری دخترش آمد، از او خواست یکی از سیلماریل‌ها را از تاج مورگوت بیاورد.',
 116:'برن انسانی بود که پس از کشته شدن یارانش به جنگل دوریات پناه برد. آنجا لوتین را دید و برای رسیدن به او پذیرفت به دژ مورگوت برود.',
 117:'لوتین دختر تینگول و ملیان بود. وقتی برن برای به دست آوردن سیلماریل رفت، لوتین از خانه گریخت و به یاری او شتافت.',
 120:'هورین، پدر تورین، در نبرد اشک‌های بی‌شمار راه را برای عقب‌نشینی تورگون باز نگه داشت. مورگوت او را به اسارت گرفت تا جای شهر پنهان گوندولین را از او بپرسد.',
 119:'تورین پسر هورین بود. مادرش او را در کودکی به دوریات فرستاد تا از جنگ در امان بماند. سال‌ها بعد با نام‌های مختلف در بلریاند جنگید و به دشمنی با اژدهایی به نام گلائرونگ برخاست.',
 158:'الوینگ نوهٔ برن و لوتین و مادر الروند و الروس بود. او سیلماریلی را که از خاندانش به ارث برده بود، از ویرانی دوریات به ساحل دریا رساند.',
 118:'ائارندیل دریانوردی بود که برای درخواست کمک به غرب رفت. او از تبار انسان‌ها و الف‌ها بود و می‌توانست از جانب هر دو قوم سخن بگوید.',
 202:'الروس برادر دوقلوی الروند بود. او زندگی انسان‌ها را انتخاب کرد و نخستین پادشاه جزیرهٔ نومه‌نور شد.',
 39:'فارازون آخرین پادشاه نومه‌نور بود. با سپاهی بزرگ به سرزمین میانه آمد و سائورون را به اسارت برد. همین اسیر به‌تدریج به یکی از نزدیک‌ترین مشاورانش تبدیل شد.',
 5:'الندیل رهبر گروهی از بازماندگان نومه‌نور بود. او و دو پسرش، ایسیلدور و آناریون، پس از عبور از دریا پادشاهی‌های آرنور و گوندور را بنا کردند.',
 4:'ایسیلدور پسر الندیل بود. در پایان نبرد با سائورون، حلقهٔ یگانه را با تکه‌ای از شمشیر شکستهٔ پدرش از دست او برید و برای خود نگه داشت.',
 6:'گیل‌گالاد در دوران دوم پادشاه بزرگ نولدور در سرزمین میانه بود. او و الندیل سپاه الف‌ها و انسان‌ها را برای جنگ با سائورون متحد کردند.',
 34:'کله‌بریمبور، نوهٔ فئانور، سرآمد آهنگران ارگیون بود. او سه حلقهٔ الف‌ها را ساخت و وقتی از نقشهٔ سائورون باخبر شد، برای پنهان کردنشان دست به کار شد.',
 7:'گیردان کشتی‌ساز الف‌ها بود. قرن‌ها در بندرگاه‌ها ماند تا برای کسانی که می‌خواستند به غرب بروند کشتی بسازد.',
 0:'گالادریل در والینور و در روزگاری به دنیا آمد که هنوز خورشید طلوع نکرده بود. هزاران سال بعد، فرودو و یارانش او را در جنگل لورین دیدند؛ جایی که همراه کله‌بورن از مردمش محافظت می‌کرد.',
 1:'الروند پسر ائارندیل و الوینگ بود. او ریوندل را پناهگاه کسانی کرد که از جنگ می‌گریختند. سال‌ها بعد در همین خانه دربارهٔ سرنوشت حلقهٔ یگانه تصمیم گرفتند.',
 22:'آرون دختر الروند و کله‌بریان بود. وقتی در ریوندل با آراگورن آشنا شد، پیش رویش همان انتخابی قرار گرفت که نسل‌ها پیش لوتین با آن روبه‌رو شده بود.',
 16:'تورین سپربلوط وارث پادشاهی دورف‌های کوه تنها بود. پس از سال‌ها دوری از خانه، همراه دوازده دورف و یک هابیت راهی شد تا قلمرو خاندانش را از اسماگ پس بگیرد.',
 18:'اسماگ اژدهایی بود که به کوه تنها حمله کرد، دورف‌ها را بیرون راند و روی گنجشان خوابید. سال‌ها بعد صدای قدم‌های دزدی نادیدنی او را بیدار کرد.',
 9:'بیلبو بگینز هابیتی اهل شایر بود که زندگی آرامی داشت. یک روز گندالف و سیزده دورف از راه رسیدند و از او خواستند برای پس گرفتن گنج یک اژدها همراهشان برود.',
 13:'گالوم پیش از آنکه حلقه به دستش برسد اسمیگول نام داشت. قرن‌ها با حلقه زیر کوه‌های مه‌آلود زندگی کرد تا روزی که بیلبو آن را پیدا کرد.',
 10:'فرودو بگینز هابیتی اهل شایر بود. حلقه‌ای از بیلبو به ارث برد و سال‌ها بعد فهمید صاحب اصلی آن، سائورون، در جست‌وجویش است.',
 24:'سم‌وایز گمجی باغبان فرودو بود و همیشه آرزو داشت الف‌ها را ببیند. وقتی سفر فرودو آغاز شد، سم همراهش رفت و تا کوه هلاکت در کنارش ماند.',
 25:'مری یکی از دوستان نزدیک فرودو بود. پیش از آنکه فرودو راز سفرش را بگوید، مری و دوستانش از ماجرا باخبر شده بودند و برای همراهی او نقشه داشتند.',
 26:'پیپین جوان‌ترین عضو یاران حلقه بود. سفرش از شایر او را به میناس تیریت رساند و آنجا سوگند خورد در خدمت فرمانروای گوندور باشد.',
 11:'لگولاس پسر تراندویل، پادشاه الف‌های جنگل بزرگ، بود. به ریوندل رفت تا خبر فرار گالوم را برساند و به نمایندگی از الف‌ها همراه فرودو شد.',
 23:'گیملی پسر گلوین و تنها دورف گروه یاران حلقه بود. در سفر به جنوب با لگولاس دوست شد، در حالی که میان مردمشان سال‌ها کدورت وجود داشت.',
 8:'بالروگی که یاران حلقه در موریا دیدند از مایار و از خدمتگزاران قدیمی مورگوت بود. پس از سقوط اربابش در ژرفای کوه پنهان شد و هزاران سال بعد دورف‌ها بیدارش کردند.',
 12:'سارومان بزرگ پنج جادوگر و رئیس شورای سفید بود. سال‌ها دربارهٔ حلقه‌ها تحقیق کرد و کم‌کم خودش به فکر به دست آوردن حلقهٔ یگانه افتاد.',
 21:'آراگورن وارث خاندان ایسیلدور بود. او در ریوندل بزرگ شد و سال‌ها با نام استرایدر از مرزهای شمال پاسداری کرد. فرودو نخستین بار او را در مهمانخانه‌ای در بری دید.',
 27:'بورومیر پسر بزرگ دنتور و از فرماندهان گوندور بود. به دنبال پاسخ یک رؤیا به ریوندل رفت و آنجا فهمید چه سلاحی از دشمن به دست فرودو افتاده است.',
 28:'فارامیر برادر کوچک‌تر بورومیر و فرمانده تکاوران ایتیلین بود. او در راه موردور به فرودو و سم برخورد و باید تصمیم می‌گرفت با این دو غریبه چه کند.',
 32:'دنتور در غیاب پادشاه بر گوندور فرمان می‌راند. وقتی سپاه سائورون به شهر نزدیک می‌شد، او از راه پالانتیر می‌کوشید از نقشه‌های دشمن باخبر شود.',
 29:'تئودن پادشاه روهان و دایی ائومر و ائوین بود. در آستانهٔ جنگ با سارومان، گندالف به تالار او آمد تا پادشاه را دوباره به میدان بازگرداند.',
 30:'ائوین خواهر ائومر بود و از دایی‌اش تئودن مراقبت می‌کرد. وقتی سواران روهان به یاری گوندور رفتند، با نام درن‌هلم و در لباس یک سوار همراهشان شد.',
 31:'ائومر خواهرزادهٔ تئودن و از فرماندهان سواران روهان بود. هنگام تعقیب اورک‌ها به آراگورن، لگولاس و گیملی رسید که به دنبال دو هابیت می‌گشتند.',
 950:'شاه جادوپیشه فرمانده نُه سوار سیاه بود. پیش از آنکه سپاه سائورون را به میناس تیریت بیاورد، از آنگمار با پادشاهی‌های شمال جنگیده بود.',
 17:'تراندویل پادشاه الف‌های شمال جنگل بزرگ و پدر لگولاس بود. دورف‌های تورین در مسیر کوه تنها مدتی در تالارهای زیرزمینی او زندانی شدند.',
 19:'بارد کمانداری از شهر دریاچه و از بازماندگان فرمانروایان دیل بود. وقتی اسماگ بر فراز شهر ظاهر شد، بارد تنها یک تیر سیاه برایش مانده بود.',
 33:'کله‌بورن فرمانروای لورین و همسر گالادریل بود. پس از عبور یاران حلقه از موریا، او و گالادریل در شهر درختی خود از آن‌ها پذیرایی کردند.',
 43:'تام بامبادیل با گلدبری در کنار جنگل کهن زندگی می‌کرد. وقتی فرودو حلقه را به او داد، تام آن را به انگشت کرد و همچنان پیدا بود. تالکین ماهیت دقیق او را روشن نکرده است.',
 110:'اورومه شکارچی والار بود. در یکی از سفرهایش به سرزمین میانه، الف‌ها را در کنار آب‌های کوئی‌وینن پیدا کرد و خبر بیداری‌شان را به غرب برد.',
 132:'مایدروس بزرگ‌ترین پسر فئانور بود. برای متحد کردن الف‌ها در برابر مورگوت تلاش کرد، اما سوگندی که برای پس گرفتن سیلماریل‌ها خورده بود بارها او را به جنگ با خویشاوندانش کشاند.',
 141:'تورگون پسر فینگولفین و بنیان‌گذار گوندولین بود. به راهنمایی اولمو در دره‌ای میان کوه‌ها شهری ساخت که راه ورودش از چشم دشمن پنهان بماند.',
 166:'گلورفیندل از فرماندهان گوندولین بود. هنگام فرار مردم شهر با بالروگی درافتاد و جان باخت. پس از بازگشت به زندگی، هزاران سال بعد به کمک فرودو رسید.',
 185:'تور پسر هور و پدر ائارندیل بود. اولمو او را به گوندولین فرستاد تا پادشاه شهر را از خطری که در پیش بود باخبر کند.',
 273:'بئورن مردی بود که می‌توانست به شکل خرسی بزرگ درآید. در خانه‌اش نزدیک آندوین به بیلبو و دورف‌ها پناه داد و برای ادامهٔ سفر به آن‌ها آذوقه داد.',
 330:'هلم پتک‌دست پادشاه روهان در زمان حملهٔ وولف بود. او و مردمش زمستانی سخت را در دژی گذراندند که درهٔ پشت آن بعدها به نام هلم مشهور شد.',
 333:'فرئالاف خواهرزادهٔ هلم بود. در زمستان بلند با گروهی از یارانش در دونهارو پناه گرفت و از همان‌جا برای پس گرفتن ادوراس راه افتاد.',
 343:'تئودرد تنها پسر تئودن و وارث تاج و تخت روهان بود. مأموریت داشت جلوی پیشروی سپاه سارومان را در گذرگاه‌های رود ایزن بگیرد.',
 891:'وولف پسر فرکا بود. چند سال پس از آنکه هلم پدرش را کشت، با سپاهی از دونلند به روهان برگشت و تخت پادشاهی را گرفت.',
 927:'درخت‌ریش یکی از کهن‌ترین انت‌ها و نگهبان درختان فنگورن بود. مری و پیپین پس از فرار از دست اورک‌ها در جنگل با او آشنا شدند.',
 14:'گلوین یکی از دورف‌هایی بود که همراه بیلبو به کوه تنها رفتند. سال‌ها بعد با پسرش گیملی به ریوندل آمد تا از پیشنهاد فرستادهٔ سائورون خبر بدهد.',
 15:'بالین از همراهان تورین در سفر به کوه تنها بود. سال‌ها بعد گروهی از دورف‌ها را به موریا برد تا خانهٔ قدیمی‌شان را دوباره آباد کنند.',
 20:'راداگاست یکی از پنج جادوگر بود. نزدیک جنگل بزرگ زندگی می‌کرد و پرندگان و جانوران را خوب می‌شناخت. سارومان از او خواست پیغامی به گندالف برساند.',
 102:'یاوانا از والار است و رویش گیاهان و زندگی درختان با او پیوند دارد. دو درخت والینور با آواز او از خاک روییدند.',
 103:'ماندوس نام تالارهایی است که ارواح الف‌ها پس از مرگ به آنجا فراخوانده می‌شوند. نامو، داور والار، را هم بیشتر به نام همین تالارها می‌شناسند.',
 107:'نیه‌نا از والار است و برای رنج جهان سوگواری می‌کند. اولورین، همان گندالف، بارها به خانهٔ او رفت و از او شکیبایی و دلسوزی آموخت.',
 140:'فینگون پسر فینگولفین و دوست مایدروس بود. با وجود دشمنی میان دو خاندان، تنها به شمال رفت تا دوستش را از اسارت مورگوت نجات دهد.',
 252:'داین پاآهنین فرمانروای دورف‌های تپه‌های آهن بود. وقتی تورین در کوه تنها از او کمک خواست، داین با سپاهی از دورف‌ها به سمت کوه حرکت کرد.'
}
// Keep the old titles searchable, including bookmarked names from previous editions.
chapters418.forEach(([question,answer],j)=>{
 const chapter=tales413['w'+(j+1)]
 chapter.other=[chapter.other||'',chapter.name,chapter.title].join(' ')
 chapter.name=question
 chapter.title=answer
})
const gandalf418=['اولورین پیش از سفر به سرزمین میانه','چرا گندالف در قامت یک پیرمرد آمد؟','چطور بیلبو به سفر دورف‌ها پیوست؟','گندالف چطور به حلقهٔ بیلبو شک کرد؟','کشف نوشتهٔ ایسیلدور در گوندور','چرا سارومان گندالف را زندانی کرد؟','نبرد با بالروگ و بازگشت گندالف سفید','گندالف در جنگ حلقه چه کرد؟','بازگشت هابیت‌ها و وداع در بندرگاه']
gandalf418.forEach((h,i)=>tales413.l2.parts[i][1]=h)
milestones.push(['۴.۱۸.۰','خواندن پیوسته','سرگذشت، جنگ و جهان‌شناسی با راهنمای واژه‌ها','cosmos'])
const groups418=[
 ['شخصیت‌ها','people',['tree','kinship','network','compare']],
 ['سرزمین‌ها','places',['atlas','journeys']],
 ['تاریخ','time',['wars','stories']],
 ['جهان‌شناسی','cosmos',['cosmos/questions']],
 ['دانشنامه','world',['books','refs','quotes','archive']],
 ['سینما','cinema',['actors','artists']],
 ['حلقه‌ها','rings',['rings/one','rings/three','rings/seven','rings/nine','rings/other']],
 ['کتابخانهٔ من','saved',['downloads','settings','road']]
]
const names418={'rings/one':'یگانه','rings/three':'سه حلقهٔ الف‌ها','rings/seven':'هفت حلقهٔ دورف‌ها','rings/nine':'نه حلقهٔ انسان‌ها','rings/other':'دیگر انگشترها',people:'همهٔ شخصیت‌ها',places:'مکان‌ها',time:'گاه‌شمار و رویدادها',world:'نژادها، اشیا و سلاح‌ها',cosmos:'فصل‌های جهان‌شناسی','cosmos/questions':'پرسش‌ها و پاسخ‌ها',cinema:'فیلم‌ها و سریال‌ها',saved:'نشان‌ها، یادداشت‌ها و تاریخچه',journeys:'همهٔ مسیرها',wars:'جنگ‌ها و نبردها'}
function short424(key,label){
 return ({ethics:'شخصیت‌شناسی',philosophy:'فلسفه و اندیشه'})[key]||label
}
function nav418(expanded=false){
 const current=atlasRoute.hash.slice(1),active=current.split('/')[0]
 const link=(key,name)=>'<a href="#'+key+'" '+(current===key?'aria-current="page"':'')+'>'+ico(key.split('/')[0],19)+esc(name||names418[key]||sections[key][0])+'</a>'
 return groups418.map(([label,key,more])=>{
  const links=more.map(k=>link(k)).join('')
  if(expanded)return '<section class="exploreGroup45"><h2>'+label+'</h2><div>'+link(key)+links+'</div></section>'
  const name=short424(key,label),wide=['ethics','philosophy'].includes(key)
  const open=more.includes(current)&&(!wide||innerWidth<1120)
  let panel=links
  if(wide){
   const parts=key==='ethics'?[
    ['انتخاب و رفتار',['good','fallible','grey','evil']],
    ['تغییر مسیر',['fallen','redeemed']],
    ['اختیار و شواهد',['bound','free','unknown']]
   ]:null
   panel='<div class="head424">'+link(key,key==='ethics'?'همهٔ گرایش‌ها':'همهٔ فصل‌ها')+'</div><div class="columns424">'+(parts?parts.map(([t,ids])=>'<section><h3>'+t+'</h3>'+ids.map(id=>link(key+'/'+id)).join('')+'</section>').join(''):links)+'</div>'
  }
  return '<div class="nav418'+(wide?' wide424':'')+(current!==key&&active===key?' current424':'')+'">'+link(key,name)+'<button type="button" aria-label="زیرمجموعه‌های '+name+'" aria-expanded="'+open+'" aria-controls="sub418-'+key+'">⌄</button><div id="sub418-'+key+'" '+(open?'':'hidden')+'>'+panel+'</div></div>'
 }).join('')
}
function home418(){
 const primary=main.querySelector('.primary45')
 if(!primary)return
 primary.innerHTML=[...groups418.slice(0,2),groups418[6],['جنگ‌ها','wars'],...groups418.slice(2,6),...groups418.slice(-2)].map(([name,k])=>'<a href="#'+k+'">'+ico(k,22)+short424(k,name)+'</a>').join('')
 main.querySelector('.exploreGroup45')?.remove()
 main.querySelector('.new48 .line a')?.remove()
 const dl=main.querySelector('.delivery417')
 if(dl){
  const title=dl.querySelector('.line')
  title.innerHTML='<h2>دریافت اطلس</h2><a class="link" href="#downloads">راهنمای نصب و سورس ←</a>'
  dl.querySelector('#setup417')?.remove()
  dl.classList.add('small418')
  main.append(dl)
 }
 const paths=main.querySelector('.journeys')
 if(paths)paths.before(node418('h2','سفرها و نقشه‌ها'))
 const shortcuts=node418('div','','short418')
 shortcuts.innerHTML='<a href="#journeys">همهٔ مسیرها</a><a href="#saved">کتابخانهٔ من</a>'
 primary.after(shortcuts)
}
function node418(tag,text='',cls=''){
 const el=document.createElement(tag)
 if(text)el.textContent=text
 if(cls)el.className=cls
 return el
}
function facts418(rows){
 const dl=node418('dl','','facts418')
 for(const [name,value] of rows){
  if(!value)continue
  const dd=node418('dd')
  dd.append(value)
  dl.append(node418('dt',name),dd)
 }
 return dl
}
function toc418(root,after,entries){
 const toc=node418('details','','contents418')
 toc.append(node418('summary','فهرست مطالب'))
 for(const [target,name] of entries){
  if(!target||!name)continue
  const b=node418('button',name)
  b.type='button'
  b.onclick=()=>{
   toc.open=false
   for(let el=target;el&&el!==main;el=el.parentElement)if(el.tagName==='DETAILS')el.open=true
   target.tabIndex=-1
   target.focus({preventScroll:true})
   target.scrollIntoView({block:'start',behavior:'instant'})
  }
  target.classList.add('anchor418')
  toc.append(b)
 }
 if(toc.childElementCount>2)(after||root.firstElementChild).after(toc)
 return toc
}
function simplify418(root){
 const heading=root.querySelector('.tr-heading')
 if(heading){
  const nav=root.querySelector('.tr-nav')
  nav.replaceChildren(Object.assign(node418('a','جهان‌شناسی'),{href:'#cosmos'}))
  nav.append(node418('span','فصل '+num(+atlasRoute.hash.split('/')[1].slice(1))+' از ۴۵'))
  heading.replaceWith(heading.querySelector('h1'))
 }
 const first=$('tr-p0')
 if(!first)return []
 const lead=root.querySelector('.tr-sub')
 if(heading)root.querySelector('h1').after(lead)
 else {root.querySelector(':scope>h2')?.remove();lead?.remove()}
 root.querySelector('.stats415')?.remove()
 root.querySelector('.toc416')?.remove()
 $('tr-open')?.parentElement.remove()
 root.querySelector('.tr-toc')?.remove()
 const bottom=node418('div','','extras418')
 for(const c of [...root.children]){
  if(c===first)break
  if(c.matches('.tr-toc,.tr-tree,.tr-lens,.trail414,.block411,.flow'))bottom.append(c)
 }
 root.append(bottom)
 const list=[]
 let faq
 for(const part of root.querySelectorAll(':scope>[id^=tr-p]')){
  const h=part.querySelector('summary,h2')
  h.querySelector('em,small')?.remove()
  if(part.matches('.tr-qa')){
   part.open=false
   if(!faq){
    faq=node418('h2','پرسش‌ها و توضیحات بیشتر','faq418')
    part.before(faq)
   }
  }
  if(!part.matches('.tr-qa')||heading&&part===faq?.nextElementSibling)list.push([part,part.matches('.tr-qa')?'پرسش‌ها و توضیحات بیشتر':h.textContent])
  const save=part.querySelector('.save414')
  if(save){
   const title=h.textContent
   save.setAttribute('aria-label','نشان‌گذاری «'+title+'»')
   save.title='نشان‌گذاری این بخش'
   part.querySelector('.tr-source')?.before(save)
  }
 }
 const more=root.querySelector('.parallel415')
 if(more)more.querySelector('summary').textContent='این ماجرا در سرگذشت دیگران'
 if(heading){
  const toc=toc418(root,lead,list)
  moveTools418(root,toc)
  const last=root.querySelector('.tr-bottom')
  if(last)root.append(last)
 }
 return list
}
function moveTools418(root,toc){
 const tools=node418('div','','readerTools418')
 toc.before(tools)
 tools.append(toc)
 for(const n of [root.querySelector('#resume414'),root.querySelector('.bar414')])if(n)tools.append(n)
}
function person418(root,i){
 const pad=root.querySelector('article.card .pad'),parts=[...root.querySelectorAll(':scope>.part45')]
 if(!pad||!parts.length)return
 const [life,family,screen,refs]=parts
 const reader=life.querySelector('.bio415')
 const bio=bios[i]
 const lead=pad.querySelector(':scope>p')
 const old=lead?.textContent
 if(lead&&lives418[i])lead.textContent=lives418[i]
 if(lead&&!lives418[i]&&lead.textContent&&lead.textContent.length<125){
  const p=life.querySelector('.dossier>p')
  if(p&&p.textContent.startsWith(lead.textContent))lead.remove()
 }
 root.querySelector('.tabs45')?.remove()
 parts.forEach((el,j)=>{
  el.querySelector('.body47').hidden=false
  el.querySelector('h2').textContent=['سرگذشت '+data[i][1],'خاندان‌ها و دیگر روابط','در فیلم‌ها و سریال‌ها','منابع و مطالب مرتبط'][j]
 })
 const relatives=familyPanel422(i,pad,family)
 const details=pad.querySelector('.quick416')
 const tools=pad.querySelector('.tools416')
 const wars=pad.querySelector('.related416')
 const links=pad.querySelector('.tr-direct')
 if(links){
  links.querySelector('button')?.remove()
  if(links.children.length)refs.append(links)
  else links.remove()
 }
 const badges=pad.querySelector('.badges45')
 const facts=facts418([['تبار',i===2||i===3||i===8||i===12||i===20||i===121||i===730?'مایار':bio[0]],['نام نخست',({2:'اولورین',13:'اسمیگول',112:'ملکور'})[i]],['جایگاه',skills418[i]?.[0]||tales413['l'+i]?.role419],['دوران',badges?.children[1]?.textContent],['روایت',badges?.children[2]?.textContent?.replace('روایت ','')]])
 badges?.remove()
 pad.append(facts)
 if(details){
  details.querySelector('summary').textContent='مشخصات تکمیلی'
  if(lives418[i]&&old)details.prepend(node418('p',old))
  pad.append(details)
 }
 if(tools){tools.querySelector('summary').textContent='یادداشت و ابزارها';pad.append(tools)}
 pad.querySelector('.tray417')?.remove()
 if(wars){
  const panel=node418('section','','wars418')
  panel.append(node418('h2','جنگ‌ها و نبردها'),...[...wars.children].slice(1))
  family.after(panel)
 }
 const list=reader?simplify418(reader):[]
 if(reader){
  for(const n of reader.querySelectorAll(':scope>.tr-part>p')){
   if(n.children.length||n.textContent.length<365)continue
   const body=n.textContent,breaks=[...body.matchAll(/[.؟] /g)].map(x=>x.index+1)
   const middle=breaks.filter(x=>x>95&&x<body.length-95).sort((a,b)=>Math.abs(a-body.length/2)-Math.abs(b-body.length/2))[0]
   if(middle){n.textContent=body.slice(0,middle);n.after(node418('p',body.slice(middle).trim()))}
  }
 }

 const d=life.querySelector('.dossier')
 if(d&&reader){
  const more=node418('details','','supp418')
  more.append(node418('summary','مشخصات و رویدادهای زندگی'))
  d.before(more);more.append(d)
 }
 if(reader){
  const faq=reader.querySelector('.faq418')
  if(faq){
   const q=node418('section','','faqBox418')
   q.append(faq,...reader.querySelectorAll(':scope>.tr-qa'))
   screen.after(q)
   const other=reader.querySelector('.parallel415')
   if(other)q.append(other)
  }
  for(const n of reader.querySelectorAll(':scope>.block411')){
   if([...root.querySelectorAll('.wars418 a,.body47>.block411 a')].some(a=>n.querySelector('a')?.hash===a.hash))n.remove()
  }
  for(const n of [...reader.children]){
   if(n.matches('.tr-links:not(#marks414),.extras418,h2,.tr-btn'))refs.append(n)
  }
 }
 let abilities
 if(skills418[i]){
  abilities=node418('section','','wars418 powers418')
  abilities.append(node418('h2',contributions419[i]?'مهارت و نقش در داستان':'توانایی‌ها'),node418('p',skills418[i][1]))
  family.before(abilities)
 }
 const sections=[abilities,family,root.querySelector('.wars418:not(.powers418)'),screen,root.querySelector('.faqBox418'),refs].filter(Boolean)
 const toc=toc418(root,root.querySelector('article.card'),[[relatives,'خانواده و خویشاوندان'],[life,'سرگذشت'],...list.filter(([n])=>n.matches('.tr-part')),...sections.map(n=>[n,n.querySelector('h2').textContent])])
 if(reader)moveTools418(reader,toc)
}
const theatres418={
 first:'آردا',lamps:'سرزمین میانه',powers:'شمال سرزمین میانه و اوتومنو',beleriand:'بلریاند',oath:'آلکوالونده، دوریات و دهانهٔ سیریون',wrath:'بلریاند و آنگباند',lammoth:'لاموت و میتریم',siege:'پیرامون آنگباند',doriath:'دوریات و گدار سارن آتراد',hidden:'نارگوتروند و گوندولین',eregion:'ارگیون و اریادور',pharazon:'امبار',west:'نومه‌نور و ساحل آمان',alliance:'داگورلاد و موردور',angmar:'شمال اریادور',kin:'گوندور و امبار',corsairs:'سواحل گوندور و امبار',wagons:'رووانیون و مرز شرقی گوندور',ithil:'موردور و میناس ایتیل',celebrant:'دشت کلبرانت',rohirrim:'روهان، ادوراس و درهٔ هلم',dwarves:'کوه‌های مه‌آلود و درهٔ آزانولبیزار',erebor:'دیل، شهر دریاچه و اره‌بور',ring:'روهان، گوندور، موردور و سرزمین‌های شمالی',isengard:'گدارهای ایزن، درهٔ هلم و آیزنگارد',north:'لورین، سیاه‌بیشه و دیل',south:'گوندور و دروازهٔ سیاه',shire:'شایر و بای‌واتر',gladden:'دشت‌های گلادن', 'early-gondor':'مرزهای گوندور',greenfields:'دشت‌های سبز شایر',poros:'گدار پوروس',dolguldur:'دول گولدور',orcs:'شمال سرزمین میانه',riders:'از شایر تا گدار بروینن','osgiliath-3018':'اوزگیلیات','sarn-ford':'گدار سارن','osgiliath-3019':'اوزگیلیات و راه میناس تیریت'
}
function war418(key){
 const root=main.querySelector('.war415')
 if(!root)return
 const w=wars414.find(x=>x[0]===key)
 const sides=sides415[key]
 const date=root.querySelector(':scope>p')
 const facts=facts418([['زمان',date.textContent],['مکان',theatres418[key]],['یک سو',sides[0][0]],['سوی دیگر',sides[1][0]],['نتیجه',outcomes418[key]||w[7]]])
 date.remove()
 root.querySelector(':scope>strong').replaceWith(facts)
 const teams=root.querySelector('.fronts415'),toc=root.querySelector('.tr-toc')
 if(teams&&toc){
  toc.remove()
  const parts=[...root.querySelectorAll(':scope>.tr-part')]
  parts[0].after(teams)
  if(war419[key]){
   const [q,body]=war419[key].split('|'),lesson=node418('section','','tr-part')
   lesson.append(node418('h2',q),node418('p',body))
   parts.at(-1).after(lesson)
  }
  parts[0].querySelector('h2').textContent='جنگ چرا شروع شد؟'
  for(const h of root.querySelectorAll('.tr-part h2'))if(h.textContent==='جریان جنگ')h.textContent='در جنگ چه گذشت؟'
  toc418(root,facts,[...root.querySelectorAll(':scope>section')].map(s=>[s,s.querySelector('h2')?.textContent]))
 }
}
function battle418(article,i,date){
 if(!fields416[i])return
 if(!date){
  const pad=article.querySelector('.card .pad')
  for(const block of pad.querySelectorAll('.block411,.tag,.tr-direct,.flow'))article.append(block)
  const old=article.querySelector('.battle')
  if(old){
   for(const a of old.querySelectorAll('a[href^="#atlas"]'))article.append(a)
   old.remove()
  }
 }
 const [teams,,,end]=fields416[i],place=battles[i][1]
 const dest=node418('a',data[place][1],'link')
 dest.href='#item/'+place
 const section=article.querySelector('.battle415')
 if(!section)return
 const brief=facts418([['زمان',i===572?'۳ تا ۴ مارس ۳۰۱۹، دوران سوم':date||battles[i][0].replace(/^(\d|[۰-۴]) · /,'دوران $1، ')],['مکان',dest],['یک سو',teams[0][0]],['سوی دیگر',teams[1][0]],['نتیجه',i===572?'پیروزی روهان و شکست سپاه سارومان':end]])
 if(date)article.querySelector(':scope>p').after(brief)
 else article.querySelector('.card').after(brief)
 brief.after(section)
 if(!date&&field419[i])section.append(node418('h3','چه چیزی مسیر نبرد را تغییر داد؟'),node418('p',field419[i]))
 const title=section.querySelector('h2')
 title.textContent='نبرد چرا شروع شد؟'
 const h=section.querySelectorAll(':scope>h3')
 h[0].textContent='در میدان چه گذشت؟'
 if(i===572){
  h[1].nextElementSibling.textContent='ارکن‌براند و نیروهایش از بلندی فرود آمدند. دونلندی‌ها تسلیم شدند و اورک‌های فراری در جنگل هوئورن‌ها ناپدید شدند. حالا تئودن می‌توانست از دژ بیرون برود و به سوی آیزنگارد حرکت کند.'
  section.insertBefore(node418('h3','چه تفاوتی با فیلم دارد؟'),section.querySelector('details'))
  section.insertBefore(node418('p','در کتاب، ائومر از آغاز در کنار تئودن می‌جنگد و ارکن‌براند همراه گندالف به کمک مدافعان می‌آید. در فیلم دو برج، ائومر و سوارانش همراه گندالف از بلندی سرازیر می‌شوند.'),section.querySelector('details'))
 }else{
  // The full outcome is already visible above the narrative.
  const last=h[1]?.nextElementSibling
  if(last?.textContent===end){last.remove();h[1].remove()}
 }
}
function event418(){
 const entry=$('chron')?.querySelector('article')
 if(!entry)return
 const root=entry.closest('.center')
 const title=entry.querySelector(':scope>p')
 if(!title)return
 root.classList.add('event418')
 const head=root.querySelector('h1')
 head.textContent=title.textContent
 document.title=title.textContent+' | اطلس سرزمین میانه'
 const back=root.querySelector('.line a')
 back.textContent='همهٔ رویدادها'
 head.before(back)
 const control=node418('details','','timeTools418')
 control.append(node418('summary','جست‌وجو در گاه‌شمار'))
 for(const e of [...root.children])if(!e.contains(head)&&e!==$('chron')&&e!==$('more44'))control.append(e)
 root.append(control)
 const n=+atlasRoute.hash.split('/')[1].slice(1)
 const e=times44[merged47[n]??n]
 const i=e?.ids.find(i=>fields416[i])
 if(i!=null&&entry.querySelector('.battle415')){
  const stamp=entry.querySelector(':scope>a')
  battle418(entry,i,stamp?.textContent)
  if(stamp)control.append(stamp)
 }
 title.remove()
}
const terms418={
 'آینور':[1,'نخستین آفریدگان ارو. موسیقی آن‌ها طرح آغازین جهان را پدید آورد.'],
 'ائا':[1,'نام جهانی که ارو با فرمان خود به آن هستی داد. آردا بخشی از آن است.'],
 'آردا':[6,'جهانی که سرزمین میانه و آمان در آن قرار دارند.'],
 'والار':[2,'بزرگ‌ترین آینوری که وارد جهان شدند. مانوه، واردا و اولمو از آن‌ها هستند.'],
 'مایار':[3,'موجوداتی روحانی از جنس والار با قدرتی کمتر. گندالف، سارومان، سائورون و بالروگ‌ها از این گروه‌اند.'],
 'مایا':[3,'نام یک عضو از گروه مایار، مانند گندالف.'],
 'ایستاری':[24,'پنج جادوگر از مایار که به شکل انسان به سرزمین میانه آمدند تا مردم را در برابر سائورون یاری دهند.'],
 'پالانتیر':[27,'سنگی برای دیدن مکان‌های دور یا ارتباط با دارندهٔ سنگی دیگر.'],
 'سیلماریل':[16,'یکی از سه گوهری که فئانور نور دو درخت والینور را در آن‌ها نگه داشت.'],
 'الدار':[13,'الف‌هایی که دعوت سفر به غرب را پذیرفتند، حتی اگر در راه ماندند.'],
 'اداین':[14,'در داستان‌های بلریاند به سه خاندان انسان‌ها گفته می‌شود که با الف‌ها متحد شدند.'],
 'نولدور':[13,'یکی از سه گروه بزرگ الف‌هایی که به سوی غرب رفتند. فئانور و گالادریل از نولدور بودند.'],
 'حلقهٔ یگانه':[17,'حلقه‌ای که سائورون در کوه هلاکت ساخت تا بر دارندگان حلقه‌های دیگر تسلط پیدا کند.'],
 'فئا':[5,'روح هر فرد، در برابر بدن او که هروآ نام دارد.'],
 'هروآ':[5,'تن یا پیکر جسمانی یک فرد.']
}
let glossary418
function makeGlossary418(){
 const map=new Map()
 const add=(word,to,body)=>{
  if(word.length>=3&&!map.has(word)&&body)map.set(word,{to,body})
 }
 for(const [word,[ch,p]] of Object.entries(terms418))add(word,'#cosmos/w'+ch,p)
 for(const [i,x] of data.entries()){
  if(!['شخصیت','مکان'].includes(x[0]))continue
  const body=lives418[i]||x[4]
  for(const name of x[1].split(' / ')){
   if(['تور','سم','مری','بار','تیر','رام','شور','باب','تام','باغ','آب','یار','بام','تل','دور','دیل','اند','برف','نور','باد','ابر','تاج','شاه','شب','سنگ','روز','کوه','رود','غرب','شمال','شرق','جنوب'].includes(name))continue
   if(name!=='تورین'&&(name.length>=4||lives418[i]))add(name,'#item/'+i,body)
  }
 }
 for(const [word,stored] of [['گاندالف','گندالف'],['سایرون','سائورون'],['سم‌وایز','سم‌وایز گمجی'],['موریا','خازاددوم']])if(map.has(stored))map.set(word,map.get(stored))
 const keys=[...map.keys()].sort((a,b)=>b.length-a.length).map(x=>x.replace(/[.*+?^$()|[\]\\]/g,'\\$&'))
 const re=new RegExp('(^|[\\s،؛«(»])('+keys.join('|')+')(?=$|[\\s.،؛!؟«»):]|‌ها)','g')
 return {map,re}
}
function annotate418(root){
 const seen=new WeakMap()
 const {map,re}=glossary418||(glossary418=makeGlossary418())
 const self=atlasRoute.hash.split('/').slice(0,2).join('/')
 for(const p of root.querySelectorAll('p,.facts418 dd')){
  if(p.closest('.tr-source,.tools416,.related,.media42,.story,dialog,.portrayals43,.note46,.fronts415')||p.children.length)continue
  const s=p.textContent
  if(s.length<4)continue
  const scope=p.closest('.tr-part,.tr-qa,.sheet,.part45,section')||root
  if(!seen.has(scope))seen.set(scope,new Set())
  const used=seen.get(scope),f=document.createDocumentFragment()
  let m,last=0
  re.lastIndex=0
  while((m=re.exec(s))&&used.size<3){
   const w=m[2],entry=map.get(w)
   if(self===entry.to||used.has(entry.to))continue
   used.add(entry.to)
   const a=node418('a',w,'term418')
   a.href=entry.to
   a.setAttribute('aria-haspopup','dialog')
   f.append(s.slice(last,m.index+m[1].length),a)
   last=re.lastIndex
  }
  if(last){f.append(s.slice(last));p.replaceChildren(f)}
 }
}
function preview418(e){
 const source=e.target.closest('a.term418')
 if(!source||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button>0)return
 const entry=glossary418.map.get(source.textContent)
 if(!entry)return
 e.preventDefault()
 const d=node418('dialog','','preview418')
 d.setAttribute('aria-labelledby','word418')
 const title=node418('h2',source.textContent);title.id='word418'
 const back=node418('button','بستن','chip'),more=node418('a','مطالعهٔ بیشتر ←','link')
 more.href=entry.to
 back.onclick=()=>d.close()
 const row=node418('div','','line')
 row.append(more,back)
 d.append(title,node418('p',entry.body),row)
 document.body.append(d)
 d.onclose=()=>{d.remove();if(source.isConnected)source.focus({preventScroll:true})}
 d.onclick=ev=>{if(ev.target===d){const r=d.getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)d.close()}}
 more.addEventListener('click',()=>d.close())
 d.showModal()
}
document.addEventListener('click',preview418)
function finish418(){
 const sub=atlasRoute.hash.split('/')[1]
 document.querySelector('dialog.preview418')?.close()
 if(page==='home'){
  home418()

 }

 if(page==='people'){
  const row=main.querySelector('#full415')?.parentElement
  if(row){
   row.querySelectorAll('a').forEach(a=>a.remove())
   main.querySelector('.actions')?.after(row)
  }
  const intro=main.querySelector(':scope>p.muted')
  if(intro)intro.textContent='نام فارسی یا انگلیسی را بنویسید. پرتره‌ها تصویرسازی‌اند.'
 }
 if(page==='cosmos'&&!sub){
  const intro=main.querySelector('.tr-intro')
  main.querySelector('.tr-nav')?.remove()
  const q=intro?.previousElementSibling
  if(q?.classList.contains('flow'))main.querySelector('.tr-line')?.before(q)
  const topics=main.querySelector('.topics416')
  if(topics)$('tr-list').after(topics)
 }
 if(protect())return
 let root
 if(page==='item'){
  root=main.querySelector('.center')
  const i=+sub
  if(!root||!data[i])return
  if(bios[i])person418(root,i)
  else if(fields416[i])battle418(root,i)
  else{
   const links=root.querySelector('.tr-direct')
   if(links)root.append(links)
   const panels=root.querySelectorAll('.card .pad>.block411')
   for(const p of panels)root.append(p)
   if(i===44){
    const lead=root.querySelector('.card .pad>p')
    if(lead)lead.textContent='خازاددوم شهر دورف‌ها در دل کوه‌های مه‌آلود بود. پس از بیدار شدن بالروگ، ساکنانش آنجا را ترک کردند. قرن‌ها بعد، یاران حلقه برای عبور از کوهستان وارد همین شهر متروک شدند که آن را موریا می‌نامیدند.'
   }
   const entries=[...root.querySelectorAll(':scope>section,:scope>details')].map(n=>[n,n.querySelector('h2,summary')?.textContent])
   if(entries.length>=3)toc418(root,root.querySelector('.card'),entries)
  }
 }else if(page==='cosmos'&&/^w\d+$/.test(sub)){
  root=main.querySelector('.tr-read')
  if(root)simplify418(root)
 }else if(page==='wars'&&sub){
  root=main.querySelector('.war415')
  if(root)war418(sub)
 }else if(page==='time'&&/^e\d+$/.test(sub)){
  event418()
  root=main.querySelector('.event418')
 }
 if(root){root.classList.add('reading418');annotate418(root)}
}
const skills418={
 2:['جادوگر خاکستری و سپس سفید','گندالف می‌توانست با نور و آتش از همراهانش دفاع کند. در راه ریوندل با آتش سواران سیاه را از خود دور کرد. در موریا پل را زیر پای بالروگ شکست. او همچنین نگهبان ناریا، حلقهٔ آتش، بود که به او در زنده نگه داشتن امید دیگران کمک می‌کرد.'],
 3:['صنعتگر و فرمانروای موردور','سائورون می‌توانست در آغاز به چهره‌های مختلف درآید. در ارگیون با ظاهری دلپذیر اعتماد آهنگران را به دست آورد. بعدها برای آنکه دیگران را به فرمان خود درآورد، بخشی از قدرتش را به حلقهٔ یگانه سپرد.'],
 0:['بانوی لورین','گالادریل با کمک ننیا، یکی از سه حلقهٔ الف‌ها، از لورین نگهداری می‌کرد. آینهٔ او تصویرهایی از گذشته و آینده نشان می‌داد. حتی خودش همیشه نمی‌دانست یک تصویر به چه زمانی تعلق دارد.'],
 1:['فرمانروای ریوندل','الروند درمانگری ماهر بود. وقتی فرودو با زخمی از تیغهٔ نزگول به ریوندل رسید، الروند تکهٔ تیغه را از بدنش بیرون آورد. او همچنین نگهبان ویلیا، یکی از سه حلقهٔ الف‌ها، بود.'],
 21:['تکاور شمال و وارث ایسیلدور','آراگورن از روی ردپا و نشانه‌های کوچک مسیر گمشدگان را پیدا می‌کرد. از گیاهان دارویی هم شناخت داشت و در میناس تیریت با کمک گیاه شاه‌برگ به درمان فارامیر، ائوین و مری پرداخت.'],
 43:['ساکن جنگل کهن','تام با آوازش بید پیر را وادار کرد هابیت‌ها را رها کند. می‌توانست فرودو را حتی وقتی حلقه به انگشت داشت ببیند. هیچ‌کس در شورای الروند نگفت که او می‌تواند قدرت حلقه را از میان ببرد.'],
 8:['خدمتگزار مورگوت','بالروگ موریا با شمشیر و تازیانه می‌جنگید. گندالف پیش از آنکه او را ببیند، در اتاق اسناد با نیرویی روبه‌رو شد که می‌توانست افسون بسته نگه داشتن در را بشکند.'],
 12:['رئیس شورای سفید','صدای سارومان از نیرومندترین ابزارهایش بود. در برابر اورتانک هر کس که به او گوش می‌داد، لحظه‌ای گمان می‌کرد پیشنهادش خردمندانه است.'],
 117:['دختر ملیان و تینگول','آواز لوتین حتی نگهبانان آنگباند را به خواب برد. او راهی برای نزدیک شدن برن به تاج مورگوت باز کرد.'],
 113:['آهنگر و گوهرساز نولدور','فئانور هم در ساختن گوهر مهارت داشت و هم در شناخت زبان. شیوهٔ نوشتاری تنگوار از ابداعات او بود.'],
 121:['ملکهٔ دوریات','ملیان به دور جنگل‌های دوریات حصاری نامرئی کشید. بیشتر کسانی که بدون اجازه به آن نزدیک می‌شدند راه خود را گم می‌کردند.'],
 273:['نگهبان سرزمین‌های کنار آندوین','بئورن می‌توانست در پیکر خرس بجنگد. در نبرد پنج سپاه به همین شکل وارد میدان شد و تورین زخمی را از میان جنگ بیرون برد.']
}
const outcomes418={
 first:'ملکور عقب نشست و والار برای مدتی به زمین سامان دادند.',lamps:'دو چراغ ویران شد و والار به غرب رفتند.',powers:'ملکور به اسارت درآمد.',beleriand:'قلمروهای الف‌ها یکی پس از دیگری سقوط کردند.',oath:'فرزندان فئانور به سیلماریل نرسیدند.',wrath:'مورگوت شکست خورد و بیشتر بلریاند زیر آب رفت.',lammoth:'نولدور مهاجمان را پس راندند.',siege:'مورگوت با نبرد شعلهٔ ناگهانی محاصره را شکست.',doriath:'تینگول کشته شد و سپاه نوگرود در بازگشت شکست خورد.',hidden:'نارگوتروند و گوندولین هر دو سقوط کردند.',eregion:'ارگیون سقوط کرد و نیروهای نومه‌نور سائورون را عقب راندند.',pharazon:'سائورون تسلیم شد و به نومه‌نور رفت.',west:'ناوگان فارازون نابود شد و نومه‌نور زیر آب رفت.',alliance:'سائورون شکست خورد و حلقه به دست ایسیلدور افتاد.',angmar:'پس از سقوط آرتداین، سپاه آنگمار در فورنوست شکست خورد.',kin:'الداکار تاج و تخت گوندور را پس گرفت.',corsairs:'کنترل بنادر بارها تغییر کرد و خطر حمله از دریا ادامه یافت.',wagons:'ائارنیل در نبرد اردوگاه ارابه‌سواران را شکست داد.',ithil:'نزگول میناس ایتیل را گرفتند و شهر به میناس مورگول شهرت یافت.',celebrant:'گوندور نجات یافت و زمینهٔ پیدایش روهان فراهم شد.',rohirrim:'فرئالاف ادوراس را پس گرفت و پادشاه روهان شد.',dwarves:'دورف‌ها پیروز شدند اما به موریا بازنگشتند.',erebor:'سپاه اورک‌ها شکست خورد و دورف‌ها به کوه تنها بازگشتند.',ring:'حلقه نابود شد و قدرت سائورون فرو ریخت.',isengard:'روهان پیروز شد و انت‌ها آیزنگارد را از کار انداختند.',north:'متحدان سائورون عقب نشستند و دول گولدور ویران شد.',south:'محاصرهٔ میناس تیریت شکست و سپاه غرب به دروازهٔ سیاه رسید.',shire:'هابیت‌ها شایر را آزاد کردند.',gladden:'ایسیلدور کشته شد و حلقه در آندوین گم شد.',greenfields:'هابیت‌ها مهاجمان را شکست دادند.',poros:'مهاجمان هاراد عقب رانده شدند.',dolguldur:'سائورون به موردور بازگشت.',riders:'فرودو به ریوندل رسید و سیلاب سواران را با خود برد.','osgiliath-3018':'نیروهای گوندور به ساحل غربی عقب نشستند.','sarn-ford':'سواران سیاه از گدار گذشتند و وارد شایر شدند.','osgiliath-3019':'مدافعان گوندور ناچار به عقب‌نشینی شدند.'
}
function search418(){
 const q=clean($('q').value).replace(/[؟?]/g,'')
 $('answer418')?.remove()
 if(q.length<2)return
 const title=q.replace(/(کیست|کیبود|کیه|چیست|چیه|چهبود|کجاست|چطورکارمیکند)$/,'')
 if(title.length<2)return
 const exact=data.findIndex((x,i)=>['شخصیت','مکان','نبرد'].includes(x[0])&&([clean(x[1]),clean(x[2]),...(names46[i]||[])].includes(title)))
 const links=[]
 const push=(to,t)=>{
  const a=node418('a',t,'direct418')
  a.href='#'+to;links.push(a)
 }
 if(exact>=0)push('item/'+exact,data[exact][1]+' · '+data[exact][2])
 if(!protect()){
  let ch=chapters418.findIndex(([n])=>clean(n).replace(/[؟?]/g,'').includes(title)&&title.length>2)
  if(/تامبامبا?دیل/.test(q)&&q.includes('حلقه'))ch=20
  if(ch>=0)push('cosmos/w'+(ch+1),chapters418[ch][0])
 }
 if(page==='home'){
  const instant=$('instant')
  for(const a of [...instant.querySelectorAll('a')])if(links.some(el=>el.hash===a.hash||a.hash===el.hash+'/life'))a.remove()
  instant.prepend(...links)
  ;[...instant.querySelectorAll('a')].slice(5).forEach(a=>a.remove())
 }else if(links.length){
  const group=node418('div','','answer418')
  group.id='answer418';group.append(...links)
  main.querySelector('.actions')?.after(group)
 }
}
// Use concrete deeds to explain a skill. A mortal's contribution need not be magical.
Object.assign(skills418,{
 689:['آفریننده','ارو می‌تواند به آنچه دیگران در خیال ساخته‌اند هستی و ارادهٔ مستقل ببخشد. دورف‌های آئوله زمانی توانستند جدا از اندیشهٔ سازنده‌شان رفتار کنند که ارو آن‌ها را پذیرفت.'],
 112:['نخستین فرمانروای تاریکی','ملکور می‌توانست مسیر آب و شکل کوه‌ها را تغییر دهد. برای تسلط بر جهان چنان نیروی خود را در مادهٔ آردا پخش کرد که رفته‌رفته از قدرت شخصی‌اش کاسته شد.'],
 98:['پادشاه والار','پرندگان خبر سرزمین‌های دور را برای مانوه می‌آورند. وقتی واردا در کنارش باشد، صدای کسانی را که از دور او را می‌خوانند بهتر می‌شنود.'],
 99:['بانوی ستارگان','واردا پیش از بیداری الف‌ها با شبنم درخت نقره‌ای ستارگان تازه‌ای در آسمان نشاند. او بود که سیلماریل‌ها را تقدیس کرد.'],
 100:['فرمانروای آب‌ها','اولمو از راه آب‌های جاری از درد و رنج مردم باخبر می‌شد. گاهی با فرستادن رؤیا آن‌ها را راهنمایی می‌کرد. فینرود و تورگون هر دو چنین رؤیایی دیدند.'],
 101:['استاد صنعتگران','آئوله به الف‌ها آموخت چگونه سنگ و فلز را به کار بگیرند. او برای آخرین گل و میوهٔ دو درخت ظرف‌هایی ساخت که به ماه و خورشید تبدیل شدند.'],
 730:['پرچم‌دار مانوه','بخش والاکوئنتا در توصیف ائونوِه بر مهارت او در به‌کارگیری سلاح تأکید می‌کند. با این همه اختیار بخشیدن سائورون را نداشت و داوری را به والار واگذاشت.'],
 114:['پادشاه بزرگ نولدور','فینگولفین در نبرد تن‌به‌تن با مورگوت از ضربه‌های گرز او گریخت و هفت زخم به او زد. آخرین ضربهٔ شمشیرش پای مورگوت را زخمی کرد.'],
 115:['پادشاه نارگوتروند','فینرود با آواز و جادو ظاهر همراهانش را تغییر داد تا بتوانند از قلمرو دشمن بگذرند. وقتی سائورون آن‌ها را گرفت، نبردی با آواز میان آن دو درگرفت.'],
 151:['پادشاه دوریات','تینگول به کمک ملیان و سنگ‌تراشان دورف تالارهای منگروت را ساخت. در ازای کار دورف‌ها به آنان مروارید داد. همین دادوستد بخشی از پیوند دوریات با شهرهای دورف‌ها بود.'],
 116:['همراه لوتین','برن سال‌ها به تنهایی در جنگل‌های دورتونیون دوام آورد. در آنگباند با کارد آنگریست آهن تاج مورگوت را برید و یک سیلماریل را آزاد کرد.'],
 120:['فرمانروای دورلومین','هورین با تبر در برابر محافظان گوتموگ ایستاد. مقاومت او و هور به سپاه گوندولین فرصت داد تا از میدان بیرون برود.'],
 119:['شمشیرزن دورلومین','تورین در نبرد با گلائرونگ از درهٔ رود بالا رفت تا به شکم بی‌زره اژدها برسد. در آن نقطه می‌توانست با شمشیر سیاهش ضربه بزند.'],
 158:['نگهبان سیلماریل','وقتی الوینگ خود را به دریا افکند، اولمو او را به شکل پرنده‌ای سفید درآورد. به همین شکل با گوهر بر سینه خود را به کشتی ائارندیل رساند.'],
 118:['دریانورد','ائارندیل با کمک گیردان کشتی وینگیلوت را ساخت. سال‌ها در دریا راه غرب را جست تا سرانجام با نور سیلماریل از آب‌های پرخطر گذشت.'],
 202:['نخستین پادشاه نومه‌نور','الروس مردمش را در سرزمین تازه‌شان رهبری کرد. با اینکه زندگی انسان‌ها را برگزیده بود، پانصد سال عمر کرد و چهارصد و ده سال پادشاه بود.'],
 39:['آخرین پادشاه نومه‌نور','فارازون در لشکرکشی دریایی چنان نیروی بزرگی به امبار آورد که سپاهیان سائورون حاضر به جنگ نشدند. دربار او در برابر نفوذ همین دشمن تسلیم‌شده آسیب‌پذیر ماند.'],
 5:['بنیان‌گذار آرنور','الندیل چهار کشتی را به شمال رساند. او از راه سنگ‌های بینا با پسرانش در جنوب ارتباط داشت و با گیل‌گالاد برای رویارویی با سائورون متحد شد.'],
 4:['وارث الندیل','ایسیلدور پنهانی از نگهبانان درخت سپید نومه‌نور گذشت و میوه‌ای از آن را نجات داد. نهال همین میوه به خاندانش امکان داد در سرزمین میانه درخت سپید دیگری بکارند.'],
 6:['پادشاه بزرگ نولدور','گیل‌گالاد به غریبه‌ای که خود را آناتار می‌خواند اعتماد نکرد و به او اجازهٔ ورود به لیندون نداد. نیزهٔ او، آیگلوس، در نبرد اتحاد واپسین آوازه داشت.'],
 34:['استاد آهنگران ارگیون','کتیبهٔ دروازه‌های غربی موریا کار کله‌بریمبور بود. او سه حلقهٔ الف‌ها را بدون دخالت مستقیم سائورون ساخت، اما فن ساختشان همچنان آن‌ها را به حلقهٔ یگانه پیوند می‌داد.'],
 7:['کشتی‌ساز بندرگاه‌های خاکستری','گیردان در تشخیص آنچه دیگران هنوز نمی‌دیدند بصیرت داشت. هنگام ورود گندالف به بندر، ناریا را به او سپرد تا در سفرهای دشوارش به کار آید.'],
 22:['بانوی ریوندل','آرون پنهانی درفشی برای آراگورن دوخت. وقتی کشتی‌های سیاه به میدان پله‌نور رسیدند، درخت سپید، هفت ستاره و تاج روی آن درفش نشان دادند چه کسی از راه رسیده است.'],
 16:['وارث اره‌بور','تورین در نبرد آزانولبیزار سپرش را از دست داد. شاخه‌ای از بلوط برید و با آن ضربه‌های دشمن را دفع کرد. لقب سپربلوط از همان‌جا آمد.'],
 18:['اژدهای کوه تنها','اسماگ حتی وقتی بیلبو با حلقه ناپدید شد، از بو و صدایش حضور او را تشخیص داد. شکمش با گوهرهای گنج پوشیده شده بود و تنها بخش کوچکی از آن آسیب‌پذیر بود.'],
 9:['همراه تورین','بیلبو برای نجات دورف‌ها از زندان الف‌ها کلیدها را از نگهبان گرفت و دوستانش را در بشکه‌ها پنهان کرد. خودش مجبور شد بیرون آخرین بشکه به آن بچسبد.'],
 13:['راهنمای راه پنهان','گالوم در تاریکی خوب می‌دید و روی سنگ‌های پرشیب به‌آسانی بالا می‌رفت. او راهی به موردور می‌شناخت که از کنار میناس مورگول و از پلکان کیریت اونگول می‌گذشت.'],
 10:['حامل حلقه','فرودو از بیلبو اندکی از زبان و نوشته‌های الف‌ها را آموخت. وقتی با گیلدور روبه‌رو شد، با سلامی به زبان الف‌ها او را شگفت‌زده کرد.'],
 24:['باغبان و همراه فرودو','سم در سفر آذوقه را سهم‌بندی می‌کرد و حساب راه برگشت را هم داشت. در موردور، وقتی فرودو دیگر توان راه رفتن نداشت، او را بر دوش گرفت.'],
 25:['سوار روهان','مری از پیش دربارهٔ راه‌های خروج از شایر تحقیق کرده بود و در سفر راه جنگل کهن را می‌شناخت. بعدها در میدان پله‌نور با خنجرش از پشت به شاه جادوپیشه ضربه زد.'],
 26:['نگهبان ارگ گوندور','پیپین زودتر از بسیاری از اطرافیان دنتور فهمید که فارامیر هنوز زنده است. برای گرفتن کمک نخست سراغ برگوند و سپس به دنبال گندالف رفت.'],
 11:['کماندار یاران حلقه','لگولاس در دشت‌های روهان از فاصله‌ای دور شمار و نشانه‌های سواران را تشخیص داد. پیش‌تر هنگام عبور از کارادراس هم توانسته بود روی برف تازه راه برود.'],
 23:['تبرزن یاران حلقه','گیملی در نبرد هورنبرگ با تبر جنگید. در همان شب غارهای پشت دژ را دید و بعدها برای نگهداری و آباد کردنشان دورف‌هایی را با خود به آنجا آورد.'],
 27:['فرماندهٔ گوندور','در کارادراس، بورومیر و آراگورن با نیروی بازو و شانه در برف راهی باز کردند. در آمون هن صدای شاخ بورومیر یاران پراکنده را از حمله باخبر کرد.'],
 28:['فرمانده تکاوران ایتیلین','فارامیر با پرسش‌های پی‌درپی و سنجیدن پاسخ‌های فرودو به ارتباط او با بورومیر پی برد. وقتی راز حلقه را فهمید، به قول خود برای دست نزدن به آن وفادار ماند.'],
 32:['کارگزار گوندور','دنتور در شناخت انگیزه‌های آدم‌ها تیزبین بود. سال‌ها از پالانتیر میناس تیریت استفاده کرد و در برابر ارادهٔ سائورون ایستاد. دیدن سپاه دشمن به‌تدریج امیدش را از بین برد.'],
 29:['پادشاه روهان','تئودن در هورنبرگ تصمیم گرفت هنگام طلوع از دروازه بیرون بتازد. بعدها در پله‌نور خودش در رأس سواران روهان صف دشمن را شکست.'],
 30:['سپر‌بانوی روهان','ائوین در پله‌نور با شمشیر سر مرکب بالدار شاه جادوپیشه را از تن جدا کرد. پس از ضربهٔ مری، خودش ضربهٔ نهایی را به فرماندهٔ نزگول زد.'],
 31:['فرماندهٔ سواران روهان','ائومر رد گروه اورک‌ها را تا کنار فنگورن دنبال کرد. سوارانش شبانه آن‌ها را محاصره کردند و سپیده‌دم حمله را آغاز کردند.'],
 950:['فرماندهٔ نزگول','ترسی که با آمدن شاه جادوپیشه بر مدافعان می‌افتاد بخشی از قدرت او بود. هنگام محاصرهٔ میناس تیریت، هم‌زمان با ضربه‌های دژکوب، او کلماتی بر زبان آورد و دروازه شکست.'],
 17:['پادشاه قلمرو جنگلی','تراندویل پیش از نبرد پنج سپاه به یاری مردم بی‌خانمان شهر دریاچه رفت. در خود نبرد سپاه الف‌ها را در دامنهٔ جنوبی کوه مستقر کرد.'],
 19:['کماندار شهر دریاچه','بارد زبان توکا را می‌فهمید. پرنده جای خالی زره اسماگ را به او نشان داد و بارد تیر سیاهش را درست به همان نقطه انداخت.'],
 33:['فرمانروای لورین','کله‌بورن مسیرهای پایین‌دست آندوین را می‌شناخت. هنگام وداع با یاران حلقه به آن‌ها قایق داد تا بتوانند انتخاب ساحل شرقی یا غربی را به بعد موکول کنند.'],
 110:['شکارچی والار','اورومه سوار بر اسبش ناهار در سرزمین میانه به شکار هیولاهای ملکور می‌رفت. صدای شیپورش، والاروما، از کوه‌ها بازمی‌گشت.'],
 132:['بزرگ‌ترین پسر فئانور','مایدروس پس از نجات از تانگورودریم دست راستش را از دست داده بود. آن‌قدر شمشیرزنی را با دست چپ تمرین کرد که از گذشته هم تواناتر شد.'],
 141:['بنیان‌گذار گوندولین','تورگون ساختن شهر پنهان را سال‌ها دور از چشم دشمن پیش برد. وقتی آماده شد، مردمش را چنان پنهانی از وینیامار به آنجا برد که راه شهر ناشناخته ماند.'],
 166:['جنگجوی گوندولین','گلورفیندل هنگام فرار از گوندولین با بالروگ جنگید. هزاران سال بعد در راه ریوندل اسبش آسفالوت را به فرودو سپرد تا او را از سواران سیاه دور کند.'],
 185:['پیام‌آور اولمو','تور در راه گوندولین با راهنمایی وورونوه از گشتی‌های دشمن گذشت. در روز سقوط شهر، او و ایدریل گروهی از مردم را از گذرگاهی پنهان بیرون بردند.'],
 330:['پادشاه روهان','هلم در زمستان بلند با لباس سفید از دژ بیرون می‌رفت و در برف به اردوگاه دشمن نزدیک می‌شد. صدای شیپورش برای محاصره‌کنندگان نشانهٔ شبی پرخطر بود.'],
 333:['جانشین هلم','فرئالاف از پناهگاه کوهستانی دونهارو فرود آمد و با گروهی کوچک وولف را در تالار مدوسلد غافلگیر کرد. بازپس‌گیری پایتخت راه بازگشت بازماندگان روهان را باز کرد.'],
 343:['مدافع گدارهای ایزن','تئودرد برای نگه داشتن راه عبور از ایزن، بخشی از نیروهایش را در جزیرهٔ میان گدارها مستقر کرد. خودش نیز همان‌جا در برابر مهاجمان ایستاد.'],
 891:['مدعی تخت روهان','وولف نارضایتی دونلندی‌ها را به نیرویی برای حمله به روهان تبدیل کرد. وقتی هلم در غرب عقب نشست، وولف توانست پایتخت را تصرف کند.'],
 927:['نگهبان فنگورن','درخت‌ریش می‌توانست درختان را بیدار کند و با آن‌ها حرف بزند. او انت‌ها را گرد آورد تا با هم دربارهٔ سرنوشت آیزنگارد تصمیم بگیرند.'],
 14:['فرستادهٔ داین','گلوین در شورای الروند ماجرای فرستادهٔ موردور را بازگو کرد. او توضیح داد چرا دورف‌ها هم به دنبال خبری از بیلبو بودند و هم نگران سرنوشت گروه بالین.'],
 15:['رهبر دورف‌های موریا','بالین در سفر بیلبو دیده‌بان گروه بود. سال‌ها بعد توانست بخشی از تالارهای موریا را پس بگیرد و برای مدتی گروهی از دورف‌ها را در آنجا مستقر کند.'],
 20:['جادوگر قهوه‌ای','راداگاست با پرندگان و جانوران ارتباط داشت. به درخواست گندالف از آن‌ها کمک گرفت تا خبر حرکت دشمن را برسانند. همین کار به آمدن گوایهیر به اورتانک انجامید.'],
 102:['بانوی روییدنی‌ها','یاوانا با آواز خود دو درخت والینور را رویاند. پس از مسموم شدن آن‌ها باز هم آواز خواند و از درختان آخرین گل و میوه به دست آمد.'],
 103:['داور والار','ماندوس از سرنوشت بسیاری از آفریدگان خبر داشت، ولی تنها به فرمان مانوه از آنچه پیش رو بود سخن می‌گفت. پیشگویی سرنوشت نولدور از مشهورترین نمونه‌هاست.'],
 107:['بانوی سوگ و شفقت','نیه‌نا به کسانی که در تالارهای ماندوس انتظار می‌کشند می‌آموزد چگونه با رنج کنار بیایند. اشک‌های او در داستان روییدن و واپسین شکوفایی دو درخت هم نقش دارند.'],
 140:['پادشاه بزرگ نولدور','فینگون با آوازش جای مایدروس را بر فراز صخره پیدا کرد. به کمک عقابی به او رسید و با بریدن دست گرفتار در بند، او را از اسارت بیرون آورد.'],
 252:['فرمانروای تپه‌های آهن','داین در جوانی آزوگ را بیرون دروازهٔ موریا کشت. با آنکه پیروز شده بود، خطر درون معدن را تشخیص داد و با ورود دوبارهٔ دورف‌ها مخالفت کرد.']
})
