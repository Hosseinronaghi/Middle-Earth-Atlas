;'use strict'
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
 ['کتابخانهٔ من','saved',['downloads','settings','road']]
]
const names418={people:'همهٔ شخصیت‌ها',places:'مکان‌ها',time:'گاه‌شمار و رویدادها',world:'نژادها، اشیا و سلاح‌ها',cosmos:'فصل‌های جهان‌شناسی','cosmos/questions':'پرسش‌ها و پاسخ‌ها',cinema:'فیلم‌ها و سریال‌ها',saved:'نشان‌ها، یادداشت‌ها و تاریخچه',journeys:'همهٔ مسیرها',wars:'جنگ‌ها و نبردها'}
function nav418(expanded=false){
 const active=location.hash.slice(1).split('/')[0]
 const link=(key,name)=>'<a href="#'+key+'" '+(active===key?'aria-current="page"':'')+'>'+ico(key.split('/')[0],19)+esc(name||names418[key]||sections[key][0])+'</a>'
 return groups418.map(([label,key,more])=>{
  const links=more.map(k=>link(k)).join('')
  if(expanded)return '<section class="exploreGroup45"><h2>'+label+'</h2><div>'+link(key)+links+'</div></section>'
  return '<div class="nav418">'+link(key,label)+'<button type="button" aria-label="زیرمجموعه‌های '+label+'" aria-expanded="'+more.includes(active)+'" aria-controls="sub418-'+key+'">⌄</button><div id="sub418-'+key+'" '+(more.includes(active)?'':'hidden')+'>'+links+'</div></div>'
 }).join('')
}
function home418(){
 const primary=main.querySelector('.primary45')
 if(!primary)return
 primary.innerHTML=groups418.slice(0,6).map(([name,k])=>'<a href="#'+k+'">'+ico(k,22)+name+'</a>').join('')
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
 shortcuts.innerHTML='<a href="#wars">جنگ‌ها و نبردها</a><a href="#journeys">همهٔ مسیرها</a><a href="#saved">کتابخانهٔ من</a>'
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
  nav.append(node418('span','فصل '+num(+location.hash.split('/')[1].slice(1))+' از ۳۰'))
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
  el.querySelector('h2').textContent=['سرگذشت '+data[i][1],'خانواده و روابط','در فیلم‌ها و سریال‌ها','منابع و مطالب مرتبط'][j]
 })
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
 const toc=toc418(root,root.querySelector('article.card'),[[life,'سرگذشت'],...list.filter(([n])=>n.matches('.tr-part')),...sections.map(n=>[n,n.querySelector('h2').textContent])])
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
 const n=+location.hash.split('/')[1].slice(1)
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
 const self=location.hash.split('/').slice(0,2).join('/')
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
 const sub=location.hash.split('/')[1]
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

