;const data=[["شخصیت", "گالادریل", "Galadriel", "حلقه‌های قدرت،هابیت،ارباب حلقه‌ها", "الف نولدور؛ مورفید کلارک در سریال و کیت بلانشت در هر دو سه‌گانه؛ صاحب ننیا، همسر کله‌بورن."], ["شخصیت", "الروند", "Elrond", "حلقه‌های قدرت،هابیت،ارباب حلقه‌ها", "نیمه‌الف؛ رابرت آرامایو در سریال و هوگو ویوینگ در فیلم‌ها؛ فرمانروای ریوندل، پدر آرون و صاحب ویلیا."], ["شخصیت", "گندالف", "Gandalf", "حلقه‌های قدرت،هابیت،ارباب حلقه‌ها،شکار گالوم", "مایا؛ غریبهٔ سریال (دنیل ویمن)، جادوگر فیلم‌ها (یان مک‌کلن). در کتاب‌ها ورود او به سرزمین میانه در دوران سوم است."], ["شخصیت", "سائورون", "Sauron", "حلقه‌های قدرت،هابیت،ارباب حلقه‌ها", "مایا؛ هالبرند و آناتار در سریال، نکرومانسر در هابیت، ارباب تاریکی در فیلم‌ها؛ سازنده حلقه یگانه."], ["شخصیت", "ایسیلدور", "Isildur", "حلقه‌های قدرت،ارباب حلقه‌ها", "پسر الندیل و جد آراگورن؛ ماکسیم بالدری و هری سینکلر."], ["شخصیت", "الندیل", "Elendil", "حلقه‌های قدرت،ارباب حلقه‌ها", "پدر ایسیلدور و آناریون؛ لوید اوون و پیتر مک‌کنزی؛ بنیان‌گذار پادشاهی‌های تبعیدی."], ["شخصیت", "گیل‌گالاد", "Gil-galad", "حلقه‌های قدرت،ارباب حلقه‌ها", "شاه بزرگ الف‌ها؛ بنجامین واکر و مارک فرگوسن؛ عضو اتحاد آخر."], ["شخصیت", "گیردان", "Cirdan", "حلقه‌های قدرت،ارباب حلقه‌ها", "کشتی‌ساز الف؛ بن دنیلز و مایکل الزورث؛ دارنده نخستین ناریا."], ["شخصیت", "بالروگ", "Durins Bane Balrog", "حلقه‌های قدرت،ارباب حلقه‌ها", "مایای آتشین موریا؛ بلای دورین."], ["شخصیت", "بیلبو", "Bilbo Baggins", "هابیت،ارباب حلقه‌ها", "مارتین فریمن و یان هولم؛ یابنده حلقه در غار گالوم."], ["شخصیت", "فرودو", "Frodo Baggins", "هابیت،ارباب حلقه‌ها،شکار گالوم", "الایجا وود؛ حضور کوتاه در هابیت و حامل حلقه در ارباب حلقه‌ها."], ["شخصیت", "لگولاس", "Legolas", "هابیت،ارباب حلقه‌ها", "اورلاندو بلوم؛ پسر تراندویل، عضو یاران حلقه."], ["شخصیت", "سارومان", "Saruman", "هابیت،ارباب حلقه‌ها", "کریستوفر لی؛ رئیس شورای سفید که بعدها به دنبال حلقه می‌رود."], ["شخصیت", "گالوم", "Gollum Smeagol", "هابیت،ارباب حلقه‌ها،شکار گالوم", "اسمیگل پس از کشتن دئاگول حلقه را تصاحب می‌کند. بیلبو آن را در غار می‌یابد. گالوم سپس هدف جست‌وجوی آراگورن و بعدها راهنمای فرودو و سم می‌شود. اندی سرکیس این نقش را بازی می‌کند."], ["شخصیت", "گلوین", "Gloin", "هابیت،ارباب حلقه‌ها", "پدر گیملی؛ پیتر همبلتون در هابیت. در شورای الروند نیز گلوین در میان دورف‌ها دیده می‌شود."], ["شخصیت", "بالین", "Balin", "هابیت", "دورف همراه بیلبو؛ مقبره‌اش در موریا در ارباب حلقه‌ها دیده می‌شود."], ["شخصیت", "تورین سپربلوط", "Thorin Oakenshield", "هابیت", "وارث اره‌بور؛ با دورین سوم و چهارم یکی نیست."], ["شخصیت", "تراندویل", "Thranduil", "هابیت،شکار گالوم", "پادشاه الف‌های جنگلی و پدر لگولاس."], ["شخصیت", "اسماگ", "Smaug", "هابیت", "اژدهای اره‌بور."], ["شخصیت", "بارد", "Bard", "هابیت", "کماندار شهر دریاچه."], ["شخصیت", "راداگاست", "Radagast", "هابیت", "جادوگر قهوه‌ای و دوست جانوران."], ["شخصیت", "آراگورن", "Aragorn", "ارباب حلقه‌ها،شکار گالوم", "استرایدر؛ وارث ایسیلدور و پادشاه گوندور."], ["شخصیت", "آرون", "Arwen", "ارباب حلقه‌ها", "دختر الروند و کله‌بریان؛ همسر آراگورن."], ["شخصیت", "گیملی", "Gimli", "ارباب حلقه‌ها", "پسر گلوین و عضو یاران حلقه."], ["شخصیت", "سم", "Samwise Gamgee", "ارباب حلقه‌ها", "دوست و همراه فرودو."], ["شخصیت", "مری", "Meriadoc Brandybuck", "ارباب حلقه‌ها", "هابیت عضو یاران حلقه."], ["شخصیت", "پیپین", "Peregrin Took", "ارباب حلقه‌ها", "هابیت عضو یاران حلقه."], ["شخصیت", "بورومیر", "Boromir", "ارباب حلقه‌ها", "پسر دنتور، برادر فارامیر."], ["شخصیت", "فارامیر", "Faramir", "ارباب حلقه‌ها", "برادر بورومیر و همسر ائوین."], ["شخصیت", "تئودن", "Theoden", "ارباب حلقه‌ها", "پادشاه روهان."], ["شخصیت", "ائوین", "Eowyn", "ارباب حلقه‌ها", "خواهرزاده تئودن و خواهر ائومر."], ["شخصیت", "ائومر", "Eomer", "ارباب حلقه‌ها", "فرمانده سواران روهان."], ["شخصیت", "دنتور", "Denethor", "ارباب حلقه‌ها", "کارگزار گوندور."], ["شخصیت", "کله‌بورن", "Celeborn", "حلقه‌های قدرت،ارباب حلقه‌ها", "همسر گالادریل؛ جیمی کمپبل باور در فصل سوم و مارتون چوکاش در فیلم‌ها."], ["شخصیت", "کله‌بریمبور", "Celebrimbor", "حلقه‌های قدرت", "آهنگر الف ارگیون و سازنده سه حلقه الفی."], ["شخصیت", "دورین سوم", "Durin III", "حلقه‌های قدرت", "پادشاه خازاددوم."], ["شخصیت", "دورین چهارم", "Durin IV", "حلقه‌های قدرت", "شاهزاده خازاددوم و دوست الروند در سریال."], ["شخصیت", "دیسا", "Disa", "حلقه‌های قدرت", "همسر دورین چهارم؛ شخصیت اقتباسی."], ["شخصیت", "میریل", "Miriel", "حلقه‌های قدرت", "ملکه نایب‌السلطنه نومه‌نور در سریال."], ["شخصیت", "فارازون", "Pharazon", "حلقه‌های قدرت", "فرمانروای نومه‌نور در روایت دوران دوم."], ["شخصیت", "آدار", "Adar", "حلقه‌های قدرت", "رهبر اورک‌ها؛ شخصیت اقتباسی سریال."], ["شخصیت", "نوری", "Nori Brandyfoot", "حلقه‌های قدرت", "هارفوت همراه غریبه."], ["شخصیت", "آروندیر", "Arondir", "حلقه‌های قدرت", "الف سیلوان؛ شخصیت اقتباسی."], ["شخصیت", "تام بامبادیل", "Tom Bombadil", "حلقه‌های قدرت", "موجود مرموز؛ در کتاب ارباب حلقه‌ها هست ولی در سه‌گانه جکسون حذف شده."], ["مکان", "خازاددوم / موریا", "Khazad-dum Moria", "حلقه‌های قدرت،ارباب حلقه‌ها", "یک مکان؛ پادشاهی دورف‌ها در دوران دوم و معدن متروک در دوران سوم."], ["مکان", "موردور / سرزمین‌های جنوبی", "Mordor Southlands", "حلقه‌های قدرت،ارباب حلقه‌ها", "قلمرو سائورون؛ سریال شکل‌گیری آن را به شیوه اقتباسی نشان می‌دهد."], ["مکان", "ریوندل", "Rivendell", "حلقه‌های قدرت،هابیت،ارباب حلقه‌ها", "ایملادریس؛ پناهگاه الروند."], ["مکان", "لوتلورین", "Lothlorien", "ارباب حلقه‌ها", "قلمرو گالادریل و کله‌بورن."], ["مکان", "نومه‌نور", "Numenor", "حلقه‌های قدرت", "جزیره پادشاهی انسان‌ها در دوران دوم."], ["مکان", "ارگیون", "Eregion", "حلقه‌های قدرت", "قلمرو آهنگران الف و مرکز ساخت حلقه‌ها."], ["مکان", "لیندون", "Lindon", "حلقه‌های قدرت", "قلمرو گیل‌گالاد."], ["مکان", "شایر", "Shire", "هابیت،ارباب حلقه‌ها", "سرزمین هابیت‌ها."], ["مکان", "اره‌بور", "Erebor", "هابیت", "کوه تنها و پادشاهی دورف‌ها."], ["مکان", "دول گولدور", "Dol Guldur", "هابیت", "دژ نکرومانسر در سیاه‌بیشه."], ["مکان", "سیاه‌بیشه", "Mirkwood", "هابیت", "جنگل بزرگ و قلمرو تراندویل."], ["مکان", "گوندور", "Gondor", "ارباب حلقه‌ها", "پادشاهی جنوبی انسان‌ها."], ["مکان", "روهان", "Rohan", "ارباب حلقه‌ها", "سرزمین سواران."], ["مکان", "میناس تیریت", "Minas Tirith", "ارباب حلقه‌ها", "شهر سفید گوندور."], ["مکان", "آیزنگارد", "Isengard", "ارباب حلقه‌ها", "دژ سارومان و برج اورتانک."], ["مکان", "کوه هلاکت", "Mount Doom", "حلقه‌های قدرت،ارباب حلقه‌ها", "آتش‌فشان موردور؛ محل ساخت و نابودی حلقه."], ["مکان", "بری", "Bree", "ارباب حلقه‌ها", "شهر محل ملاقات هابیت‌ها با استرایدر."], ["مکان", "بندرگاه‌های خاکستری", "Grey Havens", "حلقه‌های قدرت،ارباب حلقه‌ها", "بندر گیردان برای سفر به غرب."], ["مکان", "والینور", "Valinor", "حلقه‌های قدرت،ارباب حلقه‌ها", "سرزمین قدسی غرب. در پایان بازگشت پادشاه، حرکت کشتی از بندرگاه‌های خاکستری را می‌بینیم. دو نمای این کارت از سریال‌اند."], ["نژاد", "الف‌ها", "Elves", "زمینهٔ جهان تالکین", "نامیرا در برابر گذر زمان؛ امکان کشته شدن دارند."], ["نژاد", "دورف‌ها", "Dwarves", "زمینهٔ جهان تالکین", "ساخته آئوله؛ استاد معدن و آهنگری."], ["نژاد", "انسان‌ها", "Men", "زمینهٔ جهان تالکین", "میرایان؛ نومه‌نوری‌ها عمر طولانی‌تر دارند."], ["نژاد", "هابیت‌ها", "Hobbits", "زمینهٔ جهان تالکین", "خویشاوندان انسان‌ها؛ هارفوت‌ها یکی از شاخه‌های آنان هستند."], ["نژاد", "مایار", "Maiar", "زمینهٔ جهان تالکین", "ارواح آینور؛ گندالف، سائورون و بالروگ از این گروه‌اند."], ["نژاد", "والار", "Valar", "زمینهٔ جهان تالکین", "قدرت‌های بزرگ آردا."], ["نژاد", "اورک‌ها", "Orcs", "زمینهٔ جهان تالکین", "سپاهیان تاریکی؛ منشأ آنها در نوشته‌های تالکین یکدست نیست."], ["نژاد", "انت‌ها", "Ents", "زمینهٔ جهان تالکین", "نگهبانان درختان."], ["حلقه", "حلقه یگانه", "One Ring", "زمینهٔ جهان تالکین", "ساخته سائورون برای تسلط بر دیگر حلقه‌ها."], ["حلقه", "ننیا", "Nenya", "زمینهٔ جهان تالکین", "حلقه آب؛ گالادریل."], ["حلقه", "ویلیا", "Vilya", "زمینهٔ جهان تالکین", "حلقه هوا؛ گیل‌گالاد و سپس الروند."], ["حلقه", "ناریا", "Narya", "زمینهٔ جهان تالکین", "حلقه آتش؛ گیردان و سپس گندالف."], ["حلقه", "هفت حلقه", "Seven Rings", "زمینهٔ جهان تالکین", "حلقه‌های دورف‌ها."], ["حلقه", "نه حلقه", "Nine Rings", "زمینهٔ جهان تالکین", "حلقه‌های انسان‌هایی که به نزگول تبدیل شدند."], ["اشیا", "نارسیل و آندوریل", "Narsil Anduril", "زمینهٔ جهان تالکین", "شمشیر الندیل؛ از تکه‌های آن آندوریل ساخته شد."], ["اشیا", "استینگ", "Sting", "زمینهٔ جهان تالکین", "تیغه بیلبو و سپس فرودو."], ["اشیا", "گلامدرینگ", "Glamdring", "زمینهٔ جهان تالکین", "شمشیر گندالف."], ["اشیا", "آرکن‌استون", "Arkenstone", "زمینهٔ جهان تالکین", "گوهر پادشاهی اره‌بور."], ["اشیا", "پالانتیر", "Palantir", "زمینهٔ جهان تالکین", "سنگ‌های بینا؛ برای ارتباط و مشاهده."], ["اشیا", "شیشه گالادریل", "Phial of Galadriel", "زمینهٔ جهان تالکین", "هدیه گالادریل به فرودو."], ["تاریخ", "دوران اول", "First Age", "زمینهٔ جهان تالکین", "نبردهای بلریاند علیه مورگوت."], ["تاریخ", "دوران دوم", "Second Age", "زمینهٔ جهان تالکین", "نومه‌نور، ساخت حلقه‌ها و اتحاد آخر؛ زمینه سریال."], ["تاریخ", "اتحاد آخر", "Last Alliance", "زمینهٔ جهان تالکین", "پایان دوران دوم؛ شکست سائورون و تصاحب حلقه توسط ایسیلدور."], ["تاریخ", "نبرد پنج سپاه", "Battle of Five Armies", "زمینهٔ جهان تالکین", "سال ۲۹۴۱ دوران سوم؛ پایان ماجرای هابیت."], ["تاریخ", "جنگ حلقه", "War of the Ring", "زمینهٔ جهان تالکین", "سال‌های ۳۰۱۸–۳۰۱۹ دوران سوم؛ پایان سلطه سائورون."], ["روابط", "الندیل و آراگورن", "Elendil Isildur Aragorn", "زمینهٔ جهان تالکین", "الندیل ← ایسیلدور ← نسل‌های متعدد ← آراگورن."], ["روابط", "خانواده الروند", "Elrond Arwen", "زمینهٔ جهان تالکین", "الروند و کله‌بریان والدین آرون هستند؛ گالادریل مادربزرگ مادری آرون است."], ["روابط", "خانواده لگولاس", "Thranduil Legolas", "زمینهٔ جهان تالکین", "تراندویل پدر لگولاس است."], ["روابط", "خانواده گیملی", "Gloin Gimli", "زمینهٔ جهان تالکین", "گلوین پدر گیملی است."], ["روابط", "بیلبو و فرودو", "Bilbo Frodo", "زمینهٔ جهان تالکین", "خویشاوند و سرپرست؛ فرودو وارث بیلبو است."], ["تفاوت", "زمان ورود گندالف", "Gandalf chronology", "زمینهٔ جهان تالکین", "در سریال دوران دوم؛ در روایت معمول کتاب‌ها دوران سوم."], ["تفاوت", "فشرده‌سازی زمان", "Timeline compression", "زمینهٔ جهان تالکین", "سریال وقایع جدا از هم دوران دوم را در بازه کوتاه‌تری روایت می‌کند."], ["تفاوت", "لگولاس در هابیت", "Legolas adaptation", "زمینهٔ جهان تالکین", "در فیلم هابیت حضور دارد، در متن کتاب هابیت نامش نیامده."], ["تفاوت", "تائوریل", "Tauriel", "زمینهٔ جهان تالکین", "شخصیت ساخته فیلم‌های هابیت، نه کتاب."], ["تفاوت", "پیوستگی اقتباس‌ها", "Continuity", "زمینهٔ جهان تالکین", "سریال و فیلم‌ها اقتباس مستقل هستند؛ تطبیق شخصیت به معنای یک جهان سینمایی رسمی مشترک نیست."]];
;const photos={"0r": ["Amazon", "https://assets.aboutamazon.com/dims4/default/cae8772/2147483647/strip/true/crop/1383x780%2B0%2B0/resize/1317x743%21/quality/90/?url=https%3A%2F%2Fassets.aboutamazon.com%2F65%2F18%2Fbda88837466f97683bcbeadcac43%2Flotr-cast-19.jpg", "https://www.aboutamazon.com/news/entertainment/meet-the-cast-and-characters-in-the-new-lord-of-the-rings-series", "حلقه‌های قدرت", "گالری رسمی آمازون"], "0h": ["Do Galadriel & Gandalf Have a Romance in the Books? 'The Hobbit' Implies More Than Friendship Between Them", "https://imgix.bustle.com/rehost/2016/9/13/18487f8f-a377-415b-924c-9a4ed55732da.png?crop=faces&fit=crop&fm=jpg&h=1200&w=1200", "https://www.bustle.com/articles/53347-do-galadriel-gandalf-have-a-romance-in-the-books-the-hobbit-implies-more-than-friendship", "هابیت", "منبع تصویری دیگر"], "0l": ["Take a Close Look of Galadriel’s Eyes — Lord of the Facts", "https://lordofthefacts.com/images/posts/2024/06/galadriel.jpeg", "https://lordofthefacts.com/check-out-galadriels-eyes/", "ارباب حلقه‌ها", "منبع تصویری دیگر"], "1r": ["Amazon", "https://assets.aboutamazon.com/dims4/default/7ee595a/2147483647/strip/true/crop/1383x780%2B0%2B0/resize/1317x743%21/quality/90/?url=https%3A%2F%2Fassets.aboutamazon.com%2Ffd%2Ffb%2Fec6a5c6142a98ba31dbdfb58a1be%2Flotr-cast-1.jpg", "https://www.aboutamazon.com/news/entertainment/meet-the-cast-and-characters-in-the-new-lord-of-the-rings-series", "حلقه‌های قدرت", "گالری رسمی آمازون"], "1h": ["The Hobbit: An Unexpected Journey (2012)", "https://m.media-amazon.com/images/M/MV5BMTczODE5NTYyM15BMl5BanBnXkFtZTcwMTM1Mzg3OA%40%40._V1_.jpg", "https://www.imdb.com/title/tt0903624/mediaviewer/rm2780802048/", "هابیت", "گالری IMDb"], "1l": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/0/0a/The_Lord_of_the_Rings_%28film_series%29_-_Elrond.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Lord_of_the_Rings_%28film_series%29_-_Elrond.jpg", "ارباب حلقه‌ها", "آرشیو تالکین گیت‌وی"], "2r": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/2/2b/The_Rings_of_Power_%28TV_series%29_-_The_Stranger.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Rings_of_Power_%28TV_series%29_-_The_Stranger.jpg", "حلقه‌های قدرت", "آرشیو تالکین گیت‌وی"], "2h": ["File:The Hobbit - An Unexpected Journey - Gandalf.jpg - Tolkien Gateway", "https://tolkiengateway.net/w/images/3/3c/The_Hobbit_-_An_Unexpected_Journey_-_Gandalf.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Hobbit_-_An_Unexpected_Journey_-_Gandalf.jpg", "هابیت", "آرشیو تالکین گیت‌وی"], "2l": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/4/4d/The_Lord_of_the_Rings_-_The_Motion_Picture_Trilogy_-_Gandalf_the_White.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Lord_of_the_Rings_-_The_Motion_Picture_Trilogy_-_Gandalf_the_White.jpg", "ارباب حلقه‌ها", "آرشیو تالکین گیت‌وی"], "3r": ["Amazon", "https://assets.aboutamazon.com/dims4/default/74978d9/2147483647/strip/true/crop/1600x900%2B0%2B0/resize/1320x743%21/quality/90/?url=https%3A%2F%2Fassets.aboutamazon.com%2F97%2F2b%2Ff33732a347feb1eb8d69bc9c2037%2Ftrop-season-3-amazon-news-inline-1.png", "https://www.aboutamazon.com/news/entertainment/lord-of-the-rings-rings-of-power-season-3-prime-video", "سائورون در سریال", "گالری رسمی آمازون"], "3h": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/6/6c/The_Hobbit_-_The_Battle_of_the_Five_Armies_-_Sauron_and_Nazgul.png", "https://tolkiengateway.net/wiki/File%3AThe_Hobbit_-_The_Battle_of_the_Five_Armies_-_Sauron_and_Nazgul.png", "هابیت", "آرشیو تالکین گیت‌وی"], "3l": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/4/4f/The_Lord_of_the_Rings_-_The_Motion_Picture_Trilogy_-_Sauron.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Lord_of_the_Rings_-_The_Motion_Picture_Trilogy_-_Sauron.jpg", "ارباب حلقه‌ها", "آرشیو تالکین گیت‌وی"], "4r": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/9/90/The_Rings_of_Power_%28TV_series%29_-_Isildur_%28cadet%29.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Rings_of_Power_%28TV_series%29_-_Isildur_%28cadet%29.jpg", "حلقه‌های قدرت", "آرشیو تالکین گیت‌وی"], "4l": ["Les épées d'Elendil | The Lord of the Rings : The Rings of Power", "https://seigneur-des-anneaux.hypnoweb.net/photo/member/8597/0_seigneur_des_anneaux/dossiers/objets/epee_elendil/narsil_02.jpg", "https://seigneur-des-anneaux.hypnoweb.net/rings-of-power/les-dossiers/les-objets-notables-de-la-serie/les-epees-d-elendil.306.135/", "ارباب حلقه‌ها", "منبع تصویری دیگر"], "5r": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/1/1f/The_Rings_of_Power_%28TV_series%29_-_Captain_Elendil.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Rings_of_Power_%28TV_series%29_-_Captain_Elendil.jpg", "حلقه‌های قدرت", "آرشیو تالکین گیت‌وی"], "5l": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/a/ac/The_Lord_of_the_Rings_-_The_Fellowship_of_the_Ring_-_Elendil.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Lord_of_the_Rings_-_The_Fellowship_of_the_Ring_-_Elendil.jpg", "ارباب حلقه‌ها", "آرشیو تالکین گیت‌وی"], "6r": ["Amazon", "https://assets.aboutamazon.com/dims4/default/a4a0709/2147483647/strip/true/crop/1220x686%2B0%2B0/resize/1220x686%21/quality/90/?url=https%3A%2F%2Fassets.aboutamazon.com%2F11%2Faf%2F3e4a45f14a87bf9e4333d6979255%2Fhigh-king-gil-galed-lord-of-the-rings-amazon-series.jpg", "https://www.aboutamazon.com/news/entertainment/meet-the-cast-and-characters-in-the-new-lord-of-the-rings-series", "حلقه‌های قدرت", "گالری رسمی آمازون"], "6l": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/f/f1/The_Lord_of_the_Rings_-_The_Fellowship_of_the_Ring_-_Gil-galad.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Lord_of_the_Rings_-_The_Fellowship_of_the_Ring_-_Gil-galad.jpg", "ارباب حلقه‌ها", "آرشیو تالکین گیت‌وی"], "7r": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/6/6e/The_Rings_of_Power_%28TV_series%29_-_C%C3%ADrdan.jpg", "https://tolkiengateway.net/w/index.php?t=20250803190216&title=File%3AC%C3%ADrdan-In-Rings-Of-Power.jpg", "حلقه‌های قدرت", "آرشیو تالکین گیت‌وی"], "7l": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/e/e0/The_Lord_of_the_Rings_-_The_Return_of_the_King_-_C%C3%ADrdan.png", "https://tolkiengateway.net/wiki/File%3AThe_Lord_of_the_Rings_-_The_Return_of_the_King_-_C%C3%ADrdan.png", "گیردان در بندرگاه", "آرشیو تالکین گیت‌وی"], "8r": ["Making the Balrog in 'The Rings of Power' Season 2, Episode 8 - Los Angeles Times", "https://ca-times.brightspotcdn.com/dims4/default/7af874a/2147483647/strip/true/crop/2452x1634%2B676%2B0/resize/2000x1333%21/quality/75/?url=https%3A%2F%2Fcalifornia-times-brightspot.s3.amazonaws.com%2F7f%2F50%2F01e35677497aa41dd6e3afca8c12%2Flordofthering-rpaz-s2-fg-01092616-still654-r1.jpg", "https://www.latimes.com/entertainment-arts/awards/story/2025-06-17/lord-of-the-rings-the-rings-of-power-balrog-one-shot", "حلقه‌های قدرت", "منبع تصویری دیگر"], "8l": ["Le Seigneur des anneaux : La Communauté de l'anneau - film 2001 - Peter Jackson - Captain Watch", "https://image.tmdb.org/t/p/original/ySqMoIkvW3T0zBSZKfcEs74oq4z.jpg", "https://www.captainwatch.com/film/120/le-seigneur-des-anneaux-la-communaute-de-l-anneau", "ارباب حلقه‌ها", "منبع تصویری دیگر"], "9h": ["The Hobbit: An Unexpected Journey - Film to see in streaming | Sky CH", "https://gateway.prd.sky.ch/imageapi/fiction/scene?param=%7B%22movId%22%3A52065%2C%22format%22%3A%22webp%22%2C%22size%22%3A%221980x1114%22%2C%22isSkyCinema%22%3Afalse%2C%22quality%22%3A90%2C%22device%22%3A%22web%22%7D", "https://show.sky.ch/en/st/title/52065", "هابیت", "منبع تصویری دیگر"], "9l": ["Lord of the Rings director Peter Jackson pays tribute to the \"wonderful\" Ian Holm | GamesRadar+", "https://cdn.mos.cms.futurecdn.net/5Ac4ohK6zttRFY9TsYhKhG.jpg", "https://www.gamesradar.com/ian-holm-peter-jackson-tribute-lord-of-the-rings/", "ارباب حلقه‌ها", "منبع تصویری دیگر", "https://tolkiengateway.net/wiki/File%3AThe_Lord_of_the_Rings_%28film_series%29_-_Bilbo_Baggins.jpg"], "10h": ["The Hobbit: An Unexpected Journey (2012) - Elijah Wood as Frodo - IMDb", "https://m.media-amazon.com/images/M/MV5BNmI5YWE5NGYtNmE2Mi00MWRhLWJjNmUtY2E0NmZhZWM3ZjNmXkEyXkFqcGc%40._V1_.jpg", "https://www.imdb.com/title/tt0903624/characters/nm0000704/", "هابیت", "گالری IMDb"], "10l": ["24 Jahre nach dem ersten Film: Elijah Wood liest jetzt erst \"Herr der Ringe\"-Bücher - ntv.de", "https://www.n-tv.de/img/30491558/1773987452/Img_16_9/1024/Elijah-Wood-als-Hobbit-Frodo-in-einer-Szene-aus-dem-Kinofilm-Der-Herr-der-Ringe-Die-Gefaehrten-nach-der-Vorlage-von-J-R-R-Tolkien-Archivbild-Nach-einem-der-erfolgreichsten-Hollywood-Jahre-gibt-die-Academy-of-Motion-Picture-Arts-and-Sciences-am-Dienstag-12-02-2002-die-Anwaerter-auf-die-Oscars-bekannt-Als-Top-Favoriten-in-der-am-meisten-beachteten-Kategorie-Bester-Film-gelten-Der-Herr-der-Ringe-und-A-Beautiful-Mind.webp", "https://www.n-tv.de/leute/Elijah-Wood-liest-jetzt-erst-Herr-der-Ringe-Buecher-id30491713.html", "ارباب حلقه‌ها", "منبع تصویری دیگر"], "11h": ["The Hobbit: The Battle of the Five Armies (2014) - Orlando Bloom as Legolas - IMDb", "https://m.media-amazon.com/images/M/MV5BMDNlMWUyMTUtMzU1ZS00M2M2LWFhYmUtZTBkZDNhZWVmMDM4XkEyXkFqcGc%40._V1_.jpg", "https://www.imdb.com/title/tt2310332/characters/nm0089217/", "هابیت", "گالری IMDb"], "11l": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/7/7e/The_Lord_of_the_Rings_-_The_Fellowship_of_the_Ring_-_Legolas.jpeg", "https://tolkiengateway.net/wiki/File%3AThe_Lord_of_the_Rings_-_The_Fellowship_of_the_Ring_-_Legolas.jpeg", "ارباب حلقه‌ها", "آرشیو تالکین گیت‌وی"], "12h": ["The Hobbit: An Unexpected Journey Movie Still - #114003", "https://s.movieinsider.com/images/p/114004_m1355009260.jpg", "https://www.movieinsider.com/photos/114003", "هابیت", "منبع تصویری دیگر"], "12l": ["The Lord of the Rings: The Fellowship of the Ring (2001)", "https://m.media-amazon.com/images/M/MV5BMTAyMTY3MDY3ODBeQTJeQWpwZ15BbWU3MDAwMTI5NjM%40._V1_.jpg", "https://www.imdb.com/title/tt0120737/mediaviewer/rm3769204736/", "ارباب حلقه‌ها", "گالری IMDb"], "13h": ["O Hobbit: Uma Jornada Inesperada – Uaréva!", "https://4.bp.blogspot.com/-521amf4paiM/UMvpshvYwtI/AAAAAAAAEVQ/glS7XMQoV9Y/s1600/the-hobbit-an-unexpected-journey-gollum-andy-serkis.jpg", "https://uareva.com/2012/12/o-hobbit-uma-jornada-inesperada.html", "هابیت", "منبع تصویری دیگر"], "13l": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/c/c6/The_Lord_of_the_Rings_-_The_Two_Towers_-_Gollum.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Lord_of_the_Rings_-_The_Two_Towers_-_Gollum.jpg", "ارباب حلقه‌ها", "آرشیو تالکین گیت‌وی"], "14h": ["OIN and GLOIN Part 4 Dwarven History on TORn TUESDAY Live!", "https://www.theonering.net/torwp/wp-content/uploads/2013/05/the-hobbit-OIN_GLOIN.jpg", "https://www.theonering.net/torwp/2013/05/21/71792-oin-and-gloin-part-4-dwarven-history-on-torn-tuesday-live/", "گلوین و اوین", "منبع تصویری دیگر"], "14l": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/d/d8/The_Lord_of_the_Rings_-_The_Fellowship_of_the_Ring_-_Gl%C3%B3in.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Lord_of_the_Rings_-_The_Fellowship_of_the_Ring_-_Gl%C3%B3in.jpg", "گلوین در شورای الروند", "آرشیو تالکین گیت‌وی"], "15h": ["TheOneRing (@theoneringnet) on X", "https://pbs.twimg.com/media/C9FWi_WVYAAGWZN?format=jpg&name=large", "https://twitter.com/theoneringnet/status/851559455200116736", "هابیت", "منبع تصویری دیگر"], "16h": ["A Wee review of ‘The Hobbit: An Unexpected Journey’", "https://www.theonering.net/torwp/wp-content/uploads/2012/11/22-hobbit-thorin-mirkwood.jpeg", "https://www.theonering.net/torwp/2012/12/12/67032-a-wee-review-of-the-hobbit-an-unexpected-journey/", "هابیت", "منبع تصویری دیگر"], "17h": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/9/98/The_Hobbit_-_The_Desolation_of_Smaug_-_Thranduil.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Hobbit_-_The_Desolation_of_Smaug_-_Thranduil.jpg", "هابیت", "آرشیو تالکین گیت‌وی"], "18h": ["Club de Cinéfilos: Escenas Míticas: El Señor de los Anillos - El hobbit 2, la desolación de Smaug", "https://1.bp.blogspot.com/-KhKtqZAxsfU/VJxlcVXwYdI/AAAAAAAAEuw/WKVWmtQYVKs/s1600/el-hobbit-desolacion-smaug.jpg", "https://clubcinefilos.blogspot.com/2014/12/escenasmiticas-el-senor-de-los-anillos.html", "هابیت", "منبع تصویری دیگر"], "19h": ["The Hobbit: The Battle of the Five Armies (2014) - Luke Evans as Bard - IMDb", "https://m.media-amazon.com/images/M/MV5BMTQ2ODM2MTY0MV5BMl5BanBnXkFtZTgwODYzNDM2MzE%40._V1_.jpg", "https://www.imdb.com/title/tt2310332/characters/nm1812656/", "هابیت", "گالری IMDb"], "20h": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/d/db/The_Hobbit_-_An_Unexpected_Journey_-_Gandalf_and_Radagast.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Hobbit_-_An_Unexpected_Journey_-_Gandalf_and_Radagast.jpg", "راداگاست و گندالف", "آرشیو تالکین گیت‌وی"], "21l": ["Forged in Fire “Ben Abbott’s Secrets of the Forge” S10E22 August 20 2025 on History - IMDb", "https://m.media-amazon.com/images/M/MV5BNTUzZWE5Y2ItNjA0My00ZTZkLThmYzUtOTA2NzA3ZGMwMmM4XkEyXkFqcGc%40._V1_.jpg", "https://www.imdb.com/news/ni65436498/", "ارباب حلقه‌ها", "منبع تصویری دیگر"], "22l": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/9/9c/The_Lord_of_the_Rings_%28film_series%29_-_Arwen_3.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Lord_of_the_Rings_%28film_series%29_-_Arwen_3.jpg", "ارباب حلقه‌ها", "آرشیو تالکین گیت‌وی"], "23l": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/8/8c/The_Lord_of_the_Rings_-_The_Return_of_the_King_-_Gimli.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Lord_of_the_Rings_-_The_Return_of_the_King_-_Gimli.jpg", "ارباب حلقه‌ها", "آرشیو تالکین گیت‌وی"], "24l": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/3/32/The_Lord_of_the_Rings_-_The_Return_of_the_King_-_Samwise_Gamgee.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Lord_of_the_Rings_-_The_Return_of_the_King_-_Samwise_Gamgee.jpg", "ارباب حلقه‌ها", "آرشیو تالکین گیت‌وی"], "25l": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/9/99/The_Lord_of_the_Rings_-_The_Two_Towers_-_Merry.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Lord_of_the_Rings_-_The_Two_Towers_-_Merry.jpg", "ارباب حلقه‌ها", "آرشیو تالکین گیت‌وی"], "26l": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/c/c3/The_Lord_of_the_Rings_-_The_Return_of_the_King_-_Pippin_talks_with_Faramir.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Lord_of_the_Rings_-_The_Return_of_the_King_-_Pippin_talks_with_Faramir.jpg", "ارباب حلقه‌ها", "آرشیو تالکین گیت‌وی"], "27l": ["The Lord of the Rings: The Fellowship of the Ring (2001) - Sean Bean as Boromir - IMDb", "https://m.media-amazon.com/images/M/MV5BODUyOWU5ZTAtNDZhYi00Zjk4LTk0Y2UtZTYwM2ZiMjEwMWMwXkEyXkFqcGc%40._V1_.jpg", "https://www.imdb.com/title/tt0120737/characters/nm0000293/", "ارباب حلقه‌ها", "گالری IMDb"], "28l": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/1/10/The_Lord_of_the_Rings_%28film_series%29_-_Faramir_and_Boromir.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Lord_of_the_Rings_%28film_series%29_-_Faramir_and_Boromir.jpg", "فارامیر در سمت چپ", "آرشیو تالکین گیت‌وی"], "29l": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/e/e2/The_Lord_of_the_Rings_-_The_Two_Towers_-_Th%C3%A9oden.jpeg", "https://tolkiengateway.net/wiki/File%3AThe_Lord_of_the_Rings_-_The_Two_Towers_-_Th%C3%A9oden.jpeg", "ارباب حلقه‌ها", "آرشیو تالکین گیت‌وی"], "30l": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/c/c3/The_Lord_of_the_Rings_-_The_Motion_Picture_Trilogy_-_%C3%89owyn.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Lord_of_the_Rings_-_The_Motion_Picture_Trilogy_-_%C3%89owyn.jpg", "ارباب حلقه‌ها", "آرشیو تالکین گیت‌وی"], "31l": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/2/22/The_Lord_of_the_Rings_-_The_Two_Towers_-_%C3%89omer.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Lord_of_the_Rings_-_The_Two_Towers_-_%C3%89omer.jpg", "ارباب حلقه‌ها", "آرشیو تالکین گیت‌وی"], "32l": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/d/d2/The_Lord_of_the_Rings-The_Return_of_the_King-The_Pyre_of_Denethor_Scene.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Lord_of_the_Rings-The_Return_of_the_King-The_Pyre_of_Denethor_Scene.jpg", "دنتور", "آرشیو تالکین گیت‌وی"], "33r": ["Jamie Campbell Bower Confirmed as Celeborn in THE LORD OF THE RINGS: THE RINGS OF POWER Season 3 — GeekTyrant", "https://images.squarespace-cdn.com/content/v1/51b3dc8ee4b051b96ceb10de/f39d06ff-830c-40fc-b8b8-3b950d79ce00/Jamie%2BCampbell%2BBower%2BConfirmed%2Bas%2BCeleborn%2Bin%2BTHE%2BLORD%2BOF%2BTHE%2BRINGS-%2BTHE%2BRINGS%2BOF%2BPOWER%2BSeason%2B3.jpg", "https://geektyrant.com/news/jamie-campbell-bower-confirmed-as-celeborn-in-the-lord-of-the-rings-the-rings-of-power-season-3", "کله‌بورن و گالادریل", "منبع تصویری دیگر", "https://tolkiengateway.net/wiki/File%3AThe_Rings_of_Power_%28TV_series%29_-_Celeborn.jpeg"], "33l": ["Who Is Celeborn, Galadriel's LOTR Husband, and Where Is He on THE RINGS OF POWER? - Nerdist", "https://cdn.nerdist.com/wp-content/uploads/2022/10/06115355/Elrond-Galadriel-and-Celeborn-from-The-Lord-of-the-Rings.jpg", "https://nerdist.com/article/who-is-lotr-elf-celeborn-galadriel-husband-where-is-he-on-the-lord-of-the-rings-the-rings-of-power/", "ارباب حلقه‌ها", "منبع تصویری دیگر"], "34r": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/5/5d/The_Rings_of_Power_%28TV_series%29_-_Lord_Celebrimbor.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Rings_of_Power_%28TV_series%29_-_Lord_Celebrimbor.jpg", "حلقه‌های قدرت", "آرشیو تالکین گیت‌وی"], "35r": ["Durin III : personnage de la série | The Lord of the Rings : The Rings of Power", "https://www.hypnoweb.net/photo/306/80/ok/1-Locksley.jpg", "https://seigneur-des-anneaux.hypnoweb.net/rings-of-power/les-personnages-de-la-serie-lord-of-the-rings-the-rings-of-power/durin-iii-personnage-de-la-serie.306.80/", "دورین سوم", "منبع تصویری دیگر", "https://www.aboutamazon.com/news/entertainment/lord-of-the-rings-rings-of-power-season-2-trailer-release-date"], "36r": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/c/c3/The_Rings_of_Power_%28TV_series%29_-_Prince_Durin_IV_2.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Rings_of_Power_%28TV_series%29_-_Prince_Durin_IV_2.jpg", "حلقه‌های قدرت", "آرشیو تالکین گیت‌وی"], "37r": ["Amazon", "https://assets.aboutamazon.com/dims4/default/8423cc8/2147483647/strip/true/crop/700x524%2B0%2B0/resize/700x524%21/quality/90/?url=https%3A%2F%2Fassets.aboutamazon.com%2F14%2F12%2F11792b67469488a4369a1ca5a643%2Fthe-dwarves.jfif", "https://www.aboutamazon.com/news/entertainment/prime-video-releases-the-final-the-lord-of-the-rings-the-rings-of-power-trailer", "دیسا و دورین", "گالری رسمی آمازون"], "38r": ["Amazon", "https://assets.aboutamazon.com/dims4/default/bf36f95/2147483647/strip/true/crop/1383x780%2B0%2B0/resize/1317x743%21/quality/90/?url=https%3A%2F%2Fassets.aboutamazon.com%2F46%2F0b%2F9fcc11cd4f7eac4bf4dd086e3de5%2Flotr-cast-13.jpg", "https://www.aboutamazon.com/news/entertainment/meet-the-cast-and-characters-in-the-new-lord-of-the-rings-series", "حلقه‌های قدرت", "گالری رسمی آمازون"], "39r": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/5/5f/The_Rings_of_Power_%28TV_series%29_-_Chancellor_Pharaz%C3%B4n.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Rings_of_Power_%28TV_series%29_-_Chancellor_Pharaz%C3%B4n.jpg", "حلقه‌های قدرت", "آرشیو تالکین گیت‌وی"], "40r": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/4/48/The_Rings_of_Power_%28TV_series%29_-_Adar.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Rings_of_Power_%28TV_series%29_-_Adar.jpg", "حلقه‌های قدرت", "آرشیو تالکین گیت‌وی"], "41r": ["Amazon", "https://assets.aboutamazon.com/dims4/default/828565f/2147483647/strip/true/crop/1383x780%2B0%2B0/resize/1317x743%21/quality/90/?url=https%3A%2F%2Fassets.aboutamazon.com%2F2b%2F2b%2F810e44684091bcba6607549ebb7e%2Flotr-cast-18.jpg", "https://www.aboutamazon.com/news/entertainment/meet-the-cast-and-characters-in-the-new-lord-of-the-rings-series", "حلقه‌های قدرت", "گالری رسمی آمازون"], "42r": ["Amazon", "https://assets.aboutamazon.com/dims4/default/debdd74/2147483647/strip/true/crop/1220x686%2B0%2B0/resize/1220x686%21/quality/90/?url=https%3A%2F%2Fassets.aboutamazon.com%2F96%2F18%2F6d72b69b41abac9d65dbf5045f44%2Farondir-amazon-lord-of-the-rings-series.jpg", "https://www.aboutamazon.com/news/entertainment/meet-the-cast-and-characters-in-the-new-lord-of-the-rings-series", "حلقه‌های قدرت", "گالری رسمی آمازون"], "43r": ["Amazon", "https://assets.aboutamazon.com/dims4/default/69b87c2/2147483647/strip/true/crop/2548x1434%2B1%2B0/resize/2640x1486%21/quality/90/?url=https%3A%2F%2Fassets.aboutamazon.com%2F5d%2Ff1%2F7eaacc494951b84241eab39bd188%2Fabout-amazon-feature-lotr-s2-ut-230123-00148-r2alt-credit-ross-ferguson-prime-video.jpg", "https://www.aboutamazon.com/news/entertainment/rory-kinnear-tom-bombadil-lord-of-the-rings-rings-of-power-season-2", "حلقه‌های قدرت", "گالری رسمی آمازون"], "44r": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/9/93/The_Rings_of_Power_%28TV_series%29_-_Elrond_at_Khazad-d%C3%BBm.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Rings_of_Power_%28TV_series%29_-_Elrond_at_Khazad-d%C3%BBm.jpg", "حلقه‌های قدرت", "آرشیو تالکین گیت‌وی", "https://tolkiengateway.net/wiki/File%3AThe_Rings_of_Power_%28TV_series%29_-_Khazad-d%C3%BBm.png"], "44l": ["tolkiens legendarium - How did the Fellowship walk through Moria from Balin's tomb? - Science Fiction & Fantasy Stack Exchange", "https://i.stack.imgur.com/YinEa.jpg", "https://scifi.stackexchange.com/questions/252796/how-did-the-fellowship-walk-through-moria-from-balins-tomb", "ارباب حلقه‌ها", "منبع تصویری دیگر"], "45r": ["As influências arquitetônicas que fazem o mundo mágico de \"Os Anéis de Poder\" parecer real - Stylo Urbano", "https://static.dezeen.com/uploads/2022/09/Rings-of-Power-set-design-ramsey-avery_dezeen_2364_col_5.jpg", "https://www.stylourbano.com.br/as-influencias-arquitetonicas-que-fazem-o-mundo-magico-de-os-aneis-de-poder-parecer-real/", "حلقه‌های قدرت", "منبع تصویری دیگر"], "45l": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/5/5c/The_Lord_of_the_Rings_-_The_Two_Towers_-_Eye_of_Sauron.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Lord_of_the_Rings_-_The_Two_Towers_-_Eye_of_Sauron.jpg", "ارباب حلقه‌ها", "آرشیو تالکین گیت‌وی"], "46h": ["Бильбо в Ривенделле - Хоббит: кадры", "https://tolkienists.ru/images/gallery/15/388961059.jpg", "https://tolkienists.ru/gallery/ehkranizacii_i_igry_po_motivam_tolkina/foto_trilogiya_hobbit/2721/", "هابیت", "منبع تصویری دیگر"], "46l": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/7/7b/The_Lord_of_the_Rings_-_The_Fellowship_of_the_Ring_-_Rivendell.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Lord_of_the_Rings_-_The_Fellowship_of_the_Ring_-_Rivendell.jpg", "ارباب حلقه‌ها", "آرشیو تالکین گیت‌وی"], "47l": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/7/73/The_Lord_of_the_Rings_-_The_Fellowship_of_the_Ring_-_Farewell_to_L%C3%B3rien.png", "https://tolkiengateway.net/wiki/File%3AThe_Lord_of_the_Rings_-_The_Fellowship_of_the_Ring_-_Farewell_to_L%C3%B3rien.png", "ارباب حلقه‌ها", "آرشیو تالکین گیت‌وی"], "48r": ["Númenor revealed in new Lord of the Rings series | Amazon", "https://assets.aboutamazon.com/6d/43/bc6706de469184eda650530fafa3/lord-of-the-rings-series-amazon-numenor.jpg", "https://www.aboutamazon.com/news/entertainment/lord-of-the-rings-numenor-images", "حلقه‌های قدرت", "گالری رسمی آمازون"], "49r": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/c/c3/The_Rings_of_Power_%28TV_series%29_-_Sack_of_Eregion.png", "https://tolkiengateway.net/wiki/File%3AThe_Rings_of_Power_%28TV_series%29_-_Sack_of_Eregion.png", "حلقه‌های قدرت", "آرشیو تالکین گیت‌وی"], "50r": ["Review: ‘The Lord of the Rings: The Rings of Power’ Season 2 Episode 1 “Elven Kings Under The Sky” - mxdwn Television", "https://television-b26f.kxcdn.com/wp-content/uploads/2024/09/The-Rings-of-Power-2x1-Elven-Kings-770x470.png", "https://television.mxdwn.com/reviews/review-the-lord-of-the-rings-the-rings-of-power-season-2-episode-1-elven-kings-under-the-sky/", "الف‌های لیندون", "منبع تصویری دیگر"], "51h": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/0/00/The_Hobbit_-_An_Unexpected_Journey_-_Bilbo_runs_through_Hobbiton.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Hobbit_-_An_Unexpected_Journey_-_Bilbo_runs_through_Hobbiton.jpg", "هابیت", "آرشیو تالکین گیت‌وی"], "51l": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/8/80/The_Lord_of_the_Rings_-_The_Fellowship_of_the_Ring_-_The_Shire.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Lord_of_the_Rings_-_The_Fellowship_of_the_Ring_-_The_Shire.jpg", "ارباب حلقه‌ها", "آرشیو تالکین گیت‌وی"], "52h": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/8/8e/The_Hobbit_-_The_Desolation_of_Smaug_-_Erebor.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Hobbit_-_The_Desolation_of_Smaug_-_Erebor.jpg", "کوه تنها", "آرشیو تالکین گیت‌وی"], "53h": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/b/ba/The_Hobbit_-_An_Unexpected_Journey_-_Dol_Guldur.png", "https://tolkiengateway.net/wiki/File%3AThe_Hobbit_-_An_Unexpected_Journey_-_Dol_Guldur.png", "هابیت", "آرشیو تالکین گیت‌وی"], "54h": ["The Hobbit: The Desolation of Smaug (2013) - Backdrops — The Movie Database (TMDB)", "https://image.tmdb.org/t/p/original/wHzARVnGs2yuMoOIGgpGRClLkYZ.jpg", "https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/backdrops", "هابیت", "منبع تصویری دیگر"], "55l": ["Osgiliath | The One Wiki to Rule Them All | Fandom", "https://img2.wikia.nocookie.net/__cb20121013113356/lotr/images/1/1a/Boromir_speech.png", "https://lotr.wikia.com/wiki/Osgiliath", "گوندور", "منبع تصویری دیگر"], "56l": ["The King of the Golden Hall (scene) - Tolkien Gateway", "https://tolkiengateway.net/w/images/7/7f/The_Lord_of_the_Rings_-_The_Two_Towers_-_Meduseld.jpg", "https://tolkiengateway.net/wiki/The_King_of_the_Golden_Hall_%28scene%29", "ارباب حلقه‌ها", "آرشیو تالکین گیت‌وی"], "57l": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/4/45/The_Lord_of_the_Rings_-_The_Return_of_the_King_-_Minas_Tirith.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Lord_of_the_Rings_-_The_Return_of_the_King_-_Minas_Tirith.jpg", "ارباب حلقه‌ها", "آرشیو تالکین گیت‌وی"], "58l": ["Yüzüklerin Efendisi ve Sanayi Devrimi", "https://cdn.wannart.com/production/post/2019/01/Isengard_wanagate.jpg", "https://wannart.com/icerik/20069-yuzuklerin-efendisi-ve-sanayi-devrimi", "ارباب حلقه‌ها", "منبع تصویری دیگر"], "59l": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/3/3c/The_Lord_of_the_Rings_-_The_Return_of_the_King_-_Mount_Doom.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Lord_of_the_Rings_-_The_Return_of_the_King_-_Mount_Doom.jpg", "آتش کوه هلاکت", "آرشیو تالکین گیت‌وی"], "59r": ["The Rings Of Power Episode 6's Mount Doom Explosion Is More Scientifically Accurate Than You Think", "https://www.looper.com/img/gallery/the-rings-of-power-episode-6s-mount-doom-explosion-is-more-scientifically-accurate-than-you-think/the-mount-doom-explosion-passes-scientific-scrutiny-1664558784.jpg", "https://www.looper.com/1033306/the-rings-of-power-episode-6s-mount-doom-explosion-is-more-scientifically-accurate-than-you-think/", "حلقه‌های قدرت", "منبع تصویری دیگر"], "60l": ["躍る小馬亭 - 中つ国Wiki", "https://arda.saloon.jp/?page=%E8%BA%8D%E3%82%8B%E5%B0%8F%E9%A6%AC%E4%BA%AD&plugin=ref&src=ScreenShot_2019-08-06_133201_0.jpg", "https://arda.saloon.jp/?%E8%BA%8D%E3%82%8B%E5%B0%8F%E9%A6%AC%E4%BA%AD", "ارباب حلقه‌ها", "منبع تصویری دیگر"], "61r": ["Who is Círdan the Shipwright? The new Rings of Power character plays a key part in Tolkien's books | GamesRadar+", "https://cdn.mos.cms.futurecdn.net/adZaYywzFotNa5qsB6h8FS-1920-80.jpg", "https://www.gamesradar.com/entertainment/lord-of-the-rings-tv-shows/cirdan-the-rings-of-power-explained-elf/", "کارگاه گیردان", "منبع تصویری دیگر", "https://tolkiengateway.net/wiki/C%C3%ADrdan"], "61l": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/8/85/The_Lord_of_the_Rings_-_The_Return_of_the_King_-_The_White_Ship.png", "https://tolkiengateway.net/wiki/File%3AThe_Lord_of_the_Rings_-_The_Return_of_the_King_-_The_White_Ship.png", "ارباب حلقه‌ها", "آرشیو تالکین گیت‌وی"], "62r": ["La série du « Seigneur des Anneaux » : que représente donc cette image ? - Galaxus", "https://www.galaxus.fr/Files/4/7/8/1/4/1/7/1/teaser_1_web21.jpeg", "https://www.galaxus.fr/fr/page/la-serie-duseigneur-des-anneaux-que-represente-donc-cette-image-20736", "والینور", "منبع تصویری دیگر"], "62s": ["What is Valinor in Lord of the Rings: The Rings of Power? | GamesRadar+", "https://cdn.mos.cms.futurecdn.net/UyZNubC2NVNmJB3FSnALhm-1200-80.jpg", "https://www.gamesradar.com/valinor-lord-of-the-rings-the-rings-of-power/", "سفر به غرب", "منبع تصویری دیگر"], "63x": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/0/04/The_Lord_of_the_Rings_-_The_Two_Towers_-_Company_of_Archers.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Lord_of_the_Rings_-_The_Two_Towers_-_Company_of_Archers.jpg", "کمانداران الف", "آرشیو تالکین گیت‌وی"], "64x": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/1/13/The_Hobbit_-_An_Unexpected_Journey_-_the_dwarves.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Hobbit_-_An_Unexpected_Journey_-_the_dwarves.jpg", "یاران تورین", "آرشیو تالکین گیت‌وی"], "65x": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/a/ae/The_Lord_of_the_Rings_-_The_Return_of_the_King_-_Gates_of_Minas_Tirith.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Lord_of_the_Rings_-_The_Return_of_the_King_-_Gates_of_Minas_Tirith.jpg", "", "آرشیو تالکین گیت‌وی"], "66x": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/b/b2/The_Lord_of_the_Rings_-_The_Fellowship_of_the_Ring_-_Three_hobbits_smoking.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Lord_of_the_Rings_-_The_Fellowship_of_the_Ring_-_Three_hobbits_smoking.jpg", "هابیت‌ها", "آرشیو تالکین گیت‌وی"], "67x": ["What is an Istar in Lord of the Rings, explained", "https://s.yimg.com/lo/mysterio/api/35de45e60b5c675b792aae4798fe3506c6928b42e02e4785807f109230c8ff20/lightyear_networkapi/resizefill_w960%3Bquality_80%3Bformat_webp/https%3A/media.zenfs.com/en/total_film_411/ef242fdbccba108fcc47cd4991390d67", "https://www.yahoo.com/entertainment/istar-lord-rings-explained-153400701.html", "گندالف و سارومان", "منبع تصویری دیگر"], "68x": ["[The Silmarillion] – Summary Part 2 - War of the Powers, Great Journey of the elves to Valinor", "https://blog.kakaocdn.net/dna/lxRsD/btsJHSruPxN/AAAAAAAAAAAAAAAAAAAAANt0nDZGQDl4NU-b_06k6YsDvEvNqiKEWEgcazmVT4Qi/img.jpg?allow_ip=&allow_referer=&credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1777561199&signature=mmVnysJh3O3UNFJ7sKClEQt5wmI%3D", "https://merriman-and-co.tistory.com/451", "تصویرسازی والار", "تصویرسازی یا بازسازی"], "69x": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/0/0d/The_Lord_of_the_Rings_-_The_Return_of_the_King_-_Orcs_marching_at_Minas_Tirith.png", "https://tolkiengateway.net/wiki/File%3AThe_Lord_of_the_Rings_-_The_Return_of_the_King_-_Orcs_marching_at_Minas_Tirith.png", "", "آرشیو تالکین گیت‌وی"], "70x": ["The Lord of the Rings: The Two Towers (2002) - Billy Boyd as Pippin - IMDb", "https://m.media-amazon.com/images/M/MV5BNzk4ZmI2OTItZTI5NS00YjQyLWIzN2ItM2Y2NWFjMmY0YzY1XkEyXkFqcGc%40._V1_.jpg", "https://www.imdb.com/title/tt0167261/characters/nm0101710/", "", "گالری IMDb"], "71x": ["Pause O Senhor dos Anéis em 1 minuto e 54 segundos e descubra em Sauron uma das referências mais obscuras dessa saga.", "https://p2.trrsf.com/image/fget/cf/1200/900/middle/images.terra.com/2024/04/15/1945899951-18284d6e0f6a72211104eb1741620e53.jpg", "https://www.terra.com.br/diversao/entre-telas/pause-o-senhor-dos-aneis-em-1-minuto-e-54-segundos-e-descubra-em-sauron-uma-das-referencias-mais-obscuras-dessa-saga%2Cfb1f4104ee22b221e802ad3403c873cfjbufuyy2.html", "", "منبع تصویری دیگر"], "72x": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/7/79/The_Lord_of_the_Rings_-_The_Fellowship_of_the_Ring_-_Nenya.png", "https://tolkiengateway.net/wiki/File%3AThe_Lord_of_the_Rings_-_The_Fellowship_of_the_Ring_-_Nenya.png", "", "آرشیو تالکین گیت‌وی"], "73x": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/c/c2/The_Lord_of_the_Rings_-_The_Fellowship_of_the_Ring_-_Three_Rings.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Lord_of_the_Rings_-_The_Fellowship_of_the_Ring_-_Three_Rings.jpg", "سه حلقهٔ الف‌ها", "آرشیو تالکین گیت‌وی"], "73a": ["Vilya Ring Elrond Lord Of The Rings Movie Cubic Zirconia Air Blue - Walmart.com", "https://i5.walmartimages.com/seo/Vilya-Ring-Elrond-Lord-Of-The-Rings-Movie-Cubic-Zirconia-Air-Blue_35fd82e5-8b61-433c-8d4a-827202110bde.ef1b381d3ed3f90a4ef007fa1125df18.jpeg?odnBg=FFFFFF&odnHeight=768&odnWidth=768", "https://www.walmart.com/ip/482281350", "بازسازی ویلیا", "تصویرسازی یا بازسازی"], "74x": ["Amazon", "https://assets.aboutamazon.com/dims4/default/7279c86/2147483647/strip/true/crop/3840x2160%2B0%2B0/resize/1320x743%21/quality/90/?url=https%3A%2F%2Fassets.aboutamazon.com%2F88%2F0c%2F18ab51d547759670613b7b00f2de%2Flotr-s2-teaser-1-01010503-250513000.jpg", "https://www.aboutamazon.com/news/entertainment/lord-of-the-rings-rings-of-power-season-2-trailer-release-date", "سه حلقه در سریال", "گالری رسمی آمازون"], "74a": ["Narya Ring Of Fire Gandalf Lord Of The Rings Movie Cubic Zirconia 3 Power Hobbit - Walmart.com", "https://i5.walmartimages.com/seo/Narya-Ring-Of-Fire-Gandalf-Lord-Of-The-Rings-Movie-Cubic-Zirconia-3-Power-Hobbit_9f23aa26-57d1-487b-8563-537ffcd5f572.da81e5b8382d45695290b845c1b46ca5.jpeg?odnBg=FFFFFF&odnHeight=573&odnWidth=573", "https://www.walmart.com/ip/255189037", "بازسازی ناریا", "تصویرسازی یا بازسازی"], "75x": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/d/d5/The_Rings_of_Power_%28TV_series%29_-_Seven_Rings.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Rings_of_Power_%28TV_series%29_-_Seven_Rings.jpg", "حلقه‌های دورف‌ها", "آرشیو تالکین گیت‌وی"], "76x": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/thumb/1/17/The_Lord_of_the_Rings_-_The_Motion_Picture_Trilogy_-_The_Nine.jpg/1024px-The_Lord_of_the_Rings_-_The_Motion_Picture_Trilogy_-_The_Nine.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Lord_of_the_Rings_-_The_Motion_Picture_Trilogy_-_The_Nine.jpg", "دارندگان نُه حلقه", "آرشیو تالکین گیت‌وی"], "77x": ["The Lord of the Rings: The Return of the King (2003) - Viggo Mortensen as Aragorn - IMDb", "https://m.media-amazon.com/images/M/MV5BMTM0NjgyNDU4OF5BMl5BanBnXkFtZTcwMTQ2MTk2Mw%40%40._V1_.jpg", "https://www.imdb.com/title/tt0167260/characters/nm0001557/", "آراگورن و آندوریل", "گالری IMDb"], "78x": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/2/2d/The_Hobbit_-_An_Unexpected_Journey_-_Bilbo_and_Sting.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Hobbit_-_An_Unexpected_Journey_-_Bilbo_and_Sting.jpg", "بیلبو و استینگ", "آرشیو تالکین گیت‌وی", "https://gauntgear.neocities.org/lotr/lotr"], "79x": ["File:The Hobbit - An Unexpected Journey - Gandalf finds Glamdring.jpg - Tolkien Gateway", "https://tolkiengateway.net/w/images/thumb/3/3a/The_Hobbit_-_An_Unexpected_Journey_-_Gandalf_finds_Glamdring.jpg/1280px-The_Hobbit_-_An_Unexpected_Journey_-_Gandalf_finds_Glamdring.jpg", "https://tolkiengateway.net/wiki/File%3AThe_Hobbit_-_An_Unexpected_Journey_-_Gandalf_finds_Glamdring.jpg", "یافتن گلامدرینگ", "آرشیو تالکین گیت‌وی"], "80x": ["Sutori", "https://assets.sutori.com/user-uploads/image/67518adc-570f-4098-aa11-80628656962c/f82a3ef48df8d87e0aafa95fb69cebc3.jpeg", "https://www.sutori.com/en/story/bilbo-s-tracking--s3gCwRC42i1BLaoNhFHDK1y3", "", "منبع تصویری دیگر"], "81x": ["The world is changing. Who now has the strength to stand against the armies of Isengard...... - The Lord of the Rings: The Two Towers | Clip.Cafe", "https://clip.cafe/img4x3/the-world-changing.jpg", "https://clip.cafe/the-lord-of-the-rings-the-two-towers-2002/the-world-changing/", "سارومان و پالانتیر", "منبع تصویری دیگر"], "82x": ["Este fue el mayor error de Sam en ‘El señor de los anillos’ según el propio Tolkien, y se omitió en las películas - Meristation", "https://cloudfront-eu-central-1.images.arcpublishing.com/diarioas/AALHB5V2S5BHZLDFZWLJZFDVKI.jpg", "https://as.com/meristation/cine/este-fue-el-mayor-error-de-sam-en-el-senor-de-los-anillos-segun-el-propio-tolkien-y-se-omitio-en-las-peliculas-n/", "", "منبع تصویری دیگر"], "83x": ["Gondolin - Tolkien Gateway", "https://tolkiengateway.net/w/images/thumb/3/3b/Alan_Lee_-_H%C3%BArin_and_Huor_are_Carried_to_Gondolin.jpg/600px-Alan_Lee_-_H%C3%BArin_and_Huor_are_Carried_to_Gondolin.jpg", "https://tolkiengateway.net/wiki/Gondolin", "تصویرسازی گوندولین", "آرشیو تالکین گیت‌وی"], "84x": ["Amazon", "https://assets.aboutamazon.com/dims4/default/0f31868/2147483647/strip/true/crop/1700x957%2B0%2B0/resize/1320x743%21/quality/90/?url=https%3A%2F%2Fassets.aboutamazon.com%2F36%2F15%2Fff0ef262429ebb6934b8d2712fc5%2Fnumenor-lord-of-the-rings-series-amazon.jpg", "https://www.aboutamazon.com/news/entertainment/lord-of-the-rings-numenor-images", "نومه‌نور", "گالری رسمی آمازون"], "86x": ["The Hobbit: The Battle of the Five Armies (2014) - Richard Armitage as Thorin - IMDb", "https://m.media-amazon.com/images/M/MV5BMjMxNDcwNDU1NF5BMl5BanBnXkFtZTgwMzYzNDM2MzE%40._V1_.jpg", "https://www.imdb.com/title/tt2310332/characters/nm0035514/", "نبرد پنج سپاه", "گالری IMDb"], "87x": ["The Lord of the Rings: The Return of the King (2003)", "https://m.media-amazon.com/images/M/MV5BYWY2NmI1MTctMzdjOS00MjE0LWEzZGUtOTJlMzg0NTliNjM4XkEyXkFqcGc%40._V1_.jpg", "https://www.imdb.com/title/tt0167260/mediaviewer/rm690002945/", "نبرد پله‌نور", "گالری IMDb"], "96x": ["women, actress, elves, redhead, Evangeline Lilly, Tauriel, movies, pointy ears, film stills, The Hobbit: The Desolation of Smaug | 2560x1600 Wallpaper - wallhaven.cc", "https://w.wallhaven.cc/full/ne/wallhaven-ne26lo.jpg", "https://wallhaven.cc/w/ne26lo", "تائوریل", "منبع تصویری دیگر", "https://tolkiengateway.net/wiki/File:The_Hobbit_-_The_Desolation_of_Smaug_-_Tauriel.jpg"], "hunt": ["Tolkien Gateway", "https://tolkiengateway.net/w/images/1/15/The_Lord_of_the_Rings_-_The_Hunt_for_Gollum_Logo.png", "https://tolkiengateway.net/wiki/File%3AThe_Lord_of_the_Rings_-_The_Hunt_for_Gollum_Logo.png", "نشان فیلم", "آرشیو تالکین گیت‌وی"]}, stories=[["حلقه‌های قدرت · فصل اول · ۲۰۲۲", "The Rings of Power · S1", "گالادریل پس از مرگ برادرش جست‌وجوی سائورون را رها نمی‌کند. او در دریا با هالبرند آشنا می‌شود و در نومه‌نور برای بازپس‌گیری سرزمین‌های جنوبی متحد پیدا می‌کند. پیروزی کوتاه است. آب به آتش‌فشان راه می‌یابد و خاکستر روستاها را می‌پوشاند. در ارگیون، گالادریل به تبار ادعایی هالبرند شک می‌کند و می‌فهمد او خود سائورون است.", "هالبرند می‌گریزد، اما دانشی که به آهنگران داده باقی می‌ماند. سه حلقهٔ الفی ساخته می‌شوند. در خط داستانی دیگری، نوری با غریبه‌ای که از آسمان افتاده راهی شرق می‌شود.", ["0r", "3r", "45r"], []], ["حلقه‌های قدرت · فصل دوم · ۲۰۲۴", "The Rings of Power · S2", "سائورون با نام آناتار، فرستاده‌ای خیرخواه به نظر می‌رسد. کله‌بریمبور را به ساخت هفت حلقه برای دورف‌ها و سپس نُه حلقه برای انسان‌ها می‌کشاند. در خازاددوم، دورین سوم با کمک حلقه راه رگه‌های ثروت را می‌یابد و در اعماق کوه با بالروگ روبه‌رو می‌شود. در ارگیون، آهنگر سرانجام فریب را می‌بیند، اما شهر سقوط می‌کند.", "بازماندگان الف در دره‌ای پناه می‌گیرند که به ریوندل بدل می‌شود. در شرق، غریبه نام گندالف را می‌پذیرد. بالروگی که دورین با آن جنگید، هزاران سال بعد سر راه او قرار می‌گیرد.", ["34r", "75x", "8r"], []], ["حلقه‌های قدرت · فصل سوم · ۲۰۲۶", "The Rings of Power · S3", "پنج سال از سقوط ارگیون گذشته است. قلمروهای باقی‌ماندهٔ الف‌ها در برابر سپاه سائورون مقاومت می‌کنند. گالادریل دوباره به کله‌بورن می‌رسد و سائورون در کوه هلاکت حلقهٔ یگانه را می‌سازد. فارازون با سپاهی از نومه‌نور به مقابله می‌آید. سائورون با حرکتی خلاف انتظار در برابر او زانو می‌زند.", "تسلیم سائورون پایان قدرت او نیست. برای دیدن سرنوشت حلقه در پایان دوران دوم، پیش‌درآمد «یاران حلقه» را به یاد بیاور. دو اقتباس در جزئیات مستقل‌اند.", ["33r", "39r"], [["معرفی آمازون", "https://www.aboutamazon.com/news/entertainment/lord-of-the-rings-rings-of-power-season-3-prime-video"], ["پایان فصل", "https://www.radiotimes.com/tv/fantasy/rings-of-power-season-3-ending-explained"]]], ["هابیت · سفری غیرمنتظره · ۲۰۱۲", "An Unexpected Journey", "گندالف سیزده دورف را به خانهٔ بیلبو می‌آورد. تورین می‌خواهد سرزمین خانوادگی‌اش را از اسماگ پس بگیرد و به کسی نیاز دارد که بی‌صدا وارد کوه شود. در ریوندل، الروند نوشتهٔ پنهان نقشه را می‌خواند. زیر کوه‌های مه‌آلود، بیلبو از گروه جدا می‌شود، حلقه‌ای پیدا می‌کند و با گالوم معما می‌گوید.", "بیلبو با حلقه نامرئی می‌شود و فرصت دارد گالوم را بکشد، اما از کنارش می‌گذرد. زنده ماندن گالوم هم دلیل آغاز شکار اوست و هم کلید پایان داستان فرودو.", ["2h", "13h", "46h"], []], ["هابیت · برهوت اسماگ · ۲۰۱۳", "The Desolation of Smaug", "الف‌های جنگلی یاران تورین را زندانی می‌کنند. بیلبو آن‌ها را در بشکه‌ها از رودخانه می‌گذراند و بارد به گروه کمک می‌کند به شهر دریاچه برسد. بیلبو در کوه تنها دنبال آرکن‌استون می‌گردد و اسماگ را بیدار می‌کند. هم‌زمان گندالف در دول گولدور پی می‌برد که نکرومانسر همان سائورون است.", "اژدها به سوی شهر دریاچه پرواز می‌کند. در حالی که دورف‌ها نگران گنج‌اند، بازگشت سائورون خطری بسیار بزرگ‌تر برای سرزمین میانه است.", ["11h", "19h", "18h"], []], ["هابیت · نبرد پنج سپاه · ۲۰۱۴", "The Battle of the Five Armies", "بارد اسماگ را می‌کشد. بازماندگان شهر برای بازسازی خانه‌هایشان سهمی از گنج می‌خواهند، اما تورین دروازه‌ها را می‌بندد. بیلبو آرکن‌استون را به بارد و تراندویل می‌دهد تا ابزار مذاکره باشد. حملهٔ اورک‌ها دشمنان را کنار هم قرار می‌دهد. تورین پیش از مرگ با بیلبو آشتی می‌کند.", "بیلبو به شایر برمی‌گردد و حلقه را نگه می‌دارد. نام «بگینز» که گالوم از او شنیده، بعدها دشمن را به شایر می‌رساند.", ["80x", "16h", "86x"], []], ["ارباب حلقه‌ها · شکار گالوم · ۲۰۲۷ · در انتظار اکران", "The Hunt for Gollum", "اسمیگل و گالوم یک نفرند. او می‌داند حلقه را چه کسی برده است. گندالف از استرایدر، همان آراگورن، می‌خواهد رد او را بگیرد. به گفتهٔ فیلیپا بوینز، از نویسندگان فیلم، ماجرا بین جشن تولد ۱۱۱ سالگی بیلبو و ورود یاران به معادن موریا رخ می‌دهد. هر دو رویداد را در «یاران حلقه» می‌بینیم. این معرفی بر پایهٔ اطلاعات پیش از اکران است.", "اندی سرکیس کارگردان و بازیگر گالوم است. جیمی دورنان نقش آراگورن را بازی می‌کند. یان مک‌کلن، الایجا وود و لی پیس به نقش‌های گندالف، فرودو و تراندویل برمی‌گردند. آغاز اکران بین‌المللی برای ۱۵ دسامبر و اکران آمریکای شمالی برای ۱۷ دسامبر ۲۰۲۷ اعلام شده است. این فیلم با ساختهٔ هواداری سال ۲۰۰۹ فرق دارد.", ["hunt"], [["تیزر رسمی", "https://www.youtube.com/watch?v=xzusELQ8lJU"], ["جایگاه زمانی", "https://ew.com/anya-taylor-joy-lord-of-the-rings-hunt-for-gollum-role-revealed-11998765"], ["بازیگران", "https://au.variety.com/2026/film/news/lord-of-the-rings-hunt-for-gollum-jamie-dornan-aragorn-2-35352/"]]], ["ارباب حلقه‌ها · یاران حلقه · ۲۰۰۱", "The Fellowship of the Ring", "ایسیلدور حلقه را از دست سائورون جدا می‌کند، اما آن را نگه می‌دارد. قرن‌ها بعد حلقه از بیلبو به فرودو می‌رسد. گندالف درمی‌یابد که دشمن نام شایر و بگینز را می‌داند. آراگورن هابیت‌ها را به ریوندل می‌رساند و آنجا نُه همراه برای نابودی حلقه راه می‌افتند. در موریا، گندالف با بالروگ سقوط می‌کند.", "وسوسهٔ حلقه بورومیر را به رویارویی با فرودو می‌کشاند. پس از حملهٔ اوروک‌ها، فرودو و سم عازم موردور می‌شوند و آراگورن، لگولاس و گیملی دنبال مری و پیپین می‌روند.", ["4l", "9l", "8l"], []], ["ارباب حلقه‌ها · دو برج · ۲۰۰۲", "The Two Towers", "فرودو و سم گالوم را می‌گیرند و او راهنمایشان می‌شود. فرودو هنوز اسمیگل را در او می‌بیند. در روهان، گندالف با جامهٔ سفید بازمی‌گردد و تئودن را از نفوذ سارومان رها می‌کند. در حالی که مردم روهان در هلمز دیپ مقاومت می‌کنند، مری و پیپین انت‌ها را با ویرانی جنگل روبه‌رو می‌کنند.", "انت‌ها آیزنگارد را در هم می‌کوبند. گالوم که می‌خواهد حلقه را پس بگیرد، تصمیم می‌گیرد هابیت‌ها را به لانهٔ شلوب ببرد.", ["13l", "29l", "70x"], []], ["ارباب حلقه‌ها · بازگشت پادشاه · ۲۰۰۳", "The Return of the King", "در آغاز می‌بینیم اسمیگل چگونه برای تصاحب حلقه دئاگول را کشت. اکنون سم فرودو را از چنگ شلوب و سپس از برج اورک‌ها نجات می‌دهد. آراگورن با شمشیر بازساختهٔ الندیل به یاری گوندور می‌رود و با حرکت به دروازهٔ سیاه، چشم سائورون را از کوه هلاکت دور می‌کند.", "در شکاف آتش، فرودو حلقه را برای خود می‌خواهد. گالوم انگشت او را می‌گزد و همراه حلقه در آتش می‌افتد. ترحم بیلبو در غار سرنوشت جهان را عوض کرده است. فرودو سرانجام همراه بیلبو و گندالف به غرب می‌رود.", ["77x", "57l", "82x"], []]], quotes=[[0, 0, "هیچ‌چیز در آغاز پلید نیست.", "Nothing is evil in the beginning.", 5], [0, -1, "گاهی تا تاریکی را لمس نکنیم، نمی‌توانیم بفهمیم.", "Sometimes we cannot know until we have touched the darkness.", 5], [3, 9, "دارم می‌روم ماجراجویی!", "I’m going on an adventure!", 2], [4, 18, "من آتشم. من مرگم.", "I am fire. I am death.", 3], [5, 16, "اگر آدم‌های بیشتری خانه را از طلا باارزش‌تر می‌دانستند، دنیا جای شادتری می‌شد.", "If more people valued home above gold, this world would be a merrier place.", 4], [7, 2, "تنها تصمیمی که با ماست این است که با فرصتی که به ما داده‌اند چه کنیم.", "All we have to decide is what to do with the time that is given to us.", 0], [7, 0, "حتی کوچک‌ترین آدم هم می‌تواند مسیر آینده را عوض کند.", "Even the smallest person can change the course of the future.", 0], [8, 24, "هنوز در این دنیا خوبی هست، آقای فرودو، و ارزش جنگیدن دارد.", "There’s some good in the world, Mr. Frodo, and it’s worth fighting for.", 1], [9, 30, "من مرد نیستم.", "I am no man.", 6], [9, 21, "دوستان من، شما در برابر هیچ‌کس تعظیم نمی‌کنید.", "My friends, you bow to no one.", 6]], sources=["https://en.wikiquote.org/wiki/The_Lord_of_the_Rings%3A_The_Fellowship_of_the_Ring", "https://en.wikiquote.org/wiki/The_Lord_of_the_Rings%3A_The_Two_Towers", "https://en.wikiquote.org/wiki/The_Hobbit%3A_An_Unexpected_Journey", "https://en.wikiquote.org/wiki/The_Hobbit%3A_The_Desolation_of_Smaug", "https://en.wikiquote.org/wiki/The_Hobbit%3A_The_Battle_of_the_Five_Armies", "https://en.wikiquote.org/wiki/The_Lord_of_the_Rings%3A_The_Rings_of_Power", "https://en.wikiquote.org/wiki/The_Lord_of_the_Rings:_The_Return_of_the_King"], pending=["0r", "1r", "1l", "2r", "2l", "3r", "3l", "4r", "6r", "7r", "9l", "11l", "13l", "17h", "19h", "20h", "22l", "23l", "24l", "25l", "26l", "27l", "28l", "29l", "30l", "31l", "32l", "33r", "34r", "36r", "38r", "39r", "40r", "41r", "42r", "43r", "44r", "46l", "47l", "48r", "49r", "51h", "51l", "52h", "53h", "57l", "59l", "61r", "63x", "64x", "65x", "66x", "69x", "72x", "76x", "78x", "79x", "87x", "96x", "hunt"];
;data.push(...[
 [
  "شخصیت",
  "مانوه",
  "Manwe",
  "والار",
  "فرمانروای بادها و همسر واردا در تانیکوئتیل است."
 ],
 [
  "شخصیت",
  "واردا",
  "Varda",
  "والار",
  "الف‌ها او را البرت می‌خوانند و هنگام خطر نام بانوی ستارگان را صدا می‌زنند."
 ],
 [
  "شخصیت",
  "اولمو",
  "Ulmo",
  "والار",
  "فرمانروای آب‌ها از راه دریا به تور پیام رساند."
 ],
 [
  "شخصیت",
  "آئوله",
  "Aule",
  "والار",
  "آهنگر والار هفت پدر دورف‌ها را ساخت."
 ],
 [
  "شخصیت",
  "یاوانا",
  "Yavanna",
  "والار",
  "دو درخت والینور با آواز او بالیدند."
 ],
 [
  "شخصیت",
  "ماندوس",
  "Mandos",
  "والار",
  "نام اصلی‌اش نامو است و ارواح الف‌ها در تالارهای او گرد می‌آیند."
 ],
 [
  "شخصیت",
  "وایره",
  "Vaire",
  "والار",
  "همسر نامو تاریخ جهان را می‌بافد."
 ],
 [
  "شخصیت",
  "ایرمو",
  "Irmo",
  "والار",
  "فرمانروای رؤیاها در باغ‌های لورین زندگی می‌کند."
 ],
 [
  "شخصیت",
  "استه",
  "Este",
  "والار",
  "بانوی آرامش و درمان همسر ایرمو است."
 ],
 [
  "شخصیت",
  "نیه‌نا",
  "Nienna",
  "والار",
  "از اندوه به دیگران شفقت می‌آموزد و اولورین شاگرد او بود."
 ],
 [
  "شخصیت",
  "تولکاس",
  "Tulkas",
  "والار",
  "با نیروی تن ملکیور را به بند کشید."
 ],
 [
  "شخصیت",
  "نسا",
  "Nessa",
  "والار",
  "رقصندهٔ تیزپا و خواهر اورومه است."
 ],
 [
  "شخصیت",
  "اورومه",
  "Orome",
  "والار",
  "شکارچی والار نخستین الف‌های بیدارشده را یافت."
 ],
 [
  "شخصیت",
  "وانا",
  "Vana",
  "والار",
  "خواهر کوچک‌تر یاوانا و همسر اورومه است."
 ],
 [
  "شخصیت",
  "مورگوت",
  "Morgoth",
  "دوران اول",
  "ملکور پس از ربودن سیلماریل‌ها این نام را از فئانور گرفت. سائورون از خدمتگزاران او بود."
 ],
 [
  "شخصیت",
  "فئانور",
  "Feanor",
  "دوران اول",
  "سازندهٔ سه سیلماریل و پدربزرگ کلبریمبور است."
 ],
 [
  "شخصیت",
  "فینگولفین",
  "Fingolfin",
  "دوران اول",
  "در برابر دروازهٔ آنگباند مورگوت را به نبرد تن‌به‌تن خواند."
 ],
 [
  "شخصیت",
  "فینرود",
  "Finrod",
  "دوران اول",
  "برادر گالادریل برای وفای به پیمانش همراه برن شد."
 ],
 [
  "شخصیت",
  "برن",
  "Beren",
  "دوران اول",
  "برای ازدواج با لوتین به جست‌وجوی سیلماریل رفت."
 ],
 [
  "شخصیت",
  "لوتین",
  "Luthien",
  "دوران اول",
  "با آوازش مورگوت را به خواب برد تا برن گوهر را آزاد کند."
 ],
 [
  "شخصیت",
  "ائارندیل",
  "Earendil",
  "دوران اول",
  "با سیلماریل به غرب رسید و برای الف‌ها و انسان‌ها یاری خواست."
 ],
 [
  "شخصیت",
  "تورین",
  "Turin",
  "دوران اول",
  "با شمشیر گورتانگ اژدهای گلائورونگ را کشت."
 ],
 [
  "شخصیت",
  "هورین",
  "Hurin",
  "دوران اول",
  "مورگوت او را اسیر کرد تا رنج خاندانش را ببیند."
 ],
 [
  "شخصیت",
  "ملیان",
  "Melian",
  "دوران اول",
  "از مایار بود و با حصاری جادویی از دوریات محافظت می‌کرد."
 ],
 [
  "مکان",
  "گوندولین",
  "Gondolin",
  "بلریاند",
  "شهر پنهان تورگون در میان کوه‌ها بود. راه مخفی ادریل گروهی از ساکنان را هنگام سقوط شهر نجات داد."
 ],
 [
  "مکان",
  "دوریات",
  "Doriath",
  "بلریاند",
  "قلمرو جنگلی تینگول و ملیان و زادگاه لوتین بود."
 ],
 [
  "مکان",
  "آنگباند",
  "Angband",
  "بلریاند",
  "دژ زیرزمینی مورگوت در شمال بلریاند بود."
 ],
 [
  "مکان",
  "بلریاند",
  "Beleriand",
  "بلریاند",
  "بیشتر این سرزمین در پایان جنگ خشم زیر آب رفت."
 ],
 [
  "شخصیت",
  "فینوه",
  "Finwe",
  "خاندان فینوه",
  "نخستین شاه بزرگ نولدور و پدر سه شاخهٔ اصلی این خاندان بود."
 ],
 [
  "شخصیت",
  "میریل دوزنده",
  "Miriel Serinde",
  "خاندان فینوه",
  "مادر فئانور و نخستین همسر فینوه است."
 ],
 [
  "شخصیت",
  "ایندیس",
  "Indis",
  "خاندان فینوه",
  "مادر فینگولفین و فینارفین است."
 ],
 [
  "شخصیت",
  "فینارفین",
  "Finarfin",
  "خاندان فینوه",
  "پسر فینوه و پدر گالادریل، فرمانروای نولدور در آمان است."
 ],
 [
  "شخصیت",
  "ائارون",
  "Earwen",
  "خاندان فینوه",
  "دختر اولوه و مادر گالادریل است."
 ],
 [
  "شخصیت",
  "نردانل",
  "Nerdanel",
  "خاندان فینوه",
  "پیکرتراش و مادر هفت پسر فئانور است."
 ],
 [
  "شخصیت",
  "مایدروس",
  "Maedhros",
  "خاندان فینوه",
  "بزرگ‌ترین پسر فئانور بود. فینگون او را از صخره‌های تانگورودریم رهانید."
 ],
 [
  "شخصیت",
  "ماگلور",
  "Maglor",
  "خاندان فینوه",
  "آوازخوان نولدور از الروند و الروس در کودکی نگهداری کرد."
 ],
 [
  "شخصیت",
  "کلگورم",
  "Celegorm",
  "خاندان فینوه",
  "شکارچی و همراه پیشین هوان است."
 ],
 [
  "شخصیت",
  "کارانتیر",
  "Caranthir",
  "خاندان فینوه",
  "پسر چهارم فئانور و فرمانروای تارگلیون است."
 ],
 [
  "شخصیت",
  "کوروفین",
  "Curufin",
  "خاندان فینوه",
  "پدر کلبریمبور و پنجمین پسر فئانور بود."
 ],
 [
  "شخصیت",
  "آمرود",
  "Amrod",
  "خاندان فینوه",
  "برادر دوقلوی آمراس است."
 ],
 [
  "شخصیت",
  "آمراس",
  "Amras",
  "خاندان فینوه",
  "برادر دوقلوی آمرود است."
 ],
 [
  "شخصیت",
  "آنایره",
  "Anaire",
  "خاندان فینوه",
  "همسر فینگولفین که در آمان ماند است."
 ],
 [
  "شخصیت",
  "فینگون",
  "Fingon",
  "خاندان فینوه",
  "پسر فینگولفین و نجات‌دهندهٔ مایدروس است."
 ],
 [
  "شخصیت",
  "تورگون",
  "Turgon",
  "خاندان فینوه",
  "با راهنمایی اولمو گوندولین را ساخت."
 ],
 [
  "شخصیت",
  "آرِدل",
  "Aredhel",
  "خاندان فینوه",
  "خواهر تورگون و مادر مائگلین است."
 ],
 [
  "شخصیت",
  "آرگون",
  "Argon",
  "خاندان فینوه",
  "پسر کوچک فینگولفین در روایت‌های متأخر است."
 ],
 [
  "شخصیت",
  "النوه",
  "Elenwe",
  "خاندان فینوه",
  "همسر تورگون، از قربانیان عبور از یخ‌های شمال است."
 ],
 [
  "شخصیت",
  "ایدریل",
  "Idril",
  "خاندان فینوه",
  "دختر تورگون و مادر ائارندیل است."
 ],
 [
  "شخصیت",
  "آنگرود",
  "Angrod",
  "خاندان فینوه",
  "برادر فینرود و مدافع دورتونیون است."
 ],
 [
  "شخصیت",
  "آیگنور",
  "Aegnor",
  "خاندان فینوه",
  "برادر گالادریل و دلباختهٔ آندرت است."
 ],
 [
  "شخصیت",
  "اورودرت",
  "Orodreth",
  "خاندان فینوه",
  "جانشین فینرود در نارگوتروند است."
 ],
 [
  "شخصیت",
  "فیندویلاس",
  "Finduilas of Nargothrond",
  "خاندان فینوه",
  "دختر اورودرت و دل‌بستهٔ تورین است."
 ],
 [
  "شخصیت",
  "مائگلین",
  "Maeglin",
  "خاندان فینوه",
  "محل گوندولین را به مورگوت فاش کرد."
 ],
 [
  "شخصیت",
  "تینگول",
  "Thingol",
  "الف‌های بلریاند",
  "الوه نام دیگر پادشاه دوریات و پدر لوتین است."
 ],
 [
  "شخصیت",
  "اولوه",
  "Olwe",
  "الف‌های بلریاند",
  "برادر تینگول و فرمانروای تلری در آلکوالونده است."
 ],
 [
  "شخصیت",
  "المو",
  "Elmo",
  "الف‌های بلریاند",
  "برادر تینگول و اولوه است."
 ],
 [
  "شخصیت",
  "دیور",
  "Dior",
  "الف‌های بلریاند",
  "پسر برن و لوتین و وارث دوریات است."
 ],
 [
  "شخصیت",
  "نیملوت",
  "Nimloth",
  "الف‌های بلریاند",
  "همسر دیور و مادر الوینگ است."
 ],
 [
  "شخصیت",
  "الورین",
  "Elurin",
  "الف‌های بلریاند",
  "پسر دیور که در جنگل رها شد است."
 ],
 [
  "شخصیت",
  "الورد",
  "Elured",
  "الف‌های بلریاند",
  "برادر الورین و الوینگ است."
 ],
 [
  "شخصیت",
  "الوینگ",
  "Elwing",
  "الف‌های بلریاند",
  "همراه ائارندیل به غرب رفت و مادر دو برادر دوقلو شد."
 ],
 [
  "شخصیت",
  "ائول",
  "Eol",
  "الف‌های بلریاند",
  "آهنگر نان الموت و پدر مائگلین است."
 ],
 [
  "شخصیت",
  "بله‌گ",
  "Beleg",
  "الف‌های بلریاند",
  "کماندار دوریات در تلاش برای نجات تورین به دست او کشته شد."
 ],
 [
  "شخصیت",
  "مابلونگ",
  "Mablung",
  "الف‌های بلریاند",
  "شکارچی سنگین‌دست و از نگهبانان تینگول است."
 ],
 [
  "شخصیت",
  "دائرون",
  "Daeron",
  "الف‌های بلریاند",
  "خنیاگر دوریات و ابداع‌کنندهٔ خط کیرت است."
 ],
 [
  "شخصیت",
  "سائروس",
  "Saeros",
  "الف‌های بلریاند",
  "درباری تینگول که تورین را به سخره گرفت است."
 ],
 [
  "شخصیت",
  "نلاس",
  "Nellas",
  "الف‌های بلریاند",
  "الفی که در دفاع از تورین شهادت داد است."
 ],
 [
  "شخصیت",
  "کلبریان",
  "Celebrian",
  "الف‌های بلریاند",
  "دختر گالادریل و کله‌بورن، همسر الروند و مادر آرون است."
 ],
 [
  "شخصیت",
  "گلورفیندل",
  "Glorfindel",
  "الف‌های بلریاند",
  "در کتاب به فرودو در راه ریوندل کمک کرد. فیلم این بخش را به آرون سپرد."
 ],
 [
  "شخصیت",
  "اکتلیون",
  "Ecthelion",
  "الف‌های بلریاند",
  "سالار خاندان چشمه و حریف گوتموگ است."
 ],
 [
  "شخصیت",
  "گلدر",
  "Galdor of Gondolin",
  "الف‌های بلریاند",
  "سالار خاندان درخت در گوندولین است."
 ],
 [
  "شخصیت",
  "پنگولود",
  "Pengolodh",
  "الف‌های بلریاند",
  "دانشمند و تاریخ‌نگار الف‌ها است."
 ],
 [
  "شخصیت",
  "آرانوه",
  "Aranwe",
  "الف‌های بلریاند",
  "پدر وورونوه است."
 ],
 [
  "شخصیت",
  "وورونوه",
  "Voronwe",
  "الف‌های بلریاند",
  "دریانورد و راهنمای تور تا گوندولین است."
 ],
 [
  "شخصیت",
  "گلمیر",
  "Gelmir",
  "الف‌های بلریاند",
  "برادر گویندور و اسیر آنگباند است."
 ],
 [
  "شخصیت",
  "گویندور",
  "Gwindor",
  "الف‌های بلریاند",
  "شاهزاده‌ای از نارگوتروند که تورین را به شهر برد است."
 ],
 [
  "شخصیت",
  "ادراهیل",
  "Edrahil",
  "الف‌های بلریاند",
  "همراه فینرود در مأموریت برن است."
 ],
 [
  "شخصیت",
  "بئور",
  "Beor",
  "اداین",
  "رهبر نخستین گروه انسان‌هایی که فینرود در شرق بلریاند دید است."
 ],
 [
  "شخصیت",
  "باراهیر",
  "Barahir",
  "اداین",
  "حلقه‌ای که فینرود به او داد به آراگورن رسید."
 ],
 [
  "شخصیت",
  "املدیر",
  "Emeldir",
  "اداین",
  "مادر برن که بازماندگان خاندانش را از دورتونیون بیرون برد است."
 ],
 [
  "شخصیت",
  "برگوند",
  "Baragund",
  "اداین",
  "پدر مورون و برادرزادهٔ باراهیر است."
 ],
 [
  "شخصیت",
  "بلگوند",
  "Belegund",
  "اداین",
  "پدر ریان و همراه باراهیر است."
 ],
 [
  "شخصیت",
  "ریان",
  "Rian",
  "اداین",
  "همسر هور و مادر تور است."
 ],
 [
  "شخصیت",
  "مورون",
  "Morwen",
  "اداین",
  "مادر تورین و نیه‌نور بود."
 ],
 [
  "شخصیت",
  "نیه‌نور",
  "Nienor",
  "اداین",
  "خواهر تورین که گلائورونگ حافظه‌اش را از او گرفت است."
 ],
 [
  "شخصیت",
  "لالایت",
  "Lalaith",
  "اداین",
  "دختر خردسال هورین که در بیماری همه‌گیر درگذشت است."
 ],
 [
  "شخصیت",
  "هور",
  "Huor",
  "اداین",
  "برادر هورین و پدر تور است."
 ],
 [
  "شخصیت",
  "تور",
  "Tuor",
  "اداین",
  "پیام اولمو را به تورگون رساند و با ایدریل ازدواج کرد."
 ],
 [
  "شخصیت",
  "هادر",
  "Hador",
  "اداین",
  "سالار دورلومین و صاحب خود اژدها است."
 ],
 [
  "شخصیت",
  "ماراخ",
  "Marach",
  "اداین",
  "رهبر سومین خاندان اداین است."
 ],
 [
  "شخصیت",
  "گالدور بلندبالا",
  "Galdor the Tall",
  "اداین",
  "پسر هادر و پدر هورین و هور است."
 ],
 [
  "شخصیت",
  "هارت",
  "Hareth",
  "اداین",
  "دختر هالمیر و مادر هورین است."
 ],
 [
  "شخصیت",
  "هالت",
  "Haleth",
  "اداین",
  "رهبر هالادین در راه جنگل بره‌تیل است."
 ],
 [
  "شخصیت",
  "هالدار",
  "Haldar",
  "اداین",
  "برادر دوقلوی هالت است."
 ],
 [
  "شخصیت",
  "هالداد",
  "Haldad",
  "اداین",
  "پدر هالت و هالدار است."
 ],
 [
  "شخصیت",
  "هالدیر هالادین",
  "Haldir of Brethil",
  "اداین",
  "رهبر مردم بره‌تیل در نبرد اشک‌های بی‌شمار است."
 ],
 [
  "شخصیت",
  "هاندیر",
  "Handir",
  "اداین",
  "پدر براندیر و سالار بره‌تیل است."
 ],
 [
  "شخصیت",
  "براندیر",
  "Brandir",
  "اداین",
  "درمانگر و رهبر مردم بره‌تیل در روزگار تورین است."
 ],
 [
  "شخصیت",
  "هونه‌تور",
  "Hunthor",
  "اداین",
  "همراه تورین در شکار گلائورونگ است."
 ],
 [
  "شخصیت",
  "آندرت",
  "Andreth",
  "اداین",
  "زن خردمند خاندان بئور و هم‌سخن فینرود است."
 ],
 [
  "شخصیت",
  "باران",
  "Baran",
  "اداین",
  "پسر و جانشین بئور است."
 ],
 [
  "شخصیت",
  "برگور",
  "Bregor",
  "اداین",
  "پدر باراهیر و برگولاس است."
 ],
 [
  "شخصیت",
  "برگولاس",
  "Bregolas",
  "اداین",
  "برادر باراهیر که در نبرد شعلهٔ ناگهان جان باخت است."
 ],
 [
  "شخصیت",
  "براهیر جوان",
  "Barahir of Gondor",
  "اداین",
  "نوهٔ فارامیر و نویسندهٔ روایت آراگورن و آرون است."
 ],
 [
  "شخصیت",
  "الروس",
  "Elros",
  "نومه‌نور",
  "برادر دوقلوی الروند زندگی فانی را برگزید و نخستین شاه نومه‌نور شد."
 ],
 [
  "شخصیت",
  "واردامیر",
  "Vardamir",
  "نومه‌نور",
  "پسر الروس که عصای سلطنت را به فرزندش سپرد است."
 ],
 [
  "شخصیت",
  "تار آماندیل",
  "Tar-Amandil",
  "نومه‌نور",
  "سومین فرمانروای نومه‌نور و پدر تار الندیل است."
 ],
 [
  "شخصیت",
  "تار الندیل",
  "Tar-Elendil",
  "نومه‌نور",
  "پدر سیلمارین و منلدور است."
 ],
 [
  "شخصیت",
  "سیلمارین",
  "Silmarien",
  "نومه‌نور",
  "دختر ارشد تار الندیل و نیای خاندان آندونیه است."
 ],
 [
  "شخصیت",
  "تار منلدور",
  "Tar-Meneldur",
  "نومه‌نور",
  "شاه ستاره‌شناس و پدر آلداریون است."
 ],
 [
  "شخصیت",
  "آلداریون",
  "Aldarion",
  "نومه‌نور",
  "شاه دریانورد و بنیان‌گذار انجمن ماجراجویان است."
 ],
 [
  "شخصیت",
  "ارندیس",
  "Erendis",
  "نومه‌نور",
  "همسر آلداریون که سفرهای دراز او زندگی‌شان را دگرگون کرد است."
 ],
 [
  "شخصیت",
  "آنکالیمه",
  "Ancalime",
  "نومه‌نور",
  "دختر ارندیس و نخستین ملکهٔ فرمانروا است."
 ],
 [
  "شخصیت",
  "تار آناریون",
  "Tar-Anarion",
  "نومه‌نور",
  "پسر آنکالیمه و هشتمین فرمانروا است."
 ],
 [
  "شخصیت",
  "تار سوریون",
  "Tar-Surion",
  "نومه‌نور",
  "پدر تلپری‌ین و نهمین فرمانروا است."
 ],
 [
  "شخصیت",
  "تلپری‌ین",
  "Tar-Telperien",
  "نومه‌نور",
  "دومین ملکهٔ فرمانروا و عمهٔ میناستیر است."
 ],
 [
  "شخصیت",
  "میناستیر",
  "Tar-Minastir",
  "نومه‌نور",
  "پادشاهی که ناوگانش الف‌ها را در برابر سائورون یاری کرد است."
 ],
 [
  "شخصیت",
  "کیریاتان",
  "Tar-Ciryatan",
  "نومه‌نور",
  "کشتی‌ساز و پسر میناستیر است."
 ],
 [
  "شخصیت",
  "آتانا‌میر",
  "Tar-Atanamir",
  "نومه‌نور",
  "شاهی که در پایان عمر از واگذاری قدرت سر باز زد است."
 ],
 [
  "شخصیت",
  "آنکالیمون",
  "Tar-Ancalimon",
  "نومه‌نور",
  "در دوران او جدایی وفاداران و مردان شاه آشکار شد است."
 ],
 [
  "شخصیت",
  "تلمایته",
  "Tar-Telemmaite",
  "نومه‌نور",
  "شاه شیفتهٔ نقره و میتریل است."
 ],
 [
  "شخصیت",
  "وانیملده",
  "Tar-Vanimelde",
  "نومه‌نور",
  "سومین ملکهٔ فرمانروا، علاقه‌مند به رقص و موسیقی است."
 ],
 [
  "شخصیت",
  "آلکارین",
  "Tar-Alcarin",
  "نومه‌نور",
  "پسر وانیملده که پدرش مدتی تختش را تصاحب کرد است."
 ],
 [
  "شخصیت",
  "کالماکیل",
  "Tar-Calmacil",
  "نومه‌نور",
  "فرمانده‌ای که در سواحل سرزمین میانه جنگید است."
 ],
 [
  "شخصیت",
  "آردامین",
  "Tar-Ardamin",
  "نومه‌نور",
  "پدر آدوناخور در فهرست شاهان نومه‌نور است."
 ],
 [
  "شخصیت",
  "آدوناخور",
  "Ar-Adunakhor",
  "نومه‌نور",
  "شاهی که عنوان آدونایی را آشکارا برگزید است."
 ],
 [
  "شخصیت",
  "زیمراتون",
  "Ar-Zimrathon",
  "نومه‌نور",
  "پسر آدوناخور و پدر ساکالتور است."
 ],
 [
  "شخصیت",
  "ساکالتور",
  "Ar-Sakalthor",
  "نومه‌نور",
  "پدر گیمیلزور است."
 ],
 [
  "شخصیت",
  "گیمیلزور",
  "Ar-Gimilzor",
  "نومه‌نور",
  "همسر اینزیلبت و مخالف وفاداران است."
 ],
 [
  "شخصیت",
  "اینزیلبت",
  "Inzilbeth",
  "نومه‌نور",
  "مادر تار پالانتیر و از تبار آندونیه است."
 ],
 [
  "شخصیت",
  "تار پالانتیر",
  "Tar-Palantir",
  "نومه‌نور",
  "پدر میریل که خواهان آشتی با والار بود است."
 ],
 [
  "شخصیت",
  "گیمیلخاد",
  "Gimilkhad",
  "نومه‌نور",
  "برادر تار پالانتیر و پدر فارازون است."
 ],
 [
  "شخصیت",
  "آماندیل",
  "Amandil",
  "نومه‌نور",
  "آخرین سالار آندونیه و پدر الندیل است."
 ],
 [
  "شخصیت",
  "والاندیل آندونیه",
  "Valandil of Andunie",
  "نومه‌نور",
  "پسر سیلمارین و نخستین سالار آندونیه است."
 ],
 [
  "شخصیت",
  "آناریون",
  "Anarion",
  "نومه‌نور",
  "برادر ایسیلدور در محاصرهٔ باراد دور کشته شد."
 ],
 [
  "شخصیت",
  "دورین یکم",
  "Durin I",
  "دورف‌ها",
  "دورین بی‌مرگ بنیان‌گذار خزد دوم بود."
 ],
 [
  "شخصیت",
  "دورین دوم",
  "Durin II",
  "دورف‌ها",
  "از شاهان همنام بنیان‌گذار خزد دوم است."
 ],
 [
  "شخصیت",
  "دورین پنجم",
  "Durin V",
  "دورف‌ها",
  "پنجمین شاه موسوم به دورین در خاندان ریش‌دراز است."
 ],
 [
  "شخصیت",
  "دورین ششم",
  "Durin VI",
  "دورف‌ها",
  "بالروگ موریا او را کشت و به بلای دورین شهرت یافت."
 ],
 [
  "شخصیت",
  "دورین هفتم",
  "Durin VII",
  "دورف‌ها",
  "دورین واپسین که بازگشت به موریا به او نسبت داده می‌شود است."
 ],
 [
  "شخصیت",
  "ناین یکم",
  "Nain I",
  "دورف‌ها",
  "پسر دورین ششم، کشته‌شده به دست بالروگ است."
 ],
 [
  "شخصیت",
  "تراین یکم",
  "Thrain I",
  "دورف‌ها",
  "بنیان‌گذار پادشاهی زیر کوه در اره‌بور است."
 ],
 [
  "شخصیت",
  "تورین یکم",
  "Thorin I",
  "دورف‌ها",
  "پسر تراین یکم که به کوه‌های خاکستری کوچ کرد است."
 ],
 [
  "شخصیت",
  "گلویین شاه",
  "Gloin king",
  "دورف‌ها",
  "پسر تورین یکم و از شاهان کوه‌های خاکستری است."
 ],
 [
  "شخصیت",
  "اویین شاه",
  "Oin king",
  "دورف‌ها",
  "پسر گلویین شاه و پدر ناین دوم است."
 ],
 [
  "شخصیت",
  "ناین دوم",
  "Nain II",
  "دورف‌ها",
  "پدر داین و بورین است."
 ],
 [
  "شخصیت",
  "داین یکم",
  "Dain I",
  "دورف‌ها",
  "پادشاهی که اژدهایی سرد او را کشت است."
 ],
 [
  "شخصیت",
  "ترور",
  "Thror",
  "دورف‌ها",
  "پدربزرگ تورین سپربلوط بود."
 ],
 [
  "شخصیت",
  "فرور",
  "Fror",
  "دورف‌ها",
  "پسر داین یکم که همراه پدرش کشته شد است."
 ],
 [
  "شخصیت",
  "گرور",
  "Gror",
  "دورف‌ها",
  "بنیان‌گذار سکونتگاه دورف‌ها در تپه‌های آهن است."
 ],
 [
  "شخصیت",
  "تراین دوم",
  "Thrain II",
  "دورف‌ها",
  "پدر تورین، نقشه و کلید اره‌بور را در دول گولدور به گندالف سپرد."
 ],
 [
  "شخصیت",
  "فررین",
  "Frerin",
  "دورف‌ها",
  "برادر تورین که در نبرد آزانولبیزار کشته شد است."
 ],
 [
  "شخصیت",
  "دیس",
  "Dis",
  "دورف‌ها",
  "خواهر تورین و مادر فیلی و کیلی است."
 ],
 [
  "شخصیت",
  "ناین پسر گرور",
  "Nain son of Gror",
  "دورف‌ها",
  "پدر داین پاآهنین و حریف آزوگ است."
 ],
 [
  "شخصیت",
  "داین پاآهنین",
  "Dain Ironfoot",
  "دورف‌ها",
  "پس از مرگ تورین پادشاه زیر کوه شد."
 ],
 [
  "شخصیت",
  "تورین سوم",
  "Thorin III",
  "دورف‌ها",
  "پسر داین و جانشین او در اره‌بور است."
 ],
 [
  "شخصیت",
  "فوندین",
  "Fundin",
  "دورف‌ها",
  "پدر بالین و دوالین است."
 ],
 [
  "شخصیت",
  "گروین",
  "Groin",
  "دورف‌ها",
  "پدر گلوین و اویین است."
 ],
 [
  "شخصیت",
  "فارین",
  "Farin",
  "دورف‌ها",
  "پدر فوندین و گروین است."
 ],
 [
  "شخصیت",
  "بورین",
  "Borin",
  "دورف‌ها",
  "پسر ناین دوم و نیای بالین است."
 ],
 [
  "شخصیت",
  "میم",
  "Mim",
  "دورف‌ها",
  "دورف خرداندامی که به تورین پناه داد است."
 ],
 [
  "شخصیت",
  "خیم",
  "Khim",
  "دورف‌ها",
  "پسر میم که تیر آندروگ به او خورد است."
 ],
 [
  "شخصیت",
  "ایبون",
  "Ibun",
  "دورف‌ها",
  "پسر دیگر میم در آمون رود است."
 ],
 [
  "شخصیت",
  "تلخار",
  "Telchar",
  "دورف‌ها",
  "آهنگر نوگرود نارسیل را ساخت."
 ],
 [
  "شخصیت",
  "نار",
  "Nar",
  "دورف‌ها",
  "همراه ترور در واپسین سفرش به موریا است."
 ],
 [
  "شخصیت",
  "فیلی",
  "Fili",
  "هابیت",
  "برادر کیلی و خواهرزادهٔ تورین است."
 ],
 [
  "شخصیت",
  "کیلی",
  "Kili",
  "هابیت",
  "پیوند عاشقانه‌اش با تائوریل به فیلم اختصاص دارد."
 ],
 [
  "شخصیت",
  "دوالین",
  "Dwalin",
  "هابیت",
  "برادر بالین و نخستین مهمان دورف بیلبو است."
 ],
 [
  "شخصیت",
  "اویین",
  "Oin",
  "هابیت",
  "برادر گلوین و عضو گروه بالین در موریا است."
 ],
 [
  "شخصیت",
  "دوری",
  "Dori",
  "هابیت",
  "دورفی که بیلبو را در تونل‌های گابلین‌ها بر دوش کشید است."
 ],
 [
  "شخصیت",
  "نوری دورف",
  "Nori",
  "هابیت",
  "عضو گروه تورین است و با نوری هارفوت تفاوت دارد."
 ],
 [
  "شخصیت",
  "اوری",
  "Ori",
  "هابیت",
  "از همراهان بالین و کاتبان دفتر مزربول است."
 ],
 [
  "شخصیت",
  "بیفور",
  "Bifur",
  "هابیت",
  "پسرعموی بوفور و بومبور است."
 ],
 [
  "شخصیت",
  "بوفور",
  "Bofur",
  "هابیت",
  "برادر بومبور و همراه تورین است."
 ],
 [
  "شخصیت",
  "بومبور",
  "Bombur",
  "هابیت",
  "دورفی که در رود افسون‌شده به خواب رفت است."
 ],
 [
  "شخصیت",
  "بئورن",
  "Beorn",
  "هابیت",
  "می‌تواند به خرس بدل شود و به گروه تورین پناه می‌دهد."
 ],
 [
  "شخصیت",
  "آزوگ",
  "Azog",
  "هابیت",
  "در کتاب پیش از سفر بیلبو کشته شد. در فیلم تورین را تعقیب می‌کند."
 ],
 [
  "شخصیت",
  "بولگ",
  "Bolg",
  "هابیت",
  "پسر آزوگ و فرمانده اورک‌ها در نبرد پنج سپاه است."
 ],
 [
  "شخصیت",
  "پادشاه گابلین",
  "Great Goblin",
  "هابیت",
  "فرمانروای گابلین‌های کوهستان مه‌آلود است."
 ],
 [
  "شخصیت",
  "رواک",
  "Roac",
  "هابیت",
  "کلاغی که خبر مرگ اسماگ را به تورین رساند است."
 ],
 [
  "شخصیت",
  "کارک",
  "Carc",
  "هابیت",
  "کلاغ دوست دورف‌ها و پدر رواک است."
 ],
 [
  "شخصیت",
  "شهردار شهر دریاچه",
  "Master of Lake-town",
  "هابیت",
  "حاکم اسگاروت هنگام ورود دورف‌ها است."
 ],
 [
  "شخصیت",
  "آلفرید",
  "Alfrid",
  "هابیت",
  "دستیار شهردار در اقتباس سینمایی است."
 ],
 [
  "شخصیت",
  "بین",
  "Bain",
  "هابیت",
  "پسر بارد و پدر برند است."
 ],
 [
  "شخصیت",
  "سیگرید",
  "Sigrid",
  "هابیت",
  "دختر بارد در فیلم‌های هابیت است."
 ],
 [
  "شخصیت",
  "تیلدا",
  "Tilda",
  "هابیت",
  "دختر کوچک بارد در فیلم‌های هابیت است."
 ],
 [
  "شخصیت",
  "تام ترول",
  "Tom Troll",
  "هابیت",
  "یکی از سه ترولی که تا طلوع خورشید بحث کردند است."
 ],
 [
  "شخصیت",
  "برت",
  "Bert",
  "هابیت",
  "همراه تام و ویلیام کنار آتش است."
 ],
 [
  "شخصیت",
  "ویلیام",
  "William Troll",
  "هابیت",
  "ترولی که بیلبو دست در جیبش کرد است."
 ],
 [
  "شخصیت",
  "بانگو",
  "Bungo",
  "شایر",
  "پدر بیلبو و سازندهٔ بگ‌اند است."
 ],
 [
  "شخصیت",
  "بلادونا",
  "Belladonna Took",
  "شایر",
  "مادر بیلبو و دختر توک پیر است."
 ],
 [
  "شخصیت",
  "دروگو",
  "Drogo",
  "شایر",
  "پدر فرودو که در برندی‌واین غرق شد است."
 ],
 [
  "شخصیت",
  "پریمولا",
  "Primula",
  "شایر",
  "مادر فرودو و دختر گوربادوک است."
 ],
 [
  "شخصیت",
  "فوسکو",
  "Fosco",
  "شایر",
  "پدر دروگو، دورا و دودو است."
 ],
 [
  "شخصیت",
  "دورا",
  "Dora Baggins",
  "شایر",
  "عمهٔ فرودو و نویسندهٔ نامه‌های پر از اندرز است."
 ],
 [
  "شخصیت",
  "دودو",
  "Dudo",
  "شایر",
  "عموی فرودو و پدر دیزی است."
 ],
 [
  "شخصیت",
  "بالْبو",
  "Balbo Baggins",
  "شایر",
  "نیای شاخه‌های بیلبو و فرودو در خاندان بگینز است."
 ],
 [
  "شخصیت",
  "مانگو",
  "Mungo",
  "شایر",
  "پدر بانگو و پدربزرگ بیلبو است."
 ],
 [
  "شخصیت",
  "لارگو",
  "Largo",
  "شایر",
  "پدر فوسکو و نیای فرودو است."
 ],
 [
  "شخصیت",
  "لانگو",
  "Longo",
  "شایر",
  "پدر اوتو و عموی بیلبو است."
 ],
 [
  "شخصیت",
  "اوتو",
  "Otho",
  "شایر",
  "شوهر لوبلیا و پسرعموی بیلبو است."
 ],
 [
  "شخصیت",
  "لوبلیا",
  "Lobelia",
  "شایر",
  "مادر لوتو که در برابر افراد شارکی ایستاد است."
 ],
 [
  "شخصیت",
  "لوتو",
  "Lotho",
  "شایر",
  "پسر اوتو و خریدار بگ‌اند است."
 ],
 [
  "شخصیت",
  "جرونتیوس",
  "Gerontius",
  "شایر",
  "توک پیر، پدربزرگ مادری بیلبو است."
 ],
 [
  "شخصیت",
  "پالادین",
  "Paladin",
  "شایر",
  "پدر پیپین و فرمانروای توک‌لند است."
 ],
 [
  "شخصیت",
  "اگلانتین",
  "Eglantine",
  "شایر",
  "مادر پیپین از خاندان بنکس است."
 ],
 [
  "شخصیت",
  "پرل",
  "Pearl",
  "شایر",
  "خواهر بزرگ پیپین است."
 ],
 [
  "شخصیت",
  "پیمپرنل",
  "Pimpernel",
  "شایر",
  "دومین دختر پالادین است."
 ],
 [
  "شخصیت",
  "پروینکا",
  "Pervinca",
  "شایر",
  "کوچک‌ترین خواهر پیپین است."
 ],
 [
  "شخصیت",
  "اسمرالدا",
  "Esmeralda",
  "شایر",
  "مادر مری و خواهر پالادین است."
 ],
 [
  "شخصیت",
  "سارادوک",
  "Saradoc",
  "شایر",
  "پدر مری و ارباب باکلند است."
 ],
 [
  "شخصیت",
  "برندی‌باک گوربادوک",
  "Gorbadoc",
  "شایر",
  "پدر پریمولا و ارباب برندی‌هال است."
 ],
 [
  "شخصیت",
  "روریماک",
  "Rorimac",
  "شایر",
  "پدربزرگ مری و برادر پریمولا است."
 ],
 [
  "شخصیت",
  "فردگار",
  "Fredegar",
  "شایر",
  "بولجر فربه که در کریک‌هالو ماند است."
 ],
 [
  "شخصیت",
  "استلا",
  "Estella",
  "شایر",
  "خواهر فردگار و همسر مری است."
 ],
 [
  "شخصیت",
  "رزی کاتن",
  "Rosie Cotton",
  "شایر",
  "همسر سم و مادر الانور است."
 ],
 [
  "شخصیت",
  "هامفست",
  "Hamfast",
  "شایر",
  "باغبان بگ‌اند و پدر سم است."
 ],
 [
  "شخصیت",
  "بل گودچایلد",
  "Bell Goodchild",
  "شایر",
  "مادر سم و همسر هامفست است."
 ],
 [
  "شخصیت",
  "الانور",
  "Elanor",
  "شایر",
  "دختر بزرگ سم و رزی است."
 ],
 [
  "شخصیت",
  "فرودو گاردنر",
  "Frodo Gardner",
  "شایر",
  "پسر سم، همنام فرودو بگینز است."
 ],
 [
  "شخصیت",
  "رُز گاردنر",
  "Rose Gardner",
  "شایر",
  "دختر سم و همنام مادرش است."
 ],
 [
  "شخصیت",
  "تولمن",
  "Tolman Cotton",
  "شایر",
  "کشاورز بای‌واتر و پدر رزی است."
 ],
 [
  "شخصیت",
  "مگوت",
  "Farmer Maggot",
  "شایر",
  "کشاورزی که هابیت‌ها را تا نزدیکی گذرگاه برد است."
 ],
 [
  "شخصیت",
  "تد سندی‌من",
  "Ted Sandyman",
  "شایر",
  "پسر آسیابان هابیتون و حامی تغییرات شارکی است."
 ],
 [
  "شخصیت",
  "ائورل",
  "Eorl",
  "روهان",
  "برای یاری گوندور شتافت و نخستین شاه روهان شد."
 ],
 [
  "شخصیت",
  "برگو",
  "Brego",
  "روهان",
  "پسر ائورل و سازندهٔ تالار مدوسلد است."
 ],
 [
  "شخصیت",
  "آلدور",
  "Aldor",
  "روهان",
  "پسر برگو با سلطنتی طولانی است."
 ],
 [
  "شخصیت",
  "فریا",
  "Frea",
  "روهان",
  "پسر آلدور و چهارمین شاه است."
 ],
 [
  "شخصیت",
  "فریاوینه",
  "Freawine",
  "روهان",
  "پنجمین شاه و پدر گلد‌وینه است."
 ],
 [
  "شخصیت",
  "گلد‌وینه",
  "Goldwine",
  "روهان",
  "ششمین شاه و پدر دئور است."
 ],
 [
  "شخصیت",
  "دئور",
  "Deor",
  "روهان",
  "شاهی که با پیشروی دونلندی‌ها روبه‌رو شد است."
 ],
 [
  "شخصیت",
  "گرام",
  "Gram",
  "روهان",
  "پدر هلم و هشتمین شاه است."
 ],
 [
  "شخصیت",
  "هلم پتک‌دست",
  "Helm Hammerhand",
  "روهان",
  "شاه روهان و پناهندهٔ دژ شاخ‌آواز در زمستان طولانی است."
 ],
 [
  "شخصیت",
  "هاما پسر هلم",
  "Hama son of Helm",
  "روهان",
  "پسر هلم که در جست‌وجوی آذوقه ناپدید شد است."
 ],
 [
  "شخصیت",
  "هالت پسر هلم",
  "Haleth son of Helm",
  "روهان",
  "پسر هلم و مدافع ادوراس است."
 ],
 [
  "شخصیت",
  "فرئالاف",
  "Frealaf",
  "روهان",
  "خواهرزاده و جانشین هلم است."
 ],
 [
  "شخصیت",
  "بریتا",
  "Brytta",
  "روهان",
  "پسر فرئالاف، مشهور به بخشندگی است."
 ],
 [
  "شخصیت",
  "والدا",
  "Walda",
  "روهان",
  "پادشاهی که در کمین اورک‌ها افتاد است."
 ],
 [
  "شخصیت",
  "فولکا",
  "Folca",
  "روهان",
  "شاه شکارچی و حریف گراز اورهولت است."
 ],
 [
  "شخصیت",
  "فولواین",
  "Folcwine",
  "روهان",
  "پدر دو شاهزادهٔ دوقلو که به گوندور یاری رساندند است."
 ],
 [
  "شخصیت",
  "فنگل",
  "Fengel",
  "روهان",
  "پدر تنگل و پدربزرگ تئودن است."
 ],
 [
  "شخصیت",
  "تنگل",
  "Thengel",
  "روهان",
  "پدر تئودن که مدتی در گوندور زیست است."
 ],
 [
  "شخصیت",
  "مورون لسارناخ",
  "Morwen of Lossarnach",
  "روهان",
  "ملکهٔ روهان و مادر تئودن است."
 ],
 [
  "شخصیت",
  "تئودوین",
  "Theodwyn",
  "روهان",
  "خواهر تئودن و مادر ائومر و ائوین است."
 ],
 [
  "شخصیت",
  "ائوموند",
  "Eomund",
  "روهان",
  "مارشال روهان و پدر ائوین است."
 ],
 [
  "شخصیت",
  "تئودرد",
  "Theodred",
  "روهان",
  "پسر تئودن و فرماندهٔ سواره‌نظام در گذرگاه ایزن است."
 ],
 [
  "شخصیت",
  "الف‌هیلد",
  "Elfhild",
  "روهان",
  "همسر تئودن و مادر تئودرد است."
 ],
 [
  "شخصیت",
  "گریما",
  "Grima",
  "روهان",
  "مشاور تئودن و جاسوس سارومان است."
 ],
 [
  "شخصیت",
  "هاما",
  "Hama",
  "روهان",
  "نگهبان درهای تالار طلایی است."
 ],
 [
  "شخصیت",
  "گاملینگ",
  "Gamling",
  "روهان",
  "مدافع سالخوردهٔ درهٔ هلم است."
 ],
 [
  "شخصیت",
  "ارکن‌براند",
  "Erkenbrand",
  "روهان",
  "فرماندهٔ وستفولد که با گندالف به یاری مدافعان آمد است."
 ],
 [
  "شخصیت",
  "الف‌هلم",
  "Elfhelm",
  "روهان",
  "مارشال روهان و فرماندهٔ دسته‌ای که مری در آن پنهان شد است."
 ],
 [
  "شخصیت",
  "گوت‌لاف",
  "Guthlaf",
  "روهان",
  "پرچم‌دار تئودن در پله‌نور است."
 ],
 [
  "شخصیت",
  "لوتیریل",
  "Lothiriel",
  "روهان",
  "دختر ایمراهیل و همسر ائومر است."
 ],
 [
  "شخصیت",
  "آراتورن دوم",
  "Arathorn II",
  "گوندور و آرنور",
  "پدر آراگورن و سردار دونه‌داین است."
 ],
 [
  "شخصیت",
  "گیلرائن",
  "Gilraen",
  "گوندور و آرنور",
  "مادر آراگورن که او را در ریوندل بزرگ کرد است."
 ],
 [
  "شخصیت",
  "الداریون",
  "Eldarion",
  "گوندور و آرنور",
  "پسر آراگورن و آرون و وارث پادشاهی متحد است."
 ],
 [
  "شخصیت",
  "آرادور",
  "Arador",
  "گوندور و آرنور",
  "پدر آراتورن و پدربزرگ آراگورن است."
 ],
 [
  "شخصیت",
  "دیرهائل",
  "Dirhael",
  "گوندور و آرنور",
  "پدر گیلرائن است."
 ],
 [
  "شخصیت",
  "ایوورون",
  "Ivorwen",
  "گوندور و آرنور",
  "مادر گیلرائن که ازدواج دخترش را تأیید کرد است."
 ],
 [
  "شخصیت",
  "منلدیل",
  "Meneldil",
  "گوندور و آرنور",
  "پسر آناریون و فرمانروای گوندور است."
 ],
 [
  "شخصیت",
  "والاندیل",
  "Valandil",
  "گوندور و آرنور",
  "کوچک‌ترین پسر ایسیلدور و وارث آرنور است."
 ],
 [
  "شخصیت",
  "الندور",
  "Elendur",
  "گوندور و آرنور",
  "پسر بزرگ ایسیلدور در نبرد دشت‌های زنبق است."
 ],
 [
  "شخصیت",
  "آراتان",
  "Aratan",
  "گوندور و آرنور",
  "پسر دوم ایسیلدور است."
 ],
 [
  "شخصیت",
  "کیریون",
  "Ciryon",
  "گوندور و آرنور",
  "پسر سوم ایسیلدور است."
 ],
 [
  "شخصیت",
  "ایمراهیل",
  "Imrahil",
  "گوندور و آرنور",
  "شاهزادهٔ دول آمروت و دایی فارامیر است."
 ],
 [
  "شخصیت",
  "فیندویلاس دول آمروت",
  "Finduilas of Dol Amroth",
  "گوندور و آرنور",
  "همسر دنه‌تور و مادر بورومیر و فارامیر است."
 ],
 [
  "شخصیت",
  "اکتلیون دوم",
  "Ecthelion II",
  "گوندور و آرنور",
  "پدر دنه‌تور و کارگزار گوندور است."
 ],
 [
  "شخصیت",
  "برگوند نگهبان",
  "Beregond",
  "گوندور و آرنور",
  "نگهبان ارگ که برای نجات فارامیر شتافت است."
 ],
 [
  "شخصیت",
  "برگیل",
  "Bergil",
  "گوندور و آرنور",
  "پسر برگوند و راهنمای پیپین در شهر است."
 ],
 [
  "شخصیت",
  "ایورت",
  "Ioreth",
  "گوندور و آرنور",
  "زنی از خانه‌های درمان که نشانهٔ دست‌های شاه را یادآوری کرد است."
 ],
 [
  "شخصیت",
  "هالباراد",
  "Halbarad",
  "گوندور و آرنور",
  "تکاور شمال که پرچم آرون را آورد است."
 ],
 [
  "شخصیت",
  "مالبت",
  "Malbeth",
  "گوندور و آرنور",
  "پیشگویی که نام آخرین شاه آرتداین را برگزید است."
 ],
 [
  "شخصیت",
  "الادان",
  "Elladan",
  "گوندور و آرنور",
  "پسر الروند و برادر دوقلوی الروهیر است."
 ],
 [
  "شخصیت",
  "الروهیر",
  "Elrohir",
  "گوندور و آرنور",
  "پسر الروند و برادر آرون است."
 ],
 [
  "شخصیت",
  "کیریون کارگزار",
  "Cirion",
  "گوندور و آرنور",
  "کارگزاری که کاله‌ناردون را به ائورل واگذار کرد است."
 ],
 [
  "شخصیت",
  "ائارنیل دوم",
  "Earnil II",
  "گوندور و آرنور",
  "فرماندهٔ پیروز بر ارابه‌سواران و پدر ائارنور است."
 ],
 [
  "شخصیت",
  "ائارنور",
  "Earnur",
  "گوندور و آرنور",
  "آخرین شاه گوندور پیش از دوران کارگزاران است."
 ],
 [
  "شخصیت",
  "آروِدوی",
  "Arvedui",
  "گوندور و آرنور",
  "آخرین شاه آرتداین است."
 ],
 [
  "شخصیت",
  "فیریل",
  "Firiel",
  "گوندور و آرنور",
  "دختر اوندوهر و همسر آروِدوی است."
 ],
 [
  "شخصیت",
  "آرانارت",
  "Aranarth",
  "گوندور و آرنور",
  "نخستین سردار دونه‌داین شمال است."
 ],
 [
  "شخصیت",
  "البورون",
  "Elboron",
  "گوندور و آرنور",
  "پسر فارامیر و ائوین است."
 ],
 [
  "مکان",
  "آمان",
  "Aman",
  "آمان",
  "قارهٔ غربی و جایگاه والینور"
 ],
 [
  "مکان",
  "تانیکوئتیل",
  "Taniquetil",
  "آمان",
  "بلندترین قلهٔ پلوری و خانهٔ مانوه و واردا"
 ],
 [
  "مکان",
  "پلوری",
  "Pelori",
  "آمان",
  "دیوارهٔ کوهستانی ساحل شرقی آمان"
 ],
 [
  "مکان",
  "تیریون",
  "Tirion",
  "آمان",
  "شهر الف‌ها بر فراز تپهٔ تونا"
 ],
 [
  "مکان",
  "آلکوالونده",
  "Alqualonde",
  "آمان",
  "بندر قوها و خانهٔ تلری"
 ],
 [
  "مکان",
  "تول اره‌سئا",
  "Tol Eressea",
  "آمان",
  "جزیرهٔ تنهای خلیج الدامار"
 ],
 [
  "مکان",
  "والیمار",
  "Valmar",
  "آمان",
  "شهر والار در دشت والینور"
 ],
 [
  "مکان",
  "تالارهای ماندوس",
  "Halls of Mandos",
  "آمان",
  "جایگاه ارواح الف‌های درگذشته"
 ],
 [
  "مکان",
  "لورین آمان",
  "Lorien of Aman",
  "آمان",
  "باغ‌های ایرمو و استه"
 ],
 [
  "مکان",
  "الدَمار",
  "Eldamar",
  "آمان",
  "سرزمین الف‌ها در ساحل آمان"
 ],
 [
  "مکان",
  "کالا‌کیریا",
  "Calacirya",
  "آمان",
  "گذرگاهی میان کوه‌های پلوری"
 ],
 [
  "مکان",
  "هلکاراکسه",
  "Helcaraxe",
  "آمان",
  "یخ‌های میان آمان و شمال سرزمین میانه"
 ],
 [
  "مکان",
  "بلگائر",
  "Belegaer",
  "آمان",
  "دریای بزرگ میان دو قاره"
 ],
 [
  "مکان",
  "نارگوتروند",
  "Nargothrond",
  "بلریاند",
  "دژ غاری فینرود بر کرانهٔ ناروگ"
 ],
 [
  "مکان",
  "منگروت",
  "Menegroth",
  "بلریاند",
  "هزار غار و پایتخت تینگول"
 ],
 [
  "مکان",
  "هیثلوم",
  "Hithlum",
  "بلریاند",
  "سرزمین مه‌آلود در شمال غرب"
 ],
 [
  "مکان",
  "دورلومین",
  "Dor-lomin",
  "بلریاند",
  "خانهٔ خاندان هادر"
 ],
 [
  "مکان",
  "میتریم",
  "Mithrim",
  "بلریاند",
  "دریاچه و ناحیهٔ گرد آن در هیثلوم"
 ],
 [
  "مکان",
  "فالاس",
  "Falas",
  "بلریاند",
  "سواحل قلمرو گیردان"
 ],
 [
  "مکان",
  "بریثومبار",
  "Brithombar",
  "بلریاند",
  "بندر شمالی فالاس"
 ],
 [
  "مکان",
  "اگلارست",
  "Eglarest",
  "بلریاند",
  "بندر جنوبی فالاس"
 ],
 [
  "مکان",
  "اوسیریاند",
  "Ossiriand",
  "بلریاند",
  "سرزمین هفت رود و الف‌های سبز"
 ],
 [
  "مکان",
  "تول گالن",
  "Tol Galen",
  "بلریاند",
  "جزیرهٔ محل زندگی برن و لوتین"
 ],
 [
  "مکان",
  "تول سیریون",
  "Tol Sirion",
  "بلریاند",
  "جزیرهٔ برج میناس تیریت دوران اول و دژ بعدی سائورون"
 ],
 [
  "مکان",
  "تانگورودریم",
  "Thangorodrim",
  "بلریاند",
  "سه قله بر فراز آنگباند"
 ],
 [
  "مکان",
  "آردگالن",
  "Ard-galen",
  "بلریاند",
  "دشت سبز که بعدها آنفاگلیث نام گرفت"
 ],
 [
  "مکان",
  "دورتونیون",
  "Dorthonion",
  "بلریاند",
  "بلندی‌های کاج‌پوش معروف به تائور نو فوین"
 ],
 [
  "مکان",
  "بره‌تیل",
  "Brethil",
  "بلریاند",
  "جنگل پناهگاه هالادین"
 ],
 [
  "مکان",
  "نان الموت",
  "Nan Elmoth",
  "بلریاند",
  "جنگل تاریک ائول"
 ],
 [
  "مکان",
  "آمون رود",
  "Amon Rudh",
  "بلریاند",
  "تپهٔ سرخ و خانهٔ میم"
 ],
 [
  "مکان",
  "سیریون",
  "Sirion",
  "بلریاند",
  "رود بزرگ بلریاند تا دریای غرب"
 ],
 [
  "مکان",
  "ناروگ",
  "Narog",
  "بلریاند",
  "رود کنار نارگوتروند"
 ],
 [
  "مکان",
  "گلیون",
  "Gelion",
  "بلریاند",
  "رود غرب اوسیریاند"
 ],
 [
  "مکان",
  "خلیج بالار",
  "Bay of Balar",
  "بلریاند",
  "خلیج بزرگ جنوب بلریاند"
 ],
 [
  "مکان",
  "جزیرهٔ بالار",
  "Isle of Balar",
  "بلریاند",
  "پناهگاه گیردان و گیل‌گالاد"
 ],
 [
  "مکان",
  "گدار آروس",
  "Arossiach",
  "بلریاند",
  "گدارهای رود آروس"
 ],
 [
  "مکان",
  "اخرودریات",
  "Echoriath",
  "بلریاند",
  "حلقهٔ کوه‌های پیرامون گوندولین"
 ],
 [
  "مکان",
  "نِوراست",
  "Nevrast",
  "بلریاند",
  "نخستین قلمرو تورگون در ساحل"
 ],
 [
  "مکان",
  "نوگرود",
  "Nogrod",
  "بلریاند",
  "شهر دورف‌ها در کوه‌های آبی"
 ],
 [
  "مکان",
  "به‌لگوست",
  "Belegost",
  "بلریاند",
  "شهر دیگر دورف‌ها در کوه‌های آبی"
 ],
 [
  "مکان",
  "آرمنلوس",
  "Armenelos",
  "نومه‌نور",
  "پایتخت شاهان جزیره"
 ],
 [
  "مکان",
  "منلتارما",
  "Meneltarma",
  "نومه‌نور",
  "کوه مقدس در مرکز جزیره"
 ],
 [
  "مکان",
  "رومنا",
  "Romenna",
  "نومه‌نور",
  "بندر شرقی و مبدأ کشتی‌های وفاداران"
 ],
 [
  "مکان",
  "آندونیه",
  "Andunie",
  "نومه‌نور",
  "بندر غربی و خانهٔ نیاکان الندیل"
 ],
 [
  "مکان",
  "الدالونده",
  "Eldalonde",
  "نومه‌نور",
  "بندر خلیج الدانا"
 ],
 [
  "مکان",
  "فوروستار",
  "Forostar",
  "نومه‌نور",
  "شمال سنگی جزیره"
 ],
 [
  "مکان",
  "آندوستار",
  "Andustar",
  "نومه‌نور",
  "بازوی غربی نومه‌نور"
 ],
 [
  "مکان",
  "هیارنوستار",
  "Hyarnustar",
  "نومه‌نور",
  "جنوب غربی و تاکستان‌ها"
 ],
 [
  "مکان",
  "هیارروستار",
  "Hyarrostar",
  "نومه‌نور",
  "جنگل‌های جنوب شرقی"
 ],
 [
  "مکان",
  "اوروستار",
  "Orrostar",
  "نومه‌نور",
  "سرزمین شرقی و کشتزارها"
 ],
 [
  "مکان",
  "میتال‌مار",
  "Mittalmar",
  "نومه‌نور",
  "ناحیهٔ میانی جزیره"
 ],
 [
  "مکان",
  "امریه",
  "Emerie",
  "نومه‌نور",
  "چراگاه‌های بخش مرکزی"
 ],
 [
  "مکان",
  "خلیج الدانا",
  "Bay of Eldanna",
  "نومه‌نور",
  "خلیج غربی نومه‌نور"
 ],
 [
  "مکان",
  "اریادور",
  "Eriador",
  "اریادور",
  "سرزمین میان کوه‌های آبی و مه‌آلود"
 ],
 [
  "مکان",
  "آرنور",
  "Arnor",
  "اریادور",
  "پادشاهی شمالی دونه‌داین"
 ],
 [
  "مکان",
  "آنومیناس",
  "Annuminas",
  "اریادور",
  "پایتخت نخستین آرنور کنار دریاچهٔ اون‌دیم"
 ],
 [
  "مکان",
  "فورنوست",
  "Fornost",
  "اریادور",
  "پایتخت آرتداین"
 ],
 [
  "مکان",
  "آرتداین",
  "Arthedain",
  "اریادور",
  "بخش شمال غربی آرنور پس از تقسیم"
 ],
 [
  "مکان",
  "کاردولان",
  "Cardolan",
  "اریادور",
  "بخش جنوبی آرنور"
 ],
 [
  "مکان",
  "رودائور",
  "Rhudaur",
  "اریادور",
  "بخش شرقی آرنور"
 ],
 [
  "مکان",
  "آنگمار",
  "Angmar",
  "اریادور",
  "قلمرو شاه جادوپیشه"
 ],
 [
  "مکان",
  "کارن دوم",
  "Carn Dum",
  "اریادور",
  "دژ اصلی آنگمار"
 ],
 [
  "مکان",
  "کوه‌های آبی",
  "Blue Mountains",
  "اریادور",
  "ارِد لوین در شمال غرب سرزمین میانه"
 ],
 [
  "مکان",
  "هابیتون",
  "Hobbiton",
  "اریادور",
  "روستای بیلبو و فرودو"
 ],
 [
  "مکان",
  "بگ‌اند",
  "Bag End",
  "اریادور",
  "خانهٔ زیر تپهٔ بیلبو"
 ],
 [
  "مکان",
  "بای‌واتر",
  "Bywater",
  "اریادور",
  "روستای کنار آب و محل نبرد پایان شایر"
 ],
 [
  "مکان",
  "باکلند",
  "Buckland",
  "اریادور",
  "سرزمین برندی‌باک‌ها در شرق رود"
 ],
 [
  "مکان",
  "کریک‌هالو",
  "Crickhollow",
  "اریادور",
  "خانهٔ موقت فرودو در باکلند"
 ],
 [
  "مکان",
  "جنگل کهن",
  "Old Forest",
  "اریادور",
  "قلمرو بید پیر و همسایهٔ تام بامبادیل"
 ],
 [
  "مکان",
  "بلندی‌های گورپشته",
  "Barrow-downs",
  "اریادور",
  "گورهای باستانی میان جنگل و بری"
 ],
 [
  "مکان",
  "اسبچهٔ راهوار",
  "Prancing Pony",
  "اریادور",
  "مهمانخانهٔ بری و محل دیدار با آراگورن"
 ],
 [
  "مکان",
  "ودرتاپ",
  "Weathertop",
  "اریادور",
  "آمون سول و محل زخمی شدن فرودو"
 ],
 [
  "مکان",
  "برندی‌واین",
  "Brandywine",
  "اریادور",
  "رود باراندوین در مرز شایر"
 ],
 [
  "مکان",
  "بروئینن",
  "Bruinen",
  "اریادور",
  "رود پرخروش نزدیک ریوندل"
 ],
 [
  "مکان",
  "میت‌ایتل",
  "Mitheithel",
  "اریادور",
  "رود خاکستری و محل آخرین پل"
 ],
 [
  "مکان",
  "تپه‌های ترول",
  "Trollshaws",
  "اریادور",
  "ناحیهٔ برخورد بیلبو با سه ترول"
 ],
 [
  "مکان",
  "تاربَد",
  "Tharbad",
  "اریادور",
  "گذرگاه قدیم رود گواتلو"
 ],
 [
  "مکان",
  "ارِد میترین",
  "Grey Mountains",
  "اریادور",
  "کوه‌های خاکستری در شمال"
 ],
 [
  "مکان",
  "رووانیون",
  "Rhovanion",
  "رووانیون",
  "سرزمین وحشی در شرق کوه‌های مه‌آلود"
 ],
 [
  "مکان",
  "کوه‌های مه‌آلود",
  "Misty Mountains",
  "رووانیون",
  "هیتائگلیر و مانع طبیعی شرق اریادور"
 ],
 [
  "مکان",
  "گذرگاه بلند",
  "High Pass",
  "رووانیون",
  "راه کوهستانی گروه تورین"
 ],
 [
  "مکان",
  "شهر گابلین‌ها",
  "Goblin-town",
  "رووانیون",
  "تونل‌های زیر گذرگاه بلند"
 ],
 [
  "مکان",
  "خانهٔ بئورن",
  "Beorn's Hall",
  "رووانیون",
  "پناهگاه گروه تورین پیش از ورود به جنگل"
 ],
 [
  "مکان",
  "تالار تراندویل",
  "Woodland Realm",
  "رووانیون",
  "کاخ و دژ شاه الف‌های جنگلی"
 ],
 [
  "مکان",
  "شهر دریاچه",
  "Lake-town",
  "رووانیون",
  "اسگاروت بر روی آب"
 ],
 [
  "مکان",
  "دیل",
  "Dale",
  "رووانیون",
  "شهر انسان‌ها در پای اره‌بور"
 ],
 [
  "مکان",
  "دریاچهٔ دراز",
  "Long Lake",
  "رووانیون",
  "دریاچهٔ اسگاروت"
 ],
 [
  "مکان",
  "تپه‌های آهن",
  "Iron Hills",
  "رووانیون",
  "قلمرو داین در شرق"
 ],
 [
  "مکان",
  "رود روان",
  "River Running",
  "رووانیون",
  "کلدوین که از اره‌بور سرچشمه می‌گیرد"
 ],
 [
  "مکان",
  "دشت‌های زنبق",
  "Gladden Fields",
  "رووانیون",
  "محل از دست رفتن حلقه از دست ایسیلدور"
 ],
 [
  "مکان",
  "آندوین",
  "Anduin",
  "رووانیون",
  "رود بزرگ از شمال تا خلیج بلفالاس"
 ],
 [
  "مکان",
  "کارادراس",
  "Caradhras",
  "رووانیون",
  "شاخ سرخ که راه یاران را بست"
 ],
 [
  "مکان",
  "دروازهٔ دورین",
  "Doors of Durin",
  "رووانیون",
  "ورودی غربی موریا"
 ],
 [
  "مکان",
  "پل خزد دوم",
  "Bridge of Khazad-dum",
  "رووانیون",
  "پل باریک بر شکاف عمیق"
 ],
 [
  "مکان",
  "آزانولبیزار",
  "Dimrill Dale",
  "رووانیون",
  "درهٔ مقابل دروازهٔ شرقی موریا"
 ],
 [
  "مکان",
  "کاراس گالادون",
  "Caras Galadhon",
  "رووانیون",
  "شهر درختی لورین"
 ],
 [
  "مکان",
  "فانگورن",
  "Fangorn",
  "رووانیون",
  "جنگل باستانی انت‌ها"
 ],
 [
  "مکان",
  "پارت گالن",
  "Parth Galen",
  "رووانیون",
  "چمنزار کنار آندوین و محل جدایی یاران"
 ],
 [
  "مکان",
  "آمون هن",
  "Amon Hen",
  "رووانیون",
  "تپهٔ دیدبانی بر کرانهٔ غربی رود"
 ],
 [
  "مکان",
  "آرگونات",
  "Argonath",
  "رووانیون",
  "دو تندیس بزرگ بر آندوین"
 ],
 [
  "مکان",
  "رائوروس",
  "Rauros",
  "رووانیون",
  "آبشارهای جنوب نن هیتوئل"
 ],
 [
  "مکان",
  "ادوراس",
  "Edoras",
  "روهان",
  "پایتخت روهان در پای کوه‌های سفید"
 ],
 [
  "مکان",
  "مدوسلد",
  "Meduseld",
  "روهان",
  "تالار طلایی شاهان"
 ],
 [
  "مکان",
  "درهٔ هلم",
  "Helm's Deep",
  "روهان",
  "پناهگاه روهان و محل نبرد هورنبرگ"
 ],
 [
  "مکان",
  "هورنبرگ",
  "Hornburg",
  "روهان",
  "دژ مشرف بر درهٔ هلم"
 ],
 [
  "مکان",
  "دانهارو",
  "Dunharrow",
  "روهان",
  "پناهگاه کوهستانی در بالای درهٔ هارو"
 ],
 [
  "مکان",
  "گذرگاه ایزن",
  "Fords of Isen",
  "روهان",
  "گدار مرزی و میدان نبرد تئودرد"
 ],
 [
  "مکان",
  "ارتانک",
  "Orthanc",
  "روهان",
  "برج سیاه آیزنگارد"
 ],
 [
  "مکان",
  "دونلند",
  "Dunland",
  "روهان",
  "سرزمین غرب ایزن"
 ],
 [
  "مکان",
  "وستفولد",
  "Westfold",
  "روهان",
  "ناحیهٔ غربی روهان"
 ],
 [
  "مکان",
  "کوه‌های سفید",
  "White Mountains",
  "روهان",
  "ارِد نیمرایس میان گوندور و روهان"
 ],
 [
  "مکان",
  "اوزگیلیات",
  "Osgiliath",
  "گوندور",
  "پایتخت قدیم در دو سوی آندوین"
 ],
 [
  "مکان",
  "میناس مورگول",
  "Minas Morgul",
  "گوندور",
  "میناس ایتیل پیش از تصرف نزگول"
 ],
 [
  "مکان",
  "ایتلی‌ین",
  "Ithilien",
  "گوندور",
  "سرزمین باغ‌ها در شرق آندوین"
 ],
 [
  "مکان",
  "هنث آنون",
  "Henneth Annun",
  "گوندور",
  "پناهگاه فارامیر پشت آبشار"
 ],
 [
  "مکان",
  "پله‌نور",
  "Pelennor Fields",
  "گوندور",
  "دشت‌های بیرون میناس تیریت"
 ],
 [
  "مکان",
  "دول آمروت",
  "Dol Amroth",
  "گوندور",
  "قلمرو ساحلی ایمراهیل"
 ],
 [
  "مکان",
  "پلارگیر",
  "Pelargir",
  "گوندور",
  "بندر گوندور بر آندوین"
 ],
 [
  "مکان",
  "راه مردگان",
  "Paths of the Dead",
  "گوندور",
  "راه زیرزمینی آراگورن در کوه‌های سفید"
 ],
 [
  "مکان",
  "ارخ",
  "Erech",
  "گوندور",
  "تپهٔ سنگ سیاه سوگند"
 ],
 [
  "مکان",
  "بلفالاس",
  "Belfalas",
  "گوندور",
  "کرانهٔ جنوبی گوندور"
 ],
 [
  "مکان",
  "کایر آندروس",
  "Cair Andros",
  "گوندور",
  "جزیرهٔ راهبردی بر آندوین"
 ],
 [
  "مکان",
  "دروازهٔ سیاه",
  "Black Gate",
  "موردور و شرق",
  "مورانون در شمال غرب موردور"
 ],
 [
  "مکان",
  "باراد دور",
  "Barad-dur",
  "موردور و شرق",
  "برج تاریک سائورون"
 ],
 [
  "مکان",
  "کیریت اونگول",
  "Cirith Ungol",
  "موردور و شرق",
  "گذرگاه بالای میناس مورگول"
 ],
 [
  "مکان",
  "تونل شلوب",
  "Shelob's Lair",
  "موردور و شرق",
  "تاریک‌راه عنکبوت بزرگ"
 ],
 [
  "مکان",
  "مرداب‌های مردگان",
  "Dead Marshes",
  "موردور و شرق",
  "باتلاق‌های مجاور میدان نبرد اتحاد آخر"
 ],
 [
  "مکان",
  "داگورلاد",
  "Dagorlad",
  "موردور و شرق",
  "دشت نبرد در برابر مورانون"
 ],
 [
  "مکان",
  "گورگوروت",
  "Gorgoroth",
  "موردور و شرق",
  "فلات آتشفشانی پیرامون کوه هلاکت"
 ],
 [
  "مکان",
  "نورْن",
  "Nurn",
  "موردور و شرق",
  "ناحیهٔ کشاورزی جنوب موردور"
 ],
 [
  "مکان",
  "رون",
  "Rhun",
  "موردور و شرق",
  "سرزمین‌های شرق"
 ],
 [
  "مکان",
  "هاراد",
  "Harad",
  "موردور و شرق",
  "سرزمین‌های جنوب گوندور"
 ],
 [
  "مکان",
  "اومبار",
  "Umbar",
  "موردور و شرق",
  "بندر بزرگ دزدان دریایی"
 ],
 [
  "مکان",
  "دریای رون",
  "Sea of Rhun",
  "موردور و شرق",
  "دریاچهٔ بزرگ شرق"
 ],
 [
  "مکان",
  "کوئی‌وینن",
  "Cuivienen",
  "موردور و شرق",
  "جایگاه بیداری الف‌ها"
 ],
 [
  "مکان",
  "هیلدورین",
  "Hildorien",
  "موردور و شرق",
  "جایگاه بیداری انسان‌ها"
 ],
 [
  "مکان",
  "خاند",
  "Khand",
  "موردور و شرق",
  "ناحیهٔ جنوب شرقی موردور"
 ],
 [
  "گوهر",
  "سیلماریل‌ها",
  "Silmarils",
  "سیلماریلیون",
  "فئانور روشنایی دو درخت را در سه گوهر نگاه داشت. پس از ربوده شدنشان، سوگند پسرانش چندین خاندان را درگیر کرد."
 ],
 [
  "گوهر",
  "گوهر ائارندیل",
  "Star of Earendil",
  "سیلماریلیون",
  "سیلماریلی که برن و لوتین به دست آوردند سرانجام بر پیشانی ائارندیل در آسمان درخشید."
 ],
 [
  "گوهر",
  "ناوگلامیر",
  "Nauglamir",
  "سیلماریلیون",
  "گردنبند ساختهٔ دورف‌ها که سیلماریل را به فرمان تینگول بر آن نشاندند."
 ],
 [
  "حلقه",
  "حلقهٔ باراهیر",
  "Ring of Barahir",
  "حاملان حلقه",
  "یادگار فینرود و نشان پیمان او با خاندان باراهیر، از راه نومه‌نور به آراگورن رسید. از حلقه‌های قدرت نیست."
 ],
 [
  "حلقه",
  "حلقهٔ ترور",
  "Ring of Thror",
  "حاملان حلقه",
  "آخرین حلقه از هفت حلقه که هنوز نزد دورف‌ها بود. سائورون آن را از تراین دوم در دول گولدور گرفت."
 ],
 [
  "حلقه",
  "سه حلقهٔ الف‌ها",
  "Three Rings",
  "حاملان حلقه",
  "کلبریمبور سه حلقه را بی‌دخالت مستقیم سائورون ساخت. با نابودی یگانه نیروی آنها هم پایان یافت."
 ],
 [
  "سلاح",
  "اورکریست",
  "Orcrist",
  "شمشیرها و کمان‌ها",
  "شمشیر تورین از گنجینهٔ ترول‌ها و ساختهٔ گوندولین بود. پس از نبرد پنج سپاه آن را بر آرامگاه او نهادند."
 ],
 [
  "سلاح",
  "گورتانگ",
  "Gurthang",
  "شمشیرها و کمان‌ها",
  "تیغهٔ سیاه تورین پس از آهنگری مجدد آنگلاخل این نام را گرفت."
 ],
 [
  "سلاح",
  "رینگیل",
  "Ringil",
  "شمشیرها و کمان‌ها",
  "شمشیر فینگولفین در نبرد تن‌به‌تن با مورگوت بود."
 ],
 [
  "سلاح",
  "آنگریست",
  "Angrist",
  "شمشیرها و کمان‌ها",
  "خنجری که برن با آن سیلماریل را از تاج مورگوت جدا کرد."
 ],
 [
  "سلاح",
  "هر‌وگریم",
  "Herugrim",
  "شمشیرها و کمان‌ها",
  "شمشیر تئودن که پس از رهایی از نفوذ گریما به دست او بازگشت."
 ],
 [
  "سلاح",
  "گوتوینه",
  "Guthwine",
  "شمشیرها و کمان‌ها",
  "شمشیر ائومر در جنگ حلقه."
 ],
 [
  "سلاح",
  "کمان بلتروندینگ",
  "Belthronding",
  "شمشیرها و کمان‌ها",
  "کمان بله‌گ از چوب سرخدار که همراه او به خاک سپرده شد."
 ],
 [
  "سلاح",
  "تیر سیاه",
  "Black Arrow",
  "شمشیرها و کمان‌ها",
  "بارد در کتاب آن را با کمان شلیک می‌کند. در فیلم تیر بزرگ‌تری برای زدن اسماگ به کار می‌رود."
 ],
 [
  "اشیا",
  "آینهٔ گالادریل",
  "Mirror of Galadriel",
  "یادگارها",
  "تشت آب لورین تصویرهایی از گذشته، حال یا آینده‌های ممکن را نشان می‌داد."
 ],
 [
  "اشیا",
  "پیراهن میتریل",
  "Mithril coat",
  "یادگارها",
  "هدیهٔ تورین به بیلبو که بعدتر در موریا جان فرودو را نجات داد."
 ],
 [
  "اشیا",
  "شاخ گوندور",
  "Horn of Gondor",
  "یادگارها",
  "شاخ بورومیر در نبرد آمون هن دو نیم شد و تکه‌های آن را به دنه‌تور رساندند."
 ],
 [
  "اشیا",
  "کتاب سرخ",
  "Red Book of Westmarch",
  "یادگارها",
  "یادداشت‌های بیلبو و روایت فرودو از جنگ حلقه در این مجموعه گرد آمد."
 ],
 [
  "اشیا",
  "لمباس",
  "Lembas",
  "یادگارها",
  "نان راه الف‌ها که مصرف اندکش به مسافران توان راه رفتن می‌داد."
 ],
 [
  "اشیا",
  "نقشهٔ ترور",
  "Thror's Map",
  "یادگارها",
  "حروف ماه راه یافتن در پنهان اره‌بور را نشان می‌دادند."
 ],
 [
  "اشیا",
  "درخت سفید",
  "White Tree",
  "یادگارها",
  "نهالی از تبار نیم‌لوث نومه‌نور نماد پادشاهی گوندور بود."
 ],
 [
  "موجودات",
  "شلوب",
  "Shelob",
  "جانوران و موجودات",
  "عنکبوت بزرگی از تبار اونگولیانت نزدیک کیریت اونگول کمین می‌کرد."
 ],
 [
  "موجودات",
  "اونگولیانت",
  "Ungoliant",
  "جانوران و موجودات",
  "همراه ملکور در نابودی دو درخت والینور بود و سپس بر سر گوهرها با او درافتاد."
 ],
 [
  "موجودات",
  "گلائورونگ",
  "Glaurung",
  "جانوران و موجودات",
  "اژدهای بی‌بال مورگوت که با سخن و افسون بر خانوادهٔ هورین چیره شد."
 ],
 [
  "موجودات",
  "آنکالاگون",
  "Ancalagon",
  "جانوران و موجودات",
  "اژدهای سیاه بالدار در جنگ خشم به دست ائارندیل افتاد."
 ],
 [
  "موجودات",
  "هوان",
  "Huan",
  "جانوران و موجودات",
  "سگ شکاری والینور در برابر سائورون از لوتین پشتیبانی کرد."
 ],
 [
  "موجودات",
  "کارخاروت",
  "Carcharoth",
  "جانوران و موجودات",
  "گرگ نگهبان آنگباند دست برن و گوهر را بلعید."
 ],
 [
  "موجودات",
  "شدوفکس",
  "Shadowfax",
  "جانوران و موجودات",
  "اسب آزاد از تبار مئاراس که گندالف را پذیرفت."
 ],
 [
  "موجودات",
  "گوایهیر",
  "Gwaihir",
  "جانوران و موجودات",
  "عقاب بادسالار گندالف را از فراز ارتانک برد."
 ],
 [
  "موجودات",
  "نزگول",
  "Nazgul",
  "جانوران و موجودات",
  "نه انسان که زیر سلطهٔ حلقه‌ها به اشباح خدمتگزار سائورون بدل شدند."
 ],
 [
  "موجودات",
  "فل‌بیست",
  "Fell beasts",
  "جانوران و موجودات",
  "مرکب‌های بالدار اشباح حلقه پس از از دست دادن اسب‌هایشان."
 ],
 [
  "موجودات",
  "مومَک",
  "Mumakil",
  "جانوران و موجودات",
  "فیل‌های جنگی بزرگ هاراد که سم در ایتلی‌ین دید."
 ],
 [
  "موجودات",
  "وارگ",
  "Wargs",
  "جانوران و موجودات",
  "گرگ‌های مهاجم متحد اورک‌ها در کوه‌های مه‌آلود."
 ],
 [
  "نژاد",
  "دونه‌داین",
  "Dunedain",
  "اقوام",
  "بازماندگان نومه‌نوری‌های وفادار در شمال و جنوب سرزمین میانه."
 ],
 [
  "نژاد",
  "نولدور",
  "Noldor",
  "اقوام",
  "شاخهٔ الف‌های دانش‌دوست و ماهر در ساختن گوهرها و اشیا."
 ],
 [
  "نژاد",
  "سیندار",
  "Sindar",
  "اقوام",
  "الف‌های خاکستری که در دوران اول در بلریاند ماندند."
 ],
 [
  "نژاد",
  "تلری",
  "Teleri",
  "اقوام",
  "بزرگ‌ترین گروه از سه گروه اصلی مهاجر الف‌ها با شاخه‌های گوناگون در شرق و غرب."
 ],
 [
  "نژاد",
  "وانیار",
  "Vanyar",
  "اقوام",
  "نخستین گروه از الدار به رهبری اینگوه راهی غرب شد."
 ],
 [
  "نژاد",
  "هارفوت‌ها",
  "Harfoots",
  "اقوام",
  "یکی از سه تیرهٔ اصلی هابیت‌ها، بیشتر ساکن دامنه‌ها و بلندی‌ها."
 ],
 [
  "نژاد",
  "استورها",
  "Stoors",
  "اقوام",
  "تیره‌ای از هابیت‌ها با گرایش بیشتر به رودها و قایق‌ها."
 ],
 [
  "نژاد",
  "فالوهیدها",
  "Fallohides",
  "اقوام",
  "شاخه‌ای کم‌شمار از هابیت‌ها، دوستدار جنگل و درخت."
 ],
 [
  "نژاد",
  "ایستاری",
  "Istari",
  "اقوام",
  "گروهی از مایار در کالبد پیرمردان برای یاری به مردمان آزاد."
 ],
 [
  "حکومت",
  "پادشاهی زیر کوه",
  "Kingdom under the Mountain",
  "فرمانروایی",
  "فرمانروایی دورف‌های ریش‌دراز با مرکزیت اره‌بور و پیوند با دیل."
 ],
 [
  "حکومت",
  "کارگزاران فرمانروا",
  "Ruling Stewards",
  "فرمانروایی",
  "پس از ناپدید شدن ائارنور تا بازگشت شاه، ادارهٔ گوندور بر عهدهٔ این خاندان بود."
 ],
 [
  "حکومت",
  "پادشاهی متحد",
  "Reunited Kingdom",
  "فرمانروایی",
  "تاج آرنور و گوندور پس از جنگ حلقه زیر فرمان اله‌سار متحد شد."
 ],
 [
  "حکومت",
  "شورای سفید",
  "White Council",
  "فرمانروایی",
  "جمعی از خردمندان برای رویارویی با سائورون به ریاست سارومان."
 ],
 [
  "حکومت",
  "اتحادیهٔ مایدروس",
  "Union of Maedhros",
  "فرمانروایی",
  "اتحاد الف‌ها، انسان‌ها و دورف‌ها در تدارک نبرد اشک‌های بی‌شمار."
 ],
 [
  "نبرد",
  "نبرد زیر ستارگان",
  "Dagor-nuin-Giliath",
  "نبردهای دوران اول",
  "نخستین نبرد نولدور پس از بازگشت از غرب، پیش از طلوع خورشید."
 ],
 [
  "نبرد",
  "نبرد باشکوه",
  "Dagor Aglareb",
  "نبردهای دوران اول",
  "پیروزی نولدور مقدمهٔ محاصرهٔ طولانی آنگباند شد."
 ],
 [
  "نبرد",
  "نبرد شعلهٔ ناگهان",
  "Dagor Bragollach",
  "نبردهای دوران اول",
  "مورگوت با رودهای آتش حلقهٔ محاصره را شکست."
 ],
 [
  "نبرد",
  "اشک‌های بی‌شمار",
  "Nirnaeth Arnoediad",
  "نبردهای دوران اول",
  "اتحادیهٔ مایدروس شکست خورد و هورین هنگام پوشش عقب‌نشینی تورگون اسیر شد."
 ],
 [
  "نبرد",
  "جنگ خشم",
  "War of Wrath",
  "نبردهای دوران اول",
  "لشکر غرب در پایان دوران اول مورگوت را شکست داد و بیشتر بلریاند زیر آب رفت."
 ],
 [
  "نبرد",
  "جنگ الف‌ها و سائورون",
  "War of Elves and Sauron",
  "نبردهای دوران دوم و سوم",
  "با حمله به ارگیون، کارگاه حلقه‌سازان از میان رفت و با رسیدن ناوگان نومه‌نور ورق برگشت."
 ],
 [
  "نبرد",
  "نبرد داگورلاد",
  "Battle of Dagorlad",
  "نبردهای دوران دوم و سوم",
  "اتحاد آخر راه محاصرهٔ باراد دور را گشود."
 ],
 [
  "نبرد",
  "نبرد آزانولبیزار",
  "Battle of Azanulbizar",
  "نبردهای دوران دوم و سوم",
  "نبرد پایانی جنگ دورف‌ها و اورک‌ها بیرون دروازهٔ موریا."
 ],
 [
  "نبرد",
  "نبرد هورنبرگ",
  "Battle of the Hornburg",
  "نبردهای دوران دوم و سوم",
  "نیروی سارومان به آخرین پناهگاه مدافعان وستفولد حمله کرد."
 ],
 [
  "نبرد",
  "نبرد پله‌نور",
  "Battle of Pelennor Fields",
  "نبردهای دوران دوم و سوم",
  "رسیدن سواران روهان و کشتی‌های آراگورن محاصرهٔ پایتخت گوندور را شکست."
 ],
 [
  "نبرد",
  "نبرد مورانون",
  "Battle of the Morannon",
  "نبردهای دوران دوم و سوم",
  "سپاه غرب در مقابل دروازهٔ سیاه توجه سائورون را از حامل حلقه منحرف کرد."
 ],
 [
  "نبرد",
  "نبرد بای‌واتر",
  "Battle of Bywater",
  "نبردهای دوران دوم و سوم",
  "در کتاب، هابیت‌ها پس از بازگشت به شایر با افراد شارکی روبه‌رو شدند."
 ]
]);

;const features={},extraPhotos={},aliases={},actions={},afterPage=[]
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
 for(let k of [1,2])$('c'+k).onchange=()=>{let x=+$('c1').value,y=+$('c2').value;if(x===y){x=b;y=a}location.hash='compare/'+x+','+y}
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

;// Hand-drawn schematic geography in local SVG coordinates. West is left, north is up.
const charts=[
 ['سرزمین میانه','M160 -15L145 49 170 85 147 124 184 155 147 148 92 111 103 172 137 218 129 270 173 297 173 319 242 324 295 385 321 447 367 456 399 505 464 516 503 493 561 515 605 575 615 624H1020V-15Z',
 'Grey Havens,156,143;Shire,247,158;Bree,324,181;Rivendell,468,123;Moria,497,251;Lothlorien,563,284;Parth Galen,643,370;Dead Marshes,735,336;Black Gate,796,371;Ithilien,726,416;Cirith Ungol,787,460;Mount Doom,854,427;Erebor,761,63;Lake-town,800,113;Mirkwood,682,159;Dol Guldur,661,236;Isengard,460,350;Edoras,528,405;Minas Tirith,682,469;Barad-dur,921,388;Gondor,550,505;Lindon,178,70;Angmar,400,56;Helm\'s Deep,449,397;Fangorn,549,336;High Pass,536,102;Beorn\'s Hall,598,129;Woodland Realm,734,115;Minas Morgul,753,484',
 '205,10 198,80 218,141 184,214|517,13 519,105 505,180 492,264 479,345|392,443 483,452 576,441 654,464|986,341 843,337 784,372 763,490 900,514',
 'M578 -5Q558 65 589 128T582 239Q580 288 626 325T671 403Q692 461 657 486T598 550M765 60Q778 103 801 114T963 182M485 120Q415 253 307 296T174 314',
 [[681,170,71,118],[554,286,45,37],[534,329,35,37],[257,194,51,24],[135,80,40,55]]],
 ['بلریاند','M197 -10L185 81 163 126 173 204 145 264 195 317 203 366 244 370 291 451 387 482 435 477 456 540 518 545 551 605H1010V-10Z M325 520l55 -8 27 34 -45 18 -52 -18Z',
 'Angband,505,74;Hithlum,300,124;Dor-lomin,269,181;Nevrast,197,225;Gondolin,452,228;Dorthonion,596,190;Doriath,558,315;Menegroth,611,358;Nargothrond,370,391;Brethil,423,296;Falas,224,365;Isle of Balar,357,543;Ossiriand,798,433;Nogrod,914,362;Belegost,910,286;Tol Sirion,402,196;Amon Rudh,445,359;Nan Elmoth,710,334;Tol Galen,791,507;Ard-galen,511,143',
 '230,56 341,70 379,140 335,226 244,245|433,82 548,84|405,225 451,193 503,231 447,262 405,225|900,8 869,152 887,248 885,382 911,537',
 'M397 100Q428 174 393 222T460 342Q512 389 447 486M320 232Q305 337 371 391T458 441M803 0Q770 68 747 156T749 344L688 590',
 [[568,312,109,70],[622,190,78,38],[414,294,47,46],[807,428,62,98],[714,338,35,30]]],
 ['نومه‌نور','M485 28L526 96 519 150 568 190 649 189 746 154 823 166 793 209 699 259 649 329 733 421 782 513 680 496 561 437 497 411 427 472 339 536 257 560 302 475 349 397 337 337 288 290 203 240 145 162 215 175 312 190 375 166 450 116Z',
 'Forostar,479,124;Andustar,295,247;Orrostar,688,221;Hyarnustar,368,447;Hyarrostar,657,440;Meneltarma,466,284;Armenelos,558,303;Romenna,642,319;Andunie,244,197;Eldalonde,336,319;Emerie,478,378;Mittalmar,520,226',
 '430,115 482,60 504,134|213,207 286,225 394,211|458,304 476,257 499,291|353,410 306,499',
 'M485 297Q489 340 534 376L553 432M452 294Q416 307 389 292L332 319',
 [[645,398,80,36],[357,266,43,35],[561,329,48,29]]],
 ['شایر و اریادور','M173 -10L128 84 149 168 232 222 154 194 109 221 164 292 209 345 218 397 302 454 364 465 459 563 548 620H1010V-10Z',
 'Grey Havens,175,206;Hobbiton,347,278;Bag End,315,229;Bywater,394,309;Buckland,469,306;Crickhollow,494,253;Old Forest,541,318;Barrow-downs,605,299;Bree,651,245;Weathertop,739,216;Trollshaws,818,228;Rivendell,916,170;Fornost,605,154;Annuminas,447,158;Angmar,818,86;Tharbad,666,470;Eregion,868,406;Lindon,152,108;Cardolan,572,399;Arthedain,532,86;Rhudaur,757,161',
 '247,4 208,114 257,207 216,332|927,29 959,159 942,339 900,470',
 'M423 128Q411 201 449 260T395 486M762 81Q859 289 738 345T674 464L502 560M946 168Q872 184 870 259L779 308',
 [[546,320,46,48],[831,237,51,65],[358,272,64,48],[581,139,46,29]]],
 ['گوندور و موردور','M-5 -5V426L75 437 165 539 288 520 317 456 364 465 478 559 569 595 1004 600V-5Z',
 'Isengard,102,81;Helm\'s Deep,174,146;Edoras,262,174;Dunharrow,264,227;Paths of the Dead,291,281;Erech,243,329;Pelargir,413,407;Minas Tirith,482,301;Pelennor Fields,444,257;Osgiliath,546,284;Minas Morgul,625,321;Cirith Ungol,677,279;Mount Doom,778,221;Barad-dur,873,176;Black Gate,669,125;Dead Marshes,590,89;Parth Galen,493,68;Henneth Annun,596,200;Nurn,852,408;Dol Amroth,235,442;Umbar,595,528;Rohan,346,124;Gorgoroth,783,307',
 '14,252 178,243 283,267 451,283|982,111 810,85 674,107 645,210 649,354 736,430 942,468|104,0 106,81',
 'M481 -2Q496 82 536 140T529 302Q485 381 414 409L350 479M94 88Q99 131 45 148L-5 185M692 315L547 276',
 [[596,209,32,83],[143,58,38,46],[332,358,42,68]]],
 ['سرزمین وحشی','M-5 -5H1005V605H-5Z',
 'Rivendell,94,175;High Pass,208,143;Goblin-town,222,199;Beorn\'s Hall,380,201;Mirkwood,533,211;Woodland Realm,643,160;Lake-town,746,231;Dale,762,161;Erebor,734,103;Iron Hills,897,114;Dol Guldur,523,405;Lothlorien,298,455;Caradhras,184,361;Moria,208,407;Gladden Fields,372,327;Fangorn,272,545;Anduin,333,91;Grey Mountains,507,72',
 '190,12 213,134 220,239 170,373 216,466 173,557|397,53 577,38 710,66|697,132 736,76 777,130|841,122 932,79',
 'M344 -4Q287 81 337 173T347 311Q316 361 362 479L398 610M738 110Q703 161 749 230T964 378',
 [[529,255,127,174],[316,452,62,40],[269,544,60,41]]]
].map(([title,land,pins,ridges,water,woods])=>({title,land,points:pins.split(';').map(s=>{let [n,x,y]=s.split(',');return [idOf(n),+x,+y]}),ridges,water,woods}))
const trips=[
 ['فرودو و سم',0,'۳۰۱۸ تا ۳۰۱۹ دوران سوم','Shire|ترک خانه با حلقه/Bree|دیدار با آراگورن در مهمانخانه/Rivendell|شورا و تشکیل گروه نه‌نفره/Moria|پس از بسته شدن راه کوهستان، عبور از زیر کوه/Lothlorien|استراحت و گرفتن قایق‌ها/Parth Galen|جدایی از یاران و عبور از رود/Dead Marshes|گالوم راهی میان مرداب‌ها نشان می‌دهد/Black Gate|دروازه بسته است. گروه به جنوب می‌پیچد/Ithilien|برخورد با فارامیر/Cirith Ungol|کمین شلوب و نجات فرودو از برج/Mount Doom|پایان سفر حلقه در ۲۵ مارس ۳۰۱۹'],
 ['بیلبو و دورف‌ها',0,'۲۹۴۱ دوران سوم','Shire|عزیمت از بگ‌اند/Rivendell|الروند نوشته‌های ماه را روی نقشه می‌خواند/High Pass|گابلین‌ها گروه را می‌گیرند و بیلبو در زیر کوه حلقه را می‌یابد/Beorn\'s Hall|بئورن آذوقه و اسب در اختیار گروه می‌گذارد/Mirkwood|رویارویی با عنکبوت‌ها/Woodland Realm|فرار از زندان در بشکه‌ها/Lake-town|آماده شدن برای صعود به کوه/Erebor|یافتن در مخفی و روبه‌رو شدن با اسماگ'],
 ['راه تا ریوندل',3,'آغاز سفر فرودو در کتاب','Bag End|آغاز حرکت پنهانی از خانه/Buckland|عبور از برندی‌واین/Crickhollow|دوستان از راز فرودو پرده برمی‌دارند/Old Forest|بید پیر و کمک تام بامبادیل/Barrow-downs|رهایی از گورپشته‌ها/Bree|پیوستن تکاور به هابیت‌ها/Weathertop|حملهٔ نزگول و زخم فرودو/Trollshaws|گذر از کنار ترول‌های سنگ‌شده/Rivendell|درمان در خانهٔ الروند'],
 ['آراگورن و سپاه مردگان',4,'مارس ۳۰۱۹ دوران سوم','Helm\'s Deep|آغاز حرکت دستهٔ خاکستری/Dunharrow|گذر از اردوگاه روهیریم/Paths of the Dead|فراخواندن سوگندشکنان/Erech|یادآوری پیمان در کنار سنگ سیاه/Pelargir|گرفتن کشتی‌ها و رها کردن مردگان در کتاب/Pelennor Fields|رسیدن نیروی کمکی از راه آندوین/Minas Tirith|درمان مجروحان/Black Gate|کشاندن سپاه سائورون به دروازه'],
 ['برن و لوتین',1,'دوران اول · ایستگاه‌های منتخب','Doriath|دیدار و دلبستگی برن و لوتین/Menegroth|درخواست سیلماریل از سوی تینگول/Nargothrond|برن از فینرود یاری می‌گیرد/Tol Sirion|اسارت برن و رسیدن لوتین و هوان/Angband|ربودن سیلماریل از تاج مورگوت'],
 ['دره‌ها و جنگل‌های شمال',5,'بخش میانی سفر بیلبو','Rivendell|استراحت پیش از کوهستان/High Pass|پناه گرفتن از توفان/Goblin-town|گم شدن بیلبو در تاریکی/Beorn\'s Hall|یافتن پناهگاه پس از پرواز عقاب‌ها/Mirkwood|جدا شدن گندالف در حاشیهٔ جنگل/Woodland Realm|رهایی از تالارهای شاه/Lake-town|رسیدن به اسگاروت/Erebor|بازگشت به خانهٔ نیاکان تورین']
].map(([name,map,time,stops])=>({name,map,time,steps:stops.split('/').map(s=>{let [n,desc]=s.split('|');return [idOf(n),desc]})}))
function terrain({land,water,ridges,woods}){
 let seed=231,rnd=()=>((seed=seed*16807%2147483647)/2147483647),decor=''
 for(let [cx,cy,w,h] of woods){
  for(let j=0;j<w*h/60;j++){
   let r=Math.sqrt(rnd()),a=rnd()*6.283,x=cx+w*r*Math.sin(a),y=cy+h*r*Math.cos(a)
   decor+='<use href="#fir" transform="translate('+x.toFixed(1)+' '+y.toFixed(1)+') scale('+(0.6+rnd()*.65).toFixed(2)+')"/>'
  }
 }
 for(let ridge of ridges.split('|')){
  let a=ridge.split(' ').map(s=>s.split(',').map(Number))
  for(let i=1;i<a.length;i++){
   let [x,y]=a[i-1],dx=a[i][0]-x,dy=a[i][1]-y,n=Math.ceil(Math.hypot(dx,dy)/12)
   for(let j=0;j<n;j++)decor+='<use href="#peak" transform="translate('+Math.round(x+dx*j/n+rnd()*12-6)+' '+Math.round(y+dy*j/n+rnd()*12-6)+') scale('+(0.65+rnd()*.7).toFixed(2)+')"/>'
  }
 }
 return `<defs><linearGradient id="land" x2="0.9" y2="1"><stop stop-color="#efe1be"/><stop offset=".55" stop-color="#e5d5a9"/><stop offset="1" stop-color="#ceb47e"/></linearGradient>
 <pattern id="sea" width="55" height="24" patternUnits="userSpaceOnUse"><rect width="55" height="24" fill="#9bbeb4"/><path d="M2 5q6 -4 12 0t12 0m4 13q4 -3 9 0t9 0" stroke="#688f87" fill="none" opacity=".55"/></pattern>
 <g id="peak" stroke="#796345" stroke-width="1.1"><path fill="#e7d9b9" d="M-14 10L0 -14 15 10"/><path fill="#967c52" d="M0 -13L3 -2 0 1 7 7 14 10Z"/><path fill="none" d="M-8 7L-3 1M-4 8L-1 5"/></g>
 <g id="fir" stroke="#385d42" stroke-width=".9"><path fill="#719065" d="M0 -9L-5 3H5Z"/><path d="M0 0V6"/></g></defs>
 <rect width="1000" height="600" fill="url(#sea)"/><path d="${land}" fill="none" stroke="#e3f0dc" stroke-width="12" opacity=".55"/><path d="${land}" fill="url(#land)" stroke="#50786d" stroke-width="3"/>
 ${decor}<path d="${water}" stroke="#4e8995" stroke-width="4" fill="none" stroke-linecap="round"/>
 <g transform="translate(57 75)" stroke="#304b42" stroke-width="1.5" fill="none"><circle r="26"/><circle r="21"/><path d="M-34 0H34M0 -37L7 0 0 37 -7 0Z" fill="#fff1ce"/><path d="M0 -37L0 0 7 0Z M0 37V0L-7 0Z" fill="#304b42"/><text x="0" y="-42" text-anchor="middle" font-family="serif" font-size="17" fill="#304b42">N</text></g>`
}
let zoom=1,lastChart=-1,resizeMap
window.addEventListener('resize',()=>{if(document.getElementById('terrain'))resizeMap?.()})
function atlas(sub){
 let [m,t,k,focus]=String(sub||'6,-1').split(',').map(Number)
 if(!charts[m])m=0
 if(lastChart!==m)zoom=innerWidth<680&&(trips[t]?.map===m||m===6)?0:1
 lastChart=m
 let chart=charts[m],trip=trips[t]?.map===m?trips[t]:null
 if(!trip)t=-1
 if(!trip?.steps[k])k=0
 let stops=trip?.steps||[],current=trip?stops[k][0]:chart.points.some(p=>p[0]===focus)?focus:chart.points[0][0]
 let points=stops.map(([id])=>chart.points.find(p=>p[0]===id))
 const line=arr=>arr.map(([,x,y],j)=>(j?'L':'M')+x+' '+y).join(' ')
 let path=trip?'<path d="'+line(points)+'" stroke="#ffefc6" stroke-width="9" fill="none"/><path d="'+line(points)+'" stroke="#97462a" stroke-dasharray="9 5" stroke-width="4" fill="none"/><path d="'+line(points.slice(0,k+1))+'" stroke="#923121" stroke-width="6" fill="none"/>':''
 const jump=j=>'#atlas/'+m+','+t+','+j
 const coords=new Map(),visible=trip?points:chart.points
 const boxes=visible.map(([,x,y])=>[x,y,trip?16:11,trip?16:11])
 for(let [id,x,y] of [...visible].sort((a,b)=>(b[0]===current)-(a[0]===current))){
  let name=geoName(id,m),w=name.length*(mapEn?5.9:5)+8
  let opts=[[0,29],[0,-28],[w+13,0],[-w-13,0],[w*.5,29],[-w*.5,29],[w*.5,-28],[-w*.5,-28],[0,-45],[0,45]]
  for(let [dx,dy] of opts){
   let ax=x+dx,ay=y+dy
   if(ax<w+4||ax>996-w||ay<18||ay>582||boxes.some(([bx,by,bw,bh])=>Math.abs(bx-ax)<bw+w+2&&Math.abs(by-ay)<bh+12))continue
   coords.set(id,[ax,ay]);boxes.push([ax,ay,w,12]);break
  }
 }
 const regional=new Set([380,577,48,392,578,125,511])
 let captions=''
 const marker=([i,x,y])=>{
  let on=i===current,j=on?k:stops.findIndex(s=>s[0]===i)
  if(trip&&j<0)return ''
  let label=geoName(i,m),width=label.length*10+20
  let [tx,ty]=coords.get(i)||[x,y+29]
  const url=trip?jump(j):'#atlas/'+m+',-1,0,'+i
  const near=Math.min(100,...visible.filter(p=>p[0]!==i).map(p=>Math.hypot(p[1]-x,p[2]-y)))
  const hit=Math.min(26,near*.47)
  const radius=Math.min(trip?13:8,Math.max(3.2,hit*.8))
  const overview=m===6&&!trip
  const tx2=Math.max(width*.65,Math.min(1000-width*.65,tx)),ty2=ty<25?y+36:ty
  captions+=`<text class="caption ${on?'focusLabel':''} ${overview&&regional.has(i)?'region':''}" x="${tx2}" y="${ty2+5}" visibility="${coords.has(i)||on?'visible':'hidden'}">${label}</text>`
  return `<a href="${url}" aria-label="${label}" class="mark ${on?'selected':''} ${overview&&regional.has(i)?'region':''}"><title>${label}</title><circle cx="${x}" cy="${y}" r="${hit}" fill="transparent"/><circle cx="${x}" cy="${y}" r="${radius}" stroke="#fff3cf" stroke-width="2.5" fill="${on?'#b83e1e':trip?'#7e3d26':'#2b5146'}"/>${trip?'<text x="'+x+'" y="'+(y+radius*.38)+'" style="font-size:'+radius*1.23+'px" fill="white">'+num(j+1)+'</text>':''}</a>`

 }
 const target=chart.points.find(p=>p[0]===current)
 main.innerHTML=`<div class="line heading"><h1>${trip?trip.name:chart.title}</h1><a class="link" href="#time">خط زمانی ←</a></div>
 <div class="flow picks mapTabs">${charts.map((c,i)=>'<a class="chip '+(i===m?'active':'')+'" href="#atlas/'+i+',-1">'+c.title+'</a>').join('')}</div>
 <select id="regionPick" aria-label="انتخاب نقشه">${charts.map((c,i)=>'<option value="'+i+'" '+(i===m?'selected':'')+'>'+c.title+'</option>').join('')}</select>
 <div class="voyage"><section><div class="mapTools"><select id="journey" aria-label="انتخاب مسیر"><option value="-1">همهٔ مکان‌های این نقشه</option>${trips.map((s,i)=>'<option value="'+i+'" '+(t===i?'selected':'')+'>سفر '+s.name+'</option>').join('')}</select><button class="pill" data-action="zoom" data-x="1" aria-label="بزرگ‌نمایی">+</button><button class="pill" data-action="zoom" data-x="-1" aria-label="کوچک‌نمایی">−</button><button class="pill" data-action="zoom" data-x="0">کامل</button></div>
 <div class="viewport" id="viewport"><svg id="terrain" viewBox="0 0 1000 600" xmlns="http://www.w3.org/2000/svg" aria-label="${chart.title}">${relief(m)}${path}${chart.points.filter(p=>p!==target).map(marker).join('')}${marker(target)}<g class="labels" pointer-events="none">${captions}</g></svg></div>
 <p class="muted">${chart.note||"شمال بالاست. مرزها و مسیرها شماتیک‌اند."} بزرگ‌نمایی با دو انگشت یا Shift و چرخ ماوس.</p></section>
 <aside class="journeyPanel"><small>${trip?trip.time:chart.title}</small><h2>${trip?trip.name:'قلمروها و شهرها'}</h2>
 <div class="focus"><a href="#item/${current}">${trip?num(k+1)+' · ':''}${geoName(current,m)} <svg class="go45" aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M15 5 L8 12 L15 19"/></svg></a><p>${trip?stops[k][1]:data[current][4]}</p></div>
 ${trip?'<div class="line steps">'+(k?'<a class="pill" href="'+jump(k-1)+'">قبلی</a>':'<span></span>')+num(k+1)+' از '+num(stops.length)+'<a class="pill" href="'+jump((k+1)%stops.length)+'">'+(k===stops.length-1?'از ابتدا':'بعدی')+'</a></div>':''}
 <div class="waypoints">${(trip?stops:chart.points).map(([id],j)=>'<a class="'+((trip?j===k:id===current)?'here':'')+'" href="'+(trip?jump(j):'#atlas/'+m+',-1,0,'+id)+'"><b>'+num(j+1)+'</b>'+geoName(id,m)+'</a>').join('')}</div></aside></div>`
 $('regionPick').onchange=e=>{location.hash='atlas/'+e.target.value+',-1'}
 $('journey').onchange=e=>{let id=+e.target.value;location.hash='atlas/'+(trips[id]?.map??m)+','+id+',0'}
 let vp=$('viewport'),svg=$('terrain')
 function size(){
  let width=zoom===0?vp.clientWidth:Math.max(vp.clientWidth,(vp.clientWidth>680?vp.clientWidth:Math.min(840,vp.clientWidth*2.05))*zoom)
  svg.style.width=width+'px';svg.classList.toggle('compact',width<600);svg.classList.toggle('overview',width<600&&m===6&&!trip);vp.scrollLeft=target[1]*width/1000-vp.clientWidth/2;vp.scrollTop=target[2]*width/1000-vp.clientHeight/2
 }
 const scale=v=>{zoom=v?Math.max(.45,Math.min(4,(zoom||.45)+v)):0;size()}
 actions.zoom=b=>scale(+b.dataset.x*.45)
 mapControls(m,chart,vp,svg,scale);routesUI(m,t,k,trip,jump,svg,chart);map45(m,t,k,trip,current,chart,svg)
 resizeMap=size;size();let row=main.querySelector('.here');row.parentElement.scrollTop=row.offsetTop-62
 let drag
 vp.onpointerdown=e=>{if(e.pointerType==='mouse')drag=[e.clientX,e.clientY,vp.scrollLeft,vp.scrollTop]}
 vp.onpointermove=e=>{if(drag&&e.buttons){vp.scrollLeft=drag[2]+drag[0]-e.clientX;vp.scrollTop=drag[3]+drag[1]-e.clientY}}
 vp.onpointerup=()=>drag=null
}
features.atlas=['نقشه و سفرها','مسیرها و ایستگاه‌ها','M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17M15 5v17',atlas]
const ages=[
 ['روزگاران کهن','پیش از خورشید|بیداری الف‌ها در کوئی‌وینن|Cuivienen','سال‌های درختان|ساخت سه سیلماریل به دست فئانور|Feanor','پایان سال‌های درختان|خاموشی دو درخت و کوچ نولدور|Valinor'],
 ['دوران اول','آغاز دوران خورشید|بیداری انسان‌ها در شرق|Hildorien','۴۵۵|نبرد شعلهٔ ناگهان و سوختن آردگالن|Ard-galen','پس از نبرد|جست‌وجوی گوهر به دست برن و لوتین|Doriath|4','۴۷۲|نبرد اشک‌های بی‌شمار و اسارت هورین|Hurin','۴۹۵|سقوط نارگوتروند|Nargothrond','۵۱۰|سقوط شهر پنهان|Gondolin','پایان دوران|جنگ خشم و فرورفتن بخش بزرگی از بلریاند|Beleriand'],
 ['دوران دوم','۳۲|آغاز پادشاهی الروس در نومه‌نور|Elros','۷۵۰|بنیان‌گذاری ارگیون|Eregion','حدود ۱۵۹۰|پایان ساخت سه حلقهٔ الف‌ها|Celebrimbor','حدود ۱۶۰۰|ساخت حلقهٔ یگانه|Mount Doom','۱۶۹۷|ویرانی ارگیون و بنای ریوندل|Rivendell','۳۳۱۹|سقوط نومه‌نور|Numenor','۳۳۲۰|تأسیس آرنور و گوندور|Arnor','۳۴۳۴|نبرد داگورلاد|Dagorlad','۳۴۴۱|شکست سائورون در پایان محاصره|Last Alliance'],
 ['دوران سوم','۲|از دست رفتن حلقه در آندوین|Gladden Fields','حدود ۱۰۰۰|ورود ایستاری در گاه‌شماری کتاب|Gandalf','۱۹۸۰|بیداری بلای دورین|Moria','۲۰۰۲|میناس ایتیل به میناس مورگول بدل می‌شود. میناس آنور نام میناس تیریت می‌گیرد|Minas Morgul','۲۵۱۰|پیمان ائورل و کیریون و شکل‌گیری روهان|Rohan','۲۷۷۰|اشغال اره‌بور به دست اسماگ|Erebor','۲۹۴۱|سفر بیلبو و نبرد پنج سپاه|Battle of Five Armies|1','۳۰۰۱|جشن تولد بیلبو|Bag End','۳۰۱۸|حرکت از شایر و تشکیل یاران|Shire|2','مارس ۳۰۱۹|نبرد پله‌نور|Pelennor Fields|3','۲۵ مارس ۳۰۱۹|نابودی حلقه|Mount Doom|0','۳۰۲۱|حرکت کشتی حاملان حلقه به غرب|Grey Havens'],
 ['دوران چهارم','آغاز دوران|پادشاهی متحد زیر فرمان اله‌سار|Aragorn','۱۲۰|پایان فرمانروایی آراگورن و جانشینی الداریون|Eldarion']
]
function timeline(s){
 main.innerHTML='<div class="center"><h1>خط زمانی</h1><p class="muted">گاه‌شماری کتاب‌ها · سال‌های دوران اول بسته به روایت متفاوت‌اند.</p><div class="flow picks"><a class="chip" href="#time">همه</a>'+ages.map(([a],j)=>'<a class="chip '+(+s===j?'active':'')+'" href="#time/'+j+'">'+a+'</a>').join('')+'</div>'+ages.map(([a,...items],j)=>s!==undefined&&j!==+s?'':'<h2>'+a+'</h2><div class="timeline">'+items.map(str=>{
 let [date,n,en,t]=str.split('|'),i=idOf(en),m=charts.findIndex(c=>c.points.some(p=>p[0]===i))
 return '<article><b>'+date+'</b><p>'+n+'</p>'+linkId(i)+(t?' <a class="link" href="#atlas/'+trips[t].map+','+t+',0">مسیر سفر ←</a>':m>=0?' <a class="link" href="#atlas/'+m+',-1,0,'+i+'">روی نقشه ←</a>':'')+'</article>'
 }).join('')+'</div>').join('')+'</div>'
}
features.time=['خط زمانی','از بیداری الف‌ها تا دوران چهارم','M12 3a9 9 0 1 0 .01 0M12 7v5l4 2',timeline]
const mapLinks=i=>i===576?'<a class="chip" href="#atlas/6,-1">جهان آردا</a>':i===606?mapLinks(403):charts.map((chart,j)=>chart.points.some(p=>p[0]===i)?'<a class="chip" href="#atlas/'+j+',-1,0,'+i+'">نقشهٔ '+chart.title+'</a>':'').join('')

;for(const [s,a,fa,en,url] of [
 [
  7,
  0,
  "یک حلقه برای فرمانروایی بر همه...",
  "One Ring to rule them all...",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/fotr/text01.htm#fotr0009"
 ],
 [
  7,
  0,
  "...شمشیر پدرش را برداشت.",
  "...took up his father's sword.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/fotr/text01.htm#fotr0024"
 ],
 [
  8,
  2,
  "عبور نخواهی کرد!",
  "You shall not pass!",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/ttt/text01.htm#ttt0003"
 ],
 [
  8,
  10,
  "فقط یک رؤیا بود.",
  "Just a dream.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/ttt/text01.htm#ttt0009"
 ],
 [
  8,
  10,
  "فکر کنم به تهش رسیدم.",
  "I think I found the bottom.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/ttt/text01.htm#ttt0014"
 ],
 [
  8,
  10,
  "سم، سم عزیزم.",
  "Sam, my dear Sam.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/ttt/text01.htm#ttt0017"
 ],
 [
  8,
  24,
  "طناب واقعی الف‌ها.",
  "Real Elvish rope.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/ttt/text01.htm#ttt0020"
 ],
 [
  9,
  13,
  "آن را بده به ما، دئاگول عزیزم.",
  "Give us that, Déagol, my love.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/rotk/text01.htm#rotk0013"
 ],
 [
  9,
  13,
  "چون تولدم است و می‌خواهمش.",
  "Because it's my birthday, and I wants it.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/rotk/text01.htm#rotk0015"
 ],
 [
  3,
  9,
  "فرودوی عزیزم...",
  "My dear Frodo...",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/hauj/text01.htm#hauj0001"
 ],
 [
  3,
  9,
  "...آنچه واقعاً اتفاق افتاد.",
  "...what really happened.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/hauj/text01.htm#hauj0009"
 ],
 [
  3,
  9,
  "دژ ترور...",
  "Stronghold of Thror...",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/hauj/text01.htm#hauj0018"
 ],
 [
  3,
  9,
  "آه فرودو، اره‌بور!",
  "Ah, Frodo, Erebor!",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/hauj/text01.htm#hauj0024"
 ],
 [
  7,
  2,
  "از دیدنت خوشحالم.",
  "Good to see you.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/fotr/text05.htm#fotr0098"
 ],
 [
  7,
  2,
  "یک روز هم پیر نشده‌ای.",
  "You haven't aged a day.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/fotr/text05.htm#fotr0099"
 ],
 [
  7,
  2,
  "فقط چای، ممنون.",
  "Just tea, thank you.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/fotr/text05.htm#fotr0107"
 ],
 [
  7,
  9,
  "من خانه نیستم!",
  "I'm not at home!",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/fotr/text05.htm#fotr0110"
 ],
 [
  7,
  9,
  "پیر شده‌ام، گندالف.",
  "I'm old, Gandalf.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/fotr/text05.htm#fotr0117"
 ],
 [
  8,
  12,
  "سوگند بخور.",
  "Swear it.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/ttt/text05.htm#ttt0103"
 ],
 [
  8,
  12,
  "سواران زمین‌هایتان را گرفتند.",
  "The horsemen took your lands.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/ttt/text05.htm#ttt0106"
 ],
 [
  8,
  31,
  "این اورک‌ها از موردور نیستند.",
  "These orcs are not from Mordor.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/ttt/text05.htm#ttt0119"
 ],
 [
  8,
  31,
  "زنده است.",
  "He's alive.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/ttt/text05.htm#ttt0121"
 ],
 [
  9,
  12,
  "حمله‌اش به‌زودی آغاز می‌شود.",
  "His attack will come soon.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/rotk/text05.htm#rotk0101"
 ],
 [
  9,
  23,
  "بزنش.",
  "Shoot him.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/rotk/text05.htm#rotk0112"
 ],
 [
  9,
  2,
  "بیا پایین، سارومان!",
  "Come down, Saruman!",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/rotk/text05.htm#rotk0114"
 ],
 [
  9,
  12,
  "دلسوزی و رحمتت را برای خودت نگه دار.",
  "Save your pity and your mercy.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/rotk/text05.htm#rotk0115"
 ],
 [
  9,
  2,
  "...عصایت شکسته است.",
  "...your staff is broken.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/rotk/text05.htm#rotk0122"
 ],
 [
  3,
  16,
  "کمکمان کنید!",
  "Help us!",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/hauj/text05.htm#hauj0098"
 ],
 [
  3,
  9,
  "...و هرگز فراموش نکرد.",
  "...and he never forgot.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/hauj/text05.htm#hauj0108"
 ],
 [
  3,
  "Belladonna Took",
  "بیلبو، نه!",
  "Bilbo, no!",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/hauj/text05.htm#hauj0114"
 ],
 [
  3,
  9,
  "در سوراخی در زمین، هابیتی زندگی می‌کرد.",
  "In a hole in the ground, there lived a Hobbit.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/hauj/text05.htm#hauj0120"
 ],
 [
  7,
  9,
  "آن را برای خودت می‌خواهی!",
  "You want it for yourself!",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/fotr/text09.htm#fotr0193"
 ],
 [
  7,
  2,
  "می‌خواهم کمکت کنم.",
  "I'm trying to help you.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/fotr/text09.htm#fotr0195"
 ],
 [
  7,
  2,
  "مثل گذشته به من اعتماد کن.",
  "Trust me, as you once did.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/fotr/text09.htm#fotr0199"
 ],
 [
  7,
  2,
  "خداحافظ بیلبوی عزیز.",
  "Good-bye, dear Bilbo.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/fotr/text09.htm#fotr0206"
 ],
 [
  7,
  2,
  "معماهایی در تاریکی...",
  "Riddles in the dark...",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/fotr/text09.htm#fotr0212"
 ],
 [
  8,
  31,
  "جادوگر سفید حیله‌گر است.",
  "The White Wizard is cunning.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/ttt/text09.htm#ttt0203"
 ],
 [
  8,
  21,
  "ما جاسوس نیستیم.",
  "We are no spies.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/ttt/text09.htm#ttt0207"
 ],
 [
  8,
  31,
  "متأسفم.",
  "I am sorry.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/ttt/text09.htm#ttt0216"
 ],
 [
  8,
  31,
  "دنبال دوستانتان بگردید...",
  "Look for your friends...",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/ttt/text09.htm#ttt0219"
 ],
 [
  8,
  23,
  "یکی از کمربندهای کوچکشان است.",
  "It's one of their wee belts.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/ttt/text09.htm#ttt0224"
 ],
 [
  9,
  21,
  "از فرودو خبری نیست؟",
  "No news of Frodo?",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/rotk/text09.htm#rotk0205"
 ],
 [
  9,
  21,
  "دلت چه می‌گوید؟",
  "What does your heart tell you?",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/rotk/text09.htm#rotk0208"
 ],
 [
  9,
  13,
  "آن را از ما دزدیدند.",
  "They stole it from us.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/rotk/text09.htm#rotk0211"
 ],
 [
  9,
  13,
  "نه! ابداً! هرگز!",
  "No! Not! Never!",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/rotk/text09.htm#rotk0214"
 ],
 [
  9,
  13,
  "مال ماست! مال ما!",
  "It's ours! Ours!",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/rotk/text09.htm#rotk0216"
 ],
 [
  3,
  "Dwalin",
  "دوالین، در خدمت شما.",
  "Dwalin, at your service.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/hauj/text09.htm#hauj0203"
 ],
 [
  3,
  9,
  "چی کجاست؟",
  "Is what down where?",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/hauj/text09.htm#hauj0207"
 ],
 [
  3,
  9,
  "او گفت؟ چه کسی گفت؟",
  "He said? Who said?",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/hauj/text09.htm#hauj0209"
 ],
 [
  3,
  9,
  "بفرمایید، میل کنید.",
  "Help yourself.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/hauj/text09.htm#hauj0212"
 ],
 [
  3,
  15,
  "بالین، در خدمت شما.",
  "Balin, at your service.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/hauj/text09.htm#hauj0216"
 ],
 [
  7,
  2,
  "هابیت‌ها واقعاً موجودات شگفت‌انگیزی‌اند.",
  "Hobbits really are amazing creatures.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/fotr/text13.htm#fotr0290"
 ],
 [
  7,
  2,
  "بخواب روی زمین!",
  "Get down!",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/fotr/text13.htm#fotr0292"
 ],
 [
  7,
  2,
  "داشتی گوش می‌ایستادی؟",
  "Have you been eavesdropping?",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/fotr/text13.htm#fotr0295"
 ],
 [
  7,
  24,
  "مرا به چیز غیرطبیعی تبدیل نکنید.",
  "Don't turn me into anything unnatural.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/fotr/text13.htm#fotr0298"
 ],
 [
  7,
  2,
  "هرگز دستت نکن.",
  "Never put it on.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/fotr/text13.htm#fotr0306"
 ],
 [
  8,
  13,
  "اشباح بالدار!",
  "Wraiths on wings!",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/ttt/text13.htm#ttt0307"
 ],
 [
  8,
  23,
  "خون اورک است.",
  "Orc blood.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/ttt/text13.htm#ttt0315"
 ],
 [
  8,
  21,
  "ردهای عجیبی است.",
  "These are strange tracks.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/ttt/text13.htm#ttt0316"
 ],
 [
  8,
  11,
  "این جنگل پیر است، خیلی پیر.",
  "This forest is old, very old.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/ttt/text13.htm#ttt0318"
 ],
 [
  8,
  21,
  "گیملی، تبرت را پایین بیاور.",
  "Gimli, lower your axe.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/ttt/text13.htm#ttt0321"
 ],
 [
  9,
  26,
  "کجا می‌رویم؟",
  "Where are we going?",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/rotk/text13.htm#rotk0306"
 ],
 [
  9,
  26,
  "میناس تیریت چقدر از اینجا دور است؟",
  "How far is Minas Tirith?",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/rotk/text13.htm#rotk0312"
 ],
 [
  9,
  25,
  "بگیر. چیزی برای توی راه.",
  "Here. Something for the road.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/rotk/text13.htm#rotk0314"
 ],
 [
  9,
  25,
  "نمی‌دانم چه اتفاقی می‌افتد.",
  "I don't know what's going to happen.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/rotk/text13.htm#rotk0320"
 ],
 [
  9,
  2,
  "بدو، شدوفکس!",
  "Run, Shadowfax.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/rotk/text13.htm#rotk0322"
 ],
 [
  3,
  9,
  "می‌شود این کار را نکنید؟ کندشان می‌کنید!",
  "Can you not do that? You'll blunt them!",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/hauj/text13.htm#hauj0289"
 ],
 [
  7,
  10,
  "از جاده بروید کنار! زود!",
  "Get off the road! Quick!",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/fotr/text17.htm#fotr0386"
 ],
 [
  7,
  25,
  "آن چه بود؟",
  "What was that?",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/fotr/text17.htm#fotr0397"
 ],
 [
  7,
  10,
  "من و سم باید به بری برسیم.",
  "Sam and I must get to Bree.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/fotr/text17.htm#fotr0402"
 ],
 [
  7,
  24,
  "فرودو! بدو!",
  "Frodo! Run!",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/fotr/text17.htm#fotr0406"
 ],
 [
  8,
  24,
  "نگاه کنید، دروازه! دارد باز می‌شود!",
  "Look, the gate! It's opening!",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/ttt/text17.htm#ttt0409"
 ],
 [
  8,
  24,
  "راهی برای پایین رفتن می‌بینم.",
  "I can see a way down.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/ttt/text17.htm#ttt0411"
 ],
 [
  8,
  13,
  "نه، ارباب، دستگیرتان می‌کنند!",
  "No, Master, they'd catch you!",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/ttt/text17.htm#ttt0422"
 ],
 [
  8,
  13,
  "او عزیز ما را می‌خواهد.",
  "He wants the Precious.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/ttt/text17.htm#ttt0425"
 ],
 [
  9,
  26,
  "درخت است.",
  "It's the tree.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/rotk/text17.htm#rotk0414"
 ],
 [
  9,
  2,
  "بله، درخت سفید گوندور.",
  "Yes, the White Tree of Gondor.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/rotk/text17.htm#rotk0415"
 ],
 [
  9,
  2,
  "اما ارباب دنه‌تور شاه نیست.",
  "Lord Denethor, however, is not a king.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/rotk/text17.htm#rotk0416"
 ],
 [
  9,
  2,
  "ارباب دنه‌تور پدر بورومیر است.",
  "Lord Denethor is Boromir's father.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/rotk/text17.htm#rotk0417"
 ],
 [
  3,
  2,
  "در این مورد باید به من اعتماد کنید.",
  "You must trust me on this.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/hauj/text17.htm#hauj0398"
 ],
 [
  3,
  16,
  "قرارداد را به او بدهید.",
  "Give him the contract.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/hauj/text17.htm#hauj0399"
 ],
 [
  3,
  2,
  "فهمیدم.",
  "Understood.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/hauj/text17.htm#hauj0402"
 ],
 [
  8,
  23,
  "در گورستان بیشتر به آدم خوش می‌گذرد.",
  "You'd find more cheer in a graveyard.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/ttt/text21.htm#ttt0502"
 ],
 [
  8,
  "Hama",
  "عصایتان.",
  "Your staff.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/ttt/text21.htm#ttt0509"
 ],
 [
  8,
  "Grima",
  "او پیام‌آور مصیبت است.",
  "He is a herald of woe.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/ttt/text21.htm#ttt0517"
 ],
 [
  8,
  "Grima",
  "تو را بدخبر می‌نامم.",
  "Lathspell, I name him.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/ttt/text21.htm#ttt0525"
 ],
 [
  3,
  16,
  "یک اسبچه به او بدهید.",
  "Give him a pony.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/hauj/text21.htm#hauj0481"
 ],
 [
  3,
  9,
  "دستمالم را فراموش کردم.",
  "I forgot my handkerchief.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/hauj/text21.htm#hauj0492"
 ],
 [
  3,
  "Bofur",
  "بگیر، از این استفاده کن.",
  "Here, use this.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/hauj/text21.htm#hauj0493"
 ],
 [
  3,
  9,
  "نباید به کسی بگویی.",
  "You must tell no one.",
  "https://www.framecaplib.com/lotrlib/html/episodes/indices/hauj/text21.htm#hauj0503"
 ]
]){quotes.push([s,typeof a==="number"?a:idOf(a),fa,en,sources.push(url)-1])}

;Object.assign(photos,{
 "45r": [
  "A Guide to the Locations THE RINGS OF POWER Map Has Shown Us So Far",
  "https://s.yimg.com/ny/api/res/1.2/_29VSp5fhK06x7DzwWYGwQ--/YXBwaWQ9aGlnaGxhbmRlcjt3PTk2MDtoPTU0MTtjZj13ZWJw/https%3A/media.zenfs.com/en/nerdist_761/0439f1261503ab3be3fd9b6e9009cb10",
  "https://www.yahoo.com/entertainment/guide-locations-rings-power-taken-160000728.html",
  "موردور پس از فوران · نقشهٔ سریال",
  "منبع تصویری دیگر"
 ],
 "61r": [
  "The Rings of Power: quién es Círdan y cómo se conecta con los anillos | GQ",
  "https://media.gq.com.mx/photos/66d09412e66c172497eb0ab6/master/w_2560%2Cc_limit/Rings%2520of%2520Power.jpg",
  "https://www.gq.com.mx/articulo/the-rings-of-power-quine-es-cirdan-conexion-con-los-anillos",
  "گیردان در کارگاه کشتی‌سازی · تصویر مرتبط با بندر",
  "منبع تصویری دیگر"
 ],
 "73x": [
  "You've got questions about 'The Rings of Power' Season 2. We've got answers.",
  "https://assets.vpm.org/dims4/default/b537fb9/2147483647/strip/true/crop/1661x1246%2B0%2B0/resize/880x660%21/quality/90/?url=https%3A%2F%2Fnpr.brightspotcdn.com%2Fdims3%2Fdefault%2Fstrip%2Ffalse%2Fcrop%2F1661x1246+567+0%2Fresize%2F1661x1246%21%2F%3Furl%3Dhttp%3A%2F%2Fnpr-brightspot.s3.amazonaws.com%2F39%2F12%2Fb964e5934129beba555256785792%2Flotr-s2-launchtrailer-00-27-3000.jpg",
  "https://www.vpm.org/npr-news/npr-news/2024-08-28/youve-got-questions-about-the-rings-of-power-season-2-weve-got-answers",
  "ویلیا با نگین آبی در میان سه حلقه",
  "منبع تصویری دیگر"
 ],
 "74x": [
  "Every Ring in 'The Rings of Power,' Explained",
  "https://hips.hearstapps.com/hmg-prod/images/lotr-s2-teaser-1-01010503-250513000-3000-66d13d1797a44.jpg?crop=0.207xw%3A0.369xh%3B0.333xw%2C0.124xh&resize=980%3A%2A",
  "https://www.elle.com/culture/movies-tv/a62012900/rings-of-power-all-rings-explained/",
  "ناریا با نگین سرخ",
  "منبع تصویری دیگر"
 ],
 "v8-0": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/01 (1253).jpg?bwg=1547478126",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-0": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/01 (853).jpg?bwg=1547381814",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-1": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/02 (631).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-1": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/02 (1251).jpg?bwg=1547478126",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-1": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/02 (852).jpg?bwg=1547381814",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-2": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/03 (630).jpg?bwg=1547229581",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-2": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/03 (1251).jpg?bwg=1547478126",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-2": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/03 (851).jpg?bwg=1547381814",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-3": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/04 (631).jpg?bwg=1547229581",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-3": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/04 (1252).jpg?bwg=1547478126",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-3": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/04 (852).jpg?bwg=1547381814",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-4": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/05 (631).jpg?bwg=1547229581",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-4": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/05 (1252).jpg?bwg=1547478126",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-4": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/05 (852).jpg?bwg=1547381814",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-5": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/06 (631).jpg?bwg=1547229581",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-5": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/06 (1252).jpg?bwg=1547478125",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-5": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/06 (852).jpg?bwg=1547381814",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-6": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/07 (631).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-6": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/07 (1252).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-6": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/07 (852).jpg?bwg=1547381813",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-7": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/08 (631).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-7": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/08 (1252).jpg?bwg=1547478126",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-7": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/08 (852).jpg?bwg=1547381813",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-8": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/09 (630).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-8": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/09 (1250).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-8": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/09 (851).jpg?bwg=1547381813",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-9": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/10 (645).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-9": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/10 (1277).jpg?bwg=1547478126",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-9": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/10 (872).jpg?bwg=1547381814",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-10": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/11 (645).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-10": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/11 (1277).jpg?bwg=1547478126",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-10": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/11 (872).jpg?bwg=1547381814",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-11": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/12 (645).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-11": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/12 (1277).jpg?bwg=1547478126",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-11": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/12 (872).jpg?bwg=1547381814",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-12": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/13 (645).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-12": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/13 (1277).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-12": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/13 (872).jpg?bwg=1547381814",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-13": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/14 (645).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-13": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/14 (1277).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-13": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/14 (872).jpg?bwg=1547381813",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-14": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/15 (645).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-14": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/15 (1277).jpg?bwg=1547478125",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-14": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/15 (872).jpg?bwg=1547381814",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-15": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/16 (645).jpg?bwg=1547229581",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-15": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/16 (1277).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-15": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/16 (872).jpg?bwg=1547381813",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-16": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/17 (644).jpg?bwg=1547229581",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-16": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/17 (1276).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-16": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/17 (871).jpg?bwg=1547381813",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-17": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/18 (645).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-17": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/18 (1277).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-17": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/18 (872).jpg?bwg=1547381813",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-18": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/19 (645).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-18": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/19 (1276).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-18": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/19 (871).jpg?bwg=1547381813",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-19": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/20 (645).jpg?bwg=1547229581",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-19": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/20 (1277).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-19": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/20 (872).jpg?bwg=1547381813",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-20": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/21 (645).jpg?bwg=1547229581",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-20": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/21 (1277).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-20": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/21 (872).jpg?bwg=1547381814",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-21": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/22 (645).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-21": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/22 (1277).jpg?bwg=1547478125",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-21": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/22 (872).jpg?bwg=1547381813",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-22": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/23 (645).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-22": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/23 (1277).jpg?bwg=1547478126",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-22": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/23 (872).jpg?bwg=1547381813",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-23": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/24 (645).jpg?bwg=1547229581",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-23": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/24 (1277).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-23": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/24 (872).jpg?bwg=1547381814",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-24": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/25 (645).jpg?bwg=1547229581",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-24": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/25 (1277).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-24": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/25 (872).jpg?bwg=1547381814",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-25": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/26 (645).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-25": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/26 (1277).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-25": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/26 (872).jpg?bwg=1547381814",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-26": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/27 (645).jpg?bwg=1547229581",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-26": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/27 (872).jpg?bwg=1547381813",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-27": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/28 (644).jpg?bwg=1547229581",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-27": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/28 (1276).jpg?bwg=1547478126",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-27": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/28 (871).jpg?bwg=1547381813",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-28": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/29 (644).jpg?bwg=1547229581",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-28": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/29 (1276).jpg?bwg=1547478126",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-28": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/29 (871).jpg?bwg=1547381813",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-29": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/30 (643).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-29": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/30 (1274).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-29": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/30 (869).jpg?bwg=1547381813",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-30": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/31 (639).jpg?bwg=1547229581",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-30": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/31 (1271).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-30": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/31 (866).jpg?bwg=1547381813",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-31": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/32 (642).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-31": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/32 (1274).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-31": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/32 (869).jpg?bwg=1547381813",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-32": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/33 (642).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-32": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/33 (1274).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-32": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/33 (869).jpg?bwg=1547381813",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-33": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/34 (642).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-33": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/34 (1274).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-33": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/34 (869).jpg?bwg=1547381812",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-34": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/35 (642).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-34": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/35 (1273).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-34": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/35 (869).jpg?bwg=1547381813",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-35": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/36 (641).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-35": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/36 (1272).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-35": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/36 (868).jpg?bwg=1547381813",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-36": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/37 (641).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-36": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/37 (1271).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-36": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/37 (868).jpg?bwg=1547381812",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-37": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/38 (641).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-37": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/38 (1271).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-37": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/38 (868).jpg?bwg=1547381812",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-38": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/39 (641).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-38": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/39 (1270).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-38": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/39 (868).jpg?bwg=1547381813",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-39": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/40 (641).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-39": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/40 (1268).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-39": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/40 (867).jpg?bwg=1547381812",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-40": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/41 (637).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-40": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/41 (1264).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-40": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/41 (863).jpg?bwg=1547381812",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-41": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/42 (636).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-41": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/42 (1262).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-41": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/42 (861).jpg?bwg=1547381812",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-42": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/43 (633).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-42": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/43 (1259).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-42": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/43 (858).jpg?bwg=1547381812",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-43": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/44 (633).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-43": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/44 (1258).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-43": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/44 (858).jpg?bwg=1547381812",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-44": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/45 (631).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-44": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/45 (1256).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-44": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/45 (856).jpg?bwg=1547381813",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-45": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/46 (629).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-45": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/46 (1249).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-45": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/46 (852).jpg?bwg=1547381813",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-46": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/47 (623).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-46": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/47 (1242).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-46": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/47 (845).jpg?bwg=1547381812",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-47": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/48 (622).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-47": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/48 (1238).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-47": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/48 (842).jpg?bwg=1547381813",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-48": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/49 (621).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-48": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/49 (1237).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-48": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/49 (841).jpg?bwg=1547381812",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-49": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/50 (616).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-49": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/50 (1226).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-49": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/50 (835).jpg?bwg=1547381812",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-50": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/51 (614).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-50": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/51 (1223).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-50": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/51 (833).jpg?bwg=1547381812",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-51": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/52 (613).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-51": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/52 (1219).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-51": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/52 (829).jpg?bwg=1547381812",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-52": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/53 (606).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-52": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/53 (1210).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-52": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/53 (822).jpg?bwg=1547381812",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-53": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/54 (601).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-53": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/54 (1195).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-53": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/54 (811).jpg?bwg=1547381812",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-54": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/55 (598).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-54": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/55 (1190).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-54": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/55 (807).jpg?bwg=1547381812",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-55": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/56 (590).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-55": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/56 (1176).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-55": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/56 (795).jpg?bwg=1547381812",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-56": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/57 (590).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-56": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/57 (1169).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-56": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/57 (793).jpg?bwg=1547381812",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-57": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/58 (581).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-57": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/58 (1156).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-57": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/58 (784).jpg?bwg=1547381812",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-58": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/59 (574).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-58": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/59 (1146).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-58": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/59 (776).jpg?bwg=1547381812",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-59": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/60 (571).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-59": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/60 (1133).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-59": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/60 (767).jpg?bwg=1547381812",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-60": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/61 (551).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-60": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/61 (1095).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-60": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/61 (742).jpg?bwg=1547381812",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-61": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/62 (527).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-61": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/62 (1054).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-61": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/62 (712).jpg?bwg=1547381812",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-62": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/63 (498).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-62": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/63 (1001).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-62": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/63 (671).jpg?bwg=1547381812",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-63": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/64 (476).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-63": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/64 (953).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-63": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/64 (642).jpg?bwg=1547381812",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v7-64": [
  "یاران حلقه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/65 (437).jpg?bwg=1547229580",
  "https://film-grab.com/2014/08/25/the-lord-of-the-rings-the-fellowship-of-the-ring/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v8-64": [
  "دو برج",
  "https://film-grab.com/wp-content/uploads/photo-gallery/65 (866).jpg?bwg=1547478124",
  "https://film-grab.com/2014/08/26/the-lord-of-the-rings-the-two-towers/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v9-64": [
  "بازگشت پادشاه",
  "https://film-grab.com/wp-content/uploads/photo-gallery/65 (585).jpg?bwg=1547381812",
  "https://film-grab.com/2014/08/27/the-lord-of-the-rings-the-return-of-the-king/",
  "نمای فیلم",
  "FilmGrab"
 ],
 "v0-0": [
  "یاران حلقه",
  "https://image.tmdb.org/t/p/original/z51Wzj94hvAIsWfknifKTqKJRwp.jpg",
  "https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-0": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/6G73mNyooWAEQTpckPSnFxFoNmc.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-0": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/ctiw6FZK4N36LmkjSklWEbuvlq9.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v3-0": [
  "سفری غیرمنتظره",
  "https://image.tmdb.org/t/p/original/e9XpCB9XoTSvek6O7PNvJMhSlIK.jpg",
  "https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v4-0": [
  "برهوت اسماگ",
  "https://image.tmdb.org/t/p/original/5ZYxL6k4ZHrEmrFvmY4HZVzerxG.jpg",
  "https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v5-0": [
  "نبرد پنج سپاه",
  "https://image.tmdb.org/t/p/original/3UbaCMmqOd7mca4Y5DOzY2ZVTyX.jpg",
  "https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-0": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/uVOcz7JBOuZxsx9IYpx6Ah174LX.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v0-1": [
  "یاران حلقه",
  "https://image.tmdb.org/t/p/original/oiwc338EoBgS4sEI2ixAny4KQKg.jpg",
  "https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-1": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/58xrLn8VXDJSMntMESUyG4Pe1Ro.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v4-1": [
  "برهوت اسماگ",
  "https://image.tmdb.org/t/p/original/6GGpZHvSpeIm5Tk5yn5P5ibUNjF.jpg",
  "https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v5-1": [
  "نبرد پنج سپاه",
  "https://image.tmdb.org/t/p/original/be7sEuB6XXsClN7JlclB39CH1rv.jpg",
  "https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v0-2": [
  "یاران حلقه",
  "https://image.tmdb.org/t/p/original/zzIdXP769uYxQq6rK9plfeoVdTo.jpg",
  "https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-2": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/9DeGfFIqjph5CBFVQrD6wv9S7rR.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v3-2": [
  "سفری غیرمنتظره",
  "https://image.tmdb.org/t/p/original/5vaxg5JTbCAqvcPGT88kQNtKNPR.jpg",
  "https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v4-2": [
  "برهوت اسماگ",
  "https://image.tmdb.org/t/p/original/hwPnxzIgQFfXl5zP0Yh8bViCMzf.jpg",
  "https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v5-2": [
  "نبرد پنج سپاه",
  "https://image.tmdb.org/t/p/original/dOQjJkNr81SQTaxk7grtKcl97XK.jpg",
  "https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-2": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/hVRWuAY03KfLjjAbwmy9QhrfAPs.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v0-3": [
  "یاران حلقه",
  "https://image.tmdb.org/t/p/original/ua5EHfleb44L5hfHPs2BPqRAove.jpg",
  "https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-3": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/7ABgKch4hBX4qwCujRKM58fKsoG.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-3": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/bpeiV13Lix5oGzUmGKFdKf9h0RP.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v3-3": [
  "سفری غیرمنتظره",
  "https://image.tmdb.org/t/p/original/dliT4dh9r23PGx3qMOnJXXybbN4.jpg",
  "https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v4-3": [
  "برهوت اسماگ",
  "https://image.tmdb.org/t/p/original/5mbXzsf8oRpHUVtcNwH0PDFEsIP.jpg",
  "https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-3": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/achmETPRJZc9QVXsMPgHwYEyNar.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-4": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/9xOmYwIKLX8pTlDaLKdrvkao8Ju.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v3-4": [
  "سفری غیرمنتظره",
  "https://image.tmdb.org/t/p/original/5GbOpFMowOhMDevhbOBoTq4Wtbw.jpg",
  "https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v4-4": [
  "برهوت اسماگ",
  "https://image.tmdb.org/t/p/original/zEh8hht6kHf0hRDa7yUfmFjtmn7.jpg",
  "https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-4": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/pdfCr8W0wBCpdjbZXSxnKhZtosP.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-5": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/7tNTPZMb13W0AhkcuoL6myRrNRr.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-5": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/z9Yp7Tcf4ehKcCiH3aVta4kW5tP.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v3-5": [
  "سفری غیرمنتظره",
  "https://image.tmdb.org/t/p/original/g7ofVrm0r9bHydpHXXW6WT3XK2R.jpg",
  "https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v5-5": [
  "نبرد پنج سپاه",
  "https://image.tmdb.org/t/p/original/3SrhyOyqRyrCHcN7GEJiQ4kyIZe.jpg",
  "https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v0-6": [
  "یاران حلقه",
  "https://image.tmdb.org/t/p/original/ssKTgmA1S7GLiPe83tVoitk7Nqd.jpg",
  "https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-6": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/9BUvLUz1GhbNpcyQRyZm1HNqMq4.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-6": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/5JrZAtyk3LwiiAWLW0kwz41XZJC.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v5-6": [
  "نبرد پنج سپاه",
  "https://image.tmdb.org/t/p/original/yRFp0dImrDvH3ElZFZzvuLxnHzo.jpg",
  "https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-6": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/1rO4xoCo4Z5WubK0OwdVll3DPYo.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v0-7": [
  "یاران حلقه",
  "https://image.tmdb.org/t/p/original/dUVbWINfRMGojGZRcO6GF1Z2nV8.jpg",
  "https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-7": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/tvzlqpf7FgtBBBosJZIoRKtx6UZ.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v3-7": [
  "سفری غیرمنتظره",
  "https://image.tmdb.org/t/p/original/aimQXQtDjrCHMerFM7CkyVlVeO5.jpg",
  "https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v4-7": [
  "برهوت اسماگ",
  "https://image.tmdb.org/t/p/original/8QQ9jIX4yv7Ty7tojVbPewT6yeO.jpg",
  "https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v3-8": [
  "سفری غیرمنتظره",
  "https://image.tmdb.org/t/p/original/pIOEHPJjDrP7uLGRhGalDjh9fN5.jpg",
  "https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v4-8": [
  "برهوت اسماگ",
  "https://image.tmdb.org/t/p/original/nsxN32MNIEMNZ47kkm1E8aypDsC.jpg",
  "https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-8": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/vpc8qVhFvu0SM4USg72bHPRmOPL.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v0-9": [
  "یاران حلقه",
  "https://image.tmdb.org/t/p/original/keyOZ8KcjHMTVH8p0owTXvw18Wf.jpg",
  "https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v4-9": [
  "برهوت اسماگ",
  "https://image.tmdb.org/t/p/original/316GlkkmwP8pMguRVw9sdbTv2Rf.jpg",
  "https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v5-9": [
  "نبرد پنج سپاه",
  "https://image.tmdb.org/t/p/original/1zVbONJRnBGS7CCq6KstEfnfaKS.jpg",
  "https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-9": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/qBppESpY8e97WfPWVZiU0JdRXw.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v0-10": [
  "یاران حلقه",
  "https://image.tmdb.org/t/p/original/skVTWsoQvFGLUnOo1Wv3coAsARw.jpg",
  "https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-10": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/5lXuOz9xOSFqlGRY8XlE6Em929j.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-10": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/rOmd5Beem8FNcEA2DrmlBMjf6v5.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v4-10": [
  "برهوت اسماگ",
  "https://image.tmdb.org/t/p/original/jZgTyWlv9x9pApvFpg5C1gztswJ.jpg",
  "https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v5-10": [
  "نبرد پنج سپاه",
  "https://image.tmdb.org/t/p/original/o4YCobnkeEeRMHngbusoWWospGG.jpg",
  "https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-10": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/u8P4TqGJynu97kC0fNnfhHFMGiy.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v0-11": [
  "یاران حلقه",
  "https://image.tmdb.org/t/p/original/vRQnzOn4HjIMX4LBq9nHhFXbsSu.jpg",
  "https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v4-11": [
  "برهوت اسماگ",
  "https://image.tmdb.org/t/p/original/uurRdEqRblctzEpiL35TFCDQOWg.jpg",
  "https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v5-11": [
  "نبرد پنج سپاه",
  "https://image.tmdb.org/t/p/original/sC1Jl2EwEMk4qWghYNWn2AjNCkA.jpg",
  "https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-12": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/66Z1kiPyXTMZX04WJF92MvEad4A.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v3-12": [
  "سفری غیرمنتظره",
  "https://image.tmdb.org/t/p/original/2CQvYa4zWjyu6fFM1Z2oyPTEiaQ.jpg",
  "https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v4-12": [
  "برهوت اسماگ",
  "https://image.tmdb.org/t/p/original/v2dPlEBSzwGazPyCmuth41LYilI.jpg",
  "https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v5-12": [
  "نبرد پنج سپاه",
  "https://image.tmdb.org/t/p/original/zGBAmYXMhsKFfi8LVRgYtiC2GoW.jpg",
  "https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-13": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/4UZ9JGRTfeQGQollirsfGjvQkPw.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-13": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/7dSU6LL7PXC1I318goxQfztBbpo.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v3-13": [
  "سفری غیرمنتظره",
  "https://image.tmdb.org/t/p/original/kKCvS23S4qoNVgbmIqqBUpgDg9i.jpg",
  "https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v4-13": [
  "برهوت اسماگ",
  "https://image.tmdb.org/t/p/original/bSQjIZO9aJCJBqxGX3Sx2xtujzT.jpg",
  "https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-14": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/fPpm4fWHiCHmxW325HZqn2OiDYA.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v3-14": [
  "سفری غیرمنتظره",
  "https://image.tmdb.org/t/p/original/ec09Q14CLFdqd8Z4iPrMqpM6oIH.jpg",
  "https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v5-14": [
  "نبرد پنج سپاه",
  "https://image.tmdb.org/t/p/original/j1NHYgKLBlvTfbTlERrDBV31aVp.jpg",
  "https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-14": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/iAC9OjT2TgJTQbAE5gq5UoBYIrK.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-15": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/g6DMMWXa69MIhSxbBnA6joKWOXd.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v4-15": [
  "برهوت اسماگ",
  "https://image.tmdb.org/t/p/original/aWZ6yIs8LgBG6Yk4C5GAXTDyqDM.jpg",
  "https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-15": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/hpKHDLrF10NkgfX4ziAdk04jGw5.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-16": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/nOFLk8Pbd1FWxJI4QqNKYhFFvkN.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-16": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/q5W94TjRKRoEjgPpZ5wHPaMhmZb.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v4-16": [
  "برهوت اسماگ",
  "https://image.tmdb.org/t/p/original/5AXtwreCVNUdEZVP5sU1OK0dzbY.jpg",
  "https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-16": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/zSV5Ix9dbl3Spu8RUIvGZlV0HQm.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v0-17": [
  "یاران حلقه",
  "https://image.tmdb.org/t/p/original/t4y9kh5pRyVmdPbCcZ9RtDOLv6N.jpg",
  "https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v4-17": [
  "برهوت اسماگ",
  "https://image.tmdb.org/t/p/original/bxAaNproiyweMsOlf8DeQ89u9dB.jpg",
  "https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v5-17": [
  "نبرد پنج سپاه",
  "https://image.tmdb.org/t/p/original/tCQ7bAoKeJysRXZCGLdawk5Oosp.jpg",
  "https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-17": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/q2Wxq0Zh1yd9KikwgTwyEE9sD1M.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-18": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/4NLCdrX4uDzdO442OGoeLyB5thv.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-18": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/j83zIRymKMlKX1bLh9JkCRDv1JJ.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v3-18": [
  "سفری غیرمنتظره",
  "https://image.tmdb.org/t/p/original/7ENhyD9KgVgxQCDRaWjCLjPZezQ.jpg",
  "https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v4-18": [
  "برهوت اسماگ",
  "https://image.tmdb.org/t/p/original/ovR5amMCOy2oA68CZAK5JEYEA5N.jpg",
  "https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v5-18": [
  "نبرد پنج سپاه",
  "https://image.tmdb.org/t/p/original/cWOnxWi43MO8PXTKeJAR6HXpcSb.jpg",
  "https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-18": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/bxZoi70McnxrMEskHuyP7Uw7e48.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v0-19": [
  "یاران حلقه",
  "https://image.tmdb.org/t/p/original/9ilNwwf9YzDV2lNJ3JUKGgXvHP7.jpg",
  "https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-19": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/zeOqUXYJvjJZmEcU9kciwR0GNkC.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-19": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/g94sSFE5nchsRI4aOQiGCuanzDQ.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v3-19": [
  "سفری غیرمنتظره",
  "https://image.tmdb.org/t/p/original/1aTvcvQVKWcH23hNe8Rb7jAjoi6.jpg",
  "https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v4-19": [
  "برهوت اسماگ",
  "https://image.tmdb.org/t/p/original/gGIjiP68ubNkjaDth0ryCl4Vp3f.jpg",
  "https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-19": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/1wTqYh051q6WU8j6Lea39JHzUZw.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-20": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/sFB2g6svd5tzHKAIabokg3LyHB7.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-20": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/2XMpKyi8rOryRtwYvA9EoP4ekux.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v3-20": [
  "سفری غیرمنتظره",
  "https://image.tmdb.org/t/p/original/A1J2xCK1bf0JvBtfPXfxHym0dWI.jpg",
  "https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v5-20": [
  "نبرد پنج سپاه",
  "https://image.tmdb.org/t/p/original/meD9UzcHtHsXafF6u2rSkZD4QxS.jpg",
  "https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v0-21": [
  "یاران حلقه",
  "https://image.tmdb.org/t/p/original/cjThOe6Z16E2EgmhUKjKCdZynQt.jpg",
  "https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-21": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/oR0JRhH9QFlTLXCyB2nUFQ02XVv.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-21": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/ufm1AuDhJLYKShE2R5SLg79Vaqk.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v5-21": [
  "نبرد پنج سپاه",
  "https://image.tmdb.org/t/p/original/kKtQYLIVHyrSj7lJhHaSryxkAxj.jpg",
  "https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v0-22": [
  "یاران حلقه",
  "https://image.tmdb.org/t/p/original/arZzjU9SV8ZT3wc0tNHobEZdiPZ.jpg",
  "https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-22": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/klQMtFdqLmPJHZt8hwIAKgcAWh5.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-22": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/9DpSRckbHj9SYzfHC8aaoWM3QYT.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v4-22": [
  "برهوت اسماگ",
  "https://image.tmdb.org/t/p/original/mp5B1se6yKbhXdeOmpsImbAHYx2.jpg",
  "https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v5-22": [
  "نبرد پنج سپاه",
  "https://image.tmdb.org/t/p/original/sByiRwT8dNNKoGEh4FVyt1Dn1z2.jpg",
  "https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-22": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/zATdeXZdwnCpWuWy9RaHAQMJPKV.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-23": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/7uHrDE4g4pUBlRJmu07iCEQkvZR.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-23": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/ol3ZbJFkawkiQTtlXBwiLpwmvYz.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v3-23": [
  "سفری غیرمنتظره",
  "https://image.tmdb.org/t/p/original/swKOyNBVoRUSmT0xaRI866TbJjN.jpg",
  "https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v4-23": [
  "برهوت اسماگ",
  "https://image.tmdb.org/t/p/original/pWUKwFYuqufsJ1beD9BiY5bIbbE.jpg",
  "https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v5-23": [
  "نبرد پنج سپاه",
  "https://image.tmdb.org/t/p/original/8BeMLO3VRBNbGMj5h6F7raoMLYq.jpg",
  "https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-23": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/9672fhFJveRmgH6KP08Qvh2OiiZ.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v0-24": [
  "یاران حلقه",
  "https://image.tmdb.org/t/p/original/pIC4DHmIiSgg5X5ahvHVu1LmTuS.jpg",
  "https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-24": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/kUdrF5ARZLaklEdAoJesnY8irKF.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-24": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/zJtFO6LpKfICyxMFxfHNyeFeEKo.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v5-24": [
  "نبرد پنج سپاه",
  "https://image.tmdb.org/t/p/original/gwddnRMrYrD6A1ALFRhlD69WuJl.jpg",
  "https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-24": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/buOdpEiJm9MkAUZvvASZfkOampk.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v0-25": [
  "یاران حلقه",
  "https://image.tmdb.org/t/p/original/A4CsUJaJOzwRkE1WkqSVlclIInM.jpg",
  "https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-25": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/dyG8DYlLO7Gza3FJbC1CERFzpVg.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-25": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/sAn1tb2dhZDzdw8Gvv6N39mRfsu.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v3-25": [
  "سفری غیرمنتظره",
  "https://image.tmdb.org/t/p/original/slBGBvn1pH8kbDRW0js1QWiPiZ0.jpg",
  "https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v4-25": [
  "برهوت اسماگ",
  "https://image.tmdb.org/t/p/original/6QLX9YQEags80i0AjA4aBeWwguE.jpg",
  "https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v5-25": [
  "نبرد پنج سپاه",
  "https://image.tmdb.org/t/p/original/x9q6jLJSM3QoscZFEqTXS5WxqKF.jpg",
  "https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-25": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/ovn3Yfv0dDiOOxNnCBVYFACf6TK.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-26": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/gelbUHRepbrg6jJwvZyegJHZLyQ.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-26": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/f1zmkqXqlTw1FMPTnrbQAp4Wh4r.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v3-26": [
  "سفری غیرمنتظره",
  "https://image.tmdb.org/t/p/original/8VrfYpp1u61DgHJLodIvxBelqFH.jpg",
  "https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v0-27": [
  "یاران حلقه",
  "https://image.tmdb.org/t/p/original/uoNvZsmJYm1s3KdMxjOXKhU2Jta.jpg",
  "https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-27": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/e8vDEC7LBwTg9i4hMBMlk6RlVzp.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-27": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/wR1jBBoeWtyxMQqjuiKHboBxEcq.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v3-27": [
  "سفری غیرمنتظره",
  "https://image.tmdb.org/t/p/original/cKrpfyiq3yaMC6QCEYvW99Iiv3H.jpg",
  "https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v4-27": [
  "برهوت اسماگ",
  "https://image.tmdb.org/t/p/original/3M8APxOszPvdj3205A6tQtjKDI5.jpg",
  "https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v0-28": [
  "یاران حلقه",
  "https://image.tmdb.org/t/p/original/lqfPg1CAJezp3iwtQghl0skDwbm.jpg",
  "https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-28": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/9LBXPa5UltlYivnY3qNNjnnmZ7t.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-28": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/6afV8gwsbN2TYDYGE0Zb3kYYR7z.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v5-28": [
  "نبرد پنج سپاه",
  "https://image.tmdb.org/t/p/original/whp8T3nC0Q9FHeepmdr0cekDScj.jpg",
  "https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-28": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/8IMDPLdpEDTqKZZti2MIYTwBP7d.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-29": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/23dK0N20bPv1S7whpEb9L1zES9Q.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v3-29": [
  "سفری غیرمنتظره",
  "https://image.tmdb.org/t/p/original/jFh7BLOTcbqIMeR1dETYnQ08auu.jpg",
  "https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v4-29": [
  "برهوت اسماگ",
  "https://image.tmdb.org/t/p/original/mbHPoIEOUi7cdJ9r67s1VikaMCm.jpg",
  "https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-29": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/v79xlKYk1IuMVhHPMKPOJkoqvIe.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v0-30": [
  "یاران حلقه",
  "https://image.tmdb.org/t/p/original/rwxo6dfeNXxzvBaMGzIEJiS3H98.jpg",
  "https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-30": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/wBO1HTTZBado3bhmDON22mCIyky.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-30": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/5daoHVyAAvJsusr6AowCFOasQQT.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v3-30": [
  "سفری غیرمنتظره",
  "https://image.tmdb.org/t/p/original/gfa5EFAfB38u5wROMz09EU3lqou.jpg",
  "https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v4-30": [
  "برهوت اسماگ",
  "https://image.tmdb.org/t/p/original/hHPiOqFNnRhUIX8DcceT456eEPu.jpg",
  "https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v5-30": [
  "نبرد پنج سپاه",
  "https://image.tmdb.org/t/p/original/oYFGB7CRpcrJYLPpbDR2veCAUrq.jpg",
  "https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v0-31": [
  "یاران حلقه",
  "https://image.tmdb.org/t/p/original/2byhaWq6pLGkXYX49xdbIHjqztJ.jpg",
  "https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-31": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/okRwch5zIzhjPqcc29FAddp78hg.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-31": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/kUm5B8JzpShODkAZ3qHy8vdPDcK.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v3-31": [
  "سفری غیرمنتظره",
  "https://image.tmdb.org/t/p/original/wbpvFzyLSw9A3dpp4GmQzshAh54.jpg",
  "https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v4-31": [
  "برهوت اسماگ",
  "https://image.tmdb.org/t/p/original/qUvKgGiTY3g9XYSPsu9SHpfMHBO.jpg",
  "https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-31": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/5Nv47cnzGDtHxmDuq8p7IVXtUPX.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v0-32": [
  "یاران حلقه",
  "https://image.tmdb.org/t/p/original/262D8ZLBDw7Kx44amrSTHVXsyfz.jpg",
  "https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-32": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/jWWNup4NmMT79Y4btfe8atIyGbZ.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-32": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/iCOU5UfrVi9rpmy0l1XuBWdrrEA.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-33": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/ypu5G7ZUh9In1VIBct3SrBDt8Fv.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-33": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/Ae9EYFrxur2QMYWNUq8kTMAFBdt.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v3-33": [
  "سفری غیرمنتظره",
  "https://image.tmdb.org/t/p/original/4tO9QcAqYIQeBD5ilvRlkqkL8ee.jpg",
  "https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v4-33": [
  "برهوت اسماگ",
  "https://image.tmdb.org/t/p/original/gfzkJXC3JgAUALgRsjBsd7R0PFF.jpg",
  "https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v5-33": [
  "نبرد پنج سپاه",
  "https://image.tmdb.org/t/p/original/ob1YARkSJXuJ753W1BGsvgC0tIa.jpg",
  "https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-33": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/7un9DEFxLyLPjK2FVPUSuVzD9jW.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-34": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/dUssZAriBKjZ7CnodwVaeeCSZ73.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-34": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/vMWwOiwwQY2Q9j2MWR4OFYpACm2.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v4-34": [
  "برهوت اسماگ",
  "https://image.tmdb.org/t/p/original/j8iIIAIZfYfP3J7f3CT9DYcx0V0.jpg",
  "https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v5-34": [
  "نبرد پنج سپاه",
  "https://image.tmdb.org/t/p/original/rKfTo33vgXCkBiB9Ka21rNKcGie.jpg",
  "https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-34": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/jN2Zmb5FlXELc9BWMiDb9t3ThuE.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v0-35": [
  "یاران حلقه",
  "https://image.tmdb.org/t/p/original/k14FKUpgcEzPOMwLm9lfh2L0tXK.jpg",
  "https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-35": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/wlyoUS8SSpeGVWV6J0QK2bcQ7b6.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v4-35": [
  "برهوت اسماگ",
  "https://image.tmdb.org/t/p/original/nkLyESPI9s1lmrAzg4Zb8p3d4HT.jpg",
  "https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v5-35": [
  "نبرد پنج سپاه",
  "https://image.tmdb.org/t/p/original/zQdGJAgzpSLTZG7llcFqXrsQnzN.jpg",
  "https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-36": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/q6rB9v2tBlxFoIR1244M2ub0e6c.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v3-36": [
  "سفری غیرمنتظره",
  "https://image.tmdb.org/t/p/original/kFIkRolZNLkPJLl1MbjF8a91wUz.jpg",
  "https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-37": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/bYeg8ssTvpFFFpWYbAkhrCCgedX.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-37": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/yYWkNJZzYeUM8DUIftZ9uenMvZG.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v0-38": [
  "یاران حلقه",
  "https://image.tmdb.org/t/p/original/45mrNIMqy2ztrA0vTmZzd3nIcIq.jpg",
  "https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-38": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/hPoOYfhxzrWDMZ8Zj9PvlAnU6Vh.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v3-38": [
  "سفری غیرمنتظره",
  "https://image.tmdb.org/t/p/original/iKjFgfgHKF9tLIvn8FnB0OEgleP.jpg",
  "https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v5-38": [
  "نبرد پنج سپاه",
  "https://image.tmdb.org/t/p/original/sAGuZshpkbZgXt3JFHRBKhLZkbX.jpg",
  "https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v0-39": [
  "یاران حلقه",
  "https://image.tmdb.org/t/p/original/v2R6n5vplRDoeUBlzQdCIP8dof4.jpg",
  "https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-39": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/b4wmKAU5k7Y9L4Ks5hQJwmojrk.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v3-39": [
  "سفری غیرمنتظره",
  "https://image.tmdb.org/t/p/original/bdlJCcTImUBnXIASvrCszqclsRH.jpg",
  "https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v5-39": [
  "نبرد پنج سپاه",
  "https://image.tmdb.org/t/p/original/79RVdtVGxMCWONTwSThHrbGPYTR.jpg",
  "https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-39": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/2st6fm1BWTS5HVVoie97p50pMOF.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v0-40": [
  "یاران حلقه",
  "https://image.tmdb.org/t/p/original/zg2ml7qvKCt0ap1wTu1N1XknLz7.jpg",
  "https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-40": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/sC0QAZnT1YIsUF90872n3cZCvr5.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-40": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/1v7PsM3LrAfNIYNn1Cg7YU0LtTJ.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v5-40": [
  "نبرد پنج سپاه",
  "https://image.tmdb.org/t/p/original/chVmKYdTjw8s4q3jwPF2DpJqrp5.jpg",
  "https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v0-41": [
  "یاران حلقه",
  "https://image.tmdb.org/t/p/original/o4ga2PIlLN8jbXjiCpcoqKM2OQX.jpg",
  "https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-41": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/ynC6pUHyzB4iIxMPK21iBTS0jej.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-41": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/5HdbXdgSle4TIlapT08fiafocm6.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v3-41": [
  "سفری غیرمنتظره",
  "https://image.tmdb.org/t/p/original/bFlqTFbfIZdTMSoQ40VoGsr0eCZ.jpg",
  "https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v5-41": [
  "نبرد پنج سپاه",
  "https://image.tmdb.org/t/p/original/5I3vSfvOPYYzSUdb7zMsBRaZz2b.jpg",
  "https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v0-42": [
  "یاران حلقه",
  "https://image.tmdb.org/t/p/original/iGBgRgPwaU6cLW4wIJ6jSxuxVNi.jpg",
  "https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-42": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/c1zcZDruzyUSuh22h8U5EiYBwyQ.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v3-42": [
  "سفری غیرمنتظره",
  "https://image.tmdb.org/t/p/original/hxLw9dDiEekW5mKQBTZQblbNsi9.jpg",
  "https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v5-42": [
  "نبرد پنج سپاه",
  "https://image.tmdb.org/t/p/original/dlMRJyye7UNNXLaSKrKGXi7MeVV.jpg",
  "https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-42": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/zDHAnpuj8MDOiLksITpuIRxcSkE.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v0-43": [
  "یاران حلقه",
  "https://image.tmdb.org/t/p/original/jPh5HJVU5v3Frg3IcrA45UHCUPH.jpg",
  "https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-43": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/qDXf0ETrZGOXYrSpop9YDmt3G8y.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-43": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/eHvyNjogDkIRnezhPJKWAQ7WhAp.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v3-43": [
  "سفری غیرمنتظره",
  "https://image.tmdb.org/t/p/original/4tJCVr0qRSIS4OkHQiC0yxZ1m9a.jpg",
  "https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v5-43": [
  "نبرد پنج سپاه",
  "https://image.tmdb.org/t/p/original/oGroWRrhyPHPZjlHyM3YzDneExt.jpg",
  "https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-43": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/eZTUoh6TpcVH9JZuXExS2Kgg2so.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v0-44": [
  "یاران حلقه",
  "https://image.tmdb.org/t/p/original/atAgkg1ILczZQNDSHCTARPMTQOs.jpg",
  "https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-44": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/pxDvbvBQXFpFJgNYE9dddwN0Sv1.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-44": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/wVhE0H3v7Qu6PxKVXvSWa1q6z53.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v3-44": [
  "سفری غیرمنتظره",
  "https://image.tmdb.org/t/p/original/rUu5NNfd3RplhKquLGHaljfEb0j.jpg",
  "https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-44": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/pcFAp2uUO11KCPYyQw56RAhPiO3.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-45": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/5Cy555kYTfm8u8ekxpcu0LG9q2D.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v3-45": [
  "سفری غیرمنتظره",
  "https://image.tmdb.org/t/p/original/u76FOT3ZH0vpvrStwtZ0zJaOnL8.jpg",
  "https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-45": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/yn8NSuE0inwfGU2qJzpwVIykRpw.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-46": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/a9qFimPw02sRWTBIC1h07VDZ9Yb.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-46": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/48wR2zLOX40ThDcZMHCo6fqGuHu.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v3-46": [
  "سفری غیرمنتظره",
  "https://image.tmdb.org/t/p/original/a1k5sM8sjauR5cjpBDJMLds7unZ.jpg",
  "https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v0-47": [
  "یاران حلقه",
  "https://image.tmdb.org/t/p/original/ds6anTN706L6C6msjWpDRWMyVtr.jpg",
  "https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-47": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/v2bFghpotABlaxZ0yNZNvELD1nq.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-47": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/9bbnTIwr5VSIq25hjw3cAbgFgzw.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v0-48": [
  "یاران حلقه",
  "https://image.tmdb.org/t/p/original/zvIk3nsk3Nws8ajbS5fgLbPfsp0.jpg",
  "https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-48": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/nsjAjRouE96eur48e0g7cz1QD8g.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v3-48": [
  "سفری غیرمنتظره",
  "https://image.tmdb.org/t/p/original/klgrvLOPLk6Qv5mltPDjmKNYMq1.jpg",
  "https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-48": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/ypPQx4gp0kaPMOGOr14Hobkfa4n.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v3-49": [
  "سفری غیرمنتظره",
  "https://image.tmdb.org/t/p/original/yuk685suqg6akiuuiW6mIjqp3T0.jpg",
  "https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v5-49": [
  "نبرد پنج سپاه",
  "https://image.tmdb.org/t/p/original/qunGaaI9SgNZiRjMKiEbROAKKqz.jpg",
  "https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v0-50": [
  "یاران حلقه",
  "https://image.tmdb.org/t/p/original/9LnQj1nfk1XhIELAggrYrBjwlAr.jpg",
  "https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-50": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/dDarWlTrlN25zNoJCeDsnZSbwDe.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v0-51": [
  "یاران حلقه",
  "https://image.tmdb.org/t/p/original/dppODRGC09aDYUwTdORfJxEB3D7.jpg",
  "https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-51": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/8k2fHQ9SGWVpw8zj2a3R0TuITi4.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-51": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/3lv0kVbe1PP3u6LsEu6vN7PNBn7.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v3-51": [
  "سفری غیرمنتظره",
  "https://image.tmdb.org/t/p/original/qyopT367iU7yWXUjRA9khaoTasr.jpg",
  "https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v5-51": [
  "نبرد پنج سپاه",
  "https://image.tmdb.org/t/p/original/8xAF204P4Eav0HpF7OhwVcKQnMe.jpg",
  "https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-51": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/hsll1lcR6vVjS3dffwZnLmgSwdc.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v0-52": [
  "یاران حلقه",
  "https://image.tmdb.org/t/p/original/6PXi4rEno07osnQLaDDWzyDd8tw.jpg",
  "https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-52": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/7YLNnFSKSDnV0mWqQzMCWUfpsQj.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-52": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/xrmvMRUEaNa6JE8euo06DA0tM5h.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v3-52": [
  "سفری غیرمنتظره",
  "https://image.tmdb.org/t/p/original/4ejkLmJyCYqclsZnaPpm5ljK7Pm.jpg",
  "https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-52": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/snuwgDiCiscPsi4aBjKwOk5RVKK.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v0-53": [
  "یاران حلقه",
  "https://image.tmdb.org/t/p/original/9ee1ipEsGvz1mnqTqipiTRj6u55.jpg",
  "https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-53": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/9CuDvmCoLr0U3nFe6FsA8Xi6B1T.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-53": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/hf4TjMwFCn8GpxWYXhNyhRGyGQn.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v5-53": [
  "نبرد پنج سپاه",
  "https://image.tmdb.org/t/p/original/aUSjGIHGBJHSLbq58p8KSxGF5ND.jpg",
  "https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-53": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/cqaR7zJxfnEEK4TWUyX8lumWpSY.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v0-54": [
  "یاران حلقه",
  "https://image.tmdb.org/t/p/original/6dlq5LnJh7NOVYc2YJ2p3RX682W.jpg",
  "https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-54": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/e4wI3cLQMVzofSjOjSNkpFxVYzk.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-54": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/l5q8upE7rgo99gOFvRl2TOqNmrP.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v3-54": [
  "سفری غیرمنتظره",
  "https://image.tmdb.org/t/p/original/8IaGmnFfbKhZG6fdEShnaaKyfbs.jpg",
  "https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v5-54": [
  "نبرد پنج سپاه",
  "https://image.tmdb.org/t/p/original/rE4kgyG1HH4XYxjkgECIbR0hxnR.jpg",
  "https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-54": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/A6pEu2MktLgFfDOAfJ9RFITq06d.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v0-55": [
  "یاران حلقه",
  "https://image.tmdb.org/t/p/original/iFr0aA06vcepUFAjBZaFLKTXTqg.jpg",
  "https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-55": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/fb8OavtooAAVaAdLE1s9ZSlkS86.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-55": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/g9JfmHgUigdPJoGBt6rupT3WIXd.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-55": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/7DBaxKYSAZqUiZpBWNwGdRgwKRI.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v0-56": [
  "یاران حلقه",
  "https://image.tmdb.org/t/p/original/qVqyNYUJ8Bi61RFfNbhthmsNHn.jpg",
  "https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-56": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/6seEZ1Nyqzt0wDWzuWJAExAprqb.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v3-56": [
  "سفری غیرمنتظره",
  "https://image.tmdb.org/t/p/original/4Q5bloJN0bYukhIRPcHjoK2CMYC.jpg",
  "https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-56": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/wzlznWsnMrbwXmwU9GPuPSondiv.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-57": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/u3dlu0AQsWViCLPE6493Rf0rdsV.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-57": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/f8mt9BgMbMzEh6JcyvDnCt5vEuS.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v3-57": [
  "سفری غیرمنتظره",
  "https://image.tmdb.org/t/p/original/thosVDGByN5qOWuF5HOyGfyebCS.jpg",
  "https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-57": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/zcqav1tDTAa3kNiY0RtJXZT9OP2.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-58": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/11OGEVKCkMUgEOzrqj8BIKdADsk.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-58": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/tsjm3fAHA8w9EiHoU1sslA1YzqA.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v3-58": [
  "سفری غیرمنتظره",
  "https://image.tmdb.org/t/p/original/iCkWS1fAfzH4R1GbCWaYBROfo3x.jpg",
  "https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-58": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/kUelRpJ6HvpLwLWSwGnRVk1AyTi.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-59": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/cTJ4K9Tt0rZyHoBtWbfBBJqyryC.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-59": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/aupbODxQYREkfsY5APYQdOyQ55z.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-59": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/ly960ELo0FnhqXDlEvOjolP5N4I.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-60": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/dVff2BrVky73lkO5YzFdUffj00H.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-60": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/lgu5nHp4IkJkcxuuzAKHKQCACPT.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-60": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/2LXHrPM0MSNasiLrQqg6xwPWDoo.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v0-61": [
  "یاران حلقه",
  "https://image.tmdb.org/t/p/original/w7WFfdTDGmqatojc7BAfXV7ilUT.jpg",
  "https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-61": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/uunnx2ac7GnjvtbU0ZQJWfQFHlB.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-61": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/5NBFYYFtltG0m4SOz72o4ZRqF37.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-61": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/6L5HdG3SCDBF0snDaNbDEfFWIBf.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-62": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/lrTMlaa07aXvCwFf1nOZXALlcyO.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-62": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/pCcQ5Z7O5sJYfb2uoQ6dW3XdF19.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-62": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/cY2qwzh5AAlEpaCD1rkfduybCF0.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-63": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/3iOzCAIonQpDYKbYpBXAS1Lc67q.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-63": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/7e65aaqvRGce6VgHbhMwv0QY3jU.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v0-64": [
  "یاران حلقه",
  "https://image.tmdb.org/t/p/original/i8uh9Is4x98xIW1IynkrEMhk8EB.jpg",
  "https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-64": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/fqysRxqamK5DzLmm8R0cVm1VMvP.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-64": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/jupBodQlEyqT5FHSY8dF8ReADcC.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-65": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/dhFo5w9D8yyO0NE1LD0hwYpbRhm.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-65": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/wnsZFlTCrdx39YOjlttFvuFPxaC.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-66": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/TPcLrwHLita077ZRcABGt1dcsO.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v1-67": [
  "دو برج",
  "https://image.tmdb.org/t/p/original/tSPIRwDK5uV79codT4grRKLyXjk.jpg",
  "https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-67": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/i5lZqzPfuSGB53bXSsUaRbHnHXz.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-67": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/6unPw2uyL2IrChUeeFlgTtf8Tas.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v2-68": [
  "بازگشت پادشاه",
  "https://image.tmdb.org/t/p/original/pwP0rKV9NK15cBqXThVdIPToHNW.jpg",
  "https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ],
 "v6-69": [
  "حلقه‌های قدرت",
  "https://image.tmdb.org/t/p/original/wmjnCSSQxdaimKZJmQWKiSooDoz.jpg",
  "https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops",
  "تصویر معرفی اثر",
  "TMDB"
 ]
});
;const localApp=navigator.userAgent.includes('AtlasLocal/')
function readPref(key,fallback){try{return JSON.parse(localStorage.getItem('atlas.'+key))??fallback}catch{return fallback}}
function savePref(key,val){try{localStorage.setItem('atlas.'+key,JSON.stringify(val))}catch{}}
const saved=new Set(readPref('saved',[]))
let spoilers=readPref('protect',false),fontScale=readPref('size',1),reveal=false
function fontChange(){document.documentElement.style.setProperty('--scale',fontScale)}
fontChange()
Object.assign(aliases,{
 0:'آلاتاریل بانوی نور Galadhriel Artanis Alatariel',1:'ال‌روند نیم الف Peredhel',2:'گاندالف اولورین میتراندیر جادوگر خاکستری غریبه Mithrandir Olorin the Stranger Gandalf the White',
 3:'ساورون سائرون هالبرند آناتار تاریکی نکرومانسر مایرون Halbrand Annatar Mairon Necromancer',4:'ایزیلدور',6:'گیل گالاد',7:'کیردان سیردان کشتی ساز',8:'بلای دورین بالراگ Balrog Durin’s Bane',9:'بیلبو بگینز بگینس',10:'فرودو بگینز بگینس',11:'لگولاس سبزبرگ Greenleaf',12:'سارومن کورونیر Curunir',13:'گلوم گولوم اسمیگل اسمیگول Smeagol',16:'تورین سپربلوط ثورین',18:'اسماوگ اسموگ',21:'استرایدر گامزن اله‌سار السار استل تورونگیل Strider Elessar Estel Thorongil',22:'ستاره شامگاهی Evenstar Undomiel',24:'سموایز گمجی Samwise Sam',25:'Merry مریادوک',26:'Pippin پیپین پریگرین',33:'سلبورن کلِبورن',34:'سلبریمبور کلبریمبور',43:'ایاروین Iarwain',44:'موریا خزد دوم خازاددوم دوروودلف Dwarrowdelf',45:'سرزمین‌های جنوبی موردور موردُر',46:'ایملادریس ریوِندل Imladris',47:'لورین لوتلورین Lórien',48:'نومنور آکالابت آتالانته Westernesse',51:'شایر Shire',52:'کوه تنها Lonely Mountain',54:'جنگل بزرگ سبز Greenwood the Great',56:'کاله‌ناردون Calenardhon',57:'میناس آنور Minas Anor',59:'اورودروین Orodruin آتش',61:'میتلوند Mithlond لنگرگاه خاکستری',71:'حلقهٔ یکتا انگشتر',77:'اندوریل آندوریل نارسیل'})
for(const [en,a] of Object.entries({'Minas Morgul':'Minas Ithil میناس ایتیل','Ard-galen':'Anfauglith آنفاگلیث','Morgoth':'ملکور ملیکور Melkor','Lake-town':'Esgaroth اسگاروت','Weathertop':'Amon Sul آمون سول','Black Gate':'مورانون Morannon','Grey Mountains':'Ered Mithrin','Numenor':'نومه‌نور Westernesse Akallabeth آکالابت نومنور','Feanor':'فئانور فئانورو Feanaro','Beren':'ارخامیون Erchamion','Luthien':'تینوویل Tinuviel'}))aliases[idOf(en)]=a
const protect=()=>spoilers&&!reveal
function hidden(content){return protect()?'<details class="spoiler"><summary>نمایش جزئیات داستان</summary>'+content+'</details>':content}
const favIcon='M6 3h12v18l-6-4-6 4Z'
function saveButton(key){
 return '<button class="save" data-action="save" data-key="'+key+'" aria-label="'+(saved.has(key)?'حذف از نشان‌ها':'افزودن به نشان‌ها')+'" aria-pressed="'+saved.has(key)+'">'+ico('saved',19)+'</button>'
}
actions.save=b=>{
 let k=b.dataset.key
 if(saved.has(k)){saved.delete(k);if(k[0]==='i'){for(const f of desk43.folders)f.ids=f.ids.filter(n=>n!==+k.slice(1));write43()}}else saved.add(k)
 savePref('saved',[...saved])
 if(page==='saved'){bookmarks();return}
 for(let item of document.querySelectorAll('.save'))if(item.dataset.key===k)item.outerHTML=saveButton(k)
}
function bookmarks(){
 let list=[...saved].reverse().map(s=>{
  let key=s.slice(1)
  if(s[0]==='i'&&data[key])return card(+key)
  if(s[0]==='q'&&quotes[key])return quote(+key)
  if(s[0]==='p'&&photos[key])return review(key)
  return ''
 }).filter(Boolean)
 archiveList=[...saved].reverse().filter(s=>s[0]==='p'&&photos[s.slice(1)]).map(s=>s.slice(1))
 main.innerHTML='<h1>نشان‌های من</h1>'+deskView43()+'<p class="muted">پرونده‌ها، دیالوگ‌ها و عکس‌های ذخیره‌شده روی این دستگاه</p><div class="grid picks">'+(list.join('')||'<p class="empty">با دکمهٔ نشان روی کارت‌ها، آن‌ها را اینجا نگه دار. <a class="link" href="#people">دیدن شخصیت‌ها</a></p>')+'</div>'
 bindDesk43()
}
features.saved=['نشان‌ها','انتخاب‌های من',favIcon,bookmarks]
let installPrompt
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;if(typeof page!=='undefined'&&page==='settings'){settings();readerSettings()}})
function settings(){
 main.innerHTML=`<div class="center"><h1>تنظیمات خواندن</h1><section class="sheet">
 <div class="line"><label for="textScale">اندازهٔ متن</label><select id="textScale">${[.9,1,1.16,1.32].map((n,j)=>'<option '+(n===fontScale?'selected':'')+' value="'+n+'">'+['کوچک','عادی','بزرگ','خیلی بزرگ'][j]+'</option>').join('')}</select></div>
 <p>در خانه‌ای زیر تپه، هابیتی زندگی می‌کرد.</p>
 <label class="line">پنهان کردن جزئیات داستان<input type="checkbox" id="guard" ${spoilers?'checked':''}></label>
 <p class="muted">شرح پرونده‌ها و دیالوگ‌ها بسته می‌ماند. برای دیدن مسیرها، خاندان‌ها، مقایسه و خط زمانی باید نمایش داستان را تأیید کنی. نام‌ها و تصاویر بندانگشتی همچنان دیده می‌شوند.</p>
 <div class="line"><label for="shade">پوسته</label><select id="shade"><option value="light">روز</option><option value="dark">شب</option><option value="auto">هماهنگ با دستگاه</option></select></div></section>
 <section class="sheet"><h2>دسترسی آفلاین</h2><p id="status"></p>${installPrompt?'<button class="pill" id="install">نصب روی دستگاه</button>':''}</section>
 <a class="link" href="#road">روند ساخت اطلس و منابع ←</a></div>`
 $('textScale').onchange=e=>{fontScale=Number(e.target.value);savePref('size',fontScale);fontChange()}
 $('guard').onchange=e=>{spoilers=e.target.checked;savePref('protect',spoilers)}
 $('shade').value=readPref('auto',false)?'auto':document.documentElement.dataset.theme
 $('shade').onchange=e=>{let auto=e.target.value==='auto';savePref('auto',auto);setMode(auto?systemShade():e.target.value)}
 $('status').textContent=localApp?'همهٔ تصاویر، نقشه‌ها و متن‌ها داخل برنامه‌اند. منابع بیرونی در مرورگر باز می‌شوند.':location.protocol==='file:'?'نسخهٔ محلی از همین پوشه خوانده می‌شود. برای نصب وب‌اپ، پوشهٔ وب را روی HTTPS باز کن.':'ذخیرهٔ فایل‌های آفلاین در اولین بازدید انجام می‌شود. برای نصب از منوی مرورگر استفاده کن.'
 if($('install'))$('install').onclick=async()=>{await installPrompt.prompt();installPrompt=null;settings();readerSettings()}
}
features.settings=['تنظیمات','اندازهٔ متن و افشای داستان','M3 6h4m4 0h10M3 18h10m4 0h4M9 3v6m6 6v6M3 12h18',settings]
const milestones=[
 ['۲.۰.۰','نقطهٔ شروع','۴۴ شخصیت، ۱۹ مکان، ۱۱۸ تصویر و ۱۰ دیالوگ','home'],
 ['۲.۱.۰','گسترش اطلس','۳۲۲ شخصیت و ۱۶۰ مکان، از آمان تا موردور','people'],
 ['۲.۲.۰','مقایسه','انتخاب دو شخصیت و تطبیق نقش‌ها و بازیگران','compare'],
 ['۲.۳.۰','خاندان‌ها','۱۲ شجره‌نامه با شاخه‌های قابل انتخاب','tree'],
 ['۲.۴.۰','جغرافیا و زمان','۶ نقشه، ۶ سفر و خط زمانی پنج‌بخشی','atlas'],
 ['۲.۵.۰','دانشنامه','حلقه‌ها، سلاح‌ها، نبردها، فرمانروایی‌ها و موجودات','world'],
 ['۲.۶.۰','تصویر و گفت‌وگو','۶۰۰ تصویر و ۱۰۰ گزیدهٔ دوزبانه','archive'],
 ['۳.۰.۰','اطلس آفلاین','پوستهٔ روز و شب، تنظیم قلم، نشان‌ها، وب‌اپ و نسخهٔ اندروید','settings'],
 ['۳.۱.۰','بازبینی گالری','مرور ۶۰۰ تصویر و پیوند با سوژه‌ها','archive'],
 ['۳.۲.۰','تصویرگری و منابع','۱۶۹۷ تصویر و بندانگشتی‌های سبک برای مرور آفلاین','archive'],
 ['۳.۳.۰','نقشهٔ آردا','۱۲ نقشه با جست‌وجو و نام‌های فارسی و انگلیسی','atlas/6,-1'],
 ['۳.۴.۰','سفرها','۴۰ مسیر و ۲۶۴ ایستگاه، با امکان مقایسهٔ مسیرهای هم‌نقشه','atlas/0,0,0'],
 ['۳.۵.۰','پرونده‌های کتابی','۵۹۳ شخصیت و مقایسهٔ چهار نفر','people'],
 ['۳.۶.۰','خاندان‌ها','۳۰ تبارنامهٔ قابل بزرگ‌نمایی','tree'],
 ['۳.۷.۰','دانشنامه','۵۸ مدخل نبرد، محاصره و درگیری، تاریخ اشیا و زبان‌ها','world'],
 ['۳.۸.۰','تاریخ و داستان','خط زمانی قابل جست‌وجو و راهنمای هشت کتاب','books'],
 ['۳.۹.۰','کارایی و آفلاین','فهرست جست‌وجو، ذخیرهٔ مرحله‌ای تصاویر و پشتیبان شخصی','settings'],
 ['۴.۰.۰','انتشار وب و اندروید','صفحه‌های مستقل برای جست‌وجو و بستهٔ آفلاین','home']]
function historyPage(){
 main.innerHTML='<div class="center"><h1>نقشهٔ راه اطلس</h1><p class="muted">روند توسعه از بستهٔ ۲.۰.۰</p><div class="timeline">'+milestones.map(([v,t,d,k])=>'<article><b>'+v+'</b><h3><a href="#'+k+'">'+t+' ←</a></h3><p>'+d+'</p></article>').join('')+'</div><section class="sheet"><h2>منابع و حدود اطلس</h2><p>مبنای روایت کتابی، هابیت، ارباب حلقه‌ها و ضمیمه‌های آن، سیلماریلیون، قصه‌های ناتمام و بخش‌هایی از تاریخ سرزمین میانه است. عنوان‌های فصل‌ها برگردان فارسی اطلس‌اند. ارجاع‌ها محل پیگیری سرگذشت یا زمینهٔ تاریخی را نشان می‌دهند. تاریخ‌های بخش داستان‌ها به اقتباس‌ها مربوط‌اند. شجره‌نامه‌ها گزیده‌اند و نقشه‌ها به مقیاس جغرافیایی رسم نشده‌اند.</p><p>این پروژهٔ هواداری مستقل است. حقوق آثار و عکس‌ها متعلق به صاحبان آن‌هاست. منابع هر عکس یا دیالوگ در پروندهٔ آن آمده است.</p><div class="flow">'+ext('https://lotrproject.com/','نقشه‌ها و تبارنامه‌ها')+ext('https://tolkiengateway.net/wiki/Timeline/Second_Age','گاه‌شماری دوران دوم')+ext('https://www.framecaplib.com/lotrlib.htm','نمایهٔ تصاویر فیلم‌ها')+'</div></section></div>'
}
features.road=['دربارهٔ اطلس','مراحل و منابع اطلس','M6 4v16m6-16h8m-8 8h8m-8 8h8M4 4h4M4 12h4M4 20h4',historyPage]
const systemShade=()=>matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'
function setMode(n){theme(n);try{localStorage.atlasTheme=n}catch{}}
function boot(){
 $('menu').innerHTML=ico('menu')
 $('menu').onclick=()=>{$('menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))}
 $('nav').onclick=closeMenu
 $('saved').innerHTML=ico('saved')
 $('mode').onclick=()=>{savePref('auto',false);setMode(document.documentElement.dataset.theme==='dark'?'light':'dark')}
 if(readPref('auto',false))theme(systemShade())
 matchMedia('(prefers-color-scheme:dark)').addEventListener('change',()=>{if(readPref('auto',false))theme(systemShade())})
 window.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()})
 if(!localApp&&location.protocol!=='file:'&&'serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(()=>{if($('status'))$('status').textContent='ذخیرهٔ آفلاین انجام نشد. فضای دستگاه و اتصال را بررسی کن.'})
}
function closeMenu(){$('nav').classList.remove('open');$('menu').setAttribute('aria-expanded','false')}
function guardPage(){
 if(protect()&&['tree','compare','time','atlas','archive','saved','books','refs','actors','network','kinship'].includes(page)){
  main.innerHTML='<div class="center sheet"><h2>این بخش داستان را فاش می‌کند</h2><p>نمایش جزئیات فقط برای همین بخش فعال می‌شود.</p><button class="pill" data-action="unlock">نمایش این بخش</button></div>'
  return true
 }
 return false
}
let unlocked=''
actions.unlock=()=>{unlocked=page;route()}

;const topics={"v0-0": [1], "v0-1": [3], "v0-2": [3], "v0-6": [10], "v0-7": [10], "v0-9": [10], "v0-11": [71], "v0-17": ["Argonath"], "v0-21": [10], "v0-24": [10], "v0-25": [0, 10], "v0-28": [71], "v0-30": [2], "v0-31": [2], "v0-32": [10], "v0-35": [2], "v0-38": [11], "v0-39": [21], "v0-42": [10], "v0-43": [10, 24, 25, 26], "v0-44": [2, 10], "v0-47": [0], "v0-48": [71], "v0-50": [71], "v0-52": [2, 10], "v0-53": [2], "v0-54": [2, 51], "v0-56": [10, 24, 25, 26], "v0-61": [2], "v0-64": [46], "v1-0": [21], "v1-1": [10, 21], "v1-3": [24], "v1-5": ["Bag End"], "v1-6": [24, 10], "v1-10": [24, 10], "v1-12": [11], "v1-13": [2, 21], "v1-16": [24, 10, 13], "v1-18": [21, 22], "v1-19": [21], "v1-20": [10, 24], "v1-21": [21], "v1-22": [11], "v1-23": [11], "v1-25": [29], "v1-27": ["Helm's Deep"], "v1-30": [21], "v1-31": [2, 21], "v1-33": [21], "v1-34": [21], "v1-36": [10], "v1-40": [59], "v1-41": [22], "v1-44": [2], "v1-45": [2], "v1-48": [3], "v1-52": [10], "v1-53": [3], "v1-54": [21], "v1-55": [10], "v1-59": [10, 24], "v1-60": [10, 24], "v1-61": [81], "v2-0": ["Barad-dur"], "v2-2": [10], "v2-3": [57], "v2-4": [57], "v2-5": [21, 22], "v2-7": [21], "v2-10": [24], "v2-13": [21], "v2-14": [24], "v2-15": [21], "v2-16": [21], "v2-19": [59], "v2-21": [2], "v2-22": ["Paths of the Dead"], "v2-23": [2], "v2-24": [10], "v2-25": [59], "v2-26": [21], "v2-27": [21], "v2-30": [2], "v2-31": [2], "v2-32": [10], "v2-33": [24], "v2-35": [2], "v2-37": [21], "v2-38": [13], "v2-39": [2], "v2-40": [2], "v2-42": [2, 23], "v2-43": [10, 24, 25, 26], "v2-46": [21], "v2-51": [30], "v2-53": [59], "v2-54": ["Paths of the Dead"], "v2-55": ["Argonath"], "v2-56": [10, 24], "v2-57": ["Bag End"], "v2-58": [57], "v2-59": [10, 24, 25, 26], "v2-61": [32], "v2-62": [10], "v2-63": [2], "v2-67": [3], "v2-68": [23], "v3-0": [51], "v3-2": [9], "v3-3": [9, "Bag End"], "v3-4": [16], "v3-7": [2, 51], "v3-8": [9, 78], "v3-12": [9], "v3-13": [2], "v3-14": [2, 9], "v3-18": [9], "v3-19": [2], "v3-25": [9], "v3-26": [2], "v3-27": [9], "v3-29": [16], "v3-30": ["Bag End"], "v3-31": [16], "v3-33": [13], "v3-36": [9], "v3-42": ["Bag End"], "v3-48": [9], "v3-49": [16], "v3-51": [9], "v3-52": [16], "v3-54": [16], "v3-57": [9], "v3-58": [9], "v4-0": [16], "v4-1": [18], "v4-3": [2], "v4-4": [9], "v4-7": [16], "v4-8": ["Azog"], "v4-9": [18], "v4-10": [18], "v4-11": [2], "v4-12": [18], "v4-13": [9, 16], "v4-15": [2], "v4-16": [19], "v4-17": [18], "v4-18": [16], "v4-19": [16], "v4-22": [2], "v4-23": [9], "v4-25": ["Lake-town"], "v4-29": [16], "v4-30": [9], "v4-31": [9], "v4-33": [16], "v4-34": [18], "v4-35": [18], "v5-0": [16], "v5-2": [9], "v5-5": [2, 9], "v5-6": [2], "v5-9": [17], "v5-10": [18], "v5-11": [11], "v5-12": [96, 11], "v5-14": [19], "v5-17": [18], "v5-20": [11, 96], "v5-21": [18], "v5-23": [19], "v5-24": [9], "v5-25": [9], "v5-28": [16], "v5-30": [16], "v5-33": [17], "v5-34": [2, 9], "v5-35": [71], "v5-43": ["Lake-town"], "v5-49": [96], "v5-51": [9], "v5-53": [9], "v6-0": [0, 1], "v6-2": [3, 34], "v6-3": [71], "v6-4": [48], "v6-6": [0], "v6-8": [48], "v6-9": [0], "v6-14": [3], "v6-16": [40], "v6-18": [41], "v6-23": [0], "v6-28": [3], "v6-29": [3], "v6-31": [0], "v6-33": [7, 6, 0], "v6-37": [41], "v6-39": [0], "v6-43": [0], "v6-45": [0], "v6-48": [8], "v6-53": [0], "v6-54": [0, 7], "v6-56": [4], "v6-57": [4], "v6-61": [36], "v6-66": [0], "v6-67": [43], "v6-69": [0], "v7-2": [59], "v7-3": [6, "Elrond"], "v7-6": [51], "v7-7": [10, 2], "v7-8": [51], "v7-9": [51], "v7-11": [51], "v7-12": [25, 26], "v7-13": [9], "v7-14": [71], "v7-15": [58], "v7-17": [2], "v7-18": [71], "v7-19": [10], "v7-22": [51], "v7-24": [12], "v7-25": [3], "v7-26": [10], "v7-27": [10, 24, 25, 26], "v7-29": [10], "v7-30": [10, 24], "v7-32": [12, 81], "v7-33": ["Weathertop"], "v7-34": ["Weathertop"], "v7-36": ["Bruinen"], "v7-37": [22], "v7-38": [46], "v7-39": [2], "v7-40": [46], "v7-41": [71], "v7-42": [46], "v7-43": ["Caradhras"], "v7-44": ["Caradhras"], "v7-45": ["Doors of Durin"], "v7-47": [69], "v7-48": [44], "v7-49": [44], "v7-50": [8], "v7-51": [2], "v7-52": [47], "v7-53": [33], "v7-55": [47], "v7-56": [47], "v7-57": [0, 10], "v7-58": ["Argonath"], "v7-59": [10], "v7-60": [21], "v7-62": [24], "v7-63": [21, 11, 23], "v7-64": [10, 24], "v8-0": ["Misty Mountains"], "v8-4": [10], "v8-5": [81], "v8-6": [56], "v8-7": [21, 22], "v8-8": [29], "v8-9": [29], "v8-10": [69], "v8-11": [56], "v8-12": [56], "v8-13": [13], "v8-14": [25, 26], "v8-15": [10], "v8-16": [56], "v8-17": [11], "v8-18": [31], "v8-19": [21], "v8-20": [56], "v8-21": [13], "v8-22": [13], "v8-23": [2], "v8-24": [2], "v8-25": [56], "v8-27": [59], "v8-28": [21, 2], "v8-29": [10, 24], "v8-30": ["Fangorn"], "v8-31": [2, 21], "v8-33": [21], "v8-34": [12], "v8-35": [12], "v8-36": [13], "v8-37": [70], "v8-38": [13], "v8-39": [2], "v8-41": [56], "v8-42": [21, 11, 23], "v8-43": ["Edoras"], "v8-44": [21, 22], "v8-45": [30], "v8-46": ["Edoras"], "v8-48": [21], "v8-50": [13], "v8-51": [21], "v8-52": [29], "v8-54": [21], "v8-55": [69], "v8-56": [21], "v8-57": [10], "v8-58": ["Orthanc"], "v8-60": [2], "v8-62": [10], "v8-63": [13], "v8-64": [59], "v9-3": [71], "v9-4": ["Edoras"], "v9-5": [2, 26], "v9-6": [56], "v9-7": [23], "v9-8": [2], "v9-9": [13], "v9-10": [13], "v9-12": [22], "v9-15": [57], "v9-16": [57], "v9-17": [57], "v9-18": [57], "v9-19": [26], "v9-20": ["Minas Morgul"], "v9-24": [57], "v9-26": [21], "v9-27": [57], "v9-29": [21], "v9-31": [21], "v9-32": ["Paths of the Dead"], "v9-33": [10], "v9-34": [10, 82], "v9-35": [0], "v9-38": [30], "v9-40": [2], "v9-42": [10], "v9-43": [13], "v9-44": ["Pelennor Fields"], "v9-45": [21], "v9-48": [30], "v9-49": [59], "v9-50": [2], "v9-51": [10], "v9-53": [13], "v9-54": [71], "v9-55": [10], "v9-56": [59], "v9-57": [10, 24], "v9-58": [57], "v9-59": [57], "v9-60": [51], "v9-61": [61], "v9-62": [10], "v9-63": [61], "v9-64": [51]};

;const photoIndex={},catalogInfo={},profileImages={},artist={},verified={}
function reindex(){
 for(const i of Object.keys(photoIndex))delete photoIndex[i]
 for(let k of Object.keys(photos)){
  const old=Number.parseInt(k),subjects=topics[k]||(!isNaN(old)?[old]:[])
  const ids=subjects.map(n=>typeof n==='number'?n:data.findIndex(d=>d[2]===n)).filter(i=>i>=0)
  catalogInfo[k]=ids
  for(let i of ids)(photoIndex[i]??=[]).push(k)
 }
}
function picTitle(k){
 let head=catalogInfo[k]?.map(i=>data[i][1]).join('، ')
 return head|| (k==='hunt'?'شکار گالوم':photos[k][0])
}
function linksFor(k){
 const j=galleryWork(k),ls=(catalogInfo[k]||[]).map(linkId)
 if(j>=0)ls.push('<a class="chip" href="#stories/'+j+'">'+titleOf(j)+'</a>')
 else if(!ls.length)ls.push('<a class="chip" href="#archive/'+encodeURIComponent(photos[k][0])+'">عکس‌های این اثر</a>')
 return '<div class="flow subjects">'+ls.join('')+'</div>'
}
function kind(k){
 return verified[k]|| (k.startsWith('v')?(topics[k]?'تطبیق بصری با اثر':'نمای عمومی اثر'):'پروندهٔ نسخهٔ پیشین')
}
function panelPhotos(i){
 const all=(photoIndex[i]||[]).filter(k=>!isFace(k)&&!isView(k))
 if(!all.length)return ''
 return '<section class="related"><div class="line"><h2>تصاویر مرتبط</h2><small>'+num(all.length)+' تصویر</small></div><div class="strip">'+all.map(k=>'<button onclick="openPic(\''+k+'\','+i+')">'+img(k)+'<small>'+esc(k.startsWith('v')?photos[k][0]:photos[k][3])+'</small></button>').join('')+'</div></section>'
}
function provenance(k){
 const r=collection[k];if(!r)return ''
 return '<div class="credit"><small dir="auto">'+esc(artist[k])+'</small><br><bdi dir="ltr">'+r[7]+' × '+r[8]+' px</bdi> · '+ext(r[1],'تصویر در مبدأ')+'</div>'
}
function seal(i){
 const [type,name,en,work]=data[i]
 return '<div class="entry seal">'+ico(type==='مکان'?'places':type==='شخصیت'?'people':'world',30)+'<small>'+work+'</small><bdi>'+en.slice(0,1)+'</bdi></div>'
}

;const collection={"za100_0":["اولمو","https://www.ardapedia.org/w/images/2/2a/Ted_Nasmith_%E2%80%93_Ulmo_Appears_before_Tuor.jpg","https://www.ardapedia.org/wiki/Datei:Ted_Nasmith_%E2%80%93_Ulmo_Appears_before_Tuor.jpg","تصویر مرتبط","Ardapedia",[100],"Ted Nasmith Ulmo Appears before Tuor , 1998",637,960,""],"za100_1":["اولمو","https://www.ardapedia.org/w/images/3/37/Anke_Ei%C3%9Fmann_%E2%80%93_The_Lord_of_the_Waters.jpg","https://www.ardapedia.org/wiki/Datei:Anke_Ei%C3%9Fmann_%E2%80%93_The_Lord_of_the_Waters.jpg","تصویر مرتبط","Ardapedia",[100],"Anke Eißmann The Lord of the Waters , 2003",850,476,""],"za102_0":["یاوانا","https://www.ardapedia.org/w/images/7/71/Anna_J%C3%A4ger-Hauer_%E2%80%93_Yavanna_%E2%80%93_Die_W%C3%A4chterin_der_Pflanzen_und_B%C3%A4ume.jpg","https://www.ardapedia.org/wiki/Datei:Anna_J%C3%A4ger-Hauer_%E2%80%93_Yavanna_%E2%80%93_Die_W%C3%A4chterin_der_Pflanzen_und_B%C3%A4ume.jpg","تصویر مرتبط","Ardapedia",[102],"Anna Jäger-Hauer , Yavanna – Die Wächterin der Pflanzen und Bäume , 2023",1024,1280,""],"za108_0":["تولکاس","https://www.ardapedia.org/w/images/0/08/Mia_Steingr%C3%A4ber_%E2%80%93_Orome_und_Tulkas.jpg","https://www.ardapedia.org/wiki/Datei:Mia_Steingr%C3%A4ber_%E2%80%93_Orome_und_Tulkas.jpg","تصویر مرتبط","Ardapedia",[108],"Mia Steingräber , Orome und Tulkas",1080,650,""],"za110_1":["اورومه","https://www.ardapedia.org/w/images/a/a3/Anke_Ei%C3%9Fmann_%E2%80%93_Orom%C3%AB_espies_the_first_Elves.jpg","https://www.ardapedia.org/wiki/Datei:Anke_Ei%C3%9Fmann_%E2%80%93_Orom%C3%AB_espies_the_first_Elves.jpg","تصویر مرتبط","Ardapedia",[110],"Anke Eißmann , Oromë espies the first Elves , 2005",850,470,""],"za112_0":["مورگوت","https://www.ardapedia.org/w/images/5/5e/Morgoth_unfinished_by_benef-d8cpx8u_%281%29.jpg","https://www.ardapedia.org/wiki/Datei:Morgoth_unfinished_by_benef-d8cpx8u_(1).jpg","تصویر مرتبط","Ardapedia",[112],"Der Tyrann Morgoth mit den Silmaril",846,1280,""],"za112_1":["مورگوت","https://www.ardapedia.org/w/images/8/8b/Morgoth_and_fingolfin_2_by_mentosik8.jpg","https://www.ardapedia.org/wiki/Datei:Morgoth_and_fingolfin_2_by_mentosik8.jpg","تصویر مرتبط","Ardapedia",[112],"Das Duell zwischen Morgoth und Fingolfin",600,1095,""],"za113_0":["فئانور","https://www.ardapedia.org/w/images/9/9f/Venlian_%E2%80%93_Word_of_Feanor.jpg","https://www.ardapedia.org/wiki/Datei:Venlian_%E2%80%93_Word_of_Feanor.jpg","تصویر مرتبط","Ardapedia",[113],"Venlian, Word of Feanor , 2014",592,800,""],"za113_1":["فئانور","https://www.ardapedia.org/w/images/3/30/Jenny_Dolfen_%E2%80%93_%27Get_thee_gone%2C_and_take_thy_due_place%21%27.jpg","https://www.ardapedia.org/wiki/Datei:Jenny_Dolfen_%E2%80%93_%27Get_thee_gone,_and_take_thy_due_place!%27.jpg","تصویر مرتبط","Ardapedia",[113],"Jenny Dolfen Get thee gone, and take thy due place!",1080,729,""],"za114_0":["فینگولفین","https://www.ardapedia.org/w/images/1/12/Fingolfins_Ritt.jpg","https://www.ardapedia.org/wiki/Datei:Fingolfins_Ritt.jpg","تصویر مرتبط","Ardapedia",[114],"Fingolfin",503,627,""],"za114_1":["فینگولفین","https://www.ardapedia.org/w/images/9/96/Feanor_und_Fingolfin.jpg","https://www.ardapedia.org/wiki/Datei:Feanor_und_Fingolfin.jpg","تصویر مرتبط","Ardapedia",[114],"Feanor und Fingolfin",568,728,""],"za115_0":["فینرود","https://www.ardapedia.org/w/images/9/97/Anke_Ei%C3%9Fmann_%E2%80%93_Finrod_listens_to_the_counsel_of_Ulmo.jpg","https://www.ardapedia.org/wiki/Datei:Anke_Ei%C3%9Fmann_%E2%80%93_Finrod_listens_to_the_counsel_of_Ulmo.jpg","تصویر مرتبط","Ardapedia",[115],"Anke Eißmann , Finrod listens to the counsel of Ulmo , 1999",852,497,""],"za117_0":["لوتین","https://www.ardapedia.org/w/images/a/ae/Anke_Ei%C3%9Fmann_%E2%80%93_L%C3%BAthien_prepares_her_escape_from_H%C3%ADrilorn.jpg","https://www.ardapedia.org/wiki/Datei:Anke_Ei%C3%9Fmann_%E2%80%93_L%C3%BAthien_prepares_her_escape_from_H%C3%ADrilorn.jpg","تصویر مرتبط","Ardapedia",[117],"Anke Eißmann , Lúthien prepares her escape from Hírilorn , 2000",857,486,""],"za121_0":["ملیان","https://www.ardapedia.org/w/images/f/fa/Melian_umgeben_von_Nachtigallen.jpeg","https://www.ardapedia.org/wiki/Datei:Melian_umgeben_von_Nachtigallen.jpeg","تصویر مرتبط","Ardapedia",[121],"Melian umgeben von Nachtigallen, Bild: Johanna Bräunig",905,1280,""],"za122_0":["گوندولین","https://www.ardapedia.org/w/images/4/49/Mia_Steingr%C3%A4ber_%E2%80%93_Gondolin.jpg","https://www.ardapedia.org/wiki/Datei:Mia_Steingr%C3%A4ber_%E2%80%93_Gondolin.jpg","تصویر مرتبط","Ardapedia",[122],"Mia Steingräber , Gondolin",1080,572,""],"za122_1":["گوندولین","https://www.ardapedia.org/w/images/e/e0/Ted_Nasmith_%E2%80%93_%E2%80%9CHe_Beheld_a_Vision_of_Gondolin_Amid_the_Snow%E2%80%9D.jpg","https://www.ardapedia.org/wiki/Datei:Ted_Nasmith_%E2%80%93_%E2%80%9CHe_Beheld_a_Vision_of_Gondolin_Amid_the_Snow%E2%80%9D.jpg","تصویر مرتبط","Ardapedia",[122],"Ted Nasmith , “He Beheld a Vision of Gondolin Amid the Snow” , 2020",1080,726,""],"za122_2":["گوندولین","https://www.ardapedia.org/w/images/a/a8/Ray_Minn_%E2%80%93_Gondolin.png","https://www.ardapedia.org/wiki/Datei:Ray_Minn_%E2%80%93_Gondolin.png","تصویر مرتبط","Ardapedia",[122],"Ray Minn, Gondolin",1080,752,""],"za122_3":["گوندولین","https://www.ardapedia.org/w/images/7/7f/Gondolin_Elbenstadt.jpg","https://www.ardapedia.org/wiki/Datei:Gondolin_Elbenstadt.jpg","تصویر مرتبط","Ardapedia",[122],"Evelyn Preikschat, Gondolin",722,531,""],"za123_0":["دوریات","https://www.ardapedia.org/w/images/b/b1/Anna_J%C3%A4ger-Hauer_%E2%80%93_Welcome_to_the_Kingdom_of_Doriath.jpg","https://www.ardapedia.org/wiki/Datei:Anna_J%C3%A4ger-Hauer_%E2%80%93_Welcome_to_the_Kingdom_of_Doriath.jpg","تصویر مرتبط","Ardapedia",[123],"Anna Jäger-Hauer , Welcome to the Kingdom of Doriath , 2020",1080,653,""],"za123_1":["دوریات","https://www.ardapedia.org/w/images/a/a1/The_Kingdom_Of_Doriath_Mira_Sommer.JPG","https://www.ardapedia.org/wiki/Datei:The_Kingdom_Of_Doriath_Mira_Sommer.JPG","تصویر مرتبط","Ardapedia",[123],"Mira Sommer, Doriath",898,1280,""],"za124_0":["آنگباند","https://www.ardapedia.org/w/images/0/03/Angband_by_samice-d5ukyt0.jpg","https://www.ardapedia.org/wiki/Datei:Angband_by_samice-d5ukyt0.jpg","تصویر مرتبط","Ardapedia",[124],"Zugang zu Angband",1024,683,""],"za126_0":["فینوه","https://www.ardapedia.org/w/images/1/15/Hochk%C3%B6nig_Finwe_%28Noldor%29.jpg","https://www.ardapedia.org/wiki/Datei:Hochk%C3%B6nig_Finwe_(Noldor).jpg","تصویر مرتبط","Ardapedia",[126],"Hochkönig Finwe",619,877,""],"za132_0":["مایدروس","https://www.ardapedia.org/w/images/9/96/Jenny_Dolfen_%E2%80%93_Maedhros.jpg","https://www.ardapedia.org/wiki/Datei:Jenny_Dolfen_%E2%80%93_Maedhros.jpg","تصویر مرتبط","Ardapedia",[132],"Jenny Dolfen , Maedhros",500,808,""],"za132_1":["مایدروس","https://www.ardapedia.org/w/images/7/70/Jenny_Dolfen_%E2%80%93_Black_despair.jpg","https://www.ardapedia.org/wiki/Datei:Jenny_Dolfen_%E2%80%93_Black_despair.jpg","تصویر مرتبط","Ardapedia",[132],"Jenny Dolfen, Black despair",1080,778,""],"za132_2":["مایدروس","https://www.ardapedia.org/w/images/2/21/Jenny_Dolfen_%E2%80%93_It_ends_in_flame.jpg","https://www.ardapedia.org/wiki/Datei:Jenny_Dolfen_%E2%80%93_It_ends_in_flame.jpg","تصویر مرتبط","Ardapedia",[132],"Jenny Dolfen, It ends in flame",1080,774,""],"za141_0":["تورگون","https://www.ardapedia.org/w/images/b/b6/Turgon_Gondolin_.jpg","https://www.ardapedia.org/wiki/Datei:Turgon_Gondolin_.jpg","تصویر مرتبط","Ardapedia",[141],"Turgon",737,1024,""],"za141_1":["تورگون","https://www.ardapedia.org/w/images/9/9c/Der_Fall_Turgons_Turm.jpg","https://www.ardapedia.org/wiki/Datei:Der_Fall_Turgons_Turm.jpg","تصویر مرتبط","Ardapedia",[141],"Turgon beim Fall Gondolins",455,638,""],"za142_0":["آرِدل","https://www.ardapedia.org/w/images/c/c6/Anke_Ei%C3%9Fmann_%E2%80%93_Aredhel.jpg","https://www.ardapedia.org/wiki/Datei:Anke_Ei%C3%9Fmann_%E2%80%93_Aredhel.jpg","تصویر مرتبط","Ardapedia",[142],"Anke Eißmann , Aredhel , 2005",848,473,""],"za145_0":["ایدریل","https://www.ardapedia.org/w/images/1/1b/Heirat_von_Tuor_und_Idril.jpg","https://www.ardapedia.org/wiki/Datei:Heirat_von_Tuor_und_Idril.jpg","تصویر مرتبط","Ardapedia",[145],"Idril bei ihrer Hochzeit mit Tuor",618,716,""],"za151_0":["تینگول","https://www.ardapedia.org/w/images/c/c7/Thingol_und_Boldog.jpg","https://www.ardapedia.org/wiki/Datei:Thingol_und_Boldog.jpg","تصویر مرتبط","Ardapedia",[151],"Tom Loback, Thingol kämpft gegen Boldog",324,656,""],"za171_0":["وورونوه","https://www.ardapedia.org/w/images/c/cb/Ulmo_rettet_Voronwe.jpg","https://www.ardapedia.org/wiki/Datei:Ulmo_rettet_Voronwe.jpg","تصویر مرتبط","Ardapedia",[171],"Voronwe wird von Ulmo gerettet",511,711,""],"za184_0":["هور","https://www.ardapedia.org/w/images/8/87/Mia_Steingr%C3%A4ber_%E2%80%93_Huor.jpg","https://www.ardapedia.org/wiki/Datei:Mia_Steingr%C3%A4ber_%E2%80%93_Huor.jpg","تصویر مرتبط","Ardapedia",[184],"Mia Steingräber , Huor , 2018",578,825,""],"za185_0":["تور","https://www.ardapedia.org/w/images/1/1b/Ted_Nasmith_%E2%80%93_Tuor_at_Vinyamar.jpg","https://www.ardapedia.org/wiki/Datei:Ted_Nasmith_%E2%80%93_Tuor_at_Vinyamar.jpg","تصویر مرتبط","Ardapedia",[185],"Ted Nasmith , Tuor at Vinyamar , 1992",727,960,""],"za207_0":["تار منلدور","https://www.ardapedia.org/w/images/2/2d/Mat%C4%9Bj_%C4%8Cadil_%E2%80%93_A_Royal_Wedding_in_Numenor.jpg","https://www.ardapedia.org/wiki/Datei:Mat%C4%9Bj_%C4%8Cadil_%E2%80%93_A_Royal_Wedding_in_Numenor.jpg","تصویر مرتبط","Ardapedia",[207],"Matěj Čadil , A Royal Wedding in Numenor , 2015",1055,757,""],"za208_0":["آلداریون","https://www.ardapedia.org/w/images/3/33/Miriam_Ellis_%E2%80%93_Aldarion_and_Erendis.jpg","https://www.ardapedia.org/wiki/Datei:Miriam_Ellis_%E2%80%93_Aldarion_and_Erendis.jpg","تصویر مرتبط","Ardapedia",[208],"Miriam Ellis , Aldarion and Erendis , 2026",1000,825,""],"za233_0":["دورین یکم","https://www.ardapedia.org/w/images/c/c8/Durin.jpg","https://www.ardapedia.org/wiki/Datei:Durin.jpg","تصویر مرتبط","Ardapedia",[233],"Durin der Unsterbliche, Bild: Jonas Ulrich",440,580,""],"za269_0":["اوری","https://www.ardapedia.org/w/images/0/0d/Mat%C4%9Bj_%C4%8Cadil_%E2%80%93_Book_of_Mazarbul.jpg","https://www.ardapedia.org/wiki/Datei:Mat%C4%9Bj_%C4%8Cadil_%E2%80%93_Book_of_Mazarbul.jpg","تصویر مرتبط","Ardapedia",[269],"Matěj Čadil , Book of Mazarbul , 2024",1017,786,""],"za273_0":["بئورن","https://www.ardapedia.org/w/images/a/a2/Beorn_by_jmkilpatrick-d6r2enj.jpg","https://www.ardapedia.org/wiki/Datei:Beorn_by_jmkilpatrick-d6r2enj.jpg","تصویر مرتبط","Ardapedia",[273],"Beorn in der Schlacht der Fünf Heere",805,1000,""],"za285_0":["برت","https://www.ardapedia.org/w/images/1/10/Ted_Nasmith_%E2%80%93_Trolls_%28colour_sketch%29.jpg","https://www.ardapedia.org/wiki/Datei:Ted_Nasmith_%E2%80%93_Trolls_(colour_sketch).jpg","تصویر مرتبط","Ardapedia",[285],"Tom, Bert und Bill am Lagerfeuer. Bild: Ted Nasmith",1080,955,""],"za322_0":["ائورل","https://www.ardapedia.org/w/images/3/3e/Anke_Ei%C3%9Fmann_%E2%80%93_The_oath_of_Cirion_and_Eorl.jpg","https://www.ardapedia.org/wiki/Datei:Anke_Ei%C3%9Fmann_%E2%80%93_The_oath_of_Cirion_and_Eorl.jpg","تصویر مرتبط","Ardapedia",[322],"Anke Eißmann , The oath of Cirion and Eorl , 1999",840,470,""],"za351_0":["لوتیریل","https://www.ardapedia.org/w/images/1/12/Loth%C3%ADriel.jpg","https://www.ardapedia.org/wiki/Datei:Loth%C3%ADriel.jpg","تصویر مرتبط","Ardapedia",[351],"Lothíriel, Imrahils Tochter",635,1015,""],"za363_0":["ایمراهیل","https://www.ardapedia.org/w/images/3/3f/Ted_Nasmith_%E2%80%93_Dol_Amroth.jpg","https://www.ardapedia.org/wiki/Datei:Ted_Nasmith_%E2%80%93_Dol_Amroth.jpg","تصویر مرتبط","Ardapedia",[363],"Ted Nasmith , Dol Amroth , 2017",1080,735,""],"za369_0":["هالباراد","https://www.ardapedia.org/w/images/0/0f/Anke_Ei%C3%9Fmann_%E2%80%93_Halbarad.jpg","https://www.ardapedia.org/wiki/Datei:Anke_Ei%C3%9Fmann_%E2%80%93_Halbarad.jpg","تصویر مرتبط","Ardapedia",[369],"Anke Eißmann , Halbarad , 2001",347,402,""],"za370_0":["مالبت","https://www.ardapedia.org/w/images/f/fa/Malbeth.jpg","https://www.ardapedia.org/wiki/Datei:Malbeth.jpg","تصویر مرتبط","Ardapedia",[370],"Malbeth.jpg",722,842,""],"za373_0":["کیریون کارگزار","https://www.ardapedia.org/w/images/1/10/Mat%C4%9Bj_%C4%8Cadil_%E2%80%93_Seal_Of_The_Stewards.jpg","https://www.ardapedia.org/wiki/Datei:Mat%C4%9Bj_%C4%8Cadil_%E2%80%93_Seal_Of_The_Stewards.jpg","تصویر مرتبط","Ardapedia",[373],"Matěj Čadil , Seal Of The Stewards , 2022",800,899,""],"za380_0":["آمان","https://www.ardapedia.org/w/images/5/5b/Aman.jpg","https://www.ardapedia.org/wiki/Datei:Aman.jpg","تصویر مرتبط","Ardapedia",[380],"Karte von Aman",850,1138,""],"za381_0":["تانیکوئتیل","https://www.ardapedia.org/w/images/a/aa/Ted_Nasmith_%E2%80%93_The_First_Dawn_of_the_Sun.jpg","https://www.ardapedia.org/wiki/Datei:Ted_Nasmith_%E2%80%93_The_First_Dawn_of_the_Sun.jpg","تصویر مرتبط","Ardapedia",[381],"The First Dawn of the Sun von Ted Nasmith",634,960,""],"za389_0":["الدَمار","https://www.ardapedia.org/w/images/1/1b/Stefan_Bleyl_%E2%80%93_Between_the_Lights_II.jpg","https://www.ardapedia.org/wiki/Datei:Stefan_Bleyl_%E2%80%93_Between_the_Lights_II.jpg","تصویر مرتبط","Ardapedia",[389],"Stefan Bleyl II. Teil des Triptychons Between the Lights",1080,900,""],"za391_0":["هلکاراکسه","https://www.ardapedia.org/w/images/5/53/Anke_Ei%C3%9Fmann_%E2%80%93_Helcarax%C3%AB.webp","https://www.ardapedia.org/wiki/Datei:Anke_Ei%C3%9Fmann_%E2%80%93_Helcarax%C3%AB.webp","تصویر مرتبط","Ardapedia",[391],"Anke Eißmann , Helcaraxë , 2026",708,1024,""],"za393_0":["نارگوتروند","https://www.ardapedia.org/w/images/2/23/Dragons_fortress_fire_fantasy_art_silmarillion_jrr_tolkien_nargothrond_wallpaperswa.com_84.jpg","https://www.ardapedia.org/wiki/Datei:Dragons_fortress_fire_fantasy_art_silmarillion_jrr_tolkien_nargothrond_wallpaperswa.com_84.jpg","تصویر مرتبط","Ardapedia",[393],"Morgoths Truppen erobern die Stadt",600,345,""],"za402_0":["تول گالن","https://www.ardapedia.org/w/images/2/23/Ted_Nasmith_%E2%80%93_L%C3%BAthien_at_Tol_Galen.jpg","https://www.ardapedia.org/wiki/Datei:Ted_Nasmith_%E2%80%93_L%C3%BAthien_at_Tol_Galen.jpg","تصویر مرتبط","Ardapedia",[402],"Lúthien in Tol Galen (Bild: Ted Nasmith )",1080,700,""],"za403_0":["تول سیریون","https://www.ardapedia.org/w/images/0/0c/Sturm_auf_Tol_Sirion.jpg","https://www.ardapedia.org/wiki/Datei:Sturm_auf_Tol_Sirion.jpg","تصویر مرتبط","Ardapedia",[403],"Die Insel Tol Sirion bei ihrer Eroberung durch Sauron.",512,681,""],"za404_0":["تانگورودریم","https://www.ardapedia.org/w/images/6/63/Thangorodrim_by_jonathanguzi-d86wcog.jpg","https://www.ardapedia.org/wiki/Datei:Thangorodrim_by_jonathanguzi-d86wcog.jpg","تصویر مرتبط","Ardapedia",[404],"Morgoths Truppen sammeln sich beim Thangorodrim",1080,515,""],"za405_0":["آردگالن","https://www.ardapedia.org/w/images/b/b4/Mat%C4%9Bj_%C4%8Cadil_%E2%80%93_Anfauglith.jpg","https://www.ardapedia.org/wiki/Datei:Mat%C4%9Bj_%C4%8Cadil_%E2%80%93_Anfauglith.jpg","تصویر مرتبط","Ardapedia",[405],"Matěj Čadil , Anfauglith , 2017",1000,639,""],"za405_1":["آردگالن","https://www.ardapedia.org/w/images/2/21/Ted_Nasmith_%E2%80%93_The_Hill_of_Slain.jpg","https://www.ardapedia.org/wiki/Datei:Ted_Nasmith_%E2%80%93_The_Hill_of_Slain.jpg","تصویر مرتبط","Ardapedia",[405],"Ted Nasmith , The Hill of Slain , 2004",1080,731,""],"za406_0":["دورتونیون","https://www.ardapedia.org/w/images/0/01/Dorthonion.jpg","https://www.ardapedia.org/wiki/Datei:Dorthonion.jpg","تصویر مرتبط","Ardapedia",[406],"So oder ähnlich könnten die Wälder von Dorthonion ausgesehen haben. (Eigentlich ein Waldgebiet im Bear Valley National Wildlife Refuge im Südwesten Oregons.)",500,333,""],"za409_0":["آمون رود","https://www.ardapedia.org/w/images/5/51/Ted_Nasmith_%E2%80%93_T%C3%BArin_and_his_Band_are_Led_to_Amon_R%C3%BBdh.jpg","https://www.ardapedia.org/wiki/Datei:Ted_Nasmith_%E2%80%93_T%C3%BArin_and_his_Band_are_Led_to_Amon_R%C3%BBdh.jpg","تصویر مرتبط","Ardapedia",[409],"Mîm führt Túrin und die Geächteten zum Amon Rûdh (Bild: Ted Nasmith )",633,960,""],"za411_0":["ناروگ","https://www.ardapedia.org/w/images/0/07/Narog.JPG","https://www.ardapedia.org/wiki/Datei:Narog.JPG","تصویر مرتبط","Ardapedia",[411],"So oder ähnlich könnte der Fluss Narog ausgesehen haben. (Eigentlich die Moldau in der Nähe des Štěchovice-Stausees bei Prag.)",800,600,""],"za423_1":["آندونیه","https://www.ardapedia.org/w/images/c/cb/Mat%C4%9Bj_%C4%8Cadil_%E2%80%93_Elves_in_Andunie.jpg","https://www.ardapedia.org/wiki/Datei:Mat%C4%9Bj_%C4%8Cadil_%E2%80%93_Elves_in_Andunie.jpg","تصویر مرتبط","Ardapedia",[423],"Matěj Čadil , Elves in Andunie , 2012",600,852,""],"za433_1":["اریادور","https://www.ardapedia.org/w/images/3/3b/Anke_Ei%C3%9Fmann_%E2%80%93_On_the_way_to_Weathertop.jpg","https://www.ardapedia.org/wiki/Datei:Anke_Ei%C3%9Fmann_%E2%80%93_On_the_way_to_Weathertop.jpg","تصویر مرتبط","Ardapedia",[433],"Anke Eißmann , On the way to Weathertop , 1997",618,832,""],"za433_2":["اریادور","https://www.ardapedia.org/w/images/6/61/Anke_Ei%C3%9Fmann_%E2%80%93_The_Fox.jpg","https://www.ardapedia.org/wiki/Datei:Anke_Ei%C3%9Fmann_%E2%80%93_The_Fox.jpg","تصویر مرتبط","Ardapedia",[433],"Anke Eißmann , The Fox , 2004",850,478,""],"za433_3":["اریادور","https://www.ardapedia.org/w/images/c/c0/Anke_Ei%C3%9Fmann_%E2%80%93_The_Barrow-Downs.jpg","https://www.ardapedia.org/wiki/Datei:Anke_Ei%C3%9Fmann_%E2%80%93_The_Barrow-Downs.jpg","تصویر مرتبط","Ardapedia",[433],"Anke Eißmann The Barrow-Downs , 1997",618,834,""],"za435_0":["آنومیناس","https://www.ardapedia.org/w/images/a/ae/Ted_Nasmith_%E2%80%93_Annuminas.jpg","https://www.ardapedia.org/wiki/Datei:Ted_Nasmith_%E2%80%93_Annuminas.jpg","تصویر مرتبط","Ardapedia",[435],"Annúminas, Bild: Ted Nasmith",1080,608,""],"za436_0":["فورنوست","https://www.ardapedia.org/w/images/9/9d/Mat%C4%9Bj_%C4%8Cadil_%E2%80%93_North_Downs.jpg","https://www.ardapedia.org/wiki/Datei:Mat%C4%9Bj_%C4%8Cadil_%E2%80%93_North_Downs.jpg","تصویر مرتبط","Ardapedia",[436],"Matěj Čadil , North Downs , 2010",1080,766,""],"za441_0":["کارن دوم","https://www.ardapedia.org/w/images/0/0e/Mat%C4%9Bj_%C4%8Cadil_%E2%80%93_Carn_Dum.jpg","https://www.ardapedia.org/wiki/Datei:Mat%C4%9Bj_%C4%8Cadil_%E2%80%93_Carn_Dum.jpg","تصویر مرتبط","Ardapedia",[441],"Matěj Čadil , Carn Dum , 2005",800,574,""],"za442_0":["کوه‌های آبی","https://www.ardapedia.org/w/images/5/58/Mat%C4%9Bj_%C4%8Cadil_%E2%80%93_Blue_Mountains.jpg","https://www.ardapedia.org/wiki/Datei:Mat%C4%9Bj_%C4%8Cadil_%E2%80%93_Blue_Mountains.jpg","تصویر مرتبط","Ardapedia",[442],"Die Ered Luin (Bild: Matěj Čadil )",1080,719,""],"za444_0":["بگ‌اند","https://www.ardapedia.org/w/images/9/98/Scannen00081.png","https://www.ardapedia.org/wiki/Datei:Scannen00081.png","تصویر مرتبط","Ardapedia",[444],"Simon König, Beutelsend , 2010",1080,786,""],"za444_1":["بگ‌اند","https://www.ardapedia.org/w/images/6/6f/Miriam_Ellis_%E2%80%93_Well%2C_I%27m_back.jpg","https://www.ardapedia.org/wiki/Datei:Miriam_Ellis_%E2%80%93_Well,_I%27m_back.jpg","تصویر مرتبط","Ardapedia",[444],"Miriam Ellis , Well, I'm back , 2024",1080,908,""],"za458_0":["رووانیون","https://www.ardapedia.org/w/images/0/0c/D%C3%BCsterwald.jpg","https://www.ardapedia.org/wiki/Datei:D%C3%BCsterwald.jpg","تصویر مرتبط","Ardapedia",[458],"Karte von Rhovanion und dem Düsterwald",1024,737,""],"za459_0":["کوه‌های مه‌آلود","https://www.ardapedia.org/w/images/c/c7/Mat%C4%9Bj_%C4%8Cadil_%E2%80%93_Cirith_Forn_en_Andrath.jpg","https://www.ardapedia.org/wiki/Datei:Mat%C4%9Bj_%C4%8Cadil_%E2%80%93_Cirith_Forn_en_Andrath.jpg","تصویر مرتبط","Ardapedia",[459],"Matěj Čadil Cirith Forn en Andrath , 2009",599,800,""],"za459_1":["کوه‌های مه‌آلود","https://www.ardapedia.org/w/images/8/88/Ted_Nasmith_%E2%80%93_Bilbo_and_the_Eagles.jpg","https://www.ardapedia.org/wiki/Datei:Ted_Nasmith_%E2%80%93_Bilbo_and_the_Eagles.jpg","تصویر مرتبط","Ardapedia",[459],"Ted Nasmith , Bilbo and the Eagles",1080,952,""],"za46_0":["ریوندل","https://www.ardapedia.org/w/images/7/77/Ted_Nasmith_%E2%80%93_Rivendell.jpg","https://www.ardapedia.org/wiki/Datei:Ted_Nasmith_%E2%80%93_Rivendell.jpg","تصویر مرتبط","Ardapedia",[46],"Ted Nasmith , Rivendell , 1990",1080,920,""],"za46_1":["ریوندل","https://www.ardapedia.org/w/images/d/d5/Bruchtal.jpg","https://www.ardapedia.org/wiki/Datei:Bruchtal.jpg","تصویر مرتبط","Ardapedia",[46],"Bruchtal in Eriador",1024,580,""],"za46_2":["ریوندل","https://www.ardapedia.org/w/images/9/93/Anke_Ei%C3%9Fmann_%E2%80%93_The_Hall_of_Fire.jpg","https://www.ardapedia.org/wiki/Datei:Anke_Ei%C3%9Fmann_%E2%80%93_The_Hall_of_Fire.jpg","تصویر مرتبط","Ardapedia",[46],"Anke Eißmann , The Hall of Fire , 2002",849,479,""],"za46_3":["ریوندل","https://www.ardapedia.org/w/images/f/f8/Anke_Ei%C3%9Fmann_%E2%80%93_Gandalf_and_Frodo_in_Rivendell.jpg","https://www.ardapedia.org/wiki/Datei:Anke_Ei%C3%9Fmann_%E2%80%93_Gandalf_and_Frodo_in_Rivendell.jpg","تصویر مرتبط","Ardapedia",[46],"Anke Eißmann , Gandalf and Frodo in Rivendell , 1998",606,830,""],"za464_0":["شهر دریاچه","https://www.ardapedia.org/w/images/e/e0/Mat%C4%9Bj_%C4%8Cadil_%E2%80%93_Esgaroth.jpg","https://www.ardapedia.org/wiki/Datei:Mat%C4%9Bj_%C4%8Cadil_%E2%80%93_Esgaroth.jpg","تصویر مرتبط","Ardapedia",[464],"Matěj Čadil , Esgaroth , 2010",1080,829,""],"za464_1":["شهر دریاچه","https://www.ardapedia.org/w/images/c/c2/LAKETOWN.JPG","https://www.ardapedia.org/wiki/Datei:LAKETOWN.JPG","تصویر مرتبط","Ardapedia",[464],"Eine Karte von Esgaroth (inspiriert durch die Bilder von J. R. R. Tolkien und Alan Lee ) .",1000,767,""],"za465_0":["دیل","https://www.ardapedia.org/w/images/3/3d/Thal_und_Erebor.jpg","https://www.ardapedia.org/wiki/Datei:Thal_und_Erebor.jpg","تصویر مرتبط","Ardapedia",[465],"Thal im Winter, im Hintergrund der Erebor.",1015,1280,""],"za465_1":["دیل","https://www.ardapedia.org/w/images/2/20/Thal.jpg","https://www.ardapedia.org/wiki/Datei:Thal.jpg","تصویر مرتبط","Ardapedia",[465],"Straßenpartie in Thal.",1053,1280,""],"za47_0":["لوتلورین","https://www.ardapedia.org/w/images/0/0a/Lorien-Fangorn.jpg","https://www.ardapedia.org/wiki/Datei:Lorien-Fangorn.jpg","تصویر مرتبط","Ardapedia",[47],"Andreas Kinder Die Karte von Lothlórien und Fangorn",1080,756,""],"za47_1":["لوتلورین","https://www.ardapedia.org/w/images/f/f2/Mat%C4%9Bj_%C4%8Cadil_%E2%80%93_Lothlorien.jpg","https://www.ardapedia.org/wiki/Datei:Mat%C4%9Bj_%C4%8Cadil_%E2%80%93_Lothlorien.jpg","تصویر مرتبط","Ardapedia",[47],"Matěj Čadil , Lothlorien , 2007",1080,702,""],"za47_2":["لوتلورین","https://www.ardapedia.org/w/images/c/cf/Lorien.jpg","https://www.ardapedia.org/wiki/Datei:Lorien.jpg","تصویر مرتبط","Ardapedia",[47],"Haerangil , Die Wälder von Lothlórien",1080,766,""],"za47_3":["لوتلورین","https://www.ardapedia.org/w/images/c/cf/Ray_Minn_%E2%80%93_Lothl%C3%B3rien.png","https://www.ardapedia.org/wiki/Datei:Ray_Minn_%E2%80%93_Lothl%C3%B3rien.png","تصویر مرتبط","Ardapedia",[47],"Ray Minn, Lothlórien",1080,752,""],"za470_0":["آندوین","https://www.ardapedia.org/w/images/9/90/Anduin.jpg","https://www.ardapedia.org/wiki/Datei:Anduin.jpg","تصویر مرتبط","Ardapedia",[470],"Mögliches Aussehen des Anduin.",1080,810,""],"za471_0":["کارادراس","https://www.ardapedia.org/w/images/b/bb/Ted_Nasmith_%E2%80%93_The_Anger_of_The_Mountain.jpg","https://www.ardapedia.org/wiki/Datei:Ted_Nasmith_%E2%80%93_The_Anger_of_The_Mountain.jpg","تصویر مرتبط","Ardapedia",[471],"Die Gefährten wandern auf dem Caradhras (Bild: Ted Nasmith )",603,960,""],"za475_0":["کاراس گالادون","https://www.ardapedia.org/w/images/0/09/Miriam_Ellis_%E2%80%93_Lothl%C3%B3rien_%E2%80%93_The_Chamber_of_Celeborn_and_Galadriel.jpg","https://www.ardapedia.org/wiki/Datei:Miriam_Ellis_%E2%80%93_Lothl%C3%B3rien_%E2%80%93_The_Chamber_of_Celeborn_and_Galadriel.jpg","تصویر مرتبط","Ardapedia",[475],"Miriam Ellis , The Chamber of Celeborn and Galadriel , 2024",747,898,""],"za479_0":["آرگونات","https://www.ardapedia.org/w/images/a/a8/Ted_Nasmith_%E2%80%93_The_Argonath.jpg","https://www.ardapedia.org/wiki/Datei:Ted_Nasmith_%E2%80%93_The_Argonath.jpg","تصویر مرتبط","Ardapedia",[479],"Ted Nasmith , Die Argonath , 2003",933,960,""],"za479_1":["آرگونات","https://www.ardapedia.org/w/images/6/6f/Isildur_und_Anarion.jpg","https://www.ardapedia.org/wiki/Datei:Isildur_und_Anarion.jpg","تصویر مرتبط","Ardapedia",[479],"Stefan Wasserbauer, Die Königsteine der Brüder Isildur und Anárion , 2025",1060,1280,""],"za481_0":["ادوراس","https://www.ardapedia.org/w/images/f/fe/Ray_Minn_%E2%80%93_Edoras.jpeg","https://www.ardapedia.org/wiki/Datei:Ray_Minn_%E2%80%93_Edoras.jpeg","تصویر مرتبط","Ardapedia",[481],"Ray Minn, Edoras",1080,743,""],"za482_0":["مدوسلد","https://www.ardapedia.org/w/images/1/10/Anke_Ei%C3%9Fmann_%E2%80%93_Gandalf_judges_Gr%C3%ADma_Wormtongue.jpg","https://www.ardapedia.org/wiki/Datei:Anke_Ei%C3%9Fmann_%E2%80%93_Gandalf_judges_Gr%C3%ADma_Wormtongue.jpg","تصویر مرتبط","Ardapedia",[482],"Gandalf stellt Schlangenzunge vor Meduseld bloß (Bild: Anke Eißmann )",654,870,""],"za484_0":["هورنبرگ","https://www.ardapedia.org/w/images/6/62/Helms_KlammA.jpg","https://www.ardapedia.org/wiki/Datei:Helms_KlammA.jpg","تصویر مرتبط","Ardapedia",[484],"Helms Klamm mit Klammbach und Hornburg.",631,400,""],"za487_0":["ارتانک","https://www.ardapedia.org/w/images/7/73/Ted_Nasmith_%E2%80%93_Orthanc_in_the_Second_Age.jpg","https://www.ardapedia.org/wiki/Datei:Ted_Nasmith_%E2%80%93_Orthanc_in_the_Second_Age.jpg","تصویر مرتبط","Ardapedia",[487],"Der Orthanc im Zweiten Zeitalter (Bild: Ted Nasmith )",1080,926,""],"za487_1":["ارتانک","https://www.ardapedia.org/w/images/1/13/Orthanc_%28II%29.JPG","https://www.ardapedia.org/wiki/Datei:Orthanc_(II).JPG","تصویر مرتبط","Ardapedia",[487],"Orthanc",920,1280,""],"za490_0":["کوه‌های سفید","https://www.ardapedia.org/w/images/e/ed/WhiteMountains.jpg","https://www.ardapedia.org/wiki/Datei:WhiteMountains.jpg","تصویر مرتبط","Ardapedia",[490],"Mögliche Ansicht des Weißen Gebirges von Südwesten über das Meer hinweg.",1080,810,""],"za490_1":["کوه‌های سفید","https://www.ardapedia.org/w/images/c/c1/Ered_Nimrais.jpg","https://www.ardapedia.org/wiki/Datei:Ered_Nimrais.jpg","تصویر مرتبط","Ardapedia",[490],"Mögliche Ansicht eines Berges im Weißen Gebirge",1080,810,""],"za492_0":["میناس مورگول","https://www.ardapedia.org/w/images/7/79/Ted_Nasmith_%E2%80%93_The_Tower_of_the_Moon.jpg","https://www.ardapedia.org/wiki/Datei:Ted_Nasmith_%E2%80%93_The_Tower_of_the_Moon.jpg","تصویر مرتبط","Ardapedia",[492],"Minas Morgul (Bild: Ted Nasmith )",701,960,""],"za493_0":["ایتلی‌ین","https://www.ardapedia.org/w/images/b/b8/Ted_Nasmith_%E2%80%93_First_Sight_of_Ithilien.jpg","https://www.ardapedia.org/wiki/Datei:Ted_Nasmith_%E2%80%93_First_Sight_of_Ithilien.jpg","تصویر مرتبط","Ardapedia",[493],"Ted Nasmith , First Sight of Ithilien , 2003",1080,640,""],"za493_1":["ایتلی‌ین","https://www.ardapedia.org/w/images/8/89/Mat%C4%9Bj_%C4%8Cadil_%E2%80%93_Ithilien.jpg","https://www.ardapedia.org/wiki/Datei:Mat%C4%9Bj_%C4%8Cadil_%E2%80%93_Ithilien.jpg","تصویر مرتبط","Ardapedia",[493],"Matěj Čadil , Ithilien , 2005",640,452,""],"za493_2":["ایتلی‌ین","https://www.ardapedia.org/w/images/8/8c/WaterfallsIthilien.jpg","https://www.ardapedia.org/wiki/Datei:WaterfallsIthilien.jpg","تصویر مرتبط","Ardapedia",[493],"Mögliches Aussehen eines Wasserfalls in Ithilien",375,500,""],"za494_0":["هنث آنون","https://www.ardapedia.org/w/images/1/14/Ted_Nasmith_%E2%80%93_The_Window_on_the_West.jpg","https://www.ardapedia.org/wiki/Datei:Ted_Nasmith_%E2%80%93_The_Window_on_the_West.jpg","تصویر مرتبط","Ardapedia",[494],"Faramir zeigt Sam und Frodo das Fenster nach Westen",1080,798,""],"za50_1":["لیندون","https://www.ardapedia.org/w/images/f/f8/Mat%C4%9Bj_%C4%8Cadil_%E2%80%93_Lindon.jpg","https://www.ardapedia.org/wiki/Datei:Mat%C4%9Bj_%C4%8Cadil_%E2%80%93_Lindon.jpg","تصویر مرتبط","Ardapedia",[50],"Matěj Čadil , Lindon , 2005",800,589,""],"za502_0":["دروازهٔ سیاه","https://www.ardapedia.org/w/images/d/d2/Mat%C4%9Bj_%C4%8Cadil_%E2%80%93_Morannon.jpg","https://www.ardapedia.org/wiki/Datei:Mat%C4%9Bj_%C4%8Cadil_%E2%80%93_Morannon.jpg","تصویر مرتبط","Ardapedia",[502],"Matěj Čadil , Morannon , 2006",800,526,""],"za503_0":["باراد دور","https://www.ardapedia.org/w/images/0/0b/Barad_dur.jpg","https://www.ardapedia.org/wiki/Datei:Barad_dur.jpg","تصویر مرتبط","Ardapedia",[503],"Barad-dûr",321,448,""],"za503_1":["باراد دور","https://www.ardapedia.org/w/images/f/f9/Barad-dur.jpg","https://www.ardapedia.org/wiki/Datei:Barad-dur.jpg","تصویر مرتبط","Ardapedia",[503],"Die Darstellung des Lugbúrz (Barad-dûr) aus der Peter Jackson Film-Trilogie, von Stefan Wasserbauer.",1060,1280,""],"za504_0":["کیریت اونگول","https://www.ardapedia.org/w/images/b/be/Kankras_Lauer.jpg","https://www.ardapedia.org/wiki/Datei:Kankras_Lauer.jpg","تصویر مرتبط","Ardapedia",[504],"Plan der Höhle",704,354,""],"za506_0":["مرداب‌های مردگان","https://www.ardapedia.org/w/images/c/c2/Ted_Nasmith_%E2%80%93_Through_the_Marshes.jpg","https://www.ardapedia.org/wiki/Datei:Ted_Nasmith_%E2%80%93_Through_the_Marshes.jpg","تصویر مرتبط","Ardapedia",[506],"Gollum führt Frodo und Samweis durch die Totensümpfe (Bild: Ted Nasmith )",1080,757,""],"za51_0":["شایر","https://www.ardapedia.org/w/images/5/51/Auenland_Ausschnitt_mit_Ortschaften.jpg","https://www.ardapedia.org/wiki/Datei:Auenland_Ausschnitt_mit_Ortschaften.jpg","تصویر مرتبط","Ardapedia",[51],"Haerangil , Flammifer , Ein Teil des Auenlandes und des angrenzenden Bocklandes mit eingetragenen Ortschaften",1080,593,""],"za51_1":["شایر","https://www.ardapedia.org/w/images/d/dd/Mat%C4%9Bj_%C4%8Cadil_%E2%80%93_Brandy_Hall.jpg","https://www.ardapedia.org/wiki/Datei:Mat%C4%9Bj_%C4%8Cadil_%E2%80%93_Brandy_Hall.jpg","تصویر مرتبط","Ardapedia",[51],"Matěj Čadil , Brandy Hall , 2007",800,552,""],"za51_2":["شایر","https://www.ardapedia.org/w/images/1/13/Mat%C4%9Bj_%C4%8Cadil_%E2%80%93_Hardbottle.jpg","https://www.ardapedia.org/wiki/Datei:Mat%C4%9Bj_%C4%8Cadil_%E2%80%93_Hardbottle.jpg","تصویر مرتبط","Ardapedia",[51],"Matěj Čadil , Hardbottle , 2008",800,537,""],"za51_3":["شایر","https://www.ardapedia.org/w/images/1/1e/Mat%C4%9Bj_%C4%8Cadil_%E2%80%93_Longbottom.jpg","https://www.ardapedia.org/wiki/Datei:Mat%C4%9Bj_%C4%8Cadil_%E2%80%93_Longbottom.jpg","تصویر مرتبط","Ardapedia",[51],"Matěj Čadil , Longbottom , 2007",800,532,""],"za510_0":["رون","https://www.ardapedia.org/w/images/8/84/Rh%C3%BBn.jpg","https://www.ardapedia.org/wiki/Datei:Rh%C3%BBn.jpg","تصویر مرتبط","Ardapedia",[510],"Mögliche Landschaft Rhûns",732,974,""],"za512_0":["اومبار","https://www.ardapedia.org/w/images/8/88/Umbar.jpg","https://www.ardapedia.org/wiki/Datei:Umbar.jpg","تصویر مرتبط","Ardapedia",[512],"Andreas Kinder, Das Gebiet von Umbar",466,251,""],"za512_1":["اومبار","https://www.ardapedia.org/w/images/d/d5/Mia_Steingr%C3%A4ber_%E2%80%93_Child_of_Umbar.jpg","https://www.ardapedia.org/wiki/Datei:Mia_Steingr%C3%A4ber_%E2%80%93_Child_of_Umbar.jpg","تصویر مرتبط","Ardapedia",[512],"Mia Steingräber , Child of Umbar",488,757,""],"za514_0":["کوئی‌وینن","https://www.ardapedia.org/w/images/7/75/Ted_Nasmith_%E2%80%93_At_Lake_Cuivi%C3%A9nen.jpg","https://www.ardapedia.org/wiki/Datei:Ted_Nasmith_%E2%80%93_At_Lake_Cuivi%C3%A9nen.jpg","تصویر مرتبط","Ardapedia",[514],"Die Elben erwachen bei Cuiviénen. Bild: Ted Nasmith",635,960,""],"za52_0":["اره‌بور","https://www.ardapedia.org/w/images/2/26/Ted_Nasmith_%E2%80%93_Smaug_the_Destroyer.jpg","https://www.ardapedia.org/wiki/Datei:Ted_Nasmith_%E2%80%93_Smaug_the_Destroyer.jpg","تصویر مرتبط","Ardapedia",[52],"Smaug zerstört einen Wald am Fuß des Erebor (Bild: Ted Nasmith )",960,595,""],"za52_1":["اره‌بور","https://www.ardapedia.org/w/images/2/2c/Erebor_II.jpg","https://www.ardapedia.org/wiki/Datei:Erebor_II.jpg","تصویر مرتبط","Ardapedia",[52],"Der Erebor (Zeichner: Fabio Birlmair)",707,1024,""],"za53_0":["دول گولدور","https://www.ardapedia.org/w/images/5/53/Mat%C4%9Bj_%C4%8Cadil_%E2%80%93_Dol_Guldur.jpg","https://www.ardapedia.org/wiki/Datei:Mat%C4%9Bj_%C4%8Cadil_%E2%80%93_Dol_Guldur.jpg","تصویر مرتبط","Ardapedia",[53],"Matěj Čadil , Dol Guldur , 2008",800,540,""],"za538_0":["شلوب","https://www.ardapedia.org/w/images/a/a5/Poul_Dohle_%E2%80%93_Kankra.jpg","https://www.ardapedia.org/wiki/Datei:Poul_Dohle_%E2%80%93_Kankra.jpg","تصویر مرتبط","Ardapedia",[538],"Poul Dohle , Kankra , 2023",835,1087,""],"za538_1":["شلوب","https://www.ardapedia.org/w/images/1/17/Anke_Ei%C3%9Fmann_%E2%80%93_Shelob.jpg","https://www.ardapedia.org/wiki/Datei:Anke_Ei%C3%9Fmann_%E2%80%93_Shelob.jpg","تصویر مرتبط","Ardapedia",[538],"Anke Eißmann , Shelob , 2012",683,380,""],"za539_0":["اونگولیانت","https://www.ardapedia.org/w/images/f/f1/Ungoliant_und_Melkor.jpg","https://www.ardapedia.org/wiki/Datei:Ungoliant_und_Melkor.jpg","تصویر مرتبط","Ardapedia",[539],"Melkor sucht Ungoliant in Avathar auf",1080,608,""],"za54_0":["سیاه‌بیشه","https://www.ardapedia.org/w/images/e/ee/Ted_Nasmith_%E2%80%93_Entering_Mirkwood.jpg","https://www.ardapedia.org/wiki/Datei:Ted_Nasmith_%E2%80%93_Entering_Mirkwood.jpg","تصویر مرتبط","Ardapedia",[54],"Ted Nasmith , Entering Mirkwood",1013,826,""],"za54_2":["سیاه‌بیشه","https://www.ardapedia.org/w/images/9/96/Anna_J%C3%A4ger-Hauer_%E2%80%93_Elven_Forest.jpg","https://www.ardapedia.org/wiki/Datei:Anna_J%C3%A4ger-Hauer_%E2%80%93_Elven_Forest.jpg","تصویر مرتبط","Ardapedia",[54],"Anna Jäger-Hauer , Elven Forest",1080,648,""],"za540_0":["گلائورونگ","https://www.ardapedia.org/w/images/4/47/Mat%C4%9Bj_%C4%8Cadil_%E2%80%93_The_Eye_of_Glaurung.jpg","https://www.ardapedia.org/wiki/Datei:Mat%C4%9Bj_%C4%8Cadil_%E2%80%93_The_Eye_of_Glaurung.jpg","تصویر مرتبط","Ardapedia",[540],"Matěj Čadil , The Eye of Glaurung , 2018",1000,705,""],"za540_1":["گلائورونگ","https://www.ardapedia.org/w/images/b/b2/Ted_Nasmith_%E2%80%93_The_Slaying_of_Glaurung.jpg","https://www.ardapedia.org/wiki/Datei:Ted_Nasmith_%E2%80%93_The_Slaying_of_Glaurung.jpg","تصویر مرتبط","Ardapedia",[540],"Ted Nasmith , The Slaying of Glaurung , 2000",1080,822,""],"za545_0":["گوایهیر","https://www.ardapedia.org/w/images/c/c2/Adler.jpg","https://www.ardapedia.org/wiki/Datei:Adler.jpg","تصویر مرتبط","Ardapedia",[545],"Gwaihir, der Herr der Winde",1080,755,""],"za546_0":["نزگول","https://www.ardapedia.org/w/images/f/fa/Einer_der_Neun.jpg","https://www.ardapedia.org/wiki/Datei:Einer_der_Neun.jpg","تصویر مرتبط","Ardapedia",[546],"Einer der Schwarzen Reiter, Bild: The Artifex",1080,788,""],"za548_0":["مومَک","https://www.ardapedia.org/w/images/1/12/Ted_Nasmith_%E2%80%93_The_M%C3%BBmak_of_Harad.jpg","https://www.ardapedia.org/wiki/Datei:Ted_Nasmith_%E2%80%93_The_M%C3%BBmak_of_Harad.jpg","تصویر مرتبط","Ardapedia",[548],"Ein Mûmak (Bild: Ted Nasmith )",1080,789,""],"za55_0":["گوندور","https://www.ardapedia.org/w/images/7/7c/Gondor-1.jpg","https://www.ardapedia.org/wiki/Datei:Gondor-1.jpg","تصویر مرتبط","Ardapedia",[55],"Die Karte von Gondor. (Zeichner: Andreas Kinder)",1080,413,""],"za55_1":["گوندور","https://www.ardapedia.org/w/images/2/29/2000px-Escudo_Gondor.svg.png","https://www.ardapedia.org/wiki/Datei:2000px-Escudo_Gondor.svg.png","تصویر مرتبط","Ardapedia",[55],"Wappen von Gondor",1080,1188,""],"za55_2":["گوندور","https://www.ardapedia.org/w/images/1/1b/GondorBlau.jpg","https://www.ardapedia.org/wiki/Datei:GondorBlau.jpg","تصویر مرتبط","Ardapedia",[55],"Gondor (blau)",1080,1015,""],"za56_1":["روهان","https://www.ardapedia.org/w/images/d/de/Rohan.jpg","https://www.ardapedia.org/wiki/Datei:Rohan.jpg","تصویر مرتبط","Ardapedia",[56],"Karte von Rohan (Zeichner: Andreas Kinder)",1080,396,""],"za56_2":["روهان","https://www.ardapedia.org/w/images/2/22/RohanGr%C3%BCn.jpg","https://www.ardapedia.org/wiki/Datei:RohanGr%C3%BCn.jpg","تصویر مرتبط","Ardapedia",[56],"Rohan zur Zeit seiner Gründung",1080,1015,""],"za61_0":["بندرگاه‌های خاکستری","https://www.ardapedia.org/w/images/1/1d/DiegrauenAnfurten.JPG","https://www.ardapedia.org/wiki/Datei:DiegrauenAnfurten.JPG","تصویر مرتبط","Ardapedia",[61],"Die Grauen Anfurten",1080,810,""],"za61_1":["بندرگاه‌های خاکستری","https://www.ardapedia.org/w/images/0/05/Ted_Nasmith_%E2%80%93_Departure_at_the_Grey_Havens.jpg","https://www.ardapedia.org/wiki/Datei:Ted_Nasmith_%E2%80%93_Departure_at_the_Grey_Havens.jpg","تصویر مرتبط","Ardapedia",[61],"Abschied an den Grauen Anfurten, Bild: Ted Nasmith",1080,756,""],"za98_0":["مانوه","https://www.ardapedia.org/w/images/e/e9/Ted_Nasmith_%E2%80%93_Varda_and_Manw%C3%AB_in_Valinor.jpg","https://www.ardapedia.org/wiki/Datei:Ted_Nasmith_%E2%80%93_Varda_and_Manw%C3%AB_in_Valinor.jpg","تصویر مرتبط","Ardapedia",[98],"Ted Nasmith Varda and Manwë in Valinor",450,304,""],"za99_0":["واردا","https://www.ardapedia.org/w/images/c/c4/Anna_J%C3%A4ger-Hauer_%E2%80%93_A_Elbereth_Gilthoniel.jpg","https://www.ardapedia.org/wiki/Datei:Anna_J%C3%A4ger-Hauer_%E2%80%93_A_Elbereth_Gilthoniel.jpg","تصویر مرتبط","Ardapedia",[99],"Anna Jäger-Hauer , A Elbereth Gilthoniel , 2021",911,1280,""],"zb0_0":["مانوه","https://i.etsystatic.com/64294825/r/il/158ce8/7703594848/il_fullxfull.7703594848_l6wg.jpg","https://www.etsy.com/market/tolkien_valar_art","تصویرگری","گزیدهٔ منابع",[98],"Tolkien Valar Art - Etsy New Zealand",833,1250,""],"zb0_1":["مانوه","https://i.pinimg.com/originals/e1/14/15/e11415d4979a2d9f36332835889b6886.jpg","https://www.pinterest.com/tanandam/manw%C3%AB/","تصویرگری","گزیدهٔ منابع",[98],"Discover 9 Manwë and tolkien ideas on this Pinterest board | tolkien art, the hobbit, lotr and more",751,1063,""],"zb0_2":["مانوه","https://i.pinimg.com/736x/c3/10/70/c31070761408acfa5d03663de39804eb.jpg","https://www.pinterest.com/pin/21955116923497569/","تصویرگری","گزیدهٔ منابع",[98],"ArtStation - Manwë, Lord of The Valar and Arda., Ösel Soto | Lotr art, Middle earth art, Character art",735,1040,""],"zb0_3":["مانوه","https://i.etsystatic.com/14935329/r/il/dbcb97/2130434591/il_fullxfull.2130434591_dnrr.jpg","https://www.etsy.com/listing/739003368/valar-manwe-oo-silmarillion-inspired","تصویرگری","گزیدهٔ منابع",[98],"Valar - Manwë || Silmarillion Inspired Original Oil Painting on Canvas || Tolkien Original Art - Etsy",832,832,""],"zb1_0":["واردا","https://i.etsystatic.com/iap/b8f8a3/2565655094/iap_640x640.2565655094_kl4e4drs.jpg?version=0","https://www.etsy.com/listing/635481400/tolkien-art-print-the-lord-of-the-rings","تصویرگری","گزیدهٔ منابع",[99],"Tolkien Art Print, the Lord of the Rings, the Hobbit, the Silmarillion: Varda of the Stars at Her Work of Creation - Etsy Israel",640,640,""],"zb1_1":["واردا","https://i.pinimg.com/originals/15/df/46/15df46d7b4d1152d6fd92c9325c8d04e.jpg","https://uk.pinterest.com/pin/varda-by-nasca--28077197662486732/","تصویرگری","گزیدهٔ منابع",[99],"Varda by Nasca | Tolkien art, Lotr art, Fairytale art",937,1250,""],"zb1_2":["واردا","https://tolkiengateway.net/w/images/1/1b/L%C3%ADda_Holubov%C3%A1_-_Varda.jpg","https://tolkiengateway.net/wiki/File%3AL%C3%ADda_Holubov%C3%A1_-_Varda.jpg","تصویرگری","گزیدهٔ منابع",[99],"File:Lída Holubová - Varda.jpg - Tolkien Gateway",1024,812,""],"zb1_3":["واردا","https://tolkiengateway.net/w/images/4/40/Stephen_Walsh_-_Varda%2C_Lady_of_the_Stars.jpg","https://tolkiengateway.net/wiki/File%3AStephen_Walsh_-_Varda%2C_Lady_of_the_Stars.jpg","تصویرگری","گزیدهٔ منابع",[99],"File:Stephen Walsh - Varda, Lady of the Stars.jpg - Tolkien Gateway",917,1250,""],"zb1_4":["واردا","https://mir-s3-cdn-cf.behance.net/project_modules/hd/a11b8a55211099.597acfb7548d4.jpg","https://www.behance.net/gallery/55211099/Varda-Queen-of-the-Starrs-Tolkiens-The-Silmarillion","تصویرگری","گزیدهٔ منابع",[99],"Varda, Queen of the Starrs -Tolkien's The Silmarillion :: Behance",792,1240,""],"zb10_0":["تولکاس","https://vignette.wikia.nocookie.net/lotr/images/b/b1/Tulkas_the_Warrior.jpg/revision/latest?cb=20160409035530","https://lotr.fandom.com/wiki/Tulkas","تصویرگری","گزیدهٔ منابع",[108],"Tulkas | The One Wiki to Rule Them All | Fandom",1050,872,""],"zb10_1":["تولکاس","https://tolkienists.ru/images/gallery/49/782146608.jpg","https://tolkienists.ru/gallery/risunki_hudozhnikov/risunki_jenny_dolfen/312/","تصویرگری","گزیدهٔ منابع",[108],"Тулкас Могучий - Дженни Долфен",450,647,""],"zb10_2":["تولکاس","https://i.pinimg.com/736x/8a/3b/88/8a3b883a5bb73a2e72ffcb940a07b383.jpg","https://www.pinterest.com/tanandam/tulkas/","تصویرگری","گزیدهٔ منابع",[108],"8 Tulkas ideas | tolkien, the hobbit, middle earth",600,852,""],"zb10_3":["تولکاس","https://i.pinimg.com/736x/77/11/a2/7711a247a1d7e13551d33a439061913d.jpg","https://www.pinterest.com/pin/545568942340001747/","تصویرگری","گزیدهٔ منابع",[108],"Tulkas | Middle earth art, Tolkien art, Drawings",736,1040,""],"zb10_4":["تولکاس","https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/ce1d2866884907.5b2665d31231c.jpg","https://www.behance.net/gallery/66884907/The-Silmarillion-Valaquenta","تصویرگری","گزیدهٔ منابع",[108],"The Silmarillion: Valaquenta :: Behance",1050,743,""],"zb11_1":["نسا","https://i.quotev.com/2bwsvu65sdnq.jpg","https://www.quotev.com/story/13875630/A-Pure-Soul/5","تصویرگری","گزیدهٔ منابع",[109],"NOTE! | A Pure Soul | Quotev",554,400,""],"zb11_4":["نسا","https://i.pinimg.com/736x/ca/44/f1/ca44f143ac620b19a2472ba9a470298c.jpg","https://www.pinterest.com/pin/nessa-by-anede-on-deviantart--1142929211665679958/","تصویرگری","گزیدهٔ منابع",[109],"Pin by LEGOLAS THRANDUILION on POWERS OF ARDA | Middle earth, Tolkien, Epic pictures",735,509,""],"zb12_0":["اورومه","https://tolkiengateway.net/w/images/thumb/4/44/Ralph_Damiani_-_Orome.png/800px-Ralph_Damiani_-_Orome.png","https://tolkiengateway.net/wiki/Orom%C3%AB","تصویرگری","گزیدهٔ منابع",[110],"Oromë - Tolkien Gateway",800,1200,""],"zb12_1":["اورومه","https://i.pinimg.com/originals/c5/e2/d5/c5e2d5df41caa3772a4aff390ef9e887.jpg","https://www.pinterest.com/pin/orome-encounters-the-elves-by-protoguy-on-deviantart--256634878735868782/","تصویرگری","گزیدهٔ منابع",[110],"Orome Encounters the Elves by Protoguy on DeviantArt | Tolkien art, Tolkien, Tolkien elves",900,1111,""],"zb12_4":["اورومه","https://tolkiengateway.net/w/images/4/49/Steamey_-_Orome.jpg","https://tolkiengateway.net/wiki/Great_Journey","تصویرگری","گزیدهٔ منابع",[110],"Great Journey - Tolkien Gateway",480,746,""],"zb14_0":["مورگوت","https://i.pinimg.com/originals/bb/a3/07/bba3072c5e822bd523bf348b9924ed3b.png","https://www.pinterest.com/pin/206602701644109039/","تصویرگری","گزیدهٔ منابع",[112],"ArtStation - Morgoth - The Silmarillion, Guillem H. Pongiluppi | Middle earth art, Tolkien art, Shadow of mordor",884,1250,""],"zb14_1":["مورگوت","https://i.pinimg.com/736x/76/30/f6/7630f6e4ce0f196012065566af4d230d.jpg","https://www.pinterest.com/pin/555772410260050705/","تصویرگری","گزیدهٔ منابع",[112],"Immortal Tolkien - The Fall Of Fingolfin, High King of the Noldor, who challenged Morgoth. 🛡  . . . . . . . . . . .  #morgoth #findolfin #firstage #middleearth… | Morgoth, Melkor morgoth, Tolkien",720,720,""],"zb14_2":["مورگوت","https://i.pinimg.com/736x/6b/4b/29/6b4b290f8d4592efa09f5ed07114b0f0.jpg","https://uk.pinterest.com/pin/morgoth-and-fingolfin-sercan-zyurt--486318459774399447/","تصویرگری","گزیدهٔ منابع",[112],"Morgoth and Fingolfin, Sercan Özyurt | Morgoth, Middle earth art, Shadow of mordor",736,736,""],"zb14_3":["مورگوت","https://mir-s3-cdn-cf.behance.net/project_modules/fs/2a5074102962075.5f42c15cbd2ff.jpg","https://www.behance.net/gallery/102962075/Morgoth-vs-Fingolfin/modules/592379339","تصویرگری","گزیدهٔ منابع",[112],"Morgoth vs Fingolfin (2) | Images :: Behance",1050,666,""],"zb14_4":["مورگوت","https://i.pinimg.com/736x/29/ee/62/29ee62968fad7ddf475bb1552834537d.jpg","https://www.pinterest.com/pin/artstation-morgoth-vs-fingolfin--532480355961415869/","تصویرگری","گزیدهٔ منابع",[112],"ArtStation - Morgoth vs Fingolfin | Mitolojik yaratıklar, Yüzüklerin efendisi, Savaşçılar",735,1040,""],"zb15_1":["فئانور","https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/0df9c88c-31ea-4a90-80a3-ff05e799d307/dd7k0ts-915ed652-b03a-44d9-ba12-f80189ca72d4.jpg/v1/fill/w_1024%2Ch_1639%2Cq_75%2Cstrp/feanor_and_the_silmarils_by_samo_art_dd7k0ts-fullview.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9MTYzOSIsInBhdGgiOiIvZi8wZGY5Yzg4Yy0zMWVhLTRhOTAtODBhMy1mZjA1ZTc5OWQzMDcvZGQ3azB0cy05MTVlZDY1Mi1iMDNhLTQ0ZDktYmExMi1mODAxODljYTcyZDQuanBnIiwid2lkdGgiOiI8PTEwMjQifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uub3BlcmF0aW9ucyJdfQ.TInSCsiuzULjjCTqcgbPQ48zVnGPRagqCS2gcSoagGo","https://www.deviantart.com/samo-art/art/Feanor-and-the-Silmarils-798751792","تصویرگری","گزیدهٔ منابع",[113],"Feanor and the Silmarils by SaMo-art on DeviantArt",781,1250,""],"zb15_2":["فئانور","https://tolkiengateway.net/w/images/e/ed/Natalie_Chen_-_F%C3%ABanor.jpg","https://tolkiengateway.net/wiki/File%3ANatalie_Chen_-_F%C3%ABanor.jpg","تصویرگری","گزیدهٔ منابع",[113],"File:Natalie Chen - Fëanor.jpg - Tolkien Gateway",648,960,""],"zb15_3":["فئانور","https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/e15e6526-7bbf-4aba-881d-3da2793835fd/dajuf26-4d0ae556-30d0-42fe-995a-d2bd0707d0fe.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiJcL2ZcL2UxNWU2NTI2LTdiYmYtNGFiYS04ODFkLTNkYTI3OTM4MzVmZFwvZGFqdWYyNi00ZDBhZTU1Ni0zMGQwLTQyZmUtOTk1YS1kMmJkMDcwN2QwZmUucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.Nh2kYgt4ovqUBzS3twyIHDtrWLwa1KZntBWAPaBGajA","https://www.deviantart.com/ktrew/art/Feanor-637993662","تصویرگری","گزیدهٔ منابع",[113],"Feanor by ktrew on DeviantArt",669,1000,""],"zb15_4":["فئانور","https://i.pinimg.com/originals/60/fe/3c/60fe3c8e79f03fd093c7e41838aa35b0.jpg","https://www.pinterest.com/pin/96897829467573428/","تصویرگری","گزیدهٔ منابع",[113],"Fëanor  By Elfinfen  https://elfinfen.tumblr.com | Middle earth, Tolkien art, Tolkien",937,1250,""],"zb16_0":["فینگولفین","https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/adad41e7-75c5-44fe-9810-7610189e7bc1/de1gili-5aa6b674-50d3-4a5d-9f9e-b51e14cf5bd8.jpg/v1/fill/w_1920%2Ch_2479%2Cq_75%2Cstrp/fingolfin_by_insant_de1gili-fullview.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9MjQ3OSIsInBhdGgiOiIvZi9hZGFkNDFlNy03NWM1LTQ0ZmUtOTgxMC03NjEwMTg5ZTdiYzEvZGUxZ2lsaS01YWE2YjY3NC01MGQzLTRhNWQtOWY5ZS1iNTFlMTRjZjViZDguanBnIiwid2lkdGgiOiI8PTE5MjAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uub3BlcmF0aW9ucyJdfQ.gTO-OopZicJOGtgNBbU0eA-VxCAGAbUGiEpsiKwdUqQ","https://www.deviantart.com/insant/art/Fingolfin-848976678","تصویرگری","گزیدهٔ منابع",[114],"Fingolfin by Insant on DeviantArt",968,1250,""],"zb16_1":["فینگولفین","https://i.pinimg.com/originals/e7/03/35/e70335120eb7b9f45bc9db66a45b2164.jpg","https://www.pinterest.com/pin/622200504761976380/","تصویرگری","گزیدهٔ منابع",[114],"Финголфин | Tolkien, Illüstrasyonlar, Orta dünya",983,1200,""],"zb16_3":["فینگولفین","https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/f4a9b88d-c38b-4081-94ec-7b792fb3e0a2/ddj8qas-e28c15b5-07fc-4a76-9a4a-c3be52748ce5.png/v1/fill/w_797%2Ch_1002%2Cq_70%2Cstrp/fingolfin_crossing_the_helcaraxe_by_kuraigeijutsu_ddj8qas-pre.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9MjAxMiIsInBhdGgiOiJcL2ZcL2Y0YTliODhkLWMzOGItNDA4MS05NGVjLTdiNzkyZmIzZTBhMlwvZGRqOHFhcy1lMjhjMTViNS0wN2ZjLTRhNzYtOWE0YS1jM2JlNTI3NDhjZTUucG5nIiwid2lkdGgiOiI8PTE2MDAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uub3BlcmF0aW9ucyJdfQ.TLEkomuDQZtQeDDHW-h_MpefoBqhvrXjtMTd75FA6LE","https://www.deviantart.com/kuraigeijutsu/art/Fingolfin-crossing-the-Helcaraxe-818380324","تصویرگری","گزیدهٔ منابع",[114],"Fingolfin crossing the Helcaraxe by KuraiGeijutsu on DeviantArt",797,1002,""],"zb17_0":["فینرود","https://arthur.io/img/art/jpg/0000173452c25ba15/elena-kukanova/finrod-first-encounter-with-edain/large/elena-kukanova--finrod-first-encounter-with-edain.jpg","https://arthur.io/art/elena-kukanova/finrod-first-encounter-with-edain","تصویرگری","گزیدهٔ منابع",[115],"Elena Kukanova - Finrod - First Encounter with Edain, 2014",590,780,""],"zb17_1":["فینرود","https://i.pinimg.com/originals/4e/ea/4b/4eea4b037eb1a292e49f8614e4529051.jpg","https://www.pinterest.com/pin/430375308124351992/","تصویرگری","گزیدهٔ منابع",[115],"Финрод встречает людей | Tolkien, Tolkien art, Fantasy inspiration",967,1250,""],"zb17_2":["فینرود","https://cdn.myportfolio.com/f4677846-432e-4567-ac50-1b506321723c/68da2388-0eba-46a1-b3cd-2b84d4d490e9_rw_1920.jpg?h=c7b8721da48d8d54eeadffd133fd2689","https://niakovalevski.com/eternal-conflict","تصویرگری","گزیدهٔ منابع",[115],"Nia Kovalevski - Illustrator - Eternal Conflict",1050,717,""],"zb17_4":["فینرود","https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/067b1f39-5ec7-42e3-96b8-9529dc1ca1b3/d2bqs1w-8773912d-cdf2-463c-8300-16b940533bed.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi8wNjdiMWYzOS01ZWM3LTQyZTMtOTZiOC05NTI5ZGMxY2ExYjMvZDJicXMxdy04NzczOTEyZC1jZGYyLTQ2M2MtODMwMC0xNmI5NDA1MzNiZWQuanBnIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.ORdwAaJlDbe7WIKYcCpj7jkrDia4yAJAsAcvjXXEIYM","https://www.deviantart.com/tuuliky/art/Finrod-in-Nargothrond-140657540","تصویرگری","گزیدهٔ منابع",[115],"Finrod in Nargothrond by tuuliky on DeviantArt",802,1250,""],"zb18_0":["برن","https://cdn.wannart.com/production/post/2018/11/Beren-recovers-a-Silmaril_wannagate.jpg","https://wannart.com/icerik/20039-olumsuz-askin-atalari-beren-ve-luthien","تصویرگری","گزیدهٔ منابع",[116],"Ölümsüz Aşkın Ataları: Beren ve Luthien",740,412,""],"zb18_2":["برن","https://static1.squarespace.com/static/58816a6de6f2e1da63d50a3d/58bb5dc73a04117b532e67fe/67a38235e2bd8f12677c7054/1764664308577/DEFAULTstealing-a-silmaril-mini-closeupc8a529aa-e640-4965-9f70-0856ddb3d297.jpg?format=1500w","https://www.evydraws.com/shop/stealing-a-silmaril-beren-and-lthien-art-print","تصویرگری","گزیدهٔ منابع",[116],"Stealing a Silmaril - Beren and Lúthien Art Print — Evelyne Park | Art",1050,1226,""],"zb18_3":["برن","https://i.pinimg.com/originals/ee/fa/c6/eefac645785eeb0053d609e67726a44f.jpg","https://www.pinterest.com/pin/561331541048106517/","تصویرگری","گزیدهٔ منابع",[116],"The light of the silmaril: Beren facing Carcharoth | Paysage seigneur des anneaux, Illustration d'imaginaire, Dessin de créatures",736,1103,""],"zb19_0":["لوتین","https://i.pinimg.com/originals/7f/81/5f/7f815f8ab28ef0fe78d4917d23657fe7.jpg","https://www.pinterest.com/pin/luthien-by-oksana-voronkova--682436149776078833/","تصویرگری","گزیدهٔ منابع",[117],"Luthien by Oksana Voronkova | Tolkien, Lotr art, Middle earth",826,1250,""],"zb19_1":["لوتین","https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/feca0fbb-6ddf-4fd9-81ae-12b8bbdec81d/dbz8smn-f8ba28bb-d2f4-49b5-b28c-d3a7955cfd83.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi9mZWNhMGZiYi02ZGRmLTRmZDktODFhZS0xMmI4YmJkZWM4MWQvZGJ6OHNtbi1mOGJhMjhiYi1kMmY0LTQ5YjUtYjI4Yy1kM2E3OTU1Y2ZkODMuanBnIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.ap-vlBMEYmFSPnFjqqYMAgmsBj6XgXkThouydkl3oFc","https://www.deviantart.com/ekukanova/art/Encounter-of-Beren-and-Luthien-724324847","تصویرگری","گزیدهٔ منابع",[117],"Encounter of Beren and Luthien by EKukanova on DeviantArt",670,483,""],"zb19_2":["لوتین","https://galadriel.org/ladiespics/luthien_nasmith.jpg","https://galadriel.org/luthiene.html","تصویرگری","گزیدهٔ منابع",[117],"Lúthien",745,1008,""],"zb2_0":["اولمو","https://i.pinimg.com/736x/a6/dd/e4/a6dde424c5b4df5b9bfb8070ec2c9586.jpg","https://www.pinterest.com/pin/ulmo-by-alan-lee-ulmo-loves-both-elves-and-men-and-never-abandoned-them-not-even-when-they-lay-under-the-wrath-of-the-valar--735001601683118994/","تصویرگری","گزیدهٔ منابع",[100],"Ulmo by Alan Lee Ulmo loves both Elves and Men, and never abandoned them, not even when they lay under the wrath of the Valar. | Alan lee, Middle earth, Tolkien",735,555,""],"zb2_1":["اولمو","https://arthur.io/img/art/jpg/000017344fcc04569/john-howe/ulmo-lord-of-waters/large/john-howe--ulmo-lord-of-waters.jpg","https://arthur.io/art/john-howe/ulmo-lord-of-waters","تصویرگری","گزیدهٔ منابع",[100],"John Howe - Ulmo, Lord of Waters",888,1200,""],"zb2_2":["اولمو","https://laurelinarchives.org/sites/default/files/styles/node_image/public/gallery/2010/01/20/ulmo-lord-waters-commands-tuor_1801.jpg?itok=fTtO41EH","https://laurelinarchives.org/node/1801","تصویرگری","گزیدهٔ منابع",[100],"Ulmo, Lord of Waters, Commands Tuor | The Laurelin Archives",542,703,""],"zb2_3":["اولمو","https://tolkiengateway.net/w/images/b/b7/Anke_Ei%C3%9Fmann_-_The_Lord_of_the_Waters.jpg","https://tolkiengateway.net/wiki/File%3AAnke_Ei%C3%9Fmann_-_The_Lord_of_the_Waters.jpg","تصویرگری","گزیدهٔ منابع",[100],"File:Anke Eißmann - The Lord of the Waters.jpg - Tolkien Gateway",850,652,""],"zb2_4":["اولمو","https://www.valinor.com.br/forum/proxy.php?hash=d6c08044c7683de1037ffa682b01e17b&image=http%3A%2F%2Fimg-fan.theonering.net%2Frolozo%2Fimages%2Fgarland%2Fulmo.jpg","https://www.valinor.com.br/forum/topico/ilustracoes-por-j-r-r-tolkien.88656/page-2","تصویرگری","گزیدهٔ منابع",[100],"Ilustrações por J.R.R. Tolkien | Page 2 | Fórum Valinor",1050,1126,""],"zb20_1":["ائارندیل","https://i.pinimg.com/originals/ef/42/9c/ef429ce7aec6456a76f294841e7465b7.jpg","https://www.pinterest.com/pin/766034217847255751/","تصویرگری","گزیدهٔ منابع",[118],"“Eärendil the Mariner sat at the helm, glistening with dust of elven-gems, and the Silmaril was bound upon his brow.… | Middle earth art, Tolkien elves, Tolkien art",840,1250,""],"zb20_2":["ائارندیل","https://i.pinimg.com/originals/1e/25/ce/1e25cec76c7708dddd4a8fa5be49d6fd.jpg","https://www.pinterest.com/pin/235453886746490801/","تصویرگری","گزیدهٔ منابع",[118],"Earendil in Vingilot at Sunset | Valinor, Middle earth, Tolkien",1050,740,""],"zb20_3":["ائارندیل","https://static.wixstatic.com/media/5ce50b_aee63274eafb4b2d96ff5e2911a7100e~mv2.jpg/v1/fill/w_565%2Ch_800%2Cal_c%2Cq_85%2Cenc_avif%2Cquality_auto/5ce50b_aee63274eafb4b2d96ff5e2911a7100e~mv2.jpg","https://dellecosenascoste.wixsite.com/home/post/tolkien-elwing-ed-e%C3%A4rendil-evasione-perdono-eucatastrofe","تصویرگری","گزیدهٔ منابع",[118],"Tolkien, Elwing ed Eärendil | Evasione, perdono, “eucatastrofe”",565,800,""],"zb20_4":["ائارندیل","https://tolkiengateway.net/w/images/thumb/8/86/Mat%C4%9Bj_%C4%8Cadil_-_The_Star_of_Earendil.jpg/600px-Mat%C4%9Bj_%C4%8Cadil_-_The_Star_of_Earendil.jpg","https://tolkiengateway.net/wiki/E%C3%A4rendil","تصویرگری","گزیدهٔ منابع",[118],"Eärendil - Tolkien Gateway",600,601,""],"zb21_1":["تورین","https://i.pinimg.com/736x/78/f4/bc/78f4bcebf87f11c7022afe338bb0115b.jpg","https://www.pinterest.com/pin/459719074462807832/","تصویرگری","گزیدهٔ منابع",[119],"ELDAMAR | Tolkien, Tolkien art, Jrr tolkien",640,800,""],"zb21_2":["تورین","https://hobbylark.com/.image/c_fill%2Cw_1200%2Ch_900%2Cg_faces%3Acenter/MTc0NDQ4MTUzMDExOTU1MzM0/middle-earth-profiles-turin.jpg","https://hobbylark.com/fandoms/Middle-earth-Profiles-Turin","تصویرگری","گزیدهٔ منابع",[119],"Middle-Earth Profiles: Turin (\"Children of Hurin\") - HobbyLark",500,375,""],"zb21_3":["تورین","https://i.pinimg.com/originals/9b/a1/e0/9ba1e0c7515392161620834fcf17d02c.jpg","https://www.pinterest.com/pin/511580838915986548/","تصویرگری","گزیدهٔ منابع",[119],"Here goes a \"Silmarillion\" picspam! :D This one: \"Turin Turambar\" | Tolkien art, Tolkien, Turin",630,1000,""],"zb21_4":["تورین","https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/07239186-009d-4f88-a220-66858325a990/d7l4h37-74c6bf0d-d2e6-4501-9a8d-997ee1b87922.jpg/v1/fill/w_1024%2Ch_1592%2Cq_75%2Cstrp/turin_turambar_and_the_dragon_helm_by_artigas_d7l4h37-fullview.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9MTU5MiIsInBhdGgiOiIvZi8wNzIzOTE4Ni0wMDlkLTRmODgtYTIyMC02Njg1ODMyNWE5OTAvZDdsNGgzNy03NGM2YmYwZC1kMmU2LTQ1MDEtOWE4ZC05OTdlZTFiODc5MjIuanBnIiwid2lkdGgiOiI8PTEwMjQifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uub3BlcmF0aW9ucyJdfQ.D-ex0BmpNvcQFkDfQZIBzKWZ3NReXhSyOEvupFYmDtM","https://www.deviantart.com/artigas/art/Turin-Turambar-and-the-Dragon-Helm-458743939","تصویرگری","گزیدهٔ منابع",[119],"Turin Turambar and the Dragon Helm by Artigas on DeviantArt",804,1250,""],"zb22_0":["هورین","https://substackcdn.com/image/fetch/%24s_%21VUEb%21%2Cw_1200%2Ch_675%2Cc_fill%2Cf_jpg%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Cg_auto/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fd82f84a8-a261-48cb-8c7d-d53a55c7bb88_800x800.jpeg","https://www.jrrjokien.com/p/darkness-falls-on-the-house-of-hurin","تصویرگری","گزیدهٔ منابع",[120],"Darkness Falls on the House of Húrin  - by JRR Jokien",800,450,""],"zb22_1":["هورین","https://seanmmcbride.com/wp-content/uploads/2022/08/morgoth_punishes_hurin1.jpg?w=622","https://seanmmcbride.com/2022/08/18/blind-read-through-j-r-r-tolkien-the-silmarillion-of-the-ruin-of-doriath-part-1/","تصویرگری","گزیدهٔ منابع",[120],"Blind Read Through: J.R.R. Tolkien; The Silmarillion, Of The Ruin of Doriath, Part 1 | Sean McBride",622,746,""],"zb22_2":["هورین","https://hobbylark.com/.image/c_fill%2Cw_1200%2Ch_1200%2Cg_faces%3Acenter/MTc0NDQ4Mzc1NTQ0OTQ4MzU4/middle-earth-profiles-hurin.jpg","https://hobbylark.com/fandoms/Middle-Earth-Profiles-Hurin","تصویرگری","گزیدهٔ منابع",[120],"Middle-earth Profiles: Hurin - HobbyLark",564,797,""],"zb22_4":["هورین","https://i.pinimg.com/736x/04/98/60/049860a0cc7870bafbe0e71e729fdfbb.jpg?nii=t","https://www.pinterest.com/pin/7036943153482502/","تصویرگری","گزیدهٔ منابع",[120],"Morgoth Shows Hurin His Children's Destruction by Denis Gordeev | Tolkien art, Tolkien artwork, Middle earth art",703,1000,""],"zb23_0":["ملیان","https://images.squarespace-cdn.com/content/v1/5fbc4a62c2150e62cfcb09aa/09c8f28c-1cf4-4ee5-ab77-73d53fe872d5/song_of_melian_by_arianaeldarion_df692vm-fullview.jpg?format=1000w","https://www.cultureslate.com/explained/a-guide-to-the-lesser-known-maiar-in-middle-earth","تصویرگری","گزیدهٔ منابع",[121],"A Guide To The Lesser-Known Maiar In Middle-earth — CultureSlate",700,394,""],"zb23_1":["ملیان","https://i.pinimg.com/originals/42/fb/09/42fb091ea66d06cef6418cea5d905e4d.jpg","https://uk.pinterest.com/pin/9570217944148520/","تصویرگری","گزیدهٔ منابع",[121],"Nan Elmoth, a starlit wood in Middle-earth, where Elwë (later named Elu Thingol), lord of the Teleri (later named the Sindar), meets… | Tolkien art, Tolkien, Artist",490,718,""],"zb23_2":["ملیان","https://4.bp.blogspot.com/-hlWUJe8beZk/WUwgbjAC6YI/AAAAAAAABQE/6yGuga6kKLcQDPynqIjcTCUJRj-BAxIkgCLcBGAs/s1600/Under%2Bthe%2BStarsbyLiigaKlavina.jpg","https://theredbooknews.blogspot.com/2017/07/of-thingol-and-melian.html","تصویرگری","گزیدهٔ منابع",[121],"The Red Book: Of Thingol and Melian",750,1064,""],"zb23_4":["ملیان","https://i.pinimg.com/originals/51/6c/d8/516cd849dde843d7d31ce2e434a2a3f1.jpg","https://www.pinterest.com/pin/550072541961451060/","تصویرگری","گزیدهٔ منابع",[121],"Making the Girdle of Melian by steamey on deviantART <--- I like this | Tolkien, Middle earth, Tolkien art",878,700,""],"zb24_0":["گوندولین","https://images.squarespace-cdn.com/content/600c4409f694483df73bbf66/1618939774573-ZL0PEIENN4PET69ITTFZ/the_fall_of_gondolin_cover.jpg?content-type=image%2Fjpeg","https://www.dappledthings.org/deep-down-things/14248/the-fall-of-gondolin-book-review","تصویرگری","گزیدهٔ منابع",[122],"The Fall of Gondolin: Book Review — Dappled Things",1050,935,""],"zb24_1":["گوندولین","https://tolkiengateway.net/w/images/thumb/f/f9/Ted_Nasmith_-_Tuor_Reaches_the_Hidden_City_of_Gondolin.jpg/1200px-Ted_Nasmith_-_Tuor_Reaches_the_Hidden_City_of_Gondolin.jpg","https://tolkiengateway.net/wiki/Main_Page","تصویرگری","گزیدهٔ منابع",[122],"Tolkien Gateway",1050,711,""],"zb24_2":["گوندولین","https://vignette.wikia.nocookie.net/lotr/images/8/83/BattleforGondolin.jpg/revision/latest?cb=20070602124101","https://phuulishfellow.wordpress.com/2018/08/28/tolkienian-speculative-guessing-iii-time-flows-still-at-the-iron-hill/","تصویرگری","گزیدهٔ منابع",[122],"Tolkienian Speculative Guessing III: Time Flows Still at the Iron Hill | A Phuulish Fellow",836,588,""],"zb24_3":["گوندولین","https://i.pinimg.com/originals/6a/a0/e0/6aa0e05f6140ef65a6e6884725c433bd.jpg","https://www.pinterest.com/pin/huor-and-hurin-approaching-gondolin-detail-donato-giancola--350084571008990001/","تصویرگری","گزیدهٔ منابع",[122],"Huor and Hurin approaching Gondolin - Fantasy Castle Art",1000,1041,""],"zb25_1":["دوریات","https://i.pinimg.com/originals/36/b5/cc/36b5cc7bf0aa7f38176433a2d9b1bf87.jpg","https://www.pinterest.com/pin/116460340337356442/","تصویرگری","گزیدهٔ منابع",[123],"The court of Thingol and Melian of Doriath | Tolkien, Tolkien art, Tolkien elves",959,900,""],"zb26_0":["آنگباند","https://miro.medium.com/v2/1%2AlpjAfxehoHIRZNOY4LDJ_A.jpeg","https://medium.com/%40alejandro.orradre/inside-middle-earth-angband-b5f94ceba479","تصویرگری","گزیدهٔ منابع",[124],"Inside Middle-earth — Angband. Melkor’s fortress is a mirror of… | by Alejandro Orradre | Medium",739,1007,""],"zb26_1":["آنگباند","https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/8f4523ca-011e-47c2-bab5-412d4885b777/d5n21zq-8491a22f-933c-4c7c-a091-afecc1bb883e.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi84ZjQ1MjNjYS0wMTFlLTQ3YzItYmFiNS00MTJkNDg4NWI3NzcvZDVuMjF6cS04NDkxYTIyZi05MzNjLTRjN2MtYTA5MS1hZmVjYzFiYjg4M2UuanBnIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0._1-_ENxg4S2RWlSbCaGuWsrsNI6C3X9aVTjQUnqb_Ck","https://www.deviantart.com/stirzocular/art/Angband-341057942","تصویرگری","گزیدهٔ منابع",[124],"Angband by Stirzocular on DeviantArt",1050,669,""],"zb26_4":["آنگباند","https://img.goodfon.com/original/1920x1080/1/e9/silmarillion-morgoth-orcs-angband.jpg","https://www.goodfon.com/fantasy/wallpaper-download-1920x1080-silmarillion-morgoth-orcs-angband.html","تصویرگری","گزیدهٔ منابع",[124],"Download wallpaper Angband, Silmarillion, orcs, Morgoth, section fantasy in resolution 1920x1080",1050,591,""],"zb27_0":["بلریاند","https://tolkiengateway.net/w/images/thumb/f/f2/Christopher_Tolkien_-_Map_of_Beleriand.jpeg/1200px-Christopher_Tolkien_-_Map_of_Beleriand.jpeg","https://tolkiengateway.net/w/index.php?section=1&title=Map_of_Beleriand_and_the_Lands_to_the_North","تصویرگری","گزیدهٔ منابع",[125],"Map of Beleriand and the Lands to the North - Tolkien Gateway",1050,785,""],"zb27_1":["بلریاند","https://www.tolkiendil.com/_media/galerie/legrand_pascal/carte_du_beleriand_legrand_pascal.jpg?w=600","https://www.tolkiendil.com/galerie/legrand_pascal/carte_du_beleriand","تصویرگری","گزیدهٔ منابع",[125],"Carte du Beleriand – Pascal Legrand - Tolkiendil",600,426,""],"zb27_2":["بلریاند","https://pictures.abebooks.com/inventory/31843173045.jpg","https://www.abebooks.co.uk/Map-Beleriand-Lands-North-vibrant-found/31843173045/bd","تصویرگری","گزیدهٔ منابع",[125],"The Map of Beleriand and the Lands to the North - A vibrant map of Beleriand, found in northwest Middle-Earth. by John Howe: Fine (1999) | Curtis Wright Maps",1050,1055,""],"zb27_3":["بلریاند","https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/b2cfcec5-fb53-4778-a840-8e282d24aea9/dez3erq-e1e12e55-0fc7-4a99-b120-7ddeadbbb2b4.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi9iMmNmY2VjNS1mYjUzLTQ3NzgtYTg0MC04ZTI4MmQyNGFlYTkvZGV6M2VycS1lMWUxMmU1NS0wZmM3LTRhOTktYjEyMC03ZGRlYWRiYmIyYjQuanBnIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.xxx0ttO8Nc_7PnrKJF_CDbMrjVTm1oiJ8Upz1mkGrCk","https://www.deviantart.com/helm1892/art/Map-of-Beleriand-905472134","تصویرگری","گزیدهٔ منابع",[125],"Map of Beleriand by Helm1892 on DeviantArt",1050,788,""],"zb27_4":["بلریاند","https://images.squarespace-cdn.com/content/v1/5898d692b3db2ba7b8e2d1f6/1615482367616-UG105OG4ZZ25HXURRE3W/beleriand___realms_by_sirielle_d6sbdtk.jpg","https://www.teawithtolkien.com/blog/quentasilm14","تصویرگری","گزیدهٔ منابع",[125],"Guide to The Silmarillion: Of Beleriand and Its Realms (Ch. 14) — Tea with Tolkien",1050,742,""],"zb3_0":["آئوله","https://4.bp.blogspot.com/_Oo6XSrC5ESU/TAfhIbVBy4I/AAAAAAAAAB0/BNI6CCqVIVU/s1600/Aule_the_Destroyer.jpg","https://raduzlati.com/tolkien-elves/gods/aule/","تصویرگری","گزیدهٔ منابع",[101],"Radu Zlati  |  Aulë",875,1250,""],"zb3_2":["آئوله","https://i.pinimg.com/originals/df/39/02/df39022290a525ad124be24c08057be5.jpg","https://www.pinterest.com/pin/289919294754087785/","تصویرگری","گزیدهٔ منابع",[101],"Aule // by カメハメ Kamehame | Jrr tolkien, Tolkien art, Tolkien books",500,707,""],"zb3_3":["آئوله","https://images.artwanted.com/large/69/13262_98969.jpg","https://www.artwanted.com/imageview.cfm?id=102699","تصویرگری","گزیدهٔ منابع",[101],"Aule creates Dwarfs by Nenad Pantic  | ArtWanted.com",458,600,""],"zb3_4":["آئوله","https://lukewarm-water.neocities.org/pictures/tolkien/Aule.png","https://lukewarm-water.neocities.org/tolkien","تصویرگری","گزیدهٔ منابع",[101],"Tolkien",572,711,""],"zb36_0":["فیلی","https://i.pinimg.com/1200x/6e/08/32/6e0832d87cbc32f758f69f593d24083e.jpg","https://www.pinterest.com/pin/558235316307159658/","اقتباس","گزیدهٔ منابع",[263],"Cutie Fili | The hobbit, The hobbit movies, Middle earth",635,960,""],"zb36_2":["فیلی","https://fwcdn.pl/fcp/32/17/343217/12584.1.jpg","https://www.filmweb.pl/character/F%C3%ADli-116","اقتباس","گزیدهٔ منابع",[263],"Fíli | Zobacz Postać | - Władca Pierścieni - Filmweb",749,800,""],"zb37_0":["کیلی","https://vignette.wikia.nocookie.net/lotr/images/b/be/K%C3%ADli.jpg/revision/latest?cb=20130715160519&path-prefix=de","https://lotr.fandom.com/de/wiki/K%C3%ADli","اقتباس","گزیدهٔ منابع",[264],"Kíli | Der Herr der Ringe Wiki | Fandom",526,725,""],"zb37_1":["کیلی","https://images.wcdn.co.il/f_auto%2Cq_auto%2Cw_1200%2Ct_54/1/5/4/4/1544014-46.jpg","https://e.walla.co.il/item/2702704","اقتباس","گزیدهٔ منابع",[264],"\"ההוביט: מפלתו של סמאוג\" סובל מבעיות - אבל מפצה בדרקון מדהים - וואלה תרבות",1050,589,""],"zb37_2":["کیلی","https://img.buzzfeed.com/buzzfeed-static/static/2022-04/16/5/asset/ca0446b8f0e6/sub-buzz-990-1650085980-34.jpg?downsize=900%3A%2A&output-format=auto&output-quality=auto","https://www.buzzfeed.com/iamreagan/ranking-middle-earth-boys-by-attractiveness-22i59fr0ak","اقتباس","گزیدهٔ منابع",[264],"Ranking Middle Earth Men By Attractiveness",632,488,""],"zb37_3":["کیلی","https://fwcdn.pl/fcp/32/17/343217/12583.1.jpg","https://www.filmweb.pl/character/K%C3%ADli-114","اقتباس","گزیدهٔ منابع",[264],"Kíli | Zobacz Postać | - Władca Pierścieni - Filmweb",749,800,""],"zb37_4":["کیلی","https://i.pinimg.com/originals/bb/f3/41/bbf3410fb279a517a2eac8ad28c54d21.jpg","https://www.pinterest.com/pin/kili-durin-3--18858892181874565/","اقتباس","گزیدهٔ منابع",[264],"Pinterest | The hobbit movies, Kili hobbit, The hobbit",1050,1238,""],"zb38_1":["دوالین","https://img.netzwelt.de/dw1200_dh900_sw0_sh0_sx0_sy0_sr4x3_nu2/picture/original/2024/02/hobbit-dwalin-396367.jpg","https://www.netzwelt.de/serien/herr-ringe-serie/237499-herr-ringe-zwergen-hobbit-passiert-31122024.html","اقتباس","گزیدهٔ منابع",[265],"Der Herr der Ringe: Was ist nach \"Der Hobbit\" mit Thorins Zwergen geschehen? | NETZWELT",1050,788,""],"zb38_2":["دوالین","https://m.media-amazon.com/images/M/MV5BMTg4Mzc4MjEzM15BMl5BanBnXkFtZTcwNDk3MTY0OA%40%40._V1_.jpg","https://www.imdb.com/title/tt0903624/characters/nm0574615/","اقتباس","گزیدهٔ منابع",[265],"The Hobbit: An Unexpected Journey (2012) - Graham McTavish as Dwalin - IMDb",1050,700,""],"zb38_3":["دوالین","https://cloudfront-ap-southeast-2.images.arcpublishing.com/nzme/IR4CP3ZIUNB3TO2P7XMTX4JIDI.jpg","https://www.nzherald.co.nz/entertainment/the-hobbit-dwalin-pretty-tall-for-a-thigh-height/I5BKGL5XVPUSNN6SNZO3BQA66Y/","اقتباس","گزیدهٔ منابع",[265],"The Hobbit: Dwalin pretty tall for a thigh height - NZ Herald",1050,700,""],"zb38_4":["دوالین","https://vignette.wikia.nocookie.net/lotr/images/1/1c/Dwalin.jpg/revision/latest?cb=20110721164155&path-prefix=de","https://de.lotr.wikia.com/wiki/Dwalin","اقتباس","گزیدهٔ منابع",[265],"Dwalin | Der Herr der Ringe Wiki | Fandom",737,1001,""],"zb39_0":["اویین","https://fwcdn.pl/fcp/32/17/343217/12589.1.jpg","https://www.filmweb.pl/character/%C3%93in-122","اقتباس","گزیدهٔ منابع",[266],"Óin | Zobacz Postać | - Władca Pierścieni - Filmweb",750,800,""],"zb39_4":["اویین","https://media.vanityfair.com/photos/54caacdd494254fc09969e57/master/w_1024%2Cc_limit/image.jpg","https://www.vanityfair.com/hollywood/photos/2013/02/the-hobbit-oscar-yak-hair-beard?srsltid=AfmBOoo4JCicPzBaVWtRDlNeXK5uLw6haUU_PVeJIcc2H5u-zxEqTeV0","اقتباس","گزیدهٔ منابع",[266],"Photos: Creating The Hobbit’s Oscar-Nominated Yak Beards, Hand-Painted Blood Vessels, and Glowing Elf-Skin Makeup | Vanity Fair",1024,683,""],"zb4_0":["یاوانا","https://vignette.wikia.nocookie.net/lotr/images/c/c7/Yavanna_the_Queen_of_the_Earth_by_Sedeptra.jpg/revision/latest?cb=20141126090821","https://libraryofamoonchild.wordpress.com/2018/01/28/tolkienovi-valari-tolkiens-valar/","تصویرگری","گزیدهٔ منابع",[102],"Tolkienovi Valari  — Tolkien’s Valar – Library of a Moon Child",831,962,""],"zb4_1":["یاوانا","https://i.pinimg.com/originals/82/b5/9e/82b59e3a0d4f761b58d2c48ada7a4789.jpg","https://www.pinterest.com/pin/yavanna-queen-of-the-earth-rene-gross--669277194651240900/","تصویرگری","گزیدهٔ منابع",[102],"\"Yavanna, Queen of the Earth\" by Rene Gross | Tolkien art, Lotr art, Middle earth art",833,1250,""],"zb4_2":["یاوانا","https://i.pinimg.com/736x/0c/41/67/0c41672c14fcd0f87eb3edc759b72f68.jpg","https://www.pinterest.com/pin/the-two-trees-of-valinor-by-wavesheep--598908450416138727/","تصویرگری","گزیدهٔ منابع",[102],"The two trees of Valinor by wavesheep | Lotr art, Middle earth art, Tolkien art",644,870,""],"zb4_3":["یاوانا","https://i.pinimg.com/originals/39/12/81/391281158726b0174f7adc242e630737.jpg","https://www.pinterest.com/pin/117586240246891005/","تصویرگری","گزیدهٔ منابع",[102],"Yavanna | Orta dünya, Dünya, Ordu",576,720,""],"zb4_4":["یاوانا","https://i.pinimg.com/originals/6b/fa/f1/6bfaf1ff9cb1476176b7389b365a6c2e.jpg","https://www.pinterest.com/pin/yavanna-kementari-by-zhaana-on-deviantart--694680311290925223/","تصویرگری","گزیدهٔ منابع",[102],"Yavanna Kementari by ~Zhaana on deviantART | Fantasy art, Tolkien, Art",833,1250,""],"zb40_0":["دوری","https://fwcdn.pl/fcp/32/17/343217/12586.1.jpg","https://www.filmweb.pl/character/Dori-117","اقتباس","گزیدهٔ منابع",[267],"Dori | Zobacz Postać | - Władca Pierścieni - Filmweb",749,800,""],"zb41_0":["نوری دورف","https://m.media-amazon.com/images/M/MV5BMTU1Nzk5NjI1MV5BMl5BanBnXkFtZTcwMTg4MTY0OA%40%40._V1_.jpg","https://www.imdb.com/name/nm0112400/mediaviewer/rm1285138688/","اقتباس","گزیدهٔ منابع",[268],"Jed Brophy",1024,768,""],"zb41_2":["نوری دورف","https://entertainmentphile.wordpress.com/wp-content/uploads/2012/09/hr_the_hobbit-_an_unexpected_journey_53.jpeg?w=680","https://entertainmentphile.wordpress.com/2012/09/11/new-photos-from-the-hobbit-an-unexpected-journey-including-first-look-at-lee-pace-as-legolas-dad-plus-more-pictures-of-thorin-oakenshield-bilbo-baggins-and-the-company-of-dwarves/hr_the_hobbit-_an_unexpected_journey_53/","اقتباس","گزیدهٔ منابع",[268],"The Hobbit: An Unexpected Journey Fili, Nori and Ori | Entertainment Phile",680,478,""],"zb41_3":["نوری دورف","https://www.heyuguys.com/images/2011/07/The-Hobbit-Dwarves.jpg","https://www.heyuguys.com/first-look-at-the-hobbits-dwarves/","اقتباس","گزیدهٔ منابع",[268],"First Look at The Hobbit's Dwarves - HeyUGuys",1000,1250,""],"zb41_4":["نوری دورف","https://tolkien-intheeyesofsirpj.weebly.com/uploads/1/6/9/8/16988074/8340868_orig.jpg","https://tolkien-intheeyesofsirpj.weebly.com/jed-brophy.html","اقتباس","گزیدهٔ منابع",[268],"Jed Brophy - Tolkien, In The Eyes of Sir Peter Jackson",1050,724,""],"zb42_0":["اوری","https://fwcdn.pl/fcp/32/17/343217/12588.1.jpg","https://www.filmweb.pl/character/Ori-121","اقتباس","گزیدهٔ منابع",[269],"Ori | Zobacz Postać | - Władca Pierścieni - Filmweb",749,800,""],"zb42_1":["اوری","https://i.pinimg.com/originals/f7/d3/92/f7d392bf7850b7c70303cf1653c2545d.jpg","https://www.pinterest.com/pin/551057704376747475/","اقتباس","گزیدهٔ منابع",[269],"The Hobbit: The Battle of the Five Armies – Official Movie Site | The hobbit characters, The hobbit movies, The hobbit",800,1185,""],"zb42_2":["اوری","https://3.bp.blogspot.com/-LID-vfNZNGk/UO5fw4Y-dlI/AAAAAAAAI_8/CVpFi122GN4/s1600/TheHobbit_Dori_Nori_Ori.jpg","https://blockscreeningreviews.blogspot.com/2012/12/the-hobbit-unexpected-journeys-gallery_25.html","اقتباس","گزیدهٔ منابع",[269],"Movie Buff's Reviews: “THE HOBBIT: AN UNEXPECTED JOURNEY’S” GALLERY OF CHARACTERS:",600,400,""],"zb42_3":["اوری","https://vignette.wikia.nocookie.net/lotr/images/8/81/Ori.jpeg/revision/latest?cb=20130205205637","https://www.quotev.com/story/11022886/Orc-Slayer-Hobbit/2","اقتباس","گزیدهٔ منابع",[269],"A Dwarven Dinner ~ 1 | Orc-Slayer || Hobbit || | Quotev",647,893,""],"zb43_1":["بیفور","https://vignette.wikia.nocookie.net/eldragonverde/images/b/b5/Bifur.jpg/revision/latest?cb=20121231144058&path-prefix=es","https://esdla.wikia.com/wiki/Bifur","اقتباس","گزیدهٔ منابع",[270],"Bifur | Tolkienpedia | Fandom",748,725,""],"zb43_2":["بیفور","https://images.virgula.me/2011/07/14/256111.jpg","https://virgula.me/tvecinema/conheca-bofur-bombur-e-bifur-mais-tres-anoes-de-o-hobbit/","اقتباس","گزیدهٔ منابع",[270],"Conheça Bofur, Bombur e Bifur, mais três anões de O Hobbit – Vírgula",630,495,""],"zb43_4":["بیفور","https://3.bp.blogspot.com/-X7--gyf73sI/TjoVSSAVFGI/AAAAAAAABmE/vpl4asNAunE/s1600/bifur.jpg","https://lexicopia.blogspot.com/2010/10/cast-of-hobbit.html","اقتباس","گزیدهٔ منابع",[270],"Lexicopia: The Cast of The Hobbit",521,727,""],"zb44_0":["بوفور","https://img.netzwelt.de/dw1200_dh900_sw0_sh0_sx0_sy0_sr4x3_nu2/picture/original/2024/02/hobbit-bofur-396400.jpg","https://www.netzwelt.de/serien/herr-ringe-serie/237499-herr-ringe-zwergen-hobbit-passiert-31122024.html","اقتباس","گزیدهٔ منابع",[271],"Der Herr der Ringe: Was ist nach \"Der Hobbit\" mit Thorins Zwergen geschehen? | NETZWELT",1050,788,""],"zb44_3":["بوفور","https://i.pinimg.com/736x/35/ee/47/35ee47e5ac5a68e492dc64ab00388ca4.jpg","https://www.pinterest.com/pin/bofur-on-tumblr--219057969351310189/","اقتباس","گزیدهٔ منابع",[271],"bofur on Tumblr | The hobbit, James nesbitt, Hobbit an unexpected journey",500,667,""],"zb44_4":["بوفور","https://i.pinimg.com/564x/43/b8/5a/43b85a134e1e10ef3189e0451522e999.jpg","https://www.pinterest.com/pin/586805026426917052/","اقتباس","گزیدهٔ منابع",[271],"Pin on James Nesbitt",500,632,""],"zb45_0":["بومبور","https://vignette.wikia.nocookie.net/pjhobbitfilms/images/f/fd/Bombur.png/revision/latest?cb=20170325235603","https://pjhobbitfilms.wikia.com/wiki/Bombur","اقتباس","گزیدهٔ منابع",[272],"Bombur | Peter Jackson's The Hobbit Wiki | Fandom",900,900,""],"zb45_2":["بومبور","https://fwcdn.pl/fcp/32/17/343217/12593.1.jpg","https://www.filmweb.pl/character/Bombur-219","اقتباس","گزیدهٔ منابع",[272],"Bombur | Zobacz Postać | - Władca Pierścieni - Filmweb",749,800,""],"zb45_3":["بومبور","https://m.media-amazon.com/images/M/MV5BMTc5ODA5ODUxMF5BMl5BanBnXkFtZTcwOTA3MTY0OA%40%40._V1_.jpg","https://www.imdb.com/title/tt0903624/mediaviewer/rm2224597248/","اقتباس","گزیدهٔ منابع",[272],"The Hobbit: An Unexpected Journey (2012)",1050,700,""],"zb46_0":["بئورن","https://images.aftonbladet-cdn.se/v2/images/cd691bd4-c843-44c8-ac8d-7ad302e2dee7?fit=crop&format=auto&h=1200&q=50&s=0ab80e65ef17bc824eed77d872b599e0a48d380d&w=1200","https://www.aftonbladet.se/nojesbladet/film/a/Ql80Oq/persbrandt-syns-bara-i-en-kort-hobbit-scen","اقتباس","گزیدهٔ منابع",[273],"Persbrandt syns bara\ni en kort Hobbit-scen",1045,1045,""],"zb46_1":["بئورن","https://tolkiengateway.net/w/images/thumb/a/a7/The_Hobbit_-_The_Desolation_of_Smaug_-_Beorn.jpg/1200px-The_Hobbit_-_The_Desolation_of_Smaug_-_Beorn.jpg","https://tolkiengateway.net/wiki/File%3AThe_Hobbit_-_The_Desolation_of_Smaug_-_Beorn.jpg","اقتباس","گزیدهٔ منابع",[273],"File:The Hobbit - The Desolation of Smaug - Beorn.jpg - Tolkien Gateway",941,1250,""],"zb46_3":["بئورن","https://svd.vgc.no/v2/images/45a0ff32-4e18-4477-ac29-0aa6401ca120?q=80&s=a0f21cbb4ff1f01731754a3a4ee8e5fed7cd774e&upscale=true&w=1200","https://www.svd.se/a/e6985ee9-2150-30b3-8ed7-a852313b20ca/persbrandt-bortklippt-igen-ur-hobbit","اقتباس","گزیدهٔ منابع",[273],"Persbrandt bortklippt igen ur ”Hobbit”",1050,698,""],"zb46_4":["بئورن","https://m.media-amazon.com/images/M/MV5BYTZhNGM2MGItZTZkYS00OTFjLTllMjEtNjdmOGY3Y2FhOGJiXkEyXkFqcGc%40._V1_.jpg","https://www.imdb.com/title/tt1170358/characters/nm0675409/","اقتباس","گزیدهٔ منابع",[273],"The Hobbit: The Desolation of Smaug (2013) - Mikael Persbrandt as Beorn - IMDb",1050,438,""],"zb47_1":["آزوگ","https://atolkienistperspective.files.wordpress.com/2013/12/azog.jpg","https://www.reddit.com/r/lotr/comments/456dye/the_story_behind_why_azog_was_completely_cgi_in/","اقتباس","گزیدهٔ منابع",[274],"The story behind why Azog was completely CGI in The Hobbit : r/lotr",988,640,""],"zb47_2":["آزوگ","https://tolkiengateway.net/w/images/6/67/The_Hobbit_%28film_series%29_-_Warg_Matriarch_and_Azog.png","https://www.narodnatribuna.info/lists/t/the-hobbit-azog-wallpaper/","اقتباس","گزیدهٔ منابع",[274],"The Hobbit Azog Wallpaper 1920x1080",1050,700,""],"zb47_3":["آزوگ","https://3.bp.blogspot.com/-lQXNhXPS2Ys/VWn4f-LA8dI/AAAAAAAAGog/sBhzrOZixUs/s1600/2.jpg","https://malvadito.blogspot.com/2015/06/azog-el-profanador.html","اقتباس","گزیدهٔ منابع",[274],"Malvaditos: Azog el Profanador",1050,495,""],"zb48_1":["بولگ","https://cdn.alfabetajuega.com/alfabetajuega/2024/10/2016032719411156834.jpg","https://alfabetajuega.com/cine/el-senor-de-los-anillos-los-8-orcos-mas-aterradores-de-la-franquicia","اقتباس","گزیدهٔ منابع",[275],"El Señor de los Anillos: los 8 orcos más aterradores de la franquicia",1050,590,""],"zb49_0":["پادشاه گابلین","https://cdn.shopify.com/s/files/1/0925/6855/1799/files/rey-trasgo.jpg?v=1762278923","https://tierramedia.net/blogs/blog/diferencias-orcos-trasgos-uruk-hai","اقتباس","گزیدهٔ منابع",[276],"Las diferencias entre los Orcos, Trasgos y Uruk-Hai\n – Tierra Media",1050,655,""],"zb49_1":["پادشاه گابلین","https://www.cultture.com/pics/2024/11/15-iconic-lord-of-the-rings-monsters-explained-0.webp","https://www.cultture.com/15-monstruos-iconicos-de-el-senor-de-los-anillos-explicados","اقتباس","گزیدهٔ منابع",[276],"15 Monstruos Icónicos de El Señor de los Anillos, Explicados | Cultture",1050,525,""],"zb49_2":["پادشاه گابلین","https://m.media-amazon.com/images/M/MV5BMTQzZjhhZjctODEyMi00ZTRiLWI1ZjktM2I1NDM4YzJkYWUwXkEyXkFqcGc%40._V1_.jpg","https://www.imdb.com/title/tt0903624/characters/nm0402032/","اقتباس","گزیدهٔ منابع",[276],"The Hobbit: An Unexpected Journey (2012) - Barry Humphries as Great Goblin - IMDb",1050,438,""],"zb49_3":["پادشاه گابلین","https://images.spiderum.com/sp-images/1fd6991087fc11ee8bc49fba0772cd84.png","https://spiderum.com/bai-dang/Chapter-4-Over-hill-and-under-hill-kC8HhhPcJ7fa","اقتباس","گزیدهٔ منابع",[276],"Chapter 4: Over hill and under hill",1050,648,""],"zb49_4":["پادشاه گابلین","https://m.media-amazon.com/images/M/MV5BNWJhZDk5NzUtNjhjMi00MDUzLWJjOTItY2YxNjhiYzIwNGU5XkEyXkFqcGc%40._V1_.jpg","https://www.imdb.com/title/tt0903624/characters/nm0402032/","اقتباس","گزیدهٔ منابع",[276],"The Hobbit: An Unexpected Journey (2012) - Barry Humphries as Great Goblin - IMDb",1050,438,""],"zb5_0":["ماندوس","https://tolkiengateway.net/w/images/thumb/6/64/Anna_Kulisz_-_Valar_-_Mandos.jpg/640px-Anna_Kulisz_-_Valar_-_Mandos.jpg","https://tolkiengateway.net/wiki/File%3AAnna_Kulisz_-_Valar_-_Mandos.jpg","تصویرگری","گزیدهٔ منابع",[103],"File:Anna Kulisz - Valar - Mandos.jpg - Tolkien Gateway",640,640,""],"zb5_1":["ماندوس","https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/69ca6de6-9e24-44c4-8f93-53b414073cb5/dimyi6w-022ad853-d241-4a56-be97-a26ac609010d.jpg/v1/fill/w_894%2Ch_894%2Cq_70%2Cstrp/mandos__doomsman_of_the_valar_by_stfeanor_dimyi6w-pre.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9MTAyNCIsInBhdGgiOiJcL2ZcLzY5Y2E2ZGU2LTllMjQtNDRjNC04ZjkzLTUzYjQxNDA3M2NiNVwvZGlteWk2dy0wMjJhZDg1My1kMjQxLTRhNTYtYmU5Ny1hMjZhYzYwOTAxMGQuanBnIiwid2lkdGgiOiI8PTEwMjQifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uub3BlcmF0aW9ucyJdfQ.7XUDu6c2at3oy4r-zpE_bIjqQFQ1WlfbBK7VoQN11GU","https://www.deviantart.com/stfeanor/art/Mandos-Doomsman-of-the-Valar-1126952600","تصویرگری","گزیدهٔ منابع",[103],"Mandos, Doomsman of the Valar by stfeanor on DeviantArt",894,894,""],"zb5_3":["ماندوس","https://images.squarespace-cdn.com/content/v1/5fbc4a62c2150e62cfcb09aa/67fd04ea-9f78-4627-be1a-cb78be4ed655/d4sgtg7-430ab65a-9299-41c8-9e3d-c9c4bcda1a16.jpg","https://www.cultureslate.com/explained/a-guide-to-the-valar-in-middle-earth","تصویرگری","گزیدهٔ منابع",[103],"A Guide To The Valar In Middle-earth — CultureSlate",700,394,""],"zb51_0":["سیگرید","https://m.media-amazon.com/images/M/MV5BN2U5YTRiOTgtN2MyYS00NTFlLWEzMWUtNTU0NGJhMzYzYWE1XkEyXkFqcGc%40._V1_.jpg","https://www.imdb.com/title/tt2310332/characters/nm3955364/","اقتباس","گزیدهٔ منابع",[282],"The Hobbit: The Battle of the Five Armies (2014) - Peggy Nesbitt as Sigrid - IMDb",1024,672,""],"zb51_1":["سیگرید","https://www.theonering.net/torwp/2013/10/16/80723-bard-the-bowman-his-daughters-and-their-outfits/tumblr_muj97rlilq1rkwbfro2_1280/","https://www.theonering.net/torwp/2013/10/16/80723-bard-the-bowman-his-daughters-and-their-outfits/","اقتباس","گزیدهٔ منابع",[282],"Bard the Bowman, his daughters and their outfits",1023,676,""],"zb52_0":["تیلدا","https://m.media-amazon.com/images/M/MV5BYzliMmUyYWEtZTgyMC00ZjBkLWExZGMtNTdjYTY2MjVmZDE4XkEyXkFqcGc%40._V1_.jpg","https://www.imdb.com/title/tt1170358/characters/nm6131512/","اقتباس","گزیدهٔ منابع",[283],"The Hobbit: The Desolation of Smaug (2013) - Mary Nesbitt as Tilda - IMDb",1024,1024,""],"zb53_0":["گریما","https://parade.com/.image/w_3840%2Cq_auto%3Agood%2Cc_limit/MjAyODkxNDg0NTQwNzA3OTA4/Brad%2520Dourif%2520Then.jpg","https://parade.com/movies/lord-of-the-rings-cast-where-are-they-now","اقتباس","گزیدهٔ منابع",[345],"The Lord of the Rings Cast: Where Are They Now? - Parade",966,1250,""],"zb53_2":["گریما","https://www.looper.com/img/gallery/the-last-words-of-every-fallen-lord-of-the-rings-hero-and-villain/grma-wormtongue-goes-out-with-a-wimper-1600797224.jpg","https://www.looper.com/250650/the-last-words-of-every-fallen-lord-of-the-rings-hero-and-villain/","اقتباس","گزیدهٔ منابع",[345],"The Last Words Of Every Fallen Lord Of The Rings Hero And Villain",1000,563,""],"zb53_3":["گریما","https://i.pinimg.com/originals/50/57/f3/5057f3c920d6862763ba70930fa1070a.jpg","https://www.pinterest.com/pin/grima-wormtonguemy-favourite-actor-i-was-so-glad-that-he-was-part-of-lotr-as-soon-as-i-heard-that-brad-dourif-was-goi--269512358928019467/","اقتباس","گزیدهٔ منابع",[345],"Pin by Megan McGuire on Board of the Rings | The hobbit, Lord of the rings, Lotr",723,1250,""],"zb53_4":["گریما","https://m.media-amazon.com/images/M/MV5BZjA3MDA2MTAtNjVmOS00NzgyLTgxOTEtMmQyMDM5ZWYxYzAzXkEyXkFqcGc%40._V1_.jpg","https://www.imdb.com/title/tt0167261/characters/nm0000374/","اقتباس","گزیدهٔ منابع",[345],"The Lord of the Rings: The Two Towers (2002) - Brad Dourif as Wormtongue - IMDb",1050,436,""],"zb54_1":["تئودرد","https://media.rnztools.nz/rnz/image/upload/s--Dl6513Pe--/ar_16%3A10%2Cc_fill%2Cf_auto%2Cg_auto%2Cq_auto%2Cw_1050/v1732347097/4KG91RC_Theodred_2_jfif?_a=BACCd2AD","https://www.rnz.co.nz/news/national/534638/lord-of-the-rings-actor-paris-howe-strewe-jailed-on-sex-offender-register-for-abusing-girl","اقتباس","گزیدهٔ منابع",[343],"Lord of the Rings actor Paris Howe Strewe jailed, on sex offender register for abusing girl | RNZ News",1050,656,""],"zb54_2":["تئودرد","https://theonering.ru/_pu/2/16904199.png","https://theonering.ru/publ/1/1/28-1-0-292","اقتباس","گزیدهٔ منابع",[343],"Теодред",1050,461,""],"zb55_1":["هاما","https://m.media-amazon.com/images/M/MV5BMWVjMGFhN2QtNTRlMy00ZWYxLTgwNmItZDE5YTU3OWFmNTZmXkEyXkFqcGc%40._V1_.jpg","https://www.imdb.com/title/tt0167261/characters/nm0500237/","اقتباس","گزیدهٔ منابع",[346],"The Lord of the Rings: The Two Towers (2002) - John Leigh as Háma - IMDb",1050,440,""],"zb6_0":["وایره","https://images.pixels.com/images/artworkimages/medium/3/valar-vaire-anna-kulisz.jpg","https://anna-kulisz.pixels.com/featured/valar-vaire-anna-kulisz.html?product=greeting-card","تصویرگری","گزیدهٔ منابع",[104],"Valar - Vaire Greeting Card by Anna Kulisz Yoo",600,600,""],"zb6_1":["وایره","https://i.pinimg.com/736x/97/b0/67/97b067380cf0955e3e2ed494c3b4eb72.jpg","https://ca.pinterest.com/springglade/vair%C3%AB/","تصویرگری","گزیدهٔ منابع",[104],"10 Vairë ideas | tolkien art, the hobbit, tolkien",490,697,""],"zb6_3":["وایره","https://tolkienists.ru/images/gallery/41/172983313.jpg","https://tolkienists.ru/gallery/risunki_hudozhnikov/risunki_elena_chugunova/1066/","تصویرگری","گزیدهٔ منابع",[104],"Вайрэ - Елена Чугунова",467,650,""],"zb7_0":["ایرمو","https://tolkiengateway.net/w/images/a/a7/%C5%A0%C3%A1rka_%C5%A0korp%C3%ADkov%C3%A1_-_Irmo_in_the_gardens_of_Lorien.jpeg","https://tolkiengateway.net/w/index.php?title=File%3A%C5%A0%C3%A1rka_%C5%A0korp%C3%ADkov%C3%A1_-_Irmo_in_the_gardens_of_Lorien.jpeg","تصویرگری","گزیدهٔ منابع",[105],"File:Šárka Škorpíková - Irmo in the gardens of Lorien.jpeg - Tolkien Gateway",1050,1214,""],"zb7_1":["ایرمو","https://tolkienists.ru/images/gallery/56/922291257.jpg","https://tolkienists.ru/gallery/risunki_hudozhnikov/risunki_ekaterina_kovalevskaya/2887/","تصویرگری","گزیدهٔ منابع",[105],"Ирмо Лориэн - Екатерина Ковалевская",490,637,""],"zb7_3":["ایرمو","https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/130b45c7-f0d5-41a9-b9fd-200fb1ca1317/dfiw1u9-2b814b1f-341f-4264-8307-98146f854f17.jpg/v1/fit/w_414%2Ch_518%2Cq_70%2Cstrp/the_valar___irmo_by_snow_monster_dfiw1u9-414w.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi8xMzBiNDVjNy1mMGQ1LTQxYTktYjlmZC0yMDBmYjFjYTEzMTcvZGZpdzF1OS0yYjgxNGIxZi0zNDFmLTQyNjQtODMwNy05ODE0NmY4NTRmMTcuanBnIiwiaGVpZ2h0IjoiPD0xNjAwIiwid2lkdGgiOiI8PTEyODAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uud2F0ZXJtYXJrIl0sIndtayI6eyJwYXRoIjoiL3dtLzEzMGI0NWM3LWYwZDUtNDFhOS1iOWZkLTIwMGZiMWNhMTMxNy9zbm93LW1vbnN0ZXItNC5wbmciLCJvcGFjaXR5Ijo5NSwicHJvcG9ydGlvbnMiOjAuNDUsImdyYXZpdHkiOiJjZW50ZXIifX0.M8DeVzYoWydHgxSloSkJG6NMn-dFcwuxC0h6iSGMlhM","https://www.deviantart.com/snow-monster/art/The-Valar-Irmo-938721105","تصویرگری","گزیدهٔ منابع",[105],"The Valar - Irmo by Snow-Monster on DeviantArt",414,517,""],"zb8_0":["استه","https://tolkiengateway.net/w/images/6/62/%C5%A0%C3%A1rka_%C5%A0korp%C3%ADkov%C3%A1_-_Este_the_gentle.jpg","https://tolkiengateway.net/wiki/Est%C3%AB","تصویرگری","گزیدهٔ منابع",[106],"Estë - Tolkien Gateway",824,1250,""],"zb8_1":["استه","https://elfwine.narod.ru/gallery/valar/este_lo.jpg","https://elfwine.narod.ru/gallery/valar/valier.htm","تصویرگری","گزیدهٔ منابع",[106],"Валар",591,790,""],"zb8_3":["استه","https://tolkiengateway.net/w/images/0/0d/Olga_Kukhtenkova_-_Este.jpg","https://tolkiengateway.net/wiki/L%C3%B3rien_%28Valinor%29","تصویرگری","گزیدهٔ منابع",[106],"Lórien (Valinor) - Tolkien Gateway",600,1024,""],"zb9_0":["نیه‌نا","https://tolkiengateway.net/w/images/a/a8/Aerankai_-_Nienna.png","https://tolkiengateway.net/wiki/Nienna","تصویرگری","گزیدهٔ منابع",[107],"Nienna - Tolkien Gateway",600,900,""],"zb9_1":["نیه‌نا","https://i.pinimg.com/originals/30/aa/ae/30aaaecc86870ee27268f218fa589a86.jpg","https://www.pinterest.com/pin/nienna-lady-of-mercy-rene-gross--644507396701154813/","تصویرگری","گزیدهٔ منابع",[107],"\"Nienna, Lady of Mercy\" by Rene Gross | Middle earth art, Lotr art, Tolkien artwork",833,1250,""],"zb9_2":["نیه‌نا","https://elfwine.narod.ru/gallery/valar/nienna_high.jpg","https://elfwine.narod.ru/gallery/valar/valier.htm","تصویرگری","گزیدهٔ منابع",[107],"Валар",936,1250,""],"zb9_3":["نیه‌نا","https://i.pinimg.com/736x/d8/31/d0/d831d0236549f89e3bef594deb4ad816--gel-pens-middle-earth.jpg","https://www.pinterest.com/pin/529806343647821092/","تصویرگری","گزیدهٔ منابع",[107],"Nienna | Tolkien artwork, Tolkien art, Fantasy illustration",660,893,""],"zs100_1":["اولمو","https://i1.sndcdn.com/artworks-000106797679-o1315q-t1080x1080.jpg","https://soundcloud.com/pal_zoltan_illes/pzi-symphonic-tales-of-the-silmarillion-iii-ulmo-lord-of-the-waters-classicalepictolkien?in=arc-tarcza%2Fsets%2Fdnd-combat","تصویر مرتبط","منابع تصویری",[100],"Listen to pZi ~ Symphonic Tales Of The Silmarillion ~ III. Ulmo, Lord of the Waters [classical/epic/tolkien] by .Pal Zoltan Illes (pZi). in DND -Combat- playlist online for free on SoundCloud",1050,1050,""],"zs100_9":["اولمو","https://static.wikia.nocookie.net/lotr/images/8/85/Ulmo%2C_Kip_Rasm.JPG/revision/latest?cb=20230613234840","https://lotr.fandom.com/wiki/Ulmo","تصویر مرتبط","منابع تصویری",[100],"",1050,1224,""],"zs102_6":["یاوانا","https://tolkiengateway.net/w/images/1/15/Jenny_Dolfen_-_Fields_of_Gold.jpg","https://tolkiengateway.net/wiki/Pastures_of_Yavanna","تصویر مرتبط","منابع تصویری",[102],"Pastures of Yavanna - Tolkien Gateway",650,482,""],"zs102_8":["یاوانا","https://tolkiengateway.net/w/images/thumb/6/60/Jenny_Dolfen_-_Yavanna%2C_Giver_of_Fruits.jpg/500px-Jenny_Dolfen_-_Yavanna%2C_Giver_of_Fruits.jpg","https://tolkiengateway.net/wiki/Yavanna","تصویر مرتبط","منابع تصویری",[102],"Yavanna - Tolkien Gateway",500,753,""],"zs105_8":["ایرمو","https://tolkiengateway.net/w/images/a/a4/Maureval_-_Irmo_Lorien.png","https://tolkiengateway.net/wiki/Irmo","تصویر مرتبط","منابع تصویری",[105],"Irmo - Tolkien Gateway",400,604,""],"zs107_8":["نیه‌نا","https://orig01.deviantart.net/52f9/f/2011/190/c/5/nienna_by_alasseaearello-d2llk0b.jpg","https://truemyths.wordpress.com/tag/nienna/","تصویر مرتبط","منابع تصویری",[107],"nienna – True Myths Archive",494,746,""],"zs108_2":["تولکاس","https://tolkiengateway.net/w/images/1/12/Ralph_Damiani_-_Tulkas_and_Morgoth.png","https://tolkiengateway.net/wiki/File%3ARalph_Damiani_-_Tulkas_and_Morgoth.png","تصویر مرتبط","منابع تصویری",[108],"File:Ralph Damiani - Tulkas and Morgoth.png - Tolkien Gateway",1050,655,""],"zs110_7":["اورومه","https://dthezntil550i.cloudfront.net/va/latest/va2109200550295870021809409/1280_960/71cc1e35-ef3c-4e47-a365-a96b8aa2c6ea.png","https://medibang.com/picture/va2109200550295870021809409/","تصویر مرتبط","منابع تصویری",[110],"Oromë – Lord of the Forests («The Silmarillion») Little_Owl - Illustrations ART street",950,1250,""],"zs112_6":["مورگوت","https://www.galerifoton.com/wp-content/uploads/2020/01/melkor-vs-fingolfin-silmarillion.jpg","https://www.galerifoton.com/product/morgoth-vs-fingolfin-print-silmarillion/","تصویر مرتبط","منابع تصویری",[112],"Morgoth vs Fingolfin Print - Silmarillion - GaleriFoton",600,800,""],"zs115_9":["فینرود","https://victoriaclare.com/wp-content/uploads/2020/01/DSC08069.jpg","https://victoriaclare.com/2020/01/finrod-in-nargothrond/","تصویر مرتبط","منابع تصویری",[115],"Finrod in Nargothrond – Victoria Clare's Art",897,1250,""],"zs116_4":["برن","https://cdn.wannart.com/production/post/2018/11/beren_and_luthien_wannagate.jpg","https://wannart.com/icerik/20039-olumsuz-askin-atalari-beren-ve-luthien","تصویر مرتبط","منابع تصویری",[116],"Ölümsüz Aşkın Ataları: Beren ve Luthien",670,445,""],"zs117_5":["لوتین","https://krita-artists.org/uploads/default/original/3X/9/4/94e7ebf531b7240f74fc80e6e005b412ccf9909a.jpeg","https://krita-artists.org/t/luthien-tinuviel-huan-tolkien-fan-art/139845","تصویر مرتبط","منابع تصویری",[117],"Lúthien Tinúviel & Húan (Tolkien fan art) - Finished Artworks - Krita Artists",1000,1250,""],"zs117_7":["لوتین","https://www.tolkiendil.com/_media/galerie/boulay_leslie/lbo6.jpg","https://www.tolkiendil.com/galerie/boulay_leslie/luthien_s_evade_de_hirilorn","تصویر مرتبط","منابع تصویری",[117],"Lúthien s'évade de Hírilorn - Leslie Boulay - Tolkiendil",550,688,""],"zs118_8":["ائارندیل","https://tolkiengateway.net/w/images/7/7f/Natalie_Chen_-_Young_E%C3%A4rendil.jpg","https://tolkiengateway.net/wiki/File%3ANatalie_Chen_-_Young_E%C3%A4rendil.jpg","تصویر مرتبط","منابع تصویری",[118],"File:Natalie Chen - Young Eärendil.jpg - Tolkien Gateway",679,960,""],"zs122_8":["گوندولین","https://cdr.cz/sites/default/files/gondolin1.jpg","https://cdr.cz/clanek/letos-vyjde-historicky-prvni-tolkienuv-pribeh-ze-sveta-stredozeme-pad-gondolinu","تصویر مرتبط","منابع تصویری",[122],"Letos vyjde historicky první Tolkienův příběh ze světa Středozemě, Pád Gondolinu | cdr.cz",1024,576,""],"zs124_1":["آنگباند","https://tolkiengateway.net/w/images/9/99/Alan_Lee_-_The_Gates_of_Angband.png","https://tolkiengateway.net/wiki/File%3AAlan_Lee_-_The_Gates_of_Angband.png","تصویر مرتبط","منابع تصویری",[124],"File:Alan Lee - The Gates of Angband.png - Tolkien Gateway",772,1250,""],"zs124_2":["آنگباند","https://media.moddb.com/images/groups/1/2/1488/angband_re_vsited_by_stirzocular-d5wihjv.jpg","https://www.moddb.com/groups/lotr-fan-group/images/angband","تصویر مرتبط","منابع تصویری",[124],"angband . home of morgoth image - The Fellowship - ModDB",1050,616,""],"zs125_1":["بلریاند","https://tolkiengateway.net/w/images/thumb/5/55/John_Howe_-_Beleriand_and_the_North.jpg/1280px-John_Howe_-_Beleriand_and_the_North.jpg","https://tolkiengateway.net/wiki/File%3AJohn_Howe_-_Beleriand_and_the_North.jpg","تصویر مرتبط","منابع تصویری",[125],"File:John Howe - Beleriand and the North.jpg - Tolkien Gateway",1050,805,""],"zs126_1":["فینوه","https://tolkiengateway.net/w/images/thumb/8/8c/Kimberly_-_Finwe.jpg/1200px-Kimberly_-_Finwe.jpg","https://tolkiengateway.net/wiki/Finw%C3%AB","تصویر مرتبط","منابع تصویری",[126],"Finwë - Tolkien Gateway",935,1250,""],"zs127_2":["میریل دوزنده","https://www.tolkiendil.com/_media/galerie/boulay_leslie/lbo3.jpg","https://www.tolkiendil.com/galerie/boulay_leslie/finwe_miriel_et_feanor","تصویر مرتبط","منابع تصویری",[127],"Finwë, Miriel et Fëanor - Leslie Boulay - Tolkiendil",550,782,""],"zs128_0":["ایندیس","https://tolkiengateway.net/w/images/9/9e/Shyangell_-_Queen_Indis.jpg","https://tolkiengateway.net/wiki/Indis","تصویر مرتبط","منابع تصویری",[128],"Indis - Tolkien Gateway",900,1017,""],"zs129_0":["فینارفین","https://uploads.worldanvil.com/uploads/images/e57eeb782991c9228efc5f904db185b0.jpg","https://www.worldanvil.com/w/middle-earth3A-arda2C-endor-acthelior/a/finarfin-arafinwe-ingoldo-person","تصویر مرتبط","منابع تصویری",[129],"Finarfin Arafinwë Ingoldo Character in Middle-Earth: Arda, Endor | World Anvil",972,1149,""],"zs130_0":["ائارون","https://tolkiengateway.net/w/images/3/3c/Elena_Kukanova_-_The_Swan-Maiden_of_Alqualonde.jpeg","https://tolkiengateway.net/wiki/E%C3%A4rwen","تصویر مرتبط","منابع تصویری",[130],"Eärwen - Tolkien Gateway",706,500,""],"zs130_2":["ائارون","https://tolkiengateway.net/w/images/thumb/8/84/Juliana_Pinho_-_Anaire_and_Earwen.png/640px-Juliana_Pinho_-_Anaire_and_Earwen.png","https://tolkiengateway.net/wiki/File%3AJuliana_Pinho_-_Anaire_and_Earwen.png","تصویر مرتبط","منابع تصویری",[130],"File:Juliana Pinho - Anaire and Earwen.png - Tolkien Gateway",640,816,""],"zs131_0":["نردانل","https://tolkiengateway.net/w/images/4/4a/KuraiGeijutsu_-_Young_Nerdanel.jpg","https://tolkiengateway.net/wiki/File%3AKuraiGeijutsu_-_Young_Nerdanel.jpg","تصویر مرتبط","منابع تصویری",[131],"File:KuraiGeijutsu - Young Nerdanel.jpg - Tolkien Gateway",1002,797,""],"zs131_3":["نردانل","https://66.media.tumblr.com/c0fc06fe3bbd9a54c9553f0c5b48d8c7/tumblr_inline_oa76byK7hV1smabsh_540.png","https://swilmarillion.home.blog/2016/07/24/could-you-please-do-nerdanel-and-any-one-of-her/","تصویر مرتبط","منابع تصویری",[131],"could you please do nerdanel and any one of her sons?? :3 – trash blog",540,720,""],"zs131_4":["نردانل","https://tolkiengateway.net/w/images/2/2c/Sempern0x_-_Nerdanel.jpg","https://tolkiengateway.net/wiki/File%3ASempern0x_-_Nerdanel.jpg","تصویر مرتبط","منابع تصویری",[131],"File:Sempern0x - Nerdanel.jpg - Tolkien Gateway",988,1250,""],"zs132_7":["مایدروس","https://arthur.io/img/art/jpg/000173452abadc3de/jenny-dolfen/maedhros-the-tall/large/jenny-dolfen--maedhros-the-tall.jpg","https://arthur.io/art/jenny-dolfen/maedhros-the-tall","تصویر مرتبط","منابع تصویری",[132],"Jenny Dolfen - Maedhros The Tall, 2010",650,1052,""],"zs133_2":["ماگلور","https://tolkiengateway.net/w/images/thumb/c/cd/KuraiGeijutsu_-_Maglor.jpg/640px-KuraiGeijutsu_-_Maglor.jpg","https://tolkiengateway.net/wiki/File%3AKuraiGeijutsu_-_Maglor.jpg","تصویر مرتبط","منابع تصویری",[133],"File:KuraiGeijutsu - Maglor.jpg - Tolkien Gateway",640,963,""],"zs136_3":["کوروفین","https://laurelinarchives.org/sites/default/files/gallery/2010/01/07/death-curufin_1692.jpg","https://laurelinarchives.org/node/1692","تصویر مرتبط","منابع تصویری",[136],"Death of Curufin | The Laurelin Archives",650,467,""],"zs138_1":["آمراس","https://tolkiengateway.net/w/images/thumb/1/10/Ten_Thousand_Leaves_-_Ambarussa_2.jpeg/450px-Ten_Thousand_Leaves_-_Ambarussa_2.jpeg","https://tolkiengateway.net/wiki/Amrod_and_Amras","تصویر مرتبط","منابع تصویری",[138],"Amrod and Amras - Tolkien Gateway",450,613,""],"zs139_0":["آنایره","https://tolkiengateway.net/w/images/7/70/Marya_Filatova_-_Anaire.jpg","https://tolkiengateway.net/wiki/Anair%C3%AB","تصویر مرتبط","منابع تصویری",[139],"Anairë - Tolkien Gateway",700,987,""],"zs140_2":["فینگون","https://64.media.tumblr.com/9f823031f164c95471c7f557cb86a00a/a4054147a3440686-46/s1280x1920/91df78135f74a666e96e9303e732fec9b3d0b6bc.jpg","https://www.tumblr.com/intea/631339630977040384/that-beautiful-fingon-entering-middle-earth-was","تصویر مرتبط","منابع تصویری",[140],"That beautiful Fingon entering Middle-Earth was drawn for me by the really talented Runmien - check her Twitter or Instagram up,... – @intea on Tumblr",883,1250,""],"zs140_3":["فینگون","https://laurelinarchives.org/sites/default/files/gallery/2009/10/04/fingon_1156.jpeg","https://laurelinarchives.org/node/1156","تصویر مرتبط","منابع تصویری",[140],"Fingon | The Laurelin Archives",482,709,""],"zs140_5":["فینگون","https://s1.zerochan.net/Fingon.600.2315444.jpg","https://www.zerochan.net/2315444","تصویر مرتبط","منابع تصویری",[140],"Fingon  - The Lord of the Rings - Image #2315444 - Zerochan Anime Image Board",600,405,""],"zs141_1":["تورگون","https://media.moddb.com/images/mods/1/68/67402/Turgon_Rey.jpg","https://www.moddb.com/mods/el-silmarillion-reforzado-total-war/images/turgon-seor-de-gondolin-el-ltimo-resplandor-de-los-noldor","تصویر مرتبط","منابع تصویری",[141],"🌟🏛️ Turgon, Lord of Gondolin – The Last Radiance of the Noldor image - 🔥📜📖 The Silmarillion Reforged – Total War 📖📜🔥 mod for Medieval II: Total War: Kingdoms - ModDB",1050,700,""],"zs141_4":["تورگون","https://tolkiengateway.net/w/images/thumb/6/63/NimwenHabareth_-_Turgon.png/480px-NimwenHabareth_-_Turgon.png","https://tolkiengateway.net/wiki/Turgon","تصویر مرتبط","منابع تصویری",[141],"Turgon - Tolkien Gateway",480,688,""],"zs142_0":["آرِدل","https://tolkiengateway.net/w/images/thumb/d/dc/Ted_Nasmith_-_Aredhel_the_White.jpg/800px-Ted_Nasmith_-_Aredhel_the_White.jpg","https://tolkiengateway.net/wiki/Aredhel","تصویر مرتبط","منابع تصویری",[142],"Aredhel - Tolkien Gateway",800,689,""],"zs142_2":["آرِدل","https://64.media.tumblr.com/1fca81601c250820826a09227a472ba4/b300652985c3dd93-f9/s1280x1920/0358c202318eb325706a24387946d6533d388f14.jpg","https://melestasflight.tumblr.com/post/758798001833672704","تصویر مرتبط","منابع تصویری",[142],"Ñoldor. Love. Angst. — Aredhel Ar-Feiniel, the White lady of the Noldor....",893,1250,""],"zs142_4":["آرِدل","https://64.media.tumblr.com/tumblr_lz5in0r4W51qez3u2o1_1280.jpg","https://tolkienianos.tumblr.com/post/17344288126/aredhel-ar-feiniel-the-white-lady-of-the/amp","تصویر مرتبط","منابع تصویری",[142],"Middle-earth is not an Imaginary World —   Aredhel Ar-Feiniel, the White Lady of the...",641,850,""],"zs143_0":["آرگون","https://tolkiengateway.net/w/images/thumb/5/5c/Marya_Filatova_-_Arakano.jpeg/640px-Marya_Filatova_-_Arakano.jpeg","https://tolkiengateway.net/wiki/Argon","تصویر مرتبط","منابع تصویری",[143],"Argon - Tolkien Gateway",640,431,""],"zs145_1":["ایدریل","https://tolkiengateway.net/w/images/thumb/e/e1/Marya_Filatova_-_Action-girl-Idril.jpg/450px-Marya_Filatova_-_Action-girl-Idril.jpg","https://tolkiengateway.net/wiki/Idril","تصویر مرتبط","منابع تصویری",[145],"Idril - Tolkien Gateway",450,479,""],"zs145_2":["ایدریل","https://tolkiengateway.net/w/images/1/18/Anna_Lee_-_Idril.jpg","https://tolkiengateway.net/wiki/Idril","تصویر مرتبط","منابع تصویری",[145],"Idril - Tolkien Gateway",498,709,""],"zs148_0":["اورودرت","https://tolkiengateway.net/w/images/thumb/4/40/Marya_Filatova_-_Artaresto.jpg/800px-Marya_Filatova_-_Artaresto.jpg","https://tolkiengateway.net/wiki/Orodreth","تصویر مرتبط","منابع تصویری",[148],"Orodreth - Tolkien Gateway",800,1072,""],"zs148_3":["اورودرت","https://tolkiengateway.net/w/images/2/20/Alarie_-_Turin_in_front_of_Orodreth.jpg","https://tolkiengateway.net/wiki/Orodreth","تصویر مرتبط","منابع تصویری",[148],"Orodreth - Tolkien Gateway",600,453,""],"zs148_4":["اورودرت","https://img.favpng.com/0/22/20/orodreth-the-silmarillion-finrod-felagund-nargothrond-turgon-png-favpng-j0nZHWgGqFgSqpNSDN1CKfecX.jpg","https://favpng.com/png_view/elf-orodreth-the-silmarillion-finrod-felagund-nargothrond-turgon-png/nHursT6j","تصویر مرتبط","منابع تصویری",[148],"Orodreth The Silmarillion Finrod Felagund Nargothrond Turgon PNG",820,820,""],"zs150_1":["مائگلین","https://laurelinarchives.org/sites/default/files/gallery/2009/10/04/maeglin-traitor_1164.jpeg","https://laurelinarchives.org/node/1164","تصویر مرتبط","منابع تصویری",[150],"Maeglin the Traitor | The Laurelin Archives",385,567,""],"zs150_3":["مائگلین","https://hobbylark.com/.image/c_fill%2Cw_1200%2Ch_1200%2Cg_faces%3Acenter/MTc4MTQ1NTI5Mjk1OTM5MTgx/middle-earth-profiles-maeglin.jpg","https://hobbylark.com/fandoms/Middle-earth-Profiles-Maeglin","تصویر مرتبط","منابع تصویری",[150],"Middle-earth Profiles: Maeglin - HobbyLark",857,1250,""],"zs150_8":["مائگلین","https://tolkiengateway.net/w/images/thumb/b/be/Peter_Xavier_Price_-_Evil_in_His_Heart.jpg/600px-Peter_Xavier_Price_-_Evil_in_His_Heart.jpg","https://tolkiengateway.net/wiki/Maeglin","تصویر مرتبط","منابع تصویری",[150],"Maeglin - Tolkien Gateway",600,850,""],"zs151_0":["تینگول","https://tolkiengateway.net/w/images/thumb/6/6e/Kimberly_-_Nauglamir_Thingol.jpg/759px-Kimberly_-_Nauglamir_Thingol.jpg","https://tolkiengateway.net/wiki/File%3AKimberly_-_Nauglamir_Thingol.jpg","تصویر مرتبط","منابع تصویری",[151],"File:Kimberly - Nauglamir Thingol.jpg - Tolkien Gateway",759,1024,""],"zs151_2":["تینگول","https://tolkiengateway.net/w/images/thumb/4/46/Peter_Xavier_Price_-_Thingol%27s_End.jpg/450px-Peter_Xavier_Price_-_Thingol%27s_End.jpg","https://tolkiengateway.net/wiki/Thingol","تصویر مرتبط","منابع تصویری",[151],"Thingol - Tolkien Gateway",450,621,""],"zs154_1":["دیور","https://static.tumblr.com/27c457d394526b7d0fbf8f55cabacb11/ufhgv1q/zS9nnpqs2/tumblr_static_avfqunc6vtkcc8wgg84wk0oo_2048_v2.jpg","https://www.tumblr.com/eldamaranquendi/672481712822976512/kaia-art-dior-eluch%C3%ADl-and-nimloth-as-king-and","تصویر مرتبط","منابع تصویری",[154],"Dior Eluchíl and Nimloth as King and Queen of Doriath ***** I have always wanted to draw all the underrated characters in... – @eldamaranquendi on Tumblr",407,604,""],"zs158_2":["الوینگ","https://tolkiengateway.net/w/images/thumb/3/35/Elena_Kukanova_-_Elwing.png/1200px-Elena_Kukanova_-_Elwing.png","https://tolkiengateway.net/wiki/Elwing","تصویر مرتبط","منابع تصویری",[158],"Elwing - Tolkien Gateway",916,1250,""],"zs159_4":["ائول","https://hobbylark.com/.image/MTc3MDg5MjkwMjY4OTEwNzUz/middle-earth-profiles-eol.jpg","https://hobbylark.com/fandoms/Middle-earth-Profiles-Eol","تصویر مرتبط","منابع تصویری",[159],"Middle-earth Profiles: Eol - HobbyLark",1024,750,""],"zs161_0":["مابلونگ","https://s3.amazonaws.com/hallofbeorn-resources/Images/LotR/Characters/Mablung.jpg","https://hallofbeorn.com/LotR/Characters/Mablung","تصویر مرتبط","منابع تصویری",[161],"Hall of Beorn",894,894,""],"zs162_1":["دائرون","https://i0.wp.com/img-tomatazos.buscafs.com/445610/445610.png","https://www.tomatazos.com/noticia/casa-dragon-principe-daeron-jinete-tessarion-partidario-verdes/","تصویر مرتبط","منابع تصویری",[162],"'La Casa del Dragón': ¿Quién es el príncipe Daeron, jinete de Tessarion y partidario de los 'Verdes'? - Tomatazos",1050,900,""],"zs166_8":["گلورفیندل","https://static.wixstatic.com/media/56d8e4_23d40d8e9be34ae2ab374dd36a0bd962~mv2.jpg/v1/fill/w_980%2Ch_810%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_auto/56d8e4_23d40d8e9be34ae2ab374dd36a0bd962~mv2.jpg","https://www.miriamellis.com/post/glorfindel-almost-angelic-illustrated","تصویر مرتبط","منابع تصویری",[166],"Glorfindel: Almost Angelic (Illustrated)",980,810,""],"zs167_4":["اکتلیون","https://laurelinarchives.org/sites/default/files/gallery/2009/09/06/ecthelion-fountain-and-glorfindel-golden-flower_908.jpg","https://laurelinarchives.org/node/908","تصویر مرتبط","منابع تصویری",[167],"Ecthelion of the Fountain and Glorfindel of the Golden Flower | The Laurelin Archives",700,507,""],"zs168_0":["گلدر","https://tolkiengateway.net/w/images/thumb/d/d4/Natalie_Chen_-_Galdor.jpg/640px-Natalie_Chen_-_Galdor.jpg","https://tolkiengateway.net/wiki/Galdor_%28elf_of_Gondolin%29","تصویر مرتبط","منابع تصویری",[168],"Galdor (elf of Gondolin) - Tolkien Gateway",640,792,""],"zs173_0":["گویندور","https://tolkiengateway.net/w/images/thumb/c/c9/Kimberly_-_Gwindor.jpg/800px-Kimberly_-_Gwindor.jpg","https://tolkiengateway.net/wiki/Gwindor","تصویر مرتبط","منابع تصویری",[173],"Gwindor - Tolkien Gateway",800,1083,""],"zs174_0":["ادراهیل","https://tolkiengateway.net/w/images/thumb/f/fe/ElfinFen_-_Edrahil.jpg/800px-ElfinFen_-_Edrahil.jpg","https://tolkiengateway.net/wiki/Edrahil","تصویر مرتبط","منابع تصویری",[174],"Edrahil - Tolkien Gateway",800,1131,""],"zs175_0":["بئور","https://tolkiengateway.net/w/images/thumb/b/b9/Turner_Mohan_-_Beor.jpg/800px-Turner_Mohan_-_Beor.jpg","https://tolkiengateway.net/wiki/B%C3%ABor","تصویر مرتبط","منابع تصویری",[175],"Bëor - Tolkien Gateway",800,1005,""],"zs176_1":["باراهیر","https://tolkiengateway.net/w/images/6/63/Marya_Filatova_-_Rescue_-_Finrod_and_Barahir.jpg","https://tolkiengateway.net/wiki/Barahir","تصویر مرتبط","منابع تصویری",[176],"Barahir - Tolkien Gateway",900,587,""],"zs177_1":["املدیر","https://tolkiengateway.net/w/images/0/02/Juliana_Pinho_-_Barahir_and_Emeldir.png","https://tolkiengateway.net/wiki/Emeldir","تصویر مرتبط","منابع تصویری",[177],"Emeldir - Tolkien Gateway",1024,609,""],"zs181_0":["مورون","https://tolkiengateway.net/w/images/thumb/0/02/Kimberly_-_Morwen.jpg/500px-Kimberly_-_Morwen.jpg","https://tolkiengateway.net/wiki/Morwen","تصویر مرتبط","منابع تصویری",[181],"Morwen - Tolkien Gateway",500,664,""],"zs181_6":["مورون","https://tolkiengateway.net/w/images/2/22/Catherine_Chmiel_-_Turin%2C_Morwen%2C_Nienor_and_Finduilas.jpg","https://tolkiengateway.net/wiki/File%3ACatherine_Chmiel_-_Turin%2C_Morwen%2C_Nienor_and_Finduilas.jpg","تصویر مرتبط","منابع تصویری",[181],"File:Catherine Chmiel - Turin, Morwen, Nienor and Finduilas.jpg - Tolkien Gateway",750,1079,""],"zs181_7":["مورون","https://images.squarespace-cdn.com/content/v1/581a9a15414fb5c2f5854382/1698778995568-Z2BPFRVREA88WDVF7U3P/Morwen%2BEledhwen.jpg?format=1500w","https://www.matthew-stewart.com/morwen-eledhwen","تصویر مرتبط","منابع تصویری",[181],"Morwen Eledhwen — The Art of Matthew Stewart",1050,742,""],"zs182_3":["نیه‌نور","https://www.tolkiendil.com/_media/galerie/boulay_leslie/la_chute_de_niniel_leslie_boulay.jpg?w=500","https://www.tolkiendil.com/galerie/boulay_leslie/la_chute_de_niniel","تصویر مرتبط","منابع تصویری",[182],"La Chute de Nienor - Leslie Boulay - Tolkiendil",500,840,""],"zs245_2":["ترور","https://tolkiengateway.net/w/images/thumb/a/a1/Donato_Giancola_-_Carc_and_Thror.jpeg/800px-Donato_Giancola_-_Carc_and_Thror.jpeg","https://tolkiengateway.net/wiki/Thr%C3%B3r","تصویر مرتبط","منابع تصویری",[245],"Thrór - Tolkien Gateway",800,629,""],"zs245_3":["ترور","https://media.moddb.com/images/members/1/762/761504/tumblr_mo8wrlCdg11qh5199o2_500.jpg","https://www.moddb.com/members/lorddainironfoot/images/thror-king-under-the-mountain","تصویر مرتبط","منابع تصویری",[245],"Thror King Under The Mountain image - LordDainOfIronHills - ModDB",500,605,""],"zs245_4":["ترور","https://media.moddb.com/cache/images/members/1/762/761504/thumb_620x2000/King_Thror_on_his_Throne_in_Erebor.png","https://www.moddb.com/members/lorddainironfoot/images/king-thror-on-his-throne-in-erebor","تصویر مرتبط","منابع تصویری",[245],"King Thror on his Throne in Erebor image - LordDainOfIronHills - ModDB",620,766,""],"zs248_2":["تراین دوم","https://vignette.wikia.nocookie.net/lotr/images/3/3c/Thr%C3%A1in.jpg/revision/latest?cb=20130503123937&path-prefix=pl","https://lotr.fandom.com/pl/wiki/Thr%C3%A1in_II","تصویر مرتبط","منابع تصویری",[248],"Thráin II | Śródziemie Wiki | Fandom",531,606,""],"zs248_6":["تراین دوم","https://media.indiedb.com/images/members/1/762/761504/Thrain_II_the_Last_King_Under_the_Mountain.png","https://www.indiedb.com/members/lorddainironfoot/images/thrain-ii-king-under-the-mountain","تصویر مرتبط","منابع تصویری",[248],"Thrain II King Under the Mountain image - LordDainOfIronHills - IndieDB",732,803,""],"zs250_0":["دیس","https://tolkiengateway.net/w/images/3/32/Gregor_Roffalski_-_D%C3%ADs.jpg","https://tolkiengateway.net/wiki/D%C3%ADs","تصویر مرتبط","منابع تصویری",[250],"Dís - Tolkien Gateway",598,599,""],"zs250_1":["دیس","https://starrymantle.wordpress.com/wp-content/uploads/2011/12/a-sisters-love.jpg?w=640","https://starrymantle.wordpress.com/2011/12/14/dis-daughter-of-thrain/","تصویر مرتبط","منابع تصویری",[250],"Dís, Daughter of Thráin | The Starry Mantle",640,640,""],"zs252_2":["داین پاآهنین","https://mir-s3-cdn-cf.behance.net/project_modules/hd/6ecb9d130058693.61782aba346ab.jpg","https://www.behance.net/gallery/130058693/Dain-Ironfoot","تصویر مرتبط","منابع تصویری",[252],"Dain Ironfoot :: Behance",864,1080,""],"zs252_5":["داین پاآهنین","https://media.indiedb.com/cache/images/members/1/762/761504/thumb_620x2000/10530517_417002541785124_9036357906042882590_o.jpg","https://www.indiedb.com/members/lorddainironfoot/images/lord-dain-ironfoot-of-the-iron-hills","تصویر مرتبط","منابع تصویری",[252],"Lord Dain Ironfoot of the Iron Hills image - LordDainOfIronHills - IndieDB",620,405,""],"zs252_8":["داین پاآهنین","https://media.indiedb.com/cache/images/members/1/762/761504/thumb_620x2000/Lord_Dain_Concept_Art.png","https://www.indiedb.com/members/lorddainironfoot/images/lord-dain-concept-art","تصویر مرتبط","منابع تصویری",[252],"Lord Dain Concept Art image - LordDainOfIronHills - IndieDB",620,439,""],"zs258_0":["میم","https://tolkiengateway.net/w/images/thumb/5/5b/Sergio_Botero_-_Mim_concept.jpg/1200px-Sergio_Botero_-_Mim_concept.jpg","https://tolkiengateway.net/wiki/M%C3%AEm","تصویر مرتبط","منابع تصویری",[258],"Mîm - Tolkien Gateway",809,1250,""],"zs258_1":["میم","https://tolkiengateway.net/w/images/thumb/8/86/Peter_Xavier_Price_-_Turin_and_Mim.jpg/800px-Peter_Xavier_Price_-_Turin_and_Mim.jpg","https://tolkiengateway.net/wiki/File%3APeter_Xavier_Price_-_Turin_and_Mim.jpg","تصویر مرتبط","منابع تصویری",[258],"File:Peter Xavier Price - Turin and Mim.jpg - Tolkien Gateway",800,563,""],"zs261_0":["تلخار","https://tolkiengateway.net/w/images/c/c8/Donato_Giancola_-_Telchar_forging_Narsil.jpg","https://tolkiengateway.net/wiki/Telchar","تصویر مرتبط","منابع تصویری",[261],"Telchar - Tolkien Gateway",572,800,""],"zs299_1":["لوبلیا","https://static.wixstatic.com/media/56d8e4_c72b2e81f90145d9bf11efe47169ef79~mv2.jpg/v1/fill/w_568%2Ch_470%2Cal_c%2Cq_80%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/56d8e4_c72b2e81f90145d9bf11efe47169ef79~mv2.jpg","https://www.miriamellis.com/post/the-liberation-of-lobelia-and-the-gandalf-ication-of-frodo","تصویر مرتبط","منابع تصویری",[299],"The Liberation of Lobelia and the Gandalf-ication of Frodo",568,470,""],"zs322_3":["ائورل","https://tolkiengateway.net/w/images/archive/b/bc/20221213202926%21The_Lord_of_the_Rings_Online_-_The_Oath_of_Eorl.jpg","https://tolkiengateway.net/wiki/File%3AThe_Lord_of_the_Rings_Online_-_The_Oath_of_Eorl.jpg","تصویر مرتبط","منابع تصویری",[322],"File:The Lord of the Rings Online - The Oath of Eorl.jpg - Tolkien Gateway",970,1060,""],"zs322_5":["ائورل","https://wiki.evendim.ru/images/thumb/0/06/Eorl.jpg/450px-Eorl.jpg","https://wiki.evendim.ru/index.php/%D0%AD%D0%BE%D1%80%D0%BB_%D0%AE%D0%BD%D1%8B%D0%B9_%28Eorl_the_Young%29","تصویر مرتبط","منابع تصویری",[322],"Эорл Юный (Eorl the Young) — WlotrPedia",450,417,""],"zs330_6":["هلم پتک‌دست","https://assets.warhammer-community.com/09-30-helm--article-2.jpg","https://www.warhammer-community.com/en-gb/articles/XlktUF05/helm-hammerhandtm-brings-his-wrath-to-middle-earthtm-strategy-battle-game/","تصویر مرتبط","منابع تصویری",[330],"Helm Hammerhand™ brings his wrath to Middle-earth™ Strategy Battle Game - Warhammer Community",1000,917,""],"zs345_1":["گریما","https://tolkien.ro/wp-content/uploads/2025/08/worm-741x1024.png","https://tolkien.ro/grima-wormtongue-the-snivelling-henchman/","تصویر مرتبط","منابع تصویری",[345],"Of Gríma Wormtongue, the Snivelling Turncoat – Societatea Tolkien din România | Romanian Tolkien Society",741,1024,""],"zs345_2":["گریما","https://doubtfulsea.files.wordpress.com/2021/03/image3grima.jpg","https://ocio3cero.com/por-que-grima-lengua-de-serpiente-asesino-a-saruman/","تصویر مرتبط","منابع تصویری",[345],"¿Por qué Grima Lengua de Serpiente asesinó a Saruman realmente? - Ocio 3.0",800,600,""],"zs345_4":["گریما","https://vignette.wikia.nocookie.net/tolkien/images/3/36/Grima_Vermilinguo.jpg/revision/latest?cb=20151212154533&path-prefix=it","https://lotr.fandom.com/it/wiki/Gr%C3%ADma_Vermilinguo","تصویر مرتبط","منابع تصویری",[345],"Gríma Vermilinguo | Tolkienpedia | Fandom",495,659,""],"zs349_0":["الف‌هلم","https://i0.wp.com/images6.fanpop.com/image/photos/36700000/K-cik-roha-skiej-adoracji-image-kacik-rohanskiej-adoracji-36788346-470-500.jpg","https://masteroflore.wordpress.com/2016/09/15/elfhelm/","تصویر مرتبط","منابع تصویری",[349],"Elfhelm | Master of Lore",470,500,""],"zs351_0":["لوتیریل","https://tolkiengateway.net/w/images/9/91/Rebecca_M._Beit-Aharon_-_Loth%C3%ADriel_of_Rohan.jpg","https://tolkiengateway.net/wiki/Loth%C3%ADriel","تصویر مرتبط","منابع تصویری",[351],"Lothíriel - Tolkien Gateway",897,719,""],"zs351_1":["لوتیریل","https://tolkiengateway.net/w/images/8/83/Rebecca_M._Beit-Aharon_-_Loth%C3%ADriel%2C_queen_of_Rohan%2C_and_her_son%2C_Elfwine.jpg","https://tolkiengateway.net/wiki/File%3ARebecca_M._Beit-Aharon_-_Loth%C3%ADriel%2C_queen_of_Rohan%2C_and_her_son%2C_Elfwine.jpg","تصویر مرتبط","منابع تصویری",[351],"File:Rebecca M. Beit-Aharon - Lothíriel, queen of Rohan, and her son, Elfwine.jpg - Tolkien Gateway",540,720,""],"zs353_0":["گیلرائن","https://assets.moxfield.net/cards/card-dXjP8-art_crop.jpg","https://moxfield.com/decks/H8Vb70K5nE2ADZtDeaTfWg","تصویر مرتبط","منابع تصویری",[353],"Gilraen, Dúnedain Protector: Poof - Commander (Gilraen, Dúnedain Protector) | Moxfield",626,457,""],"zs353_2":["گیلرائن","https://www.worldanvil.com/uploads/images/cef5c9b16bf146d61d6d442665757b0a.jpg","https://www.worldanvil.com/w/middle-earth-bilbosherlock/a/gilraen-the-fair-person","تصویر مرتبط","منابع تصویری",[353],"Gilraen the Fair Character in Middle Earth | World Anvil",602,825,""],"zs354_1":["الداریون","https://static.wikia.nocookie.net/lotr/images/1/17/Eldarion_S_Morello.png/revision/latest?cb=20240115164232","https://lotr.fandom.com/wiki/Eldarion","تصویر مرتبط","منابع تصویری",[354],"",722,1090,""],"zs366_2":["برگوند نگهبان","https://eirehobbies.com/cdn/shop/files/99061464238_MEBeregond01_1800x1800.jpg?v=1750433365","https://eirehobbies.com/products/beregond-guard-of-the-citadel","تصویر مرتبط","منابع تصویری",[366],"Beregond, Guard of the Citadel — EireHobbies",918,948,""],"zs383_0":["تیریون","https://tolkiengateway.net/w/images/thumb/c/c3/Ted_Nasmith_-_E%C3%A4rendil_Searches_Tirion.jpg/800px-Ted_Nasmith_-_E%C3%A4rendil_Searches_Tirion.jpg","https://tolkiengateway.net/wiki/Tirion","تصویر مرتبط","منابع تصویری",[383],"Tirion - Tolkien Gateway",800,536,""],"zs383_5":["تیریون","https://abrakadabra.fun/uploads/posts/2021-12/1640925803_2-abrakadabra-fun-p-tirion-gorod-elfov-7.jpg","https://abrakadabra.fun/11390-tirion-gorod-jelfov.html","تصویر مرتبط","منابع تصویری",[383],"Тирион город эльфов - фото и картинки abrakadabra.fun",824,1250,""],"zs384_1":["آلکوالونده","https://tolkiengateway.net/w/images/thumb/5/55/Ted_Nasmith_-_Alqualond%C3%AB.jpg/800px-Ted_Nasmith_-_Alqualond%C3%AB.jpg","https://tolkiengateway.net/wiki/Kinslaying_at_Alqualond%C3%AB","تصویر مرتبط","منابع تصویری",[384],"Kinslaying at Alqualondë - Tolkien Gateway",800,503,""],"zs384_2":["آلکوالونده","https://tolkiengateway.net/w/images/6/60/Ted_Nasmith_-_Kinslaying_at_Alqualond%C3%AB.jpg","https://tolkiengateway.net/wiki/Kinslaying_at_Alqualond%C3%AB","تصویر مرتبط","منابع تصویری",[384],"Kinslaying at Alqualondë - Tolkien Gateway",1050,666,""],"zs384_3":["آلکوالونده","https://valarguild.org/varda/Tolkien/encyc/art/gallery/LuthienTV/Alqualonde/alqualonde.jpg","https://valarguild.org/varda/Tolkien/encyc/art/gallery/LuthienTV/Alqualonde/Alqualonde.htm","تصویر مرتبط","منابع تصویری",[384],"Alqualonde",1050,836,""],"zs385_1":["تول اره‌سئا","https://tolkiengateway.net/w/images/7/7c/Peter_Xavier_Price_-_Tol_Eressea.jpg","https://tolkiengateway.net/wiki/Tol_Eress%C3%ABa","تصویر مرتبط","منابع تصویری",[385],"Tol Eressëa - Tolkien Gateway",397,800,""],"zs387_3":["تالارهای ماندوس","https://tolkiengateway.net/w/images/thumb/b/ba/Ralph_Damiani_-_The_Halls_of_Mandos.jpg/800px-Ralph_Damiani_-_The_Halls_of_Mandos.jpg","https://tolkiengateway.net/wiki/Halls_of_Mandos","تصویر مرتبط","منابع تصویری",[387],"Halls of Mandos - Tolkien Gateway",800,450,""],"zs389_0":["الدَمار","https://tolkiengateway.net/w/images/thumb/5/54/Ted_Nasmith_-_Light_of_Valinor.jpg/800px-Ted_Nasmith_-_Light_of_Valinor.jpg","https://tolkiengateway.net/wiki/Eldamar","تصویر مرتبط","منابع تصویری",[389],"Eldamar - Tolkien Gateway",800,524,""],"zs389_1":["الدَمار","https://tolkiengateway.net/w/images/1/12/Anke_Ei%C3%9Fmann_-_Elwing_at_the_shores_of_Aman.jpg","https://tolkiengateway.net/wiki/Bay_of_Eldamar","تصویر مرتبط","منابع تصویری",[389],"Bay of Eldamar - Tolkien Gateway",1050,787,""],"zs392_0":["بلگائر","https://tolkiengateway.net/w/images/thumb/f/f9/Ted_Nasmith_-_The_Sea.jpg/640px-Ted_Nasmith_-_The_Sea.jpg","https://tolkiengateway.net/wiki/Belegaer","تصویر مرتبط","منابع تصویری",[392],"Belegaer - Tolkien Gateway",640,962,""],"zs393_6":["نارگوتروند","https://tolkiengateway.net/w/images/thumb/3/39/J.R.R._Tolkien_-_Nargothrond_%28I%29.jpg/703px-J.R.R._Tolkien_-_Nargothrond_%28I%29.jpg","https://forums.signumuniversity.org/index.php?threads%2Fnargothrond.3441%2F","تصویر مرتبط","منابع تصویری",[393],"Nargothrond | Mythgard Forums",703,517,""],"zs394_2":["منگروت","https://tolkiengateway.net/w/images/thumb/a/ab/Pete_Amachree_-_Daeron_at_the_court_of_Menegroth.jpg/800px-Pete_Amachree_-_Daeron_at_the_court_of_Menegroth.jpg","https://tolkiengateway.net/wiki/File%3APete_Amachree_-_Daeron_at_the_court_of_Menegroth.jpg","تصویر مرتبط","منابع تصویری",[394],"File:Pete Amachree - Daeron at the court of Menegroth.jpg - Tolkien Gateway",800,448,""],"zs394_9":["منگروت","https://tolkiengateway.net/w/images/thumb/2/21/Felix_Sotomayor_-_Beren_at_Thingol%27s_Court.jpg/600px-Felix_Sotomayor_-_Beren_at_Thingol%27s_Court.jpg","https://tolkiengateway.net/wiki/Menegroth","تصویر مرتبط","منابع تصویری",[394],"Menegroth - Tolkien Gateway",600,837,""],"zs395_0":["هیثلوم","https://tolkiengateway.net/w/images/thumb/c/c1/Peter_Xavier_Price_-_Hithlum.jpeg/1200px-Peter_Xavier_Price_-_Hithlum.jpeg","https://tolkiengateway.net/wiki/Hithlum","تصویر مرتبط","منابع تصویری",[395],"Hithlum - Tolkien Gateway",1050,771,""],"zs396_5":["دورلومین","https://3.bp.blogspot.com/-Z_dKpVNHPzs/WQCYHmyPFXI/AAAAAAAAHfI/jYO7CyP6owwx6Q_Gd9tlHiUmfjLE-8bKwCLcB/s1600/hurin_and_huorn_by_lomehir.jpg","https://mymiddleearth-narnichinhurin.blogspot.com/2017/04/dor-lomin.html","تصویر مرتبط","منابع تصویری",[396],"Narn i chîn Húrin: Dor-Lómin",713,1008,""],"zs398_0":["فالاس","https://media.moddb.com/images/articles/1/158/157193/5049454816806e3fada73f4fbe725f16.png","https://www.moddb.com/news/preview-2-elves-of-the-falas","تصویر مرتبط","منابع تصویری",[398],"[Preview #2] Elves of the Falas news - ModDB",783,587,""],"zs401_0":["اوسیریاند","https://tolkiengateway.net/w/images/b/b6/%C5%A0%C3%A1rka_%C5%A0korp%C3%ADkov%C3%A1_-_Ossiriand.jpg","https://tolkiengateway.net/wiki/File%3A%C5%A0%C3%A1rka_%C5%A0korp%C3%ADkov%C3%A1_-_Ossiriand.jpg","تصویر مرتبط","منابع تصویری",[401],"File:Šárka Škorpíková - Ossiriand.jpg - Tolkien Gateway",1050,759,""],"zs404_0":["تانگورودریم","https://tolkiengateway.net/w/images/thumb/a/af/John_Howe_-_Thangorodrim.jpg/600px-John_Howe_-_Thangorodrim.jpg","https://tolkiengateway.net/wiki/Thangorodrim","تصویر مرتبط","منابع تصویری",[404],"Thangorodrim - Tolkien Gateway",600,596,""],"zs404_5":["تانگورودریم","https://tolkiengateway.net/w/images/5/54/Henning_Janssen_-_Three_Peaks_Fortified.jpg","https://tolkiengateway.net/wiki/Thangorodrim","تصویر مرتبط","منابع تصویری",[404],"Thangorodrim - Tolkien Gateway",992,702,""],"zs405_0":["آردگالن","https://tolkiengateway.net/w/images/thumb/3/33/Marya_Filatova_-_Peaceful_Years_-_Aegnor.jpeg/640px-Marya_Filatova_-_Peaceful_Years_-_Aegnor.jpeg","https://tolkiengateway.net/wiki/Ard-galen","تصویر مرتبط","منابع تصویری",[405],"Ard-galen - Tolkien Gateway",640,474,""],"zs410_1":["سیریون","https://tolkiengateway.net/w/images/thumb/4/40/J.R.R._Tolkien_-_Tol_Sirion_%28Colored_by_H.E._Riddett%29.jpg/480px-J.R.R._Tolkien_-_Tol_Sirion_%28Colored_by_H.E._Riddett%29.jpg","https://tolkiengateway.net/wiki/Tol_Sirion","تصویر مرتبط","منابع تصویری",[410],"Tol Sirion - Tolkien Gateway",480,635,""],"zs420_1":["آرمنلوس","https://tolkiengateway.net/w/images/3/32/Alan_Lee_-_Armenelos.jpg","https://tolkiengateway.net/wiki/File%3AAlan_Lee_-_Armenelos.jpg","تصویر مرتبط","منابع تصویری",[420],"File:Alan Lee - Armenelos.jpg - Tolkien Gateway",1050,612,""],"zs420_4":["آرمنلوس","https://tolkiengateway.net/w/images/thumb/e/e2/Ralph_Damiani_-_Armenelos.png/800px-Ralph_Damiani_-_Armenelos.png","https://tolkiengateway.net/wiki/Armenelos","تصویر مرتبط","منابع تصویری",[420],"Armenelos - Tolkien Gateway",800,450,""],"zs420_5":["آرمنلوس","https://www.lacompania.net/gallery/albums/userpics/nemanja-bubalo-armenelos.jpg","https://www.lacompania.net/gallery/displayimage.php?album=4&pid=548","تصویر مرتبط","منابع تصویری",[420],"El Silmarillion - Armenelos - Ilustraciones y fotografías de El Hobbit, El Señor de los Anillos y El Silmarillion",1050,471,""],"zs421_0":["منلتارما","https://tolkiengateway.net/w/images/thumb/7/7d/Peter_Xavier_Price_-_Meneltarma.jpg/640px-Peter_Xavier_Price_-_Meneltarma.jpg","https://tolkiengateway.net/wiki/Meneltarma","تصویر مرتبط","منابع تصویری",[421],"Meneltarma - Tolkien Gateway",640,1011,""],"zs421_1":["منلتارما","https://www.tolkiendil.com/_media/galerie/faure-brac_eric/meneltarma_eric_faure-brac.jpg?w=800","https://www.tolkiendil.com/galerie/faure-brac_eric/meneltarma","تصویر مرتبط","منابع تصویری",[421],"Meneltarma – Éric Faure-Brac - Tolkiendil",800,469,""],"zs423_1":["آندونیه","https://tolkiengateway.net/w/images/thumb/f/f7/Ralph_Damiani_-_Andunie.png/1200px-Ralph_Damiani_-_Andunie.png","https://tolkiengateway.net/wiki/Lord_of_And%C3%BAni%C3%AB","تصویر مرتبط","منابع تصویری",[423],"Lord of Andúnië - Tolkien Gateway",1050,591,""],"zs424_0":["الدالونده","https://tolkiengateway.net/w/images/2/20/Mat%C4%9Bj_%C4%8Cadil_-_Eldalonde.jpg","https://tolkiengateway.net/wiki/Eldalond%C3%AB","تصویر مرتبط","منابع تصویری",[424],"Eldalondë - Tolkien Gateway",1000,675,""],"zs429_0":["اوروستار","https://tolkiengateway.net/w/images/thumb/a/ae/Alan_Lee_-_Orrostar.jpg/1200px-Alan_Lee_-_Orrostar.jpg","https://tolkiengateway.net/wiki/Orrostar","تصویر مرتبط","منابع تصویری",[429],"Orrostar - Tolkien Gateway",1050,618,""],"zs433_0":["اریادور","https://lotro-wiki.com/images/3/31/Eriador_map.jpg","https://lotro-wiki.com/wiki/Eriador","تصویر مرتبط","منابع تصویری",[433],"Checking your browser",1024,768,""],"zs434_2":["آرنور","https://mir-s3-cdn-cf.behance.net/project_modules/1400_opt_1/a2f74c152264889.631ace8c9ebed.jpg","https://www.behance.net/gallery/152264889/Kingdom-of-Arnor-in-the-late-Second-Age/modules/859520431","تصویر مرتبط","منابع تصویری",[434],"Kingdom of Arnor in the late Second Age (1) | Images :: Behance",1050,992,""],"zs434_5":["آرنور","https://www.encyclopedia-of-arda.com/maps/arnor.png","https://www.encyclopedia-of-arda.com/a/arnor.php","تصویر مرتبط","منابع تصویری",[434],"The Encyclopedia of Arda - Arnor",826,718,""],"zs434_8":["آرنور","https://uploads.worldanvil.com/uploads/images/b11806871137665b6478f1de4afbaf98.jpg","https://www.worldanvil.com/w/middle-earth3A-arda2C-endor-acthelior/a/high-kingdom-of-arnor-reunited-article","تصویر مرتبط","منابع تصویری",[434],"High Kingdom of Arnor Reunited Organization in Middle-Earth: Arda, Endor | World Anvil",1050,1012,""],"zs435_1":["آنومیناس","https://tolkiengateway.net/w/images/8/8d/Ann%C3%BAminas_LOTRO.jpg","https://tolkiengateway.net/wiki/File%3AAnn%C3%BAminas_LOTRO.jpg","تصویر مرتبط","منابع تصویری",[435],"File:Annúminas LOTRO.jpg - Tolkien Gateway",1050,692,""],"zs435_3":["آنومیناس","https://vignette.wikia.nocookie.net/lotr/images/6/64/Ann%C3%BAminas_-_LotRO.jpg/revision/latest?cb=20190714211335","https://lotr.fandom.com/wiki/Ann%C3%BAminas","تصویر مرتبط","منابع تصویری",[435],"Annúminas | The One Wiki to Rule Them All | Fandom",1050,591,""],"zs435_9":["آنومیناس","https://lotro-wiki.fr/images/9/94/Annuminas%281%29.jpg","https://lotro-wiki.fr/index.php?title=Fichier%3AAnnuminas%281%29.jpg","تصویر مرتبط","منابع تصویری",[435],"Fichier:Annuminas(1).jpg — Lotro-wiki",1050,591,""],"zs436_1":["فورنوست","https://media.moddb.com/images/downloads/1/205/204433/Fornost.png","https://www.moddb.com/games/battle-for-middle-earth-ii-rise-of-the-witch-king/addons/fornost","تصویر مرتبط","منابع تصویری",[436],"Fornost addon - Battle for Middle-earth II: Rise of the Witch King - ModDB",1050,529,""],"zs436_2":["فورنوست","https://lotro-wiki.fr/images/thumb/a/aa/ChampsDeFornost.jpg/1200px-ChampsDeFornost.jpg","https://lotro-wiki.fr/index.php?title=Champs_de_Fornost","تصویر مرتبط","منابع تصویری",[436],"Champs de Fornost — Lotro-wiki",1050,591,""],"zs439_2":["رودائور","https://middle-earth.xenite.org/files/2011/09/map-of-rhudaur-01.jpg","https://middle-earth.xenite.org/good-night-good-rhudaur/","تصویر مرتبط","منابع تصویری",[439],"Good Night, Good Rhudaur… – Middle-earth & J.R.R. Tolkien Blog",701,531,""],"zs440_0":["آنگمار","https://vignette.wikia.nocookie.net/ortadunya/images/7/74/Carn-dum.jpg/revision/latest?cb=20190826114919","https://ortadunya.fandom.com/wiki/Angmar","تصویر مرتبط","منابع تصویری",[440],"Angmar | Orta Dünya Ansiklopedisi Wiki | Fandom",1050,835,""],"zs440_1":["آنگمار","https://img.goodfon.com/wallpaper/nbig/5/56/the-lord-of-the-rings-john-howe-fantasy-art-j-r-r-tolkien-ho.webp","https://www.goodfon.com/painting/wallpaper-the-lord-of-the-rings-john-howe-fantasy-art-j-r-r-tolkien-ho.html","تصویر مرتبط","منابع تصویری",[440],"Wallpaper John Howe, nazgul, The Lord of the Rings, horse, fantasy art, Witch-king of Angmar, J.R.R. Tolkien for mobile and desktop, section живопись, resolution 2048x1392 - download",1050,670,""],"zs440_4":["آنگمار","https://tolkiengateway.net/w/images/thumb/5/59/The_Lord_of_the_Rings_Online_-_Mountains_of_Angmar.jpg/1200px-The_Lord_of_the_Rings_Online_-_Mountains_of_Angmar.jpg","https://tolkiengateway.net/wiki/Mountains_of_Angmar","تصویر مرتبط","منابع تصویری",[440],"Mountains of Angmar - Tolkien Gateway",1050,591,""],"zs441_2":["کارن دوم","https://blenderartists.org/uploads/default/original/4X/2/b/c/2bc76c065cd5079e69e29810a17e28379a1d9b88.jpeg","https://blenderartists.org/t/carn-dum/1351130","تصویر مرتبط","منابع تصویری",[441],"Carn Dûm - Finished Projects - Blender Artists Community",1050,1050,""],"zs441_7":["کارن دوم","https://masteroflore.wordpress.com/wp-content/uploads/2015/02/carn-dum-e1424630198776.jpg","https://modding-union.com/index.php?topic=30938.0","تصویر مرتبط","منابع تصویری",[441],"Carn Dum",1050,570,""],"zs442_1":["کوه‌های آبی","https://tolkiengateway.net/w/images/thumb/e/e8/Rob_Alexander_-_Blue_Mountain_Dwarf_Hold.jpg/480px-Rob_Alexander_-_Blue_Mountain_Dwarf_Hold.jpg","https://tolkiengateway.net/wiki/Blue_Mountains","تصویر مرتبط","منابع تصویری",[442],"Blue Mountains - Tolkien Gateway",480,387,""],"zs443_7":["هابیتون","https://images.squarespace-cdn.com/content/v1/5a31e01bccc5c5b0b96ea4c4/1607062081831-P2T4YR5RHE7GNHQOO95I/Hobbitfinal.jpg","https://www.achristouart.com/hobbiton","تصویر مرتبط","منابع تصویری",[443],"Hobbiton — Anthony Christou Illustration",1050,631,""],"zs444_0":["بگ‌اند","https://tolkiengateway.net/w/images/thumb/b/bf/Eric_Faure-Brac_-_Bag_End.jpg/1200px-Eric_Faure-Brac_-_Bag_End.jpg","https://tolkiengateway.net/wiki/File%3AEric_Faure-Brac_-_Bag_End.jpg","تصویر مرتبط","منابع تصویری",[444],"File:Eric Faure-Brac - Bag End.jpg - Tolkien Gateway",1050,743,""],"zs444_2":["بگ‌اند","https://images.imagerenderer.com/images/artworkimages/mediumlarge/3/bag-end-marlene-little.jpg","https://mylittlestudio.net/featured/bag-end-marlene-little.html","تصویر مرتبط","منابع تصویری",[444],"Bag End by Marlene Little",900,591,""],"zs444_4":["بگ‌اند","https://tolkiengateway.net/w/images/4/4d/Scott_Peery_-_Bag_End.jpg","https://tolkiengateway.net/wiki/File%3AScott_Peery_-_Bag_End.jpg","تصویر مرتبط","منابع تصویری",[444],"File:Scott Peery - Bag End.jpg - Tolkien Gateway",900,600,""],"zs445_0":["بای‌واتر","https://tolkiengateway.net/w/images/thumb/f/fb/Ralph_Damiani_-_Across_Middle-earth_-_Bywater.png/1200px-Ralph_Damiani_-_Across_Middle-earth_-_Bywater.png","https://tolkiengateway.net/wiki/Bywater","تصویر مرتبط","منابع تصویری",[445],"Bywater - Tolkien Gateway",1050,527,""],"zs445_1":["بای‌واتر","https://tolkiengateway.net/w/images/thumb/0/0d/Mat%C4%9Bj_%C4%8Cadil_-_Grey_Wanderer.jpg/640px-Mat%C4%9Bj_%C4%8Cadil_-_Grey_Wanderer.jpg","https://tolkiengateway.net/wiki/Bywater_Road","تصویر مرتبط","منابع تصویری",[445],"Bywater Road - Tolkien Gateway",640,459,""],"zs446_0":["باکلند","https://static.wixstatic.com/media/56d8e4_6a6e308e4b694e0686130570bfa333e4~mv2.jpg/v1/fill/w_800%2Ch_663%2Cal_c%2Cq_85%2Cenc_auto/56d8e4_6a6e308e4b694e0686130570bfa333e4~mv2.jpg","https://www.miriamellis.com/post/visiting-buckland-different-hobbits-with-a-different-lifestyle","تصویر مرتبط","منابع تصویری",[446],"Visiting Buckland: Different Hobbits with a Different Lifestyle",800,663,""],"zs446_5":["باکلند","https://static.wixstatic.com/media/56d8e4_6d3de22975de43da9d6e67d2e9ce26e8~mv2.jpg/v1/fill/w_980%2Ch_526%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/56d8e4_6d3de22975de43da9d6e67d2e9ce26e8~mv2.jpg","https://www.miriamellis.com/post/visiting-buckland-different-hobbits-with-a-different-lifestyle","تصویر مرتبط","منابع تصویری",[446],"Visiting Buckland: Different Hobbits with a Different Lifestyle",980,526,""],"zs447_0":["کریک‌هالو","https://tolkiengateway.net/w/images/thumb/2/20/Mat%C4%9Bj_%C4%8Cadil_-_Crickhollow.jpg/800px-Mat%C4%9Bj_%C4%8Cadil_-_Crickhollow.jpg","https://tolkiengateway.net/wiki/Crickhollow","تصویر مرتبط","منابع تصویری",[447],"Crickhollow - Tolkien Gateway",800,540,""],"zs447_1":["کریک‌هالو","https://middle-earth-journeys.com/webpageimages/003chb600.png","https://middle-earth-journeys.com/showimage.php?image=003chb600.png&page=49","تصویر مرتبط","منابع تصویری",[447],"Middle-earth Journeys - Viewing Image - Crickhollow",600,472,""],"zs449_1":["بلندی‌های گورپشته","https://custom-images.strikinglycdn.com/res/hrscywv4p/image/upload/c_limit%2Cfl_lossy%2Ch_9000%2Cw_1200%2Cf_auto%2Cq_auto/12666761/EU9TSIf60yQcVt9iXmOEGFiHIQrOtz3.png","https://monnphilly.mystrikingly.com/blog/fog-on-the-barrow-downs","تصویر مرتبط","منابع تصویری",[449],"Fog on the barrow downs",1050,447,""],"zs449_2":["بلندی‌های گورپشته","https://laurelinarchives.org/sites/default/files/gallery/2025/07/18/barrow-downs_65820.png","https://laurelinarchives.org/node/65820","تصویر مرتبط","منابع تصویری",[449],"The Barrow-Downs | The Laurelin Archives",1024,514,""],"zs449_5":["بلندی‌های گورپشته","https://lotro-wiki.com/images/thumb/6/6c/Barrow-downs-middle.jpg/900px-Barrow-downs-middle.jpg","https://lotro-wiki.com/wiki/Barrow-downs","تصویر مرتبط","منابع تصویری",[449],"Checking your browser",900,506,""],"zs450_2":["اسبچهٔ راهوار","https://khorazirart.files.wordpress.com/2023/07/places_in_middle-earth_bree.jpg","https://khorazirart.wordpress.com/2023/08/04/the-prancing-pony/","تصویر مرتبط","منابع تصویری",[450],"The Prancing Pony – khorazir",720,1038,""],"zs450_5":["اسبچهٔ راهوار","https://www.thefandomentals.com/wp-content/uploads/2016/11/prancing_pony_by_breath_art-d9xns5p.jpg","https://www.thefandomentals.com/lord-rings-re-read-sign-prancing-pony/","تصویر مرتبط","منابع تصویری",[450],"Lord of the Rings Re-Read: At the Sign of the Prancing Pony - The Fandomentals",600,840,""],"zs450_9":["اسبچهٔ راهوار","https://d2cbe6qj96hbor.cloudfront.net/puzzles/6ARR11TYZT3KJDCO.jpg","https://www.jigidi.com/jigsaw-puzzle/4syobjaf/bree-stay-at-the-famous-prancing-pony-by-beverly-arce/","تصویر مرتبط","منابع تصویری",[450],"Solve Bree / Stay at the famous Prancing Pony! - by Beverly Arce ☘️ 🍄 jigsaw puzzle online with 99 pieces",564,705,""],"zs451_5":["ودرتاپ","https://lotro-wiki.com/images/thumb/8/83/Weathertop.jpg/1200px-Weathertop.jpg","https://lotro-wiki.com/wiki/Weathertop","تصویر مرتبط","منابع تصویری",[451],"Checking your browser",1050,591,""],"zs451_7":["ودرتاپ","https://laurelinarchives.org/sites/default/files/gallery/2009/07/31/weathertop_154.jpg","https://laurelinarchives.org/node/154","تصویر مرتبط","منابع تصویری",[451],"Weathertop | The Laurelin Archives",1024,768,""],"zs452_1":["برندی‌واین","https://tolkiengateway.net/w/images/thumb/8/8f/Miriam_Ellis_-_Marcho_and_Blanco_cross_the_Brandywine.jpg/640px-Miriam_Ellis_-_Marcho_and_Blanco_cross_the_Brandywine.jpg","https://tolkiengateway.net/wiki/Brandywine_Bridge","تصویر مرتبط","منابع تصویری",[452],"Brandywine Bridge - Tolkien Gateway",640,534,""],"zs454_0":["میت‌ایتل","https://images.squarespace-cdn.com/content/v1/54e310f0e4b0f4a6ba3ac899/1642715485835-0XWA6QAMP9FMSYSPAJBQ/ScreenShot_2022-01-19_225933_0.jpg","https://www.containsmoderateperil.com/blog/2022/1/20/lotro-the-angle-of-mitheithel-preview","تصویر مرتبط","منابع تصویری",[454],"LOTRO: The Angle of Mitheithel Preview  — Contains Moderate Peril",1050,656,""],"zs454_1":["میت‌ایتل","https://lotro-wiki.com/images/thumb/b/be/Mitheithel_Cardolan.jpg/800px-Mitheithel_Cardolan.jpg","https://lotro-wiki.com/wiki/Mitheithel","تصویر مرتبط","منابع تصویری",[454],"Checking your browser",800,450,""],"zs455_1":["تپه‌های ترول","https://lotro-wiki.com/images/thumb/9/92/The_Trollshaws.jpg/1200px-The_Trollshaws.jpg","https://lotro-wiki.com/wiki/Trollshaws","تصویر مرتبط","منابع تصویری",[455],"Trollshaws - Lotro-Wiki.com",1050,591,""],"zs455_2":["تپه‌های ترول","https://jetmode.title-pending.com/lotro/explorer/ruinsofthetrollshaws/ruinsofthetrollshaws-map.jpg","https://jetmode.title-pending.com/lotro/explorer/ruinsofthetrollshaws/index.html","تصویر مرتبط","منابع تصویری",[455],"",1050,656,""],"zs456_0":["تاربَد","https://www.lotro-wiki.fr/images/thumb/a/a7/Tharbad.jpg/1200px-Tharbad.jpg","https://www.lotro-wiki.fr/index.php/Tharbad","تصویر مرتبط","منابع تصویری",[456],"Tharbad — Lotro-wiki",1050,591,""],"zs458_0":["رووانیون","https://lotro-wiki.com/images/2/28/Rhovanion_map.jpg","https://lotro-wiki.com/wiki/Rhovanion","تصویر مرتبط","منابع تصویری",[458],"Rhovanion - Lotro-Wiki.com",1024,768,""],"zs458_1":["رووانیون","https://www.worldanvil.com/uploads/maps/6e7db974606749b52668f4d03fd218c0.jpg","https://www.worldanvil.com/w/middle-earth-lomarandil/map/94910267-b940-4cea-8845-3e3abc3990a0","تصویر مرتبط","منابع تصویری",[458],"Rhovanion  in Middle Earth| World Anvil",1050,1050,""],"zs458_6":["رووانیون","https://imgv2-1-f.scribdassets.com/img/document/406865871/original/5f5e682991/1688823747?v=1","https://www.scribd.com/document/406865871/CB72303-Rhovanion-Region-Guide-endpapers-PDF-version-pdf","تصویر مرتبط","منابع تصویری",[458],"Rhovanion: A Guide to Middle-earth | PDF | Middle Earth | J. R. R. Tolkien",768,1024,""],"zs459_3":["کوه‌های مه‌آلود","https://tolkiengateway.net/w/images/9/9b/J.R.R._Tolkien_-_The_Misty_Mountains_looking_West_from_the_Eyrie_towards_Goblin_Gate.jpg","https://tolkiengateway.net/wiki/Misty_Mountains","تصویر مرتبط","منابع تصویری",[459],"Misty Mountains - Tolkien Gateway",515,385,""],"zs464_2":["شهر دریاچه","https://i.scdn.co/image/ab67616d0000b273164092beabb5ac66f585c640","https://open.spotify.com/album/2mZYab0veeJuqwLXPhdHzj","تصویر مرتبط","منابع تصویری",[464],"Laketown (The Hobbit Lofi) - Single by Chill Astronaut | Spotify",640,640,""],"zs464_5":["شهر دریاچه","https://img3.wikia.nocookie.net/__cb20140331031413/lotr/images/d/de/Art_hobbit-laketown-05.jpg","https://lotr.wikia.com/wiki/Lake-town","تصویر مرتبط","منابع تصویری",[464],"Lake-town | The One Wiki to Rule Them All | Fandom",1050,920,""],"zs464_6":["شهر دریاچه","https://forum.profantasy.com/uploads/2019/02/2019-02-09%2011_01_00-Photos.jpg","https://forum.profantasy.com/discussion/9039/new-project-lake-town","تصویر مرتبط","منابع تصویری",[464],"New Project - Lake-Town — ProFantasy Community Forum",1050,654,""],"zs467_0":["تپه‌های آهن","https://lotro-wiki.com/images/thumb/a/a6/The_Ironfold.jpg/800px-The_Ironfold.jpg","https://lotro-wiki.com/wiki/Iron_Hills","تصویر مرتبط","منابع تصویری",[467],"Checking your browser",800,450,""],"zs467_3":["تپه‌های آهن","https://images3.wikia.nocookie.net/__cb20111129000456/lotr/images/9/96/830px-IronHills.jpg","https://lotr.wikia.com/wiki/Iron_Hills","تصویر مرتبط","منابع تصویری",[467],"Iron Hills | The One Wiki to Rule Them All | Fandom",830,575,""],"zs469_0":["دشت‌های زنبق","https://tolkiengateway.net/w/images/thumb/2/24/L%C3%ADda_Holubov%C3%A1_-_Gladden_Fields.jpg/539px-L%C3%ADda_Holubov%C3%A1_-_Gladden_Fields.jpg","https://tolkiengateway.net/wiki/File%3AL%C3%ADda_Holubov%C3%A1_-_Gladden_Fields.jpg","تصویر مرتبط","منابع تصویری",[469],"File:Lída Holubová - Gladden Fields.jpg - Tolkien Gateway",539,768,""],"zs471_0":["کارادراس","https://miro.medium.com/0%2Af1HtE2q0EDS6mboa","https://medium.com/adams-notebook/crossing-caradhras-a-second-note-on-tolkien-and-scott-d3238cf65c3a","تصویر مرتبط","منابع تصویری",[471],"Crossing Caradhras: a Second Note on Tolkien and Scott | by Adam Roberts | Adam’s Notebook | Medium",1050,685,""],"zs471_3":["کارادراس","https://jrrtolkien.fr/images/illustration-le-seigneur-des-anneaux-par-john-howe-19.webp","https://jrrtolkien.fr/galerie/illustration-le-seigneur-des-anneaux-par-john-howe-19.html","تصویر مرتبط","منابع تصویری",[471],"The Company Approaches Caradhras, par John Howe | J.R.R. Tolkien",1050,716,""],"zs471_5":["کارادراس","https://img4.wikia.nocookie.net/__cb20101215004839/lotr/images/a/a4/Caradhras.png","https://lotr.wikia.com/wiki/Caradhras","تصویر مرتبط","منابع تصویری",[471],"Caradhras | The One Wiki to Rule Them All | Fandom",1050,435,""],"zs472_3":["دروازهٔ دورین","https://d2j6dbq0eux0bg.cloudfront.net/images/37757245/5594527655.png","https://moonislandarts.com/shop/The-Lord-of-the-Rings-The-Doors-of-Durin-NO-TITLES-p774667028","تصویر مرتبط","منابع تصویری",[472],"The Lord of the Rings : The Doors of Durin (NO TITLES) - Store - Moon Island Arts",554,800,""],"zs475_0":["کاراس گالادون","https://tolkiengateway.net/w/images/2/2d/Ted_Nasmith_-_The_Great_Tree_at_Caras_Galadhon.jpg","https://tolkiengateway.net/wiki/Caras_Galadhon","تصویر مرتبط","منابع تصویری",[475],"Caras Galadhon - Tolkien Gateway",1050,1021,""],"zs475_5":["کاراس گالادون","https://www.lotro-wiki.fr/images/thumb/3/38/Caras_Galadhon_ext.jpg/1600px-Caras_Galadhon_ext.jpg","https://www.lotro-wiki.fr/index.php/Caras_Galadhon","تصویر مرتبط","منابع تصویری",[475],"Caras Galadhon — Lotro-wiki",1050,591,""],"zs476_0":["فانگورن","https://tolkiengateway.net/w/images/2/2f/J.R.R._Tolkien_-_Fangorn_Forest.jpg","https://tolkiengateway.net/wiki/Fangorn_Forest","تصویر مرتبط","منابع تصویری",[476],"Fangorn Forest - Tolkien Gateway",1000,747,""],"zs476_2":["فانگورن","https://wanderingnoldodotcom.files.wordpress.com/2016/06/tn-fangorn_forest.jpg","https://wanderingnoldo.com/fangorn-the-entwood/","تصویر مرتبط","منابع تصویری",[476],"Fangorn – The Entwood | Wandering Noldo",1050,766,""],"zs476_4":["فانگورن","https://tolkiengateway.net/w/images/archive/4/4a/20151011144632%21Alan_Lee_-_The_Forest_of_Fangorn.jpg","https://tolkiengateway.net/wiki/File%3AAlan_Lee_-_The_Forest_of_Fangorn.jpg","تصویر مرتبط","منابع تصویری",[476],"File:Alan Lee - The Forest of Fangorn.jpg - Tolkien Gateway",701,1134,""],"zs477_0":["پارت گالن","https://tolkiengateway.net/w/images/thumb/9/91/The_Lord_of_the_Rings_Online_-_Parth_Galen.jpg/800px-The_Lord_of_the_Rings_Online_-_Parth_Galen.jpg","https://tolkiengateway.net/wiki/Parth_Galen","تصویر مرتبط","منابع تصویری",[477],"Parth Galen - Tolkien Gateway",800,450,""],"zs478_0":["آمون هن","https://tolkiengateway.net/w/images/7/73/Scott_Peery_-_Amon_Hen.jpg","https://tolkiengateway.net/wiki/Amon_Hen","تصویر مرتبط","منابع تصویری",[478],"Amon Hen - Tolkien Gateway",900,660,""],"zs478_2":["آمون هن","https://stephencwinter.files.wordpress.com/2022/07/wp-1657347369241.jpg","https://stephencwinter.com/2022/07/09/take-off-the-ring-frodos-inner-struggle-upon-amon-hen/","تصویر مرتبط","منابع تصویری",[478],"“Take Off the Ring!” Frodo’s Inner Struggle Upon Amon Hen. | Wisdom from The Lord of the Rings",1000,833,""],"zs479_6":["آرگونات","https://mir-s3-cdn-cf.behance.net/project_modules/max_3840/cc7799186070015.656f0a9246196.jpg","https://www.behance.net/gallery/186070015/Argonath","تصویر مرتبط","منابع تصویری",[479],"Argonath :: Behance",1050,763,""],"zs480_1":["رائوروس","https://lotro-wiki.fr/images/thumb/1/1e/Rauros_2.jpg/1200px-Rauros_2.jpg","https://lotro-wiki.fr/index.php/Rauros","تصویر مرتبط","منابع تصویری",[480],"Rauros — Lotro-wiki",1050,591,""],"zs481_1":["ادوراس","https://64.media.tumblr.com/tumblr_m1lv1l1Ilg1rss2pho1_1280.jpg","https://alan-and-john.tumblr.com/post/20067930257/edoras-by-alan-lee","تصویر مرتبط","منابع تصویری",[481],"The Art of Alan Lee and John Howe : Edoras by Alan Lee",1050,1074,""],"zs482_8":["مدوسلد","https://miro.medium.com/v2/resize%3Afit%3A2560/1%2A9s3ZUSFU-NFP_nn1G6K0Fw.jpeg","https://medium.com/stories-to-imagine/heorot-tolkiens-meduseld-hall-of-kings-8524a27e313b","تصویر مرتبط","منابع تصویری",[482],"Heorot — Tolkien’s Meduseld, Hall Of Kings | by Mark David | Stories To Imagine | Medium",1050,642,""],"zs483_0":["درهٔ هلم","https://1.bp.blogspot.com/-b0jmjReYFh4/Xntoicq1T_I/AAAAAAAAA10/USu1hhZs-BAQNDJ4tV8-Y1AK16d9BGuOgCPcBGAYYCw/s640/94B25D3D-8202-490A-9921-1A5BC2DA9331.jpeg","https://philipreeveblog.blogspot.com/2020/06/the-lord-of-rings-5-helms-deep-and-emyn.html","تصویر مرتبط","منابع تصویری",[483],"The Lord of the Rings 5: Helm's Deep and the Emyn Muil",487,640,""],"zs483_1":["درهٔ هلم","https://static.wixstatic.com/media/780964_7d016f16e20e4d48a9b2e21c4108ebf2~mv2.jpg/v1/fill/w_5807%2Ch_4305%2Cal_c%2Cq_90%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/780964_7d016f16e20e4d48a9b2e21c4108ebf2~mv2.jpg","https://www.darceyfloart.co/product-page/their-not-alone-helm-s-deep-print","تصویر مرتبط","منابع تصویری",[483],"The Battle of Helm's Deep Print - Lord of The Rings Art Ft. Gandalf and The Rohirrim",1050,778,""],"zs483_2":["درهٔ هلم","https://media.moddb.com/images/groups/1/2/1488/j-r-r-tolkien-22helms-deep22-from-22the-two-towers22-john-howe.jpg","https://theroadlotr.wordpress.com/helms-deep/","تصویر مرتبط","منابع تصویری",[483],"Chapter XII: Helm’s Deep – The Road",1050,478,""],"zs486_1":["گذرگاه ایزن","https://lotro-wiki.com/images/thumb/0/09/Fords_of_Isen-7.jpg/1067px-Fords_of_Isen-7.jpg","https://lotro-wiki.com/wiki/The_Fords_of_Isen","تصویر مرتبط","منابع تصویری",[486],"Checking your browser",1050,590,""],"zs486_4":["گذرگاه ایزن","https://s3.amazonaws.com/hallofbeorn-resources/Images/LotR/Cards/DE/The-Voice-of-Isengard/Fords-of-Isen.jpg","https://hallofbeorn.com/LotR/Details/Fords-of-Isen-VoI?Lang=DE","تصویر مرتبط","منابع تصویری",[486],"Hall of Beorn",423,600,""],"zs487_0":["ارتانک","https://w.wallhaven.cc/full/lm/wallhaven-lmj9ly.jpg","https://wallhaven.cc/w/lmj9ly","تصویر مرتبط","منابع تصویری",[487],"J. R. R. Tolkien, The Lord of the Rings, Isengard, Orthanc, tower, artwork, fantasy art, landscape | 1920x1080 Wallpaper - wallhaven.cc",1050,591,""],"zs488_1":["دونلند","https://tolkiengateway.net/w/images/thumb/5/54/The_Lord_of_the_Rings_Online_-_Dunland.jpg/1200px-The_Lord_of_the_Rings_Online_-_Dunland.jpg","https://tolkiengateway.net/wiki/Dunland","تصویر مرتبط","منابع تصویری",[488],"Dunland - Tolkien Gateway",1050,552,""],"zs488_3":["دونلند","https://img1.wikia.nocookie.net/__cb20120905031248/lotr/images/7/77/DunlandLOTRO.jpg","https://lotr.wikia.com/wiki/Dunland","تصویر مرتبط","منابع تصویری",[488],"Dunland | The One Wiki to Rule Them All | Fandom",1050,591,""],"zs491_3":["اوزگیلیات","https://tolkiengateway.net/w/images/thumb/f/fe/Ralph_Damiani_-_The_Collapse_of_the_Bridge.png/1200px-Ralph_Damiani_-_The_Collapse_of_the_Bridge.png","https://tolkiengateway.net/wiki/Ruin_of_Osgiliath","تصویر مرتبط","منابع تصویری",[491],"Ruin of Osgiliath - Tolkien Gateway",1050,543,""],"zs491_5":["اوزگیلیات","https://tolkiengateway.net/w/images/f/f4/Alan_Lee_-_The_Window_on_the_West.jpg","https://tolkiengateway.net/wiki/Osgiliath","تصویر مرتبط","منابع تصویری",[491],"Osgiliath - Tolkien Gateway",602,1037,""],"zs491_6":["اوزگیلیات","https://miro.medium.com/v2/resize%3Afit%3A1400/1%2AvZOspe11JUvSSuqywe0Cmw.png","https://medium.com/illumination-scholar/the-contractors-of-gondor-why-osgiliaths-bridge-happy-urban-planners-need-a-stern-talking-to-1cb0f9f59915","تصویر مرتبط","منابع تصویری",[491],"Medium",1050,573,""],"zs492_2":["میناس مورگول","https://i1.sndcdn.com/artworks-000119813033-no688m-t1080x1080.jpg","https://soundcloud.com/t-horns_dubmaker/rise-of-minas-morgul-lord-of-the-rings-remix?in=clement-renner%2Fsets%2Flourd","تصویر مرتبط","منابع تصویری",[492],"Listen to Rise Of Minas Morgul ( Lord of the Rings remix ) by T-Horns in lourd playlist online for free on SoundCloud",1050,1050,""],"zs492_9":["میناس مورگول","https://images.steamusercontent.com/ugc/955227220408919911/1F74FD50D9D7B30F084A35152A40FC2D6EF997B5/?ima=fit&imcolor=%23000000&impolicy=Letterbox&imw=512&letterbox=false","https://steamcommunity.com/sharedfiles/filedetails/?id=1621275473","تصویر مرتبط","منابع تصویری",[492],"Steam Workshop::Minas Morgul",512,512,""],"zs493_6":["ایتلی‌ین","https://talesfromthewilds.com/images/quests/Herbalism-in-North-Ithilien-and-the-Wastes.png","https://talesfromthewilds.com/quest-herbalism/","تصویر مرتبط","منابع تصویری",[493],"Quest: Herbalism in North Ithilien and the Wastes | Rhovaniel Gilvellon",1024,1024,""],"zs495_0":["پله‌نور","https://ofelvenmake.com/cdn/shop/articles/pelennor_fields_c0516219-8393-4700-82c5-9ad4264d0b3c.jpg?v=1740754047&width=2048","https://ofelvenmake.com/blogs/the-elven-times/pelennor-fields-the-decisive-battle-in-middle-earths-war-of-the-ring","تصویر مرتبط","منابع تصویری",[495],"Pelennor Fields: The Decisive Battle in Middle-earth's War of the Ring",1024,704,""],"zs495_2":["پله‌نور","https://tolkiengateway.net/w/images/d/d8/Ray_Minn_-_Minas_Tirith_over_the_Pelennor_Fields.jpg","https://tolkiengateway.net/wiki/File%3ARay_Minn_-_Minas_Tirith_over_the_Pelennor_Fields.jpg","تصویر مرتبط","منابع تصویری",[495],"File:Ray Minn - Minas Tirith over the Pelennor Fields.jpg - Tolkien Gateway",1050,697,""],"zs495_3":["پله‌نور","https://tolkiengateway.net/w/images/thumb/6/64/Per_Sj%C3%B6gren_-_The_Battle_of_the_Pelennor_Fields.jpg/800px-Per_Sj%C3%B6gren_-_The_Battle_of_the_Pelennor_Fields.jpg","https://tolkiengateway.net/wiki/Battle_of_the_Pelennor_Fields","تصویر مرتبط","منابع تصویری",[495],"Battle of the Pelennor Fields - Tolkien Gateway",800,591,""],"zs496_1":["دول آمروت","https://lotro-wiki.com/images/thumb/8/8d/Dol_Amroth.jpg/900px-Dol_Amroth.jpg","https://lotro-wiki.com/wiki/Dol_Amroth","تصویر مرتبط","منابع تصویری",[496],"Checking your browser",900,506,""],"zs496_3":["دول آمروت","https://www.lotro-wiki.fr/images/thumb/8/8d/Dol_Amroth.jpg/800px-Dol_Amroth.jpg","https://www.lotro-wiki.fr/index.php/Dol_Amroth","تصویر مرتبط","منابع تصویری",[496],"Dol Amroth — Lotro-wiki",800,438,""],"zs497_5":["پلارگیر","https://media.moddb.com/cache/images/mods/1/13/12445/thumb_620x2000/ScreenShot142-1.jpg","https://www.moddb.com/mods/merp-middle-earth-roleplaying-mod/images/pelargir-wip","تصویر مرتبط","منابع تصویری",[497],"Pelargir WIP image - MERP | Middle-Earth Roleplaying Project mod for Elder Scrolls IV: Oblivion - ModDB",620,388,""],"zs498_1":["راه مردگان","https://i0.wp.com/voyagecomics.com/wp-content/uploads/2019/11/Army_of_the_dead.jpg?fit=1024%2C769&ssl=1","https://voyagecomics.com/2019/11/01/the-paths-of-the-dead-aragorn-and-the-harrowing-of-hell/","تصویر مرتبط","منابع تصویری",[498],"The Paths of the Dead: Aragorn and the Harrowing of Hell - Voyage Comics",1024,769,""],"zs498_4":["راه مردگان","https://static.wixstatic.com/media/8b241b_95f2394612f847048017bee2641ffa10~mv2.jpg/v1/fill/w_480%2Ch_600%2Cal_c%2Clg_1%2Cq_80%2Cenc_avif%2Cquality_auto/8b241b_95f2394612f847048017bee2641ffa10~mv2.jpg","https://www.edbeardjr.com/product-page/paths-of-the-dead-j-r-r-tolkien","تصویر مرتبط","منابع تصویری",[498],"Paths of the Dead - J.R.R. Tolkien | Art of Ed Beard Jr",480,600,""],"zs500_0":["بلفالاس","https://lotro-wiki.com/images/6/6f/Belfalas_%28King%27s_Gondor%29_map.jpg","https://lotro-wiki.com/wiki/The_Havens_of_Belfalas_%28King%27s_Gondor%29","تصویر مرتبط","منابع تصویری",[500],"Checking your browser",1024,768,""],"zs500_1":["بلفالاس","https://lotro-wiki.com/images/thumb/5/50/Cathlond.jpg/1200px-Cathlond.jpg","https://lotro-wiki.com/wiki/Bay_of_Belfalas","تصویر مرتبط","منابع تصویری",[500],"Bay of Belfalas - Lotro-Wiki.com",1050,591,""],"zs500_2":["بلفالاس","https://2.bp.blogspot.com/-q34pgc3bEng/UHID033pU_I/AAAAAAAABAo/RD8FK4Hb8qg/s1600/ScannedImage-2.jpg","https://intothedarkdimension.blogspot.com/2012/06/havens-of-gondor-chivalrous-heart-of.html","تصویر مرتبط","منابع تصویری",[500],"DarkDimension: Havens of Gondor - The Land of Belfalas: the chivalrous heart of the bulwark of Middle-earth.",1050,799,""],"zs501_0":["کایر آندروس","https://vignette.wikia.nocookie.net/lucerne/images/4/41/Cair_Andros.jpg/revision/latest/scale-to-width-down/400?cb=20130110201014","https://lucerne.fandom.com/wiki/Cair_Andros","تصویر مرتبط","منابع تصویری",[501],"Cair Andros | Lucerne Wiki | Fandom",400,566,""],"zs501_1":["کایر آندروس","https://media.moddb.com/images/mods/1/12/11169/ca1.jpg","https://www.moddb.com/mods/third-age-total-war/images/cair-andros","تصویر مرتبط","منابع تصویری",[501],"Cair Andros image - Third Age - Total War mod for Medieval II: Total War: Kingdoms - ModDB",1024,768,""],"zs502_3":["دروازهٔ سیاه","https://4.bp.blogspot.com/-zSzPofalDdU/Wsy7QiDDMZI/AAAAAAAAXTc/1SR8gUJwgHIKv7LKASWSa9zcHc8i0I3BgCLcBGAs/s1600/the%2Bblack%2Bgate%2Bopens.jpg","https://theedgeoftheprecipice.blogspot.com/2018/04/another-lotr-read-along-black-gate.html","تصویر مرتبط","منابع تصویری",[502],"The Edge of the Precipice: Another LOTR Read-Along: The Black Gate Opens (ROTK 5, 10)",1050,575,""],"zs503_3":["باراد دور","https://vignette.wikia.nocookie.net/lotr/images/0/0b/Barad_dur.jpg/revision/latest?cb=20150817150955&path-prefix=pl","https://lotr.fandom.com/pl/wiki/Barad-d%C3%BBr","تصویر مرتبط","منابع تصویری",[503],"Barad-dûr | Śródziemie Wiki | Fandom",1050,1118,""],"zs503_5":["باراد دور","https://abrakadabra.fun/uploads/posts/2022-01/1642016645_4-abrakadabra-fun-p-barad-dur-9.jpg","https://abrakadabra.fun/16300-barad-dur.html","تصویر مرتبط","منابع تصویری",[503],"Барад дур - фото и картинки abrakadabra.fun",1050,591,""],"zs504_4":["کیریت اونگول","https://i.sstatic.net/b1UJn.jpg","https://scifi.stackexchange.com/questions/228482/why-did-gondor-build-the-tower-cirith-ungol-near-shelobs-lair","تصویر مرتبط","منابع تصویری",[504],"tolkiens legendarium - Why did Gondor build the tower, Cirith Ungol, near Shelob's lair? - Science Fiction & Fantasy Stack Exchange",1000,600,""],"zs504_5":["کیریت اونگول","https://cdn.gallerix.asia/sr/G/1115971022/758317979.jpg","https://gallerix.org/storeroom/1115971022/N/758317979/","تصویر مرتبط","منابع تصویری",[504],"ma Tolkien45 Robert Goldsmith Tower of Cirith Ungol — Robert Goldsmith",470,700,""],"zs505_1":["تونل شلوب","https://i0.wp.com/theroadlotr.wordpress.com/wp-content/uploads/2019/07/ffg-toroch-ungol.jpg?fit=1200%2C876&ssl=1","https://theroadlotr.wordpress.com/shelobs-lair/","تصویر مرتبط","منابع تصویری",[505],"Chapter XVII: Shelob’s Lair – The Road",1050,767,""],"zs506_1":["مرداب‌های مردگان","https://i0.wp.com/visionofthepalantir.com/wp-content/uploads/2019/07/02dead_marshes_by_dandandantheman.jpg?fit=1200%2C443&ssl=1","https://visionofthepalantir.com/2019/07/11/the-dead-marshes-there-and-back-again/","تصویر مرتبط","منابع تصویری",[506],"The Dead Marshes: There and Back Again – Vision Of The Palantir",1050,388,""],"zs507_0":["داگورلاد","https://miro.medium.com/max/894/1%2AG9ZF8J74KgNAnnemLv8J6Q.jpeg","https://medium.com/%40alejandro.orradre/inside-middle-earth-the-battle-of-dagorlad-89f1e3cc14d","تصویر مرتبط","منابع تصویری",[507],"Inside Middle-earth — The Battle of Dagorlad | by Alejandro Orradre | Medium",894,723,""],"zs508_4":["گورگوروت","https://vignette.wikia.nocookie.net/merp/images/1/1c/Gorgoroth.jpg/revision/latest?cb=20120920133740","https://merp.wikia.com/wiki/Gorgoroth","تصویر مرتبط","منابع تصویری",[508],"Plateau of Gorgoroth | The New Notion Club Archives | Fandom",1050,796,""],"zs508_8":["گورگوروت","https://3.bp.blogspot.com/-vNkCSuSJl3A/UJVYul2SDyI/AAAAAAAABYo/XI2oP1uF1Uo/s1600/Sauron%27s%2BRoad.jpg","https://intothedarkdimension.blogspot.com/2012/06/gorgoroth-review-of-sourcebook-for.html","تصویر مرتبط","منابع تصویری",[508],"DarkDimension: Gorgoroth - a review of a sourcebook for the darkest lands of Mordor",1050,679,""],"zs510_0":["رون","https://tolkiengateway.net/w/images/6/6f/The_Lord_of_the_Rings_%28film_series%29_-_Rhun_map.jpg","https://tolkiengateway.net/wiki/Rh%C3%BBn","تصویر مرتبط","منابع تصویری",[510],"Rhûn - Tolkien Gateway",888,1112,""],"zs510_3":["رون","https://www.looper.com/img/gallery/the-rings-of-power-what-does-tolkien-say-about-say-about-rhn/rhn-is-close-to-the-origin-of-men-and-elves-1724886716.jpg","https://www.looper.com/1652890/the-rings-of-power-tolkien-rhun-explained/","تصویر مرتبط","منابع تصویری",[510],"The Rings Of Power: What Does Tolkien Say About Rhûn?",780,438,""],"zs510_5":["رون","https://www.ardapedia.org/w/images/thumb/f/f2/Ted_Nasmith_%E2%80%93_The_Sea_of_Rh%C3%BBn.jpg/1200px-Ted_Nasmith_%E2%80%93_The_Sea_of_Rh%C3%BBn.jpg","https://www.ardapedia.org/wiki/Meer_von_Rh%C3%BBn","تصویر مرتبط","منابع تصویری",[510],"Meer von Rhûn – Ardapedia",1050,380,""],"zs511_1":["هاراد","https://th01.deviantart.net/fs71/PRE/f/2014/111/a/0/palace_of_the_corsairs__harad_by_direimpulse-d7ahq9v.jpg","https://forums.revora.net/topic/89259-harad-faction-concept/","تصویر مرتبط","منابع تصویری",[511],"Harad faction - concept - Harad faction - Revora Forums",1050,743,""],"zs511_5":["هاراد","https://www.divide-and-conquer-ago.com/factions/harad/images/042-soldado-sureno-alexandr-elichev.webp","https://www.divide-and-conquer-ago.com/factions/harad/","تصویر مرتبط","منابع تصویری",[511],"Haradrim Tribes · Divide and Conquer: AI and Gameplay Overhaul",1050,939,""],"zs511_7":["هاراد","https://images.igdb.com/igdb/image/upload/t_1080p/sc10pc1.png","https://ocean-of-games.com/game/380534/the-lord-of-the-rings-online-kingdoms-of-harad","تصویر مرتبط","منابع تصویری",[511],"The Lord of the Rings Online: Kingdoms of Harad (2025) - Ocean of Games",1050,591,""],"zs512_3":["اومبار","https://lotro-wiki.com/images/thumb/8/8f/Umbar_Baharb%C3%AAl.jpg/1200px-Umbar_Baharb%C3%AAl.jpg","https://lotro-wiki.com/wiki/Umbar_Baharb%C3%AAl","تصویر مرتبط","منابع تصویری",[512],"Umbar Baharbêl - Lotro-Wiki.com",1050,591,""],"zs512_5":["اومبار","https://theonering.ru/_pu/0/12945208.jpg","https://theonering.ru/umbar","تصویر مرتبط","منابع تصویری",[512],"Умбар",1024,666,""],"zs514_6":["کوئی‌وینن","https://static.wixstatic.com/media/36bb8c_60340dc776aa4c29a30f643a6f32229a~mv2.png/v1/fill/w_700%2Ch_410%2Cal_c%2Clg_1%2Cq_85/36bb8c_60340dc776aa4c29a30f643a6f32229a~mv2.png","https://www.fantastikdiyarlar.com/post/cuivi%C3%A9nen","تصویر مرتبط","منابع تصویری",[514],"Cuiviénen",700,410,""],"zs515_1":["هیلدورین","https://tolkiengateway.net/w/images/4/47/Lady_Elleth_-_First_Sunrise.png","https://tolkiengateway.net/wiki/Hild%C3%B3rien","تصویر مرتبط","منابع تصویری",[515],"Hildórien - Tolkien Gateway",600,800,""],"zs99_4":["واردا","https://media.licdn.com/dms/image/v2/D4E22AQFvuxu6VYRHpw/feedshare-shrink_800/feedshare-shrink_800/0/1712488114272?e=2147483647&t=K-FO4m96DJdvQqOeEzXdYrJ8e25tIqj5taMR46xcNSk&v=beta","https://www.linkedin.com/posts/stephen-walsh-1103b791_etsy-tolkien-tolkienart-activity-7182695749783027712-z88E","تصویر مرتبط","منابع تصویری",[99],"#etsy #tolkien #tolkienart #tolkienprint #silmarillion #lotr #varda #watercolour #lordoftherings | Stephen Walsh",800,800,""],"zm0p1":["یاران حلقه","https://image.tmdb.org/t/p/original/6ydhsPPznlsaU3QPX8DJdHab6IP.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/posters","پوستر","TMDB",[],"TMDB · 6ydhsPPznlsaU3QPX8DJdHab6IP.jpg",733,1100,""],"zm0p2":["یاران حلقه","https://image.tmdb.org/t/p/original/373sRw7cTJcy58Uxq5bObdat1Jw.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/posters","پوستر","TMDB",[],"TMDB · 373sRw7cTJcy58Uxq5bObdat1Jw.jpg",772,1100,""],"zm0p3":["یاران حلقه","https://image.tmdb.org/t/p/original/M23xZh9Ufe37xB0zbTMzT2zJXj.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/posters","پوستر","TMDB",[],"TMDB · M23xZh9Ufe37xB0zbTMzT2zJXj.jpg",733,1100,""],"zm0p4":["یاران حلقه","https://image.tmdb.org/t/p/original/m287YG5elS0sfuo9eun59l3tp3k.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/posters","پوستر","TMDB",[],"TMDB · m287YG5elS0sfuo9eun59l3tp3k.jpg",733,1100,""],"zm0p5":["یاران حلقه","https://image.tmdb.org/t/p/original/9TxUaqUfLqcTB5jFUm1MAmOlVWt.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/posters","پوستر","TMDB",[],"TMDB · 9TxUaqUfLqcTB5jFUm1MAmOlVWt.jpg",733,1100,""],"zm0p6":["یاران حلقه","https://image.tmdb.org/t/p/original/wQiovNqzmUfzs1drytY9s5OObkF.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/posters","پوستر","TMDB",[],"TMDB · wQiovNqzmUfzs1drytY9s5OObkF.jpg",733,1100,""],"zm0p7":["یاران حلقه","https://image.tmdb.org/t/p/original/jL87rQEqZktpgbGAmZPARWMOLEy.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/posters","پوستر","TMDB",[],"TMDB · jL87rQEqZktpgbGAmZPARWMOLEy.jpg",733,1100,""],"zm0p8":["یاران حلقه","https://image.tmdb.org/t/p/original/vp64snxK4cE1xObiiYn60lfyoDv.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/posters","پوستر","TMDB",[],"TMDB · vp64snxK4cE1xObiiYn60lfyoDv.jpg",733,1100,""],"zm0p9":["یاران حلقه","https://image.tmdb.org/t/p/original/8OAgdVQhpg4u4FJFQFD788h9M8F.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/posters","پوستر","TMDB",[],"TMDB · 8OAgdVQhpg4u4FJFQFD788h9M8F.jpg",733,1100,""],"zm0p10":["یاران حلقه","https://image.tmdb.org/t/p/original/mX7glnQhRkRIP0kjnIfDzOsZtXP.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/posters","پوستر","TMDB",[],"TMDB · mX7glnQhRkRIP0kjnIfDzOsZtXP.jpg",733,1100,""],"zm0p11":["یاران حلقه","https://image.tmdb.org/t/p/original/15OTAxgn4SoD2mw2UUGDljGl911.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/posters","پوستر","TMDB",[],"TMDB · 15OTAxgn4SoD2mw2UUGDljGl911.jpg",733,1100,""],"zm1p1":["دو برج","https://image.tmdb.org/t/p/original/nGTbPsTnwgfUe4HqHgAobyBGvuA.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/posters","پوستر","TMDB",[],"TMDB · nGTbPsTnwgfUe4HqHgAobyBGvuA.jpg",733,1100,""],"zm1p2":["دو برج","https://image.tmdb.org/t/p/original/fdWTmXK0m5Epd8RIqDPRkIsV9o3.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/posters","پوستر","TMDB",[],"TMDB · fdWTmXK0m5Epd8RIqDPRkIsV9o3.jpg",733,1100,""],"zm1p3":["دو برج","https://image.tmdb.org/t/p/original/5QuSs8FoGol4ZPpcBVycJuqQEuN.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/posters","پوستر","TMDB",[],"TMDB · 5QuSs8FoGol4ZPpcBVycJuqQEuN.jpg",772,1100,""],"zm1p5":["دو برج","https://image.tmdb.org/t/p/original/kBffCByZc4GLiZRtuvmXOnuJkvM.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/posters","پوستر","TMDB",[],"TMDB · kBffCByZc4GLiZRtuvmXOnuJkvM.jpg",733,1100,""],"zm1p6":["دو برج","https://image.tmdb.org/t/p/original/gfkysQ3fSpxKzCXWFcKdeu1g5VV.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/posters","پوستر","TMDB",[],"TMDB · gfkysQ3fSpxKzCXWFcKdeu1g5VV.jpg",733,1100,""],"zm1p8":["دو برج","https://image.tmdb.org/t/p/original/93UCRqOygETWE1wchQcWwPtbaij.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/posters","پوستر","TMDB",[],"TMDB · 93UCRqOygETWE1wchQcWwPtbaij.jpg",733,1100,""],"zm1p9":["دو برج","https://image.tmdb.org/t/p/original/ixeJqRrzQXNIxOmlik5HCryDZ1d.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/posters","پوستر","TMDB",[],"TMDB · ixeJqRrzQXNIxOmlik5HCryDZ1d.jpg",733,1100,""],"zm1p10":["دو برج","https://image.tmdb.org/t/p/original/hlRW6GBRr6MPCIi3nlhMaKvEPU5.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/posters","پوستر","TMDB",[],"TMDB · hlRW6GBRr6MPCIi3nlhMaKvEPU5.jpg",733,1100,""],"zm2p1":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/bF5zy7sK6NjahI8sINu0Hwj0BtO.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/posters","پوستر","TMDB",[],"TMDB · bF5zy7sK6NjahI8sINu0Hwj0BtO.jpg",772,1100,""],"zm2p2":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/i2FMhWM8Y71C2x8jjMuaX1CKLOz.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/posters","پوستر","TMDB",[],"TMDB · i2FMhWM8Y71C2x8jjMuaX1CKLOz.jpg",772,1100,""],"zm2p5":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/rhxmHG1MwdbHo4ifoTnD0IeRgH2.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/posters","پوستر","TMDB",[],"TMDB · rhxmHG1MwdbHo4ifoTnD0IeRgH2.jpg",733,1100,""],"zm2p7":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/sIcl3p9589sS4pFYU3btORMQvmt.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/posters","پوستر","TMDB",[],"TMDB · sIcl3p9589sS4pFYU3btORMQvmt.jpg",733,1100,""],"zm2p10":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/rN23pvwhCna33kfmgeDFzF2m0Hf.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/posters","پوستر","TMDB",[],"TMDB · rN23pvwhCna33kfmgeDFzF2m0Hf.jpg",733,1100,""],"zm2p12":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/s754FyvUlKXaIzWRzITSZKDOsYj.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/posters","پوستر","TMDB",[],"TMDB · s754FyvUlKXaIzWRzITSZKDOsYj.jpg",741,1100,""],"zm2p13":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/bqBUCIVMmtqyHJQRBRhRbssZiS6.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/posters","پوستر","TMDB",[],"TMDB · bqBUCIVMmtqyHJQRBRhRbssZiS6.jpg",733,1100,""],"zm2p14":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/aWqPhzKLiG8l3GuPKYtKzwHVEIg.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/posters","پوستر","TMDB",[],"TMDB · aWqPhzKLiG8l3GuPKYtKzwHVEIg.jpg",733,1100,""],"zm2p15":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/pG0yOdK4zdfkFBPJ0CVKEwHPAaC.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/posters","پوستر","TMDB",[],"TMDB · pG0yOdK4zdfkFBPJ0CVKEwHPAaC.jpg",733,1100,""],"zm2p16":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/8FJOHmpOmqivKU3v5HeuR6FgUgx.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/posters","پوستر","TMDB",[],"TMDB · 8FJOHmpOmqivKU3v5HeuR6FgUgx.jpg",733,1100,""],"zm2p17":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/5PCxmnY0TvHncG6pXCYJ39FNvjw.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/posters","پوستر","TMDB",[],"TMDB · 5PCxmnY0TvHncG6pXCYJ39FNvjw.jpg",780,1055,""],"zm2p20":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/81oNk271Slt6PZuTrXZUqFbNBrx.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/posters","پوستر","TMDB",[],"TMDB · 81oNk271Slt6PZuTrXZUqFbNBrx.jpg",733,1100,""],"zm2p21":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/gFLPYahAxaHyn4DHnIIKrEmseSF.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/posters","پوستر","TMDB",[],"TMDB · gFLPYahAxaHyn4DHnIIKrEmseSF.jpg",730,1100,""],"zm2p22":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/xCEMM1xjxjI7LoNKkhZkLBmT2wj.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/posters","پوستر","TMDB",[],"TMDB · xCEMM1xjxjI7LoNKkhZkLBmT2wj.jpg",734,1100,""],"zm2p23":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/mv9dcxpj2LJ1RefUEgnEA42KOGW.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/posters","پوستر","TMDB",[],"TMDB · mv9dcxpj2LJ1RefUEgnEA42KOGW.jpg",733,1100,""],"zm3p1":["سفری غیرمنتظره","https://image.tmdb.org/t/p/original/n79NAzaIC3YFHfjRBKpWFYH10V.jpg","https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/posters","پوستر","TMDB",[],"TMDB · n79NAzaIC3YFHfjRBKpWFYH10V.jpg",733,1100,""],"zm3p2":["سفری غیرمنتظره","https://image.tmdb.org/t/p/original/6Ai5hbltIReN2TrWUXk3XFXENrp.jpg","https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/posters","پوستر","TMDB",[],"TMDB · 6Ai5hbltIReN2TrWUXk3XFXENrp.jpg",733,1100,""],"zm3p4":["سفری غیرمنتظره","https://image.tmdb.org/t/p/original/89VuEUkML4p2IPtOWE1M38jicH3.jpg","https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/posters","پوستر","TMDB",[],"TMDB · 89VuEUkML4p2IPtOWE1M38jicH3.jpg",733,1100,""],"zm3p5":["سفری غیرمنتظره","https://image.tmdb.org/t/p/original/qKAis7aDWaH0vHsBPrPyBoHxMQm.jpg","https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/posters","پوستر","TMDB",[],"TMDB · qKAis7aDWaH0vHsBPrPyBoHxMQm.jpg",772,1100,""],"zm3p6":["سفری غیرمنتظره","https://image.tmdb.org/t/p/original/7dXOcaRRfT4Of3rVrDix5igWEL0.jpg","https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/posters","پوستر","TMDB",[],"TMDB · 7dXOcaRRfT4Of3rVrDix5igWEL0.jpg",733,1100,""],"zm3p7":["سفری غیرمنتظره","https://image.tmdb.org/t/p/original/liSHvUuyQSCIyAkKVgBjBKU0vXa.jpg","https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/posters","پوستر","TMDB",[],"TMDB · liSHvUuyQSCIyAkKVgBjBKU0vXa.jpg",734,1100,""],"zm3p8":["سفری غیرمنتظره","https://image.tmdb.org/t/p/original/3tJ0dPlhVzCIXf2V5ISwTRrNoyk.jpg","https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/posters","پوستر","TMDB",[],"TMDB · 3tJ0dPlhVzCIXf2V5ISwTRrNoyk.jpg",733,1100,""],"zm3p9":["سفری غیرمنتظره","https://image.tmdb.org/t/p/original/6zqLbgaB3FtWkCiJXfjqmmmihyl.jpg","https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/posters","پوستر","TMDB",[],"TMDB · 6zqLbgaB3FtWkCiJXfjqmmmihyl.jpg",733,1100,""],"zm3p10":["سفری غیرمنتظره","https://image.tmdb.org/t/p/original/rxMcky8pLprngQgWHcEPcVCVqXv.jpg","https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/posters","پوستر","TMDB",[],"TMDB · rxMcky8pLprngQgWHcEPcVCVqXv.jpg",780,1092,""],"zm3p11":["سفری غیرمنتظره","https://image.tmdb.org/t/p/original/A2gdWD3G7rg8mp8s5VDZbsbFsY1.jpg","https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/posters","پوستر","TMDB",[],"TMDB · A2gdWD3G7rg8mp8s5VDZbsbFsY1.jpg",780,1092,""],"zm3p12":["سفری غیرمنتظره","https://image.tmdb.org/t/p/original/dBw3FILpFX1Bjz4IbEgWRluQELx.jpg","https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/posters","پوستر","TMDB",[],"TMDB · dBw3FILpFX1Bjz4IbEgWRluQELx.jpg",780,1092,""],"zm4p1":["برهوت اسماگ","https://image.tmdb.org/t/p/original/tMcStaukYIRT2BscxZJzULW9zPm.jpg","https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/posters","پوستر","TMDB",[],"TMDB · tMcStaukYIRT2BscxZJzULW9zPm.jpg",733,1100,""],"zm4p2":["برهوت اسماگ","https://image.tmdb.org/t/p/original/5HaCxVy9Zk1fGkU9FvRRYGDRm2a.jpg","https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/posters","پوستر","TMDB",[],"TMDB · 5HaCxVy9Zk1fGkU9FvRRYGDRm2a.jpg",733,1100,""],"zm4p3":["برهوت اسماگ","https://image.tmdb.org/t/p/original/8Bd1ycyd8MnOP4cynKZsRrm2ySa.jpg","https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/posters","پوستر","TMDB",[],"TMDB · 8Bd1ycyd8MnOP4cynKZsRrm2ySa.jpg",733,1100,""],"zm4p4":["برهوت اسماگ","https://image.tmdb.org/t/p/original/w9YgTiuDgdSxfpu5xTLfAtnIqXr.jpg","https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/posters","پوستر","TMDB",[],"TMDB · w9YgTiuDgdSxfpu5xTLfAtnIqXr.jpg",733,1100,""],"zm4p5":["برهوت اسماگ","https://image.tmdb.org/t/p/original/kxIsppCt2GeljSzFWnIk3jBXo4T.jpg","https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/posters","پوستر","TMDB",[],"TMDB · kxIsppCt2GeljSzFWnIk3jBXo4T.jpg",733,1100,""],"zm4p6":["برهوت اسماگ","https://image.tmdb.org/t/p/original/ve3sqHNMy7JJgkFaJG6xDbniqQk.jpg","https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/posters","پوستر","TMDB",[],"TMDB · ve3sqHNMy7JJgkFaJG6xDbniqQk.jpg",733,1100,""],"zm4p7":["برهوت اسماگ","https://image.tmdb.org/t/p/original/vYZIZM14o2MaeBejYdzpX0fdrAO.jpg","https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/posters","پوستر","TMDB",[],"TMDB · vYZIZM14o2MaeBejYdzpX0fdrAO.jpg",733,1100,""],"zm4p8":["برهوت اسماگ","https://image.tmdb.org/t/p/original/seCYGrBn8GCGrPlp0rab39zyHsu.jpg","https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/posters","پوستر","TMDB",[],"TMDB · seCYGrBn8GCGrPlp0rab39zyHsu.jpg",733,1100,""],"zm4p9":["برهوت اسماگ","https://image.tmdb.org/t/p/original/6OHSZAphshVdhslw3IreLDOtuAb.jpg","https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/posters","پوستر","TMDB",[],"TMDB · 6OHSZAphshVdhslw3IreLDOtuAb.jpg",734,1100,""],"zm5p1":["نبرد پنج سپاه","https://image.tmdb.org/t/p/original/1NodzSt5oWrfPA5cfnnmwhu48Ac.jpg","https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/posters","پوستر","TMDB",[],"TMDB · 1NodzSt5oWrfPA5cfnnmwhu48Ac.jpg",733,1100,""],"zm5p2":["نبرد پنج سپاه","https://image.tmdb.org/t/p/original/qeNgbW17n3zXOPeWpvm8hJg5Yb5.jpg","https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/posters","پوستر","TMDB",[],"TMDB · qeNgbW17n3zXOPeWpvm8hJg5Yb5.jpg",733,1100,""],"zm5p3":["نبرد پنج سپاه","https://image.tmdb.org/t/p/original/mupYpXO70Vu7Hi09mJZp8zmfr6k.jpg","https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/posters","پوستر","TMDB",[],"TMDB · mupYpXO70Vu7Hi09mJZp8zmfr6k.jpg",733,1100,""],"zm5p4":["نبرد پنج سپاه","https://image.tmdb.org/t/p/original/A5ocKFs78x05Zmw0Ih4qt9C8Ohl.jpg","https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/posters","پوستر","TMDB",[],"TMDB · A5ocKFs78x05Zmw0Ih4qt9C8Ohl.jpg",733,1100,""],"zm5p5":["نبرد پنج سپاه","https://image.tmdb.org/t/p/original/tmubOI17ERO9wobNztcOHCc9bXK.jpg","https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/posters","پوستر","TMDB",[],"TMDB · tmubOI17ERO9wobNztcOHCc9bXK.jpg",734,1100,""],"zm5p6":["نبرد پنج سپاه","https://image.tmdb.org/t/p/original/a299uBOug8syMZIkGYYORDyypqb.jpg","https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/posters","پوستر","TMDB",[],"TMDB · a299uBOug8syMZIkGYYORDyypqb.jpg",733,1100,""],"zm6p1":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/pcEDagiCAHs7kBrn11gVQoOkjz0.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/posters","پوستر","TMDB",[],"TMDB · pcEDagiCAHs7kBrn11gVQoOkjz0.jpg",733,1100,""],"zm6p2":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/qTMn0dFVxT6AreSF2Is2EEKxBZe.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/posters","پوستر","TMDB",[],"TMDB · qTMn0dFVxT6AreSF2Is2EEKxBZe.jpg",733,1100,""],"zm6p3":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/oRuZnsBxw55E29AwO4x0AFz2ZP.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/posters","پوستر","TMDB",[],"TMDB · oRuZnsBxw55E29AwO4x0AFz2ZP.jpg",778,1100,""],"zm6p4":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/rMDxOo6iSTEIXJoECttFPkAWsZF.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/posters","پوستر","TMDB",[],"TMDB · rMDxOo6iSTEIXJoECttFPkAWsZF.jpg",733,1100,""],"zm6p5":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/2Li6G0gidwqdw7yTua7qUWBpj9a.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/posters","پوستر","TMDB",[],"TMDB · 2Li6G0gidwqdw7yTua7qUWBpj9a.jpg",733,1100,""],"zm6p6":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/uTmexoV5OjhZnc1TXv5eQZmgi54.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/posters","پوستر","TMDB",[],"TMDB · uTmexoV5OjhZnc1TXv5eQZmgi54.jpg",733,1100,""],"zm6p7":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/66V2SWHNjrFpQMDbIRkj2sef35R.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/posters","پوستر","TMDB",[],"TMDB · 66V2SWHNjrFpQMDbIRkj2sef35R.jpg",733,1100,""],"zm6p9":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/N727kfFaXJMQ4hK6Xt4EkTkJym.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/posters","پوستر","TMDB",[],"TMDB · N727kfFaXJMQ4hK6Xt4EkTkJym.jpg",733,1100,""],"zm6p11":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/s92St7lQpeZFg3xaYn4nGKetSry.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/posters","پوستر","TMDB",[],"TMDB · s92St7lQpeZFg3xaYn4nGKetSry.jpg",733,1100,""],"zm6p12":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/offeKd2nJiu6u2zhVA3YGqQb6Pk.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/posters","پوستر","TMDB",[],"TMDB · offeKd2nJiu6u2zhVA3YGqQb6Pk.jpg",733,1100,""],"zm6p14":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/hyPe9kh7NnzT2SnYriSTvIRqjbs.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/posters","پوستر","TMDB",[],"TMDB · hyPe9kh7NnzT2SnYriSTvIRqjbs.jpg",733,1100,""],"zm6p15":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/v05QGSJjKfSjI7ipKUGArQJU1p6.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/posters","پوستر","TMDB",[],"TMDB · v05QGSJjKfSjI7ipKUGArQJU1p6.jpg",733,1100,""],"zm6p16":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/whuVxXuD4GSVTQtcxNQ9ttiYN49.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/posters","پوستر","TMDB",[],"TMDB · whuVxXuD4GSVTQtcxNQ9ttiYN49.jpg",733,1100,""],"zm6p17":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/exitr58E1abExov4MCiG50qnASa.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/posters","پوستر","TMDB",[],"TMDB · exitr58E1abExov4MCiG50qnASa.jpg",733,1100,""],"zm6p18":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/7adVzPXBluyrRebS6HR0n3HQ8ch.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/posters","پوستر","TMDB",[],"TMDB · 7adVzPXBluyrRebS6HR0n3HQ8ch.jpg",733,1100,""],"zm6p19":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/mpT6i2SsGqwW93bsuRKCMa9Fvs9.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/posters","پوستر","TMDB",[],"TMDB · mpT6i2SsGqwW93bsuRKCMa9Fvs9.jpg",733,1100,""],"zm6p20":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/qGcYltbXWDQ04fWkmKWLsttZlzu.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/posters","پوستر","TMDB",[],"TMDB · qGcYltbXWDQ04fWkmKWLsttZlzu.jpg",733,1100,""],"zm6p21":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/2f1imgYd76jTJ2eWCnyRIefIVVJ.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/posters","پوستر","TMDB",[],"TMDB · 2f1imgYd76jTJ2eWCnyRIefIVVJ.jpg",733,1100,""],"zm6p22":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/5tCMh4XCxlld9UIlQmObgDlXL1A.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/posters","پوستر","TMDB",[],"TMDB · 5tCMh4XCxlld9UIlQmObgDlXL1A.jpg",748,1100,""],"zm6p23":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/tIGtwVTRxw02coLo8Uqhl0kkCe.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/posters","پوستر","TMDB",[],"TMDB · tIGtwVTRxw02coLo8Uqhl0kkCe.jpg",748,1100,""],"zm6p24":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/k6mzvaSdhR9m8CLowLPqOXATd8g.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/posters","پوستر","TMDB",[],"TMDB · k6mzvaSdhR9m8CLowLPqOXATd8g.jpg",748,1100,""],"zm6p25":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/zmEV1RhTbiYnYgWxuCiQBEGAPsX.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/posters","پوستر","TMDB",[],"TMDB · zmEV1RhTbiYnYgWxuCiQBEGAPsX.jpg",748,1100,""],"zm7p1":["جنگ روهیریم","https://image.tmdb.org/t/p/original/gYsO6noMn4xr4YpVrdj77Hi1GyD.jpg","https://www.themoviedb.org/movie/839033-the-lord-of-the-rings-the-war-of-the-rohirrim/images/posters","پوستر","TMDB",[],"TMDB · gYsO6noMn4xr4YpVrdj77Hi1GyD.jpg",733,1100,""],"zm7p2":["جنگ روهیریم","https://image.tmdb.org/t/p/original/stEGrD7WdKYMYTHaXXPLzIh49z9.jpg","https://www.themoviedb.org/movie/839033-the-lord-of-the-rings-the-war-of-the-rohirrim/images/posters","پوستر","TMDB",[],"TMDB · stEGrD7WdKYMYTHaXXPLzIh49z9.jpg",733,1100,""],"zm7p3":["جنگ روهیریم","https://image.tmdb.org/t/p/original/8VZcFiwhdsKTMWtYAsTcjmPTvIZ.jpg","https://www.themoviedb.org/movie/839033-the-lord-of-the-rings-the-war-of-the-rohirrim/images/posters","پوستر","TMDB",[],"TMDB · 8VZcFiwhdsKTMWtYAsTcjmPTvIZ.jpg",780,1092,""],"zm7p5":["جنگ روهیریم","https://image.tmdb.org/t/p/original/2acUhya0PQxbWr7YqKBsqwzcpS8.jpg","https://www.themoviedb.org/movie/839033-the-lord-of-the-rings-the-war-of-the-rohirrim/images/posters","پوستر","TMDB",[],"TMDB · 2acUhya0PQxbWr7YqKBsqwzcpS8.jpg",733,1100,""],"zm8p1":["هابیت ۱۹۷۷","https://image.tmdb.org/t/p/original/5hAKQcGaiuebIOXlL1rCGb5DgoC.jpg","https://www.themoviedb.org/movie/1362-the-hobbit/images/posters","پوستر","TMDB",[],"TMDB · 5hAKQcGaiuebIOXlL1rCGb5DgoC.jpg",733,1100,""],"zm10p1":["ارباب حلقه‌ها ۱۹۷۸","https://image.tmdb.org/t/p/original/6ONNLmmwMLaH55zom70uHxPOnEO.jpg","https://www.themoviedb.org/movie/123-the-lord-of-the-rings/images/posters","پوستر","TMDB",[],"TMDB · 6ONNLmmwMLaH55zom70uHxPOnEO.jpg",733,1100,""],"zm10p2":["ارباب حلقه‌ها ۱۹۷۸","https://image.tmdb.org/t/p/original/fBrkI8gSggdds17l7lcKWRycvjy.jpg","https://www.themoviedb.org/movie/123-the-lord-of-the-rings/images/posters","پوستر","TMDB",[],"TMDB · fBrkI8gSggdds17l7lcKWRycvjy.jpg",733,1100,""],"zm10p3":["ارباب حلقه‌ها ۱۹۷۸","https://image.tmdb.org/t/p/original/8hA57L3igR0JAmD2WZ7hqwyzCUI.jpg","https://www.themoviedb.org/movie/123-the-lord-of-the-rings/images/posters","پوستر","TMDB",[],"TMDB · 8hA57L3igR0JAmD2WZ7hqwyzCUI.jpg",733,1100,""],"zm7b0":["جنگ روهیریم","https://image.tmdb.org/t/p/original/ie8OSgIHEl6yQiGJ90dsyBWOpQA.jpg","https://www.themoviedb.org/movie/839033-the-lord-of-the-rings-the-war-of-the-rohirrim/images/backdrops","نمای اثر","TMDB",[],"TMDB · ie8OSgIHEl6yQiGJ90dsyBWOpQA.jpg",780,439,""],"zm7b1":["جنگ روهیریم","https://image.tmdb.org/t/p/original/4ZXzO32rKk5bSoDZA6KpTzVJA.jpg","https://www.themoviedb.org/movie/839033-the-lord-of-the-rings-the-war-of-the-rohirrim/images/backdrops","نمای اثر","TMDB",[],"TMDB · 4ZXzO32rKk5bSoDZA6KpTzVJA.jpg",780,439,""],"zm7b2":["جنگ روهیریم","https://image.tmdb.org/t/p/original/gVDRFOeIsbxt6Axuoc1EHSMJTIe.jpg","https://www.themoviedb.org/movie/839033-the-lord-of-the-rings-the-war-of-the-rohirrim/images/backdrops","نمای اثر","TMDB",[],"TMDB · gVDRFOeIsbxt6Axuoc1EHSMJTIe.jpg",780,439,""],"zm7b3":["جنگ روهیریم","https://image.tmdb.org/t/p/original/A6vAMO3myroRfBwSZetY4GVqaW4.jpg","https://www.themoviedb.org/movie/839033-the-lord-of-the-rings-the-war-of-the-rohirrim/images/backdrops","نمای اثر","TMDB",[],"TMDB · A6vAMO3myroRfBwSZetY4GVqaW4.jpg",780,439,""],"zm7b4":["جنگ روهیریم","https://image.tmdb.org/t/p/original/kQGRmrCLZ5NG8Ms9VwwuZUIlHkJ.jpg","https://www.themoviedb.org/movie/839033-the-lord-of-the-rings-the-war-of-the-rohirrim/images/backdrops","نمای اثر","TMDB",[],"TMDB · kQGRmrCLZ5NG8Ms9VwwuZUIlHkJ.jpg",780,439,""],"zm7b5":["جنگ روهیریم","https://image.tmdb.org/t/p/original/pNoNqIkgJVCW9DKJLeQ8QZDY174.jpg","https://www.themoviedb.org/movie/839033-the-lord-of-the-rings-the-war-of-the-rohirrim/images/backdrops","نمای اثر","TMDB",[],"TMDB · pNoNqIkgJVCW9DKJLeQ8QZDY174.jpg",780,439,""],"zm7b6":["جنگ روهیریم","https://image.tmdb.org/t/p/original/nCnxbPs2mL5V336Uj6D8SjKV35v.jpg","https://www.themoviedb.org/movie/839033-the-lord-of-the-rings-the-war-of-the-rohirrim/images/backdrops","نمای اثر","TMDB",[],"TMDB · nCnxbPs2mL5V336Uj6D8SjKV35v.jpg",780,439,""],"zm7b7":["جنگ روهیریم","https://image.tmdb.org/t/p/original/onkw8tpTufhavIfRwK2xslvNxOY.jpg","https://www.themoviedb.org/movie/839033-the-lord-of-the-rings-the-war-of-the-rohirrim/images/backdrops","نمای اثر","TMDB",[],"TMDB · onkw8tpTufhavIfRwK2xslvNxOY.jpg",780,439,""],"zm7b8":["جنگ روهیریم","https://image.tmdb.org/t/p/original/ohFJpN3RFgs8b3rjjWkz37GzNeA.jpg","https://www.themoviedb.org/movie/839033-the-lord-of-the-rings-the-war-of-the-rohirrim/images/backdrops","نمای اثر","TMDB",[],"TMDB · ohFJpN3RFgs8b3rjjWkz37GzNeA.jpg",780,439,""],"zm7b9":["جنگ روهیریم","https://image.tmdb.org/t/p/original/dEBB5vS4omOMeKKrp3N3VBAOlRI.jpg","https://www.themoviedb.org/movie/839033-the-lord-of-the-rings-the-war-of-the-rohirrim/images/backdrops","نمای اثر","TMDB",[],"TMDB · dEBB5vS4omOMeKKrp3N3VBAOlRI.jpg",780,439,""],"zm7b10":["جنگ روهیریم","https://image.tmdb.org/t/p/original/cTDYkCRxLaVth3su8ksEFNMZZ5D.jpg","https://www.themoviedb.org/movie/839033-the-lord-of-the-rings-the-war-of-the-rohirrim/images/backdrops","نمای اثر","TMDB",[],"TMDB · cTDYkCRxLaVth3su8ksEFNMZZ5D.jpg",780,439,""],"zm7b11":["جنگ روهیریم","https://image.tmdb.org/t/p/original/oBl4dzooTOs89jlRD51Xubbn997.jpg","https://www.themoviedb.org/movie/839033-the-lord-of-the-rings-the-war-of-the-rohirrim/images/backdrops","نمای اثر","TMDB",[],"TMDB · oBl4dzooTOs89jlRD51Xubbn997.jpg",780,439,""],"zm7b12":["جنگ روهیریم","https://image.tmdb.org/t/p/original/AsVYONhjoqbrRypivojg3OM9RT1.jpg","https://www.themoviedb.org/movie/839033-the-lord-of-the-rings-the-war-of-the-rohirrim/images/backdrops","نمای اثر","TMDB",[],"TMDB · AsVYONhjoqbrRypivojg3OM9RT1.jpg",780,439,""],"zm7b13":["جنگ روهیریم","https://image.tmdb.org/t/p/original/A293vp6JnLkVa7qyvSbzYrMfLUn.jpg","https://www.themoviedb.org/movie/839033-the-lord-of-the-rings-the-war-of-the-rohirrim/images/backdrops","نمای اثر","TMDB",[],"TMDB · A293vp6JnLkVa7qyvSbzYrMfLUn.jpg",780,439,""],"zm7b14":["جنگ روهیریم","https://image.tmdb.org/t/p/original/iNTX2LUK5uXYYdc1PpFRvFuU7P8.jpg","https://www.themoviedb.org/movie/839033-the-lord-of-the-rings-the-war-of-the-rohirrim/images/backdrops","نمای اثر","TMDB",[],"TMDB · iNTX2LUK5uXYYdc1PpFRvFuU7P8.jpg",780,439,""],"zm7b15":["جنگ روهیریم","https://image.tmdb.org/t/p/original/cDJHie54hpuUtRWrQHEgTE7OpsW.jpg","https://www.themoviedb.org/movie/839033-the-lord-of-the-rings-the-war-of-the-rohirrim/images/backdrops","نمای اثر","TMDB",[],"TMDB · cDJHie54hpuUtRWrQHEgTE7OpsW.jpg",780,439,""],"zm7b16":["جنگ روهیریم","https://image.tmdb.org/t/p/original/fbvAkuWOXv5kVZvzJDWBFUKP8b.jpg","https://www.themoviedb.org/movie/839033-the-lord-of-the-rings-the-war-of-the-rohirrim/images/backdrops","نمای اثر","TMDB",[],"TMDB · fbvAkuWOXv5kVZvzJDWBFUKP8b.jpg",780,439,""],"zm7b17":["جنگ روهیریم","https://image.tmdb.org/t/p/original/aRQ9uewJXBlWbfWaZ8dQ2SOLYVC.jpg","https://www.themoviedb.org/movie/839033-the-lord-of-the-rings-the-war-of-the-rohirrim/images/backdrops","نمای اثر","TMDB",[],"TMDB · aRQ9uewJXBlWbfWaZ8dQ2SOLYVC.jpg",780,439,""],"zm7b18":["جنگ روهیریم","https://image.tmdb.org/t/p/original/pzUTEhOmwthcxzzH4q9wMOfG5LD.jpg","https://www.themoviedb.org/movie/839033-the-lord-of-the-rings-the-war-of-the-rohirrim/images/backdrops","نمای اثر","TMDB",[],"TMDB · pzUTEhOmwthcxzzH4q9wMOfG5LD.jpg",780,439,""],"zm7b19":["جنگ روهیریم","https://image.tmdb.org/t/p/original/sCcnw7aPXQWfGGAfDQfLQrd8vHs.jpg","https://www.themoviedb.org/movie/839033-the-lord-of-the-rings-the-war-of-the-rohirrim/images/backdrops","نمای اثر","TMDB",[],"TMDB · sCcnw7aPXQWfGGAfDQfLQrd8vHs.jpg",780,439,""],"zm7b20":["جنگ روهیریم","https://image.tmdb.org/t/p/original/p04MAoWKYZSv5puMtrl4LmT4pD5.jpg","https://www.themoviedb.org/movie/839033-the-lord-of-the-rings-the-war-of-the-rohirrim/images/backdrops","نمای اثر","TMDB",[],"TMDB · p04MAoWKYZSv5puMtrl4LmT4pD5.jpg",780,439,""],"zm7b21":["جنگ روهیریم","https://image.tmdb.org/t/p/original/ms9fEKyOeOYpotnogIJLTxIMoVj.jpg","https://www.themoviedb.org/movie/839033-the-lord-of-the-rings-the-war-of-the-rohirrim/images/backdrops","نمای اثر","TMDB",[],"TMDB · ms9fEKyOeOYpotnogIJLTxIMoVj.jpg",780,439,""],"zm7b22":["جنگ روهیریم","https://image.tmdb.org/t/p/original/dr7H7pT2nopFUaHaBXxhaMGiUjm.jpg","https://www.themoviedb.org/movie/839033-the-lord-of-the-rings-the-war-of-the-rohirrim/images/backdrops","نمای اثر","TMDB",[],"TMDB · dr7H7pT2nopFUaHaBXxhaMGiUjm.jpg",780,439,""],"zm7b23":["جنگ روهیریم","https://image.tmdb.org/t/p/original/mC7D7PTC1feE4irwHJKoQNo7E6U.jpg","https://www.themoviedb.org/movie/839033-the-lord-of-the-rings-the-war-of-the-rohirrim/images/backdrops","نمای اثر","TMDB",[],"TMDB · mC7D7PTC1feE4irwHJKoQNo7E6U.jpg",780,439,""],"zm7b24":["جنگ روهیریم","https://image.tmdb.org/t/p/original/5dT20Wj7w50BoDKdcSjtYKTuv3N.jpg","https://www.themoviedb.org/movie/839033-the-lord-of-the-rings-the-war-of-the-rohirrim/images/backdrops","نمای اثر","TMDB",[],"TMDB · 5dT20Wj7w50BoDKdcSjtYKTuv3N.jpg",780,439,""],"zm8b0":["هابیت ۱۹۷۷","https://image.tmdb.org/t/p/original/qNVf39jp9fZSLd1bWMYjOrrEkI2.jpg","https://www.themoviedb.org/movie/1362-the-hobbit/images/backdrops","نمای اثر","TMDB",[],"TMDB · qNVf39jp9fZSLd1bWMYjOrrEkI2.jpg",780,439,""],"zm8b1":["هابیت ۱۹۷۷","https://image.tmdb.org/t/p/original/hGDTGfNQNqS7clUANIiLIHNKpNo.jpg","https://www.themoviedb.org/movie/1362-the-hobbit/images/backdrops","نمای اثر","TMDB",[],"TMDB · hGDTGfNQNqS7clUANIiLIHNKpNo.jpg",780,439,""],"zm8b2":["هابیت ۱۹۷۷","https://image.tmdb.org/t/p/original/2eHY4jUd2LWMpDZEoOf15oegJcb.jpg","https://www.themoviedb.org/movie/1362-the-hobbit/images/backdrops","نمای اثر","TMDB",[],"TMDB · 2eHY4jUd2LWMpDZEoOf15oegJcb.jpg",780,439,""],"zm8b3":["هابیت ۱۹۷۷","https://image.tmdb.org/t/p/original/jDl3pTiaXUx51bhowXsdH06rPL2.jpg","https://www.themoviedb.org/movie/1362-the-hobbit/images/backdrops","نمای اثر","TMDB",[],"TMDB · jDl3pTiaXUx51bhowXsdH06rPL2.jpg",780,439,""],"zm8b4":["هابیت ۱۹۷۷","https://image.tmdb.org/t/p/original/r1C4AMEELBPEaEYlTIbOuHs3GX3.jpg","https://www.themoviedb.org/movie/1362-the-hobbit/images/backdrops","نمای اثر","TMDB",[],"TMDB · r1C4AMEELBPEaEYlTIbOuHs3GX3.jpg",780,439,""],"zm8b5":["هابیت ۱۹۷۷","https://image.tmdb.org/t/p/original/bCDn6Bzfjjiov7Reu5MVZIhVQJm.jpg","https://www.themoviedb.org/movie/1362-the-hobbit/images/backdrops","نمای اثر","TMDB",[],"TMDB · bCDn6Bzfjjiov7Reu5MVZIhVQJm.jpg",780,439,""],"zm8b6":["هابیت ۱۹۷۷","https://image.tmdb.org/t/p/original/39lyAihdmsJH2eMYbPa3RWgTocM.jpg","https://www.themoviedb.org/movie/1362-the-hobbit/images/backdrops","نمای اثر","TMDB",[],"TMDB · 39lyAihdmsJH2eMYbPa3RWgTocM.jpg",780,439,""],"zm8b8":["هابیت ۱۹۷۷","https://image.tmdb.org/t/p/original/w8WKhPw0XGSnWRjRzMYAuVVSF7G.jpg","https://www.themoviedb.org/movie/1362-the-hobbit/images/backdrops","نمای اثر","TMDB",[],"TMDB · w8WKhPw0XGSnWRjRzMYAuVVSF7G.jpg",780,439,""],"zm8b9":["هابیت ۱۹۷۷","https://image.tmdb.org/t/p/original/7brS3rcWDwrXVPaIClQkZTGsEP7.jpg","https://www.themoviedb.org/movie/1362-the-hobbit/images/backdrops","نمای اثر","TMDB",[],"TMDB · 7brS3rcWDwrXVPaIClQkZTGsEP7.jpg",780,439,""],"zm8b10":["هابیت ۱۹۷۷","https://image.tmdb.org/t/p/original/9NUmMQ4BbY3X0CWX1h0ahMTz1cd.jpg","https://www.themoviedb.org/movie/1362-the-hobbit/images/backdrops","نمای اثر","TMDB",[],"TMDB · 9NUmMQ4BbY3X0CWX1h0ahMTz1cd.jpg",780,439,""],"zm8b11":["هابیت ۱۹۷۷","https://image.tmdb.org/t/p/original/ryGat6d7c6kKk6W6iyjSAA0QUKT.jpg","https://www.themoviedb.org/movie/1362-the-hobbit/images/backdrops","نمای اثر","TMDB",[],"TMDB · ryGat6d7c6kKk6W6iyjSAA0QUKT.jpg",780,439,""],"zm8b12":["هابیت ۱۹۷۷","https://image.tmdb.org/t/p/original/63QcjNUWiYk4tTZoEKlph6apSHD.jpg","https://www.themoviedb.org/movie/1362-the-hobbit/images/backdrops","نمای اثر","TMDB",[],"TMDB · 63QcjNUWiYk4tTZoEKlph6apSHD.jpg",780,439,""],"zm8b13":["هابیت ۱۹۷۷","https://image.tmdb.org/t/p/original/aA8lWl3DYHbt1Nd7RO2FDOfcxXp.jpg","https://www.themoviedb.org/movie/1362-the-hobbit/images/backdrops","نمای اثر","TMDB",[],"TMDB · aA8lWl3DYHbt1Nd7RO2FDOfcxXp.jpg",780,439,""],"zm8b14":["هابیت ۱۹۷۷","https://image.tmdb.org/t/p/original/aFQ74xygP81fga8Vs5i7Bok0jx1.jpg","https://www.themoviedb.org/movie/1362-the-hobbit/images/backdrops","نمای اثر","TMDB",[],"TMDB · aFQ74xygP81fga8Vs5i7Bok0jx1.jpg",780,439,""],"zm8b15":["هابیت ۱۹۷۷","https://image.tmdb.org/t/p/original/h0mWK797vp75Djk6xOBm7pnBv0R.jpg","https://www.themoviedb.org/movie/1362-the-hobbit/images/backdrops","نمای اثر","TMDB",[],"TMDB · h0mWK797vp75Djk6xOBm7pnBv0R.jpg",780,439,""],"zm8b16":["هابیت ۱۹۷۷","https://image.tmdb.org/t/p/original/AwEELuYa8TOCvVwajSs20uPj5TD.jpg","https://www.themoviedb.org/movie/1362-the-hobbit/images/backdrops","نمای اثر","TMDB",[],"TMDB · AwEELuYa8TOCvVwajSs20uPj5TD.jpg",780,439,""],"zm9b0":["بازگشت پادشاه ۱۹۸۰","https://image.tmdb.org/t/p/original/fBzwSM5zl4xp9L3rFu1PihmY0vh.jpg","https://www.themoviedb.org/movie/1361-the-return-of-the-king/images/backdrops","نمای اثر","TMDB",[],"TMDB · fBzwSM5zl4xp9L3rFu1PihmY0vh.jpg",780,439,""],"zm9b1":["بازگشت پادشاه ۱۹۸۰","https://image.tmdb.org/t/p/original/r88D16zPRRmuy7NNymkIuUhRQi6.jpg","https://www.themoviedb.org/movie/1361-the-return-of-the-king/images/backdrops","نمای اثر","TMDB",[],"TMDB · r88D16zPRRmuy7NNymkIuUhRQi6.jpg",780,439,""],"zm9b2":["بازگشت پادشاه ۱۹۸۰","https://image.tmdb.org/t/p/original/gozzTR4c7MfEDFQnm3FoIEzgWq9.jpg","https://www.themoviedb.org/movie/1361-the-return-of-the-king/images/backdrops","نمای اثر","TMDB",[],"TMDB · gozzTR4c7MfEDFQnm3FoIEzgWq9.jpg",780,438,""],"zm9b3":["بازگشت پادشاه ۱۹۸۰","https://image.tmdb.org/t/p/original/oYUgYirshKrwMhRTvCwmIYUlHHu.jpg","https://www.themoviedb.org/movie/1361-the-return-of-the-king/images/backdrops","نمای اثر","TMDB",[],"TMDB · oYUgYirshKrwMhRTvCwmIYUlHHu.jpg",780,439,""],"zm9b4":["بازگشت پادشاه ۱۹۸۰","https://image.tmdb.org/t/p/original/bdMi3uX5zRMpFWrKmXgFxizymyj.jpg","https://www.themoviedb.org/movie/1361-the-return-of-the-king/images/backdrops","نمای اثر","TMDB",[],"TMDB · bdMi3uX5zRMpFWrKmXgFxizymyj.jpg",780,439,""],"zm9b5":["بازگشت پادشاه ۱۹۸۰","https://image.tmdb.org/t/p/original/wVEx6dJXy5nDCuQNY5axcpwaGFy.jpg","https://www.themoviedb.org/movie/1361-the-return-of-the-king/images/backdrops","نمای اثر","TMDB",[],"TMDB · wVEx6dJXy5nDCuQNY5axcpwaGFy.jpg",780,439,""],"zm9b6":["بازگشت پادشاه ۱۹۸۰","https://image.tmdb.org/t/p/original/ditKGPHJWUNR8aBalidgPHcvZZw.jpg","https://www.themoviedb.org/movie/1361-the-return-of-the-king/images/backdrops","نمای اثر","TMDB",[],"TMDB · ditKGPHJWUNR8aBalidgPHcvZZw.jpg",780,439,""],"zm9b7":["بازگشت پادشاه ۱۹۸۰","https://image.tmdb.org/t/p/original/qRRE9QTYZb0o2ElPqZil8wMQezy.jpg","https://www.themoviedb.org/movie/1361-the-return-of-the-king/images/backdrops","نمای اثر","TMDB",[],"TMDB · qRRE9QTYZb0o2ElPqZil8wMQezy.jpg",780,439,""],"zm9b8":["بازگشت پادشاه ۱۹۸۰","https://image.tmdb.org/t/p/original/dK05qxHTui7ft0ZBIjHVeiNW6d7.jpg","https://www.themoviedb.org/movie/1361-the-return-of-the-king/images/backdrops","نمای اثر","TMDB",[],"TMDB · dK05qxHTui7ft0ZBIjHVeiNW6d7.jpg",780,439,""],"zm9b9":["بازگشت پادشاه ۱۹۸۰","https://image.tmdb.org/t/p/original/w9IfHpzx82Hj896N5mMOnxlw9nA.jpg","https://www.themoviedb.org/movie/1361-the-return-of-the-king/images/backdrops","نمای اثر","TMDB",[],"TMDB · w9IfHpzx82Hj896N5mMOnxlw9nA.jpg",780,439,""],"zm9b10":["بازگشت پادشاه ۱۹۸۰","https://image.tmdb.org/t/p/original/SoW7JCF7Ka6AzPDeRCteGzjBco.jpg","https://www.themoviedb.org/movie/1361-the-return-of-the-king/images/backdrops","نمای اثر","TMDB",[],"TMDB · SoW7JCF7Ka6AzPDeRCteGzjBco.jpg",780,439,""],"zm9b11":["بازگشت پادشاه ۱۹۸۰","https://image.tmdb.org/t/p/original/pVn7fbNZEfVjOpNeuVA5cVzBDfZ.jpg","https://www.themoviedb.org/movie/1361-the-return-of-the-king/images/backdrops","نمای اثر","TMDB",[],"TMDB · pVn7fbNZEfVjOpNeuVA5cVzBDfZ.jpg",780,439,""],"zm10b0":["ارباب حلقه‌ها ۱۹۷۸","https://image.tmdb.org/t/p/original/x1iOj7itb8vu0eAmVw05zaiPY1H.jpg","https://www.themoviedb.org/movie/123-the-lord-of-the-rings/images/backdrops","نمای اثر","TMDB",[],"TMDB · x1iOj7itb8vu0eAmVw05zaiPY1H.jpg",780,439,""],"zm10b1":["ارباب حلقه‌ها ۱۹۷۸","https://image.tmdb.org/t/p/original/TXSxV23MWYkezZ3219gtgcSX6n.jpg","https://www.themoviedb.org/movie/123-the-lord-of-the-rings/images/backdrops","نمای اثر","TMDB",[],"TMDB · TXSxV23MWYkezZ3219gtgcSX6n.jpg",780,439,""],"zm10b2":["ارباب حلقه‌ها ۱۹۷۸","https://image.tmdb.org/t/p/original/jOuCWdh0BE6XPu2Vpjl08wDAeFz.jpg","https://www.themoviedb.org/movie/123-the-lord-of-the-rings/images/backdrops","نمای اثر","TMDB",[],"TMDB · jOuCWdh0BE6XPu2Vpjl08wDAeFz.jpg",780,439,""],"zm10b3":["ارباب حلقه‌ها ۱۹۷۸","https://image.tmdb.org/t/p/original/x9McE1WFKnAHludiY7xfd7modDC.jpg","https://www.themoviedb.org/movie/123-the-lord-of-the-rings/images/backdrops","نمای اثر","TMDB",[],"TMDB · x9McE1WFKnAHludiY7xfd7modDC.jpg",780,439,""],"zm10b4":["ارباب حلقه‌ها ۱۹۷۸","https://image.tmdb.org/t/p/original/rBe5PsSJsghKuM2bvRzjXFvKH3S.jpg","https://www.themoviedb.org/movie/123-the-lord-of-the-rings/images/backdrops","نمای اثر","TMDB",[],"TMDB · rBe5PsSJsghKuM2bvRzjXFvKH3S.jpg",780,439,""],"zm10b5":["ارباب حلقه‌ها ۱۹۷۸","https://image.tmdb.org/t/p/original/coC9SPhnr3u9aROls7PjmX9nTV4.jpg","https://www.themoviedb.org/movie/123-the-lord-of-the-rings/images/backdrops","نمای اثر","TMDB",[],"TMDB · coC9SPhnr3u9aROls7PjmX9nTV4.jpg",780,439,""],"zm10b6":["ارباب حلقه‌ها ۱۹۷۸","https://image.tmdb.org/t/p/original/ziCeVrdOtmuO3y93Weu6xYtHe02.jpg","https://www.themoviedb.org/movie/123-the-lord-of-the-rings/images/backdrops","نمای اثر","TMDB",[],"TMDB · ziCeVrdOtmuO3y93Weu6xYtHe02.jpg",780,439,""],"zm10b7":["ارباب حلقه‌ها ۱۹۷۸","https://image.tmdb.org/t/p/original/kLwstXLbOySZAV2XLzdxombf76A.jpg","https://www.themoviedb.org/movie/123-the-lord-of-the-rings/images/backdrops","نمای اثر","TMDB",[],"TMDB · kLwstXLbOySZAV2XLzdxombf76A.jpg",780,439,""],"zm0b1000":["یاران حلقه","https://image.tmdb.org/t/p/original/84RvAk0qlBPEvNnOKwh6ZnKV8A7.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · 84RvAk0qlBPEvNnOKwh6ZnKV8A7.jpg",780,439,""],"zm1b1000":["دو برج","https://image.tmdb.org/t/p/original/6gfBFfkh4J3YNmwYkyaVjIcSdKb.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · 6gfBFfkh4J3YNmwYkyaVjIcSdKb.jpg",780,439,""],"zm2b1000":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/2lJvXf3IqHDDxGL0wIjyxkLXgbz.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · 2lJvXf3IqHDDxGL0wIjyxkLXgbz.jpg",780,439,""],"zm4b1000":["برهوت اسماگ","https://image.tmdb.org/t/p/original/68NCoYsHAjgaxz88vXqrVVeVrbp.jpg","https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · 68NCoYsHAjgaxz88vXqrVVeVrbp.jpg",780,439,""],"zm5b1000":["نبرد پنج سپاه","https://image.tmdb.org/t/p/original/6Xt11malHxuIsQqg8K6Y6PLf4nh.jpg","https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · 6Xt11malHxuIsQqg8K6Y6PLf4nh.jpg",780,439,""],"zm6b1000":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/4pPzwFluOzZg9nOXvECZC4bSSlx.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · 4pPzwFluOzZg9nOXvECZC4bSSlx.jpg",780,439,""],"zm0p1001":["یاران حلقه","https://image.tmdb.org/t/p/original/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · 6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg",733,1100,""],"zm0b1001":["یاران حلقه","https://image.tmdb.org/t/p/original/6iHH1EsNYzk9azv6H9xOQZQE458.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · 6iHH1EsNYzk9azv6H9xOQZQE458.jpg",780,439,""],"zm1p1001":["دو برج","https://image.tmdb.org/t/p/original/5VTN0pR8gcqV3EPUHHfMGnJYN9L.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · 5VTN0pR8gcqV3EPUHHfMGnJYN9L.jpg",733,1100,""],"zm1b1001":["دو برج","https://image.tmdb.org/t/p/original/9KCiWyhFJlN2v0y3O7YAWvlgkvE.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · 9KCiWyhFJlN2v0y3O7YAWvlgkvE.jpg",780,439,""],"zm2p1001":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg",733,1100,""],"zm2b1001":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/gtxgvnmzhwhUGAWYTNK9hKai3Hk.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · gtxgvnmzhwhUGAWYTNK9hKai3Hk.jpg",780,439,""],"zm3p1001":["سفری غیرمنتظره","https://image.tmdb.org/t/p/original/yHA9Fc37VmpUA5UncTxxo3rTGVA.jpg","https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · yHA9Fc37VmpUA5UncTxxo3rTGVA.jpg",733,1100,""],"zm3b1001":["سفری غیرمنتظره","https://image.tmdb.org/t/p/original/52S6ajW0Hh4fLQhAK49fSVPJzt7.jpg","https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · 52S6ajW0Hh4fLQhAK49fSVPJzt7.jpg",780,439,""],"zm4p1001":["برهوت اسماگ","https://image.tmdb.org/t/p/original/xQYiXsheRCDBA39DOrmaw1aSpbk.jpg","https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · xQYiXsheRCDBA39DOrmaw1aSpbk.jpg",733,1100,""],"zm4b1001":["برهوت اسماگ","https://image.tmdb.org/t/p/original/cIImqdRsXCFHw4s0snVGgyHrLJt.jpg","https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · cIImqdRsXCFHw4s0snVGgyHrLJt.jpg",780,439,""],"zm5p1001":["نبرد پنج سپاه","https://image.tmdb.org/t/p/original/xT98tLqatZPQApyRmlPL12LtiWp.jpg","https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · xT98tLqatZPQApyRmlPL12LtiWp.jpg",733,1100,""],"zm5b1001":["نبرد پنج سپاه","https://image.tmdb.org/t/p/original/13eIeOc7LAhah4X9yCsdw5GgYkO.jpg","https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · 13eIeOc7LAhah4X9yCsdw5GgYkO.jpg",780,439,""],"zm7p1001":["جنگ روهیریم","https://image.tmdb.org/t/p/original/23WCoDo6wzBfzbX7BGTNwVUqZfi.jpg","https://www.themoviedb.org/movie/839033-the-lord-of-the-rings-the-war-of-the-rohirrim/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · 23WCoDo6wzBfzbX7BGTNwVUqZfi.jpg",733,1100,""],"zm8p1001":["هابیت ۱۹۷۷","https://image.tmdb.org/t/p/original/2ohvyMPhvjftLrM6S6Ljr6QrL0u.jpg","https://www.themoviedb.org/movie/1362-the-hobbit/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · 2ohvyMPhvjftLrM6S6Ljr6QrL0u.jpg",733,1100,""],"zm9p1001":["بازگشت پادشاه ۱۹۸۰","https://image.tmdb.org/t/p/original/lTwUT4NsSyUQlHV20Mx3C96JHq4.jpg","https://www.themoviedb.org/movie/1361-the-return-of-the-king/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · lTwUT4NsSyUQlHV20Mx3C96JHq4.jpg",733,1100,""],"zm10p1001":["ارباب حلقه‌ها ۱۹۷۸","https://image.tmdb.org/t/p/original/9DWamUNW6OV5U4iGvbXmAD1SHCS.jpg","https://www.themoviedb.org/movie/123-the-lord-of-the-rings/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · 9DWamUNW6OV5U4iGvbXmAD1SHCS.jpg",733,1100,""],"zm0p1002":["یاران حلقه","https://image.tmdb.org/t/p/original/zBp7asKSnwi65rjIRWrWDltJ7cI.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · zBp7asKSnwi65rjIRWrWDltJ7cI.jpg",733,1100,""],"zm0b1002":["یاران حلقه","https://image.tmdb.org/t/p/original/ftrUMC7yFGTFUsG1JBbfuSKAkDH.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · ftrUMC7yFGTFUsG1JBbfuSKAkDH.jpg",780,439,""],"zm1p1002":["دو برج","https://image.tmdb.org/t/p/original/ffUCCX8kPkhfQ3DgW0huo0eygDc.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · ffUCCX8kPkhfQ3DgW0huo0eygDc.jpg",733,1100,""],"zm2b1002":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/8doVM3sLBhMcLHw6rNbD1zWTQt5.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · 8doVM3sLBhMcLHw6rNbD1zWTQt5.jpg",780,439,""],"zm3b1002":["سفری غیرمنتظره","https://image.tmdb.org/t/p/original/j97fYJwQYNBB4g87aArTPXRXbxO.jpg","https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · j97fYJwQYNBB4g87aArTPXRXbxO.jpg",780,439,""],"zm4p1002":["برهوت اسماگ","https://image.tmdb.org/t/p/original/qOKPhHqh7Eymsovk2bKyca59iC6.jpg","https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · qOKPhHqh7Eymsovk2bKyca59iC6.jpg",733,1100,""],"zm4b1002":["برهوت اسماگ","https://image.tmdb.org/t/p/original/vOhrSSyWnR3rRe5jXyLlAAa4CiW.jpg","https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · vOhrSSyWnR3rRe5jXyLlAAa4CiW.jpg",780,439,""],"zm5p1002":["نبرد پنج سپاه","https://image.tmdb.org/t/p/original/mF19Wx8GqYu0k7Td8HTt3MALnvX.jpg","https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · mF19Wx8GqYu0k7Td8HTt3MALnvX.jpg",733,1100,""],"zm5b1002":["نبرد پنج سپاه","https://image.tmdb.org/t/p/original/d8W3GYhIJjBv9PkD3OyHiqjyXw.jpg","https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · d8W3GYhIJjBv9PkD3OyHiqjyXw.jpg",780,439,""],"zm7p1002":["جنگ روهیریم","https://image.tmdb.org/t/p/original/cXzCOx1hUuU9CfmiEv6rXjb6EqU.jpg","https://www.themoviedb.org/movie/839033-the-lord-of-the-rings-the-war-of-the-rohirrim/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · cXzCOx1hUuU9CfmiEv6rXjb6EqU.jpg",733,1100,""],"zm9p1002":["بازگشت پادشاه ۱۹۸۰","https://image.tmdb.org/t/p/original/v4GfplPtJVwwOxIfSMm70f3anJ7.jpg","https://www.themoviedb.org/movie/1361-the-return-of-the-king/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · v4GfplPtJVwwOxIfSMm70f3anJ7.jpg",733,1100,""],"zm10p1002":["ارباب حلقه‌ها ۱۹۷۸","https://image.tmdb.org/t/p/original/sPREDcPzkco24NnsnehVC9saS8T.jpg","https://www.themoviedb.org/movie/123-the-lord-of-the-rings/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · sPREDcPzkco24NnsnehVC9saS8T.jpg",733,1100,""],"zm0p1003":["یاران حلقه","https://image.tmdb.org/t/p/original/5m0zjctrxy9HeSAtnGWNLlsnr8z.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · 5m0zjctrxy9HeSAtnGWNLlsnr8z.jpg",733,1100,""],"zm1p1003":["دو برج","https://image.tmdb.org/t/p/original/pcXIJt2E09eI3FFxcxjOY0beCxY.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · pcXIJt2E09eI3FFxcxjOY0beCxY.jpg",733,1100,""],"zm1b1003":["دو برج","https://image.tmdb.org/t/p/original/d6x64DHmlYubXLSrB3jwwOYt2tK.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · d6x64DHmlYubXLSrB3jwwOYt2tK.jpg",780,439,""],"zm2p1003":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/uV4NEAkYNASLRuoNm7hDheC6VlZ.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · uV4NEAkYNASLRuoNm7hDheC6VlZ.jpg",733,1100,""],"zm3b1003":["سفری غیرمنتظره","https://image.tmdb.org/t/p/original/hQ5dEGbPgRuZz5TfzOSLcndHi9V.jpg","https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · hQ5dEGbPgRuZz5TfzOSLcndHi9V.jpg",780,439,""],"zm4b1003":["برهوت اسماگ","https://image.tmdb.org/t/p/original/8ewBoi54rOlb1MzWsJDa7qb3Zu1.jpg","https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · 8ewBoi54rOlb1MzWsJDa7qb3Zu1.jpg",780,439,""],"zm6b1003":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/plKLTN2R8NyX344SHpPAoNEUGHP.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · plKLTN2R8NyX344SHpPAoNEUGHP.jpg",780,439,""],"zm7p1003":["جنگ روهیریم","https://image.tmdb.org/t/p/original/hE9SAMyMSUGAPsHUGdyl6irv11v.jpg","https://www.themoviedb.org/movie/839033-the-lord-of-the-rings-the-war-of-the-rohirrim/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · hE9SAMyMSUGAPsHUGdyl6irv11v.jpg",733,1100,""],"zm8p1003":["هابیت ۱۹۷۷","https://image.tmdb.org/t/p/original/5H6ttok5HuDf7n5xeWu2zYYnU5m.jpg","https://www.themoviedb.org/movie/1362-the-hobbit/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · 5H6ttok5HuDf7n5xeWu2zYYnU5m.jpg",733,1100,""],"zm9p1003":["بازگشت پادشاه ۱۹۸۰","https://image.tmdb.org/t/p/original/cqbe61sXdyPUyHYEbmsJs1bElzH.jpg","https://www.themoviedb.org/movie/1361-the-return-of-the-king/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · cqbe61sXdyPUyHYEbmsJs1bElzH.jpg",733,1100,""],"zm10p1003":["ارباب حلقه‌ها ۱۹۷۸","https://image.tmdb.org/t/p/original/4O3s0IGZJirPBecqEnP9qsjlTQw.jpg","https://www.themoviedb.org/movie/123-the-lord-of-the-rings/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · 4O3s0IGZJirPBecqEnP9qsjlTQw.jpg",733,1100,""],"zm0b1004":["یاران حلقه","https://image.tmdb.org/t/p/original/lNMWIeXegCRUKJACehnW61FtrAg.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · lNMWIeXegCRUKJACehnW61FtrAg.jpg",780,439,""],"zm1b1004":["دو برج","https://image.tmdb.org/t/p/original/7wkctHCKdpLbAtMm7N8ImD92sX8.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · 7wkctHCKdpLbAtMm7N8ImD92sX8.jpg",780,439,""],"zm2b1004":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/1UGuss2w8JuSzvGSWsP4wN0v7cN.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · 1UGuss2w8JuSzvGSWsP4wN0v7cN.jpg",780,439,""],"zm3p1004":["سفری غیرمنتظره","https://image.tmdb.org/t/p/original/9I5pUgMuZuddyQaLRIWAfJSA7yn.jpg","https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · 9I5pUgMuZuddyQaLRIWAfJSA7yn.jpg",772,1100,""],"zm3b1004":["سفری غیرمنتظره","https://image.tmdb.org/t/p/original/joVkejT6QLAarAs3fwvVAOH56ST.jpg","https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · joVkejT6QLAarAs3fwvVAOH56ST.jpg",780,439,""],"zm6b1004":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/kBKraPHxR7aI4ZVDmw7SCOCLAzl.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · kBKraPHxR7aI4ZVDmw7SCOCLAzl.jpg",780,439,""],"zm8p1004":["هابیت ۱۹۷۷","https://image.tmdb.org/t/p/original/jP0sh3ETIWOfXjOHfkbhRiHtgvx.jpg","https://www.themoviedb.org/movie/1362-the-hobbit/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · jP0sh3ETIWOfXjOHfkbhRiHtgvx.jpg",734,1100,""],"zm9p1004":["بازگشت پادشاه ۱۹۸۰","https://image.tmdb.org/t/p/original/sC5j2cUgGe1IQ33WdLYx6G4KiDm.jpg","https://www.themoviedb.org/movie/1361-the-return-of-the-king/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · sC5j2cUgGe1IQ33WdLYx6G4KiDm.jpg",733,1100,""],"zm10p1004":["ارباب حلقه‌ها ۱۹۷۸","https://image.tmdb.org/t/p/original/iYhhOHGc2pS2lRLGnZEuk1a1q0g.jpg","https://www.themoviedb.org/movie/123-the-lord-of-the-rings/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · iYhhOHGc2pS2lRLGnZEuk1a1q0g.jpg",733,1100,""],"zm0p1005":["یاران حلقه","https://image.tmdb.org/t/p/original/w3NF110cyjqxkQD2azmUMyaFzhG.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · w3NF110cyjqxkQD2azmUMyaFzhG.jpg",733,1100,""],"zm3p1005":["سفری غیرمنتظره","https://image.tmdb.org/t/p/original/fgcmGyFB8kaFKaPj31ywzssANcw.jpg","https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · fgcmGyFB8kaFKaPj31ywzssANcw.jpg",733,1100,""],"zm3b1005":["سفری غیرمنتظره","https://image.tmdb.org/t/p/original/9LfClA6EKHZmYTZbsrePtGbIud6.jpg","https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · 9LfClA6EKHZmYTZbsrePtGbIud6.jpg",780,439,""],"zm5p1005":["نبرد پنج سپاه","https://image.tmdb.org/t/p/original/jb7pU7jz3aML3GKI20XwvXpi2HY.jpg","https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · jb7pU7jz3aML3GKI20XwvXpi2HY.jpg",733,1100,""],"zm6b1005":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/rQJzXxEburKVlNj30JdxYsr13JF.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · rQJzXxEburKVlNj30JdxYsr13JF.jpg",780,439,""],"zm7p1005":["جنگ روهیریم","https://image.tmdb.org/t/p/original/xTKPz6oPySQZS1KkgFYGxF2Zkbz.jpg","https://www.themoviedb.org/movie/839033-the-lord-of-the-rings-the-war-of-the-rohirrim/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · xTKPz6oPySQZS1KkgFYGxF2Zkbz.jpg",733,1100,""],"zm9p1005":["بازگشت پادشاه ۱۹۸۰","https://image.tmdb.org/t/p/original/14fhg2DIhxjSK2JWw4jU8REjjSx.jpg","https://www.themoviedb.org/movie/1361-the-return-of-the-king/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · 14fhg2DIhxjSK2JWw4jU8REjjSx.jpg",733,1100,""],"zm10p1005":["ارباب حلقه‌ها ۱۹۷۸","https://image.tmdb.org/t/p/original/zg039UIonuGOsJMrQQYT3Vx8RVc.jpg","https://www.themoviedb.org/movie/123-the-lord-of-the-rings/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · zg039UIonuGOsJMrQQYT3Vx8RVc.jpg",733,1100,""],"zm0p1006":["یاران حلقه","https://image.tmdb.org/t/p/original/cSkGnAA9b7Hj4rs51KdMsUfFpBd.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · cSkGnAA9b7Hj4rs51KdMsUfFpBd.jpg",733,1100,""],"zm0b1006":["یاران حلقه","https://image.tmdb.org/t/p/original/5xAebmQHKzn5s5BzembRGE8ZH9V.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · 5xAebmQHKzn5s5BzembRGE8ZH9V.jpg",780,439,""],"zm2p1006":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/r9yC4N26t80bEHJkgZ6Auy9xgyu.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · r9yC4N26t80bEHJkgZ6Auy9xgyu.jpg",733,1100,""],"zm2b1006":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/9I3n4G2ckZJq8XMotcUWqPLGnhI.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · 9I3n4G2ckZJq8XMotcUWqPLGnhI.jpg",780,439,""],"zm3p1006":["سفری غیرمنتظره","https://image.tmdb.org/t/p/original/4ycKLoRXteeHSllfAQl8jTNv6qS.jpg","https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · 4ycKLoRXteeHSllfAQl8jTNv6qS.jpg",733,1100,""],"zm3b1006":["سفری غیرمنتظره","https://image.tmdb.org/t/p/original/jBMBnml4p26NjvAVrCWaE2zV6qG.jpg","https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · jBMBnml4p26NjvAVrCWaE2zV6qG.jpg",780,439,""],"zm4p1006":["برهوت اسماگ","https://image.tmdb.org/t/p/original/b8GA8bijJGSqT2A3HazLYQaluXw.jpg","https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · b8GA8bijJGSqT2A3HazLYQaluXw.jpg",733,1100,""],"zm6b1006":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/x9U4T42aCci3RWL5M9N3qTswC83.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · x9U4T42aCci3RWL5M9N3qTswC83.jpg",780,439,""],"zm7p1006":["جنگ روهیریم","https://image.tmdb.org/t/p/original/stCwx5ttMvsdbfGZc8dDhdgkZ6H.jpg","https://www.themoviedb.org/movie/839033-the-lord-of-the-rings-the-war-of-the-rohirrim/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · stCwx5ttMvsdbfGZc8dDhdgkZ6H.jpg",733,1100,""],"zm8p1006":["هابیت ۱۹۷۷","https://image.tmdb.org/t/p/original/b8Vdhv8MDLnqfzVKao9cGvdMg2Y.jpg","https://www.themoviedb.org/movie/1362-the-hobbit/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · b8Vdhv8MDLnqfzVKao9cGvdMg2Y.jpg",733,1100,""],"zm9p1006":["بازگشت پادشاه ۱۹۸۰","https://image.tmdb.org/t/p/original/oF0kgjaQ7J9vHt0mzrrgvH46TGo.jpg","https://www.themoviedb.org/movie/1361-the-return-of-the-king/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · oF0kgjaQ7J9vHt0mzrrgvH46TGo.jpg",733,1100,""],"zm10p1006":["ارباب حلقه‌ها ۱۹۷۸","https://image.tmdb.org/t/p/original/mJbrmJeGIeIfYk9L7AYlCSgPwkd.jpg","https://www.themoviedb.org/movie/123-the-lord-of-the-rings/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · mJbrmJeGIeIfYk9L7AYlCSgPwkd.jpg",733,1100,""],"zm0p1007":["یاران حلقه","https://image.tmdb.org/t/p/original/wVm5xYVklWbWMKMbke06Y6kpE9R.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · wVm5xYVklWbWMKMbke06Y6kpE9R.jpg",733,1100,""],"zm0b1007":["یاران حلقه","https://image.tmdb.org/t/p/original/u72Vk5XQepNsjVfn83TR8PiERnS.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · u72Vk5XQepNsjVfn83TR8PiERnS.jpg",780,439,""],"zm1p1007":["دو برج","https://image.tmdb.org/t/p/original/zyy2ojjTYFKeJjAGNYQpMNxzn5U.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · zyy2ojjTYFKeJjAGNYQpMNxzn5U.jpg",733,1100,""],"zm2p1007":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/ju8BjTepfIEUS4mqbi7a8eUnHZw.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · ju8BjTepfIEUS4mqbi7a8eUnHZw.jpg",733,1100,""],"zm3b1007":["سفری غیرمنتظره","https://image.tmdb.org/t/p/original/5dL0pyYU5EKIungGBvOmE3JUGf2.jpg","https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · 5dL0pyYU5EKIungGBvOmE3JUGf2.jpg",780,439,""],"zm4p1007":["برهوت اسماگ","https://image.tmdb.org/t/p/original/dx6sqzSOWkf6RY1nSzuScxUEhq5.jpg","https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · dx6sqzSOWkf6RY1nSzuScxUEhq5.jpg",733,1100,""],"zm6b1007":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/cGQbElJ4VglTBQCOeJjRlOo3oDb.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · cGQbElJ4VglTBQCOeJjRlOo3oDb.jpg",780,439,""],"zm7p1007":["جنگ روهیریم","https://image.tmdb.org/t/p/original/2Obzf4eQyQadz6K6OIXw6GddIIe.jpg","https://www.themoviedb.org/movie/839033-the-lord-of-the-rings-the-war-of-the-rohirrim/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · 2Obzf4eQyQadz6K6OIXw6GddIIe.jpg",733,1100,""],"zm8p1007":["هابیت ۱۹۷۷","https://image.tmdb.org/t/p/original/2tWuR7lan1vFDui05Q1blFDNk2V.jpg","https://www.themoviedb.org/movie/1362-the-hobbit/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · 2tWuR7lan1vFDui05Q1blFDNk2V.jpg",733,1100,""],"zm9p1007":["بازگشت پادشاه ۱۹۸۰","https://image.tmdb.org/t/p/original/4pbawownU0XUY4h3ZbQxZyekHrp.jpg","https://www.themoviedb.org/movie/1361-the-return-of-the-king/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · 4pbawownU0XUY4h3ZbQxZyekHrp.jpg",733,1100,""],"zm10p1007":["ارباب حلقه‌ها ۱۹۷۸","https://image.tmdb.org/t/p/original/3rSiabvjCGjkCTHSB3eYgDKKNv2.jpg","https://www.themoviedb.org/movie/123-the-lord-of-the-rings/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · 3rSiabvjCGjkCTHSB3eYgDKKNv2.jpg",733,1100,""],"zm0p1008":["یاران حلقه","https://image.tmdb.org/t/p/original/qgyAuNLoMIhD2Qp2kkbGLxsF7TJ.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · qgyAuNLoMIhD2Qp2kkbGLxsF7TJ.jpg",733,1100,""],"zm4p1008":["برهوت اسماگ","https://image.tmdb.org/t/p/original/cik4utjhl6AjfRkqfIIU91S4vBd.jpg","https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · cik4utjhl6AjfRkqfIIU91S4vBd.jpg",733,1100,""],"zm5p1008":["نبرد پنج سپاه","https://image.tmdb.org/t/p/original/jUndiFmMykIKhzK6jYINhZxo6ZS.jpg","https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · jUndiFmMykIKhzK6jYINhZxo6ZS.jpg",733,1100,""],"zm6b1008":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/q1QYo1hL9SHFAUjctfOm71BGES3.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · q1QYo1hL9SHFAUjctfOm71BGES3.jpg",780,439,""],"zm8p1008":["هابیت ۱۹۷۷","https://image.tmdb.org/t/p/original/pUNoWuhQ6TgXqr7RDMSTH9AQc3g.jpg","https://www.themoviedb.org/movie/1362-the-hobbit/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · pUNoWuhQ6TgXqr7RDMSTH9AQc3g.jpg",780,1037,""],"zm10p1008":["ارباب حلقه‌ها ۱۹۷۸","https://image.tmdb.org/t/p/original/evTZ3am5Voc9CWgALXBgdK6Q1YE.jpg","https://www.themoviedb.org/movie/123-the-lord-of-the-rings/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · evTZ3am5Voc9CWgALXBgdK6Q1YE.jpg",723,1100,""],"zm0p1009":["یاران حلقه","https://image.tmdb.org/t/p/original/uattFCYCPKKbjBKCV0llhDRXFrv.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · uattFCYCPKKbjBKCV0llhDRXFrv.jpg",733,1100,""],"zm0b1009":["یاران حلقه","https://image.tmdb.org/t/p/original/aCyNB2vdgvKDuVY7RMOTFYg7MbS.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · aCyNB2vdgvKDuVY7RMOTFYg7MbS.jpg",780,439,""],"zm2p1009":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/jkpCnBWqnfWj4mVafRIcNraiLOL.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · jkpCnBWqnfWj4mVafRIcNraiLOL.jpg",733,1100,""],"zm2b1009":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/ddMXjbrkEJfGq4NZhWaFrMT80eE.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · ddMXjbrkEJfGq4NZhWaFrMT80eE.jpg",780,439,""],"zm6b1009":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/qIjOAkh6xpz6NX0Ighm0UoesHux.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · qIjOAkh6xpz6NX0Ighm0UoesHux.jpg",780,439,""],"zm7p1009":["جنگ روهیریم","https://image.tmdb.org/t/p/original/eQNKZ2K1gNJg7DLd5FxUUEUETax.jpg","https://www.themoviedb.org/movie/839033-the-lord-of-the-rings-the-war-of-the-rohirrim/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · eQNKZ2K1gNJg7DLd5FxUUEUETax.jpg",733,1100,""],"zm8p1009":["هابیت ۱۹۷۷","https://image.tmdb.org/t/p/original/5zpjQvxnxWPwRysT42UAf0eEwZs.jpg","https://www.themoviedb.org/movie/1362-the-hobbit/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · 5zpjQvxnxWPwRysT42UAf0eEwZs.jpg",733,1100,""],"zm10p1009":["ارباب حلقه‌ها ۱۹۷۸","https://image.tmdb.org/t/p/original/oDQpJB8nL6gVFkqJHLZFgj5Dmwb.jpg","https://www.themoviedb.org/movie/123-the-lord-of-the-rings/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · oDQpJB8nL6gVFkqJHLZFgj5Dmwb.jpg",733,1100,""],"zm0p1010":["یاران حلقه","https://image.tmdb.org/t/p/original/uwiPZLCoErvdRHovbV4GooruX5w.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · uwiPZLCoErvdRHovbV4GooruX5w.jpg",733,1100,""],"zm0b1010":["یاران حلقه","https://image.tmdb.org/t/p/original/xNWGYQBFqmkBlTmRs9bmbIugpTW.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · xNWGYQBFqmkBlTmRs9bmbIugpTW.jpg",780,439,""],"zm1p1010":["دو برج","https://image.tmdb.org/t/p/original/nbPtcy5bGgatItnpiccI05tj24C.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · nbPtcy5bGgatItnpiccI05tj24C.jpg",733,1100,""],"zm2p1010":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/dNsEaafO4huvqzVrlPuSQWIHOy0.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · dNsEaafO4huvqzVrlPuSQWIHOy0.jpg",733,1100,""],"zm2b1010":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/5ukkGUb5laXrm9Xa5np5NIuLo2w.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · 5ukkGUb5laXrm9Xa5np5NIuLo2w.jpg",780,439,""],"zm4p1010":["برهوت اسماگ","https://image.tmdb.org/t/p/original/1Ls2S8LGFP2uYvLCZvO00a5ybZv.jpg","https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · 1Ls2S8LGFP2uYvLCZvO00a5ybZv.jpg",733,1100,""],"zm5p1010":["نبرد پنج سپاه","https://image.tmdb.org/t/p/original/tcNFGUDmDGktfMMQLI9AqLET5FV.jpg","https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · tcNFGUDmDGktfMMQLI9AqLET5FV.jpg",733,1100,""],"zm6b1010":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/9YeS5NQNN6X8CZoZAhcZOOaB3UP.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · 9YeS5NQNN6X8CZoZAhcZOOaB3UP.jpg",780,439,""],"zm8p1010":["هابیت ۱۹۷۷","https://image.tmdb.org/t/p/original/9TFF6yOa6vgaSeLpkiTml59bHsH.jpg","https://www.themoviedb.org/movie/1362-the-hobbit/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · 9TFF6yOa6vgaSeLpkiTml59bHsH.jpg",733,1100,""],"zm10p1010":["ارباب حلقه‌ها ۱۹۷۸","https://image.tmdb.org/t/p/original/liW0mjvTyLs7UCumaHhx3PpU4VT.jpg","https://www.themoviedb.org/movie/123-the-lord-of-the-rings/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · liW0mjvTyLs7UCumaHhx3PpU4VT.jpg",733,1100,""],"zm1p1011":["دو برج","https://image.tmdb.org/t/p/original/hPcNomCNfFO8qOjZXY7frAwYJhZ.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · hPcNomCNfFO8qOjZXY7frAwYJhZ.jpg",733,1100,""],"zm3p1011":["سفری غیرمنتظره","https://image.tmdb.org/t/p/original/qLjYx5IkEhbKbdYi0Xq1alI0jdd.jpg","https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · qLjYx5IkEhbKbdYi0Xq1alI0jdd.jpg",733,1100,""],"zm4p1011":["برهوت اسماگ","https://image.tmdb.org/t/p/original/w2ddtUfVGF9cte8XWM4zLpza3SJ.jpg","https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · w2ddtUfVGF9cte8XWM4zLpza3SJ.jpg",742,1100,""],"zm5p1011":["نبرد پنج سپاه","https://image.tmdb.org/t/p/original/kbS1ZgKl3sYUViS317ByZFQkX5D.jpg","https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · kbS1ZgKl3sYUViS317ByZFQkX5D.jpg",733,1100,""],"zm6b1011":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/5ZnhEqKAEu3PAA7wNBgi6mWN2yJ.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · 5ZnhEqKAEu3PAA7wNBgi6mWN2yJ.jpg",780,439,""],"zm7p1011":["جنگ روهیریم","https://image.tmdb.org/t/p/original/dBkNrNPI0qPC515fLrnXkEbxhqa.jpg","https://www.themoviedb.org/movie/839033-the-lord-of-the-rings-the-war-of-the-rohirrim/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · dBkNrNPI0qPC515fLrnXkEbxhqa.jpg",733,1100,""],"zm8p1011":["هابیت ۱۹۷۷","https://image.tmdb.org/t/p/original/fxzBxKqG6bb0g6Vv0LpWRDmiGYk.jpg","https://www.themoviedb.org/movie/1362-the-hobbit/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · fxzBxKqG6bb0g6Vv0LpWRDmiGYk.jpg",733,1100,""],"zm9p1011":["بازگشت پادشاه ۱۹۸۰","https://image.tmdb.org/t/p/original/3zoN5uQdWYXqzS4mV1JKRkkvLZi.jpg","https://www.themoviedb.org/movie/1361-the-return-of-the-king/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · 3zoN5uQdWYXqzS4mV1JKRkkvLZi.jpg",733,1100,""],"zm0p1012":["یاران حلقه","https://image.tmdb.org/t/p/original/A18pVyXHXrfno3a2GUinAJDUPDw.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · A18pVyXHXrfno3a2GUinAJDUPDw.jpg",733,1100,""],"zm1p1012":["دو برج","https://image.tmdb.org/t/p/original/qZ1WXNUYiWi8xb4mLInWJPUGDTp.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · qZ1WXNUYiWi8xb4mLInWJPUGDTp.jpg",733,1100,""],"zm2p1012":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/zO3T5JiIbMRXXTzMuBvlxQYJk4O.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · zO3T5JiIbMRXXTzMuBvlxQYJk4O.jpg",733,1100,""],"zm4p1012":["برهوت اسماگ","https://image.tmdb.org/t/p/original/wCOEEij1WsBOSbJe7OfUggIkLEj.jpg","https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · wCOEEij1WsBOSbJe7OfUggIkLEj.jpg",733,1100,""],"zm8p1012":["هابیت ۱۹۷۷","https://image.tmdb.org/t/p/original/ynt2yPB7DZ93INLw385fmryAnCJ.jpg","https://www.themoviedb.org/movie/1362-the-hobbit/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · ynt2yPB7DZ93INLw385fmryAnCJ.jpg",733,1100,""],"zm0p1013":["یاران حلقه","https://image.tmdb.org/t/p/original/tL8wMfZhyMPHn0sudhtMwiGcsMW.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · tL8wMfZhyMPHn0sudhtMwiGcsMW.jpg",736,1100,""],"zm3p1013":["سفری غیرمنتظره","https://image.tmdb.org/t/p/original/3d1IbKt5YuiwYWtmoHYIFfdRTo.jpg","https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · 3d1IbKt5YuiwYWtmoHYIFfdRTo.jpg",733,1100,""],"zm4p1013":["برهوت اسماگ","https://image.tmdb.org/t/p/original/incFYvWsk22Dm4Usqg4hThte92q.jpg","https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · incFYvWsk22Dm4Usqg4hThte92q.jpg",733,1100,""],"zm5p1013":["نبرد پنج سپاه","https://image.tmdb.org/t/p/original/vrqkvZgTb9zvdKBu8baqCcmwUi0.jpg","https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · vrqkvZgTb9zvdKBu8baqCcmwUi0.jpg",733,1100,""],"zm6b1013":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/wLkslmuS949yWiWguK0SuFld8ep.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · wLkslmuS949yWiWguK0SuFld8ep.jpg",780,439,""],"zm8p1013":["هابیت ۱۹۷۷","https://image.tmdb.org/t/p/original/iaOq6464njpBR6zUJrispGiHRDs.jpg","https://www.themoviedb.org/movie/1362-the-hobbit/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · iaOq6464njpBR6zUJrispGiHRDs.jpg",733,1100,""],"zm9p1013":["بازگشت پادشاه ۱۹۸۰","https://image.tmdb.org/t/p/original/uvlUB2IVX91b9d1fLDYIvRjm5Ti.jpg","https://www.themoviedb.org/movie/1361-the-return-of-the-king/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · uvlUB2IVX91b9d1fLDYIvRjm5Ti.jpg",780,1040,""],"zm10p1013":["ارباب حلقه‌ها ۱۹۷۸","https://image.tmdb.org/t/p/original/8uOY2S4Zxotkgc4GhxZjsYXVZqv.jpg","https://www.themoviedb.org/movie/123-the-lord-of-the-rings/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · 8uOY2S4Zxotkgc4GhxZjsYXVZqv.jpg",733,1100,""],"zm1p1014":["دو برج","https://image.tmdb.org/t/p/original/nnnHlnLcIanYlmzW9ByAgyj8rQC.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · nnnHlnLcIanYlmzW9ByAgyj8rQC.jpg",780,1078,""],"zm4p1014":["برهوت اسماگ","https://image.tmdb.org/t/p/original/3FiDKa59hAimcTF7SNfSWmNGZLH.jpg","https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · 3FiDKa59hAimcTF7SNfSWmNGZLH.jpg",734,1100,""],"zm5p1014":["نبرد پنج سپاه","https://image.tmdb.org/t/p/original/qDza9vFPVfdJBQOcUSfKKT8Zd9i.jpg","https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · qDza9vFPVfdJBQOcUSfKKT8Zd9i.jpg",733,1100,""],"zm6b1014":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/ntRa8foybIriq2OMkOys6JKZAbn.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · ntRa8foybIriq2OMkOys6JKZAbn.jpg",780,439,""],"zm8p1014":["هابیت ۱۹۷۷","https://image.tmdb.org/t/p/original/aZKVUrIIBZKWcKqqDJxoIk45h2.jpg","https://www.themoviedb.org/movie/1362-the-hobbit/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · aZKVUrIIBZKWcKqqDJxoIk45h2.jpg",733,1100,""],"zm1p1015":["دو برج","https://image.tmdb.org/t/p/original/fXIY8heMXEjB5FtZ8GIbkIinIXT.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · fXIY8heMXEjB5FtZ8GIbkIinIXT.jpg",733,1100,""],"zm4p1015":["برهوت اسماگ","https://image.tmdb.org/t/p/original/ckAJAtGcIrXy90wUuIdCmLCzkPW.jpg","https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · ckAJAtGcIrXy90wUuIdCmLCzkPW.jpg",733,1100,""],"zm5p1015":["نبرد پنج سپاه","https://image.tmdb.org/t/p/original/5oujNVQpZB9Fzl9PRa1hngq997S.jpg","https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · 5oujNVQpZB9Fzl9PRa1hngq997S.jpg",733,1100,""],"zm6b1015":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/4b3bKJfLxmSHm7eoBWUroHhs8q6.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · 4b3bKJfLxmSHm7eoBWUroHhs8q6.jpg",780,439,""],"zm1p1016":["دو برج","https://image.tmdb.org/t/p/original/k8IdzpNrdQftI30W2qn3k7YJb0F.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · k8IdzpNrdQftI30W2qn3k7YJb0F.jpg",733,1100,""],"zm3p1016":["سفری غیرمنتظره","https://image.tmdb.org/t/p/original/qobpcGZUpubXhHjRiTs65ykKB6x.jpg","https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · qobpcGZUpubXhHjRiTs65ykKB6x.jpg",733,1100,""],"zm4p1016":["برهوت اسماگ","https://image.tmdb.org/t/p/original/1W7FJvkwzeALTocdzyoLPf5swgH.jpg","https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · 1W7FJvkwzeALTocdzyoLPf5swgH.jpg",753,1100,""],"zm6b1016":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/rfkwSXmulqmwDQCzqX6siDeEmYS.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · rfkwSXmulqmwDQCzqX6siDeEmYS.jpg",780,439,""],"zm9p1016":["بازگشت پادشاه ۱۹۸۰","https://image.tmdb.org/t/p/original/gLRDrStYod4f0HhOgf0MapmSR8e.jpg","https://www.themoviedb.org/movie/1361-the-return-of-the-king/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · gLRDrStYod4f0HhOgf0MapmSR8e.jpg",733,1100,""],"zm10p1016":["ارباب حلقه‌ها ۱۹۷۸","https://image.tmdb.org/t/p/original/5g9YcUyqQGBzkDILFOtSAazR0Dm.jpg","https://www.themoviedb.org/movie/123-the-lord-of-the-rings/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · 5g9YcUyqQGBzkDILFOtSAazR0Dm.jpg",733,1100,""],"zm1p1017":["دو برج","https://image.tmdb.org/t/p/original/yQ8pIyYHkzrpnRjke03b1MJcoYT.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · yQ8pIyYHkzrpnRjke03b1MJcoYT.jpg",733,1100,""],"zm4p1017":["برهوت اسماگ","https://image.tmdb.org/t/p/original/1FIguyNFLCRH8PUEgMuSfx4aaqE.jpg","https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · 1FIguyNFLCRH8PUEgMuSfx4aaqE.jpg",733,1100,""],"zm6b1017":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/nwgtuSF3zCXFdudMSNHuVlVBgG9.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · nwgtuSF3zCXFdudMSNHuVlVBgG9.jpg",780,439,""],"zm7p1017":["جنگ روهیریم","https://image.tmdb.org/t/p/original/eSld10GggIPzaPI61xw2EgisKfe.jpg","https://www.themoviedb.org/movie/839033-the-lord-of-the-rings-the-war-of-the-rohirrim/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · eSld10GggIPzaPI61xw2EgisKfe.jpg",733,1100,""],"zm1p1018":["دو برج","https://image.tmdb.org/t/p/original/h3V085FLs3nNJLRqfziWOm2VWoy.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · h3V085FLs3nNJLRqfziWOm2VWoy.jpg",733,1100,""],"zm3p1018":["سفری غیرمنتظره","https://image.tmdb.org/t/p/original/ampgSv4idtG3WL5B8jdvOseovua.jpg","https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · ampgSv4idtG3WL5B8jdvOseovua.jpg",733,1100,""],"zm5p1018":["نبرد پنج سپاه","https://image.tmdb.org/t/p/original/v3BpQzCgzqMtfLPPqGyu7qn0usL.jpg","https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · v3BpQzCgzqMtfLPPqGyu7qn0usL.jpg",733,1100,""],"zm8p1018":["هابیت ۱۹۷۷","https://image.tmdb.org/t/p/original/oGFRO2G3zgqAIc8L3uzjAxu9Vzk.jpg","https://www.themoviedb.org/movie/1362-the-hobbit/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · oGFRO2G3zgqAIc8L3uzjAxu9Vzk.jpg",733,1100,""],"zm3p1019":["سفری غیرمنتظره","https://image.tmdb.org/t/p/original/iiKYyDAVM5lwhASL2xpezrmw8FN.jpg","https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · iiKYyDAVM5lwhASL2xpezrmw8FN.jpg",733,1100,""],"zm5p1019":["نبرد پنج سپاه","https://image.tmdb.org/t/p/original/7eAvrg6Xmh01caI7dKjDl9qG0br.jpg","https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · 7eAvrg6Xmh01caI7dKjDl9qG0br.jpg",742,1100,""],"zm6b1019":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/cVHAh6E5WEbLPLBOkawHcNPKXSs.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · cVHAh6E5WEbLPLBOkawHcNPKXSs.jpg",780,439,""],"zm8p1019":["هابیت ۱۹۷۷","https://image.tmdb.org/t/p/original/tJbu9K6mhzgrmfWFbmvd4cV6BbP.jpg","https://www.themoviedb.org/movie/1362-the-hobbit/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · tJbu9K6mhzgrmfWFbmvd4cV6BbP.jpg",733,1100,""],"zm9p1019":["بازگشت پادشاه ۱۹۸۰","https://image.tmdb.org/t/p/original/47te2Ibt0drM3kczsSiR89g43Tp.jpg","https://www.themoviedb.org/movie/1361-the-return-of-the-king/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · 47te2Ibt0drM3kczsSiR89g43Tp.jpg",733,1100,""],"zm1p1020":["دو برج","https://image.tmdb.org/t/p/original/3wnhc9BNtbvDQuvweI6EqVHTZET.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · 3wnhc9BNtbvDQuvweI6EqVHTZET.jpg",772,1100,""],"zm5p1020":["نبرد پنج سپاه","https://image.tmdb.org/t/p/original/wEPKZbtgwbn18NMiywES42m28oJ.jpg","https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · wEPKZbtgwbn18NMiywES42m28oJ.jpg",733,1100,""],"zm7p1020":["جنگ روهیریم","https://image.tmdb.org/t/p/original/tbUUqzYjNaNtIgPgrJLvdaYaodh.jpg","https://www.themoviedb.org/movie/839033-the-lord-of-the-rings-the-war-of-the-rohirrim/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · tbUUqzYjNaNtIgPgrJLvdaYaodh.jpg",733,1100,""],"zm8p1020":["هابیت ۱۹۷۷","https://image.tmdb.org/t/p/original/acPI88JFLtMXXpygT1EItBW7Sch.jpg","https://www.themoviedb.org/movie/1362-the-hobbit/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · acPI88JFLtMXXpygT1EItBW7Sch.jpg",733,1100,""],"zm9p1020":["بازگشت پادشاه ۱۹۸۰","https://image.tmdb.org/t/p/original/eDCNACdvWa0kKdgbwfUn2SLLQb9.jpg","https://www.themoviedb.org/movie/1361-the-return-of-the-king/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · eDCNACdvWa0kKdgbwfUn2SLLQb9.jpg",733,1100,""],"zm1p1021":["دو برج","https://image.tmdb.org/t/p/original/6U79IR29muYbAJnhn9jaKqEmPeV.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · 6U79IR29muYbAJnhn9jaKqEmPeV.jpg",733,1100,""],"zm3p1021":["سفری غیرمنتظره","https://image.tmdb.org/t/p/original/AmLDWBnTE350GcJNdz2Xy3uyL44.jpg","https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · AmLDWBnTE350GcJNdz2Xy3uyL44.jpg",733,1100,""],"zm7p1021":["جنگ روهیریم","https://image.tmdb.org/t/p/original/wL6XRCJrjtJyFLHHt9lIKfw4ND1.jpg","https://www.themoviedb.org/movie/839033-the-lord-of-the-rings-the-war-of-the-rohirrim/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · wL6XRCJrjtJyFLHHt9lIKfw4ND1.jpg",780,1087,""],"zm9p1021":["بازگشت پادشاه ۱۹۸۰","https://image.tmdb.org/t/p/original/2IrY1DiAmMCXOMZURtvbFbgPY8r.jpg","https://www.themoviedb.org/movie/1361-the-return-of-the-king/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · 2IrY1DiAmMCXOMZURtvbFbgPY8r.jpg",733,1100,""],"zm6b1022":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/xu2C2tLhDFX9CScrhdyeXeSSoGS.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · xu2C2tLhDFX9CScrhdyeXeSSoGS.jpg",780,439,""],"zm7p1022":["جنگ روهیریم","https://image.tmdb.org/t/p/original/evBpKMD0s6qFTs8bqLxNj6usqR9.jpg","https://www.themoviedb.org/movie/839033-the-lord-of-the-rings-the-war-of-the-rohirrim/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · evBpKMD0s6qFTs8bqLxNj6usqR9.jpg",733,1100,""],"zm3p1023":["سفری غیرمنتظره","https://image.tmdb.org/t/p/original/qQeVJAvx6YCRGqaaZZpPm1WxMv6.jpg","https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · qQeVJAvx6YCRGqaaZZpPm1WxMv6.jpg",733,1100,""],"zm5p1023":["نبرد پنج سپاه","https://image.tmdb.org/t/p/original/5nxLYUOUQmnjnsRXyzW7XInLthq.jpg","https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · 5nxLYUOUQmnjnsRXyzW7XInLthq.jpg",733,1100,""],"zm5p1024":["نبرد پنج سپاه","https://image.tmdb.org/t/p/original/xfCdVvL9wnZDHQFPvexuNGB5IJN.jpg","https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · xfCdVvL9wnZDHQFPvexuNGB5IJN.jpg",733,1100,""],"zm6b1024":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/yLdUNxMFMIJRkZI1l8yZzqE4sdd.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · yLdUNxMFMIJRkZI1l8yZzqE4sdd.jpg",780,439,""],"zm6b1026":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/6EKPJ01nEUY6K8dokgAs4poZbF1.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · 6EKPJ01nEUY6K8dokgAs4poZbF1.jpg",780,439,""],"zm5p1027":["نبرد پنج سپاه","https://image.tmdb.org/t/p/original/7vQKgLWT8nVFbVp9YMdkwKHKRm.jpg","https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · 7vQKgLWT8nVFbVp9YMdkwKHKRm.jpg",733,1100,""],"zm6b1027":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/7tiNkV9Ew0gTIqiHJUaVdaekamH.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · 7tiNkV9Ew0gTIqiHJUaVdaekamH.jpg",780,439,""],"zm5p1028":["نبرد پنج سپاه","https://image.tmdb.org/t/p/original/aSWLpF0nywcYpYA7a9uYlnaP3Wq.jpg","https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/posters?image_language=en","پوستر","TMDB",[],"TMDB · aSWLpF0nywcYpYA7a9uYlnaP3Wq.jpg",733,1100,""],"zm6b1029":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/beksEU1dDzwtwBLlBwLYe0zaQkJ.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · beksEU1dDzwtwBLlBwLYe0zaQkJ.jpg",780,439,""],"zm6b1030":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/4wZYOx5aLLivsKg605LwrB1t53e.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops?image_language=en","نمای اثر","TMDB",[],"TMDB · 4wZYOx5aLLivsKg605LwrB1t53e.jpg",780,439,""],"zm21b2001":["حلقه‌های قدرت · فصل 1 قسمت 1","https://image.tmdb.org/t/p/original/15UCiKw7ujYq0W7nQ4u06l6oENn.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/1/images/backdrops","نمای اثر","TMDB",[],"TMDB · 15UCiKw7ujYq0W7nQ4u06l6oENn.jpg",780,439,""],"zm22b2001":["حلقه‌های قدرت · فصل 1 قسمت 2","https://image.tmdb.org/t/p/original/pxxm7FTgVXj6Yh6Iq9Dj40854cN.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/2/images/backdrops","نمای اثر","TMDB",[],"TMDB · pxxm7FTgVXj6Yh6Iq9Dj40854cN.jpg",780,439,""],"zm23b2001":["حلقه‌های قدرت · فصل 1 قسمت 3","https://image.tmdb.org/t/p/original/phPzXd42PjpcZc5jkVGVwxTY1kA.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/3/images/backdrops","نمای اثر","TMDB",[],"TMDB · phPzXd42PjpcZc5jkVGVwxTY1kA.jpg",780,439,""],"zm24b2001":["حلقه‌های قدرت · فصل 1 قسمت 4","https://image.tmdb.org/t/p/original/hkdQY91zh0fSXbYZ8IU1uEPvzAe.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/4/images/backdrops","نمای اثر","TMDB",[],"TMDB · hkdQY91zh0fSXbYZ8IU1uEPvzAe.jpg",780,439,""],"zm25b2001":["حلقه‌های قدرت · فصل 1 قسمت 5","https://image.tmdb.org/t/p/original/jLxeqABrd8nqKq6aLa7wPIszRMU.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/5/images/backdrops","نمای اثر","TMDB",[],"TMDB · jLxeqABrd8nqKq6aLa7wPIszRMU.jpg",780,439,""],"zm27b2001":["حلقه‌های قدرت · فصل 1 قسمت 7","https://image.tmdb.org/t/p/original/gS6ziDnTQv14AIcZHGrN09Ojfqn.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/7/images/backdrops","نمای اثر","TMDB",[],"TMDB · gS6ziDnTQv14AIcZHGrN09Ojfqn.jpg",780,439,""],"zm28b2001":["حلقه‌های قدرت · فصل 1 قسمت 8","https://image.tmdb.org/t/p/original/thh9aJqVR7b5Hj32ogiNNOdd9X6.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/8/images/backdrops","نمای اثر","TMDB",[],"TMDB · thh9aJqVR7b5Hj32ogiNNOdd9X6.jpg",780,439,""],"zm31b2001":["حلقه‌های قدرت · فصل 2 قسمت 1","https://image.tmdb.org/t/p/original/8mRngZuqhKTvM5rUZRNsFYux36T.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/2/episode/1/images/backdrops","نمای اثر","TMDB",[],"TMDB · 8mRngZuqhKTvM5rUZRNsFYux36T.jpg",780,439,""],"zm32b2001":["حلقه‌های قدرت · فصل 2 قسمت 2","https://image.tmdb.org/t/p/original/Omt5mxEW6C0DfLsbyTxopYgoiZ.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/2/episode/2/images/backdrops","نمای اثر","TMDB",[],"TMDB · Omt5mxEW6C0DfLsbyTxopYgoiZ.jpg",780,439,""],"zm33b2001":["حلقه‌های قدرت · فصل 2 قسمت 3","https://image.tmdb.org/t/p/original/zMMkC9bGUT6MrtXGK6UAmSyApIC.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/2/episode/3/images/backdrops","نمای اثر","TMDB",[],"TMDB · zMMkC9bGUT6MrtXGK6UAmSyApIC.jpg",780,439,""],"zm34b2001":["حلقه‌های قدرت · فصل 2 قسمت 4","https://image.tmdb.org/t/p/original/5j0f3bnQuXk2KGSdkF6opRq6W3A.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/2/episode/4/images/backdrops","نمای اثر","TMDB",[],"TMDB · 5j0f3bnQuXk2KGSdkF6opRq6W3A.jpg",780,439,""],"zm35b2001":["حلقه‌های قدرت · فصل 2 قسمت 5","https://image.tmdb.org/t/p/original/aMrrsn8aIK4mNEidCFXuFCHDTKZ.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/2/episode/5/images/backdrops","نمای اثر","TMDB",[],"TMDB · aMrrsn8aIK4mNEidCFXuFCHDTKZ.jpg",780,439,""],"zm36b2001":["حلقه‌های قدرت · فصل 2 قسمت 6","https://image.tmdb.org/t/p/original/dDpTdsaS3pobY2eUti5hGjFrUgp.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/2/episode/6/images/backdrops","نمای اثر","TMDB",[],"TMDB · dDpTdsaS3pobY2eUti5hGjFrUgp.jpg",780,439,""],"zm37b2001":["حلقه‌های قدرت · فصل 2 قسمت 7","https://image.tmdb.org/t/p/original/wPXBWFxzfKgD7clsxRxk24hzSqi.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/2/episode/7/images/backdrops","نمای اثر","TMDB",[],"TMDB · wPXBWFxzfKgD7clsxRxk24hzSqi.jpg",780,439,""],"zm38b2001":["حلقه‌های قدرت · فصل 2 قسمت 8","https://image.tmdb.org/t/p/original/y8QZyos5Xck90iztghsWcIr7yUd.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/2/episode/8/images/backdrops","نمای اثر","TMDB",[],"TMDB · y8QZyos5Xck90iztghsWcIr7yUd.jpg",780,439,""],"zm21b2002":["حلقه‌های قدرت · فصل 1 قسمت 1","https://image.tmdb.org/t/p/original/qiTXK1Mpu5LzDOIjompU02KsAOn.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/1/images/backdrops","نمای اثر","TMDB",[],"TMDB · qiTXK1Mpu5LzDOIjompU02KsAOn.jpg",780,439,""],"zm22b2002":["حلقه‌های قدرت · فصل 1 قسمت 2","https://image.tmdb.org/t/p/original/d3D4Cin5iN28MNxPpbKKLJi2O6x.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/2/images/backdrops","نمای اثر","TMDB",[],"TMDB · d3D4Cin5iN28MNxPpbKKLJi2O6x.jpg",780,439,""],"zm23b2002":["حلقه‌های قدرت · فصل 1 قسمت 3","https://image.tmdb.org/t/p/original/b39p6F9jfVdAQAak1xXVU9r5ary.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/3/images/backdrops","نمای اثر","TMDB",[],"TMDB · b39p6F9jfVdAQAak1xXVU9r5ary.jpg",780,439,""],"zm24b2002":["حلقه‌های قدرت · فصل 1 قسمت 4","https://image.tmdb.org/t/p/original/klWT2oRwp8Jue8AdvTSoCnkMEsd.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/4/images/backdrops","نمای اثر","TMDB",[],"TMDB · klWT2oRwp8Jue8AdvTSoCnkMEsd.jpg",780,439,""],"zm25b2002":["حلقه‌های قدرت · فصل 1 قسمت 5","https://image.tmdb.org/t/p/original/uV2fPo6FVJbiEusauqQj4IbAacF.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/5/images/backdrops","نمای اثر","TMDB",[],"TMDB · uV2fPo6FVJbiEusauqQj4IbAacF.jpg",780,439,""],"zm26b2002":["حلقه‌های قدرت · فصل 1 قسمت 6","https://image.tmdb.org/t/p/original/hXhii7h89fpK6VlJT6R8OUbwCTT.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/6/images/backdrops","نمای اثر","TMDB",[],"TMDB · hXhii7h89fpK6VlJT6R8OUbwCTT.jpg",780,439,""],"zm27b2002":["حلقه‌های قدرت · فصل 1 قسمت 7","https://image.tmdb.org/t/p/original/ibguLmlqUB64BKcDk2Xl1btYBuO.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/7/images/backdrops","نمای اثر","TMDB",[],"TMDB · ibguLmlqUB64BKcDk2Xl1btYBuO.jpg",780,439,""],"zm28b2002":["حلقه‌های قدرت · فصل 1 قسمت 8","https://image.tmdb.org/t/p/original/cmkGbFRwFKoU6ktkp3YwPlNfJyk.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/8/images/backdrops","نمای اثر","TMDB",[],"TMDB · cmkGbFRwFKoU6ktkp3YwPlNfJyk.jpg",780,439,""],"zm31b2002":["حلقه‌های قدرت · فصل 2 قسمت 1","https://image.tmdb.org/t/p/original/sCo8Rvpp3rMUaWu8WWTycE07D33.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/2/episode/1/images/backdrops","نمای اثر","TMDB",[],"TMDB · sCo8Rvpp3rMUaWu8WWTycE07D33.jpg",780,439,""],"zm32b2002":["حلقه‌های قدرت · فصل 2 قسمت 2","https://image.tmdb.org/t/p/original/s0lMeQv8SAzebziPlXuKpUjNP62.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/2/episode/2/images/backdrops","نمای اثر","TMDB",[],"TMDB · s0lMeQv8SAzebziPlXuKpUjNP62.jpg",780,439,""],"zm33b2002":["حلقه‌های قدرت · فصل 2 قسمت 3","https://image.tmdb.org/t/p/original/uqQQrasHGAspZiBTJ1bND5MJcQC.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/2/episode/3/images/backdrops","نمای اثر","TMDB",[],"TMDB · uqQQrasHGAspZiBTJ1bND5MJcQC.jpg",780,439,""],"zm34b2002":["حلقه‌های قدرت · فصل 2 قسمت 4","https://image.tmdb.org/t/p/original/hpMjMg693Dx8URFYiHjrgNeAlVT.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/2/episode/4/images/backdrops","نمای اثر","TMDB",[],"TMDB · hpMjMg693Dx8URFYiHjrgNeAlVT.jpg",780,439,""],"zm35b2002":["حلقه‌های قدرت · فصل 2 قسمت 5","https://image.tmdb.org/t/p/original/9XmalT5EXdpJvCYz3LLhrnjiEbx.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/2/episode/5/images/backdrops","نمای اثر","TMDB",[],"TMDB · 9XmalT5EXdpJvCYz3LLhrnjiEbx.jpg",780,439,""],"zm36b2002":["حلقه‌های قدرت · فصل 2 قسمت 6","https://image.tmdb.org/t/p/original/6NjSh9kJQ6Uzwo8x0Cbt7qTvDli.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/2/episode/6/images/backdrops","نمای اثر","TMDB",[],"TMDB · 6NjSh9kJQ6Uzwo8x0Cbt7qTvDli.jpg",780,439,""],"zm37b2002":["حلقه‌های قدرت · فصل 2 قسمت 7","https://image.tmdb.org/t/p/original/y6Q3Q3y3GDddliAOoew2A1FEbHn.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/2/episode/7/images/backdrops","نمای اثر","TMDB",[],"TMDB · y6Q3Q3y3GDddliAOoew2A1FEbHn.jpg",780,439,""],"zm38b2002":["حلقه‌های قدرت · فصل 2 قسمت 8","https://image.tmdb.org/t/p/original/1LRMM1nGS4NDT8UGFDhjQfoRgf5.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/2/episode/8/images/backdrops","نمای اثر","TMDB",[],"TMDB · 1LRMM1nGS4NDT8UGFDhjQfoRgf5.jpg",780,439,""],"zm21b2003":["حلقه‌های قدرت · فصل 1 قسمت 1","https://image.tmdb.org/t/p/original/e40fPU0TDJaZ5bUGb2ryr2b9XqT.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/1/images/backdrops","نمای اثر","TMDB",[],"TMDB · e40fPU0TDJaZ5bUGb2ryr2b9XqT.jpg",780,439,""],"zm22b2003":["حلقه‌های قدرت · فصل 1 قسمت 2","https://image.tmdb.org/t/p/original/rgf1SKEpVmovJGbn7kZq9nCX8yc.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/2/images/backdrops","نمای اثر","TMDB",[],"TMDB · rgf1SKEpVmovJGbn7kZq9nCX8yc.jpg",780,439,""],"zm23b2003":["حلقه‌های قدرت · فصل 1 قسمت 3","https://image.tmdb.org/t/p/original/7Ze8tfZ9qMfA6Owu8V6qyzwQMM9.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/3/images/backdrops","نمای اثر","TMDB",[],"TMDB · 7Ze8tfZ9qMfA6Owu8V6qyzwQMM9.jpg",780,439,""],"zm24b2003":["حلقه‌های قدرت · فصل 1 قسمت 4","https://image.tmdb.org/t/p/original/zDIUHKLBq1bmBbXOmyuJi8qYm7Z.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/4/images/backdrops","نمای اثر","TMDB",[],"TMDB · zDIUHKLBq1bmBbXOmyuJi8qYm7Z.jpg",780,439,""],"zm26b2003":["حلقه‌های قدرت · فصل 1 قسمت 6","https://image.tmdb.org/t/p/original/5I0NLvfRF22vpAw2Pt5cd4WGcYU.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/6/images/backdrops","نمای اثر","TMDB",[],"TMDB · 5I0NLvfRF22vpAw2Pt5cd4WGcYU.jpg",780,439,""],"zm27b2003":["حلقه‌های قدرت · فصل 1 قسمت 7","https://image.tmdb.org/t/p/original/hHwSH3TxWSAayRJOYOe1yexCysZ.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/7/images/backdrops","نمای اثر","TMDB",[],"TMDB · hHwSH3TxWSAayRJOYOe1yexCysZ.jpg",780,439,""],"zm28b2003":["حلقه‌های قدرت · فصل 1 قسمت 8","https://image.tmdb.org/t/p/original/w9wgpu61S29fmVvxKTvsCpk15Xu.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/8/images/backdrops","نمای اثر","TMDB",[],"TMDB · w9wgpu61S29fmVvxKTvsCpk15Xu.jpg",780,439,""],"zm33b2003":["حلقه‌های قدرت · فصل 2 قسمت 3","https://image.tmdb.org/t/p/original/my66Q8yp1KfI6fy71mO7ecBM3VY.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/2/episode/3/images/backdrops","نمای اثر","TMDB",[],"TMDB · my66Q8yp1KfI6fy71mO7ecBM3VY.jpg",780,439,""],"zm34b2003":["حلقه‌های قدرت · فصل 2 قسمت 4","https://image.tmdb.org/t/p/original/fPGl3FkmGom0XBXqQJTHK9Rb0WS.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/2/episode/4/images/backdrops","نمای اثر","TMDB",[],"TMDB · fPGl3FkmGom0XBXqQJTHK9Rb0WS.jpg",780,439,""],"zm36b2003":["حلقه‌های قدرت · فصل 2 قسمت 6","https://image.tmdb.org/t/p/original/fkFWEP4RvXgrye4GklZ7Gg199Vm.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/2/episode/6/images/backdrops","نمای اثر","TMDB",[],"TMDB · fkFWEP4RvXgrye4GklZ7Gg199Vm.jpg",780,439,""],"zm37b2003":["حلقه‌های قدرت · فصل 2 قسمت 7","https://image.tmdb.org/t/p/original/2OmKQwSTes2CvqiEeegf9IbmFyW.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/2/episode/7/images/backdrops","نمای اثر","TMDB",[],"TMDB · 2OmKQwSTes2CvqiEeegf9IbmFyW.jpg",780,439,""],"zm38b2003":["حلقه‌های قدرت · فصل 2 قسمت 8","https://image.tmdb.org/t/p/original/rUE3Tjv69J7ICAxHec8pbCS0Omi.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/2/episode/8/images/backdrops","نمای اثر","TMDB",[],"TMDB · rUE3Tjv69J7ICAxHec8pbCS0Omi.jpg",780,439,""],"zm22b2004":["حلقه‌های قدرت · فصل 1 قسمت 2","https://image.tmdb.org/t/p/original/xzlh07bVa6ymiuc9jb7ZgxMJ9F3.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/2/images/backdrops","نمای اثر","TMDB",[],"TMDB · xzlh07bVa6ymiuc9jb7ZgxMJ9F3.jpg",780,439,""],"zm23b2004":["حلقه‌های قدرت · فصل 1 قسمت 3","https://image.tmdb.org/t/p/original/ibq82qtKUCUJPfZpNY39rHxpxaw.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/3/images/backdrops","نمای اثر","TMDB",[],"TMDB · ibq82qtKUCUJPfZpNY39rHxpxaw.jpg",780,439,""],"zm24b2004":["حلقه‌های قدرت · فصل 1 قسمت 4","https://image.tmdb.org/t/p/original/66uPefPSj33QY9MLcffH5luCnMw.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/4/images/backdrops","نمای اثر","TMDB",[],"TMDB · 66uPefPSj33QY9MLcffH5luCnMw.jpg",780,439,""],"zm25b2004":["حلقه‌های قدرت · فصل 1 قسمت 5","https://image.tmdb.org/t/p/original/9TRLdS5FuazCaX7c851LXsKx4W7.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/5/images/backdrops","نمای اثر","TMDB",[],"TMDB · 9TRLdS5FuazCaX7c851LXsKx4W7.jpg",780,439,""],"zm26b2004":["حلقه‌های قدرت · فصل 1 قسمت 6","https://image.tmdb.org/t/p/original/bOuBajqjFUZ8UJU8c9xt7j5G4A5.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/6/images/backdrops","نمای اثر","TMDB",[],"TMDB · bOuBajqjFUZ8UJU8c9xt7j5G4A5.jpg",780,439,""],"zm27b2004":["حلقه‌های قدرت · فصل 1 قسمت 7","https://image.tmdb.org/t/p/original/4jr8cj4Gq0HLXYGdd3ZC9SD57mn.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/7/images/backdrops","نمای اثر","TMDB",[],"TMDB · 4jr8cj4Gq0HLXYGdd3ZC9SD57mn.jpg",780,439,""],"zm28b2004":["حلقه‌های قدرت · فصل 1 قسمت 8","https://image.tmdb.org/t/p/original/mEclU3lhYptJNZmTDMnkWWIcQZ.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/8/images/backdrops","نمای اثر","TMDB",[],"TMDB · mEclU3lhYptJNZmTDMnkWWIcQZ.jpg",780,439,""],"zm34b2004":["حلقه‌های قدرت · فصل 2 قسمت 4","https://image.tmdb.org/t/p/original/pDWGjazfFKrA0d5pEN8dNDdgyvm.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/2/episode/4/images/backdrops","نمای اثر","TMDB",[],"TMDB · pDWGjazfFKrA0d5pEN8dNDdgyvm.jpg",780,439,""],"zm36b2004":["حلقه‌های قدرت · فصل 2 قسمت 6","https://image.tmdb.org/t/p/original/soZpdxCctVXHQq3bUfBzgSZd0r9.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/2/episode/6/images/backdrops","نمای اثر","TMDB",[],"TMDB · soZpdxCctVXHQq3bUfBzgSZd0r9.jpg",780,439,""],"zm37b2004":["حلقه‌های قدرت · فصل 2 قسمت 7","https://image.tmdb.org/t/p/original/imIhMhFLOBrIjvAl04fnwL70VKr.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/2/episode/7/images/backdrops","نمای اثر","TMDB",[],"TMDB · imIhMhFLOBrIjvAl04fnwL70VKr.jpg",780,439,""],"zm23b2005":["حلقه‌های قدرت · فصل 1 قسمت 3","https://image.tmdb.org/t/p/original/7O7Pts2ml2n8iQ0FsxF87dd0q0b.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/3/images/backdrops","نمای اثر","TMDB",[],"TMDB · 7O7Pts2ml2n8iQ0FsxF87dd0q0b.jpg",780,439,""],"zm24b2005":["حلقه‌های قدرت · فصل 1 قسمت 4","https://image.tmdb.org/t/p/original/ng2zVIknBA23NWWFHIkTnC9rYdW.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/4/images/backdrops","نمای اثر","TMDB",[],"TMDB · ng2zVIknBA23NWWFHIkTnC9rYdW.jpg",780,439,""],"zm25b2005":["حلقه‌های قدرت · فصل 1 قسمت 5","https://image.tmdb.org/t/p/original/w1QoTB210x821hsU1fJ9a2duak5.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/5/images/backdrops","نمای اثر","TMDB",[],"TMDB · w1QoTB210x821hsU1fJ9a2duak5.jpg",780,439,""],"zm26b2005":["حلقه‌های قدرت · فصل 1 قسمت 6","https://image.tmdb.org/t/p/original/1YaN4hytw7bjzhQKOUnFtIy8ehL.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/6/images/backdrops","نمای اثر","TMDB",[],"TMDB · 1YaN4hytw7bjzhQKOUnFtIy8ehL.jpg",780,439,""],"zm28b2005":["حلقه‌های قدرت · فصل 1 قسمت 8","https://image.tmdb.org/t/p/original/i8iuxwMszfu3w5KFupMRPTWAo2H.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/8/images/backdrops","نمای اثر","TMDB",[],"TMDB · i8iuxwMszfu3w5KFupMRPTWAo2H.jpg",780,439,""],"zm34b2005":["حلقه‌های قدرت · فصل 2 قسمت 4","https://image.tmdb.org/t/p/original/yxlBDKOKHRe7ipBaeVFerGrWFLO.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/2/episode/4/images/backdrops","نمای اثر","TMDB",[],"TMDB · yxlBDKOKHRe7ipBaeVFerGrWFLO.jpg",780,439,""],"zm36b2005":["حلقه‌های قدرت · فصل 2 قسمت 6","https://image.tmdb.org/t/p/original/nUqyC5B5i1sQGP1luHJH3lzYOTe.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/2/episode/6/images/backdrops","نمای اثر","TMDB",[],"TMDB · nUqyC5B5i1sQGP1luHJH3lzYOTe.jpg",780,439,""],"zm37b2005":["حلقه‌های قدرت · فصل 2 قسمت 7","https://image.tmdb.org/t/p/original/jbeOiS6Mk8g0q5jVTine7teOwch.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/2/episode/7/images/backdrops","نمای اثر","TMDB",[],"TMDB · jbeOiS6Mk8g0q5jVTine7teOwch.jpg",780,439,""],"zm23b2006":["حلقه‌های قدرت · فصل 1 قسمت 3","https://image.tmdb.org/t/p/original/5SwsSShidaIrOCyVraK5NAruuQm.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/3/images/backdrops","نمای اثر","TMDB",[],"TMDB · 5SwsSShidaIrOCyVraK5NAruuQm.jpg",780,439,""],"zm24b2006":["حلقه‌های قدرت · فصل 1 قسمت 4","https://image.tmdb.org/t/p/original/kbADHStH7XzYPLrhol5p3YkyenO.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/4/images/backdrops","نمای اثر","TMDB",[],"TMDB · kbADHStH7XzYPLrhol5p3YkyenO.jpg",780,439,""],"zm25b2006":["حلقه‌های قدرت · فصل 1 قسمت 5","https://image.tmdb.org/t/p/original/dILjqm4VQEvfKnxKACkucRwEhAF.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/5/images/backdrops","نمای اثر","TMDB",[],"TMDB · dILjqm4VQEvfKnxKACkucRwEhAF.jpg",780,439,""],"zm26b2006":["حلقه‌های قدرت · فصل 1 قسمت 6","https://image.tmdb.org/t/p/original/yFHtGvBxPGluMqxQFu5ZbpK2RSr.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/6/images/backdrops","نمای اثر","TMDB",[],"TMDB · yFHtGvBxPGluMqxQFu5ZbpK2RSr.jpg",780,439,""],"zm27b2006":["حلقه‌های قدرت · فصل 1 قسمت 7","https://image.tmdb.org/t/p/original/eIyNYZckSMWQHj10Q7YZUbPXJkc.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/7/images/backdrops","نمای اثر","TMDB",[],"TMDB · eIyNYZckSMWQHj10Q7YZUbPXJkc.jpg",780,439,""],"zm28b2006":["حلقه‌های قدرت · فصل 1 قسمت 8","https://image.tmdb.org/t/p/original/wq1iGheBiAEZQMNHhocf25TQf5a.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/8/images/backdrops","نمای اثر","TMDB",[],"TMDB · wq1iGheBiAEZQMNHhocf25TQf5a.jpg",780,439,""],"zm34b2006":["حلقه‌های قدرت · فصل 2 قسمت 4","https://image.tmdb.org/t/p/original/jt4zaMvEjW7d3HTjDpB6Y58lsdk.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/2/episode/4/images/backdrops","نمای اثر","TMDB",[],"TMDB · jt4zaMvEjW7d3HTjDpB6Y58lsdk.jpg",780,439,""],"zm36b2006":["حلقه‌های قدرت · فصل 2 قسمت 6","https://image.tmdb.org/t/p/original/6APCUgWFC2zT5qcC0qBOEZcSymK.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/2/episode/6/images/backdrops","نمای اثر","TMDB",[],"TMDB · 6APCUgWFC2zT5qcC0qBOEZcSymK.jpg",780,439,""],"zm37b2006":["حلقه‌های قدرت · فصل 2 قسمت 7","https://image.tmdb.org/t/p/original/cAdx7cQkedd25L8zt07Uul081eY.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/2/episode/7/images/backdrops","نمای اثر","TMDB",[],"TMDB · cAdx7cQkedd25L8zt07Uul081eY.jpg",780,439,""],"zm23b2007":["حلقه‌های قدرت · فصل 1 قسمت 3","https://image.tmdb.org/t/p/original/7GiEtBfgwfme8vXFq2DmGJMQNgb.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/3/images/backdrops","نمای اثر","TMDB",[],"TMDB · 7GiEtBfgwfme8vXFq2DmGJMQNgb.jpg",780,439,""],"zm24b2007":["حلقه‌های قدرت · فصل 1 قسمت 4","https://image.tmdb.org/t/p/original/8M9cVzzTo30lfiydFQdvt4DSTBe.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/4/images/backdrops","نمای اثر","TMDB",[],"TMDB · 8M9cVzzTo30lfiydFQdvt4DSTBe.jpg",780,439,""],"zm25b2007":["حلقه‌های قدرت · فصل 1 قسمت 5","https://image.tmdb.org/t/p/original/l1SpZEWLknuJCNnyXp0U12TNn0F.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/5/images/backdrops","نمای اثر","TMDB",[],"TMDB · l1SpZEWLknuJCNnyXp0U12TNn0F.jpg",780,439,""],"zm26b2007":["حلقه‌های قدرت · فصل 1 قسمت 6","https://image.tmdb.org/t/p/original/2HN57cGNNEu2KF2439qyTgNMSxu.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/6/images/backdrops","نمای اثر","TMDB",[],"TMDB · 2HN57cGNNEu2KF2439qyTgNMSxu.jpg",780,439,""],"zm27b2007":["حلقه‌های قدرت · فصل 1 قسمت 7","https://image.tmdb.org/t/p/original/3Xe8YWjZi4Rrg3JScKhvwquMp74.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/7/images/backdrops","نمای اثر","TMDB",[],"TMDB · 3Xe8YWjZi4Rrg3JScKhvwquMp74.jpg",780,439,""],"zm28b2007":["حلقه‌های قدرت · فصل 1 قسمت 8","https://image.tmdb.org/t/p/original/ra1eVWVe4viJzveqOl58vrgpoUw.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/8/images/backdrops","نمای اثر","TMDB",[],"TMDB · ra1eVWVe4viJzveqOl58vrgpoUw.jpg",780,439,""],"zm34b2007":["حلقه‌های قدرت · فصل 2 قسمت 4","https://image.tmdb.org/t/p/original/ynYNuLmzvq9DDGqO5bZCacYTKQu.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/2/episode/4/images/backdrops","نمای اثر","TMDB",[],"TMDB · ynYNuLmzvq9DDGqO5bZCacYTKQu.jpg",780,439,""],"zm37b2007":["حلقه‌های قدرت · فصل 2 قسمت 7","https://image.tmdb.org/t/p/original/ArQ2mvV6BHP6AT2c1j9lRlpBVBu.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/2/episode/7/images/backdrops","نمای اثر","TMDB",[],"TMDB · ArQ2mvV6BHP6AT2c1j9lRlpBVBu.jpg",780,439,""],"zm24b2008":["حلقه‌های قدرت · فصل 1 قسمت 4","https://image.tmdb.org/t/p/original/fv4lUPiDbywe5rJ8VSPnDaf5EgO.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/4/images/backdrops","نمای اثر","TMDB",[],"TMDB · fv4lUPiDbywe5rJ8VSPnDaf5EgO.jpg",780,439,""],"zm25b2008":["حلقه‌های قدرت · فصل 1 قسمت 5","https://image.tmdb.org/t/p/original/k8PfHwBMCh6l9dLVAZgoaZnmifM.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/5/images/backdrops","نمای اثر","TMDB",[],"TMDB · k8PfHwBMCh6l9dLVAZgoaZnmifM.jpg",780,439,""],"zm26b2008":["حلقه‌های قدرت · فصل 1 قسمت 6","https://image.tmdb.org/t/p/original/s4j0c3ifTl6mYFzoVsssng64RNT.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/6/images/backdrops","نمای اثر","TMDB",[],"TMDB · s4j0c3ifTl6mYFzoVsssng64RNT.jpg",780,439,""],"zm27b2008":["حلقه‌های قدرت · فصل 1 قسمت 7","https://image.tmdb.org/t/p/original/3i4bBfl9cZDIaMf2JUH25tqM8Wl.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/7/images/backdrops","نمای اثر","TMDB",[],"TMDB · 3i4bBfl9cZDIaMf2JUH25tqM8Wl.jpg",780,439,""],"zm28b2008":["حلقه‌های قدرت · فصل 1 قسمت 8","https://image.tmdb.org/t/p/original/ySriUTvnrfHp5lWi4lcwGV3wWE2.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/8/images/backdrops","نمای اثر","TMDB",[],"TMDB · ySriUTvnrfHp5lWi4lcwGV3wWE2.jpg",780,439,""],"zm37b2008":["حلقه‌های قدرت · فصل 2 قسمت 7","https://image.tmdb.org/t/p/original/4Y8SdO5EAMoETloW4IQXEryTo7Y.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/2/episode/7/images/backdrops","نمای اثر","TMDB",[],"TMDB · 4Y8SdO5EAMoETloW4IQXEryTo7Y.jpg",780,439,""],"zm24b2009":["حلقه‌های قدرت · فصل 1 قسمت 4","https://image.tmdb.org/t/p/original/m7Pep33EanMFtb9g5fLyRBcDOsm.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/4/images/backdrops","نمای اثر","TMDB",[],"TMDB · m7Pep33EanMFtb9g5fLyRBcDOsm.jpg",780,439,""],"zm25b2009":["حلقه‌های قدرت · فصل 1 قسمت 5","https://image.tmdb.org/t/p/original/lawOgPSKD0vTF9AmNFC27u1zFtk.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/5/images/backdrops","نمای اثر","TMDB",[],"TMDB · lawOgPSKD0vTF9AmNFC27u1zFtk.jpg",780,439,""],"zm27b2009":["حلقه‌های قدرت · فصل 1 قسمت 7","https://image.tmdb.org/t/p/original/A3j8pP55XYzPYecViKGbgldaPsw.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/7/images/backdrops","نمای اثر","TMDB",[],"TMDB · A3j8pP55XYzPYecViKGbgldaPsw.jpg",780,439,""],"zm28b2009":["حلقه‌های قدرت · فصل 1 قسمت 8","https://image.tmdb.org/t/p/original/2rqiy895lDmP5bGPpzn1KCbDmQg.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/8/images/backdrops","نمای اثر","TMDB",[],"TMDB · 2rqiy895lDmP5bGPpzn1KCbDmQg.jpg",780,439,""],"zm24b2010":["حلقه‌های قدرت · فصل 1 قسمت 4","https://image.tmdb.org/t/p/original/qrzNqQSfhxLJgz6cZbsTCTBdCBU.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/4/images/backdrops","نمای اثر","TMDB",[],"TMDB · qrzNqQSfhxLJgz6cZbsTCTBdCBU.jpg",780,439,""],"zm27b2010":["حلقه‌های قدرت · فصل 1 قسمت 7","https://image.tmdb.org/t/p/original/tHM7SblpCOf0Z65mGG83Dnc7wE6.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/7/images/backdrops","نمای اثر","TMDB",[],"TMDB · tHM7SblpCOf0Z65mGG83Dnc7wE6.jpg",780,439,""],"zm28b2010":["حلقه‌های قدرت · فصل 1 قسمت 8","https://image.tmdb.org/t/p/original/wRBzdTqo1iOCB9OnhY3vM7b18tG.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/8/images/backdrops","نمای اثر","TMDB",[],"TMDB · wRBzdTqo1iOCB9OnhY3vM7b18tG.jpg",780,439,""],"zm24b2011":["حلقه‌های قدرت · فصل 1 قسمت 4","https://image.tmdb.org/t/p/original/u20Lxq5XdP9MNokDPGeFBo0f2AP.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/4/images/backdrops","نمای اثر","TMDB",[],"TMDB · u20Lxq5XdP9MNokDPGeFBo0f2AP.jpg",780,439,""],"zm27b2011":["حلقه‌های قدرت · فصل 1 قسمت 7","https://image.tmdb.org/t/p/original/6PFEfHs7HDC0XJ6ZBDEPQ2qFeJB.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/7/images/backdrops","نمای اثر","TMDB",[],"TMDB · 6PFEfHs7HDC0XJ6ZBDEPQ2qFeJB.jpg",780,439,""],"zm28b2011":["حلقه‌های قدرت · فصل 1 قسمت 8","https://image.tmdb.org/t/p/original/cVAzunQj7dvz5oFUW5gaCqMaG44.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/8/images/backdrops","نمای اثر","TMDB",[],"TMDB · cVAzunQj7dvz5oFUW5gaCqMaG44.jpg",780,439,""],"zm24b2012":["حلقه‌های قدرت · فصل 1 قسمت 4","https://image.tmdb.org/t/p/original/gzuNp6tZEolIZarprIuNp0d8qvN.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/4/images/backdrops","نمای اثر","TMDB",[],"TMDB · gzuNp6tZEolIZarprIuNp0d8qvN.jpg",780,439,""],"zm27b2012":["حلقه‌های قدرت · فصل 1 قسمت 7","https://image.tmdb.org/t/p/original/bJQmcrdOegFRjYs6VaIVAPtwBcL.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/7/images/backdrops","نمای اثر","TMDB",[],"TMDB · bJQmcrdOegFRjYs6VaIVAPtwBcL.jpg",780,439,""],"zm27b2013":["حلقه‌های قدرت · فصل 1 قسمت 7","https://image.tmdb.org/t/p/original/sqlUqvvzei0Ea54COlGp5p5Wqkj.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/7/images/backdrops","نمای اثر","TMDB",[],"TMDB · sqlUqvvzei0Ea54COlGp5p5Wqkj.jpg",780,439,""],"zm27b2014":["حلقه‌های قدرت · فصل 1 قسمت 7","https://image.tmdb.org/t/p/original/7hMmardrhQqPEYgn0PAI8R4deon.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/7/images/backdrops","نمای اثر","TMDB",[],"TMDB · 7hMmardrhQqPEYgn0PAI8R4deon.jpg",780,439,""],"zm27b2015":["حلقه‌های قدرت · فصل 1 قسمت 7","https://image.tmdb.org/t/p/original/3VuEwK6XH26pHuR8VwCTHtbzbrJ.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/7/images/backdrops","نمای اثر","TMDB",[],"TMDB · 3VuEwK6XH26pHuR8VwCTHtbzbrJ.jpg",780,439,""],"zm27b2016":["حلقه‌های قدرت · فصل 1 قسمت 7","https://image.tmdb.org/t/p/original/71TVtV2BHVSP7yK0b9ZDQwJ1Q7v.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/7/images/backdrops","نمای اثر","TMDB",[],"TMDB · 71TVtV2BHVSP7yK0b9ZDQwJ1Q7v.jpg",780,439,""],"zm27b2017":["حلقه‌های قدرت · فصل 1 قسمت 7","https://image.tmdb.org/t/p/original/q7c6aM5CXlneYxPdksGj0cfvXZh.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/7/images/backdrops","نمای اثر","TMDB",[],"TMDB · q7c6aM5CXlneYxPdksGj0cfvXZh.jpg",780,439,""],"zm27b2018":["حلقه‌های قدرت · فصل 1 قسمت 7","https://image.tmdb.org/t/p/original/vWscvEkMz6xKVj3xTpwN9iIkBfx.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/7/images/backdrops","نمای اثر","TMDB",[],"TMDB · vWscvEkMz6xKVj3xTpwN9iIkBfx.jpg",780,439,""],"zm27b2019":["حلقه‌های قدرت · فصل 1 قسمت 7","https://image.tmdb.org/t/p/original/aiNa97udYY62OiSh1OweB1iAavi.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/7/images/backdrops","نمای اثر","TMDB",[],"TMDB · aiNa97udYY62OiSh1OweB1iAavi.jpg",780,439,""],"zm27b2020":["حلقه‌های قدرت · فصل 1 قسمت 7","https://image.tmdb.org/t/p/original/59IQPYtXEiQ1SkIpbsOCunVGIzv.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/7/images/backdrops","نمای اثر","TMDB",[],"TMDB · 59IQPYtXEiQ1SkIpbsOCunVGIzv.jpg",780,439,""],"zm27b2021":["حلقه‌های قدرت · فصل 1 قسمت 7","https://image.tmdb.org/t/p/original/v0B5ZOJeko9F4DFTR04eHlXrA4t.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/7/images/backdrops","نمای اثر","TMDB",[],"TMDB · v0B5ZOJeko9F4DFTR04eHlXrA4t.jpg",780,439,""],"zm27b2022":["حلقه‌های قدرت · فصل 1 قسمت 7","https://image.tmdb.org/t/p/original/1UvtRp4DCaXKQJAocBOPFU4YP7J.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/7/images/backdrops","نمای اثر","TMDB",[],"TMDB · 1UvtRp4DCaXKQJAocBOPFU4YP7J.jpg",780,439,""],"zm27b2023":["حلقه‌های قدرت · فصل 1 قسمت 7","https://image.tmdb.org/t/p/original/fsmGKdL2IyYr7GY5WkVXWwWGnO5.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/7/images/backdrops","نمای اثر","TMDB",[],"TMDB · fsmGKdL2IyYr7GY5WkVXWwWGnO5.jpg",780,439,""],"zm27b2024":["حلقه‌های قدرت · فصل 1 قسمت 7","https://image.tmdb.org/t/p/original/7FxxR3QBGYz0e43pHEWgrE9z5sG.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/season/1/episode/7/images/backdrops","نمای اثر","TMDB",[],"TMDB · 7FxxR3QBGYz0e43pHEWgrE9z5sG.jpg",780,439,""],"zm3b3001":["سفری غیرمنتظره","https://image.tmdb.org/t/p/original/xyXmtuvsoM5J3yNad0nvcetpBdY.jpg","https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · xyXmtuvsoM5J3yNad0nvcetpBdY.jpg",780,439,""],"zm6b3001":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/i1phX1JpaqSnHBBGta6LBFYVCZq.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · i1phX1JpaqSnHBBGta6LBFYVCZq.jpg",780,439,""],"zm1b3002":["دو برج","https://image.tmdb.org/t/p/original/zcc0My3G4SYR72VuEYHNcUWkkW0.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · zcc0My3G4SYR72VuEYHNcUWkkW0.jpg",780,439,""],"zm0b3004":["یاران حلقه","https://image.tmdb.org/t/p/original/a0lfia8tk8ifkrve0Tn8wkISUvs.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · a0lfia8tk8ifkrve0Tn8wkISUvs.jpg",780,439,""],"zm5b3004":["نبرد پنج سپاه","https://image.tmdb.org/t/p/original/bVmSXNgH1gpHYTDyF9Q826YwJT5.jpg","https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · bVmSXNgH1gpHYTDyF9Q826YwJT5.jpg",780,439,""],"zm0b3005":["یاران حلقه","https://image.tmdb.org/t/p/original/x2RS3uTcsJJ9IfjNPcgDmukoEcQ.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · x2RS3uTcsJJ9IfjNPcgDmukoEcQ.jpg",780,439,""],"zm6b3005":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/uVukvj5r9jEMva78IfaGWMNwGe.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · uVukvj5r9jEMva78IfaGWMNwGe.jpg",780,439,""],"zm4b3006":["برهوت اسماگ","https://image.tmdb.org/t/p/original/q0M3AiVLVuaq2KRKSLDgMLKchvR.jpg","https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · q0M3AiVLVuaq2KRKSLDgMLKchvR.jpg",780,439,""],"zm1b3007":["دو برج","https://image.tmdb.org/t/p/original/isGnd3f88EcznY2VdbMXExrbzvS.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · isGnd3f88EcznY2VdbMXExrbzvS.jpg",780,439,""],"zm5b3007":["نبرد پنج سپاه","https://image.tmdb.org/t/p/original/5BbsZOad90TGOSwPOsjuWsX0gTO.jpg","https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · 5BbsZOad90TGOSwPOsjuWsX0gTO.jpg",780,439,""],"zm6b3007":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/ukewRnKD05Si7DkED2tSKBTXeEd.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · ukewRnKD05Si7DkED2tSKBTXeEd.jpg",780,439,""],"zm0b3008":["یاران حلقه","https://image.tmdb.org/t/p/original/tqj7NKj11keFuLzPsBDMUq2dOUO.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · tqj7NKj11keFuLzPsBDMUq2dOUO.jpg",780,439,""],"zm1b3008":["دو برج","https://image.tmdb.org/t/p/original/jJDE4W4eyMjllV7wLZuWOqDYjh6.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · jJDE4W4eyMjllV7wLZuWOqDYjh6.jpg",780,439,""],"zm2b3008":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/a7p3RuCocDAwurgu2bJbAEhJagf.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · a7p3RuCocDAwurgu2bJbAEhJagf.jpg",780,439,""],"zm5b3008":["نبرد پنج سپاه","https://image.tmdb.org/t/p/original/m3MGNehBdcM3Ml1PNxX3nRk5j2n.jpg","https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · m3MGNehBdcM3Ml1PNxX3nRk5j2n.jpg",780,439,""],"zm1b3009":["دو برج","https://image.tmdb.org/t/p/original/sUIrCgP8a1PQuCUDcAoCKSxBgnV.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · sUIrCgP8a1PQuCUDcAoCKSxBgnV.jpg",780,439,""],"zm3b3010":["سفری غیرمنتظره","https://image.tmdb.org/t/p/original/pLlsoDUvotd8iUGNHEELXwmrcj8.jpg","https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · pLlsoDUvotd8iUGNHEELXwmrcj8.jpg",780,439,""],"zm1b3011":["دو برج","https://image.tmdb.org/t/p/original/iuUQEADTIxf10Y0hBGRd1jLmmu4.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · iuUQEADTIxf10Y0hBGRd1jLmmu4.jpg",780,439,""],"zm2b3011":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/39qSE0gIgbYHIhIgWgWytfFicXb.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · 39qSE0gIgbYHIhIgWgWytfFicXb.jpg",780,439,""],"zm3b3011":["سفری غیرمنتظره","https://image.tmdb.org/t/p/original/AnI2OnXAu510OUCp3fW9AX1F9cM.jpg","https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · AnI2OnXAu510OUCp3fW9AX1F9cM.jpg",780,439,""],"zm0b3012":["یاران حلقه","https://image.tmdb.org/t/p/original/3VlO9ITWgk4myXEXj9rixcOdc9Q.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · 3VlO9ITWgk4myXEXj9rixcOdc9Q.jpg",780,439,""],"zm6b3012":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/ivLc2qdEXFGuJS40Fcatsq1OHfv.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · ivLc2qdEXFGuJS40Fcatsq1OHfv.jpg",780,439,""],"zm0b3013":["یاران حلقه","https://image.tmdb.org/t/p/original/5oHbuqjuZfqv9sulSn1wBQnR5xe.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · 5oHbuqjuZfqv9sulSn1wBQnR5xe.jpg",780,439,""],"zm5b3013":["نبرد پنج سپاه","https://image.tmdb.org/t/p/original/n1274R1ECyXtR0pi7XqVgsgUo22.jpg","https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · n1274R1ECyXtR0pi7XqVgsgUo22.jpg",780,439,""],"zm6b3013":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/vD2HIJyB4gXXTdBm09jtM0DmJQr.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · vD2HIJyB4gXXTdBm09jtM0DmJQr.jpg",780,439,""],"zm0b3014":["یاران حلقه","https://image.tmdb.org/t/p/original/s1VgSs70vAB0Ri4hjHBgveyBHSG.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · s1VgSs70vAB0Ri4hjHBgveyBHSG.jpg",780,439,""],"zm4b3014":["برهوت اسماگ","https://image.tmdb.org/t/p/original/u6NGUtHBcfRKfIN8mCIPC7pLTDA.jpg","https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · u6NGUtHBcfRKfIN8mCIPC7pLTDA.jpg",780,439,""],"zm1b3015":["دو برج","https://image.tmdb.org/t/p/original/3c1AZHFil1M3HbGepQIc9qco3EZ.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · 3c1AZHFil1M3HbGepQIc9qco3EZ.jpg",780,439,""],"zm3b3015":["سفری غیرمنتظره","https://image.tmdb.org/t/p/original/sx4xIhL8oBBamRRlh3Qp6eWZTZ7.jpg","https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · sx4xIhL8oBBamRRlh3Qp6eWZTZ7.jpg",780,439,""],"zm3b3016":["سفری غیرمنتظره","https://image.tmdb.org/t/p/original/mBvB89zttrMaZoGyTupcRCKQCAh.jpg","https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · mBvB89zttrMaZoGyTupcRCKQCAh.jpg",780,439,""],"zm0b3018":["یاران حلقه","https://image.tmdb.org/t/p/original/8VMyk8qcOhEwAzAtIjx0WoQmBZg.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · 8VMyk8qcOhEwAzAtIjx0WoQmBZg.jpg",780,439,""],"zm5b3019":["نبرد پنج سپاه","https://image.tmdb.org/t/p/original/8fRq5FAQNpjLelXBAcy03xHfAV3.jpg","https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · 8fRq5FAQNpjLelXBAcy03xHfAV3.jpg",780,439,""],"zm6b3020":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/iLeQZrMMeLMWSPEk9L7i5kIDqr7.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · iLeQZrMMeLMWSPEk9L7i5kIDqr7.jpg",780,439,""],"zm4b3021":["برهوت اسماگ","https://image.tmdb.org/t/p/original/cY6WVwyJkUCpL9phJTV3ep0Z9HI.jpg","https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · cY6WVwyJkUCpL9phJTV3ep0Z9HI.jpg",780,439,""],"zm6b3021":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/bCKFLQSi1rYv7ljhnwa3MmHSXIr.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · bCKFLQSi1rYv7ljhnwa3MmHSXIr.jpg",780,439,""],"zm3b3022":["سفری غیرمنتظره","https://image.tmdb.org/t/p/original/jrF8OZIM4Tf6k28cieu0lCSRxqN.jpg","https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · jrF8OZIM4Tf6k28cieu0lCSRxqN.jpg",780,439,""],"zm3b3024":["سفری غیرمنتظره","https://image.tmdb.org/t/p/original/qLAkbBmKcgLD8Q2q86ZFHE512s.jpg","https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · qLAkbBmKcgLD8Q2q86ZFHE512s.jpg",780,439,""],"zm4b3024":["برهوت اسماگ","https://image.tmdb.org/t/p/original/ew4kUd3t46C4fupS6g6TEHvzZR5.jpg","https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · ew4kUd3t46C4fupS6g6TEHvzZR5.jpg",780,439,""],"zm0b3026":["یاران حلقه","https://image.tmdb.org/t/p/original/29t27rSQel2Ao8I7OwUkUF66RVB.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · 29t27rSQel2Ao8I7OwUkUF66RVB.jpg",780,439,""],"zm6b3026":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/8ey2ZCIuKjOUcQP0qHk6NbeHGP8.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · 8ey2ZCIuKjOUcQP0qHk6NbeHGP8.jpg",780,439,""],"zm5b3027":["نبرد پنج سپاه","https://image.tmdb.org/t/p/original/4eJZUJIUoj0IFjhFkrS8riCFUdQ.jpg","https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · 4eJZUJIUoj0IFjhFkrS8riCFUdQ.jpg",780,439,""],"zm6b3027":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/ubZiKaEBWKEW8bjJjY8VsqYafc1.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · ubZiKaEBWKEW8bjJjY8VsqYafc1.jpg",780,439,""],"zm3b3028":["سفری غیرمنتظره","https://image.tmdb.org/t/p/original/6emeVphjLLlW8S7WFv6jA5UFzdL.jpg","https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · 6emeVphjLLlW8S7WFv6jA5UFzdL.jpg",780,439,""],"zm4b3028":["برهوت اسماگ","https://image.tmdb.org/t/p/original/8UWD1JkCIQOS8UQoJYzQW74ypnd.jpg","https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · 8UWD1JkCIQOS8UQoJYzQW74ypnd.jpg",780,439,""],"zm0b3029":["یاران حلقه","https://image.tmdb.org/t/p/original/d3wOfpqtt8RYZWEVcDgvCesrvCO.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · d3wOfpqtt8RYZWEVcDgvCesrvCO.jpg",780,439,""],"zm5b3029":["نبرد پنج سپاه","https://image.tmdb.org/t/p/original/atXkRX6EF41gYb9UL1sKd80QbEC.jpg","https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · atXkRX6EF41gYb9UL1sKd80QbEC.jpg",780,439,""],"zm6b3030":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/f7QmlO91cmfZKztMopSOdEtxsNL.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · f7QmlO91cmfZKztMopSOdEtxsNL.jpg",780,439,""],"zm5b3031":["نبرد پنج سپاه","https://image.tmdb.org/t/p/original/8dQwSeuwnvoeoLIoSZzPig5CbX2.jpg","https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · 8dQwSeuwnvoeoLIoSZzPig5CbX2.jpg",780,439,""],"zm3b3032":["سفری غیرمنتظره","https://image.tmdb.org/t/p/original/fl8Ycu8X3kHRS9Mxoa35EY5ZMcX.jpg","https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · fl8Ycu8X3kHRS9Mxoa35EY5ZMcX.jpg",780,439,""],"zm4b3032":["برهوت اسماگ","https://image.tmdb.org/t/p/original/hAghGdY620dT29J3EHDsohUc53R.jpg","https://www.themoviedb.org/movie/57158-the-hobbit-the-desolation-of-smaug/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · hAghGdY620dT29J3EHDsohUc53R.jpg",780,439,""],"zm5b3032":["نبرد پنج سپاه","https://image.tmdb.org/t/p/original/hmfaZxb5dvz7BRSCvHnIeNn3iNN.jpg","https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · hmfaZxb5dvz7BRSCvHnIeNn3iNN.jpg",780,439,""],"zm6b3032":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/uteb02vvYRNhyLS7ZbCdvI7srUP.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · uteb02vvYRNhyLS7ZbCdvI7srUP.jpg",780,439,""],"zm0b3034":["یاران حلقه","https://image.tmdb.org/t/p/original/cTInYe33iCkHqTSvyvEWGrDLzaY.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · cTInYe33iCkHqTSvyvEWGrDLzaY.jpg",780,439,""],"zm3b3034":["سفری غیرمنتظره","https://image.tmdb.org/t/p/original/3ugB353fhgjSJeOC5pU322QQBw0.jpg","https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · 3ugB353fhgjSJeOC5pU322QQBw0.jpg",780,439,""],"zm1b3035":["دو برج","https://image.tmdb.org/t/p/original/mGpKF9OyyLuP3tPorNJOspYTbU5.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · mGpKF9OyyLuP3tPorNJOspYTbU5.jpg",780,439,""],"zm3b3035":["سفری غیرمنتظره","https://image.tmdb.org/t/p/original/aUtpXRCbX0yz2erJSKOxft3iu9Y.jpg","https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · aUtpXRCbX0yz2erJSKOxft3iu9Y.jpg",780,439,""],"zm6b3035":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/dnd713nMIHNg2c78k3aC6M73Pq9.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · dnd713nMIHNg2c78k3aC6M73Pq9.jpg",780,439,""],"zm0b3036":["یاران حلقه","https://image.tmdb.org/t/p/original/4BEE96MnraIINPbYdTKAvyuzXu.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · 4BEE96MnraIINPbYdTKAvyuzXu.jpg",780,439,""],"zm5b3036":["نبرد پنج سپاه","https://image.tmdb.org/t/p/original/86IgaR3SAn6kT3AQCWoI3O21cN1.jpg","https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · 86IgaR3SAn6kT3AQCWoI3O21cN1.jpg",780,439,""],"zm5b3037":["نبرد پنج سپاه","https://image.tmdb.org/t/p/original/jtZzD5yGbQG5WB5CLxSpPUrZ373.jpg","https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · jtZzD5yGbQG5WB5CLxSpPUrZ373.jpg",780,439,""],"zm6b3041":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/6sUZlK63ij3dHiwOiCVdr7f1Rek.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · 6sUZlK63ij3dHiwOiCVdr7f1Rek.jpg",780,439,""],"zm1b3042":["دو برج","https://image.tmdb.org/t/p/original/pjRCzHcFCazSPmXIQMF0m05oaCM.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · pjRCzHcFCazSPmXIQMF0m05oaCM.jpg",780,439,""],"zm5b3044":["نبرد پنج سپاه","https://image.tmdb.org/t/p/original/mIrv7VquXLen9PwsZyxmntiiT6C.jpg","https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · mIrv7VquXLen9PwsZyxmntiiT6C.jpg",780,439,""],"zm5b3046":["نبرد پنج سپاه","https://image.tmdb.org/t/p/original/wlG1jM1dUAC1uL1Ouvvcia1ESYH.jpg","https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · wlG1jM1dUAC1uL1Ouvvcia1ESYH.jpg",780,439,""],"zm2b3047":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/ys6WPUb1OAkgllRz0jVVmrT0wn9.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · ys6WPUb1OAkgllRz0jVVmrT0wn9.jpg",780,439,""],"zm5b3048":["نبرد پنج سپاه","https://image.tmdb.org/t/p/original/ngkti96bRDEAbtNo4pj4TZkMoXS.jpg","https://www.themoviedb.org/movie/122917-the-hobbit-the-battle-of-the-five-armies/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · ngkti96bRDEAbtNo4pj4TZkMoXS.jpg",780,439,""],"zm0b3049":["یاران حلقه","https://image.tmdb.org/t/p/original/vJlFZWFUyOVIBtphvgEulRhbPhF.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · vJlFZWFUyOVIBtphvgEulRhbPhF.jpg",780,439,""],"zm1b3049":["دو برج","https://image.tmdb.org/t/p/original/8k8RGJGoeNeAGpOb70XsC4vPx0x.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · 8k8RGJGoeNeAGpOb70XsC4vPx0x.jpg",780,439,""],"zm3b3055":["سفری غیرمنتظره","https://image.tmdb.org/t/p/original/oWg25GoUJkkwJqwMs3qm5QIovgm.jpg","https://www.themoviedb.org/movie/49051-the-hobbit-an-unexpected-journey/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · oWg25GoUJkkwJqwMs3qm5QIovgm.jpg",780,439,""],"zm0b3057":["یاران حلقه","https://image.tmdb.org/t/p/original/jgwTJ7zTC3MXrmpYdiTDm6qGSST.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · jgwTJ7zTC3MXrmpYdiTDm6qGSST.jpg",780,439,""],"zm0b3058":["یاران حلقه","https://image.tmdb.org/t/p/original/yRKVEeNJkePPGa2iwhclnp1vr00.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · yRKVEeNJkePPGa2iwhclnp1vr00.jpg",780,439,""],"zm0b3059":["یاران حلقه","https://image.tmdb.org/t/p/original/qheOSQiQNI8zMGHMHGfRQi0TAmx.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · qheOSQiQNI8zMGHMHGfRQi0TAmx.jpg",780,439,""],"zm0b3060":["یاران حلقه","https://image.tmdb.org/t/p/original/47ELzzZCmREVKQNcEjLzjm11WHT.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · 47ELzzZCmREVKQNcEjLzjm11WHT.jpg",780,439,""],"zm0b3062":["یاران حلقه","https://image.tmdb.org/t/p/original/vUnwRpgX2eMBfEBXukHRhgSWuXi.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · vUnwRpgX2eMBfEBXukHRhgSWuXi.jpg",780,439,""],"zm0b3063":["یاران حلقه","https://image.tmdb.org/t/p/original/lpAkM5vEFqf40MeFgOeXZPhuoq0.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · lpAkM5vEFqf40MeFgOeXZPhuoq0.jpg",780,439,""],"zm6b3063":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/y1GSrXCGTsKgN6UsbROH9PzPrpk.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · y1GSrXCGTsKgN6UsbROH9PzPrpk.jpg",780,439,""],"zm2b3064":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/aXjd0w6STDbayLZ0ihwOftXlE5q.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · aXjd0w6STDbayLZ0ihwOftXlE5q.jpg",780,439,""],"zm0b3065":["یاران حلقه","https://image.tmdb.org/t/p/original/c9aAo0IoJTN806bIJMmzvgXA0HG.jpg","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · c9aAo0IoJTN806bIJMmzvgXA0HG.jpg",780,439,""],"zm1b3068":["دو برج","https://image.tmdb.org/t/p/original/x5UQwEf5TK0hABt5tpfAOJso8Nb.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · x5UQwEf5TK0hABt5tpfAOJso8Nb.jpg",780,439,""],"zm6b3068":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/uyr6FETOYUqBbaNfFzEh8lfyXfD.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · uyr6FETOYUqBbaNfFzEh8lfyXfD.jpg",780,439,""],"zm1b3069":["دو برج","https://image.tmdb.org/t/p/original/ivCSeCelcxAiLvFXSqBwtXTpUNb.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · ivCSeCelcxAiLvFXSqBwtXTpUNb.jpg",780,439,""],"zm2b3069":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/xUVk7CapLD6hoAus3JMyFpzlLuB.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · xUVk7CapLD6hoAus3JMyFpzlLuB.jpg",780,439,""],"zm2b3070":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/tjLWkfkM0801Oe3UtCz2Mqc0Ru4.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · tjLWkfkM0801Oe3UtCz2Mqc0Ru4.jpg",780,439,""],"zm6b3070":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/oHDtBbwGD5UMl0oe9ZTRktcMqpV.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · oHDtBbwGD5UMl0oe9ZTRktcMqpV.jpg",780,439,""],"zm6b3071":["حلقه‌های قدرت","https://image.tmdb.org/t/p/original/fntp50mxTJEEQ7jwF8Lf5LHOnqB.jpg","https://www.themoviedb.org/tv/84773-the-lord-of-the-rings-the-rings-of-power/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · fntp50mxTJEEQ7jwF8Lf5LHOnqB.jpg",780,439,""],"zm1b3072":["دو برج","https://image.tmdb.org/t/p/original/5QdkYe2sGMznDuU5VmpedWTZSDP.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · 5QdkYe2sGMznDuU5VmpedWTZSDP.jpg",780,439,""],"zm2b3072":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/fEIyxZaZiw2qjLV9Ikf5mKTHxtc.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · fEIyxZaZiw2qjLV9Ikf5mKTHxtc.jpg",780,439,""],"zm1b3074":["دو برج","https://image.tmdb.org/t/p/original/7W8qEOJu3lP12rMefoerU4cfGwa.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · 7W8qEOJu3lP12rMefoerU4cfGwa.jpg",780,439,""],"zm2b3074":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/wn5xg63OQ7iQ6rn1bbIMwVat1OI.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · wn5xg63OQ7iQ6rn1bbIMwVat1OI.jpg",780,439,""],"zm2b3075":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/5SzONvvmpmvyQhmeHpq2zO7kVmr.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · 5SzONvvmpmvyQhmeHpq2zO7kVmr.jpg",780,439,""],"zm1b3076":["دو برج","https://image.tmdb.org/t/p/original/v3zspMxp2ltoClTgcz1BGz5AqNP.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · v3zspMxp2ltoClTgcz1BGz5AqNP.jpg",780,439,""],"zm2b3076":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/oQqfUQU5FbvTlMv5LQwvzYrqCSK.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · oQqfUQU5FbvTlMv5LQwvzYrqCSK.jpg",780,439,""],"zm2b3077":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/103GPpqzQV4D5KIg4GTPl6V2RAS.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · 103GPpqzQV4D5KIg4GTPl6V2RAS.jpg",780,439,""],"zm1b3078":["دو برج","https://image.tmdb.org/t/p/original/qKNOaSm1FsseqLXN4N4M824qGLK.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · qKNOaSm1FsseqLXN4N4M824qGLK.jpg",780,439,""],"zm2b3078":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/ioSDfiYNgeeNA2BuJ8uYKvmC71V.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · ioSDfiYNgeeNA2BuJ8uYKvmC71V.jpg",780,439,""],"zm2b3079":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/kTSwG4jXWU60dhrF7LvjUSJeqfO.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · kTSwG4jXWU60dhrF7LvjUSJeqfO.jpg",780,439,""],"zm1b3080":["دو برج","https://image.tmdb.org/t/p/original/ztHceLU3lwbxkZ9Oq2526NRvXS7.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · ztHceLU3lwbxkZ9Oq2526NRvXS7.jpg",780,439,""],"zm2b3080":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/379mCWYHOaPsqUdhPxQRwirbJN6.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · 379mCWYHOaPsqUdhPxQRwirbJN6.jpg",780,439,""],"zm1b3081":["دو برج","https://image.tmdb.org/t/p/original/9V0GVuuxwMwkT049bTT2hzYoT2A.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · 9V0GVuuxwMwkT049bTT2hzYoT2A.jpg",780,439,""],"zm2b3081":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/le5tuDrBK8LaofjIFyEcgvHRiWG.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · le5tuDrBK8LaofjIFyEcgvHRiWG.jpg",780,439,""],"zm1b3082":["دو برج","https://image.tmdb.org/t/p/original/7ZOVNq9A6G3A5pCmxfaxPG8oRG5.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · 7ZOVNq9A6G3A5pCmxfaxPG8oRG5.jpg",780,439,""],"zm2b3082":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/nOeqN7g8bVBRDRrvHTnWndRCkc.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · nOeqN7g8bVBRDRrvHTnWndRCkc.jpg",780,439,""],"zm1b3083":["دو برج","https://image.tmdb.org/t/p/original/jrYZQRhdAfFFrHjHRNb3v15lblP.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · jrYZQRhdAfFFrHjHRNb3v15lblP.jpg",780,439,""],"zm2b3083":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/sBzVwDFzSvGWaZgP3jtZkE3YCZY.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · sBzVwDFzSvGWaZgP3jtZkE3YCZY.jpg",780,439,""],"zm1b3084":["دو برج","https://image.tmdb.org/t/p/original/jzpRtl1O6kGil2ZdsvlsGUmHBWp.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · jzpRtl1O6kGil2ZdsvlsGUmHBWp.jpg",780,439,""],"zm2b3084":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/6bbJXLsqRb2fYTu4iYYEKkowU0H.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · 6bbJXLsqRb2fYTu4iYYEKkowU0H.jpg",780,439,""],"zm1b3085":["دو برج","https://image.tmdb.org/t/p/original/pJDXYqygWR2ELHDV8MNxPsnqlcG.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · pJDXYqygWR2ELHDV8MNxPsnqlcG.jpg",780,439,""],"zm2b3085":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/rAko5e5X1JhRAHDLUyPqdV5i00l.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · rAko5e5X1JhRAHDLUyPqdV5i00l.jpg",779,438,""],"zm1b3086":["دو برج","https://image.tmdb.org/t/p/original/6mx8lEKuj0j97lqkPfK0KZtKi5h.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · 6mx8lEKuj0j97lqkPfK0KZtKi5h.jpg",780,439,""],"zm2b3086":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/aayZeH2N06raLwEaEtNfIUsZQaw.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · aayZeH2N06raLwEaEtNfIUsZQaw.jpg",780,439,""],"zm1b3087":["دو برج","https://image.tmdb.org/t/p/original/AlWDKXS6yqjbwpPFTV73d5ZazCg.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · AlWDKXS6yqjbwpPFTV73d5ZazCg.jpg",780,439,""],"zm2b3087":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/c3Fb213uBsNo0vTcC0FH1pAe2eD.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · c3Fb213uBsNo0vTcC0FH1pAe2eD.jpg",780,439,""],"zm1b3088":["دو برج","https://image.tmdb.org/t/p/original/6hqRs43s9F5BLz1LVEe8fvJYYtg.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · 6hqRs43s9F5BLz1LVEe8fvJYYtg.jpg",780,439,""],"zm2b3088":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/cxlQtJ4kheFTzTBc1qtIdH47Y0l.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · cxlQtJ4kheFTzTBc1qtIdH47Y0l.jpg",780,439,""],"zm1b3089":["دو برج","https://image.tmdb.org/t/p/original/u49mn7xnHhhevo50sKzMqtDlbjH.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · u49mn7xnHhhevo50sKzMqtDlbjH.jpg",780,439,""],"zm2b3089":["بازگشت پادشاه","https://image.tmdb.org/t/p/original/nmZa5n8JmC6uD5QWEjsuUIp25M3.jpg","https://www.themoviedb.org/movie/122-the-lord-of-the-rings-the-return-of-the-king/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · nmZa5n8JmC6uD5QWEjsuUIp25M3.jpg",779,438,""],"zm1b3090":["دو برج","https://image.tmdb.org/t/p/original/oELmOIQDMxqhGCQ3s0NAP4sqbHH.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · oELmOIQDMxqhGCQ3s0NAP4sqbHH.jpg",780,439,""],"zm1b3091":["دو برج","https://image.tmdb.org/t/p/original/2EpThLGlhsBTE6vLeJeCXWc9Bn4.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · 2EpThLGlhsBTE6vLeJeCXWc9Bn4.jpg",780,439,""],"zm1b3092":["دو برج","https://image.tmdb.org/t/p/original/iHkO0DNfyg5RKqpQICQQ0MXpbA8.jpg","https://www.themoviedb.org/movie/121-the-lord-of-the-rings-the-two-towers/images/backdrops?image_language=xx","نمای اثر","TMDB",[],"TMDB · iHkO0DNfyg5RKqpQICQQ0MXpbA8.jpg",780,439,""],"book899_1":["گلدبری","https://tolkiengateway.net/w/images/2/2c/Jenny_Dolfen_-_Goldberry%27s_Washing_Day.jpg","https://tolkiengateway.net/wiki/Goldberry","تصویرگری","tolkiengateway.net",[899],"Jenny Dolfen · Goldberry’s Washing Day",870,1250,""],"book927_4":["درخت‌ریش","https://uploads7.wikiart.org/00221/images/alan-lee/treebeard-2-alan-lee.jpg%21Large.jpg","https://www.wikiart.org/en/alan-lee/treebeard-2","تصویرگری","www.wikiart.org",[927],"Alan Lee · Treebeard",440,600,""],"book927_5":["درخت‌ریش","https://tolkiengateway.net/w/images/b/b5/Per_Sj%C3%B6gren_-_Treebeard_and_the_hobbits.jpg","https://tolkiengateway.net/wiki/Treebeard_%28chapter%29","تصویرگری","tolkiengateway.net",[927],"Per Sjögren · Treebeard and the Hobbits",700,988,""],"book934_0":["غان‌بوری‌غان","https://tolkiengateway.net/w/images/thumb/6/6d/Andrea_Piparo_-_Ghan_Buri_Ghan.jpg/1200px-Andrea_Piparo_-_Ghan_Buri_Ghan.jpg","https://tolkiengateway.net/wiki/Gh%C3%A2n-buri-Gh%C3%A2n","تصویرگری","tolkiengateway.net",[934],"Andrea Piparo · Ghân-buri-Ghân",1050,1156,""],"book938_0":["گریمبولد","https://tolkiengateway.net/w/images/thumb/0/07/Francisco_Souza_Aguirre_-_Grimbold.png/500px-Francisco_Souza_Aguirre_-_Grimbold.png","https://tolkiengateway.net/wiki/Grimbold","تصویرگری","tolkiengateway.net",[938],"Francisco Souza Aguirre · Grimbold",500,689,""],"book941_1":["گریشناخ","https://media.vandalsports.com/master/4-2021/2021415172916_1.jpg","https://vandal.elespanol.com/random/el-senor-de-los-anillos-el-actor-de-grishnakh-revela-su-ataque-de-panico-durante-el-rodaje/10313.html","اقتباس","vandal.elespanol.com",[941],"Grishnákh",1050,618,""],"book942_2":["گورباگ، شاگرات","https://tolkiengateway.net/w/images/archive/7/73/20151011141325%21Alan_Lee_-_Gorbag_and_Shagrat.jpg","https://tolkiengateway.net/wiki/File%3AAlan_Lee_-_Gorbag_and_Shagrat.jpg","تصویرگری","tolkiengateway.net",[942,943],"Alan Lee · Gorbag and Shagrat",709,1146,""],"book946_1":["ارستور","https://tolkiengateway.net/w/images/b/b1/Ten_Thousand_Leaves_-_Erestor.jpg","https://tolkiengateway.net/wiki/Erestor","تصویرگری","tolkiengateway.net",[946],"Ten Thousand Leaves · Erestor",566,650,""],"book950_2":["شاه جادوپیشه","https://jrrtolkien.fr/images/illustration-le-seigneur-des-anneaux-par-john-howe-45.webp","https://jrrtolkien.fr/galerie/illustration-le-seigneur-des-anneaux-par-john-howe-45.html","تصویرگری","jrrtolkien.fr",[950],"John Howe · The Witch King",1050,687,""],"book955_6":["گیلدور اینگلوریون","https://static.wixstatic.com/media/56d8e4_12a1ac5568fa444e8a7b378059a2ff09~mv2.png/v1/fill/w_1000%2Ch_1000%2Cal_c%2Cq_90%2Cenc_avif%2Cquality_auto/56d8e4_12a1ac5568fa444e8a7b378059a2ff09~mv2.png","https://www.miriamellis.com/product-page/more-than-chance-print","تصویرگری","www.miriamellis.com",[955],"Gildor Inglorion and Hobbits",1000,1000,""],"book957_0":["شاه مردگان","https://www.looper.com/img/gallery/the-lord-of-the-rings-what-the-king-of-the-dead-looks-like-in-real-life/l-intro-1761769055.jpg","https://www.looper.com/1636684/the-lord-of-the-rings-the-king-of-the-dead-actor-look-real-life/","اقتباس","www.looper.com",[957],"King of the Dead",1050,591,""],"book957_1":["شاه مردگان","https://tolkiengateway.net/w/images/5/5d/Jan_Posp%C3%AD%C5%A1il_-_King_of_the_Dead.jpg","https://tolkiengateway.net/wiki/King_of_the_Dead","تصویرگری","tolkiengateway.net",[957],"Jan Pospíšil · King of the Dead",750,750,""]}
for(const [k,r] of Object.entries(collection)){
 photos[k]=r.slice(0,5);topics[k]=r[5];artist[k]=r[6];verified[k]=r[3]
 for(let i of r[5])if(i>97&&!profileImages[i])profileImages[i]=[k]
}

;// نقشه‌ها شمال بالا و غرب چپ‌اند. مختصات در قاب محلی هر نقشه تعریف شده‌اند.
const placeBase=data.length
const gazetteer=`آردا و آمان
Arda|آردا|جهانی که سرزمین میانه تنها یکی از خشکی‌های آن است. شکل جهان پس از سقوط نومه‌نور دگرگون شد.
Endor|سرزمین میانه|خشکی بزرگ در شرق دریای بلگائر. بیشتر سفرهای عصر سوم تنها در شمال غربی آن روی می‌دهند.
Oronto|اورونتو|خشکی دور شرقی در برخی طرح‌های کهن جهان. جای دقیق آن در نقشه‌های متأخر مشخص نیست.
Ekkaia|اکایا|دریای بیرونی که در تصور کهن، گرداگرد زمین قرار داشت.
Avathar|آواتار|نوار ساحلی تاریک در جنوب شرقی آمان که اونگولیانت در آن می‌زیست.
Araman|آرامان|پهنهٔ سرد میان پلوری و دریا در شمال آمان، در مسیر تبعید نولدور.
Formenos|فورمنوس|دژ شمالی فئانور در والینور که فینوه در آن کشته شد.
Ezellohar|ازلّوهار|تپهٔ سبز دو درخت در نزدیکی دروازهٔ والمار.
Mahanaxar|ماهاناکسار|حلقهٔ داوری والار در بیرون والما‌ر، نزدیک دو درخت.
Tuna|تونا|تپه‌ای در گذرگاه نور که تیریون بر فراز آن ساخته شد.
Avallone|آوالونه|بندر الف‌ها در شرق تول اره‌سئا. برج آن در روزهای صاف از نومه‌نور دیده می‌شد.
Ilmarin|ایلمارین|تالار مانوه و واردا بر بلندای تانیکوئتیل.
Almaren|آلمارن|جزیرهٔ نخستین اقامتگاه والار در دریاچهٔ بزرگ، پیش از ویرانی دو چراغ.
بلریاند
Himring|هیمرینگ|بلندی سردی در شرق بلریاند که مایدروس دژ خود را بر آن ساخت.
Himlad|هیملاد|دشت زیر گذرگاه آگلون، میان قلمرو دوریات و تپه‌های شرقی.
Aglon|آگلون|گلوگاهی میان دور‌تونیون و بلندی‌های شرق، زیر نگهبانی پسران فئانور.
Ladros|لادروس|بخش شمال شرقی دورتونیون و خانهٔ خاندان بئور.
Tarn Aeluin|تارن آئلوین|دریاچهٔ کوهستانی دورتونیون و واپسین پناهگاه باراهیر و همراهانش.
Ered Wethrin|ارد وترین|کوهستان سایه که هیتلوم را از جنوب و شرق در بر می‌گرفت.
Lake Mithrim|دریاچهٔ میتریم|آبگیر بزرگ هیتلوم که دسته‌های نولدور در دو سوی آن اردو زدند.
Vinyamar|وینیامار|تالار تورگون در نوراست که زره و سلاح پنهان برای تور در آن ماند.
Gates of Sirion|دروازه‌های سیریون|جایی که سیریون پس از گذر از زیر تپه‌ها دوباره آشکار می‌شد.
Mouths of Sirion|دهانه‌های سیریون|پناهگاه بازماندگان دوریات و گوندولین در کنار خلیج بالار.
Arvernien|آرورنین|نوارهٔ ساحلی غرب دهانه‌های سیریون، پیوندخورده با کشتی‌سازی ائارندیل.
Nan Dungortheb|نان دونگورتب|درهٔ ترسناک میان دوریات و کوه‌های وحشت که برن از آن گذشت.
Taur-im-Duinath|تائور ایم دوینات|جنگل بزرگ جنوب بلریاند میان رودهای سیریون و گلیون.
Thargelion|تارگلیون|سرزمین کارانتیر در شرق گلیون تا پای کوه‌های آبی.
Lake Helevorn|دریاچهٔ هل‌وورن|آبگیر تاریک پای کوه رریر در شمال تارگلیون.
Cabed-en-Aras|کابد ان آراس|تنگه‌ای در مسیر رود تیگلین که تورین از زیر آن به گلائورونگ ضربه زد.
Haudh-en-Ndengin|هاود ان ندنگین|تپه‌ای در دشت شمالی که کشتگان نبرد اشک‌های بی‌شمار را در آن گرد آوردند.
Tol-in-Gaurhoth|جزیرهٔ گرگینه‌ها|نام تول سیریون در روزگار تسلط سائورون. برج میناس تیریتِ فینرود در آن بود.
نومه‌نور
Nindamos|نینداموس|آبادی ماهیگیران نزدیک دهانهٔ سیریَل در جنوب جزیره.
Nisinen|نیسی‌نن|دریاچه‌ای در غرب نومه‌نور نزدیک خلیج الدانا.
Siril|سیریَل|رودی که از دامنهٔ منلتارما به ساحل جنوبی می‌رسید.
Nunduinë|نوندوینه|رود غربی جزیره که از نزدیکی نیسی‌نن به دریا می‌ریخت.
Noirinan|نویرینان|درهٔ آرامگاه شاهان در پای منلتارما.
اریادور
Michel Delving|مایکل دلوینگ|مرکز ادارهٔ شایر و جایگاه شهردار و موزهٔ ماتوم‌ها.
Tuckborough|تاک‌بورو|آبادی خاندان توک در تپه‌های سبز، نزدیک تالارهای بزرگ اسمیال.
Great Smials|اسمیال‌های بزرگ|خانهٔ زیرزمینی توک‌ها و محل نگهداری بخشی از اسناد شایر.
Eastfarthing|بخش شرقی شایر|از پل برندی‌واین به سوی غرب گسترده بود و کشتزارهای حاصلخیز داشت.
Longbottom|لانگ‌باتم|آبادی بخش جنوبی که توبولد هورن‌بلوئر در آن توتون پرورش داد.
Stock|استاک|روستایی در شرق شایر کنار راه عبور به باکلند.
Bamfurlong|بم‌فرلانگ|مزرعهٔ مگات در مردابزار شایر، نزدیک راه گذرگاه قایقی.
Brandy Hall|برندی هال|اقامتگاه خاندان برندی‌باک در باکلند و زادگاه مری.
Woody End|وودی اند|جنگل جنوب شرقی شایر که فرودو و دوستانش در آن به گیلدور رسیدند.
Withywindle|ویتی‌ویندل|رودی در جنگل کهن که بید پیر در ساحل آن روییده بود.
House of Tom Bombadil|خانهٔ تام بامبادیل|پناهگاه هابیت‌ها در حاشیهٔ جنگل کهن، پیش از ورود به گورپشته‌ها.
Chetwood|چتوود|جنگل شمال شرقی بری که آراگورن گروه را از راه آن به سوی شرق برد.
Staddle|استدل|روستایی در دامنهٔ تپهٔ بری، محل سکونت گروهی از هابیت‌ها.
Archet|آرچت|روستایی در میان درختان چتوود در سرزمین بری.
Midgewater Marshes|مرداب‌های میج‌واتر|مرداب‌های پرحشره میان بری و تپه‌های هوا.
Last Bridge|آخرین پل|گذرگاه راه بزرگ شرق بر رود میت‌ایتل، پیش از ترول‌شاوز.
Ford of Bruinen|گدار بروینن|آخرین گذرگاه آبی در راه ریوندل که خروش رود سواران سیاه را درهم کوبید.
Lake Evendim|دریاچهٔ اوندیم|دریاچهٔ ننویال در شمال شایر، در کنار شهر آنومیناس.
Tower Hills|تپه‌های برج|سه برج سفید در غرب شایر، رو به خلیج لون.
Elostirion|الوستیریون|غربی‌ترین برج تپه‌های برج و جایگاه سنگ بینایی رو به غرب.
Ettenmoors|اتن‌مورز|ارتفاعات ناهموار شمال ریوندل و زیستگاه ترول‌ها.
Sarn Ford|گدار سارن|گدار سنگی مرز جنوبی شایر که تکاوران از آن پاسداری می‌کردند.
Lond Daer|لوند دائر|بندر نومه‌نوری در مصب گواتلو، پایگاه کهن دریانوردان در اریادور.
Ost-in-Edhil|اوست این ادیل|شهر صنعتگران ارگیون، در غرب خزد‌دوم و مرکز کار کلبریمبور.
موریا و کوه‌های مه‌آلود
Zirakzigil|زیراک‌زیگیل|قلهٔ نقره‌ای بر فراز موریا و محل واپسین رویارویی گندالف با بالروگ.
Fanuidhol|فانویدهول|یکی از سه قلهٔ فراز خزد‌دوم در کنار کارادراس و کله‌ب‌دیل.
Mirrormere|میرورمیر|دریاچهٔ خلدزارام در درهٔ سایه‌روشن، جایی که دورین تاج ستارگان را دید.
Durin's Stone|سنگ دورین|ستون سنگی نزدیک دریاچه که گیملی آن را به فرودو و سم نشان داد.
Sirannon|سیرانون|رود دروازه که راه غربی دورف‌ها در امتداد آن بود.
West Pool|آبگیر دروازهٔ غربی|آبگیر پشت سد سیرانون، جای کمین نگهبان آب.
Twenty-first Hall|تالار بیست‌ویکم|تالاری ستون‌دار در انتهای شمالی طبقهٔ هفتم موریا، در نزدیکی اتاق مزربول.
Chamber of Mazarbul|اتاق مزربول|اتاق اسناد و آرامگاه بالین. یاران آخرین برگ‌های کتاب را آنجا خواندند.
Second Hall|تالار دوم|تالار زیرزمینی نزدیک خروجی شرقی، محل شکاف آتش و پل باریک.
East-gate|دروازهٔ شرقی موریا|راه خروج از تالارهای خزد‌دوم به درهٔ سایه‌روشن.
Endless Stair|پلکان بی‌پایان|پلکانی مارپیچ از ژرفای کوه تا برج دورین بر قله.
Durin's Tower|برج دورین|برج بالای پلکان بی‌پایان که در نبرد گندالف و بالروگ ویران شد.
The First Deep|ژرفای نخست|یکی از بخش‌های پایین موریا. گزارش اوری از تصرف آن به دست دشمن خبر می‌دهد.
Redhorn Gate|گذرگاه شاخ سرخ|گردنهٔ کارادراس که برف راه یاران را در آن بست.
روهان و گوندور
Eastfold|ایست‌فولد|ناحیهٔ شرقی روهان در دامنهٔ کوه‌های سفید، رو به مرز گوندور.
Eastemnet|دشت شرقی روهان|چمنزار میان انت‌واش و آندوین که سه شکارچی در تعقیب اورک‌ها پیمودند.
Entwash|انت‌واش|رود برخاسته از فانگورن که به شاخه‌های گوناگون تقسیم می‌شود و به آندوین می‌رسد.
Aldburg|آلدبورگ|پایتخت نخستین روهیریم و بعدها مقر ائومر در ایست‌فولد.
Aglarond|آگلاروند|غارهای درخشان پشت گودی هلم که گیملی پس از جنگ در آن‌ها ساکن شد.
Gap of Rohan|شکاف روهان|فضای باز میان کوه‌های مه‌آلود و سفید در مسیر شمال به جنوب.
Wellinghall|ولینگ‌هال|خانهٔ چشمه‌دار درخت‌ریش در جنگل فانگورن.
Derndingle|درن‌دینگل|گودی محل گردهمایی انت‌ها برای تصمیم‌گیری دربارهٔ آیزنگارد.
Amon Din|آمون دین|نخستین برج از رشتهٔ آتشگاه‌های شمال کوه‌های سفید از سمت میناس تیریت.
Druadan Forest|جنگل دروآدان|سرزمین مردمان وحشی که راهی پنهان به سواران تئودن نشان دادند.
Rammas Echor|راماس اخور|دیواری پیرامون کشتزارهای پله‌نور و راه‌های منتهی به شهر.
Houses of Healing|خانه‌های درمان|در طبقهٔ ششم میناس تیریت. فارامیر، ائووین و مری در آنجا درمان شدند.
Rath Dinen|رات دینن|خیابان خاموش مقبره‌های شاهان و کارگزاران شهر سفید.
Emyn Muil|امین مویل|بلندی‌های سنگلاخی دو سوی نن هیتوئل که فرودو و سم در شرقش سرگردان شدند.
Nen Hithoel|نن هیتوئل|دریاچهٔ پشت آبشار رائوروس در امتداد رود بزرگ.
Amon Lhaw|آمون لاو|تپهٔ شنوایی در کرانهٔ شرقی آندوین، روبه‌روی آمون هن.
Field of Cormallen|دشت کورمالن|جایگاه بزرگداشت حاملان حلقه در ایتیلین پس از سقوط سائورون.
Lossarnach|لوسارناخ|دره‌های پرشکوفهٔ جنوب میناس تیریت و قلمرو فورلونگ.
Lebennin|لبنین|سرزمین پنج رود در جنوب گوندور میان کوهستان و دریا.
Lamedon|لامدون|ناحیه‌ای کوهستانی در گوندور که آنگبور فرمانروای آن بود.
Linhir|لینهیر|شهر نزدیک پیوستن رودهای گیلراین و سریل، در مسیر سپاه خاکستری.
Anorien|آنورین|سرزمین میان روهان و آندوین در شمال میناس تیریت.
شرق و جنوب
Ephel Duath|افل دوات|کوه‌های سایه در غرب و جنوب موردور.
Ered Lithui|ارد لیتوی|رشته‌کوه خاکستر در شمال موردور.
Sea of Nurnen|دریای نورنن|آبگیر بزرگ در جنوب شرقی موردور، در میان زمین‌های کشاورزی نورن.
Udun|اودون|درهٔ محصور پشت دروازهٔ سیاه در گوشهٔ شمال غربی موردور.
Isenmouthe|دهانهٔ آهن|گذرگاه میان اودون و فلات گورگوروت.
Tower of Cirith Ungol|برج سیریت اونگول|برج دیده‌بانی قدیمی گوندور که فرودو در آن زندانی شد.
Morgai|مورگای|تیغهٔ کوهستانی در شرق افل دوات. حاملان حلقه در درهٔ میان دو رشته پیش رفتند.
Sammath Naur|سامات نائور|اتاق‌های آتش در دل اورودروین، محل ساخت و نابودی حلقه.
Near Harad|هاراد نزدیک|سرزمین جنوب گوندور، آن سوی رود هارنن.
Far Harad|هاراد دور|سرزمین‌های دورتر در جنوب که مرزهای آن‌ها در روایت روشن نیست.
Harnen|هارنن|رود جداکنندهٔ هاراد نزدیک و هاروندور.
Harondor|هاروندور|گوندور جنوبی میان پوروس و هارنن، منطقهٔ کشمکش گوندور و مردمان جنوب.
Poros|پوروس|رود مرزی جنوب ایتیلین، محل نبردی که پسران فولکوینه در آن کشته شدند.
Dorwinion|دوروینیون|زادگاه شرابی که به تالار تراندویل می‌رسید. جای تقریبی در کنار دریای رون است.
Mountains of the East|کوه‌های شرق|اورکارنی در برخی طرح‌های دوران کهن، در سوی شرقی سرزمین میانه.
Forodwaith|فورودوایت|پهنهٔ سرد شمال سرزمین میانه، فراتر از سرزمین‌های آشنای غرب.
Forochel|فوروخل|خلیج یخی شمال اریادور که آرودوی در آن جان باخت.`
let landGroup
for(const row of gazetteer.split('\n')){
 const [en,fa,desc]=row.split('|')
 if(!fa)landGroup=en
 else data.push(['مکان',fa,en,landGroup,desc])
}

;function pins(list){return list.split(';').filter(Boolean).map(s=>{const [key,x,y]=s.split(',');return [idOf(key),+x,+y]})}
function extend(m,list){charts[m].points.push(...pins(list))}
function addMap(title,land,list,ridges,water,woods,note){charts.push({title,land,points:pins(list),ridges,water,woods,note})}
extend(0,'Rohan,537,378;Eregion,445,198;Argonath,629,343;Anduin,588,210;Gladden Fields,572,180;Caradhras,507,220;Redhorn Gate,482,214;Emyn Muil,687,364;Osgiliath,708,461;Amon Hen,620,375;Hobbiton,226,152;Dale,768,88;Rauros,652,391;Eriador,336,113;Pelennor Fields,655,455;Fords of Isen,442,367;Dunland,394,324;Paths of the Dead,534,447;Orthanc,445,334;Misty Mountains,524,151;Eastemnet,581,360;White Mountains,464,452;Blue Mountains,201,91;Doors of Durin,470,255;Dimrill Dale,525,260;Caras Galadhon,576,300;Nen Hithoel,651,356')
extend(1,'Himring,778,213;Himlad,711,261;Aglon,689,220;Ladros,641,163;Tarn Aeluin,630,212;Ered Wethrin,353,152;Lake Mithrim,316,164;Vinyamar,185,258;Gates of Sirion,467,425;Mouths of Sirion,446,482;Arvernien,378,461;Nan Dungortheb,561,250;Taur-im-Duinath,584,502;Thargelion,825,291;Lake Helevorn,836,215;Cabed-en-Aras,398,322;Haudh-en-Ndengin,445,128;Thangorodrim,525,92;Sirion,443,284;Narog,355,347;Gelion,753,379;Mithrim,311,193;Brithombar,203,315;Eglarest,257,376;Bay of Balar,287,489;Arossiach,651,284;Echoriath,464,198')
extend(2,'Nindamos,546,423;Nisinen,373,310;Siril,519,380;Nunduinë,411,296;Noirinan,479,319;Bay of Eldanna,267,332')
extend(3,'Michel Delving,280,328;Tuckborough,347,355;Great Smials,320,365;Eastfarthing,424,284;Longbottom,381,396;Stock,435,329;Bamfurlong,419,360;Brandy Hall,476,334;Woody End,392,339;Withywindle,537,349;House of Tom Bombadil,572,309;Chetwood,682,219;Staddle,670,254;Archet,662,224;Midgewater Marshes,696,264;Last Bridge,780,249;Ford of Bruinen,890,204;Lake Evendim,423,143;Tower Hills,256,279;Elostirion,233,267;Ettenmoors,872,121;Sarn Ford,430,428;Lond Daer,500,544;Ost-in-Edhil,849,377;Shire,362,254;Brandywine,451,306;Prancing Pony,640,250;Carn Dum,833,48;Bruinen,858,272;Mitheithel,760,312;Arnor,603,107')
extend(4,'Eastfold,357,194;Eastemnet,391,87;Entwash,409,134;Aldburg,329,181;Aglarond,163,171;Gap of Rohan,150,122;Wellinghall,212,65;Derndingle,182,52;Amon Din,440,220;Druadan Forest,412,205;Rammas Echor,485,253;Houses of Healing,458,308;Rath Dinen,470,319;Emyn Muil,536,59;Nen Hithoel,486,41;Amon Lhaw,519,65;Field of Cormallen,559,162;Lossarnach,438,337;Lebennin,374,387;Lamedon,284,369;Linhir,325,402;Anorien,384,218;Fangorn,183,34;Fords of Isen,98,132;Hornburg,190,128;Meduseld,267,151;Westfold,225,150;Ithilien,592,254;Cair Andros,518,177;Belfalas,273,463;Amon Hen,467,69;Rauros,502,92;Mordor Southlands,890,300;Dagorlad,660,77;Orthanc,114,60')
extend(5,"Dimrill Dale,252,416;Mirrormere,263,397;Long Lake,754,257;River Running,829,300;Rhovanion,700,375;Redhorn Gate,217,367;Fanuidhol,199,390;Zirakzigil,173,399;Caras Galadhon,342,444;")
addMap('جهان آردا','M-5 81L68 68 120 37 167 61 198 51 214 94 192 139 209 163 181 198 199 225 192 269 218 305 197 360 170 405 184 428 159 474 112 518 78 510 19 538 -4 506Z M169 68L236 21 309 26 367 43 433 28 492 58 438 104 382 78 311 60 256 43 205 96Z M385 65L392 105 383 125 399 150 430 158 446 172 472 171 464 194 516 207 543 254 559 262 555 307 576 342 582 394 596 439 635 500 691 540 734 527 782 500 791 426 765 363 788 311 841 271 830 242 864 192 822 131 783 103 750 54 644 44 594 22 532 53 473 35Z M334 247L352 280 394 271 365 303 377 338 336 316 302 345 312 301 281 277 323 277Z M218 262l23 -9 8 15 -16 19 -21 -5Z M1010 31L953 73 940 132 961 207 926 265 937 331 902 410 934 476 951 570 1010 603Z',
 'Endor,696,229;Aman,105,219;Valinor,99,302;Araman,163,114;Helcaraxe,267,46;Tol Eressea,233,268;Numenor,337,296;Belegaer,352,414;Beleriand,426,130;Lindon,475,158;Eriador,510,147;Rhovanion,595,140;Rohan,552,209;Gondor,566,247;Mordor Southlands,615,225;Harad,647,374;Rhun,703,175;Khand,676,281;Cuivienen,776,199;Hildorien,764,274;Oronto,963,319;Ekkaia,858,540;Forodwaith,568,69;Mountains of the East,808,180;Umbar,573,323',
 '168,82 135,171 170,275 141,398 105,449|460,90 479,190|552,79 543,176 551,201|605,248 589,204 652,195|757,102 795,186 812,213|541,240 582,241',
 'M572 95Q546 176 583 223L561 269M614 110L677 161M640 468Q738 399 698 315L750 253',[[95,248,41,122],[593,148,22,47],[504,150,22,21],[691,445,47,59]],'نمای ترکیبی چند عصر. بلریاند عمدتاً در پایان دوران اول زیر آب رفت و نومه‌نور پس از آن پدید آمد. خشکی شرقی و زادگاه‌ها تقریبی‌اند.')
addMap('آمان','M-10 -10H790L703 73 696 125 628 220 673 259 638 294 701 375 649 425 568 489 522 620H-10Z M729 277l67 -12 36 32 -40 52 -77 -30Z',
 'Valinor,327,297;Araman,644,100;Avathar,558,478;Taniquetil,557,325;Ilmarin,566,302;Formenos,354,125;Valmar,382,254;Ezellohar,362,282;Mahanaxar,408,279;Pelori,542,184;Calacirya,535,258;Tuna,572,240;Tirion,591,264;Alqualonde,647,182;Eldamar,662,290;Tol Eressea,768,297;Avallone,819,309;Halls of Mandos,118,195;Lorien of Aman,229,362;Belegaer,880,405;Helcaraxe,819,51',
 '590,0 545,133 513,232|527,282 561,338 476,486 453,582','M224 231Q374 366 574 275L658 261',[[236,331,68,93],[426,150,55,36],[109,464,73,46]],'والینور در غرب کوه‌های پلوری است. تالارها و باغ‌ها به‌صورت نسبی نمایش داده می‌شوند.')
for(const [title,list,extra,note] of [
 ['دوران دوم',[50,49,44,46,47,55,45,59,503,61,469,470,459,442,490,510,512,507,434,435,491,57,492],'Ost-in-Edhil,437,214;Lond Daer,243,324;Arnor,315,109;Annuminas,230,93;Dagorlad,774,327;Rhun,934,208;Umbar,607,554','مکان‌های شاخص در طول دوران دوم. ریوندل پس از سقوط ارگیون و قلمروهای تبعیدی پس از غرق نومه‌نور شکل گرفتند.'],
 ['دوران چهارم',[51,46,61,50,55,56,57,58,59,44,47,52,54,465,481,493,435,470,459,442,443,444,456,496,512,476,483,497,496,491,460,490,464],'Annuminas,230,93;Ithilien,726,416;Dale,784,90;Dol Amroth,503,487;Pelargir,605,504;Aglarond,443,422;Tower Hills,207,159;Umbar,607,554','بازسازی شمال و جنوب در زمان اله‌سار. جنگل سیاه به ارین لاسگالن تغییر نام داد. برج تاریک ویران شده بود.']
]){
 let c=charts[0],a=[...c.points.filter(p=>list.includes(p[0])),...pins(extra)]
 charts.push({...c,title,points:a.filter(([id],i)=>a.findIndex(p=>p[0]===id)===i),note})
}
addMap('گذرگاه‌های موریا','M0 0H1000V600H0Z',"Doors of Durin,167,325;Sirannon,54,366;West Pool,101,315;Twenty-first Hall,464,215;Chamber of Mazarbul,550,171;Second Hall,655,333;Bridge of Khazad-dum,732,333;East-gate,820,321;Dimrill Dale,901,337;Mirrormere,905,438;Durin's Stone,849,411;Endless Stair,454,405;Durin's Tower,418,62;Zirakzigil,355,69;The First Deep,537,516;Moria,346,294",
 '192,140 359,53 548,119 761,76 931,188','M5 394T106 315M850 448q55 -56 99 0t-99 0',[],'برش شماتیک مسیر غرب به شرق، با ارتفاع نسبی. شاخهٔ عمودی، راه پلکان تا قله را نشان می‌دهد. این طرح نقشهٔ طبقات نیست.')
addMap('شرق و جنوب','M0 0H1000V600H295L259 533 191 456 209 394 164 320 105 285 48 294 0 244Z',
 'Rhun,578,126;Sea of Rhun,455,116;Dorwinion,388,82;Khand,499,299;Harad,323,413;Umbar,183,415;Near Harad,286,363;Far Harad,401,533;Harondor,204,324;Harnen,218,351;Poros,212,293;Gondor,111,251;Mordor Southlands,326,224;Sea of Nurnen,379,255;Ephel Duath,241,236;Ered Lithui,329,161;Udun,264,185;Isenmouthe,291,201;Morgai,266,247;Sammath Naur,316,216;Tower of Cirith Ungol,227,216;Mountains of the East,860,143;Cuivienen,777,133;Hildorien,823,276;Nurn,381,290;Black Gate,243,173;Ithilien,198,224;Osgiliath,162,234;Minas Tirith,136,244;Mount Doom,308,234;Barad-dur,354,195;Gorgoroth,317,260',
 '436,165 248,168 231,249 266,271 390,310|875,23 852,139 891,277|32,237 136,249','M142 0Q96 186 164 236L113 303M269 269L191 302L151 290M294 301L227 358L171 370M310 9L447 109',[[157,93,44,95],[601,464,97,68]],'فاصله‌ها و گسترهٔ هاراد و رون قطعی نیست. نشان‌های کوئی‌وینن و هیلدورین به دوران کهن مربوط‌اند.')
extend(6,'Annuminas,492,128')
extend(3,'Forochel,340,54')
extend(4,"Shelob's Lair,655,298")
extend(0,"Weathertop,372,166;Bag End,218,125;Trollshaws,426,151;Prancing Pony,345,196;Goblin-town,542,125;Tower of Cirith Ungol,814,441;Henneth Annun,712,386;Gorgoroth,839,399;Gap of Rohan,465,378;Dunharrow,531,429;Westfold,513,362")
// The overlay is a schematic locator, independent of the chosen age.
const terrainCache=new Map()
function relief(m){
 if(terrainCache.has(m))return terrainCache.get(m)
 const chart=charts[m]
 let base=terrain(chart)
 if(m===10)base+='<path d="M167 325L303 326 366 242 464 215 550 171 594 264 655 333H746L820 321L901 337M418 62L454 405 537 516M445 310L381 462 249 497" stroke="#735643" stroke-width="13" fill="none" stroke-linejoin="round" opacity=".72"/>'
 if(m===11)base+='<path d="M408 88l57 -26 35 48 -48 61 -34 -13Z M350 257l33 -27 38 14 -9 26 -45 4Z" fill="url(#sea)" stroke="#4e8995"/>'
 if(m===6)base+='<g class="ocean"><path d="M370 90L425 122 419 161 477 199 480 89 423 63Z" fill="#945e4b" opacity=".23"/><path d="M316 275L345 310 372 288" fill="none" stroke="#735643" stroke-dasharray="3 3"/></g>'
 if([0,8,9].includes(m))base+='<path d="M217 130L219 197 282 215 301 133Z M444 357L512 315 632 373 637 421 536 440 449 390Z M766 363L880 330 993 342V508L822 515 758 458Z" fill="#9d6744" fill-opacity=".08" stroke="#895e44" stroke-dasharray="6 5" opacity=".72" class="borders"/>'
 terrainCache.set(m,base);return base
}
aliases[403]=(aliases[403]||'')+' Tol-in-Gaurhoth جزیرهٔ گرگینه‌ها'
aliases[577]=(aliases[577]||'')+' Middle-earth Arda آردا'
let mapEn=false,mapPaper='paper'
const geoName=(id,m)=>mapEn?({8:{57:'Minas Anor',492:'Minas Ithil'},9:{54:'Eryn Lasgalen'}}[m]?.[id]||data[id][2].split(' Southlands')[0]):({8:{57:'میناس آنور',492:'میناس ایتیل'},9:{54:'ارین لاسگالن'}}[m]?.[id]||data[id][1].split(' / ')[0])
function mapControls(m,chart,vp,svg,scale){
 const bar=document.createElement('div')
 bar.className='mapTools second'
 bar.innerHTML='<input type="search" id="geo" aria-label="یافتن روی نقشه" placeholder="یافتن مکان…"><button class="pill" id="lang">'+(mapEn?'فا':'EN')+'</button><button class="pill" id="mapShade">رنگ</button><button id="expand" class="pill">تمام‌نما</button>'
 vp.before(bar);let popup=document.createElement('div');popup.className='geolist';bar.after(popup)
 $('geo').oninput=e=>{let q=clean(e.target.value);popup.innerHTML=!q?'':charts.flatMap((c,j)=>c.points.filter(([i])=>clean(data[i][1]+data[i][2]+(aliases[i]||"")+geoName(i,j)).includes(q)).map(([i])=>'<a class="chip" href="#atlas/'+j+',-1,0,'+i+'">'+data[i][1]+' · '+c.title+'</a>')).slice(0,8).join('')}
 $('lang').onclick=()=>{mapEn=!mapEn;atlas(location.hash.split('/')[1])}
 vp.dataset.paper=mapPaper
 $('expand').textContent=main.classList.contains('fullmap')?'بازگشت':'تمام‌نما'
 if(main.classList.contains('fullmap'))main.scrollTop=0
 $('mapShade').onclick=()=>{mapPaper=({paper:'night',night:'white',white:'paper'})[mapPaper];vp.dataset.paper=mapPaper}
 $('expand').onclick=()=>{let full=main.classList.toggle('fullmap');$('expand').textContent=full?'بازگشت':'تمام‌نما';resizeMap()}
 vp.onwheel=e=>{if(e.ctrlKey||e.altKey||e.shiftKey){e.preventDefault();scale(e.deltaY>0?-.23:.23)}}
 let orig
 const pinch=e=>Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY)
 vp.addEventListener('touchstart',e=>{if(e.touches.length===2)orig=pinch(e)},{passive:true})
 vp.addEventListener('touchmove',e=>{if(e.touches.length===2&&orig){e.preventDefault();let d=pinch(e);scale((d-orig)/190);orig=d}},{passive:false})
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&main.classList.contains('fullmap'))$('expand').click()})

;const routeRows=`سه شکارچی|0|فوریهٔ ۳۰۱۹ · دو برج|آراگورن، لگولاس و گیملی|Amon Hen:وداع با بورومیر/Eastemnet:پیگیری رد اورک‌ها/Fangorn:بازگشت جادوگر سفید/Edoras:یاری به تئودن/Helm's Deep:دفاع از گودی هلم/Isengard:دیدار دوباره با هابیت‌ها
مری و پیپین|4|فوریه و مارس ۳۰۱۹ · دو برج|مری، پیپین، درخت‌ریش|Parth Galen:اسارت دو هابیت/Eastemnet:عبور اجباری از دشت/Fangorn:گریز از دست اورک‌ها/Wellinghall:میهمان درخت‌ریش/Derndingle:شورای انت‌ها/Isengard:فروپاشی حصارها
سواری روهیریم|4|مارس ۳۰۱۹ · بازگشت پادشاه|تئودن، ائومر، درن‌هلم و مری|Dunharrow:گردآمدن سواران/Edoras:ترک پایتخت/Eastfold:سواری به سوی گوندور/Anorien:راه دشمن بسته است/Druadan Forest:کمک غان‌بوری‌غان/Rammas Echor:عبور از دیوار/Pelennor Fields:دمیدن در شیپورها
سپاه غرب|4|۱۸ تا ۲۵ مارس ۳۰۱۹|آراگورن، گندالف و فرماندهان غرب|Minas Tirith:راهپیمایی برای منحرف کردن چشم سائورون/Osgiliath:گذر از آندوین/Ithilien:حرکت به سمت چهارراه‌ها/Dagorlad:اردوی آخر/Black Gate:گفت‌وگو با دهان سائورون و نبرد
آخرین مسیر حاملان|11|مارس ۳۰۱۹ · بازگشت پادشاه|فرودو و سم|Tower of Cirith Ungol:نجات از برج/Morgai:گریز در سایهٔ کوه/Isenmouthe:رهایی از ستون اورک‌ها/Gorgoroth:گذر از فلات/Mount Doom:صعود به دامنه/Sammath Naur:پایان حلقه
عبور یاران از موریا|10|ژانویهٔ ۳۰۱۹ · یاران حلقه|نه عضو یاران حلقه|Sirannon:دنبال کردن مسیر رود/West Pool:جنبش آب/Doors of Durin:کشف رمز دوستی/Twenty-first Hall:توقف در تالار/Chamber of Mazarbul:کشف آرامگاه بالین/Second Hall:گریز به سوی دروازه/Bridge of Khazad-dum:سقوط گندالف/East-gate:خروج هشت نفر/Dimrill Dale:توقف در دره/Mirrormere:نگاه گیملی در دریاچه
نبرد در ژرفا|10|ژانویهٔ ۳۰۱۹ · شرح گندالف در دو برج|گندالف و بلای دورین|Bridge of Khazad-dum:شکستن پل/Moria:تعقیب دشمن در ژرفا/Endless Stair:صعود طولانی/Durin's Tower:رسیدن به برج/Zirakzigil:پایان نبرد در قله
سفر تور به شهر پنهان|1|دوران اول · قصه‌های ناتمام|تور و ورونوه|Dor-lomin:گریز از اسارت/Nevrast:رسیدن به ساحل/Vinyamar:یافتن سلاح‌ها و شنیدن پیام اولمو/Ered Wethrin:عبور به سوی شرق/Sirion:یافتن راه رود/Echoriath:دروازه‌های پنهان/Gondolin:رساندن پیام
آوارگی تورین|1|دوران اول · فرزندان هورین|تورین، بلگ و گویندور در بخش‌هایی از راه|Dor-lomin:جدایی از مادر/Menegroth:پرورش در دربار تینگول/Amon Rudh:پناه گرفتن نزد میم/Nargothrond:رسیدن با گویندور/Dor-lomin:بازگشت به جست‌وجوی خانواده/Brethil:گزیدن نام تورامبار/Cabed-en-Aras:مقابله با اژدها
نجات‌یافتگان گوندولین|1|پس از سقوط شهر · سیلماریلیون|ادریل، تور و ائارندیل|Gondolin:ورود به راه مخفی/Echoriath:گریز از حلقهٔ کوهستان/Sirion:حرکت در امتداد رود/Mouths of Sirion:رسیدن به پناهگاه
سفر ائارندیل|6|پایان دوران اول · سیلماریلیون|ائارندیل و الوینگ|Beleriand:ترک سرزمین‌های جنگ‌زده/Belegaer:گذر وینگیلوت از اقیانوس/Aman:رسیدن به غرب/Valinor:طلب یاری از والار
کوچ فینگولفین|7|پایان سال‌های درختان · سیلماریلیون|فینگولفین و نولدور همراه او|Tirion:ترک شهر/Alqualonde:رسیدن به بندر قو/Araman:جدایی از گروه کشتی‌ها/Helcaraxe:آغاز گذر از یخ‌های فشرده
گریز از ارگیون|8|۱۶۹۷ دوران دوم · قصه‌های ناتمام|الروند و بازماندگان ارگیون|Ost-in-Edhil:سقوط مرکز صنعتگران/Eregion:عقب‌نشینی در برابر سپاه سائورون/Rivendell:برپایی پناهگاهی در دره
لشکر اتحاد آخر|8|۳۴۳۱ تا ۳۴۴۱ دوران دوم|گیل‌گالاد، الندیل، ایسیلدور و متحدان|Rivendell:گرد آمدن نیروها/Misty Mountains:عبور از کوهستان/Anduin:پیشروی در امتداد رود/Dagorlad:شکست سپاه موردور/Barad-dur:هفت سال محاصره/Mount Doom:رویارویی نهایی
بازگشت به شایر|3|پاییز ۳۰۱۹ · بازگشت پادشاه|فرودو، سم، مری و پیپین|Rivendell:خداحافظی با بیلبو/Ford of Bruinen:بازگشت درد زخم/Bree:خبرهای ناگوار/Brandywine:رسیدن به پل/Bywater:رویارویی با مهاجمان/Bag End:یافتن شارکی
آخرین کشتی فرودو|3|سپتامبر ۳۰۲۱ · بازگشت پادشاه|فرودو، سم، بیلبو و نگهبانان سه حلقه|Bag End:ترک خانه با سم/Woody End:دیدار با سواران الف/Tower Hills:دیدن دریا از دور/Grey Havens:وداع و حرکت به غرب
راه آندوین|0|فوریهٔ ۳۰۱۹ · یاران حلقه|یاران پس از موریا|Caras Galadhon:وداع با بانو/Lothlorien:سوار شدن به قایق‌ها/Argonath:گذر از میان تندیس‌ها/Nen Hithoel:ورود به دریاچه/Parth Galen:کناره گرفتن از رود/Amon Hen:تصمیم فرودو
حملهٔ اسماگ|5|۲۹۴۱ دوران سوم · هابیت|اسماگ و مدافعان شهر|Erebor:خروج از کوه/Long Lake:پرواز بر فراز آب/Lake-town:آتش‌افروزی و تیر بارد`
const tripParty=['فرودو و سم، همراه با گالوم از امین مویل','بیلبو، تورین و دوازده دورف، گندالف در بخشی از راه','فرودو، سم، مری، پیپین و سپس آراگورن','آراگورن، گیملی، لگولاس و دستهٔ خاکستری','برن و لوتین، با یاری فینرود و هوان','بیلبو و گروه تورین']
for(const line of routeRows.split('\n')){
 let [name,m,time,party,s]=line.split('|')
 trips.push({name,map:+m,time,steps:s.split('/').map(r=>{let [n,d]=r.split(':');return [idOf(n),d]})});tripParty.push(party)
}
let travelling=-1,secondTrip=-1,playTimer
function routesUI(m,t,k,trip,jump,svg,chart){
 clearTimeout(playTimer)
 const choices=trips.map((x,i)=>x.map===m&&i!==t?'<option value="'+i+'">'+x.name+'</option>':'').join('')
 if(choices){
 const over=document.createElement('select')
 over.id='overlay';over.setAttribute('aria-label','مقایسهٔ مسیر');over.innerHTML='<option value="-1">مسیر دوم روی نقشه</option>'+choices
 $('journey').parentNode.after(over)
 const draw=()=>{svg.querySelector('.altRoute')?.remove();const r=trips[secondTrip]
 if(!r||r.map!==m||secondTrip===t){secondTrip=-1;return}
 over.value=secondTrip
 let s=r.steps.map(([id])=>chart.points.find(p=>p[0]===id).slice(1).join(',')).join(' ')
 svg.querySelector('.mark').insertAdjacentHTML('beforebegin','<polyline class="altRoute" points="'+s+'" fill="none" stroke="#154a94" stroke-width="6" stroke-dasharray="5 5" stroke-linecap="round"/>')}
 over.onchange=()=>{secondTrip=+over.value;draw()};draw()
 }
 if(!trip){travelling=-1;return}
 if(travelling!==t||k===trip.steps.length-1)travelling=-1
 const el=document.querySelector('.steps')
 el.insertAdjacentHTML('afterend','<div class="playRow"><button class="pill" id="play"></button><progress max="'+trip.steps.length+'" value="'+(k+1)+'"></progress></div><p class="muted">'+tripParty[t]+'</p>')
 function play(){clearTimeout(playTimer);$('play').textContent=travelling===t?'مکث':'پخش مسیر';if(travelling===t)playTimer=setTimeout(()=>{if($('play'))location.hash=jump((k+1)%trip.steps.length)},3100)}
 $('play').onclick=()=>{travelling=travelling===t?-1:t;play()};play()
}

;// Selected episodes. Numbers are stable record IDs. The connecting lines are schematic.
const extraRoutes=[
 [3,'شب‌های نخست سفر فرودو','یاران حلقه · کتاب اول، فصل‌های ۳ تا ۵','فرودو، سم و پیپین، سپس مری',
 '444 ترک خانه پس از جشن تولد|443 دور شدن از آبادی در تاریکی|620 شنیدن صدای سوار و دیدار با الف‌های گیلدور|615 میان‌بُر زیر باران به سوی شرق|618 پذیرایی کشاورز ماگوت از مسافران|452 عبور با کلک به کرانهٔ شرقی|446 ورود به سرزمین خاندان برندی‌باک|447 آشکار شدن نقشهٔ دوستان فرودو'],
 [3,'از پرچین تا مهمانخانه','یاران حلقه · کتاب اول، فصل‌های ۶ تا ۹','چهار هابیت، با راهنمایی تام بامبادیل',
 '447 حرکت پیش از سپیده‌دم|448 گذشتن از تونل زیر پرچین و گم کردن راه|621 گرفتار شدن کنار بید پیر|622 اقامت نزد تام و گلدبری|449 رهایی از گورپشته و یافتن خنجرها|60 ورود به بری پس از غروب|450 نخستین دیدار با استرایدر'],
 [3,'تعقیب سواران سیاه','یاران حلقه · کتاب اول، فصل‌های ۱۰ تا ۱۲','آراگورن و چهار هابیت، سپس گلورفیندل',
 '450 خواندن نامهٔ گندالف|60 ترک بری با اسبچه‌ای به نام بیل|623 دوری از جاده در جنگل شمال شرقی|626 گذر از مرداب‌های پرحشره|451 زخمی شدن فرودو در حملهٔ نزگول|627 یافتن نشانه‌ای از گلورفیندل روی پل|455 دیدن سه ترول سنگی بیلبو|628 عبور فرودو و طغیان رود|46 درمان زخم به دست الروند'],
 [0,'راه جنوب و شکست در گذرگاه','یاران حلقه · کتاب دوم، فصل‌های ۳ تا ۶','نه یار حلقه و بیل، اسبچهٔ گروه',
 '46 ترک خانهٔ الروند در غروب زمستانی|49 دیدن دسته‌های کلاغ در سرزمین متروک|471 درگیری با برف در دامنهٔ کوه|649 بازگشت از راه بسته و رها کردن فکر عبور|472 خداحافظی با بیل و گشوده شدن در|44 نبرد در تاریکی و سقوط گندالف|474 توقف کنار آب و رسیدگی به زخم‌ها|47 دیدار با نگهبانان مرزی|475 ورود به شهر درختان'],
 [4,'راه پنهانی گالوم','دو برج · کتاب چهارم','فرودو و سم، به راهنمایی گالوم',
 '663 گرفتار کردن گالوم در صخره‌ها|506 گذر در میان چراغ‌های مرداب|502 چشم پوشیدن از ورود به دروازه|493 پیوستن به تکاوران فارامیر|494 بازجویی و بخشیده شدن گالوم در کنار آبگیر|492 دیدن خروج سپاه شاه جادوپیشه|504 بالا رفتن از پلکان باریک|505 حملهٔ شلوب و رویارویی سم با عنکبوت'],
 [4,'به سوی برج سفید','دو برج · پالانتیر و بازگشت پادشاه · میناس تیریت','پیپین و گندالف بر پشت شدوفکس',
 '58 دور شدن از آیزنگارد همراه شاه روهان|486 توقف شبانه در نزدیکی گدارها و نگاه پیپین در سنگ|481 سواری شتابان از کنار پایتخت روهان|671 دیدن آتش‌های هشدار گوندور در راه شرق|658 نزدیک شدن به آخرین بلندی دیده‌بانی در مسیر شهر|660 عبور از دیوار بیرونی|495 رسیدن به دروازه‌های شهر در سپیده‌دم|57 دیدار با دنه‌تور در ارگ'],
 [4,'بازگشت فارامیر','بازگشت پادشاه · کتاب پنجم، فصل‌های ۴ و ۸','فارامیر، تکاوران و سواران گوندور',
 '494 وداع با هابیت‌ها در پناهگاه|493 ترک جنگل و رفتن به سوی رود|491 گذشتن از آندوین و بازگشت به غرب|495 حملهٔ سواران بالدار و یاری گندالف|57 گزارش به پدر و دریافت فرمان بازگشت|491 دفاع دوباره از گذرگاه رود|660 عقب‌نشینی مدافعان دیوار|495 زخمی شدن و نجات از میدان|661 درمان به دست آراگورن'],
 [4,'دستهٔ خاکستری در جنوب','بازگشت پادشاه · گذر دستهٔ خاکستری و واپسین رایزنی','آراگورن، تکاوران شمال، لگولاس و گیملی',
 '485 حرکت به سوی در تاریک|498 عبور از زیر کوه‌های سفید|499 پیمان‌خواهی در کنار سنگ سیاه|669 گذر شتابان از لامدون|670 گریختن نیروهای درگیر در نبرد لین‌هیر|668 پیشروی در لبنین با سپاه سایه‌ها|497 تسخیر ناوگان و رهایی مردگان|495 پیاده شدن نیروی کمکی در بندر جنوبی میدان'],
 [0,'بدرقهٔ شاه روهان','بازگشت پادشاه · کتاب ششم، فصل ۶','یاران بازمانده و همراهان تئودن',
 '57 حرکت کاروان سوگ از شهر سفید|56 بازگرداندن پیکر پادشاه به سرزمین مادری|481 خاکسپاری تئودن و جشن در تالار زرین|483 دیدار دوباره با دژ و غارها|58 گفت‌وگو با درخت‌ریش و جدایی گروه‌ها|488 گذر بازگشت‌کنندگان به شمال و دیدن سارومان|49 دنبال کردن راه کهن در غرب کوهستان|46 دیدار دوبارهٔ هابیت‌ها با بیلبو'],
 [5,'راه بازگشت بیلبو','هابیت · فصل‌های ۱۸ و ۱۹','بیلبو، گندالف و بئورن در بخشی از راه',
 '52 بدرود با دورف‌ها پس از نبرد|54 دور زدن جنگل از شمال برای پرهیز از راه پیشین|462 گذراندن زمستان در خانهٔ بئورن|460 بازگشت به سوی غرب از فراز کوهستان|46 بازگویی ماجرا نزد الروند و استراحت در دره'],
 [8,'آخرین سفر ایسیلدور','قصه‌های ناتمام · فاجعهٔ دشت‌های گلادن','ایسیلدور، سه پسرش و محافظان شاه',
 '491 سپردن فرمانروایی جنوب به منلدیل و عزیمت به شمال|507 عبور از سرزمین نبرد اتحاد آخر|470 حرکت در امتداد کرانهٔ شرقی رود|469 شبیخون اورک‌ها نزدیک دشت‌های گلادن|470 گم شدن حلقه هنگام تلاش برای شنا به کرانهٔ دیگر'],
 [6,'کوچ بزرگ الدار','سیلماریلیون · آمدن الف‌ها و الدامار','وانیار، نولدور و گروه‌هایی از تلری در چند موج',
 '514 حرکت از کنار آب‌های بیداری به راهنمایی اورومه|458 ورود به پهنهٔ شرقی کوه‌های مه‌آلود و جدایی بخشی از تلری|433 گذر گروه‌ها از غرب کوهستان|125 رسیدن به ساحل و ماندن گروهی به جست‌وجوی الوه|392 گذر از دریا به یاری اولمو|385 توقف نهایی جزیرهٔ شناور در خلیج الدامار در سفر تلری|380 رسیدن گروه‌ها به سرزمین غربی در زمان‌های متفاوت'],
 [1,'آرِدل و راه نان الموت','سیلماریلیون · مائگلین','آرِدل و همراهانش، سپس مائگلین در بازگشت',
 '122 ترک شهر با اجازهٔ تورگون|416 خروج از حلقهٔ کوه‌های محافظ|600 گم کردن همراهان در راه خطرناک شمال دوریات|590 انتظار برای بازگشت پسران فئانور|408 آشنایی با ائول و سال‌های کودکی مائگلین|416 رسیدن مادر و فرزند به راه پنهان در بازگشت|122 ورود دوباره به شهر و آمدن ائول در پی آن‌ها'],
 [1,'برن پیش از سوگند','سیلماریلیون · برن و لوتین','برن در سال‌های پس از نبرد شعلهٔ ناگهان',
 '406 پایداری بازماندگان خاندان بئور در کوهستان|593 کشته شدن باراهیر و یارانش کنار دریاچه|406 سال‌های زندگی پنهانی برن و تعقیب او|600 عبور تنهایی از درهٔ هولناک به سوی جنوب|123 دیدار با لوتین در جنگل نلدورت|394 ایستادن در برابر تینگول و پذیرفتن شرط او'],
 [6,'گریز الندیل و وفاداران','آکالابت و حلقه‌های قدرت و دوران سوم','الندیل و همراهانش، شاخهٔ شمالی پس از توفان',
 '48 گریز نه کشتی پیش از فرو رفتن جزیره|392 رانده شدن کشتی‌ها به شرق و جدایی ناوگان|50 رسیدن الندیل به ساحل شمال‌غربی|433 شکل‌گیری پادشاهی آرنور در شمال، هم‌زمان با بنیاد گوندور در جنوب|435 برپایی پایتخت کنار دریاچهٔ اوِندیم'],
 [3,'پاکسازی شایر','بازگشت پادشاه · کتاب ششم، فصل ۸','فرودو، سم، مری و پیپین',
 '452 روبه‌رو شدن با نگهبانان پل|615 پی بردن به گسترش قوانین تازه در شرق شایر|445 گردآوری هابیت‌ها به یاری خاندان کاتن|613 رفتن پیپین به سرزمین توک‌ها برای آوردن نیرو|445 بازگشت نیروها و نبرد بای‌واتر|443 دیدن ویرانی آسیاب و درختان|444 رویارویی با شارکی در پایان راه']
]
for(const [map,name,time,party,raw] of extraRoutes){
 const steps=raw.split('|').map(line=>{const k=line.indexOf(' ');return [+line.slice(0,k),line.slice(k+1)]})
 if(!steps.every(([i])=>charts[map].points.some(p=>p[0]===i)))throw Error(name)
 trips.push({name,map,time,steps});tripParty.push(party)
}

