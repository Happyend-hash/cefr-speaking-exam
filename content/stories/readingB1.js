/**
 * Reading B1 (Jamshid, 2026-12-13): 36 original informational passages in the style of IELTS
 * Reading Passage 1 — Education, Technology, Environment, Health, Work, Crime and other useful topics —
 * so students learn about the world and gather ideas for their essays. 3 a week over 12 weeks.
 * Each passage: text, topic vocabulary (highlighted in the text: `marks`), an idea bank for essays,
 * `gloss` (an Uzbek meaning for every word, shown when the student taps it) and 10 questions:
 * True / False / Not Given (`answer` T | F | NG), multiple choice (`answer` = option index; the site
 * shuffles them) and sentence completion (typed; `answer` alternatives split by |).
 * 8/10 (80%) passes. The answers never leave the server.
 * Made by tools/reading/build.py from tools/reading/src/B1-*.txt — edit those, then build again.
 */
export const READING_B1 = [
 {
  "n": 1,
  "week": 1,
  "topic": "Health",
  "title": "How habits are made",
  "gapWords": 2,
  "text": [
   "Around forty percent of what we do every day is not the result of a conscious decision, according to some researchers, but of habit. We brush our teeth, check our phones and take the same route to school without really thinking about it. Habits save the brain a great deal of energy, but they can also trap us in behaviour we would like to change.",
   "Scientists describe a habit as a loop with three parts. First comes a cue: a trigger that tells the brain to start the behaviour, such as a time of day, a place, a feeling or the people around us. Then comes the routine, the behaviour itself. Finally, there is a reward, something pleasant that makes the brain want to repeat the loop. For example, feeling bored (cue) may lead us to open social media (routine), where we get a little burst of entertainment (reward). After many repetitions, the cue alone is enough to start the routine automatically.",
   "How long does it take to form a new habit? A popular claim says twenty-one days, but research does not support it. In a well-known study at University College London, volunteers chose a simple healthy behaviour, such as drinking a glass of water after breakfast or going for a run before dinner, and repeated it every day. On average, it took sixty-six days before the behaviour felt automatic, but the range was huge: from eighteen days for some people to more than two hundred for others. The study also found that missing a single day did not seriously damage the process.",
   "Understanding the loop helps us to change habits. Experts suggest several strategies. To build a good habit, make the cue obvious: if you want to read more, put a book on your pillow. Make the routine easy at first: read just two pages. Attach the new habit to an old one, a technique sometimes called \"habit stacking\": \"After I make my morning tea, I will write three sentences in English.\" And reward yourself, even with something small.",
   "To break a bad habit, do the opposite. Make the cue invisible, for instance by keeping your phone in another room while you study. Make the routine harder: log out of apps, so that opening them takes effort. Many experts also recommend replacing a bad habit rather than simply trying to stop it, because the cue and the need for a reward remain. Someone who snacks when stressed might go for a short walk instead.",
   "Finally, researchers emphasise identity. People who say \"I am a reader\" or \"I am someone who exercises\" tend to keep their habits longer than people who say \"I am trying to read more\". Every small action, repeated, becomes a vote for the kind of person we want to be."
  ],
  "words": [
   {
    "en": "conscious",
    "uz": "ongli"
   },
   {
    "en": "habit",
    "uz": "odat"
   },
   {
    "en": "route",
    "uz": "yo‘nalish, yo‘l"
   },
   {
    "en": "trap",
    "uz": "tuzoqqa tushirmoq"
   },
   {
    "en": "loop",
    "uz": "halqa, aylana"
   },
   {
    "en": "cue",
    "uz": "signal, turtki"
   },
   {
    "en": "trigger",
    "uz": "qo‘zg‘atuvchi"
   },
   {
    "en": "routine",
    "uz": "odatiy harakat"
   },
   {
    "en": "reward",
    "uz": "mukofot"
   },
   {
    "en": "burst",
    "uz": "qisqa portlash, to‘lqin"
   },
   {
    "en": "repetition",
    "uz": "takror"
   },
   {
    "en": "claim",
    "uz": "da’vo"
   },
   {
    "en": "range",
    "uz": "oraliq, diapazon"
   },
   {
    "en": "process",
    "uz": "jarayon"
   },
   {
    "en": "strategy",
    "uz": "strategiya"
   },
   {
    "en": "obvious",
    "uz": "aniq, ko‘zga tashlanadigan"
   },
   {
    "en": "attach",
    "uz": "biriktirmoq"
   },
   {
    "en": "technique",
    "uz": "usul"
   },
   {
    "en": "emphasise",
    "uz": "ta’kidlamoq"
   },
   {
    "en": "identity",
    "uz": "shaxsiyat, o‘zlik"
   }
  ],
  "marks": [
   {
    "f": "repetitions",
    "uz": "takror",
    "en": "repetition"
   },
   {
    "f": "strategies",
    "uz": "strategiya",
    "en": "strategy"
   },
   {
    "f": "conscious",
    "uz": "ongli",
    "en": "conscious"
   },
   {
    "f": "technique",
    "uz": "usul",
    "en": "technique"
   },
   {
    "f": "emphasise",
    "uz": "ta’kidlamoq",
    "en": "emphasise"
   },
   {
    "f": "identity",
    "uz": "shaxsiyat, o‘zlik",
    "en": "identity"
   },
   {
    "f": "trigger",
    "uz": "qo‘zg‘atuvchi",
    "en": "trigger"
   },
   {
    "f": "routine",
    "uz": "odatiy harakat",
    "en": "routine"
   },
   {
    "f": "process",
    "uz": "jarayon",
    "en": "process"
   },
   {
    "f": "obvious",
    "uz": "aniq, ko‘zga tashlanadigan",
    "en": "obvious"
   },
   {
    "f": "habits",
    "uz": "odat",
    "en": "habit"
   },
   {
    "f": "reward",
    "uz": "mukofot",
    "en": "reward"
   },
   {
    "f": "attach",
    "uz": "biriktirmoq",
    "en": "attach"
   },
   {
    "f": "habit",
    "uz": "odat",
    "en": "habit"
   },
   {
    "f": "route",
    "uz": "yo‘nalish, yo‘l",
    "en": "route"
   },
   {
    "f": "burst",
    "uz": "qisqa portlash, to‘lqin",
    "en": "burst"
   },
   {
    "f": "claim",
    "uz": "da’vo",
    "en": "claim"
   },
   {
    "f": "range",
    "uz": "oraliq, diapazon",
    "en": "range"
   },
   {
    "f": "trap",
    "uz": "tuzoqqa tushirmoq",
    "en": "trap"
   },
   {
    "f": "loop",
    "uz": "halqa, aylana",
    "en": "loop"
   },
   {
    "f": "cue",
    "uz": "signal, turtki",
    "en": "cue"
   }
  ],
  "ideas": [
   {
    "label": "How habits work",
    "text": "cue → routine → reward; after many repetitions the cue alone starts the routine."
   },
   {
    "label": "Research",
    "text": "on average sixty-six days to make a habit automatic (range eighteen to more than two hundred); missing one day is not a disaster."
   },
   {
    "label": "Building good habits",
    "text": "obvious cue, easy routine, habit stacking, small rewards."
   },
   {
    "label": "Breaking bad habits",
    "text": "hide the cue, make the routine harder, replace the habit; think of your identity."
   }
  ],
  "gloss": {
   "around": "atrofida",
   "forty": "qirq",
   "percent": "foiz",
   "of": "…ning",
   "what": "nima",
   "we": "biz",
   "do": "qilmoq",
   "every": "har bir",
   "day": "kun",
   "is": "bo‘lmoq (…dir)",
   "not": "emas",
   "the": "(aniq artikl)",
   "result": "natijalanmoq / natija",
   "a": "bitta, bir (artikl)",
   "conscious": "ongli",
   "decision": "qaror",
   "according": "(according to — …ga ko‘ra)",
   "to": "…ga",
   "some": "ba’zi; biroz",
   "researchers": "tadqiqotchi",
   "but": "lekin",
   "habit": "odat",
   "brush": "cho‘tka",
   "our": "bizning",
   "teeth": "tishlar",
   "check": "tekshirmoq",
   "phones": "telefon",
   "and": "va",
   "take": "olmoq",
   "same": "bir xil",
   "route": "yo‘nalish, yo‘l",
   "school": "maktab",
   "without": "…siz",
   "really": "haqiqiy",
   "thinking": "o‘ylamoq",
   "about": "haqida; taxminan",
   "it": "u (narsa)",
   "habits": "odat",
   "save": "tejamoq; qutqarmoq",
   "brain": "miya",
   "great": "katta, ajoyib",
   "deal": "bitim; muomala qilmoq",
   "energy": "energiya",
   "they": "ular",
   "can": "…a olmoq",
   "also": "ham, shuningdek",
   "trap": "tuzoqqa tushirmoq",
   "us": "bizni",
   "in": "…da, ichida",
   "behaviour": "xulq-atvor",
   "would": "…ardi",
   "like": "kabi; yoqtirmoq",
   "change": "o‘zgarmoq; o‘zgarish",
   "scientists": "olim",
   "describe": "tasvirlamoq",
   "as": "…dek; sifatida",
   "loop": "halqa, aylana",
   "with": "bilan",
   "three": "uch",
   "parts": "qism",
   "first": "birinchi; avval",
   "comes": "kelmoq",
   "cue": "signal, turtki",
   "trigger": "qo‘zg‘atuvchi",
   "that": "u; bu; …ki",
   "tells": "aytmoq",
   "start": "boshlamoq",
   "such": "shunday",
   "time": "vaqt; marta",
   "place": "joy",
   "feeling": "tuyg‘u, his",
   "or": "yoki",
   "people": "odamlar",
   "then": "keyin; o‘shanda",
   "routine": "odatiy harakat",
   "itself": "o‘zini",
   "finally": "nihoyat; oxir-oqibat",
   "there": "u yerda; (there is/are) bor",
   "reward": "mukofot",
   "something": "nimadir",
   "pleasant": "yoqimli",
   "makes": "qilmoq, yasamoq",
   "want": "xohlamoq",
   "repeat": "takrorlamoq",
   "for": "uchun",
   "example": "misol",
   "bored": "zeriktirmoq",
   "may": "…ishi mumkin",
   "lead": "olib kelmoq (lead to — …ga olib kelmoq)",
   "open": "ochmoq; ochiq",
   "social": "ijtimoiy",
   "media": "ommaviy axborot vositalari",
   "where": "qayerda",
   "get": "olmoq; bo‘lib qolmoq",
   "little": "kichik; oz",
   "burst": "qisqa portlash, to‘lqin",
   "entertainment": "ko‘ngil ochish",
   "after": "keyin",
   "many": "ko‘p",
   "repetitions": "takror",
   "alone": "yolg‘iz",
   "enough": "yetarli",
   "automatically": "avtomatik ravishda",
   "how": "qanday; qancha",
   "long": "uzun; uzoq",
   "does": "qilmoq",
   "form": "shakl; tur",
   "new": "yangi",
   "popular": "mashhur, sevimli",
   "claim": "da’vo",
   "says": "aytmoq",
   "twenty": "yigirma",
   "one": "bir",
   "days": "kun",
   "research": "tadqiqot",
   "support": "qo‘llab- quvvatlamoq / qo‘llab-quvvatlash",
   "well": "yaxshi",
   "known": "ma’lum, taniqli",
   "study": "o‘qimoq; tadqiqot",
   "at": "…da",
   "university": "universitet",
   "college": "kollej, universitet",
   "london": "London",
   "volunteers": "ko‘ngilli",
   "chose": "tanladi",
   "simple": "oddiy",
   "healthy": "sog‘lom",
   "drinking": "ichmoq",
   "glass": "stakan; shisha",
   "water": "suv",
   "breakfast": "nonushta",
   "going": "borayotgan",
   "run": "yugurmoq",
   "before": "oldin",
   "dinner": "kechki ovqat",
   "repeated": "takrorlamoq",
   "on": "…da, ustida",
   "average": "o‘rtacha",
   "took": "oldi",
   "sixty": "oltmish",
   "six": "olti",
   "felt": "his qildi",
   "automatic": "avtomatik",
   "range": "oraliq, diapazon",
   "was": "edi",
   "huge": "ulkan",
   "from": "…dan",
   "eighteen": "o‘n sakkiz",
   "more": "ko‘proq",
   "than": "…dan (ko‘ra)",
   "two": "ikki",
   "hundred": "yuz",
   "others": "boshqa",
   "found": "topdi",
   "missing": "o‘tkazib yubormoq",
   "single": "bitta, yagona",
   "did": "qildi",
   "seriously": "jiddiy",
   "damage": "zarar",
   "process": "jarayon",
   "understanding": "tushunmoq",
   "helps": "yordam bermoq; yordam",
   "experts": "mutaxassis",
   "suggest": "taklif qilmoq",
   "several": "bir nechta",
   "strategies": "strategiya",
   "build": "qurmoq",
   "good": "yaxshi",
   "make": "qilmoq, yasamoq",
   "obvious": "aniq, ko‘zga tashlanadigan",
   "if": "agar",
   "you": "sen, siz",
   "read": "o‘qimoq",
   "put": "qo‘ymoq",
   "book": "kitob",
   "your": "sening, sizning",
   "pillow": "yostiq",
   "easy": "oson",
   "just": "shunchaki; hozirgina",
   "pages": "sahifa",
   "attach": "biriktirmoq",
   "an": "bitta, bir (artikl)",
   "old": "eski; qari",
   "technique": "usul",
   "sometimes": "ba’zan",
   "called": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "stacking": "uyum",
   "i": "men",
   "my": "mening",
   "morning": "ertalab",
   "tea": "choy",
   "will": "…adi (kelasi zamon)",
   "write": "yozmoq",
   "sentences": "gap",
   "english": "ingliz (tili)",
   "yourself": "o‘zing, o‘zingiz",
   "even": "hatto",
   "small": "kichik",
   "break": "sinmoq; tanaffus",
   "bad": "yomon",
   "opposite": "qarama-qarshi",
   "invisible": "ko‘rinmas",
   "instance": "misol; holat",
   "by": "tomonidan; yonida",
   "keeping": "saqlamoq",
   "phone": "telefon",
   "another": "boshqa bir",
   "room": "xona",
   "while": "…ayotganda",
   "harder": "qiyin; qattiq",
   "log": "yo‘g‘on yog‘och bo‘lagi",
   "out": "tashqariga",
   "apps": "ilova, dastur",
   "so": "shuning uchun; shunday",
   "opening": "ochmoq; ochiq",
   "them": "ularni",
   "takes": "olmoq",
   "effort": "harakat, zahmat",
   "recommend": "tavsiya qilmoq",
   "replacing": "almashtirmoq",
   "rather": "ancha; afzal ko‘rmoq",
   "simply": "oddiygina",
   "trying": "harakat qilmoq",
   "stop": "to‘xtatmoq; to‘xtamoq",
   "because": "chunki",
   "need": "kerak bo‘lmoq",
   "remain": "qolmoq",
   "someone": "kimdir",
   "who": "kim",
   "snacks": "yengil tamaddi; tamaddi qilmoq",
   "when": "qachon; …ganda",
   "stressed": "stress, zo‘riqish",
   "might": "…ishi mumkin",
   "go": "bormoq",
   "short": "qisqa",
   "walk": "yurmoq; sayr",
   "instead": "o‘rniga",
   "emphasise": "ta’kidlamoq",
   "identity": "shaxsiyat, o‘zlik",
   "say": "aytmoq",
   "am": "bo‘lmoq (…dir)",
   "reader": "o‘quvchi (o‘qiydigan odam)",
   "exercises": "mashq qilmoq / mashq",
   "tend": "moyil bo‘lmoq",
   "keep": "saqlamoq",
   "their": "ularning",
   "longer": "uzun; uzoq",
   "action": "harakat",
   "becomes": "bo‘lib qolmoq",
   "vote": "ovoz bermoq / ovoz",
   "kind": "tur (a kind of — …ning bir turi); mehribon",
   "person": "odam, shaxs",
   "be": "bo‘lmoq (…dir)"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Some researchers say around forty percent of our daily actions are habits.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "The cue is the last part of the habit loop.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Research supports the idea that a habit takes twenty-one days to form.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Missing one day seriously damaged the process of forming a habit.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Most volunteers in the London study chose to exercise.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "What is \"habit stacking\"?",
    "options": [
     "doing many habits at the same time",
     "attaching a new habit to an old one",
     "breaking a bad habit"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why do experts recommend replacing a bad habit instead of just stopping it?",
    "options": [
     "It is quicker.",
     "The cue and the need for a reward remain.",
     "It needs no effort."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "On average, it took ___ days before the behaviour felt automatic.",
    "answer": "sixty-six|66"
   },
   {
    "type": "gap",
    "q": "To read more, put a book on your ___ .",
    "answer": "pillow"
   },
   {
    "type": "gap",
    "q": "Researchers emphasise the importance of ___ .",
    "answer": "identity"
   }
  ],
  "length": 467
 },
 {
  "n": 2,
  "week": 1,
  "topic": "Education",
  "title": "The flipped classroom",
  "gapWords": 2,
  "text": [
   "In a traditional lesson, the teacher explains new material in class, and students practise at home through homework. In a \"flipped classroom\", this order is reversed. Students watch short video lectures or read materials at home before the lesson, and class time is used for activities that would normally be homework: solving problems, discussing ideas and working on projects, with the teacher there to help.",
   "The idea became popular in the late 2000s, when two chemistry teachers in the United States, Jonathan Bergmann and Aaron Sams, began recording their lessons for students who had missed classes. They noticed that all their students found the videos useful, and they started to wonder: if students could watch the explanation at home, what could they do with the extra time in class?",
   "Supporters argue that the flipped model makes better use of the most valuable resource in a school: the teacher's time with students. In a traditional class, the teacher talks and many students listen passively, while the difficult part, applying the knowledge, happens at home, often when nobody can help. In a flipped class, students can pause and replay a video as many times as they need, learning at their own speed. Then, in class, the teacher can move around the room, see exactly who is struggling and give individual help. Many teachers say that their lessons become more active and that they get to know their students better.",
   "Research on flipped classrooms has generally been positive, though not dramatic. Several reviews of many studies have found that students in flipped classes perform slightly better on average than students in traditional classes, especially in subjects such as maths and science. The benefits seem greatest when teachers combine the videos with short quizzes and well-designed group activities.",
   "However, the model has weaknesses. It depends on students actually doing the preparation at home; if they do not watch the videos, the class activities fail. Not every student has a computer and a reliable internet connection at home, which can increase inequality. Making good videos also takes teachers a lot of time, at least in the first year. Some students simply prefer a teacher explaining things live, where they can ask questions immediately.",
   "Because of these problems, many schools use a partly flipped approach: they flip some lessons, often those where students need a lot of practice, and teach others in the traditional way. As one teacher put it, the flipped classroom is not about videos; it is about using class time for the things that students cannot do alone."
  ],
  "words": [
   {
    "en": "flipped classroom",
    "uz": "teskari sinf (ag‘darilgan dars modeli)"
   },
   {
    "en": "material",
    "uz": "material, o‘quv materiali"
   },
   {
    "en": "reverse",
    "uz": "teskari qilmoq"
   },
   {
    "en": "lecture",
    "uz": "ma’ruza"
   },
   {
    "en": "chemistry",
    "uz": "kimyo"
   },
   {
    "en": "record",
    "uz": "yozib olmoq"
   },
   {
    "en": "wonder",
    "uz": "o‘ylab qolmoq"
   },
   {
    "en": "passively",
    "uz": "passiv tarzda"
   },
   {
    "en": "apply",
    "uz": "qo‘llamoq"
   },
   {
    "en": "knowledge",
    "uz": "bilim"
   },
   {
    "en": "pause",
    "uz": "to‘xtatib turmoq"
   },
   {
    "en": "struggle",
    "uz": "qiynalmoq"
   },
   {
    "en": "individual",
    "uz": "alohida, shaxsiy"
   },
   {
    "en": "positive",
    "uz": "ijobiy"
   },
   {
    "en": "slightly",
    "uz": "biroz"
   },
   {
    "en": "inequality",
    "uz": "tengsizlik"
   },
   {
    "en": "live",
    "uz": "jonli (efirda)"
   },
   {
    "en": "partly",
    "uz": "qisman"
   }
  ],
  "marks": [
   {
    "f": "flipped classrooms",
    "uz": "teskari sinf (ag‘darilgan dars modeli)",
    "en": "flipped classroom"
   },
   {
    "f": "flipped classroom",
    "uz": "teskari sinf (ag‘darilgan dars modeli)",
    "en": "flipped classroom"
   },
   {
    "f": "struggling",
    "uz": "qiynalmoq",
    "en": "struggle"
   },
   {
    "f": "individual",
    "uz": "alohida, shaxsiy",
    "en": "individual"
   },
   {
    "f": "inequality",
    "uz": "tengsizlik",
    "en": "inequality"
   },
   {
    "f": "materials",
    "uz": "material, o‘quv materiali",
    "en": "material"
   },
   {
    "f": "chemistry",
    "uz": "kimyo",
    "en": "chemistry"
   },
   {
    "f": "recording",
    "uz": "yozib olmoq",
    "en": "record"
   },
   {
    "f": "passively",
    "uz": "passiv tarzda",
    "en": "passively"
   },
   {
    "f": "knowledge",
    "uz": "bilim",
    "en": "knowledge"
   },
   {
    "f": "material",
    "uz": "material, o‘quv materiali",
    "en": "material"
   },
   {
    "f": "reversed",
    "uz": "teskari qilmoq",
    "en": "reverse"
   },
   {
    "f": "lectures",
    "uz": "ma’ruza",
    "en": "lecture"
   },
   {
    "f": "applying",
    "uz": "qo‘llamoq",
    "en": "apply"
   },
   {
    "f": "positive",
    "uz": "ijobiy",
    "en": "positive"
   },
   {
    "f": "slightly",
    "uz": "biroz",
    "en": "slightly"
   },
   {
    "f": "wonder",
    "uz": "o‘ylab qolmoq",
    "en": "wonder"
   },
   {
    "f": "partly",
    "uz": "qisman",
    "en": "partly"
   },
   {
    "f": "pause",
    "uz": "to‘xtatib turmoq",
    "en": "pause"
   },
   {
    "f": "live",
    "uz": "jonli (efirda)",
    "en": "live"
   }
  ],
  "ideas": [
   {
    "label": "What it is",
    "text": "students watch explanations at home; class time is used for practice, discussion and projects."
   },
   {
    "label": "Advantages",
    "text": "better use of the teacher's time; students learn at their own speed; individual help in class; more active lessons."
   },
   {
    "label": "Research",
    "text": "slightly better results on average, especially in maths and science, with quizzes and good group work."
   },
   {
    "label": "Disadvantages",
    "text": "depends on home preparation; not all students have internet (inequality); videos take time to make."
   }
  ],
  "gloss": {
   "in": "…da, ichida",
   "a": "bitta, bir (artikl)",
   "traditional": "an’anaviy",
   "lesson": "dars",
   "the": "(aniq artikl)",
   "teacher": "o‘qituvchi",
   "explains": "tushuntirmoq",
   "new": "yangi",
   "material": "material, o‘quv materiali",
   "class": "sinf; dars",
   "and": "va",
   "students": "o‘quvchi, talaba",
   "practise": "mashq qilmoq",
   "at": "…da",
   "home": "uy",
   "through": "orqali",
   "homework": "uy vazifasi",
   "flipped": "ag‘darmoq",
   "classroom": "sinf xonasi",
   "this": "bu",
   "order": "buyurtma qilmoq; tartib",
   "is": "bo‘lmoq (…dir)",
   "reversed": "teskari qilmoq",
   "watch": "tomosha qilmoq",
   "short": "qisqa",
   "video": "video",
   "lectures": "ma’ruza",
   "or": "yoki",
   "read": "o‘qimoq",
   "materials": "material, o‘quv materiali",
   "before": "oldin",
   "time": "vaqt; marta",
   "used": "ishlatmoq",
   "for": "uchun",
   "activities": "faoliyat, mashg‘ulot",
   "that": "u; bu; …ki",
   "would": "…ardi",
   "normally": "odatiy; normal",
   "be": "bo‘lmoq (…dir)",
   "solving": "hal qilmoq",
   "problems": "muammo",
   "discussing": "muhokama qilmoq",
   "ideas": "g‘oya, fikr",
   "working": "ishlamoq; ish",
   "on": "…da, ustida",
   "projects": "loyiha",
   "with": "bilan",
   "there": "u yerda; (there is/are) bor",
   "to": "…ga",
   "help": "yordam bermoq; yordam",
   "idea": "g‘oya, fikr",
   "became": "bo‘lib qoldi",
   "popular": "mashhur, sevimli",
   "late": "kech",
   "s": "(1990s — 1990-yillar)",
   "when": "qachon; …ganda",
   "two": "ikki",
   "chemistry": "kimyo",
   "teachers": "o‘qituvchi",
   "united": "birlashgan",
   "states": "shtat; davlat",
   "jonathan": "Jonatan (ism)",
   "bergmann": "Bergman (familiya)",
   "aaron": "Aaron (ism)",
   "sams": "Sems (familiya)",
   "began": "boshladi",
   "recording": "yozib olmoq",
   "their": "ularning",
   "lessons": "dars",
   "who": "kim",
   "had": "ega edi",
   "missed": "o‘tkazib yubormoq",
   "classes": "sinf; dars",
   "they": "ular",
   "noticed": "payqamoq / e’lon",
   "all": "hamma, barcha",
   "found": "topdi",
   "videos": "video",
   "useful": "foydali",
   "started": "boshlamoq",
   "wonder": "o‘ylab qolmoq",
   "if": "agar",
   "could": "…a olardi",
   "explanation": "tushuntirish",
   "what": "nima",
   "do": "qilmoq",
   "extra": "qo‘shimcha",
   "supporters": "tarafdor",
   "argue": "bahslashmoq",
   "model": "model, nusxa",
   "makes": "qilmoq, yasamoq",
   "better": "yaxshiroq",
   "use": "ishlatmoq",
   "of": "…ning",
   "most": "eng ko‘p; ko‘pchilik",
   "valuable": "qimmatli / foydali",
   "resource": "resurs; manba",
   "school": "maktab",
   "teacher's": "o‘qituvchi",
   "talks": "muzokaralar",
   "many": "ko‘p",
   "listen": "tinglamoq",
   "passively": "passiv tarzda",
   "while": "…ayotganda",
   "difficult": "qiyin",
   "part": "qism",
   "applying": "qo‘llamoq",
   "knowledge": "bilim",
   "happens": "sodir bo‘lmoq",
   "often": "tez-tez",
   "nobody": "hech kim",
   "can": "…a olmoq",
   "pause": "to‘xtatib turmoq",
   "replay": "qayta ijro etmoq",
   "as": "…dek; sifatida",
   "times": "Tim (ism)",
   "need": "kerak bo‘lmoq",
   "learning": "o‘rganmoq",
   "own": "o‘z",
   "speed": "tezlik",
   "then": "keyin; o‘shanda",
   "move": "harakatlanmoq; ko‘chmoq",
   "around": "atrofida",
   "room": "xona",
   "see": "ko‘rmoq",
   "exactly": "aniq",
   "struggling": "qiynalmoq",
   "give": "bermoq",
   "individual": "alohida, shaxsiy",
   "say": "aytmoq",
   "become": "bo‘lib qolmoq",
   "more": "ko‘proq",
   "active": "faol",
   "get": "olmoq; bo‘lib qolmoq",
   "know": "bilmoq",
   "research": "tadqiqot",
   "classrooms": "sinf xonasi",
   "has": "ega bo‘lmoq",
   "generally": "umuman olganda",
   "been": "bo‘lgan",
   "positive": "ijobiy",
   "though": "garchi; bo‘lsa-da",
   "not": "emas",
   "dramatic": "dramatik, keskin",
   "several": "bir nechta",
   "reviews": "taqriz, sharh",
   "studies": "o‘qimoq; tadqiqot",
   "have": "ega bo‘lmoq",
   "perform": "ijro etmoq",
   "slightly": "biroz",
   "average": "o‘rtacha",
   "than": "…dan (ko‘ra)",
   "especially": "ayniqsa",
   "subjects": "fan, mavzu",
   "such": "shunday",
   "maths": "matematika",
   "science": "fan",
   "benefits": "foyda ko‘rmoq / foyda",
   "seem": "ko‘rinmoq",
   "greatest": "katta, ajoyib",
   "combine": "birlashtirmoq",
   "quizzes": "qisqa test",
   "well": "yaxshi",
   "designed": "loyihalashtirmoq / dizayn",
   "group": "guruh",
   "however": "biroq",
   "weaknesses": "zaif jihat",
   "it": "u (narsa)",
   "depends": "bog‘liq bo‘lmoq",
   "actually": "aslida",
   "doing": "qilayotgan",
   "preparation": "tayyorgarlik",
   "fail": "yiqilmoq, muvaffaqiyatsizlikka uchramoq",
   "every": "har bir",
   "student": "o‘quvchi, talaba",
   "computer": "kompyuter",
   "reliable": "ishonchli",
   "internet": "internet",
   "connection": "aloqa, bog‘lanish",
   "which": "qaysi",
   "increase": "oshish",
   "inequality": "tengsizlik",
   "making": "qilmoq, yasamoq",
   "good": "yaxshi",
   "also": "ham, shuningdek",
   "takes": "olmoq",
   "lot": "ko‘p (a lot of)",
   "least": "eng kami",
   "first": "birinchi; avval",
   "year": "yil",
   "some": "ba’zi; biroz",
   "simply": "oddiygina",
   "prefer": "afzal ko‘rmoq",
   "explaining": "tushuntirmoq",
   "things": "narsa",
   "live": "jonli (efirda)",
   "where": "qayerda",
   "ask": "so‘ramoq",
   "questions": "savol",
   "immediately": "darhol",
   "because": "chunki",
   "these": "bular",
   "schools": "maktab",
   "partly": "qisman",
   "approach": "yaqinlashmoq",
   "flip": "ag‘darmoq",
   "those": "ular, o‘shalar",
   "practice": "amaliyot, mashq",
   "teach": "o‘rgatmoq",
   "others": "boshqa",
   "way": "yo‘l; usul",
   "one": "bir",
   "put": "qo‘ymoq",
   "about": "haqida; taxminan",
   "using": "ishlatmoq",
   "cannot": "…a olmaydi",
   "alone": "yolg‘iz"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "In a flipped classroom, students watch explanations before the lesson.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Bergmann and Sams were maths teachers.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Bergmann and Sams first made videos for students who had missed classes.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Most schools in the United States now use flipped classrooms.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Research shows that flipped classes produce dramatically better results.",
    "answer": "F"
   },
   {
    "type": "mc",
    "q": "Why can teachers give more individual help in a flipped classroom?",
    "options": [
     "They have fewer students.",
     "They can move around the room while students practise.",
     "They do not need to prepare."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What is one weakness of the flipped model?",
    "options": [
     "Students cannot pause videos.",
     "It depends on students doing the preparation at home.",
     "It is only useful for science."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Supporters say the teacher's time is the school's most valuable ___ .",
    "answer": "resource"
   },
   {
    "type": "gap",
    "q": "The benefits seem greatest with short quizzes and well-designed group ___ .",
    "answer": "activities"
   },
   {
    "type": "gap",
    "q": "Not every student has a reliable internet ___ at home.",
    "answer": "connection"
   }
  ],
  "length": 426
 },
 {
  "n": 3,
  "week": 1,
  "topic": "Environment",
  "title": "The wolves that changed a river",
  "gapWords": 2,
  "text": [
   "In 1995, scientists released fourteen grey wolves into Yellowstone National Park in the United States. Wolves had lived there for thousands of years, but by the 1920s people had hunted them until none were left. Almost seventy years later, their return became one of the most famous experiments in modern ecology, and it showed how much one species can shape an entire ecosystem.",
   "Without wolves, the number of elk, a large kind of deer, had grown enormously. The elk ate young trees and bushes, especially along the rivers, where willows and aspens struggled to grow. With fewer plants, many birds lost places to nest, and beavers, which depend on willows for food and for building their dams, almost disappeared from parts of the park.",
   "When the wolves came back, they began to hunt elk. But researchers believe that the wolves changed the elk's behaviour as well as their numbers. Elk started to avoid open valleys and river banks, where they could easily be attacked, and spent less time eating in one place. In some areas, young trees began to grow again. With more willows, beavers returned and built new dams, which created ponds and wetlands for fish, frogs and birds. Wolves also left the remains of their prey, which fed bears, eagles and ravens.",
   "This chain of effects, starting from a predator at the top of the food chain, is called a trophic cascade. Some writers even claimed that the wolves \"changed the rivers\", because healthier plants held the riverbanks in place and reduced erosion.",
   "Scientists now warn that the story is more complicated than the popular version. Other factors also affected the elk population, including hunting by people outside the park, harsh winters and bears and cougars, which also hunt elk calves. In many places, the trees recovered only partly. Still, most ecologists agree that bringing back wolves played an important role in making Yellowstone's ecosystem more balanced.",
   "The Yellowstone experiment encouraged a wider movement called rewilding: restoring natural processes by bringing back missing species, from beavers in Britain to bison in Europe. Rewilding is not always popular. Farmers worry that wolves will kill their sheep and cattle, and some local people fear the animals. Successful projects usually involve paying farmers for lost animals and finding ways for people and wildlife to share the land.",
   "The lesson from Yellowstone is that nature is a network. When we remove one important piece, the effects can spread in ways nobody expected, and sometimes putting that piece back can begin to heal the whole system."
  ],
  "words": [
   {
    "en": "release",
    "uz": "qo‘yib yubormoq"
   },
   {
    "en": "ecology",
    "uz": "ekologiya"
   },
   {
    "en": "species",
    "uz": "tur (biologik)"
   },
   {
    "en": "shape",
    "uz": "shakllantirmoq"
   },
   {
    "en": "entire",
    "uz": "butun"
   },
   {
    "en": "elk",
    "uz": "bug‘u (katta kiyik)"
   },
   {
    "en": "bush",
    "uz": "buta"
   },
   {
    "en": "willow",
    "uz": "tol"
   },
   {
    "en": "beaver",
    "uz": "qunduz"
   },
   {
    "en": "avoid",
    "uz": "qochmoq, chetlab o‘tmoq"
   },
   {
    "en": "pond",
    "uz": "hovuz, ko‘lmak"
   },
   {
    "en": "wetland",
    "uz": "botqoqlik"
   },
   {
    "en": "remains",
    "uz": "qoldiqlar"
   },
   {
    "en": "prey",
    "uz": "o‘lja"
   },
   {
    "en": "predator",
    "uz": "yirtqich"
   },
   {
    "en": "trophic cascade",
    "uz": "trofik kaskad (oziq zanjiri ta’siri)"
   },
   {
    "en": "erosion",
    "uz": "eroziya"
   },
   {
    "en": "population",
    "uz": "populyatsiya, son"
   },
   {
    "en": "recover",
    "uz": "tiklanmoq"
   },
   {
    "en": "rewilding",
    "uz": "yovvoyilikni tiklash"
   },
   {
    "en": "restore",
    "uz": "tiklamoq"
   },
   {
    "en": "cattle",
    "uz": "qoramol"
   },
   {
    "en": "wildlife",
    "uz": "yovvoyi tabiat"
   },
   {
    "en": "heal",
    "uz": "davolamoq, tuzatmoq"
   }
  ],
  "marks": [
   {
    "f": "trophic cascade",
    "uz": "trofik kaskad (oziq zanjiri ta’siri)",
    "en": "trophic cascade"
   },
   {
    "f": "population",
    "uz": "populyatsiya, son",
    "en": "population"
   },
   {
    "f": "recovered",
    "uz": "tiklanmoq",
    "en": "recover"
   },
   {
    "f": "rewilding",
    "uz": "yovvoyilikni tiklash",
    "en": "rewilding"
   },
   {
    "f": "restoring",
    "uz": "tiklamoq",
    "en": "restore"
   },
   {
    "f": "released",
    "uz": "qo‘yib yubormoq",
    "en": "release"
   },
   {
    "f": "wetlands",
    "uz": "botqoqlik",
    "en": "wetland"
   },
   {
    "f": "predator",
    "uz": "yirtqich",
    "en": "predator"
   },
   {
    "f": "wildlife",
    "uz": "yovvoyi tabiat",
    "en": "wildlife"
   },
   {
    "f": "ecology",
    "uz": "ekologiya",
    "en": "ecology"
   },
   {
    "f": "species",
    "uz": "tur (biologik)",
    "en": "species"
   },
   {
    "f": "willows",
    "uz": "tol",
    "en": "willow"
   },
   {
    "f": "beavers",
    "uz": "qunduz",
    "en": "beaver"
   },
   {
    "f": "remains",
    "uz": "qoldiqlar",
    "en": "remains"
   },
   {
    "f": "erosion",
    "uz": "eroziya",
    "en": "erosion"
   },
   {
    "f": "entire",
    "uz": "butun",
    "en": "entire"
   },
   {
    "f": "bushes",
    "uz": "buta",
    "en": "bush"
   },
   {
    "f": "cattle",
    "uz": "qoramol",
    "en": "cattle"
   },
   {
    "f": "shape",
    "uz": "shakllantirmoq",
    "en": "shape"
   },
   {
    "f": "avoid",
    "uz": "qochmoq, chetlab o‘tmoq",
    "en": "avoid"
   },
   {
    "f": "ponds",
    "uz": "hovuz, ko‘lmak",
    "en": "pond"
   },
   {
    "f": "prey",
    "uz": "o‘lja",
    "en": "prey"
   },
   {
    "f": "heal",
    "uz": "davolamoq, tuzatmoq",
    "en": "heal"
   },
   {
    "f": "elk",
    "uz": "bug‘u (katta kiyik)",
    "en": "elk"
   }
  ],
  "ideas": [
   {
    "label": "Story",
    "text": "wolves returned to Yellowstone in 1995; elk changed behaviour; trees, beavers, birds and fish came back — a trophic cascade."
   },
   {
    "label": "Complication",
    "text": "hunting, winters, bears and cougars also affected elk; the recovery was only partial."
   },
   {
    "label": "Rewilding",
    "text": "bringing back missing species (beavers in Britain, bison in Europe)."
   },
   {
    "label": "Problems and solutions",
    "text": "farmers fear losses — pay for lost animals, help people and wildlife share land."
   }
  ],
  "gloss": {
   "in": "…da, ichida",
   "scientists": "olim",
   "released": "qo‘yib yubormoq",
   "fourteen": "o‘n to‘rt",
   "grey": "kulrang",
   "wolves": "bo‘ri",
   "into": "ichiga",
   "yellowstone": "Yelloustoun (AQShdagi milliy bog‘)",
   "national": "milliy",
   "park": "bog‘",
   "the": "(aniq artikl)",
   "united": "birlashgan",
   "states": "shtat; davlat",
   "had": "ega edi",
   "lived": "yashamoq",
   "there": "u yerda; (there is/are) bor",
   "for": "uchun",
   "thousands": "ming",
   "of": "…ning",
   "years": "yil",
   "but": "lekin",
   "by": "tomonidan; yonida",
   "s": "(1990s — 1990-yillar)",
   "people": "odamlar",
   "hunted": "ov qilmoq",
   "them": "ularni",
   "until": "…gacha",
   "none": "hech biri",
   "were": "edi",
   "left": "qoldirdi; chap",
   "almost": "deyarli",
   "seventy": "yetmish",
   "later": "keyinroq",
   "their": "ularning",
   "return": "qaytmoq",
   "became": "bo‘lib qoldi",
   "one": "bir",
   "most": "eng ko‘p; ko‘pchilik",
   "famous": "taniqli, mashhur",
   "experiments": "tajriba o‘tkazmoq / tajriba",
   "modern": "zamonaviy",
   "ecology": "ekologiya",
   "and": "va",
   "it": "u (narsa)",
   "showed": "ko‘rsatmoq",
   "how": "qanday; qancha",
   "much": "ko‘p",
   "species": "tur (biologik)",
   "can": "…a olmoq",
   "shape": "shakllantirmoq",
   "an": "bitta, bir (artikl)",
   "entire": "butun",
   "ecosystem": "ekotizim",
   "without": "…siz",
   "number": "raqam; son",
   "elk": "bug‘u (katta kiyik)",
   "a": "bitta, bir (artikl)",
   "large": "katta",
   "kind": "tur (a kind of — …ning bir turi); mehribon",
   "deer": "bug‘u",
   "grown": "o‘sgan",
   "enormously": "ulkan",
   "ate": "yedi",
   "young": "yosh",
   "trees": "daraxt",
   "bushes": "buta",
   "especially": "ayniqsa",
   "along": "bo‘ylab",
   "rivers": "daryo",
   "where": "qayerda",
   "willows": "tol",
   "aspens": "tog‘terak",
   "struggled": "kurashmoq",
   "to": "…ga",
   "grow": "o‘smoq",
   "with": "bilan",
   "fewer": "oz",
   "plants": "o‘simlik; ekmoq",
   "many": "ko‘p",
   "birds": "qush",
   "lost": "yo‘qotdi; adashgan",
   "places": "joy",
   "nest": "uya",
   "beavers": "qunduz",
   "which": "qaysi",
   "depend": "bog‘liq bo‘lmoq",
   "on": "…da, ustida",
   "food": "ovqat",
   "building": "bino",
   "dams": "to‘g‘on",
   "disappeared": "g‘oyib bo‘lmoq",
   "from": "…dan",
   "parts": "qism",
   "when": "qachon; …ganda",
   "came": "keldi",
   "back": "orqaga; qaytib",
   "they": "ular",
   "began": "boshladi",
   "hunt": "ov qilmoq",
   "researchers": "tadqiqotchi",
   "believe": "ishonmoq",
   "that": "u; bu; …ki",
   "changed": "o‘zgarmoq; o‘zgarish",
   "elk's": "bug‘u (katta kiyik)",
   "behaviour": "xulq-atvor",
   "as": "…dek; sifatida",
   "well": "yaxshi",
   "numbers": "raqam; son",
   "started": "boshlamoq",
   "avoid": "qochmoq, chetlab o‘tmoq",
   "open": "ochmoq; ochiq",
   "valleys": "vodiy",
   "river": "daryo",
   "banks": "bank",
   "could": "…a olardi",
   "easily": "oson",
   "be": "bo‘lmoq (…dir)",
   "attacked": "hujum qilmoq",
   "spent": "sarfladi",
   "less": "kamroq",
   "time": "vaqt; marta",
   "eating": "yemoq",
   "place": "joy",
   "some": "ba’zi; biroz",
   "areas": "hudud, mintaqa",
   "again": "yana",
   "more": "ko‘proq",
   "returned": "qaytmoq",
   "built": "qurdi",
   "new": "yangi",
   "created": "yaratmoq",
   "ponds": "hovuz, ko‘lmak",
   "wetlands": "botqoqlik",
   "fish": "baliq",
   "frogs": "qurbaqa",
   "also": "ham, shuningdek",
   "remains": "qoldiqlar",
   "prey": "o‘lja",
   "fed": "boqdi, oziqlantirdi",
   "bears": "ko‘tarmoq, chidamoq",
   "eagles": "burgut",
   "ravens": "qarg‘a",
   "this": "bu",
   "chain": "zanjir",
   "effects": "ta’sir, natija",
   "starting": "boshlamoq",
   "predator": "yirtqich",
   "at": "…da",
   "top": "ustki qism, tepa",
   "is": "bo‘lmoq (…dir)",
   "called": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "trophic": "trofik (oziqlanishga oid)",
   "cascade": "kaskad, zanjir",
   "writers": "yozuvchi",
   "even": "hatto",
   "claimed": "da’vo qilmoq",
   "because": "chunki",
   "healthier": "sog‘lom",
   "held": "ushlab turdi",
   "riverbanks": "daryo qirg‘og‘i",
   "reduced": "kamaytirilgan",
   "erosion": "eroziya",
   "now": "hozir",
   "warn": "ogohlantirmoq",
   "story": "hikoya",
   "complicated": "murakkab",
   "than": "…dan (ko‘ra)",
   "popular": "mashhur, sevimli",
   "version": "versiya",
   "other": "boshqa",
   "factors": "omil",
   "affected": "ta’sir qilgan; zarar ko‘rgan",
   "population": "populyatsiya, son",
   "including": "o‘z ichiga olmoq",
   "hunting": "ov qilmoq",
   "outside": "tashqarida",
   "harsh": "qattiq; shafqatsiz",
   "winters": "qish",
   "cougars": "puma",
   "calves": "buzoq; (bug‘u) bolasi",
   "recovered": "tiklanmoq",
   "only": "faqat",
   "partly": "qisman",
   "still": "hali ham",
   "ecologists": "ekolog",
   "agree": "rozi bo‘lmoq",
   "bringing": "olib kelmoq",
   "played": "o‘ynamoq",
   "important": "muhim",
   "role": "rol; vazifa",
   "making": "qilmoq, yasamoq",
   "yellowstone's": "Yelloustoun (AQShdagi milliy bog‘)",
   "balanced": "muvozanatli",
   "experiment": "tajriba o‘tkazmoq / tajriba",
   "encouraged": "rag‘batlantirmoq",
   "wider": "engli; keng",
   "movement": "harakat",
   "rewilding": "yovvoyilikni tiklash",
   "restoring": "tiklamoq",
   "natural": "tabiiy",
   "processes": "jarayon",
   "missing": "o‘tkazib yubormoq",
   "britain": "Britaniya",
   "bison": "bizon (yovvoyi buqa)",
   "europe": "Yevropa",
   "not": "emas",
   "always": "doim",
   "farmers": "dehqon",
   "worry": "xavotirlanmoq",
   "will": "…adi (kelasi zamon)",
   "kill": "o‘ldirmoq",
   "sheep": "qo‘y",
   "cattle": "qoramol",
   "local": "mahalliy",
   "fear": "qo‘rquv; qo‘rqmoq",
   "animals": "hayvon",
   "successful": "muvaffaqiyatli",
   "projects": "loyiha",
   "usually": "odatda",
   "involve": "o‘z ichiga olmoq, jalb qilmoq",
   "paying": "to‘lamoq",
   "finding": "aniqlangan natija",
   "ways": "yo‘l; usul",
   "wildlife": "yovvoyi tabiat",
   "share": "bo‘lishmoq",
   "land": "yer, quruqlik",
   "lesson": "dars",
   "nature": "tabiat",
   "network": "tarmoq, aloqalar tizimi",
   "we": "biz",
   "remove": "olib tashlamoq",
   "piece": "bo‘lak",
   "spread": "tarqalish",
   "nobody": "hech kim",
   "expected": "kutilgan",
   "sometimes": "ba’zan",
   "putting": "qo‘ymoq",
   "begin": "boshlamoq",
   "heal": "davolamoq, tuzatmoq",
   "whole": "butun",
   "system": "tizim"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Fourteen wolves were released in Yellowstone in 1995.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Wolves had disappeared from Yellowstone by the 1920s.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Without wolves, the number of elk fell sharply.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Beavers returned because there were more willows.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Most farmers near Yellowstone support the wolves.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "What do scientists now say about the popular story?",
    "options": [
     "It is completely false.",
     "It is more complicated, because other factors also affected the elk.",
     "Wolves were the only reason trees grew."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What do successful rewilding projects usually involve?",
    "options": [
     "moving farmers away",
     "paying farmers for lost animals",
     "keeping wolves in cages"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "A chain of effects starting from a top predator is called a trophic ___ .",
    "answer": "cascade"
   },
   {
    "type": "gap",
    "q": "Healthier plants held the riverbanks in place and reduced ___ .",
    "answer": "erosion"
   },
   {
    "type": "gap",
    "q": "In Europe, rewilding has brought back ___ .",
    "answer": "bison"
   }
  ],
  "length": 422
 },
 {
  "n": 4,
  "week": 2,
  "topic": "Technology",
  "title": "Cars without drivers",
  "gapWords": 2,
  "text": [
   "In several cities in the United States and China, you can now order a taxi that arrives with nobody in the driver's seat. The car drives itself through traffic, stops at red lights, lets pedestrians cross and takes you to your destination. Self-driving cars, once science fiction, have become a real, if still limited, part of city life.",
   "Autonomous vehicles use a combination of sensors to understand the world around them. Cameras recognise traffic lights, signs and road markings. Radar measures the distance and speed of other vehicles, even in rain or fog. Many cars also use lidar, which sends out millions of laser pulses per second and creates a detailed three-dimensional map of the surroundings. Powerful computers running artificial intelligence combine all this information and decide, many times every second, how to steer, accelerate and brake.",
   "Engineers often describe self-driving technology in six levels, from level 0, where a human does everything, to level 5, where the car can drive anywhere, in any conditions, without a human. Most new cars today have level 1 or 2 features, such as cruise control that keeps a safe distance or systems that help keep the car in its lane, but the driver must still pay attention at all times. The robotaxis operating in some cities are level 4: they drive completely on their own, but only in specific areas that have been carefully mapped.",
   "The main argument for self-driving cars is safety. More than a million people die on the world's roads every year, and most crashes are caused by human error: drivers who are tired, distracted, drunk or simply driving too fast. A computer never gets tired or checks its phone. Supporters also point to other benefits: elderly and disabled people who cannot drive could travel independently, and cities might need fewer parking spaces if cars could drive away and serve other passengers.",
   "But many challenges remain. Self-driving cars still struggle with unusual situations: roadworks, police officers directing traffic by hand, heavy snow or a child running after a ball. When accidents do happen, difficult questions arise: who is responsible — the passenger, the car company or the software developer? There are also concerns about hacking, about the data the cars collect, and about the millions of people who earn a living as drivers.",
   "Experts disagree about how fast the change will come. Some believe self-driving taxis will be common in big cities within ten years; others think that full self-driving everywhere is still decades away. What is clear is that the question is no longer whether cars can drive themselves, but how well, where, and under what rules."
  ],
  "words": [
   {
    "en": "self-driving",
    "uz": "o‘zi boshqariladigan"
   },
   {
    "en": "destination",
    "uz": "manzil"
   },
   {
    "en": "autonomous vehicle",
    "uz": "avtonom transport vositasi"
   },
   {
    "en": "sensor",
    "uz": "sensor, datchik"
   },
   {
    "en": "road marking",
    "uz": "yo‘l chizig‘i"
   },
   {
    "en": "radar",
    "uz": "radar"
   },
   {
    "en": "fog",
    "uz": "tuman"
   },
   {
    "en": "lidar",
    "uz": "lidar (lazerli masofa o‘lchagich)"
   },
   {
    "en": "laser pulse",
    "uz": "lazer impulsi"
   },
   {
    "en": "three-dimensional",
    "uz": "uch o‘lchamli"
   },
   {
    "en": "surroundings",
    "uz": "atrof-muhit"
   },
   {
    "en": "steer",
    "uz": "rul burmoq"
   },
   {
    "en": "accelerate",
    "uz": "tezlashmoq"
   },
   {
    "en": "brake",
    "uz": "tormozlamoq"
   },
   {
    "en": "cruise control",
    "uz": "kruiz-nazorat"
   },
   {
    "en": "lane",
    "uz": "qator, yo‘lak"
   },
   {
    "en": "human error",
    "uz": "inson xatosi"
   },
   {
    "en": "elderly",
    "uz": "keksa"
   },
   {
    "en": "disabled",
    "uz": "nogironligi bor"
   },
   {
    "en": "roadworks",
    "uz": "yo‘l ta’miri"
   },
   {
    "en": "arise",
    "uz": "paydo bo‘lmoq"
   },
   {
    "en": "software developer",
    "uz": "dasturchi"
   },
   {
    "en": "concern",
    "uz": "xavotir"
   },
   {
    "en": "decade",
    "uz": "o‘n yillik"
   }
  ],
  "marks": [
   {
    "f": "autonomous vehicles",
    "uz": "avtonom transport vositasi",
    "en": "autonomous vehicle"
   },
   {
    "f": "software developer",
    "uz": "dasturchi",
    "en": "software developer"
   },
   {
    "f": "three-dimensional",
    "uz": "uch o‘lchamli",
    "en": "three-dimensional"
   },
   {
    "f": "cruise control",
    "uz": "kruiz-nazorat",
    "en": "cruise control"
   },
   {
    "f": "road markings",
    "uz": "yo‘l chizig‘i",
    "en": "road marking"
   },
   {
    "f": "self-driving",
    "uz": "o‘zi boshqariladigan",
    "en": "self-driving"
   },
   {
    "f": "laser pulses",
    "uz": "lazer impulsi",
    "en": "laser pulse"
   },
   {
    "f": "surroundings",
    "uz": "atrof-muhit",
    "en": "surroundings"
   },
   {
    "f": "destination",
    "uz": "manzil",
    "en": "destination"
   },
   {
    "f": "human error",
    "uz": "inson xatosi",
    "en": "human error"
   },
   {
    "f": "accelerate",
    "uz": "tezlashmoq",
    "en": "accelerate"
   },
   {
    "f": "roadworks",
    "uz": "yo‘l ta’miri",
    "en": "roadworks"
   },
   {
    "f": "disabled",
    "uz": "nogironligi bor",
    "en": "disabled"
   },
   {
    "f": "concerns",
    "uz": "xavotir",
    "en": "concern"
   },
   {
    "f": "sensors",
    "uz": "sensor, datchik",
    "en": "sensor"
   },
   {
    "f": "elderly",
    "uz": "keksa",
    "en": "elderly"
   },
   {
    "f": "decades",
    "uz": "o‘n yillik",
    "en": "decade"
   },
   {
    "f": "radar",
    "uz": "radar",
    "en": "radar"
   },
   {
    "f": "lidar",
    "uz": "lidar (lazerli masofa o‘lchagich)",
    "en": "lidar"
   },
   {
    "f": "steer",
    "uz": "rul burmoq",
    "en": "steer"
   },
   {
    "f": "brake",
    "uz": "tormozlamoq",
    "en": "brake"
   },
   {
    "f": "arise",
    "uz": "paydo bo‘lmoq",
    "en": "arise"
   },
   {
    "f": "lane",
    "uz": "qator, yo‘lak",
    "en": "lane"
   },
   {
    "f": "fog",
    "uz": "tuman",
    "en": "fog"
   }
  ],
  "ideas": [
   {
    "label": "How they work",
    "text": "cameras, radar and lidar + artificial intelligence; six levels of automation; robotaxis are level 4."
   },
   {
    "label": "For",
    "text": "safety (most crashes are human error), independence for elderly and disabled people, fewer parking spaces."
   },
   {
    "label": "Against",
    "text": "unusual situations, responsibility in accidents, hacking and data, jobs of drivers."
   },
   {
    "label": "Opinion",
    "text": "the question is no longer whether, but how well, where and under what rules."
   }
  ],
  "gloss": {
   "in": "…da, ichida",
   "several": "bir nechta",
   "cities": "shahar",
   "the": "(aniq artikl)",
   "united": "birlashgan",
   "states": "shtat; davlat",
   "and": "va",
   "china": "Xitoy",
   "you": "sen, siz",
   "can": "…a olmoq",
   "now": "hozir",
   "order": "buyurtma qilmoq; tartib",
   "a": "bitta, bir (artikl)",
   "taxi": "taksi",
   "that": "u; bu; …ki",
   "arrives": "yetib kelmoq",
   "with": "bilan",
   "nobody": "hech kim",
   "driver's": "haydovchi",
   "seat": "o‘rindiq",
   "car": "mashina",
   "drives": "(mashina) haydamoq",
   "itself": "o‘zini",
   "through": "orqali",
   "traffic": "transport harakati, tirbandlik",
   "stops": "to‘xtatmoq; to‘xtamoq",
   "at": "…da",
   "red": "qizil",
   "lights": "yorug‘; yengil",
   "lets": "ruxsat bermoq",
   "pedestrians": "piyodalar",
   "cross": "kesib o‘tmoq; xoch",
   "takes": "olmoq",
   "to": "…ga",
   "your": "sening, sizning",
   "destination": "manzil",
   "self": "o‘zi (self-service — o‘z-o‘ziga xizmat)",
   "driving": "(mashina) haydamoq",
   "cars": "mashina",
   "once": "bir marta",
   "science": "fan",
   "fiction": "badiiy adabiyot",
   "have": "ega bo‘lmoq",
   "become": "bo‘lib qolmoq",
   "real": "haqiqiy",
   "if": "agar",
   "still": "hali ham",
   "limited": "cheklamoq / chegara",
   "part": "qism",
   "of": "…ning",
   "city": "shahar",
   "life": "hayot",
   "autonomous": "mustaqil, o‘z-o‘zini boshqaradigan",
   "vehicles": "transport vositasi",
   "use": "ishlatmoq",
   "combination": "kombinatsiya",
   "sensors": "sensor, datchik",
   "understand": "tushunmoq",
   "world": "dunyo",
   "around": "atrofida",
   "them": "ularni",
   "cameras": "kamera",
   "recognise": "tanimoq",
   "signs": "belgi; ishora",
   "road": "yo‘l",
   "markings": "belgi, chiziq",
   "radar": "radar",
   "measures": "o‘lchamoq",
   "distance": "masofa",
   "speed": "tezlik",
   "other": "boshqa",
   "even": "hatto",
   "rain": "yomg‘ir",
   "or": "yoki",
   "fog": "tuman",
   "many": "ko‘p",
   "also": "ham, shuningdek",
   "lidar": "lidar (lazerli masofa o‘lchagich)",
   "which": "qaysi",
   "sends": "yubormoq",
   "out": "tashqariga",
   "millions": "million",
   "laser": "lazer",
   "pulses": "tomir urishi",
   "per": "har bir; ...ga",
   "second": "ikkinchi; soniya",
   "creates": "yaratmoq",
   "detailed": "tafsilot",
   "three": "uch",
   "dimensional": "o‘lchamli",
   "map": "xarita",
   "surroundings": "atrof-muhit",
   "powerful": "kuchli",
   "computers": "kompyuter",
   "running": "yugurmoq",
   "artificial": "sun’iy",
   "intelligence": "aql-zakovat",
   "combine": "birlashtirmoq",
   "all": "hamma, barcha",
   "this": "bu",
   "information": "ma’lumot",
   "decide": "qaror qilmoq",
   "times": "Tim (ism)",
   "every": "har bir",
   "how": "qanday; qancha",
   "steer": "rul burmoq",
   "accelerate": "tezlashmoq",
   "brake": "tormozlamoq",
   "engineers": "muhandis",
   "often": "tez-tez",
   "describe": "tasvirlamoq",
   "technology": "texnologiya",
   "six": "olti",
   "levels": "daraja",
   "from": "…dan",
   "level": "daraja",
   "where": "qayerda",
   "human": "inson",
   "does": "qilmoq",
   "everything": "hamma narsa",
   "drive": "(mashina) haydamoq",
   "anywhere": "istalgan joyda",
   "any": "har qanday; biror",
   "conditions": "holat; shart",
   "without": "…siz",
   "most": "eng ko‘p; ko‘pchilik",
   "new": "yangi",
   "today": "bugun",
   "features": "xususiyatlar",
   "such": "shunday",
   "as": "…dek; sifatida",
   "cruise": "dengiz sayohati, kruiz",
   "control": "nazorat",
   "keeps": "saqlamoq",
   "safe": "xavfsiz",
   "systems": "tizim",
   "help": "yordam bermoq; yordam",
   "keep": "saqlamoq",
   "its": "uning",
   "lane": "qator, yo‘lak",
   "but": "lekin",
   "driver": "haydovchi",
   "must": "…ishi shart",
   "pay": "to‘lamoq",
   "attention": "e’tibor",
   "robotaxis": "robotaksi",
   "operating": "boshqarmoq, ishlatmoq",
   "some": "ba’zi; biroz",
   "are": "bo‘lmoq (…dir)",
   "they": "ular",
   "completely": "butunlay",
   "on": "…da, ustida",
   "their": "ularning",
   "own": "o‘z",
   "only": "faqat",
   "specific": "aniq; muayyan",
   "areas": "hudud, mintaqa",
   "been": "bo‘lgan",
   "carefully": "ehtiyotkorlik bilan",
   "mapped": "xarita",
   "main": "asosiy",
   "argument": "bahs, tortishuv",
   "for": "uchun",
   "is": "bo‘lmoq (…dir)",
   "safety": "xavfsizlik",
   "more": "ko‘proq",
   "than": "…dan (ko‘ra)",
   "million": "million",
   "people": "odamlar",
   "die": "vafot etmoq",
   "world's": "dunyo",
   "roads": "yo‘l",
   "year": "yil",
   "crashes": "to‘qnashmoq, halokatga uchramoq",
   "caused": "sabab bo‘lmoq / sabab",
   "by": "tomonidan; yonida",
   "error": "xato",
   "drivers": "haydovchi",
   "who": "kim",
   "tired": "charchagan",
   "distracted": "chalg‘itmoq",
   "drunk": "mast",
   "simply": "oddiygina",
   "too": "ham; juda (ortiqcha)",
   "fast": "tez",
   "computer": "kompyuter",
   "never": "hech qachon",
   "gets": "olmoq; bo‘lib qolmoq",
   "checks": "tekshirmoq",
   "phone": "telefon",
   "supporters": "tarafdor",
   "point": "nuqta; point out — ta’kidlamoq",
   "benefits": "foyda ko‘rmoq / foyda",
   "elderly": "keksa",
   "disabled": "nogironligi bor",
   "cannot": "…a olmaydi",
   "could": "…a olardi",
   "travel": "sayohat qilmoq",
   "independently": "mustaqil",
   "might": "…ishi mumkin",
   "need": "kerak bo‘lmoq",
   "fewer": "oz",
   "parking": "bog‘",
   "spaces": "bo‘sh joy; makon",
   "away": "uzoqqa",
   "serve": "xizmat qilmoq",
   "passengers": "yo‘lovchi",
   "challenges": "da’vat qilmoq / qiyin vazifa",
   "remain": "qolmoq",
   "struggle": "kurashmoq",
   "unusual": "g‘ayrioddiy",
   "situations": "vaziyat, holat",
   "roadworks": "yo‘l ta’miri",
   "police": "politsiya",
   "officers": "xodim, ofitser",
   "directing": "yo‘naltirmoq",
   "hand": "qo‘l",
   "heavy": "og‘ir",
   "snow": "qor yog‘moq",
   "child": "bola",
   "after": "keyin",
   "ball": "to‘p",
   "when": "qachon; …ganda",
   "accidents": "tasodifiy hodisa, avariya",
   "do": "qilmoq",
   "happen": "sodir bo‘lmoq",
   "difficult": "qiyin",
   "questions": "savol",
   "arise": "paydo bo‘lmoq",
   "responsible": "mas’ul",
   "passenger": "yo‘lovchi",
   "company": "kompaniya",
   "software": "dasturiy ta’minot",
   "developer": "ishlab chiqaruvchi, dasturchi",
   "there": "u yerda; (there is/are) bor",
   "concerns": "xavotir",
   "about": "haqida; taxminan",
   "hacking": "buzib kirmoq (kompyuterga); qirqmoq",
   "data": "ma’lumotlar",
   "collect": "to‘plamoq",
   "earn": "pul topmoq",
   "living": "yashamoq",
   "experts": "mutaxassis",
   "disagree": "rozi bo‘lmaslik",
   "change": "o‘zgarmoq; o‘zgarish",
   "will": "…adi (kelasi zamon)",
   "come": "kelmoq",
   "believe": "ishonmoq",
   "taxis": "taksi",
   "be": "bo‘lmoq (…dir)",
   "common": "keng tarqalgan; odatiy",
   "big": "katta",
   "within": "ichida; davomida",
   "ten": "o‘n",
   "years": "yil",
   "others": "boshqa",
   "think": "o‘ylamoq",
   "full": "to‘la",
   "everywhere": "hamma joyda",
   "decades": "o‘n yillik",
   "what": "nima",
   "clear": "aniq, tushunarli",
   "question": "savol",
   "no": "yo‘q; hech",
   "longer": "uzun; uzoq",
   "whether": "...mi yoki yo‘qmi",
   "themselves": "o‘zlarini",
   "well": "yaxshi",
   "under": "ostida",
   "rules": "qoida"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Self-driving taxis already operate in some cities in the United States and China.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Radar stops working in rain or fog.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Most new cars today are level 4.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Robotaxis can only drive in areas that have been carefully mapped.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Self-driving cars are cheaper to buy than normal cars.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "Why do supporters say self-driving cars are safer?",
    "options": [
     "They drive more slowly.",
     "Most crashes are caused by human error.",
     "They have more airbags."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Which situation do self-driving cars still find difficult?",
    "options": [
     "driving on a motorway",
     "a police officer directing traffic by hand",
     "stopping at red lights"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Lidar creates a detailed three-dimensional ___ of the surroundings.",
    "answer": "map"
   },
   {
    "type": "gap",
    "q": "More than a ___ people die on the world's roads every year.",
    "answer": "million"
   },
   {
    "type": "gap",
    "q": "Some experts think full self-driving everywhere is still ___ away.",
    "answer": "decades"
   }
  ],
  "length": 439
 },
 {
  "n": 5,
  "week": 2,
  "topic": "Work",
  "title": "Digital nomads",
  "gapWords": 2,
  "text": [
   "Imagine working on your laptop from a café in Lisbon in the morning, a beach in Bali in the afternoon, or a mountain village in Georgia for a few months. For a growing number of people, this is not a holiday dream but everyday life. They are called digital nomads: people who use technology to work remotely while travelling from place to place.",
   "Digital nomads were a small group until the early 2020s, when the pandemic forced millions of office workers to work from home. Many companies discovered that remote work was possible, and many employees discovered that if they could work from home, they could also work from anywhere with a good internet connection. Today, digital nomads include software developers, designers, writers, online teachers, marketers and people who run their own online businesses.",
   "Countries have noticed. Dozens of governments, from Estonia and Portugal to Indonesia and the United Arab Emirates, now offer special \"digital nomad visas\" that allow foreigners to live in the country for a year or more while working for companies abroad. Their reasoning is simple: nomads usually earn foreign salaries but spend their money locally, on rent, food, transport and entertainment.",
   "The lifestyle has obvious attractions: freedom, adventure, new cultures and often a lower cost of living than at home. Nomads often say they feel more creative and motivated when their surroundings change.",
   "However, the reality is not always as glamorous as the photos on social media. Working across time zones can mean meetings at midnight. Reliable internet is not available everywhere. Moving frequently can be lonely; friendships are often short, and it is hard to build a community. Many nomads struggle with practical issues such as health insurance, taxes and banking, because the rules of different countries do not always fit their situation.",
   "There are also concerns about the effect on local people. In some popular destinations, such as Lisbon or Mexico City, the arrival of many well-paid foreigners has pushed up rents, making it harder for local residents to afford housing in their own neighbourhoods. Some cities are now discussing how to balance the economic benefits with the needs of the people who live there permanently.",
   "For most nomads, the lifestyle is a stage rather than a permanent choice. Surveys suggest that many travel for a few years and then settle in one place, often keeping the habit of working remotely. The digital nomad trend may be most important not because of the beach photos, but because it has shown how much our idea of \"the workplace\" has changed."
  ],
  "words": [
   {
    "en": "digital nomad",
    "uz": "raqamli ko‘chmanchi"
   },
   {
    "en": "remotely",
    "uz": "masofadan turib"
   },
   {
    "en": "pandemic",
    "uz": "pandemiya"
   },
   {
    "en": "force",
    "uz": "majburlamoq"
   },
   {
    "en": "marketer",
    "uz": "marketolog"
   },
   {
    "en": "dozens",
    "uz": "o‘nlab"
   },
   {
    "en": "visa",
    "uz": "viza"
   },
   {
    "en": "foreigner",
    "uz": "chet ellik"
   },
   {
    "en": "reasoning",
    "uz": "mulohaza, asos"
   },
   {
    "en": "rent",
    "uz": "ijara haqi"
   },
   {
    "en": "lifestyle",
    "uz": "turmush tarzi"
   },
   {
    "en": "adventure",
    "uz": "sarguzasht"
   },
   {
    "en": "motivated",
    "uz": "rag‘batlangan"
   },
   {
    "en": "glamorous",
    "uz": "jozibali, hashamatli"
   },
   {
    "en": "time zone",
    "uz": "vaqt mintaqasi"
   },
   {
    "en": "frequently",
    "uz": "tez-tez"
   },
   {
    "en": "issue",
    "uz": "masala, muammo"
   },
   {
    "en": "resident",
    "uz": "aholi, yashovchi"
   },
   {
    "en": "afford",
    "uz": "qurbi yetmoq"
   },
   {
    "en": "neighbourhood",
    "uz": "mahalla, tuman"
   },
   {
    "en": "permanently",
    "uz": "doimiy"
   },
   {
    "en": "stage",
    "uz": "bosqich"
   },
   {
    "en": "settle",
    "uz": "o‘rnashmoq"
   },
   {
    "en": "trend",
    "uz": "tendensiya"
   }
  ],
  "marks": [
   {
    "f": "digital nomads",
    "uz": "raqamli ko‘chmanchi",
    "en": "digital nomad"
   },
   {
    "f": "neighbourhoods",
    "uz": "mahalla, tuman",
    "en": "neighbourhood"
   },
   {
    "f": "digital nomad",
    "uz": "raqamli ko‘chmanchi",
    "en": "digital nomad"
   },
   {
    "f": "permanently",
    "uz": "doimiy",
    "en": "permanently"
   },
   {
    "f": "foreigners",
    "uz": "chet ellik",
    "en": "foreigner"
   },
   {
    "f": "time zones",
    "uz": "vaqt mintaqasi",
    "en": "time zone"
   },
   {
    "f": "frequently",
    "uz": "tez-tez",
    "en": "frequently"
   },
   {
    "f": "marketers",
    "uz": "marketolog",
    "en": "marketer"
   },
   {
    "f": "reasoning",
    "uz": "mulohaza, asos",
    "en": "reasoning"
   },
   {
    "f": "lifestyle",
    "uz": "turmush tarzi",
    "en": "lifestyle"
   },
   {
    "f": "adventure",
    "uz": "sarguzasht",
    "en": "adventure"
   },
   {
    "f": "motivated",
    "uz": "rag‘batlangan",
    "en": "motivated"
   },
   {
    "f": "glamorous",
    "uz": "jozibali, hashamatli",
    "en": "glamorous"
   },
   {
    "f": "residents",
    "uz": "aholi, yashovchi",
    "en": "resident"
   },
   {
    "f": "remotely",
    "uz": "masofadan turib",
    "en": "remotely"
   },
   {
    "f": "pandemic",
    "uz": "pandemiya",
    "en": "pandemic"
   },
   {
    "f": "forced",
    "uz": "majburlamoq",
    "en": "force"
   },
   {
    "f": "dozens",
    "uz": "o‘nlab",
    "en": "dozens"
   },
   {
    "f": "issues",
    "uz": "masala, muammo",
    "en": "issue"
   },
   {
    "f": "afford",
    "uz": "qurbi yetmoq",
    "en": "afford"
   },
   {
    "f": "settle",
    "uz": "o‘rnashmoq",
    "en": "settle"
   },
   {
    "f": "visas",
    "uz": "viza",
    "en": "visa"
   },
   {
    "f": "rents",
    "uz": "ijara haqi",
    "en": "rent"
   },
   {
    "f": "stage",
    "uz": "bosqich",
    "en": "stage"
   },
   {
    "f": "trend",
    "uz": "tendensiya",
    "en": "trend"
   },
   {
    "f": "rent",
    "uz": "ijara haqi",
    "en": "rent"
   }
  ],
  "ideas": [
   {
    "label": "What",
    "text": "people who work remotely while travelling; the number grew after the pandemic."
   },
   {
    "label": "Governments",
    "text": "digital nomad visas (Estonia, Portugal, Indonesia, UAE) because nomads spend foreign salaries locally."
   },
   {
    "label": "Advantages",
    "text": "freedom, adventure, cultures, lower cost of living, creativity."
   },
   {
    "label": "Problems",
    "text": "time zones, internet, loneliness, insurance and taxes; higher rents for local residents."
   }
  ],
  "gloss": {
   "imagine": "tasavvur qilmoq",
   "working": "ishlamoq; ish",
   "on": "…da, ustida",
   "your": "sening, sizning",
   "laptop": "noutbuk",
   "from": "…dan",
   "a": "bitta, bir (artikl)",
   "café": "kafe",
   "in": "…da, ichida",
   "lisbon": "Lissabon",
   "the": "(aniq artikl)",
   "morning": "ertalab",
   "beach": "sohil; plyaj",
   "bali": "Bali (orol)",
   "afternoon": "tushdan keyin",
   "or": "yoki",
   "mountain": "tog‘",
   "village": "qishloq",
   "georgia": "Gruziya",
   "for": "uchun",
   "few": "oz",
   "months": "oy",
   "growing": "o‘smoq",
   "number": "raqam; son",
   "of": "…ning",
   "people": "odamlar",
   "this": "bu",
   "is": "bo‘lmoq (…dir)",
   "not": "emas",
   "holiday": "ta’til, bayram",
   "dream": "orzu, tush",
   "but": "lekin",
   "everyday": "kundalik, oddiy",
   "life": "hayot",
   "they": "ular",
   "are": "bo‘lmoq (…dir)",
   "called": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "digital": "raqamli",
   "nomads": "ko‘chmanchi",
   "who": "kim",
   "use": "ishlatmoq",
   "technology": "texnologiya",
   "to": "…ga",
   "work": "ishlamoq; ish",
   "remotely": "masofadan turib",
   "while": "…ayotganda",
   "travelling": "sayohat qilmoq",
   "place": "joy",
   "were": "edi",
   "small": "kichik",
   "group": "guruh",
   "until": "…gacha",
   "early": "erta",
   "s": "(1990s — 1990-yillar)",
   "when": "qachon; …ganda",
   "pandemic": "pandemiya",
   "forced": "majburlamoq",
   "millions": "million",
   "office": "ofis",
   "workers": "ishchi",
   "home": "uy",
   "many": "ko‘p",
   "companies": "kompaniya",
   "discovered": "kashf qilmoq",
   "that": "u; bu; …ki",
   "remote": "olis, chekka",
   "was": "edi",
   "possible": "mumkin",
   "and": "va",
   "employees": "xodim",
   "if": "agar",
   "could": "…a olardi",
   "also": "ham, shuningdek",
   "anywhere": "istalgan joyda",
   "with": "bilan",
   "good": "yaxshi",
   "internet": "internet",
   "connection": "aloqa, bog‘lanish",
   "today": "bugun",
   "include": "o‘z ichiga olmoq",
   "software": "dasturiy ta’minot",
   "developers": "ishlab chiqaruvchi, dasturchi",
   "designers": "dizayner",
   "writers": "yozuvchi",
   "online": "onlayn, internetda",
   "teachers": "o‘qituvchi",
   "marketers": "marketolog",
   "run": "yugurmoq",
   "their": "ularning",
   "own": "o‘z",
   "businesses": "biznes, tijorat",
   "countries": "mamlakat",
   "have": "ega bo‘lmoq",
   "noticed": "payqamoq / e’lon",
   "dozens": "o‘nlab",
   "governments": "hukumat",
   "estonia": "Estoniya",
   "portugal": "Portugaliya",
   "indonesia": "Indoneziya",
   "united": "birlashgan",
   "arab": "arab",
   "emirates": "amirliklar (Birlashgan Arab Amirliklari)",
   "now": "hozir",
   "offer": "taklif qilmoq",
   "special": "maxsus",
   "nomad": "ko‘chmanchi",
   "visas": "viza",
   "allow": "ruxsat bermoq",
   "foreigners": "chet ellik",
   "live": "yashamoq",
   "country": "mamlakat",
   "year": "yil",
   "more": "ko‘proq",
   "abroad": "chet elda / chet elga",
   "reasoning": "mulohaza, asos",
   "simple": "oddiy",
   "usually": "odatda",
   "earn": "pul topmoq",
   "foreign": "chet elga oid",
   "salaries": "maosh",
   "spend": "sarflamoq",
   "money": "pul",
   "locally": "mahalliy",
   "rent": "ijara haqi",
   "food": "ovqat",
   "transport": "transport",
   "entertainment": "ko‘ngil ochish",
   "lifestyle": "turmush tarzi",
   "has": "ega bo‘lmoq",
   "obvious": "aniq, ravshan",
   "attractions": "jozibali tomon",
   "freedom": "erkinlik",
   "adventure": "sarguzasht",
   "new": "yangi",
   "cultures": "madaniyat",
   "often": "tez-tez",
   "lower": "pasaytirmoq; pastki",
   "cost": "turmoq (narxda) / narx",
   "living": "yashamoq",
   "than": "…dan (ko‘ra)",
   "at": "…da",
   "say": "aytmoq",
   "feel": "his qilmoq",
   "creative": "ijodkor",
   "motivated": "rag‘batlangan",
   "surroundings": "atrof, muhit",
   "change": "o‘zgarmoq; o‘zgarish",
   "however": "biroq",
   "reality": "haqiqat, voqelik",
   "always": "doim",
   "as": "…dek; sifatida",
   "glamorous": "jozibali, hashamatli",
   "photos": "surat",
   "social": "ijtimoiy",
   "media": "ommaviy axborot vositalari",
   "across": "bo‘ylab",
   "time": "vaqt; marta",
   "zones": "zona, hudud",
   "can": "…a olmoq",
   "mean": "anglatmoq",
   "meetings": "yig‘ilish",
   "midnight": "yarim tun",
   "reliable": "ishonchli",
   "available": "mavjud; foydalanish mumkin",
   "everywhere": "hamma joyda",
   "moving": "harakatlanmoq; ko‘chmoq",
   "frequently": "tez-tez",
   "be": "bo‘lmoq (…dir)",
   "lonely": "yolg‘iz, tanho",
   "friendships": "do‘stlik",
   "short": "qisqa",
   "it": "u (narsa)",
   "hard": "qiyin; qattiq",
   "build": "qurmoq",
   "community": "jamoa, hamjamiyat",
   "struggle": "kurashmoq",
   "practical": "amaliy, foydali",
   "issues": "masala, muammo",
   "such": "shunday",
   "health": "sog‘liq",
   "insurance": "sug‘urta",
   "taxes": "soliq solmoq / soliq",
   "banking": "bank ishi",
   "because": "chunki",
   "rules": "qoida",
   "different": "turli; farqli",
   "do": "qilmoq",
   "fit": "mos kelmoq",
   "situation": "vaziyat, holat",
   "there": "u yerda; (there is/are) bor",
   "concerns": "tashvish; tashvishga solmoq",
   "about": "haqida; taxminan",
   "effect": "ta’sir, natija",
   "local": "mahalliy",
   "some": "ba’zi; biroz",
   "popular": "mashhur, sevimli",
   "destinations": "manzil",
   "mexico": "Meksika",
   "city": "shahar",
   "arrival": "yetib kelish",
   "well": "yaxshi",
   "paid": "to‘ladi",
   "pushed": "itarib chiqardi, oshirdi",
   "up": "yuqoriga",
   "rents": "ijara haqi",
   "making": "qilmoq, yasamoq",
   "harder": "qiyin; qattiq",
   "residents": "aholi, yashovchi",
   "afford": "qurbi yetmoq",
   "housing": "uy-joy",
   "neighbourhoods": "mahalla, tuman",
   "cities": "shahar",
   "discussing": "muhokama qilmoq",
   "how": "qanday; qancha",
   "balance": "muvozanat saqlamoq / muvozanat",
   "economic": "iqtisodiy",
   "benefits": "foyda ko‘rmoq / foyda",
   "needs": "kerak bo‘lmoq",
   "permanently": "doimiy",
   "most": "eng ko‘p; ko‘pchilik",
   "stage": "bosqich",
   "rather": "ancha; afzal ko‘rmoq",
   "permanent": "doimiy",
   "choice": "tanlov",
   "surveys": "so‘rovnoma / tadqiqot",
   "suggest": "taklif qilmoq",
   "travel": "sayohat qilmoq",
   "years": "yil",
   "then": "keyin; o‘shanda",
   "settle": "o‘rnashmoq",
   "one": "bir",
   "keeping": "saqlamoq",
   "habit": "odat",
   "trend": "tendensiya",
   "may": "…ishi mumkin",
   "important": "muhim",
   "shown": "ko‘rsatilgan",
   "much": "ko‘p",
   "our": "bizning",
   "idea": "g‘oya, fikr",
   "workplace": "ish joyi",
   "changed": "o‘zgarmoq; o‘zgarish"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Digital nomads use technology to work while travelling.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "The number of digital nomads fell after the pandemic.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Portugal offers a digital nomad visa.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Most digital nomads are software developers.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Many digital nomads travel for a few years and then settle in one place.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "Why do governments offer digital nomad visas?",
    "options": [
     "Nomads pay high local taxes.",
     "Nomads earn foreign salaries but spend money locally.",
     "Nomads replace local workers."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What problem have some popular destinations had?",
    "options": [
     "too few cafés",
     "higher rents for local residents",
     "slow internet"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Working across time ___ can mean meetings at midnight.",
    "answer": "zones"
   },
   {
    "type": "gap",
    "q": "Many nomads struggle with health ___ , taxes and banking.",
    "answer": "insurance"
   },
   {
    "type": "gap",
    "q": "Rising rents make it harder for local residents to afford ___ .",
    "answer": "housing"
   }
  ],
  "length": 426
 },
 {
  "n": 6,
  "week": 2,
  "topic": "Crime",
  "title": "How DNA solves crimes",
  "gapWords": 2,
  "text": [
   "On a cold morning in 1984, a British scientist named Alec Jeffreys was looking at an X-ray image in his laboratory at the University of Leicester when he noticed something remarkable. The pattern of bands on the image, which came from the DNA of a member of his team's family, was different from everyone else's. He realised that he had found a way to identify individuals from their genetic material. He called it DNA fingerprinting.",
   "DNA is the molecule inside almost every cell of our body that carries the instructions for building and running it. More than ninety-nine percent of human DNA is the same in all people, but certain short sections vary greatly from person to person. By comparing these sections, scientists can tell whether two samples came from the same person. Except for identical twins, the chance of two unrelated people having the same DNA profile is extremely small.",
   "The technique was first used in a criminal case only a few years later. In 1986 and 1987, police in Leicestershire were investigating the murders of two teenage girls. A young man had confessed to one of the crimes, but DNA tests proved that he could not have committed it. The police then took blood samples from thousands of local men. The real killer tried to avoid the test by asking a friend to give a sample in his place, but the trick was discovered, and he was convicted in 1988 — the first person found guilty with the help of DNA evidence.",
   "Since then, DNA analysis has transformed criminal investigations. Tiny amounts of biological material, such as a drop of blood, a hair or skin cells left on a cup, can now be enough to create a profile. Many countries keep national DNA databases of convicted criminals, which allow police to match samples from crime scenes to known offenders.",
   "DNA evidence has also freed innocent people. In the United States, hundreds of prisoners who had been convicted of serious crimes have later been released after DNA tests proved they were innocent. Some had spent decades in prison.",
   "However, DNA is not perfect evidence. Samples can be contaminated if they are not handled carefully. Finding someone's DNA at a crime scene shows that the person, or their DNA, was there at some time, but not necessarily that they committed the crime; DNA can be transferred, for example, by a handshake. There are also debates about privacy: who should be included in national databases, and how long should the information be kept?",
   "For these reasons, courts usually treat DNA as one important piece of evidence among others, not as automatic proof of guilt."
  ],
  "words": [
   {
    "en": "laboratory",
    "uz": "laboratoriya"
   },
   {
    "en": "remarkable",
    "uz": "ajoyib, e’tiborga molik"
   },
   {
    "en": "band",
    "uz": "chiziq, tasma"
   },
   {
    "en": "identify",
    "uz": "aniqlamoq, tanib olmoq"
   },
   {
    "en": "genetic",
    "uz": "genetik"
   },
   {
    "en": "molecule",
    "uz": "molekula"
   },
   {
    "en": "cell",
    "uz": "hujayra"
   },
   {
    "en": "section",
    "uz": "bo‘lak"
   },
   {
    "en": "vary",
    "uz": "farq qilmoq"
   },
   {
    "en": "sample",
    "uz": "namuna"
   },
   {
    "en": "identical twins",
    "uz": "bir xil egizaklar"
   },
   {
    "en": "unrelated",
    "uz": "qarindosh bo‘lmagan"
   },
   {
    "en": "investigate",
    "uz": "tergov qilmoq"
   },
   {
    "en": "murder",
    "uz": "qotillik"
   },
   {
    "en": "confess",
    "uz": "tan olmoq"
   },
   {
    "en": "convict",
    "uz": "aybdor deb topmoq"
   },
   {
    "en": "guilty",
    "uz": "aybdor"
   },
   {
    "en": "transform",
    "uz": "tubdan o‘zgartirmoq"
   },
   {
    "en": "crime scene",
    "uz": "jinoyat joyi"
   },
   {
    "en": "offender",
    "uz": "huquqbuzar"
   },
   {
    "en": "contaminated",
    "uz": "ifloslangan, buzilgan"
   },
   {
    "en": "necessarily",
    "uz": "albatta, majburiy ravishda"
   },
   {
    "en": "debate",
    "uz": "munozara"
   },
   {
    "en": "court",
    "uz": "sud"
   },
   {
    "en": "proof",
    "uz": "dalil, isbot"
   }
  ],
  "marks": [
   {
    "f": "identical twins",
    "uz": "bir xil egizaklar",
    "en": "identical twins"
   },
   {
    "f": "investigating",
    "uz": "tergov qilmoq",
    "en": "investigate"
   },
   {
    "f": "crime scenes",
    "uz": "jinoyat joyi",
    "en": "crime scene"
   },
   {
    "f": "contaminated",
    "uz": "ifloslangan, buzilgan",
    "en": "contaminated"
   },
   {
    "f": "transformed",
    "uz": "tubdan o‘zgartirmoq",
    "en": "transform"
   },
   {
    "f": "crime scene",
    "uz": "jinoyat joyi",
    "en": "crime scene"
   },
   {
    "f": "necessarily",
    "uz": "albatta, majburiy ravishda",
    "en": "necessarily"
   },
   {
    "f": "laboratory",
    "uz": "laboratoriya",
    "en": "laboratory"
   },
   {
    "f": "remarkable",
    "uz": "ajoyib, e’tiborga molik",
    "en": "remarkable"
   },
   {
    "f": "unrelated",
    "uz": "qarindosh bo‘lmagan",
    "en": "unrelated"
   },
   {
    "f": "confessed",
    "uz": "tan olmoq",
    "en": "confess"
   },
   {
    "f": "convicted",
    "uz": "aybdor deb topmoq",
    "en": "convict"
   },
   {
    "f": "offenders",
    "uz": "huquqbuzar",
    "en": "offender"
   },
   {
    "f": "identify",
    "uz": "aniqlamoq, tanib olmoq",
    "en": "identify"
   },
   {
    "f": "molecule",
    "uz": "molekula",
    "en": "molecule"
   },
   {
    "f": "sections",
    "uz": "bo‘lak",
    "en": "section"
   },
   {
    "f": "genetic",
    "uz": "genetik",
    "en": "genetic"
   },
   {
    "f": "samples",
    "uz": "namuna",
    "en": "sample"
   },
   {
    "f": "murders",
    "uz": "qotillik",
    "en": "murder"
   },
   {
    "f": "debates",
    "uz": "munozara",
    "en": "debate"
   },
   {
    "f": "sample",
    "uz": "namuna",
    "en": "sample"
   },
   {
    "f": "guilty",
    "uz": "aybdor",
    "en": "guilty"
   },
   {
    "f": "courts",
    "uz": "sud",
    "en": "court"
   },
   {
    "f": "bands",
    "uz": "chiziq, tasma",
    "en": "band"
   },
   {
    "f": "cells",
    "uz": "hujayra",
    "en": "cell"
   },
   {
    "f": "proof",
    "uz": "dalil, isbot",
    "en": "proof"
   },
   {
    "f": "cell",
    "uz": "hujayra",
    "en": "cell"
   },
   {
    "f": "vary",
    "uz": "farq qilmoq",
    "en": "vary"
   }
  ],
  "ideas": [
   {
    "label": "History",
    "text": "Alec Jeffreys discovered DNA fingerprinting in 1984; the first conviction with DNA evidence was in 1988."
   },
   {
    "label": "Uses",
    "text": "tiny samples (blood, hair, skin cells); national databases; matching crime scenes to offenders."
   },
   {
    "label": "Justice",
    "text": "DNA has freed hundreds of innocent prisoners."
   },
   {
    "label": "Limits",
    "text": "contamination, transfer of DNA, privacy questions — DNA is one piece of evidence, not automatic proof."
   }
  ],
  "gloss": {
   "on": "…da, ustida",
   "a": "bitta, bir (artikl)",
   "cold": "sovuq",
   "morning": "ertalab",
   "in": "…da, ichida",
   "british": "britaniyalik",
   "scientist": "olim",
   "named": "ism",
   "alec": "Alek (ism)",
   "jeffreys": "Jeffris (familiya)",
   "was": "edi",
   "looking": "qaramoq",
   "at": "…da",
   "an": "bitta, bir (artikl)",
   "x": "(X-ray — rentgen)",
   "ray": "nur",
   "image": "rasm, tasvir",
   "his": "uning",
   "laboratory": "laboratoriya",
   "the": "(aniq artikl)",
   "university": "universitet",
   "of": "…ning",
   "leicester": "Lester (Angliyadagi shahar)",
   "when": "qachon; …ganda",
   "he": "u (erkak)",
   "noticed": "payqamoq / e’lon",
   "something": "nimadir",
   "remarkable": "ajoyib, e’tiborga molik",
   "pattern": "naqsh, andaza",
   "bands": "chiziq, tasma",
   "which": "qaysi",
   "came": "keldi",
   "from": "…dan",
   "dna": "DNK",
   "member": "a’zo",
   "team's": "jamoa, guruh",
   "family": "oila",
   "different": "turli; farqli",
   "everyone": "hamma",
   "else's": "boshqa (someone else — boshqa birov)",
   "realised": "anglab yetdi",
   "that": "u; bu; …ki",
   "had": "ega edi",
   "found": "topdi",
   "way": "yo‘l; usul",
   "to": "…ga",
   "identify": "aniqlamoq, tanib olmoq",
   "individuals": "alohida shaxs",
   "their": "ularning",
   "genetic": "genetik",
   "material": "material, mato",
   "called": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "it": "u (narsa)",
   "fingerprinting": "barmoq izi olish",
   "is": "bo‘lmoq (…dir)",
   "molecule": "molekula",
   "inside": "ichki qism; ichida",
   "almost": "deyarli",
   "every": "har bir",
   "cell": "hujayra",
   "our": "bizning",
   "body": "tana",
   "carries": "olib yurmoq, tashimoq",
   "instructions": "ko‘rsatma",
   "for": "uchun",
   "building": "bino",
   "and": "va",
   "running": "yugurmoq",
   "more": "ko‘proq",
   "than": "…dan (ko‘ra)",
   "ninety": "to‘qson",
   "nine": "to‘qqiz",
   "percent": "foiz",
   "human": "inson",
   "same": "bir xil",
   "all": "hamma, barcha",
   "people": "odamlar",
   "but": "lekin",
   "certain": "aniq, ishonchli",
   "short": "qisqa",
   "sections": "bo‘lak",
   "vary": "farq qilmoq",
   "greatly": "katta, ajoyib",
   "person": "odam, shaxs",
   "by": "tomonidan; yonida",
   "comparing": "solishtirmoq",
   "these": "bular",
   "scientists": "olim",
   "can": "…a olmoq",
   "tell": "aytmoq",
   "whether": "...mi yoki yo‘qmi",
   "two": "ikki",
   "samples": "namuna",
   "except": "bundan tashqari",
   "identical": "bir xil, aynan o‘xshash",
   "twins": "egizak",
   "chance": "imkoniyat",
   "unrelated": "qarindosh bo‘lmagan",
   "having": "ega bo‘lmoq",
   "profile": "profil; qiyofa; tavsif",
   "extremely": "juda, haddan tashqari",
   "small": "kichik",
   "technique": "texnika, usul",
   "first": "birinchi; avval",
   "used": "ishlatmoq",
   "criminal": "jinoyatchi / jinoiy",
   "case": "holat",
   "only": "faqat",
   "few": "oz",
   "years": "yil",
   "later": "keyinroq",
   "police": "politsiya",
   "leicestershire": "Lestershir (Angliyadagi graflik)",
   "were": "edi",
   "investigating": "tergov qilmoq",
   "murders": "qotillik",
   "teenage": "o‘smirlik",
   "girls": "qiz bola",
   "young": "yosh",
   "man": "erkak",
   "confessed": "tan olmoq",
   "one": "bir",
   "crimes": "jinoyat",
   "tests": "test, sinov",
   "proved": "isbotlamoq",
   "could": "…a olardi",
   "not": "emas",
   "have": "ega bo‘lmoq",
   "committed": "sodiq, bag‘ishlangan",
   "then": "keyin; o‘shanda",
   "took": "oldi",
   "blood": "qon",
   "thousands": "ming",
   "local": "mahalliy",
   "men": "erkaklar",
   "real": "haqiqiy",
   "killer": "o‘ldirmoq",
   "tried": "harakat qilmoq",
   "avoid": "qochmoq, oldini olmoq",
   "test": "test, sinov",
   "asking": "so‘ramoq",
   "friend": "do‘st",
   "give": "bermoq",
   "sample": "namuna",
   "place": "joy",
   "trick": "hiyla; aldov",
   "discovered": "kashf qilmoq",
   "convicted": "aybdor deb topmoq",
   "guilty": "aybdor",
   "with": "bilan",
   "help": "yordam bermoq; yordam",
   "evidence": "dalil",
   "since": "…dan beri",
   "analysis": "tahlil",
   "has": "ega bo‘lmoq",
   "transformed": "tubdan o‘zgartirmoq",
   "investigations": "tergov, tekshiruv",
   "tiny": "juda kichik",
   "amounts": "miqdor",
   "biological": "biologik",
   "such": "shunday",
   "as": "…dek; sifatida",
   "drop": "tushirmoq; tomchi",
   "hair": "soch",
   "or": "yoki",
   "skin": "teri",
   "cells": "hujayra",
   "left": "qoldirdi; chap",
   "cup": "chashka, piyola",
   "now": "hozir",
   "be": "bo‘lmoq (…dir)",
   "enough": "yetarli",
   "create": "yaratmoq",
   "many": "ko‘p",
   "countries": "mamlakat",
   "keep": "saqlamoq",
   "national": "milliy",
   "databases": "ma’lumotlar bazasi",
   "criminals": "jinoyatchi / jinoiy",
   "allow": "ruxsat bermoq",
   "match": "mos kelmoq",
   "crime": "jinoyat",
   "scenes": "sahna (epizod)",
   "known": "ma’lum, taniqli",
   "offenders": "huquqbuzar",
   "also": "ham, shuningdek",
   "freed": "bepul; bo‘sh",
   "innocent": "aybsiz",
   "united": "birlashgan",
   "states": "shtat; davlat",
   "hundreds": "yuz",
   "prisoners": "mahbus",
   "who": "kim",
   "been": "bo‘lgan",
   "serious": "jiddiy",
   "released": "ozod qilmoq; chiqarmoq",
   "after": "keyin",
   "they": "ular",
   "some": "ba’zi; biroz",
   "spent": "sarfladi",
   "decades": "o‘n yillik",
   "prison": "qamoqxona",
   "however": "biroq",
   "perfect": "mukammal",
   "contaminated": "ifloslangan, buzilgan",
   "if": "agar",
   "are": "bo‘lmoq (…dir)",
   "handled": "uddalamoq, boshqarmoq",
   "carefully": "ehtiyotkorlik bilan",
   "finding": "aniqlangan natija",
   "someone's": "kimdir",
   "scene": "sahna (epizod)",
   "shows": "ko‘rsatmoq",
   "there": "u yerda; (there is/are) bor",
   "time": "vaqt; marta",
   "necessarily": "albatta, majburiy ravishda",
   "transferred": "o‘tkazmoq, ko‘chirmoq",
   "example": "misol",
   "handshake": "qo‘l berib ko‘rishish",
   "debates": "munozara",
   "about": "haqida; taxminan",
   "privacy": "shaxsiy hayot",
   "should": "…ishi kerak",
   "included": "o‘z ichiga olmoq",
   "how": "qanday; qancha",
   "long": "uzun; uzoq",
   "information": "ma’lumot",
   "kept": "saqladi",
   "reasons": "sabab",
   "courts": "sud",
   "usually": "odatda",
   "treat": "davolamoq",
   "important": "muhim",
   "piece": "bo‘lak",
   "among": "orasida",
   "others": "boshqa",
   "automatic": "avtomatik",
   "proof": "dalil, isbot",
   "guilt": "aybdorlik"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Alec Jeffreys discovered DNA fingerprinting in 1984.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Human DNA is completely different in every person.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "The man who first confessed in the Leicestershire case was the real killer.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "The real killer asked a friend to give a blood sample for him.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Most countries keep DNA samples from every citizen.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "Why can DNA at a crime scene NOT prove that a person committed the crime?",
    "options": [
     "DNA tests are often wrong.",
     "DNA can be transferred, for example by a handshake.",
     "DNA changes over time."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "How do courts usually treat DNA evidence?",
    "options": [
     "as automatic proof of guilt",
     "as one important piece of evidence among others",
     "as unimportant"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Except for identical ___ , two people almost never have the same DNA profile.",
    "answer": "twins"
   },
   {
    "type": "gap",
    "q": "Skin cells left on a ___ can be enough to create a profile.",
    "answer": "cup"
   },
   {
    "type": "gap",
    "q": "Samples can be ___ if they are not handled carefully.",
    "answer": "contaminated"
   }
  ],
  "length": 440
 },
 {
  "n": 7,
  "week": 3,
  "topic": "Health",
  "title": "When antibiotics stop working",
  "gapWords": 2,
  "text": [
   "In 1928, the Scottish scientist Alexander Fleming returned from holiday to find something strange in his laboratory. Mould had grown on one of his dishes of bacteria, and around the mould, the bacteria had died. The mould produced a substance that Fleming called penicillin. About fifteen years later, penicillin was being mass-produced, and it saved thousands of soldiers' lives in the Second World War. It was the first of many antibiotics, medicines that kill bacteria or stop them from growing.",
   "Antibiotics transformed medicine. Infections that were often deadly, such as pneumonia, tuberculosis and infected wounds, could suddenly be cured. Modern surgery, cancer treatment and the care of premature babies all depend on antibiotics to prevent and treat infections.",
   "But Fleming himself gave a warning. Bacteria, he said, could learn to resist penicillin if it was used carelessly. He was right. Bacteria reproduce very quickly, and through random changes in their genes, a few may survive an antibiotic. If the antibiotic kills all the others, these resistant bacteria multiply and spread. This is natural selection, happening in hours rather than millions of years.",
   "Today, antimicrobial resistance is considered one of the biggest threats to global health. Researchers estimate that drug-resistant infections are already directly responsible for more than a million deaths a year, and contribute to millions more. Some bacteria, sometimes called \"superbugs\", are resistant to almost every antibiotic available.",
   "Human behaviour is speeding up the problem. Antibiotics are often prescribed for colds and flu, which are caused by viruses, not bacteria, so the medicine does nothing except help resistance develop. Patients sometimes stop taking antibiotics early when they feel better, or keep leftover pills and take them later without a doctor's advice. In many countries, antibiotics can be bought without a prescription. A huge share of antibiotics worldwide is used in farming, often to make healthy animals grow faster rather than to treat sick ones.",
   "At the same time, very few new antibiotics are being developed. Creating a new antibiotic is expensive and takes many years, and because new antibiotics are kept in reserve for the most serious cases, companies earn little money from them.",
   "The solution requires action at every level. Governments can limit antibiotics in farming and fund research. Doctors can prescribe them only when necessary. Hospitals can improve hygiene to stop infections spreading. And individuals can help by never demanding antibiotics for a cold, taking them exactly as prescribed and never sharing them. Without these changes, experts warn, we may return to a world where a simple cut can kill."
  ],
  "words": [
   {
    "en": "antibiotic",
    "uz": "antibiotik"
   },
   {
    "en": "Scottish",
    "uz": "shotland"
   },
   {
    "en": "mould",
    "uz": "mog‘or"
   },
   {
    "en": "bacteria",
    "uz": "bakteriyalar"
   },
   {
    "en": "penicillin",
    "uz": "penitsillin"
   },
   {
    "en": "mass-produced",
    "uz": "ommaviy ishlab chiqarilgan"
   },
   {
    "en": "infection",
    "uz": "infeksiya"
   },
   {
    "en": "pneumonia",
    "uz": "zotiljam"
   },
   {
    "en": "tuberculosis",
    "uz": "sil kasalligi"
   },
   {
    "en": "wound",
    "uz": "yara"
   },
   {
    "en": "cure",
    "uz": "davolamoq"
   },
   {
    "en": "surgery",
    "uz": "jarrohlik"
   },
   {
    "en": "premature",
    "uz": "muddatidan oldin tug‘ilgan"
   },
   {
    "en": "resist",
    "uz": "qarshilik ko‘rsatmoq"
   },
   {
    "en": "reproduce",
    "uz": "ko‘paymoq"
   },
   {
    "en": "gene",
    "uz": "gen"
   },
   {
    "en": "survive",
    "uz": "omon qolmoq"
   },
   {
    "en": "multiply",
    "uz": "ko‘paymoq"
   },
   {
    "en": "natural selection",
    "uz": "tabiiy tanlanish"
   },
   {
    "en": "antimicrobial resistance",
    "uz": "antimikrob chidamlilik"
   },
   {
    "en": "contribute",
    "uz": "hissa qo‘shmoq, sabab bo‘lmoq"
   },
   {
    "en": "superbug",
    "uz": "o‘ta chidamli bakteriya"
   },
   {
    "en": "prescribe",
    "uz": "(dori) yozib bermoq"
   },
   {
    "en": "virus",
    "uz": "virus"
   },
   {
    "en": "prescription",
    "uz": "retsept"
   },
   {
    "en": "in reserve",
    "uz": "zaxirada"
   },
   {
    "en": "fund",
    "uz": "moliyalashtirmoq"
   },
   {
    "en": "hygiene",
    "uz": "gigiyena"
   }
  ],
  "marks": [
   {
    "f": "antimicrobial resistance",
    "uz": "antimikrob chidamlilik",
    "en": "antimicrobial resistance"
   },
   {
    "f": "natural selection",
    "uz": "tabiiy tanlanish",
    "en": "natural selection"
   },
   {
    "f": "mass-produced",
    "uz": "ommaviy ishlab chiqarilgan",
    "en": "mass-produced"
   },
   {
    "f": "tuberculosis",
    "uz": "sil kasalligi",
    "en": "tuberculosis"
   },
   {
    "f": "prescription",
    "uz": "retsept",
    "en": "prescription"
   },
   {
    "f": "antibiotics",
    "uz": "antibiotik",
    "en": "antibiotic"
   },
   {
    "f": "antibiotic",
    "uz": "antibiotik",
    "en": "antibiotic"
   },
   {
    "f": "penicillin",
    "uz": "penitsillin",
    "en": "penicillin"
   },
   {
    "f": "infections",
    "uz": "infeksiya",
    "en": "infection"
   },
   {
    "f": "contribute",
    "uz": "hissa qo‘shmoq, sabab bo‘lmoq",
    "en": "contribute"
   },
   {
    "f": "prescribed",
    "uz": "(dori) yozib bermoq",
    "en": "prescribe"
   },
   {
    "f": "in reserve",
    "uz": "zaxirada",
    "en": "in reserve"
   },
   {
    "f": "pneumonia",
    "uz": "zotiljam",
    "en": "pneumonia"
   },
   {
    "f": "premature",
    "uz": "muddatidan oldin tug‘ilgan",
    "en": "premature"
   },
   {
    "f": "reproduce",
    "uz": "ko‘paymoq",
    "en": "reproduce"
   },
   {
    "f": "superbugs",
    "uz": "o‘ta chidamli bakteriya",
    "en": "superbug"
   },
   {
    "f": "prescribe",
    "uz": "(dori) yozib bermoq",
    "en": "prescribe"
   },
   {
    "f": "scottish",
    "uz": "shotland",
    "en": "Scottish"
   },
   {
    "f": "bacteria",
    "uz": "bakteriyalar",
    "en": "bacteria"
   },
   {
    "f": "multiply",
    "uz": "ko‘paymoq",
    "en": "multiply"
   },
   {
    "f": "surgery",
    "uz": "jarrohlik",
    "en": "surgery"
   },
   {
    "f": "survive",
    "uz": "omon qolmoq",
    "en": "survive"
   },
   {
    "f": "viruses",
    "uz": "virus",
    "en": "virus"
   },
   {
    "f": "hygiene",
    "uz": "gigiyena",
    "en": "hygiene"
   },
   {
    "f": "wounds",
    "uz": "yara",
    "en": "wound"
   },
   {
    "f": "resist",
    "uz": "qarshilik ko‘rsatmoq",
    "en": "resist"
   },
   {
    "f": "mould",
    "uz": "mog‘or",
    "en": "mould"
   },
   {
    "f": "cured",
    "uz": "davolamoq",
    "en": "cure"
   },
   {
    "f": "genes",
    "uz": "gen",
    "en": "gene"
   },
   {
    "f": "fund",
    "uz": "moliyalashtirmoq",
    "en": "fund"
   }
  ],
  "ideas": [
   {
    "label": "History",
    "text": "Fleming discovered penicillin in 1928; antibiotics transformed medicine."
   },
   {
    "label": "Problem",
    "text": "bacteria become resistant through natural selection; more than a million deaths a year already."
   },
   {
    "label": "Causes",
    "text": "antibiotics for viruses, stopping early, no prescriptions, huge use in farming, few new antibiotics."
   },
   {
    "label": "Solutions",
    "text": "limits in farming, research funding, careful prescribing, hospital hygiene, responsible patients."
   }
  ],
  "gloss": {
   "in": "…da, ichida",
   "the": "(aniq artikl)",
   "scottish": "shotland",
   "scientist": "olim",
   "alexander": "Aleksandr (ism)",
   "fleming": "Fleming (familiya)",
   "returned": "qaytmoq",
   "from": "…dan",
   "holiday": "ta’til, bayram",
   "to": "…ga",
   "find": "topmoq",
   "something": "nimadir",
   "strange": "g‘alati",
   "his": "uning",
   "laboratory": "laboratoriya",
   "mould": "mog‘or",
   "had": "ega edi",
   "grown": "o‘sgan",
   "on": "…da, ustida",
   "one": "bir",
   "of": "…ning",
   "dishes": "idish, likopcha; taom",
   "bacteria": "bakteriyalar",
   "and": "va",
   "around": "atrofida",
   "died": "vafot etmoq",
   "produced": "ishlab chiqarmoq",
   "a": "bitta, bir (artikl)",
   "substance": "modda",
   "that": "u; bu; …ki",
   "called": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "penicillin": "penitsillin",
   "about": "haqida; taxminan",
   "fifteen": "o‘n besh",
   "years": "yil",
   "later": "keyinroq",
   "was": "edi",
   "being": "bo‘layotgan",
   "mass": "massa; katta miqdor",
   "it": "u (narsa)",
   "saved": "tejamoq; qutqarmoq",
   "thousands": "ming",
   "soldiers": "askar",
   "lives": "hayot",
   "second": "ikkinchi; soniya",
   "world": "dunyo",
   "war": "urush",
   "first": "birinchi; avval",
   "many": "ko‘p",
   "antibiotics": "antibiotik",
   "medicines": "dori, tibbiyot",
   "kill": "o‘ldirmoq",
   "or": "yoki",
   "stop": "to‘xtatmoq; to‘xtamoq",
   "them": "ularni",
   "growing": "o‘smoq",
   "transformed": "o‘zgartirmoq",
   "medicine": "dori, tibbiyot",
   "infections": "infeksiya",
   "were": "edi",
   "often": "tez-tez",
   "deadly": "o‘lik",
   "such": "shunday",
   "as": "…dek; sifatida",
   "pneumonia": "zotiljam",
   "tuberculosis": "sil kasalligi",
   "infected": "yuqtirmoq",
   "wounds": "yara",
   "could": "…a olardi",
   "suddenly": "to‘satdan",
   "be": "bo‘lmoq (…dir)",
   "cured": "davolamoq",
   "modern": "zamonaviy",
   "surgery": "jarrohlik",
   "cancer": "saraton",
   "treatment": "davolash",
   "care": "g‘amxo‘rlik",
   "premature": "muddatidan oldin tug‘ilgan",
   "babies": "chaqaloq",
   "all": "hamma, barcha",
   "depend": "bog‘liq bo‘lmoq",
   "prevent": "oldini olmoq",
   "treat": "davolamoq",
   "but": "lekin",
   "himself": "o‘zi",
   "gave": "berdi",
   "warning": "ogohlantirmoq",
   "he": "u (erkak)",
   "said": "aytdi",
   "learn": "o‘rganmoq",
   "resist": "qarshilik ko‘rsatmoq",
   "if": "agar",
   "used": "ishlatmoq",
   "carelessly": "beparvo",
   "right": "to‘g‘ri; o‘ng",
   "reproduce": "ko‘paymoq",
   "very": "juda",
   "quickly": "tez",
   "through": "orqali",
   "random": "tasodifiy",
   "changes": "o‘zgarmoq; o‘zgarish",
   "their": "ularning",
   "genes": "gen",
   "few": "oz",
   "may": "…ishi mumkin",
   "survive": "omon qolmoq",
   "an": "bitta, bir (artikl)",
   "antibiotic": "antibiotik",
   "kills": "o‘ldirmoq",
   "others": "boshqa",
   "these": "bular",
   "resistant": "chidamli",
   "multiply": "ko‘paymoq",
   "spread": "tarqalish",
   "this": "bu",
   "is": "bo‘lmoq (…dir)",
   "natural": "tabiiy",
   "selection": "tanlanish",
   "happening": "sodir bo‘lmoq",
   "hours": "soat",
   "rather": "ancha; afzal ko‘rmoq",
   "than": "…dan (ko‘ra)",
   "millions": "million",
   "today": "bugun",
   "antimicrobial": "antimikrob",
   "resistance": "qarshilik",
   "considered": "o‘ylab ko‘rmoq, hisobga olmoq",
   "biggest": "katta",
   "threats": "tahdid",
   "global": "global, dunyo miqyosidagi",
   "health": "sog‘liq",
   "researchers": "tadqiqotchi",
   "estimate": "taxmin qilmoq, baholamoq",
   "drug": "dori; giyohvand modda",
   "are": "bo‘lmoq (…dir)",
   "already": "allaqachon",
   "directly": "to‘g‘ridan-to‘g‘ri",
   "responsible": "mas’ul",
   "for": "uchun",
   "more": "ko‘proq",
   "million": "million",
   "deaths": "o‘lim",
   "year": "yil",
   "contribute": "hissa qo‘shmoq, sabab bo‘lmoq",
   "some": "ba’zi; biroz",
   "sometimes": "ba’zan",
   "superbugs": "o‘ta chidamli bakteriya",
   "almost": "deyarli",
   "every": "har bir",
   "available": "mavjud; foydalanish mumkin",
   "human": "inson",
   "behaviour": "xulq-atvor",
   "speeding": "tezlik",
   "up": "yuqoriga",
   "problem": "muammo",
   "prescribed": "(dori) yozib bermoq",
   "colds": "sovuq",
   "flu": "gripp",
   "which": "qaysi",
   "caused": "sabab bo‘lmoq / sabab",
   "by": "tomonidan; yonida",
   "viruses": "virus",
   "not": "emas",
   "so": "shuning uchun; shunday",
   "does": "qilmoq",
   "nothing": "hech narsa",
   "except": "bundan tashqari",
   "help": "yordam bermoq; yordam",
   "develop": "rivojlanmoq",
   "patients": "bemorlar",
   "taking": "olmoq",
   "early": "erta",
   "when": "qachon; …ganda",
   "they": "ular",
   "feel": "his qilmoq",
   "better": "yaxshiroq",
   "keep": "saqlamoq",
   "leftover": "ortib qolgan",
   "pills": "tabletka, dori",
   "take": "olmoq",
   "without": "…siz",
   "doctor's": "shifokor",
   "advice": "maslahat",
   "countries": "mamlakat",
   "can": "…a olmoq",
   "bought": "sotib oldi",
   "prescription": "retsept",
   "huge": "ulkan",
   "share": "bo‘lishmoq",
   "worldwide": "butun dunyo bo‘ylab",
   "farming": "ferma",
   "make": "qilmoq, yasamoq",
   "healthy": "sog‘lom",
   "animals": "hayvon",
   "grow": "o‘smoq",
   "faster": "tez",
   "sick": "kasal",
   "ones": "bir",
   "at": "…da",
   "same": "bir xil",
   "time": "vaqt; marta",
   "new": "yangi",
   "developed": "rivojlangan",
   "creating": "yaratmoq",
   "expensive": "qimmat",
   "takes": "olmoq",
   "because": "chunki",
   "kept": "saqladi",
   "reserve": "zaxira; band qilmoq",
   "most": "eng ko‘p; ko‘pchilik",
   "serious": "jiddiy",
   "cases": "holatlar",
   "companies": "kompaniya",
   "earn": "pul topmoq",
   "little": "kichik; oz",
   "money": "pul",
   "solution": "yechim",
   "requires": "talab qilmoq, zarur bo‘lmoq",
   "action": "harakat",
   "level": "daraja",
   "governments": "hukumat",
   "limit": "cheklamoq / chegara",
   "fund": "moliyalashtirmoq",
   "research": "tadqiqot",
   "doctors": "shifokor",
   "prescribe": "(dori) yozib bermoq",
   "only": "faqat",
   "necessary": "zarur",
   "hospitals": "kasalxona",
   "improve": "yaxshilamoq",
   "hygiene": "gigiyena",
   "spreading": "tarqalish",
   "individuals": "alohida shaxs",
   "never": "hech qachon",
   "demanding": "talab qilmoq",
   "cold": "sovuq",
   "exactly": "aniq",
   "sharing": "bo‘lishmoq",
   "experts": "mutaxassis",
   "warn": "ogohlantirmoq",
   "we": "biz",
   "return": "qaytmoq",
   "where": "qayerda",
   "simple": "oddiy",
   "cut": "kesmoq"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Penicillin was discovered by accident when mould grew on a dish of bacteria.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Penicillin was first mass-produced in the 1920s.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Fleming warned that bacteria could learn to resist penicillin.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Antibiotics are effective against colds and flu.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Superbugs are more common in hospitals than in farms.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "Why are companies not very interested in developing new antibiotics?",
    "options": [
     "They are not allowed to.",
     "They earn little money, because new antibiotics are kept for serious cases.",
     "Bacteria are no longer a problem."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What can individuals do, according to the passage?",
    "options": [
     "Keep leftover pills for later.",
     "Take antibiotics exactly as prescribed.",
     "Ask for antibiotics for a cold."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Resistant bacteria multiply through natural ___ .",
    "answer": "selection"
   },
   {
    "type": "gap",
    "q": "In many countries, antibiotics can be bought without a ___ .",
    "answer": "prescription"
   },
   {
    "type": "gap",
    "q": "Hospitals can improve ___ to stop infections spreading.",
    "answer": "hygiene"
   }
  ],
  "length": 424
 },
 {
  "n": 8,
  "week": 3,
  "topic": "Education",
  "title": "Can you grow your intelligence?",
  "gapWords": 2,
  "text": [
   "Some students believe that intelligence is something you are born with: either you are \"good at maths\" or you are not. Others believe that abilities can be developed through effort, good strategies and help from others. According to the American psychologist Carol Dweck, these two beliefs, which she calls a \"fixed mindset\" and a \"growth mindset\", can strongly influence how people learn.",
   "In her research, Dweck observed that students with a fixed mindset often avoid challenges. If intelligence cannot change, then a difficult task is a threat, because failing might prove that you are not clever. These students may give up quickly, ignore useful criticism and feel threatened by the success of others. Students with a growth mindset, on the other hand, are more likely to see challenges as opportunities to learn. For them, effort is the path to improvement, mistakes are information, and other people's success can be inspiring.",
   "Dweck's ideas are supported by what we know about the brain. Neuroscientists have shown that the brain is far more \"plastic\" than was once believed: when we learn and practise new skills, connections between brain cells become stronger, and new connections form, throughout our lives.",
   "Her work became extremely popular in the 2000s and 2010s. Schools around the world introduced growth-mindset lessons, and teachers were encouraged to praise effort and strategies (\"You worked really hard on this, and your new method helped\") rather than talent (\"You are so clever\").",
   "However, recent research has produced a more modest picture. Several large studies have found that short growth-mindset programmes have only small effects on average on school grades. The effects seem larger for students who were struggling at school, and almost zero for others. Some researchers have also criticised the way the ideas were applied. Dweck herself has warned against a \"false growth mindset\", in which teachers simply praise effort even when it is not working, or tell students that \"anyone can do anything\" without giving them better strategies and support.",
   "So what can students take from this debate? A belief that you can improve is a helpful starting point, but it is not magic. Improvement comes from effective practice, honest feedback and the willingness to try different approaches when one does not work. Saying \"I cannot do this yet\" — and then finding out how — is perhaps the most useful lesson of all."
  ],
  "words": [
   {
    "en": "intelligence",
    "uz": "aql, intellekt"
   },
   {
    "en": "ability",
    "uz": "qobiliyat"
   },
   {
    "en": "belief",
    "uz": "e’tiqod, ishonch"
   },
   {
    "en": "fixed mindset",
    "uz": "qotib qolgan fikrlash"
   },
   {
    "en": "growth mindset",
    "uz": "o‘sishga yo‘naltirilgan fikrlash"
   },
   {
    "en": "observe",
    "uz": "kuzatmoq"
   },
   {
    "en": "challenge",
    "uz": "qiyin vazifa, sinov"
   },
   {
    "en": "give up",
    "uz": "taslim bo‘lmoq"
   },
   {
    "en": "ignore",
    "uz": "e’tiborsiz qoldirmoq"
   },
   {
    "en": "criticism",
    "uz": "tanqid"
   },
   {
    "en": "opportunity",
    "uz": "imkoniyat"
   },
   {
    "en": "inspiring",
    "uz": "ilhomlantiruvchi"
   },
   {
    "en": "neuroscientist",
    "uz": "neyrolog olim"
   },
   {
    "en": "plastic",
    "uz": "egiluvchan, o‘zgaruvchan"
   },
   {
    "en": "connection",
    "uz": "bog‘lanish"
   },
   {
    "en": "praise",
    "uz": "maqtamoq"
   },
   {
    "en": "modest",
    "uz": "kamtarona, kichikroq"
   },
   {
    "en": "grade",
    "uz": "baho"
   },
   {
    "en": "criticise",
    "uz": "tanqid qilmoq"
   },
   {
    "en": "willingness",
    "uz": "tayyorlik, xohish"
   }
  ],
  "marks": [
   {
    "f": "neuroscientists",
    "uz": "neyrolog olim",
    "en": "neuroscientist"
   },
   {
    "f": "growth mindset",
    "uz": "o‘sishga yo‘naltirilgan fikrlash",
    "en": "growth mindset"
   },
   {
    "f": "fixed mindset",
    "uz": "qotib qolgan fikrlash",
    "en": "fixed mindset"
   },
   {
    "f": "opportunities",
    "uz": "imkoniyat",
    "en": "opportunity"
   },
   {
    "f": "intelligence",
    "uz": "aql, intellekt",
    "en": "intelligence"
   },
   {
    "f": "connections",
    "uz": "bog‘lanish",
    "en": "connection"
   },
   {
    "f": "willingness",
    "uz": "tayyorlik, xohish",
    "en": "willingness"
   },
   {
    "f": "challenges",
    "uz": "qiyin vazifa, sinov",
    "en": "challenge"
   },
   {
    "f": "criticised",
    "uz": "tanqid qilmoq",
    "en": "criticise"
   },
   {
    "f": "abilities",
    "uz": "qobiliyat",
    "en": "ability"
   },
   {
    "f": "criticism",
    "uz": "tanqid",
    "en": "criticism"
   },
   {
    "f": "inspiring",
    "uz": "ilhomlantiruvchi",
    "en": "inspiring"
   },
   {
    "f": "observed",
    "uz": "kuzatmoq",
    "en": "observe"
   },
   {
    "f": "beliefs",
    "uz": "e’tiqod, ishonch",
    "en": "belief"
   },
   {
    "f": "give up",
    "uz": "taslim bo‘lmoq",
    "en": "give up"
   },
   {
    "f": "plastic",
    "uz": "egiluvchan, o‘zgaruvchan",
    "en": "plastic"
   },
   {
    "f": "belief",
    "uz": "e’tiqod, ishonch",
    "en": "belief"
   },
   {
    "f": "ignore",
    "uz": "e’tiborsiz qoldirmoq",
    "en": "ignore"
   },
   {
    "f": "praise",
    "uz": "maqtamoq",
    "en": "praise"
   },
   {
    "f": "modest",
    "uz": "kamtarona, kichikroq",
    "en": "modest"
   },
   {
    "f": "grades",
    "uz": "baho",
    "en": "grade"
   }
  ],
  "ideas": [
   {
    "label": "Two mindsets",
    "text": "fixed (intelligence cannot change) and growth (abilities develop through effort and strategies)."
   },
   {
    "label": "Brain science",
    "text": "the brain is \"plastic\" — connections grow when we practise."
   },
   {
    "label": "Limits",
    "text": "short programmes have small effects on average; bigger for struggling students; \"false growth mindset\"."
   },
   {
    "label": "Conclusion",
    "text": "belief helps, but improvement needs effective practice, honest feedback and new strategies."
   }
  ],
  "gloss": {
   "some": "ba’zi; biroz",
   "students": "o‘quvchi, talaba",
   "believe": "ishonmoq",
   "that": "u; bu; …ki",
   "intelligence": "aql, intellekt",
   "is": "bo‘lmoq (…dir)",
   "something": "nimadir",
   "you": "sen, siz",
   "are": "bo‘lmoq (…dir)",
   "born": "tug‘ilgan",
   "with": "bilan",
   "either": "ikkalasidan biri; ham",
   "good": "yaxshi",
   "at": "…da",
   "maths": "matematika",
   "or": "yoki",
   "not": "emas",
   "others": "boshqa",
   "abilities": "qobiliyat",
   "can": "…a olmoq",
   "be": "bo‘lmoq (…dir)",
   "developed": "rivojlangan",
   "through": "orqali",
   "effort": "harakat, zahmat",
   "strategies": "strategiya",
   "and": "va",
   "help": "yordam bermoq; yordam",
   "from": "…dan",
   "according": "(according to — …ga ko‘ra)",
   "to": "…ga",
   "the": "(aniq artikl)",
   "american": "amerikalik",
   "psychologist": "psixolog",
   "carol": "Kerol (ism)",
   "dweck": "Duek (familiya)",
   "these": "bular",
   "two": "ikki",
   "beliefs": "e’tiqod, ishonch",
   "which": "qaysi",
   "she": "u (ayol)",
   "calls": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "a": "bitta, bir (artikl)",
   "fixed": "ta’mirlamoq",
   "mindset": "fikrlash tarzi",
   "growth": "o‘sish",
   "strongly": "kuchli",
   "influence": "ta’sir",
   "how": "qanday; qancha",
   "people": "odamlar",
   "learn": "o‘rganmoq",
   "in": "…da, ichida",
   "her": "uning; uni (ayol)",
   "research": "tadqiqot",
   "observed": "kuzatmoq",
   "often": "tez-tez",
   "avoid": "qochmoq, oldini olmoq",
   "challenges": "qiyin vazifa, sinov",
   "if": "agar",
   "cannot": "…a olmaydi",
   "change": "o‘zgarmoq; o‘zgarish",
   "then": "keyin; o‘shanda",
   "difficult": "qiyin",
   "task": "vazifa",
   "threat": "tahdid",
   "because": "chunki",
   "failing": "yiqilmoq, muvaffaqiyatsizlikka uchramoq",
   "might": "…ishi mumkin",
   "prove": "isbotlamoq",
   "clever": "aqlli, zukko",
   "may": "…ishi mumkin",
   "give": "bermoq",
   "up": "yuqoriga",
   "quickly": "tez",
   "ignore": "e’tiborsiz qoldirmoq",
   "useful": "foydali",
   "criticism": "tanqid",
   "feel": "his qilmoq",
   "threatened": "xavf ostida",
   "by": "tomonidan; yonida",
   "success": "muvaffaqiyat",
   "of": "…ning",
   "on": "…da, ustida",
   "other": "boshqa",
   "hand": "qo‘l",
   "more": "ko‘proq",
   "likely": "ehtimol",
   "see": "ko‘rmoq",
   "as": "…dek; sifatida",
   "opportunities": "imkoniyat",
   "for": "uchun",
   "them": "ularni",
   "path": "so‘qmoq, yo‘l",
   "improvement": "yaxshilanish",
   "mistakes": "xato",
   "information": "ma’lumot",
   "people's": "odamlar",
   "inspiring": "ilhomlantiruvchi",
   "dweck's": "Duek (familiya)",
   "ideas": "g‘oya, fikr",
   "supported": "qo‘llab- quvvatlamoq / qo‘llab-quvvatlash",
   "what": "nima",
   "we": "biz",
   "know": "bilmoq",
   "about": "haqida; taxminan",
   "brain": "miya",
   "neuroscientists": "neyrolog olim",
   "have": "ega bo‘lmoq",
   "shown": "ko‘rsatilgan",
   "far": "uzoq",
   "plastic": "egiluvchan, o‘zgaruvchan",
   "than": "…dan (ko‘ra)",
   "was": "edi",
   "once": "bir marta",
   "believed": "ishonmoq",
   "when": "qachon; …ganda",
   "practise": "mashq qilmoq",
   "new": "yangi",
   "skills": "mahorat, ko‘nikma",
   "connections": "bog‘lanish",
   "between": "orasida",
   "cells": "hujayra; kamera",
   "become": "bo‘lib qolmoq",
   "stronger": "kuchli",
   "form": "shakl; tur",
   "throughout": "davomida, butun mobaynida",
   "our": "bizning",
   "lives": "hayot",
   "work": "ishlamoq; ish",
   "became": "bo‘lib qoldi",
   "extremely": "juda, haddan tashqari",
   "popular": "mashhur, sevimli",
   "s": "(1990s — 1990-yillar)",
   "schools": "maktab",
   "around": "atrofida",
   "world": "dunyo",
   "introduced": "tanishtirmoq",
   "lessons": "dars",
   "teachers": "o‘qituvchi",
   "were": "edi",
   "encouraged": "rag‘batlantirmoq",
   "praise": "maqtamoq",
   "worked": "ishlamoq; ish",
   "really": "haqiqiy",
   "hard": "qiyin; qattiq",
   "this": "bu",
   "your": "sening, sizning",
   "method": "usul",
   "helped": "yordam bermoq; yordam",
   "rather": "ancha; afzal ko‘rmoq",
   "talent": "iqtidor",
   "so": "shuning uchun; shunday",
   "however": "biroq",
   "recent": "yaqindagi",
   "has": "ega bo‘lmoq",
   "produced": "ishlab chiqarmoq",
   "modest": "kamtarona, kichikroq",
   "picture": "rasm",
   "several": "bir nechta",
   "large": "katta",
   "studies": "o‘qimoq; tadqiqot",
   "found": "topdi",
   "short": "qisqa",
   "programmes": "dasturlamoq / dastur",
   "only": "faqat",
   "small": "kichik",
   "effects": "ta’sir, natija",
   "average": "o‘rtacha",
   "school": "maktab",
   "grades": "baho",
   "seem": "ko‘rinmoq",
   "larger": "katta",
   "who": "kim",
   "struggling": "kurashmoq",
   "almost": "deyarli",
   "zero": "nol",
   "researchers": "tadqiqotchi",
   "also": "ham, shuningdek",
   "criticised": "tanqid qilmoq",
   "way": "yo‘l; usul",
   "applied": "ariza bermoq",
   "herself": "o‘zi (ayol)",
   "warned": "ogohlantirmoq",
   "against": "qarshi",
   "false": "yolg‘on, noto‘g‘ri",
   "simply": "oddiygina",
   "even": "hatto",
   "it": "u (narsa)",
   "working": "ishlamoq; ish",
   "tell": "aytmoq",
   "anyone": "har kim",
   "do": "qilmoq",
   "anything": "biror narsa, hech narsa",
   "without": "…siz",
   "giving": "bermoq",
   "better": "yaxshiroq",
   "support": "qo‘llab- quvvatlamoq / qo‘llab-quvvatlash",
   "take": "olmoq",
   "debate": "bahs, munozara",
   "belief": "e’tiqod, ishonch",
   "improve": "yaxshilamoq",
   "helpful": "foydali",
   "starting": "boshlamoq",
   "point": "nuqta; point out — ta’kidlamoq",
   "but": "lekin",
   "magic": "sehr",
   "comes": "kelmoq",
   "effective": "samarali",
   "practice": "amaliyot, mashq",
   "honest": "halol",
   "feedback": "fikr-mulohaza; qaytar aloqa",
   "willingness": "tayyorlik, xohish",
   "try": "harakat qilmoq",
   "different": "turli; farqli",
   "approaches": "yaqinlashmoq",
   "one": "bir",
   "does": "qilmoq",
   "saying": "aytmoq",
   "i": "men",
   "yet": "hali; ammo",
   "finding": "aniqlangan natija",
   "out": "tashqariga",
   "perhaps": "ehtimol",
   "most": "eng ko‘p; ko‘pchilik",
   "lesson": "dars",
   "all": "hamma, barcha"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Carol Dweck is an American psychologist.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Students with a fixed mindset usually enjoy difficult challenges.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "The brain can form new connections throughout our lives.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Large studies show that growth-mindset programmes greatly improve the grades of all students.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Dweck's ideas are taught in most schools in Uzbekistan.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "What kind of praise is recommended?",
    "options": [
     "praise for talent",
     "praise for effort and strategies",
     "no praise at all"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What is a \"false growth mindset\"?",
    "options": [
     "believing intelligence is fixed",
     "praising effort even when it is not working, without better strategies",
     "studying too much"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "For students with a growth mindset, mistakes are ___ .",
    "answer": "information"
   },
   {
    "type": "gap",
    "q": "The effects were larger for students who were ___ at school.",
    "answer": "struggling"
   },
   {
    "type": "gap",
    "q": "Improvement comes from effective practice and honest ___ .",
    "answer": "feedback"
   }
  ],
  "length": 393
 },
 {
  "n": 9,
  "week": 3,
  "topic": "Environment",
  "title": "Microplastics everywhere",
  "gapWords": 2,
  "text": [
   "Plastic does not simply disappear. Over time, sunlight, waves and friction break larger pieces of plastic into smaller and smaller fragments. Pieces smaller than five millimetres are called microplastics. Some are even tinier, too small to see without a microscope. Today, scientists find them almost everywhere they look.",
   "Microplastics have been found in the deepest part of the ocean, the Mariana Trench, and in snow near the top of Mount Everest. They have been found in Arctic ice, in remote mountain lakes, in the stomachs of fish and seabirds, in table salt, in honey and in bottled water. In recent years, researchers have also detected microplastics in human blood, lungs and other organs.",
   "Where do they come from? Some are made small on purpose, such as the tiny beads once used in face scrubs and toothpaste; many countries have now banned these. But most come from the breakdown of larger items: plastic bags, bottles and packaging, fishing nets and car tyres, which release particles as they wear down on the road. Synthetic clothes are another major source. Each time polyester or nylon clothes are washed, thousands of tiny fibres can be released into the water, and many pass through treatment plants into rivers and the sea.",
   "Because microplastics are so small, they move easily through the environment. Wind carries them across continents, and rivers carry them to the sea. They can also absorb harmful chemicals from the water around them, and animals that eat them may take these chemicals into their bodies.",
   "What does this mean for human health? The honest answer is that scientists do not yet know. Research is still at an early stage, and measuring microplastics accurately is difficult. Some laboratory studies suggest that they could cause inflammation or other damage, but it is not yet clear what levels people are exposed to or what effects these levels have. Many scientists argue that, while we wait for more evidence, it makes sense to reduce exposure as much as possible.",
   "Solutions focus on stopping plastic at the source. Governments have banned some single-use plastics and microbeads. Engineers are developing filters for washing machines that catch fibres before they leave the house. Researchers are testing better ways to clean water. Individuals can help by using fewer single-use plastics, choosing natural fabrics when possible, washing synthetic clothes less often and at lower temperatures, and making sure rubbish is properly recycled.",
   "The story of microplastics shows that \"throwing something away\" is an illusion. On a closed planet, there is no \"away\"."
  ],
  "words": [
   {
    "en": "microplastic",
    "uz": "mikroplastik"
   },
   {
    "en": "friction",
    "uz": "ishqalanish"
   },
   {
    "en": "fragment",
    "uz": "parcha, bo‘lak"
   },
   {
    "en": "millimetre",
    "uz": "millimetr"
   },
   {
    "en": "microscope",
    "uz": "mikroskop"
   },
   {
    "en": "ocean",
    "uz": "okean"
   },
   {
    "en": "trench",
    "uz": "chuqurlik, botiq"
   },
   {
    "en": "remote",
    "uz": "olis, chekka"
   },
   {
    "en": "detect",
    "uz": "aniqlamoq"
   },
   {
    "en": "organ",
    "uz": "a’zo (tana a’zosi)"
   },
   {
    "en": "bead",
    "uz": "munchoq, mayda zarra"
   },
   {
    "en": "scrub",
    "uz": "skrab"
   },
   {
    "en": "breakdown",
    "uz": "parchalanish"
   },
   {
    "en": "fishing net",
    "uz": "baliq to‘ri"
   },
   {
    "en": "tyre",
    "uz": "shina"
   },
   {
    "en": "synthetic",
    "uz": "sintetik"
   },
   {
    "en": "nylon",
    "uz": "neylon"
   },
   {
    "en": "treatment plant",
    "uz": "tozalash inshooti"
   },
   {
    "en": "continent",
    "uz": "qit’a"
   },
   {
    "en": "absorb",
    "uz": "shimib olmoq"
   },
   {
    "en": "inflammation",
    "uz": "yallig‘lanish"
   },
   {
    "en": "exposed",
    "uz": "ta’sirga uchragan"
   },
   {
    "en": "exposure",
    "uz": "ta’sir"
   },
   {
    "en": "single-use",
    "uz": "bir martalik"
   },
   {
    "en": "fabric",
    "uz": "mato"
   },
   {
    "en": "illusion",
    "uz": "xayol, illyuziya"
   }
  ],
  "marks": [
   {
    "f": "treatment plants",
    "uz": "tozalash inshooti",
    "en": "treatment plant"
   },
   {
    "f": "microplastics",
    "uz": "mikroplastik",
    "en": "microplastic"
   },
   {
    "f": "fishing nets",
    "uz": "baliq to‘ri",
    "en": "fishing net"
   },
   {
    "f": "inflammation",
    "uz": "yallig‘lanish",
    "en": "inflammation"
   },
   {
    "f": "millimetres",
    "uz": "millimetr",
    "en": "millimetre"
   },
   {
    "f": "microscope",
    "uz": "mikroskop",
    "en": "microscope"
   },
   {
    "f": "continents",
    "uz": "qit’a",
    "en": "continent"
   },
   {
    "f": "single-use",
    "uz": "bir martalik",
    "en": "single-use"
   },
   {
    "f": "fragments",
    "uz": "parcha, bo‘lak",
    "en": "fragment"
   },
   {
    "f": "breakdown",
    "uz": "parchalanish",
    "en": "breakdown"
   },
   {
    "f": "synthetic",
    "uz": "sintetik",
    "en": "synthetic"
   },
   {
    "f": "friction",
    "uz": "ishqalanish",
    "en": "friction"
   },
   {
    "f": "detected",
    "uz": "aniqlamoq",
    "en": "detect"
   },
   {
    "f": "exposure",
    "uz": "ta’sir",
    "en": "exposure"
   },
   {
    "f": "illusion",
    "uz": "xayol, illyuziya",
    "en": "illusion"
   },
   {
    "f": "exposed",
    "uz": "ta’sirga uchragan",
    "en": "exposed"
   },
   {
    "f": "fabrics",
    "uz": "mato",
    "en": "fabric"
   },
   {
    "f": "trench",
    "uz": "chuqurlik, botiq",
    "en": "trench"
   },
   {
    "f": "remote",
    "uz": "olis, chekka",
    "en": "remote"
   },
   {
    "f": "organs",
    "uz": "a’zo (tana a’zosi)",
    "en": "organ"
   },
   {
    "f": "scrubs",
    "uz": "skrab",
    "en": "scrub"
   },
   {
    "f": "absorb",
    "uz": "shimib olmoq",
    "en": "absorb"
   },
   {
    "f": "ocean",
    "uz": "okean",
    "en": "ocean"
   },
   {
    "f": "beads",
    "uz": "munchoq, mayda zarra",
    "en": "bead"
   },
   {
    "f": "tyres",
    "uz": "shina",
    "en": "tyre"
   },
   {
    "f": "nylon",
    "uz": "neylon",
    "en": "nylon"
   }
  ],
  "ideas": [
   {
    "label": "What",
    "text": "plastic pieces smaller than five millimetres, found from the Mariana Trench to Mount Everest and in human blood."
   },
   {
    "label": "Sources",
    "text": "breakdown of bags, bottles, nets, tyres; synthetic clothes; microbeads (now banned in many countries)."
   },
   {
    "label": "Health",
    "text": "effects not yet clear — reduce exposure while research continues."
   },
   {
    "label": "Solutions",
    "text": "bans on single-use plastics, washing-machine filters, natural fabrics, less washing, recycling."
   }
  ],
  "gloss": {
   "plastic": "plastmassa",
   "does": "qilmoq",
   "not": "emas",
   "simply": "oddiygina",
   "disappear": "g‘oyib bo‘lmoq",
   "over": "ustida; …dan ortiq",
   "time": "vaqt; marta",
   "sunlight": "quyosh nuri",
   "waves": "to‘lqin; qo‘l silkitmoq",
   "and": "va",
   "friction": "ishqalanish",
   "break": "sinmoq; tanaffus",
   "larger": "katta",
   "pieces": "bo‘lak",
   "of": "…ning",
   "into": "ichiga",
   "smaller": "kichik",
   "fragments": "parcha, bo‘lak",
   "than": "…dan (ko‘ra)",
   "five": "besh",
   "millimetres": "millimetr",
   "are": "bo‘lmoq (…dir)",
   "called": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "microplastics": "mikroplastik",
   "some": "ba’zi; biroz",
   "even": "hatto",
   "tinier": "juda kichik",
   "too": "ham; juda (ortiqcha)",
   "small": "kichik",
   "to": "…ga",
   "see": "ko‘rmoq",
   "without": "…siz",
   "a": "bitta, bir (artikl)",
   "microscope": "mikroskop",
   "today": "bugun",
   "scientists": "olim",
   "find": "topmoq",
   "them": "ularni",
   "almost": "deyarli",
   "everywhere": "hamma joyda",
   "they": "ular",
   "look": "qaramoq",
   "have": "ega bo‘lmoq",
   "been": "bo‘lgan",
   "found": "topdi",
   "in": "…da, ichida",
   "the": "(aniq artikl)",
   "deepest": "chuqur",
   "part": "qism",
   "ocean": "okean",
   "mariana": "Mariana (Mariana botig‘i)",
   "trench": "chuqurlik, botiq",
   "snow": "qor yog‘moq",
   "near": "yaqinida",
   "top": "ustki qism, tepa",
   "mount": "ko‘tarilmoq; o‘rnatmoq",
   "everest": "Everest (tog‘)",
   "arctic": "arktik",
   "ice": "muz",
   "remote": "olis, chekka",
   "mountain": "tog‘",
   "lakes": "ko‘l",
   "stomachs": "oshqozon",
   "fish": "baliq",
   "seabirds": "dengiz qushi",
   "table": "stol",
   "salt": "tuz",
   "honey": "asal",
   "bottled": "shisha",
   "water": "suv",
   "recent": "yaqindagi",
   "years": "yil",
   "researchers": "tadqiqotchi",
   "also": "ham, shuningdek",
   "detected": "aniqlamoq",
   "human": "inson",
   "blood": "qon",
   "lungs": "o‘pka",
   "other": "boshqa",
   "organs": "a’zo (tana a’zosi)",
   "where": "qayerda",
   "do": "qilmoq",
   "come": "kelmoq",
   "from": "…dan",
   "made": "qildi, yasadi",
   "on": "…da, ustida",
   "purpose": "maqsad",
   "such": "shunday",
   "as": "…dek; sifatida",
   "tiny": "juda kichik",
   "beads": "munchoq, mayda zarra",
   "once": "bir marta",
   "used": "ishlatmoq",
   "face": "yuz; duch kelmoq",
   "scrubs": "skrab",
   "toothpaste": "tish pastasi",
   "many": "ko‘p",
   "countries": "mamlakat",
   "now": "hozir",
   "banned": "taqiqlamoq",
   "these": "bular",
   "but": "lekin",
   "most": "eng ko‘p; ko‘pchilik",
   "breakdown": "parchalanish",
   "items": "buyum; band",
   "bags": "sumka",
   "bottles": "shisha",
   "packaging": "qadoqlash",
   "fishing": "baliq ovlash",
   "nets": "to‘r",
   "car": "mashina",
   "tyres": "shina",
   "which": "qaysi",
   "release": "ozod qilmoq; chiqarmoq",
   "particles": "zarracha",
   "wear": "kiymoq",
   "down": "pastga",
   "road": "yo‘l",
   "synthetic": "sintetik",
   "clothes": "kiyim-kechak",
   "another": "boshqa bir",
   "major": "asosiy; mutaxassislik",
   "source": "manba",
   "each": "har bir",
   "polyester": "poliester",
   "or": "yoki",
   "nylon": "neylon",
   "washed": "yuvmoq",
   "thousands": "ming",
   "fibres": "kletchatka (tola)",
   "can": "…a olmoq",
   "be": "bo‘lmoq (…dir)",
   "released": "ozod qilmoq; chiqarmoq",
   "pass": "(imtihondan) o‘tmoq",
   "through": "orqali",
   "treatment": "davolash",
   "plants": "o‘simlik; ekmoq",
   "rivers": "daryo",
   "sea": "dengiz",
   "because": "chunki",
   "so": "shuning uchun; shunday",
   "move": "harakatlanmoq; ko‘chmoq",
   "easily": "oson",
   "environment": "atrof-muhit",
   "wind": "shamol",
   "carries": "olib yurmoq, tashimoq",
   "across": "bo‘ylab",
   "continents": "qit’a",
   "carry": "olib yurmoq, tashimoq",
   "absorb": "shimib olmoq",
   "harmful": "zararli",
   "chemicals": "kimyoviy modda",
   "around": "atrofida",
   "animals": "hayvon",
   "that": "u; bu; …ki",
   "eat": "yemoq",
   "may": "…ishi mumkin",
   "take": "olmoq",
   "their": "ularning",
   "bodies": "tana",
   "what": "nima",
   "this": "bu",
   "mean": "anglatmoq",
   "for": "uchun",
   "health": "sog‘liq",
   "honest": "halol",
   "answer": "javob bermoq; javob",
   "is": "bo‘lmoq (…dir)",
   "yet": "hali; ammo",
   "know": "bilmoq",
   "research": "tadqiqot",
   "still": "hali ham",
   "at": "…da",
   "an": "bitta, bir (artikl)",
   "early": "erta",
   "stage": "bosqich",
   "measuring": "o‘lchamoq",
   "accurately": "aniq",
   "difficult": "qiyin",
   "laboratory": "laboratoriya",
   "studies": "o‘qimoq; tadqiqot",
   "suggest": "taklif qilmoq",
   "could": "…a olardi",
   "cause": "sabab bo‘lmoq / sabab",
   "inflammation": "yallig‘lanish",
   "damage": "zarar",
   "it": "u (narsa)",
   "clear": "aniq, tushunarli",
   "levels": "daraja",
   "people": "odamlar",
   "exposed": "ta’sirga uchragan",
   "effects": "ta’sir, natija",
   "argue": "bahslashmoq",
   "while": "…ayotganda",
   "we": "biz",
   "wait": "kutmoq",
   "more": "ko‘proq",
   "evidence": "dalil",
   "makes": "qilmoq, yasamoq",
   "sense": "his qilish",
   "reduce": "kamaytirmoq",
   "exposure": "ta’sir",
   "much": "ko‘p",
   "possible": "mumkin",
   "solutions": "yechim",
   "focus": "diqqatni jamlamoq",
   "stopping": "to‘xtatmoq; to‘xtamoq",
   "governments": "hukumat",
   "single": "bitta, yagona",
   "use": "ishlatmoq",
   "plastics": "plastmassa",
   "microbeads": "mikromunchoqlar (mayda plastik zarralar)",
   "engineers": "muhandis",
   "developing": "rivojlanayotgan",
   "filters": "filtr",
   "washing": "yuvmoq",
   "machines": "mashina, qurilma",
   "catch": "tutmoq, ushlamoq",
   "before": "oldin",
   "leave": "qoldirmoq; ketmoq",
   "house": "uy",
   "testing": "test, sinov",
   "better": "yaxshiroq",
   "ways": "yo‘l; usul",
   "clean": "toza; tozalamoq",
   "individuals": "alohida shaxs",
   "help": "yordam bermoq; yordam",
   "by": "tomonidan; yonida",
   "using": "ishlatmoq",
   "fewer": "oz",
   "choosing": "tanlamoq",
   "natural": "tabiiy",
   "fabrics": "mato",
   "when": "qachon; …ganda",
   "less": "kamroq",
   "often": "tez-tez",
   "lower": "pasaytirmoq; pastki",
   "temperatures": "harorat",
   "making": "qilmoq, yasamoq",
   "sure": "ishonchli, amin",
   "rubbish": "axlat, chiqindi",
   "properly": "to‘g‘ri; munosib",
   "recycled": "qayta ishlamoq",
   "story": "hikoya",
   "shows": "ko‘rsatmoq",
   "throwing": "uloqtirmoq",
   "something": "nimadir",
   "away": "uzoqqa",
   "illusion": "xayol, illyuziya",
   "closed": "yopmoq",
   "planet": "sayyora",
   "there": "u yerda; (there is/are) bor",
   "no": "yo‘q; hech"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Microplastics are pieces of plastic smaller than five millimetres.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Microplastics have been found in snow near the top of Mount Everest.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Most microplastics are made small on purpose.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Polyester clothes release more fibres than nylon clothes.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Scientists know exactly how microplastics affect human health.",
    "answer": "F"
   },
   {
    "type": "mc",
    "q": "How do car tyres create microplastics?",
    "options": [
     "They are burned.",
     "They release particles as they wear down on the road.",
     "They are thrown into rivers."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What do many scientists argue while we wait for more evidence?",
    "options": [
     "Plastic is safe.",
     "It makes sense to reduce exposure as much as possible.",
     "We should stop all research."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Microplastics have been found in the deepest part of the ocean, the Mariana ___ .",
    "answer": "Trench"
   },
   {
    "type": "gap",
    "q": "Engineers are developing ___ for washing machines that catch fibres.",
    "answer": "filters"
   },
   {
    "type": "gap",
    "q": "On a closed planet, there is no ___ .",
    "answer": "away"
   }
  ],
  "length": 422
 },
 {
  "n": 10,
  "week": 4,
  "topic": "Technology",
  "title": "Space junk",
  "gapWords": 2,
  "text": [
   "Look up at the night sky and you might see a small moving light: a satellite. There are now thousands of working satellites in orbit around the Earth, providing internet, navigation, weather forecasts and television. But they share the sky with something much less useful: millions of pieces of space junk.",
   "Space junk, or orbital debris, includes old satellites that no longer work, used rocket stages, and fragments from explosions and collisions. Space agencies track more than thirty thousand objects larger than about ten centimetres. Scientists estimate that there are around a million pieces between one and ten centimetres, and hundreds of millions of even smaller particles.",
   "Even tiny objects are dangerous, because they travel at extremely high speeds — around twenty-eight thousand kilometres per hour in low orbit, many times faster than a bullet. At that speed, a fragment the size of a coin can hit with the energy of a small car on a motorway. The International Space Station has special shielding and has had to change its orbit many times to avoid larger pieces of debris. Astronauts have occasionally had to shelter in their spacecraft when a collision was possible.",
   "Some of the worst debris was created on purpose. In 2007, China destroyed one of its own old weather satellites with a missile, creating thousands of trackable fragments. Russia did something similar in 2021. Accidental collisions also happen: in 2009, an active American communications satellite crashed into a dead Russian satellite, breaking both into clouds of fragments.",
   "Scientists fear a chain reaction known as the Kessler syndrome, named after the NASA scientist Donald Kessler, who described it in 1978. If there is enough debris, one collision creates fragments that cause more collisions, which create even more fragments. In the worst case, some orbits could become so crowded with junk that they would be too dangerous to use for generations.",
   "The problem is growing quickly because launches have become much cheaper. Private companies are launching thousands of small satellites to provide internet from space, and the number of objects in orbit has risen sharply in just a few years.",
   "Solutions exist, but they are difficult and expensive. New satellites can be designed to fall back into the atmosphere and burn up within a few years of the end of their mission. Engineers are testing ways to remove debris, using nets, harpoons, magnets and robotic arms. International guidelines encourage countries and companies to avoid creating new debris, but there is no global law that forces them to clean up.",
   "Space has often been seen as limitless. Space junk is a reminder that even the area above our heads can be polluted if we do not take care of it."
  ],
  "words": [
   {
    "en": "orbit",
    "uz": "orbita"
   },
   {
    "en": "navigation",
    "uz": "navigatsiya"
   },
   {
    "en": "weather forecast",
    "uz": "ob-havo ma’lumoti"
   },
   {
    "en": "space junk",
    "uz": "kosmik chiqindi"
   },
   {
    "en": "debris",
    "uz": "qoldiqlar, siniq bo‘laklar"
   },
   {
    "en": "rocket stage",
    "uz": "raketa bosqichi"
   },
   {
    "en": "explosion",
    "uz": "portlash"
   },
   {
    "en": "collision",
    "uz": "to‘qnashuv"
   },
   {
    "en": "space agency",
    "uz": "kosmik agentlik"
   },
   {
    "en": "bullet",
    "uz": "o‘q"
   },
   {
    "en": "motorway",
    "uz": "avtomagistral"
   },
   {
    "en": "shielding",
    "uz": "himoya qatlami"
   },
   {
    "en": "astronaut",
    "uz": "kosmonavt"
   },
   {
    "en": "shelter",
    "uz": "panoh topmoq"
   },
   {
    "en": "spacecraft",
    "uz": "kosmik kema"
   },
   {
    "en": "missile",
    "uz": "raketa (harbiy)"
   },
   {
    "en": "trackable",
    "uz": "kuzatib bo‘ladigan"
   },
   {
    "en": "chain reaction",
    "uz": "zanjir reaksiyasi"
   },
   {
    "en": "generation",
    "uz": "avlod"
   },
   {
    "en": "launch",
    "uz": "uchirish"
   },
   {
    "en": "atmosphere",
    "uz": "atmosfera"
   },
   {
    "en": "mission",
    "uz": "missiya, vazifa"
   },
   {
    "en": "harpoon",
    "uz": "garpun"
   },
   {
    "en": "magnet",
    "uz": "magnit"
   },
   {
    "en": "limitless",
    "uz": "cheksiz"
   },
   {
    "en": "reminder",
    "uz": "eslatma"
   }
  ],
  "marks": [
   {
    "f": "weather forecasts",
    "uz": "ob-havo ma’lumoti",
    "en": "weather forecast"
   },
   {
    "f": "space agencies",
    "uz": "kosmik agentlik",
    "en": "space agency"
   },
   {
    "f": "chain reaction",
    "uz": "zanjir reaksiyasi",
    "en": "chain reaction"
   },
   {
    "f": "rocket stages",
    "uz": "raketa bosqichi",
    "en": "rocket stage"
   },
   {
    "f": "generations",
    "uz": "avlod",
    "en": "generation"
   },
   {
    "f": "navigation",
    "uz": "navigatsiya",
    "en": "navigation"
   },
   {
    "f": "space junk",
    "uz": "kosmik chiqindi",
    "en": "space junk"
   },
   {
    "f": "explosions",
    "uz": "portlash",
    "en": "explosion"
   },
   {
    "f": "collisions",
    "uz": "to‘qnashuv",
    "en": "collision"
   },
   {
    "f": "astronauts",
    "uz": "kosmonavt",
    "en": "astronaut"
   },
   {
    "f": "spacecraft",
    "uz": "kosmik kema",
    "en": "spacecraft"
   },
   {
    "f": "atmosphere",
    "uz": "atmosfera",
    "en": "atmosphere"
   },
   {
    "f": "collision",
    "uz": "to‘qnashuv",
    "en": "collision"
   },
   {
    "f": "shielding",
    "uz": "himoya qatlami",
    "en": "shielding"
   },
   {
    "f": "trackable",
    "uz": "kuzatib bo‘ladigan",
    "en": "trackable"
   },
   {
    "f": "launching",
    "uz": "uchirish",
    "en": "launch"
   },
   {
    "f": "limitless",
    "uz": "cheksiz",
    "en": "limitless"
   },
   {
    "f": "motorway",
    "uz": "avtomagistral",
    "en": "motorway"
   },
   {
    "f": "launches",
    "uz": "uchirish",
    "en": "launch"
   },
   {
    "f": "harpoons",
    "uz": "garpun",
    "en": "harpoon"
   },
   {
    "f": "reminder",
    "uz": "eslatma",
    "en": "reminder"
   },
   {
    "f": "shelter",
    "uz": "panoh topmoq",
    "en": "shelter"
   },
   {
    "f": "missile",
    "uz": "raketa (harbiy)",
    "en": "missile"
   },
   {
    "f": "mission",
    "uz": "missiya, vazifa",
    "en": "mission"
   },
   {
    "f": "magnets",
    "uz": "magnit",
    "en": "magnet"
   },
   {
    "f": "orbits",
    "uz": "orbita",
    "en": "orbit"
   },
   {
    "f": "debris",
    "uz": "qoldiqlar, siniq bo‘laklar",
    "en": "debris"
   },
   {
    "f": "bullet",
    "uz": "o‘q",
    "en": "bullet"
   },
   {
    "f": "orbit",
    "uz": "orbita",
    "en": "orbit"
   }
  ],
  "ideas": [
   {
    "label": "Problem",
    "text": "thousands of working satellites share orbit with millions of pieces of junk at very high speeds."
   },
   {
    "label": "Causes",
    "text": "dead satellites, rocket stages, explosions, collisions, anti-satellite missile tests, cheap launches."
   },
   {
    "label": "Danger",
    "text": "the Kessler syndrome — a chain reaction of collisions that could make orbits unusable."
   },
   {
    "label": "Solutions",
    "text": "satellites that burn up after their mission, debris-removal technology, international rules — but no global law."
   }
  ],
  "gloss": {
   "look": "qaramoq",
   "up": "yuqoriga",
   "at": "…da",
   "the": "(aniq artikl)",
   "night": "tun, kecha",
   "sky": "osmon",
   "and": "va",
   "you": "sen, siz",
   "might": "…ishi mumkin",
   "see": "ko‘rmoq",
   "a": "bitta, bir (artikl)",
   "small": "kichik",
   "moving": "harakatlanmoq; ko‘chmoq",
   "light": "yorug‘; yengil",
   "satellite": "sun’iy yo‘ldosh",
   "there": "u yerda; (there is/are) bor",
   "are": "bo‘lmoq (…dir)",
   "now": "hozir",
   "thousands": "ming",
   "of": "…ning",
   "working": "ishlamoq; ish",
   "satellites": "sun’iy yo‘ldosh",
   "in": "…da, ichida",
   "orbit": "orbita",
   "around": "atrofida",
   "earth": "yer (sayyora)",
   "providing": "ta’minlamoq; bermoq",
   "internet": "internet",
   "navigation": "navigatsiya",
   "weather": "ob-havo",
   "forecasts": "bashorat qilmoq / bashorat",
   "television": "televizor",
   "but": "lekin",
   "they": "ular",
   "share": "bo‘lishmoq",
   "with": "bilan",
   "something": "nimadir",
   "much": "ko‘p",
   "less": "kamroq",
   "useful": "foydali",
   "millions": "million",
   "pieces": "bo‘lak",
   "space": "bo‘sh joy; makon",
   "junk": "keraksiz narsa, chiqindi",
   "or": "yoki",
   "orbital": "orbitaga oid",
   "debris": "qoldiqlar, siniq bo‘laklar",
   "includes": "o‘z ichiga olmoq",
   "old": "eski; qari",
   "that": "u; bu; …ki",
   "no": "yo‘q; hech",
   "longer": "uzun; uzoq",
   "work": "ishlamoq; ish",
   "used": "ishlatmoq",
   "rocket": "raketa",
   "stages": "bosqich",
   "fragments": "parcha; bo‘lak",
   "from": "…dan",
   "explosions": "portlash",
   "collisions": "to‘qnashuv",
   "agencies": "agentlik",
   "track": "kuzatmoq; iz",
   "more": "ko‘proq",
   "than": "…dan (ko‘ra)",
   "thirty": "o‘ttiz",
   "thousand": "ming",
   "objects": "buyumlar, obyektlar",
   "larger": "katta",
   "about": "haqida; taxminan",
   "ten": "o‘n",
   "centimetres": "santimetr",
   "scientists": "olim",
   "estimate": "taxmin qilmoq, baholamoq",
   "million": "million",
   "between": "orasida",
   "one": "bir",
   "hundreds": "yuz",
   "even": "hatto",
   "smaller": "kichik",
   "particles": "zarracha",
   "tiny": "juda kichik",
   "dangerous": "xavfli",
   "because": "chunki",
   "travel": "sayohat qilmoq",
   "extremely": "juda, haddan tashqari",
   "high": "baland",
   "speeds": "tezlik",
   "twenty": "yigirma",
   "eight": "sakkiz",
   "kilometres": "kilometr",
   "per": "har bir; ...ga",
   "hour": "soat",
   "low": "past",
   "many": "ko‘p",
   "times": "Tim (ism)",
   "faster": "tez",
   "bullet": "o‘q",
   "speed": "tezlik",
   "fragment": "parcha; bo‘lak",
   "size": "o‘lcham",
   "coin": "tanga",
   "can": "…a olmoq",
   "hit": "urilmoq",
   "energy": "energiya",
   "car": "mashina",
   "on": "…da, ustida",
   "motorway": "avtomagistral",
   "international": "xalqaro",
   "station": "stantsiya",
   "has": "ega bo‘lmoq",
   "special": "maxsus",
   "shielding": "himoya qatlami",
   "had": "ega edi",
   "to": "…ga",
   "change": "o‘zgarmoq; o‘zgarish",
   "its": "uning",
   "avoid": "qochmoq, oldini olmoq",
   "astronauts": "kosmonavt",
   "have": "ega bo‘lmoq",
   "occasionally": "ba’zan",
   "shelter": "panoh topmoq",
   "their": "ularning",
   "spacecraft": "kosmik kema",
   "when": "qachon; …ganda",
   "collision": "to‘qnashuv",
   "was": "edi",
   "possible": "mumkin",
   "some": "ba’zi; biroz",
   "worst": "eng yomon",
   "created": "yaratmoq",
   "purpose": "maqsad",
   "china": "Xitoy",
   "destroyed": "vayron qilmoq",
   "own": "o‘z",
   "missile": "raketa (harbiy)",
   "creating": "yaratmoq",
   "trackable": "kuzatib bo‘ladigan",
   "russia": "Rossiya",
   "did": "qildi",
   "similar": "o‘xshash",
   "accidental": "tasodifiy",
   "also": "ham, shuningdek",
   "happen": "sodir bo‘lmoq",
   "an": "bitta, bir (artikl)",
   "active": "faol",
   "american": "amerikalik",
   "communications": "muloqot, aloqa",
   "crashed": "to‘qnashmoq, halokatga uchramoq",
   "into": "ichiga",
   "dead": "o‘lik",
   "russian": "rossiyalik",
   "breaking": "sinmoq; tanaffus",
   "both": "ikkalasi",
   "clouds": "bulut",
   "fear": "qo‘rquv; qo‘rqmoq",
   "chain": "zanjir",
   "reaction": "reaksiya",
   "known": "ma’lum, taniqli",
   "as": "…dek; sifatida",
   "kessler": "Kessler (familiya)",
   "syndrome": "sindrom",
   "named": "ism",
   "after": "keyin",
   "nasa": "NASA (AQSh kosmik agentligi)",
   "scientist": "olim",
   "donald": "Donald (ism)",
   "who": "kim",
   "described": "tasvirlamoq",
   "it": "u (narsa)",
   "if": "agar",
   "is": "bo‘lmoq (…dir)",
   "enough": "yetarli",
   "creates": "yaratmoq",
   "cause": "sabab bo‘lmoq / sabab",
   "which": "qaysi",
   "create": "yaratmoq",
   "case": "holat",
   "orbits": "orbita",
   "could": "…a olardi",
   "become": "bo‘lib qolmoq",
   "so": "shuning uchun; shunday",
   "crowded": "gavjum, odam ko‘p",
   "would": "…ardi",
   "be": "bo‘lmoq (…dir)",
   "too": "ham; juda (ortiqcha)",
   "use": "ishlatmoq",
   "for": "uchun",
   "generations": "avlod",
   "problem": "muammo",
   "growing": "o‘smoq",
   "quickly": "tez",
   "launches": "uchirish",
   "cheaper": "arzon",
   "private": "shaxsiy, maxfiy",
   "companies": "kompaniya",
   "launching": "uchirish",
   "provide": "ta’minlamoq; bermoq",
   "number": "raqam; son",
   "risen": "oshgan, ko‘tarilgan",
   "sharply": "keskin ravishda",
   "just": "shunchaki; hozirgina",
   "few": "oz",
   "years": "yil",
   "solutions": "yechim",
   "exist": "mavjud bo‘lmoq",
   "difficult": "qiyin",
   "expensive": "qimmat",
   "new": "yangi",
   "designed": "loyihalashtirmoq / dizayn",
   "fall": "yiqilmoq",
   "back": "orqaga; qaytib",
   "atmosphere": "atmosfera",
   "burn": "yoqmoq; kuymoq",
   "within": "ichida; davomida",
   "end": "oxir",
   "mission": "missiya, vazifa",
   "engineers": "muhandis",
   "testing": "test, sinov",
   "ways": "yo‘l; usul",
   "remove": "olib tashlamoq",
   "using": "ishlatmoq",
   "nets": "to‘r",
   "harpoons": "garpun",
   "magnets": "magnit",
   "robotic": "robotlashtirilgan",
   "arms": "qo‘l",
   "guidelines": "yo‘riqnoma",
   "encourage": "rag‘batlantirmoq",
   "countries": "mamlakat",
   "global": "global, dunyo miqyosidagi",
   "law": "qonun",
   "forces": "majburlamoq",
   "them": "ularni",
   "clean": "toza; tozalamoq",
   "often": "tez-tez",
   "been": "bo‘lgan",
   "seen": "ko‘rilgan",
   "limitless": "cheksiz",
   "reminder": "eslatma",
   "area": "hudud, mintaqa",
   "above": "ustida; yuqorida",
   "our": "bizning",
   "heads": "bosh",
   "polluted": "ifloslangan",
   "we": "biz",
   "do": "qilmoq",
   "not": "emas",
   "take": "olmoq",
   "care": "g‘amxo‘rlik"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Space agencies track more than thirty thousand objects larger than about ten centimetres.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Small pieces of space junk are not dangerous.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "The International Space Station has changed its orbit to avoid debris.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "China and Russia have both destroyed their own satellites with missiles.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Most space junk will fall to Earth within ten years.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "What is the Kessler syndrome?",
    "options": [
     "a disease of astronauts",
     "a chain reaction of collisions creating more and more debris",
     "a law about space junk"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why is the problem growing quickly?",
    "options": [
     "Satellites are bigger.",
     "Launches have become much cheaper.",
     "Old satellites are returning."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "In 2009, an American satellite crashed into a ___ Russian satellite.",
    "answer": "dead"
   },
   {
    "type": "gap",
    "q": "New satellites can be designed to burn up in the ___ .",
    "answer": "atmosphere"
   },
   {
    "type": "gap",
    "q": "There is no global ___ that forces countries to clean up.",
    "answer": "law"
   }
  ],
  "length": 446
 },
 {
  "n": 11,
  "week": 4,
  "topic": "Work",
  "title": "Will machines take our jobs?",
  "gapWords": 2,
  "text": [
   "In the early nineteenth century, groups of English textile workers broke into factories at night and smashed the new machines that were replacing them. They were called Luddites, and their name is still used for people who resist new technology. Their fear — that machines would take away jobs — has returned with every wave of technological change, and today it is stronger than ever because of artificial intelligence and robotics.",
   "History offers some reassurance. Technology has destroyed many jobs, but it has also created new ones, often more than it destroyed. In 1900, around forty percent of American workers were employed in farming; today the figure is less than two percent, yet most people are employed. Tractors and other machines replaced farm workers, but new jobs appeared in factories, offices, shops, hospitals and schools. More recently, computers removed many typists and telephone operators, but created software developers, web designers and data analysts, jobs that nobody could have imagined in 1950.",
   "Economists explain that technology often changes jobs rather than simply eliminating them. Machines usually automate particular tasks, not whole occupations. When cash machines appeared in banks, many people expected bank clerks to disappear. Instead, because each branch needed fewer clerks, banks opened more branches, and clerks spent more time on advice and customer service.",
   "But some experts believe that this time may be different. Earlier machines mostly replaced physical, routine work. Modern artificial intelligence can perform cognitive tasks such as writing texts, translating, analysing documents and even producing images and computer code. This means that office workers, not only factory workers, may be affected. Studies have estimated that a large share of tasks in many jobs could, in theory, be automated with existing technology.",
   "Even if total employment remains high, the transition can be painful. Workers whose skills are replaced may struggle to find equally good jobs, especially older workers and those in regions that depend on a single industry. New jobs may require different skills or be located in different places. Inequality may increase if the benefits of automation go mainly to the companies that own the technology.",
   "Most experts agree that education and training are the key. Skills that machines find hard — creativity, complex problem-solving, communication, empathy and the ability to work with others — are likely to remain valuable. Many argue that learning should not stop at school or university: workers will need to update their skills throughout their careers. Governments can help by supporting retraining programmes and by designing social protection for people during periods of change.",
   "The Luddites were right that machines would destroy their jobs. They were wrong to think that work itself would disappear. The challenge for our generation is to make sure that the change is fair."
  ],
  "words": [
   {
    "en": "textile",
    "uz": "to‘qimachilik"
   },
   {
    "en": "smash",
    "uz": "sindirmoq, mayda-mayda qilmoq"
   },
   {
    "en": "Luddite",
    "uz": "luddit (texnologiyaga qarshi odam)"
   },
   {
    "en": "wave",
    "uz": "to‘lqin"
   },
   {
    "en": "robotics",
    "uz": "robototexnika"
   },
   {
    "en": "reassurance",
    "uz": "taskin, xotirjamlik"
   },
   {
    "en": "figure",
    "uz": "raqam, ko‘rsatkich"
   },
   {
    "en": "typist",
    "uz": "mashinkachi"
   },
   {
    "en": "telephone operator",
    "uz": "telefonchi"
   },
   {
    "en": "data analyst",
    "uz": "ma’lumotlar tahlilchisi"
   },
   {
    "en": "economist",
    "uz": "iqtisodchi"
   },
   {
    "en": "eliminate",
    "uz": "yo‘q qilmoq"
   },
   {
    "en": "automate",
    "uz": "avtomatlashtirmoq"
   },
   {
    "en": "occupation",
    "uz": "kasb"
   },
   {
    "en": "bank clerk",
    "uz": "bank xodimi"
   },
   {
    "en": "branch",
    "uz": "filial"
   },
   {
    "en": "cognitive",
    "uz": "aqliy, kognitiv"
   },
   {
    "en": "in theory",
    "uz": "nazariy jihatdan"
   },
   {
    "en": "transition",
    "uz": "o‘tish davri"
   },
   {
    "en": "complex",
    "uz": "murakkab"
   },
   {
    "en": "empathy",
    "uz": "hamdardlik"
   },
   {
    "en": "retraining",
    "uz": "qayta tayyorlash"
   },
   {
    "en": "social protection",
    "uz": "ijtimoiy himoya"
   }
  ],
  "marks": [
   {
    "f": "telephone operators",
    "uz": "telefonchi",
    "en": "telephone operator"
   },
   {
    "f": "social protection",
    "uz": "ijtimoiy himoya",
    "en": "social protection"
   },
   {
    "f": "data analysts",
    "uz": "ma’lumotlar tahlilchisi",
    "en": "data analyst"
   },
   {
    "f": "reassurance",
    "uz": "taskin, xotirjamlik",
    "en": "reassurance"
   },
   {
    "f": "eliminating",
    "uz": "yo‘q qilmoq",
    "en": "eliminate"
   },
   {
    "f": "occupations",
    "uz": "kasb",
    "en": "occupation"
   },
   {
    "f": "bank clerks",
    "uz": "bank xodimi",
    "en": "bank clerk"
   },
   {
    "f": "economists",
    "uz": "iqtisodchi",
    "en": "economist"
   },
   {
    "f": "transition",
    "uz": "o‘tish davri",
    "en": "transition"
   },
   {
    "f": "retraining",
    "uz": "qayta tayyorlash",
    "en": "retraining"
   },
   {
    "f": "automated",
    "uz": "avtomatlashtirmoq",
    "en": "automate"
   },
   {
    "f": "cognitive",
    "uz": "aqliy, kognitiv",
    "en": "cognitive"
   },
   {
    "f": "in theory",
    "uz": "nazariy jihatdan",
    "en": "in theory"
   },
   {
    "f": "luddites",
    "uz": "luddit (texnologiyaga qarshi odam)",
    "en": "Luddite"
   },
   {
    "f": "robotics",
    "uz": "robototexnika",
    "en": "robotics"
   },
   {
    "f": "automate",
    "uz": "avtomatlashtirmoq",
    "en": "automate"
   },
   {
    "f": "branches",
    "uz": "filial",
    "en": "branch"
   },
   {
    "f": "textile",
    "uz": "to‘qimachilik",
    "en": "textile"
   },
   {
    "f": "smashed",
    "uz": "sindirmoq, mayda-mayda qilmoq",
    "en": "smash"
   },
   {
    "f": "typists",
    "uz": "mashinkachi",
    "en": "typist"
   },
   {
    "f": "complex",
    "uz": "murakkab",
    "en": "complex"
   },
   {
    "f": "empathy",
    "uz": "hamdardlik",
    "en": "empathy"
   },
   {
    "f": "figure",
    "uz": "raqam, ko‘rsatkich",
    "en": "figure"
   },
   {
    "f": "branch",
    "uz": "filial",
    "en": "branch"
   },
   {
    "f": "wave",
    "uz": "to‘lqin",
    "en": "wave"
   }
  ],
  "ideas": [
   {
    "label": "History",
    "text": "Luddites; farming jobs fell from 40% to under 2% in the US, but new jobs appeared."
   },
   {
    "label": "How it works",
    "text": "technology automates tasks rather than whole jobs (cash machines and bank clerks)."
   },
   {
    "label": "This time may be different",
    "text": "AI can do cognitive office work."
   },
   {
    "label": "Solutions",
    "text": "lifelong learning, skills machines find hard (creativity, empathy), retraining, social protection."
   }
  ],
  "gloss": {
   "in": "…da, ichida",
   "the": "(aniq artikl)",
   "early": "erta",
   "nineteenth": "o‘n to‘qqizinchi",
   "century": "asr",
   "groups": "guruh",
   "of": "…ning",
   "english": "ingliz (tili)",
   "textile": "to‘qimachilik",
   "workers": "ishchi",
   "broke": "sindirdi",
   "into": "ichiga",
   "factories": "zavod, fabrika",
   "at": "…da",
   "night": "tun, kecha",
   "and": "va",
   "smashed": "sindirmoq, mayda-mayda qilmoq",
   "new": "yangi",
   "machines": "mashina, qurilma",
   "that": "u; bu; …ki",
   "were": "edi",
   "replacing": "almashtirmoq",
   "them": "ularni",
   "they": "ular",
   "called": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "luddites": "luddit (texnologiyaga qarshi odam)",
   "their": "ularning",
   "name": "ism",
   "is": "bo‘lmoq (…dir)",
   "still": "hali ham",
   "used": "ishlatmoq",
   "for": "uchun",
   "people": "odamlar",
   "who": "kim",
   "resist": "qarshilik ko‘rsatmoq",
   "technology": "texnologiya",
   "fear": "qo‘rquv; qo‘rqmoq",
   "would": "…ardi",
   "take": "olmoq",
   "away": "uzoqqa",
   "jobs": "ish",
   "has": "ega bo‘lmoq",
   "returned": "qaytmoq",
   "with": "bilan",
   "every": "har bir",
   "wave": "to‘lqin",
   "technological": "texnologik",
   "change": "o‘zgarmoq; o‘zgarish",
   "today": "bugun",
   "it": "u (narsa)",
   "stronger": "kuchli",
   "than": "…dan (ko‘ra)",
   "ever": "biror marta; hech qachon",
   "because": "chunki",
   "artificial": "sun’iy",
   "intelligence": "aql-zakovat",
   "robotics": "robototexnika",
   "history": "tarix",
   "offers": "taklif qilmoq",
   "some": "ba’zi; biroz",
   "reassurance": "taskin, xotirjamlik",
   "destroyed": "vayron qilmoq",
   "many": "ko‘p",
   "but": "lekin",
   "also": "ham, shuningdek",
   "created": "yaratmoq",
   "ones": "bir",
   "often": "tez-tez",
   "more": "ko‘proq",
   "around": "atrofida",
   "forty": "qirq",
   "percent": "foiz",
   "american": "amerikalik",
   "employed": "ishga olmoq",
   "farming": "ferma",
   "figure": "raqam, ko‘rsatkich",
   "less": "kamroq",
   "two": "ikki",
   "yet": "hali; ammo",
   "most": "eng ko‘p; ko‘pchilik",
   "are": "bo‘lmoq (…dir)",
   "tractors": "traktor",
   "other": "boshqa",
   "replaced": "almashtirmoq",
   "farm": "ferma",
   "appeared": "ko‘rinmoq",
   "offices": "ofis",
   "shops": "do‘kon",
   "hospitals": "kasalxona",
   "schools": "maktab",
   "recently": "yaqinda",
   "computers": "kompyuter",
   "removed": "olib tashlamoq",
   "typists": "mashinkachi",
   "telephone": "telefon",
   "operators": "operator",
   "software": "dasturiy ta’minot",
   "developers": "ishlab chiqaruvchi, dasturchi",
   "web": "to‘r; internet",
   "designers": "dizayner",
   "data": "ma’lumotlar",
   "analysts": "tahlilchi",
   "nobody": "hech kim",
   "could": "…a olardi",
   "have": "ega bo‘lmoq",
   "imagined": "tasavvur qilmoq",
   "economists": "iqtisodchi",
   "explain": "tushuntirmoq",
   "changes": "o‘zgarmoq; o‘zgarish",
   "rather": "ancha; afzal ko‘rmoq",
   "simply": "oddiygina",
   "eliminating": "yo‘q qilmoq",
   "usually": "odatda",
   "automate": "avtomatlashtirmoq",
   "particular": "alohida; o‘ziga xos; talabchan",
   "tasks": "vazifa",
   "not": "emas",
   "whole": "butun",
   "occupations": "kasb",
   "when": "qachon; …ganda",
   "cash": "naqd pul",
   "banks": "bank",
   "expected": "kutilgan",
   "bank": "bank",
   "clerks": "xizmatchi; sotuvchi",
   "to": "…ga",
   "disappear": "g‘oyib bo‘lmoq",
   "instead": "o‘rniga",
   "each": "har bir",
   "branch": "filial",
   "needed": "kerak bo‘lmoq",
   "fewer": "oz",
   "opened": "ochmoq; ochiq",
   "branches": "filial",
   "spent": "sarfladi",
   "time": "vaqt; marta",
   "on": "…da, ustida",
   "advice": "maslahat",
   "customer": "mijoz",
   "service": "xizmat",
   "experts": "mutaxassis",
   "believe": "ishonmoq",
   "this": "bu",
   "may": "…ishi mumkin",
   "be": "bo‘lmoq (…dir)",
   "different": "turli; farqli",
   "earlier": "erta",
   "mostly": "eng ko‘p; ko‘pchilik",
   "physical": "jismoniy, moddiy",
   "routine": "kundalik tartib, odatiy",
   "work": "ishlamoq; ish",
   "modern": "zamonaviy",
   "can": "…a olmoq",
   "perform": "ijro etmoq",
   "cognitive": "aqliy, kognitiv",
   "such": "shunday",
   "as": "…dek; sifatida",
   "writing": "yozmoq",
   "texts": "matn",
   "translating": "tarjima qilmoq",
   "analysing": "tahlil qilmoq",
   "documents": "hujjat",
   "even": "hatto",
   "producing": "ishlab chiqarmoq",
   "images": "rasm, tasvir",
   "computer": "kompyuter",
   "code": "kod",
   "means": "anglatmoq",
   "office": "ofis",
   "only": "faqat",
   "factory": "zavod, fabrika",
   "affected": "ta’sir qilgan; zarar ko‘rgan",
   "studies": "o‘qimoq; tadqiqot",
   "estimated": "taxmin qilmoq, baholamoq",
   "a": "bitta, bir (artikl)",
   "large": "katta",
   "share": "bo‘lishmoq",
   "theory": "nazariya",
   "automated": "avtomatlashtirmoq",
   "existing": "mavjud bo‘lmoq",
   "if": "agar",
   "total": "umumiy, jami",
   "employment": "ish, band bo‘lish",
   "remains": "qolmoq",
   "high": "baland",
   "transition": "o‘tish davri",
   "painful": "og‘riqli",
   "whose": "kimning",
   "skills": "mahorat, ko‘nikma",
   "struggle": "kurashmoq",
   "find": "topmoq",
   "equally": "teng",
   "good": "yaxshi",
   "especially": "ayniqsa",
   "older": "eski; qari",
   "those": "ular, o‘shalar",
   "regions": "hudud, mintaqa",
   "depend": "bog‘liq bo‘lmoq",
   "single": "bitta, yagona",
   "industry": "sanoat, soha",
   "require": "talab qilmoq, zarur bo‘lmoq",
   "or": "yoki",
   "located": "joylashtirmoq, topmoq",
   "places": "joy",
   "inequality": "tengsizlik",
   "increase": "oshish",
   "benefits": "foyda ko‘rmoq / foyda",
   "automation": "avtomatlashtirish",
   "go": "bormoq",
   "mainly": "asosan",
   "companies": "kompaniya",
   "own": "o‘z",
   "agree": "rozi bo‘lmoq",
   "education": "ta’lim",
   "training": "poyezd",
   "key": "kalit; asosiy",
   "hard": "qiyin; qattiq",
   "creativity": "ijodkorlik, kreativlik",
   "complex": "murakkab",
   "problem": "muammo",
   "solving": "hal qilmoq",
   "communication": "muloqot, aloqa",
   "empathy": "hamdardlik",
   "ability": "qobiliyat",
   "others": "boshqa",
   "likely": "ehtimol",
   "remain": "qolmoq",
   "valuable": "qimmatli / foydali",
   "argue": "bahslashmoq",
   "learning": "o‘rganmoq",
   "should": "…ishi kerak",
   "stop": "to‘xtatmoq; to‘xtamoq",
   "school": "maktab",
   "university": "universitet",
   "will": "…adi (kelasi zamon)",
   "need": "kerak bo‘lmoq",
   "update": "yangilamoq; yangilik",
   "throughout": "davomida, butun mobaynida",
   "careers": "karyera, kasb",
   "governments": "hukumat",
   "help": "yordam bermoq; yordam",
   "by": "tomonidan; yonida",
   "supporting": "qo‘llab- quvvatlamoq / qo‘llab-quvvatlash",
   "retraining": "qayta tayyorlash",
   "programmes": "dasturlamoq / dastur",
   "designing": "loyihalashtirmoq / dizayn",
   "social": "ijtimoiy",
   "protection": "himoya",
   "during": "davomida",
   "periods": "davr, muddat",
   "right": "to‘g‘ri; o‘ng",
   "destroy": "vayron qilmoq",
   "wrong": "noto‘g‘ri",
   "think": "o‘ylamoq",
   "itself": "o‘zini",
   "challenge": "da’vat qilmoq / qiyin vazifa",
   "our": "bizning",
   "generation": "avlod",
   "make": "qilmoq, yasamoq",
   "sure": "ishonchli, amin",
   "fair": "adolatli; yarmarka"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "The Luddites broke machines that were replacing them.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Around forty percent of American workers were farmers in 1900.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Cash machines made bank clerks disappear completely.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Modern artificial intelligence can only do physical work.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Most economists believe all office jobs will disappear within twenty years.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "What happened after cash machines appeared?",
    "options": [
     "Banks closed their branches.",
     "Banks opened more branches and clerks gave more advice.",
     "Clerks earned less money."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Which skills are likely to remain valuable?",
    "options": [
     "typing quickly",
     "creativity, communication and empathy",
     "routine physical work"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Machines usually automate particular tasks, not whole ___ .",
    "answer": "occupations"
   },
   {
    "type": "gap",
    "q": "Inequality may increase if benefits go to the companies that own the ___ .",
    "answer": "technology"
   },
   {
    "type": "gap",
    "q": "Governments can support ___ programmes.",
    "answer": "retraining"
   }
  ],
  "length": 452
 },
 {
  "n": 12,
  "week": 4,
  "topic": "Crime",
  "title": "Do violent video games cause violence?",
  "gapWords": 2,
  "text": [
   "After violent crimes, especially shootings by young people, politicians and journalists often ask the same question: did violent video games play a role? The question is understandable. Many popular games involve shooting, fighting and killing, often with realistic graphics, and many teenagers play them for hours every week. But what does the research actually say?",
   "The debate has been running for more than thirty years. Some early laboratory studies found that after playing violent games, participants behaved slightly more aggressively in experiments — for example, by choosing to blast a partner with a louder noise or by adding more hot sauce to food that another person would have to eat. These studies were often used to argue that games make people violent.",
   "However, critics pointed out serious problems with this research. Laboratory \"aggression\" is very different from real violence; adding hot sauce is not the same as hurting someone. Some studies used small samples or measured aggression in inconsistent ways. When researchers looked at the bigger picture, the results were less dramatic. Large studies that followed young people over several years generally found very small or no links between playing violent games and real-world violence.",
   "Crime statistics also do not support the fear. In many countries, video games became much more popular and more violent between the 1990s and the 2010s, yet youth violence fell during the same period. Countries where young people play a lot of video games, such as South Korea and Japan, have some of the lowest rates of violent crime in the world.",
   "In 2020, the American Psychological Association stated that there is insufficient scientific evidence to support a link between violent video games and violent behaviour, and it urged politicians and the media to stop blaming games for mass shootings. Researchers emphasise that serious violence is caused by a complex mix of factors, such as mental health problems, family violence, social problems and easy access to weapons.",
   "That does not mean that games have no effects at all. Some studies suggest that violent games can make players feel more aggressive for a short time, and like any activity, excessive gaming can take time away from sleep, school and friendships. Age ratings exist for a reason: some content is clearly not suitable for young children, and parents should know what their children are playing.",
   "So, do violent video games cause violence? According to most current research, the answer is: not in any meaningful way. The more important questions may be about how much young people play, what else is happening in their lives, and how adults support them."
  ],
  "words": [
   {
    "en": "shooting",
    "uz": "otishma"
   },
   {
    "en": "politician",
    "uz": "siyosatchi"
   },
   {
    "en": "journalist",
    "uz": "jurnalist"
   },
   {
    "en": "understandable",
    "uz": "tushunarli"
   },
   {
    "en": "realistic",
    "uz": "haqqoniy, real"
   },
   {
    "en": "graphics",
    "uz": "grafika"
   },
   {
    "en": "participant",
    "uz": "ishtirokchi"
   },
   {
    "en": "aggressively",
    "uz": "tajovuzkorona"
   },
   {
    "en": "blast",
    "uz": "qattiq ovoz bilan urmoq"
   },
   {
    "en": "aggression",
    "uz": "tajovuzkorlik"
   },
   {
    "en": "inconsistent",
    "uz": "izchil bo‘lmagan, nomuvofiq"
   },
   {
    "en": "insufficient",
    "uz": "yetarli bo‘lmagan"
   },
   {
    "en": "urge",
    "uz": "chaqirmoq, undamoq"
   },
   {
    "en": "blame",
    "uz": "ayblamoq"
   },
   {
    "en": "mass shooting",
    "uz": "ommaviy otishma"
   },
   {
    "en": "access",
    "uz": "kirish imkoniyati, foydalanish"
   },
   {
    "en": "excessive",
    "uz": "haddan ortiq"
   },
   {
    "en": "age rating",
    "uz": "yosh chegarasi"
   },
   {
    "en": "content",
    "uz": "mazmun, kontent"
   },
   {
    "en": "suitable",
    "uz": "mos"
   },
   {
    "en": "meaningful",
    "uz": "jiddiy, ahamiyatli"
   }
  ],
  "marks": [
   {
    "f": "understandable",
    "uz": "tushunarli",
    "en": "understandable"
   },
   {
    "f": "mass shootings",
    "uz": "ommaviy otishma",
    "en": "mass shooting"
   },
   {
    "f": "participants",
    "uz": "ishtirokchi",
    "en": "participant"
   },
   {
    "f": "aggressively",
    "uz": "tajovuzkorona",
    "en": "aggressively"
   },
   {
    "f": "inconsistent",
    "uz": "izchil bo‘lmagan, nomuvofiq",
    "en": "inconsistent"
   },
   {
    "f": "insufficient",
    "uz": "yetarli bo‘lmagan",
    "en": "insufficient"
   },
   {
    "f": "politicians",
    "uz": "siyosatchi",
    "en": "politician"
   },
   {
    "f": "journalists",
    "uz": "jurnalist",
    "en": "journalist"
   },
   {
    "f": "age ratings",
    "uz": "yosh chegarasi",
    "en": "age rating"
   },
   {
    "f": "aggression",
    "uz": "tajovuzkorlik",
    "en": "aggression"
   },
   {
    "f": "meaningful",
    "uz": "jiddiy, ahamiyatli",
    "en": "meaningful"
   },
   {
    "f": "shootings",
    "uz": "otishma",
    "en": "shooting"
   },
   {
    "f": "realistic",
    "uz": "haqqoniy, real",
    "en": "realistic"
   },
   {
    "f": "excessive",
    "uz": "haddan ortiq",
    "en": "excessive"
   },
   {
    "f": "shooting",
    "uz": "otishma",
    "en": "shooting"
   },
   {
    "f": "graphics",
    "uz": "grafika",
    "en": "graphics"
   },
   {
    "f": "suitable",
    "uz": "mos",
    "en": "suitable"
   },
   {
    "f": "blaming",
    "uz": "ayblamoq",
    "en": "blame"
   },
   {
    "f": "content",
    "uz": "mazmun, kontent",
    "en": "content"
   },
   {
    "f": "access",
    "uz": "kirish imkoniyati, foydalanish",
    "en": "access"
   },
   {
    "f": "blast",
    "uz": "qattiq ovoz bilan urmoq",
    "en": "blast"
   },
   {
    "f": "urged",
    "uz": "chaqirmoq, undamoq",
    "en": "urge"
   }
  ],
  "ideas": [
   {
    "label": "Claim",
    "text": "violent games make young people violent — supported by some early laboratory studies."
   },
   {
    "label": "Criticism",
    "text": "lab \"aggression\" is not real violence; long-term studies find very small or no links."
   },
   {
    "label": "Statistics",
    "text": "youth violence fell while games became more popular; South Korea and Japan have low violent crime."
   },
   {
    "label": "Conclusion",
    "text": "the APA (2020) — insufficient evidence; violence has complex causes; still, use age ratings and limit time."
   }
  ],
  "gloss": {
   "after": "keyin",
   "violent": "zo‘ravon",
   "crimes": "jinoyat",
   "especially": "ayniqsa",
   "shootings": "otishma",
   "by": "tomonidan; yonida",
   "young": "yosh",
   "people": "odamlar",
   "politicians": "siyosatchi",
   "and": "va",
   "journalists": "jurnalist",
   "often": "tez-tez",
   "ask": "so‘ramoq",
   "the": "(aniq artikl)",
   "same": "bir xil",
   "question": "savol",
   "did": "qildi",
   "video": "video",
   "games": "o‘yin",
   "play": "o‘ynamoq",
   "a": "bitta, bir (artikl)",
   "role": "rol; vazifa",
   "is": "bo‘lmoq (…dir)",
   "understandable": "tushunarli",
   "many": "ko‘p",
   "popular": "mashhur, sevimli",
   "involve": "o‘z ichiga olmoq, jalb qilmoq",
   "shooting": "otishma",
   "fighting": "urishish, mushtlashish",
   "killing": "o‘ldirmoq",
   "with": "bilan",
   "realistic": "haqqoniy, real",
   "graphics": "grafika",
   "teenagers": "o‘smir",
   "them": "ularni",
   "for": "uchun",
   "hours": "soat",
   "every": "har bir",
   "week": "hafta",
   "but": "lekin",
   "what": "nima",
   "does": "qilmoq",
   "research": "tadqiqot",
   "actually": "aslida",
   "say": "aytmoq",
   "debate": "bahs, munozara",
   "has": "ega bo‘lmoq",
   "been": "bo‘lgan",
   "running": "yugurmoq",
   "more": "ko‘proq",
   "than": "…dan (ko‘ra)",
   "thirty": "o‘ttiz",
   "years": "yil",
   "some": "ba’zi; biroz",
   "early": "erta",
   "laboratory": "laboratoriya",
   "studies": "o‘qimoq; tadqiqot",
   "found": "topdi",
   "that": "u; bu; …ki",
   "playing": "o‘ynamoq",
   "participants": "ishtirokchi",
   "behaved": "o‘zini tutmoq",
   "slightly": "ozgina",
   "aggressively": "tajovuzkorona",
   "in": "…da, ichida",
   "experiments": "tajriba o‘tkazmoq / tajriba",
   "example": "misol",
   "choosing": "tanlamoq",
   "to": "…ga",
   "blast": "qattiq ovoz bilan urmoq",
   "partner": "sherik",
   "louder": "baland ovozli",
   "noise": "shovqin",
   "or": "yoki",
   "adding": "qo‘shmoq",
   "hot": "issiq",
   "sauce": "sous",
   "food": "ovqat",
   "another": "boshqa bir",
   "person": "odam, shaxs",
   "would": "…ardi",
   "have": "ega bo‘lmoq",
   "eat": "yemoq",
   "these": "bular",
   "were": "edi",
   "used": "ishlatmoq",
   "argue": "bahslashmoq",
   "make": "qilmoq, yasamoq",
   "however": "biroq",
   "critics": "tanqidchi",
   "pointed": "nuqta; point out — ta’kidlamoq",
   "out": "tashqariga",
   "serious": "jiddiy",
   "problems": "muammo",
   "this": "bu",
   "aggression": "tajovuzkorlik",
   "very": "juda",
   "different": "turli; farqli",
   "from": "…dan",
   "real": "haqiqiy",
   "violence": "zo‘ravonlik",
   "not": "emas",
   "as": "…dek; sifatida",
   "hurting": "og‘ritmoq / xafa bo‘lgan",
   "someone": "kimdir",
   "small": "kichik",
   "samples": "namuna",
   "measured": "o‘lchamoq",
   "inconsistent": "izchil bo‘lmagan, nomuvofiq",
   "ways": "yo‘l; usul",
   "when": "qachon; …ganda",
   "researchers": "tadqiqotchi",
   "looked": "qaramoq",
   "at": "…da",
   "bigger": "katta",
   "picture": "rasm",
   "results": "natijalar",
   "less": "kamroq",
   "dramatic": "dramatik, keskin",
   "large": "katta",
   "followed": "ergashmoq; kuzatmoq",
   "over": "ustida; …dan ortiq",
   "several": "bir nechta",
   "generally": "umuman olganda",
   "no": "yo‘q; hech",
   "links": "bog‘lamoq / havola",
   "between": "orasida",
   "world": "dunyo",
   "crime": "jinoyat",
   "statistics": "statistika",
   "also": "ham, shuningdek",
   "do": "qilmoq",
   "support": "qo‘llab- quvvatlamoq / qo‘llab-quvvatlash",
   "fear": "qo‘rquv; qo‘rqmoq",
   "countries": "mamlakat",
   "became": "bo‘lib qoldi",
   "much": "ko‘p",
   "s": "(1990s — 1990-yillar)",
   "yet": "hali; ammo",
   "youth": "yoshlik, yoshlar",
   "fell": "tushdi, kamaydi",
   "during": "davomida",
   "period": "davr, muddat",
   "where": "qayerda",
   "lot": "ko‘p (a lot of)",
   "of": "…ning",
   "such": "shunday",
   "south": "janub",
   "korea": "Koreya",
   "japan": "Yaponiya",
   "lowest": "past",
   "rates": "sur’at; tezlik",
   "american": "amerikalik",
   "psychological": "psixologik",
   "association": "bog‘liqlik",
   "stated": "shtat; davlat",
   "there": "u yerda; (there is/are) bor",
   "insufficient": "yetarli bo‘lmagan",
   "scientific": "ilmiy",
   "evidence": "dalil",
   "link": "bog‘lamoq / havola",
   "behaviour": "xulq-atvor",
   "it": "u (narsa)",
   "urged": "chaqirmoq, undamoq",
   "media": "ommaviy axborot vositalari",
   "stop": "to‘xtatmoq; to‘xtamoq",
   "blaming": "ayblamoq",
   "mass": "massa; katta miqdor",
   "emphasise": "ta’kidlamoq",
   "caused": "sabab bo‘lmoq / sabab",
   "complex": "murakkab",
   "mix": "aralashtirmoq",
   "factors": "omil",
   "mental": "aqliy, ruhiy",
   "health": "sog‘liq",
   "family": "oila",
   "social": "ijtimoiy",
   "easy": "oson",
   "access": "kirish imkoniyati, foydalanish",
   "weapons": "qurol",
   "mean": "anglatmoq",
   "effects": "ta’sir, natija",
   "all": "hamma, barcha",
   "suggest": "taklif qilmoq",
   "can": "…a olmoq",
   "players": "o‘yinchi",
   "feel": "his qilmoq",
   "aggressive": "tajovuzkor",
   "short": "qisqa",
   "time": "vaqt; marta",
   "like": "kabi; yoqtirmoq",
   "any": "har qanday; biror",
   "activity": "faoliyat, mashg‘ulot",
   "excessive": "haddan ortiq",
   "gaming": "o‘yin",
   "take": "olmoq",
   "away": "uzoqqa",
   "sleep": "uxlamoq; uyqu",
   "school": "maktab",
   "friendships": "do‘stlik",
   "age": "yosh",
   "ratings": "baho, reyting",
   "exist": "mavjud bo‘lmoq",
   "reason": "sabab",
   "content": "mazmun, kontent",
   "clearly": "aniq, tushunarli",
   "suitable": "mos",
   "children": "bolalar",
   "parents": "ota-ona",
   "should": "…ishi kerak",
   "know": "bilmoq",
   "their": "ularning",
   "are": "bo‘lmoq (…dir)",
   "so": "shuning uchun; shunday",
   "cause": "sabab bo‘lmoq / sabab",
   "according": "(according to — …ga ko‘ra)",
   "most": "eng ko‘p; ko‘pchilik",
   "current": "hozirgi",
   "answer": "javob bermoq; javob",
   "meaningful": "jiddiy, ahamiyatli",
   "way": "yo‘l; usul",
   "important": "muhim",
   "questions": "savol",
   "may": "…ishi mumkin",
   "be": "bo‘lmoq (…dir)",
   "about": "haqida; taxminan",
   "how": "qanday; qancha",
   "else": "boshqa (someone else — boshqa birov)",
   "happening": "sodir bo‘lmoq",
   "lives": "hayot",
   "adults": "katta yoshli odam"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "The debate about violent games has been running for more than thirty years.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Adding hot sauce in an experiment is the same as real violence.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Youth violence increased while video games became more popular.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "South Korea and Japan have low rates of violent crime.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Most parents check what games their children play.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "What did the American Psychological Association say in 2020?",
    "options": [
     "Violent games cause mass shootings.",
     "There is insufficient evidence of a link between violent games and violent behaviour.",
     "Video games should be banned."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "According to the passage, what can excessive gaming do?",
    "options": [
     "cause mass shootings",
     "take time away from sleep, school and friendships",
     "improve school results"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Serious violence is caused by a complex mix of ___ .",
    "answer": "factors"
   },
   {
    "type": "gap",
    "q": "Age ___ exist because some content is not suitable for young children.",
    "answer": "ratings"
   },
   {
    "type": "gap",
    "q": "Large studies found very small or no ___ between violent games and real violence.",
    "answer": "links"
   }
  ],
  "length": 431
 },
 {
  "n": 13,
  "week": 5,
  "topic": "Health",
  "title": "Why teenagers cannot get up in the morning",
  "gapWords": 2,
  "text": [
   "Parents of teenagers often complain that their children stay up late at night and are almost impossible to wake in the morning. It is easy to blame phones, games or simple laziness. But scientists say that biology also plays an important role.",
   "Our sleep is controlled partly by an internal body clock, known as the circadian rhythm, which runs on a cycle of roughly twenty-four hours. One of its signals is melatonin, a hormone that makes us feel sleepy. In adults and younger children, melatonin is usually released in the evening, at around nine or ten o'clock. During adolescence, however, the body clock shifts later. Research shows that many teenagers do not start producing melatonin until around eleven o'clock at night, or even later. As a result, they do not feel tired at the time their parents think they should go to bed.",
   "At the same time, teenagers need a lot of sleep: about eight to ten hours a night, according to sleep experts. If a teenager falls asleep at midnight and has to get up at half past six for school, they will regularly sleep far less than they need. Over a week, this creates a large \"sleep debt\". Some students try to catch up at weekends by sleeping until noon, but this can shift their body clock even later, making Monday morning even harder.",
   "The consequences of chronic sleep loss are serious. Tired students find it harder to concentrate, remember information and control their emotions. They are more likely to feel anxious or depressed, to have accidents and, according to some studies, to make unhealthy food choices.",
   "This has led some schools to experiment with later start times. In the United States, the American Academy of Pediatrics recommended that middle and high schools should not start before half past eight. Several studies of schools that moved their start time later found that students slept longer, attended class more regularly and were less sleepy during lessons; some schools also reported better grades. In 2022, California became the first American state to pass a law setting later start times for most public high schools.",
   "Not everyone agrees. Later start times can create problems for school buses, parents' work schedules and after-school activities. Critics also argue that if school starts later, teenagers will simply go to bed even later.",
   "Meanwhile, sleep experts offer advice that teenagers can follow themselves. Bright light in the morning helps to move the body clock earlier, while screens and bright light late in the evening delay it. Keeping a regular schedule, even at weekends, and avoiding caffeine in the afternoon can also help. Biology may make early mornings difficult, but good habits can make them less painful."
  ],
  "words": [
   {
    "en": "complain",
    "uz": "shikoyat qilmoq"
   },
   {
    "en": "laziness",
    "uz": "dangasalik"
   },
   {
    "en": "biology",
    "uz": "biologiya"
   },
   {
    "en": "internal",
    "uz": "ichki"
   },
   {
    "en": "circadian rhythm",
    "uz": "sirkad ritm (kun-tun maromi)"
   },
   {
    "en": "cycle",
    "uz": "sikl, aylanish"
   },
   {
    "en": "roughly",
    "uz": "taxminan"
   },
   {
    "en": "melatonin",
    "uz": "melatonin (uyqu gormoni)"
   },
   {
    "en": "hormone",
    "uz": "gormon"
   },
   {
    "en": "adolescence",
    "uz": "o‘smirlik davri"
   },
   {
    "en": "shift",
    "uz": "siljimoq"
   },
   {
    "en": "sleep debt",
    "uz": "uyqu qarzi"
   },
   {
    "en": "catch up",
    "uz": "yetib olmoq, o‘rnini to‘ldirmoq"
   },
   {
    "en": "chronic",
    "uz": "surunkali"
   },
   {
    "en": "depressed",
    "uz": "tushkun"
   },
   {
    "en": "attend",
    "uz": "qatnashmoq"
   },
   {
    "en": "state",
    "uz": "shtat"
   },
   {
    "en": "schedule",
    "uz": "jadval"
   },
   {
    "en": "delay",
    "uz": "kechiktirmoq"
   },
   {
    "en": "caffeine",
    "uz": "kofein"
   }
  ],
  "marks": [
   {
    "f": "circadian rhythm",
    "uz": "sirkad ritm (kun-tun maromi)",
    "en": "circadian rhythm"
   },
   {
    "f": "adolescence",
    "uz": "o‘smirlik davri",
    "en": "adolescence"
   },
   {
    "f": "sleep debt",
    "uz": "uyqu qarzi",
    "en": "sleep debt"
   },
   {
    "f": "melatonin",
    "uz": "melatonin (uyqu gormoni)",
    "en": "melatonin"
   },
   {
    "f": "depressed",
    "uz": "tushkun",
    "en": "depressed"
   },
   {
    "f": "schedules",
    "uz": "jadval",
    "en": "schedule"
   },
   {
    "f": "complain",
    "uz": "shikoyat qilmoq",
    "en": "complain"
   },
   {
    "f": "laziness",
    "uz": "dangasalik",
    "en": "laziness"
   },
   {
    "f": "internal",
    "uz": "ichki",
    "en": "internal"
   },
   {
    "f": "catch up",
    "uz": "yetib olmoq, o‘rnini to‘ldirmoq",
    "en": "catch up"
   },
   {
    "f": "attended",
    "uz": "qatnashmoq",
    "en": "attend"
   },
   {
    "f": "schedule",
    "uz": "jadval",
    "en": "schedule"
   },
   {
    "f": "caffeine",
    "uz": "kofein",
    "en": "caffeine"
   },
   {
    "f": "biology",
    "uz": "biologiya",
    "en": "biology"
   },
   {
    "f": "roughly",
    "uz": "taxminan",
    "en": "roughly"
   },
   {
    "f": "hormone",
    "uz": "gormon",
    "en": "hormone"
   },
   {
    "f": "chronic",
    "uz": "surunkali",
    "en": "chronic"
   },
   {
    "f": "shifts",
    "uz": "siljimoq",
    "en": "shift"
   },
   {
    "f": "states",
    "uz": "shtat",
    "en": "state"
   },
   {
    "f": "cycle",
    "uz": "sikl, aylanish",
    "en": "cycle"
   },
   {
    "f": "shift",
    "uz": "siljimoq",
    "en": "shift"
   },
   {
    "f": "state",
    "uz": "shtat",
    "en": "state"
   },
   {
    "f": "delay",
    "uz": "kechiktirmoq",
    "en": "delay"
   }
  ],
  "ideas": [
   {
    "label": "Cause",
    "text": "in adolescence the body clock shifts later — melatonin is released around eleven o'clock or later."
   },
   {
    "label": "Problem",
    "text": "teenagers need eight to ten hours but often sleep much less; a \"sleep debt\" builds up."
   },
   {
    "label": "Effects",
    "text": "poor concentration and memory, anxiety, accidents, unhealthy food choices."
   },
   {
    "label": "Solutions",
    "text": "later school start times (California, 2022); morning light, fewer screens at night, a regular schedule, no afternoon caffeine."
   }
  ],
  "gloss": {
   "parents": "ota-ona",
   "of": "…ning",
   "teenagers": "o‘smir",
   "often": "tez-tez",
   "complain": "shikoyat qilmoq",
   "that": "u; bu; …ki",
   "their": "ularning",
   "children": "bolalar",
   "stay": "turmoq, qolmoq",
   "up": "yuqoriga",
   "late": "kech",
   "at": "…da",
   "night": "tun, kecha",
   "and": "va",
   "are": "bo‘lmoq (…dir)",
   "almost": "deyarli",
   "impossible": "imkonsiz",
   "to": "…ga",
   "wake": "uyg‘onmoq",
   "in": "…da, ichida",
   "the": "(aniq artikl)",
   "morning": "ertalab",
   "it": "u (narsa)",
   "is": "bo‘lmoq (…dir)",
   "easy": "oson",
   "blame": "ayb",
   "phones": "telefon",
   "games": "o‘yin",
   "or": "yoki",
   "simple": "oddiy",
   "laziness": "dangasalik",
   "but": "lekin",
   "scientists": "olim",
   "say": "aytmoq",
   "biology": "biologiya",
   "also": "ham, shuningdek",
   "plays": "o‘ynamoq",
   "an": "bitta, bir (artikl)",
   "important": "muhim",
   "role": "rol; vazifa",
   "our": "bizning",
   "sleep": "uxlamoq; uyqu",
   "controlled": "nazorat",
   "partly": "qisman",
   "by": "tomonidan; yonida",
   "internal": "ichki",
   "body": "tana",
   "clock": "soat (devor soati)",
   "known": "ma’lum, taniqli",
   "as": "…dek; sifatida",
   "circadian": "sirkad (kun-tun)",
   "rhythm": "ritm, ohang",
   "which": "qaysi",
   "runs": "yugurmoq",
   "on": "…da, ustida",
   "a": "bitta, bir (artikl)",
   "cycle": "sikl, aylanish",
   "roughly": "taxminan",
   "twenty": "yigirma",
   "four": "to‘rt",
   "hours": "soat",
   "one": "bir",
   "its": "uning",
   "signals": "signal, belgi",
   "melatonin": "melatonin (uyqu gormoni)",
   "hormone": "gormon",
   "makes": "qilmoq, yasamoq",
   "us": "bizni",
   "feel": "his qilmoq",
   "sleepy": "uyqusiragan",
   "adults": "katta yoshli odam",
   "younger": "yosh",
   "usually": "odatda",
   "released": "ozod qilmoq; chiqarmoq",
   "evening": "kechqurun",
   "around": "atrofida",
   "nine": "to‘qqiz",
   "ten": "o‘n",
   "o'clock": "soat (…da)",
   "during": "davomida",
   "adolescence": "o‘smirlik davri",
   "however": "biroq",
   "shifts": "siljimoq",
   "later": "keyinroq",
   "research": "tadqiqot",
   "shows": "ko‘rsatmoq",
   "many": "ko‘p",
   "do": "qilmoq",
   "not": "emas",
   "start": "boshlamoq",
   "producing": "ishlab chiqarmoq",
   "until": "…gacha",
   "eleven": "o‘n bir",
   "even": "hatto",
   "result": "natijalanmoq / natija",
   "they": "ular",
   "tired": "charchagan",
   "time": "vaqt; marta",
   "think": "o‘ylamoq",
   "should": "…ishi kerak",
   "go": "bormoq",
   "bed": "karavot (go to bed — yotmoq)",
   "same": "bir xil",
   "need": "kerak bo‘lmoq",
   "lot": "ko‘p (a lot of)",
   "about": "haqida; taxminan",
   "eight": "sakkiz",
   "according": "(according to — …ga ko‘ra)",
   "experts": "mutaxassis",
   "if": "agar",
   "teenager": "o‘smir",
   "falls": "yiqilmoq",
   "asleep": "uxlayotgan",
   "midnight": "yarim tun",
   "has": "ega bo‘lmoq",
   "get": "olmoq; bo‘lib qolmoq",
   "half": "yarim",
   "past": "o‘tmish",
   "six": "olti",
   "for": "uchun",
   "school": "maktab",
   "will": "…adi (kelasi zamon)",
   "regularly": "muntazam; odatiy",
   "far": "uzoq",
   "less": "kamroq",
   "than": "…dan (ko‘ra)",
   "over": "ustida; …dan ortiq",
   "week": "hafta",
   "this": "bu",
   "creates": "yaratmoq",
   "large": "katta",
   "debt": "qarz",
   "some": "ba’zi; biroz",
   "students": "o‘quvchi, talaba",
   "try": "harakat qilmoq",
   "catch": "tutmoq, ushlamoq",
   "weekends": "hafta oxiri",
   "sleeping": "uxlamoq; uyqu",
   "noon": "tush payti",
   "can": "…a olmoq",
   "shift": "siljimoq",
   "making": "qilmoq, yasamoq",
   "monday": "dushanba",
   "harder": "qiyin; qattiq",
   "consequences": "oqibat",
   "chronic": "surunkali",
   "loss": "yo‘qotish",
   "serious": "jiddiy",
   "find": "topmoq",
   "concentrate": "diqqatni jamlamoq",
   "remember": "eslamoq",
   "information": "ma’lumot",
   "control": "nazorat",
   "emotions": "his-tuyg‘u",
   "more": "ko‘proq",
   "likely": "ehtimol",
   "anxious": "xavotirli",
   "depressed": "tushkun",
   "have": "ega bo‘lmoq",
   "accidents": "tasodifiy hodisa, avariya",
   "studies": "o‘qimoq; tadqiqot",
   "make": "qilmoq, yasamoq",
   "unhealthy": "nosog‘lom",
   "food": "ovqat",
   "choices": "tanlov",
   "led": "olib keldi; boshqargan",
   "schools": "maktab",
   "experiment": "tajriba o‘tkazmoq / tajriba",
   "with": "bilan",
   "times": "Tim (ism)",
   "united": "birlashgan",
   "states": "shtat",
   "american": "amerikalik",
   "academy": "akademiya",
   "pediatrics": "pediatriya",
   "recommended": "tavsiya qilmoq",
   "middle": "o‘rta; markaz",
   "high": "baland",
   "before": "oldin",
   "several": "bir nechta",
   "moved": "harakatlanmoq; ko‘chmoq",
   "found": "topdi",
   "slept": "uxladi",
   "longer": "uzun; uzoq",
   "attended": "qatnashmoq",
   "class": "sinf; dars",
   "were": "edi",
   "lessons": "dars",
   "reported": "xabar bermoq",
   "better": "yaxshiroq",
   "grades": "baho",
   "california": "Kaliforniya",
   "became": "bo‘lib qoldi",
   "first": "birinchi; avval",
   "state": "shtat",
   "pass": "(imtihondan) o‘tmoq",
   "law": "qonun",
   "setting": "qo‘ymoq; to‘plam",
   "most": "eng ko‘p; ko‘pchilik",
   "public": "jamoatchilik; ommaviy",
   "everyone": "hamma",
   "agrees": "rozi bo‘lmoq",
   "create": "yaratmoq",
   "problems": "muammo",
   "buses": "avtobus",
   "work": "ishlamoq; ish",
   "schedules": "jadval",
   "after": "keyin",
   "activities": "faoliyat, mashg‘ulot",
   "critics": "tanqidchi",
   "argue": "bahslashmoq",
   "starts": "boshlamoq",
   "simply": "oddiygina",
   "meanwhile": "shu orada",
   "offer": "taklif qilmoq",
   "advice": "maslahat",
   "follow": "ergashmoq; kuzatmoq",
   "themselves": "o‘zlarini",
   "bright": "yorqin",
   "light": "yorug‘; yengil",
   "helps": "yordam bermoq; yordam",
   "move": "harakatlanmoq; ko‘chmoq",
   "earlier": "erta",
   "while": "…ayotganda",
   "screens": "ekran",
   "delay": "kechiktirmoq",
   "keeping": "saqlamoq",
   "regular": "muntazam; odatiy",
   "schedule": "jadval",
   "avoiding": "qochmoq, oldini olmoq",
   "caffeine": "kofein",
   "afternoon": "tushdan keyin",
   "help": "yordam bermoq; yordam",
   "may": "…ishi mumkin",
   "early": "erta",
   "mornings": "ertalab",
   "difficult": "qiyin",
   "good": "yaxshi",
   "habits": "odat",
   "them": "ularni",
   "painful": "og‘riqli"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "The circadian rhythm runs on a cycle of roughly twenty-four hours.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "In teenagers, melatonin is usually released earlier than in adults.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Sleeping until noon at weekends can make Monday morning harder.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "California was the first American state to pass a law on later school start times.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Most schools in Europe start after half past eight.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "What did several studies of schools with later start times find?",
    "options": [
     "Students went to bed much later.",
     "Students slept longer and attended class more regularly.",
     "Grades fell."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What do critics say about later start times?",
    "options": [
     "They are too expensive for students.",
     "They create problems for buses, parents' schedules and activities.",
     "They make students too sleepy."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Melatonin is a ___ that makes us feel sleepy.",
    "answer": "hormone"
   },
   {
    "type": "gap",
    "q": "Teenagers who sleep too little create a large sleep ___ .",
    "answer": "debt"
   },
   {
    "type": "gap",
    "q": "Bright light in the ___ helps to move the body clock earlier.",
    "answer": "morning"
   }
  ],
  "length": 452
 },
 {
  "n": 14,
  "week": 5,
  "topic": "Education",
  "title": "Should university be free?",
  "gapWords": 2,
  "text": [
   "In some countries, going to university costs almost nothing. In others, students finish their studies with debts that can take decades to repay. This difference reflects a basic question that societies answer in different ways: who should pay for higher education — the student or the state?",
   "Germany is a well-known example of the first approach. Most public universities there charge no tuition fees, even for international students, although students pay a small fee each semester for administration and public transport. Norway, Finland and several other European countries also offer free or nearly free higher education to many students. Supporters of this model argue that education is a public good. A society with many well-educated people benefits as a whole: graduates usually earn more and therefore pay more tax, they are healthier, and they contribute more to science, culture and the economy. Free education also means that talented young people from poor families are not prevented from studying by the cost.",
   "Other countries, such as the United States and the United Kingdom, rely heavily on tuition fees. In England, many students borrow money from a government loan scheme to pay their fees and living costs. They only start repaying when their income reaches a certain level, and part of the debt may be cancelled after many years. Supporters of fees argue that graduates are the main winners from a degree, so it is fair that they pay at least part of the cost, rather than taxpayers who may never have gone to university themselves. They also say that fees give universities more money, which can improve quality, and encourage students to choose their courses carefully.",
   "The evidence is mixed. Free university does not automatically mean that more poor students study. In some countries with free tuition, students from wealthy families are still much more likely to go to university, because inequality starts much earlier, in schools. Living costs, not only fees, are also a major barrier; many students cannot afford rent and food without working. On the other hand, high fees and large debts can discourage students from lower-income families, and they may influence which careers graduates choose, pushing them towards well-paid jobs rather than teaching or nursing.",
   "Many countries therefore combine different tools: low or no fees, grants for students from poorer families, scholarships for excellent students and loans that are repaid only when graduates can afford it. In Uzbekistan, for example, universities offer both state-funded places, awarded on the basis of entrance exam results, and paid contract places.",
   "There is no perfect model. But most experts agree on one principle: no talented student should be unable to study simply because of money."
  ],
  "words": [
   {
    "en": "debt",
    "uz": "qarz"
   },
   {
    "en": "repay",
    "uz": "qaytarib to‘lamoq"
   },
   {
    "en": "reflect",
    "uz": "aks ettirmoq"
   },
   {
    "en": "higher education",
    "uz": "oliy ta’lim"
   },
   {
    "en": "semester",
    "uz": "semestr"
   },
   {
    "en": "administration",
    "uz": "ma’muriyat"
   },
   {
    "en": "public good",
    "uz": "jamoat ne’mati"
   },
   {
    "en": "graduate",
    "uz": "bitiruvchi"
   },
   {
    "en": "rely",
    "uz": "tayanmoq"
   },
   {
    "en": "borrow",
    "uz": "qarz olmoq"
   },
   {
    "en": "scheme",
    "uz": "dastur, tizim"
   },
   {
    "en": "cancel",
    "uz": "bekor qilmoq"
   },
   {
    "en": "taxpayer",
    "uz": "soliq to‘lovchi"
   },
   {
    "en": "wealthy",
    "uz": "boy"
   },
   {
    "en": "barrier",
    "uz": "to‘siq"
   },
   {
    "en": "discourage",
    "uz": "ruhini tushirmoq, qaytarmoq"
   },
   {
    "en": "nursing",
    "uz": "hamshiralik"
   },
   {
    "en": "grant",
    "uz": "grant"
   },
   {
    "en": "state-funded",
    "uz": "davlat hisobidan"
   },
   {
    "en": "award",
    "uz": "bermoq, taqdirlamoq"
   },
   {
    "en": "entrance exam",
    "uz": "kirish imtihoni"
   },
   {
    "en": "contract",
    "uz": "kontrakt, shartnoma"
   },
   {
    "en": "principle",
    "uz": "tamoyil"
   }
  ],
  "marks": [
   {
    "f": "higher education",
    "uz": "oliy ta’lim",
    "en": "higher education"
   },
   {
    "f": "administration",
    "uz": "ma’muriyat",
    "en": "administration"
   },
   {
    "f": "entrance exam",
    "uz": "kirish imtihoni",
    "en": "entrance exam"
   },
   {
    "f": "state-funded",
    "uz": "davlat hisobidan",
    "en": "state-funded"
   },
   {
    "f": "public good",
    "uz": "jamoat ne’mati",
    "en": "public good"
   },
   {
    "f": "discourage",
    "uz": "ruhini tushirmoq, qaytarmoq",
    "en": "discourage"
   },
   {
    "f": "graduates",
    "uz": "bitiruvchi",
    "en": "graduate"
   },
   {
    "f": "cancelled",
    "uz": "bekor qilmoq",
    "en": "cancel"
   },
   {
    "f": "taxpayers",
    "uz": "soliq to‘lovchi",
    "en": "taxpayer"
   },
   {
    "f": "principle",
    "uz": "tamoyil",
    "en": "principle"
   },
   {
    "f": "repaying",
    "uz": "qaytarib to‘lamoq",
    "en": "repay"
   },
   {
    "f": "reflects",
    "uz": "aks ettirmoq",
    "en": "reflect"
   },
   {
    "f": "semester",
    "uz": "semestr",
    "en": "semester"
   },
   {
    "f": "contract",
    "uz": "kontrakt, shartnoma",
    "en": "contract"
   },
   {
    "f": "wealthy",
    "uz": "boy",
    "en": "wealthy"
   },
   {
    "f": "barrier",
    "uz": "to‘siq",
    "en": "barrier"
   },
   {
    "f": "nursing",
    "uz": "hamshiralik",
    "en": "nursing"
   },
   {
    "f": "awarded",
    "uz": "bermoq, taqdirlamoq",
    "en": "award"
   },
   {
    "f": "borrow",
    "uz": "qarz olmoq",
    "en": "borrow"
   },
   {
    "f": "scheme",
    "uz": "dastur, tizim",
    "en": "scheme"
   },
   {
    "f": "grants",
    "uz": "grant",
    "en": "grant"
   },
   {
    "f": "debts",
    "uz": "qarz",
    "en": "debt"
   },
   {
    "f": "repay",
    "uz": "qaytarib to‘lamoq",
    "en": "repay"
   },
   {
    "f": "debt",
    "uz": "qarz",
    "en": "debt"
   },
   {
    "f": "rely",
    "uz": "tayanmoq",
    "en": "rely"
   }
  ],
  "ideas": [
   {
    "label": "Free university (Germany, Norway, Finland)",
    "text": "education is a public good; graduates pay more tax; poor students can study."
   },
   {
    "label": "Fees (USA, UK)",
    "text": "graduates benefit most, so they should pay; more money for universities; careful course choices."
   },
   {
    "label": "Evidence",
    "text": "free tuition does not end inequality; living costs are a big barrier; debts can push graduates away from teaching or nursing."
   },
   {
    "label": "Mixed solutions",
    "text": "low fees, grants, scholarships, income-based loans; Uzbekistan — state-funded and contract places."
   }
  ],
  "gloss": {
   "in": "…da, ichida",
   "some": "ba’zi; biroz",
   "countries": "mamlakat",
   "going": "borayotgan",
   "to": "…ga",
   "university": "universitet",
   "costs": "turmoq (narxda) / narx",
   "almost": "deyarli",
   "nothing": "hech narsa",
   "others": "boshqa",
   "students": "o‘quvchi, talaba",
   "finish": "tugatmoq",
   "their": "ularning",
   "studies": "o‘qimoq; tadqiqot",
   "with": "bilan",
   "debts": "qarz",
   "that": "u; bu; …ki",
   "can": "…a olmoq",
   "take": "olmoq",
   "decades": "o‘n yillik",
   "repay": "qaytarib to‘lamoq",
   "this": "bu",
   "difference": "farq",
   "reflects": "aks ettirmoq",
   "a": "bitta, bir (artikl)",
   "basic": "asosiy",
   "question": "savol",
   "societies": "jamiyat",
   "answer": "javob bermoq; javob",
   "different": "turli; farqli",
   "ways": "yo‘l; usul",
   "who": "kim",
   "should": "…ishi kerak",
   "pay": "to‘lamoq",
   "for": "uchun",
   "higher": "baland",
   "education": "ta’lim",
   "the": "(aniq artikl)",
   "student": "o‘quvchi, talaba",
   "or": "yoki",
   "state": "shtat; davlat",
   "germany": "Germaniya",
   "is": "bo‘lmoq (…dir)",
   "well": "yaxshi",
   "known": "ma’lum, taniqli",
   "example": "misol",
   "of": "…ning",
   "first": "birinchi; avval",
   "approach": "yaqinlashmoq",
   "most": "eng ko‘p; ko‘pchilik",
   "public": "jamoatchilik; ommaviy",
   "universities": "universitet",
   "there": "u yerda; (there is/are) bor",
   "charge": "ayblamoq",
   "no": "yo‘q; hech",
   "tuition": "o‘qitish, ta’lim",
   "fees": "to‘lov, haq",
   "even": "hatto",
   "international": "xalqaro",
   "although": "garchi",
   "small": "kichik",
   "fee": "to‘lov, haq",
   "each": "har bir",
   "semester": "semestr",
   "administration": "ma’muriyat",
   "and": "va",
   "transport": "transport",
   "norway": "Norvegiya",
   "finland": "Finlandiya",
   "several": "bir nechta",
   "other": "boshqa",
   "european": "yevropa",
   "also": "ham, shuningdek",
   "offer": "taklif qilmoq",
   "free": "bepul; bo‘sh",
   "nearly": "deyarli",
   "many": "ko‘p",
   "supporters": "tarafdor",
   "model": "model, nusxa",
   "argue": "bahslashmoq",
   "good": "yaxshi",
   "society": "jamiyat",
   "educated": "ma’lumotli",
   "people": "odamlar",
   "benefits": "foyda ko‘rmoq / foyda",
   "as": "…dek; sifatida",
   "whole": "butun",
   "graduates": "bitiruvchi",
   "usually": "odatda",
   "earn": "pul topmoq",
   "more": "ko‘proq",
   "therefore": "shuning uchun",
   "tax": "soliq solmoq / soliq",
   "they": "ular",
   "are": "bo‘lmoq (…dir)",
   "healthier": "sog‘lom",
   "contribute": "hissa qo‘shmoq",
   "science": "fan",
   "culture": "madaniyat",
   "economy": "iqtisodiyot",
   "means": "anglatmoq",
   "talented": "iqtidorli, iste’dodli",
   "young": "yosh",
   "from": "…dan",
   "poor": "kambag‘al",
   "families": "oila",
   "not": "emas",
   "prevented": "oldini olmoq",
   "studying": "o‘qimoq; tadqiqot",
   "by": "tomonidan; yonida",
   "cost": "turmoq (narxda) / narx",
   "such": "shunday",
   "united": "birlashgan",
   "states": "shtat; davlat",
   "kingdom": "qirollik",
   "rely": "tayanmoq",
   "heavily": "og‘ir",
   "on": "…da, ustida",
   "england": "Angliya",
   "borrow": "qarz olmoq",
   "money": "pul",
   "government": "hukumat",
   "loan": "qarz",
   "scheme": "dastur, tizim",
   "living": "yashamoq",
   "only": "faqat",
   "start": "boshlamoq",
   "repaying": "qaytarib to‘lamoq",
   "when": "qachon; …ganda",
   "income": "daromad",
   "reaches": "yetib bormoq",
   "certain": "aniq, ishonchli",
   "level": "daraja",
   "part": "qism",
   "debt": "qarz",
   "may": "…ishi mumkin",
   "be": "bo‘lmoq (…dir)",
   "cancelled": "bekor qilmoq",
   "after": "keyin",
   "years": "yil",
   "main": "asosiy",
   "winners": "g‘oliblar, yutuvchilar",
   "degree": "diplom, daraja",
   "so": "shuning uchun; shunday",
   "it": "u (narsa)",
   "fair": "adolatli; yarmarka",
   "at": "…da",
   "least": "eng kami",
   "rather": "ancha; afzal ko‘rmoq",
   "than": "…dan (ko‘ra)",
   "taxpayers": "soliq to‘lovchi",
   "never": "hech qachon",
   "have": "ega bo‘lmoq",
   "gone": "ketgan",
   "themselves": "o‘zlarini",
   "say": "aytmoq",
   "give": "bermoq",
   "which": "qaysi",
   "improve": "yaxshilamoq",
   "quality": "sifat",
   "encourage": "rag‘batlantirmoq",
   "choose": "tanlamoq",
   "courses": "kurs (of course — albatta)",
   "carefully": "ehtiyotkorlik bilan",
   "evidence": "dalil",
   "mixed": "aralashtirmoq",
   "does": "qilmoq",
   "automatically": "avtomatik ravishda",
   "mean": "anglatmoq",
   "study": "o‘qimoq; tadqiqot",
   "wealthy": "boy",
   "still": "hali ham",
   "much": "ko‘p",
   "likely": "ehtimol",
   "go": "bormoq",
   "because": "chunki",
   "inequality": "tengsizlik",
   "starts": "boshlamoq",
   "earlier": "erta",
   "schools": "maktab",
   "major": "asosiy; mutaxassislik",
   "barrier": "to‘siq",
   "cannot": "…a olmaydi",
   "afford": "pul yetkazmoq (xarid uchun)",
   "rent": "ijaraga olmoq / ijara haqi",
   "food": "ovqat",
   "without": "…siz",
   "working": "ishlamoq; ish",
   "hand": "qo‘l",
   "high": "baland",
   "large": "katta",
   "discourage": "ruhini tushirmoq, qaytarmoq",
   "lower": "pasaytirmoq; pastki",
   "influence": "ta’sir",
   "careers": "karyera, kasb",
   "pushing": "undab",
   "them": "ularni",
   "towards": "tomon",
   "paid": "to‘ladi",
   "jobs": "ish",
   "teaching": "o‘rgatmoq",
   "nursing": "hamshiralik",
   "combine": "birlashtirmoq",
   "tools": "asbob",
   "low": "past",
   "grants": "grant",
   "poorer": "kambag‘al",
   "scholarships": "stipendiya, grant",
   "excellent": "a’lo",
   "loans": "qarz",
   "repaid": "qaytarib to‘langan",
   "uzbekistan": "O‘zbekiston",
   "both": "ikkalasi",
   "funded": "mablag‘ bilan ta’minlamoq",
   "places": "joy",
   "awarded": "bermoq, taqdirlamoq",
   "basis": "asos",
   "entrance": "kirish joyi",
   "exam": "imtihon",
   "results": "natijalar",
   "contract": "kontrakt, shartnoma",
   "perfect": "mukammal",
   "but": "lekin",
   "experts": "mutaxassis",
   "agree": "rozi bo‘lmoq",
   "one": "bir",
   "principle": "tamoyil",
   "unable": "qodir emas",
   "simply": "oddiygina"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Most public universities in Germany do not charge tuition fees.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "In England, students must start repaying their loans immediately after graduating.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Supporters of free education say graduates usually pay more tax.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Free university always means that more poor students study.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Most students in Uzbekistan study on contract places.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "Why, according to supporters of fees, is it fair for graduates to pay?",
    "options": [
     "They have more free time.",
     "They are the main winners from a degree.",
     "They want better teachers."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "How can high debts influence graduates?",
    "options": [
     "They choose to study longer.",
     "They may push them towards well-paid jobs rather than teaching or nursing.",
     "They make them work abroad."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "German students pay a small fee each ___ for administration and transport.",
    "answer": "semester"
   },
   {
    "type": "gap",
    "q": "Living costs are also a major ___ for many students.",
    "answer": "barrier"
   },
   {
    "type": "gap",
    "q": "In Uzbekistan, state-funded places are awarded on the basis of ___ results.",
    "answer": "entrance exam"
   }
  ],
  "length": 448
 },
 {
  "n": 15,
  "week": 5,
  "topic": "Environment",
  "title": "Why cities are hotter",
  "gapWords": 2,
  "text": [
   "On a summer afternoon, the centre of a big city can be several degrees hotter than the countryside around it. At night, the difference can be even greater. This phenomenon is known as the urban heat island effect, and as climate change brings more frequent heatwaves, it is becoming a serious problem for millions of people.",
   "Several factors make cities hotter. Dark surfaces such as asphalt roads and roofs absorb a large amount of sunlight during the day and release the heat slowly at night, so cities do not cool down properly. Concrete and brick buildings store heat in the same way. Cities also have fewer trees and less open soil. In the countryside, plants release water vapour through their leaves, which cools the air, a little like sweat cools our skin. Tall buildings can block the wind, and cars, air conditioners and factories produce additional heat. Ironically, air conditioners make the street outside hotter while they cool the room inside.",
   "High temperatures are not just uncomfortable; they can be deadly. During heatwaves, hospitals see more patients with heatstroke, heart problems and breathing difficulties. Old people, small children, people with chronic illnesses and those who work outdoors are most at risk. In some cities, heat also increases air pollution, because certain pollutants form more quickly in hot, sunny weather. Poorer neighbourhoods often suffer most, because they tend to have fewer parks and trees and more people living in buildings that are hard to cool.",
   "Fortunately, there are many ways to cool cities. The most effective is often to plant more trees. Trees provide shade and cool the air through evaporation; a street with large trees can be noticeably cooler than a similar street without them. Parks and green spaces create \"cool islands\" within the city. Green roofs, covered with plants, and green walls can reduce the temperature of buildings. Painting roofs and pavements in light colours, which reflect more sunlight, is a cheap and simple solution; some cities have painted thousands of roofs white.",
   "Water helps too. Fountains, canals and lakes cool the surrounding air. Traditional architecture often offers clever ideas. In Central Asia, old cities were built with narrow streets that stay in shade, courtyards with trees, and thick walls that keep houses cool during the day. Some modern architects are rediscovering these techniques.",
   "Cities such as Medellín in Colombia have created \"green corridors\" of trees and plants along busy roads, and reported significant falls in temperature. As cities continue to grow, designing them to stay cool will be one of the most important tasks for planners in the coming decades."
  ],
  "words": [
   {
    "en": "countryside",
    "uz": "qishloq joylar"
   },
   {
    "en": "phenomenon",
    "uz": "hodisa"
   },
   {
    "en": "urban",
    "uz": "shaharga oid"
   },
   {
    "en": "heat island",
    "uz": "issiqlik oroli"
   },
   {
    "en": "heatwave",
    "uz": "jazirama to‘lqini"
   },
   {
    "en": "surface",
    "uz": "sirt"
   },
   {
    "en": "asphalt",
    "uz": "asfalt"
   },
   {
    "en": "brick",
    "uz": "g‘isht"
   },
   {
    "en": "water vapour",
    "uz": "suv bug‘i"
   },
   {
    "en": "additional",
    "uz": "qo‘shimcha"
   },
   {
    "en": "ironically",
    "uz": "kinoyali tarzda"
   },
   {
    "en": "heatstroke",
    "uz": "issiq urishi"
   },
   {
    "en": "pollutant",
    "uz": "ifloslantiruvchi modda"
   },
   {
    "en": "fortunately",
    "uz": "baxtga"
   },
   {
    "en": "evaporation",
    "uz": "bug‘lanish"
   },
   {
    "en": "noticeably",
    "uz": "sezilarli darajada"
   },
   {
    "en": "green roof",
    "uz": "yashil tom"
   },
   {
    "en": "pavement",
    "uz": "piyodalar yo‘lagi"
   },
   {
    "en": "reflect",
    "uz": "qaytarmoq (nur)"
   },
   {
    "en": "fountain",
    "uz": "favvora"
   },
   {
    "en": "canal",
    "uz": "kanal"
   },
   {
    "en": "architecture",
    "uz": "me’morchilik"
   },
   {
    "en": "courtyard",
    "uz": "hovli"
   },
   {
    "en": "architect",
    "uz": "me’mor"
   },
   {
    "en": "corridor",
    "uz": "yo‘lak"
   },
   {
    "en": "significant",
    "uz": "sezilarli"
   },
   {
    "en": "planner",
    "uz": "rejalashtiruvchi (shaharsozlik)"
   }
  ],
  "marks": [
   {
    "f": "water vapour",
    "uz": "suv bug‘i",
    "en": "water vapour"
   },
   {
    "f": "architecture",
    "uz": "me’morchilik",
    "en": "architecture"
   },
   {
    "f": "countryside",
    "uz": "qishloq joylar",
    "en": "countryside"
   },
   {
    "f": "heat island",
    "uz": "issiqlik oroli",
    "en": "heat island"
   },
   {
    "f": "fortunately",
    "uz": "baxtga",
    "en": "fortunately"
   },
   {
    "f": "evaporation",
    "uz": "bug‘lanish",
    "en": "evaporation"
   },
   {
    "f": "green roofs",
    "uz": "yashil tom",
    "en": "green roof"
   },
   {
    "f": "significant",
    "uz": "sezilarli",
    "en": "significant"
   },
   {
    "f": "phenomenon",
    "uz": "hodisa",
    "en": "phenomenon"
   },
   {
    "f": "additional",
    "uz": "qo‘shimcha",
    "en": "additional"
   },
   {
    "f": "ironically",
    "uz": "kinoyali tarzda",
    "en": "ironically"
   },
   {
    "f": "heatstroke",
    "uz": "issiq urishi",
    "en": "heatstroke"
   },
   {
    "f": "pollutants",
    "uz": "ifloslantiruvchi modda",
    "en": "pollutant"
   },
   {
    "f": "noticeably",
    "uz": "sezilarli darajada",
    "en": "noticeably"
   },
   {
    "f": "courtyards",
    "uz": "hovli",
    "en": "courtyard"
   },
   {
    "f": "architects",
    "uz": "me’mor",
    "en": "architect"
   },
   {
    "f": "heatwaves",
    "uz": "jazirama to‘lqini",
    "en": "heatwave"
   },
   {
    "f": "pavements",
    "uz": "piyodalar yo‘lagi",
    "en": "pavement"
   },
   {
    "f": "fountains",
    "uz": "favvora",
    "en": "fountain"
   },
   {
    "f": "corridors",
    "uz": "yo‘lak",
    "en": "corridor"
   },
   {
    "f": "surfaces",
    "uz": "sirt",
    "en": "surface"
   },
   {
    "f": "planners",
    "uz": "rejalashtiruvchi (shaharsozlik)",
    "en": "planner"
   },
   {
    "f": "asphalt",
    "uz": "asfalt",
    "en": "asphalt"
   },
   {
    "f": "reflect",
    "uz": "qaytarmoq (nur)",
    "en": "reflect"
   },
   {
    "f": "canals",
    "uz": "kanal",
    "en": "canal"
   },
   {
    "f": "urban",
    "uz": "shaharga oid",
    "en": "urban"
   },
   {
    "f": "brick",
    "uz": "g‘isht",
    "en": "brick"
   }
  ],
  "ideas": [
   {
    "label": "Causes",
    "text": "dark surfaces, concrete and brick, few trees, tall buildings block wind, cars and air conditioners."
   },
   {
    "label": "Effects",
    "text": "heatstroke, heart and breathing problems; old people, children, outdoor workers and poor neighbourhoods suffer most."
   },
   {
    "label": "Solutions",
    "text": "trees, parks, green roofs and walls, light-coloured roofs, water, traditional Central Asian architecture."
   },
   {
    "label": "Example",
    "text": "green corridors in Medellín; designing cool cities is a key task for the future."
   }
  ],
  "gloss": {
   "on": "…da, ustida",
   "a": "bitta, bir (artikl)",
   "summer": "yoz",
   "afternoon": "tushdan keyin",
   "the": "(aniq artikl)",
   "centre": "markaz",
   "of": "…ning",
   "big": "katta",
   "city": "shahar",
   "can": "…a olmoq",
   "be": "bo‘lmoq (…dir)",
   "several": "bir nechta",
   "degrees": "diplom, daraja",
   "hotter": "issiq",
   "than": "…dan (ko‘ra)",
   "countryside": "qishloq joylar",
   "around": "atrofida",
   "it": "u (narsa)",
   "at": "…da",
   "night": "tun, kecha",
   "difference": "farq",
   "even": "hatto",
   "greater": "katta, ajoyib",
   "this": "bu",
   "phenomenon": "hodisa",
   "is": "bo‘lmoq (…dir)",
   "known": "ma’lum, taniqli",
   "as": "…dek; sifatida",
   "urban": "shaharga oid",
   "heat": "issiqlik; isitmoq",
   "island": "orol",
   "effect": "ta’sir, natija",
   "and": "va",
   "climate": "iqlim",
   "change": "o‘zgarmoq; o‘zgarish",
   "brings": "olib kelmoq",
   "more": "ko‘proq",
   "frequent": "tez-tez bo‘ladigan; muntazam",
   "heatwaves": "jazirama to‘lqini",
   "becoming": "bo‘lib qolmoq",
   "serious": "jiddiy",
   "problem": "muammo",
   "for": "uchun",
   "millions": "million",
   "people": "odamlar",
   "factors": "omil",
   "make": "qilmoq, yasamoq",
   "cities": "shahar",
   "dark": "qorong‘i",
   "surfaces": "sirt",
   "such": "shunday",
   "asphalt": "asfalt",
   "roads": "yo‘l",
   "roofs": "tom",
   "absorb": "singdirmoq",
   "large": "katta",
   "amount": "miqdor",
   "sunlight": "quyosh nuri",
   "during": "davomida",
   "day": "kun",
   "release": "ozod qilmoq; chiqarmoq",
   "slowly": "sekin",
   "so": "shuning uchun; shunday",
   "do": "qilmoq",
   "not": "emas",
   "cool": "salqin",
   "down": "pastga",
   "properly": "to‘g‘ri; munosib",
   "concrete": "beton; aniq",
   "brick": "g‘isht",
   "buildings": "bino",
   "store": "do‘kon; saqlamoq",
   "in": "…da, ichida",
   "same": "bir xil",
   "way": "yo‘l; usul",
   "also": "ham, shuningdek",
   "have": "ega bo‘lmoq",
   "fewer": "oz",
   "trees": "daraxt",
   "less": "kamroq",
   "open": "ochmoq; ochiq",
   "soil": "tuproq",
   "plants": "o‘simlik; ekmoq",
   "water": "suv",
   "vapour": "bug‘",
   "through": "orqali",
   "their": "ularning",
   "leaves": "qoldiradi; barglar",
   "which": "qaysi",
   "cools": "salqin",
   "air": "havo",
   "little": "kichik; oz",
   "like": "kabi; yoqtirmoq",
   "sweat": "ter",
   "our": "bizning",
   "skin": "teri",
   "tall": "baland bo‘yli",
   "block": "to‘smoq; blok",
   "wind": "shamol",
   "cars": "mashina",
   "conditioners": "konditsionerlar",
   "factories": "zavod, fabrika",
   "produce": "ishlab chiqarmoq",
   "additional": "qo‘shimcha",
   "ironically": "kinoyali tarzda",
   "street": "ko‘cha",
   "outside": "tashqarida",
   "while": "…ayotganda",
   "they": "ular",
   "room": "xona",
   "inside": "ichki qism; ichida",
   "high": "baland",
   "temperatures": "harorat",
   "are": "bo‘lmoq (…dir)",
   "just": "shunchaki; hozirgina",
   "uncomfortable": "noqulay",
   "deadly": "o‘lik",
   "hospitals": "kasalxona",
   "see": "ko‘rmoq",
   "patients": "bemorlar",
   "with": "bilan",
   "heatstroke": "issiq urishi",
   "heart": "yurak",
   "problems": "muammo",
   "breathing": "nafas",
   "difficulties": "qiyinchiliklar",
   "old": "eski; qari",
   "small": "kichik",
   "children": "bolalar",
   "chronic": "surunkali, uzoq davom etuvchi",
   "illnesses": "kasallik",
   "those": "ular, o‘shalar",
   "who": "kim",
   "work": "ishlamoq; ish",
   "outdoors": "ochiq havoda",
   "most": "eng ko‘p; ko‘pchilik",
   "risk": "xavf ostiga qo‘ymoq / xavf, tavakkal",
   "some": "ba’zi; biroz",
   "increases": "oshish",
   "pollution": "ifloslanish",
   "because": "chunki",
   "certain": "aniq, ishonchli",
   "pollutants": "ifloslantiruvchi modda",
   "form": "shakl; tur",
   "quickly": "tez",
   "hot": "issiq",
   "sunny": "quyoshli",
   "weather": "ob-havo",
   "poorer": "kambag‘al",
   "neighbourhoods": "mahalla, atrof- hudud",
   "often": "tez-tez",
   "suffer": "azob chekmoq, aziyat chekmoq",
   "tend": "moyil bo‘lmoq",
   "to": "…ga",
   "parks": "bog‘",
   "living": "yashamoq",
   "that": "u; bu; …ki",
   "hard": "qiyin; qattiq",
   "fortunately": "baxtga",
   "there": "u yerda; (there is/are) bor",
   "many": "ko‘p",
   "ways": "yo‘l; usul",
   "effective": "samarali",
   "plant": "o‘simlik; ekmoq",
   "provide": "ta’minlamoq; bermoq",
   "shade": "soya",
   "evaporation": "bug‘lanish",
   "noticeably": "sezilarli darajada",
   "cooler": "salqin",
   "similar": "o‘xshash",
   "without": "…siz",
   "them": "ularni",
   "green": "yashil",
   "spaces": "bo‘sh joy; makon",
   "create": "yaratmoq",
   "islands": "orol",
   "within": "ichida; davomida",
   "covered": "yopmoq",
   "walls": "devor",
   "reduce": "kamaytirmoq",
   "temperature": "harorat",
   "painting": "rasm",
   "pavements": "piyodalar yo‘lagi",
   "light": "yorug‘; yengil",
   "colours": "rang",
   "reflect": "qaytarmoq (nur)",
   "cheap": "arzon",
   "simple": "oddiy",
   "solution": "yechim",
   "painted": "bo‘yamoq (rasm)",
   "thousands": "ming",
   "white": "oq",
   "helps": "yordam bermoq; yordam",
   "too": "ham; juda (ortiqcha)",
   "fountains": "favvora",
   "canals": "kanal",
   "lakes": "ko‘l",
   "surrounding": "o‘rab olmoq",
   "traditional": "an’anaviy",
   "architecture": "me’morchilik",
   "offers": "taklif qilmoq",
   "clever": "aqlli, zukko",
   "ideas": "g‘oya, fikr",
   "central": "markaziy",
   "asia": "Osiyo",
   "were": "edi",
   "built": "qurdi",
   "narrow": "tor",
   "streets": "ko‘cha",
   "stay": "turmoq, qolmoq",
   "courtyards": "hovli",
   "thick": "qalin",
   "keep": "saqlamoq",
   "houses": "uy",
   "modern": "zamonaviy",
   "architects": "me’mor",
   "rediscovering": "qayta kashf qilmoqda",
   "these": "bular",
   "techniques": "texnika, usul",
   "medellín": "Medelin (shahar)",
   "colombia": "Kolumbiya",
   "created": "yaratmoq",
   "corridors": "yo‘lak",
   "along": "bo‘ylab",
   "busy": "band",
   "reported": "xabar bermoq",
   "significant": "sezilarli",
   "falls": "yiqilmoq",
   "continue": "davom etmoq",
   "grow": "o‘smoq",
   "designing": "loyihalashtirmoq / dizayn",
   "will": "…adi (kelasi zamon)",
   "one": "bir",
   "important": "muhim",
   "tasks": "vazifa",
   "planners": "rejalashtiruvchi (shaharsozlik)",
   "coming": "kelmoq",
   "decades": "o‘n yillik"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "City centres can be several degrees hotter than the countryside.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Dark surfaces cool down quickly at night.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Air conditioners make the street outside hotter.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Medellín has the most trees of any city in South America.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Old cities in Central Asia had narrow streets that stayed in shade.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "Why do poorer neighbourhoods often suffer most from heat?",
    "options": [
     "They are further from the sea.",
     "They have fewer parks and trees.",
     "They have more air conditioners."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Which is described as a cheap and simple solution?",
    "options": [
     "building fountains",
     "painting roofs and pavements in light colours",
     "moving to the countryside"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Plants release water ___ through their leaves, which cools the air.",
    "answer": "vapour"
   },
   {
    "type": "gap",
    "q": "Parks and green spaces create cool ___ within the city.",
    "answer": "islands"
   },
   {
    "type": "gap",
    "q": "Medellín has created green ___ of trees along busy roads.",
    "answer": "corridors"
   }
  ],
  "length": 432
 },
 {
  "n": 16,
  "week": 6,
  "topic": "Technology",
  "title": "Deepfakes: seeing is no longer believing",
  "gapWords": 2,
  "text": [
   "A video shows a famous politician saying something shocking. The voice is his, the face is his, and his lips move perfectly with the words. But he never said them. The video is a deepfake: a fake image, video or audio recording created with artificial intelligence.",
   "The word \"deepfake\" comes from \"deep learning\", a type of artificial intelligence, and \"fake\". To create one, a program is trained on many examples of a person's face or voice. It learns to copy their expressions, movements and way of speaking, and then it can make them appear to say or do almost anything. A few years ago, this required powerful computers and technical skills. Today, apps and websites can create convincing fakes in minutes, and voice cloning can copy a person's voice from just a short recording.",
   "Deepfake technology has some positive uses. Film studios use it to make actors look younger or to translate films so that actors' lips match the new language. It can bring historical figures to life in museums and education. People who have lost their voice through illness can use voice cloning to speak again in a voice that sounds like their own.",
   "But the risks are serious. Criminals have used cloned voices to trick people into sending money; in some cases, a \"relative\" calls in panic asking for urgent help, or a fake \"boss\" tells an employee to transfer funds. Deepfakes can be used to spread false information during elections or to damage someone's reputation. A large number of harmful deepfakes are fake intimate images of real people, especially women, made without their consent, which can cause enormous distress.",
   "There is also a less obvious danger. As people learn that videos can be faked, they may start to doubt everything, including real evidence. A politician caught on camera doing something wrong could simply claim that the video is a deepfake. Researchers call this the \"liar's dividend\".",
   "How can society respond? Technology companies are developing tools to detect deepfakes and to add invisible \"watermarks\" to AI-generated content. Some countries have made laws against creating harmful deepfakes, particularly intimate images and election fraud. But detection is a constant race: as detection improves, so do the fakes.",
   "For ordinary people, the best defence is critical thinking. Be suspicious of shocking videos, especially if they come from unknown sources. Check whether reliable news organisations are reporting the same story. If someone calls asking urgently for money, hang up and call the person back on a number you know. Some families now agree on a secret word to confirm that a call is genuine. In an age of deepfakes, a healthy amount of doubt is not paranoia; it is common sense."
  ],
  "words": [
   {
    "en": "deepfake",
    "uz": "dipfeyk (sun’iy intellektda yasalgan soxta video)"
   },
   {
    "en": "lips",
    "uz": "lablar"
   },
   {
    "en": "audio recording",
    "uz": "audio yozuv"
   },
   {
    "en": "deep learning",
    "uz": "chuqur o‘rganish (sun’iy intellekt turi)"
   },
   {
    "en": "expression",
    "uz": "ifoda"
   },
   {
    "en": "technical",
    "uz": "texnik"
   },
   {
    "en": "voice cloning",
    "uz": "ovozni klonlash"
   },
   {
    "en": "actor",
    "uz": "aktyor"
   },
   {
    "en": "historical figure",
    "uz": "tarixiy shaxs"
   },
   {
    "en": "relative",
    "uz": "qarindosh"
   },
   {
    "en": "urgent",
    "uz": "shoshilinch"
   },
   {
    "en": "funds",
    "uz": "mablag‘"
   },
   {
    "en": "election",
    "uz": "saylov"
   },
   {
    "en": "reputation",
    "uz": "obro‘"
   },
   {
    "en": "intimate",
    "uz": "shaxsiy, intim"
   },
   {
    "en": "consent",
    "uz": "rozilik"
   },
   {
    "en": "distress",
    "uz": "iztirob"
   },
   {
    "en": "doubt",
    "uz": "shubhalanmoq; shubha"
   },
   {
    "en": "liar",
    "uz": "yolg‘onchi"
   },
   {
    "en": "dividend",
    "uz": "foyda, dividend"
   },
   {
    "en": "watermark",
    "uz": "suv belgisi"
   },
   {
    "en": "detection",
    "uz": "aniqlash"
   },
   {
    "en": "defence",
    "uz": "himoya"
   },
   {
    "en": "critical thinking",
    "uz": "tanqidiy fikrlash"
   },
   {
    "en": "suspicious",
    "uz": "shubhali"
   },
   {
    "en": "hang up",
    "uz": "go‘shakni qo‘ymoq"
   },
   {
    "en": "genuine",
    "uz": "haqiqiy"
   },
   {
    "en": "paranoia",
    "uz": "paranoya (haddan ortiq shubha)"
   },
   {
    "en": "common sense",
    "uz": "sog‘lom fikr"
   }
  ],
  "marks": [
   {
    "f": "historical figures",
    "uz": "tarixiy shaxs",
    "en": "historical figure"
   },
   {
    "f": "critical thinking",
    "uz": "tanqidiy fikrlash",
    "en": "critical thinking"
   },
   {
    "f": "audio recording",
    "uz": "audio yozuv",
    "en": "audio recording"
   },
   {
    "f": "deep learning",
    "uz": "chuqur o‘rganish (sun’iy intellekt turi)",
    "en": "deep learning"
   },
   {
    "f": "voice cloning",
    "uz": "ovozni klonlash",
    "en": "voice cloning"
   },
   {
    "f": "common sense",
    "uz": "sog‘lom fikr",
    "en": "common sense"
   },
   {
    "f": "expressions",
    "uz": "ifoda",
    "en": "expression"
   },
   {
    "f": "reputation",
    "uz": "obro‘",
    "en": "reputation"
   },
   {
    "f": "watermarks",
    "uz": "suv belgisi",
    "en": "watermark"
   },
   {
    "f": "suspicious",
    "uz": "shubhali",
    "en": "suspicious"
   },
   {
    "f": "deepfakes",
    "uz": "dipfeyk (sun’iy intellektda yasalgan soxta video)",
    "en": "deepfake"
   },
   {
    "f": "technical",
    "uz": "texnik",
    "en": "technical"
   },
   {
    "f": "elections",
    "uz": "saylov",
    "en": "election"
   },
   {
    "f": "detection",
    "uz": "aniqlash",
    "en": "detection"
   },
   {
    "f": "deepfake",
    "uz": "dipfeyk (sun’iy intellektda yasalgan soxta video)",
    "en": "deepfake"
   },
   {
    "f": "relative",
    "uz": "qarindosh",
    "en": "relative"
   },
   {
    "f": "election",
    "uz": "saylov",
    "en": "election"
   },
   {
    "f": "intimate",
    "uz": "shaxsiy, intim",
    "en": "intimate"
   },
   {
    "f": "distress",
    "uz": "iztirob",
    "en": "distress"
   },
   {
    "f": "dividend",
    "uz": "foyda, dividend",
    "en": "dividend"
   },
   {
    "f": "paranoia",
    "uz": "paranoya (haddan ortiq shubha)",
    "en": "paranoia"
   },
   {
    "f": "consent",
    "uz": "rozilik",
    "en": "consent"
   },
   {
    "f": "defence",
    "uz": "himoya",
    "en": "defence"
   },
   {
    "f": "hang up",
    "uz": "go‘shakni qo‘ymoq",
    "en": "hang up"
   },
   {
    "f": "genuine",
    "uz": "haqiqiy",
    "en": "genuine"
   },
   {
    "f": "actors",
    "uz": "aktyor",
    "en": "actor"
   },
   {
    "f": "urgent",
    "uz": "shoshilinch",
    "en": "urgent"
   },
   {
    "f": "funds",
    "uz": "mablag‘",
    "en": "funds"
   },
   {
    "f": "doubt",
    "uz": "shubhalanmoq; shubha",
    "en": "doubt"
   },
   {
    "f": "lips",
    "uz": "lablar",
    "en": "lips"
   },
   {
    "f": "liar",
    "uz": "yolg‘onchi",
    "en": "liar"
   }
  ],
  "ideas": [
   {
    "label": "What",
    "text": "fake images, videos or audio made with AI; now possible in minutes with apps."
   },
   {
    "label": "Positive uses",
    "text": "films, education and museums, voice cloning for people who lost their voice."
   },
   {
    "label": "Risks",
    "text": "fraud with cloned voices, election disinformation, damaged reputations, intimate images without consent, the \"liar's dividend\"."
   },
   {
    "label": "Responses",
    "text": "detection tools, watermarks, laws; critical thinking, checking sources, calling back, family secret words."
   }
  ],
  "gloss": {
   "a": "bitta, bir (artikl)",
   "video": "video",
   "shows": "ko‘rsatmoq",
   "famous": "taniqli, mashhur",
   "politician": "siyosatchi",
   "saying": "aytmoq",
   "something": "nimadir",
   "shocking": "hayratga solmoq, shok",
   "the": "(aniq artikl)",
   "voice": "ovoz",
   "is": "bo‘lmoq (…dir)",
   "his": "uning",
   "face": "yuz; duch kelmoq",
   "and": "va",
   "lips": "lablar",
   "move": "harakatlanmoq; ko‘chmoq",
   "perfectly": "mukammal",
   "with": "bilan",
   "words": "so‘z",
   "but": "lekin",
   "he": "u (erkak)",
   "never": "hech qachon",
   "said": "aytdi",
   "them": "ularni",
   "deepfake": "dipfeyk (sun’iy intellektda yasalgan soxta video)",
   "fake": "soxta",
   "image": "rasm, tasvir",
   "or": "yoki",
   "audio": "audio",
   "recording": "yozuv",
   "created": "yaratmoq",
   "artificial": "sun’iy",
   "intelligence": "aql-zakovat",
   "word": "so‘z",
   "comes": "kelmoq",
   "from": "…dan",
   "deep": "chuqur",
   "learning": "o‘rganmoq",
   "type": "tur",
   "of": "…ning",
   "to": "…ga",
   "create": "yaratmoq",
   "one": "bir",
   "program": "dasturlamoq / dastur",
   "trained": "poyezd",
   "on": "…da, ustida",
   "many": "ko‘p",
   "examples": "misol",
   "person's": "odam, shaxs",
   "it": "u (narsa)",
   "learns": "o‘rganmoq",
   "copy": "nusxa ko‘chirmoq",
   "their": "ularning",
   "expressions": "ifoda",
   "movements": "harakat",
   "way": "yo‘l; usul",
   "speaking": "gapirmoq",
   "then": "keyin; o‘shanda",
   "can": "…a olmoq",
   "make": "qilmoq, yasamoq",
   "appear": "ko‘rinmoq",
   "say": "aytmoq",
   "do": "qilmoq",
   "almost": "deyarli",
   "anything": "biror narsa, hech narsa",
   "few": "oz",
   "years": "yil",
   "ago": "oldin",
   "this": "bu",
   "required": "talab qilmoq, zarur bo‘lmoq",
   "powerful": "kuchli",
   "computers": "kompyuter",
   "technical": "texnik",
   "skills": "mahorat, ko‘nikma",
   "today": "bugun",
   "apps": "ilova, dastur",
   "websites": "veb-sayt",
   "convincing": "ishonarli",
   "fakes": "soxta",
   "in": "…da, ichida",
   "minutes": "daqiqa",
   "cloning": "klonlash",
   "just": "shunchaki; hozirgina",
   "short": "qisqa",
   "technology": "texnologiya",
   "has": "ega bo‘lmoq",
   "some": "ba’zi; biroz",
   "positive": "ijobiy",
   "uses": "ishlatmoq",
   "film": "film",
   "studios": "studiya",
   "use": "ishlatmoq",
   "actors": "aktyor",
   "look": "qaramoq",
   "younger": "yosh",
   "translate": "tarjima qilmoq",
   "films": "film",
   "so": "shuning uchun; shunday",
   "that": "u; bu; …ki",
   "match": "mos kelmoq",
   "new": "yangi",
   "language": "til",
   "bring": "olib kelmoq",
   "historical": "tarixiy",
   "figures": "raqam, ko‘rsatkich",
   "life": "hayot",
   "museums": "muzey",
   "education": "ta’lim",
   "people": "odamlar",
   "who": "kim",
   "have": "ega bo‘lmoq",
   "lost": "yo‘qotdi; adashgan",
   "through": "orqali",
   "illness": "kasallik",
   "speak": "gapirmoq",
   "again": "yana",
   "sounds": "tuyuladi; ovozlar",
   "like": "kabi; yoqtirmoq",
   "own": "o‘z",
   "risks": "xavf ostiga qo‘ymoq / xavf, tavakkal",
   "are": "bo‘lmoq (…dir)",
   "serious": "jiddiy",
   "criminals": "jinoyatchi / jinoiy",
   "used": "ishlatmoq",
   "cloned": "klon; genetik nusxa",
   "voices": "ovoz",
   "trick": "hiyla; aldov",
   "into": "ichiga",
   "sending": "yubormoq",
   "money": "pul",
   "cases": "holatlar",
   "relative": "qarindosh",
   "calls": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "panic": "vahima",
   "asking": "so‘ramoq",
   "for": "uchun",
   "urgent": "shoshilinch",
   "help": "yordam bermoq; yordam",
   "boss": "boshliq",
   "tells": "aytmoq",
   "an": "bitta, bir (artikl)",
   "employee": "xodim",
   "transfer": "o‘tkazmoq, ko‘chirmoq",
   "funds": "mablag‘",
   "deepfakes": "dipfeyk (sun’iy intellektda yasalgan soxta video)",
   "be": "bo‘lmoq (…dir)",
   "spread": "tarqalish",
   "false": "yolg‘on, noto‘g‘ri",
   "information": "ma’lumot",
   "during": "davomida",
   "elections": "saylov",
   "damage": "zarar",
   "someone's": "kimdir",
   "reputation": "obro‘",
   "large": "katta",
   "number": "raqam; son",
   "harmful": "zararli",
   "intimate": "shaxsiy, intim",
   "images": "rasm, tasvir",
   "real": "haqiqiy",
   "especially": "ayniqsa",
   "women": "ayollar",
   "made": "qildi, yasadi",
   "without": "…siz",
   "consent": "rozilik",
   "which": "qaysi",
   "cause": "sabab bo‘lmoq / sabab",
   "enormous": "ulkan",
   "distress": "iztirob",
   "there": "u yerda; (there is/are) bor",
   "also": "ham, shuningdek",
   "less": "kamroq",
   "obvious": "aniq, ravshan",
   "danger": "xavf",
   "as": "…dek; sifatida",
   "learn": "o‘rganmoq",
   "videos": "video",
   "faked": "soxta",
   "they": "ular",
   "may": "…ishi mumkin",
   "start": "boshlamoq",
   "doubt": "shubhalanmoq; shubha",
   "everything": "hamma narsa",
   "including": "o‘z ichiga olmoq",
   "evidence": "dalil",
   "caught": "tutdi; yuqtirdi (kasallik)",
   "camera": "kamera",
   "doing": "qilayotgan",
   "wrong": "noto‘g‘ri",
   "could": "…a olardi",
   "simply": "oddiygina",
   "claim": "da’vo qilmoq",
   "researchers": "tadqiqotchi",
   "call": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "liar's": "yolg‘onchi",
   "dividend": "foyda, dividend",
   "how": "qanday; qancha",
   "society": "jamiyat",
   "respond": "javob bermoq; munosabat bildirmoq",
   "companies": "kompaniya",
   "developing": "rivojlanayotgan",
   "tools": "asbob",
   "detect": "aniqlamoq",
   "add": "qo‘shmoq",
   "invisible": "ko‘rinmas",
   "watermarks": "suv belgisi",
   "ai": "AI (sun’iy intellekt)",
   "generated": "hosil qilmoq",
   "content": "mazmun; mamnun",
   "countries": "mamlakat",
   "laws": "qonun",
   "against": "qarshi",
   "creating": "yaratmoq",
   "particularly": "ayniqsa",
   "election": "saylov",
   "fraud": "firibgarlik; aldov",
   "detection": "aniqlash",
   "constant": "doimiy",
   "race": "poyga; raqobatlashmoq",
   "improves": "yaxshilamoq",
   "ordinary": "oddiy",
   "best": "eng yaxshi",
   "defence": "himoya",
   "critical": "tanqidiy; muhim",
   "thinking": "o‘ylamoq",
   "suspicious": "shubhali",
   "if": "agar",
   "come": "kelmoq",
   "unknown": "noma’lum",
   "sources": "manba",
   "check": "tekshirmoq",
   "whether": "...mi yoki yo‘qmi",
   "reliable": "ishonchli",
   "news": "yangilik",
   "organisations": "tashkilot",
   "reporting": "xabar berish",
   "same": "bir xil",
   "story": "hikoya",
   "someone": "kimdir",
   "urgently": "shoshilinch",
   "hang": "osmoq; ilib qo‘ymoq",
   "up": "yuqoriga",
   "person": "odam, shaxs",
   "back": "orqaga; qaytib",
   "you": "sen, siz",
   "know": "bilmoq",
   "families": "oila",
   "now": "hozir",
   "agree": "rozi bo‘lmoq",
   "secret": "sir",
   "confirm": "tasdiqlamoq",
   "genuine": "haqiqiy",
   "age": "yosh",
   "healthy": "sog‘lom",
   "amount": "miqdor",
   "not": "emas",
   "paranoia": "paranoya (haddan ortiq shubha)",
   "common": "keng tarqalgan; odatiy",
   "sense": "his qilish"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "The word \"deepfake\" comes from \"deep learning\" and \"fake\".",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Creating a deepfake today still needs powerful computers and technical skills.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Voice cloning can help people who have lost their voice through illness.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Most deepfakes are made for films.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Detection tools have now completely solved the deepfake problem.",
    "answer": "F"
   },
   {
    "type": "mc",
    "q": "What is the \"liar's dividend\"?",
    "options": [
     "money earned from deepfakes",
     "people claiming that real evidence is a deepfake",
     "a law against liars"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What should you do if someone calls urgently asking for money?",
    "options": [
     "Send the money quickly.",
     "Hang up and call the person back on a number you know.",
     "Ask them to send a video."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Some countries have laws against harmful deepfakes, particularly intimate images and election ___ .",
    "answer": "fraud"
   },
   {
    "type": "gap",
    "q": "Companies add invisible ___ to AI-generated content.",
    "answer": "watermarks"
   },
   {
    "type": "gap",
    "q": "Some families agree on a secret ___ to confirm a call is genuine.",
    "answer": "word"
   }
  ],
  "length": 450
 },
 {
  "n": 17,
  "week": 6,
  "topic": "Work",
  "title": "The gender pay gap",
  "gapWords": 2,
  "text": [
   "In almost every country in the world, women earn less than men. According to the International Labour Organization, women globally are paid roughly twenty percent less than men on average. This difference is known as the gender pay gap. But what exactly does it measure, and why does it exist?",
   "First, it is important to understand what the gap is not. In most countries, it is already illegal to pay a woman less than a man for doing the same job. The gender pay gap usually compares the average earnings of all working women with the average earnings of all working men. Part of the difference can be explained by measurable factors, such as the kinds of jobs men and women do, the hours they work and their experience. But even when researchers take into account these factors, a gap usually remains.",
   "One major cause is what researchers call occupational segregation: men and women tend to work in different sectors. Jobs that are traditionally done by women, such as care work, teaching young children and nursing, are often paid less than jobs dominated by men, such as engineering or finance, even when they require similar levels of education and responsibility. Women are also under-represented in senior positions: in most countries, only a small proportion of company directors and top managers are women.",
   "Another important factor is what some economists call the \"motherhood penalty\". Studies from several countries show that women's earnings fall sharply after the birth of their first child and often never fully recover, while men's earnings are hardly affected — fathers sometimes even earn more. Women still do most unpaid care work, such as looking after children and elderly relatives, which can push them towards part-time jobs or careers with fewer opportunities for promotion. The American economist Claudia Goldin, who won the Nobel Prize in Economics in 2023, showed that a large part of the modern gap is linked to jobs that pay much more for long and inflexible working hours.",
   "Discrimination and stereotypes play a role too. Research shows that, in some experiments, identical applications are judged differently depending on whether the name is a man's or a woman's.",
   "Many countries are trying to close the gap. Some require large companies to publish their pay gap figures. Iceland, for example, has a law that requires employers to prove that they pay men and women equally for work of equal value. Other policies include affordable childcare, paid leave for both parents and flexible working arrangements. Countries with generous leave for fathers often see a smaller motherhood penalty, because care responsibilities are shared more equally.",
   "Closing the gap is not only a question of fairness. When women's skills are fully used, economies grow and families become more financially secure."
  ],
  "words": [
   {
    "en": "gender",
    "uz": "jins"
   },
   {
    "en": "pay gap",
    "uz": "ish haqidagi farq"
   },
   {
    "en": "labour",
    "uz": "mehnat"
   },
   {
    "en": "earnings",
    "uz": "daromad"
   },
   {
    "en": "measurable",
    "uz": "o‘lchab bo‘ladigan"
   },
   {
    "en": "take into account",
    "uz": "hisobga olmoq"
   },
   {
    "en": "occupational segregation",
    "uz": "kasbiy ajralish"
   },
   {
    "en": "sector",
    "uz": "soha"
   },
   {
    "en": "care work",
    "uz": "parvarish ishi"
   },
   {
    "en": "dominated",
    "uz": "ustunlik qilgan"
   },
   {
    "en": "finance",
    "uz": "moliya"
   },
   {
    "en": "under-represented",
    "uz": "kam vakillik qilgan"
   },
   {
    "en": "senior position",
    "uz": "yuqori lavozim"
   },
   {
    "en": "proportion",
    "uz": "ulush"
   },
   {
    "en": "director",
    "uz": "direktor"
   },
   {
    "en": "motherhood penalty",
    "uz": "onalik \"jarimasi\""
   },
   {
    "en": "promotion",
    "uz": "lavozim ko‘tarilishi"
   },
   {
    "en": "inflexible",
    "uz": "moslashuvchan bo‘lmagan"
   },
   {
    "en": "discrimination",
    "uz": "kamsitish"
   },
   {
    "en": "stereotype",
    "uz": "stereotip"
   },
   {
    "en": "application",
    "uz": "ariza"
   },
   {
    "en": "policy",
    "uz": "siyosat, qoida"
   },
   {
    "en": "childcare",
    "uz": "bolalar parvarishi"
   },
   {
    "en": "paid leave",
    "uz": "haq to‘lanadigan ta’til"
   },
   {
    "en": "flexible",
    "uz": "moslashuvchan"
   },
   {
    "en": "generous",
    "uz": "saxiy"
   },
   {
    "en": "financially secure",
    "uz": "moliyaviy barqaror"
   }
  ],
  "marks": [
   {
    "f": "occupational segregation",
    "uz": "kasbiy ajralish",
    "en": "occupational segregation"
   },
   {
    "f": "motherhood penalty",
    "uz": "onalik \"jarimasi\"",
    "en": "motherhood penalty"
   },
   {
    "f": "financially secure",
    "uz": "moliyaviy barqaror",
    "en": "financially secure"
   },
   {
    "f": "take into account",
    "uz": "hisobga olmoq",
    "en": "take into account"
   },
   {
    "f": "under-represented",
    "uz": "kam vakillik qilgan",
    "en": "under-represented"
   },
   {
    "f": "senior positions",
    "uz": "yuqori lavozim",
    "en": "senior position"
   },
   {
    "f": "discrimination",
    "uz": "kamsitish",
    "en": "discrimination"
   },
   {
    "f": "applications",
    "uz": "ariza",
    "en": "application"
   },
   {
    "f": "stereotypes",
    "uz": "stereotip",
    "en": "stereotype"
   },
   {
    "f": "measurable",
    "uz": "o‘lchab bo‘ladigan",
    "en": "measurable"
   },
   {
    "f": "proportion",
    "uz": "ulush",
    "en": "proportion"
   },
   {
    "f": "inflexible",
    "uz": "moslashuvchan bo‘lmagan",
    "en": "inflexible"
   },
   {
    "f": "paid leave",
    "uz": "haq to‘lanadigan ta’til",
    "en": "paid leave"
   },
   {
    "f": "care work",
    "uz": "parvarish ishi",
    "en": "care work"
   },
   {
    "f": "dominated",
    "uz": "ustunlik qilgan",
    "en": "dominated"
   },
   {
    "f": "directors",
    "uz": "direktor",
    "en": "director"
   },
   {
    "f": "promotion",
    "uz": "lavozim ko‘tarilishi",
    "en": "promotion"
   },
   {
    "f": "childcare",
    "uz": "bolalar parvarishi",
    "en": "childcare"
   },
   {
    "f": "earnings",
    "uz": "daromad",
    "en": "earnings"
   },
   {
    "f": "policies",
    "uz": "siyosat, qoida",
    "en": "policy"
   },
   {
    "f": "flexible",
    "uz": "moslashuvchan",
    "en": "flexible"
   },
   {
    "f": "generous",
    "uz": "saxiy",
    "en": "generous"
   },
   {
    "f": "pay gap",
    "uz": "ish haqidagi farq",
    "en": "pay gap"
   },
   {
    "f": "sectors",
    "uz": "soha",
    "en": "sector"
   },
   {
    "f": "finance",
    "uz": "moliya",
    "en": "finance"
   },
   {
    "f": "gender",
    "uz": "jins",
    "en": "gender"
   },
   {
    "f": "labour",
    "uz": "mehnat",
    "en": "labour"
   }
  ],
  "ideas": [
   {
    "label": "Facts",
    "text": "women earn roughly twenty percent less than men on average worldwide (ILO)."
   },
   {
    "label": "Causes",
    "text": "different sectors (care work paid less), few women in senior positions, the \"motherhood penalty\", unpaid care work, long inflexible hours (Claudia Goldin), discrimination."
   },
   {
    "label": "Solutions",
    "text": "publishing pay gaps, Iceland's equal pay law, affordable childcare, paid leave for both parents, flexible work."
   },
   {
    "label": "Benefits",
    "text": "fairness, stronger economies, financially secure families."
   }
  ],
  "gloss": {
   "in": "…da, ichida",
   "almost": "deyarli",
   "every": "har bir",
   "country": "mamlakat",
   "the": "(aniq artikl)",
   "world": "dunyo",
   "women": "ayollar",
   "earn": "pul topmoq",
   "less": "kamroq",
   "than": "…dan (ko‘ra)",
   "men": "erkaklar",
   "according": "(according to — …ga ko‘ra)",
   "to": "…ga",
   "international": "xalqaro",
   "labour": "mehnat",
   "organization": "tashkilot",
   "globally": "global miqyosda",
   "are": "bo‘lmoq (…dir)",
   "paid": "to‘ladi",
   "roughly": "taxminan",
   "twenty": "yigirma",
   "percent": "foiz",
   "on": "…da, ustida",
   "average": "o‘rtacha",
   "this": "bu",
   "difference": "farq",
   "is": "bo‘lmoq (…dir)",
   "known": "ma’lum, taniqli",
   "as": "…dek; sifatida",
   "gender": "jins",
   "pay": "to‘lamoq",
   "gap": "farq, tafovut",
   "but": "lekin",
   "what": "nima",
   "exactly": "aniq",
   "does": "qilmoq",
   "it": "u (narsa)",
   "measure": "o‘lchamoq",
   "and": "va",
   "why": "nega",
   "exist": "mavjud bo‘lmoq",
   "first": "birinchi; avval",
   "important": "muhim",
   "understand": "tushunmoq",
   "not": "emas",
   "most": "eng ko‘p; ko‘pchilik",
   "countries": "mamlakat",
   "already": "allaqachon",
   "illegal": "noqonuniy",
   "a": "bitta, bir (artikl)",
   "woman": "ayol",
   "man": "erkak",
   "for": "uchun",
   "doing": "qilayotgan",
   "same": "bir xil",
   "job": "ish",
   "usually": "odatda",
   "compares": "solishtirmoq",
   "earnings": "daromad",
   "of": "…ning",
   "all": "hamma, barcha",
   "working": "ishlamoq; ish",
   "with": "bilan",
   "part": "qism",
   "can": "…a olmoq",
   "be": "bo‘lmoq (…dir)",
   "explained": "tushuntirmoq",
   "by": "tomonidan; yonida",
   "measurable": "o‘lchab bo‘ladigan",
   "factors": "omil",
   "such": "shunday",
   "kinds": "tur (a kind of — …ning bir turi); mehribon",
   "jobs": "ish",
   "do": "qilmoq",
   "hours": "soat",
   "they": "ular",
   "work": "ishlamoq; ish",
   "their": "ularning",
   "experience": "boshdan kechirmoq / tajriba",
   "even": "hatto",
   "when": "qachon; …ganda",
   "researchers": "tadqiqotchi",
   "take": "olmoq",
   "into": "ichiga",
   "account": "hisob",
   "these": "bular",
   "remains": "qolmoq",
   "one": "bir",
   "major": "asosiy; mutaxassislik",
   "cause": "sabab bo‘lmoq / sabab",
   "call": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "occupational": "kasbiy",
   "segregation": "ajralish",
   "tend": "moyil bo‘lmoq",
   "different": "turli; farqli",
   "sectors": "soha",
   "that": "u; bu; …ki",
   "traditionally": "an’anaviy",
   "done": "qilingan",
   "care": "g‘amxo‘rlik",
   "teaching": "o‘rgatmoq",
   "young": "yosh",
   "children": "bolalar",
   "nursing": "hamshiralik",
   "often": "tez-tez",
   "dominated": "ustunlik qilgan",
   "engineering": "muhandis",
   "or": "yoki",
   "finance": "moliya",
   "require": "talab qilmoq, zarur bo‘lmoq",
   "similar": "o‘xshash",
   "levels": "daraja",
   "education": "ta’lim",
   "responsibility": "mas’uliyat",
   "also": "ham, shuningdek",
   "under": "ostida",
   "represented": "ifodalamoq; vakillik qilmoq",
   "senior": "katta lavozimli, yoshi katta",
   "positions": "lavozim; holat",
   "only": "faqat",
   "small": "kichik",
   "proportion": "ulush",
   "company": "kompaniya",
   "directors": "direktor",
   "top": "ustki qism, tepa",
   "managers": "menejer, boshqaruvchi",
   "another": "boshqa bir",
   "factor": "omil",
   "some": "ba’zi; biroz",
   "economists": "iqtisodchi",
   "motherhood": "onalik",
   "penalty": "jazo",
   "studies": "o‘qimoq; tadqiqot",
   "from": "…dan",
   "several": "bir nechta",
   "show": "ko‘rsatmoq",
   "women's": "ayollar",
   "fall": "yiqilmoq",
   "sharply": "keskin ravishda",
   "after": "keyin",
   "birth": "tug‘ilish",
   "child": "bola",
   "never": "hech qachon",
   "fully": "to‘liq",
   "recover": "tuzalmoq, tiklanmoq",
   "while": "…ayotganda",
   "men's": "erkaklar",
   "hardly": "zo‘rg‘a, deyarli ... emas",
   "affected": "ta’sir qilgan; zarar ko‘rgan",
   "fathers": "ota",
   "sometimes": "ba’zan",
   "more": "ko‘proq",
   "still": "hali ham",
   "unpaid": "haq to‘lanmaydigan",
   "looking": "qaramoq",
   "elderly": "yoshi katta odam",
   "relatives": "qarindosh",
   "which": "qaysi",
   "push": "undamoq",
   "them": "ularni",
   "towards": "tomon",
   "time": "vaqt; marta",
   "careers": "karyera, kasb",
   "fewer": "oz",
   "opportunities": "imkoniyat",
   "promotion": "lavozim ko‘tarilishi",
   "american": "amerikalik",
   "economist": "iqtisodchi",
   "claudia": "Klaudiya (ism)",
   "goldin": "Goldin (familiya)",
   "who": "kim",
   "won": "yutdi",
   "nobel": "Nobel",
   "prize": "mukofot; sovrin",
   "economics": "iqtisodiyot (fan)",
   "showed": "ko‘rsatmoq",
   "large": "katta",
   "modern": "zamonaviy",
   "linked": "bog‘lamoq / havola",
   "much": "ko‘p",
   "long": "uzun; uzoq",
   "inflexible": "moslashuvchan bo‘lmagan",
   "discrimination": "kamsitish",
   "stereotypes": "stereotip",
   "play": "o‘ynamoq",
   "role": "rol; vazifa",
   "too": "ham; juda (ortiqcha)",
   "research": "tadqiqot",
   "shows": "ko‘rsatmoq",
   "experiments": "tajriba o‘tkazmoq / tajriba",
   "identical": "bir xil, aynan o‘xshash",
   "applications": "ariza",
   "judged": "baholamoq, hukm qilmoq",
   "differently": "turli; farqli",
   "depending": "bog‘liq bo‘lmoq",
   "whether": "...mi yoki yo‘qmi",
   "name": "ism",
   "man's": "erkak",
   "woman's": "ayol",
   "many": "ko‘p",
   "trying": "harakat qilmoq",
   "close": "yopmoq",
   "companies": "kompaniya",
   "publish": "nashr etmoq",
   "figures": "raqam, ko‘rsatkich",
   "iceland": "Islandiya",
   "example": "misol",
   "has": "ega bo‘lmoq",
   "law": "qonun",
   "requires": "talab qilmoq, zarur bo‘lmoq",
   "employers": "ish beruvchi",
   "prove": "isbotlamoq",
   "equally": "teng",
   "equal": "teng",
   "value": "qiymat",
   "other": "boshqa",
   "policies": "siyosat, qoida",
   "include": "o‘z ichiga olmoq",
   "affordable": "hamyonbop",
   "childcare": "bolalar parvarishi",
   "leave": "qoldirmoq; ketmoq",
   "both": "ikkalasi",
   "parents": "ota-ona",
   "flexible": "moslashuvchan",
   "arrangements": "kelishuv, reja",
   "generous": "saxiy",
   "see": "ko‘rmoq",
   "smaller": "kichik",
   "because": "chunki",
   "responsibilities": "mas’uliyat",
   "shared": "bo‘lishmoq",
   "closing": "yopmoq",
   "question": "savol",
   "fairness": "adolatlilik",
   "skills": "mahorat, ko‘nikma",
   "used": "ishlatmoq",
   "economies": "iqtisodiyot",
   "grow": "o‘smoq",
   "families": "oila",
   "become": "bo‘lib qolmoq",
   "financially": "moliyaviy jihatdan",
   "secure": "xavfsiz"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "In most countries, it is illegal to pay women less for the same job.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "The gender pay gap only compares men and women in the same job.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Women's earnings often fall sharply after the birth of their first child.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Claudia Goldin won the Nobel Prize in Economics in 2023.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Iceland has the smallest gender pay gap in the world.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "What is \"occupational segregation\"?",
    "options": [
     "paying women less for the same job",
     "men and women tending to work in different sectors",
     "women working part-time"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why do countries with generous leave for fathers often see a smaller motherhood penalty?",
    "options": [
     "Fathers earn more.",
     "Care responsibilities are shared more equally.",
     "Mothers stop working."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Women are under-represented in ___ positions.",
    "answer": "senior"
   },
   {
    "type": "gap",
    "q": "Women still do most ___ care work.",
    "answer": "unpaid"
   },
   {
    "type": "gap",
    "q": "Some countries require large companies to publish their pay gap ___ .",
    "answer": "figures"
   }
  ],
  "length": 460
 },
 {
  "n": 18,
  "week": 6,
  "topic": "Crime",
  "title": "Identity theft",
  "gapWords": 2,
  "text": [
   "Imagine discovering that someone has taken out a loan in your name, opened a bank account using your details or bought expensive items with your card — and that you are expected to pay. This is identity theft: the use of another person's personal information, without permission, usually to commit fraud. It is one of the fastest-growing crimes in the digital age.",
   "Criminals are interested in many types of personal data: names, dates of birth, addresses, phone numbers, passport and ID numbers, bank card details and passwords. With enough pieces of information, they can pretend to be someone else, both online and in the real world.",
   "How do they get this information? One of the most common methods is phishing. Criminals send emails or text messages that look as if they come from a bank, a delivery company or a government office. The message often creates a sense of urgency — \"Your account will be blocked\", \"You have a parcel waiting\", \"You are due a refund\" — and contains a link to a fake website where the victim is asked to enter their details. Other methods include data breaches, in which hackers steal millions of customer records from companies, and social engineering, in which criminals call victims and trick them into revealing codes or passwords. Some information is surprisingly easy to find: people often post their birthday, their school, their pet's name and photos of documents on social media.",
   "The consequences for victims can be severe. Apart from financial losses, victims may spend months correcting their records, dealing with debt collectors and repairing their credit history. Many feel anxious and violated, as if their home had been burgled.",
   "Protecting yourself requires a few consistent habits. Never click on links in unexpected messages; instead, open the bank's app or type the official website address yourself. Remember that banks will never ask you to share your full password or a confirmation code. Use different, strong passwords for important accounts, and turn on two-factor authentication wherever possible. Be careful about what you share online, and never post photos of your ID card or bank card. Check your bank statements regularly, and contact your bank immediately if you notice a payment you do not recognise. Shred or destroy documents that contain personal information before throwing them away.",
   "Organisations have responsibilities too. Companies must protect the data they collect, and in many countries, they can be heavily fined if they fail to do so. Banks are increasingly using technology to detect unusual activity and block suspicious transactions.",
   "In the digital world, your identity is one of your most valuable possessions. Like your wallet or your keys, it deserves to be guarded carefully."
  ],
  "words": [
   {
    "en": "identity theft",
    "uz": "shaxsni o‘g‘irlash (shaxsiy ma’lumotdan firibgarlik)"
   },
   {
    "en": "details",
    "uz": "ma’lumotlar, rekvizitlar"
   },
   {
    "en": "ID",
    "uz": "shaxsiy guvohnoma"
   },
   {
    "en": "pretend",
    "uz": "o‘zini …dek ko‘rsatmoq"
   },
   {
    "en": "phishing",
    "uz": "fishing (aldov xabarlar orqali ma’lumot olish)"
   },
   {
    "en": "urgency",
    "uz": "shoshilinchlik"
   },
   {
    "en": "parcel",
    "uz": "posilka"
   },
   {
    "en": "refund",
    "uz": "pulni qaytarish"
   },
   {
    "en": "hacker",
    "uz": "xaker"
   },
   {
    "en": "social engineering",
    "uz": "ijtimoiy muhandislik (aldab ma’lumot olish)"
   },
   {
    "en": "reveal",
    "uz": "oshkor qilmoq"
   },
   {
    "en": "severe",
    "uz": "jiddiy, og‘ir"
   },
   {
    "en": "debt collector",
    "uz": "qarz undiruvchi"
   },
   {
    "en": "credit history",
    "uz": "kredit tarixi"
   },
   {
    "en": "violated",
    "uz": "haqi poymol qilingan"
   },
   {
    "en": "burgle",
    "uz": "uyni o‘marmoq"
   },
   {
    "en": "consistent",
    "uz": "doimiy, izchil"
   },
   {
    "en": "confirmation code",
    "uz": "tasdiqlash kodi"
   },
   {
    "en": "two-factor authentication",
    "uz": "ikki bosqichli autentifikatsiya"
   },
   {
    "en": "bank statement",
    "uz": "bank ko‘chirmasi"
   },
   {
    "en": "shred",
    "uz": "maydalab yirtmoq"
   },
   {
    "en": "transaction",
    "uz": "tranzaksiya, operatsiya"
   },
   {
    "en": "possession",
    "uz": "mulk, egalik"
   },
   {
    "en": "deserve",
    "uz": "munosib bo‘lmoq"
   }
  ],
  "marks": [
   {
    "f": "two-factor authentication",
    "uz": "ikki bosqichli autentifikatsiya",
    "en": "two-factor authentication"
   },
   {
    "f": "social engineering",
    "uz": "ijtimoiy muhandislik (aldab ma’lumot olish)",
    "en": "social engineering"
   },
   {
    "f": "confirmation code",
    "uz": "tasdiqlash kodi",
    "en": "confirmation code"
   },
   {
    "f": "debt collectors",
    "uz": "qarz undiruvchi",
    "en": "debt collector"
   },
   {
    "f": "bank statements",
    "uz": "bank ko‘chirmasi",
    "en": "bank statement"
   },
   {
    "f": "identity theft",
    "uz": "shaxsni o‘g‘irlash (shaxsiy ma’lumotdan firibgarlik)",
    "en": "identity theft"
   },
   {
    "f": "credit history",
    "uz": "kredit tarixi",
    "en": "credit history"
   },
   {
    "f": "transactions",
    "uz": "tranzaksiya, operatsiya",
    "en": "transaction"
   },
   {
    "f": "possessions",
    "uz": "mulk, egalik",
    "en": "possession"
   },
   {
    "f": "consistent",
    "uz": "doimiy, izchil",
    "en": "consistent"
   },
   {
    "f": "revealing",
    "uz": "oshkor qilmoq",
    "en": "reveal"
   },
   {
    "f": "phishing",
    "uz": "fishing (aldov xabarlar orqali ma’lumot olish)",
    "en": "phishing"
   },
   {
    "f": "violated",
    "uz": "haqi poymol qilingan",
    "en": "violated"
   },
   {
    "f": "deserves",
    "uz": "munosib bo‘lmoq",
    "en": "deserve"
   },
   {
    "f": "details",
    "uz": "ma’lumotlar, rekvizitlar",
    "en": "details"
   },
   {
    "f": "pretend",
    "uz": "o‘zini …dek ko‘rsatmoq",
    "en": "pretend"
   },
   {
    "f": "urgency",
    "uz": "shoshilinchlik",
    "en": "urgency"
   },
   {
    "f": "hackers",
    "uz": "xaker",
    "en": "hacker"
   },
   {
    "f": "burgled",
    "uz": "uyni o‘marmoq",
    "en": "burgle"
   },
   {
    "f": "parcel",
    "uz": "posilka",
    "en": "parcel"
   },
   {
    "f": "refund",
    "uz": "pulni qaytarish",
    "en": "refund"
   },
   {
    "f": "severe",
    "uz": "jiddiy, og‘ir",
    "en": "severe"
   },
   {
    "f": "shred",
    "uz": "maydalab yirtmoq",
    "en": "shred"
   },
   {
    "f": "id",
    "uz": "shaxsiy guvohnoma",
    "en": "ID"
   }
  ],
  "ideas": [
   {
    "label": "What",
    "text": "using someone's personal information without permission to commit fraud — a fast-growing crime."
   },
   {
    "label": "Methods",
    "text": "phishing with urgent messages, data breaches, social engineering, information people post themselves."
   },
   {
    "label": "Effects",
    "text": "financial loss, months of repairing records, anxiety."
   },
   {
    "label": "Protection",
    "text": "no links in unexpected messages, never share codes, strong passwords and two-factor authentication, check statements, shred documents; companies must protect data."
   }
  ],
  "gloss": {
   "imagine": "tasavvur qilmoq",
   "discovering": "kashf qilmoq",
   "that": "u; bu; …ki",
   "someone": "kimdir",
   "has": "ega bo‘lmoq",
   "taken": "olingan",
   "out": "tashqariga",
   "a": "bitta, bir (artikl)",
   "loan": "qarz",
   "in": "…da, ichida",
   "your": "sening, sizning",
   "name": "ism",
   "opened": "ochmoq; ochiq",
   "bank": "bank",
   "account": "hisob",
   "using": "ishlatmoq",
   "details": "ma’lumotlar, rekvizitlar",
   "or": "yoki",
   "bought": "sotib oldi",
   "expensive": "qimmat",
   "items": "buyum; band",
   "with": "bilan",
   "card": "karta",
   "and": "va",
   "you": "sen, siz",
   "are": "bo‘lmoq (…dir)",
   "expected": "kutilgan",
   "to": "…ga",
   "pay": "to‘lamoq",
   "this": "bu",
   "is": "bo‘lmoq (…dir)",
   "identity": "o‘zlik; o‘ziga xoslik",
   "theft": "o‘g‘rilik",
   "the": "(aniq artikl)",
   "use": "ishlatmoq",
   "of": "…ning",
   "another": "boshqa bir",
   "person's": "odam, shaxs",
   "personal": "shaxsiy",
   "information": "ma’lumot",
   "without": "…siz",
   "permission": "ruxsat",
   "usually": "odatda",
   "commit": "(jinoyat) sodir etmoq",
   "fraud": "firibgarlik; aldov",
   "it": "u (narsa)",
   "one": "bir",
   "fastest": "tez",
   "growing": "o‘smoq",
   "crimes": "jinoyat",
   "digital": "raqamli",
   "age": "yosh",
   "criminals": "jinoyatchi / jinoiy",
   "interested": "qiziqtirmoq / qiziqish",
   "many": "ko‘p",
   "types": "tur",
   "data": "ma’lumotlar",
   "names": "ism",
   "dates": "sana; muddat",
   "birth": "tug‘ilish",
   "addresses": "manzil",
   "phone": "telefon",
   "numbers": "raqam; son",
   "passport": "pasport",
   "id": "shaxsiy guvohnoma",
   "passwords": "parol",
   "enough": "yetarli",
   "pieces": "bo‘lak",
   "they": "ular",
   "can": "…a olmoq",
   "pretend": "o‘zini …dek ko‘rsatmoq",
   "be": "bo‘lmoq (…dir)",
   "else": "boshqa (someone else — boshqa birov)",
   "both": "ikkalasi",
   "online": "onlayn, internetda",
   "real": "haqiqiy",
   "world": "dunyo",
   "how": "qanday; qancha",
   "do": "qilmoq",
   "get": "olmoq; bo‘lib qolmoq",
   "most": "eng ko‘p; ko‘pchilik",
   "common": "keng tarqalgan; odatiy",
   "methods": "usul",
   "phishing": "fishing (aldov xabarlar orqali ma’lumot olish)",
   "send": "yubormoq",
   "emails": "elektron pochta",
   "text": "matn",
   "messages": "xabar",
   "look": "qaramoq",
   "as": "…dek; sifatida",
   "if": "agar",
   "come": "kelmoq",
   "from": "…dan",
   "delivery": "yetkazib berish",
   "company": "kompaniya",
   "government": "hukumat",
   "office": "ofis",
   "message": "xabar",
   "often": "tez-tez",
   "creates": "yaratmoq",
   "sense": "his qilish",
   "urgency": "shoshilinchlik",
   "will": "…adi (kelasi zamon)",
   "blocked": "to‘smoq; blok",
   "have": "ega bo‘lmoq",
   "parcel": "posilka",
   "waiting": "kutmoq",
   "due": "tufayli; muddati kelgan",
   "refund": "pulni qaytarish",
   "contains": "tarkibida bo‘lmoq",
   "link": "bog‘lamoq / havola",
   "fake": "soxta",
   "website": "veb-sayt",
   "where": "qayerda",
   "victim": "jabrlanuvchi",
   "asked": "so‘ramoq",
   "enter": "kirmoq",
   "their": "ularning",
   "other": "boshqa",
   "include": "o‘z ichiga olmoq",
   "breaches": "buzilish, sizib chiqish",
   "which": "qaysi",
   "hackers": "xaker",
   "steal": "o‘g‘irlamoq",
   "millions": "million",
   "customer": "mijoz",
   "records": "yozuvlar, ma’lumotlar",
   "companies": "kompaniya",
   "social": "ijtimoiy",
   "engineering": "muhandis",
   "call": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "victims": "jabrlanganlar",
   "trick": "hiyla; aldov",
   "them": "ularni",
   "into": "ichiga",
   "revealing": "oshkor qilmoq",
   "codes": "kod",
   "some": "ba’zi; biroz",
   "surprisingly": "ajablanarli darajada",
   "easy": "oson",
   "find": "topmoq",
   "people": "odamlar",
   "post": "post; joylashtirmoq",
   "birthday": "tug‘ilgan kun",
   "school": "maktab",
   "pet's": "uy hayvoni",
   "photos": "surat",
   "documents": "hujjat",
   "on": "…da, ustida",
   "media": "ommaviy axborot vositalari",
   "consequences": "oqibat",
   "for": "uchun",
   "severe": "jiddiy, og‘ir",
   "apart": "alohida",
   "financial": "moliyaviy",
   "losses": "yo‘qotish",
   "may": "…ishi mumkin",
   "spend": "sarflamoq",
   "months": "oy",
   "correcting": "to‘g‘ri",
   "dealing": "bitim; muomala qilmoq",
   "debt": "qarz",
   "collectors": "undiruvchilar",
   "repairing": "ta’mirlamoq",
   "credit": "kredit",
   "history": "tarix",
   "feel": "his qilmoq",
   "anxious": "xavotirli",
   "violated": "haqi poymol qilingan",
   "home": "uy",
   "had": "ega edi",
   "been": "bo‘lgan",
   "burgled": "uyni o‘marmoq",
   "protecting": "himoya qilmoq",
   "yourself": "o‘zing, o‘zingiz",
   "requires": "talab qilmoq, zarur bo‘lmoq",
   "few": "oz",
   "consistent": "doimiy, izchil",
   "habits": "odat",
   "never": "hech qachon",
   "click": "bosmoq (sichqonchani)",
   "links": "bog‘lamoq / havola",
   "unexpected": "kutilmagan",
   "instead": "o‘rniga",
   "open": "ochmoq; ochiq",
   "bank's": "bank",
   "app": "ilova, dastur",
   "type": "tur",
   "official": "rasmiy",
   "address": "manzil",
   "remember": "eslamoq",
   "banks": "bank",
   "ask": "so‘ramoq",
   "share": "bo‘lishmoq",
   "full": "to‘la",
   "password": "parol",
   "confirmation": "tasdiqlash",
   "code": "kod",
   "different": "turli; farqli",
   "strong": "kuchli",
   "important": "muhim",
   "accounts": "hisob",
   "turn": "burilmoq (turn off — o‘chirmoq)",
   "two": "ikki",
   "factor": "omil",
   "authentication": "autentifikatsiya",
   "wherever": "qayerda bo‘lmasin",
   "possible": "mumkin",
   "careful": "ehtiyotkor",
   "about": "haqida; taxminan",
   "what": "nima",
   "check": "tekshirmoq",
   "statements": "bayonot, gap",
   "regularly": "muntazam; odatiy",
   "contact": "bog‘lanmoq / aloqa",
   "immediately": "darhol",
   "notice": "payqamoq / e’lon",
   "payment": "to‘lov",
   "not": "emas",
   "recognise": "tanimoq",
   "shred": "maydalab yirtmoq",
   "destroy": "vayron qilmoq",
   "contain": "tarkibida bo‘lmoq",
   "before": "oldin",
   "throwing": "uloqtirmoq",
   "away": "uzoqqa",
   "organisations": "tashkilot",
   "responsibilities": "mas’uliyat",
   "too": "ham; juda (ortiqcha)",
   "must": "…ishi shart",
   "protect": "himoya qilmoq",
   "collect": "to‘plamoq",
   "countries": "mamlakat",
   "heavily": "og‘ir",
   "fined": "yaxshi, joyida",
   "fail": "yiqilmoq, muvaffaqiyatsizlikka uchramoq",
   "so": "shuning uchun; shunday",
   "increasingly": "tobora ko‘proq",
   "technology": "texnologiya",
   "detect": "aniqlamoq",
   "unusual": "g‘ayrioddiy",
   "activity": "faoliyat, mashg‘ulot",
   "block": "to‘smoq; blok",
   "suspicious": "shubhali",
   "transactions": "tranzaksiya, operatsiya",
   "valuable": "qimmatli / foydali",
   "possessions": "mulk, egalik",
   "like": "kabi; yoqtirmoq",
   "wallet": "hamyon",
   "keys": "kalit; asosiy",
   "deserves": "munosib bo‘lmoq",
   "guarded": "qo‘riqlanmoq",
   "carefully": "ehtiyotkorlik bilan"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Identity theft is one of the fastest-growing crimes in the digital age.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Phishing messages often create a sense of urgency.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Banks sometimes ask customers to share their confirmation code by phone.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Most identity theft victims are older people.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Companies in many countries can be fined if they fail to protect data.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "What is social engineering?",
    "options": [
     "building social networks",
     "calling victims and tricking them into revealing codes or passwords",
     "stealing data from companies"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What should you do instead of clicking a link in an unexpected message?",
    "options": [
     "Reply to the message.",
     "Open the bank's app or type the official address yourself.",
     "Forward it to friends."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Criminals send messages saying \"You have a ___ waiting\".",
    "answer": "parcel"
   },
   {
    "type": "gap",
    "q": "Victims may spend months repairing their credit ___ .",
    "answer": "history"
   },
   {
    "type": "gap",
    "q": "___ or destroy documents with personal information before throwing them away.",
    "answer": "Shred"
   }
  ],
  "length": 446
 },
 {
  "n": 19,
  "week": 7,
  "topic": "Health",
  "title": "Exercise for the mind",
  "gapWords": 2,
  "text": [
   "When people think about the benefits of exercise, they usually think about the body: stronger muscles, a healthier heart, a lower weight. But a growing body of research shows that physical activity is also one of the most powerful tools we have for mental health.",
   "Several large studies have found that regular exercise reduces the symptoms of depression and anxiety. In a major review published in 2023, researchers analysed nearly a hundred earlier reviews involving more than a hundred thousand participants. They concluded that physical activity was effective for improving symptoms of depression and anxiety, and that its effects were comparable to, or in some cases even larger than, those of talking therapy or medication. Walking, running, cycling, yoga and strength training all seemed to help. Interestingly, shorter and more intense programmes often showed stronger effects than very long ones.",
   "How does exercise affect the mind? Scientists believe several mechanisms are involved. Physical activity increases blood flow to the brain and stimulates the release of chemicals such as endorphins, which reduce pain and create a sense of well-being, and serotonin and dopamine, which affect mood and motivation. Exercise also encourages the growth of new connections between brain cells, particularly in the hippocampus, an area important for memory and learning. Over time, regular exercise appears to reduce the body's response to stress.",
   "There are psychological benefits too. Completing a workout gives a sense of achievement and control, which can be especially valuable for someone who feels helpless. Team sports and group classes provide social contact and support. Exercising outdoors, in parks or near trees, seems to bring additional benefits for mood, and exposure to daylight helps to regulate sleep.",
   "The benefits are not limited to people with mental health problems. Students who are physically active tend to concentrate better and perform better in tests. Even a single session of moderate exercise — a brisk twenty-minute walk, for example — can improve mood and attention for several hours.",
   "Of course, exercise is not a cure for everything. People with serious depression may find it very hard to start exercising, because lack of energy and motivation are symptoms of the illness itself. Experts stress that exercise should be part of a wider treatment plan, not a replacement for professional help when it is needed.",
   "For most people, the message is encouraging: you do not need expensive equipment or hours in a gym. Finding an activity you enjoy and doing it regularly, even for short periods, can make a real difference to how you feel."
  ],
  "words": [
   {
    "en": "mental health",
    "uz": "ruhiy salomatlik"
   },
   {
    "en": "symptom",
    "uz": "alomat"
   },
   {
    "en": "depression",
    "uz": "depressiya"
   },
   {
    "en": "review",
    "uz": "sharh (tadqiqotlar sharhi)"
   },
   {
    "en": "conclude",
    "uz": "xulosa qilmoq"
   },
   {
    "en": "comparable",
    "uz": "solishtirsa bo‘ladigan"
   },
   {
    "en": "therapy",
    "uz": "terapiya"
   },
   {
    "en": "medication",
    "uz": "dori-darmon"
   },
   {
    "en": "strength training",
    "uz": "kuch mashqlari"
   },
   {
    "en": "intense",
    "uz": "jadal, kuchli"
   },
   {
    "en": "mechanism",
    "uz": "mexanizm"
   },
   {
    "en": "stimulate",
    "uz": "rag‘batlantirmoq"
   },
   {
    "en": "endorphin",
    "uz": "endorfin"
   },
   {
    "en": "well-being",
    "uz": "farovonlik, yaxshi his"
   },
   {
    "en": "serotonin",
    "uz": "serotonin"
   },
   {
    "en": "dopamine",
    "uz": "dofamin"
   },
   {
    "en": "motivation",
    "uz": "motivatsiya"
   },
   {
    "en": "hippocampus",
    "uz": "gippokamp (miya qismi)"
   },
   {
    "en": "workout",
    "uz": "mashg‘ulot"
   },
   {
    "en": "achievement",
    "uz": "yutuq"
   },
   {
    "en": "helpless",
    "uz": "ojiz"
   },
   {
    "en": "daylight",
    "uz": "kunduzgi yorug‘lik"
   },
   {
    "en": "regulate",
    "uz": "tartibga solmoq"
   },
   {
    "en": "session",
    "uz": "mashg‘ulot, seans"
   },
   {
    "en": "brisk",
    "uz": "tez, jadal"
   },
   {
    "en": "stress",
    "uz": "ta’kidlamoq"
   },
   {
    "en": "replacement",
    "uz": "o‘rnini bosuvchi"
   },
   {
    "en": "equipment",
    "uz": "jihozlar"
   },
   {
    "en": "gym",
    "uz": "sport zali"
   }
  ],
  "marks": [
   {
    "f": "strength training",
    "uz": "kuch mashqlari",
    "en": "strength training"
   },
   {
    "f": "mental health",
    "uz": "ruhiy salomatlik",
    "en": "mental health"
   },
   {
    "f": "hippocampus",
    "uz": "gippokamp (miya qismi)",
    "en": "hippocampus"
   },
   {
    "f": "achievement",
    "uz": "yutuq",
    "en": "achievement"
   },
   {
    "f": "replacement",
    "uz": "o‘rnini bosuvchi",
    "en": "replacement"
   },
   {
    "f": "depression",
    "uz": "depressiya",
    "en": "depression"
   },
   {
    "f": "comparable",
    "uz": "solishtirsa bo‘ladigan",
    "en": "comparable"
   },
   {
    "f": "medication",
    "uz": "dori-darmon",
    "en": "medication"
   },
   {
    "f": "mechanisms",
    "uz": "mexanizm",
    "en": "mechanism"
   },
   {
    "f": "stimulates",
    "uz": "rag‘batlantirmoq",
    "en": "stimulate"
   },
   {
    "f": "endorphins",
    "uz": "endorfin",
    "en": "endorphin"
   },
   {
    "f": "well-being",
    "uz": "farovonlik, yaxshi his",
    "en": "well-being"
   },
   {
    "f": "motivation",
    "uz": "motivatsiya",
    "en": "motivation"
   },
   {
    "f": "concluded",
    "uz": "xulosa qilmoq",
    "en": "conclude"
   },
   {
    "f": "serotonin",
    "uz": "serotonin",
    "en": "serotonin"
   },
   {
    "f": "equipment",
    "uz": "jihozlar",
    "en": "equipment"
   },
   {
    "f": "symptoms",
    "uz": "alomat",
    "en": "symptom"
   },
   {
    "f": "dopamine",
    "uz": "dofamin",
    "en": "dopamine"
   },
   {
    "f": "helpless",
    "uz": "ojiz",
    "en": "helpless"
   },
   {
    "f": "daylight",
    "uz": "kunduzgi yorug‘lik",
    "en": "daylight"
   },
   {
    "f": "regulate",
    "uz": "tartibga solmoq",
    "en": "regulate"
   },
   {
    "f": "reviews",
    "uz": "sharh (tadqiqotlar sharhi)",
    "en": "review"
   },
   {
    "f": "therapy",
    "uz": "terapiya",
    "en": "therapy"
   },
   {
    "f": "intense",
    "uz": "jadal, kuchli",
    "en": "intense"
   },
   {
    "f": "workout",
    "uz": "mashg‘ulot",
    "en": "workout"
   },
   {
    "f": "session",
    "uz": "mashg‘ulot, seans",
    "en": "session"
   },
   {
    "f": "review",
    "uz": "sharh (tadqiqotlar sharhi)",
    "en": "review"
   },
   {
    "f": "stress",
    "uz": "ta’kidlamoq",
    "en": "stress"
   },
   {
    "f": "brisk",
    "uz": "tez, jadal",
    "en": "brisk"
   },
   {
    "f": "gym",
    "uz": "sport zali",
    "en": "gym"
   }
  ],
  "ideas": [
   {
    "label": "Evidence",
    "text": "a 2023 review of nearly a hundred reviews — exercise improves depression and anxiety, comparable to therapy or medication."
   },
   {
    "label": "How",
    "text": "blood flow, endorphins, serotonin, dopamine, new brain connections, less stress response; achievement, social contact, daylight."
   },
   {
    "label": "Everyone benefits",
    "text": "better concentration and test results; even one brisk walk helps."
   },
   {
    "label": "Limits",
    "text": "not a cure for everything; part of a wider treatment plan."
   }
  ],
  "gloss": {
   "when": "qachon; …ganda",
   "people": "odamlar",
   "think": "o‘ylamoq",
   "about": "haqida; taxminan",
   "the": "(aniq artikl)",
   "benefits": "foyda ko‘rmoq / foyda",
   "of": "…ning",
   "exercise": "mashq qilmoq / mashq",
   "they": "ular",
   "usually": "odatda",
   "body": "tana",
   "stronger": "kuchli",
   "muscles": "mushak",
   "a": "bitta, bir (artikl)",
   "healthier": "sog‘lom",
   "heart": "yurak",
   "lower": "pasaytirmoq; pastki",
   "weight": "vazn",
   "but": "lekin",
   "growing": "o‘smoq",
   "research": "tadqiqot",
   "shows": "ko‘rsatmoq",
   "that": "u; bu; …ki",
   "physical": "jismoniy, moddiy",
   "activity": "faoliyat, mashg‘ulot",
   "is": "bo‘lmoq (…dir)",
   "also": "ham, shuningdek",
   "one": "bir",
   "most": "eng ko‘p; ko‘pchilik",
   "powerful": "kuchli",
   "tools": "asbob",
   "we": "biz",
   "have": "ega bo‘lmoq",
   "for": "uchun",
   "mental": "aqliy, ruhiy",
   "health": "sog‘liq",
   "several": "bir nechta",
   "large": "katta",
   "studies": "o‘qimoq; tadqiqot",
   "found": "topdi",
   "regular": "muntazam; odatiy",
   "reduces": "kamaytirmoq",
   "symptoms": "alomat",
   "depression": "depressiya",
   "and": "va",
   "anxiety": "tashvish",
   "in": "…da, ichida",
   "major": "asosiy; mutaxassislik",
   "review": "sharh (tadqiqotlar sharhi)",
   "published": "nashr etmoq",
   "researchers": "tadqiqotchi",
   "analysed": "tahlil qilmoq",
   "nearly": "deyarli",
   "hundred": "yuz",
   "earlier": "erta",
   "reviews": "sharh (tadqiqotlar sharhi)",
   "involving": "o‘z ichiga olmoq, jalb qilmoq",
   "more": "ko‘proq",
   "than": "…dan (ko‘ra)",
   "thousand": "ming",
   "participants": "ishtirokchi",
   "concluded": "xulosa qilmoq",
   "was": "edi",
   "effective": "samarali",
   "improving": "yaxshilamoq",
   "its": "uning",
   "effects": "ta’sir, natija",
   "were": "edi",
   "comparable": "solishtirsa bo‘ladigan",
   "to": "…ga",
   "or": "yoki",
   "some": "ba’zi; biroz",
   "cases": "holatlar",
   "even": "hatto",
   "larger": "katta",
   "those": "ular, o‘shalar",
   "talking": "gaplashmoq",
   "therapy": "terapiya",
   "medication": "dori-darmon",
   "walking": "piyoda yurish",
   "running": "yugurmoq",
   "cycling": "velosiped haydash",
   "yoga": "yoga",
   "strength": "kuch",
   "training": "poyezd",
   "all": "hamma, barcha",
   "seemed": "ko‘rinmoq",
   "help": "yordam bermoq; yordam",
   "interestingly": "qiziqarli",
   "shorter": "qisqa",
   "intense": "jadal, kuchli",
   "programmes": "dasturlamoq / dastur",
   "often": "tez-tez",
   "showed": "ko‘rsatmoq",
   "very": "juda",
   "long": "uzun; uzoq",
   "ones": "bir",
   "how": "qanday; qancha",
   "does": "qilmoq",
   "affect": "ta’sir qilmoq",
   "mind": "fikr, xotira",
   "scientists": "olim",
   "believe": "ishonmoq",
   "mechanisms": "mexanizm",
   "are": "bo‘lmoq (…dir)",
   "involved": "o‘z ichiga olmoq, jalb qilmoq",
   "increases": "oshish",
   "blood": "qon",
   "flow": "oqmoq",
   "brain": "miya",
   "stimulates": "rag‘batlantirmoq",
   "release": "ozod qilmoq; chiqarmoq",
   "chemicals": "kimyoviy modda",
   "such": "shunday",
   "as": "…dek; sifatida",
   "endorphins": "endorfin",
   "which": "qaysi",
   "reduce": "kamaytirmoq",
   "pain": "og‘riq",
   "create": "yaratmoq",
   "sense": "his qilish",
   "well": "yaxshi",
   "being": "bo‘layotgan",
   "serotonin": "serotonin",
   "dopamine": "dofamin",
   "mood": "kayfiyat",
   "motivation": "motivatsiya",
   "encourages": "rag‘batlantirmoq",
   "growth": "o‘sish",
   "new": "yangi",
   "connections": "aloqa, bog‘lanish",
   "between": "orasida",
   "cells": "hujayra; kamera",
   "particularly": "ayniqsa",
   "hippocampus": "gippokamp (miya qismi)",
   "an": "bitta, bir (artikl)",
   "area": "hudud, mintaqa",
   "important": "muhim",
   "memory": "xotira",
   "learning": "o‘rganmoq",
   "over": "ustida; …dan ortiq",
   "time": "vaqt; marta",
   "appears": "ko‘rinmoq",
   "body's": "tana",
   "response": "javob; munosabat",
   "stress": "ta’kidlamoq",
   "there": "u yerda; (there is/are) bor",
   "psychological": "psixologik",
   "too": "ham; juda (ortiqcha)",
   "completing": "tugatmoq, yakunlamoq",
   "workout": "mashg‘ulot",
   "gives": "bermoq",
   "achievement": "yutuq",
   "control": "nazorat",
   "can": "…a olmoq",
   "be": "bo‘lmoq (…dir)",
   "especially": "ayniqsa",
   "valuable": "qimmatli / foydali",
   "someone": "kimdir",
   "who": "kim",
   "feels": "his qilmoq",
   "helpless": "ojiz",
   "team": "jamoa, guruh",
   "sports": "sport",
   "group": "guruh",
   "classes": "sinf; dars",
   "provide": "ta’minlamoq; bermoq",
   "social": "ijtimoiy",
   "contact": "bog‘lanmoq / aloqa",
   "support": "qo‘llab- quvvatlamoq / qo‘llab-quvvatlash",
   "exercising": "mashq qilmoq / mashq",
   "outdoors": "ochiq havoda",
   "parks": "bog‘",
   "near": "yaqinida",
   "trees": "daraxt",
   "seems": "ko‘rinmoq",
   "bring": "olib kelmoq",
   "additional": "qo‘shimcha",
   "exposure": "duch kelish; ta’sir doirasi",
   "daylight": "kunduzgi yorug‘lik",
   "helps": "yordam bermoq; yordam",
   "regulate": "tartibga solmoq",
   "sleep": "uxlamoq; uyqu",
   "not": "emas",
   "limited": "cheklamoq / chegara",
   "with": "bilan",
   "problems": "muammo",
   "students": "o‘quvchi, talaba",
   "physically": "jismoniy, moddiy",
   "active": "faol",
   "tend": "moyil bo‘lmoq",
   "concentrate": "diqqatni jamlamoq",
   "better": "yaxshiroq",
   "perform": "ijro etmoq",
   "tests": "test, sinov",
   "single": "bitta, yagona",
   "session": "mashg‘ulot, seans",
   "moderate": "mo‘tadil; o‘rtacha",
   "brisk": "tez, jadal",
   "twenty": "yigirma",
   "minute": "daqiqa",
   "walk": "yurmoq; sayr",
   "example": "misol",
   "improve": "yaxshilamoq",
   "attention": "e’tibor",
   "hours": "soat",
   "course": "kurs (of course — albatta)",
   "cure": "davolamoq / davo",
   "everything": "hamma narsa",
   "serious": "jiddiy",
   "may": "…ishi mumkin",
   "find": "topmoq",
   "it": "u (narsa)",
   "hard": "qiyin; qattiq",
   "start": "boshlamoq",
   "because": "chunki",
   "lack": "yetishmaslik, kamlik",
   "energy": "energiya",
   "illness": "kasallik",
   "itself": "o‘zini",
   "experts": "mutaxassis",
   "should": "…ishi kerak",
   "part": "qism",
   "wider": "engli; keng",
   "treatment": "davolash",
   "plan": "rejalashtirmoq",
   "replacement": "o‘rnini bosuvchi",
   "professional": "professional, kasbiy",
   "needed": "kerak bo‘lmoq",
   "message": "xabar",
   "encouraging": "rag‘batlantirmoq",
   "you": "sen, siz",
   "do": "qilmoq",
   "need": "kerak bo‘lmoq",
   "expensive": "qimmat",
   "equipment": "jihozlar",
   "gym": "sport zali",
   "finding": "aniqlangan natija",
   "enjoy": "zavqlanmoq",
   "doing": "qilayotgan",
   "regularly": "muntazam; odatiy",
   "short": "qisqa",
   "periods": "davr, muddat",
   "make": "qilmoq, yasamoq",
   "real": "haqiqiy",
   "difference": "farq",
   "feel": "his qilmoq"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "The 2023 review involved more than a hundred thousand participants.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Only long exercise programmes showed strong effects.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Exercise increases blood flow to the brain.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Yoga is more effective than running for depression.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Experts say exercise should replace professional help for serious depression.",
    "answer": "F"
   },
   {
    "type": "mc",
    "q": "What is the hippocampus important for?",
    "options": [
     "sleep",
     "memory and learning",
     "blood flow"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why may people with serious depression find it hard to start exercising?",
    "options": [
     "Gyms are too expensive.",
     "Lack of energy and motivation are symptoms of the illness.",
     "Exercise makes depression worse."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Endorphins reduce pain and create a sense of ___ .",
    "answer": "well-being"
   },
   {
    "type": "gap",
    "q": "Exposure to daylight helps to ___ sleep.",
    "answer": "regulate"
   },
   {
    "type": "gap",
    "q": "You do not need expensive equipment or hours in a ___ .",
    "answer": "gym"
   }
  ],
  "length": 420
 },
 {
  "n": 20,
  "week": 7,
  "topic": "Education",
  "title": "The myth of learning styles",
  "gapWords": 2,
  "text": [
   "\"I am a visual learner.\" \"I learn best by listening.\" \"I need to move to learn.\" Many students and teachers believe that each person has a preferred learning style, and that people learn better when teaching matches that style. Surveys in several countries have found that the large majority of teachers agree with this idea. It sounds sensible, it is flattering, and it seems to respect individual differences. There is just one problem: there is very little scientific evidence to support it.",
   "The most popular version of the theory divides learners into visual, auditory and kinaesthetic types, sometimes called VAK. According to this model, visual learners should learn from pictures and diagrams, auditory learners from listening and discussion, and kinaesthetic learners from movement and hands-on activities. Some schools have tested students to find out their \"style\", and some teachers have tried to plan lessons for each group.",
   "To test the theory properly, researchers need to do a specific kind of experiment. They must identify students' preferred styles, teach some students in their preferred style and others in a different style, and then test everyone. If the theory is correct, students taught in their own style should do better. In 2008, a group of psychologists reviewed the research and found that very few studies used this design, and those that did generally found no such benefit. Later studies reached similar conclusions. Students often have preferences — some enjoy diagrams more than lectures, for instance — but matching teaching to these preferences does not seem to improve learning.",
   "Why does this matter? Critics argue that the myth wastes time and money on testing and planning. More seriously, it can limit students. A child labelled as a \"kinaesthetic learner\" might believe they cannot learn from reading, and avoid it.",
   "What does research suggest instead? The best method often depends on the content rather than the learner. Geography is best learned with maps, pronunciation by listening and speaking, and swimming by actually swimming. Combining words and pictures — explaining a process while showing a diagram — helps most learners, a principle known as dual coding. Other strategies with strong evidence include retrieval practice (testing yourself), spacing study sessions over time instead of cramming, and explaining ideas in your own words.",
   "Individual differences do matter: students differ in prior knowledge, interest, motivation and ability, and good teachers adapt to them. But the idea that everyone has a fixed learning style is, according to most researchers, a myth. The good news is that all of us can learn in many different ways."
  ],
  "words": [
   {
    "en": "myth",
    "uz": "afsona, noto‘g‘ri tasavvur"
   },
   {
    "en": "visual",
    "uz": "ko‘rish orqali"
   },
   {
    "en": "preferred",
    "uz": "afzal ko‘rilgan"
   },
   {
    "en": "majority",
    "uz": "ko‘pchilik"
   },
   {
    "en": "sensible",
    "uz": "mantiqli"
   },
   {
    "en": "flattering",
    "uz": "xushomadli, yoqimli"
   },
   {
    "en": "auditory",
    "uz": "eshitish orqali"
   },
   {
    "en": "kinaesthetic",
    "uz": "harakat orqali"
   },
   {
    "en": "diagram",
    "uz": "sxema, diagramma"
   },
   {
    "en": "hands-on",
    "uz": "amaliy"
   },
   {
    "en": "properly",
    "uz": "to‘g‘ri, lozim darajada"
   },
   {
    "en": "design",
    "uz": "tuzilish, dizayn (tadqiqot)"
   },
   {
    "en": "conclusion",
    "uz": "xulosa"
   },
   {
    "en": "preference",
    "uz": "afzal ko‘rish"
   },
   {
    "en": "label",
    "uz": "yorliq yopishtirmoq"
   },
   {
    "en": "geography",
    "uz": "geografiya"
   },
   {
    "en": "pronunciation",
    "uz": "talaffuz"
   },
   {
    "en": "dual coding",
    "uz": "ikki tomonlama kodlash"
   },
   {
    "en": "retrieval practice",
    "uz": "eslash mashqi"
   },
   {
    "en": "spacing",
    "uz": "vaqt bo‘yicha taqsimlash"
   },
   {
    "en": "cramming",
    "uz": "shoshilib yodlash"
   },
   {
    "en": "prior knowledge",
    "uz": "avvalgi bilim"
   },
   {
    "en": "adapt",
    "uz": "moslashmoq"
   }
  ],
  "marks": [
   {
    "f": "retrieval practice",
    "uz": "eslash mashqi",
    "en": "retrieval practice"
   },
   {
    "f": "prior knowledge",
    "uz": "avvalgi bilim",
    "en": "prior knowledge"
   },
   {
    "f": "pronunciation",
    "uz": "talaffuz",
    "en": "pronunciation"
   },
   {
    "f": "kinaesthetic",
    "uz": "harakat orqali",
    "en": "kinaesthetic"
   },
   {
    "f": "conclusions",
    "uz": "xulosa",
    "en": "conclusion"
   },
   {
    "f": "preferences",
    "uz": "afzal ko‘rish",
    "en": "preference"
   },
   {
    "f": "dual coding",
    "uz": "ikki tomonlama kodlash",
    "en": "dual coding"
   },
   {
    "f": "flattering",
    "uz": "xushomadli, yoqimli",
    "en": "flattering"
   },
   {
    "f": "preferred",
    "uz": "afzal ko‘rilgan",
    "en": "preferred"
   },
   {
    "f": "geography",
    "uz": "geografiya",
    "en": "geography"
   },
   {
    "f": "majority",
    "uz": "ko‘pchilik",
    "en": "majority"
   },
   {
    "f": "sensible",
    "uz": "mantiqli",
    "en": "sensible"
   },
   {
    "f": "auditory",
    "uz": "eshitish orqali",
    "en": "auditory"
   },
   {
    "f": "diagrams",
    "uz": "sxema, diagramma",
    "en": "diagram"
   },
   {
    "f": "hands-on",
    "uz": "amaliy",
    "en": "hands-on"
   },
   {
    "f": "properly",
    "uz": "to‘g‘ri, lozim darajada",
    "en": "properly"
   },
   {
    "f": "labelled",
    "uz": "yorliq yopishtirmoq",
    "en": "label"
   },
   {
    "f": "cramming",
    "uz": "shoshilib yodlash",
    "en": "cramming"
   },
   {
    "f": "diagram",
    "uz": "sxema, diagramma",
    "en": "diagram"
   },
   {
    "f": "spacing",
    "uz": "vaqt bo‘yicha taqsimlash",
    "en": "spacing"
   },
   {
    "f": "visual",
    "uz": "ko‘rish orqali",
    "en": "visual"
   },
   {
    "f": "design",
    "uz": "tuzilish, dizayn (tadqiqot)",
    "en": "design"
   },
   {
    "f": "adapt",
    "uz": "moslashmoq",
    "en": "adapt"
   },
   {
    "f": "myth",
    "uz": "afsona, noto‘g‘ri tasavvur",
    "en": "myth"
   }
  ],
  "ideas": [
   {
    "label": "The belief",
    "text": "everyone has a learning style (visual, auditory, kinaesthetic) and learns better when teaching matches it."
   },
   {
    "label": "The evidence",
    "text": "a 2008 review and later studies — matching teaching to styles does not improve learning."
   },
   {
    "label": "Problems",
    "text": "wasted time and money; students may limit themselves."
   },
   {
    "label": "Better strategies",
    "text": "match the method to the content, dual coding, retrieval practice, spacing, explaining in your own words."
   }
  ],
  "gloss": {
   "i": "men",
   "am": "bo‘lmoq (…dir)",
   "a": "bitta, bir (artikl)",
   "visual": "ko‘rish orqali",
   "learner": "o‘rganmoq",
   "learn": "o‘rganmoq",
   "best": "eng yaxshi",
   "by": "tomonidan; yonida",
   "listening": "tinglamoq",
   "need": "kerak bo‘lmoq",
   "to": "…ga",
   "move": "harakatlanmoq; ko‘chmoq",
   "many": "ko‘p",
   "students": "o‘quvchi, talaba",
   "and": "va",
   "teachers": "o‘qituvchi",
   "believe": "ishonmoq",
   "that": "u; bu; …ki",
   "each": "har bir",
   "person": "odam, shaxs",
   "has": "ega bo‘lmoq",
   "preferred": "afzal ko‘rilgan",
   "learning": "o‘rganmoq",
   "style": "uslub, stil",
   "people": "odamlar",
   "better": "yaxshiroq",
   "when": "qachon; …ganda",
   "teaching": "o‘rgatmoq",
   "matches": "mos kelmoq",
   "surveys": "so‘rovnoma / tadqiqot",
   "in": "…da, ichida",
   "several": "bir nechta",
   "countries": "mamlakat",
   "have": "ega bo‘lmoq",
   "found": "topdi",
   "the": "(aniq artikl)",
   "large": "katta",
   "majority": "ko‘pchilik",
   "of": "…ning",
   "agree": "rozi bo‘lmoq",
   "with": "bilan",
   "this": "bu",
   "idea": "g‘oya, fikr",
   "it": "u (narsa)",
   "sounds": "tuyuladi; ovozlar",
   "sensible": "mantiqli",
   "is": "bo‘lmoq (…dir)",
   "flattering": "xushomadli, yoqimli",
   "seems": "ko‘rinmoq",
   "respect": "hurmat qilmoq / hurmat",
   "individual": "alohida shaxs",
   "differences": "farq",
   "there": "u yerda; (there is/are) bor",
   "just": "shunchaki; hozirgina",
   "one": "bir",
   "problem": "muammo",
   "very": "juda",
   "little": "kichik; oz",
   "scientific": "ilmiy",
   "evidence": "dalil",
   "support": "qo‘llab- quvvatlamoq / qo‘llab-quvvatlash",
   "most": "eng ko‘p; ko‘pchilik",
   "popular": "mashhur, sevimli",
   "version": "versiya",
   "theory": "nazariya",
   "divides": "bo‘lmoq",
   "learners": "o‘quvchilar",
   "into": "ichiga",
   "auditory": "eshitish orqali",
   "kinaesthetic": "harakat orqali",
   "types": "tur",
   "sometimes": "ba’zan",
   "called": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "vak": "VAK",
   "according": "(according to — …ga ko‘ra)",
   "model": "model, nusxa",
   "should": "…ishi kerak",
   "from": "…dan",
   "pictures": "rasm",
   "diagrams": "sxema, diagramma",
   "discussion": "muhokama",
   "movement": "harakat",
   "hands": "qo‘l",
   "on": "…da, ustida",
   "activities": "faoliyat, mashg‘ulot",
   "some": "ba’zi; biroz",
   "schools": "maktab",
   "tested": "test, sinov",
   "find": "topmoq",
   "out": "tashqariga",
   "their": "ularning",
   "tried": "harakat qilmoq",
   "plan": "rejalashtirmoq",
   "lessons": "dars",
   "for": "uchun",
   "group": "guruh",
   "test": "test, sinov",
   "properly": "to‘g‘ri, lozim darajada",
   "researchers": "tadqiqotchi",
   "do": "qilmoq",
   "specific": "aniq; muayyan",
   "kind": "tur (a kind of — …ning bir turi); mehribon",
   "experiment": "tajriba o‘tkazmoq / tajriba",
   "they": "ular",
   "must": "…ishi shart",
   "identify": "aniqlamoq",
   "styles": "uslub, stil",
   "teach": "o‘rgatmoq",
   "others": "boshqa",
   "different": "turli; farqli",
   "then": "keyin; o‘shanda",
   "everyone": "hamma",
   "if": "agar",
   "correct": "to‘g‘ri",
   "taught": "o‘rgatdi",
   "own": "o‘z",
   "psychologists": "psixolog",
   "reviewed": "taqriz, sharh",
   "research": "tadqiqot",
   "few": "oz",
   "studies": "o‘qimoq; tadqiqot",
   "used": "ishlatmoq",
   "design": "tuzilish, dizayn (tadqiqot)",
   "those": "ular, o‘shalar",
   "did": "qildi",
   "generally": "umuman olganda",
   "no": "yo‘q; hech",
   "such": "shunday",
   "benefit": "foyda ko‘rmoq / foyda",
   "later": "keyinroq",
   "reached": "yetib bormoq",
   "similar": "o‘xshash",
   "conclusions": "xulosa",
   "often": "tez-tez",
   "preferences": "afzal ko‘rish",
   "enjoy": "zavqlanmoq",
   "more": "ko‘proq",
   "than": "…dan (ko‘ra)",
   "lectures": "ma’ruza",
   "instance": "misol; holat",
   "but": "lekin",
   "matching": "mos kelmoq",
   "these": "bular",
   "does": "qilmoq",
   "not": "emas",
   "seem": "ko‘rinmoq",
   "improve": "yaxshilamoq",
   "why": "nega",
   "matter": "ahamiyatga ega bo‘lmoq",
   "critics": "tanqidchi",
   "argue": "bahslashmoq",
   "myth": "afsona, noto‘g‘ri tasavvur",
   "wastes": "isrof qilmoq / chiqindi",
   "time": "vaqt; marta",
   "money": "pul",
   "testing": "test, sinov",
   "planning": "rejalashtirmoq",
   "seriously": "jiddiy",
   "can": "…a olmoq",
   "limit": "cheklamoq / chegara",
   "child": "bola",
   "labelled": "yorliq yopishtirmoq",
   "as": "…dek; sifatida",
   "might": "…ishi mumkin",
   "cannot": "…a olmaydi",
   "reading": "o‘qimoq",
   "avoid": "qochmoq, oldini olmoq",
   "what": "nima",
   "suggest": "taklif qilmoq",
   "instead": "o‘rniga",
   "method": "usul",
   "depends": "bog‘liq bo‘lmoq",
   "content": "mazmun; mamnun",
   "rather": "ancha; afzal ko‘rmoq",
   "geography": "geografiya",
   "learned": "o‘rganmoq",
   "maps": "xarita",
   "pronunciation": "talaffuz",
   "speaking": "gapirmoq",
   "swimming": "suzmoq",
   "actually": "aslida",
   "combining": "birlashtirmoq",
   "words": "so‘z",
   "explaining": "tushuntirmoq",
   "process": "jarayon",
   "while": "…ayotganda",
   "showing": "ko‘rsatmoq",
   "diagram": "sxema, diagramma",
   "helps": "yordam bermoq; yordam",
   "principle": "tamoyil",
   "known": "ma’lum, taniqli",
   "dual": "ikki tomonlama; qo‘sh",
   "coding": "kod",
   "other": "boshqa",
   "strategies": "strategiya",
   "strong": "kuchli",
   "include": "o‘z ichiga olmoq",
   "retrieval": "eslash",
   "practice": "amaliyot, mashq",
   "yourself": "o‘zing, o‘zingiz",
   "spacing": "vaqt bo‘yicha taqsimlash",
   "study": "o‘qimoq; tadqiqot",
   "sessions": "mashg‘ulot; sessiya; yig‘ilish",
   "over": "ustida; …dan ortiq",
   "cramming": "shoshilib yodlash",
   "ideas": "g‘oya, fikr",
   "your": "sening, sizning",
   "differ": "farq qilmoq",
   "prior": "oldingi",
   "knowledge": "bilim",
   "interest": "qiziqtirmoq / qiziqish",
   "motivation": "motivatsiya; rag‘bat",
   "ability": "qobiliyat",
   "good": "yaxshi",
   "adapt": "moslashmoq",
   "them": "ularni",
   "fixed": "ta’mirlamoq",
   "news": "yangilik",
   "all": "hamma, barcha",
   "us": "bizni",
   "ways": "yo‘l; usul"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Most teachers in several countries believe in learning styles.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "VAK stands for visual, auditory and kinaesthetic.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "The 2008 review found strong evidence for learning styles.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Students have no preferences about how they learn.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Most schools no longer test students' learning styles.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "According to the passage, what often decides the best teaching method?",
    "options": [
     "the learner's style",
     "the content",
     "the teacher's preference"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What is \"dual coding\"?",
    "options": [
     "testing yourself twice",
     "combining words and pictures",
     "studying with a partner"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "A child labelled as a kinaesthetic learner might avoid ___ .",
    "answer": "reading"
   },
   {
    "type": "gap",
    "q": "Spacing study sessions over time is better than ___ .",
    "answer": "cramming"
   },
   {
    "type": "gap",
    "q": "Students differ in prior ___ , interest and motivation.",
    "answer": "knowledge"
   }
  ],
  "length": 422
 },
 {
  "n": 21,
  "week": 7,
  "topic": "Environment",
  "title": "Are electric cars really cleaner?",
  "gapWords": 2,
  "text": [
   "Electric cars are often presented as the green alternative to petrol and diesel cars. They produce no exhaust fumes, which improves air quality in cities. But critics point out that making electric cars, and especially their batteries, also harms the environment, and that the electricity they use may come from burning coal. So are they really cleaner?",
   "To answer this question fairly, scientists use a method called life-cycle assessment. Instead of looking only at what comes out of the exhaust pipe, they calculate all the emissions from a car's whole life: extracting raw materials, manufacturing the car and its battery, producing the fuel or electricity, driving for many years and finally recycling or disposing of the vehicle.",
   "When this is done, the results are clear in most of the world. Manufacturing an electric car usually produces more greenhouse gas emissions than manufacturing a comparable petrol car, mainly because battery production requires a lot of energy. An electric car therefore starts its life with a \"carbon debt\". However, because electric motors are much more efficient than engines, and electricity is usually cleaner than petrol, the electric car gradually pays back this debt as it is driven. Studies by independent research organisations have found that, over its lifetime, a typical electric car in Europe, the United States or China produces significantly lower emissions than a petrol car — often less than half — and the advantage grows as more electricity comes from renewable sources.",
   "The size of the advantage depends on where the electricity comes from. In a country that relies heavily on coal, the benefit is smaller, though in most studies electric cars still come out ahead. Where electricity comes mainly from hydropower, solar or wind, electric cars are much cleaner.",
   "Batteries raise other concerns. They require minerals such as lithium, nickel and cobalt. Mining these can damage landscapes, use large amounts of water and, in some places, involve poor working conditions; a large share of the world's cobalt comes from the Democratic Republic of the Congo, where child labour in mining has been reported. Battery makers are responding by reducing the amount of cobalt they use and developing new chemistries. Recycling is also improving: most of the valuable metals in old batteries can be recovered and used again, and many batteries can have a \"second life\" storing electricity for buildings.",
   "Experts point out that electric cars are not a complete solution. They still cause traffic jams, need roads and parking, and produce particles from tyres and brakes. The cleanest options remain walking, cycling and public transport. But for journeys that require a car, the evidence suggests that an electric one is, in most cases, the better choice for the climate."
  ],
  "words": [
   {
    "en": "diesel",
    "uz": "dizel"
   },
   {
    "en": "exhaust fumes",
    "uz": "chiqindi gazlar"
   },
   {
    "en": "life-cycle assessment",
    "uz": "hayotiy sikl bahosi"
   },
   {
    "en": "exhaust pipe",
    "uz": "chiqindi quvuri"
   },
   {
    "en": "emissions",
    "uz": "chiqindilar (gaz)"
   },
   {
    "en": "extract",
    "uz": "qazib olmoq"
   },
   {
    "en": "raw material",
    "uz": "xomashyo"
   },
   {
    "en": "manufacture",
    "uz": "ishlab chiqarmoq"
   },
   {
    "en": "dispose of",
    "uz": "yo‘q qilmoq, tashlab yubormoq"
   },
   {
    "en": "carbon debt",
    "uz": "uglerod qarzi"
   },
   {
    "en": "efficient",
    "uz": "samarali"
   },
   {
    "en": "gradually",
    "uz": "asta-sekin"
   },
   {
    "en": "lifetime",
    "uz": "xizmat muddati"
   },
   {
    "en": "come out ahead",
    "uz": "ustun chiqmoq"
   },
   {
    "en": "hydropower",
    "uz": "gidroenergiya"
   },
   {
    "en": "lithium",
    "uz": "litiy"
   },
   {
    "en": "cobalt",
    "uz": "kobalt"
   },
   {
    "en": "mining",
    "uz": "kon qazish"
   },
   {
    "en": "landscape",
    "uz": "landshaft, manzara"
   },
   {
    "en": "chemistry",
    "uz": "kimyoviy tarkib"
   },
   {
    "en": "recover",
    "uz": "qayta tiklamoq (ajratib olmoq)"
   },
   {
    "en": "traffic jam",
    "uz": "tirbandlik"
   }
  ],
  "marks": [
   {
    "f": "life-cycle assessment",
    "uz": "hayotiy sikl bahosi",
    "en": "life-cycle assessment"
   },
   {
    "f": "come out ahead",
    "uz": "ustun chiqmoq",
    "en": "come out ahead"
   },
   {
    "f": "exhaust fumes",
    "uz": "chiqindi gazlar",
    "en": "exhaust fumes"
   },
   {
    "f": "raw materials",
    "uz": "xomashyo",
    "en": "raw material"
   },
   {
    "f": "manufacturing",
    "uz": "ishlab chiqarmoq",
    "en": "manufacture"
   },
   {
    "f": "exhaust pipe",
    "uz": "chiqindi quvuri",
    "en": "exhaust pipe"
   },
   {
    "f": "disposing of",
    "uz": "yo‘q qilmoq, tashlab yubormoq",
    "en": "dispose of"
   },
   {
    "f": "traffic jams",
    "uz": "tirbandlik",
    "en": "traffic jam"
   },
   {
    "f": "carbon debt",
    "uz": "uglerod qarzi",
    "en": "carbon debt"
   },
   {
    "f": "chemistries",
    "uz": "kimyoviy tarkib",
    "en": "chemistry"
   },
   {
    "f": "extracting",
    "uz": "qazib olmoq",
    "en": "extract"
   },
   {
    "f": "hydropower",
    "uz": "gidroenergiya",
    "en": "hydropower"
   },
   {
    "f": "landscapes",
    "uz": "landshaft, manzara",
    "en": "landscape"
   },
   {
    "f": "emissions",
    "uz": "chiqindilar (gaz)",
    "en": "emissions"
   },
   {
    "f": "efficient",
    "uz": "samarali",
    "en": "efficient"
   },
   {
    "f": "gradually",
    "uz": "asta-sekin",
    "en": "gradually"
   },
   {
    "f": "recovered",
    "uz": "qayta tiklamoq (ajratib olmoq)",
    "en": "recover"
   },
   {
    "f": "lifetime",
    "uz": "xizmat muddati",
    "en": "lifetime"
   },
   {
    "f": "lithium",
    "uz": "litiy",
    "en": "lithium"
   },
   {
    "f": "diesel",
    "uz": "dizel",
    "en": "diesel"
   },
   {
    "f": "cobalt",
    "uz": "kobalt",
    "en": "cobalt"
   },
   {
    "f": "mining",
    "uz": "kon qazish",
    "en": "mining"
   }
  ],
  "ideas": [
   {
    "label": "Method",
    "text": "life-cycle assessment — emissions from raw materials, manufacturing, fuel or electricity, driving and recycling."
   },
   {
    "label": "Results",
    "text": "electric cars start with a \"carbon debt\" from batteries but produce much lower lifetime emissions in most places."
   },
   {
    "label": "Concerns",
    "text": "coal-based electricity reduces the benefit; mining lithium, nickel and cobalt; child labour in cobalt mining."
   },
   {
    "label": "Responses",
    "text": "less cobalt, new chemistries, recycling and \"second life\" batteries; walking, cycling and public transport are still cleanest."
   }
  ],
  "gloss": {
   "electric": "elektr (bilan ishlaydigan)",
   "cars": "mashina",
   "are": "bo‘lmoq (…dir)",
   "often": "tez-tez",
   "presented": "taqdim etilgan",
   "as": "…dek; sifatida",
   "the": "(aniq artikl)",
   "green": "yashil",
   "alternative": "muqobil",
   "to": "…ga",
   "petrol": "benzin",
   "and": "va",
   "diesel": "dizel",
   "they": "ular",
   "produce": "ishlab chiqarmoq",
   "no": "yo‘q; hech",
   "exhaust": "chiqindi gaz",
   "fumes": "tutun, gaz",
   "which": "qaysi",
   "improves": "yaxshilamoq",
   "air": "havo",
   "quality": "sifat",
   "in": "…da, ichida",
   "cities": "shahar",
   "but": "lekin",
   "critics": "tanqidchi",
   "point": "nuqta; point out — ta’kidlamoq",
   "out": "tashqariga",
   "that": "u; bu; …ki",
   "making": "qilmoq, yasamoq",
   "especially": "ayniqsa",
   "their": "ularning",
   "batteries": "batareya",
   "also": "ham, shuningdek",
   "harms": "zarar",
   "environment": "atrof-muhit",
   "electricity": "elektr energiyasi",
   "use": "ishlatmoq",
   "may": "…ishi mumkin",
   "come": "kelmoq",
   "from": "…dan",
   "burning": "yoqmoq; kuymoq",
   "coal": "ko‘mir",
   "so": "shuning uchun; shunday",
   "really": "haqiqiy",
   "cleaner": "farrosh",
   "answer": "javob bermoq; javob",
   "this": "bu",
   "question": "savol",
   "fairly": "adolatli; yarmarka",
   "scientists": "olim",
   "a": "bitta, bir (artikl)",
   "method": "usul",
   "called": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "life": "hayot",
   "cycle": "velosiped haydamoq",
   "assessment": "baholash",
   "instead": "o‘rniga",
   "of": "…ning",
   "looking": "qaramoq",
   "only": "faqat",
   "at": "…da",
   "what": "nima",
   "comes": "kelmoq",
   "pipe": "quvur",
   "calculate": "hisoblamoq",
   "all": "hamma, barcha",
   "emissions": "chiqindilar (gaz)",
   "car's": "mashina",
   "whole": "butun",
   "extracting": "qazib olmoq",
   "raw": "xom",
   "materials": "material, mato",
   "manufacturing": "ishlab chiqarmoq",
   "car": "mashina",
   "its": "uning",
   "battery": "batareya",
   "producing": "ishlab chiqarmoq",
   "fuel": "yoqilg‘i",
   "or": "yoki",
   "driving": "(mashina) haydamoq",
   "for": "uchun",
   "many": "ko‘p",
   "years": "yil",
   "finally": "nihoyat; oxir-oqibat",
   "recycling": "qayta ishlash",
   "disposing": "yo‘q qilmoq",
   "vehicle": "transport vositasi",
   "when": "qachon; …ganda",
   "is": "bo‘lmoq (…dir)",
   "done": "qilingan",
   "results": "natijalar",
   "clear": "aniq, tushunarli",
   "most": "eng ko‘p; ko‘pchilik",
   "world": "dunyo",
   "an": "bitta, bir (artikl)",
   "usually": "odatda",
   "produces": "ishlab chiqarmoq",
   "more": "ko‘proq",
   "greenhouse": "issiqxona",
   "gas": "gaz",
   "than": "…dan (ko‘ra)",
   "comparable": "o‘xshash, qiyoslasa bo‘ladigan",
   "mainly": "asosan",
   "because": "chunki",
   "production": "ishlab chiqarish",
   "requires": "talab qilmoq, zarur bo‘lmoq",
   "lot": "ko‘p (a lot of)",
   "energy": "energiya",
   "therefore": "shuning uchun",
   "starts": "boshlamoq",
   "with": "bilan",
   "carbon": "uglerod",
   "debt": "qarz",
   "however": "biroq",
   "motors": "motor",
   "much": "ko‘p",
   "efficient": "samarali",
   "engines": "dvigatel",
   "gradually": "asta-sekin",
   "pays": "to‘lamoq",
   "back": "orqaga; qaytib",
   "it": "u (narsa)",
   "driven": "haydalgan",
   "studies": "o‘qimoq; tadqiqot",
   "by": "tomonidan; yonida",
   "independent": "mustaqil",
   "research": "tadqiqot",
   "organisations": "tashkilot",
   "have": "ega bo‘lmoq",
   "found": "topdi",
   "over": "ustida; …dan ortiq",
   "lifetime": "xizmat muddati",
   "typical": "odatiy, tipik",
   "europe": "Yevropa",
   "united": "birlashgan",
   "states": "shtat; davlat",
   "china": "Xitoy",
   "significantly": "sezilarli darajada",
   "lower": "pasaytirmoq; pastki",
   "less": "kamroq",
   "half": "yarim",
   "advantage": "ustunlik",
   "grows": "o‘smoq",
   "renewable": "qayta tiklanuvchi",
   "sources": "manba",
   "size": "o‘lcham",
   "depends": "bog‘liq bo‘lmoq",
   "on": "…da, ustida",
   "where": "qayerda",
   "country": "mamlakat",
   "relies": "tayanmoq",
   "heavily": "og‘ir",
   "benefit": "foyda ko‘rmoq / foyda",
   "smaller": "kichik",
   "though": "garchi; bo‘lsa-da",
   "still": "hali ham",
   "ahead": "oldinda, oldinga",
   "hydropower": "gidroenergiya",
   "solar": "quyoshga oid",
   "wind": "shamol",
   "raise": "ko‘tarmoq, oshirmoq",
   "other": "boshqa",
   "concerns": "tashvish; tashvishga solmoq",
   "require": "talab qilmoq, zarur bo‘lmoq",
   "minerals": "mineral",
   "such": "shunday",
   "lithium": "litiy",
   "nickel": "nikel",
   "cobalt": "kobalt",
   "mining": "kon qazish",
   "these": "bular",
   "can": "…a olmoq",
   "damage": "zarar",
   "landscapes": "landshaft, manzara",
   "large": "katta",
   "amounts": "miqdor",
   "water": "suv",
   "some": "ba’zi; biroz",
   "places": "joy",
   "involve": "o‘z ichiga olmoq, jalb qilmoq",
   "poor": "kambag‘al",
   "working": "ishlamoq; ish",
   "conditions": "holat; shart",
   "share": "bo‘lishmoq",
   "world's": "dunyo",
   "democratic": "demokratik",
   "republic": "respublika",
   "congo": "Kongo",
   "child": "bola",
   "labour": "mehnat, ishchilar",
   "has": "ega bo‘lmoq",
   "been": "bo‘lgan",
   "reported": "xabar bermoq",
   "makers": "ishlab chiqaruvchi",
   "responding": "javob bermoq; munosabat bildirmoq",
   "reducing": "kamaytirmoq",
   "amount": "miqdor",
   "developing": "rivojlanayotgan",
   "new": "yangi",
   "chemistries": "kimyoviy tarkib",
   "improving": "yaxshilamoq",
   "valuable": "qimmatli / foydali",
   "metals": "metall",
   "old": "eski; qari",
   "be": "bo‘lmoq (…dir)",
   "recovered": "qayta tiklamoq (ajratib olmoq)",
   "used": "ishlatmoq",
   "again": "yana",
   "second": "ikkinchi; soniya",
   "storing": "do‘kon; saqlamoq",
   "buildings": "bino",
   "experts": "mutaxassis",
   "not": "emas",
   "complete": "tugatmoq, yakunlamoq",
   "solution": "yechim",
   "cause": "sabab bo‘lmoq / sabab",
   "traffic": "transport harakati, tirbandlik",
   "jams": "tirbandliklar",
   "need": "kerak bo‘lmoq",
   "roads": "yo‘l",
   "parking": "bog‘",
   "particles": "zarracha",
   "tyres": "shinalar",
   "brakes": "tormozlar",
   "cleanest": "toza; tozalamoq",
   "options": "variant; tanlov",
   "remain": "qolmoq",
   "walking": "piyoda yurish",
   "cycling": "velosiped haydash",
   "public": "jamoatchilik; ommaviy",
   "transport": "transport",
   "journeys": "sayohat, safar",
   "evidence": "dalil",
   "suggests": "taklif qilmoq",
   "one": "bir",
   "cases": "holatlar",
   "better": "yaxshiroq",
   "choice": "tanlov",
   "climate": "iqlim"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Electric cars produce no exhaust fumes.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Manufacturing an electric car usually produces fewer emissions than manufacturing a petrol car.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "In most studies, electric cars come out ahead even where electricity relies on coal.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Most electric cars sold in Uzbekistan use batteries made in China.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Most of the valuable metals in old batteries can be recovered.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "What does life-cycle assessment look at?",
    "options": [
     "only what comes out of the exhaust pipe",
     "all the emissions from a car's whole life",
     "only the price of a car"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "According to experts, what are the cleanest options?",
    "options": [
     "electric cars",
     "hybrid cars",
     "walking, cycling and public transport"
    ],
    "answer": 2
   },
   {
    "type": "gap",
    "q": "Battery production requires a lot of ___ .",
    "answer": "energy"
   },
   {
    "type": "gap",
    "q": "A large share of the world's cobalt comes from the Democratic Republic of the ___ .",
    "answer": "Congo"
   },
   {
    "type": "gap",
    "q": "Many old batteries can have a second ___ storing electricity for buildings.",
    "answer": "life"
   }
  ],
  "length": 449
 },
 {
  "n": 22,
  "week": 8,
  "topic": "Technology",
  "title": "The digital divide",
  "gapWords": 2,
  "text": [
   "For many people, the internet is so much a part of daily life that it is easy to forget that a large part of humanity is still offline. According to the International Telecommunication Union, about a third of the world's population — more than two billion people — had never used the internet in 2024. The gap between those who have access to digital technology and those who do not is called the digital divide.",
   "The divide exists between countries and within them. In rich countries, more than nine out of ten people are online. In the poorest countries, the figure is often below a third. Within countries, internet use is usually lower in rural areas than in cities, lower among older people than younger people, and lower among people with less education and income. In many places, women are less likely to be online than men.",
   "Access is not only about having a network. Many people live in areas covered by mobile internet but do not use it, because devices and data plans are too expensive for them, because they lack the skills to use them, or because there is little useful content in their language. Electricity is another barrier: you cannot charge a phone without it.",
   "The consequences of the divide grew dramatically during the COVID-19 pandemic. When schools closed, students with computers and fast internet continued learning online, while many children without them lost months of education. Job applications, banking, government services and even healthcare increasingly happen online. People who are not connected risk being left behind, which can deepen existing inequalities.",
   "There is also a second level of the divide: not just whether people are online, but how well they can use the internet. Digital skills — finding reliable information, protecting yourself from scams, creating content, using online services — vary enormously. Two people with the same smartphone may have very different opportunities.",
   "Governments, companies and organisations are trying various solutions. Some countries are building fibre-optic and mobile networks in rural areas, sometimes with public funding. Others offer cheap data plans or devices for students and low-income families. Libraries, schools and community centres provide free internet access and digital skills training, including courses for older people. Satellite internet services are beginning to reach remote areas where cables are too expensive to lay. Uzbekistan, for example, has invested in extending broadband to villages and digitalising public services.",
   "Closing the digital divide is not only a technical challenge. It requires affordable prices, education, useful local content and trust. In a world where opportunities increasingly depend on being connected, internet access is becoming less of a luxury and more of a basic need."
  ],
  "words": [
   {
    "en": "digital divide",
    "uz": "raqamli tafovut"
   },
   {
    "en": "humanity",
    "uz": "insoniyat"
   },
   {
    "en": "telecommunication",
    "uz": "telekommunikatsiya"
   },
   {
    "en": "rural",
    "uz": "qishloq (hududi)"
   },
   {
    "en": "device",
    "uz": "qurilma"
   },
   {
    "en": "data plan",
    "uz": "internet tarifi"
   },
   {
    "en": "lack",
    "uz": "…ga ega bo‘lmaslik"
   },
   {
    "en": "deepen",
    "uz": "chuqurlashtirmoq"
   },
   {
    "en": "existing",
    "uz": "mavjud"
   },
   {
    "en": "vary",
    "uz": "farq qilmoq"
   },
   {
    "en": "fibre-optic",
    "uz": "optik tolali"
   },
   {
    "en": "funding",
    "uz": "moliyalashtirish"
   },
   {
    "en": "community centre",
    "uz": "jamoat markazi"
   },
   {
    "en": "cable",
    "uz": "kabel"
   },
   {
    "en": "broadband",
    "uz": "keng polosali internet"
   },
   {
    "en": "digitalise",
    "uz": "raqamlashtirmoq"
   },
   {
    "en": "luxury",
    "uz": "hashamat"
   },
   {
    "en": "basic need",
    "uz": "asosiy ehtiyoj"
   }
  ],
  "marks": [
   {
    "f": "telecommunication",
    "uz": "telekommunikatsiya",
    "en": "telecommunication"
   },
   {
    "f": "community centres",
    "uz": "jamoat markazi",
    "en": "community centre"
   },
   {
    "f": "digital divide",
    "uz": "raqamli tafovut",
    "en": "digital divide"
   },
   {
    "f": "digitalising",
    "uz": "raqamlashtirmoq",
    "en": "digitalise"
   },
   {
    "f": "fibre-optic",
    "uz": "optik tolali",
    "en": "fibre-optic"
   },
   {
    "f": "data plans",
    "uz": "internet tarifi",
    "en": "data plan"
   },
   {
    "f": "basic need",
    "uz": "asosiy ehtiyoj",
    "en": "basic need"
   },
   {
    "f": "broadband",
    "uz": "keng polosali internet",
    "en": "broadband"
   },
   {
    "f": "humanity",
    "uz": "insoniyat",
    "en": "humanity"
   },
   {
    "f": "existing",
    "uz": "mavjud",
    "en": "existing"
   },
   {
    "f": "devices",
    "uz": "qurilma",
    "en": "device"
   },
   {
    "f": "funding",
    "uz": "moliyalashtirish",
    "en": "funding"
   },
   {
    "f": "deepen",
    "uz": "chuqurlashtirmoq",
    "en": "deepen"
   },
   {
    "f": "cables",
    "uz": "kabel",
    "en": "cable"
   },
   {
    "f": "luxury",
    "uz": "hashamat",
    "en": "luxury"
   },
   {
    "f": "rural",
    "uz": "qishloq (hududi)",
    "en": "rural"
   },
   {
    "f": "lack",
    "uz": "…ga ega bo‘lmaslik",
    "en": "lack"
   },
   {
    "f": "vary",
    "uz": "farq qilmoq",
    "en": "vary"
   }
  ],
  "ideas": [
   {
    "label": "Facts",
    "text": "about a third of the world's population had never used the internet in 2024; gaps between rich and poor countries, cities and villages, old and young, men and women."
   },
   {
    "label": "Barriers",
    "text": "cost of devices and data, skills, lack of local content, electricity."
   },
   {
    "label": "Effects",
    "text": "lost education during the pandemic; jobs, banking and services move online — inequality deepens."
   },
   {
    "label": "Solutions",
    "text": "rural networks, cheap data and devices, free access and training in libraries and schools, satellite internet; access is becoming a basic need."
   }
  ],
  "gloss": {
   "for": "uchun",
   "many": "ko‘p",
   "people": "odamlar",
   "the": "(aniq artikl)",
   "internet": "internet",
   "is": "bo‘lmoq (…dir)",
   "so": "shuning uchun; shunday",
   "much": "ko‘p",
   "a": "bitta, bir (artikl)",
   "part": "qism",
   "of": "…ning",
   "daily": "kunlik",
   "life": "hayot",
   "that": "u; bu; …ki",
   "it": "u (narsa)",
   "easy": "oson",
   "to": "…ga",
   "forget": "unutmoq",
   "large": "katta",
   "humanity": "insoniyat",
   "still": "hali ham",
   "offline": "oflayn, internetdan tashqari",
   "according": "(according to — …ga ko‘ra)",
   "international": "xalqaro",
   "telecommunication": "telekommunikatsiya",
   "union": "kasaba uyushmasi",
   "about": "haqida; taxminan",
   "third": "uchinchi",
   "world's": "dunyo",
   "population": "aholi",
   "more": "ko‘proq",
   "than": "…dan (ko‘ra)",
   "two": "ikki",
   "billion": "milliard",
   "had": "ega edi",
   "never": "hech qachon",
   "used": "ishlatmoq",
   "in": "…da, ichida",
   "gap": "farq, tafovut",
   "between": "orasida",
   "those": "ular, o‘shalar",
   "who": "kim",
   "have": "ega bo‘lmoq",
   "access": "kirish imkoniyati",
   "digital": "raqamli",
   "technology": "texnologiya",
   "and": "va",
   "do": "qilmoq",
   "not": "emas",
   "called": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "divide": "bo‘lmoq",
   "exists": "mavjud bo‘lmoq",
   "countries": "mamlakat",
   "within": "ichida; davomida",
   "them": "ularni",
   "rich": "boy",
   "nine": "to‘qqiz",
   "out": "tashqariga",
   "ten": "o‘n",
   "are": "bo‘lmoq (…dir)",
   "online": "onlayn, internetda",
   "poorest": "kambag‘al",
   "figure": "raqam, ko‘rsatkich",
   "often": "tez-tez",
   "below": "ostida",
   "use": "ishlatmoq",
   "usually": "odatda",
   "lower": "pasaytirmoq; pastki",
   "rural": "qishloq (hududi)",
   "areas": "hudud, mintaqa",
   "cities": "shahar",
   "among": "orasida",
   "older": "eski; qari",
   "younger": "yosh",
   "with": "bilan",
   "less": "kamroq",
   "education": "ta’lim",
   "income": "daromad",
   "places": "joy",
   "women": "ayollar",
   "likely": "ehtimol",
   "be": "bo‘lmoq (…dir)",
   "men": "erkaklar",
   "only": "faqat",
   "having": "ega bo‘lmoq",
   "network": "tarmoq, aloqalar tizimi",
   "live": "yashamoq",
   "covered": "yopmoq",
   "by": "tomonidan; yonida",
   "mobile": "mobil; ko‘chma",
   "but": "lekin",
   "because": "chunki",
   "devices": "qurilma",
   "data": "ma’lumotlar",
   "plans": "rejalashtirmoq",
   "too": "ham; juda (ortiqcha)",
   "expensive": "qimmat",
   "they": "ular",
   "lack": "…ga ega bo‘lmaslik",
   "skills": "mahorat, ko‘nikma",
   "or": "yoki",
   "there": "u yerda; (there is/are) bor",
   "little": "kichik; oz",
   "useful": "foydali",
   "content": "mazmun; mamnun",
   "their": "ularning",
   "language": "til",
   "electricity": "elektr energiyasi",
   "another": "boshqa bir",
   "barrier": "to‘siq",
   "you": "sen, siz",
   "cannot": "…a olmaydi",
   "charge": "ayblamoq",
   "phone": "telefon",
   "without": "…siz",
   "consequences": "oqibat",
   "grew": "o‘sdi",
   "dramatically": "keskin ravishda",
   "during": "davomida",
   "covid": "COVID",
   "pandemic": "pandemiya",
   "when": "qachon; …ganda",
   "schools": "maktab",
   "closed": "yopmoq",
   "students": "o‘quvchi, talaba",
   "computers": "kompyuter",
   "fast": "tez",
   "continued": "davom etmoq",
   "learning": "o‘rganmoq",
   "while": "…ayotganda",
   "children": "bolalar",
   "lost": "yo‘qotdi; adashgan",
   "months": "oy",
   "job": "ish",
   "applications": "ariza",
   "banking": "bank ishi",
   "government": "hukumat",
   "services": "xizmat",
   "even": "hatto",
   "healthcare": "tibbiy yordam",
   "increasingly": "tobora ko‘proq",
   "happen": "sodir bo‘lmoq",
   "connected": "ulamoq",
   "risk": "xavf ostiga qo‘ymoq / xavf, tavakkal",
   "being": "bo‘layotgan",
   "left": "qoldirdi; chap",
   "behind": "orqasida",
   "which": "qaysi",
   "can": "…a olmoq",
   "deepen": "chuqurlashtirmoq",
   "existing": "mavjud",
   "inequalities": "tengsizlik",
   "also": "ham, shuningdek",
   "second": "ikkinchi; soniya",
   "level": "daraja",
   "just": "shunchaki; hozirgina",
   "whether": "...mi yoki yo‘qmi",
   "how": "qanday; qancha",
   "well": "yaxshi",
   "finding": "aniqlangan natija",
   "reliable": "ishonchli",
   "information": "ma’lumot",
   "protecting": "himoya qilmoq",
   "yourself": "o‘zing, o‘zingiz",
   "from": "…dan",
   "scams": "firibgarliklar",
   "creating": "yaratmoq",
   "using": "ishlatmoq",
   "vary": "farq qilmoq",
   "enormously": "ulkan",
   "same": "bir xil",
   "smartphone": "smartfon",
   "may": "…ishi mumkin",
   "very": "juda",
   "different": "turli; farqli",
   "opportunities": "imkoniyat",
   "governments": "hukumat",
   "companies": "kompaniya",
   "organisations": "tashkilot",
   "trying": "harakat qilmoq",
   "various": "turli xil",
   "solutions": "yechim",
   "some": "ba’zi; biroz",
   "building": "bino",
   "fibre": "kletchatka (tola)",
   "optic": "ko‘z bilan bog‘liq; optik",
   "networks": "tarmoq, aloqalar tizimi",
   "sometimes": "ba’zan",
   "public": "jamoatchilik; ommaviy",
   "funding": "moliyalashtirish",
   "others": "boshqa",
   "offer": "taklif qilmoq",
   "cheap": "arzon",
   "low": "past",
   "families": "oila",
   "libraries": "kutubxona",
   "community": "jamoa, hamjamiyat",
   "centres": "markaz",
   "provide": "ta’minlamoq; bermoq",
   "free": "bepul; bo‘sh",
   "training": "poyezd",
   "including": "o‘z ichiga olmoq",
   "courses": "kurs (of course — albatta)",
   "satellite": "sun’iy yo‘ldosh",
   "beginning": "boshlanish",
   "reach": "yetib bormoq",
   "remote": "olis, chekka",
   "where": "qayerda",
   "cables": "kabel",
   "lay": "qo‘ymoq; yotqizmoq",
   "uzbekistan": "O‘zbekiston",
   "example": "misol",
   "has": "ega bo‘lmoq",
   "invested": "sarmoya kiritmoq",
   "extending": "uzaytirmoq",
   "broadband": "keng polosali internet",
   "villages": "qishloq",
   "digitalising": "raqamlashtirmoq",
   "closing": "yopmoq",
   "technical": "texnik",
   "challenge": "da’vat qilmoq / qiyin vazifa",
   "requires": "talab qilmoq, zarur bo‘lmoq",
   "affordable": "hamyonbop",
   "prices": "narx",
   "local": "mahalliy",
   "trust": "ishonmoq / ishonch",
   "world": "dunyo",
   "depend": "bog‘liq bo‘lmoq",
   "on": "…da, ustida",
   "becoming": "bo‘lib qolmoq",
   "luxury": "hashamat",
   "basic": "asosiy",
   "need": "kerak bo‘lmoq"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "More than two billion people had never used the internet in 2024.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Internet use is usually higher in rural areas than in cities.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "In many places, women are less likely to be online than men.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Most people without internet live in Africa.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "During the pandemic, some children without computers lost months of education.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "What is the \"second level\" of the digital divide?",
    "options": [
     "the cost of electricity",
     "how well people can use the internet",
     "the speed of networks"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why do some people in areas with mobile internet not use it?",
    "options": [
     "They do not like phones.",
     "Devices and data plans are too expensive, or they lack skills.",
     "The government does not allow it."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Satellite internet is reaching remote areas where ___ are too expensive to lay.",
    "answer": "cables"
   },
   {
    "type": "gap",
    "q": "Uzbekistan has invested in extending ___ to villages.",
    "answer": "broadband"
   },
   {
    "type": "gap",
    "q": "Internet access is becoming less of a luxury and more of a basic ___ .",
    "answer": "need"
   }
  ],
  "length": 441
 },
 {
  "n": 23,
  "week": 8,
  "topic": "Work",
  "title": "Ending child labour",
  "gapWords": 2,
  "text": [
   "According to the International Labour Organization and UNICEF, about one hundred and sixty million children around the world were in child labour at the start of the 2020s — almost one in ten children. Around half of them were doing hazardous work that could harm their health, safety or development. After two decades of steady progress, the number had stopped falling, partly because of poverty, conflicts and the economic effects of the pandemic.",
   "Child labour does not mean any work done by children. Helping parents at home for a short time or doing a light part-time job that does not interfere with school can be positive. Child labour refers to work that is too heavy or dangerous for a child's age, that takes them away from school, or that harms their physical and mental development.",
   "Most child labourers work in agriculture: on family farms and plantations, harvesting crops such as cocoa, coffee and cotton, herding animals or fishing. Others work in mines, factories, markets and homes, often for very low pay or no pay at all. The main cause is poverty. When families cannot survive on adults' wages, children's income becomes necessary. A lack of schools, especially in rural areas, and the low value some families place on education also play a role.",
   "The consequences are long-lasting. Children who work instead of going to school often remain poor as adults, because they lack the education to get better jobs. In this way, child labour passes poverty from one generation to the next.",
   "Uzbekistan offers an important example of change. For many years, international organisations criticised the country's cotton industry for using forced labour, including children, during the annual harvest. Under international pressure and through reforms, the government ended the systematic use of child labour and later of forced adult labour, working closely with the International Labour Organization, which monitored the harvests. In 2022, the ILO reported that Uzbek cotton was free of systemic child and forced labour, and an international campaign of brands and organisations ended its long-running call to boycott Uzbek cotton. This opened new export opportunities for Uzbek textile producers.",
   "Experts say that ending child labour requires action on several fronts. Free, good-quality education must be available to every child, and some countries pay families a small amount of money if their children attend school regularly. Adults need decent wages, so that families do not depend on children's income. Laws against child labour must be enforced through inspections. And companies have a responsibility to check their supply chains, so that the clothes, chocolate and phones we buy are not produced by children.",
   "Consumers can play a part too, by choosing products from companies that take these responsibilities seriously. Every child has the right to learn and to play, not to work."
  ],
  "words": [
   {
    "en": "child labour",
    "uz": "bolalar mehnati"
   },
   {
    "en": "UNICEF",
    "uz": "YuNISEF (BMTning bolalar jamg‘armasi)"
   },
   {
    "en": "hazardous",
    "uz": "xavfli"
   },
   {
    "en": "development",
    "uz": "rivojlanish"
   },
   {
    "en": "steady",
    "uz": "barqaror"
   },
   {
    "en": "progress",
    "uz": "taraqqiyot"
   },
   {
    "en": "conflict",
    "uz": "mojaro"
   },
   {
    "en": "interfere with",
    "uz": "halaqit bermoq"
   },
   {
    "en": "agriculture",
    "uz": "qishloq xo‘jaligi"
   },
   {
    "en": "plantation",
    "uz": "plantatsiya"
   },
   {
    "en": "harvest",
    "uz": "hosil yig‘moq; hosil"
   },
   {
    "en": "crop",
    "uz": "ekin"
   },
   {
    "en": "cocoa",
    "uz": "kakao"
   },
   {
    "en": "herd",
    "uz": "boqmoq (podani)"
   },
   {
    "en": "long-lasting",
    "uz": "uzoq davom etadigan"
   },
   {
    "en": "forced labour",
    "uz": "majburiy mehnat"
   },
   {
    "en": "annual",
    "uz": "yillik"
   },
   {
    "en": "reform",
    "uz": "islohot"
   },
   {
    "en": "systematic",
    "uz": "tizimli"
   },
   {
    "en": "campaign",
    "uz": "kampaniya"
   },
   {
    "en": "boycott",
    "uz": "boykot"
   },
   {
    "en": "export",
    "uz": "eksport"
   },
   {
    "en": "front",
    "uz": "yo‘nalish (front)"
   },
   {
    "en": "decent",
    "uz": "munosib"
   },
   {
    "en": "enforce",
    "uz": "ijro etilishini ta’minlamoq"
   },
   {
    "en": "inspection",
    "uz": "tekshiruv"
   },
   {
    "en": "supply chain",
    "uz": "ta’minot zanjiri"
   },
   {
    "en": "consumer",
    "uz": "iste’molchi"
   }
  ],
  "marks": [
   {
    "f": "interfere with",
    "uz": "halaqit bermoq",
    "en": "interfere with"
   },
   {
    "f": "forced labour",
    "uz": "majburiy mehnat",
    "en": "forced labour"
   },
   {
    "f": "supply chains",
    "uz": "ta’minot zanjiri",
    "en": "supply chain"
   },
   {
    "f": "child labour",
    "uz": "bolalar mehnati",
    "en": "child labour"
   },
   {
    "f": "long-lasting",
    "uz": "uzoq davom etadigan",
    "en": "long-lasting"
   },
   {
    "f": "development",
    "uz": "rivojlanish",
    "en": "development"
   },
   {
    "f": "agriculture",
    "uz": "qishloq xo‘jaligi",
    "en": "agriculture"
   },
   {
    "f": "plantations",
    "uz": "plantatsiya",
    "en": "plantation"
   },
   {
    "f": "inspections",
    "uz": "tekshiruv",
    "en": "inspection"
   },
   {
    "f": "harvesting",
    "uz": "hosil yig‘moq; hosil",
    "en": "harvest"
   },
   {
    "f": "systematic",
    "uz": "tizimli",
    "en": "systematic"
   },
   {
    "f": "hazardous",
    "uz": "xavfli",
    "en": "hazardous"
   },
   {
    "f": "conflicts",
    "uz": "mojaro",
    "en": "conflict"
   },
   {
    "f": "consumers",
    "uz": "iste’molchi",
    "en": "consumer"
   },
   {
    "f": "progress",
    "uz": "taraqqiyot",
    "en": "progress"
   },
   {
    "f": "harvests",
    "uz": "hosil yig‘moq; hosil",
    "en": "harvest"
   },
   {
    "f": "campaign",
    "uz": "kampaniya",
    "en": "campaign"
   },
   {
    "f": "enforced",
    "uz": "ijro etilishini ta’minlamoq",
    "en": "enforce"
   },
   {
    "f": "harvest",
    "uz": "hosil yig‘moq; hosil",
    "en": "harvest"
   },
   {
    "f": "herding",
    "uz": "boqmoq (podani)",
    "en": "herd"
   },
   {
    "f": "reforms",
    "uz": "islohot",
    "en": "reform"
   },
   {
    "f": "boycott",
    "uz": "boykot",
    "en": "boycott"
   },
   {
    "f": "unicef",
    "uz": "YuNISEF (BMTning bolalar jamg‘armasi)",
    "en": "UNICEF"
   },
   {
    "f": "steady",
    "uz": "barqaror",
    "en": "steady"
   },
   {
    "f": "annual",
    "uz": "yillik",
    "en": "annual"
   },
   {
    "f": "export",
    "uz": "eksport",
    "en": "export"
   },
   {
    "f": "fronts",
    "uz": "yo‘nalish (front)",
    "en": "front"
   },
   {
    "f": "decent",
    "uz": "munosib",
    "en": "decent"
   },
   {
    "f": "crops",
    "uz": "ekin",
    "en": "crop"
   },
   {
    "f": "cocoa",
    "uz": "kakao",
    "en": "cocoa"
   }
  ],
  "ideas": [
   {
    "label": "Facts",
    "text": "about 160 million children in child labour; half in hazardous work; progress stopped."
   },
   {
    "label": "Causes",
    "text": "poverty, few rural schools, low value placed on education; most work in agriculture."
   },
   {
    "label": "Uzbekistan",
    "text": "reforms with the ILO ended systematic child and forced labour in cotton; in 2022 the boycott ended and exports grew."
   },
   {
    "label": "Solutions",
    "text": "free quality education, payments for school attendance, decent adult wages, enforced laws, responsible supply chains, careful consumers."
   }
  ],
  "gloss": {
   "according": "(according to — …ga ko‘ra)",
   "to": "…ga",
   "the": "(aniq artikl)",
   "international": "xalqaro",
   "labour": "mehnat, ishchilar",
   "organization": "tashkilot",
   "and": "va",
   "unicef": "YuNISEF (BMTning bolalar jamg‘armasi)",
   "about": "haqida; taxminan",
   "one": "bir",
   "hundred": "yuz",
   "sixty": "oltmish",
   "million": "million",
   "children": "bolalar",
   "around": "atrofida",
   "world": "dunyo",
   "were": "edi",
   "in": "…da, ichida",
   "child": "bola",
   "at": "…da",
   "start": "boshlamoq",
   "of": "…ning",
   "s": "(1990s — 1990-yillar)",
   "almost": "deyarli",
   "ten": "o‘n",
   "half": "yarim",
   "them": "ularni",
   "doing": "qilayotgan",
   "hazardous": "xavfli",
   "work": "ishlamoq; ish",
   "that": "u; bu; …ki",
   "could": "…a olardi",
   "harm": "zarar",
   "their": "ularning",
   "health": "sog‘liq",
   "safety": "xavfsizlik",
   "or": "yoki",
   "development": "rivojlanish",
   "after": "keyin",
   "two": "ikki",
   "decades": "o‘n yillik",
   "steady": "barqaror",
   "progress": "taraqqiyot",
   "number": "raqam; son",
   "had": "ega edi",
   "stopped": "to‘xtatmoq; to‘xtamoq",
   "falling": "yiqilmoq",
   "partly": "qisman",
   "because": "chunki",
   "poverty": "qashshoqlik",
   "conflicts": "mojaro",
   "economic": "iqtisodiy",
   "effects": "ta’sir, natija",
   "pandemic": "pandemiya",
   "does": "qilmoq",
   "not": "emas",
   "mean": "anglatmoq",
   "any": "har qanday; biror",
   "done": "qilingan",
   "by": "tomonidan; yonida",
   "helping": "yordam bermoq; yordam",
   "parents": "ota-ona",
   "home": "uy",
   "for": "uchun",
   "a": "bitta, bir (artikl)",
   "short": "qisqa",
   "time": "vaqt; marta",
   "light": "yorug‘; yengil",
   "part": "qism",
   "job": "ish",
   "interfere": "aralashmoq",
   "with": "bilan",
   "school": "maktab",
   "can": "…a olmoq",
   "be": "bo‘lmoq (…dir)",
   "positive": "ijobiy",
   "refers": "murojaat qilmoq",
   "is": "bo‘lmoq (…dir)",
   "too": "ham; juda (ortiqcha)",
   "heavy": "og‘ir",
   "dangerous": "xavfli",
   "child's": "bola",
   "age": "yosh",
   "takes": "olmoq",
   "away": "uzoqqa",
   "from": "…dan",
   "harms": "zarar",
   "physical": "jismoniy, moddiy",
   "mental": "aqliy, ruhiy",
   "most": "eng ko‘p; ko‘pchilik",
   "labourers": "ishchilar",
   "agriculture": "qishloq xo‘jaligi",
   "on": "…da, ustida",
   "family": "oila",
   "farms": "ferma",
   "plantations": "plantatsiya",
   "harvesting": "hosil yig‘moq; hosil",
   "crops": "ekin",
   "such": "shunday",
   "as": "…dek; sifatida",
   "cocoa": "kakao",
   "coffee": "qahva",
   "cotton": "paxta, ip mato",
   "herding": "boqmoq (podani)",
   "animals": "hayvon",
   "fishing": "baliq ovlash",
   "others": "boshqa",
   "mines": "konlar",
   "factories": "zavod, fabrika",
   "markets": "bozor",
   "homes": "uy",
   "often": "tez-tez",
   "very": "juda",
   "low": "past",
   "pay": "to‘lamoq",
   "no": "yo‘q; hech",
   "all": "hamma, barcha",
   "main": "asosiy",
   "cause": "sabab bo‘lmoq / sabab",
   "when": "qachon; …ganda",
   "families": "oila",
   "cannot": "…a olmaydi",
   "survive": "omon qolmoq",
   "adults": "katta yoshli odam",
   "wages": "ish haqi",
   "children's": "bolalar",
   "income": "daromad",
   "becomes": "bo‘lib qolmoq",
   "necessary": "zarur",
   "lack": "yetishmaslik, kamlik",
   "schools": "maktab",
   "especially": "ayniqsa",
   "rural": "qishloqqa oid",
   "areas": "hudud, mintaqa",
   "value": "qiymat",
   "some": "ba’zi; biroz",
   "place": "joy",
   "education": "ta’lim",
   "also": "ham, shuningdek",
   "play": "o‘ynamoq",
   "role": "rol; vazifa",
   "consequences": "oqibat",
   "are": "bo‘lmoq (…dir)",
   "long": "uzun; uzoq",
   "lasting": "oxirgi",
   "who": "kim",
   "instead": "o‘rniga",
   "going": "borayotgan",
   "remain": "qolmoq",
   "poor": "kambag‘al",
   "they": "ular",
   "get": "olmoq; bo‘lib qolmoq",
   "better": "yaxshiroq",
   "jobs": "ish",
   "this": "bu",
   "way": "yo‘l; usul",
   "passes": "(imtihondan) o‘tmoq",
   "generation": "avlod",
   "next": "keyingi",
   "uzbekistan": "O‘zbekiston",
   "offers": "taklif qilmoq",
   "an": "bitta, bir (artikl)",
   "important": "muhim",
   "example": "misol",
   "change": "o‘zgarmoq; o‘zgarish",
   "many": "ko‘p",
   "years": "yil",
   "organisations": "tashkilot",
   "criticised": "tanqid qilmoq",
   "country's": "mamlakat",
   "industry": "sanoat, soha",
   "using": "ishlatmoq",
   "forced": "majburlamoq",
   "including": "o‘z ichiga olmoq",
   "during": "davomida",
   "annual": "yillik",
   "harvest": "hosil yig‘moq; hosil",
   "under": "ostida",
   "pressure": "bosim, stress",
   "through": "orqali",
   "reforms": "islohot",
   "government": "hukumat",
   "ended": "oxir",
   "systematic": "tizimli",
   "use": "ishlatmoq",
   "later": "keyinroq",
   "adult": "katta yoshli odam",
   "working": "ishlamoq; ish",
   "closely": "yopmoq",
   "which": "qaysi",
   "monitored": "kuzatib bormoq",
   "harvests": "hosil yig‘moq; hosil",
   "ilo": "XMT (Xalqaro mehnat tashkiloti)",
   "reported": "xabar bermoq",
   "uzbek": "o‘zbek",
   "was": "edi",
   "free": "bepul; bo‘sh",
   "systemic": "tizimli",
   "campaign": "kampaniya",
   "brands": "brend, marka",
   "its": "uning",
   "running": "yugurmoq",
   "call": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "boycott": "boykot",
   "opened": "ochmoq; ochiq",
   "new": "yangi",
   "export": "eksport",
   "opportunities": "imkoniyat",
   "textile": "to‘qimachilik mahsuloti",
   "producers": "ishlab chiqaruvchi",
   "experts": "mutaxassis",
   "say": "aytmoq",
   "ending": "yakun",
   "requires": "talab qilmoq, zarur bo‘lmoq",
   "action": "harakat",
   "several": "bir nechta",
   "fronts": "yo‘nalish (front)",
   "good": "yaxshi",
   "quality": "sifat",
   "must": "…ishi shart",
   "available": "mavjud; foydalanish mumkin",
   "every": "har bir",
   "countries": "mamlakat",
   "small": "kichik",
   "amount": "miqdor",
   "money": "pul",
   "if": "agar",
   "attend": "qatnashmoq (darsga)",
   "regularly": "muntazam; odatiy",
   "need": "kerak bo‘lmoq",
   "decent": "munosib",
   "so": "shuning uchun; shunday",
   "do": "qilmoq",
   "depend": "bog‘liq bo‘lmoq",
   "laws": "qonun",
   "against": "qarshi",
   "enforced": "ijro etilishini ta’minlamoq",
   "inspections": "tekshiruv",
   "companies": "kompaniya",
   "have": "ega bo‘lmoq",
   "responsibility": "mas’uliyat",
   "check": "tekshirmoq",
   "supply": "ta’minlamoq / ta’minot",
   "chains": "zanjir",
   "clothes": "kiyim-kechak",
   "chocolate": "shokolad",
   "phones": "telefon",
   "we": "biz",
   "buy": "sotib olmoq",
   "produced": "ishlab chiqarmoq",
   "consumers": "iste’molchi",
   "choosing": "tanlamoq",
   "products": "mahsulotlar",
   "take": "olmoq",
   "these": "bular",
   "responsibilities": "mas’uliyat",
   "seriously": "jiddiy",
   "has": "ega bo‘lmoq",
   "right": "to‘g‘ri; o‘ng",
   "learn": "o‘rganmoq"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "About one in ten children were in child labour at the start of the 2020s.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "All work done by children counts as child labour.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Most child labourers work in agriculture.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "In 2022, the ILO reported that Uzbek cotton was free of systemic child and forced labour.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Uzbek cotton exports doubled after 2022.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "How does child labour pass poverty to the next generation?",
    "options": [
     "Children earn too much money.",
     "Children who work instead of studying often remain poor as adults.",
     "Parents stop working."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What do some countries pay families for?",
    "options": [
     "for working children",
     "if their children attend school regularly",
     "for cotton"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Around half of child labourers were doing ___ work.",
    "answer": "hazardous"
   },
   {
    "type": "gap",
    "q": "The ILO ___ the harvests in Uzbekistan.",
    "answer": "monitored"
   },
   {
    "type": "gap",
    "q": "Companies have a responsibility to check their supply ___ .",
    "answer": "chains"
   }
  ],
  "length": 465
 },
 {
  "n": 24,
  "week": 8,
  "topic": "Crime",
  "title": "Restorative justice",
  "gapWords": 2,
  "text": [
   "In a traditional criminal justice system, a crime is seen mainly as an offence against the state. The police investigate, a court decides whether the accused person is guilty, and if so, a punishment is given, such as a fine or a prison sentence. The victim usually plays a small role: they may give evidence as a witness, but they rarely have a chance to say how the crime affected them, ask questions or take part in deciding what should happen next.",
   "Restorative justice takes a different approach. It sees crime primarily as harm done to people and relationships, and asks: who has been hurt, what do they need, and whose responsibility is it to repair the harm? In practice, it often involves a carefully prepared meeting, led by a trained facilitator, between the offender, the victim and sometimes family members or members of the community. The victim can explain the impact of the crime and ask questions — \"Why did you choose my house?\" \"Were you watching us?\" — that a court case would never answer. The offender must listen, accept responsibility and, ideally, agree on ways to make amends, such as apologising, repairing damage, paying compensation or doing community work.",
   "Participation is voluntary for both sides, and the process is not suitable for every case. Facilitators must make sure that victims are not put under pressure or hurt again, and in cases of serious violence, especially domestic abuse, many experts are cautious.",
   "Supporters point to promising results. Many victims who take part report that they feel less fear and anger and more satisfied with the justice process than victims whose cases go only through the courts. Meeting the offender can help them understand that the crime was not personal and regain a sense of safety. For offenders, facing the real person they harmed can be much harder than standing in front of a judge, and it may help them to change. Several studies, including a large review of trials in the United Kingdom, Australia and the United States, have found that restorative justice can reduce reoffending, particularly for violent crimes, and that it can be cost-effective.",
   "Critics raise concerns. Some argue that it can be too soft and does not give a strong enough punishment. Others worry that offenders may pretend to be sorry to receive a lighter sentence, or that victims could feel pressure to forgive. There are also questions about consistency: two people who commit similar crimes might receive very different outcomes.",
   "In many countries, restorative justice is now used alongside the traditional system, not instead of it — in schools for bullying, in youth justice and sometimes as part of a sentence. Its central idea is simple but powerful: justice is not only about punishing what someone did wrong, but also about repairing the harm."
  ],
  "words": [
   {
    "en": "restorative justice",
    "uz": "tiklovchi odil sudlov"
   },
   {
    "en": "criminal justice system",
    "uz": "jinoiy odil sudlov tizimi"
   },
   {
    "en": "offence",
    "uz": "huquqbuzarlik"
   },
   {
    "en": "accused",
    "uz": "ayblanuvchi"
   },
   {
    "en": "sentence",
    "uz": "hukm, jazo muddati"
   },
   {
    "en": "witness",
    "uz": "guvoh"
   },
   {
    "en": "primarily",
    "uz": "asosan"
   },
   {
    "en": "relationship",
    "uz": "munosabat"
   },
   {
    "en": "facilitator",
    "uz": "moderator, vositachi"
   },
   {
    "en": "impact",
    "uz": "ta’sir"
   },
   {
    "en": "make amends",
    "uz": "aybini yuvmoq"
   },
   {
    "en": "apologise",
    "uz": "kechirim so‘ramoq"
   },
   {
    "en": "compensation",
    "uz": "tovon puli"
   },
   {
    "en": "voluntary",
    "uz": "ixtiyoriy"
   },
   {
    "en": "domestic abuse",
    "uz": "oilaviy zo‘ravonlik"
   },
   {
    "en": "cautious",
    "uz": "ehtiyotkor"
   },
   {
    "en": "promising",
    "uz": "umidli"
   },
   {
    "en": "satisfied",
    "uz": "qoniqqan"
   },
   {
    "en": "regain",
    "uz": "qayta tiklamoq"
   },
   {
    "en": "judge",
    "uz": "sudya"
   },
   {
    "en": "trial",
    "uz": "sinov"
   },
   {
    "en": "cost-effective",
    "uz": "tejamkor"
   },
   {
    "en": "forgive",
    "uz": "kechirmoq"
   },
   {
    "en": "consistency",
    "uz": "izchillik"
   },
   {
    "en": "outcome",
    "uz": "natija"
   },
   {
    "en": "alongside",
    "uz": "yonida, bilan birga"
   }
  ],
  "marks": [
   {
    "f": "criminal justice system",
    "uz": "jinoiy odil sudlov tizimi",
    "en": "criminal justice system"
   },
   {
    "f": "restorative justice",
    "uz": "tiklovchi odil sudlov",
    "en": "restorative justice"
   },
   {
    "f": "domestic abuse",
    "uz": "oilaviy zo‘ravonlik",
    "en": "domestic abuse"
   },
   {
    "f": "cost-effective",
    "uz": "tejamkor",
    "en": "cost-effective"
   },
   {
    "f": "relationships",
    "uz": "munosabat",
    "en": "relationship"
   },
   {
    "f": "facilitators",
    "uz": "moderator, vositachi",
    "en": "facilitator"
   },
   {
    "f": "compensation",
    "uz": "tovon puli",
    "en": "compensation"
   },
   {
    "f": "facilitator",
    "uz": "moderator, vositachi",
    "en": "facilitator"
   },
   {
    "f": "make amends",
    "uz": "aybini yuvmoq",
    "en": "make amends"
   },
   {
    "f": "apologising",
    "uz": "kechirim so‘ramoq",
    "en": "apologise"
   },
   {
    "f": "consistency",
    "uz": "izchillik",
    "en": "consistency"
   },
   {
    "f": "primarily",
    "uz": "asosan",
    "en": "primarily"
   },
   {
    "f": "voluntary",
    "uz": "ixtiyoriy",
    "en": "voluntary"
   },
   {
    "f": "promising",
    "uz": "umidli",
    "en": "promising"
   },
   {
    "f": "satisfied",
    "uz": "qoniqqan",
    "en": "satisfied"
   },
   {
    "f": "alongside",
    "uz": "yonida, bilan birga",
    "en": "alongside"
   },
   {
    "f": "sentence",
    "uz": "hukm, jazo muddati",
    "en": "sentence"
   },
   {
    "f": "cautious",
    "uz": "ehtiyotkor",
    "en": "cautious"
   },
   {
    "f": "outcomes",
    "uz": "natija",
    "en": "outcome"
   },
   {
    "f": "offence",
    "uz": "huquqbuzarlik",
    "en": "offence"
   },
   {
    "f": "accused",
    "uz": "ayblanuvchi",
    "en": "accused"
   },
   {
    "f": "witness",
    "uz": "guvoh",
    "en": "witness"
   },
   {
    "f": "forgive",
    "uz": "kechirmoq",
    "en": "forgive"
   },
   {
    "f": "impact",
    "uz": "ta’sir",
    "en": "impact"
   },
   {
    "f": "regain",
    "uz": "qayta tiklamoq",
    "en": "regain"
   },
   {
    "f": "trials",
    "uz": "sinov",
    "en": "trial"
   },
   {
    "f": "judge",
    "uz": "sudya",
    "en": "judge"
   }
  ],
  "ideas": [
   {
    "label": "Traditional justice",
    "text": "crime as an offence against the state; victims play a small role."
   },
   {
    "label": "Restorative justice",
    "text": "meetings between victim and offender; explaining the impact; making amends."
   },
   {
    "label": "Benefits",
    "text": "victims feel less fear and anger; offenders face the real harm; reduced reoffending; cost-effective."
   },
   {
    "label": "Concerns",
    "text": "too soft, false apologies, pressure on victims, inconsistent outcomes; used alongside courts, not instead."
   }
  ],
  "gloss": {
   "in": "…da, ichida",
   "a": "bitta, bir (artikl)",
   "traditional": "an’anaviy",
   "criminal": "jinoyatchi / jinoiy",
   "justice": "adolat",
   "system": "tizim",
   "crime": "jinoyat",
   "is": "bo‘lmoq (…dir)",
   "seen": "ko‘rilgan",
   "mainly": "asosan",
   "as": "…dek; sifatida",
   "an": "bitta, bir (artikl)",
   "offence": "huquqbuzarlik",
   "against": "qarshi",
   "the": "(aniq artikl)",
   "state": "shtat; davlat",
   "police": "politsiya",
   "investigate": "tekshirmoq, tergov qilmoq",
   "court": "sud",
   "decides": "qaror qilmoq",
   "whether": "...mi yoki yo‘qmi",
   "accused": "ayblanuvchi",
   "person": "odam, shaxs",
   "guilty": "aybdor",
   "and": "va",
   "if": "agar",
   "so": "shuning uchun; shunday",
   "punishment": "jazolash",
   "given": "berilgan",
   "such": "shunday",
   "fine": "yaxshi, joyida",
   "or": "yoki",
   "prison": "qamoqxona",
   "sentence": "hukm, jazo muddati",
   "victim": "jabrlanuvchi",
   "usually": "odatda",
   "plays": "o‘ynamoq",
   "small": "kichik",
   "role": "rol; vazifa",
   "they": "ular",
   "may": "…ishi mumkin",
   "give": "bermoq",
   "evidence": "dalil",
   "witness": "guvoh",
   "but": "lekin",
   "rarely": "kamdan-kam",
   "have": "ega bo‘lmoq",
   "chance": "imkoniyat",
   "to": "…ga",
   "say": "aytmoq",
   "how": "qanday; qancha",
   "affected": "ta’sir qilgan; zarar ko‘rgan",
   "them": "ularni",
   "ask": "so‘ramoq",
   "questions": "savol",
   "take": "olmoq",
   "part": "qism",
   "deciding": "qaror qilmoq",
   "what": "nima",
   "should": "…ishi kerak",
   "happen": "sodir bo‘lmoq",
   "next": "keyingi",
   "restorative": "tiklovchi",
   "takes": "olmoq",
   "different": "turli; farqli",
   "approach": "yaqinlashmoq",
   "it": "u (narsa)",
   "sees": "ko‘rmoq",
   "primarily": "asosan",
   "harm": "zarar",
   "done": "qilingan",
   "people": "odamlar",
   "relationships": "munosabat",
   "asks": "so‘ramoq",
   "who": "kim",
   "has": "ega bo‘lmoq",
   "been": "bo‘lgan",
   "hurt": "og‘ritmoq / xafa bo‘lgan",
   "do": "qilmoq",
   "need": "kerak bo‘lmoq",
   "whose": "kimning",
   "responsibility": "mas’uliyat",
   "repair": "ta’mirlamoq",
   "practice": "amaliyot, mashq",
   "often": "tez-tez",
   "involves": "o‘z ichiga olmoq, jalb qilmoq",
   "carefully": "ehtiyotkorlik bilan",
   "prepared": "tayyorlamoq",
   "meeting": "yig‘ilish",
   "led": "olib keldi; boshqargan",
   "by": "tomonidan; yonida",
   "trained": "poyezd",
   "facilitator": "moderator, vositachi",
   "between": "orasida",
   "offender": "huquqbuzar",
   "sometimes": "ba’zan",
   "family": "oila",
   "members": "a’zo",
   "of": "…ning",
   "community": "jamoa, hamjamiyat",
   "can": "…a olmoq",
   "explain": "tushuntirmoq",
   "impact": "ta’sir",
   "why": "nega",
   "did": "qildi",
   "you": "sen, siz",
   "choose": "tanlamoq",
   "my": "mening",
   "house": "uy",
   "were": "edi",
   "watching": "tomosha qilmoq",
   "us": "bizni",
   "that": "u; bu; …ki",
   "case": "holat",
   "would": "…ardi",
   "never": "hech qachon",
   "answer": "javob bermoq; javob",
   "must": "…ishi shart",
   "listen": "tinglamoq",
   "accept": "qabul qilmoq",
   "ideally": "ideal, mukammal",
   "agree": "rozi bo‘lmoq",
   "on": "…da, ustida",
   "ways": "yo‘l; usul",
   "make": "qilmoq, yasamoq",
   "amends": "tuzatmoq",
   "apologising": "kechirim so‘ramoq",
   "repairing": "ta’mirlamoq",
   "damage": "zarar",
   "paying": "to‘lamoq",
   "compensation": "tovon puli",
   "doing": "qilayotgan",
   "work": "ishlamoq; ish",
   "participation": "ishtirok",
   "voluntary": "ixtiyoriy",
   "for": "uchun",
   "both": "ikkalasi",
   "sides": "tomon, jamoa",
   "process": "jarayon",
   "not": "emas",
   "suitable": "mos, munosib",
   "every": "har bir",
   "facilitators": "moderator, vositachi",
   "sure": "ishonchli, amin",
   "victims": "jabrlanganlar",
   "are": "bo‘lmoq (…dir)",
   "put": "qo‘ymoq",
   "under": "ostida",
   "pressure": "bosim, stress",
   "again": "yana",
   "cases": "holatlar",
   "serious": "jiddiy",
   "violence": "zo‘ravonlik",
   "especially": "ayniqsa",
   "domestic": "oilaviy",
   "abuse": "suiiste’mol qilmoq, zo‘ravonlik",
   "many": "ko‘p",
   "experts": "mutaxassis",
   "cautious": "ehtiyotkor",
   "supporters": "tarafdor",
   "point": "nuqta; point out — ta’kidlamoq",
   "promising": "umidli",
   "results": "natijalar",
   "report": "xabar bermoq",
   "feel": "his qilmoq",
   "less": "kamroq",
   "fear": "qo‘rquv; qo‘rqmoq",
   "anger": "g‘azab",
   "more": "ko‘proq",
   "satisfied": "qoniqqan",
   "with": "bilan",
   "than": "…dan (ko‘ra)",
   "go": "bormoq",
   "only": "faqat",
   "through": "orqali",
   "courts": "sud",
   "help": "yordam bermoq; yordam",
   "understand": "tushunmoq",
   "was": "edi",
   "personal": "shaxsiy",
   "regain": "qayta tiklamoq",
   "sense": "his qilish",
   "safety": "xavfsizlik",
   "offenders": "huquqbuzar",
   "facing": "yuz; duch kelmoq",
   "real": "haqiqiy",
   "harmed": "zarar",
   "be": "bo‘lmoq (…dir)",
   "much": "ko‘p",
   "harder": "qiyin; qattiq",
   "standing": "turmoq",
   "front": "old tomon",
   "judge": "sudya",
   "change": "o‘zgarmoq; o‘zgarish",
   "several": "bir nechta",
   "studies": "o‘qimoq; tadqiqot",
   "including": "o‘z ichiga olmoq",
   "large": "katta",
   "review": "taqriz, sharh",
   "trials": "sinov",
   "united": "birlashgan",
   "kingdom": "qirollik",
   "australia": "Avstraliya",
   "states": "shtat; davlat",
   "found": "topdi",
   "reduce": "kamaytirmoq",
   "reoffending": "qayta jinoyat qilmoq",
   "particularly": "ayniqsa",
   "violent": "zo‘ravon",
   "crimes": "jinoyat",
   "cost": "turmoq (narxda) / narx",
   "effective": "samarali",
   "critics": "tanqidchi",
   "raise": "ko‘tarmoq, oshirmoq",
   "concerns": "tashvish; tashvishga solmoq",
   "some": "ba’zi; biroz",
   "argue": "bahslashmoq",
   "too": "ham; juda (ortiqcha)",
   "soft": "yumshoq",
   "does": "qilmoq",
   "strong": "kuchli",
   "enough": "yetarli",
   "others": "boshqa",
   "worry": "xavotirlanmoq",
   "pretend": "o‘zini ... qilib ko‘rsatmoq",
   "sorry": "afsuslangan",
   "receive": "qabul qilmoq; olmoq",
   "lighter": "yorug‘; yengil",
   "could": "…a olardi",
   "forgive": "kechirmoq",
   "there": "u yerda; (there is/are) bor",
   "also": "ham, shuningdek",
   "about": "haqida; taxminan",
   "consistency": "izchillik",
   "two": "ikki",
   "commit": "(jinoyat) sodir etmoq",
   "similar": "o‘xshash",
   "might": "…ishi mumkin",
   "very": "juda",
   "outcomes": "natija",
   "countries": "mamlakat",
   "now": "hozir",
   "used": "ishlatmoq",
   "alongside": "yonida, bilan birga",
   "instead": "o‘rniga",
   "schools": "maktab",
   "bullying": "bezorilik, qo‘rqitish",
   "youth": "yoshlik, yoshlar",
   "its": "uning",
   "central": "markaziy",
   "idea": "g‘oya, fikr",
   "simple": "oddiy",
   "powerful": "kuchli",
   "punishing": "jazolamoq",
   "someone": "kimdir",
   "wrong": "noto‘g‘ri"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "In traditional justice, victims rarely take part in deciding what happens next.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Restorative justice meetings are led by a trained facilitator.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Victims must take part in restorative justice.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Restorative justice is used for most crimes in Australia.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Some studies found that restorative justice can reduce reoffending.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "Why are many experts cautious about cases of domestic abuse?",
    "options": [
     "They are too expensive.",
     "Victims could be put under pressure or hurt again.",
     "Courts do not allow it."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "How is restorative justice used in many countries today?",
    "options": [
     "instead of courts",
     "alongside the traditional system",
     "only for children"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "The offender may pay ___ or do community work.",
    "answer": "compensation"
   },
   {
    "type": "gap",
    "q": "Participation is ___ for both sides.",
    "answer": "voluntary"
   },
   {
    "type": "gap",
    "q": "Justice is also about ___ the harm.",
    "answer": "repairing"
   }
  ],
  "length": 468
 },
 {
  "n": 25,
  "week": 9,
  "topic": "Health",
  "title": "The hidden health risk of loneliness",
  "gapWords": 2,
  "text": [
   "We usually think of loneliness as a feeling, not a health problem. But in 2023, the Surgeon General of the United States, the country's top public health official, published a report describing an \"epidemic of loneliness and isolation\". In the same year, the World Health Organization launched a commission on social connection, calling loneliness a pressing global health threat.",
   "Loneliness and social isolation are not the same thing. Social isolation is objective: it means having few relationships or little contact with other people. Loneliness is subjective: it is the painful feeling that our relationships are not as close or as many as we want. A person can live alone and feel perfectly content, while another person can feel lonely in a crowded classroom or even in a marriage.",
   "Why should loneliness affect our health? Researchers believe that, for most of human history, being part of a group was essential for survival. Being alone meant being in danger, so the brain treats isolation as a threat. Lonely people often have higher levels of stress hormones, sleep less well and have weaker immune systems. Over time, this can contribute to heart disease, stroke, depression and dementia. One widely quoted analysis of many studies suggested that the effect of weak social connections on the risk of early death is comparable to that of smoking up to fifteen cigarettes a day.",
   "Loneliness is often associated with old age, and older people who have lost a partner or have limited mobility are certainly at risk. But surveys in many countries show that young adults also report high levels of loneliness. Moving to a new city for study or work, spending more time online than face to face, and the decline of community groups may all play a part.",
   "Some governments now treat loneliness as a public issue. In 2018, the United Kingdom appointed a minister for loneliness, and Japan created a similar position in 2021. Some doctors practise \"social prescribing\": instead of only giving medicine, they connect patients with local activities such as walking groups, choirs, gardening clubs or volunteering.",
   "There are also things individuals can do. Experts suggest small, regular actions: calling a friend instead of only sending a message, joining a club based on an interest, volunteering, or simply talking to neighbours. Helping others is particularly effective, because it gives a sense of purpose as well as contact. Technology can help too, for example by keeping families in touch across distances, but most researchers believe it works best as a bridge to real meetings, not a replacement for them.",
   "In traditional Uzbek mahallas, neighbours know each other, celebrate together and help in difficult times. Such communities may offer an important lesson for the modern world: strong social ties are not a luxury, but a basic part of good health."
  ],
  "words": [
   {
    "en": "loneliness",
    "uz": "yolg‘izlik"
   },
   {
    "en": "official",
    "uz": "mansabdor shaxs"
   },
   {
    "en": "epidemic",
    "uz": "epidemiya"
   },
   {
    "en": "isolation",
    "uz": "yakkalanish"
   },
   {
    "en": "launch",
    "uz": "boshlamoq, ishga tushirmoq"
   },
   {
    "en": "commission",
    "uz": "komissiya"
   },
   {
    "en": "pressing",
    "uz": "dolzarb"
   },
   {
    "en": "objective",
    "uz": "obyektiv"
   },
   {
    "en": "subjective",
    "uz": "subyektiv"
   },
   {
    "en": "content",
    "uz": "mamnun"
   },
   {
    "en": "marriage",
    "uz": "nikoh"
   },
   {
    "en": "essential",
    "uz": "juda zarur"
   },
   {
    "en": "survival",
    "uz": "omon qolish"
   },
   {
    "en": "immune system",
    "uz": "immunitet tizimi"
   },
   {
    "en": "stroke",
    "uz": "insult"
   },
   {
    "en": "dementia",
    "uz": "demensiya (xotira susayishi)"
   },
   {
    "en": "associated with",
    "uz": "…bilan bog‘liq"
   },
   {
    "en": "mobility",
    "uz": "harakatchanlik"
   },
   {
    "en": "decline",
    "uz": "pasayish"
   },
   {
    "en": "appoint",
    "uz": "tayinlamoq"
   },
   {
    "en": "minister",
    "uz": "vazir"
   },
   {
    "en": "social prescribing",
    "uz": "ijtimoiy \"retsept\" (faoliyatga yo‘llash)"
   },
   {
    "en": "choir",
    "uz": "xor"
   },
   {
    "en": "volunteering",
    "uz": "ko‘ngillilik"
   },
   {
    "en": "purpose",
    "uz": "maqsad"
   },
   {
    "en": "ties",
    "uz": "aloqalar, rishtalar"
   }
  ],
  "marks": [
   {
    "f": "social prescribing",
    "uz": "ijtimoiy \"retsept\" (faoliyatga yo‘llash)",
    "en": "social prescribing"
   },
   {
    "f": "associated with",
    "uz": "…bilan bog‘liq",
    "en": "associated with"
   },
   {
    "f": "immune systems",
    "uz": "immunitet tizimi",
    "en": "immune system"
   },
   {
    "f": "volunteering",
    "uz": "ko‘ngillilik",
    "en": "volunteering"
   },
   {
    "f": "loneliness",
    "uz": "yolg‘izlik",
    "en": "loneliness"
   },
   {
    "f": "commission",
    "uz": "komissiya",
    "en": "commission"
   },
   {
    "f": "subjective",
    "uz": "subyektiv",
    "en": "subjective"
   },
   {
    "f": "isolation",
    "uz": "yakkalanish",
    "en": "isolation"
   },
   {
    "f": "objective",
    "uz": "obyektiv",
    "en": "objective"
   },
   {
    "f": "essential",
    "uz": "juda zarur",
    "en": "essential"
   },
   {
    "f": "appointed",
    "uz": "tayinlamoq",
    "en": "appoint"
   },
   {
    "f": "official",
    "uz": "mansabdor shaxs",
    "en": "official"
   },
   {
    "f": "epidemic",
    "uz": "epidemiya",
    "en": "epidemic"
   },
   {
    "f": "launched",
    "uz": "boshlamoq, ishga tushirmoq",
    "en": "launch"
   },
   {
    "f": "pressing",
    "uz": "dolzarb",
    "en": "pressing"
   },
   {
    "f": "marriage",
    "uz": "nikoh",
    "en": "marriage"
   },
   {
    "f": "survival",
    "uz": "omon qolish",
    "en": "survival"
   },
   {
    "f": "dementia",
    "uz": "demensiya (xotira susayishi)",
    "en": "dementia"
   },
   {
    "f": "mobility",
    "uz": "harakatchanlik",
    "en": "mobility"
   },
   {
    "f": "minister",
    "uz": "vazir",
    "en": "minister"
   },
   {
    "f": "content",
    "uz": "mamnun",
    "en": "content"
   },
   {
    "f": "decline",
    "uz": "pasayish",
    "en": "decline"
   },
   {
    "f": "purpose",
    "uz": "maqsad",
    "en": "purpose"
   },
   {
    "f": "stroke",
    "uz": "insult",
    "en": "stroke"
   },
   {
    "f": "choirs",
    "uz": "xor",
    "en": "choir"
   },
   {
    "f": "ties",
    "uz": "aloqalar, rishtalar",
    "en": "ties"
   }
  ],
  "ideas": [
   {
    "label": "Problem",
    "text": "loneliness is called an \"epidemic\"; weak social connections affect health as much as heavy smoking."
   },
   {
    "label": "Effects",
    "text": "stress hormones, poor sleep, weak immune system, heart disease, depression, dementia."
   },
   {
    "label": "Who",
    "text": "old people and, increasingly, young adults (moving cities, time online, fewer community groups)."
   },
   {
    "label": "Solutions",
    "text": "ministers for loneliness (UK, Japan), social prescribing, clubs, volunteering; mahalla communities as a model."
   }
  ],
  "gloss": {
   "we": "biz",
   "usually": "odatda",
   "think": "o‘ylamoq",
   "of": "…ning",
   "loneliness": "yolg‘izlik",
   "as": "…dek; sifatida",
   "a": "bitta, bir (artikl)",
   "feeling": "tuyg‘u, his",
   "not": "emas",
   "health": "sog‘liq",
   "problem": "muammo",
   "but": "lekin",
   "in": "…da, ichida",
   "the": "(aniq artikl)",
   "surgeon": "jarroh",
   "general": "umumiy",
   "united": "birlashgan",
   "states": "shtat; davlat",
   "country's": "mamlakat",
   "top": "ustki qism, tepa",
   "public": "jamoatchilik; ommaviy",
   "official": "mansabdor shaxs",
   "published": "nashr etmoq",
   "report": "xabar bermoq",
   "describing": "tasvirlamoq",
   "an": "bitta, bir (artikl)",
   "epidemic": "epidemiya",
   "and": "va",
   "isolation": "yakkalanish",
   "same": "bir xil",
   "year": "yil",
   "world": "dunyo",
   "organization": "tashkilot",
   "launched": "boshlamoq, ishga tushirmoq",
   "commission": "komissiya",
   "on": "…da, ustida",
   "social": "ijtimoiy",
   "connection": "aloqa, bog‘lanish",
   "calling": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "pressing": "dolzarb",
   "global": "global, dunyo miqyosidagi",
   "threat": "tahdid",
   "are": "bo‘lmoq (…dir)",
   "thing": "narsa",
   "is": "bo‘lmoq (…dir)",
   "objective": "obyektiv",
   "it": "u (narsa)",
   "means": "anglatmoq",
   "having": "ega bo‘lmoq",
   "few": "oz",
   "relationships": "munosabat, aloqa",
   "or": "yoki",
   "little": "kichik; oz",
   "contact": "bog‘lanmoq / aloqa",
   "with": "bilan",
   "other": "boshqa",
   "people": "odamlar",
   "subjective": "subyektiv",
   "painful": "og‘riqli",
   "that": "u; bu; …ki",
   "our": "bizning",
   "close": "yopmoq",
   "many": "ko‘p",
   "want": "xohlamoq",
   "person": "odam, shaxs",
   "can": "…a olmoq",
   "live": "yashamoq",
   "alone": "yolg‘iz",
   "feel": "his qilmoq",
   "perfectly": "mukammal",
   "content": "mamnun",
   "while": "…ayotganda",
   "another": "boshqa bir",
   "lonely": "yolg‘iz, tanho",
   "crowded": "gavjum, odam ko‘p",
   "classroom": "sinf xonasi",
   "even": "hatto",
   "marriage": "nikoh",
   "why": "nega",
   "should": "…ishi kerak",
   "affect": "ta’sir qilmoq",
   "researchers": "tadqiqotchi",
   "believe": "ishonmoq",
   "for": "uchun",
   "most": "eng ko‘p; ko‘pchilik",
   "human": "inson",
   "history": "tarix",
   "being": "bo‘layotgan",
   "part": "qism",
   "group": "guruh",
   "was": "edi",
   "essential": "juda zarur",
   "survival": "omon qolish",
   "meant": "anglatdi",
   "danger": "xavf",
   "so": "shuning uchun; shunday",
   "brain": "miya",
   "treats": "davolamoq",
   "often": "tez-tez",
   "have": "ega bo‘lmoq",
   "higher": "baland",
   "levels": "daraja",
   "stress": "stress, zo‘riqish",
   "hormones": "gormonlar",
   "sleep": "uxlamoq; uyqu",
   "less": "kamroq",
   "well": "yaxshi",
   "weaker": "kuchsiz",
   "immune": "immun; ta’sirlanmaydigan",
   "systems": "tizim",
   "over": "ustida; …dan ortiq",
   "time": "vaqt; marta",
   "this": "bu",
   "contribute": "hissa qo‘shmoq",
   "to": "…ga",
   "heart": "yurak",
   "disease": "kasallik (tibbiy)",
   "stroke": "insult",
   "depression": "depressiya",
   "dementia": "demensiya (xotira susayishi)",
   "one": "bir",
   "widely": "engli; keng",
   "quoted": "iqtibos keltirilgan",
   "analysis": "tahlil",
   "studies": "o‘qimoq; tadqiqot",
   "suggested": "taklif qilmoq",
   "effect": "ta’sir, natija",
   "weak": "kuchsiz",
   "connections": "aloqa, bog‘lanish",
   "risk": "xavf ostiga qo‘ymoq / xavf, tavakkal",
   "early": "erta",
   "death": "o‘lim",
   "comparable": "o‘xshash, qiyoslasa bo‘ladigan",
   "smoking": "chekish",
   "up": "yuqoriga",
   "fifteen": "o‘n besh",
   "cigarettes": "sigaretalar",
   "day": "kun",
   "associated": "bog‘lamoq",
   "old": "eski; qari",
   "age": "yosh",
   "older": "eski; qari",
   "who": "kim",
   "lost": "yo‘qotdi; adashgan",
   "partner": "sherik",
   "limited": "cheklamoq / chegara",
   "mobility": "harakatchanlik",
   "certainly": "albatta",
   "at": "…da",
   "surveys": "so‘rovnoma / tadqiqot",
   "countries": "mamlakat",
   "show": "ko‘rsatmoq",
   "young": "yosh",
   "adults": "katta yoshli odam",
   "also": "ham, shuningdek",
   "high": "baland",
   "moving": "harakatlanmoq; ko‘chmoq",
   "new": "yangi",
   "city": "shahar",
   "study": "o‘qimoq; tadqiqot",
   "work": "ishlamoq; ish",
   "spending": "sarflamoq",
   "more": "ko‘proq",
   "online": "onlayn, internetda",
   "than": "…dan (ko‘ra)",
   "face": "yuz; duch kelmoq",
   "decline": "pasayish",
   "community": "jamoa, hamjamiyat",
   "groups": "guruh",
   "may": "…ishi mumkin",
   "all": "hamma, barcha",
   "play": "o‘ynamoq",
   "some": "ba’zi; biroz",
   "governments": "hukumat",
   "now": "hozir",
   "treat": "davolamoq",
   "issue": "masala; muammo",
   "kingdom": "qirollik",
   "appointed": "tayinlamoq",
   "minister": "vazir",
   "japan": "Yaponiya",
   "created": "yaratmoq",
   "similar": "o‘xshash",
   "position": "lavozim; holat",
   "doctors": "shifokor",
   "practise": "mashq qilmoq",
   "prescribing": "(dori) buyurmoq",
   "instead": "o‘rniga",
   "only": "faqat",
   "giving": "bermoq",
   "medicine": "dori, tibbiyot",
   "they": "ular",
   "connect": "ulamoq",
   "patients": "bemorlar",
   "local": "mahalliy",
   "activities": "faoliyat, mashg‘ulot",
   "such": "shunday",
   "walking": "piyoda yurish",
   "choirs": "xor",
   "gardening": "bog‘",
   "clubs": "klub, jamiyat",
   "volunteering": "ko‘ngillilik",
   "there": "u yerda; (there is/are) bor",
   "things": "narsa",
   "individuals": "alohida shaxs",
   "do": "qilmoq",
   "experts": "mutaxassis",
   "suggest": "taklif qilmoq",
   "small": "kichik",
   "regular": "muntazam; odatiy",
   "actions": "harakat",
   "friend": "do‘st",
   "sending": "yubormoq",
   "message": "xabar",
   "joining": "qo‘shilish, a’zo bo‘lish",
   "club": "klub, jamiyat",
   "based": "asos; asoslamoq",
   "interest": "qiziqtirmoq / qiziqish",
   "simply": "oddiygina",
   "talking": "gaplashmoq",
   "neighbours": "qo‘shni",
   "helping": "yordam bermoq; yordam",
   "others": "boshqa",
   "particularly": "ayniqsa",
   "effective": "samarali",
   "because": "chunki",
   "gives": "bermoq",
   "sense": "his qilish",
   "purpose": "maqsad",
   "technology": "texnologiya",
   "help": "yordam bermoq; yordam",
   "too": "ham; juda (ortiqcha)",
   "example": "misol",
   "by": "tomonidan; yonida",
   "keeping": "saqlamoq",
   "families": "oila",
   "touch": "tegmoq",
   "across": "bo‘ylab",
   "distances": "masofa",
   "works": "ishlamoq; ish",
   "best": "eng yaxshi",
   "bridge": "ko‘prik",
   "real": "haqiqiy",
   "meetings": "yig‘ilish",
   "replacement": "almashtirish",
   "them": "ularni",
   "traditional": "an’anaviy",
   "uzbek": "o‘zbek",
   "mahallas": "mahallalar",
   "know": "bilmoq",
   "each": "har bir",
   "celebrate": "nishonlamoq",
   "together": "birga",
   "difficult": "qiyin",
   "times": "Tim (ism)",
   "communities": "jamoa, hamjamiyat",
   "offer": "taklif qilmoq",
   "important": "muhim",
   "lesson": "dars",
   "modern": "zamonaviy",
   "strong": "kuchli",
   "ties": "aloqalar, rishtalar",
   "luxury": "hashamat",
   "basic": "asosiy",
   "good": "yaxshi"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Social isolation and loneliness mean exactly the same thing.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "A person can feel lonely even in a crowded classroom.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Lonely people often have weaker immune systems.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Young adults are lonelier than old people in every country.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "The United Kingdom appointed a minister for loneliness in 2018.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "Why, according to researchers, does the brain treat isolation as a threat?",
    "options": [
     "Because lonely people sleep too much.",
     "Because being part of a group was essential for survival.",
     "Because of modern technology."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What do most researchers say about technology and loneliness?",
    "options": [
     "It causes all loneliness.",
     "It works best as a bridge to real meetings.",
     "It is a good replacement for friends."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Some doctors practise social ___ .",
    "answer": "prescribing"
   },
   {
    "type": "gap",
    "q": "Helping others gives a sense of ___ as well as contact.",
    "answer": "purpose"
   },
   {
    "type": "gap",
    "q": "Strong social ___ are a basic part of good health.",
    "answer": "ties"
   }
  ],
  "length": 463
 },
 {
  "n": 26,
  "week": 9,
  "topic": "Education",
  "title": "Taking a gap year",
  "gapWords": 2,
  "text": [
   "In many countries, students go straight from school to university. But in the United Kingdom, Australia, Scandinavia and some other places, a significant number of young people take a \"gap year\": a break of several months or a year between school and higher education, or sometimes between university and a first job.",
   "People spend their gap year in different ways. Some work to save money for their studies. Others travel, volunteer for environmental or community projects, learn a language, or do an internship to find out whether they really like a particular career. Some simply need time to recover after the stress of final exams and think about what they want from life.",
   "Supporters argue that a well-planned gap year has many benefits. Young people who live away from home, manage their own money and deal with unfamiliar situations often become more independent and confident. Working or volunteering gives them practical skills, such as communication, teamwork and problem-solving, that employers value. Travelling can broaden their understanding of other cultures. Perhaps most importantly, a gap year can help students choose the right course. Many students start a university degree, realise that it is not right for them and drop out, wasting time and money. Some research, for example studies in Australia, has found that students who took a gap year arrived at university with higher motivation and achieved slightly better results than similar students who did not.",
   "However, critics point out several risks. A gap year without a plan can easily become a year of doing nothing, and some students lose the habit of studying and find it hard to return to education. Students may forget knowledge they need, especially in subjects like mathematics. Organised gap year programmes abroad can be very expensive, which means that the most impressive experiences are often available only to students from wealthy families. There have also been concerns about \"voluntourism\": short, expensive volunteering trips in poorer countries that may benefit the volunteers more than the local communities, especially when untrained young people do work, such as teaching or building, that local professionals could do better.",
   "There are ways to reduce these risks. Many universities allow students to accept a place and then defer it for a year, so they know exactly where they will study afterwards. Experts suggest setting clear goals for the year, combining work and travel, and choosing volunteer projects run by responsible local organisations. A gap year does not have to involve travelling to the other side of the world: a year of working, taking an online course or helping in a local community can be just as valuable.",
   "Whether a gap year is a good idea depends on the student. For some, it is a waste of time. For others, it is the year in which they finally discover what they want to do."
  ],
  "words": [
   {
    "en": "gap year",
    "uz": "gap year (o‘qishdan oldingi tanaffus yili)"
   },
   {
    "en": "straight",
    "uz": "to‘g‘ridan-to‘g‘ri"
   },
   {
    "en": "break",
    "uz": "tanaffus"
   },
   {
    "en": "internship",
    "uz": "amaliyot (stajirovka)"
   },
   {
    "en": "career",
    "uz": "kasb, karyera"
   },
   {
    "en": "recover",
    "uz": "o‘ziga kelmoq"
   },
   {
    "en": "unfamiliar",
    "uz": "notanish"
   },
   {
    "en": "independent",
    "uz": "mustaqil"
   },
   {
    "en": "confident",
    "uz": "o‘ziga ishongan"
   },
   {
    "en": "teamwork",
    "uz": "jamoaviy ish"
   },
   {
    "en": "problem-solving",
    "uz": "muammolarni hal qilish"
   },
   {
    "en": "employer",
    "uz": "ish beruvchi"
   },
   {
    "en": "broaden",
    "uz": "kengaytirmoq"
   },
   {
    "en": "realise",
    "uz": "anglamoq"
   },
   {
    "en": "drop out",
    "uz": "o‘qishni tashlab ketmoq"
   },
   {
    "en": "impressive",
    "uz": "ta’sirli"
   },
   {
    "en": "voluntourism",
    "uz": "volontyorlik turizmi"
   },
   {
    "en": "untrained",
    "uz": "tayyorgarliksiz"
   },
   {
    "en": "defer",
    "uz": "kechiktirmoq"
   },
   {
    "en": "afterwards",
    "uz": "keyin"
   },
   {
    "en": "goal",
    "uz": "maqsad"
   }
  ],
  "marks": [
   {
    "f": "problem-solving",
    "uz": "muammolarni hal qilish",
    "en": "problem-solving"
   },
   {
    "f": "voluntourism",
    "uz": "volontyorlik turizmi",
    "en": "voluntourism"
   },
   {
    "f": "independent",
    "uz": "mustaqil",
    "en": "independent"
   },
   {
    "f": "internship",
    "uz": "amaliyot (stajirovka)",
    "en": "internship"
   },
   {
    "f": "unfamiliar",
    "uz": "notanish",
    "en": "unfamiliar"
   },
   {
    "f": "impressive",
    "uz": "ta’sirli",
    "en": "impressive"
   },
   {
    "f": "afterwards",
    "uz": "keyin",
    "en": "afterwards"
   },
   {
    "f": "confident",
    "uz": "o‘ziga ishongan",
    "en": "confident"
   },
   {
    "f": "employers",
    "uz": "ish beruvchi",
    "en": "employer"
   },
   {
    "f": "untrained",
    "uz": "tayyorgarliksiz",
    "en": "untrained"
   },
   {
    "f": "gap year",
    "uz": "gap year (o‘qishdan oldingi tanaffus yili)",
    "en": "gap year"
   },
   {
    "f": "straight",
    "uz": "to‘g‘ridan-to‘g‘ri",
    "en": "straight"
   },
   {
    "f": "teamwork",
    "uz": "jamoaviy ish",
    "en": "teamwork"
   },
   {
    "f": "drop out",
    "uz": "o‘qishni tashlab ketmoq",
    "en": "drop out"
   },
   {
    "f": "recover",
    "uz": "o‘ziga kelmoq",
    "en": "recover"
   },
   {
    "f": "broaden",
    "uz": "kengaytirmoq",
    "en": "broaden"
   },
   {
    "f": "realise",
    "uz": "anglamoq",
    "en": "realise"
   },
   {
    "f": "career",
    "uz": "kasb, karyera",
    "en": "career"
   },
   {
    "f": "break",
    "uz": "tanaffus",
    "en": "break"
   },
   {
    "f": "defer",
    "uz": "kechiktirmoq",
    "en": "defer"
   },
   {
    "f": "goals",
    "uz": "maqsad",
    "en": "goal"
   }
  ],
  "ideas": [
   {
    "label": "What",
    "text": "a break between school and university (or a first job): working, travelling, volunteering, internships."
   },
   {
    "label": "Benefits",
    "text": "independence and confidence, practical skills, wider understanding, choosing the right course, higher motivation."
   },
   {
    "label": "Risks",
    "text": "doing nothing, losing study habits, high cost for poor families, \"voluntourism\"."
   },
   {
    "label": "Advice",
    "text": "defer a university place, set clear goals, choose responsible projects; a local gap year can be just as valuable."
   }
  ],
  "gloss": {
   "in": "…da, ichida",
   "many": "ko‘p",
   "countries": "mamlakat",
   "students": "o‘quvchi, talaba",
   "go": "bormoq",
   "straight": "to‘g‘ridan-to‘g‘ri",
   "from": "…dan",
   "school": "maktab",
   "to": "…ga",
   "university": "universitet",
   "but": "lekin",
   "the": "(aniq artikl)",
   "united": "birlashgan",
   "kingdom": "qirollik",
   "australia": "Avstraliya",
   "scandinavia": "Skandinaviya",
   "and": "va",
   "some": "ba’zi; biroz",
   "other": "boshqa",
   "places": "joy",
   "a": "bitta, bir (artikl)",
   "significant": "muhim, sezilarli",
   "number": "raqam; son",
   "of": "…ning",
   "young": "yosh",
   "people": "odamlar",
   "take": "olmoq",
   "gap": "farq, tafovut",
   "year": "yil",
   "break": "tanaffus",
   "several": "bir nechta",
   "months": "oy",
   "or": "yoki",
   "between": "orasida",
   "higher": "baland",
   "education": "ta’lim",
   "sometimes": "ba’zan",
   "first": "birinchi; avval",
   "job": "ish",
   "spend": "sarflamoq",
   "their": "ularning",
   "different": "turli; farqli",
   "ways": "yo‘l; usul",
   "work": "ishlamoq; ish",
   "save": "tejamoq; qutqarmoq",
   "money": "pul",
   "for": "uchun",
   "studies": "o‘qimoq; tadqiqot",
   "others": "boshqa",
   "travel": "sayohat qilmoq",
   "volunteer": "ko‘ngilli",
   "environmental": "ekologik, atrof-muhit",
   "community": "jamoa, hamjamiyat",
   "projects": "loyiha",
   "learn": "o‘rganmoq",
   "language": "til",
   "do": "qilmoq",
   "an": "bitta, bir (artikl)",
   "internship": "amaliyot (stajirovka)",
   "find": "topmoq",
   "out": "tashqariga",
   "whether": "...mi yoki yo‘qmi",
   "they": "ular",
   "really": "haqiqiy",
   "like": "kabi; yoqtirmoq",
   "particular": "alohida; o‘ziga xos; talabchan",
   "career": "kasb, karyera",
   "simply": "oddiygina",
   "need": "kerak bo‘lmoq",
   "time": "vaqt; marta",
   "recover": "o‘ziga kelmoq",
   "after": "keyin",
   "stress": "stress, zo‘riqish",
   "final": "yakuniy",
   "exams": "imtihon",
   "think": "o‘ylamoq",
   "about": "haqida; taxminan",
   "what": "nima",
   "want": "xohlamoq",
   "life": "hayot",
   "supporters": "tarafdor",
   "argue": "bahslashmoq",
   "that": "u; bu; …ki",
   "well": "yaxshi",
   "planned": "rejalashtirmoq",
   "has": "ega bo‘lmoq",
   "benefits": "foyda ko‘rmoq / foyda",
   "who": "kim",
   "live": "yashamoq",
   "away": "uzoqqa",
   "home": "uy",
   "manage": "boshqarmoq",
   "own": "o‘z",
   "deal": "bitim; muomala qilmoq",
   "with": "bilan",
   "unfamiliar": "notanish",
   "situations": "vaziyat, holat",
   "often": "tez-tez",
   "become": "bo‘lib qolmoq",
   "more": "ko‘proq",
   "independent": "mustaqil",
   "confident": "o‘ziga ishongan",
   "working": "ishlamoq; ish",
   "volunteering": "ko‘ngillilik",
   "gives": "bermoq",
   "them": "ularni",
   "practical": "amaliy, foydali",
   "skills": "mahorat, ko‘nikma",
   "such": "shunday",
   "as": "…dek; sifatida",
   "communication": "muloqot, aloqa",
   "teamwork": "jamoaviy ish",
   "problem": "muammo",
   "solving": "hal qilmoq",
   "employers": "ish beruvchi",
   "value": "qiymat",
   "travelling": "sayohat qilmoq",
   "can": "…a olmoq",
   "broaden": "kengaytirmoq",
   "understanding": "tushunmoq",
   "cultures": "madaniyat",
   "perhaps": "ehtimol",
   "most": "eng ko‘p; ko‘pchilik",
   "importantly": "muhim",
   "help": "yordam bermoq; yordam",
   "choose": "tanlamoq",
   "right": "to‘g‘ri; o‘ng",
   "course": "kurs (of course — albatta)",
   "start": "boshlamoq",
   "degree": "diplom, daraja",
   "realise": "anglamoq",
   "it": "u (narsa)",
   "is": "bo‘lmoq (…dir)",
   "not": "emas",
   "drop": "tushirmoq; tomchi",
   "wasting": "isrof qilmoq / chiqindi",
   "research": "tadqiqot",
   "example": "misol",
   "found": "topdi",
   "took": "oldi",
   "arrived": "yetib kelmoq",
   "at": "…da",
   "motivation": "motivatsiya; rag‘bat",
   "achieved": "erishmoq, amalga oshirmoq",
   "slightly": "ozgina",
   "better": "yaxshiroq",
   "results": "natijalar",
   "than": "…dan (ko‘ra)",
   "similar": "o‘xshash",
   "did": "qildi",
   "however": "biroq",
   "critics": "tanqidchi",
   "point": "nuqta; point out — ta’kidlamoq",
   "risks": "xavf ostiga qo‘ymoq / xavf, tavakkal",
   "without": "…siz",
   "plan": "rejalashtirmoq",
   "easily": "oson",
   "doing": "qilayotgan",
   "nothing": "hech narsa",
   "lose": "yo‘qotmoq",
   "habit": "odat",
   "studying": "o‘qimoq; tadqiqot",
   "hard": "qiyin; qattiq",
   "return": "qaytmoq",
   "may": "…ishi mumkin",
   "forget": "unutmoq",
   "knowledge": "bilim",
   "especially": "ayniqsa",
   "subjects": "fan, mavzu",
   "mathematics": "matematika",
   "organised": "tashkil qilmoq",
   "programmes": "dasturlamoq / dastur",
   "abroad": "chet elda / chet elga",
   "be": "bo‘lmoq (…dir)",
   "very": "juda",
   "expensive": "qimmat",
   "which": "qaysi",
   "means": "anglatmoq",
   "impressive": "ta’sirli",
   "experiences": "boshdan kechirmoq / tajriba",
   "are": "bo‘lmoq (…dir)",
   "available": "mavjud; foydalanish mumkin",
   "only": "faqat",
   "wealthy": "badavlat, boy",
   "families": "oila",
   "there": "u yerda; (there is/are) bor",
   "have": "ega bo‘lmoq",
   "also": "ham, shuningdek",
   "been": "bo‘lgan",
   "concerns": "tashvish; tashvishga solmoq",
   "voluntourism": "volontyorlik turizmi",
   "short": "qisqa",
   "trips": "sayohat, ekskursiya",
   "poorer": "kambag‘al",
   "benefit": "foyda ko‘rmoq / foyda",
   "volunteers": "ko‘ngilli",
   "local": "mahalliy",
   "communities": "jamoa, hamjamiyat",
   "when": "qachon; …ganda",
   "untrained": "tayyorgarliksiz",
   "teaching": "o‘rgatmoq",
   "building": "bino",
   "professionals": "professional, kasbiy",
   "could": "…a olardi",
   "reduce": "kamaytirmoq",
   "these": "bular",
   "universities": "universitet",
   "allow": "ruxsat bermoq",
   "accept": "qabul qilmoq",
   "place": "joy",
   "then": "keyin; o‘shanda",
   "defer": "kechiktirmoq",
   "so": "shuning uchun; shunday",
   "know": "bilmoq",
   "exactly": "aniq",
   "where": "qayerda",
   "will": "…adi (kelasi zamon)",
   "study": "o‘qimoq; tadqiqot",
   "afterwards": "keyin",
   "experts": "mutaxassis",
   "suggest": "taklif qilmoq",
   "setting": "qo‘ymoq; to‘plam",
   "clear": "aniq, tushunarli",
   "goals": "maqsad",
   "combining": "birlashtirmoq",
   "choosing": "tanlamoq",
   "run": "yugurmoq",
   "by": "tomonidan; yonida",
   "responsible": "mas’ul",
   "organisations": "tashkilot",
   "does": "qilmoq",
   "involve": "o‘z ichiga olmoq, jalb qilmoq",
   "side": "tomon, jamoa",
   "world": "dunyo",
   "taking": "olmoq",
   "online": "onlayn, internetda",
   "helping": "yordam bermoq; yordam",
   "just": "shunchaki; hozirgina",
   "valuable": "qimmatli / foydali",
   "good": "yaxshi",
   "idea": "g‘oya, fikr",
   "depends": "bog‘liq bo‘lmoq",
   "on": "…da, ustida",
   "student": "o‘quvchi, talaba",
   "waste": "isrof qilmoq / chiqindi",
   "finally": "nihoyat; oxir-oqibat",
   "discover": "kashf qilmoq"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "A gap year can also be taken between university and a first job.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Students who drop out of university waste time and money.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Studies in Australia found that gap year students achieved much worse results.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Most British students take a gap year.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "A gap year must involve travelling abroad.",
    "answer": "F"
   },
   {
    "type": "mc",
    "q": "What is \"voluntourism\"?",
    "options": [
     "working in a hotel abroad",
     "short, expensive volunteering trips that may benefit volunteers more than local communities",
     "free travel for students"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why do many universities allow students to defer their place?",
    "options": [
     "to make more money",
     "so students know exactly where they will study afterwards",
     "to reduce the number of students"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Some students do an ___ to find out whether they like a career.",
    "answer": "internship"
   },
   {
    "type": "gap",
    "q": "Students may lose the habit of ___ .",
    "answer": "studying"
   },
   {
    "type": "gap",
    "q": "Experts suggest setting clear ___ for the year.",
    "answer": "goals"
   }
  ],
  "length": 475
 },
 {
  "n": 27,
  "week": 9,
  "topic": "Environment",
  "title": "What we eat and the planet",
  "gapWords": 2,
  "text": [
   "When people think about climate change, they usually think of cars, planes and power stations. Fewer people think about their dinner. Yet the food system is responsible for a large share of human-caused greenhouse gas emissions, and much of this comes from producing meat and dairy products.",
   "According to the Food and Agriculture Organization of the United Nations, livestock — mainly cattle, sheep, goats, pigs and chickens — are responsible for around fourteen and a half percent of human-caused greenhouse gas emissions. Cattle are the biggest contributors. When cows and sheep digest grass, they produce methane, a greenhouse gas that is far more powerful than carbon dioxide in the short term. Emissions also come from manure, from growing animal feed and from clearing forests to create pasture.",
   "Land use is another major issue. A large study published in 2018 by researchers at the University of Oxford, which analysed data from about forty thousand farms around the world, found that livestock uses most of the world's farmland but provides only around eighteen percent of the calories we eat. This is because animals use most of the energy in their food to live and move; only a small part becomes meat or milk. Growing plants for people to eat directly is generally a much more efficient use of land. The researchers concluded that avoiding meat and dairy products is one of the biggest ways an individual can reduce their environmental impact.",
   "Not all foods are equal. Beef and lamb have by far the highest emissions per kilogram of protein. Chicken, pork and eggs are much lower, and beans, lentils, peas and nuts are lower still. Even within one food, there are differences: beef from a farm that destroyed rainforest has a much larger footprint than beef from well-managed land.",
   "This does not mean that everyone must become vegetarian or vegan. Animals can be important in places where crops cannot grow, such as dry grasslands and mountains, and for millions of herders, meat and milk are an essential source of food and income. In Central Asia, livestock has been central to life and culture for thousands of years. Meat also provides important nutrients, such as iron and vitamin B12.",
   "What many experts recommend is a shift towards more plant-based diets, especially in rich countries where people eat large amounts of meat. Eating smaller portions of meat, having some meat-free days, choosing chicken or beans instead of beef and wasting less food can all make a difference. Food waste matters because, if food is thrown away, all the land, water and energy used to produce it is wasted too.",
   "Such changes can also benefit health. Diets rich in vegetables, fruit, whole grains and pulses are associated with lower risks of heart disease and some cancers. What is good for our bodies, it seems, can also be good for the planet."
  ],
  "words": [
   {
    "en": "dairy products",
    "uz": "sut mahsulotlari"
   },
   {
    "en": "livestock",
    "uz": "chorva mollari"
   },
   {
    "en": "cattle",
    "uz": "qoramol"
   },
   {
    "en": "goat",
    "uz": "echki"
   },
   {
    "en": "contributor",
    "uz": "hissa qo‘shuvchi"
   },
   {
    "en": "digest",
    "uz": "hazm qilmoq"
   },
   {
    "en": "methane",
    "uz": "metan"
   },
   {
    "en": "carbon dioxide",
    "uz": "karbonat angidrid"
   },
   {
    "en": "manure",
    "uz": "go‘ng"
   },
   {
    "en": "animal feed",
    "uz": "hayvon ozuqasi"
   },
   {
    "en": "pasture",
    "uz": "yaylov"
   },
   {
    "en": "farmland",
    "uz": "ekin maydoni"
   },
   {
    "en": "calorie",
    "uz": "kaloriya"
   },
   {
    "en": "beef",
    "uz": "mol go‘shti"
   },
   {
    "en": "lamb",
    "uz": "qo‘zi go‘shti"
   },
   {
    "en": "protein",
    "uz": "oqsil"
   },
   {
    "en": "lentils",
    "uz": "yasmiq"
   },
   {
    "en": "footprint",
    "uz": "iz (ekologik iz)"
   },
   {
    "en": "vegetarian",
    "uz": "vegetarian"
   },
   {
    "en": "vegan",
    "uz": "vegan"
   },
   {
    "en": "herder",
    "uz": "chorvador"
   },
   {
    "en": "nutrient",
    "uz": "ozuqa moddasi"
   },
   {
    "en": "plant-based",
    "uz": "o‘simlikka asoslangan"
   },
   {
    "en": "portion",
    "uz": "porsiya"
   },
   {
    "en": "whole grains",
    "uz": "to‘liq donli mahsulotlar"
   },
   {
    "en": "pulses",
    "uz": "dukkaklilar"
   }
  ],
  "marks": [
   {
    "f": "dairy products",
    "uz": "sut mahsulotlari",
    "en": "dairy products"
   },
   {
    "f": "carbon dioxide",
    "uz": "karbonat angidrid",
    "en": "carbon dioxide"
   },
   {
    "f": "contributors",
    "uz": "hissa qo‘shuvchi",
    "en": "contributor"
   },
   {
    "f": "whole grains",
    "uz": "to‘liq donli mahsulotlar",
    "en": "whole grains"
   },
   {
    "f": "animal feed",
    "uz": "hayvon ozuqasi",
    "en": "animal feed"
   },
   {
    "f": "plant-based",
    "uz": "o‘simlikka asoslangan",
    "en": "plant-based"
   },
   {
    "f": "vegetarian",
    "uz": "vegetarian",
    "en": "vegetarian"
   },
   {
    "f": "livestock",
    "uz": "chorva mollari",
    "en": "livestock"
   },
   {
    "f": "footprint",
    "uz": "iz (ekologik iz)",
    "en": "footprint"
   },
   {
    "f": "nutrients",
    "uz": "ozuqa moddasi",
    "en": "nutrient"
   },
   {
    "f": "farmland",
    "uz": "ekin maydoni",
    "en": "farmland"
   },
   {
    "f": "calories",
    "uz": "kaloriya",
    "en": "calorie"
   },
   {
    "f": "portions",
    "uz": "porsiya",
    "en": "portion"
   },
   {
    "f": "methane",
    "uz": "metan",
    "en": "methane"
   },
   {
    "f": "pasture",
    "uz": "yaylov",
    "en": "pasture"
   },
   {
    "f": "protein",
    "uz": "oqsil",
    "en": "protein"
   },
   {
    "f": "lentils",
    "uz": "yasmiq",
    "en": "lentils"
   },
   {
    "f": "herders",
    "uz": "chorvador",
    "en": "herder"
   },
   {
    "f": "cattle",
    "uz": "qoramol",
    "en": "cattle"
   },
   {
    "f": "digest",
    "uz": "hazm qilmoq",
    "en": "digest"
   },
   {
    "f": "manure",
    "uz": "go‘ng",
    "en": "manure"
   },
   {
    "f": "pulses",
    "uz": "dukkaklilar",
    "en": "pulses"
   },
   {
    "f": "goats",
    "uz": "echki",
    "en": "goat"
   },
   {
    "f": "vegan",
    "uz": "vegan",
    "en": "vegan"
   },
   {
    "f": "beef",
    "uz": "mol go‘shti",
    "en": "beef"
   },
   {
    "f": "lamb",
    "uz": "qo‘zi go‘shti",
    "en": "lamb"
   }
  ],
  "ideas": [
   {
    "label": "Facts",
    "text": "livestock causes around 14.5% of human-caused emissions (FAO); cattle produce methane."
   },
   {
    "label": "Land",
    "text": "livestock uses most farmland but gives only about 18% of calories (Oxford, 2018)."
   },
   {
    "label": "Balance",
    "text": "animals matter where crops cannot grow and for herders' incomes; meat gives iron and B12."
   },
   {
    "label": "Solutions",
    "text": "more plant-based diets, smaller portions, meat-free days, chicken or beans instead of beef, less food waste — better for health too."
   }
  ],
  "gloss": {
   "when": "qachon; …ganda",
   "people": "odamlar",
   "think": "o‘ylamoq",
   "about": "haqida; taxminan",
   "climate": "iqlim",
   "change": "o‘zgarmoq; o‘zgarish",
   "they": "ular",
   "usually": "odatda",
   "of": "…ning",
   "cars": "mashina",
   "planes": "samolyotlar",
   "and": "va",
   "power": "kuch, hokimiyat",
   "stations": "stantsiya",
   "fewer": "oz",
   "their": "ularning",
   "dinner": "kechki ovqat",
   "yet": "hali; ammo",
   "the": "(aniq artikl)",
   "food": "ovqat",
   "system": "tizim",
   "is": "bo‘lmoq (…dir)",
   "responsible": "mas’ul",
   "for": "uchun",
   "a": "bitta, bir (artikl)",
   "large": "katta",
   "share": "bo‘lishmoq",
   "human": "inson",
   "caused": "sabab bo‘lmoq / sabab",
   "greenhouse": "issiqxona",
   "gas": "gaz",
   "emissions": "chiqindi gaz, emissiya",
   "much": "ko‘p",
   "this": "bu",
   "comes": "kelmoq",
   "from": "…dan",
   "producing": "ishlab chiqarmoq",
   "meat": "go‘sht",
   "dairy": "qishloq xo‘jaligiga oid sut mahsulotlari",
   "products": "mahsulotlar",
   "according": "(according to — …ga ko‘ra)",
   "to": "…ga",
   "agriculture": "qishloq xo‘jaligi",
   "organization": "tashkilot",
   "united": "birlashgan",
   "nations": "millat",
   "livestock": "chorva mollari",
   "mainly": "asosan",
   "cattle": "qoramol",
   "sheep": "qo‘y",
   "goats": "echki",
   "pigs": "cho‘chqalar",
   "chickens": "tovuq",
   "are": "bo‘lmoq (…dir)",
   "around": "atrofida",
   "fourteen": "o‘n to‘rt",
   "half": "yarim",
   "percent": "foiz",
   "biggest": "katta",
   "contributors": "hissa qo‘shuvchi",
   "cows": "sigir",
   "digest": "hazm qilmoq",
   "grass": "maysa",
   "produce": "ishlab chiqarmoq",
   "methane": "metan",
   "that": "u; bu; …ki",
   "far": "uzoq",
   "more": "ko‘proq",
   "powerful": "kuchli",
   "than": "…dan (ko‘ra)",
   "carbon": "uglerod",
   "dioxide": "dioksid",
   "in": "…da, ichida",
   "short": "qisqa",
   "term": "muddat",
   "also": "ham, shuningdek",
   "come": "kelmoq",
   "manure": "go‘ng",
   "growing": "o‘smoq",
   "animal": "hayvon",
   "feed": "oziqlantirmoq",
   "clearing": "tozalash (kesib)",
   "forests": "o‘rmon",
   "create": "yaratmoq",
   "pasture": "yaylov",
   "land": "yer, quruqlik",
   "use": "ishlatmoq",
   "another": "boshqa bir",
   "major": "asosiy; mutaxassislik",
   "issue": "masala; muammo",
   "study": "o‘qimoq; tadqiqot",
   "published": "nashr etmoq",
   "by": "tomonidan; yonida",
   "researchers": "tadqiqotchi",
   "at": "…da",
   "university": "universitet",
   "oxford": "Oksford",
   "which": "qaysi",
   "analysed": "tahlil qilmoq",
   "data": "ma’lumotlar",
   "forty": "qirq",
   "thousand": "ming",
   "farms": "ferma",
   "world": "dunyo",
   "found": "topdi",
   "uses": "ishlatmoq",
   "most": "eng ko‘p; ko‘pchilik",
   "world's": "dunyo",
   "farmland": "ekin maydoni",
   "but": "lekin",
   "provides": "ta’minlamoq; bermoq",
   "only": "faqat",
   "eighteen": "o‘n sakkiz",
   "calories": "kaloriya",
   "we": "biz",
   "eat": "yemoq",
   "because": "chunki",
   "animals": "hayvon",
   "energy": "energiya",
   "live": "yashamoq",
   "move": "harakatlanmoq; ko‘chmoq",
   "small": "kichik",
   "part": "qism",
   "becomes": "bo‘lib qolmoq",
   "or": "yoki",
   "milk": "sut",
   "plants": "o‘simlik; ekmoq",
   "directly": "to‘g‘ridan-to‘g‘ri",
   "generally": "umuman olganda",
   "efficient": "samarali",
   "concluded": "xulosa qilmoq",
   "avoiding": "qochmoq, oldini olmoq",
   "one": "bir",
   "ways": "yo‘l; usul",
   "an": "bitta, bir (artikl)",
   "individual": "alohida shaxs",
   "can": "…a olmoq",
   "reduce": "kamaytirmoq",
   "environmental": "ekologik, atrof-muhit",
   "impact": "ta’sir",
   "not": "emas",
   "all": "hamma, barcha",
   "foods": "ovqat",
   "equal": "teng",
   "beef": "mol go‘shti",
   "lamb": "qo‘zi go‘shti",
   "have": "ega bo‘lmoq",
   "highest": "baland",
   "per": "har bir; ...ga",
   "kilogram": "kilogramm",
   "protein": "oqsil",
   "chicken": "tovuq",
   "pork": "cho‘chqa go‘shti",
   "eggs": "tuxum",
   "lower": "pasaytirmoq; pastki",
   "beans": "loviya",
   "lentils": "yasmiq",
   "peas": "no‘xat",
   "nuts": "yong‘oq",
   "still": "hali ham",
   "even": "hatto",
   "within": "ichida; davomida",
   "there": "u yerda; (there is/are) bor",
   "differences": "farq",
   "farm": "ferma",
   "destroyed": "vayron qilmoq",
   "rainforest": "yomg‘ir o‘rmoni",
   "has": "ega bo‘lmoq",
   "larger": "katta",
   "footprint": "iz (ekologik iz)",
   "well": "yaxshi",
   "managed": "boshqarmoq",
   "does": "qilmoq",
   "mean": "anglatmoq",
   "everyone": "hamma",
   "must": "…ishi shart",
   "become": "bo‘lib qolmoq",
   "vegetarian": "vegetarian",
   "vegan": "vegan",
   "be": "bo‘lmoq (…dir)",
   "important": "muhim",
   "places": "joy",
   "where": "qayerda",
   "crops": "ekinlar",
   "cannot": "…a olmaydi",
   "grow": "o‘smoq",
   "such": "shunday",
   "as": "…dek; sifatida",
   "dry": "quruq",
   "grasslands": "dashtlar, o‘tloqlar",
   "mountains": "tog‘",
   "millions": "million",
   "herders": "chorvador",
   "essential": "zarur; muhim",
   "source": "manba",
   "income": "daromad",
   "central": "markaziy",
   "asia": "Osiyo",
   "been": "bo‘lgan",
   "life": "hayot",
   "culture": "madaniyat",
   "thousands": "ming",
   "years": "yil",
   "nutrients": "ozuqa moddasi",
   "iron": "temir",
   "vitamin": "vitamin",
   "b": "B (vitamin)",
   "what": "nima",
   "many": "ko‘p",
   "experts": "mutaxassis",
   "recommend": "tavsiya qilmoq",
   "shift": "o‘zgarish, smena",
   "towards": "tomon",
   "plant": "o‘simlik; ekmoq",
   "based": "asos; asoslamoq",
   "diets": "ovqatlanish tartibi; parhez",
   "especially": "ayniqsa",
   "rich": "boy",
   "countries": "mamlakat",
   "amounts": "miqdor",
   "eating": "yemoq",
   "smaller": "kichik",
   "portions": "porsiya",
   "having": "ega bo‘lmoq",
   "some": "ba’zi; biroz",
   "free": "bepul; bo‘sh",
   "days": "kun",
   "choosing": "tanlamoq",
   "instead": "o‘rniga",
   "wasting": "isrof qilmoq / chiqindi",
   "less": "kamroq",
   "make": "qilmoq, yasamoq",
   "difference": "farq",
   "waste": "isrof qilmoq / chiqindi",
   "matters": "ahamiyatga ega bo‘lmoq",
   "if": "agar",
   "thrown": "tashlangan",
   "away": "uzoqqa",
   "water": "suv",
   "used": "ishlatmoq",
   "it": "u (narsa)",
   "wasted": "isrof qilmoq / chiqindi",
   "too": "ham; juda (ortiqcha)",
   "changes": "o‘zgarmoq; o‘zgarish",
   "benefit": "foyda ko‘rmoq / foyda",
   "health": "sog‘liq",
   "vegetables": "sabzavot",
   "fruit": "meva",
   "whole": "butun",
   "grains": "don",
   "pulses": "dukkaklilar",
   "associated": "bog‘lamoq",
   "with": "bilan",
   "risks": "xavf ostiga qo‘ymoq / xavf, tavakkal",
   "heart": "yurak",
   "disease": "kasallik (tibbiy)",
   "cancers": "saraton",
   "good": "yaxshi",
   "our": "bizning",
   "bodies": "tana",
   "seems": "ko‘rinmoq",
   "planet": "sayyora"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Livestock is responsible for around fourteen and a half percent of human-caused greenhouse gas emissions.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Methane is less powerful than carbon dioxide in the short term.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "The Oxford study analysed data from about forty thousand farms.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Chicken has higher emissions than beef.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Most people in Central Asia eat less meat than people in Europe.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "Why does livestock provide few calories compared with the land it uses?",
    "options": [
     "Animals eat only grass.",
     "Animals use most of the energy in their food to live and move.",
     "Farmers waste most of the meat."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What do many experts recommend?",
    "options": [
     "Everyone must become vegan.",
     "A shift towards more plant-based diets, especially in rich countries.",
     "Stopping all farming."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Cows produce ___ when they digest grass.",
    "answer": "methane"
   },
   {
    "type": "gap",
    "q": "Beef and lamb have the highest emissions per kilogram of ___ .",
    "answer": "protein"
   },
   {
    "type": "gap",
    "q": "Diets rich in whole grains and ___ are associated with lower risks of heart disease.",
    "answer": "pulses"
   }
  ],
  "length": 478
 },
 {
  "n": 28,
  "week": 10,
  "topic": "Technology",
  "title": "Can robots care for the elderly?",
  "gapWords": 2,
  "text": [
   "In a care home in Japan, a robot that looks like a baby seal makes soft sounds and moves its head when residents stroke it. Another robot leads a group of older people in exercises, while a third, a large machine with strong arms, helps staff lift residents out of bed. These scenes may look like science fiction, but they are a response to a very real problem.",
   "Japan has one of the oldest populations in the world: almost three in ten people are aged sixty-five or over. As people live longer and fewer babies are born, the number of older people who need care is rising, while the number of young workers available to provide it is falling. Care work is physically and emotionally demanding and often poorly paid, so many care homes struggle to find staff. The Japanese government has therefore invested in developing care robots, and similar problems are appearing in South Korea, China, Europe and, in the future, in many other countries.",
   "Care robots come in several types. Some, like lifting robots and robotic suits, help human carers with heavy physical tasks and reduce back injuries. Others monitor residents, for example by detecting if someone has fallen at night. Social robots, such as the seal, are designed to provide company and comfort. Studies suggest that such robots can reduce stress and improve mood in some people with dementia, in a similar way to animal therapy, but without the need to look after a real animal.",
   "Supporters believe robots can make care better, not just cheaper. If machines do repetitive and physically exhausting tasks, human carers may have more time for conversation and personal attention. Robots can also help older people live independently at home for longer, by reminding them to take medicine or calling for help in an emergency.",
   "However, many people feel uncomfortable with the idea. Critics worry that robots could be used to save money by reducing human contact, leaving older people even more isolated. They ask whether it is honest to give people with dementia a robot that seems to show emotions it does not have. There are also practical problems: robots are expensive, they can break down, and many older people find new technology confusing. Researchers who have studied care homes in Japan found that some robots were used for a short time and then left in a cupboard, because staff did not have time to learn how to use them.",
   "Most experts agree that the key question is not whether robots will be used in care, but how. Used well, they can support human carers and give older people more independence and dignity. Used badly, they could replace the human warmth that care is supposed to provide. In many cultures, including in Uzbekistan, looking after elderly parents is seen as a family duty — a reminder that no machine can fully replace love and respect."
  ],
  "words": [
   {
    "en": "care home",
    "uz": "qariyalar uyi"
   },
   {
    "en": "seal",
    "uz": "tyulen"
   },
   {
    "en": "resident",
    "uz": "yashovchi"
   },
   {
    "en": "stroke",
    "uz": "silamoq"
   },
   {
    "en": "staff",
    "uz": "xodimlar"
   },
   {
    "en": "lift",
    "uz": "ko‘tarmoq"
   },
   {
    "en": "population",
    "uz": "aholi"
   },
   {
    "en": "demanding",
    "uz": "mashaqqatli"
   },
   {
    "en": "robotic suit",
    "uz": "robot kostyum"
   },
   {
    "en": "carer",
    "uz": "parvarishlovchi"
   },
   {
    "en": "injury",
    "uz": "jarohat"
   },
   {
    "en": "monitor",
    "uz": "kuzatmoq"
   },
   {
    "en": "company",
    "uz": "hamroh, hamrohlik"
   },
   {
    "en": "comfort",
    "uz": "taskin"
   },
   {
    "en": "repetitive",
    "uz": "takroriy"
   },
   {
    "en": "exhausting",
    "uz": "toliqtiradigan"
   },
   {
    "en": "emergency",
    "uz": "favqulodda holat"
   },
   {
    "en": "isolated",
    "uz": "yakkalangan"
   },
   {
    "en": "break down",
    "uz": "buzilmoq"
   },
   {
    "en": "confusing",
    "uz": "chalkash"
   },
   {
    "en": "cupboard",
    "uz": "shkaf"
   },
   {
    "en": "dignity",
    "uz": "qadr-qimmat"
   },
   {
    "en": "duty",
    "uz": "burch"
   }
  ],
  "marks": [
   {
    "f": "robotic suits",
    "uz": "robot kostyum",
    "en": "robotic suit"
   },
   {
    "f": "populations",
    "uz": "aholi",
    "en": "population"
   },
   {
    "f": "care homes",
    "uz": "qariyalar uyi",
    "en": "care home"
   },
   {
    "f": "repetitive",
    "uz": "takroriy",
    "en": "repetitive"
   },
   {
    "f": "exhausting",
    "uz": "toliqtiradigan",
    "en": "exhausting"
   },
   {
    "f": "break down",
    "uz": "buzilmoq",
    "en": "break down"
   },
   {
    "f": "care home",
    "uz": "qariyalar uyi",
    "en": "care home"
   },
   {
    "f": "residents",
    "uz": "yashovchi",
    "en": "resident"
   },
   {
    "f": "demanding",
    "uz": "mashaqqatli",
    "en": "demanding"
   },
   {
    "f": "emergency",
    "uz": "favqulodda holat",
    "en": "emergency"
   },
   {
    "f": "confusing",
    "uz": "chalkash",
    "en": "confusing"
   },
   {
    "f": "injuries",
    "uz": "jarohat",
    "en": "injury"
   },
   {
    "f": "isolated",
    "uz": "yakkalangan",
    "en": "isolated"
   },
   {
    "f": "cupboard",
    "uz": "shkaf",
    "en": "cupboard"
   },
   {
    "f": "lifting",
    "uz": "ko‘tarmoq",
    "en": "lift"
   },
   {
    "f": "monitor",
    "uz": "kuzatmoq",
    "en": "monitor"
   },
   {
    "f": "company",
    "uz": "hamroh, hamrohlik",
    "en": "company"
   },
   {
    "f": "comfort",
    "uz": "taskin",
    "en": "comfort"
   },
   {
    "f": "dignity",
    "uz": "qadr-qimmat",
    "en": "dignity"
   },
   {
    "f": "stroke",
    "uz": "silamoq",
    "en": "stroke"
   },
   {
    "f": "carers",
    "uz": "parvarishlovchi",
    "en": "carer"
   },
   {
    "f": "staff",
    "uz": "xodimlar",
    "en": "staff"
   },
   {
    "f": "seal",
    "uz": "tyulen",
    "en": "seal"
   },
   {
    "f": "lift",
    "uz": "ko‘tarmoq",
    "en": "lift"
   },
   {
    "f": "duty",
    "uz": "burch",
    "en": "duty"
   }
  ],
  "ideas": [
   {
    "label": "Problem",
    "text": "ageing populations (almost 3 in 10 Japanese are 65+) and too few care workers."
   },
   {
    "label": "Types",
    "text": "lifting robots and robotic suits, monitoring, social robots like the robot seal."
   },
   {
    "label": "Benefits",
    "text": "less heavy work for carers, more time for conversation, independence at home, lower stress in dementia."
   },
   {
    "label": "Concerns",
    "text": "less human contact, false emotions, cost, breakdowns, confusing technology; robots should support people, not replace love and respect."
   }
  ],
  "gloss": {
   "in": "…da, ichida",
   "a": "bitta, bir (artikl)",
   "care": "g‘amxo‘rlik",
   "home": "uy",
   "japan": "Yaponiya",
   "robot": "robot",
   "that": "u; bu; …ki",
   "looks": "ko‘rinadi",
   "like": "kabi; yoqtirmoq",
   "baby": "chaqaloq",
   "seal": "tyulen",
   "makes": "qilmoq, yasamoq",
   "soft": "yumshoq",
   "sounds": "tuyuladi; ovozlar",
   "and": "va",
   "moves": "harakatlanmoq; ko‘chmoq",
   "its": "uning",
   "head": "bosh",
   "when": "qachon; …ganda",
   "residents": "yashovchi",
   "stroke": "silamoq",
   "it": "u (narsa)",
   "another": "boshqa bir",
   "leads": "olib kelmoq (lead to — …ga olib kelmoq)",
   "group": "guruh",
   "of": "…ning",
   "older": "eski; qari",
   "people": "odamlar",
   "exercises": "mashq qilmoq / mashq",
   "while": "…ayotganda",
   "third": "uchinchi",
   "large": "katta",
   "machine": "mashina, qurilma",
   "with": "bilan",
   "strong": "kuchli",
   "arms": "qo‘l",
   "helps": "yordam bermoq; yordam",
   "staff": "xodimlar",
   "lift": "ko‘tarmoq",
   "out": "tashqariga",
   "bed": "karavot (go to bed — yotmoq)",
   "these": "bular",
   "scenes": "sahna (epizod)",
   "may": "…ishi mumkin",
   "look": "qaramoq",
   "science": "fan",
   "fiction": "badiiy adabiyot",
   "but": "lekin",
   "they": "ular",
   "are": "bo‘lmoq (…dir)",
   "response": "javob; munosabat",
   "to": "…ga",
   "very": "juda",
   "real": "haqiqiy",
   "problem": "muammo",
   "has": "ega bo‘lmoq",
   "one": "bir",
   "the": "(aniq artikl)",
   "oldest": "eski; qari",
   "populations": "aholi",
   "world": "dunyo",
   "almost": "deyarli",
   "three": "uch",
   "ten": "o‘n",
   "aged": "yosh",
   "sixty": "oltmish",
   "five": "besh",
   "or": "yoki",
   "over": "ustida; …dan ortiq",
   "as": "…dek; sifatida",
   "live": "yashamoq",
   "longer": "uzun; uzoq",
   "fewer": "oz",
   "babies": "chaqaloq",
   "born": "tug‘ilgan",
   "number": "raqam; son",
   "who": "kim",
   "need": "kerak bo‘lmoq",
   "is": "bo‘lmoq (…dir)",
   "rising": "ko‘tarilish",
   "young": "yosh",
   "workers": "ishchi",
   "available": "mavjud; foydalanish mumkin",
   "provide": "ta’minlamoq; bermoq",
   "falling": "yiqilmoq",
   "work": "ishlamoq; ish",
   "physically": "jismoniy, moddiy",
   "emotionally": "hissiy",
   "demanding": "mashaqqatli",
   "often": "tez-tez",
   "poorly": "yomon",
   "paid": "to‘ladi",
   "so": "shuning uchun; shunday",
   "many": "ko‘p",
   "homes": "uy",
   "struggle": "kurashmoq",
   "find": "topmoq",
   "japanese": "yapon",
   "government": "hukumat",
   "therefore": "shuning uchun",
   "invested": "sarmoya kiritmoq",
   "developing": "rivojlanayotgan",
   "robots": "robot",
   "similar": "o‘xshash",
   "problems": "muammo",
   "appearing": "ko‘rinmoq",
   "south": "janub",
   "korea": "Koreya",
   "china": "Xitoy",
   "europe": "Yevropa",
   "future": "kelajak",
   "other": "boshqa",
   "countries": "mamlakat",
   "come": "kelmoq",
   "several": "bir nechta",
   "types": "tur",
   "some": "ba’zi; biroz",
   "lifting": "ko‘tarmoq",
   "robotic": "robotlashtirilgan",
   "suits": "kostyumlar",
   "help": "yordam bermoq; yordam",
   "human": "inson",
   "carers": "parvarishlovchi",
   "heavy": "og‘ir",
   "physical": "jismoniy, moddiy",
   "tasks": "vazifa",
   "reduce": "kamaytirmoq",
   "back": "orqaga; qaytib",
   "injuries": "jarohat",
   "others": "boshqa",
   "monitor": "kuzatmoq",
   "for": "uchun",
   "example": "misol",
   "by": "tomonidan; yonida",
   "detecting": "aniqlamoq",
   "if": "agar",
   "someone": "kimdir",
   "fallen": "tushgan, pasaygan",
   "at": "…da",
   "night": "tun, kecha",
   "social": "ijtimoiy",
   "such": "shunday",
   "designed": "loyihalashtirmoq / dizayn",
   "company": "hamroh, hamrohlik",
   "comfort": "taskin",
   "studies": "o‘qimoq; tadqiqot",
   "suggest": "taklif qilmoq",
   "can": "…a olmoq",
   "stress": "stress, zo‘riqish",
   "improve": "yaxshilamoq",
   "mood": "kayfiyat",
   "dementia": "demensiya, aqlning zaiflashuvi",
   "way": "yo‘l; usul",
   "animal": "hayvon",
   "therapy": "terapiya",
   "without": "…siz",
   "after": "keyin",
   "supporters": "tarafdor",
   "believe": "ishonmoq",
   "make": "qilmoq, yasamoq",
   "better": "yaxshiroq",
   "not": "emas",
   "just": "shunchaki; hozirgina",
   "cheaper": "arzon",
   "machines": "mashina, qurilma",
   "do": "qilmoq",
   "repetitive": "takroriy",
   "exhausting": "toliqtiradigan",
   "have": "ega bo‘lmoq",
   "more": "ko‘proq",
   "time": "vaqt; marta",
   "conversation": "suhbat",
   "personal": "shaxsiy",
   "attention": "e’tibor",
   "also": "ham, shuningdek",
   "independently": "mustaqil",
   "reminding": "eslatmoq",
   "them": "ularni",
   "take": "olmoq",
   "medicine": "dori, tibbiyot",
   "calling": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "an": "bitta, bir (artikl)",
   "emergency": "favqulodda holat",
   "however": "biroq",
   "feel": "his qilmoq",
   "uncomfortable": "noqulay",
   "idea": "g‘oya, fikr",
   "critics": "tanqidchi",
   "worry": "xavotirlanmoq",
   "could": "…a olardi",
   "be": "bo‘lmoq (…dir)",
   "used": "ishlatmoq",
   "save": "tejamoq; qutqarmoq",
   "money": "pul",
   "reducing": "kamaytirmoq",
   "contact": "bog‘lanmoq / aloqa",
   "leaving": "qoldirmoq; ketmoq",
   "even": "hatto",
   "isolated": "yakkalangan",
   "ask": "so‘ramoq",
   "whether": "...mi yoki yo‘qmi",
   "honest": "halol",
   "give": "bermoq",
   "seems": "ko‘rinmoq",
   "show": "ko‘rsatmoq",
   "emotions": "his-tuyg‘u",
   "does": "qilmoq",
   "there": "u yerda; (there is/are) bor",
   "practical": "amaliy, foydali",
   "expensive": "qimmat",
   "break": "sinmoq; tanaffus",
   "down": "pastga",
   "new": "yangi",
   "technology": "texnologiya",
   "confusing": "chalkash",
   "researchers": "tadqiqotchi",
   "studied": "o‘qimoq; tadqiqot",
   "found": "topdi",
   "were": "edi",
   "short": "qisqa",
   "then": "keyin; o‘shanda",
   "left": "qoldirdi; chap",
   "cupboard": "shkaf",
   "because": "chunki",
   "did": "qildi",
   "learn": "o‘rganmoq",
   "how": "qanday; qancha",
   "use": "ishlatmoq",
   "most": "eng ko‘p; ko‘pchilik",
   "experts": "mutaxassis",
   "agree": "rozi bo‘lmoq",
   "key": "kalit; asosiy",
   "question": "savol",
   "will": "…adi (kelasi zamon)",
   "well": "yaxshi",
   "support": "qo‘llab- quvvatlamoq / qo‘llab-quvvatlash",
   "independence": "mustaqillik",
   "dignity": "qadr-qimmat",
   "badly": "yomon tarzda",
   "replace": "almashtirmoq",
   "warmth": "iliqlik, mehr",
   "supposed": "faraz qilmoq",
   "cultures": "madaniyat",
   "including": "o‘z ichiga olmoq",
   "uzbekistan": "O‘zbekiston",
   "looking": "qaramoq",
   "elderly": "yoshi katta odam",
   "parents": "ota-ona",
   "seen": "ko‘rilgan",
   "family": "oila",
   "duty": "burch",
   "reminder": "eslatmoq",
   "no": "yo‘q; hech",
   "fully": "to‘liq",
   "love": "sevmoq, yoqtirmoq",
   "respect": "hurmat qilmoq / hurmat"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Almost three in ten people in Japan are aged sixty-five or over.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Care work in Japan is usually very well paid.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Some robots can detect if someone has fallen at night.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "The robot seal is the most popular care robot in Europe.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Some robots in Japanese care homes were left unused in a cupboard.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "What do studies suggest about social robots?",
    "options": [
     "They can cure dementia.",
     "They can reduce stress and improve mood in some people with dementia.",
     "They make people more isolated."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "According to most experts, what is the key question?",
    "options": [
     "whether robots will be used in care",
     "how robots will be used in care",
     "how much robots cost"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Lifting robots help reduce back ___ .",
    "answer": "injuries"
   },
   {
    "type": "gap",
    "q": "Used well, robots can give older people more independence and ___ .",
    "answer": "dignity"
   },
   {
    "type": "gap",
    "q": "In many cultures, looking after elderly parents is seen as a family ___ .",
    "answer": "duty"
   }
  ],
  "length": 484
 },
 {
  "n": 29,
  "week": 10,
  "topic": "Work",
  "title": "Why soft skills matter",
  "gapWords": 2,
  "text": [
   "Two candidates apply for the same job. Both have excellent degrees and the same technical knowledge. One explains her ideas clearly, listens carefully, works well in a team and stays calm when things go wrong. The other is brilliant but finds it hard to cooperate and reacts badly to criticism. Most employers know which one they would choose.",
   "The difference between them is soft skills. Hard skills are specific, technical abilities that can be taught and measured, such as accounting, programming, speaking a foreign language or operating a machine. Soft skills are personal and social qualities that affect how we work with other people and handle challenges: communication, teamwork, problem-solving, adaptability, time management, leadership and emotional intelligence, which is the ability to understand and manage our own emotions and those of others.",
   "Employers increasingly say that soft skills are just as important as hard skills, and sometimes more important. In surveys of employers, communication, teamwork and problem-solving regularly appear among the most wanted qualities in new employees. The World Economic Forum's reports on the future of jobs have listed abilities such as analytical thinking, creative thinking, resilience and flexibility among the core skills that workers will need.",
   "There are good reasons for this. Most modern jobs involve working with other people — colleagues, customers, partners — and many projects fail not because of technical mistakes but because of poor communication or conflict. Technology is also changing the picture. As computers and artificial intelligence take over routine technical tasks, the skills that machines find hardest to copy, such as empathy, persuasion, creativity and the ability to deal with unexpected situations, become more valuable. And technical knowledge can go out of date quickly, while the ability to learn and adapt remains useful throughout a career.",
   "Can soft skills be learned? Many people believe they are simply part of our personality, but research and experience suggest they can be developed with practice, like any other skill. Schools and universities are increasingly including group projects, presentations and debates in their courses. Volunteering, part-time jobs, sports teams and student clubs are also excellent places to practise teamwork, responsibility and communication. Asking for feedback and reflecting on it is one of the most effective ways to improve.",
   "Soft skills do not replace hard skills; a friendly doctor who does not know medicine is no use to anyone. But the most successful people usually combine both. When writing a CV or attending an interview, it is not enough to say that you are \"a good team player\". Employers want examples: a time you solved a conflict, led a project or learned from a mistake. Like hard skills, soft skills need evidence."
  ],
  "words": [
   {
    "en": "soft skills",
    "uz": "yumshoq ko‘nikmalar"
   },
   {
    "en": "candidate",
    "uz": "nomzod"
   },
   {
    "en": "brilliant",
    "uz": "juda aqlli"
   },
   {
    "en": "cooperate",
    "uz": "hamkorlik qilmoq"
   },
   {
    "en": "criticism",
    "uz": "tanqid"
   },
   {
    "en": "hard skills",
    "uz": "qattiq (texnik) ko‘nikmalar"
   },
   {
    "en": "accounting",
    "uz": "buxgalteriya"
   },
   {
    "en": "programming",
    "uz": "dasturlash"
   },
   {
    "en": "handle",
    "uz": "uddalamoq"
   },
   {
    "en": "adaptability",
    "uz": "moslashuvchanlik"
   },
   {
    "en": "time management",
    "uz": "vaqtni boshqarish"
   },
   {
    "en": "leadership",
    "uz": "yetakchilik"
   },
   {
    "en": "emotional intelligence",
    "uz": "emotsional intellekt"
   },
   {
    "en": "analytical",
    "uz": "tahliliy"
   },
   {
    "en": "resilience",
    "uz": "chidamlilik"
   },
   {
    "en": "flexibility",
    "uz": "moslashuvchanlik"
   },
   {
    "en": "colleague",
    "uz": "hamkasb"
   },
   {
    "en": "empathy",
    "uz": "hamdardlik"
   },
   {
    "en": "persuasion",
    "uz": "ishontirish"
   },
   {
    "en": "out of date",
    "uz": "eskirgan"
   },
   {
    "en": "personality",
    "uz": "shaxsiyat"
   },
   {
    "en": "presentation",
    "uz": "taqdimot"
   },
   {
    "en": "debate",
    "uz": "munozara"
   },
   {
    "en": "feedback",
    "uz": "fikr-mulohaza"
   },
   {
    "en": "reflect on",
    "uz": "…haqida mulohaza qilmoq"
   },
   {
    "en": "CV",
    "uz": "rezyume"
   },
   {
    "en": "interview",
    "uz": "suhbat (ish uchun)"
   }
  ],
  "marks": [
   {
    "f": "emotional intelligence",
    "uz": "emotsional intellekt",
    "en": "emotional intelligence"
   },
   {
    "f": "time management",
    "uz": "vaqtni boshqarish",
    "en": "time management"
   },
   {
    "f": "presentations",
    "uz": "taqdimot",
    "en": "presentation"
   },
   {
    "f": "reflecting on",
    "uz": "…haqida mulohaza qilmoq",
    "en": "reflect on"
   },
   {
    "f": "adaptability",
    "uz": "moslashuvchanlik",
    "en": "adaptability"
   },
   {
    "f": "soft skills",
    "uz": "yumshoq ko‘nikmalar",
    "en": "soft skills"
   },
   {
    "f": "hard skills",
    "uz": "qattiq (texnik) ko‘nikmalar",
    "en": "hard skills"
   },
   {
    "f": "programming",
    "uz": "dasturlash",
    "en": "programming"
   },
   {
    "f": "flexibility",
    "uz": "moslashuvchanlik",
    "en": "flexibility"
   },
   {
    "f": "out of date",
    "uz": "eskirgan",
    "en": "out of date"
   },
   {
    "f": "personality",
    "uz": "shaxsiyat",
    "en": "personality"
   },
   {
    "f": "candidates",
    "uz": "nomzod",
    "en": "candidate"
   },
   {
    "f": "accounting",
    "uz": "buxgalteriya",
    "en": "accounting"
   },
   {
    "f": "leadership",
    "uz": "yetakchilik",
    "en": "leadership"
   },
   {
    "f": "analytical",
    "uz": "tahliliy",
    "en": "analytical"
   },
   {
    "f": "resilience",
    "uz": "chidamlilik",
    "en": "resilience"
   },
   {
    "f": "colleagues",
    "uz": "hamkasb",
    "en": "colleague"
   },
   {
    "f": "persuasion",
    "uz": "ishontirish",
    "en": "persuasion"
   },
   {
    "f": "brilliant",
    "uz": "juda aqlli",
    "en": "brilliant"
   },
   {
    "f": "cooperate",
    "uz": "hamkorlik qilmoq",
    "en": "cooperate"
   },
   {
    "f": "criticism",
    "uz": "tanqid",
    "en": "criticism"
   },
   {
    "f": "interview",
    "uz": "suhbat (ish uchun)",
    "en": "interview"
   },
   {
    "f": "feedback",
    "uz": "fikr-mulohaza",
    "en": "feedback"
   },
   {
    "f": "empathy",
    "uz": "hamdardlik",
    "en": "empathy"
   },
   {
    "f": "debates",
    "uz": "munozara",
    "en": "debate"
   },
   {
    "f": "handle",
    "uz": "uddalamoq",
    "en": "handle"
   },
   {
    "f": "cv",
    "uz": "rezyume",
    "en": "CV"
   }
  ],
  "ideas": [
   {
    "label": "Definition",
    "text": "hard skills are technical (accounting, programming); soft skills are personal and social (communication, teamwork, adaptability)."
   },
   {
    "label": "Why they matter",
    "text": "most jobs involve people; projects fail because of poor communication; AI takes routine tasks, so empathy and creativity become more valuable."
   },
   {
    "label": "How to develop them",
    "text": "group projects, presentations, debates, volunteering, clubs, feedback."
   },
   {
    "label": "Advice",
    "text": "combine both kinds; give real examples in a CV or interview."
   }
  ],
  "gloss": {
   "two": "ikki",
   "candidates": "nomzod",
   "apply": "ariza bermoq",
   "for": "uchun",
   "the": "(aniq artikl)",
   "same": "bir xil",
   "job": "ish",
   "both": "ikkalasi",
   "have": "ega bo‘lmoq",
   "excellent": "a’lo",
   "degrees": "diplom, daraja",
   "and": "va",
   "technical": "texnik",
   "knowledge": "bilim",
   "one": "bir",
   "explains": "tushuntirmoq",
   "her": "uning; uni (ayol)",
   "ideas": "g‘oya, fikr",
   "clearly": "aniq, tushunarli",
   "listens": "tinglamoq",
   "carefully": "ehtiyotkorlik bilan",
   "works": "ishlamoq; ish",
   "well": "yaxshi",
   "in": "…da, ichida",
   "a": "bitta, bir (artikl)",
   "team": "jamoa, guruh",
   "stays": "turmoq, qolmoq",
   "calm": "xotirjam, sokin",
   "when": "qachon; …ganda",
   "things": "narsa",
   "go": "bormoq",
   "wrong": "noto‘g‘ri",
   "other": "boshqa",
   "is": "bo‘lmoq (…dir)",
   "brilliant": "juda aqlli",
   "but": "lekin",
   "finds": "topmoq",
   "it": "u (narsa)",
   "hard": "qiyin; qattiq",
   "to": "…ga",
   "cooperate": "hamkorlik qilmoq",
   "reacts": "munosabat bildirmoq, reaksiya berish",
   "badly": "yomon tarzda",
   "criticism": "tanqid",
   "most": "eng ko‘p; ko‘pchilik",
   "employers": "ish beruvchi",
   "know": "bilmoq",
   "which": "qaysi",
   "they": "ular",
   "would": "…ardi",
   "choose": "tanlamoq",
   "difference": "farq",
   "between": "orasida",
   "them": "ularni",
   "soft": "yumshoq",
   "skills": "mahorat, ko‘nikma",
   "are": "bo‘lmoq (…dir)",
   "specific": "aniq; muayyan",
   "abilities": "qobiliyat",
   "that": "u; bu; …ki",
   "can": "…a olmoq",
   "be": "bo‘lmoq (…dir)",
   "taught": "o‘rgatdi",
   "measured": "o‘lchamoq",
   "such": "shunday",
   "as": "…dek; sifatida",
   "accounting": "buxgalteriya",
   "programming": "dasturlash",
   "speaking": "gapirmoq",
   "foreign": "chet elga oid",
   "language": "til",
   "or": "yoki",
   "operating": "boshqarmoq, ishlatmoq",
   "machine": "mashina, qurilma",
   "personal": "shaxsiy",
   "social": "ijtimoiy",
   "qualities": "fazilatlar",
   "affect": "ta’sir qilmoq",
   "how": "qanday; qancha",
   "we": "biz",
   "work": "ishlamoq; ish",
   "with": "bilan",
   "people": "odamlar",
   "handle": "uddalamoq",
   "challenges": "da’vat qilmoq / qiyin vazifa",
   "communication": "muloqot, aloqa",
   "teamwork": "jamoaviy ish",
   "problem": "muammo",
   "solving": "hal qilmoq",
   "adaptability": "moslashuvchanlik",
   "time": "vaqt; marta",
   "management": "boshqaruv",
   "leadership": "yetakchilik",
   "emotional": "hissiy",
   "intelligence": "aql-zakovat",
   "ability": "qobiliyat",
   "understand": "tushunmoq",
   "manage": "boshqarmoq",
   "our": "bizning",
   "own": "o‘z",
   "emotions": "his-tuyg‘u",
   "those": "ular, o‘shalar",
   "of": "…ning",
   "others": "boshqa",
   "increasingly": "tobora ko‘proq",
   "say": "aytmoq",
   "just": "shunchaki; hozirgina",
   "important": "muhim",
   "sometimes": "ba’zan",
   "more": "ko‘proq",
   "surveys": "so‘rovnoma / tadqiqot",
   "regularly": "muntazam; odatiy",
   "appear": "ko‘rinmoq",
   "among": "orasida",
   "wanted": "xohlamoq",
   "new": "yangi",
   "employees": "xodim",
   "world": "dunyo",
   "economic": "iqtisodiy",
   "forum's": "forumning",
   "reports": "xabar bermoq",
   "on": "…da, ustida",
   "future": "kelajak",
   "jobs": "ish",
   "listed": "ro‘yxat",
   "analytical": "tahliliy",
   "thinking": "o‘ylamoq",
   "creative": "ijodkor",
   "resilience": "chidamlilik",
   "flexibility": "moslashuvchanlik",
   "core": "yadro; asosiy qism",
   "workers": "ishchi",
   "will": "…adi (kelasi zamon)",
   "need": "kerak bo‘lmoq",
   "there": "u yerda; (there is/are) bor",
   "good": "yaxshi",
   "reasons": "sabab",
   "this": "bu",
   "modern": "zamonaviy",
   "involve": "o‘z ichiga olmoq, jalb qilmoq",
   "working": "ishlamoq; ish",
   "colleagues": "hamkasb",
   "customers": "mijoz",
   "partners": "sherik",
   "many": "ko‘p",
   "projects": "loyiha",
   "fail": "yiqilmoq, muvaffaqiyatsizlikka uchramoq",
   "not": "emas",
   "because": "chunki",
   "mistakes": "xato",
   "poor": "kambag‘al",
   "conflict": "mojaro; ziddiyat",
   "technology": "texnologiya",
   "also": "ham, shuningdek",
   "changing": "o‘zgarmoq; o‘zgarish",
   "picture": "rasm",
   "computers": "kompyuter",
   "artificial": "sun’iy",
   "take": "olmoq",
   "over": "ustida; …dan ortiq",
   "routine": "kundalik tartib, odatiy",
   "tasks": "vazifa",
   "machines": "mashina, qurilma",
   "find": "topmoq",
   "hardest": "qiyin; qattiq",
   "copy": "nusxa ko‘chirmoq",
   "empathy": "hamdardlik",
   "persuasion": "ishontirish",
   "creativity": "ijodkorlik, kreativlik",
   "deal": "bitim; muomala qilmoq",
   "unexpected": "kutilmagan",
   "situations": "vaziyat, holat",
   "become": "bo‘lib qolmoq",
   "valuable": "qimmatli / foydali",
   "out": "tashqariga",
   "date": "sana; muddat",
   "quickly": "tez",
   "while": "…ayotganda",
   "learn": "o‘rganmoq",
   "adapt": "moslashmoq",
   "remains": "qolmoq",
   "useful": "foydali",
   "throughout": "davomida, butun mobaynida",
   "career": "karyera, kasb",
   "learned": "o‘rganmoq",
   "believe": "ishonmoq",
   "simply": "oddiygina",
   "part": "qism",
   "personality": "shaxsiyat",
   "research": "tadqiqot",
   "experience": "boshdan kechirmoq / tajriba",
   "suggest": "taklif qilmoq",
   "developed": "rivojlangan",
   "practice": "amaliyot, mashq",
   "like": "kabi; yoqtirmoq",
   "any": "har qanday; biror",
   "skill": "mahorat, ko‘nikma",
   "schools": "maktab",
   "universities": "universitet",
   "including": "o‘z ichiga olmoq",
   "group": "guruh",
   "presentations": "taqdimot",
   "debates": "munozara",
   "their": "ularning",
   "courses": "kurs (of course — albatta)",
   "volunteering": "ko‘ngillilik",
   "sports": "sport",
   "teams": "jamoa, guruh",
   "student": "o‘quvchi, talaba",
   "clubs": "klub, jamiyat",
   "places": "joy",
   "practise": "mashq qilmoq",
   "responsibility": "mas’uliyat",
   "asking": "so‘ramoq",
   "feedback": "fikr-mulohaza",
   "reflecting": "aks ettirmoq; o‘ylamoq",
   "effective": "samarali",
   "ways": "yo‘l; usul",
   "improve": "yaxshilamoq",
   "do": "qilmoq",
   "replace": "almashtirmoq",
   "friendly": "do‘stona",
   "doctor": "shifokor",
   "who": "kim",
   "does": "qilmoq",
   "medicine": "dori, tibbiyot",
   "no": "yo‘q; hech",
   "use": "ishlatmoq",
   "anyone": "har kim",
   "successful": "muvaffaqiyatli",
   "usually": "odatda",
   "combine": "birlashtirmoq",
   "writing": "yozmoq",
   "cv": "rezyume",
   "attending": "qatnashmoq (darsga)",
   "an": "bitta, bir (artikl)",
   "interview": "suhbat (ish uchun)",
   "enough": "yetarli",
   "you": "sen, siz",
   "player": "o‘yinchi",
   "want": "xohlamoq",
   "examples": "misol",
   "solved": "hal qilmoq",
   "led": "olib keldi; boshqargan",
   "project": "loyiha",
   "from": "…dan",
   "mistake": "xato",
   "evidence": "dalil"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Accounting and programming are examples of hard skills.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Emotional intelligence is the ability to understand and manage emotions.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Most projects fail because of technical mistakes.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "The World Economic Forum was founded in Switzerland.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Research suggests soft skills can be developed with practice.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "Why are skills like empathy and creativity becoming more valuable?",
    "options": [
     "They are easy to measure.",
     "Machines find them hardest to copy.",
     "Universities no longer teach them."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What do employers want when candidates talk about soft skills?",
    "options": [
     "a certificate",
     "examples",
     "a long list of skills"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Technical knowledge can go out of ___ quickly.",
    "answer": "date"
   },
   {
    "type": "gap",
    "q": "Asking for ___ and reflecting on it helps you improve.",
    "answer": "feedback"
   },
   {
    "type": "gap",
    "q": "Like hard skills, soft skills need ___ .",
    "answer": "evidence"
   }
  ],
  "length": 445
 },
 {
  "n": 30,
  "week": 10,
  "topic": "Crime",
  "title": "The cost of corruption",
  "gapWords": 2,
  "text": [
   "A driver is stopped by a police officer and pays a small sum to avoid a fine. A company gives a gift to an official to win a government contract. A parent pays to get their child into a good school. All these are examples of corruption: the abuse of entrusted power for private gain. It may seem like a small thing in each individual case, but together it has enormous costs for society.",
   "Corruption takes many forms. Bribery means offering or accepting money or gifts in exchange for a favour. Embezzlement means stealing money that a person has been trusted to manage, for example public funds. Nepotism means giving jobs or contracts to relatives or friends instead of the best candidates. Corruption can be \"petty\", involving small sums in daily life, or \"grand\", involving powerful politicians and huge amounts of money.",
   "Why is it so harmful? First, it wastes public money. When contracts go to companies that pay bribes rather than those that offer the best quality, roads are built badly, hospitals lack equipment and schools lack teachers. Second, it increases inequality, because poor people, who cannot afford bribes, are excluded from services they are entitled to. Third, it discourages investment: foreign companies are less willing to invest in a country where rules can be bought. Finally, and perhaps most seriously, it destroys trust. When people believe that officials, judges and police are corrupt, they lose faith in the law and in the state itself.",
   "Corruption is difficult to measure, because it happens in secret. The organisation Transparency International publishes the Corruption Perceptions Index every year, ranking countries from zero (highly corrupt) to one hundred (very clean) according to how corrupt experts and business people believe their public sector is. Countries such as Denmark, Finland and New Zealand usually score highest. No country achieves a perfect score.",
   "What works against corruption? Experience suggests that several measures are needed together. Independent courts and a free press help to expose and punish corrupt behaviour. Transparency makes it harder to hide: publishing government budgets and contracts online allows citizens and journalists to check how money is spent. Digital services reduce face-to-face contact between citizens and officials, removing opportunities for bribes. Georgia is often cited as an example: in 2004, it dismissed its entire traffic police force, which was widely seen as corrupt, and replaced it with a new, better-paid force, quickly changing public opinion.",
   "Uzbekistan has also taken steps in this direction. In 2020, it created an Anti-Corruption Agency, and many public services, from registering a business to applying for documents, can now be accessed online through government portals.",
   "Laws and technology are important, but in the end, corruption only disappears when ordinary people refuse to pay or accept bribes, and when honesty becomes a normal expectation rather than an exception."
  ],
  "words": [
   {
    "en": "corruption",
    "uz": "korrupsiya"
   },
   {
    "en": "sum",
    "uz": "summa"
   },
   {
    "en": "entrusted",
    "uz": "ishonib topshirilgan"
   },
   {
    "en": "gain",
    "uz": "manfaat"
   },
   {
    "en": "bribery",
    "uz": "poraxo‘rlik"
   },
   {
    "en": "bribe",
    "uz": "pora"
   },
   {
    "en": "in exchange for",
    "uz": "evaziga"
   },
   {
    "en": "favour",
    "uz": "yaxshilik, iltifot"
   },
   {
    "en": "embezzlement",
    "uz": "o‘zlashtirish (davlat pulini)"
   },
   {
    "en": "nepotism",
    "uz": "qarindosh-urug‘chilik"
   },
   {
    "en": "petty",
    "uz": "mayda"
   },
   {
    "en": "grand",
    "uz": "yirik"
   },
   {
    "en": "excluded",
    "uz": "chetlatilgan"
   },
   {
    "en": "entitled to",
    "uz": "…ga haqli"
   },
   {
    "en": "investment",
    "uz": "sarmoya"
   },
   {
    "en": "faith",
    "uz": "ishonch"
   },
   {
    "en": "transparency",
    "uz": "shaffoflik"
   },
   {
    "en": "perception",
    "uz": "tasavvur, idrok"
   },
   {
    "en": "public sector",
    "uz": "davlat sektori"
   },
   {
    "en": "expose",
    "uz": "fosh qilmoq"
   },
   {
    "en": "budget",
    "uz": "byudjet"
   },
   {
    "en": "citizen",
    "uz": "fuqaro"
   },
   {
    "en": "journalist",
    "uz": "jurnalist"
   },
   {
    "en": "cite",
    "uz": "misol keltirmoq"
   },
   {
    "en": "dismiss",
    "uz": "ishdan bo‘shatmoq"
   },
   {
    "en": "agency",
    "uz": "agentlik"
   },
   {
    "en": "register",
    "uz": "ro‘yxatdan o‘tkazmoq"
   },
   {
    "en": "portal",
    "uz": "portal"
   },
   {
    "en": "honesty",
    "uz": "halollik"
   },
   {
    "en": "exception",
    "uz": "istisno"
   }
  ],
  "marks": [
   {
    "f": "in exchange for",
    "uz": "evaziga",
    "en": "in exchange for"
   },
   {
    "f": "public sector",
    "uz": "davlat sektori",
    "en": "public sector"
   },
   {
    "f": "embezzlement",
    "uz": "o‘zlashtirish (davlat pulini)",
    "en": "embezzlement"
   },
   {
    "f": "transparency",
    "uz": "shaffoflik",
    "en": "transparency"
   },
   {
    "f": "entitled to",
    "uz": "…ga haqli",
    "en": "entitled to"
   },
   {
    "f": "perceptions",
    "uz": "tasavvur, idrok",
    "en": "perception"
   },
   {
    "f": "journalists",
    "uz": "jurnalist",
    "en": "journalist"
   },
   {
    "f": "registering",
    "uz": "ro‘yxatdan o‘tkazmoq",
    "en": "register"
   },
   {
    "f": "corruption",
    "uz": "korrupsiya",
    "en": "corruption"
   },
   {
    "f": "investment",
    "uz": "sarmoya",
    "en": "investment"
   },
   {
    "f": "entrusted",
    "uz": "ishonib topshirilgan",
    "en": "entrusted"
   },
   {
    "f": "dismissed",
    "uz": "ishdan bo‘shatmoq",
    "en": "dismiss"
   },
   {
    "f": "exception",
    "uz": "istisno",
    "en": "exception"
   },
   {
    "f": "nepotism",
    "uz": "qarindosh-urug‘chilik",
    "en": "nepotism"
   },
   {
    "f": "excluded",
    "uz": "chetlatilgan",
    "en": "excluded"
   },
   {
    "f": "citizens",
    "uz": "fuqaro",
    "en": "citizen"
   },
   {
    "f": "bribery",
    "uz": "poraxo‘rlik",
    "en": "bribery"
   },
   {
    "f": "budgets",
    "uz": "byudjet",
    "en": "budget"
   },
   {
    "f": "portals",
    "uz": "portal",
    "en": "portal"
   },
   {
    "f": "honesty",
    "uz": "halollik",
    "en": "honesty"
   },
   {
    "f": "bribes",
    "uz": "pora",
    "en": "bribe"
   },
   {
    "f": "favour",
    "uz": "yaxshilik, iltifot",
    "en": "favour"
   },
   {
    "f": "expose",
    "uz": "fosh qilmoq",
    "en": "expose"
   },
   {
    "f": "agency",
    "uz": "agentlik",
    "en": "agency"
   },
   {
    "f": "petty",
    "uz": "mayda",
    "en": "petty"
   },
   {
    "f": "grand",
    "uz": "yirik",
    "en": "grand"
   },
   {
    "f": "faith",
    "uz": "ishonch",
    "en": "faith"
   },
   {
    "f": "cited",
    "uz": "misol keltirmoq",
    "en": "cite"
   },
   {
    "f": "sums",
    "uz": "summa",
    "en": "sum"
   },
   {
    "f": "gain",
    "uz": "manfaat",
    "en": "gain"
   },
   {
    "f": "sum",
    "uz": "summa",
    "en": "sum"
   }
  ],
  "ideas": [
   {
    "label": "Definition",
    "text": "the abuse of entrusted power for private gain — bribery, embezzlement, nepotism; petty and grand."
   },
   {
    "label": "Harms",
    "text": "wasted public money, inequality, less investment, lost trust in the law and the state."
   },
   {
    "label": "Measures",
    "text": "independent courts, free press, transparency, digital services; Georgia's police reform (2004)."
   },
   {
    "label": "Uzbekistan",
    "text": "Anti-Corruption Agency (2020), online public services; honesty must become normal."
   }
  ],
  "gloss": {
   "a": "bitta, bir (artikl)",
   "driver": "haydovchi",
   "is": "bo‘lmoq (…dir)",
   "stopped": "to‘xtatmoq; to‘xtamoq",
   "by": "tomonidan; yonida",
   "police": "politsiya",
   "officer": "xodim, ofitser",
   "and": "va",
   "pays": "to‘lamoq",
   "small": "kichik",
   "sum": "summa",
   "to": "…ga",
   "avoid": "qochmoq, oldini olmoq",
   "fine": "yaxshi, joyida",
   "company": "kompaniya",
   "gives": "bermoq",
   "gift": "sovg‘a",
   "an": "bitta, bir (artikl)",
   "official": "rasmiy",
   "win": "g‘alaba qozonmoq",
   "government": "hukumat",
   "contract": "shartnoma",
   "parent": "ota-ona",
   "get": "olmoq; bo‘lib qolmoq",
   "their": "ularning",
   "child": "bola",
   "into": "ichiga",
   "good": "yaxshi",
   "school": "maktab",
   "all": "hamma, barcha",
   "these": "bular",
   "are": "bo‘lmoq (…dir)",
   "examples": "misol",
   "of": "…ning",
   "corruption": "korrupsiya",
   "the": "(aniq artikl)",
   "abuse": "suiiste’mol qilmoq, zo‘ravonlik",
   "entrusted": "ishonib topshirilgan",
   "power": "kuch, hokimiyat",
   "for": "uchun",
   "private": "shaxsiy, maxfiy",
   "gain": "manfaat",
   "it": "u (narsa)",
   "may": "…ishi mumkin",
   "seem": "ko‘rinmoq",
   "like": "kabi; yoqtirmoq",
   "thing": "narsa",
   "in": "…da, ichida",
   "each": "har bir",
   "individual": "alohida shaxs",
   "case": "holat",
   "but": "lekin",
   "together": "birga",
   "has": "ega bo‘lmoq",
   "enormous": "ulkan",
   "costs": "turmoq (narxda) / narx",
   "society": "jamiyat",
   "takes": "olmoq",
   "many": "ko‘p",
   "forms": "shakl; tur",
   "bribery": "poraxo‘rlik",
   "means": "anglatmoq",
   "offering": "taklif qilmoq",
   "or": "yoki",
   "accepting": "qabul qilmoq",
   "money": "pul",
   "gifts": "sovg‘a",
   "exchange": "almashtirish",
   "favour": "yaxshilik, iltifot",
   "embezzlement": "o‘zlashtirish (davlat pulini)",
   "stealing": "o‘g‘irlamoq",
   "that": "u; bu; …ki",
   "person": "odam, shaxs",
   "been": "bo‘lgan",
   "trusted": "ishonmoq / ishonch",
   "manage": "boshqarmoq",
   "example": "misol",
   "public": "jamoatchilik; ommaviy",
   "funds": "mablag‘ bilan ta’minlamoq",
   "nepotism": "qarindosh-urug‘chilik",
   "giving": "bermoq",
   "jobs": "ish",
   "contracts": "shartnoma",
   "relatives": "qarindosh",
   "friends": "do‘st",
   "instead": "o‘rniga",
   "best": "eng yaxshi",
   "candidates": "nomzod",
   "can": "…a olmoq",
   "be": "bo‘lmoq (…dir)",
   "petty": "mayda",
   "involving": "o‘z ichiga olmoq, jalb qilmoq",
   "sums": "summa",
   "daily": "kunlik",
   "life": "hayot",
   "grand": "yirik",
   "powerful": "kuchli",
   "politicians": "siyosatchi",
   "huge": "ulkan",
   "amounts": "miqdor",
   "why": "nega",
   "so": "shuning uchun; shunday",
   "harmful": "zararli",
   "first": "birinchi; avval",
   "wastes": "isrof qilmoq / chiqindi",
   "when": "qachon; …ganda",
   "go": "bormoq",
   "companies": "kompaniya",
   "pay": "to‘lamoq",
   "bribes": "pora",
   "rather": "ancha; afzal ko‘rmoq",
   "than": "…dan (ko‘ra)",
   "those": "ular, o‘shalar",
   "offer": "taklif qilmoq",
   "quality": "sifat",
   "roads": "yo‘l",
   "built": "qurdi",
   "badly": "yomon tarzda",
   "hospitals": "kasalxona",
   "lack": "yetishmaslik, kamlik",
   "equipment": "jihoz, uskuna",
   "schools": "maktab",
   "teachers": "o‘qituvchi",
   "second": "ikkinchi; soniya",
   "increases": "oshish",
   "inequality": "tengsizlik",
   "because": "chunki",
   "poor": "kambag‘al",
   "people": "odamlar",
   "who": "kim",
   "cannot": "…a olmaydi",
   "afford": "pul yetkazmoq (xarid uchun)",
   "excluded": "chetlatilgan",
   "from": "…dan",
   "services": "xizmat",
   "they": "ular",
   "entitled": "huquq bermoq",
   "third": "uchinchi",
   "discourages": "ko‘nglini sovutmoq",
   "investment": "sarmoya",
   "foreign": "chet elga oid",
   "less": "kamroq",
   "willing": "tayyor, xohishli",
   "invest": "sarmoya kiritmoq",
   "country": "mamlakat",
   "where": "qayerda",
   "rules": "qoida",
   "bought": "sotib oldi",
   "finally": "nihoyat; oxir-oqibat",
   "perhaps": "ehtimol",
   "most": "eng ko‘p; ko‘pchilik",
   "seriously": "jiddiy",
   "destroys": "vayron qilmoq",
   "trust": "ishonmoq / ishonch",
   "believe": "ishonmoq",
   "officials": "rasmiy",
   "judges": "sudyalar",
   "corrupt": "korrupsiyalashgan; poraxo‘r",
   "lose": "yo‘qotmoq",
   "faith": "ishonch",
   "law": "qonun",
   "state": "shtat; davlat",
   "itself": "o‘zini",
   "difficult": "qiyin",
   "measure": "o‘lchamoq",
   "happens": "sodir bo‘lmoq",
   "secret": "sir",
   "organisation": "tashkilot",
   "transparency": "shaffoflik",
   "international": "xalqaro",
   "publishes": "nashr etmoq",
   "perceptions": "tasavvur, idrok",
   "index": "ko‘rsatkich; mundarija",
   "every": "har bir",
   "year": "yil",
   "ranking": "daraja",
   "countries": "mamlakat",
   "zero": "nol",
   "highly": "baland",
   "one": "bir",
   "hundred": "yuz",
   "very": "juda",
   "clean": "toza; tozalamoq",
   "according": "(according to — …ga ko‘ra)",
   "how": "qanday; qancha",
   "experts": "mutaxassis",
   "business": "biznes, tijorat",
   "sector": "sektor; soha",
   "such": "shunday",
   "as": "…dek; sifatida",
   "denmark": "Daniya",
   "finland": "Finlandiya",
   "new": "yangi",
   "zealand": "Zelandiya",
   "usually": "odatda",
   "score": "ochko to‘plamoq / hisob, natija",
   "highest": "baland",
   "no": "yo‘q; hech",
   "achieves": "erishmoq, amalga oshirmoq",
   "perfect": "mukammal",
   "what": "nima",
   "works": "ishlamoq; ish",
   "against": "qarshi",
   "experience": "boshdan kechirmoq / tajriba",
   "suggests": "taklif qilmoq",
   "several": "bir nechta",
   "measures": "o‘lchamoq",
   "needed": "kerak bo‘lmoq",
   "independent": "mustaqil",
   "courts": "sud",
   "free": "bepul; bo‘sh",
   "press": "matbuot",
   "help": "yordam bermoq; yordam",
   "expose": "fosh qilmoq",
   "punish": "jazolamoq",
   "behaviour": "xulq-atvor",
   "makes": "qilmoq, yasamoq",
   "harder": "qiyin; qattiq",
   "hide": "yashirmoq; berkinmoq",
   "publishing": "nashr etmoq",
   "budgets": "byudjet",
   "online": "onlayn, internetda",
   "allows": "ruxsat bermoq",
   "citizens": "fuqaro",
   "journalists": "jurnalist",
   "check": "tekshirmoq",
   "spent": "sarfladi",
   "digital": "raqamli",
   "reduce": "kamaytirmoq",
   "face": "yuz; duch kelmoq",
   "contact": "bog‘lanmoq / aloqa",
   "between": "orasida",
   "removing": "olib tashlamoq",
   "opportunities": "imkoniyat",
   "georgia": "Gruziya",
   "often": "tez-tez",
   "cited": "misol keltirmoq",
   "dismissed": "ishdan bo‘shatmoq",
   "its": "uning",
   "entire": "butun",
   "traffic": "transport harakati, tirbandlik",
   "force": "majburlamoq",
   "which": "qaysi",
   "was": "edi",
   "widely": "engli; keng",
   "seen": "ko‘rilgan",
   "replaced": "almashtirmoq",
   "with": "bilan",
   "better": "yaxshiroq",
   "paid": "to‘ladi",
   "quickly": "tez",
   "changing": "o‘zgarmoq; o‘zgarish",
   "opinion": "fikr",
   "uzbekistan": "O‘zbekiston",
   "also": "ham, shuningdek",
   "taken": "olingan",
   "steps": "qadam",
   "this": "bu",
   "direction": "yo‘nalish",
   "created": "yaratmoq",
   "anti": "qarshi",
   "agency": "agentlik",
   "registering": "ro‘yxatdan o‘tkazmoq",
   "applying": "ariza bermoq",
   "documents": "hujjat",
   "now": "hozir",
   "accessed": "kirish imkoniyati",
   "through": "orqali",
   "portals": "portal",
   "laws": "qonun",
   "technology": "texnologiya",
   "important": "muhim",
   "end": "oxir",
   "only": "faqat",
   "disappears": "g‘oyib bo‘lmoq",
   "ordinary": "oddiy",
   "refuse": "rad etmoq",
   "accept": "qabul qilmoq",
   "honesty": "halollik",
   "becomes": "bo‘lib qolmoq",
   "normal": "odatiy; normal",
   "expectation": "kutilma, umid",
   "exception": "istisno"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Nepotism means giving jobs to relatives or friends instead of the best candidates.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Corruption is easy to measure because it happens openly.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "In the Corruption Perceptions Index, zero means very clean.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Denmark has always had the highest score in the index.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Georgia dismissed its entire traffic police force in 2004.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "How does corruption increase inequality?",
    "options": [
     "It gives poor people more money.",
     "Poor people who cannot afford bribes are excluded from services.",
     "It creates more jobs."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "How do digital services help against corruption?",
    "options": [
     "They make services more expensive.",
     "They reduce face-to-face contact between citizens and officials.",
     "They punish corrupt officials."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Embezzlement means stealing money such as public ___ .",
    "answer": "funds"
   },
   {
    "type": "gap",
    "q": "Corruption destroys ___ in the law and the state.",
    "answer": "trust|faith"
   },
   {
    "type": "gap",
    "q": "Uzbekistan created an Anti-Corruption ___ in 2020.",
    "answer": "Agency"
   }
  ],
  "length": 471
 },
 {
  "n": 31,
  "week": 11,
  "topic": "Health",
  "title": "The power of the placebo",
  "gapWords": 2,
  "text": [
   "In a medical trial, a group of patients is given a pill that contains no active ingredient — just sugar or starch. Yet many of them report that they feel better: their pain decreases, they sleep better, their mood improves. This is the placebo effect, one of the most fascinating puzzles in medicine.",
   "The word \"placebo\" comes from Latin and means \"I shall please\". Doctors have long known that patients sometimes improve simply because they believe they are being treated. In 1955, the American doctor Henry Beecher published an influential paper, \"The Powerful Placebo\", which argued that a substantial proportion of patients responded to placebos. Although some of his figures were later criticised, the idea changed medical research.",
   "Today, new medicines are usually tested in randomised controlled trials. Patients are randomly divided into two groups: one receives the real drug, the other a placebo that looks exactly the same. Ideally, neither the patients nor the doctors know who has received which — a design known as \"double-blind\". A medicine is considered effective only if it works clearly better than the placebo. This is necessary because the placebo effect can be surprisingly strong.",
   "How can a sugar pill make someone feel better? Part of the explanation is expectation. When we expect to feel better, the brain can release natural painkillers, such as endorphins, and reduce the feeling of pain. Brain scans have shown real changes in brain activity in people responding to placebos. Conditioning also plays a role: if we have often felt better after taking a pill, the body may learn to respond to the act of taking a pill itself. The doctor's manner matters too. Patients who receive warm, confident and caring treatment often report better results. Even details such as price and colour can influence the effect: in some studies, more expensive placebos worked better than cheap ones.",
   "There is a dark side as well. The nocebo effect is the opposite: when people expect negative effects, they may experience them. Patients warned about possible side effects of a drug sometimes report those effects even when they are taking a placebo.",
   "Placebos work best for symptoms that the brain strongly influences, such as pain, nausea, tiredness and anxiety. They cannot cure infections, shrink tumours or repair broken bones. That is why it would be dangerous to replace real treatment with placebos.",
   "Surprisingly, placebos may work even when patients know they are taking them. In a 2010 study at Harvard, patients with irritable bowel syndrome who were openly given \"placebo pills\" reported greater improvement than patients who received no treatment. Researchers are now exploring how doctors can use the power of expectation honestly, for example by explaining treatments in a positive, encouraging way. The placebo effect reminds us that the mind and the body are more closely connected than we often think."
  ],
  "words": [
   {
    "en": "placebo",
    "uz": "platsebo"
   },
   {
    "en": "trial",
    "uz": "sinov"
   },
   {
    "en": "active ingredient",
    "uz": "faol modda"
   },
   {
    "en": "starch",
    "uz": "kraxmal"
   },
   {
    "en": "fascinating",
    "uz": "maftunkor, juda qiziq"
   },
   {
    "en": "puzzle",
    "uz": "jumboq"
   },
   {
    "en": "Latin",
    "uz": "lotin tili"
   },
   {
    "en": "influential",
    "uz": "ta’sirli"
   },
   {
    "en": "substantial",
    "uz": "ancha katta"
   },
   {
    "en": "randomised controlled trial",
    "uz": "tasodifiy nazoratli sinov"
   },
   {
    "en": "randomly",
    "uz": "tasodifan"
   },
   {
    "en": "double-blind",
    "uz": "ikki tomonlama yashirin"
   },
   {
    "en": "expectation",
    "uz": "kutish, umid"
   },
   {
    "en": "painkiller",
    "uz": "og‘riq qoldiruvchi"
   },
   {
    "en": "brain scan",
    "uz": "miya tasviri (skan)"
   },
   {
    "en": "conditioning",
    "uz": "shartli refleks hosil qilish"
   },
   {
    "en": "manner",
    "uz": "muomala, uslub"
   },
   {
    "en": "nocebo",
    "uz": "notsebo"
   },
   {
    "en": "side effect",
    "uz": "nojo‘ya ta’sir"
   },
   {
    "en": "nausea",
    "uz": "ko‘ngil aynishi"
   },
   {
    "en": "infection",
    "uz": "infeksiya"
   },
   {
    "en": "shrink",
    "uz": "kichraytirmoq"
   },
   {
    "en": "tumour",
    "uz": "o‘sma"
   },
   {
    "en": "irritable bowel syndrome",
    "uz": "ta’sirlangan ichak sindromi"
   }
  ],
  "marks": [
   {
    "f": "randomised controlled trials",
    "uz": "tasodifiy nazoratli sinov",
    "en": "randomised controlled trial"
   },
   {
    "f": "irritable bowel syndrome",
    "uz": "ta’sirlangan ichak sindromi",
    "en": "irritable bowel syndrome"
   },
   {
    "f": "active ingredient",
    "uz": "faol modda",
    "en": "active ingredient"
   },
   {
    "f": "double-blind",
    "uz": "ikki tomonlama yashirin",
    "en": "double-blind"
   },
   {
    "f": "conditioning",
    "uz": "shartli refleks hosil qilish",
    "en": "conditioning"
   },
   {
    "f": "side effects",
    "uz": "nojo‘ya ta’sir",
    "en": "side effect"
   },
   {
    "f": "fascinating",
    "uz": "maftunkor, juda qiziq",
    "en": "fascinating"
   },
   {
    "f": "influential",
    "uz": "ta’sirli",
    "en": "influential"
   },
   {
    "f": "substantial",
    "uz": "ancha katta",
    "en": "substantial"
   },
   {
    "f": "expectation",
    "uz": "kutish, umid",
    "en": "expectation"
   },
   {
    "f": "painkillers",
    "uz": "og‘riq qoldiruvchi",
    "en": "painkiller"
   },
   {
    "f": "brain scans",
    "uz": "miya tasviri (skan)",
    "en": "brain scan"
   },
   {
    "f": "infections",
    "uz": "infeksiya",
    "en": "infection"
   },
   {
    "f": "placebos",
    "uz": "platsebo",
    "en": "placebo"
   },
   {
    "f": "randomly",
    "uz": "tasodifan",
    "en": "randomly"
   },
   {
    "f": "placebo",
    "uz": "platsebo",
    "en": "placebo"
   },
   {
    "f": "puzzles",
    "uz": "jumboq",
    "en": "puzzle"
   },
   {
    "f": "tumours",
    "uz": "o‘sma",
    "en": "tumour"
   },
   {
    "f": "trials",
    "uz": "sinov",
    "en": "trial"
   },
   {
    "f": "starch",
    "uz": "kraxmal",
    "en": "starch"
   },
   {
    "f": "manner",
    "uz": "muomala, uslub",
    "en": "manner"
   },
   {
    "f": "nocebo",
    "uz": "notsebo",
    "en": "nocebo"
   },
   {
    "f": "nausea",
    "uz": "ko‘ngil aynishi",
    "en": "nausea"
   },
   {
    "f": "shrink",
    "uz": "kichraytirmoq",
    "en": "shrink"
   },
   {
    "f": "trial",
    "uz": "sinov",
    "en": "trial"
   },
   {
    "f": "latin",
    "uz": "lotin tili",
    "en": "Latin"
   }
  ],
  "ideas": [
   {
    "label": "What",
    "text": "patients feel better after a pill with no active ingredient because they expect to."
   },
   {
    "label": "Research",
    "text": "Henry Beecher (1955); randomised controlled, double-blind trials compare drugs with placebos."
   },
   {
    "label": "How",
    "text": "expectation releases natural painkillers; conditioning; the doctor's manner; price and colour."
   },
   {
    "label": "Limits",
    "text": "works for pain, nausea, anxiety — not infections or tumours; the nocebo effect; open-label placebos (Harvard, 2010)."
   }
  ],
  "gloss": {
   "in": "…da, ichida",
   "a": "bitta, bir (artikl)",
   "medical": "tibbiy",
   "trial": "sinov",
   "group": "guruh",
   "of": "…ning",
   "patients": "bemorlar",
   "is": "bo‘lmoq (…dir)",
   "given": "berilgan",
   "pill": "tabletka, dori",
   "that": "u; bu; …ki",
   "contains": "tarkibida bo‘lmoq",
   "no": "yo‘q; hech",
   "active": "faol",
   "ingredient": "tarkibiy qism, ingredient",
   "just": "shunchaki; hozirgina",
   "sugar": "shakar",
   "or": "yoki",
   "starch": "kraxmal",
   "yet": "hali; ammo",
   "many": "ko‘p",
   "them": "ularni",
   "report": "xabar bermoq",
   "they": "ular",
   "feel": "his qilmoq",
   "better": "yaxshiroq",
   "their": "ularning",
   "pain": "og‘riq",
   "decreases": "kamaymoq, kamaytirmoq / kamayish",
   "sleep": "uxlamoq; uyqu",
   "mood": "kayfiyat",
   "improves": "yaxshilamoq",
   "this": "bu",
   "the": "(aniq artikl)",
   "placebo": "platsebo",
   "effect": "ta’sir, natija",
   "one": "bir",
   "most": "eng ko‘p; ko‘pchilik",
   "fascinating": "maftunkor, juda qiziq",
   "puzzles": "jumboq",
   "medicine": "dori, tibbiyot",
   "word": "so‘z",
   "comes": "kelmoq",
   "from": "…dan",
   "latin": "lotin tili",
   "and": "va",
   "means": "anglatmoq",
   "i": "men",
   "shall": "…moqchiman (kelasi zamon)",
   "please": "xursand qilmoq",
   "doctors": "shifokor",
   "have": "ega bo‘lmoq",
   "long": "uzun; uzoq",
   "known": "ma’lum, taniqli",
   "sometimes": "ba’zan",
   "improve": "yaxshilamoq",
   "simply": "oddiygina",
   "because": "chunki",
   "believe": "ishonmoq",
   "are": "bo‘lmoq (…dir)",
   "being": "bo‘layotgan",
   "treated": "davolamoq",
   "american": "amerikalik",
   "doctor": "shifokor",
   "henry": "Genri (ism)",
   "beecher": "Bicher (familiya)",
   "published": "nashr etmoq",
   "an": "bitta, bir (artikl)",
   "influential": "ta’sirli",
   "paper": "qog‘oz; ilmiy maqola",
   "powerful": "kuchli",
   "which": "qaysi",
   "argued": "bahslashmoq",
   "substantial": "ancha katta",
   "proportion": "nisbat, ulush",
   "responded": "javob bermoq; munosabat bildirmoq",
   "to": "…ga",
   "placebos": "platsebo",
   "although": "garchi",
   "some": "ba’zi; biroz",
   "his": "uning",
   "figures": "raqam, ko‘rsatkich",
   "were": "edi",
   "later": "keyinroq",
   "criticised": "tanqid qilmoq",
   "idea": "g‘oya, fikr",
   "changed": "o‘zgarmoq; o‘zgarish",
   "research": "tadqiqot",
   "today": "bugun",
   "new": "yangi",
   "medicines": "dori, tibbiyot",
   "usually": "odatda",
   "tested": "test, sinov",
   "randomised": "tasodifiy taqsimlangan",
   "controlled": "nazorat",
   "trials": "sinov",
   "randomly": "tasodifan",
   "divided": "bo‘lmoq",
   "into": "ichiga",
   "two": "ikki",
   "groups": "guruh",
   "receives": "qabul qilmoq; olmoq",
   "real": "haqiqiy",
   "drug": "dori; giyohvand modda",
   "other": "boshqa",
   "looks": "ko‘rinadi",
   "exactly": "aniq",
   "same": "bir xil",
   "ideally": "ideal, mukammal",
   "neither": "ikkalasidan ham hech biri",
   "nor": "ham emas; na",
   "know": "bilmoq",
   "who": "kim",
   "has": "ega bo‘lmoq",
   "received": "qabul qilmoq; olmoq",
   "design": "loyihalashtirmoq / dizayn",
   "as": "…dek; sifatida",
   "double": "ikki baravar qilmoq",
   "blind": "ko‘r",
   "considered": "o‘ylab ko‘rmoq, hisobga olmoq",
   "effective": "samarali",
   "only": "faqat",
   "if": "agar",
   "it": "u (narsa)",
   "works": "ishlamoq; ish",
   "clearly": "aniq, tushunarli",
   "than": "…dan (ko‘ra)",
   "necessary": "zarur",
   "can": "…a olmoq",
   "be": "bo‘lmoq (…dir)",
   "surprisingly": "ajablanarli darajada",
   "strong": "kuchli",
   "how": "qanday; qancha",
   "make": "qilmoq, yasamoq",
   "someone": "kimdir",
   "part": "qism",
   "explanation": "tushuntirish",
   "expectation": "kutish, umid",
   "when": "qachon; …ganda",
   "we": "biz",
   "expect": "kutmoq",
   "brain": "miya",
   "release": "ozod qilmoq; chiqarmoq",
   "natural": "tabiiy",
   "painkillers": "og‘riq qoldiruvchi",
   "such": "shunday",
   "endorphins": "endorfinlar",
   "reduce": "kamaytirmoq",
   "feeling": "tuyg‘u, his",
   "scans": "sinchiklab ko‘rmoq; skaner qilmoq",
   "shown": "ko‘rsatilgan",
   "changes": "o‘zgarmoq; o‘zgarish",
   "activity": "faoliyat, mashg‘ulot",
   "people": "odamlar",
   "responding": "javob bermoq; munosabat bildirmoq",
   "conditioning": "shartli refleks hosil qilish",
   "also": "ham, shuningdek",
   "plays": "o‘ynamoq",
   "role": "rol; vazifa",
   "often": "tez-tez",
   "felt": "his qildi",
   "after": "keyin",
   "taking": "olmoq",
   "body": "tana",
   "may": "…ishi mumkin",
   "learn": "o‘rganmoq",
   "respond": "javob bermoq; munosabat bildirmoq",
   "act": "harakat qilmoq",
   "itself": "o‘zini",
   "doctor's": "shifokor",
   "manner": "muomala, uslub",
   "matters": "ahamiyatga ega bo‘lmoq",
   "too": "ham; juda (ortiqcha)",
   "receive": "qabul qilmoq; olmoq",
   "warm": "iliq",
   "confident": "o‘ziga ishonchli",
   "caring": "mashina",
   "treatment": "davolash",
   "results": "natijalar",
   "even": "hatto",
   "details": "tafsilot",
   "price": "narx",
   "colour": "rang",
   "influence": "ta’sir",
   "studies": "o‘qimoq; tadqiqot",
   "more": "ko‘proq",
   "expensive": "qimmat",
   "worked": "ishlamoq; ish",
   "cheap": "arzon",
   "ones": "bir",
   "there": "u yerda; (there is/are) bor",
   "dark": "qorong‘i",
   "side": "tomon, jamoa",
   "well": "yaxshi",
   "nocebo": "notsebo",
   "opposite": "qarama-qarshi",
   "negative": "salbiy",
   "effects": "ta’sir, natija",
   "experience": "boshdan kechirmoq / tajriba",
   "warned": "ogohlantirmoq",
   "about": "haqida; taxminan",
   "possible": "mumkin",
   "those": "ular, o‘shalar",
   "work": "ishlamoq; ish",
   "best": "eng yaxshi",
   "for": "uchun",
   "symptoms": "alomat",
   "strongly": "kuchli",
   "influences": "ta’sir",
   "nausea": "ko‘ngil aynishi",
   "tiredness": "charchoq",
   "anxiety": "tashvish",
   "cannot": "…a olmaydi",
   "cure": "davolamoq / davo",
   "infections": "infeksiya",
   "shrink": "kichraytirmoq",
   "tumours": "o‘sma",
   "repair": "ta’mirlamoq",
   "broken": "singan",
   "bones": "suyak",
   "why": "nega",
   "would": "…ardi",
   "dangerous": "xavfli",
   "replace": "almashtirmoq",
   "with": "bilan",
   "study": "o‘qimoq; tadqiqot",
   "at": "…da",
   "harvard": "Garvard",
   "irritable": "jahldor",
   "bowel": "ichak",
   "syndrome": "sindrom",
   "openly": "ochmoq; ochiq",
   "pills": "tabletka, dori",
   "reported": "xabar bermoq",
   "greater": "katta, ajoyib",
   "improvement": "yaxshilanish",
   "researchers": "tadqiqotchi",
   "now": "hozir",
   "exploring": "tadqiq qilmoq; o‘rganmoq",
   "use": "ishlatmoq",
   "power": "kuch, hokimiyat",
   "honestly": "halol",
   "example": "misol",
   "by": "tomonidan; yonida",
   "explaining": "tushuntirmoq",
   "treatments": "davolash",
   "positive": "ijobiy",
   "encouraging": "rag‘batlantirmoq",
   "way": "yo‘l; usul",
   "reminds": "eslatmoq",
   "us": "bizni",
   "mind": "fikr, xotira",
   "closely": "yopmoq",
   "connected": "ulamoq",
   "think": "o‘ylamoq"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "A placebo contains no active ingredient.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Henry Beecher published \"The Powerful Placebo\" in 1955.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "In a double-blind trial, the doctors know which patients receive the real drug.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Placebos can cure infections.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Most new medicines fail because of the placebo effect.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "What is the nocebo effect?",
    "options": [
     "a stronger placebo",
     "experiencing negative effects because you expect them",
     "a new type of medicine"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What did the 2010 study at Harvard find?",
    "options": [
     "Placebos only work when patients do not know.",
     "Patients openly given placebo pills reported greater improvement than patients with no treatment.",
     "Placebos made patients worse."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "The word \"placebo\" comes from ___ .",
    "answer": "Latin"
   },
   {
    "type": "gap",
    "q": "In some studies, more ___ placebos worked better than cheap ones.",
    "answer": "expensive"
   },
   {
    "type": "gap",
    "q": "Placebos work best for symptoms such as pain, ___ and anxiety.",
    "answer": "nausea"
   }
  ],
  "length": 469
 },
 {
  "n": 32,
  "week": 11,
  "topic": "Education",
  "title": "Boys and girls: together or apart?",
  "gapWords": 2,
  "text": [
   "In many countries, most children attend mixed schools, where boys and girls learn together. But single-sex schools, for only boys or only girls, still exist in many places, from private schools in the United Kingdom and Australia to state schools in South Korea and parts of the Middle East. Parents and educators have argued for decades about which system is better.",
   "Supporters of single-sex education make several arguments. They say that boys and girls develop at different speeds and may learn in different ways, so teaching can be adapted to them. Without the other sex in the classroom, they argue, students feel less pressure to impress others and can concentrate better on their studies. Some supporters believe that girls, in particular, benefit: in girls' schools, they may be more confident to speak in class and more likely to choose subjects such as physics, engineering and computer science, which are traditionally dominated by men. Similarly, boys in boys' schools may feel freer to choose art, music or languages without worrying about stereotypes.",
   "Supporters of mixed schools disagree. They argue that the real world is mixed, and that school should prepare young people to work and live with people of all genders. Learning together, they say, helps boys and girls develop respect, communication skills and healthy friendships. Some critics also worry that separating the sexes can actually strengthen stereotypes rather than reduce them, by suggesting that boys and girls are fundamentally different.",
   "What does the evidence say? Many single-sex schools appear near the top of league tables. But this does not prove that single-sex education causes better results. Many such schools are private or selective: they choose their students, often from wealthier families, and have more resources. When researchers compare similar students — with the same family background and previous results — the differences usually become very small or disappear. A large analysis published in 2014, which combined the results of studies involving more than 1.6 million students in twenty-one countries, found little or no advantage for single-sex schooling in most areas once these factors were taken into account.",
   "This suggests that what matters most is not whether a school is mixed or single-sex, but the quality of teaching, the expectations teachers have of their students and the culture of the school. A mixed school in which teachers encourage girls in science and boys in reading, and in which bullying and stereotypes are challenged, may offer the benefits that supporters of single-sex schools are looking for.",
   "The debate is unlikely to end soon, partly because it involves values as well as results. For some families, religious or cultural beliefs make single-sex schools the obvious choice. For others, a mixed environment is an essential part of education. Perhaps the best answer is that both types of school can succeed — or fail — depending on how they are run."
  ],
  "words": [
   {
    "en": "mixed school",
    "uz": "aralash maktab"
   },
   {
    "en": "single-sex school",
    "uz": "alohida jinsdagi maktab"
   },
   {
    "en": "educator",
    "uz": "pedagog"
   },
   {
    "en": "impress",
    "uz": "taassurot qoldirmoq"
   },
   {
    "en": "physics",
    "uz": "fizika"
   },
   {
    "en": "computer science",
    "uz": "informatika"
   },
   {
    "en": "separate",
    "uz": "ajratmoq"
   },
   {
    "en": "strengthen",
    "uz": "kuchaytirmoq"
   },
   {
    "en": "fundamentally",
    "uz": "tubdan"
   },
   {
    "en": "league table",
    "uz": "reyting jadvali"
   },
   {
    "en": "selective",
    "uz": "tanlab oladigan"
   },
   {
    "en": "resources",
    "uz": "resurslar"
   },
   {
    "en": "background",
    "uz": "kelib chiqish"
   },
   {
    "en": "previous",
    "uz": "avvalgi"
   },
   {
    "en": "bullying",
    "uz": "bezorilik"
   },
   {
    "en": "challenge",
    "uz": "qarshi chiqmoq"
   },
   {
    "en": "values",
    "uz": "qadriyatlar"
   },
   {
    "en": "religious",
    "uz": "diniy"
   },
   {
    "en": "succeed",
    "uz": "muvaffaqiyatga erishmoq"
   }
  ],
  "marks": [
   {
    "f": "single-sex schooling",
    "uz": "alohida jinsdagi maktab",
    "en": "single-sex school"
   },
   {
    "f": "single-sex schools",
    "uz": "alohida jinsdagi maktab",
    "en": "single-sex school"
   },
   {
    "f": "computer science",
    "uz": "informatika",
    "en": "computer science"
   },
   {
    "f": "mixed schools",
    "uz": "aralash maktab",
    "en": "mixed school"
   },
   {
    "f": "fundamentally",
    "uz": "tubdan",
    "en": "fundamentally"
   },
   {
    "f": "league tables",
    "uz": "reyting jadvali",
    "en": "league table"
   },
   {
    "f": "mixed school",
    "uz": "aralash maktab",
    "en": "mixed school"
   },
   {
    "f": "separating",
    "uz": "ajratmoq",
    "en": "separate"
   },
   {
    "f": "strengthen",
    "uz": "kuchaytirmoq",
    "en": "strengthen"
   },
   {
    "f": "background",
    "uz": "kelib chiqish",
    "en": "background"
   },
   {
    "f": "challenged",
    "uz": "qarshi chiqmoq",
    "en": "challenge"
   },
   {
    "f": "educators",
    "uz": "pedagog",
    "en": "educator"
   },
   {
    "f": "selective",
    "uz": "tanlab oladigan",
    "en": "selective"
   },
   {
    "f": "resources",
    "uz": "resurslar",
    "en": "resources"
   },
   {
    "f": "religious",
    "uz": "diniy",
    "en": "religious"
   },
   {
    "f": "previous",
    "uz": "avvalgi",
    "en": "previous"
   },
   {
    "f": "bullying",
    "uz": "bezorilik",
    "en": "bullying"
   },
   {
    "f": "impress",
    "uz": "taassurot qoldirmoq",
    "en": "impress"
   },
   {
    "f": "physics",
    "uz": "fizika",
    "en": "physics"
   },
   {
    "f": "succeed",
    "uz": "muvaffaqiyatga erishmoq",
    "en": "succeed"
   },
   {
    "f": "values",
    "uz": "qadriyatlar",
    "en": "values"
   }
  ],
  "ideas": [
   {
    "label": "For single-sex schools",
    "text": "less pressure, better concentration, girls choose science and engineering, boys choose arts more freely."
   },
   {
    "label": "For mixed schools",
    "text": "the real world is mixed; respect, communication and friendships; separation may strengthen stereotypes."
   },
   {
    "label": "Evidence",
    "text": "top results often come from selective, wealthy schools; a 2014 analysis of 1.6 million students found little or no advantage."
   },
   {
    "label": "Conclusion",
    "text": "teaching quality, expectations and school culture matter most; values also shape the choice."
   }
  ],
  "gloss": {
   "in": "…da, ichida",
   "many": "ko‘p",
   "countries": "mamlakat",
   "most": "eng ko‘p; ko‘pchilik",
   "children": "bolalar",
   "attend": "qatnashmoq (darsga)",
   "mixed": "aralashtirmoq",
   "schools": "maktab",
   "where": "qayerda",
   "boys": "o‘g‘il bola",
   "and": "va",
   "girls": "qiz bola",
   "learn": "o‘rganmoq",
   "together": "birga",
   "but": "lekin",
   "single": "bitta, yagona",
   "sex": "jins",
   "for": "uchun",
   "only": "faqat",
   "or": "yoki",
   "still": "hali ham",
   "exist": "mavjud bo‘lmoq",
   "places": "joy",
   "from": "…dan",
   "private": "shaxsiy, maxfiy",
   "the": "(aniq artikl)",
   "united": "birlashgan",
   "kingdom": "qirollik",
   "australia": "Avstraliya",
   "to": "…ga",
   "state": "shtat; davlat",
   "south": "janub",
   "korea": "Koreya",
   "parts": "qism",
   "of": "…ning",
   "middle": "o‘rta; markaz",
   "east": "sharq",
   "parents": "ota-ona",
   "educators": "pedagog",
   "have": "ega bo‘lmoq",
   "argued": "bahslashmoq",
   "decades": "o‘n yillik",
   "about": "haqida; taxminan",
   "which": "qaysi",
   "system": "tizim",
   "is": "bo‘lmoq (…dir)",
   "better": "yaxshiroq",
   "supporters": "tarafdor",
   "education": "ta’lim",
   "make": "qilmoq, yasamoq",
   "several": "bir nechta",
   "arguments": "bahs, tortishuv",
   "they": "ular",
   "say": "aytmoq",
   "that": "u; bu; …ki",
   "develop": "rivojlanmoq",
   "at": "…da",
   "different": "turli; farqli",
   "speeds": "tezlik",
   "may": "…ishi mumkin",
   "ways": "yo‘l; usul",
   "so": "shuning uchun; shunday",
   "teaching": "o‘rgatmoq",
   "can": "…a olmoq",
   "be": "bo‘lmoq (…dir)",
   "adapted": "moslashmoq",
   "them": "ularni",
   "without": "…siz",
   "other": "boshqa",
   "classroom": "sinf xonasi",
   "argue": "bahslashmoq",
   "students": "o‘quvchi, talaba",
   "feel": "his qilmoq",
   "less": "kamroq",
   "pressure": "bosim, stress",
   "impress": "taassurot qoldirmoq",
   "others": "boshqa",
   "concentrate": "diqqatni jamlamoq",
   "on": "…da, ustida",
   "their": "ularning",
   "studies": "o‘qimoq; tadqiqot",
   "some": "ba’zi; biroz",
   "believe": "ishonmoq",
   "particular": "alohida; o‘ziga xos; talabchan",
   "benefit": "foyda ko‘rmoq / foyda",
   "more": "ko‘proq",
   "confident": "o‘ziga ishonchli",
   "speak": "gapirmoq",
   "class": "sinf; dars",
   "likely": "ehtimol",
   "choose": "tanlamoq",
   "subjects": "fan, mavzu",
   "such": "shunday",
   "as": "…dek; sifatida",
   "physics": "fizika",
   "engineering": "muhandis",
   "computer": "kompyuter",
   "science": "fan",
   "are": "bo‘lmoq (…dir)",
   "traditionally": "an’anaviy",
   "dominated": "hukmronlik qilmoq",
   "by": "tomonidan; yonida",
   "men": "erkaklar",
   "similarly": "xuddi shunday",
   "freer": "bepul; bo‘sh",
   "art": "san’at",
   "music": "musiqa",
   "languages": "til",
   "worrying": "xavotirlanmoq",
   "stereotypes": "stereotip, qolip",
   "disagree": "rozi bo‘lmaslik",
   "real": "haqiqiy",
   "world": "dunyo",
   "school": "maktab",
   "should": "…ishi kerak",
   "prepare": "tayyorlamoq",
   "young": "yosh",
   "people": "odamlar",
   "work": "ishlamoq; ish",
   "live": "yashamoq",
   "with": "bilan",
   "all": "hamma, barcha",
   "genders": "jins",
   "learning": "o‘rganmoq",
   "helps": "yordam bermoq; yordam",
   "respect": "hurmat qilmoq / hurmat",
   "communication": "muloqot, aloqa",
   "skills": "mahorat, ko‘nikma",
   "healthy": "sog‘lom",
   "friendships": "do‘stlik",
   "critics": "tanqidchi",
   "also": "ham, shuningdek",
   "worry": "xavotirlanmoq",
   "separating": "ajratmoq",
   "sexes": "jinslar",
   "actually": "aslida",
   "strengthen": "kuchaytirmoq",
   "rather": "ancha; afzal ko‘rmoq",
   "than": "…dan (ko‘ra)",
   "reduce": "kamaytirmoq",
   "suggesting": "taklif qilmoq",
   "fundamentally": "tubdan",
   "what": "nima",
   "does": "qilmoq",
   "evidence": "dalil",
   "appear": "ko‘rinmoq",
   "near": "yaqinida",
   "top": "ustki qism, tepa",
   "league": "liga",
   "tables": "stollar; jadvallar",
   "this": "bu",
   "not": "emas",
   "prove": "isbotlamoq",
   "causes": "sabab bo‘lmoq / sabab",
   "results": "natijalar",
   "selective": "tanlab oladigan",
   "often": "tez-tez",
   "wealthier": "badavlat, boy",
   "families": "oila",
   "resources": "resurslar",
   "when": "qachon; …ganda",
   "researchers": "tadqiqotchi",
   "compare": "solishtirmoq",
   "similar": "o‘xshash",
   "same": "bir xil",
   "family": "oila",
   "background": "kelib chiqish",
   "previous": "avvalgi",
   "differences": "farq",
   "usually": "odatda",
   "become": "bo‘lib qolmoq",
   "very": "juda",
   "small": "kichik",
   "disappear": "g‘oyib bo‘lmoq",
   "a": "bitta, bir (artikl)",
   "large": "katta",
   "analysis": "tahlil",
   "published": "nashr etmoq",
   "combined": "birlashtirmoq",
   "involving": "o‘z ichiga olmoq, jalb qilmoq",
   "million": "million",
   "twenty": "yigirma",
   "one": "bir",
   "found": "topdi",
   "little": "kichik; oz",
   "no": "yo‘q; hech",
   "advantage": "ustunlik",
   "schooling": "maktab ta’limi",
   "areas": "hudud, mintaqa",
   "once": "bir marta",
   "these": "bular",
   "factors": "omil",
   "were": "edi",
   "taken": "olingan",
   "into": "ichiga",
   "account": "hisob",
   "suggests": "taklif qilmoq",
   "matters": "ahamiyatga ega bo‘lmoq",
   "whether": "...mi yoki yo‘qmi",
   "quality": "sifat",
   "expectations": "kutilma, umid",
   "teachers": "o‘qituvchi",
   "culture": "madaniyat",
   "encourage": "rag‘batlantirmoq",
   "reading": "o‘qimoq",
   "bullying": "bezorilik",
   "challenged": "qarshi chiqmoq",
   "offer": "taklif qilmoq",
   "benefits": "foyda ko‘rmoq / foyda",
   "looking": "qaramoq",
   "debate": "bahs, munozara",
   "unlikely": "ehtimoli kam",
   "end": "oxir",
   "soon": "tez orada",
   "partly": "qisman",
   "because": "chunki",
   "it": "u (narsa)",
   "involves": "o‘z ichiga olmoq, jalb qilmoq",
   "values": "qadriyatlar",
   "well": "yaxshi",
   "religious": "diniy",
   "cultural": "madaniy",
   "beliefs": "ishonch",
   "obvious": "aniq, ravshan",
   "choice": "tanlov",
   "environment": "atrof-muhit",
   "an": "bitta, bir (artikl)",
   "essential": "zarur; muhim",
   "part": "qism",
   "perhaps": "ehtimol",
   "best": "eng yaxshi",
   "answer": "javob bermoq; javob",
   "both": "ikkalasi",
   "types": "tur",
   "succeed": "muvaffaqiyatga erishmoq",
   "fail": "yiqilmoq, muvaffaqiyatsizlikka uchramoq",
   "depending": "bog‘liq bo‘lmoq",
   "how": "qanday; qancha",
   "run": "yugurmoq"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Single-sex schools exist in South Korea.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Supporters of mixed schools say school should prepare students for a mixed world.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "The 2014 analysis found a large advantage for single-sex schools.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Most parents in the United Kingdom prefer single-sex schools.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Many single-sex schools are private or selective.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "Why does a high place in league tables not prove that single-sex education is better?",
    "options": [
     "League tables are always wrong.",
     "Many such schools choose their students and have more resources.",
     "Mixed schools do not take exams."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "According to the passage, what matters most?",
    "options": [
     "whether a school is mixed or single-sex",
     "the quality of teaching, expectations and school culture",
     "the size of the school"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Some critics worry that separating the sexes can strengthen ___ .",
    "answer": "stereotypes"
   },
   {
    "type": "gap",
    "q": "The 2014 analysis involved students in twenty-one ___ .",
    "answer": "countries"
   },
   {
    "type": "gap",
    "q": "For some families, ___ or cultural beliefs make single-sex schools the obvious choice.",
    "answer": "religious"
   }
  ],
  "length": 479
 },
 {
  "n": 33,
  "week": 11,
  "topic": "Environment",
  "title": "Stopping the desert",
  "gapWords": 2,
  "text": [
   "Every year, millions of hectares of land around the world lose their ability to grow plants. Soil becomes dry and poor, vegetation disappears and dust storms become more frequent. This process, known as desertification, does not mean that deserts are simply moving forward like waves of sand. It means that dry but productive land is being degraded, mainly by human activity and climate change.",
   "Drylands cover around forty percent of the Earth's land surface and are home to around two billion people. In these areas, the balance between people and nature is delicate. When forests are cut down for firewood, when too many animals graze the same pastures, when farmland is ploughed and irrigated badly, the soil loses its protective cover of plants. Wind and rain then carry the fertile top layer away. Higher temperatures and longer droughts make the problem worse. The consequences include food shortages, poverty and migration, as people are forced to leave land that can no longer feed them.",
   "Central Asia knows these dangers well. The Aral Sea, once one of the largest lakes in the world, shrank dramatically after the rivers that fed it were used to irrigate huge cotton fields during the Soviet period. Its dried seabed became a new desert, the Aralkum, and storms carry salt and dust from it across the region. Uzbekistan has responded by planting drought-resistant plants, especially saxaul, on large areas of the former seabed to hold the soil in place and reduce dust storms.",
   "In Africa, one of the most ambitious projects is the Great Green Wall, launched by the African Union in 2007. The original idea was to plant a wall of trees about eight thousand kilometres long across the Sahel, the dry region south of the Sahara, from Senegal in the west to Djibouti in the east. Over time, the project has become a broader programme to restore degraded land with trees, grasses and better farming, with the aim of restoring a hundred million hectares by 2030. Progress has been slower than hoped, partly because of conflict and limited funding, and many planted trees died because they were not cared for.",
   "Some of the greatest successes have come from simple, local methods. In Niger, farmers began to protect and manage the tree roots and young trees that grew naturally on their fields, instead of clearing them. This method, known as farmer-managed natural regeneration, has helped to bring trees back to millions of hectares at very low cost. In Burkina Faso, a farmer revived a traditional technique of digging small pits, called zaï, which collect rainwater and organic matter around seeds.",
   "These examples show that desertification is not inevitable. When local communities have the rights, knowledge and support to manage their land, they can turn degraded land green again. Stopping the desert is less about building walls and more about changing how people use the land."
  ],
  "words": [
   {
    "en": "hectare",
    "uz": "gektar"
   },
   {
    "en": "vegetation",
    "uz": "o‘simliklar"
   },
   {
    "en": "dust storm",
    "uz": "chang bo‘roni"
   },
   {
    "en": "desertification",
    "uz": "cho‘llanish"
   },
   {
    "en": "productive",
    "uz": "hosildor"
   },
   {
    "en": "degrade",
    "uz": "yaroqsiz holga keltirmoq"
   },
   {
    "en": "drylands",
    "uz": "qurg‘oqchil hududlar"
   },
   {
    "en": "delicate",
    "uz": "nozik"
   },
   {
    "en": "firewood",
    "uz": "o‘tin"
   },
   {
    "en": "graze",
    "uz": "o‘tlamoq"
   },
   {
    "en": "plough",
    "uz": "haydamoq (yerni)"
   },
   {
    "en": "irrigate",
    "uz": "sug‘ormoq"
   },
   {
    "en": "fertile",
    "uz": "unumdor"
   },
   {
    "en": "drought",
    "uz": "qurg‘oqchilik"
   },
   {
    "en": "shortage",
    "uz": "tanqislik"
   },
   {
    "en": "migration",
    "uz": "ko‘chish, migratsiya"
   },
   {
    "en": "seabed",
    "uz": "dengiz tubi"
   },
   {
    "en": "drought-resistant",
    "uz": "qurg‘oqchilikka chidamli"
   },
   {
    "en": "saxaul",
    "uz": "saksovul"
   },
   {
    "en": "ambitious",
    "uz": "katta maqsadli"
   },
   {
    "en": "restore",
    "uz": "tiklamoq"
   },
   {
    "en": "regeneration",
    "uz": "qayta tiklanish"
   },
   {
    "en": "revive",
    "uz": "qayta tiklamoq"
   },
   {
    "en": "pit",
    "uz": "chuqurcha"
   },
   {
    "en": "organic matter",
    "uz": "organik modda"
   },
   {
    "en": "inevitable",
    "uz": "muqarrar"
   }
  ],
  "marks": [
   {
    "f": "drought-resistant",
    "uz": "qurg‘oqchilikka chidamli",
    "en": "drought-resistant"
   },
   {
    "f": "desertification",
    "uz": "cho‘llanish",
    "en": "desertification"
   },
   {
    "f": "organic matter",
    "uz": "organik modda",
    "en": "organic matter"
   },
   {
    "f": "regeneration",
    "uz": "qayta tiklanish",
    "en": "regeneration"
   },
   {
    "f": "dust storms",
    "uz": "chang bo‘roni",
    "en": "dust storm"
   },
   {
    "f": "vegetation",
    "uz": "o‘simliklar",
    "en": "vegetation"
   },
   {
    "f": "productive",
    "uz": "hosildor",
    "en": "productive"
   },
   {
    "f": "inevitable",
    "uz": "muqarrar",
    "en": "inevitable"
   },
   {
    "f": "irrigated",
    "uz": "sug‘ormoq",
    "en": "irrigate"
   },
   {
    "f": "shortages",
    "uz": "tanqislik",
    "en": "shortage"
   },
   {
    "f": "migration",
    "uz": "ko‘chish, migratsiya",
    "en": "migration"
   },
   {
    "f": "ambitious",
    "uz": "katta maqsadli",
    "en": "ambitious"
   },
   {
    "f": "restoring",
    "uz": "tiklamoq",
    "en": "restore"
   },
   {
    "f": "hectares",
    "uz": "gektar",
    "en": "hectare"
   },
   {
    "f": "degraded",
    "uz": "yaroqsiz holga keltirmoq",
    "en": "degrade"
   },
   {
    "f": "drylands",
    "uz": "qurg‘oqchil hududlar",
    "en": "drylands"
   },
   {
    "f": "delicate",
    "uz": "nozik",
    "en": "delicate"
   },
   {
    "f": "firewood",
    "uz": "o‘tin",
    "en": "firewood"
   },
   {
    "f": "ploughed",
    "uz": "haydamoq (yerni)",
    "en": "plough"
   },
   {
    "f": "irrigate",
    "uz": "sug‘ormoq",
    "en": "irrigate"
   },
   {
    "f": "droughts",
    "uz": "qurg‘oqchilik",
    "en": "drought"
   },
   {
    "f": "fertile",
    "uz": "unumdor",
    "en": "fertile"
   },
   {
    "f": "drought",
    "uz": "qurg‘oqchilik",
    "en": "drought"
   },
   {
    "f": "restore",
    "uz": "tiklamoq",
    "en": "restore"
   },
   {
    "f": "revived",
    "uz": "qayta tiklamoq",
    "en": "revive"
   },
   {
    "f": "seabed",
    "uz": "dengiz tubi",
    "en": "seabed"
   },
   {
    "f": "saxaul",
    "uz": "saksovul",
    "en": "saxaul"
   },
   {
    "f": "graze",
    "uz": "o‘tlamoq",
    "en": "graze"
   },
   {
    "f": "pits",
    "uz": "chuqurcha",
    "en": "pit"
   }
  ],
  "ideas": [
   {
    "label": "What",
    "text": "productive dry land degraded by human activity and climate change; drylands are home to about two billion people."
   },
   {
    "label": "Causes",
    "text": "cutting trees, overgrazing, poor irrigation and ploughing, droughts and heat."
   },
   {
    "label": "Effects",
    "text": "food shortages, poverty, migration; the Aral Sea and the Aralkum desert."
   },
   {
    "label": "Solutions",
    "text": "saxaul planting in Uzbekistan, the Great Green Wall, farmer-managed natural regeneration in Niger, zaï pits; local communities are the key."
   }
  ],
  "gloss": {
   "every": "har bir",
   "year": "yil",
   "millions": "million",
   "of": "…ning",
   "hectares": "gektar",
   "land": "yer, quruqlik",
   "around": "atrofida",
   "the": "(aniq artikl)",
   "world": "dunyo",
   "lose": "yo‘qotmoq",
   "their": "ularning",
   "ability": "qobiliyat",
   "to": "…ga",
   "grow": "o‘smoq",
   "plants": "o‘simlik; ekmoq",
   "soil": "tuproq",
   "becomes": "bo‘lib qolmoq",
   "dry": "quruq",
   "and": "va",
   "poor": "kambag‘al",
   "vegetation": "o‘simliklar",
   "disappears": "g‘oyib bo‘lmoq",
   "dust": "chang",
   "storms": "bo‘ron",
   "become": "bo‘lib qolmoq",
   "more": "ko‘proq",
   "frequent": "tez-tez bo‘ladigan; muntazam",
   "this": "bu",
   "process": "jarayon",
   "known": "ma’lum, taniqli",
   "as": "…dek; sifatida",
   "desertification": "cho‘llanish",
   "does": "qilmoq",
   "not": "emas",
   "mean": "anglatmoq",
   "that": "u; bu; …ki",
   "deserts": "cho‘l",
   "are": "bo‘lmoq (…dir)",
   "simply": "oddiygina",
   "moving": "harakatlanmoq; ko‘chmoq",
   "forward": "oldinga",
   "like": "kabi; yoqtirmoq",
   "waves": "to‘lqin; qo‘l silkitmoq",
   "sand": "qum",
   "it": "u (narsa)",
   "means": "anglatmoq",
   "but": "lekin",
   "productive": "hosildor",
   "is": "bo‘lmoq (…dir)",
   "being": "bo‘layotgan",
   "degraded": "yaroqsiz holga keltirmoq",
   "mainly": "asosan",
   "by": "tomonidan; yonida",
   "human": "inson",
   "activity": "faoliyat, mashg‘ulot",
   "climate": "iqlim",
   "change": "o‘zgarmoq; o‘zgarish",
   "drylands": "qurg‘oqchil hududlar",
   "cover": "yopmoq",
   "forty": "qirq",
   "percent": "foiz",
   "earth's": "yer (sayyora)",
   "surface": "sirt; yuza",
   "home": "uy",
   "two": "ikki",
   "billion": "milliard",
   "people": "odamlar",
   "in": "…da, ichida",
   "these": "bular",
   "areas": "hudud, mintaqa",
   "balance": "muvozanat saqlamoq / muvozanat",
   "between": "orasida",
   "nature": "tabiat",
   "delicate": "nozik",
   "when": "qachon; …ganda",
   "forests": "o‘rmon",
   "cut": "kesmoq",
   "down": "pastga",
   "for": "uchun",
   "firewood": "o‘tin",
   "too": "ham; juda (ortiqcha)",
   "many": "ko‘p",
   "animals": "hayvon",
   "graze": "o‘tlamoq",
   "same": "bir xil",
   "pastures": "yaylov; o‘tlov",
   "farmland": "ekin maydoni",
   "ploughed": "haydamoq (yerni)",
   "irrigated": "sug‘ormoq",
   "badly": "yomon tarzda",
   "loses": "yo‘qotmoq",
   "its": "uning",
   "protective": "himoyalovchi",
   "wind": "shamol",
   "rain": "yomg‘ir",
   "then": "keyin; o‘shanda",
   "carry": "olib yurmoq, tashimoq",
   "fertile": "unumdor",
   "top": "ustki qism, tepa",
   "layer": "qatlam",
   "away": "uzoqqa",
   "higher": "baland",
   "temperatures": "harorat",
   "longer": "uzun; uzoq",
   "droughts": "qurg‘oqchilik",
   "make": "qilmoq, yasamoq",
   "problem": "muammo",
   "worse": "yomonroq",
   "consequences": "oqibat",
   "include": "o‘z ichiga olmoq",
   "food": "ovqat",
   "shortages": "tanqislik",
   "poverty": "qashshoqlik",
   "migration": "ko‘chish, migratsiya",
   "forced": "majburlamoq",
   "leave": "qoldirmoq; ketmoq",
   "can": "…a olmoq",
   "no": "yo‘q; hech",
   "feed": "oziqlantirmoq",
   "them": "ularni",
   "central": "markaziy",
   "asia": "Osiyo",
   "knows": "bilmoq",
   "dangers": "xavf",
   "well": "yaxshi",
   "aral": "Orol",
   "sea": "dengiz",
   "once": "bir marta",
   "one": "bir",
   "largest": "katta",
   "lakes": "ko‘l",
   "shrank": "qisqarib ketdi",
   "dramatically": "keskin ravishda",
   "after": "keyin",
   "rivers": "daryo",
   "fed": "boqdi, oziqlantirdi",
   "were": "edi",
   "used": "ishlatmoq",
   "irrigate": "sug‘ormoq",
   "huge": "ulkan",
   "cotton": "paxta, ip mato",
   "fields": "dala, maydon",
   "during": "davomida",
   "soviet": "sovet",
   "period": "davr, muddat",
   "dried": "quruq",
   "seabed": "dengiz tubi",
   "became": "bo‘lib qoldi",
   "a": "bitta, bir (artikl)",
   "new": "yangi",
   "desert": "cho‘l",
   "aralkum": "Orolqum",
   "salt": "tuz",
   "from": "…dan",
   "across": "bo‘ylab",
   "region": "hudud, mintaqa",
   "uzbekistan": "O‘zbekiston",
   "has": "ega bo‘lmoq",
   "responded": "javob bermoq; munosabat bildirmoq",
   "planting": "o‘simlik; ekmoq",
   "drought": "qurg‘oqchilik",
   "resistant": "chidamli",
   "especially": "ayniqsa",
   "saxaul": "saksovul",
   "on": "…da, ustida",
   "large": "katta",
   "former": "sobiq",
   "hold": "ushlab turmoq",
   "place": "joy",
   "reduce": "kamaytirmoq",
   "africa": "Afrika",
   "most": "eng ko‘p; ko‘pchilik",
   "ambitious": "katta maqsadli",
   "projects": "loyiha",
   "great": "katta, ajoyib",
   "green": "yashil",
   "wall": "devor",
   "launched": "ishga tushirmoq",
   "african": "Afrika (ga oid)",
   "union": "kasaba uyushmasi",
   "original": "asl; original",
   "idea": "g‘oya, fikr",
   "was": "edi",
   "plant": "o‘simlik; ekmoq",
   "trees": "daraxt",
   "about": "haqida; taxminan",
   "eight": "sakkiz",
   "thousand": "ming",
   "kilometres": "kilometr",
   "long": "uzun; uzoq",
   "sahel": "Sahel (mintaqa)",
   "south": "janub",
   "sahara": "Sahroi Kabir",
   "senegal": "Senegal",
   "west": "g‘arb",
   "djibouti": "Jibuti",
   "east": "sharq",
   "over": "ustida; …dan ortiq",
   "time": "vaqt; marta",
   "project": "loyiha",
   "broader": "keng",
   "programme": "dastur",
   "restore": "tiklamoq",
   "with": "bilan",
   "grasses": "maysa",
   "better": "yaxshiroq",
   "farming": "ferma",
   "aim": "maqsad",
   "restoring": "tiklamoq",
   "hundred": "yuz",
   "million": "million",
   "progress": "taraqqiyot",
   "been": "bo‘lgan",
   "slower": "sekin",
   "than": "…dan (ko‘ra)",
   "hoped": "umid qilingan",
   "partly": "qisman",
   "because": "chunki",
   "conflict": "mojaro; ziddiyat",
   "limited": "cheklamoq / chegara",
   "funding": "moliyalashtirish",
   "planted": "o‘simlik; ekmoq",
   "died": "vafot etmoq",
   "they": "ular",
   "cared": "mashina",
   "some": "ba’zi; biroz",
   "greatest": "katta, ajoyib",
   "successes": "muvaffaqiyat",
   "have": "ega bo‘lmoq",
   "come": "kelmoq",
   "simple": "oddiy",
   "local": "mahalliy",
   "methods": "usul",
   "niger": "Niger",
   "farmers": "dehqon",
   "began": "boshladi",
   "protect": "himoya qilmoq",
   "manage": "boshqarmoq",
   "tree": "daraxt",
   "roots": "ildizlar",
   "young": "yosh",
   "grew": "o‘sdi",
   "naturally": "tabiiy",
   "instead": "o‘rniga",
   "clearing": "tozalash (kesib)",
   "method": "usul",
   "farmer": "dehqon",
   "managed": "boshqarmoq",
   "natural": "tabiiy",
   "regeneration": "qayta tiklanish",
   "helped": "yordam bermoq; yordam",
   "bring": "olib kelmoq",
   "back": "orqaga; qaytib",
   "at": "…da",
   "very": "juda",
   "low": "past",
   "cost": "turmoq (narxda) / narx",
   "burkina": "Burkina",
   "faso": "Faso",
   "revived": "qayta tiklamoq",
   "traditional": "an’anaviy",
   "technique": "texnika, usul",
   "digging": "qazimoq",
   "small": "kichik",
   "pits": "chuqurcha",
   "called": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "zaï": "zai (chuqurcha usuli)",
   "which": "qaysi",
   "collect": "to‘plamoq",
   "rainwater": "yomg‘ir suvi",
   "organic": "organik",
   "matter": "ahamiyatga ega bo‘lmoq",
   "seeds": "urug‘",
   "examples": "misol",
   "show": "ko‘rsatmoq",
   "inevitable": "muqarrar",
   "communities": "jamoa, hamjamiyat",
   "rights": "huquqlar",
   "knowledge": "bilim",
   "support": "qo‘llab- quvvatlamoq / qo‘llab-quvvatlash",
   "turn": "burilmoq (turn off — o‘chirmoq)",
   "again": "yana",
   "stopping": "to‘xtatmoq; to‘xtamoq",
   "less": "kamroq",
   "building": "bino",
   "walls": "devor",
   "changing": "o‘zgarmoq; o‘zgarish",
   "how": "qanday; qancha",
   "use": "ishlatmoq"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Desertification means that deserts are moving forward like waves of sand.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Drylands are home to around two billion people.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "The Great Green Wall was launched by the African Union in 2007.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "All the trees planted for the Great Green Wall survived.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Saxaul is the fastest-growing tree in the world.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "Why did the Aral Sea shrink?",
    "options": [
     "because of a long drought",
     "because its rivers were used to irrigate cotton fields",
     "because of an earthquake"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What is farmer-managed natural regeneration?",
    "options": [
     "planting imported trees",
     "protecting and managing trees that grow naturally on fields",
     "building walls against sand"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "When too many animals ___ the same pastures, the soil loses its cover.",
    "answer": "graze"
   },
   {
    "type": "gap",
    "q": "The dried seabed of the Aral Sea became a new desert, the ___ .",
    "answer": "Aralkum"
   },
   {
    "type": "gap",
    "q": "Small pits called zaï collect rainwater and organic ___ around seeds.",
    "answer": "matter"
   }
  ],
  "length": 479
 },
 {
  "n": 34,
  "week": 12,
  "topic": "Technology",
  "title": "Is space exploration worth the money?",
  "gapWords": 2,
  "text": [
   "Every time a country launches an expensive space mission, the same question is asked: with so many problems on Earth — poverty, disease, climate change — should we really spend billions on exploring space? It is a question that divides opinion and makes a popular essay topic.",
   "Critics have a strong case. Space programmes are very expensive. A single large mission can cost billions of dollars, and the money could instead be used to build hospitals, schools or clean energy. Some critics point out that private space companies are now spending huge sums partly on prestige projects and space tourism for the very rich. There are also environmental concerns: rocket launches produce emissions, and the growing number of satellites is creating space debris.",
   "Supporters reply that the costs are smaller than many people think. NASA's budget, for example, is usually less than half of one percent of the total federal budget of the United States. More importantly, they argue, space exploration brings enormous practical benefits on Earth.",
   "Many of these benefits are so familiar that we forget they come from space. Weather satellites allow forecasters to predict storms and hurricanes days in advance, saving countless lives. Satellite navigation guides planes, ships, delivery drivers and smartphones. Earth observation satellites monitor deforestation, melting ice, crops, floods and droughts, providing much of the data scientists use to understand climate change. Satellites also carry television, internet and telephone signals to remote areas.",
   "Research for space missions has also led to technologies used in everyday life. The camera sensors in most mobile phones are based on technology developed at NASA's Jet Propulsion Laboratory. Memory foam, used in mattresses and pillows, was developed through research funded by NASA to improve aircraft seats. Water purification systems, scratch-resistant lens coatings and advances in medical imaging are among other examples. Because space is such a difficult environment, it forces engineers to invent lighter, stronger and more efficient solutions.",
   "There are less tangible benefits too. Space exploration inspires young people to study science and engineering. Images of the Earth from space, small and fragile against the darkness, have helped many people understand that we share one planet. International projects, such as the International Space Station, where astronauts from many countries have worked together for over two decades, show what cooperation can achieve.",
   "Some people also argue that, in the very long term, humanity may need to become able to live beyond the Earth, or at least to protect it from dangers such as asteroids. In 2022, NASA's DART mission deliberately crashed a spacecraft into a small asteroid and successfully changed its orbit — the first test of planetary defence.",
   "Perhaps the question is not whether we should explore space or solve problems on Earth, but how to make sure that space exploration helps us solve them. Most experts would agree that the choice is not \"either, or\" but a question of balance."
  ],
  "words": [
   {
    "en": "exploration",
    "uz": "tadqiq qilish"
   },
   {
    "en": "mission",
    "uz": "missiya"
   },
   {
    "en": "divide opinion",
    "uz": "fikrlarni ikkiga bo‘lmoq"
   },
   {
    "en": "prestige",
    "uz": "obro‘"
   },
   {
    "en": "space tourism",
    "uz": "kosmik turizm"
   },
   {
    "en": "debris",
    "uz": "chiqindilar, qoldiqlar"
   },
   {
    "en": "federal",
    "uz": "federal"
   },
   {
    "en": "forecaster",
    "uz": "ob-havo bashoratchisi"
   },
   {
    "en": "hurricane",
    "uz": "dovul"
   },
   {
    "en": "countless",
    "uz": "son-sanoqsiz"
   },
   {
    "en": "navigation",
    "uz": "navigatsiya"
   },
   {
    "en": "observation",
    "uz": "kuzatuv"
   },
   {
    "en": "deforestation",
    "uz": "o‘rmonlarni kesish"
   },
   {
    "en": "sensor",
    "uz": "sensor"
   },
   {
    "en": "propulsion",
    "uz": "harakatlantirish (dvigatel)"
   },
   {
    "en": "memory foam",
    "uz": "xotirali ko‘pik"
   },
   {
    "en": "mattress",
    "uz": "matras"
   },
   {
    "en": "purification",
    "uz": "tozalash"
   },
   {
    "en": "scratch-resistant",
    "uz": "tirnalishga chidamli"
   },
   {
    "en": "coating",
    "uz": "qoplama"
   },
   {
    "en": "imaging",
    "uz": "tasvirlash"
   },
   {
    "en": "tangible",
    "uz": "moddiy, sezilarli"
   },
   {
    "en": "inspire",
    "uz": "ilhomlantirmoq"
   },
   {
    "en": "fragile",
    "uz": "mo‘rt"
   },
   {
    "en": "astronaut",
    "uz": "astronavt"
   },
   {
    "en": "asteroid",
    "uz": "asteroid"
   },
   {
    "en": "deliberately",
    "uz": "ataylab"
   },
   {
    "en": "orbit",
    "uz": "orbita"
   },
   {
    "en": "planetary defence",
    "uz": "sayyorani himoya qilish"
   }
  ],
  "marks": [
   {
    "f": "scratch-resistant",
    "uz": "tirnalishga chidamli",
    "en": "scratch-resistant"
   },
   {
    "f": "planetary defence",
    "uz": "sayyorani himoya qilish",
    "en": "planetary defence"
   },
   {
    "f": "divides opinion",
    "uz": "fikrlarni ikkiga bo‘lmoq",
    "en": "divide opinion"
   },
   {
    "f": "space tourism",
    "uz": "kosmik turizm",
    "en": "space tourism"
   },
   {
    "f": "deforestation",
    "uz": "o‘rmonlarni kesish",
    "en": "deforestation"
   },
   {
    "f": "purification",
    "uz": "tozalash",
    "en": "purification"
   },
   {
    "f": "deliberately",
    "uz": "ataylab",
    "en": "deliberately"
   },
   {
    "f": "exploration",
    "uz": "tadqiq qilish",
    "en": "exploration"
   },
   {
    "f": "forecasters",
    "uz": "ob-havo bashoratchisi",
    "en": "forecaster"
   },
   {
    "f": "observation",
    "uz": "kuzatuv",
    "en": "observation"
   },
   {
    "f": "memory foam",
    "uz": "xotirali ko‘pik",
    "en": "memory foam"
   },
   {
    "f": "hurricanes",
    "uz": "dovul",
    "en": "hurricane"
   },
   {
    "f": "navigation",
    "uz": "navigatsiya",
    "en": "navigation"
   },
   {
    "f": "propulsion",
    "uz": "harakatlantirish (dvigatel)",
    "en": "propulsion"
   },
   {
    "f": "mattresses",
    "uz": "matras",
    "en": "mattress"
   },
   {
    "f": "astronauts",
    "uz": "astronavt",
    "en": "astronaut"
   },
   {
    "f": "countless",
    "uz": "son-sanoqsiz",
    "en": "countless"
   },
   {
    "f": "asteroids",
    "uz": "asteroid",
    "en": "asteroid"
   },
   {
    "f": "missions",
    "uz": "missiya",
    "en": "mission"
   },
   {
    "f": "prestige",
    "uz": "obro‘",
    "en": "prestige"
   },
   {
    "f": "coatings",
    "uz": "qoplama",
    "en": "coating"
   },
   {
    "f": "tangible",
    "uz": "moddiy, sezilarli",
    "en": "tangible"
   },
   {
    "f": "inspires",
    "uz": "ilhomlantirmoq",
    "en": "inspire"
   },
   {
    "f": "asteroid",
    "uz": "asteroid",
    "en": "asteroid"
   },
   {
    "f": "mission",
    "uz": "missiya",
    "en": "mission"
   },
   {
    "f": "federal",
    "uz": "federal",
    "en": "federal"
   },
   {
    "f": "sensors",
    "uz": "sensor",
    "en": "sensor"
   },
   {
    "f": "imaging",
    "uz": "tasvirlash",
    "en": "imaging"
   },
   {
    "f": "fragile",
    "uz": "mo‘rt",
    "en": "fragile"
   },
   {
    "f": "debris",
    "uz": "chiqindilar, qoldiqlar",
    "en": "debris"
   },
   {
    "f": "orbit",
    "uz": "orbita",
    "en": "orbit"
   }
  ],
  "ideas": [
   {
    "label": "Against",
    "text": "very expensive; money could fund hospitals, schools, clean energy; space tourism for the rich; emissions and debris."
   },
   {
    "label": "For",
    "text": "NASA spends under 0.5% of the US federal budget; weather forecasts, navigation, climate monitoring, communications."
   },
   {
    "label": "Spin-offs",
    "text": "phone camera sensors, memory foam, water purification, medical imaging."
   },
   {
    "label": "Wider benefits",
    "text": "inspiring young scientists, seeing one fragile planet, international cooperation, planetary defence (DART, 2022)."
   }
  ],
  "gloss": {
   "every": "har bir",
   "time": "vaqt; marta",
   "a": "bitta, bir (artikl)",
   "country": "mamlakat",
   "launches": "ishga tushirmoq",
   "an": "bitta, bir (artikl)",
   "expensive": "qimmat",
   "space": "bo‘sh joy; makon",
   "mission": "missiya",
   "the": "(aniq artikl)",
   "same": "bir xil",
   "question": "savol",
   "is": "bo‘lmoq (…dir)",
   "asked": "so‘ramoq",
   "with": "bilan",
   "so": "shuning uchun; shunday",
   "many": "ko‘p",
   "problems": "muammo",
   "on": "…da, ustida",
   "earth": "yer (sayyora)",
   "poverty": "qashshoqlik",
   "disease": "kasallik (tibbiy)",
   "climate": "iqlim",
   "change": "o‘zgarmoq; o‘zgarish",
   "should": "…ishi kerak",
   "we": "biz",
   "really": "haqiqiy",
   "spend": "sarflamoq",
   "billions": "milliard",
   "exploring": "tadqiq qilmoq; o‘rganmoq",
   "it": "u (narsa)",
   "that": "u; bu; …ki",
   "divides": "bo‘lmoq",
   "opinion": "fikr",
   "and": "va",
   "makes": "qilmoq, yasamoq",
   "popular": "mashhur, sevimli",
   "essay": "insho",
   "topic": "mavzu, tema",
   "critics": "tanqidchi",
   "have": "ega bo‘lmoq",
   "strong": "kuchli",
   "case": "holat",
   "programmes": "dasturlamoq / dastur",
   "are": "bo‘lmoq (…dir)",
   "very": "juda",
   "single": "bitta, yagona",
   "large": "katta",
   "can": "…a olmoq",
   "cost": "turmoq (narxda) / narx",
   "of": "…ning",
   "dollars": "dollar",
   "money": "pul",
   "could": "…a olardi",
   "instead": "o‘rniga",
   "be": "bo‘lmoq (…dir)",
   "used": "ishlatmoq",
   "to": "…ga",
   "build": "qurmoq",
   "hospitals": "kasalxona",
   "schools": "maktab",
   "or": "yoki",
   "clean": "toza; tozalamoq",
   "energy": "energiya",
   "some": "ba’zi; biroz",
   "point": "nuqta; point out — ta’kidlamoq",
   "out": "tashqariga",
   "private": "shaxsiy, maxfiy",
   "companies": "kompaniya",
   "now": "hozir",
   "spending": "sarflamoq",
   "huge": "ulkan",
   "sums": "yig‘indi; summa",
   "partly": "qisman",
   "prestige": "obro‘",
   "projects": "loyiha",
   "tourism": "turizm",
   "for": "uchun",
   "rich": "boy",
   "there": "u yerda; (there is/are) bor",
   "also": "ham, shuningdek",
   "environmental": "ekologik, atrof-muhit",
   "concerns": "tashvish; tashvishga solmoq",
   "rocket": "raketa",
   "produce": "ishlab chiqarmoq",
   "emissions": "chiqindi gaz, emissiya",
   "growing": "o‘smoq",
   "number": "raqam; son",
   "satellites": "sun’iy yo‘ldosh",
   "creating": "yaratmoq",
   "debris": "chiqindilar, qoldiqlar",
   "supporters": "tarafdor",
   "reply": "javob bermoq",
   "costs": "turmoq (narxda) / narx",
   "smaller": "kichik",
   "than": "…dan (ko‘ra)",
   "people": "odamlar",
   "think": "o‘ylamoq",
   "nasa's": "NASA (AQSh kosmik agentligi)",
   "budget": "byudjet, sarf-xarajat",
   "example": "misol",
   "usually": "odatda",
   "less": "kamroq",
   "half": "yarim",
   "one": "bir",
   "percent": "foiz",
   "total": "umumiy, jami",
   "federal": "federal",
   "united": "birlashgan",
   "states": "shtat; davlat",
   "more": "ko‘proq",
   "importantly": "muhim",
   "they": "ular",
   "argue": "bahslashmoq",
   "exploration": "tadqiq qilish",
   "brings": "olib kelmoq",
   "enormous": "ulkan",
   "practical": "amaliy, foydali",
   "benefits": "foyda ko‘rmoq / foyda",
   "these": "bular",
   "familiar": "tanish",
   "forget": "unutmoq",
   "come": "kelmoq",
   "from": "…dan",
   "weather": "ob-havo",
   "allow": "ruxsat bermoq",
   "forecasters": "ob-havo bashoratchisi",
   "predict": "bashorat qilmoq",
   "storms": "bo‘ron",
   "hurricanes": "dovul",
   "days": "kun",
   "in": "…da, ichida",
   "advance": "oldindan; ilgarilash",
   "saving": "qutqarib; tejash",
   "countless": "son-sanoqsiz",
   "lives": "hayot",
   "satellite": "sun’iy yo‘ldosh",
   "navigation": "navigatsiya",
   "guides": "yo‘naltiradi, boshqaradi",
   "planes": "samolyotlar",
   "ships": "kema",
   "delivery": "yetkazib berish",
   "drivers": "haydovchi",
   "smartphones": "smartfon",
   "observation": "kuzatuv",
   "monitor": "kuzatib bormoq",
   "deforestation": "o‘rmonlarni kesish",
   "melting": "eritmoq; erimoq",
   "ice": "muz",
   "crops": "ekinlar",
   "floods": "suv toshqini",
   "droughts": "qurg‘oqchilik",
   "providing": "ta’minlamoq; bermoq",
   "much": "ko‘p",
   "data": "ma’lumotlar",
   "scientists": "olim",
   "use": "ishlatmoq",
   "understand": "tushunmoq",
   "carry": "olib yurmoq, tashimoq",
   "television": "televizor",
   "internet": "internet",
   "telephone": "telefon",
   "signals": "signal, belgi",
   "remote": "olis, chekka",
   "areas": "hudud, mintaqa",
   "research": "tadqiqot",
   "missions": "missiya",
   "has": "ega bo‘lmoq",
   "led": "olib keldi; boshqargan",
   "technologies": "texnologiya",
   "everyday": "kundalik, oddiy",
   "life": "hayot",
   "camera": "kamera",
   "sensors": "sensor",
   "most": "eng ko‘p; ko‘pchilik",
   "mobile": "mobil; ko‘chma",
   "phones": "telefon",
   "based": "asos; asoslamoq",
   "technology": "texnologiya",
   "developed": "rivojlangan",
   "at": "…da",
   "jet": "reaktiv",
   "propulsion": "harakatlantirish (dvigatel)",
   "laboratory": "laboratoriya",
   "memory": "xotira",
   "foam": "ko‘pik",
   "mattresses": "matras",
   "pillows": "yostiq",
   "was": "edi",
   "through": "orqali",
   "funded": "mablag‘ bilan ta’minlamoq",
   "by": "tomonidan; yonida",
   "nasa": "NASA (AQSh kosmik agentligi)",
   "improve": "yaxshilamoq",
   "aircraft": "havo kemasi",
   "seats": "o‘rindiq",
   "water": "suv",
   "purification": "tozalash",
   "systems": "tizim",
   "scratch": "qashimoq",
   "resistant": "chidamli",
   "lens": "linza",
   "coatings": "qoplama",
   "advances": "oldindan; ilgarilash",
   "medical": "tibbiy",
   "imaging": "tasvirlash",
   "among": "orasida",
   "other": "boshqa",
   "examples": "misol",
   "because": "chunki",
   "such": "shunday",
   "difficult": "qiyin",
   "environment": "atrof-muhit",
   "forces": "majburlamoq",
   "engineers": "muhandis",
   "invent": "ixtiro qilmoq",
   "lighter": "yorug‘; yengil",
   "stronger": "kuchli",
   "efficient": "samarali",
   "solutions": "yechim",
   "tangible": "moddiy, sezilarli",
   "too": "ham; juda (ortiqcha)",
   "inspires": "ilhomlantirmoq",
   "young": "yosh",
   "study": "o‘qimoq; tadqiqot",
   "science": "fan",
   "engineering": "muhandis",
   "images": "rasm, tasvir",
   "small": "kichik",
   "fragile": "mo‘rt",
   "against": "qarshi",
   "darkness": "qorong‘ilik",
   "helped": "yordam bermoq; yordam",
   "share": "bo‘lishmoq",
   "planet": "sayyora",
   "international": "xalqaro",
   "as": "…dek; sifatida",
   "station": "stantsiya",
   "where": "qayerda",
   "astronauts": "astronavt",
   "countries": "mamlakat",
   "worked": "ishlamoq; ish",
   "together": "birga",
   "over": "ustida; …dan ortiq",
   "two": "ikki",
   "decades": "o‘n yillik",
   "show": "ko‘rsatmoq",
   "what": "nima",
   "cooperation": "hamkorlik",
   "achieve": "erishmoq, amalga oshirmoq",
   "long": "uzun; uzoq",
   "term": "muddat",
   "humanity": "insoniyat",
   "may": "…ishi mumkin",
   "need": "kerak bo‘lmoq",
   "become": "bo‘lib qolmoq",
   "able": "qodir",
   "live": "yashamoq",
   "beyond": "narigi tomonida, ...dan tashqari",
   "least": "eng kami",
   "protect": "himoya qilmoq",
   "dangers": "xavf",
   "asteroids": "asteroid",
   "dart": "DART (missiya nomi)",
   "deliberately": "ataylab",
   "crashed": "to‘qnashmoq, halokatga uchramoq",
   "spacecraft": "kosmik kema",
   "into": "ichiga",
   "asteroid": "asteroid",
   "successfully": "muvaffaqiyatli tarzda",
   "changed": "o‘zgarmoq; o‘zgarish",
   "its": "uning",
   "orbit": "orbita",
   "first": "birinchi; avval",
   "test": "test, sinov",
   "planetary": "sayyoraviy",
   "defence": "himoya",
   "perhaps": "ehtimol",
   "not": "emas",
   "whether": "...mi yoki yo‘qmi",
   "explore": "tadqiq qilmoq; o‘rganmoq",
   "solve": "hal qilmoq",
   "but": "lekin",
   "how": "qanday; qancha",
   "make": "qilmoq, yasamoq",
   "sure": "ishonchli, amin",
   "helps": "yordam bermoq; yordam",
   "us": "bizni",
   "them": "ularni",
   "experts": "mutaxassis",
   "would": "…ardi",
   "agree": "rozi bo‘lmoq",
   "choice": "tanlov",
   "either": "ikkalasidan biri; ham",
   "balance": "muvozanat saqlamoq / muvozanat"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "NASA's budget is usually less than half of one percent of the US federal budget.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Weather satellites help forecasters predict storms days in advance.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Memory foam was first developed to improve mattresses.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Most astronauts on the International Space Station have been American.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "The DART mission changed the orbit of a small asteroid.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "What do critics say about private space companies?",
    "options": [
     "They are cheaper than governments.",
     "They spend huge sums partly on prestige projects and space tourism.",
     "They produce no emissions."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What is the writer's conclusion?",
    "options": [
     "Space exploration should stop.",
     "It is a question of balance, not \"either, or\".",
     "Space is more important than Earth."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Camera sensors in mobile phones are based on technology from NASA's Jet ___ Laboratory.",
    "answer": "Propulsion"
   },
   {
    "type": "gap",
    "q": "Images of the Earth from space show it is small and ___ .",
    "answer": "fragile"
   },
   {
    "type": "gap",
    "q": "The DART mission was the first test of planetary ___ .",
    "answer": "defence"
   }
  ],
  "length": 479
 },
 {
  "n": 35,
  "week": 12,
  "topic": "Work",
  "title": "Free money for everyone?",
  "gapWords": 2,
  "text": [
   "Imagine that every month, the government sent every adult a fixed amount of money, whether they were rich or poor, working or unemployed, with no conditions attached. This is the idea of a universal basic income, or UBI. Once a utopian dream, it has become a serious subject of debate among economists and politicians around the world.",
   "Supporters give several reasons for a basic income. First, it could reduce poverty more simply than existing welfare systems, which are often complicated, expensive to run and full of gaps. Many people who are entitled to support never receive it because the process is too difficult, while others feel ashamed to ask. Second, a basic income could give people security in a changing job market. As automation and artificial intelligence replace some jobs, and more people work on short-term contracts, a regular income could protect them between jobs. Third, it would recognise valuable unpaid work, such as caring for children or elderly relatives. Finally, supporters argue that it would give people freedom: to retrain, start a business, or refuse a job with unfair conditions.",
   "Critics raise serious objections. The most obvious is cost. Paying a meaningful amount to every adult would be extremely expensive and would require much higher taxes or cuts to other public services. Critics also question the fairness of giving money to millionaires as well as to the poor. And many worry that people would stop working: if money comes without conditions, why take a difficult or boring job?",
   "Several experiments have tried to answer these questions. In Finland, from 2017 to 2018, two thousand unemployed people, chosen at random, received five hundred and sixty euros a month without conditions, even if they found a job. The results showed that participants worked slightly more days than a comparison group, and they reported significantly better well-being, less stress and more trust in other people and institutions. In Kenya, the charity GiveDirectly has been running a long-term study in which villagers receive regular cash payments; early results suggest that people used the money mainly for food, education and small businesses. Alaska has paid all residents an annual dividend from its oil revenues since 1982, and studies have found no significant fall in overall employment.",
   "However, these experiments have limits. Most were small, short or limited to certain groups, so they cannot show what would happen if a whole country introduced a permanent basic income, including how it would affect taxes, prices and the economy.",
   "For now, no country has introduced a full universal basic income. Some experts prefer related ideas, such as cash transfers targeted at poor families or a \"negative income tax\", which tops up low earnings. The debate is likely to grow as technology continues to change the world of work. At its heart is a fundamental question: what does a society owe its members, and what do they owe in return?"
  ],
  "words": [
   {
    "en": "fixed",
    "uz": "belgilangan"
   },
   {
    "en": "unemployed",
    "uz": "ishsiz"
   },
   {
    "en": "conditions attached",
    "uz": "shartlar qo‘yilgan"
   },
   {
    "en": "universal basic income",
    "uz": "umumiy asosiy daromad"
   },
   {
    "en": "utopian",
    "uz": "utopik, xayoliy"
   },
   {
    "en": "welfare",
    "uz": "ijtimoiy ta’minot"
   },
   {
    "en": "ashamed",
    "uz": "uyalgan"
   },
   {
    "en": "automation",
    "uz": "avtomatlashtirish"
   },
   {
    "en": "short-term",
    "uz": "qisqa muddatli"
   },
   {
    "en": "retrain",
    "uz": "qayta o‘qimoq"
   },
   {
    "en": "objection",
    "uz": "e’tiroz"
   },
   {
    "en": "meaningful",
    "uz": "salmoqli"
   },
   {
    "en": "cuts",
    "uz": "qisqartirishlar"
   },
   {
    "en": "millionaire",
    "uz": "millioner"
   },
   {
    "en": "at random",
    "uz": "tasodifiy tarzda"
   },
   {
    "en": "comparison group",
    "uz": "taqqoslash guruhi"
   },
   {
    "en": "institution",
    "uz": "muassasa"
   },
   {
    "en": "charity",
    "uz": "xayriya tashkiloti"
   },
   {
    "en": "cash",
    "uz": "naqd pul"
   },
   {
    "en": "dividend",
    "uz": "dividend"
   },
   {
    "en": "revenue",
    "uz": "daromad"
   },
   {
    "en": "overall",
    "uz": "umumiy"
   },
   {
    "en": "permanent",
    "uz": "doimiy"
   },
   {
    "en": "cash transfer",
    "uz": "pul o‘tkazmasi"
   },
   {
    "en": "targeted",
    "uz": "maqsadli"
   },
   {
    "en": "negative income tax",
    "uz": "salbiy daromad solig‘i"
   },
   {
    "en": "top up",
    "uz": "to‘ldirmoq"
   },
   {
    "en": "owe",
    "uz": "qarzdor bo‘lmoq"
   }
  ],
  "marks": [
   {
    "f": "universal basic income",
    "uz": "umumiy asosiy daromad",
    "en": "universal basic income"
   },
   {
    "f": "conditions attached",
    "uz": "shartlar qo‘yilgan",
    "en": "conditions attached"
   },
   {
    "f": "negative income tax",
    "uz": "salbiy daromad solig‘i",
    "en": "negative income tax"
   },
   {
    "f": "comparison group",
    "uz": "taqqoslash guruhi",
    "en": "comparison group"
   },
   {
    "f": "cash transfers",
    "uz": "pul o‘tkazmasi",
    "en": "cash transfer"
   },
   {
    "f": "millionaires",
    "uz": "millioner",
    "en": "millionaire"
   },
   {
    "f": "institutions",
    "uz": "muassasa",
    "en": "institution"
   },
   {
    "f": "unemployed",
    "uz": "ishsiz",
    "en": "unemployed"
   },
   {
    "f": "automation",
    "uz": "avtomatlashtirish",
    "en": "automation"
   },
   {
    "f": "short-term",
    "uz": "qisqa muddatli",
    "en": "short-term"
   },
   {
    "f": "objections",
    "uz": "e’tiroz",
    "en": "objection"
   },
   {
    "f": "meaningful",
    "uz": "salmoqli",
    "en": "meaningful"
   },
   {
    "f": "at random",
    "uz": "tasodifiy tarzda",
    "en": "at random"
   },
   {
    "f": "permanent",
    "uz": "doimiy",
    "en": "permanent"
   },
   {
    "f": "dividend",
    "uz": "dividend",
    "en": "dividend"
   },
   {
    "f": "revenues",
    "uz": "daromad",
    "en": "revenue"
   },
   {
    "f": "targeted",
    "uz": "maqsadli",
    "en": "targeted"
   },
   {
    "f": "utopian",
    "uz": "utopik, xayoliy",
    "en": "utopian"
   },
   {
    "f": "welfare",
    "uz": "ijtimoiy ta’minot",
    "en": "welfare"
   },
   {
    "f": "ashamed",
    "uz": "uyalgan",
    "en": "ashamed"
   },
   {
    "f": "retrain",
    "uz": "qayta o‘qimoq",
    "en": "retrain"
   },
   {
    "f": "charity",
    "uz": "xayriya tashkiloti",
    "en": "charity"
   },
   {
    "f": "overall",
    "uz": "umumiy",
    "en": "overall"
   },
   {
    "f": "tops up",
    "uz": "to‘ldirmoq",
    "en": "top up"
   },
   {
    "f": "fixed",
    "uz": "belgilangan",
    "en": "fixed"
   },
   {
    "f": "cuts",
    "uz": "qisqartirishlar",
    "en": "cuts"
   },
   {
    "f": "cash",
    "uz": "naqd pul",
    "en": "cash"
   },
   {
    "f": "owe",
    "uz": "qarzdor bo‘lmoq",
    "en": "owe"
   }
  ],
  "ideas": [
   {
    "label": "What",
    "text": "a fixed monthly payment to every adult, with no conditions."
   },
   {
    "label": "For",
    "text": "simpler poverty reduction, security as automation grows, recognition of unpaid care, freedom to retrain or start a business."
   },
   {
    "label": "Against",
    "text": "huge cost, higher taxes, money for millionaires, fear that people stop working."
   },
   {
    "label": "Evidence",
    "text": "Finland 2017–18 (slightly more work, better well-being), Kenya (GiveDirectly), Alaska's oil dividend since 1982; experiments are small and short."
   }
  ],
  "gloss": {
   "imagine": "tasavvur qilmoq",
   "that": "u; bu; …ki",
   "every": "har bir",
   "month": "oy",
   "the": "(aniq artikl)",
   "government": "hukumat",
   "sent": "yubordi",
   "adult": "katta yoshli odam",
   "a": "bitta, bir (artikl)",
   "fixed": "belgilangan",
   "amount": "miqdor",
   "of": "…ning",
   "money": "pul",
   "whether": "...mi yoki yo‘qmi",
   "they": "ular",
   "were": "edi",
   "rich": "boy",
   "or": "yoki",
   "poor": "kambag‘al",
   "working": "ishlamoq; ish",
   "unemployed": "ishsiz",
   "with": "bilan",
   "no": "yo‘q; hech",
   "conditions": "holat; shart",
   "attached": "biriktirmoq",
   "this": "bu",
   "is": "bo‘lmoq (…dir)",
   "idea": "g‘oya, fikr",
   "universal": "umumjahon, umumiy",
   "basic": "asosiy",
   "income": "daromad",
   "ubi": "UBI (umumiy asosiy daromad)",
   "once": "bir marta",
   "utopian": "utopik, xayoliy",
   "dream": "orzu, tush",
   "it": "u (narsa)",
   "has": "ega bo‘lmoq",
   "become": "bo‘lib qolmoq",
   "serious": "jiddiy",
   "subject": "fan, mavzu",
   "debate": "bahs, munozara",
   "among": "orasida",
   "economists": "iqtisodchi",
   "and": "va",
   "politicians": "siyosatchi",
   "around": "atrofida",
   "world": "dunyo",
   "supporters": "tarafdor",
   "give": "bermoq",
   "several": "bir nechta",
   "reasons": "sabab",
   "for": "uchun",
   "first": "birinchi; avval",
   "could": "…a olardi",
   "reduce": "kamaytirmoq",
   "poverty": "qashshoqlik",
   "more": "ko‘proq",
   "simply": "oddiygina",
   "than": "…dan (ko‘ra)",
   "existing": "mavjud bo‘lmoq",
   "welfare": "ijtimoiy ta’minot",
   "systems": "tizim",
   "which": "qaysi",
   "are": "bo‘lmoq (…dir)",
   "often": "tez-tez",
   "complicated": "murakkab",
   "expensive": "qimmat",
   "to": "…ga",
   "run": "yugurmoq",
   "full": "to‘la",
   "gaps": "farq, tafovut",
   "many": "ko‘p",
   "people": "odamlar",
   "who": "kim",
   "entitled": "huquq bermoq",
   "support": "qo‘llab- quvvatlamoq / qo‘llab-quvvatlash",
   "never": "hech qachon",
   "receive": "qabul qilmoq; olmoq",
   "because": "chunki",
   "process": "jarayon",
   "too": "ham; juda (ortiqcha)",
   "difficult": "qiyin",
   "while": "…ayotganda",
   "others": "boshqa",
   "feel": "his qilmoq",
   "ashamed": "uyalgan",
   "ask": "so‘ramoq",
   "second": "ikkinchi; soniya",
   "security": "xavfsizlik",
   "in": "…da, ichida",
   "changing": "o‘zgarmoq; o‘zgarish",
   "job": "ish",
   "market": "bozor",
   "as": "…dek; sifatida",
   "automation": "avtomatlashtirish",
   "artificial": "sun’iy",
   "intelligence": "aql-zakovat",
   "replace": "almashtirmoq",
   "some": "ba’zi; biroz",
   "jobs": "ish",
   "work": "ishlamoq; ish",
   "on": "…da, ustida",
   "short": "qisqa",
   "term": "muddat",
   "contracts": "shartnoma",
   "regular": "muntazam; odatiy",
   "protect": "himoya qilmoq",
   "them": "ularni",
   "between": "orasida",
   "third": "uchinchi",
   "would": "…ardi",
   "recognise": "tanimoq",
   "valuable": "qimmatli / foydali",
   "unpaid": "haq to‘lanmaydigan",
   "such": "shunday",
   "caring": "mashina",
   "children": "bolalar",
   "elderly": "yoshi katta odam",
   "relatives": "qarindosh",
   "finally": "nihoyat; oxir-oqibat",
   "argue": "bahslashmoq",
   "freedom": "erkinlik",
   "retrain": "qayta o‘qimoq",
   "start": "boshlamoq",
   "business": "biznes, tijorat",
   "refuse": "rad etmoq",
   "unfair": "adolatsiz",
   "critics": "tanqidchi",
   "raise": "ko‘tarmoq, oshirmoq",
   "objections": "e’tiroz",
   "most": "eng ko‘p; ko‘pchilik",
   "obvious": "aniq, ravshan",
   "cost": "turmoq (narxda) / narx",
   "paying": "to‘lamoq",
   "meaningful": "salmoqli",
   "be": "bo‘lmoq (…dir)",
   "extremely": "juda, haddan tashqari",
   "require": "talab qilmoq, zarur bo‘lmoq",
   "much": "ko‘p",
   "higher": "baland",
   "taxes": "soliq solmoq / soliq",
   "cuts": "qisqartirishlar",
   "other": "boshqa",
   "public": "jamoatchilik; ommaviy",
   "services": "xizmat",
   "also": "ham, shuningdek",
   "question": "savol",
   "fairness": "adolatlilik",
   "giving": "bermoq",
   "millionaires": "millioner",
   "well": "yaxshi",
   "worry": "xavotirlanmoq",
   "stop": "to‘xtatmoq; to‘xtamoq",
   "if": "agar",
   "comes": "kelmoq",
   "without": "…siz",
   "why": "nega",
   "take": "olmoq",
   "boring": "zerikarli",
   "experiments": "tajriba o‘tkazmoq / tajriba",
   "have": "ega bo‘lmoq",
   "tried": "harakat qilmoq",
   "answer": "javob bermoq; javob",
   "these": "bular",
   "questions": "savol",
   "finland": "Finlandiya",
   "from": "…dan",
   "two": "ikki",
   "thousand": "ming",
   "chosen": "tanlangan",
   "at": "…da",
   "random": "tasodifiy",
   "received": "qabul qilmoq; olmoq",
   "five": "besh",
   "hundred": "yuz",
   "sixty": "oltmish",
   "euros": "yevro",
   "even": "hatto",
   "found": "topdi",
   "results": "natijalar",
   "showed": "ko‘rsatmoq",
   "participants": "ishtirokchi",
   "worked": "ishlamoq; ish",
   "slightly": "ozgina",
   "days": "kun",
   "comparison": "taqqoslash",
   "group": "guruh",
   "reported": "xabar bermoq",
   "significantly": "sezilarli darajada",
   "better": "yaxshiroq",
   "being": "bo‘layotgan",
   "less": "kamroq",
   "stress": "stress, zo‘riqish",
   "trust": "ishonmoq / ishonch",
   "institutions": "muassasa",
   "kenya": "Keniya",
   "charity": "xayriya tashkiloti",
   "givedirectly": "GiveDirectly (xayriya)",
   "been": "bo‘lgan",
   "running": "yugurmoq",
   "long": "uzun; uzoq",
   "study": "o‘qimoq; tadqiqot",
   "villagers": "qishloq aholisi",
   "cash": "naqd pul",
   "payments": "to‘lov",
   "early": "erta",
   "suggest": "taklif qilmoq",
   "used": "ishlatmoq",
   "mainly": "asosan",
   "food": "ovqat",
   "education": "ta’lim",
   "small": "kichik",
   "businesses": "biznes, tijorat",
   "alaska": "Alyaska",
   "paid": "to‘ladi",
   "all": "hamma, barcha",
   "residents": "aholi, tura oluvchi",
   "an": "bitta, bir (artikl)",
   "annual": "yillik",
   "dividend": "dividend",
   "its": "uning",
   "oil": "neft; yog‘",
   "revenues": "daromad",
   "since": "…dan beri",
   "studies": "o‘qimoq; tadqiqot",
   "significant": "muhim, sezilarli",
   "fall": "yiqilmoq",
   "overall": "umumiy",
   "employment": "ish, band bo‘lish",
   "however": "biroq",
   "limits": "cheklamoq / chegara",
   "limited": "cheklamoq / chegara",
   "certain": "aniq, ishonchli",
   "groups": "guruh",
   "so": "shuning uchun; shunday",
   "cannot": "…a olmaydi",
   "show": "ko‘rsatmoq",
   "what": "nima",
   "happen": "sodir bo‘lmoq",
   "whole": "butun",
   "country": "mamlakat",
   "introduced": "tanishtirmoq",
   "permanent": "doimiy",
   "including": "o‘z ichiga olmoq",
   "how": "qanday; qancha",
   "affect": "ta’sir qilmoq",
   "prices": "narx",
   "economy": "iqtisodiyot",
   "now": "hozir",
   "experts": "mutaxassis",
   "prefer": "afzal ko‘rmoq",
   "related": "bog‘liq bo‘lmoq",
   "ideas": "g‘oya, fikr",
   "transfers": "o‘tkazmoq, ko‘chirmoq",
   "targeted": "maqsadli",
   "families": "oila",
   "negative": "salbiy",
   "tax": "soliq solmoq / soliq",
   "tops": "ustki qism, tepa",
   "up": "yuqoriga",
   "low": "past",
   "earnings": "daromad",
   "likely": "ehtimol",
   "grow": "o‘smoq",
   "technology": "texnologiya",
   "continues": "davom etmoq",
   "change": "o‘zgarmoq; o‘zgarish",
   "heart": "yurak",
   "fundamental": "asosiy; fundamental",
   "does": "qilmoq",
   "society": "jamiyat",
   "owe": "qarzdor bo‘lmoq",
   "members": "a’zo",
   "do": "qilmoq",
   "return": "qaytmoq"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "A universal basic income is paid only to poor people.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "In Finland, participants kept receiving the money even if they found a job.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Finnish participants worked much less than the comparison group.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Alaska has paid residents an annual dividend since 1982.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Most economists support a universal basic income.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "Why do many people entitled to support never receive it?",
    "options": [
     "They are too rich.",
     "The process is too difficult, or they feel ashamed.",
     "They live abroad."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why can the experiments not show what a national UBI would do?",
    "options": [
     "They were too expensive.",
     "They were small, short or limited to certain groups.",
     "Nobody reported the results."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "In Finland, two thousand unemployed people were chosen at ___ .",
    "answer": "random"
   },
   {
    "type": "gap",
    "q": "In Kenya, the charity ___ runs a long-term study.",
    "answer": "GiveDirectly"
   },
   {
    "type": "gap",
    "q": "A negative income tax tops up low ___ .",
    "answer": "earnings"
   }
  ],
  "length": 482
 },
 {
  "n": 36,
  "week": 12,
  "topic": "Crime",
  "title": "Ransomware: when data is held hostage",
  "gapWords": 2,
  "text": [
   "On a Friday in May 2017, staff in hospitals across England turned on their computers and saw a red message: their files had been encrypted, and they would only get them back if they paid a ransom in Bitcoin. Operations were cancelled, ambulances were diverted and thousands of appointments had to be rescheduled. The National Health Service was one of many victims of WannaCry, a ransomware attack that infected more than two hundred thousand computers in around one hundred and fifty countries within a few days.",
   "Ransomware is malicious software that holds a victim's data hostage: it blocks access to the data, usually by encrypting it, and demands payment to unlock it. Victims are typically given a deadline; if they do not pay, the price increases or the data is deleted. Many modern gangs use \"double extortion\": before encrypting files, they steal them and threaten to publish sensitive information unless the victim pays.",
   "Attackers usually get into systems in a few common ways. Phishing emails trick employees into opening an infected attachment or entering their password on a fake website. Weak or stolen passwords allow criminals to log in to remote access systems. Software vulnerabilities — security weaknesses that have not been fixed — allow malware to spread automatically. WannaCry spread so quickly because it exploited a weakness in older versions of Windows; Microsoft had released a security update two months earlier, but many organisations had not installed it.",
   "The targets range from individuals to entire cities. Hospitals, schools, local governments and companies are attractive because they depend heavily on their data and cannot afford long interruptions. In 2021, an attack on Colonial Pipeline, which carries fuel along the east coast of the United States, caused the company to shut down its pipeline for several days, leading to fuel shortages and panic buying. The company paid a ransom of several million dollars, though part of it was later recovered by the authorities.",
   "Should victims pay? Law enforcement agencies generally advise against it. Payment does not guarantee that the data will be returned, and it funds criminal groups, encouraging further attacks. However, when lives or entire businesses are at risk, some organisations feel they have no choice. Many cybercriminals operate from countries where they are unlikely to be arrested, which makes them difficult to catch.",
   "The best defence is prevention. Organisations should install security updates promptly, use strong passwords and two-factor authentication, and train staff to recognise phishing. Most importantly, they should make regular backups and store copies offline, so that if an attack happens, they can restore their data without paying. The same advice applies to individuals: update your phone and computer, be careful with attachments and keep copies of important files.",
   "WannaCry was eventually slowed down when a young security researcher discovered a \"kill switch\" in its code almost by accident. But the lesson remains: in a connected world, cybersecurity is not only a technical issue but a responsibility for everyone."
  ],
  "words": [
   {
    "en": "ransomware",
    "uz": "to‘lov talab qiluvchi zararli dastur"
   },
   {
    "en": "hostage",
    "uz": "garov"
   },
   {
    "en": "encrypt",
    "uz": "shifrlamoq"
   },
   {
    "en": "ransom",
    "uz": "to‘lov (garov puli)"
   },
   {
    "en": "Bitcoin",
    "uz": "Bitkoyn"
   },
   {
    "en": "divert",
    "uz": "yo‘nalishini o‘zgartirmoq"
   },
   {
    "en": "appointment",
    "uz": "qabul (uchrashuv vaqti)"
   },
   {
    "en": "reschedule",
    "uz": "vaqtini ko‘chirmoq"
   },
   {
    "en": "malicious",
    "uz": "zararli"
   },
   {
    "en": "deadline",
    "uz": "muddat"
   },
   {
    "en": "gang",
    "uz": "to‘da"
   },
   {
    "en": "extortion",
    "uz": "tovlamachilik"
   },
   {
    "en": "sensitive",
    "uz": "maxfiy, nozik"
   },
   {
    "en": "attachment",
    "uz": "ilova fayl"
   },
   {
    "en": "remote access",
    "uz": "masofaviy kirish"
   },
   {
    "en": "vulnerability",
    "uz": "zaiflik"
   },
   {
    "en": "malware",
    "uz": "zararli dastur"
   },
   {
    "en": "exploit",
    "uz": "foydalanmoq (zaiflikdan)"
   },
   {
    "en": "security update",
    "uz": "xavfsizlik yangilanishi"
   },
   {
    "en": "install",
    "uz": "o‘rnatmoq"
   },
   {
    "en": "interruption",
    "uz": "uzilish"
   },
   {
    "en": "pipeline",
    "uz": "quvur liniyasi"
   },
   {
    "en": "panic buying",
    "uz": "vahimali xarid"
   },
   {
    "en": "authorities",
    "uz": "hokimiyat organlari"
   },
   {
    "en": "law enforcement",
    "uz": "huquqni muhofaza qilish"
   },
   {
    "en": "guarantee",
    "uz": "kafolatlamoq"
   },
   {
    "en": "cybercriminal",
    "uz": "kiberjinoyatchi"
   },
   {
    "en": "prevention",
    "uz": "oldini olish"
   },
   {
    "en": "promptly",
    "uz": "darhol"
   },
   {
    "en": "backup",
    "uz": "zaxira nusxa"
   },
   {
    "en": "offline",
    "uz": "oflayn"
   },
   {
    "en": "kill switch",
    "uz": "o‘chirish tugmasi"
   },
   {
    "en": "cybersecurity",
    "uz": "kiberxavfsizlik"
   }
  ],
  "marks": [
   {
    "f": "security updates",
    "uz": "xavfsizlik yangilanishi",
    "en": "security update"
   },
   {
    "f": "vulnerabilities",
    "uz": "zaiflik",
    "en": "vulnerability"
   },
   {
    "f": "security update",
    "uz": "xavfsizlik yangilanishi",
    "en": "security update"
   },
   {
    "f": "law enforcement",
    "uz": "huquqni muhofaza qilish",
    "en": "law enforcement"
   },
   {
    "f": "cybercriminals",
    "uz": "kiberjinoyatchi",
    "en": "cybercriminal"
   },
   {
    "f": "remote access",
    "uz": "masofaviy kirish",
    "en": "remote access"
   },
   {
    "f": "interruptions",
    "uz": "uzilish",
    "en": "interruption"
   },
   {
    "f": "cybersecurity",
    "uz": "kiberxavfsizlik",
    "en": "cybersecurity"
   },
   {
    "f": "appointments",
    "uz": "qabul (uchrashuv vaqti)",
    "en": "appointment"
   },
   {
    "f": "panic buying",
    "uz": "vahimali xarid",
    "en": "panic buying"
   },
   {
    "f": "rescheduled",
    "uz": "vaqtini ko‘chirmoq",
    "en": "reschedule"
   },
   {
    "f": "attachments",
    "uz": "ilova fayl",
    "en": "attachment"
   },
   {
    "f": "authorities",
    "uz": "hokimiyat organlari",
    "en": "authorities"
   },
   {
    "f": "kill switch",
    "uz": "o‘chirish tugmasi",
    "en": "kill switch"
   },
   {
    "f": "ransomware",
    "uz": "to‘lov talab qiluvchi zararli dastur",
    "en": "ransomware"
   },
   {
    "f": "encrypting",
    "uz": "shifrlamoq",
    "en": "encrypt"
   },
   {
    "f": "attachment",
    "uz": "ilova fayl",
    "en": "attachment"
   },
   {
    "f": "prevention",
    "uz": "oldini olish",
    "en": "prevention"
   },
   {
    "f": "encrypted",
    "uz": "shifrlamoq",
    "en": "encrypt"
   },
   {
    "f": "malicious",
    "uz": "zararli",
    "en": "malicious"
   },
   {
    "f": "extortion",
    "uz": "tovlamachilik",
    "en": "extortion"
   },
   {
    "f": "sensitive",
    "uz": "maxfiy, nozik",
    "en": "sensitive"
   },
   {
    "f": "exploited",
    "uz": "foydalanmoq (zaiflikdan)",
    "en": "exploit"
   },
   {
    "f": "installed",
    "uz": "o‘rnatmoq",
    "en": "install"
   },
   {
    "f": "guarantee",
    "uz": "kafolatlamoq",
    "en": "guarantee"
   },
   {
    "f": "diverted",
    "uz": "yo‘nalishini o‘zgartirmoq",
    "en": "divert"
   },
   {
    "f": "deadline",
    "uz": "muddat",
    "en": "deadline"
   },
   {
    "f": "pipeline",
    "uz": "quvur liniyasi",
    "en": "pipeline"
   },
   {
    "f": "promptly",
    "uz": "darhol",
    "en": "promptly"
   },
   {
    "f": "hostage",
    "uz": "garov",
    "en": "hostage"
   },
   {
    "f": "bitcoin",
    "uz": "Bitkoyn",
    "en": "Bitcoin"
   },
   {
    "f": "malware",
    "uz": "zararli dastur",
    "en": "malware"
   },
   {
    "f": "install",
    "uz": "o‘rnatmoq",
    "en": "install"
   },
   {
    "f": "backups",
    "uz": "zaxira nusxa",
    "en": "backup"
   },
   {
    "f": "offline",
    "uz": "oflayn",
    "en": "offline"
   },
   {
    "f": "ransom",
    "uz": "to‘lov (garov puli)",
    "en": "ransom"
   },
   {
    "f": "gangs",
    "uz": "to‘da",
    "en": "gang"
   }
  ],
  "ideas": [
   {
    "label": "What",
    "text": "malicious software that encrypts data and demands a ransom; \"double extortion\" also threatens to publish data."
   },
   {
    "label": "How",
    "text": "phishing, weak passwords, unfixed software vulnerabilities (WannaCry, 2017 — 200,000+ computers, NHS)."
   },
   {
    "label": "Targets",
    "text": "hospitals, schools, cities, companies; Colonial Pipeline (2021) caused fuel shortages."
   },
   {
    "label": "Response",
    "text": "police advise not paying; prevention — updates, strong passwords, two-factor authentication, staff training, offline backups."
   }
  ],
  "gloss": {
   "on": "…da, ustida",
   "a": "bitta, bir (artikl)",
   "friday": "juma",
   "in": "…da, ichida",
   "may": "…ishi mumkin",
   "staff": "xodimlar",
   "hospitals": "kasalxona",
   "across": "bo‘ylab",
   "england": "Angliya",
   "turned": "burilmoq (turn off — o‘chirmoq)",
   "their": "ularning",
   "computers": "kompyuter",
   "and": "va",
   "saw": "ko‘rdi",
   "red": "qizil",
   "message": "xabar",
   "files": "fayl, hujjat",
   "had": "ega edi",
   "been": "bo‘lgan",
   "encrypted": "shifrlamoq",
   "they": "ular",
   "would": "…ardi",
   "only": "faqat",
   "get": "olmoq; bo‘lib qolmoq",
   "them": "ularni",
   "back": "orqaga; qaytib",
   "if": "agar",
   "paid": "to‘ladi",
   "ransom": "to‘lov (garov puli)",
   "bitcoin": "Bitkoyn",
   "operations": "operatsiyalar (jarrohlik)",
   "were": "edi",
   "cancelled": "bekor qilmoq",
   "ambulances": "tez yordam",
   "diverted": "yo‘nalishini o‘zgartirmoq",
   "thousands": "ming",
   "of": "…ning",
   "appointments": "qabul (uchrashuv vaqti)",
   "to": "…ga",
   "be": "bo‘lmoq (…dir)",
   "rescheduled": "vaqtini ko‘chirmoq",
   "the": "(aniq artikl)",
   "national": "milliy",
   "health": "sog‘liq",
   "service": "xizmat",
   "was": "edi",
   "one": "bir",
   "many": "ko‘p",
   "victims": "jabrlanganlar",
   "wannacry": "WannaCry (virus nomi)",
   "ransomware": "to‘lov talab qiluvchi zararli dastur",
   "attack": "hujum qilmoq",
   "that": "u; bu; …ki",
   "infected": "yuqtirmoq",
   "more": "ko‘proq",
   "than": "…dan (ko‘ra)",
   "two": "ikki",
   "hundred": "yuz",
   "thousand": "ming",
   "around": "atrofida",
   "fifty": "ellik",
   "countries": "mamlakat",
   "within": "ichida; davomida",
   "few": "oz",
   "days": "kun",
   "is": "bo‘lmoq (…dir)",
   "malicious": "zararli",
   "software": "dasturiy ta’minot",
   "holds": "ushlab turmoq",
   "victim's": "jabrlanuvchi",
   "data": "ma’lumotlar",
   "hostage": "garov",
   "it": "u (narsa)",
   "blocks": "to‘smoq; blok",
   "access": "kirish imkoniyati",
   "usually": "odatda",
   "by": "tomonidan; yonida",
   "encrypting": "shifrlamoq",
   "demands": "talab qilmoq",
   "payment": "to‘lov",
   "unlock": "qulfdan chiqarmoq",
   "are": "bo‘lmoq (…dir)",
   "typically": "odatiy, tipik",
   "given": "berilgan",
   "deadline": "muddat",
   "do": "qilmoq",
   "not": "emas",
   "pay": "to‘lamoq",
   "price": "narx",
   "increases": "oshish",
   "or": "yoki",
   "deleted": "o‘chirmoq",
   "modern": "zamonaviy",
   "gangs": "to‘da",
   "use": "ishlatmoq",
   "double": "ikki baravar qilmoq",
   "extortion": "tovlamachilik",
   "before": "oldin",
   "steal": "o‘g‘irlamoq",
   "threaten": "tahdid qilmoq",
   "publish": "nashr etmoq",
   "sensitive": "maxfiy, nozik",
   "information": "ma’lumot",
   "unless": "agar ... bo‘lmasa",
   "victim": "jabrlanuvchi",
   "pays": "to‘lamoq",
   "attackers": "hujumchilar",
   "into": "ichiga",
   "systems": "tizim",
   "common": "keng tarqalgan; odatiy",
   "ways": "yo‘l; usul",
   "phishing": "fishing (aldov xabarlar)",
   "emails": "elektron pochta",
   "trick": "hiyla; aldov",
   "employees": "xodim",
   "opening": "ochmoq; ochiq",
   "an": "bitta, bir (artikl)",
   "attachment": "ilova fayl",
   "entering": "kirmoq",
   "password": "parol",
   "fake": "soxta",
   "website": "veb-sayt",
   "weak": "kuchsiz",
   "stolen": "o‘g‘irlangan",
   "passwords": "parol",
   "allow": "ruxsat bermoq",
   "criminals": "jinoyatchi / jinoiy",
   "log": "yo‘g‘on yog‘och bo‘lagi",
   "remote": "olis, chekka",
   "vulnerabilities": "zaiflik",
   "security": "xavfsizlik",
   "weaknesses": "zaif jihat",
   "have": "ega bo‘lmoq",
   "fixed": "ta’mirlamoq",
   "malware": "zararli dastur",
   "spread": "tarqalish",
   "automatically": "avtomatik ravishda",
   "so": "shuning uchun; shunday",
   "quickly": "tez",
   "because": "chunki",
   "exploited": "foydalanmoq (zaiflikdan)",
   "weakness": "zaif jihat",
   "older": "eski; qari",
   "versions": "versiya",
   "windows": "derazalar; Windows (operatsion tizim)",
   "microsoft": "Microsoft",
   "released": "ozod qilmoq; chiqarmoq",
   "update": "yangilamoq; yangilik",
   "months": "oy",
   "earlier": "erta",
   "but": "lekin",
   "organisations": "tashkilot",
   "installed": "o‘rnatmoq",
   "targets": "maqsad, nishon",
   "range": "diapazon; qator",
   "from": "…dan",
   "individuals": "alohida shaxs",
   "entire": "butun",
   "cities": "shahar",
   "schools": "maktab",
   "local": "mahalliy",
   "governments": "hukumat",
   "companies": "kompaniya",
   "attractive": "jozibador",
   "depend": "bog‘liq bo‘lmoq",
   "heavily": "og‘ir",
   "cannot": "…a olmaydi",
   "afford": "pul yetkazmoq (xarid uchun)",
   "long": "uzun; uzoq",
   "interruptions": "uzilish",
   "colonial": "Colonial (kompaniya nomi)",
   "pipeline": "quvur liniyasi",
   "which": "qaysi",
   "carries": "olib yurmoq, tashimoq",
   "fuel": "yoqilg‘i",
   "along": "bo‘ylab",
   "east": "sharq",
   "coast": "sohil",
   "united": "birlashgan",
   "states": "shtat; davlat",
   "caused": "sabab bo‘lmoq / sabab",
   "company": "kompaniya",
   "shut": "yopmoq",
   "down": "pastga",
   "its": "uning",
   "for": "uchun",
   "several": "bir nechta",
   "leading": "olib kelmoq (lead to — …ga olib kelmoq)",
   "shortages": "tanqislik",
   "panic": "vahima",
   "buying": "sotib olmoq",
   "million": "million",
   "dollars": "dollar",
   "though": "garchi; bo‘lsa-da",
   "part": "qism",
   "later": "keyinroq",
   "recovered": "tuzalmoq, tiklanmoq",
   "authorities": "hokimiyat organlari",
   "should": "…ishi kerak",
   "law": "qonun",
   "enforcement": "ijro; nazorat",
   "agencies": "agentlik",
   "generally": "umuman olganda",
   "advise": "maslahat bermoq",
   "against": "qarshi",
   "does": "qilmoq",
   "guarantee": "kafolatlamoq",
   "will": "…adi (kelasi zamon)",
   "returned": "qaytmoq",
   "funds": "mablag‘ bilan ta’minlamoq",
   "criminal": "jinoyatchi / jinoiy",
   "groups": "guruh",
   "encouraging": "rag‘batlantirmoq",
   "further": "yanada; uzoqroq",
   "attacks": "hujum qilmoq",
   "however": "biroq",
   "when": "qachon; …ganda",
   "lives": "hayot",
   "businesses": "biznes, tijorat",
   "at": "…da",
   "risk": "xavf ostiga qo‘ymoq / xavf, tavakkal",
   "some": "ba’zi; biroz",
   "feel": "his qilmoq",
   "no": "yo‘q; hech",
   "choice": "tanlov",
   "cybercriminals": "kiberjinoyatchi",
   "operate": "boshqarmoq, ishlatmoq",
   "where": "qayerda",
   "unlikely": "ehtimoli kam",
   "arrested": "hibsga olmoq",
   "makes": "qilmoq, yasamoq",
   "difficult": "qiyin",
   "catch": "tutmoq, ushlamoq",
   "best": "eng yaxshi",
   "defence": "himoya",
   "prevention": "oldini olish",
   "install": "o‘rnatmoq",
   "updates": "yangilamoq; yangilik",
   "promptly": "darhol",
   "strong": "kuchli",
   "factor": "omil",
   "authentication": "autentifikatsiya",
   "train": "poyezd",
   "recognise": "tanimoq",
   "most": "eng ko‘p; ko‘pchilik",
   "importantly": "muhim",
   "make": "qilmoq, yasamoq",
   "regular": "muntazam; odatiy",
   "backups": "zaxira nusxa",
   "store": "do‘kon; saqlamoq",
   "copies": "nusxa ko‘chirmoq",
   "offline": "oflayn",
   "happens": "sodir bo‘lmoq",
   "can": "…a olmoq",
   "restore": "tiklamoq",
   "without": "…siz",
   "paying": "to‘lamoq",
   "same": "bir xil",
   "advice": "maslahat",
   "applies": "ariza bermoq",
   "your": "sening, sizning",
   "phone": "telefon",
   "computer": "kompyuter",
   "careful": "ehtiyotkor",
   "with": "bilan",
   "attachments": "ilova fayl",
   "keep": "saqlamoq",
   "important": "muhim",
   "eventually": "oxir-oqibat",
   "slowed": "sekin",
   "young": "yosh",
   "researcher": "tadqiqotchi",
   "discovered": "kashf qilmoq",
   "kill": "o‘ldirmoq",
   "switch": "almashtirmoq; o‘zgartirgich",
   "code": "kod",
   "almost": "deyarli",
   "accident": "tasodifiy hodisa, avariya",
   "lesson": "dars",
   "remains": "qolmoq",
   "connected": "ulamoq",
   "world": "dunyo",
   "cybersecurity": "kiberxavfsizlik",
   "technical": "texnik",
   "issue": "masala; muammo",
   "responsibility": "mas’uliyat",
   "everyone": "hamma"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "WannaCry infected more than two hundred thousand computers.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Microsoft had released a security update before the WannaCry attack.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "In double extortion, criminals only encrypt files.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Most ransomware victims pay the ransom.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Law enforcement agencies generally advise victims to pay.",
    "answer": "F"
   },
   {
    "type": "mc",
    "q": "Why are hospitals and schools attractive targets?",
    "options": [
     "They have the most money.",
     "They depend heavily on their data and cannot afford long interruptions.",
     "They never use passwords."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What is described as the most important protection?",
    "options": [
     "buying new computers",
     "making regular backups and storing copies offline",
     "paying quickly"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Victims are typically given a ___ to pay.",
    "answer": "deadline"
   },
   {
    "type": "gap",
    "q": "WannaCry exploited a weakness in older versions of ___ .",
    "answer": "Windows"
   },
   {
    "type": "gap",
    "q": "A security researcher discovered a ___ in WannaCry's code.",
    "answer": "kill switch"
   }
  ],
  "length": 489
 }
];

export default READING_B1;