;// Short lives. A named episode, a consequence, and a question with its own source trail.
const profiles419=`
35|پا ح ک|شاه خازاددوم|در دو سوی کوه|در روزگار دورین سوم، بازرگانان و آهنگران از دروازهٔ غربی شهر به ارگیون می‌رفتند. الف‌ها در آن سوی کوه همسایگانی داشتند که هم به میتریل دسترسی داشتند و هم به ساخت ابزارهای ظریف علاقه‌مند بودند.|وقتی سائورون به ارگیون تاخت، دورف‌ها از پشت به سپاهش زدند. الف‌های بازمانده فرصت گریختن یافتند و دروازه‌های موریا به روی دشمن بسته شد.|چه کسی حلقه را به او داد؟|دورف‌ها می‌گفتند خودِ آهنگران الف نخستینِ هفت حلقه را به دورین سپردند. این جزئیات را از سنت خاندان او می‌دانیم.
36|پا سریال|وارث نام دورین|دو تصویر از یک شاه|دورف‌ها شاهانی را که سیمای نیای نخستینشان را داشتند دورین می‌نامیدند. از چهارمین شاه با این نام در نوشته‌های تالکین جزئیات کمی به جا مانده است.|در سریال، دورین چهارم شاهزاده است. دلخوری او از الروند به سال‌هایی برمی‌گردد که دوست الفش از عروسی او و تولد فرزندانش بی‌خبر مانده بود.|آیا دو دورین هم‌زمان زندگی می‌کردند؟|پدر و پسرِ هم‌نام را در سریال می‌بینیم. در سنت دورف‌ها هریک از این شاهان را بازگشت دورین نخست می‌شمردند.
37|سریال|خوانندهٔ سنگ در سریال|صدای کوه|دیسا با آواز به پژواک تالارهای خازاددوم گوش می‌دهد. او از تفاوت صداها حدس می‌زند کجا می‌توان سنگ را شکافت و کدام بخش معدن را باید دست‌نخورده گذاشت.|در فصل دوم، صدایی از ژرفای کوه نگرانی او را بیشتر می‌کند. وقتی شاه همچنان در پی طلاست، دیسا و دورین در برابر معدن‌کاران می‌ایستند.|دیسا در کتاب چه نقشی دارد؟|این شخصیت و زندگی مشترکش با شاهزاده را نویسندگان حلقه‌های قدرت برای سریال ساخته‌اند.
38|ن سریال|وارث تخت نومه‌نور|تاجی که به او نرسید|پس از مرگ تار پالانتیر، قانون جانشینی تاج را به دخترش میریل می‌رساند. فارازون، پسرعمویش، او را به ازدواج واداشت و خود شاه شد.|وقتی آب جزیره را فراگرفت، میریل کوشید از کوه مقدس منل‌تارما بالا برود. موج پیش از رسیدن به قله او را با خود برد.|چرا در سریال فرمان می‌دهد؟|سریال او را پیش از مرگ پدر در مقام نایب‌السلطنه نشان می‌دهد. لشکرکشی او به جنوب بخشی از همین اقتباس است.
40|سریال|فرماندهٔ اورک‌ها در سریال|خانه‌ای دور از خورشید|اورک‌ها آدار را پدر صدا می‌زنند. به فرمان او در سرزمین‌های جنوبی خندق کندند تا آب از راه تونل‌ها به دل کوه آتش برسد.|پس از فوران کوه، آسمان تیره شد. آدار برای از میان بردن سائورون به ارگیون رفت، اما سائورون توانست همان اورک‌هایی را که آدار فرزندانش می‌خواند با خود همراه کند.|آیا آدار همان سائورون است؟|در سریال دو شخصیت جدا هستند. آدار از شورش خود علیه سائورون حرف می‌زند و هویت هالبراند را دیر می‌فهمد.
41|سریال|مسافر هارفوت|مهمانی کنار دهانهٔ آتش|نوری نزدیک محل افتادن شهاب مردی سرگردان پیدا کرد. برخلاف رسم هارفوت‌ها که از بیگانگان دوری می‌کردند، برایش غذا برد و با کمک پاپی پنهانش کرد.|پس از نجات کاروان، نوری از خانواده‌اش خداحافظی کرد تا با غریبه به شرق برود. در رون با خویشاوندان یکجانشین هارفوت‌ها آشنا شد.|آیا این نوری همراه بیلبو بود؟|نوری برندی‌فوت هارفوتی در سریال است. نوریِ هابیت دورفی از گروه تورین است که هزاران سال بعد سفر می‌کند.
42|سریال|دیده‌بان الف در سریال|آخرین روزهای نگهبانی|آروندیر باید پاسگاه را ترک می‌کرد، اما خبر بیماری دام‌ها او و برونوین را به روستایی ویران کشاند. در تونل‌های زیر خانه‌ها اورک‌ها او را گرفتند.|آدار او را فرستاد تا از روستاییان تسلیم بخواهد. آروندیر به جای آن، به برونوین در آماده کردن دفاع از روستا کمک کرد.|چرا تئو برایش مهم است؟|تئو پسر برونوین است. پیوند آروندیر با این خانواده دلیل ماندنش در میان مردم جنوب را روشن می‌کند.
96|فیلمک|فرماندهٔ نگهبانان در فیلم|فراتر از مرز جنگل|تائوریل پس از دستگیری دورف‌ها در سیاهچال با کیلی حرف زد. هنگام فرار گروه از راه رودخانه، تیری زهرآلود به پای کیلی خورد.|تائوریل برخلاف فرمان شاه از قلمرو جنگلی بیرون رفت. در شهر دریاچه زخم کیلی را درمان کرد و بعدها نزدیک کوه تنها در برابر بولگ جنگید.|این رابطه را کجا می‌خوانیم؟|داستان دلبستگی کیلی و تائوریل ویژهٔ فیلم‌های هابیت است. در رمان، تائوریل حضور ندارد.
104|و فئا|بافندهٔ والار|بر دیوار تالارهای ماندوس|وایره آنچه را در زمان روی می‌دهد می‌بافد. با گذر سال‌ها تالارهای ماندوس گسترده‌تر می‌شوند و بافته‌های او دیوارهای بیشتری را می‌پوشانند.|در یکی از روایت‌های متأخر، میریل، مادر فئانور، پس از بازگشت به تن خود به خانهٔ وایره می‌رود تا سرگذشت خاندانش را ببافد.|آیا وایره سرنوشت را تعیین می‌کند؟|موضوع کارش رویدادهایی است که رخ داده‌اند. در والاکوئنتا داوری بر عهدهٔ همسرش نامو است.
105|و س۳|فرمانروای رؤیاها|باغ‌های غرب|ایرمو در لورین، میان چشمه‌ها و درختان آمان، با استه زندگی می‌کند. والار و مایار برای آسودن از کارهایشان به این باغ‌ها می‌آیند.|اولورین، همان مایایی که بعدها به نام گندالف شناخته شد، در لورین می‌زیست. پیوندش با رؤیا و الهام از همین بخش زندگی او پیداست.|لورین همان جنگل گالادریل است؟|باغ ایرمو در آمان است. جنگل لوتلورین در سرزمین میانه نامش را به یاد باغ غرب گرفته است.
106|و س۶|بانوی درمان|آرامش در جزیره|استه در باغ‌های لورین زندگی می‌کند و روزها در جزیره‌ای در میان دریاچهٔ لوره‌لین می‌آرامد. خستگان در قلمرو او توانشان را بازمی‌یابند.|میریل پس از زادن فئانور برای بازیافتن نیرو به همین باغ‌ها رفت. خدمتگزاران استه از تنش نگهداری کردند، اما روحش رهسپار ماندوس شد.|آیا درمان می‌توانست میریل را برگرداند؟|برای بازگشت، خود میریل هم باید به زندگی دوباره رضایت می‌داد. استه نمی‌توانست به جای او تصمیم بگیرد.
108|و س۱ س۳|پهلوان والار|ورود به نبرد|وقتی والار در نخستین جنگ با ملکور گرفتار شدند، تولکاس صدای نبرد را شنید و برای یاری‌شان به آردا آمد. ملکور با شنیدن خنده‌اش گریخت.|پس از بیداری الف‌ها، والار به اوتومنو حمله کردند. این بار تولکاس با ملکور گلاویز شد و او را به خاک انداخت تا با زنجیر آئوله ببندندش.|چرا ملکور از او کینه داشت؟|آمدن تولکاس برتری ملکور را در نخستین جنگ از میان برد. توصیف خندهٔ پهلوان هنگام نبرد به همین رویارویی برمی‌گردد.
126|س۶ س۷ س۹|نخستین شاه نولدور|دو شاخه از یک خاندان|فینوه مردمش را تا آمان هدایت کرد. از میریل پسری به نام فئانور داشت و پس از کناره‌گیری میریل از زندگی، با ایندیس ازدواج کرد. فینگولفین و فینارفین فرزندان این پیوند بودند.|وقتی فئانور را تبعید کردند، پدرش نیز در فورمنوس ماند. ملکور به دژ آمد، فینوه را کشت و سیلماریل‌ها را برد.|چرا مرگ او به کوچ انجامید؟|فئانور پدر و گوهرهایش را هم‌زمان از دست داد. او نولدور را به تعقیب قاتل پدرش فراخواند و بر سر بازپس‌گیری گوهرها سوگند خورد.
127|س۶ فئا|مادر فئانور|پس از تولد پسر|میریل در سوزن‌دوزی چنان مهارتی داشت که به دوزنده مشهور شد. پس از تولد فئانور به فینوه گفت نیرویی را که می‌توانست به چند فرزند بدهد در همین یک پسر نهاده است.|در باغ‌های لورین از تنش جدا شد و برای مدتی از بازگشت سر باز زد. فینوه که می‌خواست باز فرزندی داشته باشد از والار خواست دربارهٔ ازدواج دوباره حکم بدهند.|آیا برای همیشه در ماندوس ماند؟|در روایتی متأخر فینوه در ماندوس می‌ماند تا راه بازگشت میریل باز شود. میریل سپس به بافندگان وایره می‌پیوندد.
128|س۶ خاندان|مادر فینگولفین و فینارفین|ازدواج دوم فینوه|ایندیس از وانیار بود و از دیرباز فینوه را دوست داشت. وقتی میریل تصمیم گرفت بازنگردد، فینوه توانست با ایندیس ازدواج کند.|فئانور بیشتر اوقاتش را دور از خانوادهٔ تازهٔ پدر می‌گذراند. اختلاف او با پسران ایندیس بعدها به کشمکش بر سر رهبری نولدور رسید.|گالادریل چه نسبتی با او داشت؟|فینارفین، پدر گالادریل، پسر ایندیس بود. گالادریل از همین شاخه به وانیار نسب می‌برد.
129|س۹ س۲۴|شاه نولدور در آمان|بازگشت از راه شمال|فینارفین با ائاروِن، دختر شاه الف‌های دریانورد، ازدواج کرده بود. هنگام کوچ نولدور به دنبال برادرانش رفت، اما خبر کشتار خویشان همسرش در بندر برای او سنگین بود.|پس از شنیدن هشدار ماندوس بازگشت و فرمانروای نولدورِ مانده در آمان شد. در جنگ خشم با سپاه غرب به نبرد مورگوت آمد.|فرزندانش هم بازگشتند؟|فینرود و گالادریل با دیگر کوچندگان راه شمال را ادامه دادند و در سرزمین میانه ماندند.
131|س۶ شیبولت|پیکرتراش نولدور|هفت پسر، هفت انتخاب|نردانل در خانهٔ پدرش ماهتان با کار سنگ و فلز آشنا شد. فئانور در جوانی به اندرزهایش گوش می‌داد و آن دو صاحب هفت پسر شدند.|با شدت گرفتن دشمنی فئانور با والار، راهشان از هم جدا شد. نردانل در آمان ماند و هر هفت پسر در پی پدر رفتند.|آیا او هم سوگند خورد؟|سوگند را فئانور و پسرانش در تیریون خوردند. نردانل در شمار سوگندخوردگان نبود.
133|س۲۴|خنیاگر خاندان فئانور|دو کودک در دهانهٔ سیریون|ماگلور در حمله به پناهگاه سیریون در جست‌وجوی سیلماریل بود. پس از نبرد، الروند و الروس به دست او افتادند. از دو برادر نگهداری کرد و به آن‌ها دل بست.|پس از شکست مورگوت می‌خواست از ادعای گوهرها بگذرد، اما مایدروس به سوگندشان استناد کرد. دو برادر گوهرها را ربودند و دستشان از تماس با آن‌ها سوخت.|آخرین بار کجا دیده شد؟|ماگلور گوهرش را به دریا انداخت. روایت سیلماریلیون او را آوازخوان و سرگردان در ساحل رها می‌کند.
134|س۱۹ س۲۲|شکارچی نولدور|اسارت لوتین|کلگورم و برادرش کوروفین در نارگوتروند پناه گرفته بودند. هنگام شکار، هوان لوتین را پیدا کرد. کلگورم او را به شهر برد و می‌خواست با این ازدواج به قدرت برسد.|هوان به فرار لوتین کمک کرد. پس از آشکار شدن رفتار برادران، مردم آن دو را راندند. کلگورم در حمله به دوریات به دست دیور کشته شد.|چرا هوان از او جدا شد؟|وقتی کلگورم به برن حمله کرد، هوان میان آن دو ایستاد. پس از آن سگ شکاری همراه لوتین ماند.
135|س۱۷ س۲۲|فرمانروای تارگلیون|پیشنهاد پناهگاه|کارانتیر در شرق بلریاند بر سر راه دادوستد دورف‌ها فرمان می‌راند. وقتی اورک‌ها مردم هالت را در محاصره گرفتند، با نیروی کمکی از راه رسید.|از دلاوری این گروه شگفت‌زده شد و پیشنهاد کرد در سرزمین او بمانند. هالت استقلال مردمش را ترجیح داد و به غرب رفت. کارانتیر بعدها در حمله به دوریات کشته شد.|چرا هالت راه سخت‌تر را برگزید؟|پیشنهاد کارانتیر به معنای پذیرفتن فرمانروایی او بود. هالت می‌خواست مردمش زیر فرمان سالار خود زندگی کنند.
136|س۱۹ س۲۲|پدر کله‌بریمبور|نزاع در نارگوتروند|کوروفین همراه کلگورم مردم نارگوتروند را از یاری به برن ترساند. فینرود برای وفای به عهدش با گروه کوچکی شهر را ترک کرد.|پس از فرار لوتین، برادران از شهر رانده شدند. کوروفین در درگیری با برن خنجرش را از دست داد. بعدها در دومین خویشاوندکشی در دوریات جان باخت.|خنجر چه شد؟|برن از همان تیغه، آنگریست، برای جدا کردن سیلماریل از تاج آهنین مورگوت استفاده کرد.
142|س۱۶|بانوی سفید نولدور|راهی بیرون از گوندولین|آردل که دلتنگ دشت‌های باز بود از برادرش تورگون اجازهٔ سفر گرفت. در نان الموت راه را گم کرد و به خانهٔ ائول رسید. پسرشان مائگلین در همان جنگل بزرگ شد.|آردل به همراه پسرش به گوندولین بازگشت. ائول تعقیبشان کرد و در تالار شاه نیزه‌ای به سوی مائگلین پرتاب کرد. آردل پیش پرید و زخم برداشت.|چرا زخمش مرگبار شد؟|نوک نیزه زهرآلود بود. آردل همان شب درگذشت و تورگون روز بعد حکم مرگ ائول را اجرا کرد.
145|س۲۳ س۲۴|دختر تورگون|راهی زیر دیوار|ایدریل به تور، پیام‌آور انسانی اولمو، دل بست. پسرشان ائارندیل هنوز کودک بود که ایدریل با نگرانی از آیندهٔ شهر دستور داد پنهانی گذرگاهی حفر کنند.|در شب سقوط گوندولین، تور ایدریل و پسرش را از دست مائگلین نجات داد. خانواده همراه بازماندگان از گذرگاه بیرون رفتند و سرانجام به ساحل رسیدند.|چرا به دروازهٔ اصلی نرفتند؟|دشمن راه‌های شناخته‌شده را زیر نظر داشت. حتی مائگلین که جای شهر را فاش کرده بود از مسیر پنهانی ایدریل خبر نداشت.
147|س۱۸ فئا|نگهبان دورتونیون|دو عمر نابرابر|آیگنور در بلندی‌های شمالی بلریاند با برادرش آنگرود از مرز دفاع می‌کرد. در همان سرزمین با آندرت، زنی از خاندان بئور، آشنا شد و به او دل بست.|این دو هرگز ازدواج نکردند. در نبرد شعلهٔ ناگهانی آتش از شمال به دورتونیون رسید و هر دو برادر در دفاع از آن جان باختند.|از عشق آن دو چه می‌دانیم؟|آندرت سال‌ها بعد با فینرود، برادر آیگنور، از رنج پیری و جدایی گفت. دیدگاه آیگنور را از زبان فینرود می‌شنویم.
148|س۱۹ س۲۱|شاه نارگوتروند|از جزیره تا غارها|اورودرت پس از سقوط برج جزیرهٔ سیریون به نارگوتروند پناه برد. فینرود پیش از همراهی با برن، تاج و ادارهٔ شهر را به او سپرد.|در زمان او تورین پیشنهاد کرد سپاه آشکارا بجنگد. پل بزرگی بر رود ناروگ ساختند و اورودرت هشدار فرستادگان اولمو را جدی نگرفت.|پل چه نقشی در سقوط شهر داشت؟|پس از کشته شدن شاه در تومهالاد، گلائورونگ از پل گذشت و مستقیم به دروازه‌های دژ رسید.
149|س۲۱ فرز|دختر اورودرت|در انتظار نجات|فیندویلاس در نارگوتروند چشم به راه گویندور بود. او سال‌ها بعد از اسارت بازگشت و تورین را همراه آورد. فیندویلاس رفته‌رفته به مهمان تازه دل بست.|در سقوط شهر اورک‌ها او را بردند. تورین صدایش را شنید، اما اژدها فریبش داد تا نخست در پی مادر و خواهرش برود.|چرا تورین به موقع نرسید؟|وقتی رد اسیران را گرفت، مردم بره‌تیل پیش‌تر به کاروان حمله کرده بودند. اورک‌ها فیندویلاس را پیش از رهایی کشتند.
150|س۱۶ س۲۳|آهنگر گوندولین|از معدن تا دربار|مائگلین از پدرش ائول کار با فلز را آموخت. پس از مرگ پدر و مادر در گوندولین ماند و با یافتن رگه‌های فلز در کوهستان به جایگاهی مهم رسید.|هنگام جست‌وجوی کانی‌ها از مرز امن شهر گذشت و اسیر شد. مورگوت وعدهٔ فرمانروایی شهر و ازدواج با ایدریل را به او داد. مائگلین جای گوندولین را فاش کرد.|سرانجامش چه شد؟|هنگام حمله برای گرفتن ایدریل و پسرش رفت. تور با او گلاویز شد و او را از فراز دیوار به زیر انداخت.
154|س۲۲|وارث دوریات|گوهر در منگروت|دیور، پسر برن و لوتین، پس از مرگ تینگول با همسرش نیملوت به منگروت آمد تا پادشاهی ویران‌شده را دوباره آباد کند. اندکی بعد گردنبند مادرش به دست او رسید.|سیلماریل روی گردنبند پسران فئانور را به تکاپو انداخت. وقتی دیور به درخواستشان پاسخی نداد، در زمستان به دوریات حمله کردند. دیور و نیملوت هر دو کشته شدند.|گوهر به دست مهاجمان افتاد؟|بازماندگان دختر خردسال دیور، الوینگ، را همراه گوهر به دهانهٔ سیریون بردند.
159|س۱۶|آهنگر نان الموت|فلزی به رنگ شب|ائول در سایهٔ جنگل زندگی می‌کرد و با دورف‌های کوهستان آبی دادوستد داشت. او از شهاب‌سنگ دو شمشیر ساخت و یکی را به تینگول داد.|وقتی آردل و مائگلین جنگل را ترک کردند، ردشان را تا گوندولین گرفت. تورگون به او اجازهٔ خروج نداد و تلاش ائول برای کشتن پسرش به مرگ آردل انجامید.|شمشیر هدیه‌شده کجا رفت؟|بله‌گ آنگلاخل را از جنگ‌افزارخانهٔ تینگول برداشت. بعدها همان تیغه را برای تورین دوباره ساختند و گورتانگ نامیدند.
160|س۲۱ فرز|کماندار دوریات|رد پای دوست|بله‌گ، نگهبان مرزهای دوریات، پس از فرار تورین در پی او رفت و سرانجام در میان گروهی از یاغیان پیدایش کرد. مدتی کنار او در آمون رود جنگید.|پس از یورش اورک‌ها، بله‌گ با کمک گویندور به اردوگاه دشمن رسید و تورین را که در بند بود بیرون آورد. هنگام بریدن بندها تیغه پای اسیر را خراشید.|چرا تورین دوستش را کشت؟|در تاریکی گمان کرد یکی از شکنجه‌گران بازگشته است. شمشیر را گرفت و ضربه زد. تنها در روشنایی برق آسمان چهرهٔ بله‌گ را شناخت.
161|س۱۹ س۲۱ س۲۲|نگهبان دوریات|از شکار تا جست‌وجو|مابلونگ در شکار گرگ بزرگ همراه تینگول بود. پس از مرگ گرگ، دست برن را که هنوز سیلماریل در آن بود از شکم جانور بیرون کشید.|سال‌ها بعد مأمور همراهی مورون و نیه‌نور شد. مهی که اژدها بر رود افکند گروه را پراکنده کرد. مابلونگ پس از جست‌وجویی طولانی به تورین رسید.|او چه خبری برای تورین داشت؟|شرح گم شدن نیه‌نور به تورین فهماند بانویی که او نینیل می‌نامید همان خواهر گمشده‌اش بوده است.
162|س۱۹|خنیاگر دوریات|آوازی در جنگل|دائرون برای رقص لوتین موسیقی می‌نواخت و به او دل بسته بود. وقتی برن را در کنار لوتین دید، خبر دیدارهایشان را به تینگول رساند.|لوتین پس از رفتن برن خواست به یاری او برود. دائرون این تصمیم را هم آشکار کرد. پس از فرار لوتین، خود در پی او رفت و هرگز به دوریات برنگشت.|از دائرون چه به جا ماند؟|الف‌ها ابداع خط رون‌های کیرت را به او نسبت می‌دادند. دورف‌ها این خط را به کار گرفتند و گسترش دادند.
165|پا پب|همسر الروند|سفر از میان کوه‌ها|کلبریان، دختر گالادریل و کله‌بورن، در ریوندل با الروند زندگی می‌کرد. در راه دیدار خانواده‌اش در لورین، اورک‌ها در گذرگاه کوهستان مه‌آلود به او حمله کردند.|پسرانش الادان و الروهیر او را آزاد کردند و الروند زخم زهرآلودش را درمان کرد. با این همه شادمانی زندگی در سرزمین میانه به او بازنگشت.|آیا همان سال رفت؟|حمله در سال ۲۵۰۹ دوران سوم رخ داد. یک سال بعد کلبریان از دریا گذشت و به غرب رفت.
167|س۲۳ ت|سالار خاندان چشمه|از دروازه تا میدان|اکتلیون در آخرین دروازهٔ گوندولین با تور روبه‌رو شد. وقتی نشان‌های تورگون را بر جنگ‌افزار مسافر دید او را به شهر پذیرفت.|در حملهٔ سپاه مورگوت، اکتلیون در میدان شاه با گوتموگ، فرماندهٔ بالروگ‌ها، جنگید. هیچ‌یک از این دو زنده از میدان بیرون نرفت.|گوتموگ همان فرماندهٔ پلنور است؟|این بالروگ در دوران اول کشته شد. هزاران سال بعد نام گوتموگ برای فرمانده‌ای دیگر در سپاه موردور به کار می‌رود.
171|ت س۲۳|راهنمای تور|تنها بازماندهٔ کشتی|تورگون کشتی‌هایی به جست‌وجوی راه غرب فرستاد. کشتی وورونوه پس از سال‌ها سرگردانی نزدیک ساحل شکست. اولمو او را از موج‌ها بیرون آورد.|وورونوه در وینیامار با تور روبه‌رو شد. آن دو در سرمای سخت از سرزمین‌های دشمن گذشتند تا به ورودی پنهانی گوندولین رسیدند.|چرا جای شهر را به انسانی نشان داد؟|تور نشان‌های شاه را به همراه داشت و از پیام اولمو خبر می‌داد. وورونوه پذیرفت که نجات خودش هم با این مأموریت پیوند دارد.
173|س۲۰ س۲۱|شاهزادهٔ نارگوتروند|از اسارت تا خانه|سپاه مورگوت برادر گویندور را پیش چشمش کشت. او پیش از فرمان حمله به سوی آنگباند تاخت و اسیر شد. سال‌ها بعد از کارگاه‌های دشمن گریخت.|پس از مرگ بله‌گ، گویندور تورین را با خود به نارگوتروند برد. آنجا با پیشنهاد تورین برای جنگ آشکار مخالفت کرد، اما شاه نظر تورین را پذیرفت.|آخرین خواسته‌اش چه بود؟|در تومهالاد زخمی شد. از تورین خواست به جای نجات او برای نجات فیندویلاس به شهر بازگردد.
175|س۱۷|رهبر نخستین خاندان اداین|مهمانی کنار آتش|بالان و مردمش پس از گذشتن از کوهستان آبی در شرق بلریاند اردو زدند. صبح با صدای چنگ فینرود بیدار شدند و برای نخستین بار با یکی از نولدور آشنا شدند.|بالان رهبری مردم را به پسرش سپرد و در خدمت فینرود ماند. وقتی در پیری جان سپرد، الف‌ها برای نخستین بار از نزدیک با مرگ طبیعی یک انسان روبه‌رو شدند.|چرا او را بئور نامیدند؟|بئور در زبان مردمش به معنی خدمتگزار بود. این نام را پس از آن گرفت که به خواست خود همراه فینرود رفت.
176|س۱۸ س۱۹|سالار دورتونیون|حلقه‌ای در میدان جنگ|باراهیر در نبرد شعلهٔ ناگهانی فینرود را از محاصره بیرون آورد. شاه الف‌ها حلقه‌اش را به نشانهٔ پیمان یاری به او و خاندانش داد.|باراهیر با گروهی کوچک در دورتونیون ماند. پس از لو رفتن مخفیگاه، اورک‌ها همهٔ اردو را کشتند. برن که برای دیده‌بانی رفته بود زنده ماند.|حلقه چطور به برن رسید؟|برن دستهٔ اورک‌ها را تعقیب کرد و دست پدر و حلقه را پس گرفت. بعدها در حضور فینرود همان نشان را برای یادآوری پیمان به کار برد.
177|س۱۸|رهبر کوچ از دورتونیون|راهی به جنوب|پس از شکستن محاصرهٔ آنگباند، نیروهای مورگوت به سرزمین خاندان بئور رسیدند. املدیر دوست داشت کنار همسرش باراهیر بجنگد، اما کودکان و زنان به راهنما نیاز داشتند.|زنان را مسلح کرد و گروه را از راه‌های کوهستانی به جنگل بره‌تیل رساند. برخی همان‌جا ماندند و برخی به دورلومین رفتند.|آیا دوباره خانواده‌اش را دید؟|روایت کوچ می‌گوید آن زنان دیگر مردانی را که در شمال ماندند ندیدند. از سرانجام شخصی املدیر پس از سفر جزئیات بیشتری نداریم.
181|س۲۱ س۲۲ فرز|مادر تورین و نیه‌نور|دو سفر به دنبال فرزندان|پس از اسارت هورین، مورون پسرش تورین را برای در امان ماندن به دوریات فرستاد. سال‌ها بعد با دخترش نیه‌نور همان راه را پیمود، اما تورین پیش‌تر رفته بود.|خبر سقوط نارگوتروند او را دوباره به راه انداخت. نزدیک ویرانه‌های شهر در مه از دخترش جدا شد و سرانجام به سنگ یادبود دو فرزند رسید.|هورین را دوباره دید؟|هورین پس از آزادی کنار همان سنگ او را یافت. مورون در پایان روز در آغوش همسرش جان داد.
182|س۲۱ فرز|دختر هورین|نامی پس از فراموشی|نیه‌نور پس از رفتن تورین از خانه به دنیا آمد. در جست‌وجوی برادر در برابر نگاه گلائورونگ ایستاد و حافظه‌اش را از دست داد.|تورین او را در جنگل یافت و نینیل نامید. بی‌آنکه بدانند خواهر و برادرند با هم ازدواج کردند. اژدهای زخمی پیش از مرگ هویت آن دو را فاش کرد.|چرا تورین چهره‌اش را نشناخت؟|او پیش از تولد خواهرش به دوریات رفته بود. تا آن روز حتی یک بار هم نیه‌نور را ندیده بود.
184|س۱۸ س۲۰|پدر تور|مهمان شهر پنهان|هور و هورین در نوجوانی راهشان را در نبرد گم کردند. عقاب‌ها آن دو را به گوندولین بردند و برادران پیش از بازگشت سوگند خوردند جای شهر را فاش نکنند.|در نبرد اشک‌های بی‌شمار، هور با افراد خاندان هادر راه را بست تا تورگون بتواند عقب بنشیند. تیری زهرآلود به چشمش خورد و کشته شد.|فرزندش تورگون را دید؟|تور پس از مرگ پدر به دنیا آمد. سال‌ها بعد پیام اولمو را برای تورگون برد و با دخترش ایدریل ازدواج کرد.
190|س۱۷|سالار هالادین|پس از محاصره|در حملهٔ اورک‌ها به مردم پراکندهٔ تارگلیون، پدر و برادر هالت کشته شدند. هالت دفاع از پناهگاه را ادامه داد تا نیروی کمکی کارانتیر رسید.|مردمش او را به سالاری برگزیدند. از راه خطرناک میان کوه و قلمرو دوریات به غرب رفت و سرانجام گروهی از مردمش در جنگل بره‌تیل جای گرفتند.|به چه شرطی در جنگل ماندند؟|فینرود میانجی شد و تینگول پذیرفت مردم هالت آنجا بمانند و گذرگاه‌های جنگل را در برابر اورک‌ها نگه دارند.
195|س۲۱ فرز|درمانگر بره‌تیل|شاهد کنار آبشار|براندیر پس از مرگ پدرش سالار مردم جنگل شد. از نینیل پرستاری کرد و به او دل بست، اما نینیل تورین را برگزید. با افزایش حمله‌ها فرمان جنگ هم به تورین رسید.|وقتی نینیل برای یافتن تورین بیرون رفت، براندیر در پی او رفت. سخنان اژدهای در حال مرگ و افتادن نینیل در آب را دید و خبر را به مردم رساند.|چرا تورین به او حمله کرد؟|تورین از دلبستگی براندیر خبر داشت و گمان کرد از حسادت دروغ می‌گوید. پس از کشتن او با شنیدن روایت مابلونگ به اشتباه خود پی برد.
208|آ ملوان|دریانورد نومه‌نور|نامه‌ای برای پدر|آلداریون در سفرهای طولانی به سرزمین میانه با گیل‌گالاد دوست شد و در وینیالونده بندر ساخت. هر بازگشتش به نومه‌نور کوتاه‌تر از آن بود که ارندیس انتظار داشت.|نامهٔ گیل‌گالاد پدرش را از خطری در شرق آگاه کرد. منلدور دریافت سفرهای پسرش برای دفاع از ساحل هم اهمیت دارند و زودتر از موعد تاج را به او سپرد.|چرا قانون جانشینی را تغییر داد؟|تنها فرزندش دختر بود. با قانون تازه آنکالیمه می‌توانست پس از پدر به تخت بنشیند.
209|آ|مادر نخستین ملکهٔ فرمانروا|انتظار در خشکی|ارندیس هنگام بازگشت ناوگان با آلداریون آشنا شد. الماسی را که از او گرفت بر پیشانی می‌بست. با گذشت سال‌ها دوری‌های دریانورد بیشتر شد و نامزدی‌شان به درازا کشید.|پس از ازدواج و تولد آنکالیمه، آلداریون باز هم دیرتر از وعده برگشت. ارندیس دخترش را به ناحیهٔ روستایی امریه برد و دور از دربار بزرگ کرد.|چرا زمان برایشان یکسان نمی‌گذشت؟|عمر خاندان شاهی از تبار ارندیس بلندتر بود. سال‌هایی که برای آلداریون تنها یک سفر به شمار می‌رفت، بخش بزرگی از جوانی ارندیس را می‌گرفت.
210|آ ش|نخستین ملکهٔ فرمانروای نومه‌نور|کودکی دور از دربار|آنکالیمه کودکی‌اش را در خانهٔ مادر میان تپه‌ها گذراند. پس از تغییر قانون جانشینی، پدرش او را وارث خود خواند و خواستگاران بسیاری به سراغش آمدند.|هالاکار در لباس شبان به او نزدیک شد و سرانجام با او ازدواج کرد. آنکالیمه پس از رسیدن به تخت سیاست دریایی پدر را دنبال نکرد و از یاری بیشتر به گیل‌گالاد دست کشید.|چه کسی پس از او به تخت رسید؟|پسرش آناریون جانشین او شد. او را با آناریون، پسر الندیل در پایان دوران دوم، نباید اشتباه گرفت.
228|ن ش|پدر تار میریل|چشم به راه غرب|تار پالانتیر در روزگاری شاه شد که فرمانروایان نومه‌نور از الف‌ها دور شده بودند. دوباره نامی به زبان کوئنیا برگزید و احترام به درخت سفید و آیین کوه مقدس را زنده کرد.|برادرش گیمیل‌خاد رهبری مخالفان را در دست گرفت. پس از مرگ شاه، پسر گیمیل‌خاد با تصاحب تاج مانع فرمانروایی میریل شد.|پیشگویی او دربارهٔ درخت چه بود؟|گفته بود با از میان رفتن درخت سفید، تبار شاهان نیز پایان خواهد یافت. سال‌ها بعد ایسیلدور پیش از قطع درخت میوه‌ای از آن نجات داد.
230|ن|سالار آندونیه|سفری بی‌خبر|آماندیل زمانی دوست فارازون بود. با بالا گرفتن نفوذ سائورون در دربار، به رومنا رفت و وفاداران را گرد آورد. پسرش الندیل و نوه‌هایش نیز آنجا بودند.|وقتی شاه برای حمله به غرب آماده شد، آماندیل به الندیل گفت کشتی‌ها را آماده کند. خودش با سه همراه راه دریا را در پیش گرفت تا از والار یاری بخواهد.|آیا به آمان رسید؟|هیچ خبری از سفر نرسید. نجات کشتی‌های الندیل را نمی‌توان با اطمینان نتیجهٔ شفاعت آماندیل دانست.
232|ح پا|بنیان‌گذار گوندور|نگهبان غرب آندوین|آناریون با برادرش ایسیلدور از نابودی نومه‌نور گریخت. در جنوب، از میناس آنور بر کرانهٔ غربی فرمان می‌راند و تخت دو برادر در اوزگیلیات بود.|با سقوط میناس ایتیل، ایسیلدور برای آوردن کمک به شمال رفت و آناریون راه رودخانه را نگه داشت. در محاصرهٔ باراد دور سنگی از برج او را کشت.|چه کسی حکومت گوندور را ادامه داد؟|پس از جنگ، ایسیلدور ادارهٔ قلمرو جنوب را به منلدیل، پسر آناریون، سپرد و عازم شمال شد.
233|پا ی۲.۴|نیای ریش‌بلندها|تصویر تاج در آب|دورین در کوه گونداباد بیدار شد و تنها به جنوب رفت. در درهٔ آزانولبیزار بر آب دریاچه خم شد و ستارگان را چون تاجی بالای سرش دید.|در غارهای مشرف به همان دره خانه‌ای ساخت که بعدها بزرگ‌ترین شهر دورف‌ها در کوهستان مه‌آلود شد. گیملی در سفر یاران از شکوه آن روزگار آواز می‌خواند.|چرا او را بی‌مرگ می‌نامیدند؟|دورین عمر بسیار درازی داشت. دورف‌ها بعدها در برخی شاهانشان چنان شباهتی به او دیدند که آنان را بازگشت نیای خویش خواندند.
236|پا پب|شاه موریا در سال ۱۹۸۰ دوران سوم|بهای میتریل|معدن‌کاران خازاددوم در پی رگه‌های میتریل هرچه ژرف‌تر به زیر کوه رفتند. در روزگار دورین ششم موجودی که از پایان دوران اول در آنجا پنهان بود بیدار شد.|بالروگ نخست شاه و یک سال بعد پسرش ناین را کشت. بازماندگان شهر را ترک کردند و تراین نخست راه کوه تنها را در پیش گرفت.|نام بلای دورین به کدام دورین اشاره دارد؟|به دورین ششم. از کشته شدن او تا رویارویی گندالف با بالروگ بیش از هزار سال فاصله بود.
245|پا|پدربزرگ تورین سپربلوط|بازگشت به دروازهٔ شرقی|ترور پس از مرگ پدر در کوهستان خاکستری مردمش را به اره‌بور برد. شهر رونق گرفت تا اینکه اسماگ آمد و او با پسرش از دری پنهان گریخت.|پس از سال‌ها آوارگی حلقه‌اش را به تراین داد و تنها با نار به موریا رفت. آزوگ او را درون شهر کشت و پیکرش را پیش چشم نار بیرون انداخت.|مرگ او چه پیامدی داشت؟|نار خبر را به تراین رساند. خاندان‌های دورف برای خون‌خواهی گرد آمدند و جنگی آغاز شد که تا دروازه‌های موریا پیش رفت.
248|پا ق|پدر تورین سپربلوط|دو یادگار در سیاهچال|تراین پس از جنگ با اورک‌ها در کوهستان آبی ساکن شد. سال‌ها بعد به امید رسیدن به اره‌بور سفر کرد، اما نزدیک سیاه‌بیشه ناپدید شد.|در دول گولدور آخرین حلقهٔ دورف‌ها را از او گرفتند. گندالف هنگام کاوش در دژ به زندانی برخورد که حتی نام خود را به یاد نمی‌آورد.|نقشه و کلید چگونه به تورین رسید؟|زندانی از گندالف خواست آن‌ها را به پسرش برساند. گندالف بعدها هویت تراین را دریافت و امانت را در خانهٔ بیلبو به تورین داد.
258|س۲۱ س۲۲|دورف خرداندام|پناهگاه آمون رود|یاران تورین میم را گرفتند و یکی از پسرانش را با تیر زخمی کردند. میم برای آزادی خود راه خانه‌اش را نشان داد و هنگام بازگشت فهمید پسرش مرده است.|خانهٔ او پایگاه تورین و بله‌گ شد. اورک‌ها میم را به دام انداختند و از راه مخفی به پناهگاه رسیدند. سال‌ها بعد هورین او را در خرابه‌های نارگوتروند پیدا کرد.|چرا هورین او را کشت؟|هورین میم را به سبب خیانت به تورین مقصر می‌دانست. در آن هنگام میم خود را صاحب گنج بی‌نگهبان شهر می‌خواند.
263|ه۱ ه۱۸ پا|خواهرزادهٔ بزرگ‌تر تورین|دیده‌بانی گروه|فیلی و کیلی جوان‌ترین اعضای گروه تورین بودند. در راه کوهستان مه‌آلود آن دو را برای یافتن جان‌پناه فرستادند. غاری که یافتند به قلمرو گابلین‌ها راه داشت.|نزدیک کوه تنها باز هم برای شناسایی جلو رفتند. وقتی تورین در نبرد پنج سپاه زخمی شد، دو برادر تا آخر در کنارش ماندند و هر دو کشته شدند.|چرا فیلی به تاج نزدیک بود؟|او پسر بزرگ دیس، خواهر تورین، بود. تورین فرزندی نداشت و هر دو خواهرزاده‌اش در همان نبرد جان باختند.
264|ه۱۸ پا فیلمک|برادر کوچک‌تر فیلی|از شایر تا پای کوه|کیلی با فیلی به خانهٔ بیلبو رسید و در سفر معمولاً همراه برادرش پیشاپیش دیگران راه می‌رفت. آن دو در جست‌وجوی مسیر و جای خواب سهم داشتند.|در رمان هر دو برادر در دفاع از تورین جان می‌دهند. فیلم برای کیلی ماجرای زخم تیر، ماندن در شهر دریاچه و دیدار دوباره با تائوریل را افزوده است.|آیا نامی از تائوریل در هابیت آمده است؟|در متن رمان رابطه‌ای میان آن دو وجود ندارد. صحنه‌های درمان کیلی و واپسین دیدارشان را در اقتباس سینمایی می‌بینیم.
269|ه۱ ی۲.۵ پا|یکی از نویسندگان کتاب مزربول|از سفری پیروز تا محاصره|اوری در سفر بیلبو به اره‌بور شرکت کرد. سال‌ها بعد وقتی بالین خواست موریا را دوباره آباد کند، اوری و اوین در گروه او بودند.|مهاجران وقایع را در دفتری نوشتند. آخرین برگ‌ها از بسته شدن راه خروج و نزدیک شدن صدای طبل خبر می‌دهند. یاران حلقه دفتر را کنار آرامگاه بالین یافتند.|از کجا می‌دانیم اوری می‌نوشت؟|گیملی خط او را در دفتر شناخت. اوری بر خلاف بسیاری از همراهانش از حروف الفی استفاده می‌کرد.
272|ه۸ ه۱۶|همراه تورین|خوابی به درازای جنگل|بومبور هنگام گذشتن از رود افسون‌شدهٔ سیاه‌بیشه در آب افتاد. به خواب عمیقی رفت و دورف‌ها ناچار شدند او را در مسیر تنگ جنگل حمل کنند.|وقتی بیدار شد از ضیافتی در خواب حرف می‌زد و سفر را به یاد نداشت. بعدتر در اره‌بور، بیلبو پذیرفت سهمی از نگهبانی شبانه‌اش را بر عهده بگیرد.|بیلبو چرا داوطلب شد؟|می‌خواست بی‌سر و صدا از کوه پایین برود و آرکن‌استون را برای مذاکره به بارد و شاه الف‌ها بسپارد.
274|پا فیلمک|فرماندهٔ اورک‌های موریا|نامی بر پیشانی ترور|آزوگ ترور را در موریا کشت، نام خود را بر سر او نقش کرد و نار را زنده گذاشت تا پیامش را ببرد. پاسخ دورف‌ها گردآوردن سپاهی از خاندان‌های گوناگون بود.|در نبرد آزانولبیزار، آزوگ ناین را کشت. داین جوان، پسر ناین، او را تا دروازه تعقیب کرد و همان‌جا کشت.|پس چرا تورین را در فیلم دنبال می‌کند؟|فیلم زندگی آزوگ را تا سفر بیلبو ادامه می‌دهد. در گاه‌شمار کتاب، او سال‌ها پیش از این سفر کشته شده بود.
275|ه۱۷ ه۱۸ پا|پسر آزوگ|لشکری از شمال|پس از مرگ گابلین بزرگ، اورک‌های کوهستان نیرو گرد آوردند. بولگ آنان را از شمال به سوی کوه تنها برد، جایی که دورف‌ها با مردمان دریاچه و الف‌ها بر سر گنج اختلاف داشتند.|آمدن دشمن سه گروه را متحد کرد. نگهبانان بولگ تورین را در محاصره گرفتند تا بئورن به شکل خرس وارد میدان شد و حلقهٔ محاصره را شکست.|چه کسی بولگ را کشت؟|در رمان بئورن بولگ را از پا درآورد. مرگ پدرش آزوگ در نبردی دیگر و به دست داین رخ داده بود.
299|ی۱.۱ ب۶.۸ ب۶.۹|خریدار بگ‌اند|خانه‌ای که سرانجام خرید|لوبلیا سال‌ها انتظار داشت بگ‌اند به خانواده‌اش برسد. وقتی فرودو به بهانهٔ نقل مکان به باکلند خانه را فروخت، لوبلیا و پسرش لوتو به آنجا رفتند.|مردان بیگانه می‌خواستند در زمین خانه ساختمان بسازند. لوبلیا با چترش به مقابله برخاست و زندانی شد. پس از آزادی مردم با تشویق از او استقبال کردند.|بگ‌اند را چه کرد؟|پس از مرگ لوتو خانه را به فرودو پس داد و به نزد خویشانش رفت. دارایی‌اش را برای هابیت‌های آسیب‌دیده از آشوب گذاشت.
311|ی۱.۵ ی۱.۱۱ ب۶.۸|همدست دوستان فرودو|خانه‌ای با چراغ روشن|فردگار از نقشهٔ خروج فرودو باخبر بود. وقتی چهار دوست از راه جنگل کهن رفتند، در کریک‌هالو ماند تا همسایه‌ها گمان کنند فرودو هنوز در خانه است.|با نزدیک شدن سواران سیاه از در پشتی گریخت و همسایه‌ها را خبر کرد. بعدتر در شایر گروهی را برای مقاومت گرد آورد و به زندان افتاد.|چرا از ابتدا همراهشان نرفت؟|از جنگل کهن می‌ترسید و قرار بود اگر گندالف به خانه رسید سفر دوستان را برایش توضیح دهد.
313|ب۶.۸ ب۶.۹ پب|دختر خانوادهٔ کاتن|بازگشت سم|وقتی سم پس از سفر به موردور به شایر رسید، برای خبر گرفتن از خانواده‌اش به خانهٔ کاتن‌ها رفت. رزی از بازگشتش خوشحال شد و از او خواست دوستانش را در خطر تنها نگذارد.|پس از آزاد شدن شایر ازدواج کردند و به دعوت فرودو در بگ‌اند ماندند. الانور، نخستین فرزندشان، پیش از رفتن فرودو به غرب به دنیا آمد.|پایان کتاب کجا او را می‌بینیم؟|سم از لنگرگاه‌های خاکستری به خانه برمی‌گردد. رزی او را می‌نشاند و الانور را در آغوشش می‌گذارد.
320|ی۱.۴|کشاورز مزرعهٔ بامفورلانگ|مهمانی پس از سال‌ها|فرودو در کودکی برای چیدن قارچ به زمین مگوت دستبرد زده بود و هنوز از سگ‌هایش می‌ترسید. وقتی با سم و پی‌پین به مزرعه رسید، کشاورز آنان را به شام دعوت کرد.|مگوت گفت سواری سیاه برای خبر گرفتن از بگینز به او پیشنهاد طلا داده است. شب هابیت‌ها را با گاری تا نزدیکی گذرگاه رودخانه برد.|بسته‌ای که به فرودو داد چه بود؟|همسر مگوت برای فرودو سبدی قارچ فرستاده بود. خاطرهٔ ترسناک کودکی با همین هدیه به پایان رسید.
322|پی پا|نخستین شاه روهان|سواری به سوی جنوب|پیک کیریون با نشانهٔ درخواست یاری گوندور به ائورل رسید. شاه جوان سواران ائوتئود را گرد آورد و در امتداد آندوین به جنوب تاخت.|در دشت کلبرانت از پشت بر دشمن زد و سپاه گرفتار گوندور را رهانید. کیریون سرزمین کالناردون را به مردم او سپرد و ائورل به یاری گوندور سوگند خورد.|این پیمان کجا بسته شد؟|بر فراز آمون آنوار، کنار آرامگاه الندیل. بعدها شاهان روهان هنگام درخواست کمک گوندور به همین پیمان استناد می‌کردند.
345|د۳.۶ د۳.۱۰ ب۶.۸|مشاور تئودن|صدایی در تالار شاه|گریما در ادوراس به سود سارومان کار می‌کرد. خبرهای بد را چنان به گوش تئودن می‌رساند که شاه از یاران خود بدگمان و از عمل منصرف شود.|پس از بازگشت گندالف، شاه به او فرصت داد همراه سپاه برود. گریما به اورتانک گریخت و بعدها سارومان را تا شایر دنبال کرد. آنجا پس از تحقیرهای پی‌درپی او را کشت.|پالانتیر چطور از برج بیرون آمد؟|گریما شیء سنگینی از پنجره به سوی حاضران پرتاب کرد. پی‌پین سنگ را برداشت و گندالف آن را از او گرفت.
346|د۳.۶ د۳.۷|دربان مدوسلد|اجازهٔ ورود با عصا|هاما از آراگورن و همراهانش خواست سلاح‌ها را پیش از ورود به تالار تئودن تحویل دهند. گندالف گفت برای راه رفتن به عصا نیاز دارد و هاما با مسئولیت خود به او اجازه داد.|پس از بهبود حال شاه، هاما پیشنهاد کرد ائووین سرپرست مردم بماند. خودش با سپاه به هورنبرگ رفت و در دفاع از دروازه کشته شد.|تئودن چگونه از او یاد کرد؟|شاه بر گور هاما خاک ریخت و هنگام رویارویی با سارومان از رفتار اورک‌ها با پیکر نگهبانش گفت.
348|د۳.۷ گد|فرماندهٔ وستفولد|سوارانی که نرسیدند|ارکن‌براند پس از مرگ تئودرد دفاع از غرب روهان را سامان داد. با شکسته شدن خط گدارها، نیروهای روهان پراکنده شدند و راه رسیدن به دژ در خطر افتاد.|گندالف او و بخشی از مدافعان را پیدا کرد. سپیده‌دم پیادگان ارکن‌براند از بلندی‌ها پایین آمدند و هم‌زمان شاه از دروازه بیرون تاخت.|در فیلم چه کسی با گندالف می‌آید؟|در فیلم دو برج سواران ائومر می‌رسند. در کتاب ائومر از پیش کنار شاه در دژ می‌جنگید.
353|پا|مادر آراگورن|کودکی با نام امید|پس از کشته شدن آراتورن، گیلرائن با پسر دوساله‌اش به ریوندل رفت. الروند کودک را پرورش داد و برای پنهان ماندن تبارش او را استل، به معنای امید، خواندند.|وقتی آراگورن جوان از عشقش به آرون گفت، مادرش از دشواری این پیوند با او حرف زد. گیلرائن سال‌های آخر را میان مردم خود در شمال گذراند.|آیا تاج‌گذاری پسرش را دید؟|پیش از جنگ حلقه از دنیا رفت. در آخرین گفت‌وگو با پسرش از امیدی سخن گفت که به مردمش داده بود.
363|ب۵.۴ ب۵.۶ ب۵.۸|شاهزادهٔ دول آمروت|امدادی از ساحل|ایمراهیل با شوالیه‌های دول آمروت به دفاع از میناس تیریت آمد. هنگام عقب‌نشینی فارامیر، در بیرون آوردن او از میدان نقش داشت.|در پلنور، حاملان پیکر ائووین را متوقف کرد و نشانه‌ای از نفس کشیدن او یافت. پس از مرگ دنه‌تور در شورای فرماندهان برای حرکت به سوی دروازهٔ سیاه شرکت کرد.|چگونه فهمید ائووین زنده است؟|سطح صیقلی بازوبندش را برابر لب‌های او گرفت. بخاری اندک روی فلز نشست و روشن شد که هنوز نفس می‌کشد.
366|ب۵.۱ ب۵.۷ ب۶.۵|نگهبان ارگ|انتخاب میان فرمان و جان|برگوند در میناس تیریت با پی‌پین دوست شد. وقتی پی‌پین خبر داد دنه‌تور می‌خواهد فارامیر زنده را با خود بسوزاند، برگوند پست نگهبانی را ترک کرد.|تا رسیدن گندالف در ورودی آرامگاه ایستاد و برای جلوگیری از افروختن آتش خون ریخت. همین کار او را پس از جنگ در برابر داوری شاه قرار داد.|حکم آراگورن چه بود؟|او را از نگهبانی ارگ کنار گذاشت و به فرماندهی نگهبانان فارامیر در ایتیلین گماشت. برگوند از آن پس در کنار مردی خدمت کرد که نجاتش داده بود.
369|ب۵.۲ ب۵.۶|تکاور شمال|پرچمی در سفر جنوب|هالباراد با گروه خاکستری از شمال به دیدار آراگورن آمد و پرچمی پیچیده در پارچه برایش آورد. هنگام ورود به راه مردگان احساس کرد این سفر به مرگش خواهد انجامید.|گروه همراه آراگورن به پلرگیر رسید و با کشتی‌های گرفته‌شده از دزدان دریایی به سوی میناس تیریت رفت. هالباراد در نبرد پلنور جان باخت.|چه کسی پرچم را ساخته بود؟|آرون آن را در ریوندل دوخته بود. هنگام رسیدن کشتی‌ها، نشان درخت سفید و ستارگان هویت وارث الندیل را آشکار کرد.
371|پا پب ب۵.۲|پسر الروند|از گذرگاه تا راه مردگان|الادان و برادر دوقلویش الروهیر مادرشان را از دست اورک‌ها آزاد کردند. پس از رفتن کلبریان به غرب، هر دو بارها همراه تکاوران شمال به شکار اورک‌ها رفتند.|در جنگ حلقه به گروه خاکستری پیوستند و کنار آراگورن از راه مردگان گذشتند. پس از نبرد پلنور نیز با سپاه غرب به سوی موردور رفتند.|با کشتی الروند رفتند؟|پس از رفتن پدر مدتی در ریوندل ماندند. زمان و چگونگی انتخاب نهایی آن دو در پایان داستان روشن نمی‌شود.
373|پی|کارگزار گوندور|پیکی به شمال|وقتی مهاجمان شرقی و اورک‌ها راه نیروهای گوندور را بستند، کیریون پیک‌هایی به سوی ائوتئود فرستاد. بوروندیر توانست خود را به ائورل برساند.|با رسیدن سواران، سپاه کیریون از محاصره رها شد. او برای مردمی که در شمال زمین کافی نداشتند جای سکونت در کالناردون فراهم کرد.|چرا این سرزمین را واگذار کرد؟|جمعیت کالناردون کاهش یافته بود و گوندور از مرزهای شمالی به دشواری دفاع می‌کرد. استقرار متحدی سواره در آنجا نیاز هر دو قوم را پاسخ می‌داد.
899|ی۱.۶ ی۱.۷|دختر رودخانه|خانه‌ای کنار جنگل کهن|تام برای آوردن نیلوفرهای آبی گلدبری به کنار رود رفته بود که به فریاد هابیت‌ها رسید. شامگاه، گلدبری چهار مسافر خسته را در خانه پذیرفت و ترس آن‌ها را آرام کرد.|روز بارانی بعد به استراحت و شنیدن داستان‌های تام گذشت. صبح حرکت، هابیت‌ها برای خداحافظی به بلندی برگشتند و گلدبری راه را به آن‌ها نشان داد.|آیا گلدبری از مایار است؟|در ارباب حلقه‌ها او را دختر رودخانه می‌خوانند. متن جایگاه دقیقش را در میان گروه‌های موجودات آردا تعیین نمی‌کند.
922|ی۲.۶ دژفیلم|مرزبان لورین|عبور با چشم‌بند|هالدیر و برادرانش نزدیک رود نمرودل به یاران حلقه برخوردند. از میان نگهبانان، هالدیر به زبان مشترک حرف می‌زد و توانست دربارهٔ ورود گیملی با گروه گفت‌وگو کند.|قرار بود تنها دورف گروه با چشم‌بند راه برود. آراگورن پذیرفت همه چشم ببندند. بعد که اجازهٔ ورود رسید، هالدیر چشم‌بندها را باز کرد و سرزمین لورین را نشانشان داد.|آیا در درهٔ هلم کشته شد؟|مرگ هالدیر در دفاع از هورنبرگ را در فیلم دو برج می‌بینیم. کتاب از حضور او در آن نبرد چیزی نمی‌گوید.
`.trim().split('\n')
books413.فیلمک='فیلم‌های هابیت، ویرانی اسماگ و نبرد پنج سپاه، پیتر جکسون'
books413.سریال۲='حلقه‌های قدرت، فصل‌های اول و دوم، پرایم ویدئو، ۲۰۲۲ و ۲۰۲۴'
const clusters419=[
 ['آفرینش جهان',[1,4,22,7,20]],['والار و مایار',[2,3,9,23,24]],['مردمان آردا',[13,11,15,25,28]],
 ['جغرافیا و تاریخ',[6,8,10,14,30]],['قدرت و جادو',[16,17,21,27,19]],['مرگ و سرنوشت',[5,26,18,12,29]]
]
const worldOrder419=clusters419.flatMap(([,a])=>a.map(i=>'w'+i))
function worlds419(keys,render){
 return clusters419.map(([title,ids])=>{
  const chapters=ids.map(i=>'w'+i).filter(k=>keys.includes(k))
  return chapters.length?'<section class="course419"><h2>'+title+'</h2><div class="tr-grid tr-wide">'+chapters.map(k=>render(k)).join('')+'</div></section>':''
 }).join('')
}
function prose419(t){
 return t.replace(/خزد‌?دوم|خَزَد[‌ ]دوم|خازاد[ ‌]دوم/g,'خازاددوم').replace(/سائرون|سارون|سائورُن/g,'سائورون').replace(/گاندالف/g,'گندالف').replace(/کیردان/g,'گیردان').replace(/پیپین/g,'پی‌پین').replace(/کلبریمبور/g,'کله‌بریمبور').replace(/الرُند/g,'الروند').replace(/می‌باشد/g,'است').replace(/می‌گردد(?= که)/g,'می‌شود').replace(/در این مدخل/g,'اینجا').replace(/به این دلیل که/g,'چون').replace(/در خصوص /g,'دربارهٔ ').replace(/از آنجایی که /g,'چون ').replace(/به وقوع پیوست/g,'رخ داد')
}
for(const [key,a] of Object.entries(tales413)){
 for(const [j,p] of a.parts.entries()){
  p[1]=prose419(p[1]);p[2]=prose419(p[2])
  // Supplementary close readings keep their stable indices and bookmarks.
  if(!p[0]&&key[0]==='l'&&key!=='l2'&&/-417-[^0-9]/.test(a.anchors[j]))p[0]=3
 }
}
Object.assign(tales413.l3.parts[2],[0,'پایان فرمانروایی مورگوت','پس از آنکه لوتین و هوان او را شکست دادند، سائورون به شکل خفاش گریخت و در جنگل تور نو فوین پنهان شد. در پایان دوران اول سپاه غرب آنگباند را درهم کوبید. با اسارت مورگوت، سائورون دیگر فرمانروایی نداشت که به خدمتش بازگردد.',['س۱۹','س۲۴','ح']])
Object.assign(tales413.l2.parts[0],[0,'اولورین پیش از سفر به سرزمین میانه','گندالف پیش از آنکه به سرزمین میانه بیاید، در غرب به نام اولورین شناخته می‌شد. او از مایار بود، یعنی از همان گروهی که سارومان و سائورون هم به آن تعلق داشتند. اولورین در باغ‌های لورین زندگی می‌کرد و از نیه‌نا شکیبایی و دلسوزی آموخت. گاهی بی‌آنکه خود را نشان دهد، در دل الف‌ها امید و اندیشه‌ای تازه می‌انداخت.',['و','ا']])
Object.assign(tales413.l2.parts[6],[0,'چرا گندالف برگشت؟','گندالف در موریا پل را زیر پای بالروگ شکست. تازیانهٔ بالروگ دور پاهایش پیچید و هر دو در ژرفای کوه افتادند. نبرد از کنار آب تا قلهٔ زیراک‌زیگیل ادامه یافت. گندالف حریفش را از کوه به زیر انداخت و خودش هم جان داد. مأموریتش هنوز تمام نشده بود. او را بازفرستادند تا مردم آزاد را در برابر سائورون متحد کند. گوایهیر او را از قله به لورین برد و گالادریل جامهٔ سفید به او داد.',['د۳.۵','ن۱۵۶']])
for(const line of profiles419){
 const [id,refs,job,title,first,last,q,answer]=line.split('|'),i=+id,k='l'+id
 const [_,name,en]=data[i],bib=refs.split(' ').map(x=>x==='سریال'?'سریال۲':x)
 const parts=[[0,title,first,bib],[0,({35:'دفاع از ارگیون',36:'دوستی با الروند',40:'نبرد ارگیون',165:'رفتن به غرب',233:'بنیان خازاددوم',322:'پیمان با گوندور',345:'از اورتانک تا شایر'})[id]||'سرنوشت '+name,last,bib],[1,q,answer,bib]]
 const anchors=parts.map((p,j)=>k+'-419-'+j),b=bios[i]
 const ids=unique415([...b[2],...b[3],...b[6]].filter(n=>Number.isInteger(n)&&data[n]))
 const g=i>=104&&i<=111?0:i>=126&&i<=197?1:i>=208&&i<=232||i===38||i===35?2:i>=233&&i<322?3:4
 tales413[k]={name,en,other:b[1].join(' '),g,title,parts,ids,anchors,origins:[],legacy:anchors,before417:anchors,pre416:anchors,coreCount:3,readAlong:ids.map(n=>'l'+n).filter(x=>tales413[x])}
 qa415.push({k,n:2,title:q,body:answer,refs:bib})
 lives418[i]=prose419(data[i][4]);tales413[k].role419=job
}
milestones.push(['۴.۱۹.۰','خواندن و جست‌وجو','۱۵۰ سرگذشت، شش مسیر جهان‌شناسی و نسخهٔ سبک‌تر وب','stories'])
const aliases419={
 گاندولف:'گندالف',گاندالف:'گندالف',گندلف:'گندالف',سائرون:'سائورون',سایرون:'سائورون',گالادریل:'گالادریل',الاروند:'الروند',هلمزدیپ:'درهٔ هلم',جنگروهیروم:'جنگ روهیریم',حلقهقدرت:'حلقه‌های قدرت'
}
const topic419=(text)=>clean(text).replace(/[؟?!.،]/g,'').replace(/^(?:سرگذشت|زندگینامه|داستان|تاریخچه)(?=.{3})/,'').replace(/(کیست|کیبود|کیه|کیبودند|کیستند|چیست|چیه|چهبود|کجاست|کجابود|چهکسیاست|چهکسیبود)$/,'')
let index419
function entries419(){
 if(index419)return index419
 const rows=[]
 function add(url,label,group,extra='',body='',masked=false,step=null){
  rows.push({url,label,group,masked,body,step,key:clean(label),other:clean(extra)})
 }
 data.forEach(([type,name,en],i)=>add('item/'+i,name,type,[en,...names46[i]||[],...bios[i]?.[1]||[]].join(' '),lives418[i]||placeText419[i]||data[i][4]))
 wars414.forEach(w=>add('wars/'+w[0],w[2],'جنگ',w[3],w[5]))
 chapters418.forEach(([label,body],j)=>add('cosmos/w'+(j+1),label,'جهان‌شناسی',tales413['w'+(j+1)].other,body,true))
 qa415.forEach(a=>add(href414(a.k).slice(1),a.title,'پرسش و پاسخ',tales413[a.k].name,a.body,true,[a.k,a.n]))
 tours411.forEach(r=>add('journeys/'+r.id,r.name,'مسیر',r.year,r.intro))
 episodes47.forEach((e,i)=>add('cinema/ep'+(i+1),e.title,'قسمت',e.en,e.desc,true))
 for(const [j,e] of times44.entries())if(!(j in merged47)&&!e.station414&&!e.ids.some(i=>fields416[i]))add('time/e'+j,e.n,'رویداد',e.y,'',true)
 return index419=rows
}
function find419(raw,instant=false){
 const original=topic419(raw),q=clean(Object.prototype.hasOwnProperty.call(aliases419,original)?aliases419[original]:original)
 if(!q)return []
 const safe=protect(),rows=entries419(),ranked=[],out=new Map()
 function push(r,score=0){
  if(!r||!r.url||!r.label||safe&&r.masked)return
  ranked.push({...r,score})
 }
 const direct=(i,bonus=0)=>push(rows[i],500-bonus)
 const world=i=>push(rows.find(r=>r.url==='cosmos/w'+i),515)
 if(q.includes('حلقه')&&q.includes('تام'))world(21)
 if(/گ[ان]*ن?د[او]*لف/.test(q)&&/(برگشت|بازگشت|دوباره|زنده)/.test(q)&&!safe){
  push({url:'item/2/life',step:['l2',6],group:'پرسش و پاسخ',label:'چرا گندالف برگشت؟',body:'گندالف پس از نبرد با بالروگ جان داد. او را بازفرستادند تا مأموریتش را به پایان برساند و مردم آزاد را در برابر سائورون متحد کند.'},540)
 }
 if(q.includes('بالروگ')&&q.includes('موریا'))direct(8)
 if(q.includes('هلمزدیپ')||q.includes('درههلم')){direct(q.includes('نبرد')?572:483);direct(q.includes('نبرد')?483:572,1)}
 if(/^(جنگ)?روهی(ر|رر)[یو]م$|waroftherohirrim/.test(q)){
  push({url:'wars/rohirrim',label:'جنگ روهیریم',group:'جنگ',body:'نبرد هلم و وولف در روهان، از مرگ فرکا تا بازپس‌گیری ادوراس.'},510)
  push({url:'cinema/rohirrim',label:'جنگ روهیریم',group:'سینما',body:'پویانمایی سال ۲۰۲۴ به کارگردانی کنجی کامی‌یاما.'},505);direct(988)
 }
 if(q==='تورین'){direct(119);direct(16,1)}
 if(q==='دورین')[233,35,36,236].forEach((i,j)=>direct(i,j))
 if(q==='مایار')world(3)
 if(q==='حلقهیگانه')world(17)
 if(q==='حلقههایقدرت')push({url:'cinema/rings',group:'سینما',label:'سریال حلقه‌های قدرت'},500)
 const ep=episodeCode410(q)
 if(ep)push({url:'cinema/ep'+ep,group:'سینما',label:'حلقه‌های قدرت · '+(safe?'جزئیات قسمت':episodes47[ep-1]?.title||num(ep))},520)
 for(const r of rows){
  const n=r.key,exact=n===q||n===q+'؟'
  if(exact||n.includes(q)||q.length>1&&r.other.includes(q))push(r,exact?420:n.startsWith(q)?265:n.includes(q)?220:r.other===q?340:125)
 }
 if(q.length>1){
  for(const k of actorMatch45(q))push({url:'actors/'+k,label:actors43[k][0],group:'بازیگر'},310)
  const tmp=document.createElement('div')
  tmp.innerHTML=suggest411(q).join('')
  for(const a of tmp.querySelectorAll('a')){
   const [g,...s]=a.textContent.split(' · ')
   push({url:a.hash.slice(1),label:s.join(' · ')||g,group:g},300)
  }
  for(const [j,i] of matches(performerTerms413.get(q)||q).entries())push(rows[i],j<4?250-j:75)
  if(!instant&&!safe)quotes.forEach((r,j)=>{if(clean([r[2],r[3]].join(' ')).includes(q))push({url:'quotes/'+j,label:r[2]||r[3],group:'گفتاورد'},40)})
 }
 if(!ranked.length&&q.length>=4&&q.length<28){
  for(const r of rows.slice(0,data.length)){
   if(Math.abs(r.key.length-q.length)>1)continue
   let d=Array.from({length:q.length+1},(_,i)=>i)
   for(const c of r.key){
    let prev=d[0]++
    for(let i=1;i<d.length;i++){let x=d[i];d[i]=Math.min(prev+Number(q[i-1]!==c),x+1,d[i-1]+1);prev=x}
   }
   if(d[q.length]<=1)push({...r,group:'املای نزدیک · '+r.group},10)
  }
 }
 for(const r of ranked.sort((a,b)=>b.score-a.score)){
  const key=r.url.replace(/\/life$/,'')
  if(!out.has(key))out.set(key,r)
  if(instant&&out.size===5)break
 }
 const found=[...out.values()]
 if(/(?:کیست|کیه|چیست|چیه|کجاست|کی بود|چه کسی بود)[؟?\s]*$/.test(raw)){
  const exact=found.filter(x=>x.score>=340||x.group==='جهان‌شناسی')
  if(exact.length)return exact
 }
 return found
}
function result419(r,first){
 const link=node418('a','','hit419')
 link.href='#'+r.url
 if(r.step){link.dataset.resume414=r.step[0];link.dataset.step414=r.step[1]}
 link.append(node418('small',r.group),node418('strong',r.label))
 if(first&&!protect()&&r.body)link.append(node418('span',String(r.body).replace(/\. .*/,'.')))
 return link
}
function instant419(){
 const field=$('q'),instant=$('instant')
 if(!field||!instant)return
 field.oninput=null
 field.addEventListener('input',e=>{
  e.stopImmediatePropagation()
  instant.replaceChildren()
  if(!field.value.trim())return
  const hits=find419(field.value,true)
  hits.forEach((r,i)=>instant.append(result419(r,i===0)))
  const go=node418('button',hits.length?'همهٔ نتیجه‌ها ←':'جست‌وجو در اطلس ←','link')
  go.id='more';go.onclick=()=>$('start').requestSubmit()
  instant.append(go)
 },true)
}
function search419(){
 const q=$('q').value.trim(),hits=find419(q),box=$('results'),filters=$('filters')
 box.className='found419';filters.replaceChildren();$('loadMore')?.remove()
 if(!q){
  $('count').textContent='جست‌وجو با نام یا پرسش'
  box.innerHTML=['گندالف کیست؟','چرا حلقه را به تام ندادند؟','هلمز دیپ','تورین'].map(q=>a411('search/'+encodeURIComponent(q),q)).join('')
  return
 }
 const groups=['',...new Set(hits.map(r=>r.group))]
 const fold=groups.length>5
 if(fold){
  const button=node418('button','محدود کردن نتیجه‌ها','chip')
  button.setAttribute('aria-expanded','false')
  button.onclick=()=>{
   const state=button.getAttribute('aria-expanded')!=='true'
   button.setAttribute('aria-expanded',String(state))
   for(const b of [...filters.children].slice(1))b.hidden=!state
  }
  filters.append(button)
 }
 const draw=g=>{
  for(const b of filters.children)b.setAttribute('aria-pressed',String(b.value===g))
  const list=g?hits.filter(r=>r.group===g):hits
  box.replaceChildren()
  $('count').textContent=num(list.length)+' نتیجه'
  if(!list.length){box.append(node418('p','چیزی پیدا نشد. نام کوتاه‌تر یا املای دیگری را امتحان کن.'));return}
  let n=0
  const more=node418('button','نمایش بیشتر','pill');more.id='loadMore'
  function next(){
   more.remove()
   for(const h of list.slice(n,n+24))box.append(result419(h,n++===0))
   if(n<list.length)box.append(more)
  }
  more.onclick=next;next()
 }
 if(groups.length>2)for(const g of groups){
  const b=node418('button',g||'همه','chip');b.value=g;b.hidden=fold;b.onclick=()=>draw(g);filters.append(b)
 }
 draw('')
}
const lands419={
388:'باغ‌های لورین در آمان جای آسودن والار و مایار بود. ایرمو و استه در این باغ‌ها زندگی می‌کردند و اولورین نیز پیش از آمدن به سرزمین میانه در آنجا می‌زیست.',
412:'رود گلیون از شمال به جنوب در شرق بلریاند جریان داشت. شش شاخه از کوهستان آبی به آن می‌پیوستند و هفت رود اوسیریاند را می‌ساختند.',
415:'گدارهای آروس راه عبور از رود در مرز شرقی دوریات را فراهم می‌کردند. راهی که از کوهستان آبی می‌آمد از این نقطه به سوی سرزمین‌های غربی ادامه می‌یافت.',
426:'آندوستار شبه‌جزیرهٔ غربی نومه‌نور بود. کشتی‌های الف‌ها از جزیرهٔ تول ارسه به بندر آندونیه در کرانهٔ آن می‌آمدند.',
501:'کایر آندروس جزیره‌ای در آندوین در شمال اوزگیلیات بود. شاخه‌های رود در دو سوی جزیره عبور از آب را آسان‌تر می‌کردند و گوندور برای نگهبانی از این گذرگاه پادگان داشت.',
45:'موردور در جنوب شرقی سرزمین میانه از سه سو در پناه کوه‌ها بود. سائورون برج باراد دور را آنجا ساخت و حلقهٔ یگانه را در آتش کوه هلاکت ریخت.',
46:'ریوندل در دره‌ای پنهان در غرب کوهستان مه‌آلود قرار داشت. الروند پس از سقوط ارگیون آنجا را به پناهگاه گریختگان و بعدها به خانهٔ مسافران تبدیل کرد.',
47:'لوتلورین جنگلی میان رودهای سیلورلود و آندوین بود. گالادریل و کله‌بورن از شهری بر شاخه‌های بلند درختان مالورن بر این سرزمین فرمان می‌راندند.',
48:'نومه‌نور جزیره‌ای ستاره‌شکل در دریای بزرگ بود. والار آن را به انسان‌هایی بخشیدند که در جنگ با مورگوت در کنار الف‌ها ایستاده بودند.',
49:'ارگیون سرزمین آهنگران الف در غرب موریا بود. دوستی آنان با دورف‌ها در نقش و نوشتهٔ روی دروازهٔ غربی خازاددوم پیداست.',
50:'لیندون در کرانهٔ غربی سرزمین میانه از ویرانی بلریاند جان به در برد. مسافران از لنگرگاه‌های خاکستری در کنار خلیج لون راهی غرب می‌شدند.',
51:'شایر سرزمین هابیت‌ها در غرب رود برندی‌واین بود. بیلبو و فرودو هر دو سفرشان را از خانه‌ای در تپهٔ هابیتون شروع کردند.',
52:'اره‌بور یا کوه تنها در شمال شهر دیل قرار داشت. دورف‌ها در دل کوه تالارها و کارگاه‌هایی ساختند که آوازهٔ گنجشان اسماگ را به آنجا کشاند.',
55:'گوندور پادشاهی جنوبی بازماندگان نومه‌نور بود. دو پسر الندیل آن را در دو سوی آندوین بنا کردند و در اوزگیلیات کنار هم بر تخت نشستند.',
56:'روهان از دامنهٔ کوه‌های سفید تا دشت‌های باز جنوب فانگورن گسترده بود. نیاکان سواران روهان پس از یاری به گوندور در این چراگاه‌ها ساکن شدند.',
57:'میناس تیریت با هفت دیوار پلکانی پای کوه میندولوین ساخته شده بود. از بالای ارگ می‌شد دشت پلنور و راه رسیدن به آندوین را دید.',
381:'تانیکوئتیل بلندترین قلهٔ رشته‌کوه پلوری در شرق آمان بود. مانوه و واردا از تالارهای بالای آن می‌توانستند دوردست‌های جهان را ببینند و بشنوند.',
383:'تیریون را الف‌ها بر تپهٔ تونا در شکاف کوه‌های پلوری بنا کردند. از یک سوی شهر نور دو درخت می‌تابید و از سوی دیگر دریا و ستارگان پیدا بود.',
384:'آلکوالونده بندر تلری در ساحل آمان بود. نزاع بر سر کشتی‌های قوپیکر این بندر به نخستین کشتار الف‌ها به دست خویشانشان انجامید.',
393:'فینرود با کمک دورف‌ها تالارهای نارگوتروند را در کنار رود ناروگ ساخت. پنهان ماندن راه ورودی برای سال‌ها بهترین دفاع شهر بود.',
394:'منگروت یا هزار تالار، پایتخت زیرزمینی دوریات، در کرانهٔ رود اسگالدوین بود. گذر از یک پل مسافران را به دربار تینگول و ملیان می‌رساند.',
402:'تول گالن جزیره‌ای سبز میان شاخه‌های رود آدورانت بود. برن و لوتین پس از بازگشت از مرگ، دور از دربار دوریات در این جزیره زندگی کردند.',
418:'نوگرود یکی از دو شهر بزرگ دورف‌ها در کوهستان آبی بود. سازندگان گردنبندی که سیلماریل تینگول را در آن نشاندند از این شهر آمده بودند.',
419:'به‌لگوست در کوهستان آبی میان بلریاند و سرزمین‌های شرقی قرار داشت. زره و نقاب آهنین دورف‌های آن در نبرد با اژدهایان به کار آمد.',
420:'آرمنلوس پایتخت نومه‌نور در نزدیکی کوه مقدس بود. در حیاط شاهان درخت سفیدی می‌رویید که از راه الف‌ها از غرب به جزیره رسیده بود.',
422:'رومنا بندری در شرق نومه‌نور و رو به سرزمین میانه بود. وفاداران پیش از سقوط جزیره کشتی‌های خود را در همین ناحیه آماده کردند.',
434:'آرنور پادشاهی شمالی الندیل در اریادور بود. با تقسیم آن میان سه وارث، قلمروهای آرتداین، کاردولان و رودائور پدید آمدند.',
436:'فورنوست بر بلندی‌های شمالی اریادور قرار داشت. پس از افول آنومیناس، شاهان آرتداین در این شهر فرمان راندند تا سپاه آنگمار آن را گرفت.',
440:'آنگمار در شمال اریادور در دو سوی کوهستان مه‌آلود گسترده بود. شاه جادوپیشه از این پایگاه به قلمروهای بازمانده از آرنور حمله می‌کرد.',
443:'هابیتون در بخش غربی شایر در دو سوی آبراهی کوچک بنا شده بود. خانهٔ بیلبو بالای تپه و خانهٔ خانوادهٔ سم در دامنهٔ آن بود.',
444:'بگ‌اند خانه‌ای با در گرد سبز در بالای تپهٔ هابیتون بود. پشت آن در، دیدار بی‌خبر دورف‌ها با بیلبو سفر به کوه تنها را رقم زد.',
445:'بای‌واتر نزدیک هابیتون و کنار آبگیر بود. هابیت‌های بازگشته از جنوب با یاری خانوادهٔ کاتن در همین ناحیه مردم شایر را گرد آوردند.',
447:'کریک‌هالو خانه‌ای خلوت در باکلند بود. فرودو وانمود کرد برای زندگی به آنجا رفته تا کسی متوجه خروج پنهانی او از شایر نشود.',
448:'جنگل کهن آن سوی پرچین شرقی باکلند بود. درختان راه مسافران را عوض می‌کردند و آن‌ها را به درهٔ بیدها و کنار رود می‌کشاندند.',
450:'مهمانخانهٔ اسبچهٔ راهوار در بری، محل رفت‌وآمد هابیت‌ها و انسان‌ها بود. فرودو آنجا با تکاوری آشنا شد که او را استرایدر می‌خواندند.',
451:'ودرتاپ بلندترین قلهٔ تپه‌های ودِر در شرق بری بود. ویرانه‌های برج دیده‌بانی آمون سول هنوز بر فراز تپه دیده می‌شد.',
455:'تپه‌های ترول در غرب ریوندل و شمال جادهٔ بزرگ شرقی قرار داشتند. سه ترولی که در سفر بیلبو سنگ شدند سال‌ها بعد هنوز کنار همان راه ایستاده بودند.',
461:'شهر گابلین‌ها شبکه‌ای از راهروها زیر گذرگاه بلند کوهستان مه‌آلود بود. بیلبو در تاریکی یکی از تونل‌های آن از دورف‌ها جدا شد.',
463:'تالارهای تراندویل در شمال شرقی سیاه‌بیشه در دل سنگ کنده شده بود. آبراه زیر تالارها بشکه‌های خالی را به رود جنگل می‌رساند.',
464:'شهر دریاچه را مردم اسگاروت بر پایه‌های چوبی در دریاچهٔ دراز ساخته بودند. پلی چوبی شهر بازرگانان را به ساحل وصل می‌کرد.',
465:'دیل در خم رود روان، پایین دروازهٔ اره‌بور بود. پیشه‌وران و بازرگانان شهر با دورف‌های کوه تنها دادوستد می‌کردند.',
469:'دشت‌های زنبق در محل پیوستن رود گلادن به آندوین قرار داشت. حلقهٔ ایسیلدور سده‌های بسیار در بستر رود نزدیک همین مرداب‌ها پنهان ماند.',
472:'دروازهٔ دورین ورودی غربی موریا از سوی ارگیون بود. آهنگر دورف در را ساخت و کله‌بریمبور با خطی که در مهتاب پیدا می‌شد روی آن نوشت.',
473:'پل باریک خازاددوم در نزدیکی دروازهٔ شرقی بر فراز شکافی عمیق کشیده شده بود. مهاجمان ناچار بودند یک‌به‌یک از آن بگذرند.',
476:'فانگورن در دامنهٔ شرقی کوهستان مه‌آلود بازماندهٔ جنگلی بسیار گسترده‌تر بود. درخت‌ریش و دیگر انت‌ها از درختان سالخوردهٔ آن نگهبانی می‌کردند.',
478:'آمون هن تپهٔ بینایی در غرب آندوین و بالای آبشار رائوروس بود. بر قله جایگاهی سنگی بود که از آن می‌شد سرزمین‌های دور را دید.',
487:'اورتانک برج سیاه چهارشاخه‌ای در میان حصار آیزنگارد بود. آن را مردم گوندور ساختند و قرن‌ها بعد کلیدهایش را به سارومان سپردند.',
493:'ایتیلین میان آندوین و کوه‌های سایه امتداد داشت. پس از عقب‌نشینی مردم گوندور، تکاوران فارامیر در دره‌های پوشیده از درخت آن پناه می‌گرفتند.',
503:'باراد دور دژ اصلی سائورون در شمال غربی موردور بود. بخشی از قدرت حلقهٔ یگانه در پی آن به کار رفته بود و با بقای حلقه پی برج نیز پابرجا ماند.',
510:'رون نام سرزمین‌های پهناور شرق در نقشه‌های مردم غرب بود. دربارهٔ مردمان آن اطلاعات اندکی داریم و بیشتر روایت‌ها از برخوردشان با گوندور می‌گویند.',
598:'سیریون در جنوب بلریاند از چند شاخه به دریا می‌ریخت. بازماندگان دوریات و گوندولین در کنار این آبراه‌ها پناهگاهی ساختند.',
622:'خانهٔ تام بامبادیل و گلدبری نزدیک مرز جنگل کهن و بلندی‌های گورپشته‌ها بود. هابیت‌ها پیش از عبور از تپه‌ها دو شب در این خانه ماندند.',
628:'گدار بروینن آخرین گذر از رود پیش از رسیدن به ریوندل بود. الروند می‌توانست برای دفاع از دره آب رود را بالا بیاورد.',
638:'میرورمیر دریاچه‌ای در درهٔ شرقی موریا بود. گیملی پس از خروج از کوه فرودو را کنار آب برد تا ستاره‌های تاج دورین را ببیند.',
643:'اتاق مزربول در موریا جای نگهداری نوشته‌ها و اسناد بود. مهاجران بالین در آخرین روزهای محاصره به آن پناه بردند و دفترشان همان‌جا ماند.',
661:'خانه‌های درمان در حلقهٔ ششم میناس تیریت نزدیک ارگ بود. پس از نبرد پلنور، زخمی‌هایی را که از سایهٔ سیاه نزگول رنج می‌بردند به آنجا آوردند.',
679:'سامات نائور نام شکاف‌های آتش در دل کوه هلاکت بود. راهی که از برج سائورون می‌آمد به دهانهٔ ورودی این کوره می‌رسید.',
688:'فوروخل خلیجی یخ‌بسته در شمال اریادور بود. پس از سقوط فورنوست، آرودوی به مردم ساحل پناه برد و چشم‌به‌راه کشتی نجات ماند.'
}
const placeText419={}
for(const i of placeIds44){
 const detail=geography416[i]?.[1]||places415[i]?.[1]||''
 const first=detail.match(/^.*?[.؟](?= |$)/)?.[0]
 const lead=prose419(data[i][4]).trim().replace(/([^؟!.])$/,'$1.')
 placeText419[i]=lands419[i]||[lead,first&&!lead.includes(first)?first:''].filter(Boolean).join(' ')
}
function clear419(){document.body.classList.remove('focus419','reader419');$('rail419')?.parentElement.remove()}
const field419={
86:'دروازهٔ کوه گلوگاه نبرد بود. وقتی تورین دیوار سنگی را شکست، مدافعان ناگهان نیروی تازه‌ای در مرکز میدان دیدند. حلقهٔ محافظان بولگ جلوی پیشروی آن‌ها را گرفت.',
564:'سپاه فئانور از اردو در کنار دریاچه به تعقیب دشمن رفت. سرعت تعقیب سرانجام فرمانده را از نیروی پشتیبانش جدا کرد.',
565:'نیروهای غرب و شرق از دو جهت به دشت رسیدند. سپاه مورگوت راه عقب‌نشینی منظمی نیافت و نولدور توانستند راه‌های بیرون آمدن از شمال را زیر نظر بگیرند.',
566:'آتش، فاصلهٔ میان دژهای نگهبانی را به زیان مدافعان تغییر داد. تا خبر حمله به غرب برسد، امکان رساندن نیروی کمکی از راه دشت از بین رفته بود.',
567:'قرار بود دو سپاه نولدور با علامتی مشترک حمله کنند. تأخیر در شرق و حملهٔ زودهنگام در غرب به مورگوت فرصت داد با هر جبهه جداگانه روبه‌رو شود.',
568:'آمدن اژدهایان بالدار جنگ را به آسمان کشاند. ائارندیل و پرندگان بزرگ با آن‌ها درگیر شدند و سپاه روی زمین فرصت یافت پیشروی را از سر بگیرد.',
569:'از دست رفتن ارگیون پایان کار سپاه غرب نبود. مقاومت در لیندون و رسیدن کشتی‌های نومه‌نور، سائورون را میان ساحل و نیروهای تازه‌وارد گرفتار کرد.',
570:'پیروزی در دشت تنها راه ورود به موردور را باز کرد. برای رسیدن به سائورون هنوز باید از برابر دیوارهای باراد دور می‌گذشتند.',
571:'دره به دروازهٔ شرقی موریا ختم می‌شد. داین پس از کشتن آزوگ از آستانه به تاریکی نگاه کرد و فهمید پیروزی بیرون شهر ورود به آن را امن نکرده است.',
572:'آبراه زیر دیوار نقطهٔ آسیب‌پذیر دژ بود. انفجار در همان محل راه مهاجمان را باز کرد. خروج تئودن از دروازه و فرود رسیدن پیادگان از بلندی دو مسیر حمله را به هم رساند.',
573:'کشتی‌ها از جنوب آمدند و سواران روهان از شمال. وقتی پرچم آراگورن بر کشتی پیشرو باز شد، سپاه موردور فهمید از سوی رود هم نیروی تازه به دشمن رسیده است.',
574:'آراگورن می‌خواست نگاه سائورون را از درون موردور به دروازه بکشد. هرچه سپاه بیشتری برای محاصرهٔ او می‌آمد، راه پیش روی فرودو و سم خلوت‌تر می‌شد.',
575:'هابیت‌ها دو سر راه باریک میان پرچین‌ها را بستند. وقتی راهزنان کوشیدند از کنار جاده بگریزند با تیراندازانی روبه‌رو شدند که زمین اطراف را خوب می‌شناختند.',
960:'فاصلهٔ میان ساحل و جنگل‌های شرقی به مهاجمان اجازه داد دو جبهه باز کنند. پیروزی در شرق به تنهایی محاصرهٔ بندرهای غرب را نشکست.',
961:'تلری کشتی‌ها و اسکله‌های بندر را می‌شناختند و چند بار مهاجمان را عقب زدند. رسیدن گروه بعدی نولدور موازنه را تغییر داد.',
962:'سپاه فینگولفین پس از گذر طولانی از یخ به خشکی رسیده بود. درگیری ناگهانی کنار ساحل فرصت استراحت را از تازه‌واردان گرفت.',
963:'برج روی جزیره گذر از درهٔ سیریون را کنترل می‌کرد. پس از سقوط آن، همان استحکامات برای رصد رفت‌وآمد الف‌ها به کار سائورون آمد.',
964:'جنگل به مدافعان فرصت داد از پوشش درختان استفاده کنند. نیروهایی که از گوشه و کنار به میدان رسیدند توانستند مسیر عبور اورک‌ها را ببندند.',
965:'لوتین برای ورود به سیاهچال نخست باید اختیار دژ را به دست می‌آورد. هوان سائورون را زنده نگه داشت تا او ناچار شود فرمانروایی جزیره را واگذار کند.',
966:'با سقوط دیوارهای بندر راه خشکی بسته شد. کشتی‌های گیردان همچنان راهی برای بیرون بردن نجات‌یافتگان به سوی جزیرهٔ بالار داشتند.',
967:'در میدان باز، سپاه نارگوتروند با اژدها و نیروی بزرگ‌تری روبه‌رو شد. پس از عقب‌نشینی، پل ساخته‌شده برای حرکت سپاه به راه ورود دشمن بدل شد.',
968:'پس از رفتن ملیان حصار محافظ جنگل از میان رفت. مهاجمان این بار توانستند از راه‌هایی به پایتخت برسند که پیش‌تر ورود از آن‌ها ممکن نبود.',
969:'سپاه بازگشته با غنیمت در گذرگاه رود آسیب‌پذیر شد. برن و الف‌های سبز درست هنگام عبور راه ستون را بستند.',
970:'مهاجمان در زمستان و بی‌خبر به دوریات رسیدند. کشتن شاه و گرفتن تالارها هدف اصلی سوگندخوردگان را برآورده نکرد، چون گوهر از شهر بیرون رفت.',
971:'دشمن از بلندی‌هایی فرود آمد که مردم شهر آن‌ها را سد طبیعی می‌دانستند. راه زیرزمینی ایدریل امکان خروج بدون گذر از دروازهٔ اصلی را فراهم کرد.',
972:'پناهگاه کنار دریا جای عقب‌نشینی اندکی داشت. حتی در میان یاران پسران فئانور کسانی بودند که حاضر نشدند به آوارگان حمله کنند.',
973:'دورف‌ها و الف‌های لورین از سمت کوهستان به پشت سپاه سائورون زدند. همین فشار به الروند مجال داد بازماندگان را به شمال ببرد.',
974:'نیروی تازه از بندر جنوب به سوی رود حرکت کرد. سائورون که از نبرد شمال عقب می‌نشست راه بازگشت را بسته دید.',
975:'متحدان با وجود برتری در میدان باز، هفت سال پشت استحکامات برج ماندند. در پایان سائورون خود از دژ بیرون آمد.',
976:'حملهٔ دوم پس از تاریک شدن هوا رخ داد. شمار اندک مدافعان و تیراندازی از چند سو حفظ آرایش بسته را دشوار کرد.',
977:'دشمن در خشکی راه شهر را بسته بود. رسیدن ناوگان گوندور از دریا به مدافعان امکان داد هم‌زمان از درون و بیرون حمله کنند.',
978:'گذرگاه‌های میان کوهستان خاکستری و سیاه‌بیشه راه ورود از شمال شرق بودند. دوری میدان از پایتخت، رساندن کمک را دشوار می‌کرد.',
979:'ارابه‌سواران در دشت باز آزادی حرکت داشتند. شکست گوندور دسترسی آن را به متحدان شمالی و زمین‌های شرق آندوین محدود کرد.',
980:'شورش مردم محلی در پشت جبهه با حملهٔ سپاه گوندور هم‌زمان شد. این دو حرکت نتیجهٔ یکسانی نداشتند و شورشیان در اردوگاه‌ها با مقاومت روبه‌رو شدند.',
981:'سرعت رسیدن دشمن فرصت آرایش کامل به سپاه شمالی گوندور نداد. کشته شدن شاه و وارثانش بحران فرماندهی را به بحران جانشینی کشاند.',
982:'ائارنیل پس از پیروزی در جنوب نیروهای پراکنده را گرد آورد. ارابه‌سواران به خیال پایان جنگ در اردوگاه استراحت می‌کردند و برای حمله آماده نبودند.',
983:'یخبندان راه گریز به غرب را خطرناک کرد. شاهِ گریخته از پایتخت به شمال رفت و برای نجات به کشتی‌های الف‌ها وابسته شد.',
984:'سواره‌نظام از کنار میدان به عقب سپاه آنگمار رسید. نیروهایی که به سوی شمال گریختند با سپاه تازه‌ای از ریوندل روبه‌رو شدند.',
985:'با تصرف شهر، نگهبان شرقی گوندور به پایگاه نزگول تبدیل شد. گذرگاه بالای شهر از آن پس راهی برای فشار بر ایتیلین بود.',
986:'مهاجمان سپاه گوندور را از پشتیبانی جنوب جدا کرده بودند. سواران ائورل از شمال رسیدند و به جای عبور از صف متحدان، مستقیم به پشت دشمن زدند.',
987:'راه نفوذ گابلین‌ها از کوهستان به شمال شایر می‌رسید. هابیت‌ها همان‌جا جلوی پیشروی را گرفتند و دشمن به آبادی‌های مرکزی نرسید.',
988:'دیوارها در زمستان کار خود را کردند، اما غذا پشت دیوارها رو به پایان بود. خطر اصلی به تدریج از حمله به دروازه به پیدا کردن آذوقه در برف تغییر کرد.',
989:'فرئالاف از پناهگاه کوهستانی با گروهی کوچک بیرون آمد. وولف در تالار شاهی انتظار حمله نداشت و نتوانست نیروی خود را گرد آورد.',
990:'راه هوایی اسماگ دفاع از گذرگاه‌های کوه را بی‌اثر کرد. ترور و تراین تنها با استفاده از مسیر مخفی توانستند از درون کوه بیرون بروند.',
991:'کنترل گدار برای گذر سپاه از مرز جنوبی ضروری بود. سواران روهان برای یاری گوندور راه درازی تا این نقطه پیمودند.',
992:'سائورون از پیش برای بازگشت به موردور آماده شده بود. تخلیهٔ دژ باعث شد شورا تصور کند برای مدتی خطر از جنوب سیاه‌بیشه دور شده است.',
993:'ویران کردن پل چوبی مانع پرواز اسماگ نشد. رخنه‌ای در پوشش سینهٔ اژدها و خبری که پرنده به بارد رساند امکان شلیک آخر را فراهم کرد.',
994:'دامنهٔ باز تپه جای پنهان شدن نداشت. آتش بخشی از سواران را دور نگه داشت، اما تنها یک ضربهٔ تیغهٔ مورگول برای تهدید جان فرودو کافی بود.',
995:'سواران میان آبی که ناگهان بالا آمد و تعقیب‌کنندگانی که با آتش نزدیک می‌شدند گیر افتادند. از دست دادن اسب‌ها تعقیب را برای مدتی متوقف کرد.',
996:'در تنگ اتاق برتری شمار مهاجمان را محدود کرد. هدف یاران خریدن فرصت برای خروج از در دیگر و رسیدن به پل بود.',
997:'پراکنده شدن یاران برای جست‌وجوی فرودو امکان دفاع گروهی را از آنان گرفت. صدای شیپور بورومیر از دور رسید، اما کمک به موقع نرسید.',
998:'کشتن تئودرد به مهاجمان امکان داد ساختار فرماندهی روهان را بر هم بزنند، حتی با آنکه همان شب از گدار پیش‌تر نرفتند.',
999:'حمله از دو سوی رود نیروهای پراکندهٔ روهان را از هم جدا کرد. بخشی از بازماندگان بعدتر همراه ارکن‌براند به یاری دژ رسیدند.',
1000:'انت‌ها آب را پشت بندها جمع کردند و سپس به گودی آیزنگارد سرازیر کردند. کوره‌ها خاموش شدند اما خود برج اورتانک پابرجا ماند.',
1001:'تکاوران از پوشش گیاهی دو سوی جاده استفاده کردند. با آشفته شدن ستون هاراد، فیل جنگی رم کرد و میان درختان گریخت.',
1002:'بازماندگان دیل به درون اره‌بور عقب نشستند. دروازهٔ کوه فرصت داد تا نیروهای دو قوم در یک موضع مشترک از محاصره جان به در ببرند.',
1003:'هم‌زمان با نبرد دیل، الف‌های شمال سیاه‌بیشه نیز درگیر بودند. آتش به خود جنگل آسیب زد و پیروزی در جنوب به تنهایی نمی‌توانست این جبهه را حفظ کند.',
1004:'میان دول گولدور و لورین رود آندوین قرار داشت. پس از دفع سه حمله، نیروهای لورین از حالت دفاعی بیرون آمدند و خود از رود گذشتند.',
1031:'خرابی آخرین پل ارتباط دو کرانه را قطع کرد. عبور دادن نزگول از رود در پوشش حمله برای سائورون به اندازهٔ تصرف زمین اهمیت داشت.',
1032:'تکاوران از ورودی جنوبی شایر نگهبانی می‌کردند. تمرکز سواران سیاه در گدار این خط باریک دفاعی را شکست و راه ورود به شایر را گشود.',
1033:'پس از عبور دشمن از رود، راه عقب‌نشینی تا دیوار بیرونی پلنور در زمین باز می‌گذشت. سواران اعزامی از شهر برای پوشش همین فاصله به میدان آمدند.'
}
const war419={
first:'تولکاس چگونه موازنه را به هم زد؟|ملکور می‌توانست هرچه دیگران ساخته بودند ویران کند. ورود پهلوانی که از رویارویی مستقیم نمی‌ترسید به والار فرصت داد ساختن جهان را از سر بگیرند.',
lamps:'چرا والار به غرب رفتند؟|با فرو افتادن چراغ‌ها شکل خشکی و دریا عوض شد. والار در آمان کوه‌ها را میان خانهٔ تازهٔ خود و دژهای شمالی قرار دادند.',
powers:'چرا خطر به پایان نرسید؟|والار ملکور را در بند بردند، اما همهٔ دخمه‌های زیر دژها را پیدا نکردند. سائورون و شماری از خدمتگزاران ارباب تاریکی گریختند.',
beleriand:'چه چیزی جنگ را طولانی کرد؟|الف‌ها می‌توانستند خروجی‌های آنگباند را ببندند، اما به ژرفای دژ دسترسی نداشتند. مورگوت در طول محاصره فرصت ساختن سپاهی تازه پیدا کرد.',
oath:'چرا هر بار هدف عوض شد؟|سوگند به دارندهٔ گوهر مربوط می‌شد. با رسیدن آن به دست دیور و سپس الوینگ، بستگان الف‌ها به هدف بعدی پسران فئانور بدل شدند.',
wrath:'نبرد چه بر سر خانه‌های مردم آورد؟|ویرانی بلریاند بسیاری از پیروزمندان را نیز آواره کرد. گروهی راه غرب را گرفتند و گروهی در بازماندهٔ ساحل، در لیندون، ماندند.',
lammoth:'دو سپاه چگونه از هم جدا شدند؟|فئانور کشتی‌ها را در لوسگار سوزاند. سپاه فینگولفین ناچار شد از یخ‌های شمال بگذرد و وقتی به ساحل رسید ماه‌ها سختی راه را پشت سر داشت.',
siege:'چرا حلقهٔ محاصره گسست؟|نگهبانان در دژهای جدا از هم مستقر بودند. آتش راه ارتباط در دشت را قطع کرد و مورگوت توانست هر بخش را جداگانه هدف بگیرد.',
doriath:'گردنبند چرا بهانهٔ جنگ شد؟|دورف‌ها به کار نیاکان خود در ساخت گردنبند استناد می‌کردند و تینگول سیلماریل را میراث دخترش می‌دانست. اختلاف درون کارگاه سرانجام دو سرزمین را درگیر کرد.',
hidden:'راز دو شهر چطور فاش شد؟|راه نارگوتروند با حرکت سپاه و پل روی رود پیدا بود. در گوندولین اسارت مائگلین به دشمن امکان داد از راه‌های کوهستان باخبر شود.',
eregion:'چرا غرب توانست مقاومت کند؟|سائورون هم‌زمان با دو پایگاه جدا روبه‌رو بود. الروند در شمال عقب نشست و گیل‌گالاد راه رسیدن کمک از دریا را باز نگه داشت.',
pharazon:'چرا شاه نومه‌نور اسیر گرفت؟|فارازون می‌خواست رقیبش را در برابر دربار خود خوار کند. حضور دائمی اسیر در پایتخت به او امکان داد قدم‌به‌قدم اعتماد شاه را به دست آورد.',
west:'شاه در غرب دنبال چه بود؟|فارازون سالخوردگی خود را می‌دید. سائورون او را قانع کرد که با تصرف سرزمین نامیرایان می‌تواند از مرگ بگریزد.',
alliance:'چرا پیروزی موقت بود؟|ویرانی برج قدرت نظامی سائورون را درهم شکست، اما ایسیلدور حلقه را با خود برد. تا وقتی حلقه باقی بود امکان بازگشت سازنده‌اش وجود داشت.',
angmar:'چرا شاهی شمال برنگشت؟|وقتی نیروی کمکی گوندور رسید، آرودوی مرده و شهرها تخلیه شده بودند. بازماندگان خاندان شاهی از آن پس به صورت تکاور از شمال نگهبانی کردند.',
kin:'شکست شورشیان چه اثری در دریا داشت؟|بازماندگان خاندان کاستامیر با کشتی‌هایشان به امبار رفتند. جنگ بر سر تخت پایتخت به رقابتی طولانی در ساحل انجامید.',
corsairs:'امبار چرا برای گوندور مهم بود؟|ناوگان مستقر در امبار می‌توانست بندرهای جنوب را تهدید کند و نیروهایی را که پایتخت به آن‌ها نیاز داشت در ساحل نگه دارد.',
wagons:'حمله از دو سو چه خطری داشت؟|گوندور ناچار شد سپاهش را تقسیم کند. پیروزی ائارنیل در جنوب به او فرصت داد پیش از تجدید آرایش دشمن به شمال برسد.',
ithil:'چرا سقوط یک برج مهم بود؟|نزگول هم گذرگاه شرقی را گرفتند و هم به سنگ بینای شهر دست یافتند. از آن پس تماس با سنگ‌های دیگر برای فرمانروایان غرب خطر داشت.',
celebrant:'چرا کمک از شمال رسید؟|کیریون از پیش برای سواران دوردست پیام فرستاد. نیرویی که پشت خطوط دشمن حرکت می‌کرد در لحظه‌ای رسید که راه بازگشت سپاه گوندور بسته شده بود.',
rohirrim:'چرا ادوراس زودتر از دژ سقوط کرد؟|سپاه وولف به تالار شاهی راه یافت، اما گرفتن پایتخت به او فرمانروایی بر کوهستان نداد. بازماندگان در دو پناهگاه جدا، هورنبرگ و دونهارو، دوام آوردند. فرئالاف از دومی به پایتخت بازگشت.',
dwarves:'چرا دورف‌ها در موریا نماندند؟|آنان نیروی آزوگ را در دره شکست دادند. آنچه در تالارهای تاریک انتظارشان را می‌کشید همان بالروگی بود که پیش‌تر شاهان خاندان دورین را کشته بود.',
erebor:'چرا پس از مرگ اژدها نبرد درگرفت؟|مردم دریاچه شهرشان را از دست داده بودند و بارد سهمی از گنج دیل می‌خواست. تورین از واگذاری گنج سر باز زد و از خویشانش کمک خواست.',
ring:'چرا آخرین سپاه از شهر بیرون رفت؟|فرماندهان غرب نمی‌توانستند سپاه موردور را در جنگی طولانی شکست دهند. حرکت به سوی دروازهٔ سیاه راهی بود برای اینکه سائورون به جای حلقه، در فکر مقابله با مدعی تاج باشد.',
isengard:'نبرد در دو سوی آیزنگارد چگونه به هم رسید؟|خروج سپاه سارومان از دژ کار انت‌ها را آسان کرد. همان زمان نیروی مهاجم در درهٔ هلم با مدافعان روهان درگیر بود و امکان بازگشت نداشت.',
north:'چه کسی از شمال دفاع کرد؟|دورف‌ها و مردم دیل کنار کوه تنها جنگیدند و الف‌ها هم‌زمان در سیاه‌بیشه و لورین درگیر بودند. هیچ‌یک نمی‌توانست همهٔ نیروی خود را به جنوب بفرستد.',
south:'چرا رسیدن کشتی‌ها مهم بود؟|با رفع تهدید امبار، آراگورن توانست مدافعان بندرهای جنوب را سوار کشتی کند و از راه رود مستقیم به میدان پلنور برساند.',
shire:'هابیت‌ها چگونه خبر دادند؟|آشنایی با راه‌ها و خانواده‌های هر آبادی به مری و پی‌پین امکان داد در یک شب از چند نقطه کمک جمع کنند و پیش از رسیدن راهزنان ورودی‌ها را ببندند.',
gladden:'از کجا سرگذشت ایسیلدور را می‌دانیم؟|چند تن از همراهان از مهلکه بیرون رفتند. اوهتار تکه‌های نارسیل را نجات داد، اما آنچه در رود برای خود ایسیلدور رخ داد شاهد مستقیمی از همراهانش نداشت.',
'early-gondor':'گسترش قلمرو چه هزینه‌ای داشت؟|نگهداری راه‌های دوردست به پادگان و متحدانی محلی نیاز داشت. هر بار که جمعیت گوندور کاهش یافت، نخست نگهبانی از همین مرزها دشوار شد.',
greenfields:'چرا شایر این نبرد را به یاد داشت؟|مردم شایر به ندرت در خانهٔ خود با سپاهی بیگانه روبه‌رو می‌شدند. به همین دلیل نام باندوبراس توک در تاریخ محلی و قصه‌های خانوادگی ماند.',
poros:'چرا دو شاهزادهٔ روهان در جنوب بودند؟|پسران فولکواین برای کمک به متحد قدیمی خود آمدند. پس از مرگشان کنار هم در نزدیکی گدار به رسم سواران به خاک سپرده شدند.',
dolguldur:'شورا چه چیزی را دیر فهمید؟|سائورون پیش از حمله به دژ، راه بازگشت به موردور را فراهم کرده بود. رها کردن دول گولدور بخشی از جابه‌جایی مرکز قدرتش بود.',
orcs:'چرا راه کوهستان امن نشد؟|دژهای اورک‌ها در رشته‌کوه پراکنده بود. پس از شکست یک دسته، بازماندگان می‌توانستند از راه تونل‌ها و دره‌ها دوباره گرد آیند.',
riders:'از چه راهی تعقیب را کند کردند؟|تغییر مسیر، یاری ساکنان محلی و رسیدن آراگورن هر بار فاصله‌ای کوتاه میان فرودو و تعقیب‌کنندگانش ایجاد کرد. در پایان خود رود راه را بست.',
'osgiliath-3018':'چرا پل را خراب کردند؟|تا پل پابرجا بود دشمن می‌توانست نیرو و تجهیزات را از کرانهٔ شرقی عبور دهد. نگهبانان برای بریدن این راه ناچار شدند آخرین مسیر بازگشت خود را هم از میان ببرند.',
'sarn-ford':'چرا دفاع تکاوران کافی نبود؟|تکاوران باید راه‌های ورودی فراوانی را نگه می‌داشتند. سواران سیاه نیروی خود را در یکی از اندک گدارهای قابل عبور متمرکز کردند.',
'osgiliath-3019':'چه فرقی با حملهٔ سال پیش داشت؟|در حملهٔ نخست عبور پنهانی سواران اهمیت داشت. این بار دشمن برای گذر دادن سپاهی بزرگ و حرکت مستقیم به سوی پایتخت آماده بود.'
}
const story419=[
 ['پیش از طلوع خورشید','آغاز جهان','آینور با آواز در آفرینش جهان سهیم شدند. ملکور در نغمهٔ آنان ناسازگاری انداخت و نزاع بر سر شکل جهان در خود آردا ادامه یافت.',['cosmos/w1','cosmos/w4','wars/lamps','item/112']],
 ['سال‌های درختان','از بیداری الف‌ها تا کوچ نولدور','الف‌ها کنار آب‌های شرق بیدار شدند. بسیاری به دعوت والار راه غرب را پیمودند. هزاران سال بعد، ربوده شدن سه گوهر فئانور گروهی را از آمان به سرزمین میانه بازگرداند.',['cosmos/w13','item/113','wars/oath','item/114']],
 ['دوران اول','بلریاند و سال‌های محاصره','شاهان الف در شمال برابر آنگباند صف کشیدند و در جنوب شهرهایی پنهان ساختند. وقتی آتش محاصره را شکست، برن در جست‌وجوی پناهگاه به جنگل دوریات رسید.',['wars/siege','item/116','item/117','item/119']],
 ['پایان دوران اول','سقوط پناهگاه‌ها','گریختگان دوریات و گوندولین در ساحل سیریون به هم رسیدند. دو تن از فرزندان این مردم، ائارندیل و الوینگ، سرانجام راه غرب را یافتند و برای هر دو تبار یاری خواستند.',['wars/hidden','item/145','item/118','wars/wrath']],
 ['دوران دوم','جزیره و حلقه‌ها','انسان‌ها در نومه‌نور نیروی دریایی بزرگی ساختند. آن سوی آب، آهنگران ارگیون از آموزگاری تازه فن ساخت حلقه را آموختند. جنگ با همان آموزگار پای نومه‌نور را به ساحل شرق کشاند.',['item/48','item/34','cosmos/w17','wars/eregion']],
 ['پایان دوران دوم','سقوط نومه‌نور و اتحاد واپسین','فارازون سائورون را به اسارت برد. اسیر به مشاور شاه بدل شد و شاه را به جنگ غرب فرستاد. بازماندگان جزیره در سرزمین میانه به الف‌ها پیوستند تا این بار در برابر سائورون بایستند.',['item/39','wars/west','item/5','wars/alliance']],
 ['دوران سوم','از گم شدن حلقه تا آمدن سواران','با مرگ ایسیلدور حلقه در رود ناپدید شد. شاهی شمال از هم پاشید و در جنوب، گوندور برای دفاع از مرزهایش به کمک سواران شمال نیاز پیدا کرد.',['wars/gladden','wars/angmar','item/373','item/322']],
 ['دوران سوم','دو راه به سوی کوه تنها','دورف‌ها خانه‌ و گنجشان را از دست داده بودند. بیلبو برای سفری که به بازپس‌گیری کوه انجامید خانه را ترک کرد و در راه به چیزی رسید که سرنوشت شایر را تغییر داد.',['item/16','journeys/1','item/9','item/86']],
 ['جنگ حلقه','نه مسافر و دو جبهه','در ریوندل تصمیم گرفتند حلقه را به جایی ببرند که ساخته شده بود. پس از جدایی یاران در آمون هن، فرودو و سم به سوی موردور رفتند و دوستانشان در غرب با سپاه آیزنگارد روبه‌رو شدند.',['item/1','journeys/0','wars/isengard','wars/ring']],
 ['پایان دوران سوم','از دروازهٔ سیاه تا شایر','فرماندهان غرب با لشکرکشی به دروازهٔ سیاه برای حامل حلقه زمان خریدند. با پایان جنگ، هابیت‌ها به شایر برگشتند و دیدند برای پس گرفتن خانه هم باید بجنگند.',['item/574','item/10','wars/shire','cosmos/w10']]
]
function storyList419(){
 const link=path=>{
  const [type,key]=path.split('/')
  return a411(path,type==='item'?data[key][1]:type==='cosmos'?tales413[key].name:type==='journeys'?'سفر '+tours411[key].name:wars414.find(w=>w[0]===key)[2])
 }
 main.innerHTML='<div class="center tales419"><h1>داستان سرزمین میانه</h1><p>از آغاز آردا تا سفر فرودو، به ترتیب زمان</p><div class="flow">'+a411('time','سال‌ها و رویدادها')+a411('people/full','۱۵۰ سرگذشت')+a411('cinema','فیلم‌ها و سریال‌ها')+a411('stories/screen','خلاصهٔ اقتباس‌ها')+'</div>'+story419.map(([age,title,p,links],i)=>'<details class="sheet" '+(i===0&&!protect()?'open':'')+'><summary><small>'+num(i+1)+' · '+age+'</small><strong>'+title+'</strong></summary><p>'+p+'</p><div class="flow">'+links.map(link).join('')+'</div></details>').join('')+'</div>'
 document.title='داستان سرزمین میانه | اطلس'
}
function path419(t){
 const list=main.querySelector('.steps411')
 if(!list)return
 const track=node418('section','','trip419'),nav=node418('div','','flow')
 const slot=node418('div')
 const back=node418('button','→ قبلی','chip'),forward=node418('button','بعدی ←','chip')
 const map=node418('a','روی نقشه','chip')
 const title=node418('h2','سفر، ایستگاه به ایستگاه')
 nav.append(back,map,forward);track.append(title,slot,nav)
 slot.setAttribute('aria-live','polite')
 const draw=k=>{
  const [i,what]=t.steps[k],st=t.stations[k]
  slot.innerHTML='<small>'+num(k+1)+' از '+num(t.steps.length)+' · '+esc(st.date415||t.year)+'</small><h3>'+a411('item/'+i,data[i][1],'link')+'</h3><p>'+esc(what)+'</p><p>'+esc(placeText419[i]||data[i][4])+'</p>'
  map.href='#'+tourUrl411(t,k)
  back.disabled=k===0;forward.disabled=k===t.steps.length-1
  const jump=n=>{update412({[t.key]:n,['best-'+t.id]:Math.max(n,shelf411['best-'+t.id]||0),'recent-0':t.id});draw(n)}
  back.onclick=()=>jump(k-1);forward.onclick=()=>jump(k+1)
 }
 draw(Math.min(shelf411[t.key]||0,t.steps.length-1))
 const all=node418('details','','sheet');all.append(node418('summary','فهرست همهٔ ایستگاه‌ها'))
 list.parentElement.before(track,all);all.append(list.parentElement)
}
function article419(i){
 const root=main.querySelector('.center')
 if(!root)return
 for(const dd of root.querySelectorAll('.dossier dd,.quick416 dd')){
  if(/ثبت نشده|نامشخص|در اطلس سن قطعی|اطلاعاتی در دست نیست|مشخص نیست/.test(dd.textContent)&&dd.parentElement.matches('dl>div'))dd.parentElement.remove()
 }
 for(const n of root.querySelectorAll('.note417,.note46,.fact44 small')){
  if(/نخستین رخداد تاریخ|محدودهٔ روایت|در اطلس سن|بدون تاریخ قطعی|ثبت نشده/.test(n.textContent))n.remove()
 }
 const head=root.querySelector('.pad>p')
 if(head&&bios[i]&&head.textContent.length<44&&!lives418[i]){
  const body=root.querySelector('.dossier>p')
  const intro=body?.textContent.match(/^.*?[.؟](?= |$)/)?.[0]
  if(intro&&!head.textContent.includes(intro)&&intro.length>32){
   head.textContent=prose419(intro)
   if(body.textContent.length>intro.length+15)body.textContent=prose419(body.textContent.slice(intro.length).trim())
  }
 }
 if(placeText419[i]){
  if(head&&i!==44)head.textContent=placeText419[i]
  const detail=root.querySelector('.geo415>p')
  if(detail&&head&&!lands419[i]&&i!==44){
   const sentence=detail.textContent.match(/^.*?[.؟](?= |$)/)?.[0]
   if(sentence&&head.textContent.includes(sentence))detail.textContent=detail.textContent.slice(sentence.length).trim()
  }
  const links=tours411.flatMap(r=>{
   const n=r.steps.findIndex(([p])=>p===i)
   return n<0?[]:[a411(tourUrl411(r,n),r.name+' · ایستگاه '+num(n+1))]
  })
  const maps=charts.flatMap((c,j)=>c.points?.some?.(pt=>pt[0]===i)?[a411('atlas/'+j+',-1,0,'+i,c.title)]:[])
  const row=links.concat(maps)
  if(row.length)root.querySelector('article.card').insertAdjacentHTML('afterend','<details class="sheet nearby419"><summary>روی نقشه و در سفرها</summary><div class="flow">'+row.join('')+'</div></details>')
 }
 if(!bios[i])return
 const parts=[...root.querySelectorAll(':scope>.part45')]
 for(const section of parts.slice(1)){
  const body=section.querySelector('.body47'),h=section.querySelector('h2')
  if(!body||!h)continue
  const box=node418('details','','fold419')
  box.append(node418('summary',h.textContent))
  section.append(box);box.append(body);h.hidden=true
  for(const b of root.querySelectorAll('.contents418 button'))if(b.textContent===h.textContent)b.addEventListener('click',()=>box.open=true,true)
 }
 const copies=new Set()
 for(const n of root.querySelectorAll('.wars418:not(.powers418) a')){
  if(copies.has(n.hash)&&n.hash)n.remove()
  else copies.add(n.hash)
 }
}
function reading419(){
 const root=main.querySelector('.reading418,.tr-read')
 if(!root)return
 let toc=root.querySelector('.contents418')
 if(!toc){
  const sections=[...root.querySelectorAll('h2,h3')].filter(n=>!n.closest('details'))
  if(sections.length>1)toc=toc418(root,root.querySelector('.facts418'),sections.map(n=>[n,n.textContent]))
 }
 const rail=node418('div');rail.id='rail419'
 const start=node418('button','بالای صفحه ↑'),focus=node418('button','مطالعه'),bar=node418('progress')
 bar.max=1;bar.setAttribute('aria-label','پیشرفت مطالعه')
 start.onclick=()=>window.scrollTo(0,0)
 const change=on=>{
  const y=root.getBoundingClientRect().top
  document.body.classList.toggle('focus419',on)
  focus.textContent=on?'خروج از مطالعه':'مطالعه'
  focus.setAttribute('aria-pressed',String(on))
  if(y<0)window.scrollBy(0,root.getBoundingClientRect().top-y)
 }
 focus.onclick=()=>change(!document.body.classList.contains('focus419'))
 if(toc&&toc.isConnected){
  const menu=node418('details','','jump419')
  menu.append(node418('summary','فهرست'))
  const items=node418('div')
  for(const b of toc.querySelectorAll('button')){
   const jump=node418('button',b.textContent)
   jump.onclick=()=>{menu.open=false;b.click()}
   items.append(jump)
  }
  menu.append(items);rail.append(menu)
  menu.addEventListener('focusout',e=>{if(e.relatedTarget&&!menu.contains(e.relatedTarget))menu.open=false})
 }
 rail.append(focus,start,bar)
 const container=node418('div','','readingBar419')
 document.body.append(container);container.append(rail)
 document.body.classList.add('reader419')
 progress419()
}
function progress419(){
 const bar=document.querySelector('#rail419 progress')
 if(bar)bar.value=Math.min(1,Math.max(0,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)))
}
window.addEventListener('scroll',progress419,{passive:true})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
  const menu=document.querySelector('.jump419[open]')
  if(menu)menu.open=false
  else if(document.body.classList.contains('focus419')&&!document.querySelector('dialog[open]'))document.querySelector('#rail419>button')?.click()
 }
})
function finish419(){
 const sub=location.hash.split('/')[1]
 if(page==='home'){
  instant419()
  main.querySelector('.short418')?.insertAdjacentHTML('afterbegin','<a href="#stories">داستان به ترتیب زمان</a>')
 }
 if(page==='stories'&&!sub){storyList419();return}
 if(page==='quotes'&&/^\d+$/.test(sub)&&quotes[sub]&&!protect()){
  $('results').innerHTML=quote(+sub);$('count').textContent='گفتاورد انتخاب‌شده';$('loadMore')?.remove()
 }
 if(page==='cosmos'&&!sub)main.querySelector('.topics416')?.remove()
 if(protect())return
 if(page==='item')article419(+sub)
 if(page==='journeys'&&tours411[sub]&&/^\d+$/.test(sub))path419(tours411[sub])
 if(page==='cinema'){
  const loc={January:'ژانویه',February:'فوریه',March:'مارس',April:'آوریل',May:'مه',June:'ژوئن',July:'ژوئیه',August:'اوت',September:'سپتامبر',October:'اکتبر',November:'نوامبر',December:'دسامبر',Japan:'ژاپن',Germany:'آلمان',Canada:'کانادا',France:'فرانسه',Spain:'اسپانیا',Australia:'استرالیا',English:'انگلیسی',Japanese:'ژاپنی'}
  for(const el of main.querySelectorAll('.facts411 dd,.facts411 dd *')){
   for(const node of el.childNodes)if(node.nodeType===3)node.data=node.data.replace(/[A-Za-z]+/g,w=>loc[w]||w)
  }
 }
 if(page==='time'&&/^e\d+$/.test(sub)){
  const i=times44[sub.slice(1)]?.ids?.find(i=>fields416[i])
  const battle=main.querySelector('#chron .battle415')
  if(i&&battle){
   const brief=node418('section','','sheet')
   brief.append(node418('h2','خلاصهٔ نبرد'),node418('p',fields416[i][1]),Object.assign(node418('a','شرح کامل، فرماندهان و نقشه ←','link'),{href:'#item/'+i}))
   battle.replaceWith(brief)
  }
 }
 if(page==='cosmos'&&worldOrder419.includes(sub)){
  const group=clusters419.find(([,ids])=>ids.includes(+sub.slice(1)))
  const n=main.querySelector('.tr-nav span')
  if(n)n.textContent=group[0]+' · '+num(worldOrder419.indexOf(sub)+1)+' از ۳۰'
 }
 reading419()
}
// Some figures are known for a single choice. Only attribute skills the narrative illustrates.
const contributions419={
35:'دورین با نگه داشتن راه‌های بازرگانی غرب، دو جامعهٔ معدن‌کار و گوهرساز را به هم پیوند داد. سپاه او از همان راه به یاری همسایگانش رفت.',
36:'در سریال، شناخت دورین از صخره‌های خازاددوم به او امکان می‌دهد محل استخراج میتریل را بیابد. او برای گرفتن تصمیمی که بر جان معدن‌کاران اثر دارد به دیسا اعتماد می‌کند.',
37:'دیسا برای شناخت لایه‌های سنگ، صدا را در فضای معدن دنبال می‌کند. بازگشت صدا از یک حفره با پژواک سنگ یکپارچه فرق دارد.',
38:'در سریال، میریل میان خواست مردم جزیره و درخواست گالادریل میانجی می‌شود. خودش هم همراه سربازان داوطلب به دریا می‌زند.',
40:'در سریال، آدار از تجربهٔ زندگی اورک‌ها در تاریکی برای طرح‌ریزی حرکت پنهانی زیر زمین استفاده می‌کند.',
41:'نوری رسم کوچ، ردگیری کاروان و پیدا کردن خوراک در طبیعت را از هارفوت‌ها آموخته است. در آغاز، با اشاره و نقاشی روی خاک با غریبه حرف می‌زند.',
42:'آروندیر هم به نشانه‌های روی زمین توجه دارد و هم تیرانداز است. در روستا از پشت‌بام‌ها راه پیشروی اورک‌ها را زیر نظر می‌گیرد.',
96:'فیلم او را هم در نبرد نزدیک با دو تیغه و هم در تیراندازی نشان می‌دهد. برای درمان زخم کیلی به دنبال گیاه آتلاس می‌گردد.',
104:'وایره با بافتن نقش‌ها گذشتهٔ آردا را نگه می‌دارد. همین ویژگی تفاوت کار او را با پیشگویی‌های ماندوس روشن می‌کند.',
105:'در قلمرو ایرمو رؤیا و خیال راهی برای آرامش و الهام‌اند. نام لورین را گاهی برای خود او و گاهی برای باغ‌هایش به کار می‌برند.',
106:'استه زخم و خستگی را درمان می‌کند. چشمه‌های باغ‌های لورین جایی برای تجدید نیروی دیگر والار هم هستند.',
108:'سلاح اصلی تولکاس دست‌های اوست. در والاکوئنتا از چالاکی‌اش در دویدن هم یاد شده است.',
126:'فینوه یکی از سه سفیر الف‌ها بود که پیش از کوچ بزرگ به آمان رفتند. پس از بازگشت، آنچه را دیده بود برای مردمش بازگفت.',
127:'شهرت میریل از ظرافت کار دستش می‌آمد. نقش‌هایی که با سوزن و نخ می‌ساخت جزئیاتی در حد نقاشی داشتند.',
128:'در روایت خاندان فینوه، ایندیس را با موهای روشن و آوازش می‌شناسیم. نام و تبار او در داستان فرزندان فینوه اهمیت دارد.',
129:'فینارفین پس از بازگشت مسئولیت مردمی را پذیرفت که از کوچ منصرف شده بودند. در جنگ خشم نولدور آمان زیر پرچم او جنگیدند.',
131:'نردانل پیکره‌هایی از الف‌ها می‌ساخت که بیننده در نگاه نخست آن‌ها را زنده می‌پنداشت. به ساخت شکل‌های خیالی هم علاقه داشت.',
133:'ماگلور سرایندهٔ سوگ‌نامهٔ نولدور بود. آن آواز از رنج مردمی می‌گفت که خانه‌شان را در غرب ترک کرده بودند.',
134:'کلگورم در آمان همراه اورومه شکار می‌کرد و زبان جانوران را می‌فهمید. هوان را نیز در همان روزگار از اورومه گرفت.',
135:'تسلط بر گذرگاه‌های کوهستان آبی، کارانتیر را در موقعیتی قرار داد که از دادوستد میان دورف‌ها و بلریاند سهم ببرد.',
136:'کوروفین در میان پسران فئانور به هنر دست و شباهتش به پدر شهرت داشت. او زبان دورف‌ها را هم نزد آنان آموخت.',
142:'آردل به اسب‌سواری و شکار در جنگل علاقه داشت و در آمان با پسران فئانور هم‌سفر می‌شد. در گوندولین از همین آزادی محروم مانده بود.',
145:'ایدریل خطر را پیش از محاصره جدی گرفت. برای پنهان ماندن راه فرار ساخت آن را به گروهی از افراد مورد اعتمادش سپرد.',
147:'آیگنور و برادرش از بلندی‌های دورتونیون بر راه‌های ورودی از دشت شمال نظارت می‌کردند.',
148:'اورودرت سال‌ها پیش از پادشاهی، نگهبان برج میناس تیریت در بلریاند بود. این برج با پایتخت دوران سوم گوندور هم‌نام است.',
149:'در داستان گویندور، فیندویلاس از نخستین کسانی است که بازگشتهٔ فرسوده از اسارت را می‌شناسد. لقب او نزد گویندور به گل و روشنایی خورشید اشاره دارد.',
150:'مائگلین در شناخت رگه‌های فلز و ساخت جنگ‌افزار مهارت داشت. معادن او در کوه‌های گرداگرد شهر اهمیت دفاعی پیدا کردند.',
154:'دیور از سوی پدر به خاندان بئور و از سوی مادر به خاندان تینگول و ملیان می‌رسید. این دو شاخه در نسل الوینگ به خاندان ائارندیل پیوستند.',
159:'ائول فلزی سیاه، سخت و در عین حال انعطاف‌پذیر ساخت که آن را گال‌وُرن می‌نامید. خودش در سفر آن را چون زره بر تن می‌کرد.',
160:'بله‌گ کمان بزرگی به نام بلتروندینگ داشت. ردگیری اسیران و گذر پنهانی از کنار نگهبانان هم از مهارت‌های او بود.',
161:'مابلونگ هم با راه‌های جنگل آشنا بود و هم در نبرد بیرون از مرزها تجربه داشت. همراه بله‌گ در نبرد اشک‌های بی‌شمار شرکت کرد.',
162:'دائرون نشانه‌های خط کیرت را برای کندن روی سنگ و چوب سامان داد. آواز و خط دو راه متفاوت ماندن نام او در تاریخ الف‌ها شدند.',
165:'کلبریان از راه مادر به نولدور و از راه پدر به الف‌های سیندار پیوند داشت. خانهٔ او در ریوندل با خانهٔ پدر و مادرش در لورین در ارتباط بود.',
167:'اکتلیون مسئول نگهبانی از آخرین دروازه بود. شناخت نشان‌های خاندان شاهی به او کمک کرد هویت فرستادهٔ اولمو را بسنجد.',
171:'وورونوه هم مسیر دریا را می‌شناخت و هم راه ورود به شهر را. در سفر زمینی مهم‌ترین کارش پرهیز از راه‌های زیر نظر دشمن بود.',
173:'گویندور در اسارت با شیوهٔ جنگ دشمن آشنا شد. از همین رو هنگام بحث در شورای نارگوتروند دربارهٔ برتری شمار و ابزار دشمن هشدار داد.',
175:'بئور میان مردم خود و فینرود ارتباط برقرار کرد و نخستین دانسته‌های انسان‌ها دربارهٔ گذشته و راه سفرشان را برای او بازگفت.',
176:'باراهیر در میدان نبرد به جای دنبال کردن سپاه در حال عقب‌نشینی، حلقه‌ای از مردان مسلح گرد فینرود ساخت تا او را به جای امن برساند.',
177:'املدیر در کوچ از شمال هم باید افراد ناتوان را از کوهستان می‌گذراند و هم برای دفاع از ستون مسافران نگهبان آماده می‌کرد.',
181:'مورون خانه‌اش را زیر فرمان مهاجمان شرقی حفظ کرد. برای نجات تورین به پیمان قدیمی خانواده با شاه دوریات تکیه کرد.',
182:'نیه‌نور در جوانی سواری و سفر در طبیعت را آموخت. برای پیوستن به گروه مادرش لباس یکی از سواران خاندان تینگول را پوشید.',
184:'هور همراه برادرش با نگه داشتن گذرگاه عقب‌نشینی، به سپاه تورگون فرصت داد در نظم از میدان بیرون برود.',
190:'هالت پس از از دست دادن خانواده، دفاع از جمعیت محاصره‌شده و سپس کوچ آن‌ها را هدایت کرد. زنان مسلح نیز در میان محافظانش بودند.',
195:'براندیر درمان را به جنگ ترجیح می‌داد. به احوال نینیل توجه داشت و از نخستین کسانی بود که در بازگرداندن اعتماد او به اطرافیان نقش داشتند.',
208:'آلداریون در کشتی‌سازی و دریانوردی مهارت داشت. برای تأمین چوب ناوگان، در کنار بریدن درختان به کاشت دوبارهٔ آن‌ها هم پرداخت.',
209:'ارندیس از زندگی و کار در زمین‌های داخلی جزیره شناخت داشت. دخترش در همین محیط ادارهٔ خانه‌ای مستقل از کاخ را آموخت.',
210:'آنکالیمه گاهی با پوشش چوپانان در دشت‌ها زندگی می‌کرد تا خواستگارانی که تنها در پی ازدواج با وارث تاج بودند پیدایش نکنند.',
228:'نام شاه به دوربینی و توان دیدن رویدادهای آینده اشاره دارد. او از برج غربی به دریا نگاه می‌کرد، به امید دیدن بادبان‌های الف‌ها.',
230:'آماندیل به سبب سال‌ها حضور در دربار، هم تصمیم‌های شاه را می‌شناخت و هم می‌توانست از نفوذش برای گرد آوردن وفاداران استفاده کند.',
232:'آناریون توانست مدافعان را در دو نقطهٔ کلیدی، میناس آنور و اوزگیلیات، نگه دارد تا ارتش اتحاد از شمال برسد.',
233:'در آواز گیملی دوران دورین با کار چکش بر سندان، سنگ‌تراشی و ساختن تالارهای ستون‌دار به یاد آورده می‌شود.',
236:'اهمیت فرمانروایی او با معدن‌های میتریل پیوند دارد. از زندگی شخصی یا شیوهٔ نبردش گزارش مستقلی در پیوست‌ها نداریم.',
245:'شناخت راه مخفی اره‌بور به ترور امکان داد نقشه و کلید را برای بازماندگان نگه دارد. بعدها همین راه به کار بیلبو آمد.',
248:'تراین برای جنگ با اورک‌ها خاندان‌هایی را گرد آورد که در سرزمین‌های دور از هم می‌زیستند. پس از جنگ مهاجران را به غرب برد.',
258:'میم راه ورود به خانهٔ پنهانی در صخره و خوراکی‌های زیر خاک کوه را می‌شناخت. همراهان تورین برای گذراندن زمستان به این دانسته‌ها نیاز داشتند.',
263:'فیلی و کیلی به سبب جوانی اغلب پیش از گروه برای شناسایی راه می‌رفتند. در مهمانی بگ‌اند هر دو با خود ساز آورده بودند.',
264:'کیلی و فیلی در میان دورف‌ها به تیزبینی شناخته می‌شدند. نزدیک کوه تنها از آن‌ها خواستند راه پلکان و در پنهان را جست‌وجو کنند.',
269:'آشنایی با خط الفی به اوری امکان داد وقایع مهاجرت به موریا را بنویسد. گندالف سال‌ها بعد نوشته‌های آسیب‌دیده را بلند خواند.',
272:'در سفر جنگل، بومبور پس از بیداری از خواب جزئیات ضیافت را بهتر از گذشتهٔ خودش به یاد می‌آورد. روایت او بر تصمیم گروه برای جست‌وجوی روشنایی اثر گذاشت.',
274:'آزوگ با تسلط بر ورودی موریا می‌توانست در زمان دلخواه از دروازه بیرون بیاید. در نبرد آخر نیرویش را برای حمله به ناین از همین راه وارد میدان کرد.',
275:'بولگ گروه‌های پراکندهٔ اورک‌های شمال را زیر یک فرمان گرد آورد و برای نبرد نزدیک گروهی از جنگجویان بزرگ را گرد خود نگه داشت.',
299:'لوبلیا در برابر مصادرهٔ زمینش ایستاد. پس از آزادی از زندان هم توانست با بخشیدن اموالش به بازسازی خانه‌های ویران‌شده کمک کند.',
311:'فردگار از راه‌های فرعی باکلند خبر داشت. فرارش از خانهٔ محاصره‌شده به مردم آن ناحیه فرصت داد زنگ خطر را به صدا درآورند.',
313:'رزی در خانواده‌ای زندگی می‌کرد که خبرهای آبادی را دنبال می‌کردند. از او و پدرش بود که سم فهمید در غیابش چه بر سر خانه و همسایگانشان آمده است.',
320:'مگوت رفت‌وآمد غریبه‌ها را در زمین‌های مرزی خوب تشخیص می‌داد. حتی تام بامبادیل هم او را هابیتی آگاه به خبرهای پیرامون شایر می‌دانست.',
322:'ائورل اسبی را که پدرش هنگام رام کردنش جان باخته بود مهار کرد و فلاروف نامید. این اسب فرمان او را بدون افسار می‌فهمید.',
345:'گریما با انتخاب خبرهایی که به گوش شاه می‌رسید میان او و فرماندهانش فاصله انداخت. نفوذ او از دسترسی دائمی به تالار شاه می‌آمد.',
346:'هاما در تشخیص اینکه چه کسی برای شاه خطرناک است به قضاوت خود تکیه کرد. بعد هم مسئولیت تصمیمش دربارهٔ عصای گندالف را پذیرفت.',
348:'ارکن‌براند پیش از رسیدن سپاه شاه استحکامات هورنبرگ را آماده کرده بود. آشنایی او با وستفولد در جمع کردن نیروهای پراکنده نقش داشت.',
353:'گیلرائن خطر آشکار شدن نام وارث ایسیلدور را می‌دانست و همراه الروند تا بزرگ شدن آراگورن هویت واقعی او را پنهان نگه داشت.',
363:'ایمراهیل در مقام فرماندهٔ سواران، هنگام عقب‌نشینی فارامیر به جای ماندن پشت دروازه برای پوشش نیروهای بازگشته از شهر بیرون تاخت.',
366:'برگوند راه‌های ارگ و آرامگاه شاهان را خوب می‌شناخت. پی‌پین از او آموخت چگونه در شهر هفت‌طبقه راه خود را پیدا کند.',
369:'هالباراد در گرد آوردن تکاوران شمال و رساندن آن‌ها به آراگورن سهم داشت. در میدان نبرد پرچم را برای شناسایی فرمانده بر دوش می‌کشید.',
371:'الادان و الروهیر در تعقیب اورک‌ها و سفر در نواحی ناامن شمال تجربه داشتند. هنگام گذر سپاه از راه مردگان در کنار تکاوران بودند.',
373:'کیریون برای رساندن درخواست کمک چند پیک را جداگانه راهی شمال کرد. همین تدبیر امکان رسیدن پیام را با وجود از دست رفتن بیشتر پیک‌ها حفظ کرد.',
899:'گلدبری نام و نشانی گیاهان کنار آب و فصل‌های رودخانه را می‌شناسد. در خانهٔ او آواز و صدای باران در تجربهٔ هابیت‌ها به هم می‌آمیزند.',
922:'هالدیر برای خبر گرفتن از بیرون لورین سفر می‌کرد و زبان مشترک را آموخته بود. به همین دلیل گفت‌وگو با مسافران به عهدهٔ او افتاد.'
}
for(const [id,body] of Object.entries(contributions419))skills418[id]=[tales413['l'+id].role419,body]

