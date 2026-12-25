/* IELTS g‘oya xaritalari (2026-12-25): kept outside the page because the site allows no inline scripts. */
{
// Har bir mavzu: leaf = "joy|belgi|EN|UZ|izoh|ibora|ota-joy". A-E: beshta soha, 1-6: gʻoyalar.
const COL={education:'#dba41c',technology:'#3fb3da',environment:'#4bb873',health:'#ef7a6e',work:'#f0974a',crime:'#ab82e3'};
const NAME={education:['Education','Taʼlim'],technology:['Technology','Texnologiya'],environment:['Environment','Atrof-muhit'],health:['Health','Sogʻliq'],work:['Work','Ish va kasb'],crime:['Crime','Jinoyat va jazo']};
const T={
education:{intro:'Mavzu beshta savolga boʻlinadi: taʼlim nima uchun kerak, kim toʻlaydi, nima oʻrgatiladi, kim yoki nima oʻrgatadi va oʻquvchi qanday baholanadi.',
leaf:`A||Purpose|Taʼlim nima uchun?|Ikki qarash bor: taʼlim ishga tayyorlaydi yoki insonni mustaqil fikrlashga oʻrgatadi. Yaxshi tizim ikkalasini ham bajaradi.|the main purpose of education
B||Paying|Kim toʻlaydi?|Oliy taʼlim pulini davlat (soliq toʻlovchilar) yoki talabaning oʻzi toʻlashi kerakmi?|bear the cost of
C||What to teach|Nima oʻrgatiladi?|Maktab faqat akademik fanlarni oʻrgatsinmi yoki hayotiy koʻnikmalar, sanʼat va sportni ham?|be included in the curriculum
D||Exams & pressure|Imtihon va bosim|Test, yodlash va raqobat natija beradimi yoki oʻquvchini charchatib, qiziqishini soʻndiradimi?|academic achievement
E||Teachers & tech|Oʻqituvchimi, texnologiya?|Onlayn taʼlim va sunʼiy intellekt oʻqituvchi oʻrnini bosa oladimi yoki faqat unga yordam beradimi?|technology cannot replace a teacher
A1|+|Job skills|Ish uchun koʻnikma|Ish beruvchilar bitiruvchilar nazariyani biladi, lekin hisobot yozolmaydi yoki jamoada ishlolmaydi, deb shikoyat qiladi.|equip students with transferable skills
A2|+|Apprenticeships|Ishlab turib oʻqish|Sinfdagi oʻqish haq toʻlanadigan ish bilan birga boradi. Misol: Germaniya va Shveytsariya.|combine study with paid work|A1
A3|+|Human capital|Inson kapitali|Bilimli xalq mamlakatning eng katta boyligi. Misol: Janubiy Koreya taʼlimga koʻp sarmoya kiritib, texnologiya eksportchisiga aylandi.|invest in human capital
A4|+|Knowledge itself|Bilimning oʻzi uchun|Tarix, adabiyot va falsafa bagʻrikenglikni oʻrgatadi, dunyoqarashni kengaytiradi va siyosatchilar soʻziga baho berishga yordam beradi.|broaden one's horizons
A5|+|Critical thinking|Tanqidiy fikrlash|Savol berishni bilmaydigan jamiyatni aldash oson. Bu koʻnikma kasb oʻzgarsa ham qoladi.|develop critical thinking|A4
A6|+|Lifelong learning|Umrbod taʼlim|Avtomatlashtirish sabab koʻp kasblar yoʻqolishi mumkin, shuning uchun qayta oʻrganish qobiliyati muhim.|promote lifelong learning
B1|+|Free university|Bepul universitet|Davlat toʻlaydi, bitiruvchi esa keyin koʻproq maosh olib, koʻproq soliq qaytaradi. Misol: Finlyandiya va Norvegiya.|access to tertiary education
B2|−|Cost to taxpayers|Soliq toʻlovchiga yuk|Bepul universitetga ketgan pul shifoxona, maktab va yoʻllardan olinadi.|a burden on taxpayers|B1
B3|+|Equal chance|Teng imkoniyat|Kambagʻal oiladagi iqtidorli yoshlar ham oʻqiy oladi va jamiyatda yuqoriga koʻtarila oladi.|increase social mobility|B1
B4||Tuition fees|Oʻqish toʻlovi|Eng koʻp foydani bitiruvchining oʻzi koʻradi, demak xarajatni ham oʻzi koʻtarsin degan qarash. Misol: Buyuk Britaniya va AQSh.|charge tuition fees
B5|−|Student debt|Talaba qarzi|Bitiruvchi hayotni qarz bilan boshlaydi. Misol: koʻp yosh amerikaliklar uy olishni kechiktiradi.|repay a student loan|B4
B6|+|Need-based grants|Muhtojlarga grant|Muvozanatli yechim: toʻlov saqlanadi, lekin kam taʼminlangan oila farzandlariga saxiy grant beriladi.|offer generous grants
C1|+|Life skills|Hayotiy koʻnikmalar|Pul boshqarish, ovqat pishirish, birinchi yordam. Yoshlarni mustaqil hayotga tayyorlaydi va nazariyada qiynalganlarni ruhlantiradi.|prepare students for independence
C2|−|Parents’ job?|Buni uyda oʻrgatsinmi?|Kundalik koʻnikmalarni maktab emas, ota-ona oʻrgatishi kerak degan qarshi fikr. Oʻqituvchilar ham bunga tayyorlanmagan.|the responsibility of parents|C1
C3|−|Full timetable|Jadval toʻla|Yangi dars qoʻshilsa, matematika yoki tabiiy fanlar soati kamayadi.|fewer hours of core subjects
C4||Academic subjects|Akademik fanlar|Matematika, tabiiy fanlar, til: jadvalning asosi. Boshlangʻich maktabda savodxonlik va hisob birinchi oʻrinda.|literacy and numeracy
C5|+|Arts & sport|Sanʼat va sport|Darsdan tashqari mashgʻulotlar oʻquvchini foydali ish bilan band qiladi.|extracurricular activities
D1|−|Rote learning|Yodlash|Oʻquvchi faktni imtihon uchun yodlaydi, lekin real muammoni yecholmaydi. Qiziquvchanlik va ijodkorlik soʻnadi.|rely on rote learning
D2|−|Weak basic skills|Zaif asosiy bilim|Koʻplab oʻquvchilar maktabni asosiy koʻnikmalarsiz bitiradi. Bu “sabab va yechim” savolida soʻraladi.|leave school without basic skills
D3|−|Competition|Raqobat va stress|Doimiy test va raqobat oʻquvchining ruhiy holatiga taʼsir qiladi.|put students under pressure
D4|−|Dropping out|Oʻqishni tashlash|Dars hayotdan uzilgan boʻlsa yoki oʻqituvchi yordami boʻlmasa, oʻquvchi oʻqishni tashlaydi.|drop out of school
E1|+|Online learning|Onlayn taʼlim|Arzon, istalgan joydan va oʻz tezligingda. Misol: qishloqdagi oʻquvchi Coursera orqali eng yaxshi universitet kursini oladi.|study via distance learning
E2|−|No live contact|Jonli muloqot yoʻq|Talaba oʻzini yolgʻiz his qiladi. Misol: 2020-yilda maktablar yopilganda motivatsiya pasaygan.|lack of face-to-face interaction|E1
E3|−|Unequal access|Hammada qurilma yoʻq|Misol: kambagʻal oilada bir necha farzand bitta telefondan navbat bilan foydalangan.|not everyone has a good device
E4||AI & computers|SI va kompyuter|Koʻpchilik mutaxassislar fikri: texnologiya yaxshi oʻqituvchi qoʻlidagi vosita, uning oʻrnini bosa olmaydi.|a tool in the hands of a good teacher
E5|+|Role of a teacher|Oʻqituvchining oʻrni|Ruhlantiradi, tushuntiradi va jonli muloqot beradi. Bularni ekran toʻliq bera olmaydi.|cannot replace the support of a real teacher`,
other:{work:[165,75],technology:[430,1475],health:[105,1050],crime:[985,1245],environment:[790,1330]},
x:[['D1','A5','Faqat yodlash tanqidiy fikrlashni rivojlantirmaydi','toʻsqinlik qiladi',62,14],
['A3','B1','Bilimli ishchi kuchi iqtisodiyotni oʻstiradi va soliq orqali pulni qaytaradi','soliq bilan qaytadi',40,-32],
['B5','C1','Foiz stavkasini tushunmagan yoshlar qarzga botadi, moliyaviy savod buning oldini oladi','moliyaviy savod',0,0],
['D4','E1','Onlayn kursni boshlaganlarning koʻpi uni tugatmaydi','yordam kam',0,0],
['A1','work','Koʻnikmali bitiruvchi ishni tezroq topadi'],['A2','work','Shogirdlik tizimi yoshlar ishsizligini past ushlaydi'],
['D3','health','Imtihon bosimi stress va xavotir keltiradi'],['E4','technology','Sunʼiy intellekt kasblarni, jumladan oʻqituvchinikini ham oʻzgartiradi'],
['E3','technology','Bu raqamli tengsizlikning (digital divide) maktabdagi koʻrinishi'],['C5','crime','Sport va toʻgarak yoshlar jinoyatining oldini oladi'],['C','environment','Maktab ekologik xabardorlikni oshiradi']],
q:[['Discussion','University: jobs or knowledge for its own sake?','A A1 A2 A3 A4 A5 A6 work'],['Opinion','Should university be free for everyone?','B B1 B2 B3 B4 B5 B6 A3'],['Advantages / disadvantages','Online courses instead of classes','E E1 E2 E3 D4 E5 technology'],['Problem / solution','Leaving school without basic skills','D D2 D1 D4 C C4 C1'],['Two-part question','Schools teach cooking and managing money','C C1 C2 C3 C4 B5'],['Opinion','Computers will replace teachers','E E4 E5 E1 E2 E3 D4 technology']]},

technology:{intro:'Mavzu beshta savolga boʻlinadi: texnologiya muloqotni, ishni, bolalarni va xavfsizlikni qanday oʻzgartirdi hamda undan hamma teng foydalana oladimi?',
leaf:`A||Communication|Muloqot va munosabat|Ijtimoiy tarmoqlar odamlarni yaqinlashtiradimi yoki haqiqiy uchrashuvlar oʻrnini egallab, uzoqlashtiradimi?|communicate face to face
B||Automation & AI|Avtomatlashtirish va SI|Mashina va sunʼiy intellekt ishni osonlashtiradi, ammo ayrim kasblarni keraksiz qiladi.|the rise of automation
C||Privacy & security|Maxfiylik va xavfsizlik|Har bir qidiruv, bosish va joylashuv qayd etiladi. Bu xavfsizlik uchun kerakmi yoki shaxsiy hayotga aralashuvmi?|an invasion of privacy
D||Children & screens|Bolalar va ekran|Ota-ona ekran vaqtini qatʼiy cheklasinmi yoki toʻgʻri foydalanishni oʻrgatsinmi?|limit screen time
E||Access|Hammaga yetadimi?|Texnologiya foydasi teng taqsimlanmagan: qishloq, kambagʻal oilalar va keksalar ortda qoladi.|bridge the digital divide
A1|+|Staying in touch|Aloqada qolish|Uzoqdagi yaqinlar bilan bepul gaplashish mumkin. Misol: Rossiyadagi oʻzbek mehnat muhojirlari har oqshom bolalari bilan videoqoʻngʻiroq qiladi.|stay in touch with
A2|+|Support groups|Yordam guruhlari|Odamlar bir-biriga tez yordam beradi. Misol: zilziladan keyin koʻngillilar Telegram orqali oziq-ovqat va koʻrpa yigʻadi.|find support online|A1
A4|−|Shallow friendship|Sayoz doʻstlik|Layk yoki qisqa xabar tashrif oʻrnini bosmaydi. Yuzlab onlayn doʻsti bor yoshlar ham oʻzini yolgʻiz his qiladi.|undermine relationships
A5|−|Fake news|Yolgʻon xabarlar|Yolgʻon rad javobidan tezroq tarqaladi. Misol: COVID-19 davrida notoʻgʻri tibbiy maslahatlar.|spread misinformation
A6|−|Comparing yourself|Oʻzini solishtirish|Foydalanuvchi oddiy hayotini blogerlarning mukammal suratlari bilan solishtiradi va oʻziga ishonchi pasayadi.|undermine self-confidence
B1|+|Productivity|Mehnat unumdorligi|SI yuristga yuzlab hujjatni bir necha daqiqada umumlashtirib beradi. Xizmat tezroq va arzonroq boʻladi.|boost productivity
B2@555,135|+|Innovation|Yangi ixtirolar|Robotlar konda va avtomobil zavodida xavfli yoki zerikarli ishni bajaradi, inson esa ijodiy ishga vaqt topadi.|rapid technological advances|B1
B3|−|Job losses|Ish oʻrni yoʻqolishi|Misol: oʻziga xizmat koʻrsatish kassalari koʻp supermarketlarda kassirlar oʻrnini egalladi.|render jobs obsolete|B1
B4|+|New jobs|Yangi kasblar|Maʼlumotlar tahlilchisi va SI murabbiysi tez oʻsayotgan kasblardan.|create new industries
B5|+|Retraining|Qayta oʻqish|Asosiy savol: ishchilar yangi kasbni ulgurib oʻrgana oladimi? Bu taʼlim tizimiga bogʻliq.|prepare people for change|B4
B6|−|AI mistakes|SI xatolari|SI baʼzan ishonch bilan yolgʻon javob beradi, odamlar esa tekshirmaydi. Huquq va tibbiyotda bu xavfli.|over-reliance on AI
C1|−|Data collection|Maʼlumot yigʻish|Kompaniyalar maʼlumotni moʻljalli reklama uchun yigʻadi, foydalanuvchi esa nimaga rozi boʻlganini bilmaydi.|collect personal data
C2|+|Strict regulation|Qatʼiy qonunlar|Hukumat texnologiya kompaniyalarini tartibga solsin. Misol: Yevropa Ittifoqining maʼlumotlarni himoya qilish qonunlari.|regulate tech companies
C3|−|Surveillance|Doimiy kuzatuv|Davlat onlayn faoliyatni kuzatsa, bu vakolat suiisteʼmol qilinishi va odamlar ishonchi yoʻqolishi mumkin.|raise privacy concerns
C4|+|Public safety|Jamoat xavfsizligi|Kuzatuv tarafdorlari u jinoyatning oldini oladi deydi. Bu “davlat kuzatsinmi?” savolidagi asosiy dalil.|in order to prevent crime
C5|−|Cyber attacks|Kiberhujumlar|Bitta hujum shifoxona ishini toʻxtatishi yoki millionlab mijozning bank maʼlumotini oʻgʻirlashi mumkin.|be vulnerable to cyber attacks
D1|+|Media literacy|Mediasavodxonlik|Taqiqlashdan koʻra oʻrgatish foydaliroq degan qarash. Ayrim maktablar koʻrgan narsasiga baho berishni oʻrgatadi.|use technology responsibly
D2|−|Addiction|Qaramlik|Oʻyinlardagi mukofotlar bolani soatlab ushlab turadi.|be addicted to games
D3|−|Sleep & eyesight|Uyqu va koʻz|Shifokorlar oʻquvchilarda uzoqni koʻra olmaslik koʻpayganini aytadi. Uyqu va harakat ham kamayadi.|excessive screen time
D4|+|Study tool|Oʻqish vositasi|Uy vazifasi, onlayn dars va izlanish uchun qurilma kerak. Qatʼiy cheklov oʻqishga xalaqit berishi mumkin.|essential for modern education
E1|−|No internet|Internet yetishmaydi|Qishloqda internet sekin, baʼzi bolalarda umuman yoʻq, boshqalar esa planshetda oʻqiydi.|be left behind
E2|−|Expensive devices|Qurilma qimmat|Kambagʻal oila har bir bolaga alohida qurilma ololmaydi.|cannot afford a device|E1
E3|−|Elderly people|Keksalar qiynaladi|Keksalar shifokorga onlayn yozila olmasligi yoki onlayn bankdan foydalana olmasligi mumkin.|find it difficult to use
E4|+|Digital training|Raqamli kurslar|Yechim: keksalar va qishloq aholisi uchun bepul kurslar.|digital literacy courses
E5|+|Affordable internet|Arzon internet|Yechim: kutubxona va jamoat joylarida bepul Wi-Fi.|provide affordable internet`,
other:{environment:[300,75],work:[985,110],health:[105,1050],crime:[985,1245],education:[430,1475]},
x:[['A5','D1','Mediasavodli bola yolgʻon xabarni ajrata oladi','ajratishga oʻrgatadi',74,14],
['A6','D2','Tarmoqda kuniga 3 soatdan koʻp oʻtirgan oʻsmirlarda xavotir koʻproq','xavotir',50,14],
['B6','C2','SI qonun bilan tartibga solinmasa, maʼlumot suiisteʼmol qilinishi mumkin','qonun kerak',0,0],
['D4','E1','Dars onlayn boʻlsa, internetsiz bola ortda qoladi','internet kerak',0,0],
['B2','environment','Quyosh panellari va elektromobillar chiqindi gazlarni kamaytiradi'],['B3','work','Avtomatlashtirish mehnat bozorini oʻzgartiradi'],
['D3','health','Uzoq ekran vaqti uyqu, koʻz va jismoniy holatga zarar qiladi'],['C5','crime','Firibgarlik va xakerlik internetga koʻchdi'],
['E4','education','Raqamli savodxonlikni maktab va kurslar beradi'],['E3','education','Keksalar ham oʻqishi kerak: umrbod taʼlim']],
q:[['Positive / negative development','Social media instead of face-to-face talk','A A1 A2 A4 A5 A6'],['Opinion','Should parents strictly limit screen time?','D D1 D2 D3 D4 A6 health'],['Advantages / disadvantages','AI in the workplace','B B1 B2 B3 B4 B5 B6 work'],['Discussion','Life: more complicated or easier?','A A1 A4 B B1 B3 E E3'],['Problem / solution','Older people and modern technology','E E3 E4 E5 education'],['Opinion','Should governments monitor online activity?','C C1 C2 C3 C4 C5 crime']]},

environment:{intro:'Mavzu beshta savolga boʻlinadi: iqlim nega oʻzgaryapti, energiyani qayerdan olamiz, nimani ifloslantiryapmiz, tabiat nima yoʻqotyapti va buning uchun kim masʼul?',
leaf:`A||Climate change|Iqlim oʻzgarishi|Yer isiyapti va buning asosiy sababchisi inson. Oqibatlari hozirning oʻzida koʻrinmoqda.|combat climate change
B||Energy|Energiya|Koʻmir, neft va gazdan quyosh, shamol va suv energiyasiga oʻtish eng muhim qadam.|switch to renewable energy
C||Who is responsible?|Kim masʼul?|Muammo bir kishi uchun juda kattami? Kuchli javob: hamma darajada harakat kerak.|responsibility lies with
D||Pollution & waste|Ifloslanish va chiqindi|Zamonaviy hayot juda koʻp chiqindi chiqaradi: havo, plastik, arzon kiyim.|cut down on waste
E||Wildlife & nature|Yovvoyi tabiat|Oʻrmon kesilsa, hayvon uysiz qoladi va havodan kamroq karbonat angidrid yutiladi.|protect biodiversity
A1|−|Extreme weather|Ekstremal ob-havo|Jazirama, qurgʻoqchilik va toshqinlar koʻpaymoqda.|extreme weather events
A2|−|Melting glaciers|Muzliklar erimoqda|Daryolarimizni toʻyintiradigan Pomir va Tyan-Shan muzliklari kichraymoqda.|glaciers are shrinking|A1
A3|−|Fossil fuels|Qazilma yoqilgʻi|Koʻmir, neft va gaz yoqilganda issiqni ushlab qoladigan gazlar ajraladi. Bu isishning asosiy sababi.|greenhouse gas emissions
A4|−|The Aral Sea|Orol fojiasi|Bir paytlar dunyodagi toʻrtinchi eng katta koʻl deyarli qurib qoldi, baliqchilik va atrofdagi yerlar xarob boʻldi.|destroy long-term growth
A5|−|Water shortage|Suv tanqisligi|Markaziy Osiyoda suv yetishmasligi kuchaymoqda, u oziq-ovqat tanqisligiga ham olib keladi.|water scarcity|A4
A6|−|Future generations|Kelajak avlodlar|Bugun hech narsa qilmasak, bahosini bolalarimiz toʻlaydi.|pay the price
B1|+|Solar & wind|Quyosh va shamol|Quyosh panellari ancha arzonlashdi. Misol: Oʻzbekiston yirik quyosh stansiyalarini qurmoqda.|invest in renewable energy
B3|+|Green jobs|Yashil ish oʻrinlari|Quyosh va shamol energetikasi dunyoda millionlab odamni ish bilan taʼminlaydi.|green industries|B1
B4|+|Public transport|Jamoat transporti|Metro, elektr avtobus va elektromobil shahar havosini tozalaydi.|cut emissions
B5|−|High cost|Katta sarmoya|Metro yoki quyosh stansiyasini bir kishi qura olmaydi, katta mablagʻ kerak.|require huge investment
B6||Growth or nature?|Oʻsishmi, tabiatmi?|Kambagʻal davlatga oʻsish kerak: arzon koʻmir Xitoyda yuz millionlab odamni qashshoqlikdan chiqardi. Lekin vayron tabiat oʻsishni ham toʻxtatadi.|sustainable development
C1|+|Governments|Davlat|Uglerod soligʻi, ifloslanish chegarasi va infratuzilma faqat davlat qoʻlida.|impose a carbon tax
C2|+|Individuals|Har bir inson|Kamroq goʻsht, kam energiya, qayta ishlash. Millionlab kichik harakat katta natija beradi.|reduce one's carbon footprint
C3|−|Big companies|Yirik kompaniyalar|Tadqiqotlarga koʻra, 1988-yildan beri sanoat chiqindi gazlarining koʻp qismi 100 ga yaqin kompaniyaga bogʻliq.|the polluter pays
C4|+|Global cooperation|Xalqaro hamkorlik|Iqlim chegarani bilmaydi, shuning uchun davlatlar birga harakat qilishi kerak.|international action
C5|+|Raising awareness|Xabardorlik|Maktab va ommaviy axborot vositalari odamlarni oʻzgartiradi. Uyda chiqindi saralagan bola kattalikda ham shunday qiladi.|raise awareness of
D1|−|Consumerism|Isteʼmolchilik|Arzon kiyim bir necha marta kiyilib, tashlab yuboriladi.|a throwaway culture
D2|+|Bans & charges|Taqiq va toʻlov|Buyuk Britaniyada kichik toʻlov paket ishlatishni 90% dan koʻp kamaytirdi. Ruanda va Keniya uni taqiqladi.|ban single-use plastics
D3|−|Air pollution|Iflos havo|Transport, zavod va isitish tizimi sababli. Toshkent ham qishda havosi yomon shaharlar roʻyxatiga tushadi.|contribute to air pollution
D4|−|Plastic waste|Plastik chiqindi|Yuzlab yil parchalanmaydi. Mikroplastik baliqda, tuzda va hatto ichimlik suvida topilgan.|end up in the ocean
E1|−|Endangered species|Yoʻqolayotgan turlar|Koʻplab turlar butunlay yoʻqolib ketishi mumkin. Misol: qor qoploni.|on the verge of extinction
E2|−|Habitat loss|Yashash joyi yoʻqolishi|Hayvonlar uchun eng katta xavf shu.|destroy natural habitats|E1
E3|−|Deforestation|Oʻrmon kesish|Dehqonchilik va yogʻoch uchun kesiladi. Tuproq zaiflashadi, havoda karbonat angidrid koʻpayadi.|halt deforestation
E4|+|National parks|Milliy bogʻlar|Yoʻqolayotgan turlarni himoya qilishda muhim oʻrin tutadi.|wildlife conservation
E5|+|Planting trees|Daraxt ekish|Kesilgan oʻrmonni tiklash hayvonga uy, havoga kislorod beradi.|reforestation`,
other:{technology:[775,75],work:[985,110],health:[105,1050],education:[985,1245],crime:[430,1475]},
x:[['A3','B1','Toza energiya koʻmir, neft va gaz oʻrnini bosadi','oʻrnini bosadi',4,30],
['B5','C1','Bunday katta mablagʻni faqat davlat va yirik kompaniyalar ajrata oladi','davlat mablagʻi',0,0],
['D4','E1','Plastik daryo va okeanga tushib, baliqlarga zarar yetkazadi','hayvonga zarar',0,0],
['B1','technology','Quyosh paneli va elektromobil yangi texnologiya mahsuli'],['B3','work','Yashil sanoat yangi kasblar ochadi, eski zavod yopilsa ish yoʻqoladi'],
['D3','health','Iflos havo astma va yurak kasalligiga olib keladi'],['C5','education','Tabiatni asrash maktabdan boshlanadi'],['E3','crime','Oʻrmonni noqonuniy kesish ham jinoyat']],
q:[['Opinion','Too big for individuals to solve?','C C1 C2 C3 C4 C5 B5'],['Problem / solution','Air pollution in cities','D D3 A3 B B4 B1 C1 health'],['Discussion','Economic growth or the environment?','B B6 B1 B3 A A4 A6 work'],['Opinion','Ban single-use plastics completely?','D D4 D2 D1 E1 C1'],['Advantages / disadvantages','Local food instead of imported','A3 C C2 B6 D D3'],['Two-part question','Why are animal species dying out?','E E1 E2 E3 E4 E5 D4']]},

health:{intro:'Mavzu beshta savolga boʻlinadi: turmush tarzimiz bizni nega kasal qilyapti, pul nimaga sarflansin, kim masʼul, ruhiy salomatlik nega muhim va aholi qarisa nima boʻladi?',
leaf:`A||Modern lifestyles|Zamonaviy turmush|Uzoqroq yashayapmiz, lekin koʻproq yilimiz kasallik bilan oʻtyapti. Sababi koʻpincha turmush tarzimizda.|lead a healthy lifestyle
B||Healthcare|Tibbiyot tizimi|Cheklangan pulni kasallikning oldini olishga sarflagan maʼqulmi yoki davolashga?|healthcare system
C||Who is responsible?|Kim masʼul?|Sogʻliq shaxsiy tanlovmi yoki davlat va oziq-ovqat kompaniyalari ham javobgarmi?|blame individuals alone
D||Mental health|Ruhiy salomatlik|Stress, xavotir va depressiya ishga chiqmaslikning eng koʻp uchraydigan sabablaridan.|mental well-being
E||Ageing population|Aholining qarishi|Yaponiyada deyarli har uch kishidan biri 65 yoshdan katta. Boshqa davlatlarni ham shu kutmoqda.|cope with an ageing population
A1|−|Sitting all day|Kun boʻyi oʻtirish|Mashinada, ish stolida va kechqurun ekran oldida oʻtiramiz.|lead a sedentary lifestyle
A2|−|Long working hours|Uzoq ish soatlari|Ovqat pishirish va sportga vaqt qolmaydi.|work-related stress
A3|−|Chronic disease|Surunkali kasallik|Yurak kasalligi, 2-tur diabet va ayrim saraton turlari yillar davomida asta rivojlanadi.|suffer from chronic diseases
A4|−|Junk food|Zararli ovqat|Shakar, tuz va yogʻga boy ovqat arzon, hamma joyda bor va koʻp reklama qilinadi.|heavily processed food
A5|−|Obesity|Semizlik|JSST maʼlumotiga koʻra, 1975-yildan beri dunyoda deyarli uch baravar oshgan.|tackle obesity|A4
A6|+|Regular exercise|Muntazam harakat|Kuniga 30 daqiqa piyoda yurish bepul va yurak kasalligi xavfini kamaytiradi.|exercise regularly
B1|+|Prevention|Oldini olish|Kasallikning oldini olish uni davolashdan arzon va yaxshiroq.|prevention is better than cure
B2|+|Vaccines & checks|Emlash va koʻrik|Emlash shifoxonada davolashdan ancha arzon. Bepul koʻrik diabetni erta topadi.|regular check-ups|B1
B3|−|Slow results|Natijasi sekin|Sogʻlom ovqatlanish kampaniyasi samarasini koʻrish uchun 20 yil kerak boʻlishi mumkin.|hard to measure|B1
B4|+|Treatment now|Hozir davolash|Saraton bemori kelajakdagi kampaniyani kuta olmaydi. Yangi dorilar koʻp hayotni saqlayapti.|need treatment now
B5|−|Limited budget|Cheklangan byudjet|Ogʻir kasallikni davolash juda qimmat, pul esa hammaga yetmaydi.|limited health budgets
B6|+|Access for all|Hammaga tibbiyot|Qishloq va kambagʻal oilalar ham kasallik ogʻirlashmasdan shifokorga bora olishi kerak.|access to healthcare
C1|+|Sugar tax|Shakar soligʻi|Buyuk Britaniyada soliqdan keyin koʻp ichimliklarda shakar kamaydi. Qarshi fikr: u kambagʻallarga ogʻirroq tushadi.|impose a tax on sugary drinks
C2|+|Personal choice|Shaxsiy tanlov|Nima yeyish va harakat qilishni kattalar oʻzi tanlaydi. Uyda shirinlik yeyishni qonun toʻxtata olmaydi.|make informed choices
C3|−|Advertising|Bolalarga reklama|Tez ovqat tarmoqlari oʻyinchoq va multfilm qahramonlari bilan bolalarni jalb qiladi.|advertising targets children
C4|−|Costly healthy food|Sogʻlom ovqat qimmat|Kambagʻal hududda tez ovqat yangi sabzavotdan arzon va topish oson.|choices are shaped by the environment
C5|+|Health education|Sogʻliq darslari|Maktabdagi pazandachilik darsi umrbod sogʻlom tanlovni oʻrgatadi.|a better long-term solution
D1|−|Stigma|Uyalish|Koʻpchilik yordam soʻrashga uyaladi.|the stigma around mental illness
D2|−|Stress & anxiety|Stress va xavotir|Ish bosimi va tezkor hayot sabab koʻpaymoqda.|suffer from stress
D3|−|Social media|Ijtimoiy tarmoqlar|Oʻzini boshqalar bilan solishtirish, ayniqsa oʻsmirlarda, xavotirni oshiradi.|harm mental health
D4|−|Loneliness|Yolgʻizlik|Yoshi katta odamlar va onlayn yashaydigan yoshlar yolgʻiz qoladi.|feel isolated
E1|−|Elderly care|Keksalar parvarishi|Qariyalar uylari va gʻamxoʻrlik qiluvchi odamlarga talab ortadi, yuk oilaga ham tushadi.|care for the elderly
E2|−|Pension costs|Pensiya xarajati|Nafaqaxoʻr koʻpaysa, pensiya tizimiga bosim oshadi.|put pressure on pensions|E1
E3|−|Full hospitals|Shifoxonaga bosim|Keksalar koʻpaygani sari shifoxonalar yetishmay qoladi.|overstretched hospitals
E4|+|Longer lives|Uzoq umr|Emlash, toza suv va zamonaviy tibbiyot tufayli oʻrtacha umr oshdi.|life expectancy has risen
E5|+|Early habits|Yoshlikdan odat|Yoshlikdan sogʻligʻiga eʼtiborli odam keksalikda kamroq kasal boʻladi.|become health-conscious`,
other:{work:[110,75],environment:[345,75],technology:[105,1050],education:[985,1245]},
x:[['A3','B1','Surunkali kasalliklarning koʻpini oldindan toʻxtatish mumkin','oldini oladi',34,-26],
['A6','D2','Harakat jismoniy holatni ham, kayfiyatni ham yaxshilaydi','kamaytiradi',58,14],
['B5','C1','Soliqdan tushgan pul sogʻliq dasturlariga ketadi','soliq puli',0,0],
['D4','E1','Yolgʻizlik keksalar orasida katta muammo','keksalarda ham',0,0],
['A2','work','Uzoq ish kuni va stress sogʻliqni yemiradi'],['A3','environment','Iflos havo astma va yurak kasalligini koʻpaytiradi'],
['D3','technology','Ekran va tarmoqlar uyqu hamda ruhiy holatga taʼsir qiladi'],['C5','education','Sogʻlom ovqatlanishni maktab oʻrgatishi mumkin']],
q:[['Problem / solution','Why are more people overweight?','A A1 A2 A4 A5 A6 C C1 C5'],['Opinion','Prevention rather than treatment?','B B1 B2 B3 B4 B5 A3'],['Opinion','High tax on unhealthy food?','C C1 C2 C4 C5 B5'],['Discussion','Individual or government?','C C1 C2 C3 C4 C5 A6'],['Two-part question','People live longer: problems and solutions','E E1 E2 E3 E4 E5 D4 B1'],['Positive / negative development','Fitness apps and smart watches','A A1 A6 D2 D3 C2 technology']]},

work:{intro:'Mavzu beshta savolga boʻlinadi: nima uchun ishlaymiz, kasbni almashtirish yaxshimi, uydan ishlash foydalimi, nega ishsizlik bor va ish joyi qanday adolatli boʻladi?',
leaf:`A||Money or joy?|Pulmi yoki qoniqish?|Asosiy ehtiyoj qondirilgach, odamlar uchun ishdan qoniqish pul kabi muhim boʻladi.|the most important factor
B||Changing careers|Kasbni almashtirish|Bobolar bir joyda umrbod ishlagan. Bugun koʻp odam kasbini bir necha marta almashtiradi.|switch careers
C||Unemployment|Ishsizlik va koʻnikma|Universitet oʻrgatgani bilan bozor talabi mos kelmaydi. Yoshlar eng koʻp qiynaladi.|the labour market
D||Fairness at work|Ishdagi adolat|Teng haq, xavfsiz sharoit va meʼyoriy ish soati imtiyoz emas, huquq.|improve working conditions
E||Remote work|Masofaviy ish|Pandemiyadan keyin odatiy boʻldi. Koʻp kompaniya aralash (hybrid) usulni tanladi: haftada 2–3 kun ofisda.|flexible working hours
A1|+|High salary|Yuqori maosh|Uy-joy, taʼlim va erkinlik beradi. Jamgʻarma bilan biznes ochish yoki erta nafaqaga chiqish mumkin.|earn a high salary
A2|+|Family security|Oila xavfsizligi|Uy krediti bor yosh ota ishni faqat qiziqarli boʻlgani uchun tanlay olmaydi.|meet basic needs|A1
A3|+|Career prospects|Martaba istiqboli|Oʻrganish va lavozimda koʻtarilish imkoniyati, ayniqsa yoshlar uchun muhim.|improve your career prospects
A4|+|Job satisfaction|Ishdan qoniqish|Umrimizning uchdan biri ishda oʻtadi: 40 yilda 80 000 soatdan ortiq.|a high level of job satisfaction
A5|−|Burnout|Kasbiy charchoq|Koʻplab yuqori maoshli bank xodimlari stress sabab ishini tashlaydi.|suffer from burnout
A6|+|Loyal staff|Sodiq xodimlar|Mamnun xodim yaxshiroq ishlaydi va kompaniyada uzoqroq qoladi.|lower staff turnover
B1|+|New skills|Yangi koʻnikmalar|IT sohasiga oʻtgan marketolog mijozlar haqidagi bilimini ham olib keladi.|a wider range of skills
B2@775,80|+|Faster pay rise|Maosh tez oshadi|Ish joyini almashtirganlarning maoshi koʻpincha qolganlarnikidan koʻproq oshadi.|get a pay rise|B1
B3|−|Jobs disappear|Kasblar yoʻqoladi|Baʼzan odam oʻz xohishi bilan emas, sohasi yoʻqolgani uchun kasb almashtiradi.|the end of a job for life
B4|−|Less security|Kafolat kamayadi|Ayrim pensiya dasturlari bir joyda uzoq ishlaganlarni mukofotlaydi.|a lack of job security
B5|−|Employer costs|Ish beruvchiga xarajat|Malakali xodim oʻrniga yangisini topish uning bir necha oylik maoshiga teng boʻlishi mumkin.|recruit and train new workers
B6|−|Less expertise|Chuqur tajriba yoʻq|Jarroh yoki muhandis mutaxassis boʻlishi uchun bir sohada koʻp yil ishlashi kerak.|deep expertise takes years
C1|−|Skills mismatch|Koʻnikma mos emas|Ayrim sohada bitiruvchi koʻp, lekin malakali texnik, elektrik va dasturchi yetishmaydi.|a growing mismatch between
C2|+|Small businesses|Kichik biznes|Yangi ish oʻrinlarining koʻpini kichik biznes yaratadi. Arzon kredit va soliq imtiyozi yordam beradi.|support young entrepreneurs
C3|+|Vocational training|Kasb-hunar taʼlimi|Misol: Germaniyaning dual tizimi yoshlar ishsizligini past ushlaydi.|fund vocational training|C1
C4|+|Internships|Amaliyot|Talaba universitetni bitirmasdan tajriba oladi.|gain real experience
C5|−|Youth unemployment|Yoshlar ishsizligi|Tajriba yoʻqligi sabab ishga olishmaydi, ayrim yoshlar esa poytaxtdan tashqarida ishlashni istamaydi.|youth unemployment rate
D1|−|Long hours|Uzoq ish soati|Dam olish va oilaga vaqt qolmaydi.|work unpaid overtime
D2|+|Recognition|Eʼtirof va ishonch|Maqtov, oʻqitish va ishonch xodimni pul kabi ruhlantiradi.|motivate employees
D3|+|Safe conditions|Xavfsiz sharoit|Xavfsizlik, meʼyoriy soat va haq toʻlanadigan taʼtil har bir xodimning huquqi.|health and safety
D4|+|Equal pay|Teng ish haqi|Koʻp davlatda ayollar oʻxshash ish uchun hali ham kam oladi. Yechim: qonun va ochiq maoshlar.|close the gender pay gap
E1|+|Family time|Oilaga vaqt|Bola maktabdan kelganda ota-ona uyda boʻladi.|fit work around family
E2|+|Work-life balance|Ish-hayot muvozanati|Kunni oʻzi rejalashtirgan odam dam olishga ham vaqt topadi.|a healthy work-life balance|E1
E3|+|No commuting|Yoʻlga vaqt ketmaydi|Tirbandlik va yoqilgʻi sarfi kamayadi, kompaniya ofis ijarasini tejaydi.|save commuting time
E4|−|Isolation|Yolgʻizlik|Hamkasblar bilan jonli muloqot va ulardan oʻrganish kamayadi.|feel isolated
E5|−|Always at work|Ishdan uzilolmaslik|Kechqurun ham xat keladi, ish va dam olish chegarasi yoʻqoladi.|find it hard to switch off`,
other:{technology:[985,110],health:[105,1050],crime:[985,1245],education:[790,1330],environment:[430,1475]},
x:[['A3','B1','Yangi koʻnikma yaxshiroq lavozimga yoʻl ochadi','yoʻl ochadi',34,-26],
['A5','D1','Doimiy uzoq ish odamni holdan toydiradi','holdan toydiradi',66,14],
['A6','D2','Qadrlangan xodim ketib qolmaydi','ushlab qoladi',62,14],
['B3','technology','Avtomatlashtirish ayrim kasblarni keraksiz qiladi'],['D3','health','Stress va yomon sharoit sogʻliqqa zarar'],
['C5','crime','Yoshlar ishsizligi jinoyatga olib kelishi mumkin'],['C','education','Maktab va universitet bozorga kerakli koʻnikmani berishi kerak'],['E3','environment','Qatnov kamaysa, havo tozaroq boʻladi']],
q:[['Discussion','Job satisfaction or a high salary?','A A1 A2 A3 A4 A5 A6'],['Positive / negative development','Changing jobs several times','B B1 B2 B3 B4 B5 B6'],['Advantages / disadvantages','Working from home','E E1 E2 E3 E4 E5 environment'],['Problem / solution','Youth unemployment','C C1 C2 C3 C4 C5 education'],['Opinion','Equal pay for men and women','D D4 D2 D3'],['Two-part question','Long hours and little free time','D D1 A5 A1 E E2 E5 D3 health']]},

crime:{intro:'Mavzu beshta savolga boʻlinadi: nega odam jinoyat qiladi, yoshlar nega aralashadi, qattiq jazo ishlaydimi, jinoyatchini oʻzgartirib boʻladimi va jinoyatning oldini qanday olish mumkin?',
leaf:`A||Causes of crime|Jinoyat sabablari|Jinoyat faqat yomon odamlar masalasi emas, ijtimoiy sharoit masalasi ham.|address the root causes
B||Punishment|Jazo|Uzoq qamoq jazosi jinoyatni kamaytiradimi yoki yangi jinoyatchi tayyorlaydimi?|harsh punishment
C||Rehabilitation|Qayta tarbiyalash|Norvegiya taʼlim, kasb va psixologik yordam beradi. Qayta jinoyat darajasi dunyodagi eng pastlardan.|reintegrate into society
D||Youth crime|Yoshlar jinoyati|Oʻsmir koʻpincha guruhga qoʻshilish istagi, zerikish yoki nazoratsizlik sabab jinoyatga kiradi.|juvenile delinquency
E||Prevention|Oldini olish|Jinoyatni boshlanmasdan toʻxtatish qamoqxona qurishdan arzonroq.|invest in crime prevention
A1|−|Poverty|Qashshoqlik|Ovqat yoki ijaraga puli yoʻq odam oʻgʻrilik va firibgarlikka qoʻl urishi mumkin.|live in poverty
A2|−|Unemployment|Ishsizlik|Halol daromad topolmagan odam boshqa yoʻl qidiradi.|be out of work|A1
A3|−|Addiction|Qaramlik|Giyohvandlik va ichkilik zoʻravonlik hamda mulkiy jinoyatlar bilan chambarchas bogʻliq.|drug and alcohol addiction
A4|−|Family problems|Oilaviy muammolar|Gʻamxoʻrliksiz ulgʻaygan bolaning muammoga aralashish ehtimoli yuqoriroq.|grow up without care
A5|−|No supervision|Nazoratsizlik|Ota-ona uzoq yoki chet elda ishlasa, bola darsdan keyin yolgʻiz qoladi.|lack of parental supervision|A4
A6|−|Social exclusion|Jamiyatdan chetda|Oʻzini begona his qilgan yoshlar jinoyatga yaqinlashadi.|push people towards crime
B1|+|Deterrence|Qoʻrqitib toʻxtatish|Oqibati ogʻirligini bilgan odam ikki marta oʻylaydi. Misol: Singapurda qonun qattiq, jinoyat kam.|act as a deterrent
B2|+|Public protection|Jamiyat himoyasi|Xavfli jinoyatchi qamoqda ekan, odamlarga zarar yetkaza olmaydi.|protect the public|B1
B3|+|Justice for victims|Jabrlanuvchiga adolat|Jabrlanganlar oilasi qisqa jazoni eʼtiborsizlik deb qabul qiladi.|feel that justice is done|B1
B4|−|School of crime|Jinoyat maktabi|Yosh mahbus tajribali jinoyatchidan yangi usullarni oʻrganadi.|become schools of crime
B5|−|Reoffending|Qayta jinoyat|Koʻp davlatda ozod boʻlganlarning yarmiga yaqini bir necha yil ichida yana jinoyat qiladi.|be likely to reoffend|B4
B6|−|High cost|Juda qimmat|Bitta mahbusning bir yilligi oʻqituvchi maoshidan qimmat boʻlishi mumkin.|cost taxpayers money
C1|+|Job training|Kasb oʻrgatish|Kasbi bor odam ozodlikda halol pul topadi.|leave prison with skills
C2|−|Too soft?|Juda yumshoqmi?|Jabrlanuvchi nazarida jinoyatchi mukofotlangandek. Saylovchilarga ham yoqmaydi.|be soft on crime
C3|+|A second chance|Ikkinchi imkoniyat|Sudlangan odamga ish va uy topishda yordam berilsa, jinoyatga qaytish ehtimoli kamayadi.|help ex-offenders find work
C4|+|Community service|Jamoat ishlari|Yengil jinoyat uchun qamoq oʻrniga foydali ish. Odam oilasi va ishidan ajralmaydi.|an alternative to prison
C5|+|Prison education|Qamoqda taʼlim|Bilim va umid beradi, qonunga itoatkor fuqaro boʻlishga yordam beradi.|become law-abiding citizens
D1|−|Peer pressure|Tengdosh bosimi|Toʻdadagi oʻsmir oʻzini koʻrsatish uchun oʻgʻrilik qilishi mumkin.|give in to peer pressure
D2|−|Online fraud|Onlayn firibgarlik|Yoshlar uni zararsiz yoki “hech kim tutmaydi” deb oʻylaydi.|fraud and hacking
D3|−|Violent content|Zoʻravon kontent|Internetdagi zoʻravonlik yoshlar jinoyatini oshirishi mumkin.|violent online content
D4|−|Boredom|Zerikish|Sport toʻgaragi va ish boʻlmagan hududda yoshlar jinoyati koʻproq uchraydi.|a lack of opportunities
E1|+|Youth clubs|Yoshlar klublari|Bepul kechki futbol ayrim shaharlarda koʻcha jinoyatini kamaytirgan.|keep teenagers busy
E2|+|Mentoring|Murabbiy va mahalla|Ijtimoiy xodim va mahalla faollari muammoli oilaga yordam beradi, oʻsmirga namuna boʻladi.|positive role models|E1
E3|+|CCTV & lighting|Kamera va yoritish|Jinoyat uchun imkoniyat kamayadi, gumondorni topish osonlashadi.|help identify suspects
E4|−|Loss of privacy|Maxfiylik yoʻqoladi|Doimiy kuzatuv shaxsiy hayotga aralashuv boʻlib tuyuladi.|raise privacy concerns|E3
E5|+|Local police|Mahalla inspektori|Aholini taniydigan inspektor muammoni erta payqaydi.|community policing`,
other:{work:[110,75],health:[345,75],technology:[105,1050],education:[985,1245],environment:[790,1330]},
x:[['A5','D1','Kattalar nazorati boʻlmasa, bola koʻcha guruhiga ergashadi','guruhga ergashadi',70,14],
['B5','C1','Kasb oʻrgangan mahbus kamroq qayta jinoyat qiladi','kasb kamaytiradi',0,0],
['D4','E1','Klub va sport boʻsh vaqtni toʻldiradi','band qiladi',0,0],
['A2','work','Ish bor joyda jinoyatga sabab kamroq'],['A3','health','Qaramlik kasallik ham, jinoyat sababi ham'],
['D3','technology','Zoʻravon kontent, xakerlik va onlayn firibgarlik'],['C5','education','Taʼlim jinoyatchiga yangi hayot beradi'],['C','environment','Jamoat ishlari: bogʻ va koʻchalarni tozalash']],
q:[['Discussion','Longer prison sentences or better ways?','B B1 B2 B3 B4 B5 B6 C C1 E'],['Problem / solution','Why is youth crime increasing?','D D1 D2 D3 D4 A5 E E1 E2'],['Opinion','Education and job training in prison','C C1 C5 C3 C2 B5 education'],['Opinion','Community service for minor crimes','C C4 C2 C3 B4 B3'],['Advantages / disadvantages','CCTV cameras in public places','E E3 E4 E5 B2'],['Two-part question','Online crime: why, and what can be done?','D D2 D3 E E5 B1 technology']]}
};

const POS={A:[330,385],B:[790,385],C:[790,960],D:[305,775],E:[430,1150],A1:[330,215],A2:[120,250],A3:[550,135],A4:[110,390],A5:[110,530],A6:[330,535],B1:[775,215],B2:[985,125],B3:[985,265],B4:[985,400],B5:[985,545],B6:[825,545],C1:[985,770],C2:[790,775],C3:[985,905],C4:[620,1035],C5:[985,1080],D1:[110,675],D2:[330,655],D3:[105,900],D4:[325,920],E1:[225,1190],E2:[110,1330],E3:[310,1345],E4:[535,1300],E5:[660,1190]};
const SHIFT={A:-10,B:10,C:-30,D:-75,E:0}; // uzoqdan koʻrinishda soha nomlari kattalashadi
const KEYS=Object.keys(T),$=i=>document.getElementById(i),g=$('g'),card=$('card'),scr=$('scr'),box=$('in');
if(new URLSearchParams(location.search).get('fon')==='toq')document.documentElement.classList.add('toq');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let N={},E=[],topic='',cur=null,near=false,raf=0,hold=null;
$('tabs').innerHTML=KEYS.map(k=>`<button data-t="${k}">${NAME[k][0]}</button>`).join('');
const small=()=>$('map').clientWidth<700, far=()=>small()&&!near;

function draw(k){topic=k;cur=null;const t=T[k];N={};E=[];
document.documentElement.style.setProperty('--gold',COL[k]);
$('ttl').textContent=NAME[k].join(' · ');
$('tabs').querySelectorAll('button').forEach(b=>{const on=b.dataset.t===k;b.setAttribute('aria-current',on);if(on)$('tabs').scrollLeft=b.offsetLeft-$('tabs').offsetLeft-40});
const put=(id,k,x,y,o)=>N[id]={id,k,hx:x,hy:y,x:calm?x:550+(x-550)*.35,y:calm?y:770+(y-770)*.35,vx:0,vy:0,...o};
put('core','c',550,770,{en:NAME[k][0],uz:NAME[k][1],t:t.intro});
for(const row of t.leaf.split('\n')){const [slot,s,en,uz,tx,ph,par]=row.split('|'),[id,at]=slot.split('@'),[x,y]=at?at.split(',').map(Number):POS[id];
put(id,id.length===1?'b':'l',x,y,{s,en,uz,t:tx,ph});E.push([id.length===1?'core':par||id[0],id])}
for(const o in t.other)put(o,'o',...t.other[o],{s:COL[o],en:NAME[o][0],uz:KEYS.indexOf(o)+1+'-mavzu: '+NAME[o][1].split(' ')[0]});
E.push(...t.x);
let h='';
E.forEach((e,i)=>{const a=N[e[0]],b=N[e[1]];h+=`<path class="e ${e[2]?'x':''}" data-e="${i}" style="${b.k==='o'?'stroke:'+b.s:''};${a.k==='c'?'stroke-width:6':''}"/>`});
for(const n of Object.values(N)){let s;const w=n.k==='b'?226:190;
if(n.k==='c')s=`<circle class="s" r="96" style="fill:var(--core)"/><text style="fill:var(--coretext);font-weight:700;font-size:${n.en.length>10?30:34}px">${n.en}</text><text y="32" style="fill:var(--coretext);font-size:23px">${n.uz}</text>`;
else if(n.k!=='l')s=`<rect class="s" x="${-w/2}" y="-33" width="${w}" height="66" rx="${n.k==='b'?33:12}" style="fill:${n.k==='b'?'var(--gold)':n.s}"/><text y="-4" style="fill:#081640;font-weight:700;font-size:23px">${n.en}</text><text y="19" style="fill:#081640;font-size:18px">${n.uz}</text>`;
else s=`<circle r="34" fill="transparent"/><circle class="s" r="14" style="fill:${n.s==='−'?'var(--bg)':'var(--gold)'};stroke:var(--gold);stroke-width:3"/><text y="7" style="font-weight:700;font-size:22px;fill:${n.s==='−'?'var(--ink)':'#081640'}">${n.s}</text><rect class="bk" y="19" height="42" style="fill:var(--bg)"/><text class="en h" y="35">${n.en}</text><text class="uz h" y="54">${n.uz}</text>`;
h+=`<g class="n ${n.k}" id="n-${n.id}" tabindex="0" role="button" aria-label="${n.en}, ${n.uz}${n.k==='o'?', xaritani ochish':''}">${s}</g>`}
E.forEach((e,i)=>{if(e[3])h+=`<text class="lb h" data-e="${i}">${e[3]}</text>`});
g.innerHTML=h;
for(const n of Object.values(N))n.el=$('n-'+n.id);
g.querySelectorAll('[data-e]').forEach(x=>{const e=E[x.dataset.e];e[x.tagName==='path'?6:7]=x});
$('qs').innerHTML=t.q.map((q,i)=>`<button id="q${i}" aria-pressed="false"><b>${q[1]}</b>${q[0]}</button>`).join('');
near=false;close();size();run()}

// chizish: tugunlar va chiziqlar joyini yangilash
function paint(){const f=far();
for(const n of Object.values(N)){n.dx=f&&n.k==='b'?SHIFT[n.id]:0;
n.el.setAttribute('transform',`translate(${n.x+n.dx} ${n.y})${f&&n.k!=='l'?` scale(${n.k==='b'?1.65:n.k==='c'?1.25:1.18})`:''}`)}
E.forEach(e=>{const a=N[e[0]],b=N[e[1]],ax=a.x+a.dx,bx=b.x+b.dx,c=e[2]?0:.07,dx=bx-ax,dy=b.y-a.y;
e[6].setAttribute('d',`M${ax} ${a.y}Q${(ax+bx)/2-dy*c} ${(a.y+b.y)/2+dx*c} ${bx} ${b.y}`);
if(e[7]){e[7].setAttribute('x',(ax+bx)/2+e[4]);e[7].setAttribute('y',(a.y+b.y)/2+e[5]+10)}});
if(cur)place()}
// prujina: har bir tugun oʻz joyiga qaytadi, qoʻshnilari ortidan ergashadi
function step(){let m=0;
for(const n of Object.values(N))if(n!==hold){n.fx=(n.hx-n.x)*.05;n.fy=(n.hy-n.y)*.05}
if(hold)E.forEach(e=>{for(const [a,b] of [[N[e[0]],N[e[1]]],[N[e[1]],N[e[0]]]])if(a!==hold){a.fx+=(b.x-b.hx-a.x+a.hx)*.05;a.fy+=(b.y-b.hy-a.y+a.hy)*.05}});
for(const n of Object.values(N))if(n!==hold){n.vx=(n.vx+n.fx)*.8;n.vy=(n.vy+n.fy)*.8;n.x+=n.vx;n.y+=n.vy;m=Math.max(m,Math.abs(n.vx)+Math.abs(n.vy)+Math.abs(n.hx-n.x)*.1)}
if(m<.03&&!hold){for(const n of Object.values(N)){n.x=n.hx;n.y=n.hy;n.vx=n.vy=0}raf=0}else raf=requestAnimationFrame(step);
paint()}
const run=()=>{if(calm&&!hold){for(const n of Object.values(N)){n.x=n.hx;n.y=n.hy}paint()}else if(!raf)raf=requestAnimationFrame(step)};

const fit=()=>g.querySelectorAll('.bk').forEach(b=>{const w=8+Math.max(...[...b.parentNode.querySelectorAll('.h')].map(t=>t.getComputedTextLength()));if(w>8){b.setAttribute('width',w);b.setAttribute('x',-w/2)}});
function size(){const s=small(),W=$('map').clientWidth;if(!s)near=false;
box.style.width=(s&&near?860:W)+'px';
scr.style.maxHeight=s&&near?'600px':'';
$('map').classList.toggle('near',s&&near);g.classList.toggle('far',far());
if(!far())fit();paint()}
const K=()=>box.clientWidth/1100;
// telefonda: sohaga yaqinlashish
function center(n,top){const k=K();scr.scrollTo({left:n.hx*k-scr.clientWidth/2,top:n.hy*k-(top||scr.clientHeight/2),behavior:'auto'})}
const tell=()=>{if(parent!==self)parent.postMessage({goyaHeight:Math.ceil(document.body.getBoundingClientRect().height)},'*')};

const press=i=>[...$('qs').children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
function light(set,sel){g.classList.toggle('dim',!!set);
for(const n of Object.values(N)){n.el.classList.toggle('on',!!set&&set.has(n.id));n.el.classList.toggle('sel',n.id===sel)}
E.forEach(e=>{const on=!!set&&set.has(e[0])&&set.has(e[1])&&(!sel||e[0]===sel||e[1]===sel);e[6].classList.toggle('on',on);e[7]?.classList.toggle('on',on)})}
function close(){cur=null;card.hidden=true;box.style.paddingBottom='';light(null);press(-1);tell()}
// izoh kartasi: bosilgan gʻoyaning aynan tagida
function place(){const n=N[cur],k=K(),v=scr.clientWidth,w=Math.min(340,v-24),lo=scr.scrollLeft+12,hi=scr.scrollLeft+v-w-12,
x=n.x*k,y=(n.y+(n.k==='l'?64:n.k==='c'?100:37))*k+12,l=Math.max(lo,Math.min(hi,x-w/2));
card.style.width=w+'px';card.style.left=l+'px';card.style.top=y+'px';card.style.setProperty('--ax',Math.max(20,Math.min(w-22,x-l))+'px')}
function room(){const over=card.offsetTop+card.offsetHeight+16-g.getBoundingClientRect().height;box.style.paddingBottom=over>0?over+'px':'';tell()}
function go(k){if(topic!==k){draw(k);try{history.replaceState(null,'','#'+k)}catch(_){}}document.querySelector('header').scrollIntoView({block:'nearest'})}
function open(id){const n=N[id];if(n.k==='o')return go(id);
if(small()&&!near){near=true;size()}
const k=E.filter(e=>e[0]===id||e[1]===id).map(e=>[e[0]===id?e[1]:e[0],e[2]]);
cur=id;press(-1);light(new Set([id,...k.map(a=>a[0])]),id);
card.innerHTML=`<button class="cl" aria-label="Yopish">×</button><h2>${n.en}</h2><p class="u">${n.uz}</p><p class="t">${n.t}</p>${n.ph?`<p class="ph">Inshoda ishlating: <b>${n.ph}</b></p>`:''}<h3>Bogʻlangan gʻoyalar</h3>`+k.map(a=>`<button class="go" data-go="${a[0]}"><b>${N[a[0]].en}</b> · ${a[1]||N[a[0]].uz}</button>`).join('');
card.hidden=false;box.style.paddingBottom='';
if(small())center(n,90);place();room();if(small()){center(n,90);place()}
const r=card.getBoundingClientRect(),q=n.el.getBoundingClientRect();
if(q.top<0||r.bottom>innerHeight)scrollBy({top:q.top<0||r.bottom-q.top>innerHeight?q.top-16:r.bottom-innerHeight+16,behavior:calm?'auto':'smooth'})}

let down=null,moved=false;
const pt=e=>{const r=g.getBoundingClientRect();return[(e.clientX-r.left)*1100/r.width,(e.clientY-r.top)*1100/r.width]};
g.addEventListener('pointerdown',e=>{moved=false;const x=e.target.closest('.n');if(!x||e.pointerType==='touch'||e.button)return;down=[N[x.id.slice(2)],e.clientX,e.clientY]});
addEventListener('pointermove',e=>{if(!down)return;if(!moved&&Math.hypot(e.clientX-down[1],e.clientY-down[2])<5)return;moved=true;hold=down[0];[hold.x,hold.y]=pt(e);if(calm)paint();else run()});
addEventListener('pointerup',()=>{down=null;if(hold){hold=null;run()}});
g.addEventListener('click',e=>{if(moved){moved=false;return}const x=e.target.closest('.n'),id=x&&x.id.slice(2);if(id&&id!==cur)open(id);else close()});
g.addEventListener('keydown',e=>{const x=e.target.closest('.n');if(x&&(e.key==='Enter'||e.key===' ')){e.preventDefault();open(x.id.slice(2))}});
addEventListener('keydown',e=>{if(e.key==='Escape'&&cur){const f=N[cur].el;close();f.focus({preventScroll:true})}});
card.addEventListener('click',e=>{if(e.target.closest('.cl'))return close();const b=e.target.closest('[data-go]');if(b)open(b.dataset.go)});
scr.addEventListener('scroll',()=>{if(cur)place()});
$('zoom').addEventListener('click',()=>{near=false;close();size();tell()});
$('tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b)go(b.dataset.t)});
$('qs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const i=+b.id.slice(1),was=b.getAttribute('aria-pressed')==='true';close();if(was)return;
const ids=T[topic].q[i][2].split(' ');if(small()){near=true;size();center(N[ids[0]])}
light(new Set(['core',...ids]));press(i);$('map').scrollIntoView({block:'start',behavior:calm?'auto':'smooth'})});
const route=()=>{const k=location.hash.slice(1);draw(T[k]?k:'education')};
addEventListener('hashchange',()=>{if(location.hash.slice(1)!==topic)route()});
let lastW=0;const ro=new ResizeObserver(()=>{const w=$('map').clientWidth;if(w!==lastW){lastW=w;size();if(cur){place();room()}}tell()});
route();ro.observe($('map'));document.fonts?.ready.then(()=>{if(!far())fit();tell()});
}