;'use strict'
const AtlasReader413=(()=>{
 const A=tales413, keys=Object.keys(A), standalone=!!document.getElementById('readerOnly413')
 const groups=['آینور و جادوگران','بلریاند','نومه‌نور و الف‌ها','هابیت‌ها و اره‌بور','جنگ حلقه','جهان‌شناسی']
 const norm=s=>unify416(String(s).normalize('NFKD').toLowerCase().replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/[\s\u200c\u064b-\u065f\u0300-\u036fـ‌’-]/g,'').replace(/گاندالف/g,'گندالف').replace(/سا[یئ]رون|سارون|سایورون|ساورون/g,'ساورون').replace(/ایونوه|ایونه|ایونوئه/g,'ایونوه'))
 const digits=n=>Number(n).toLocaleString('fa-IR')
 const hash=k=>!standalone&&k==='lives'?'#people':!standalone&&/^l[0-9]+$/.test(k)?href414(k):!standalone&&k==='cosmos'?'#cosmos':!standalone&&k.startsWith('w')?'#cosmos/'+k:'#stories/'+k, world=k=>k.startsWith('w')
 const txt=(a,m)=>norm([a.name,a.en,a.other,m?'':[a.title,...a.parts.slice(0,a.coreCount||a.parts.length).flatMap(p=>p.slice(1,3))]].join(' '))
 const index=Object.fromEntries(keys.map(k=>[k,txt(A[k],false)]))
 const match=(q,g,mask=false)=>keys.filter(k=>g===-1||A[k].g===g||g===6&&!world(k)).filter(k=>!q||(mask?txt(A[k],true):index[k]).includes(norm(q))).sort((a,b)=>score(b,q)-score(a,q))
 function score(k,q){if(!q)return 0;let a=A[k],n=norm(q);return [a.name,a.en].some(t=>norm(t)===n)?5:txt(a,true).includes(n)?4:norm(a.title).includes(n)?3:a.parts.some(p=>norm(p[1]).includes(n))?2:1}
 const img=k=>standalone?thumbs413[k]:'thumb/face'+k.slice(1)+'.webp'
 const profile=i=>standalone?'':'<a class="tr-btn" href="#item/'+i+'">شناسنامهٔ '+(A['l'+i]?.name||names413[i])+' ←</a>'
 const related=(i)=>A['l'+i]?'<a class="tr-btn" href="'+hash('l'+i)+'">'+A['l'+i].name+'</a>':profile(i)
 function nav(isW){return '<div class="tr-nav">'+(standalone?'':'<a href="#stories">داستان‌ها</a>')+'<a href="'+hash('lives')+'" '+(!isW?'aria-current="page"':'')+'>شخصیت‌ها</a><a href="'+hash('cosmos')+'" '+(isW?'aria-current="page"':'')+'>جهان‌شناسی</a></div>'}
 const badge=k=>world(k)?'<span class="tr-n">'+digits(worldOrder419.indexOf(k)+1)+'</span>':'<img alt="" loading="lazy" src="'+img(k)+'">'
 function tile(k,mask=false){const a=A[k];return '<a class="tr-tile" href="'+hash(k)+'">'+badge(k)+'<span><b>'+a.name+'</b><small>'+(mask?groups[a.g]:world(k)?a.title.split('.')[0]+'.':a.title)+'</small></span></a>'}
 function tree(){
  return '<section class="tr-tree"><h2>از آفریننده تا ساکنان آردا</h2><p>برای خواندن هر شاخه، روی نامش بزنید.</p><a href="#item/689/life">ارو ایلوواتار<small>آفریننده</small></a><i></i><div class="tr-fork"><div><a href="#cosmos/w1">آینور<small>ارواح برخاسته از اندیشهٔ ارو</small></a><i></i><div class="tr-fork"><a href="#cosmos/w2">والار<small>بزرگان آردا</small></a><a href="#cosmos/w3">مایار<small>یاران والار</small></a></div></div><div><a href="#cosmos/w5">فرزندان ارو<small>نخست‌زادگان و پیروان</small></a><i></i><div class="tr-fork"><a href="#cosmos/w5">الف‌ها<small>مقید به عمر جهان</small></a><a href="#cosmos/w5">آدمیان<small>گذرا در جهان</small></a></div></div></div><p>این نمودار نسبت گروه‌ها را نشان می‌دهد. همهٔ آینور وارد جهان نشدند. <a href="#item/101/life">دورف‌ها چگونه پذیرفته شدند؟ ←</a></p></section>'
 }
 let state={text:'',cat:6},wq=''
 function lens(k){
  if(!['w2','w3','w8','w9'].includes(k))return ''
  const rows={
   w2:[[98,'فرمانروایی','مانوه برگزیدهٔ ارو برای ادارهٔ آرداست.'],[112,'موهبت آغازین','ملکور سهم بزرگی از هنرهای دیگر آینور داشت.'],[100,'دامنهٔ عمل','اولمو از راه آب‌ها حتی به دوردست‌ها می‌رسید.']],
   w3:[[730,'نبرد با سلاح','از ائونوه در والاکوئنتا به‌ویژه در کار با سلاح یاد شده است.'],[121,'دفاع','حصار ملیان قرن‌ها از دوریات حفاظت کرد.'],[3,'صنعت و فریب','سائورون با آموزش فن ساخت حلقه‌ها در ارگیون اعتماد به دست آورد.']],
   w8:[[112,'دوران اول','مورگوت در انگباند فرمان می‌راند.'],[3,'دوران دوم','سائورون مرکز قدرت خود را در موردور بنا کرد.'],[950,'دوران سوم','سرکردهٔ نزگول از آنگمار تا پله‌نور فرماندهی کرد.']],
   w9:[[730,'پیام‌آور مانوه','جنگ خشم و فراخواندن سائورون به داوری'],[2,'جادوگر خاکستری','بیدار کردن امید و همراهی با مردمان آزاد'],[12,'جادوگر سفید','از پژوهش دربارهٔ دشمن تا تقلید از او']]
  }[k]
  return '<div class="tr-lens">'+rows.map(([n,t,b])=>'<a href="#item/'+n+'/life">'+badge('l'+n)+'<span><b>'+t+'</b><small>'+b+'</small></span></a>').join('')+'</div>'
 }
 function catalog(w,mask){
  document.title=(w?'جهان‌شناسی':'داستان ۱۵۰ شخصیت')+' | اطلس سرزمین میانه'
  main.innerHTML='<div class="tr-root">'+nav(w)+questionsLink415()+'<div class="tr-intro"><small>کتابخانهٔ اطلس　/　'+(w?'۳۰ فصل':'۱۵۰ شخصیت')+'</small><h1>'+(w?'جهان‌شناسی آردا':'داستان شخصیت‌ها')+'</h1><p>'+(w?'از آفرینش جهان تا پایان جنگ حلقه، بر پایهٔ روایت کتاب‌ها و دست‌نوشته‌های تالکین.':'از سرگذشت هر شخصیت به نقش او در داستان دیگران برسید. متن‌ها پایان داستان را آشکار می‌کنند.')+'</p></div><div class="tr-bar"><input type="search" aria-label="جست‌وجو در متن" id="tr-find" placeholder="'+(w?'جست‌وجو در فصل‌ها':'نام، لقب یا بخشی از روایت')+'">'+(w?'':'<select id="tr-filter" aria-label="گروه داستان‌ها"><option value="6">همهٔ گروه‌ها</option>'+groups.slice(0,5).map((g,j)=>'<option value="'+j+'">'+g+'</option>').join('')+'</select>')+'</div><div class="tr-line"><span id="tr-stat" aria-live="polite"></span><button type="button" id="tr-reset">پاک کردن فیلترها</button></div><div id="tr-list"></div>'+(w&&!mask?tree():'')+'<p class="tr-foot">بازگویی مستقل فارسی بر پایهٔ آثار جی. آر. آر. تالکین و متون تدوین‌شده به کوشش کریستوفر تالکین. عنوان‌های فارسی برای راهنمایی خواننده‌اند. تصویرها از مجموعهٔ تصویرسازی اطلس‌اند.</p></div>'
  const field=document.getElementById('tr-find'),cat=document.getElementById('tr-filter'),reset=document.getElementById('tr-reset')
  field.value=w?wq:state.text;if(cat)cat.value=String(state.cat)
  function draw(){
   if(w)wq=field.value;else state={text:field.value,cat:+cat.value}
   const ks=match(field.value,w?5:state.cat,mask)
   reset.hidden=!field.value&&(w||state.cat===6)
   document.getElementById('tr-stat').textContent=digits(ks.length)+(w?' فصل':' شخصیت')
   document.getElementById('tr-list').innerHTML=ks.length?w?worlds419(ks,k=>tile(k,mask)):'<div class="tr-grid '+(w?'tr-wide':'')+'">'+ks.map(k=>tile(k,mask)).join('')+'</div>':'<p>با این عبارت نتیجه‌ای پیدا نشد. نام کوتاه‌تر یا املای دیگری را امتحان کنید.</p>'
  }
  field.oninput=draw;if(cat)cat.onchange=draw;reset.onclick=()=>{field.value='';if(cat)cat.value='6';draw();field.focus()};draw()
 }
 function read(k,mask,mount){
  const a=A[k],w=world(k),i=+k.slice(1),cat=w?'cosmos':'lives',set=w?worldOrder419:keys.filter(x=>!world(x)),j=set.indexOf(k)
  const title=w?a.name:a.title
  if(mask){main.innerHTML='<div class="tr-root">'+nav(w)+questionsLink415()+'<section class="sheet"><h1>'+a.name+'</h1><p>جزئیات این روایت پایان داستان را فاش می‌کند.</p><button class="pill" data-action="unlock">نمایش داستان</button></section></div>';return}
  if(!mount)document.title=a.name+' | '+(w?'جهان‌شناسی':'سرگذشت')+' | اطلس'
  const allRefs=new Set(a.parts.flatMap(p=>p[3])), pages=keys.filter(x=>world(x)&&A[x].ids.includes(i))
  const parts=a.parts.map(([type,t,b,r],n)=>{
   let paragraph=(a.origins?.[n]?sourceLink415(a.origins[n]):'')+'<p>'+b+'</p><details class="tr-source"><summary>مآخذ این بخش · '+digits(r.length)+'</summary><ul>'+r.map(v=>'<li>'+books413[v]+'</li>').join('')+'</ul></details>'
   return type?'<details class="tr-qa" id="tr-p'+n+'"><summary><small>'+(type===1?'پرسش و پاسخ':type===3?'از نزدیک':(a.mode416||'تحلیل و حدود شواهد'))+'</small>'+t+'</summary>'+paragraph+'</details>':'<section class="tr-part" id="tr-p'+n+'"><h2><em>'+digits(n+1)+'</em>'+t+'</h2>'+paragraph+'</section>'
  }).join('')
  let rel=a.ids.map(related).join('')
  const step=(delta)=>{let b=set[j+delta];return b?'<a class="tr-btn" href="'+hash(b)+'">'+(delta<0?'قبلی · '+A[b].name:'بعدی · '+A[b].name+' ←')+'</a>':''}
  const cross=w?'':pages.length?pages.map(x=>'<a class="tr-btn" href="'+hash(x)+'">'+A[x].name+'</a>').join(''):'<a class="tr-btn" href="#cosmos">همهٔ فصل‌های جهان‌شناسی</a>'
  const container=mount||main
  container.innerHTML='<article class="tr-root tr-read">'+nav(w)+'<div class="tr-heading">'+badge(k)+'<div><small>'+groups[a.g]+'　/　'+digits(j+1)+' از '+digits(set.length)+'</small><h1>'+a.name+'</h1>'+(w?'':'<bdi dir="ltr">'+a.en+'</bdi>')+'</div></div><p class="tr-sub">'+(w?a.title:title)+'</p><div class="tr-links">'+(w?'':profile(i))+'<a href="'+hash(cat)+'" class="tr-btn">فهرست '+(w?'فصل‌ها':'شخصیت‌ها')+'</a><button type="button" class="tr-btn" id="tr-open" aria-pressed="false">باز کردن پاسخ‌ها</button></div><details class="tr-toc"><summary>در این '+(w?'فصل':'سرگذشت')+' · '+digits(a.parts.length)+' بخش و '+digits(allRefs.size)+' مأخذ</summary>'+a.parts.map((p,n)=>'<button data-idx="'+n+'">'+p[1]+'</button>').join('')+'</details>'+(k==='w1'?tree():lens(k))+parts+(rel?'<h2>'+(k==='w2'?'والار، ملکور و سرگذشت‌های مرتبط':'بیشتر بخوانید')+'</h2><div class="tr-links">'+rel+'</div>':'')+(cross?'<h2>در جهان‌شناسی</h2><div class="tr-links">'+cross+'</div>':'')+'<div class="tr-links tr-bottom">'+step(-1)+step(1)+'</div></article>'
  if(mount){
   const article=mount.firstElementChild
   article.classList.add('bio415')
   article.querySelector('.tr-nav').remove()
   article.querySelector('.tr-heading').outerHTML='<h2>سرگذشت '+a.name+'</h2>'
   const links=article.querySelector('.tr-links')
   for(const a of links.querySelectorAll('a'))a.remove()
   const bot=article.querySelector('.tr-bottom')
   if(bot)bot.remove()
   const back=document.createElement('button')
   back.className='tr-btn';back.textContent='بازگشت به بالای شناسنامه ↑'
   back.onclick=()=>main.querySelector('.entryTitle').scrollIntoView({block:'center'})
   article.append(back)
  }
  if(!standalone)reading414(k,a)
  const btn=document.getElementById('tr-open'), questions=[...container.querySelectorAll('.tr-qa')]
  btn.hidden=!questions.length
  const refresh=()=>{const all=questions.every(d=>d.open);btn.textContent=all?'بستن پاسخ‌ها':'باز کردن پاسخ‌ها';btn.setAttribute('aria-pressed',String(all))}
  questions.forEach(d=>d.ontoggle=refresh)
  btn.onclick=()=>{const on=questions.some(d=>!d.open);questions.forEach(d=>d.open=on);refresh()}
  container.querySelector('.tr-toc').onclick=e=>{let n=e.target.dataset.idx;if(n==null)return;const d=document.getElementById('tr-p'+n);if(d.closest('.parallel415'))d.closest('.parallel415').open=true;if(d.tagName==='DETAILS')d.open=true;e.target.closest('details').open=false;d.tabIndex=-1;d.focus({preventScroll:true});d.scrollIntoView({block:'start'})}
 }
 function route(sub,mask=false){
  if(sub==='cosmos'||sub==='lives')catalog(sub==='cosmos',mask)
  else if(Object.prototype.hasOwnProperty.call(A,sub))read(sub,mask)
  else return false
  return true
 }
 function finish(){
  if(page==='people'||page==='stories'&&!main.querySelector('.tr-root')){
   const h=main.querySelector('h1')
   h?.insertAdjacentHTML('afterend','<div class="flow picks">'+(page==='people'?'<button type="button" id="full415" class="chip" aria-pressed="'+(location.hash==='#people/full')+'">دارای سرگذشت مفصل · ۱۵۰</button>':'<a class="chip" href="#people">شخصیت‌ها</a>')+'<a class="chip" href="#cosmos">جهان‌شناسی</a><a class="chip" href="#cosmos/questions">رازها و پرسش‌ها</a></div>')
   if(location.hash==='#people/full')show()
  }
  if(page==='atlas'&&innerWidth<=740&&document.getElementById('viewport')&&!main.querySelector('.map413')){
   const vp=document.getElementById('viewport'),setup=document.createElement('details')
   setup.className='map413';setup.innerHTML='<summary>انتخاب مسیر و ابزار نقشه</summary>'
   const nodes=main.querySelectorAll('.maplinks411,#regionPick,.mapTools,.mapOpts45')
   vp.before(setup);nodes.forEach(el=>{if(!el.contains(setup))setup.append(el)})
  }
  if(page==='item'&&!protect()){
   const id=+location.hash.split('/')[1]
   if(data[id]?.[0]==='مکان'){
    const links=episodes47.flatMap((e,j)=>e.ids.includes(id)?[a411('cinema/ep'+(j+1),'فصل '+num(e.s+1)+' · قسمت '+num(e.j+1))]:[])
    if(links.length)(main.querySelector('.center')||main).insertAdjacentHTML('beforeend',flow411(links.join(''),'این مکان در حلقه‌های قدرت'))
   }
  }
  if(page==='item'){
   const i=+location.hash.split('/')[1],k='l'+i,a=A[k],pages=keys.filter(x=>world(x)&&A[x].ids.includes(i))
   const pad=main.querySelector('.card .pad'),target=pad?.querySelector('.entryTitle')||pad?.querySelector('h1')
   if(!pad||(!a&&!pages.length))return
   let h='<div class="tr-links tr-direct">'+(a&&!protect()?'<button id="biolink415" class="tr-btn">سرگذشت در همین صفحه ↓</button>':'')+'<a class="tr-btn" href="'+hash(i===43?'w21':pages[0]||'cosmos')+'">جهان‌شناسی</a></div>'
   if(target)target.insertAdjacentHTML('afterend',h);else pad.insertAdjacentHTML('afterbegin',h)
  }
 }
 function lookup(q,pg,mask){
  if(!q||!['search','stories'].includes(pg))return []
  const wh=typeof wars414==='undefined'?[]:wars414.filter(w=>warHit414(w,q))
  const wl=wh.length?[flow411(wh.map(w=>a411('wars/'+w[0],w[2])).join(''),'جنگ‌ها')]:[]
  const hits=match(q,-1,mask);if(!hits.length)return wl
  return [...wl,'<details class="tr-hits" '+(hits.length<=3?'open':'')+'><summary>سرگذشت و جهان‌شناسی · '+digits(hits.length)+' مدخل</summary><div class="tr-links">'+hits.map(k=>'<a class="tr-btn" href="'+hash(k)+'">'+A[k].name+'</a>').join('')+'</div></details>']
 }
 function embed(i){
  const target=main.querySelector('#body410-0')||main.querySelector('.part45')
  if(!target||target.querySelector('.bio415'))return
  const slot=document.createElement('div')
  target.prepend(slot)
  read('l'+i,false,slot)
  const open=()=>{
   if(target.hidden)target.previousElementSibling.querySelector('.fold47')?.click()
   slot.firstElementChild.scrollIntoView({block:'start'})
  }
  main.querySelector('#biolink415')?.addEventListener('click',open)
  if(location.hash.endsWith('/life'))requestAnimationFrame(()=>{if(slot.isConnected)open()})
 }
 return {route,finish,lookup,embed}
})()

if(typeof features!=='undefined'){
 features.cosmos=['جهان‌شناسی','۳۰ فصل از آفرینش تا پایان دوران‌ها','M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5Z M4 4l2 2m12 12 2 2M20 4l-2 2M6 18l-2 2',sub=>{
   if(sub==='questions'){questions415();return}
   AtlasReader413.route(/^w(?:[1-9]|[12][0-9]|30)$/.test(sub||'')?sub:'cosmos',protect())
 }]
}

;'use strict'
const $=id=>document.getElementById(id), main=$('main'),box=$('box'),num=n=>n.toLocaleString('fa-IR'),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
const glyph={home:'M3 10L12 3L21 10V21H15V14H9V21H3Z',menu:'M3 6h18M3 12h18M3 18h18',
search:'M20 20l-5-5 M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0',
sun:'M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
moon:'M20 15A9 9 0 0 1 9 3a9.4 9.4 0 1 0 11 12Z',
people:'M15 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M3 21v-2a6 6 0 0 1 6-5h4a6 6 0 0 1 6 5v2M18 4q5 3 0 7m1 3q3 1 3 5',
places:'M2 19l7-13 5 9 3-5 5 9H2ZM6 12l3 1 2-2m6-7v2M15 5h4',
stories:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5Q16 3 12 6v14',
world:'M16 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M22 14a7 7 0 1 1-14 0 7 7 0 1 1 14 0',
quotes:'M3 13q0-7 7-9v3q-4 2-4 5h4v7H3ZM14 13q0-7 7-9v3q-4 2-4 5h4v7h-7Z',
archive:'M3 4H21V20H3ZM3 17l6-6 5 5 3-3 4 4M18 9a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
close:'M6 6l12 12M18 6L6 18',next:'M15 5l-7 7 7 7',prev:'M9 5l7 7-7 7'}
const ico=(i,z=21)=>'<svg width="'+z+'" height="'+z+'" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+glyph[i]+'"/></svg>'
const sections={home:['خانه'],people:['شخصیت‌ها','چهره‌ها و نسبت‌ها'],places:['مکان‌ها','نقشه و قلمروها'],stories:['داستان‌ها','ترتیب وقایع و ارتباط‌ها'],world:['دانشنامه','حلقه‌ها، اشیا و تاریخ'],quotes:['نقل‌قول‌ها','دیالوگ‌ها و ترجمه‌ها'],archive:['گالری','همهٔ تصاویر و منابع']}
for(let [k,f] of Object.entries(features)){sections[k]=f.slice(0,2);glyph[k]=f[2]}
const titles=Object.keys(sections),keys=Object.keys(photos).sort((a,b)=>(parseInt(a)||0)-(parseInt(b)||0)),works=['حلقه‌های قدرت','هابیت','ارباب حلقه‌ها','شکار گالوم']
const rel={61:['61l','61r'],62:['62r','62s'],73:['73x','73a'],74:['74x','74a'],85:['5l','6l'],88:['5r','4r','21l'],89:['1l','22l'],90:['17h','11h'],91:['14h','23l'],92:['9h','10l'],93:['2r','2h'],94:['48r','4l'],95:['11h','11l'],97:['0r','0l']}
const byId=i=>profileImages[i]||extraPhotos[i]||rel[i]||['r','h','l','x'].map(t=>i+t).filter(k=>photos[k]), name=k=>picTitle(k),titleOf=i=>stories[i][0].split(' · ').slice(0,2).join(' · ')
const focal={'0h':32,'0l':30,'1h':23,'1r':43,'2h':62,'3h':49,'4r':69,'5r':69,'7l':69,'8r':56,'9l':43,'10h':43,'11h':60,'12h':58,'13h':70,'13l':40,'14h':31,'15h':40,'17h':64,'19h':33,'20h':72,'24l':53,'25l':43,'26l':36,'28l':30,'30l':62,'33l':49,'33r':43,'35r':51,'37r':65,'38r':65,'41r':72}
const img=(k,alt='',eager=false)=>'<img style="--x:'+(focal[k]||50)+'%" '+(eager?'':'loading="lazy"')+' decoding="async" src="'+(eager?'img/':'thumb/')+k+'.webp" alt="'+esc(alt||name(k))+'">'
const ext=(url,txt)=>'<a class="link" rel="noopener noreferrer" target="_blank" href="'+esc(url)+'">'+txt+' <svg class="go45" aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M15 5 L8 12 L15 19"/></svg></a>'
const clean=s=>unify416(String(s).normalize('NFKD').replace(/[٠-٩۰-۹]/g,c=>String(c.charCodeAt(0)&15)).replace(/\s+(XII|XI|IX|VIII|VII|VI|IV|V|III|II|X|I)(?=\s|$|\()/gi,(_,n)=>String(['','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'].indexOf(n.toUpperCase()))).replace(/[\u0300-\u036f\u064B-\u065f]/g,'').replace(/ي|ى/g,'ی').replace(/ك/g,'ک').replace(/[\s‌’'ـ-]/g,'').toLowerCase().replace(/اسپیگل/g,'اسمیگل').replace(/گاندالف/g,'گندالف').replace(/سایرون|سارون/g,'ساورون'))
function theme(n){document.documentElement.dataset.theme=n;let dark=n==='dark';$('mode').innerHTML=ico(dark?'sun':'moon');$('mode').title=dark?'حالت روز':'حالت شب';$('mode').setAttribute('aria-label',$('mode').title)}
theme(document.documentElement.dataset.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'))
$('mode').onclick=()=>{let n=document.documentElement.dataset.theme==='dark'?'light':'dark';theme(n);try{localStorage.atlasTheme=n}catch{}}
$('find').innerHTML=ico('search')
let archiveList=[];let page='',group='',slides=[],at=0
const searchbar='<label class="searchbar">'+ico('search')+'<input type="search" id="q" autocomplete="off" placeholder="نام فارسی یا انگلیسی را بنویسید" aria-label="جست‌وجو"></label>'
const anchor=i=>'#item/'+i
function home(){
 main.innerHTML='<section class="hero">'+img('48r','نومه‌نور',true)+'<h1>اطلس سرزمین میانه</h1><p>از بیداری الف‌ها تا پایان سفر حلقه</p><form id="start" style="width:min(430px,100%)">'+searchbar+'</form></section><div class="journeys"><a href="#atlas/0,0,0">'+img('51l')+'<span><small>مسیر اول · از شایر تا کوه هلاکت</small><strong>سفر فرودو و سم</strong></span>'+ico('next')+'</a><a href="#atlas/0,1,0">'+img('52h')+'<span><small>مسیر دوم · از شایر تا اره‌بور</small><strong>بیلبو و دورف‌ها</strong></span>'+ico('next')+'</a><a href="#atlas/6,-1">'+ico('atlas',34)+'<span><small>'+num(charts.length)+' نقشه و '+num(trips.length)+' مسیر</small><strong>همهٔ سرزمین‌ها</strong></span>'+ico('next')+'</a></div><div class="line"><h2>کاوش در اطلس</h2></div><div class="grid paths">'+['people','actors','network','compare','tree','time','world','places','books','refs','stories','quotes','archive','saved','settings','road'].map(k=>'<a class="tile" href="#'+k+'"><span>'+ico(k,29)+'</span><div><h3>'+sections[k][0]+'</h3><small>'+sections[k][1]+'</small></div><b>'+ico('next',16)+'</b></a>').join('')+'</div><div class="line"><h2>یک شخصیت، چند چهره</h2><a href="#people/shared" class="link">همهٔ مشترک‌ها ←</a></div><div class="grid">'+[0,1,3].map(i=>'<a class="sample" href="'+anchor(i)+'">'+img(i+'r')+'<span><b>'+data[i][1]+'</b><small dir="ltr">'+data[i][2]+'</small></span>'+img(i+'l')+'</a>').join('')+'</div><div id="instant"></div>'
 document.querySelector('.journeys').insertAdjacentHTML('afterend','<a class="faceIntro" href="#archive/portraits"><div><small>نگارخانهٔ اطلس</small><strong>چهره‌های اطلس</strong><span>' + num(atlasKeys.length) + ' پرترهٔ ساخته‌شده با هوش مصنوعی ←</span></div><div class="medallions">'+[209,134,233].map(i=>img(portraitKey(i))).join('')+'</div></a>')
 document.querySelector('.faceIntro').insertAdjacentHTML('beforebegin','<a class="views42" href="#archive/views">'+img('land'+land42[1])+'<div><small>مناظر اطلس</small><strong>چشم‌اندازهای سرزمین میانه</strong><span>' + num(keys.filter(isView).length) + ' تصویرسازی با هوش مصنوعی ←</span></div></a>')
 document.querySelector('.views42').insertAdjacentHTML('beforebegin','<a class="release43" href="#actors"><div><small>نسخهٔ ۴.۱۲</small><strong>چهره‌ها و نقش‌ها</strong><span>'+num(Object.keys(actors43).length)+' بازیگر و نقش‌هایشان ←</span></div><div>'+face43("0.12")+face43("6.0")+'</div></a>'+today43())
 home44();resumeBox();$('start').onsubmit=e=>{e.preventDefault();location.hash='search/'+encodeURIComponent($('q').value)}
 let suggest=$('instant');$('start').after(suggest)
 $('q').oninput=()=>{let q=clean($('q').value);suggest.replaceChildren();if(!q)return
 suggest.innerHTML=matches(q).slice(0,4).map(i=>'<a href="'+anchor(i)+'">'+data[i][1]+' · '+data[i][2]+(twins46[i]?' · '+twins46[i]:'')+'</a>').join('')+'<button class="link" id="more">جست‌وجو در همهٔ بخش‌ها ←</button>'
 $('more').onclick=()=>$('start').requestSubmit()}
}
function photoButtons(i,full=false){
 const a=byId(i).slice(0,3)
 return '<div class="pics '+(isFace(a[0])?'faceCover'+(full?' fullFace':''):a.length>1?'multi':'')+'">'+a.map(k=>'<button onclick="openPic(\''+k+'\','+i+')" aria-label="'+esc((i>=88&&i<=92)||i===85?name(k):(isFace(k)||isView(k))?'تصویرسازی با هوش مصنوعی':k.startsWith('v')?photos[k][0]:photos[k][3])+ ' · بزرگ‌نمایی '+esc(name(k))+'">'+img(k,'',full)+'<span>'+esc((i>=88&&i<=92)||i===85?name(k):(isFace(k)||isView(k))?'تصویرسازی با هوش مصنوعی':k.startsWith('v')?photos[k][0]:photos[k][3])+'</span></button>').join('')+'</div>'
}
function card(i,full=false){
 let [type,n,en,tags,p]=data[i]
 return '<article class="card">'+(byId(i).length?photoButtons(i,full):seal(i))+'<div class="pad">'+saveButton("i"+i)+(full?'<h1 class="entryTitle">'+n+'</h1>':'<h3><a href="'+anchor(i)+'">'+n+'</a></h3>')+'<small dir="ltr">'+en+'</small>'+(full?'':hint46(i))+hidden('<p>'+p+'</p>')+(full?'<div class="tag">'+tags.replace(/،\s*/g,'، ')+'</div>':'<a class="link" href="'+anchor(i)+'">مشاهده ←</a>')+'</div></article>'
}
const matches=q=>{
 if(!q)return quick.map((x,i)=>i)
 q=clean(q);const groups=[[],[],[],[],[],[]]
 for(let i=0;i<quick.length;i++){
  const alt=names46[i]||[];if(!quick[i].includes(q)&&!alt.some(n=>n.includes(q)))continue
  const a=clean(data[i][1]),b=clean(data[i][2])
  const rank=(a===q||b===q)?0:alt.includes(q)?1:(a.startsWith(q)||b.startsWith(q))?2:alt.some(n=>n.startsWith(q))?3:(a.includes(q)||b.includes(q))?4:5
  groups[rank].push(i)
 }
 const norm=s=>s.trim().toLowerCase().replace(/[ي]/g,'ی').replace(/ك/g,'ک').replace(/[‌ ]/g,'')
 const raw=$('q')?.value||''
 if(raw&&clean(raw)===q){
  const exact=i=>data[i].slice(1,3).some(x=>norm(x)===norm(raw))
  groups[0].sort((a,b)=>Number(exact(b))-Number(exact(a)))
 }
 return groups.flat()
}
function story(i,opened=false){
 let [t,en,p,a,pics,links]=stories[i]
 return '<details class="story" id="s'+i+'" '+(opened?'open':'')+'><summary>'+img(pics[0])+'<div><small>'+t.split(' · ')[0]+' · '+t.split(' · ').slice(2).join(' · ')+'</small><h3>'+t.split(' · ')[1]+'</h3></div></summary><div class="pad"><small dir="ltr">'+en+'</small><p>'+p+'</p><aside>'+a+'</aside><div class="flow">'+pics.map(k=>'<a class="chip" href="'+anchor(k==='hunt'?13:parseInt(k))+'">'+(k==='hunt'?'اسمیگل':name(k))+'</a>').join('')+'</div><div class="flow">'+links.map(([n,h])=>ext(h,n)).join('')+'</div>'+(i<9?'<a href="#stories/'+(i+1)+'">ادامه · '+titleOf(i+1)+' ←</a>':'')+'</div></details>'
}
function quote(j){
 let [i,n,fa,en,s]=quotes[j],key=filmKey(n,i<3?0:i<6?1:2),k=photos[key]?key:null
 return '<article class="quote">'+saveButton("q"+j)+'<div class="person">'+(k?img(k):ico('quotes',36))+'<div><b>'+(n<0?'فینرود':'<a href="'+anchor(n)+'">'+data[n][1]+'</a>')+'</b><br><small>'+titleOf(i)+'</small></div></div>'+hidden('<blockquote>«'+fa+'»</blockquote><div class="en">'+en+'</div>')+'<div class="line"><a href="#stories/'+i+'" class="link">داستان اثر</a>'+ext(sources[s],'متن مرجع')+'</div></article>'
}
function review(k){
 let p=photos[k]
 return '<article class="archive card '+(isFace(k)?'faceCard':'')+'"><button onclick="openPic(\''+k+'\')">'+img(k)+'</button><div class="pad">'+saveButton("p"+k)+'<h3>'+name(k)+'</h3><small>'+esc(k.startsWith('v')||p[4]==='TMDB'?p[0]:p[3]||name(k))+'</small><br><small>'+((isFace(k)||isView(k))?'تصویرسازی با هوش مصنوعی':esc(p[4])+' · '+kind(k))+'</small>'+credit45(k)+linksFor(k)+'<div>'+((isFace(k)||isView(k))?'':ext(p[2],'منبع عکس'))+'</div></div></article>'
}
function openPic(k,i,selection){
 slides=selection?[...new Set(selection)]:i===undefined?(page==='archive'?archiveList.slice():[k]):[...new Set([...byId(i),...(featured43[i]||[]),...(photoIndex[i]||[]).filter(x=>!duplicate49.has(x))])];if(!slides.includes(k))slides=[k];at=slides.indexOf(k);light();box.showModal()
}
function light(step=0){
 box.scrollTop=0;at=(at+step+slides.length)%slides.length;let k=slides[at],p=photos[k]
 $('inside').innerHTML='<div class="line"><strong>'+name(k)+'</strong><button class="icon" autofocus onclick="box.close()" aria-label="بستن">'+ico('close')+'</button></div>' +img(k,name(k),true)+detailPortrait46(k)+(credits43[k]?'<div class="caption43">'+credits43[k].map(([i,r])=>linkId(i)+roleLabel43(r)).join('<br>')+'</div>':'')+'<div class="line"><button class="icon" aria-label="قبلی" '+(slides.length===1?'disabled':'')+' onclick="light(-1)">'+ico('prev')+'</button><b>'+(p[3]||name(k))+' · '+num(at+1)+' از '+num(slides.length)+'</b><button class="icon" aria-label="بعدی" '+(slides.length===1?'disabled':'')+' onclick="light(1)">'+ico('next')+'</button></div><div class="pad"><small>'+((isFace(k)||isView(k))?'تصویرسازی با هوش مصنوعی':esc(p[4])+' · '+kind(k))+'</small>'+linksFor(k)+'<div class="flow">'+((isFace(k)||isView(k))?'':ext(p[2],'منبع عکس'))+'<a class="link" id="file47" download href="img/'+k+'.webp">ذخیرهٔ تصویر <svg class="go45" aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M15 5 L8 12 L15 19"/></svg></a>' +(isFace(k)?faceReference(k):provenance(k))+(p[5]?ext(p[5],'مرجع مقایسه'):'')+'</div></div>'
 download47(k)
}
let firstTouch=null
box.addEventListener('touchstart',e=>{firstTouch=e.touches.length===1&&e.target.tagName==='IMG'?[e.touches[0].clientX,e.touches[0].clientY]:null},{passive:true})
box.addEventListener('touchend',e=>{if(!firstTouch||!e.changedTouches.length)return;let [x,y]=firstTouch;firstTouch=null;let dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)>48&&Math.abs(dx)>1.5*Math.abs(dy))light(dx>0?1:-1)},{passive:true})
box.onclick=e=>{if(e.target===box)box.close()};box.onkeydown=e=>{if(!$('inside').querySelector('img')||e.target.matches('input,textarea'))return;if(e.key==='ArrowRight')light(-1);if(e.key==='ArrowLeft')light(1)}
const performerTerms413=new Map()
for(const [fa,en] of [...Object.values(actors43),...talents412.map(([en,fa])=>[fa,en])]){
 if(!en||!fa)continue
 performerTerms413.set(clean(fa),clean(en))
}
function results(q,pg,work){
 if(pg==='search')q=performerTerms413.get(q)||q
 let out=[],leading410=0
 if(pg==='archive')return (archiveList=(group===atlasMark||group.startsWith('برداشت از')?atlasKeys:keys).filter(k=>chooseCategory(k,group)&&(!$('origin')?.value||photos[k][4]===$('origin').value)&&(!work||photos[k][0]===work)&&mediaTerms[k].includes(q))).map(k=>()=>review(k))
 if(!['stories','quotes'].includes(pg))for(let i of matches(q)){
  let [t,n,en,w]=data[i]
  if(pg==='people'&&group!=='روابط'){
   if(!ids43.includes(i)||!accepts43(i))continue
   if($('fresh416')?.getAttribute('aria-pressed')==='true'&&!persons417[i])continue
   if($('full415')?.getAttribute('aria-pressed')==='true'&&!tales413['l'+i])continue
   if(work&&!roles43(i).some(r=>works[group43(r[1])]===work))continue
   if(group==='مشترک‌ها'&&new Set(roles43(i).map(r=>group43(r[1]))).size<2)continue
  }else if(work&&!w.split('،').includes(work))continue
  if(pg==='people'&&group==='روابط'&&t!=='روابط')continue
  if(pg==='world'&&(['شخصیت','روابط','مکان'].includes(t)||group&&group!==t))continue
  if(pg==='places'&&t!=='مکان')continue
  if(pg==='search'&&q&&(clean(n)===q||clean(en)===q||names46[i]?.includes(q)))leading410++
  out.push(()=>card(i))
 }
 if(pg==='stories'||pg==='search'&&q)stories.forEach((s,i)=>{if((clean(s.slice(0,4).join(' ')).includes(q)||pg==='stories'&&workMatch411(films411[storyFilm411[i]],q))&&(!group||(i===6?group==='شکار گالوم':s[0].startsWith(group))))out.push(story(i))})
 if(pg==='quotes'||pg==='search'&&q)quotes.forEach((r,j)=>{if(clean([r[2],r[3],data[r[1]]?.[1]||'فینرود',titleOf(r[0])].join(' ')).includes(q)&&(!group||titleOf(r[0]).startsWith(group)))out.push(quote(j))})
 if(q&&['stories','search'].includes(pg)&&protect()&&episodeCode410(q))return [a411('cinema/ep'+episodeCode410(q),'حلقه‌های قدرت · جزئیات قسمت برای جلوگیری از افشای داستان پنهان شده است.')]
 if(pg==='search'&&q&&!episodeCode410(q))out.splice(leading410,0,...suggest411(q))
 if(!group&&q&&!episodeCode410(q))out.splice(leading410,0,...AtlasReader413.lookup(q,pg,protect()))
 const eps=episodeResults47(q,pg)
 if(!eps.length)return out
 if(episodeCode410(q))return eps
 if(pg==='stories')return [...out,...eps]
 const count=eps.length
 const panel='<details class="sheet group410"><summary>قسمت‌های مرتبط · '+num(count)+'</summary>'+eps.join('')+'</details>'
 const first=Math.max(1,leading410)
 return out.length?[...out.slice(0,first),panel,...out.slice(first)]:eps
}
const renderRange=(a,start)=>a.slice(start,start+24).map(x=>typeof x==='function'?x():x).join('')
function show(){
 if(page==='search')return search419()
 if(page==='people')sync46()
 let list=results(clean($('q').value),page,$('work')?.value)
 $('count').textContent=num(list.length)+' نتیجه'
 $('results').innerHTML=(page==='stories'?list.join(''):renderRange(list,0))||'<p class="empty">نتیجه‌ای پیدا نشد. <button class="link" onclick="reset()">پاک کردن فیلترها</button></p>'
 afterResults47(list);if(!list.length)suggest417();if(page==='archive')galleryState45();decorate();$('loadMore')?.remove()
 let n=24
 if(page!=='stories'&&list.length>n){let btn=document.createElement('button');btn.className='pill';btn.id='loadMore';btn.textContent='نمایش بیشتر';$('results').after(btn);btn.onclick=()=>{ $('results').insertAdjacentHTML('beforeend',renderRange(list,n));n+=24;if(n>=list.length)btn.remove()}}
}
function reset(){$('fresh416')?.setAttribute('aria-pressed','false');$('full415')?.setAttribute('aria-pressed','false');clear43();group=page==='people'?'شخصیت‌ها':'';$('q').value='';if($('work'))$('work').value='';if($('origin'))$('origin').value='';filters();show()}
function filters(){
 let options={people:['شخصیت‌ها','مشترک‌ها','روابط'],world:['','حلقه','گوهر','سلاح','اشیا','موجودات','نژاد','حکومت','نبرد','زبان و خط','تاریخ','تفاوت'],stories:['',...works],quotes:['',...works.slice(0,3)],archive:['','تصویرسازی',screenTitle43,'فیلم‌ها','سریال','تصویرگری',atlasMark,viewMark,'برداشت از کتاب','برداشت از اقتباس','نمای چند سوژه','تصویر مرتبط','پوستر','نمای اثر','اقتباس','قاب قسمت‌ها','تبلیغاتی','منشأ نامطمئن','بازآفرینی پرجزئیات','کیفیت بالا','آرشیو قدیمی',]}[page]||[]
 $('filters').innerHTML=options.map(o=>'<button class="chip '+(o===group?'active':'')+'">'+(o||'همه')+'</button>').join('')
 Array.from($('filters').children).forEach((b,i)=>b.onclick=()=>{group=options[i];if(page==='archive'&&[atlasMark,viewMark,'برداشت از کتاب','برداشت از اقتباس'].includes(group)){$('work').value='';$('origin').value=''}filters();show()})
 if(page==='archive')galleryFilters45();if(page==='people')$('filters').children[1].textContent='مشترک بین آثار'
}
function detail(i){
 remember43(i);lastRead=[i,...lastRead.filter(n=>n!==i)].slice(0,12);savePref('recent',lastRead)
 let links=new Set(),chapters=[];if([2,10,13,17,21].includes(i))chapters.push(6)
 for(let [k,v] of Object.entries(rel))if(v.some(s=>parseInt(s)===i)||+k===i){links.add(+k);v.forEach(s=>links.add(parseInt(s)))}
 stories.forEach((s,j)=>{if(s[4].some(k=>parseInt(k)===i)||(i<98&&s.slice(2,4).join(' ').includes(data[i][1].split(' / ')[0])))!chapters.includes(j)&&chapters.push(j)})
 links.delete(i)
 main.innerHTML='<div class="center"><div class="line" style="margin-top:0"><button class="link" onclick="goBack()">بازگشت</button><small>'+data[i][0]+'</small></div>'+card(i,true)+entry43(i)+'<div class="flow picks">'+(data[i][0]==='شخصیت'?'<a class="pill" href="#compare/'+i+','+(i===1?0:1)+'">مقایسه</a>':'')+familyLinks(i)+mapLinks(i)+readingLinks(i)+'</div>'+dossier(i)+loreView(i)+panelPhotos(i)+(links.size?'<div class="line"><h2>پیوندهای مرتبط</h2></div><div class="flow">'+[...links].map(x=>'<a class="chip" href="'+anchor(x)+'">'+data[x][1]+'</a>').join('')+'</div>':'')+(chapters.length?'<div class="line"><h2>در داستان‌ها</h2></div>'+chapters.map(j=>story(j)).join(''):'')+quotes.map((q,j)=>q[1]===i?quote(j):'').join('')+'</div>'
}
function goBack(){if(history.state?.inside)history.back();else location.hash='home'}
function arrange45(){
 for(const dd of main.querySelectorAll('.dossier dd')){
  if(dd.children.length>1&&Array.from(dd.childNodes).every(n=>n.nodeType===3?!n.textContent.trim():n.matches?.('a.chip')))dd.classList.add('lattice45')
 }
}
function draw45(){
 main.classList.remove('comparing45')
 closeMenu();if(!/^#atlas(?:\/|$)/.test(location.hash))main.classList.remove("fullmap");if(box.open)box.close()
 let [k,sub]=location.hash.slice(1).split('/');let sameMap=page==='atlas'&&k==='atlas',oldY=scrollY;page=titles.includes(k)||['item','search'].includes(k)?k:'home'
 $('nav').innerHTML=['home','people','actors','atlas','compare','network','tree','time','world','places','books','refs','stories','quotes','archive','saved','settings','road'].map(t=>'<a class="'+(page===t?'active':'')+'" href="#'+t+'">'+sections[t][0]+'</a>').join('')

 scrollTo(0,0);document.title=(sections[page]?.[0]||'جست‌وجو')+' | اطلس سرزمین میانه'
 pageMeta();if(unlocked!==page)unlocked=''
 reveal=unlocked===page
 if(page!=='atlas'){travelling=-1;clearTimeout(playTimer)}if(guardPage())return
 if(page==='stories'&&AtlasReader413.route(sub,protect()))return
 if(page==='home')return home()
 if(features[page]){features[page][3](sub);if(page==='books'&&sub!==undefined&&!protect()){let d=main.querySelectorAll('details')[+sub];if(d){d.open=true;d.scrollIntoView()}}if(page==='settings')readerSettings();if(sameMap)scrollTo(0,Math.min(oldY,$('viewport')?.getBoundingClientRect().top||0));return}
 if(page==='item'){return data[+sub]?(detail(+sub),arrange45()):home()}
 group=page==='people'?(sub==='shared'?'مشترک‌ها':'شخصیت‌ها'):page==='archive'&&sub==='portraits'?atlasMark:page==='archive'&&sub==='views'?viewMark:''
 let hint={quotes:'برگردان فارسی ۱۰۰ گزیدهٔ کوتاه از گفت‌وگوها · ترجمهٔ مستقل اطلس',stories:'به ترتیب رویدادها · با باز کردن هر بخش، داستان فاش می‌شود.',archive:'پرتره‌ها و مناظر اطلس با هوش مصنوعی ساخته شده‌اند. برای مشاهدهٔ جزئیات، تصویر را باز کنید. تصاویر معرفی شامل پوستر و ترکیب‌های تبلیغاتی‌اند. برچسب منبع، زمان سکانس یا هویت همهٔ چهره‌ها را تأیید نمی‌کند.',people:'پرتره‌ها تصویرسازی با هوش مصنوعی هستند. برای مشاهدهٔ تصاویر مرتبط و مقایسه، پرونده را باز کنید.'}
 main.innerHTML='<h1>'+(sections[page]?.[0]||'جست‌وجو')+'</h1><p class="muted">'+(hint[page]||'')+'</p>'+(page==='places'?'<a class="pill" href="#atlas">نقشهٔ سرزمین‌ها و مسیر سفرها ←</a> <a class="link" href="#archive/views">مناظر اطلس</a>' :'')+'<div class="actions">'+searchbar+(page==='archive'?'<select id="work" aria-label="گالری فیلم"><option value="">همهٔ تصاویر</option>'+[...new Set(keys.filter(k=>!!stills43[k]||k.startsWith('v')||collection[k]?.[4]==='TMDB').map(k=>photos[k][0]))].map(n=>'<option>'+n+'</option>').join('')+'</select>':['people','places'].includes(page)?'<select id="work" aria-label="اثر"><option value="">همهٔ آثار</option>'+(page==='people'?works.slice(0,3):[...new Set([...works.slice(0,3),...data.filter(x=>x[0]==='مکان'&&!x[3].includes('،')).map(x=>x[3])])]).map(x=>'<option>'+x+'</option>').join('')+'</select>':'')+'</div><div id="filters" class="flow"></div><p class="muted count" id="count" aria-live="polite"></p><div id="results" class="'+(page==='stories'?'center':'grid '+(page==='archive'?'archive':''))+'"></div>'
 if(page==='archive'){
  $('work').insertAdjacentHTML('afterend','<select id="origin" aria-label="منبع تصویر"><option value="">همهٔ منابع</option>'+[...new Set(keys.map(k=>photos[k][4]))].sort((a,b)=>a.localeCompare(b,'fa')).map(s=>'<option>'+esc(s)+'</option>').join('')+'</select>')
  $('origin').onchange=show
  $('work').parentNode.classList.add('archiveControls')
 }
 if(page==='archive'&&sub){try{const work=decodeURIComponent(sub);if(Array.from($('work').options).some(o=>o.value===work))$('work').value=work}catch{}}
 if(page==='search'){try{$('q').value=decodeURIComponent(sub||'')}catch{}$('q').focus({preventScroll:true})}
 $('q').oninput=show;if($('work'))$('work').onchange=()=>{if(page==='archive'&&$('work').value&&[atlasMark,viewMark,'برداشت از کتاب','برداشت از اقتباس'].includes(group)){group='';filters()}show()};filterPanel43();filters();show();afterPage.forEach(fn=>fn())
 if(!protect()&&page==='stories'&&sub&&$('s'+sub)){$('s'+sub).open=true;$('s'+sub).scrollIntoView()}
}
document.addEventListener('click',e=>{let el=e.target.closest('[data-action]');if(el)actions[el.dataset.action]?.(el)})
reindex();buildIndexes();boot();migrate411();init45();index416();timeIndex416();calendar417();init416();window.onhashchange=()=>{history.replaceState({...history.state,inside:true},'');route()};route()

