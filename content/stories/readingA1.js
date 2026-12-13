/**
 * Reading A1 (Jamshid, 2026-12-13): 36 original informational passages in the style of IELTS
 * Reading Passage 1 — Education, Technology, Environment, Health, Work, Crime and other useful topics —
 * so students learn about the world and gather ideas for their essays. 3 a week over 12 weeks.
 * Each passage: text, topic vocabulary (highlighted in the text: `marks`), an idea bank for essays,
 * `gloss` (an Uzbek meaning for every word, shown when the student taps it) and 10 questions:
 * True / False / Not Given (`answer` T | F | NG), multiple choice (`answer` = option index; the site
 * shuffles them) and sentence completion (typed; `answer` alternatives split by |).
 * 8/10 (80%) passes. The answers never leave the server.
 * Made by tools/reading/build.py from tools/reading/src/A1-*.txt — edit those, then build again.
 */
export const READING_A1 = [
 {
  "n": 1,
  "week": 1,
  "topic": "Health",
  "title": "Why do we need sleep?",
  "gapWords": 1,
  "text": [
   "Every night, we go to bed and sleep. But why? Scientists say that sleep is very important for the body and the brain.",
   "When we sleep, the body rests and grows. Children grow when they are asleep. The body also repairs itself at night. This is why people who are ill often sleep a lot.",
   "Sleep is important for the brain too. In the day, we learn many new things. At night, the brain keeps the important information and forgets the rest. So, sleep helps students remember their lessons.",
   "How much sleep do we need? Adults need seven to nine hours every night. Children need nine to twelve hours. Teenagers need eight to ten hours. But many teenagers sleep only six or seven hours, because they use their phones late at night.",
   "People who do not sleep enough feel tired and angry. They cannot think well, and they make mistakes. Here is some advice: go to bed at the same time every day, and put your phone away one hour before sleep."
  ],
  "words": [
   {
    "en": "scientist",
    "uz": "olim"
   },
   {
    "en": "brain",
    "uz": "miya"
   },
   {
    "en": "rest",
    "uz": "dam olmoq"
   },
   {
    "en": "repair",
    "uz": "tiklamoq, tuzatmoq"
   },
   {
    "en": "asleep",
    "uz": "uxlab yotgan"
   },
   {
    "en": "information",
    "uz": "ma’lumot"
   },
   {
    "en": "remember",
    "uz": "eslab qolmoq"
   },
   {
    "en": "adult",
    "uz": "katta yoshli odam"
   },
   {
    "en": "enough",
    "uz": "yetarli"
   },
   {
    "en": "advice",
    "uz": "maslahat"
   }
  ],
  "marks": [
   {
    "f": "information",
    "uz": "ma’lumot",
    "en": "information"
   },
   {
    "f": "scientists",
    "uz": "olim",
    "en": "scientist"
   },
   {
    "f": "remember",
    "uz": "eslab qolmoq",
    "en": "remember"
   },
   {
    "f": "repairs",
    "uz": "tiklamoq, tuzatmoq",
    "en": "repair"
   },
   {
    "f": "asleep",
    "uz": "uxlab yotgan",
    "en": "asleep"
   },
   {
    "f": "adults",
    "uz": "katta yoshli odam",
    "en": "adult"
   },
   {
    "f": "enough",
    "uz": "yetarli",
    "en": "enough"
   },
   {
    "f": "advice",
    "uz": "maslahat",
    "en": "advice"
   },
   {
    "f": "brain",
    "uz": "miya",
    "en": "brain"
   },
   {
    "f": "rests",
    "uz": "dam olmoq",
    "en": "rest"
   },
   {
    "f": "rest",
    "uz": "dam olmoq",
    "en": "rest"
   }
  ],
  "ideas": [
   {
    "label": "Why sleep is important",
    "text": "The body grows and repairs itself; the brain keeps new information."
   },
   {
    "label": "Problem",
    "text": "Many teenagers use phones late at night and sleep only six or seven hours."
   },
   {
    "label": "Result",
    "text": "Without enough sleep, people feel tired and angry and make mistakes."
   },
   {
    "label": "Solution",
    "text": "Go to bed at the same time every day; no phone one hour before sleep."
   }
  ],
  "gloss": {
   "every": "har bir",
   "night": "tun, kecha",
   "we": "biz",
   "go": "bormoq",
   "to": "…ga",
   "bed": "karavot (go to bed — yotmoq)",
   "and": "va",
   "sleep": "uxlamoq; uyqu",
   "but": "lekin",
   "why": "nega",
   "scientists": "olim",
   "say": "aytmoq",
   "that": "u; bu; …ki",
   "is": "bo‘lmoq (…dir)",
   "very": "juda",
   "important": "muhim",
   "for": "uchun",
   "the": "(aniq artikl)",
   "body": "tana",
   "brain": "miya",
   "when": "qachon; …ganda",
   "rests": "dam olmoq",
   "grows": "o‘smoq",
   "children": "bolalar",
   "grow": "o‘smoq",
   "they": "ular",
   "are": "bo‘lmoq (…dir)",
   "asleep": "uxlab yotgan",
   "also": "ham, shuningdek",
   "repairs": "tiklamoq, tuzatmoq",
   "itself": "o‘zini",
   "at": "…da",
   "this": "bu",
   "people": "odamlar",
   "who": "kim",
   "ill": "kasal",
   "often": "tez-tez",
   "a": "bitta, bir (artikl)",
   "lot": "ko‘p (a lot of)",
   "too": "ham; juda (ortiqcha)",
   "in": "…da, ichida",
   "day": "kun",
   "learn": "o‘rganmoq",
   "many": "ko‘p",
   "new": "yangi",
   "things": "narsa",
   "keeps": "saqlamoq",
   "information": "ma’lumot",
   "forgets": "unutmoq",
   "rest": "dam olmoq; (the rest — qolgan qismi)",
   "so": "shuning uchun; shunday",
   "helps": "yordam bermoq; yordam",
   "students": "o‘quvchi, talaba",
   "remember": "eslab qolmoq",
   "their": "ularning",
   "lessons": "dars",
   "how": "qanday; qancha",
   "much": "ko‘p",
   "do": "qilmoq",
   "need": "kerak bo‘lmoq",
   "adults": "katta yoshli odam",
   "seven": "yetti",
   "nine": "to‘qqiz",
   "hours": "soat",
   "twelve": "o‘n ikki",
   "teenagers": "o‘smir",
   "eight": "sakkiz",
   "ten": "o‘n",
   "only": "faqat",
   "six": "olti",
   "or": "yoki",
   "because": "chunki",
   "use": "ishlatmoq",
   "phones": "telefon",
   "late": "kech",
   "not": "emas",
   "enough": "yetarli",
   "feel": "his qilmoq",
   "tired": "charchagan",
   "angry": "g‘azablangan; jahli chiqqan",
   "cannot": "…a olmaydi",
   "think": "o‘ylamoq",
   "well": "yaxshi",
   "make": "qilmoq, yasamoq",
   "mistakes": "xato",
   "here": "bu yerda",
   "some": "ba’zi; biroz",
   "advice": "maslahat",
   "same": "bir xil",
   "time": "vaqt; marta",
   "put": "qo‘ymoq",
   "your": "sening, sizning",
   "phone": "telefon",
   "away": "uzoqqa",
   "one": "bir",
   "hour": "soat",
   "before": "oldin"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Children grow when they are asleep.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Adults need more sleep than children.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Most teenagers go to bed at ten o'clock.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "People who do not sleep enough often make mistakes.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "What does the brain do at night?",
    "options": [
     "It learns new words.",
     "It keeps the important information.",
     "It stops working."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why do many teenagers sleep only six or seven hours?",
    "options": [
     "They have a lot of homework.",
     "They get up very early.",
     "They use their phones late at night."
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What is the writer's advice?",
    "options": [
     "Go to bed at the same time every day.",
     "Sleep in the afternoon.",
     "Drink milk before bed."
    ],
    "answer": 0
   },
   {
    "type": "gap",
    "q": "The body also ___ itself at night.",
    "answer": "repairs"
   },
   {
    "type": "gap",
    "q": "Teenagers need eight to ___ hours of sleep.",
    "answer": "ten|10"
   },
   {
    "type": "gap",
    "q": "Put your phone away one ___ before sleep.",
    "answer": "hour"
   }
  ],
  "length": 172
 },
 {
  "n": 2,
  "week": 1,
  "topic": "Education",
  "title": "Schools around the world",
  "gapWords": 1,
  "text": [
   "All children go to school, but schools are not the same in every country.",
   "In Finland, children start school when they are seven years old. That is late, but Finnish students are some of the best in the world. Their school day is short, and they often have a break after every lesson.",
   "In Japan, students clean their classrooms every day. There are no cleaners in many Japanese schools. Students sweep the floor and clean the windows. Teachers say this teaches them to work together and to look after their school.",
   "In some countries, children go to school on Saturday too. In other countries, the school week is only five days.",
   "School holidays are different too. In many countries, the long holiday is in summer. But in Australia, summer is in December and January, so the long school holiday starts before Christmas.",
   "What is the same everywhere? Children learn to read, to write and to count. And they make friends. A good school is not only a place for lessons. It is a place where children are happy and safe."
  ],
  "words": [
   {
    "en": "country",
    "uz": "mamlakat"
   },
   {
    "en": "the same",
    "uz": "bir xil"
   },
   {
    "en": "different",
    "uz": "har xil, boshqacha"
   },
   {
    "en": "break",
    "uz": "tanaffus"
   },
   {
    "en": "classroom",
    "uz": "sinfxona"
   },
   {
    "en": "clean",
    "uz": "tozalamoq"
   },
   {
    "en": "sweep",
    "uz": "supurmoq"
   },
   {
    "en": "look after",
    "uz": "g‘amxo‘rlik qilmoq"
   },
   {
    "en": "holiday",
    "uz": "ta’til"
   },
   {
    "en": "count",
    "uz": "sanamoq"
   },
   {
    "en": "safe",
    "uz": "xavfsiz"
   }
  ],
  "marks": [
   {
    "f": "classrooms",
    "uz": "sinfxona",
    "en": "classroom"
   },
   {
    "f": "look after",
    "uz": "g‘amxo‘rlik qilmoq",
    "en": "look after"
   },
   {
    "f": "countries",
    "uz": "mamlakat",
    "en": "country"
   },
   {
    "f": "different",
    "uz": "har xil, boshqacha",
    "en": "different"
   },
   {
    "f": "the same",
    "uz": "bir xil",
    "en": "the same"
   },
   {
    "f": "holidays",
    "uz": "ta’til",
    "en": "holiday"
   },
   {
    "f": "country",
    "uz": "mamlakat",
    "en": "country"
   },
   {
    "f": "holiday",
    "uz": "ta’til",
    "en": "holiday"
   },
   {
    "f": "break",
    "uz": "tanaffus",
    "en": "break"
   },
   {
    "f": "clean",
    "uz": "tozalamoq",
    "en": "clean"
   },
   {
    "f": "sweep",
    "uz": "supurmoq",
    "en": "sweep"
   },
   {
    "f": "count",
    "uz": "sanamoq",
    "en": "count"
   },
   {
    "f": "safe",
    "uz": "xavfsiz",
    "en": "safe"
   }
  ],
  "ideas": [
   {
    "label": "Different",
    "text": "start age (Finland: seven), cleaning (Japan: students clean), school days, holidays."
   },
   {
    "label": "The same",
    "text": "reading, writing, counting and making friends."
   },
   {
    "label": "Opinion",
    "text": "A good school is a place where children are happy and safe, not only a place for lessons."
   },
   {
    "label": "Idea for an essay",
    "text": "Students should clean their classrooms because it teaches them to work together."
   }
  ],
  "gloss": {
   "all": "hamma, barcha",
   "children": "bolalar",
   "go": "bormoq",
   "to": "…ga",
   "school": "maktab",
   "but": "lekin",
   "schools": "maktab",
   "are": "bo‘lmoq (…dir)",
   "not": "emas",
   "the": "(aniq artikl)",
   "same": "bir xil",
   "in": "…da, ichida",
   "every": "har bir",
   "country": "mamlakat",
   "finland": "Finlandiya",
   "start": "boshlamoq",
   "when": "qachon; …ganda",
   "they": "ular",
   "seven": "yetti",
   "years": "yil",
   "old": "eski; qari",
   "that": "u; bu; …ki",
   "is": "bo‘lmoq (…dir)",
   "late": "kech",
   "finnish": "fin (Finlandiyaga oid)",
   "students": "o‘quvchi, talaba",
   "some": "ba’zi; biroz",
   "of": "…ning",
   "best": "eng yaxshi",
   "world": "dunyo",
   "their": "ularning",
   "day": "kun",
   "short": "qisqa",
   "and": "va",
   "often": "tez-tez",
   "have": "ega bo‘lmoq",
   "a": "bitta, bir (artikl)",
   "break": "tanaffus",
   "after": "keyin",
   "lesson": "dars",
   "japan": "Yaponiya",
   "clean": "tozalamoq",
   "classrooms": "sinfxona",
   "there": "u yerda; (there is/are) bor",
   "no": "yo‘q; hech",
   "cleaners": "farrosh",
   "many": "ko‘p",
   "japanese": "yapon",
   "sweep": "supurmoq",
   "floor": "pol, qavat",
   "windows": "derazalar; Windows (operatsion tizim)",
   "teachers": "o‘qituvchi",
   "say": "aytmoq",
   "this": "bu",
   "teaches": "o‘rgatmoq",
   "them": "ularni",
   "work": "ishlamoq; ish",
   "together": "birga",
   "look": "qaramoq",
   "countries": "mamlakat",
   "on": "…da, ustida",
   "saturday": "shanba",
   "too": "ham; juda (ortiqcha)",
   "other": "boshqa",
   "week": "hafta",
   "only": "faqat",
   "five": "besh",
   "days": "kun",
   "holidays": "ta’til",
   "different": "har xil, boshqacha",
   "long": "uzun; uzoq",
   "holiday": "ta’til",
   "summer": "yoz",
   "australia": "Avstraliya",
   "december": "dekabr",
   "january": "yanvar",
   "so": "shuning uchun; shunday",
   "starts": "boshlamoq",
   "before": "oldin",
   "christmas": "Rojdestvo",
   "what": "nima",
   "everywhere": "hamma joyda",
   "learn": "o‘rganmoq",
   "read": "o‘qimoq",
   "write": "yozmoq",
   "count": "sanamoq",
   "make": "qilmoq, yasamoq",
   "friends": "do‘st",
   "good": "yaxshi",
   "place": "joy",
   "for": "uchun",
   "lessons": "dars",
   "it": "u (narsa)",
   "where": "qayerda",
   "happy": "baxtli, xursand",
   "safe": "xavfsiz"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "In Finland, children start school at seven.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Finnish students have a long school day.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Japanese students clean the floor and the windows.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Japanese students like cleaning their classrooms.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "Why do Japanese students clean their schools?",
    "options": [
     "To learn to work together and look after the school.",
     "Because cleaners are expensive.",
     "Because the teachers are busy."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "When is summer in Australia?",
    "options": [
     "in June and July",
     "in December and January",
     "in March and April"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What is a good school, according to the writer?",
    "options": [
     "a school with long lessons",
     "a school with no holidays",
     "a place where children are happy and safe"
    ],
    "answer": 2
   },
   {
    "type": "gap",
    "q": "In Finland, students often have a ___ after every lesson.",
    "answer": "break"
   },
   {
    "type": "gap",
    "q": "In some countries, children go to school on ___ too.",
    "answer": "Saturday"
   },
   {
    "type": "gap",
    "q": "Everywhere, children learn to read, to write and to ___ .",
    "answer": "count"
   }
  ],
  "length": 180
 },
 {
  "n": 3,
  "week": 1,
  "topic": "Environment",
  "title": "Plastic in the sea",
  "gapWords": 1,
  "text": [
   "Look around you. How many plastic things can you see? Bottles, bags, pens, toys... Plastic is cheap and useful, but it is a big problem for our seas.",
   "Every year, millions of tonnes of plastic go into the sea. Some of it comes from ships, but most of it comes from the land. People throw bottles and bags on the ground. Then rain and rivers carry them to the sea.",
   "Plastic is very dangerous for sea animals. A turtle sees a plastic bag in the water and thinks it is a jellyfish, its favourite food. It eats the bag and becomes ill. Birds and fish eat small pieces of plastic too.",
   "The big problem is that plastic does not disappear. A plastic bottle can stay in the sea for hundreds of years. Slowly, it breaks into very small pieces, but these pieces are still plastic.",
   "What can we do? We can take a cloth bag to the shop. We can use the same bottle again and again. We can put rubbish in the bin, not on the ground. Small changes can help the sea."
  ],
  "words": [
   {
    "en": "plastic",
    "uz": "plastmassa, plastik"
   },
   {
    "en": "cheap",
    "uz": "arzon"
   },
   {
    "en": "useful",
    "uz": "foydali"
   },
   {
    "en": "tonne",
    "uz": "tonna"
   },
   {
    "en": "land",
    "uz": "quruqlik"
   },
   {
    "en": "throw",
    "uz": "tashlamoq"
   },
   {
    "en": "carry",
    "uz": "olib ketmoq"
   },
   {
    "en": "dangerous",
    "uz": "xavfli"
   },
   {
    "en": "turtle",
    "uz": "toshbaqa"
   },
   {
    "en": "disappear",
    "uz": "yo‘q bo‘lib ketmoq"
   },
   {
    "en": "rubbish",
    "uz": "axlat"
   },
   {
    "en": "bin",
    "uz": "axlat qutisi"
   }
  ],
  "marks": [
   {
    "f": "dangerous",
    "uz": "xavfli",
    "en": "dangerous"
   },
   {
    "f": "disappear",
    "uz": "yo‘q bo‘lib ketmoq",
    "en": "disappear"
   },
   {
    "f": "plastic",
    "uz": "plastmassa, plastik",
    "en": "plastic"
   },
   {
    "f": "rubbish",
    "uz": "axlat",
    "en": "rubbish"
   },
   {
    "f": "useful",
    "uz": "foydali",
    "en": "useful"
   },
   {
    "f": "tonnes",
    "uz": "tonna",
    "en": "tonne"
   },
   {
    "f": "turtle",
    "uz": "toshbaqa",
    "en": "turtle"
   },
   {
    "f": "cheap",
    "uz": "arzon",
    "en": "cheap"
   },
   {
    "f": "throw",
    "uz": "tashlamoq",
    "en": "throw"
   },
   {
    "f": "carry",
    "uz": "olib ketmoq",
    "en": "carry"
   },
   {
    "f": "land",
    "uz": "quruqlik",
    "en": "land"
   },
   {
    "f": "bin",
    "uz": "axlat qutisi",
    "en": "bin"
   }
  ],
  "ideas": [
   {
    "label": "Problem",
    "text": "Millions of tonnes of plastic go into the sea every year."
   },
   {
    "label": "Cause",
    "text": "People throw bottles and bags on the ground; rain and rivers carry them to the sea."
   },
   {
    "label": "Effect",
    "text": "Turtles, birds and fish eat plastic and become ill; plastic stays for hundreds of years."
   },
   {
    "label": "Solution",
    "text": "Use cloth bags and the same bottle again; put rubbish in the bin."
   }
  ],
  "gloss": {
   "look": "qaramoq",
   "around": "atrofida",
   "you": "sen, siz",
   "how": "qanday; qancha",
   "many": "ko‘p",
   "plastic": "plastmassa, plastik",
   "things": "narsa",
   "can": "…a olmoq",
   "see": "ko‘rmoq",
   "bottles": "shisha",
   "bags": "sumka",
   "pens": "ruchka",
   "toys": "o‘yinchoq",
   "is": "bo‘lmoq (…dir)",
   "cheap": "arzon",
   "and": "va",
   "useful": "foydali",
   "but": "lekin",
   "it": "u (narsa)",
   "a": "bitta, bir (artikl)",
   "big": "katta",
   "problem": "muammo",
   "for": "uchun",
   "our": "bizning",
   "seas": "dengiz",
   "every": "har bir",
   "year": "yil",
   "millions": "million",
   "of": "…ning",
   "tonnes": "tonna",
   "go": "bormoq",
   "into": "ichiga",
   "the": "(aniq artikl)",
   "sea": "dengiz",
   "some": "ba’zi; biroz",
   "comes": "kelmoq",
   "from": "…dan",
   "ships": "kema",
   "most": "eng ko‘p; ko‘pchilik",
   "land": "quruqlik",
   "people": "odamlar",
   "throw": "tashlamoq",
   "on": "…da, ustida",
   "ground": "yer",
   "then": "keyin; o‘shanda",
   "rain": "yomg‘ir",
   "rivers": "daryo",
   "carry": "olib ketmoq",
   "them": "ularni",
   "to": "…ga",
   "very": "juda",
   "dangerous": "xavfli",
   "animals": "hayvon",
   "turtle": "toshbaqa",
   "sees": "ko‘rmoq",
   "bag": "sumka",
   "in": "…da, ichida",
   "water": "suv",
   "thinks": "o‘ylamoq",
   "jellyfish": "meduza",
   "its": "uning",
   "favourite": "sevimli",
   "food": "ovqat",
   "eats": "yemoq",
   "becomes": "bo‘lib qolmoq",
   "ill": "kasal",
   "birds": "qush",
   "fish": "baliq",
   "eat": "yemoq",
   "small": "kichik",
   "pieces": "bo‘lak",
   "too": "ham; juda (ortiqcha)",
   "that": "u; bu; …ki",
   "does": "qilmoq",
   "not": "emas",
   "disappear": "yo‘q bo‘lib ketmoq",
   "bottle": "shisha",
   "stay": "turmoq, qolmoq",
   "hundreds": "yuz",
   "years": "yil",
   "slowly": "sekin",
   "breaks": "sinmoq; tanaffus",
   "these": "bular",
   "are": "bo‘lmoq (…dir)",
   "still": "hali ham",
   "what": "nima",
   "we": "biz",
   "do": "qilmoq",
   "take": "olmoq",
   "cloth": "mato",
   "shop": "do‘kon",
   "use": "ishlatmoq",
   "same": "bir xil",
   "again": "yana",
   "put": "qo‘ymoq",
   "rubbish": "axlat",
   "bin": "axlat qutisi",
   "changes": "o‘zgarmoq; o‘zgarish",
   "help": "yordam bermoq; yordam"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Most plastic in the sea comes from ships.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Turtles sometimes think plastic bags are jellyfish.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Plastic in the sea kills more birds than fish.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "A plastic bottle can stay in the sea for hundreds of years.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "How does plastic from the land get to the sea?",
    "options": [
     "People take it there in boats.",
     "Rain and rivers carry it.",
     "Birds carry it."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What happens to plastic in the sea after a long time?",
    "options": [
     "It disappears.",
     "It becomes food.",
     "It breaks into very small pieces."
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "Which is NOT advice from the writer?",
    "options": [
     "Take a cloth bag to the shop.",
     "Buy new plastic bottles.",
     "Put rubbish in the bin."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Plastic is ___ and useful.",
    "answer": "cheap"
   },
   {
    "type": "gap",
    "q": "A turtle's favourite food is the ___ .",
    "answer": "jellyfish"
   },
   {
    "type": "gap",
    "q": "We can take a ___ bag to the shop.",
    "answer": "cloth"
   }
  ],
  "length": 184
 },
 {
  "n": 4,
  "week": 2,
  "topic": "Technology",
  "title": "The first mobile phone",
  "gapWords": 1,
  "text": [
   "Today, most people have a mobile phone in their pocket. But fifty years ago, there were no mobile phones at all.",
   "The first call from a mobile phone was in New York in 1973. An engineer called Martin Cooper made the call in the street. He called a man from another company. The two companies wanted to make the first mobile phone, and Cooper's company was first.",
   "The first mobile phone was very big and heavy. It weighed about one kilogram, like a bag of sugar. Its battery was very weak too. After ten hours of charging, you could talk for only thirty minutes.",
   "For many years, mobile phones were very expensive, and only rich people had them. Then they became smaller, cheaper and better. In 2007, the first iPhone came out, and phones became small computers. People started to use them for photos, music, maps and the internet.",
   "Now, more than half of the people in the world have a smartphone. We use them every day for many hours. Some people say that we use them too much!"
  ],
  "words": [
   {
    "en": "mobile phone",
    "uz": "mobil telefon"
   },
   {
    "en": "engineer",
    "uz": "muhandis"
   },
   {
    "en": "company",
    "uz": "kompaniya"
   },
   {
    "en": "heavy",
    "uz": "og‘ir"
   },
   {
    "en": "weigh",
    "uz": "og‘irligi … bo‘lmoq"
   },
   {
    "en": "battery",
    "uz": "batareya, akkumulyator"
   },
   {
    "en": "charging",
    "uz": "quvvatlash"
   },
   {
    "en": "expensive",
    "uz": "qimmat"
   },
   {
    "en": "rich",
    "uz": "boy"
   },
   {
    "en": "smartphone",
    "uz": "smartfon"
   }
  ],
  "marks": [
   {
    "f": "mobile phones",
    "uz": "mobil telefon",
    "en": "mobile phone"
   },
   {
    "f": "mobile phone",
    "uz": "mobil telefon",
    "en": "mobile phone"
   },
   {
    "f": "smartphone",
    "uz": "smartfon",
    "en": "smartphone"
   },
   {
    "f": "companies",
    "uz": "kompaniya",
    "en": "company"
   },
   {
    "f": "expensive",
    "uz": "qimmat",
    "en": "expensive"
   },
   {
    "f": "engineer",
    "uz": "muhandis",
    "en": "engineer"
   },
   {
    "f": "charging",
    "uz": "quvvatlash",
    "en": "charging"
   },
   {
    "f": "company",
    "uz": "kompaniya",
    "en": "company"
   },
   {
    "f": "weighed",
    "uz": "og‘irligi … bo‘lmoq",
    "en": "weigh"
   },
   {
    "f": "battery",
    "uz": "batareya, akkumulyator",
    "en": "battery"
   },
   {
    "f": "heavy",
    "uz": "og‘ir",
    "en": "heavy"
   },
   {
    "f": "rich",
    "uz": "boy",
    "en": "rich"
   }
  ],
  "ideas": [
   {
    "label": "Past",
    "text": "The first mobile phone (1973) was big, heavy, weak and expensive."
   },
   {
    "label": "Change",
    "text": "Phones became smaller, cheaper and better; since 2007 they are small computers."
   },
   {
    "label": "Today",
    "text": "More than half of the people in the world have a smartphone."
   },
   {
    "label": "Opinion",
    "text": "Some people say that we use our phones too much."
   }
  ],
  "gloss": {
   "today": "bugun",
   "most": "eng ko‘p; ko‘pchilik",
   "people": "odamlar",
   "have": "ega bo‘lmoq",
   "a": "bitta, bir (artikl)",
   "mobile": "mobil; ko‘chma",
   "phone": "telefon",
   "in": "…da, ichida",
   "their": "ularning",
   "pocket": "cho‘ntak",
   "but": "lekin",
   "fifty": "ellik",
   "years": "yil",
   "ago": "oldin",
   "there": "u yerda; (there is/are) bor",
   "were": "edi",
   "no": "yo‘q; hech",
   "phones": "telefon",
   "at": "…da",
   "all": "hamma, barcha",
   "the": "(aniq artikl)",
   "first": "birinchi; avval",
   "call": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "from": "…dan",
   "was": "edi",
   "new": "yangi",
   "york": "(Nyu-)York",
   "an": "bitta, bir (artikl)",
   "engineer": "muhandis",
   "called": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "martin": "Martin (ism)",
   "cooper": "Kuper (familiya)",
   "made": "qildi, yasadi",
   "street": "ko‘cha",
   "he": "u (erkak)",
   "man": "erkak",
   "another": "boshqa bir",
   "company": "kompaniya",
   "two": "ikki",
   "companies": "kompaniya",
   "wanted": "xohlamoq",
   "to": "…ga",
   "make": "qilmoq, yasamoq",
   "and": "va",
   "cooper's": "Kuper (familiya)",
   "very": "juda",
   "big": "katta",
   "heavy": "og‘ir",
   "it": "u (narsa)",
   "weighed": "og‘irligi … bo‘lmoq",
   "about": "haqida; taxminan",
   "one": "bir",
   "kilogram": "kilogramm",
   "like": "kabi; yoqtirmoq",
   "bag": "sumka",
   "of": "…ning",
   "sugar": "shakar",
   "its": "uning",
   "battery": "batareya, akkumulyator",
   "weak": "kuchsiz",
   "too": "ham; juda (ortiqcha)",
   "after": "keyin",
   "ten": "o‘n",
   "hours": "soat",
   "charging": "quvvatlash",
   "you": "sen, siz",
   "could": "…a olardi",
   "talk": "gaplashmoq",
   "for": "uchun",
   "only": "faqat",
   "thirty": "o‘ttiz",
   "minutes": "daqiqa",
   "many": "ko‘p",
   "expensive": "qimmat",
   "rich": "boy",
   "had": "ega edi",
   "them": "ularni",
   "then": "keyin; o‘shanda",
   "they": "ular",
   "became": "bo‘lib qoldi",
   "smaller": "kichik",
   "cheaper": "arzon",
   "better": "yaxshiroq",
   "iphone": "iPhone (Apple telefoni)",
   "came": "keldi",
   "out": "tashqariga",
   "small": "kichik",
   "computers": "kompyuter",
   "started": "boshlamoq",
   "use": "ishlatmoq",
   "photos": "surat",
   "music": "musiqa",
   "maps": "xarita",
   "internet": "internet",
   "now": "hozir",
   "more": "ko‘proq",
   "than": "…dan (ko‘ra)",
   "half": "yarim",
   "world": "dunyo",
   "smartphone": "smartfon",
   "we": "biz",
   "every": "har bir",
   "day": "kun",
   "some": "ba’zi; biroz",
   "say": "aytmoq",
   "that": "u; bu; …ki",
   "much": "ko‘p"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "The first mobile phone call was in New York.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Martin Cooper called his wife.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Martin Cooper was rich.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "The first mobile phone could work for only thirty minutes of talking.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "How heavy was the first mobile phone?",
    "options": [
     "about one hundred grams",
     "about one kilogram",
     "about ten kilograms"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Who had mobile phones for many years?",
    "options": [
     "students",
     "rich people",
     "engineers"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What happened in 2007?",
    "options": [
     "The first mobile phone call.",
     "The first iPhone came out.",
     "Phones became expensive."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "The first mobile phone call was in ___ .",
    "answer": "1973"
   },
   {
    "type": "gap",
    "q": "You needed ten hours of ___ for thirty minutes of talking.",
    "answer": "charging"
   },
   {
    "type": "gap",
    "q": "More than ___ of the people in the world have a smartphone.",
    "answer": "half"
   }
  ],
  "length": 177
 },
 {
  "n": 5,
  "week": 2,
  "topic": "Work",
  "title": "Working at night",
  "gapWords": 1,
  "text": [
   "Most people work in the day and sleep at night. But some people work at night. Who are they, and why do they do it?",
   "Some jobs are important twenty-four hours a day. People get ill at night too, so doctors and nurses work in hospitals all night. Police officers and firefighters work at night too, because crime and fires can happen at any time.",
   "Other people work early in the morning. Bakers often start work at three or four o'clock, because people want fresh bread for breakfast. Bus drivers start early too, because people need to get to work.",
   "Working at night is not easy. Night workers sleep in the day, but the day is noisy and light. Many of them sleep badly and feel tired. They also have less time with their families and friends.",
   "So, why do people work at night? For some, the money is better. For others, the job is very important to them. A nurse says, \"At night the hospital is quiet. But when someone needs help at three o'clock in the morning, I am there. I love that.\""
  ],
  "words": [
   {
    "en": "nurse",
    "uz": "hamshira"
   },
   {
    "en": "hospital",
    "uz": "kasalxona"
   },
   {
    "en": "police officer",
    "uz": "politsiyachi"
   },
   {
    "en": "firefighter",
    "uz": "o‘t o‘chiruvchi"
   },
   {
    "en": "crime",
    "uz": "jinoyat"
   },
   {
    "en": "happen",
    "uz": "sodir bo‘lmoq"
   },
   {
    "en": "baker",
    "uz": "novvoy"
   },
   {
    "en": "fresh",
    "uz": "yangi (uzilgan, pishgan)"
   },
   {
    "en": "noisy",
    "uz": "shovqinli"
   },
   {
    "en": "less",
    "uz": "kamroq"
   }
  ],
  "marks": [
   {
    "f": "police officers",
    "uz": "politsiyachi",
    "en": "police officer"
   },
   {
    "f": "firefighters",
    "uz": "o‘t o‘chiruvchi",
    "en": "firefighter"
   },
   {
    "f": "hospitals",
    "uz": "kasalxona",
    "en": "hospital"
   },
   {
    "f": "hospital",
    "uz": "kasalxona",
    "en": "hospital"
   },
   {
    "f": "nurses",
    "uz": "hamshira",
    "en": "nurse"
   },
   {
    "f": "happen",
    "uz": "sodir bo‘lmoq",
    "en": "happen"
   },
   {
    "f": "bakers",
    "uz": "novvoy",
    "en": "baker"
   },
   {
    "f": "nurse",
    "uz": "hamshira",
    "en": "nurse"
   },
   {
    "f": "crime",
    "uz": "jinoyat",
    "en": "crime"
   },
   {
    "f": "fresh",
    "uz": "yangi (uzilgan, pishgan)",
    "en": "fresh"
   },
   {
    "f": "noisy",
    "uz": "shovqinli",
    "en": "noisy"
   },
   {
    "f": "less",
    "uz": "kamroq",
    "en": "less"
   }
  ],
  "ideas": [
   {
    "label": "Who works at night",
    "text": "doctors, nurses, police officers, firefighters; bakers and bus drivers start early."
   },
   {
    "label": "Disadvantages",
    "text": "Night workers sleep badly, feel tired and have less time with family and friends."
   },
   {
    "label": "Advantages",
    "text": "The money is often better; some people love helping others at any time."
   },
   {
    "label": "Essay idea",
    "text": "Night jobs are hard, but our cities need them twenty-four hours a day."
   }
  ],
  "gloss": {
   "most": "eng ko‘p; ko‘pchilik",
   "people": "odamlar",
   "work": "ishlamoq; ish",
   "in": "…da, ichida",
   "the": "(aniq artikl)",
   "day": "kun",
   "and": "va",
   "sleep": "uxlamoq; uyqu",
   "at": "…da",
   "night": "tun, kecha",
   "but": "lekin",
   "some": "ba’zi; biroz",
   "who": "kim",
   "are": "bo‘lmoq (…dir)",
   "they": "ular",
   "why": "nega",
   "do": "qilmoq",
   "it": "u (narsa)",
   "jobs": "ish",
   "important": "muhim",
   "twenty": "yigirma",
   "four": "to‘rt",
   "hours": "soat",
   "a": "bitta, bir (artikl)",
   "get": "olmoq; bo‘lib qolmoq",
   "ill": "kasal",
   "too": "ham; juda (ortiqcha)",
   "so": "shuning uchun; shunday",
   "doctors": "shifokor",
   "nurses": "hamshira",
   "hospitals": "kasalxona",
   "all": "hamma, barcha",
   "police": "politsiya",
   "officers": "xodim, ofitser",
   "firefighters": "o‘t o‘chiruvchi",
   "because": "chunki",
   "crime": "jinoyat",
   "fires": "olov; yong‘in",
   "can": "…a olmoq",
   "happen": "sodir bo‘lmoq",
   "any": "har qanday; biror",
   "time": "vaqt; marta",
   "other": "boshqa",
   "early": "erta",
   "morning": "ertalab",
   "bakers": "novvoy",
   "often": "tez-tez",
   "start": "boshlamoq",
   "three": "uch",
   "or": "yoki",
   "o'clock": "soat (…da)",
   "want": "xohlamoq",
   "fresh": "yangi (uzilgan, pishgan)",
   "bread": "non",
   "for": "uchun",
   "breakfast": "nonushta",
   "bus": "avtobus",
   "drivers": "haydovchi",
   "need": "kerak bo‘lmoq",
   "to": "…ga",
   "working": "ishlamoq; ish",
   "is": "bo‘lmoq (…dir)",
   "not": "emas",
   "easy": "oson",
   "workers": "ishchi",
   "noisy": "shovqinli",
   "light": "yorug‘; yengil",
   "many": "ko‘p",
   "of": "…ning",
   "them": "ularni",
   "badly": "yomon tarzda",
   "feel": "his qilmoq",
   "tired": "charchagan",
   "also": "ham, shuningdek",
   "have": "ega bo‘lmoq",
   "less": "kamroq",
   "with": "bilan",
   "their": "ularning",
   "families": "oila",
   "friends": "do‘st",
   "money": "pul",
   "better": "yaxshiroq",
   "others": "boshqa",
   "job": "ish",
   "very": "juda",
   "nurse": "hamshira",
   "says": "aytmoq",
   "hospital": "kasalxona",
   "quiet": "tinch, jim",
   "when": "qachon; …ganda",
   "someone": "kimdir",
   "needs": "kerak bo‘lmoq",
   "help": "yordam bermoq; yordam",
   "i": "men",
   "am": "bo‘lmoq (…dir)",
   "there": "u yerda; (there is/are) bor",
   "love": "sevmoq, yoqtirmoq",
   "that": "u; bu; …ki"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Doctors and nurses work in hospitals at night.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Bakers start work at about ten o'clock.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "All night workers get more money than day workers.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "It is often difficult to sleep in the day.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "Why do police officers work at night?",
    "options": [
     "Because the money is better.",
     "Because crime can happen at any time.",
     "Because the city is quiet."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why do bakers start work very early?",
    "options": [
     "People want fresh bread for breakfast.",
     "Bakers like the night.",
     "The shops open at three o'clock."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What does the nurse love about her job?",
    "options": [
     "the quiet hospital",
     "being there when someone needs help",
     "the money"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Doctors and nurses work in ___ all night.",
    "answer": "hospitals"
   },
   {
    "type": "gap",
    "q": "Bus drivers start early because people need to get to ___ .",
    "answer": "work"
   },
   {
    "type": "gap",
    "q": "Night workers have less time with their ___ and friends.",
    "answer": "families"
   }
  ],
  "length": 186
 },
 {
  "n": 6,
  "week": 2,
  "topic": "Crime",
  "title": "The police and 102",
  "gapWords": 1,
  "text": [
   "If you see a crime or an accident in Uzbekistan, what number do you call? The answer is 102. This is the number for the police. For an ambulance, you call 103, and for the fire service, you call 101.",
   "The police have many jobs. They stop crime and catch criminals. They help people after an accident. They also look after the roads and stop drivers who drive too fast.",
   "Police officers do not only catch thieves. They also help lost children find their parents, and they help old people who need help in the street. In many countries, police officers visit schools and talk to children about safety.",
   "When you call 102, stay calm. Say your name and where you are. Then say what happened. Speak slowly and clearly. Do not stop the call until the police officer says so.",
   "Never call the police for a joke. When someone makes a false call, the police lose time, and another person in danger has to wait. In many countries, a false call is a crime too."
  ],
  "words": [
   {
    "en": "accident",
    "uz": "baxtsiz hodisa, avariya"
   },
   {
    "en": "ambulance",
    "uz": "tez yordam"
   },
   {
    "en": "fire service",
    "uz": "o‘t o‘chirish xizmati"
   },
   {
    "en": "catch",
    "uz": "tutmoq, ushlamoq"
   },
   {
    "en": "criminal",
    "uz": "jinoyatchi"
   },
   {
    "en": "thief (thieves)",
    "uz": "o‘g‘ri (o‘g‘rilar)"
   },
   {
    "en": "lost",
    "uz": "adashgan"
   },
   {
    "en": "safety",
    "uz": "xavfsizlik"
   },
   {
    "en": "calm",
    "uz": "xotirjam"
   },
   {
    "en": "false",
    "uz": "soxta, yolg‘on"
   },
   {
    "en": "danger",
    "uz": "xavf"
   }
  ],
  "marks": [
   {
    "f": "fire service",
    "uz": "o‘t o‘chirish xizmati",
    "en": "fire service"
   },
   {
    "f": "ambulance",
    "uz": "tez yordam",
    "en": "ambulance"
   },
   {
    "f": "criminals",
    "uz": "jinoyatchi",
    "en": "criminal"
   },
   {
    "f": "accident",
    "uz": "baxtsiz hodisa, avariya",
    "en": "accident"
   },
   {
    "f": "thieves",
    "uz": "o‘g‘ri (o‘g‘rilar)",
    "en": "thief (thieves)"
   },
   {
    "f": "safety",
    "uz": "xavfsizlik",
    "en": "safety"
   },
   {
    "f": "danger",
    "uz": "xavf",
    "en": "danger"
   },
   {
    "f": "catch",
    "uz": "tutmoq, ushlamoq",
    "en": "catch"
   },
   {
    "f": "false",
    "uz": "soxta, yolg‘on",
    "en": "false"
   },
   {
    "f": "lost",
    "uz": "adashgan",
    "en": "lost"
   },
   {
    "f": "calm",
    "uz": "xotirjam",
    "en": "calm"
   }
  ],
  "ideas": [
   {
    "label": "Police jobs",
    "text": "stop crime, catch criminals, help after accidents, look after the roads, help lost children."
   },
   {
    "label": "How to call",
    "text": "stay calm; say your name, where you are and what happened; speak slowly."
   },
   {
    "label": "Problem",
    "text": "False calls waste police time, and people in danger have to wait."
   },
   {
    "label": "Essay idea",
    "text": "Police officers should visit schools to teach children about safety."
   }
  ],
  "gloss": {
   "if": "agar",
   "you": "sen, siz",
   "see": "ko‘rmoq",
   "a": "bitta, bir (artikl)",
   "crime": "jinoyat",
   "or": "yoki",
   "an": "bitta, bir (artikl)",
   "accident": "baxtsiz hodisa, avariya",
   "in": "…da, ichida",
   "uzbekistan": "O‘zbekiston",
   "what": "nima",
   "number": "raqam; son",
   "do": "qilmoq",
   "call": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "the": "(aniq artikl)",
   "answer": "javob bermoq; javob",
   "is": "bo‘lmoq (…dir)",
   "this": "bu",
   "for": "uchun",
   "police": "politsiya",
   "ambulance": "tez yordam",
   "and": "va",
   "fire": "olov; yong‘in",
   "service": "xizmat",
   "have": "ega bo‘lmoq",
   "many": "ko‘p",
   "jobs": "ish",
   "they": "ular",
   "stop": "to‘xtatmoq; to‘xtamoq",
   "catch": "tutmoq, ushlamoq",
   "criminals": "jinoyatchi",
   "help": "yordam bermoq; yordam",
   "people": "odamlar",
   "after": "keyin",
   "also": "ham, shuningdek",
   "look": "qaramoq",
   "roads": "yo‘l",
   "drivers": "haydovchi",
   "who": "kim",
   "drive": "(mashina) haydamoq",
   "too": "ham; juda (ortiqcha)",
   "fast": "tez",
   "officers": "xodim, ofitser",
   "not": "emas",
   "only": "faqat",
   "thieves": "o‘g‘ri (o‘g‘rilar)",
   "lost": "adashgan",
   "children": "bolalar",
   "find": "topmoq",
   "their": "ularning",
   "parents": "ota-ona",
   "old": "eski; qari",
   "need": "kerak bo‘lmoq",
   "street": "ko‘cha",
   "countries": "mamlakat",
   "visit": "tashrif buyurmoq",
   "schools": "maktab",
   "talk": "gaplashmoq",
   "to": "…ga",
   "about": "haqida; taxminan",
   "safety": "xavfsizlik",
   "when": "qachon; …ganda",
   "stay": "turmoq, qolmoq",
   "calm": "xotirjam",
   "say": "aytmoq",
   "your": "sening, sizning",
   "name": "ism",
   "where": "qayerda",
   "are": "bo‘lmoq (…dir)",
   "then": "keyin; o‘shanda",
   "happened": "sodir bo‘lmoq",
   "speak": "gapirmoq",
   "slowly": "sekin",
   "clearly": "aniq, tushunarli",
   "until": "…gacha",
   "officer": "xodim, ofitser",
   "says": "aytmoq",
   "so": "shuning uchun; shunday",
   "never": "hech qachon",
   "joke": "hazil, latifa",
   "someone": "kimdir",
   "makes": "qilmoq, yasamoq",
   "false": "soxta, yolg‘on",
   "lose": "yo‘qotmoq",
   "time": "vaqt; marta",
   "another": "boshqa bir",
   "person": "odam, shaxs",
   "danger": "xavf",
   "has": "ega bo‘lmoq",
   "wait": "kutmoq"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "In Uzbekistan, the number for an ambulance is 103.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "The police only catch thieves.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Police officers in Uzbekistan visit every school.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "A false call can be a crime in many countries.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "What should you say first when you call 102?",
    "options": [
     "what happened",
     "your name and where you are",
     "the time"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What do the police do on the roads?",
    "options": [
     "They build new roads.",
     "They stop drivers who drive too fast.",
     "They clean the roads."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why are false calls a problem?",
    "options": [
     "They are expensive.",
     "Another person in danger has to wait.",
     "The phone stops working."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "For the fire service, you call ___ .",
    "answer": "101"
   },
   {
    "type": "gap",
    "q": "When you call 102, stay ___ .",
    "answer": "calm"
   },
   {
    "type": "gap",
    "q": "Never call the police for a ___ .",
    "answer": "joke"
   }
  ],
  "length": 172
 },
 {
  "n": 7,
  "week": 3,
  "topic": "Health",
  "title": "Water and your body",
  "gapWords": 1,
  "text": [
   "Your body is about sixty percent water. Water is in your blood, your brain and your muscles. Without water, the body cannot work.",
   "People can live for some weeks without food, but only about three days without water. Every day, we lose water when we breathe, when we go to the toilet and when we sweat. So we need to drink water every day.",
   "How much water do we need? Many doctors say six to eight glasses a day. But we need more when it is hot or when we do sport. Fruit and vegetables have water in them too. A watermelon, for example, is more than ninety percent water.",
   "How do you know that you need water? You feel thirsty. You can also have a headache, or you feel tired and cannot think well. Students who drink water in class can often concentrate better.",
   "What is the best drink? Water, of course! Fizzy drinks and juice have a lot of sugar. Sugar is bad for your teeth and can make you put on weight. So, take a bottle of water to school and drink it during the day."
  ],
  "words": [
   {
    "en": "percent",
    "uz": "foiz"
   },
   {
    "en": "blood",
    "uz": "qon"
   },
   {
    "en": "muscle",
    "uz": "muskul, mushak"
   },
   {
    "en": "without",
    "uz": "…siz"
   },
   {
    "en": "breathe",
    "uz": "nafas olmoq"
   },
   {
    "en": "sweat",
    "uz": "terlamoq"
   },
   {
    "en": "thirsty",
    "uz": "chanqagan"
   },
   {
    "en": "headache",
    "uz": "bosh og‘rig‘i"
   },
   {
    "en": "concentrate",
    "uz": "diqqatni jamlamoq"
   },
   {
    "en": "fizzy drink",
    "uz": "gazli ichimlik"
   },
   {
    "en": "sugar",
    "uz": "shakar"
   },
   {
    "en": "put on weight",
    "uz": "semirmoq"
   }
  ],
  "marks": [
   {
    "f": "put on weight",
    "uz": "semirmoq",
    "en": "put on weight"
   },
   {
    "f": "fizzy drinks",
    "uz": "gazli ichimlik",
    "en": "fizzy drink"
   },
   {
    "f": "concentrate",
    "uz": "diqqatni jamlamoq",
    "en": "concentrate"
   },
   {
    "f": "headache",
    "uz": "bosh og‘rig‘i",
    "en": "headache"
   },
   {
    "f": "percent",
    "uz": "foiz",
    "en": "percent"
   },
   {
    "f": "muscles",
    "uz": "muskul, mushak",
    "en": "muscle"
   },
   {
    "f": "without",
    "uz": "…siz",
    "en": "without"
   },
   {
    "f": "breathe",
    "uz": "nafas olmoq",
    "en": "breathe"
   },
   {
    "f": "thirsty",
    "uz": "chanqagan",
    "en": "thirsty"
   },
   {
    "f": "blood",
    "uz": "qon",
    "en": "blood"
   },
   {
    "f": "sweat",
    "uz": "terlamoq",
    "en": "sweat"
   },
   {
    "f": "sugar",
    "uz": "shakar",
    "en": "sugar"
   }
  ],
  "ideas": [
   {
    "label": "Why water is important",
    "text": "The body is about sixty percent water; we can live only about three days without it."
   },
   {
    "label": "Signs",
    "text": "thirsty, headache, tired, cannot think well."
   },
   {
    "label": "Advice",
    "text": "six to eight glasses a day, more when it is hot or when we do sport."
   },
   {
    "label": "Problem",
    "text": "Fizzy drinks and juice have a lot of sugar — bad for teeth and weight."
   }
  ],
  "gloss": {
   "your": "sening, sizning",
   "body": "tana",
   "is": "bo‘lmoq (…dir)",
   "about": "haqida; taxminan",
   "sixty": "oltmish",
   "percent": "foiz",
   "water": "suv",
   "in": "…da, ichida",
   "blood": "qon",
   "brain": "miya",
   "and": "va",
   "muscles": "muskul, mushak",
   "without": "…siz",
   "the": "(aniq artikl)",
   "cannot": "…a olmaydi",
   "work": "ishlamoq; ish",
   "people": "odamlar",
   "can": "…a olmoq",
   "live": "yashamoq",
   "for": "uchun",
   "some": "ba’zi; biroz",
   "weeks": "hafta",
   "food": "ovqat",
   "but": "lekin",
   "only": "faqat",
   "three": "uch",
   "days": "kun",
   "every": "har bir",
   "day": "kun",
   "we": "biz",
   "lose": "yo‘qotmoq",
   "when": "qachon; …ganda",
   "breathe": "nafas olmoq",
   "go": "bormoq",
   "to": "…ga",
   "toilet": "hojatxona",
   "sweat": "terlamoq",
   "so": "shuning uchun; shunday",
   "need": "kerak bo‘lmoq",
   "drink": "ichmoq",
   "how": "qanday; qancha",
   "much": "ko‘p",
   "do": "qilmoq",
   "many": "ko‘p",
   "doctors": "shifokor",
   "say": "aytmoq",
   "six": "olti",
   "eight": "sakkiz",
   "glasses": "stakanlar; ko‘zoynak",
   "a": "bitta, bir (artikl)",
   "more": "ko‘proq",
   "it": "u (narsa)",
   "hot": "issiq",
   "or": "yoki",
   "sport": "sport",
   "fruit": "meva",
   "vegetables": "sabzavot",
   "have": "ega bo‘lmoq",
   "them": "ularni",
   "too": "ham; juda (ortiqcha)",
   "watermelon": "tarvuz",
   "example": "misol",
   "than": "…dan (ko‘ra)",
   "ninety": "to‘qson",
   "you": "sen, siz",
   "know": "bilmoq",
   "that": "u; bu; …ki",
   "feel": "his qilmoq",
   "thirsty": "chanqagan",
   "also": "ham, shuningdek",
   "headache": "bosh og‘rig‘i",
   "tired": "charchagan",
   "think": "o‘ylamoq",
   "well": "yaxshi",
   "students": "o‘quvchi, talaba",
   "who": "kim",
   "class": "sinf; dars",
   "often": "tez-tez",
   "concentrate": "diqqatni jamlamoq",
   "better": "yaxshiroq",
   "what": "nima",
   "best": "eng yaxshi",
   "of": "…ning",
   "course": "kurs (of course — albatta)",
   "fizzy": "gazli",
   "drinks": "ichmoq",
   "juice": "sharbat",
   "lot": "ko‘p (a lot of)",
   "sugar": "shakar",
   "bad": "yomon",
   "teeth": "tishlar",
   "make": "qilmoq, yasamoq",
   "put": "qo‘ymoq",
   "on": "…da, ustida",
   "weight": "vazn",
   "take": "olmoq",
   "bottle": "shisha",
   "school": "maktab",
   "during": "davomida"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "The human body is about sixty percent water.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "People can live longer without water than without food.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Doctors say children need ten glasses of water a day.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "We lose water when we breathe.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "When do we need more water?",
    "options": [
     "when it is hot or we do sport",
     "when we sleep",
     "when we eat fruit"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "Which food has more than ninety percent water?",
    "options": [
     "bread",
     "watermelon",
     "meat"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why are fizzy drinks bad?",
    "options": [
     "They are cold.",
     "They have a lot of sugar.",
     "They have no water."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Without water, people can live for about ___ days.",
    "answer": "three|3"
   },
   {
    "type": "gap",
    "q": "When you need water, you can have a ___ .",
    "answer": "headache"
   },
   {
    "type": "gap",
    "q": "Students who drink water in class can often ___ better.",
    "answer": "concentrate"
   }
  ],
  "length": 189
 },
 {
  "n": 8,
  "week": 3,
  "topic": "Education",
  "title": "Learning a new language",
  "gapWords": 1,
  "text": [
   "There are more than seven thousand languages in the world. Some, like Chinese, Spanish and English, have hundreds of millions of speakers. Others have only a few hundred speakers.",
   "English is the language that most people learn. More than one billion people learn or speak it. Why? English is the language of science, the internet, business and travel. With English, you can read more, study abroad and get a better job.",
   "Is it difficult to learn a new language? Children learn languages quickly, but adults can learn them well too. The most important thing is practice. Fifteen minutes every day is better than three hours once a week.",
   "Here are some ideas from teachers. Learn ten new words every day and use them in sentences. Watch films and cartoons in English with English subtitles. Listen to songs and sing them. And don't be afraid to speak! Everybody makes mistakes when they learn a language.",
   "People who speak two or more languages have many advantages. They can talk to more people, and some scientists say that their brain stays healthy for longer."
  ],
  "words": [
   {
    "en": "language",
    "uz": "til"
   },
   {
    "en": "speaker",
    "uz": "so‘zlovchi, gapiruvchi"
   },
   {
    "en": "billion",
    "uz": "milliard"
   },
   {
    "en": "science",
    "uz": "fan"
   },
   {
    "en": "business",
    "uz": "biznes"
   },
   {
    "en": "travel",
    "uz": "sayohat"
   },
   {
    "en": "abroad",
    "uz": "chet elda"
   },
   {
    "en": "practice",
    "uz": "mashq"
   },
   {
    "en": "subtitles",
    "uz": "subtitrlar"
   },
   {
    "en": "afraid",
    "uz": "qo‘rqqan"
   },
   {
    "en": "mistake",
    "uz": "xato"
   },
   {
    "en": "advantage",
    "uz": "afzallik, foyda"
   }
  ],
  "marks": [
   {
    "f": "advantages",
    "uz": "afzallik, foyda",
    "en": "advantage"
   },
   {
    "f": "languages",
    "uz": "til",
    "en": "language"
   },
   {
    "f": "subtitles",
    "uz": "subtitrlar",
    "en": "subtitles"
   },
   {
    "f": "language",
    "uz": "til",
    "en": "language"
   },
   {
    "f": "speakers",
    "uz": "so‘zlovchi, gapiruvchi",
    "en": "speaker"
   },
   {
    "f": "business",
    "uz": "biznes",
    "en": "business"
   },
   {
    "f": "practice",
    "uz": "mashq",
    "en": "practice"
   },
   {
    "f": "mistakes",
    "uz": "xato",
    "en": "mistake"
   },
   {
    "f": "billion",
    "uz": "milliard",
    "en": "billion"
   },
   {
    "f": "science",
    "uz": "fan",
    "en": "science"
   },
   {
    "f": "travel",
    "uz": "sayohat",
    "en": "travel"
   },
   {
    "f": "abroad",
    "uz": "chet elda",
    "en": "abroad"
   },
   {
    "f": "afraid",
    "uz": "qo‘rqqan",
    "en": "afraid"
   }
  ],
  "ideas": [
   {
    "label": "Why learn English",
    "text": "science, the internet, business and travel; study abroad; a better job."
   },
   {
    "label": "How",
    "text": "practice every day; ten new words a day; films with subtitles; songs; speak without fear."
   },
   {
    "label": "Advantages of speaking two languages",
    "text": "talk to more people; the brain stays healthy for longer."
   },
   {
    "label": "Essay idea",
    "text": "Every school should start teaching English in the first year."
   }
  ],
  "gloss": {
   "there": "u yerda; (there is/are) bor",
   "are": "bo‘lmoq (…dir)",
   "more": "ko‘proq",
   "than": "…dan (ko‘ra)",
   "seven": "yetti",
   "thousand": "ming",
   "languages": "til",
   "in": "…da, ichida",
   "the": "(aniq artikl)",
   "world": "dunyo",
   "some": "ba’zi; biroz",
   "like": "kabi; yoqtirmoq",
   "chinese": "xitoy (tili)",
   "spanish": "ispan (tili)",
   "and": "va",
   "english": "ingliz (tili)",
   "have": "ega bo‘lmoq",
   "hundreds": "yuz",
   "of": "…ning",
   "millions": "million",
   "speakers": "so‘zlovchi, gapiruvchi",
   "others": "boshqa",
   "only": "faqat",
   "a": "bitta, bir (artikl)",
   "few": "oz",
   "hundred": "yuz",
   "is": "bo‘lmoq (…dir)",
   "language": "til",
   "that": "u; bu; …ki",
   "most": "eng ko‘p; ko‘pchilik",
   "people": "odamlar",
   "learn": "o‘rganmoq",
   "one": "bir",
   "billion": "milliard",
   "or": "yoki",
   "speak": "gapirmoq",
   "it": "u (narsa)",
   "why": "nega",
   "science": "fan",
   "internet": "internet",
   "business": "biznes",
   "travel": "sayohat",
   "with": "bilan",
   "you": "sen, siz",
   "can": "…a olmoq",
   "read": "o‘qimoq",
   "study": "o‘qimoq; tadqiqot",
   "abroad": "chet elda",
   "get": "olmoq; bo‘lib qolmoq",
   "better": "yaxshiroq",
   "job": "ish",
   "difficult": "qiyin",
   "to": "…ga",
   "new": "yangi",
   "children": "bolalar",
   "quickly": "tez",
   "but": "lekin",
   "adults": "katta yoshli odam",
   "them": "ularni",
   "well": "yaxshi",
   "too": "ham; juda (ortiqcha)",
   "important": "muhim",
   "thing": "narsa",
   "practice": "mashq",
   "fifteen": "o‘n besh",
   "minutes": "daqiqa",
   "every": "har bir",
   "day": "kun",
   "three": "uch",
   "hours": "soat",
   "once": "bir marta",
   "week": "hafta",
   "here": "bu yerda",
   "ideas": "g‘oya, fikr",
   "from": "…dan",
   "teachers": "o‘qituvchi",
   "ten": "o‘n",
   "words": "so‘z",
   "use": "ishlatmoq",
   "sentences": "gap",
   "watch": "tomosha qilmoq",
   "films": "film",
   "cartoons": "multfilm",
   "subtitles": "subtitrlar",
   "listen": "tinglamoq",
   "songs": "qo‘shiq",
   "sing": "qo‘shiq aytmoq",
   "don't": "…mang, …maydi",
   "be": "bo‘lmoq (…dir)",
   "afraid": "qo‘rqqan",
   "everybody": "hamma",
   "makes": "qilmoq, yasamoq",
   "mistakes": "xato",
   "when": "qachon; …ganda",
   "they": "ular",
   "who": "kim",
   "two": "ikki",
   "many": "ko‘p",
   "advantages": "afzallik, foyda",
   "talk": "gaplashmoq",
   "scientists": "olim",
   "say": "aytmoq",
   "their": "ularning",
   "brain": "miya",
   "stays": "turmoq, qolmoq",
   "healthy": "sog‘lom",
   "for": "uchun",
   "longer": "uzun; uzoq"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "There are more than seven thousand languages in the world.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Only children can learn a new language well.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Most English learners live in Asia.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Short practice every day is better than long practice once a week.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "Why do many people learn English?",
    "options": [
     "It is an easy language.",
     "It is the language of science, the internet, business and travel.",
     "It has seven thousand words."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What do teachers say about watching films?",
    "options": [
     "Watch them without subtitles.",
     "Watch them in English with English subtitles.",
     "Watch them two times."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What do some scientists say about people who speak two languages?",
    "options": [
     "They make more mistakes.",
     "Their brain stays healthy for longer.",
     "They learn more slowly."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "More than one ___ people learn or speak English.",
    "answer": "billion"
   },
   {
    "type": "gap",
    "q": "Learn ___ new words every day.",
    "answer": "ten|10"
   },
   {
    "type": "gap",
    "q": "Everybody makes ___ when they learn a language.",
    "answer": "mistakes"
   }
  ],
  "length": 181
 },
 {
  "n": 9,
  "week": 3,
  "topic": "Environment",
  "title": "Why we need trees",
  "gapWords": 1,
  "text": [
   "Trees are very important for life on Earth. Why? Here are some reasons.",
   "First, trees give us oxygen. We need oxygen to breathe. Trees also take a gas called carbon dioxide from the air. Too much carbon dioxide makes the Earth hotter, so trees help to keep our planet cool.",
   "Second, trees give us shade. In summer, the streets in cities are very hot. A street with trees can be much cooler than a street without trees. This is very important in hot countries like Uzbekistan.",
   "Third, trees are home to many animals. Birds make nests in them, and insects live in them. Many animals eat leaves, fruit and nuts from trees.",
   "Trees also protect the soil. Their roots hold the soil, so rain and wind cannot take it away.",
   "But every year, people cut down millions of trees for wood, for farms and for new buildings. When we cut down a tree, we need to plant a new one. A tree can live for hundreds of years. If you plant a tree today, your grandchildren can sit in its shade."
  ],
  "words": [
   {
    "en": "oxygen",
    "uz": "kislorod"
   },
   {
    "en": "carbon dioxide",
    "uz": "karbonat angidrid (CO₂)"
   },
   {
    "en": "planet",
    "uz": "sayyora"
   },
   {
    "en": "shade",
    "uz": "soya"
   },
   {
    "en": "nest",
    "uz": "in (qush uyasi)"
   },
   {
    "en": "insect",
    "uz": "hasharot"
   },
   {
    "en": "leaf (leaves)",
    "uz": "barg (barglar)"
   },
   {
    "en": "protect",
    "uz": "himoya qilmoq"
   },
   {
    "en": "soil",
    "uz": "tuproq"
   },
   {
    "en": "root",
    "uz": "ildiz"
   },
   {
    "en": "cut down",
    "uz": "kesib tashlamoq"
   },
   {
    "en": "plant",
    "uz": "ekmoq"
   }
  ],
  "marks": [
   {
    "f": "carbon dioxide",
    "uz": "karbonat angidrid (CO₂)",
    "en": "carbon dioxide"
   },
   {
    "f": "cut down",
    "uz": "kesib tashlamoq",
    "en": "cut down"
   },
   {
    "f": "insects",
    "uz": "hasharot",
    "en": "insect"
   },
   {
    "f": "protect",
    "uz": "himoya qilmoq",
    "en": "protect"
   },
   {
    "f": "oxygen",
    "uz": "kislorod",
    "en": "oxygen"
   },
   {
    "f": "planet",
    "uz": "sayyora",
    "en": "planet"
   },
   {
    "f": "leaves",
    "uz": "barg (barglar)",
    "en": "leaf (leaves)"
   },
   {
    "f": "shade",
    "uz": "soya",
    "en": "shade"
   },
   {
    "f": "nests",
    "uz": "in (qush uyasi)",
    "en": "nest"
   },
   {
    "f": "roots",
    "uz": "ildiz",
    "en": "root"
   },
   {
    "f": "plant",
    "uz": "ekmoq",
    "en": "plant"
   },
   {
    "f": "soil",
    "uz": "tuproq",
    "en": "soil"
   }
  ],
  "ideas": [
   {
    "label": "Why trees are important",
    "text": "oxygen; they take carbon dioxide; shade; homes for animals; they protect the soil."
   },
   {
    "label": "Problem",
    "text": "People cut down millions of trees for wood, farms and buildings."
   },
   {
    "label": "Solution",
    "text": "When we cut down a tree, we plant a new one; cities need more trees."
   },
   {
    "label": "Essay idea",
    "text": "Every city should plant more trees, especially in hot countries."
   }
  ],
  "gloss": {
   "trees": "daraxt",
   "are": "bo‘lmoq (…dir)",
   "very": "juda",
   "important": "muhim",
   "for": "uchun",
   "life": "hayot",
   "on": "…da, ustida",
   "earth": "yer (sayyora)",
   "why": "nega",
   "here": "bu yerda",
   "some": "ba’zi; biroz",
   "reasons": "sabab",
   "first": "birinchi; avval",
   "give": "bermoq",
   "us": "bizni",
   "oxygen": "kislorod",
   "we": "biz",
   "need": "kerak bo‘lmoq",
   "to": "…ga",
   "breathe": "nafas olmoq",
   "also": "ham, shuningdek",
   "take": "olmoq",
   "a": "bitta, bir (artikl)",
   "gas": "gaz",
   "called": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "carbon": "uglerod",
   "dioxide": "dioksid",
   "from": "…dan",
   "the": "(aniq artikl)",
   "air": "havo",
   "too": "ham; juda (ortiqcha)",
   "much": "ko‘p",
   "makes": "qilmoq, yasamoq",
   "hotter": "issiq",
   "so": "shuning uchun; shunday",
   "help": "yordam bermoq; yordam",
   "keep": "saqlamoq",
   "our": "bizning",
   "planet": "sayyora",
   "cool": "salqin",
   "second": "ikkinchi; soniya",
   "shade": "soya",
   "in": "…da, ichida",
   "summer": "yoz",
   "streets": "ko‘cha",
   "cities": "shahar",
   "hot": "issiq",
   "street": "ko‘cha",
   "with": "bilan",
   "can": "…a olmoq",
   "be": "bo‘lmoq (…dir)",
   "cooler": "salqin",
   "than": "…dan (ko‘ra)",
   "without": "…siz",
   "this": "bu",
   "is": "bo‘lmoq (…dir)",
   "countries": "mamlakat",
   "like": "kabi; yoqtirmoq",
   "uzbekistan": "O‘zbekiston",
   "third": "uchinchi",
   "home": "uy",
   "many": "ko‘p",
   "animals": "hayvon",
   "birds": "qush",
   "make": "qilmoq, yasamoq",
   "nests": "in (qush uyasi)",
   "them": "ularni",
   "and": "va",
   "insects": "hasharot",
   "live": "yashamoq",
   "eat": "yemoq",
   "leaves": "barg (barglar)",
   "fruit": "meva",
   "nuts": "yong‘oq",
   "protect": "himoya qilmoq",
   "soil": "tuproq",
   "their": "ularning",
   "roots": "ildiz",
   "hold": "ushlab turmoq",
   "rain": "yomg‘ir",
   "wind": "shamol",
   "cannot": "…a olmaydi",
   "it": "u (narsa)",
   "away": "uzoqqa",
   "but": "lekin",
   "every": "har bir",
   "year": "yil",
   "people": "odamlar",
   "cut": "kesmoq",
   "down": "pastga",
   "millions": "million",
   "of": "…ning",
   "wood": "yog‘och",
   "farms": "ferma",
   "new": "yangi",
   "buildings": "bino",
   "when": "qachon; …ganda",
   "tree": "daraxt",
   "plant": "ekmoq",
   "one": "bir",
   "hundreds": "yuz",
   "years": "yil",
   "if": "agar",
   "you": "sen, siz",
   "today": "bugun",
   "your": "sening, sizning",
   "grandchildren": "nevaralar",
   "sit": "o‘tirmoq",
   "its": "uning"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Trees take carbon dioxide from the air.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "A street with trees is hotter than a street without trees.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Uzbekistan plants more trees than other countries.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Tree roots help to keep the soil in its place.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "Why does too much carbon dioxide cause a problem?",
    "options": [
     "It makes the air dirty.",
     "It makes the Earth hotter.",
     "It kills insects."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why do people cut down trees?",
    "options": [
     "for wood, farms and new buildings",
     "to make oxygen",
     "to protect the soil"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What does the writer say about planting a tree today?",
    "options": [
     "It is expensive.",
     "Your grandchildren can sit in its shade.",
     "It grows in one year."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "We need ___ to breathe.",
    "answer": "oxygen"
   },
   {
    "type": "gap",
    "q": "Birds make ___ in trees.",
    "answer": "nests"
   },
   {
    "type": "gap",
    "q": "A tree can live for ___ of years.",
    "answer": "hundreds"
   }
  ],
  "length": 181
 },
 {
  "n": 10,
  "week": 4,
  "topic": "Technology",
  "title": "Robots around us",
  "gapWords": 1,
  "text": [
   "When we hear the word \"robot\", we often think of a metal man from a film. But real robots look very different, and they are all around us.",
   "Many robots work in factories. In a car factory, robots paint cars and put the parts together. They work day and night, they never get tired and they make very few mistakes.",
   "Some robots work in hospitals. They help doctors in operations, because a robot's hand can make very small, careful movements. Other robots carry food and medicine from room to room.",
   "Robots are in our homes too. A robot vacuum cleaner moves around the house and cleans the floor on its own. Some people talk to smart speakers and ask them questions or ask them to play music.",
   "There are even robots on Mars! Since 1997, scientists have sent several robot cars to Mars. These robots take photos and study the rocks, and they send the information back to Earth.",
   "But robots cannot do everything. They cannot feel happy or sad, and they cannot understand people like a friend can. Jobs where you need to care about people are still human jobs."
  ],
  "words": [
   {
    "en": "metal",
    "uz": "metall"
   },
   {
    "en": "factory",
    "uz": "zavod, fabrika"
   },
   {
    "en": "paint",
    "uz": "bo‘yamoq"
   },
   {
    "en": "part",
    "uz": "qism, detal"
   },
   {
    "en": "operation",
    "uz": "operatsiya, jarrohlik"
   },
   {
    "en": "careful",
    "uz": "ehtiyotkor"
   },
   {
    "en": "movement",
    "uz": "harakat"
   },
   {
    "en": "medicine",
    "uz": "dori"
   },
   {
    "en": "vacuum cleaner",
    "uz": "changyutgich"
   },
   {
    "en": "on its own",
    "uz": "o‘zi, mustaqil"
   },
   {
    "en": "rock",
    "uz": "tosh, qoya"
   },
   {
    "en": "care about",
    "uz": "g‘amxo‘rlik qilmoq"
   }
  ],
  "marks": [
   {
    "f": "vacuum cleaner",
    "uz": "changyutgich",
    "en": "vacuum cleaner"
   },
   {
    "f": "operations",
    "uz": "operatsiya, jarrohlik",
    "en": "operation"
   },
   {
    "f": "on its own",
    "uz": "o‘zi, mustaqil",
    "en": "on its own"
   },
   {
    "f": "care about",
    "uz": "g‘amxo‘rlik qilmoq",
    "en": "care about"
   },
   {
    "f": "factories",
    "uz": "zavod, fabrika",
    "en": "factory"
   },
   {
    "f": "movements",
    "uz": "harakat",
    "en": "movement"
   },
   {
    "f": "medicine",
    "uz": "dori",
    "en": "medicine"
   },
   {
    "f": "factory",
    "uz": "zavod, fabrika",
    "en": "factory"
   },
   {
    "f": "careful",
    "uz": "ehtiyotkor",
    "en": "careful"
   },
   {
    "f": "metal",
    "uz": "metall",
    "en": "metal"
   },
   {
    "f": "paint",
    "uz": "bo‘yamoq",
    "en": "paint"
   },
   {
    "f": "parts",
    "uz": "qism, detal",
    "en": "part"
   },
   {
    "f": "rocks",
    "uz": "tosh, qoya",
    "en": "rock"
   }
  ],
  "ideas": [
   {
    "label": "Where robots work",
    "text": "factories, hospitals, homes, even Mars."
   },
   {
    "label": "Advantages",
    "text": "Robots never get tired and make very few mistakes; they can make small, careful movements."
   },
   {
    "label": "Limits",
    "text": "Robots cannot feel or understand people like a friend."
   },
   {
    "label": "Essay idea",
    "text": "Robots can do dangerous and boring jobs, but jobs that need care will stay human."
   }
  ],
  "gloss": {
   "when": "qachon; …ganda",
   "we": "biz",
   "hear": "eshitmoq",
   "the": "(aniq artikl)",
   "word": "so‘z",
   "robot": "robot",
   "often": "tez-tez",
   "think": "o‘ylamoq",
   "of": "…ning",
   "a": "bitta, bir (artikl)",
   "metal": "metall",
   "man": "erkak",
   "from": "…dan",
   "film": "film",
   "but": "lekin",
   "real": "haqiqiy",
   "robots": "robot",
   "look": "qaramoq",
   "very": "juda",
   "different": "turli; farqli",
   "and": "va",
   "they": "ular",
   "are": "bo‘lmoq (…dir)",
   "all": "hamma, barcha",
   "around": "atrofida",
   "us": "bizni",
   "many": "ko‘p",
   "work": "ishlamoq; ish",
   "in": "…da, ichida",
   "factories": "zavod, fabrika",
   "car": "mashina",
   "factory": "zavod, fabrika",
   "paint": "bo‘yamoq",
   "cars": "mashina",
   "put": "qo‘ymoq",
   "parts": "qism, detal",
   "together": "birga",
   "day": "kun",
   "night": "tun, kecha",
   "never": "hech qachon",
   "get": "olmoq; bo‘lib qolmoq",
   "tired": "charchagan",
   "make": "qilmoq, yasamoq",
   "few": "oz",
   "mistakes": "xato",
   "some": "ba’zi; biroz",
   "hospitals": "kasalxona",
   "help": "yordam bermoq; yordam",
   "doctors": "shifokor",
   "operations": "operatsiya, jarrohlik",
   "because": "chunki",
   "robot's": "robot",
   "hand": "qo‘l",
   "can": "…a olmoq",
   "small": "kichik",
   "careful": "ehtiyotkor",
   "movements": "harakat",
   "other": "boshqa",
   "carry": "olib yurmoq, tashimoq",
   "food": "ovqat",
   "medicine": "dori",
   "room": "xona",
   "to": "…ga",
   "our": "bizning",
   "homes": "uy",
   "too": "ham; juda (ortiqcha)",
   "vacuum": "vakuum (vacuum cleaner — changyutgich)",
   "cleaner": "farrosh",
   "moves": "harakatlanmoq; ko‘chmoq",
   "house": "uy",
   "cleans": "toza; tozalamoq",
   "floor": "pol, qavat",
   "on": "…da, ustida",
   "its": "uning",
   "own": "o‘z",
   "people": "odamlar",
   "talk": "gaplashmoq",
   "smart": "aqlli, zukko",
   "speakers": "karnay; so‘zlovchi",
   "ask": "so‘ramoq",
   "them": "ularni",
   "questions": "savol",
   "or": "yoki",
   "play": "o‘ynamoq",
   "music": "musiqa",
   "there": "u yerda; (there is/are) bor",
   "even": "hatto",
   "mars": "Mars (sayyora)",
   "since": "…dan beri",
   "scientists": "olim",
   "have": "ega bo‘lmoq",
   "sent": "yubordi",
   "several": "bir nechta",
   "these": "bular",
   "take": "olmoq",
   "photos": "surat",
   "study": "o‘qimoq; tadqiqot",
   "rocks": "tosh, qoya",
   "send": "yubormoq",
   "information": "ma’lumot",
   "back": "orqaga; qaytib",
   "earth": "yer (sayyora)",
   "cannot": "…a olmaydi",
   "do": "qilmoq",
   "everything": "hamma narsa",
   "feel": "his qilmoq",
   "happy": "baxtli, xursand",
   "sad": "xafa",
   "understand": "tushunmoq",
   "like": "kabi; yoqtirmoq",
   "friend": "do‘st",
   "jobs": "ish",
   "where": "qayerda",
   "you": "sen, siz",
   "need": "kerak bo‘lmoq",
   "care": "g‘amxo‘rlik",
   "about": "haqida; taxminan",
   "still": "hali ham",
   "human": "inson"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Most real robots look like metal men.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Robots in car factories paint cars.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Robot vacuum cleaners are expensive.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "There are robots on Mars.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "Why are robots useful in operations?",
    "options": [
     "They are cheap.",
     "They can make very small, careful movements.",
     "They can talk to the patient."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What do the robots on Mars do?",
    "options": [
     "They build houses.",
     "They take photos and study the rocks.",
     "They look for water to drink."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What can robots NOT do, according to the passage?",
    "options": [
     "work at night",
     "carry medicine",
     "feel happy or sad"
    ],
    "answer": 2
   },
   {
    "type": "gap",
    "q": "Robots in factories never get ___ .",
    "answer": "tired"
   },
   {
    "type": "gap",
    "q": "Since ___ , scientists have sent robot cars to Mars.",
    "answer": "1997"
   },
   {
    "type": "gap",
    "q": "Jobs where you need to ___ about people are still human jobs.",
    "answer": "care"
   }
  ],
  "length": 190
 },
 {
  "n": 11,
  "week": 4,
  "topic": "Work",
  "title": "Working from home",
  "gapWords": 1,
  "text": [
   "Twenty years ago, almost everyone went to an office or a factory every day. Today, many people work from home. They use a computer, the internet and video calls.",
   "This change was very fast in 2020. Because of a dangerous illness, many offices closed, and millions of people started to work from home. After the illness, many of them did not want to go back to the office.",
   "Working from home has many advantages. People do not need to travel to work, so they save time and money. They can spend more time with their families. Some people also say that they work better in a quiet room at home.",
   "But there are disadvantages too. Some people feel lonely, because they do not see their colleagues. Others find it hard to stop working in the evening, because their office is in their home. Children and pets can also make it difficult to work!",
   "Today, many companies try to mix the two. Workers go to the office on some days and work from home on other days. Not every job can be done from home, of course. A doctor, a bus driver or a cook must go to work."
  ],
  "words": [
   {
    "en": "office",
    "uz": "ofis, idora"
   },
   {
    "en": "video call",
    "uz": "videoqo‘ng‘iroq"
   },
   {
    "en": "illness",
    "uz": "kasallik"
   },
   {
    "en": "save",
    "uz": "tejamoq"
   },
   {
    "en": "spend",
    "uz": "(vaqt) o‘tkazmoq"
   },
   {
    "en": "disadvantage",
    "uz": "kamchilik"
   },
   {
    "en": "lonely",
    "uz": "yolg‘iz"
   },
   {
    "en": "colleague",
    "uz": "hamkasb"
   },
   {
    "en": "pet",
    "uz": "uy hayvoni"
   },
   {
    "en": "mix",
    "uz": "aralashtirmoq"
   },
   {
    "en": "cook",
    "uz": "oshpaz"
   }
  ],
  "marks": [
   {
    "f": "disadvantages",
    "uz": "kamchilik",
    "en": "disadvantage"
   },
   {
    "f": "video calls",
    "uz": "videoqo‘ng‘iroq",
    "en": "video call"
   },
   {
    "f": "colleagues",
    "uz": "hamkasb",
    "en": "colleague"
   },
   {
    "f": "offices",
    "uz": "ofis, idora",
    "en": "office"
   },
   {
    "f": "illness",
    "uz": "kasallik",
    "en": "illness"
   },
   {
    "f": "office",
    "uz": "ofis, idora",
    "en": "office"
   },
   {
    "f": "lonely",
    "uz": "yolg‘iz",
    "en": "lonely"
   },
   {
    "f": "spend",
    "uz": "(vaqt) o‘tkazmoq",
    "en": "spend"
   },
   {
    "f": "save",
    "uz": "tejamoq",
    "en": "save"
   },
   {
    "f": "pets",
    "uz": "uy hayvoni",
    "en": "pet"
   },
   {
    "f": "cook",
    "uz": "oshpaz",
    "en": "cook"
   },
   {
    "f": "mix",
    "uz": "aralashtirmoq",
    "en": "mix"
   }
  ],
  "ideas": [
   {
    "label": "Advantages",
    "text": "no travel, so people save time and money; more time with family; a quiet place to work."
   },
   {
    "label": "Disadvantages",
    "text": "people feel lonely; it is hard to stop working in the evening; children and pets."
   },
   {
    "label": "Solution",
    "text": "Many companies mix the two — some days in the office, some days at home."
   },
   {
    "label": "Note",
    "text": "Not every job can be done from home (doctors, drivers, cooks)."
   }
  ],
  "gloss": {
   "twenty": "yigirma",
   "years": "yil",
   "ago": "oldin",
   "almost": "deyarli",
   "everyone": "hamma",
   "went": "bordi",
   "to": "…ga",
   "an": "bitta, bir (artikl)",
   "office": "ofis, idora",
   "or": "yoki",
   "a": "bitta, bir (artikl)",
   "factory": "zavod, fabrika",
   "every": "har bir",
   "day": "kun",
   "today": "bugun",
   "many": "ko‘p",
   "people": "odamlar",
   "work": "ishlamoq; ish",
   "from": "…dan",
   "home": "uy",
   "they": "ular",
   "use": "ishlatmoq",
   "computer": "kompyuter",
   "the": "(aniq artikl)",
   "internet": "internet",
   "and": "va",
   "video": "video",
   "calls": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "this": "bu",
   "change": "o‘zgarmoq; o‘zgarish",
   "was": "edi",
   "very": "juda",
   "fast": "tez",
   "in": "…da, ichida",
   "because": "chunki",
   "of": "…ning",
   "dangerous": "xavfli",
   "illness": "kasallik",
   "offices": "ofis, idora",
   "closed": "yopmoq",
   "millions": "million",
   "started": "boshlamoq",
   "after": "keyin",
   "them": "ularni",
   "did": "qildi",
   "not": "emas",
   "want": "xohlamoq",
   "go": "bormoq",
   "back": "orqaga; qaytib",
   "working": "ishlamoq; ish",
   "has": "ega bo‘lmoq",
   "advantages": "ustunlik",
   "do": "qilmoq",
   "need": "kerak bo‘lmoq",
   "travel": "sayohat qilmoq",
   "so": "shuning uchun; shunday",
   "save": "tejamoq",
   "time": "vaqt; marta",
   "money": "pul",
   "can": "…a olmoq",
   "spend": "(vaqt) o‘tkazmoq",
   "more": "ko‘proq",
   "with": "bilan",
   "their": "ularning",
   "families": "oila",
   "some": "ba’zi; biroz",
   "also": "ham, shuningdek",
   "say": "aytmoq",
   "that": "u; bu; …ki",
   "better": "yaxshiroq",
   "quiet": "tinch, jim",
   "room": "xona",
   "at": "…da",
   "but": "lekin",
   "there": "u yerda; (there is/are) bor",
   "are": "bo‘lmoq (…dir)",
   "disadvantages": "kamchilik",
   "too": "ham; juda (ortiqcha)",
   "feel": "his qilmoq",
   "lonely": "yolg‘iz",
   "see": "ko‘rmoq",
   "colleagues": "hamkasb",
   "others": "boshqa",
   "find": "topmoq",
   "it": "u (narsa)",
   "hard": "qiyin; qattiq",
   "stop": "to‘xtatmoq; to‘xtamoq",
   "evening": "kechqurun",
   "is": "bo‘lmoq (…dir)",
   "children": "bolalar",
   "pets": "uy hayvoni",
   "make": "qilmoq, yasamoq",
   "difficult": "qiyin",
   "companies": "kompaniya",
   "try": "harakat qilmoq",
   "mix": "aralashtirmoq",
   "two": "ikki",
   "workers": "ishchi",
   "on": "…da, ustida",
   "days": "kun",
   "other": "boshqa",
   "job": "ish",
   "be": "bo‘lmoq (…dir)",
   "done": "qilingan",
   "course": "kurs (of course — albatta)",
   "doctor": "shifokor",
   "bus": "avtobus",
   "driver": "haydovchi",
   "cook": "oshpaz",
   "must": "…ishi shart"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Twenty years ago, most people went to work every day.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "After 2020, all workers went back to the office.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "People who work from home earn more money.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Some people feel lonely when they work from home.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "Why did many offices close in 2020?",
    "options": [
     "because of a dangerous illness",
     "because of the internet",
     "because workers were lonely"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "Why is it hard for some people to stop working in the evening?",
    "options": [
     "They have a lot of work.",
     "Their office is in their home.",
     "Their boss calls them."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What do many companies do today?",
    "options": [
     "They close their offices.",
     "They mix office days and home days.",
     "They only use video calls."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "People who work from home save time and ___ .",
    "answer": "money"
   },
   {
    "type": "gap",
    "q": "Some people do not see their ___ , so they feel lonely.",
    "answer": "colleagues"
   },
   {
    "type": "gap",
    "q": "A doctor, a bus driver or a ___ must go to work.",
    "answer": "cook"
   }
  ],
  "length": 197
 },
 {
  "n": 12,
  "week": 4,
  "topic": "Crime",
  "title": "Fingerprints",
  "gapWords": 1,
  "text": [
   "Look at the end of your fingers. Can you see the small lines? These lines make your fingerprints. Every person in the world has different fingerprints. Even twins who look the same have different fingerprints!",
   "Our fingerprints form before we are born, and they do not change during our life. When we touch something, we often leave a fingerprint on it. Most fingerprints are invisible, but special powder can make them visible.",
   "For more than one hundred years, the police have used fingerprints to find criminals. When a thief touches a window or a door, he can leave his fingerprints there. The police take the fingerprints and compare them with fingerprints on their computers. Today, a computer can check millions of fingerprints in a few seconds.",
   "Fingerprints are useful in other places too. Many smartphones open with your fingerprint, and in some schools, students use their fingerprint to get lunch.",
   "Here is an interesting fact: koalas, the animals from Australia, have fingerprints too. Their fingerprints are very similar to ours, so similar that experts can find it difficult to see the difference!"
  ],
  "words": [
   {
    "en": "fingerprint",
    "uz": "barmoq izi"
   },
   {
    "en": "line",
    "uz": "chiziq"
   },
   {
    "en": "twins",
    "uz": "egizaklar"
   },
   {
    "en": "form",
    "uz": "shakllanmoq"
   },
   {
    "en": "born",
    "uz": "tug‘ilgan"
   },
   {
    "en": "touch",
    "uz": "tegmoq"
   },
   {
    "en": "invisible",
    "uz": "ko‘rinmas"
   },
   {
    "en": "powder",
    "uz": "kukun"
   },
   {
    "en": "compare",
    "uz": "solishtirmoq"
   },
   {
    "en": "check",
    "uz": "tekshirmoq"
   },
   {
    "en": "similar",
    "uz": "o‘xshash"
   },
   {
    "en": "expert",
    "uz": "mutaxassis"
   }
  ],
  "marks": [
   {
    "f": "fingerprints",
    "uz": "barmoq izi",
    "en": "fingerprint"
   },
   {
    "f": "fingerprint",
    "uz": "barmoq izi",
    "en": "fingerprint"
   },
   {
    "f": "invisible",
    "uz": "ko‘rinmas",
    "en": "invisible"
   },
   {
    "f": "touches",
    "uz": "tegmoq",
    "en": "touch"
   },
   {
    "f": "compare",
    "uz": "solishtirmoq",
    "en": "compare"
   },
   {
    "f": "similar",
    "uz": "o‘xshash",
    "en": "similar"
   },
   {
    "f": "experts",
    "uz": "mutaxassis",
    "en": "expert"
   },
   {
    "f": "powder",
    "uz": "kukun",
    "en": "powder"
   },
   {
    "f": "lines",
    "uz": "chiziq",
    "en": "line"
   },
   {
    "f": "twins",
    "uz": "egizaklar",
    "en": "twins"
   },
   {
    "f": "touch",
    "uz": "tegmoq",
    "en": "touch"
   },
   {
    "f": "check",
    "uz": "tekshirmoq",
    "en": "check"
   },
   {
    "f": "form",
    "uz": "shakllanmoq",
    "en": "form"
   },
   {
    "f": "born",
    "uz": "tug‘ilgan",
    "en": "born"
   }
  ],
  "ideas": [
   {
    "label": "Facts",
    "text": "Every person has different fingerprints, even twins; they do not change during our life."
   },
   {
    "label": "Use in crime",
    "text": "The police take fingerprints and compare them with millions on their computers."
   },
   {
    "label": "Other uses",
    "text": "smartphones, school lunches."
   },
   {
    "label": "Essay idea",
    "text": "Technology like fingerprints helps the police catch criminals faster."
   }
  ],
  "gloss": {
   "look": "qaramoq",
   "at": "…da",
   "the": "(aniq artikl)",
   "end": "oxir",
   "of": "…ning",
   "your": "sening, sizning",
   "fingers": "barmoq",
   "can": "…a olmoq",
   "you": "sen, siz",
   "see": "ko‘rmoq",
   "small": "kichik",
   "lines": "chiziq",
   "these": "bular",
   "make": "qilmoq, yasamoq",
   "fingerprints": "barmoq izi",
   "every": "har bir",
   "person": "odam, shaxs",
   "in": "…da, ichida",
   "world": "dunyo",
   "has": "ega bo‘lmoq",
   "different": "turli; farqli",
   "even": "hatto",
   "twins": "egizaklar",
   "who": "kim",
   "same": "bir xil",
   "have": "ega bo‘lmoq",
   "our": "bizning",
   "form": "shakllanmoq",
   "before": "oldin",
   "we": "biz",
   "are": "bo‘lmoq (…dir)",
   "born": "tug‘ilgan",
   "and": "va",
   "they": "ular",
   "do": "qilmoq",
   "not": "emas",
   "change": "o‘zgarmoq; o‘zgarish",
   "during": "davomida",
   "life": "hayot",
   "when": "qachon; …ganda",
   "touch": "tegmoq",
   "something": "nimadir",
   "often": "tez-tez",
   "leave": "qoldirmoq; ketmoq",
   "a": "bitta, bir (artikl)",
   "fingerprint": "barmoq izi",
   "on": "…da, ustida",
   "it": "u (narsa)",
   "most": "eng ko‘p; ko‘pchilik",
   "invisible": "ko‘rinmas",
   "but": "lekin",
   "special": "maxsus",
   "powder": "kukun",
   "them": "ularni",
   "visible": "ko‘rinadigan",
   "for": "uchun",
   "more": "ko‘proq",
   "than": "…dan (ko‘ra)",
   "one": "bir",
   "hundred": "yuz",
   "years": "yil",
   "police": "politsiya",
   "used": "ishlatmoq",
   "to": "…ga",
   "find": "topmoq",
   "criminals": "jinoyatchi / jinoiy",
   "thief": "o‘g‘ri",
   "touches": "tegmoq",
   "window": "deraza",
   "or": "yoki",
   "door": "eshik",
   "he": "u (erkak)",
   "his": "uning",
   "there": "u yerda; (there is/are) bor",
   "take": "olmoq",
   "compare": "solishtirmoq",
   "with": "bilan",
   "their": "ularning",
   "computers": "kompyuter",
   "today": "bugun",
   "computer": "kompyuter",
   "check": "tekshirmoq",
   "millions": "million",
   "few": "oz",
   "seconds": "ikkinchi; soniya",
   "useful": "foydali",
   "other": "boshqa",
   "places": "joy",
   "too": "ham; juda (ortiqcha)",
   "many": "ko‘p",
   "smartphones": "smartfon",
   "open": "ochmoq; ochiq",
   "some": "ba’zi; biroz",
   "schools": "maktab",
   "students": "o‘quvchi, talaba",
   "use": "ishlatmoq",
   "get": "olmoq; bo‘lib qolmoq",
   "lunch": "tushlik",
   "here": "bu yerda",
   "is": "bo‘lmoq (…dir)",
   "an": "bitta, bir (artikl)",
   "interesting": "qiziqarli",
   "fact": "fakt",
   "koalas": "koala (Avstraliya hayvoni)",
   "animals": "hayvon",
   "from": "…dan",
   "australia": "Avstraliya",
   "very": "juda",
   "similar": "o‘xshash",
   "ours": "bizniki",
   "so": "shuning uchun; shunday",
   "that": "u; bu; …ki",
   "experts": "mutaxassis",
   "difficult": "qiyin",
   "difference": "farq"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Twins who look the same have the same fingerprints.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Our fingerprints do not change during our life.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "The police find most criminals with fingerprints.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Special powder can make invisible fingerprints visible.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "How long have the police used fingerprints?",
    "options": [
     "for about twenty years",
     "for more than one hundred years",
     "for one thousand years"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "How fast can a computer check millions of fingerprints?",
    "options": [
     "in a few hours",
     "in one day",
     "in a few seconds"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What is interesting about koalas?",
    "options": [
     "They live in Asia.",
     "Their fingerprints are very similar to ours.",
     "They have no fingerprints."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Our fingerprints form before we are ___ .",
    "answer": "born"
   },
   {
    "type": "gap",
    "q": "Many ___ open with your fingerprint.",
    "answer": "smartphones"
   },
   {
    "type": "gap",
    "q": "Koalas come from ___ .",
    "answer": "Australia"
   }
  ],
  "length": 182
 },
 {
  "n": 13,
  "week": 5,
  "topic": "Health",
  "title": "Breakfast: the most important meal?",
  "gapWords": 1,
  "text": [
   "Many people say that breakfast is the most important meal of the day. Is this true?",
   "At night, we do not eat for ten or twelve hours. In the morning, the body needs energy for the new day. Breakfast gives us this energy. The word \"breakfast\" means \"break the fast\", or stop not eating.",
   "Scientists say that children who eat a good breakfast often do better at school. They can concentrate in lessons, and they remember more. Children who do not eat breakfast often feel hungry and tired before lunch.",
   "But what is a good breakfast? Eggs, bread, cheese, fruit, milk and porridge are good choices. They give us energy for many hours. Sweet cakes, biscuits and sweet drinks are not good choices. They give us energy very quickly, but after an hour we feel hungry again.",
   "Some people say they have no time for breakfast. Here is an idea: get up fifteen minutes earlier. Or prepare your breakfast the night before. A banana and a glass of milk take only two minutes!"
  ],
  "words": [
   {
    "en": "meal",
    "uz": "ovqat (nonushta, tushlik, kechki ovqat)"
   },
   {
    "en": "energy",
    "uz": "quvvat, energiya"
   },
   {
    "en": "fast",
    "uz": "ro‘za, och qolish"
   },
   {
    "en": "hungry",
    "uz": "och"
   },
   {
    "en": "lunch",
    "uz": "tushlik"
   },
   {
    "en": "cheese",
    "uz": "pishloq"
   },
   {
    "en": "porridge",
    "uz": "bo‘tqa"
   },
   {
    "en": "choice",
    "uz": "tanlov"
   },
   {
    "en": "sweet",
    "uz": "shirin"
   },
   {
    "en": "biscuit",
    "uz": "pechenye"
   },
   {
    "en": "prepare",
    "uz": "tayyorlamoq"
   },
   {
    "en": "get up",
    "uz": "turmoq (o‘rindan)"
   }
  ],
  "marks": [
   {
    "f": "porridge",
    "uz": "bo‘tqa",
    "en": "porridge"
   },
   {
    "f": "biscuits",
    "uz": "pechenye",
    "en": "biscuit"
   },
   {
    "f": "choices",
    "uz": "tanlov",
    "en": "choice"
   },
   {
    "f": "prepare",
    "uz": "tayyorlamoq",
    "en": "prepare"
   },
   {
    "f": "energy",
    "uz": "quvvat, energiya",
    "en": "energy"
   },
   {
    "f": "hungry",
    "uz": "och",
    "en": "hungry"
   },
   {
    "f": "cheese",
    "uz": "pishloq",
    "en": "cheese"
   },
   {
    "f": "get up",
    "uz": "turmoq (o‘rindan)",
    "en": "get up"
   },
   {
    "f": "lunch",
    "uz": "tushlik",
    "en": "lunch"
   },
   {
    "f": "sweet",
    "uz": "shirin",
    "en": "sweet"
   },
   {
    "f": "meal",
    "uz": "ovqat (nonushta, tushlik, kechki ovqat)",
    "en": "meal"
   },
   {
    "f": "fast",
    "uz": "ro‘za, och qolish",
    "en": "fast"
   }
  ],
  "ideas": [
   {
    "label": "Why breakfast is important",
    "text": "The body needs energy after ten or twelve hours without food."
   },
   {
    "label": "Result",
    "text": "Children who eat a good breakfast concentrate better and remember more."
   },
   {
    "label": "Good choices",
    "text": "eggs, bread, cheese, fruit, milk, porridge. Bad choices: sweet cakes, biscuits, sweet drinks."
   },
   {
    "label": "Solution for busy people",
    "text": "get up fifteen minutes earlier or prepare breakfast the night before."
   }
  ],
  "gloss": {
   "many": "ko‘p",
   "people": "odamlar",
   "say": "aytmoq",
   "that": "u; bu; …ki",
   "breakfast": "nonushta",
   "is": "bo‘lmoq (…dir)",
   "the": "(aniq artikl)",
   "most": "eng ko‘p; ko‘pchilik",
   "important": "muhim",
   "meal": "ovqat (nonushta, tushlik, kechki ovqat)",
   "of": "…ning",
   "day": "kun",
   "this": "bu",
   "true": "to‘g‘ri, haqiqiy",
   "at": "…da",
   "night": "tun, kecha",
   "we": "biz",
   "do": "qilmoq",
   "not": "emas",
   "eat": "yemoq",
   "for": "uchun",
   "ten": "o‘n",
   "or": "yoki",
   "twelve": "o‘n ikki",
   "hours": "soat",
   "in": "…da, ichida",
   "morning": "ertalab",
   "body": "tana",
   "needs": "kerak bo‘lmoq",
   "energy": "quvvat, energiya",
   "new": "yangi",
   "gives": "bermoq",
   "us": "bizni",
   "word": "so‘z",
   "means": "anglatmoq",
   "break": "sinmoq; tanaffus",
   "fast": "ro‘za, och qolish",
   "stop": "to‘xtatmoq; to‘xtamoq",
   "eating": "yemoq",
   "scientists": "olim",
   "children": "bolalar",
   "who": "kim",
   "a": "bitta, bir (artikl)",
   "good": "yaxshi",
   "often": "tez-tez",
   "better": "yaxshiroq",
   "school": "maktab",
   "they": "ular",
   "can": "…a olmoq",
   "concentrate": "diqqatni jamlamoq",
   "lessons": "dars",
   "and": "va",
   "remember": "eslamoq",
   "more": "ko‘proq",
   "feel": "his qilmoq",
   "hungry": "och",
   "tired": "charchagan",
   "before": "oldin",
   "lunch": "tushlik",
   "but": "lekin",
   "what": "nima",
   "eggs": "tuxum",
   "bread": "non",
   "cheese": "pishloq",
   "fruit": "meva",
   "milk": "sut",
   "porridge": "bo‘tqa",
   "are": "bo‘lmoq (…dir)",
   "choices": "tanlov",
   "give": "bermoq",
   "sweet": "shirin",
   "cakes": "tort, pirog",
   "biscuits": "pechenye",
   "drinks": "ichmoq",
   "very": "juda",
   "quickly": "tez",
   "after": "keyin",
   "an": "bitta, bir (artikl)",
   "hour": "soat",
   "again": "yana",
   "some": "ba’zi; biroz",
   "have": "ega bo‘lmoq",
   "no": "yo‘q; hech",
   "time": "vaqt; marta",
   "here": "bu yerda",
   "idea": "g‘oya, fikr",
   "get": "olmoq; bo‘lib qolmoq",
   "up": "yuqoriga",
   "fifteen": "o‘n besh",
   "minutes": "daqiqa",
   "earlier": "erta",
   "prepare": "tayyorlamoq",
   "your": "sening, sizning",
   "banana": "banan",
   "glass": "stakan; shisha",
   "take": "olmoq",
   "only": "faqat",
   "two": "ikki"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "We do not eat for ten or twelve hours at night.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "The word \"breakfast\" means \"a fast meal\".",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Most children in the world eat breakfast.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Children who do not eat breakfast often feel tired before lunch.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "Why are sweet cakes not a good breakfast?",
    "options": [
     "They are expensive.",
     "We feel hungry again after an hour.",
     "They take a long time to prepare."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Which is a good choice for breakfast?",
    "options": [
     "biscuits",
     "sweet drinks",
     "porridge"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What is the writer's idea for people with no time?",
    "options": [
     "Eat breakfast at school.",
     "Get up fifteen minutes earlier.",
     "Eat a big lunch."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "In the morning, the body needs ___ for the new day.",
    "answer": "energy"
   },
   {
    "type": "gap",
    "q": "Children who eat a good breakfast often do better at ___ .",
    "answer": "school"
   },
   {
    "type": "gap",
    "q": "A banana and a glass of milk take only ___ minutes.",
    "answer": "two|2"
   }
  ],
  "length": 173
 },
 {
  "n": 14,
  "week": 5,
  "topic": "Education",
  "title": "Libraries: more than books",
  "gapWords": 1,
  "text": [
   "A library is a place where you can read and borrow books for free. But modern libraries are much more than books.",
   "Libraries are very old. More than two thousand years ago, the Library of Alexandria in Egypt had thousands of books. In those days, people wrote books by hand, so every book was very valuable.",
   "Today, the biggest library in the world is the Library of Congress in Washington, in the United States. It has more than one hundred and seventy million things: books, maps, photos, films and music.",
   "What can you do in a modern library? You can borrow books, of course, but you can also borrow e-books and audiobooks on your phone. You can use computers and the internet for free. Many libraries have clubs for children, English lessons and quiet rooms for students.",
   "Libraries are very important for people who do not have much money. Not everyone can buy books or a computer, but everyone can go to the library.",
   "So, when did you last visit your library? Maybe it is time to go again!"
  ],
  "words": [
   {
    "en": "library",
    "uz": "kutubxona"
   },
   {
    "en": "borrow",
    "uz": "qarzga olmoq"
   },
   {
    "en": "for free",
    "uz": "bepul"
   },
   {
    "en": "modern",
    "uz": "zamonaviy"
   },
   {
    "en": "by hand",
    "uz": "qo‘lda"
   },
   {
    "en": "valuable",
    "uz": "qimmatli"
   },
   {
    "en": "e-book",
    "uz": "elektron kitob"
   },
   {
    "en": "audiobook",
    "uz": "audiokitob"
   },
   {
    "en": "club",
    "uz": "to‘garak, klub"
   },
   {
    "en": "quiet",
    "uz": "tinch, jim"
   }
  ],
  "marks": [
   {
    "f": "audiobooks",
    "uz": "audiokitob",
    "en": "audiobook"
   },
   {
    "f": "libraries",
    "uz": "kutubxona",
    "en": "library"
   },
   {
    "f": "for free",
    "uz": "bepul",
    "en": "for free"
   },
   {
    "f": "valuable",
    "uz": "qimmatli",
    "en": "valuable"
   },
   {
    "f": "library",
    "uz": "kutubxona",
    "en": "library"
   },
   {
    "f": "by hand",
    "uz": "qo‘lda",
    "en": "by hand"
   },
   {
    "f": "e-books",
    "uz": "elektron kitob",
    "en": "e-book"
   },
   {
    "f": "borrow",
    "uz": "qarzga olmoq",
    "en": "borrow"
   },
   {
    "f": "modern",
    "uz": "zamonaviy",
    "en": "modern"
   },
   {
    "f": "clubs",
    "uz": "to‘garak, klub",
    "en": "club"
   },
   {
    "f": "quiet",
    "uz": "tinch, jim",
    "en": "quiet"
   }
  ],
  "ideas": [
   {
    "label": "Past",
    "text": "The Library of Alexandria in Egypt had thousands of hand-written books."
   },
   {
    "label": "Today",
    "text": "libraries lend e-books and audiobooks, have free computers, clubs and quiet rooms."
   },
   {
    "label": "Why important",
    "text": "Everyone can use a library, even people who do not have much money."
   },
   {
    "label": "Essay idea",
    "text": "Libraries are still important in the age of the internet."
   }
  ],
  "gloss": {
   "a": "bitta, bir (artikl)",
   "library": "kutubxona",
   "is": "bo‘lmoq (…dir)",
   "place": "joy",
   "where": "qayerda",
   "you": "sen, siz",
   "can": "…a olmoq",
   "read": "o‘qimoq",
   "and": "va",
   "borrow": "qarzga olmoq",
   "books": "kitob",
   "for": "uchun",
   "free": "bepul; bo‘sh",
   "but": "lekin",
   "modern": "zamonaviy",
   "libraries": "kutubxona",
   "are": "bo‘lmoq (…dir)",
   "much": "ko‘p",
   "more": "ko‘proq",
   "than": "…dan (ko‘ra)",
   "very": "juda",
   "old": "eski; qari",
   "two": "ikki",
   "thousand": "ming",
   "years": "yil",
   "ago": "oldin",
   "the": "(aniq artikl)",
   "of": "…ning",
   "alexandria": "Iskandariya (Misrdagi shahar)",
   "in": "…da, ichida",
   "egypt": "Misr",
   "had": "ega edi",
   "thousands": "ming",
   "those": "ular, o‘shalar",
   "days": "kun",
   "people": "odamlar",
   "wrote": "yozdi",
   "by": "tomonidan; yonida",
   "hand": "qo‘l",
   "so": "shuning uchun; shunday",
   "every": "har bir",
   "book": "kitob",
   "was": "edi",
   "valuable": "qimmatli",
   "today": "bugun",
   "biggest": "katta",
   "world": "dunyo",
   "congress": "kongress",
   "washington": "Vashington (shahar)",
   "united": "birlashgan",
   "states": "shtat; davlat",
   "it": "u (narsa)",
   "has": "ega bo‘lmoq",
   "one": "bir",
   "hundred": "yuz",
   "seventy": "yetmish",
   "million": "million",
   "things": "narsa",
   "maps": "xarita",
   "photos": "surat",
   "films": "film",
   "music": "musiqa",
   "what": "nima",
   "do": "qilmoq",
   "course": "kurs (of course — albatta)",
   "also": "ham, shuningdek",
   "e": "(e-book — elektron kitob)",
   "audiobooks": "audiokitob",
   "on": "…da, ustida",
   "your": "sening, sizning",
   "phone": "telefon",
   "use": "ishlatmoq",
   "computers": "kompyuter",
   "internet": "internet",
   "many": "ko‘p",
   "have": "ega bo‘lmoq",
   "clubs": "to‘garak, klub",
   "children": "bolalar",
   "english": "ingliz (tili)",
   "lessons": "dars",
   "quiet": "tinch, jim",
   "rooms": "xona",
   "students": "o‘quvchi, talaba",
   "important": "muhim",
   "who": "kim",
   "not": "emas",
   "money": "pul",
   "everyone": "hamma",
   "buy": "sotib olmoq",
   "or": "yoki",
   "computer": "kompyuter",
   "go": "bormoq",
   "to": "…ga",
   "when": "qachon; …ganda",
   "did": "qildi",
   "last": "oxirgi",
   "visit": "tashrif buyurmoq",
   "maybe": "balki",
   "time": "vaqt; marta",
   "again": "yana"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "You can borrow books from a library for free.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "The Library of Alexandria was in Greece.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "The Library of Congress is the oldest library in the world.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Some libraries have English lessons.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "Why was every book valuable two thousand years ago?",
    "options": [
     "Books were very big.",
     "People wrote them by hand.",
     "Only kings could read."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Where is the Library of Congress?",
    "options": [
     "in London",
     "in Egypt",
     "in Washington"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "Who are libraries very important for?",
    "options": [
     "rich people",
     "people who do not have much money",
     "old people only"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "The Library of Congress has more than one hundred and seventy ___ things.",
    "answer": "million"
   },
   {
    "type": "gap",
    "q": "You can borrow e-books and ___ on your phone.",
    "answer": "audiobooks"
   },
   {
    "type": "gap",
    "q": "Many libraries have ___ rooms for students.",
    "answer": "quiet"
   }
  ],
  "length": 180
 },
 {
  "n": 15,
  "week": 5,
  "topic": "Environment",
  "title": "Why bees are important",
  "gapWords": 1,
  "text": [
   "When people think of bees, they often think of honey. But bees do something much more important than making honey.",
   "Bees fly from flower to flower. They drink a sweet liquid called nectar, and they carry pollen from one flower to another. Plants need this pollen to make fruit and seeds. This is called pollination.",
   "Without bees, many plants cannot make fruit. Apples, cherries, melons, almonds and many other foods need bees. Scientists say that about one in every three bites of our food depends on bees and other insects.",
   "But there is a problem. In many countries, there are fewer and fewer bees. Farmers use chemicals to kill insects, and these chemicals kill bees too. Also, there are fewer wild flowers, because people build houses and roads where flowers grew.",
   "How can we help bees? Plant flowers in your garden or on your balcony. Do not use chemicals on your plants. And buy honey from local beekeepers.",
   "Here is an interesting fact: a bee has five eyes! Two big eyes are on the sides of its head, and three small eyes are on the top."
  ],
  "words": [
   {
    "en": "bee",
    "uz": "asalari"
   },
   {
    "en": "honey",
    "uz": "asal"
   },
   {
    "en": "flower",
    "uz": "gul"
   },
   {
    "en": "liquid",
    "uz": "suyuqlik"
   },
   {
    "en": "pollen",
    "uz": "gulchang"
   },
   {
    "en": "seed",
    "uz": "urug‘"
   },
   {
    "en": "pollination",
    "uz": "changlanish"
   },
   {
    "en": "depend on",
    "uz": "…ga bog‘liq bo‘lmoq"
   },
   {
    "en": "fewer",
    "uz": "kamroq (sanaladigan)"
   },
   {
    "en": "chemical",
    "uz": "kimyoviy modda"
   },
   {
    "en": "wild",
    "uz": "yovvoyi"
   },
   {
    "en": "local",
    "uz": "mahalliy"
   },
   {
    "en": "beekeeper",
    "uz": "asalarichi"
   }
  ],
  "marks": [
   {
    "f": "pollination",
    "uz": "changlanish",
    "en": "pollination"
   },
   {
    "f": "depends on",
    "uz": "…ga bog‘liq bo‘lmoq",
    "en": "depend on"
   },
   {
    "f": "beekeepers",
    "uz": "asalarichi",
    "en": "beekeeper"
   },
   {
    "f": "chemicals",
    "uz": "kimyoviy modda",
    "en": "chemical"
   },
   {
    "f": "flowers",
    "uz": "gul",
    "en": "flower"
   },
   {
    "f": "flower",
    "uz": "gul",
    "en": "flower"
   },
   {
    "f": "liquid",
    "uz": "suyuqlik",
    "en": "liquid"
   },
   {
    "f": "pollen",
    "uz": "gulchang",
    "en": "pollen"
   },
   {
    "f": "honey",
    "uz": "asal",
    "en": "honey"
   },
   {
    "f": "seeds",
    "uz": "urug‘",
    "en": "seed"
   },
   {
    "f": "fewer",
    "uz": "kamroq (sanaladigan)",
    "en": "fewer"
   },
   {
    "f": "local",
    "uz": "mahalliy",
    "en": "local"
   },
   {
    "f": "bees",
    "uz": "asalari",
    "en": "bee"
   },
   {
    "f": "wild",
    "uz": "yovvoyi",
    "en": "wild"
   },
   {
    "f": "bee",
    "uz": "asalari",
    "en": "bee"
   }
  ],
  "ideas": [
   {
    "label": "Why bees are important",
    "text": "pollination — about one in three bites of our food depends on bees and insects."
   },
   {
    "label": "Problem",
    "text": "There are fewer bees because of chemicals and fewer wild flowers."
   },
   {
    "label": "Solution",
    "text": "plant flowers, do not use chemicals, buy honey from local beekeepers."
   },
   {
    "label": "Essay idea",
    "text": "Farmers should use fewer chemicals to protect bees."
   }
  ],
  "gloss": {
   "when": "qachon; …ganda",
   "people": "odamlar",
   "think": "o‘ylamoq",
   "of": "…ning",
   "bees": "asalari",
   "they": "ular",
   "often": "tez-tez",
   "honey": "asal",
   "but": "lekin",
   "do": "qilmoq",
   "something": "nimadir",
   "much": "ko‘p",
   "more": "ko‘proq",
   "important": "muhim",
   "than": "…dan (ko‘ra)",
   "making": "qilmoq, yasamoq",
   "fly": "uchmoq",
   "from": "…dan",
   "flower": "gul",
   "to": "…ga",
   "drink": "ichmoq",
   "a": "bitta, bir (artikl)",
   "sweet": "shirin",
   "liquid": "suyuqlik",
   "called": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "nectar": "nektar",
   "and": "va",
   "carry": "olib yurmoq, tashimoq",
   "pollen": "gulchang",
   "one": "bir",
   "another": "boshqa bir",
   "plants": "o‘simlik; ekmoq",
   "need": "kerak bo‘lmoq",
   "this": "bu",
   "make": "qilmoq, yasamoq",
   "fruit": "meva",
   "seeds": "urug‘",
   "is": "bo‘lmoq (…dir)",
   "pollination": "changlanish",
   "without": "…siz",
   "many": "ko‘p",
   "cannot": "…a olmaydi",
   "apples": "olma",
   "cherries": "gilos",
   "melons": "qovun",
   "almonds": "bodom",
   "other": "boshqa",
   "foods": "ovqat",
   "scientists": "olim",
   "say": "aytmoq",
   "that": "u; bu; …ki",
   "about": "haqida; taxminan",
   "in": "…da, ichida",
   "every": "har bir",
   "three": "uch",
   "bites": "ozgina; bo‘lak",
   "our": "bizning",
   "food": "ovqat",
   "depends": "bog‘liq bo‘lmoq",
   "on": "…da, ustida",
   "insects": "hasharot",
   "there": "u yerda; (there is/are) bor",
   "problem": "muammo",
   "countries": "mamlakat",
   "are": "bo‘lmoq (…dir)",
   "fewer": "kamroq (sanaladigan)",
   "farmers": "dehqon",
   "use": "ishlatmoq",
   "chemicals": "kimyoviy modda",
   "kill": "o‘ldirmoq",
   "these": "bular",
   "too": "ham; juda (ortiqcha)",
   "also": "ham, shuningdek",
   "wild": "yovvoyi",
   "flowers": "gul",
   "because": "chunki",
   "build": "qurmoq",
   "houses": "uy",
   "roads": "yo‘l",
   "where": "qayerda",
   "grew": "o‘sdi",
   "how": "qanday; qancha",
   "can": "…a olmoq",
   "we": "biz",
   "help": "yordam bermoq; yordam",
   "plant": "o‘simlik; ekmoq",
   "your": "sening, sizning",
   "garden": "bog‘",
   "or": "yoki",
   "balcony": "balkon",
   "not": "emas",
   "buy": "sotib olmoq",
   "local": "mahalliy",
   "beekeepers": "asalarichi",
   "here": "bu yerda",
   "an": "bitta, bir (artikl)",
   "interesting": "qiziqarli",
   "fact": "fakt",
   "bee": "asalari",
   "has": "ega bo‘lmoq",
   "five": "besh",
   "eyes": "ko‘z",
   "two": "ikki",
   "big": "katta",
   "the": "(aniq artikl)",
   "sides": "tomon, jamoa",
   "its": "uning",
   "head": "bosh",
   "small": "kichik",
   "top": "ustki qism, tepa"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Bees carry pollen from one flower to another.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Apples do not need bees.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Bees make more honey in summer.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Chemicals that kill insects can kill bees too.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "What is \"nectar\"?",
    "options": [
     "a kind of pollen",
     "a sweet liquid in flowers",
     "a kind of seed"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why are there fewer wild flowers?",
    "options": [
     "Bees eat them.",
     "People build houses and roads.",
     "It is too hot."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "How many eyes does a bee have?",
    "options": [
     "two",
     "three",
     "five"
    ],
    "answer": 2
   },
   {
    "type": "gap",
    "q": "Plants need pollen to make fruit and ___ .",
    "answer": "seeds"
   },
   {
    "type": "gap",
    "q": "About one in every three bites of our food ___ on bees and other insects.",
    "answer": "depends"
   },
   {
    "type": "gap",
    "q": "Buy honey from ___ beekeepers.",
    "answer": "local"
   }
  ],
  "length": 186
 },
 {
  "n": 16,
  "week": 6,
  "topic": "Technology",
  "title": "The internet",
  "gapWords": 1,
  "text": [
   "Today, we use the internet to study, to shop, to watch films and to talk to friends. But how did it start?",
   "In 1969, scientists in the United States connected four computers in four different cities. This small network was the beginning of the internet. At first, only scientists and the army used it.",
   "In 1989, a British scientist called Tim Berners-Lee had a new idea: the World Wide Web. With the web, anyone could make a page and put it on the internet, and anyone could open it with a few clicks. In the 1990s, millions of people started to use the internet at home.",
   "Today, more than five billion people use the internet. That is more than half of the people in the world. Many of them use it on their phones.",
   "The internet has many good sides. We can find information very quickly, learn online and talk to people in other countries for free. But it has bad sides too. Not all information on the internet is true, and some people spend too many hours online. So, use the internet, but use it carefully."
  ],
  "words": [
   {
    "en": "internet",
    "uz": "internet"
   },
   {
    "en": "connect",
    "uz": "ulamoq"
   },
   {
    "en": "network",
    "uz": "tarmoq"
   },
   {
    "en": "beginning",
    "uz": "boshlanish"
   },
   {
    "en": "army",
    "uz": "armiya, qo‘shin"
   },
   {
    "en": "British",
    "uz": "britaniyalik"
   },
   {
    "en": "web",
    "uz": "veb (World Wide Web)"
   },
   {
    "en": "anyone",
    "uz": "har kim"
   },
   {
    "en": "click",
    "uz": "bosish (sichqoncha bilan)"
   },
   {
    "en": "online",
    "uz": "onlayn, internetda"
   },
   {
    "en": "carefully",
    "uz": "ehtiyotkorlik bilan"
   }
  ],
  "marks": [
   {
    "f": "connected",
    "uz": "ulamoq",
    "en": "connect"
   },
   {
    "f": "beginning",
    "uz": "boshlanish",
    "en": "beginning"
   },
   {
    "f": "carefully",
    "uz": "ehtiyotkorlik bilan",
    "en": "carefully"
   },
   {
    "f": "internet",
    "uz": "internet",
    "en": "internet"
   },
   {
    "f": "network",
    "uz": "tarmoq",
    "en": "network"
   },
   {
    "f": "british",
    "uz": "britaniyalik",
    "en": "British"
   },
   {
    "f": "anyone",
    "uz": "har kim",
    "en": "anyone"
   },
   {
    "f": "clicks",
    "uz": "bosish (sichqoncha bilan)",
    "en": "click"
   },
   {
    "f": "online",
    "uz": "onlayn, internetda",
    "en": "online"
   },
   {
    "f": "army",
    "uz": "armiya, qo‘shin",
    "en": "army"
   },
   {
    "f": "web",
    "uz": "veb (World Wide Web)",
    "en": "web"
   }
  ],
  "ideas": [
   {
    "label": "History",
    "text": "1969 — four computers connected; 1989 — the World Wide Web; the 1990s — the internet at home."
   },
   {
    "label": "Today",
    "text": "more than five billion people use the internet, many on their phones."
   },
   {
    "label": "Advantages",
    "text": "quick information, online learning, free calls to other countries."
   },
   {
    "label": "Disadvantages",
    "text": "not all information is true; some people spend too many hours online."
   }
  ],
  "gloss": {
   "today": "bugun",
   "we": "biz",
   "use": "ishlatmoq",
   "the": "(aniq artikl)",
   "internet": "internet",
   "to": "…ga",
   "study": "o‘qimoq; tadqiqot",
   "shop": "do‘kon",
   "watch": "tomosha qilmoq",
   "films": "film",
   "and": "va",
   "talk": "gaplashmoq",
   "friends": "do‘st",
   "but": "lekin",
   "how": "qanday; qancha",
   "did": "qildi",
   "it": "u (narsa)",
   "start": "boshlamoq",
   "in": "…da, ichida",
   "scientists": "olim",
   "united": "birlashgan",
   "states": "shtat; davlat",
   "connected": "ulamoq",
   "four": "to‘rt",
   "computers": "kompyuter",
   "different": "turli; farqli",
   "cities": "shahar",
   "this": "bu",
   "small": "kichik",
   "network": "tarmoq",
   "was": "edi",
   "beginning": "boshlanish",
   "of": "…ning",
   "at": "…da",
   "first": "birinchi; avval",
   "only": "faqat",
   "army": "armiya, qo‘shin",
   "used": "ishlatmoq",
   "a": "bitta, bir (artikl)",
   "british": "britaniyalik",
   "scientist": "olim",
   "called": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "tim": "Tim (ism)",
   "berners": "Berners-Li (familiya)",
   "lee": "Berners-Li (familiya)",
   "had": "ega edi",
   "new": "yangi",
   "idea": "g‘oya, fikr",
   "world": "dunyo",
   "wide": "engli; keng",
   "web": "veb (World Wide Web)",
   "with": "bilan",
   "anyone": "har kim",
   "could": "…a olardi",
   "make": "qilmoq, yasamoq",
   "page": "sahifa",
   "put": "qo‘ymoq",
   "on": "…da, ustida",
   "open": "ochmoq; ochiq",
   "few": "oz",
   "clicks": "bosish (sichqoncha bilan)",
   "s": "(1990s — 1990-yillar)",
   "millions": "million",
   "people": "odamlar",
   "started": "boshlamoq",
   "home": "uy",
   "more": "ko‘proq",
   "than": "…dan (ko‘ra)",
   "five": "besh",
   "billion": "milliard",
   "that": "u; bu; …ki",
   "is": "bo‘lmoq (…dir)",
   "half": "yarim",
   "many": "ko‘p",
   "them": "ularni",
   "their": "ularning",
   "phones": "telefon",
   "has": "ega bo‘lmoq",
   "good": "yaxshi",
   "sides": "tomon, jamoa",
   "can": "…a olmoq",
   "find": "topmoq",
   "information": "ma’lumot",
   "very": "juda",
   "quickly": "tez",
   "learn": "o‘rganmoq",
   "online": "onlayn, internetda",
   "other": "boshqa",
   "countries": "mamlakat",
   "for": "uchun",
   "free": "bepul; bo‘sh",
   "bad": "yomon",
   "too": "ham; juda (ortiqcha)",
   "not": "emas",
   "all": "hamma, barcha",
   "true": "to‘g‘ri, haqiqiy",
   "some": "ba’zi; biroz",
   "spend": "sarflamoq",
   "hours": "soat",
   "so": "shuning uchun; shunday",
   "carefully": "ehtiyotkorlik bilan"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "The first network connected four computers.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "At first, everyone used the internet.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Tim Berners-Lee was a teacher.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "More than half of the people in the world use the internet.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "Who used the internet at first?",
    "options": [
     "children",
     "scientists and the army",
     "shops"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What was new about the World Wide Web?",
    "options": [
     "It was very expensive.",
     "Anyone could make a page and open it with a few clicks.",
     "It worked without computers."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What is one bad side of the internet?",
    "options": [
     "It is slow.",
     "Not all information on it is true.",
     "It is only in English."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "The beginning of the internet was in ___ .",
    "answer": "1969"
   },
   {
    "type": "gap",
    "q": "In the 1990s, millions of people started to use the internet at ___ .",
    "answer": "home"
   },
   {
    "type": "gap",
    "q": "Use the internet, but use it ___ .",
    "answer": "carefully"
   }
  ],
  "length": 186
 },
 {
  "n": 17,
  "week": 6,
  "topic": "Work",
  "title": "A farmer's day",
  "gapWords": 1,
  "text": [
   "Every time you eat bread, rice or fruit, you can thank a farmer. Farmers grow the food that we eat every day.",
   "A farmer's day starts very early. In summer, many farmers get up at five o'clock in the morning, before it is hot. They give water to the plants, feed the animals and check the fields. Work on a farm does not stop at weekends. Animals need food every day!",
   "In Uzbekistan, farmers grow cotton, wheat, fruit and vegetables. Uzbek melons, grapes and apricots are famous in many countries. Water is very important for farmers here, because the summers are long, hot and dry.",
   "Farming is changing. In the past, farmers did everything by hand. Today, they use tractors and other machines. Some farmers use drones to look at their fields from the sky. Others use their phones to check the weather.",
   "Farming is hard work, and the money is not always good. Some years, there is too little rain, or it is too cold in spring. But many farmers love their job. As one farmer says, \"I work outside, I grow food for people, and I see the result of my work.\""
  ],
  "words": [
   {
    "en": "farmer",
    "uz": "fermer, dehqon"
   },
   {
    "en": "rice",
    "uz": "guruch"
   },
   {
    "en": "thank",
    "uz": "rahmat aytmoq"
   },
   {
    "en": "feed",
    "uz": "boqmoq, ovqatlantirmoq"
   },
   {
    "en": "field",
    "uz": "dala"
   },
   {
    "en": "cotton",
    "uz": "paxta"
   },
   {
    "en": "wheat",
    "uz": "bug‘doy"
   },
   {
    "en": "grape",
    "uz": "uzum"
   },
   {
    "en": "apricot",
    "uz": "o‘rik"
   },
   {
    "en": "famous",
    "uz": "mashhur"
   },
   {
    "en": "dry",
    "uz": "quruq"
   },
   {
    "en": "tractor",
    "uz": "traktor"
   },
   {
    "en": "drone",
    "uz": "dron"
   },
   {
    "en": "weather",
    "uz": "ob-havo"
   },
   {
    "en": "outside",
    "uz": "tashqarida"
   },
   {
    "en": "result",
    "uz": "natija"
   }
  ],
  "marks": [
   {
    "f": "apricots",
    "uz": "o‘rik",
    "en": "apricot"
   },
   {
    "f": "tractors",
    "uz": "traktor",
    "en": "tractor"
   },
   {
    "f": "farmers",
    "uz": "fermer, dehqon",
    "en": "farmer"
   },
   {
    "f": "weather",
    "uz": "ob-havo",
    "en": "weather"
   },
   {
    "f": "outside",
    "uz": "tashqarida",
    "en": "outside"
   },
   {
    "f": "farmer",
    "uz": "fermer, dehqon",
    "en": "farmer"
   },
   {
    "f": "fields",
    "uz": "dala",
    "en": "field"
   },
   {
    "f": "cotton",
    "uz": "paxta",
    "en": "cotton"
   },
   {
    "f": "grapes",
    "uz": "uzum",
    "en": "grape"
   },
   {
    "f": "famous",
    "uz": "mashhur",
    "en": "famous"
   },
   {
    "f": "drones",
    "uz": "dron",
    "en": "drone"
   },
   {
    "f": "result",
    "uz": "natija",
    "en": "result"
   },
   {
    "f": "thank",
    "uz": "rahmat aytmoq",
    "en": "thank"
   },
   {
    "f": "wheat",
    "uz": "bug‘doy",
    "en": "wheat"
   },
   {
    "f": "rice",
    "uz": "guruch",
    "en": "rice"
   },
   {
    "f": "feed",
    "uz": "boqmoq, ovqatlantirmoq",
    "en": "feed"
   },
   {
    "f": "dry",
    "uz": "quruq",
    "en": "dry"
   }
  ],
  "ideas": [
   {
    "label": "A farmer's day",
    "text": "starts at five o'clock; water, animals, fields; no weekends."
   },
   {
    "label": "Change",
    "text": "machines, drones and phones help farmers today."
   },
   {
    "label": "Problems",
    "text": "hard work, money not always good, bad weather."
   },
   {
    "label": "Opinion",
    "text": "Farmers are very important because they grow the food we eat every day."
   }
  ],
  "gloss": {
   "every": "har bir",
   "time": "vaqt; marta",
   "you": "sen, siz",
   "eat": "yemoq",
   "bread": "non",
   "rice": "guruch",
   "or": "yoki",
   "fruit": "meva",
   "can": "…a olmoq",
   "thank": "rahmat aytmoq",
   "a": "bitta, bir (artikl)",
   "farmer": "fermer, dehqon",
   "farmers": "fermer, dehqon",
   "grow": "o‘smoq",
   "the": "(aniq artikl)",
   "food": "ovqat",
   "that": "u; bu; …ki",
   "we": "biz",
   "day": "kun",
   "farmer's": "fermer, dehqon",
   "starts": "boshlamoq",
   "very": "juda",
   "early": "erta",
   "in": "…da, ichida",
   "summer": "yoz",
   "many": "ko‘p",
   "get": "olmoq; bo‘lib qolmoq",
   "up": "yuqoriga",
   "at": "…da",
   "five": "besh",
   "o'clock": "soat (…da)",
   "morning": "ertalab",
   "before": "oldin",
   "it": "u (narsa)",
   "is": "bo‘lmoq (…dir)",
   "hot": "issiq",
   "they": "ular",
   "give": "bermoq",
   "water": "suv",
   "to": "…ga",
   "plants": "o‘simlik; ekmoq",
   "feed": "boqmoq, ovqatlantirmoq",
   "animals": "hayvon",
   "and": "va",
   "check": "tekshirmoq",
   "fields": "dala",
   "work": "ishlamoq; ish",
   "on": "…da, ustida",
   "farm": "ferma",
   "does": "qilmoq",
   "not": "emas",
   "stop": "to‘xtatmoq; to‘xtamoq",
   "weekends": "hafta oxiri",
   "need": "kerak bo‘lmoq",
   "uzbekistan": "O‘zbekiston",
   "cotton": "paxta",
   "wheat": "bug‘doy",
   "vegetables": "sabzavot",
   "uzbek": "o‘zbek",
   "melons": "qovun",
   "grapes": "uzum",
   "apricots": "o‘rik",
   "are": "bo‘lmoq (…dir)",
   "famous": "mashhur",
   "countries": "mamlakat",
   "important": "muhim",
   "for": "uchun",
   "here": "bu yerda",
   "because": "chunki",
   "summers": "yoz",
   "long": "uzun; uzoq",
   "dry": "quruq",
   "farming": "ferma",
   "changing": "o‘zgarmoq; o‘zgarish",
   "past": "o‘tmish",
   "did": "qildi",
   "everything": "hamma narsa",
   "by": "tomonidan; yonida",
   "hand": "qo‘l",
   "today": "bugun",
   "use": "ishlatmoq",
   "tractors": "traktor",
   "other": "boshqa",
   "machines": "mashina, qurilma",
   "some": "ba’zi; biroz",
   "drones": "dron",
   "look": "qaramoq",
   "their": "ularning",
   "from": "…dan",
   "sky": "osmon",
   "others": "boshqa",
   "phones": "telefon",
   "weather": "ob-havo",
   "hard": "qiyin; qattiq",
   "money": "pul",
   "always": "doim",
   "good": "yaxshi",
   "years": "yil",
   "there": "u yerda; (there is/are) bor",
   "too": "ham; juda (ortiqcha)",
   "little": "kichik; oz",
   "rain": "yomg‘ir",
   "cold": "sovuq",
   "spring": "bahor",
   "but": "lekin",
   "love": "sevmoq, yoqtirmoq",
   "job": "ish",
   "as": "…dek; sifatida",
   "one": "bir",
   "says": "aytmoq",
   "i": "men",
   "outside": "tashqarida",
   "people": "odamlar",
   "see": "ko‘rmoq",
   "result": "natija",
   "of": "…ning",
   "my": "mening"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Many farmers get up at five o'clock in summer.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Farmers do not work at weekends.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Most Uzbek farmers use drones.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Uzbek melons are famous in many countries.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "Why is water very important for farmers in Uzbekistan?",
    "options": [
     "Farmers drink a lot.",
     "The summers are long, hot and dry.",
     "Cotton needs no water."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What do some farmers use drones for?",
    "options": [
     "to carry fruit",
     "to look at their fields from the sky",
     "to feed animals"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What does the farmer love about the job?",
    "options": [
     "the money",
     "the weekends",
     "working outside and growing food"
    ],
    "answer": 2
   },
   {
    "type": "gap",
    "q": "Farmers give water to the plants and feed the ___ .",
    "answer": "animals"
   },
   {
    "type": "gap",
    "q": "In the past, farmers did everything by ___ .",
    "answer": "hand"
   },
   {
    "type": "gap",
    "q": "Some farmers use their phones to check the ___ .",
    "answer": "weather"
   }
  ],
  "length": 194
 },
 {
  "n": 18,
  "week": 6,
  "topic": "Crime",
  "title": "A strong password",
  "gapWords": 1,
  "text": [
   "What is your password? Do not tell me! A password is like a key. It opens your email, your social media and sometimes your bank account. If a criminal knows your password, he can steal your information or your money.",
   "Many people use very simple passwords. Every year, lists of the most common passwords show the same ones: \"123456\", \"password\" and \"qwerty\". Criminals know these lists. A computer can guess a simple password in less than one second.",
   "So, what is a strong password? A strong password is long: twelve characters or more. It has small letters, capital letters, numbers and symbols, like ! or #. It is not your name, your birthday or your phone number. One good idea is to use three or four random words together, like \"Green-Camel-River-42\".",
   "Here are some more rules. Do not use the same password for every website. Do not write your password on paper near your computer. Never tell your password to anyone, even a friend. And if a message asks for your password, do not answer it. Banks and schools never ask for your password in a message."
  ],
  "words": [
   {
    "en": "password",
    "uz": "parol"
   },
   {
    "en": "key",
    "uz": "kalit"
   },
   {
    "en": "social media",
    "uz": "ijtimoiy tarmoqlar"
   },
   {
    "en": "bank account",
    "uz": "bank hisobi"
   },
   {
    "en": "steal",
    "uz": "o‘g‘irlamoq"
   },
   {
    "en": "simple",
    "uz": "oddiy"
   },
   {
    "en": "common",
    "uz": "keng tarqalgan, ko‘p uchraydigan"
   },
   {
    "en": "guess",
    "uz": "taxmin qilmoq, topmoq"
   },
   {
    "en": "character",
    "uz": "belgi (harf, raqam)"
   },
   {
    "en": "capital letter",
    "uz": "bosh harf"
   },
   {
    "en": "symbol",
    "uz": "belgi, ramz"
   },
   {
    "en": "random",
    "uz": "tasodifiy"
   },
   {
    "en": "website",
    "uz": "veb-sayt"
   },
   {
    "en": "message",
    "uz": "xabar"
   }
  ],
  "marks": [
   {
    "f": "capital letters",
    "uz": "bosh harf",
    "en": "capital letter"
   },
   {
    "f": "social media",
    "uz": "ijtimoiy tarmoqlar",
    "en": "social media"
   },
   {
    "f": "bank account",
    "uz": "bank hisobi",
    "en": "bank account"
   },
   {
    "f": "characters",
    "uz": "belgi (harf, raqam)",
    "en": "character"
   },
   {
    "f": "passwords",
    "uz": "parol",
    "en": "password"
   },
   {
    "f": "password",
    "uz": "parol",
    "en": "password"
   },
   {
    "f": "symbols",
    "uz": "belgi, ramz",
    "en": "symbol"
   },
   {
    "f": "website",
    "uz": "veb-sayt",
    "en": "website"
   },
   {
    "f": "message",
    "uz": "xabar",
    "en": "message"
   },
   {
    "f": "simple",
    "uz": "oddiy",
    "en": "simple"
   },
   {
    "f": "common",
    "uz": "keng tarqalgan, ko‘p uchraydigan",
    "en": "common"
   },
   {
    "f": "random",
    "uz": "tasodifiy",
    "en": "random"
   },
   {
    "f": "steal",
    "uz": "o‘g‘irlamoq",
    "en": "steal"
   },
   {
    "f": "guess",
    "uz": "taxmin qilmoq, topmoq",
    "en": "guess"
   },
   {
    "f": "key",
    "uz": "kalit",
    "en": "key"
   }
  ],
  "ideas": [
   {
    "label": "Problem",
    "text": "Many people use simple passwords like \"123456\"; a computer can guess them in less than one second."
   },
   {
    "label": "Strong password",
    "text": "twelve characters or more, small and capital letters, numbers, symbols; three or four random words."
   },
   {
    "label": "Rules",
    "text": "a different password for every website; never tell it to anyone; do not answer messages that ask for it."
   },
   {
    "label": "Essay idea",
    "text": "Schools should teach children how to stay safe online."
   }
  ],
  "gloss": {
   "what": "nima",
   "is": "bo‘lmoq (…dir)",
   "your": "sening, sizning",
   "password": "parol",
   "do": "qilmoq",
   "not": "emas",
   "tell": "aytmoq",
   "me": "meni, menga",
   "a": "bitta, bir (artikl)",
   "like": "kabi; yoqtirmoq",
   "key": "kalit",
   "it": "u (narsa)",
   "opens": "ochmoq; ochiq",
   "email": "elektron pochta",
   "social": "ijtimoiy",
   "media": "ommaviy axborot vositalari",
   "and": "va",
   "sometimes": "ba’zan",
   "bank": "bank",
   "account": "hisob",
   "if": "agar",
   "criminal": "jinoyatchi / jinoiy",
   "knows": "bilmoq",
   "he": "u (erkak)",
   "can": "…a olmoq",
   "steal": "o‘g‘irlamoq",
   "information": "ma’lumot",
   "or": "yoki",
   "money": "pul",
   "many": "ko‘p",
   "people": "odamlar",
   "use": "ishlatmoq",
   "very": "juda",
   "simple": "oddiy",
   "passwords": "parol",
   "every": "har bir",
   "year": "yil",
   "lists": "ro‘yxat",
   "of": "…ning",
   "the": "(aniq artikl)",
   "most": "eng ko‘p; ko‘pchilik",
   "common": "keng tarqalgan, ko‘p uchraydigan",
   "show": "ko‘rsatmoq",
   "same": "bir xil",
   "ones": "bir",
   "qwerty": "qwerty (klaviaturadagi harflar)",
   "criminals": "jinoyatchi / jinoiy",
   "know": "bilmoq",
   "these": "bular",
   "computer": "kompyuter",
   "guess": "taxmin qilmoq, topmoq",
   "in": "…da, ichida",
   "less": "kamroq",
   "than": "…dan (ko‘ra)",
   "one": "bir",
   "second": "ikkinchi; soniya",
   "so": "shuning uchun; shunday",
   "strong": "kuchli",
   "long": "uzun; uzoq",
   "twelve": "o‘n ikki",
   "characters": "belgi (harf, raqam)",
   "more": "ko‘proq",
   "has": "ega bo‘lmoq",
   "small": "kichik",
   "letters": "harf; xat",
   "capital": "poytaxt",
   "numbers": "raqam; son",
   "symbols": "belgi, ramz",
   "name": "ism",
   "birthday": "tug‘ilgan kun",
   "phone": "telefon",
   "number": "raqam; son",
   "good": "yaxshi",
   "idea": "g‘oya, fikr",
   "to": "…ga",
   "three": "uch",
   "four": "to‘rt",
   "random": "tasodifiy",
   "words": "so‘z",
   "together": "birga",
   "green": "yashil",
   "camel": "tuya",
   "river": "daryo",
   "here": "bu yerda",
   "are": "bo‘lmoq (…dir)",
   "some": "ba’zi; biroz",
   "rules": "qoida",
   "for": "uchun",
   "website": "veb-sayt",
   "write": "yozmoq",
   "on": "…da, ustida",
   "paper": "qog‘oz; ilmiy maqola",
   "near": "yaqinida",
   "never": "hech qachon",
   "anyone": "har kim",
   "even": "hatto",
   "friend": "do‘st",
   "message": "xabar",
   "asks": "so‘ramoq",
   "answer": "javob bermoq; javob",
   "banks": "bank",
   "schools": "maktab",
   "ask": "so‘ramoq"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "A criminal who knows your password can steal your money.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "A computer needs many hours to guess a simple password.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Most people change their password every year.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Banks never ask for your password in a message.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "How long is a strong password?",
    "options": [
     "six characters",
     "eight characters",
     "twelve characters or more"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "Which is a good password idea?",
    "options": [
     "your birthday",
     "your name and phone number",
     "three or four random words together"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What should you do if a message asks for your password?",
    "options": [
     "Answer it quickly.",
     "Do not answer it.",
     "Send it to a friend."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "A password is like a ___ .",
    "answer": "key"
   },
   {
    "type": "gap",
    "q": "\"123456\" is one of the most ___ passwords.",
    "answer": "common"
   },
   {
    "type": "gap",
    "q": "Do not use the same password for every ___ .",
    "answer": "website"
   }
  ],
  "length": 186
 },
 {
  "n": 19,
  "week": 7,
  "topic": "Health",
  "title": "Walking: the easiest sport",
  "gapWords": 1,
  "text": [
   "You do not need a ball, a team or special clothes. You do not need to pay. You only need your feet. Walking is the easiest sport in the world, and it is very good for you.",
   "Doctors say that we should walk at least thirty minutes every day. Walking makes the heart and the lungs stronger. It helps people to keep a healthy weight. It is good for the bones too.",
   "Walking is also good for the mind. People who walk every day often sleep better and feel less stressed. A walk in a park, near trees and grass, is even better. Some people say that their best ideas come when they are walking.",
   "Some people try to walk ten thousand steps a day. This number first came from Japan in the 1960s. But scientists say that even seven thousand steps a day helps your health a lot.",
   "How can you walk more? Walk to school or to the shop instead of taking the bus. Use the stairs, not the lift. Go for a walk with a friend after dinner. Small changes can make a big difference."
  ],
  "words": [
   {
    "en": "team",
    "uz": "jamoa"
   },
   {
    "en": "clothes",
    "uz": "kiyim"
   },
   {
    "en": "feet (foot)",
    "uz": "oyoqlar (oyoq)"
   },
   {
    "en": "at least",
    "uz": "kamida"
   },
   {
    "en": "heart",
    "uz": "yurak"
   },
   {
    "en": "lung",
    "uz": "o‘pka"
   },
   {
    "en": "bone",
    "uz": "suyak"
   },
   {
    "en": "mind",
    "uz": "aql, ruh"
   },
   {
    "en": "stressed",
    "uz": "asabiylashgan, stressda"
   },
   {
    "en": "grass",
    "uz": "o‘t, maysa"
   },
   {
    "en": "step",
    "uz": "qadam"
   },
   {
    "en": "health",
    "uz": "sog‘liq"
   },
   {
    "en": "instead of",
    "uz": "…ning o‘rniga"
   },
   {
    "en": "stairs",
    "uz": "zinapoya"
   },
   {
    "en": "lift",
    "uz": "lift"
   },
   {
    "en": "difference",
    "uz": "farq"
   }
  ],
  "marks": [
   {
    "f": "instead of",
    "uz": "…ning o‘rniga",
    "en": "instead of"
   },
   {
    "f": "difference",
    "uz": "farq",
    "en": "difference"
   },
   {
    "f": "at least",
    "uz": "kamida",
    "en": "at least"
   },
   {
    "f": "stressed",
    "uz": "asabiylashgan, stressda",
    "en": "stressed"
   },
   {
    "f": "clothes",
    "uz": "kiyim",
    "en": "clothes"
   },
   {
    "f": "health",
    "uz": "sog‘liq",
    "en": "health"
   },
   {
    "f": "stairs",
    "uz": "zinapoya",
    "en": "stairs"
   },
   {
    "f": "heart",
    "uz": "yurak",
    "en": "heart"
   },
   {
    "f": "lungs",
    "uz": "o‘pka",
    "en": "lung"
   },
   {
    "f": "bones",
    "uz": "suyak",
    "en": "bone"
   },
   {
    "f": "grass",
    "uz": "o‘t, maysa",
    "en": "grass"
   },
   {
    "f": "steps",
    "uz": "qadam",
    "en": "step"
   },
   {
    "f": "team",
    "uz": "jamoa",
    "en": "team"
   },
   {
    "f": "feet",
    "uz": "oyoqlar (oyoq)",
    "en": "feet (foot)"
   },
   {
    "f": "mind",
    "uz": "aql, ruh",
    "en": "mind"
   },
   {
    "f": "lift",
    "uz": "lift",
    "en": "lift"
   }
  ],
  "ideas": [
   {
    "label": "Advantages",
    "text": "free and easy; heart and lungs stronger; healthy weight; better sleep, less stress."
   },
   {
    "label": "Facts",
    "text": "at least thirty minutes a day; even seven thousand steps a day help."
   },
   {
    "label": "How to walk more",
    "text": "walk to school, use the stairs, walk with a friend."
   },
   {
    "label": "Essay idea",
    "text": "Cities should make more parks and safe streets so people can walk."
   }
  ],
  "gloss": {
   "you": "sen, siz",
   "do": "qilmoq",
   "not": "emas",
   "need": "kerak bo‘lmoq",
   "a": "bitta, bir (artikl)",
   "ball": "to‘p",
   "team": "jamoa",
   "or": "yoki",
   "special": "maxsus",
   "clothes": "kiyim",
   "to": "…ga",
   "pay": "to‘lamoq",
   "only": "faqat",
   "your": "sening, sizning",
   "feet": "oyoqlar (oyoq)",
   "walking": "piyoda yurish",
   "is": "bo‘lmoq (…dir)",
   "the": "(aniq artikl)",
   "easiest": "oson",
   "sport": "sport",
   "in": "…da, ichida",
   "world": "dunyo",
   "and": "va",
   "it": "u (narsa)",
   "very": "juda",
   "good": "yaxshi",
   "for": "uchun",
   "doctors": "shifokor",
   "say": "aytmoq",
   "that": "u; bu; …ki",
   "we": "biz",
   "should": "…ishi kerak",
   "walk": "yurmoq; sayr",
   "at": "…da",
   "least": "eng kami",
   "thirty": "o‘ttiz",
   "minutes": "daqiqa",
   "every": "har bir",
   "day": "kun",
   "makes": "qilmoq, yasamoq",
   "heart": "yurak",
   "lungs": "o‘pka",
   "stronger": "kuchli",
   "helps": "yordam bermoq; yordam",
   "people": "odamlar",
   "keep": "saqlamoq",
   "healthy": "sog‘lom",
   "weight": "vazn",
   "bones": "suyak",
   "too": "ham; juda (ortiqcha)",
   "also": "ham, shuningdek",
   "mind": "aql, ruh",
   "who": "kim",
   "often": "tez-tez",
   "sleep": "uxlamoq; uyqu",
   "better": "yaxshiroq",
   "feel": "his qilmoq",
   "less": "kamroq",
   "stressed": "asabiylashgan, stressda",
   "park": "bog‘",
   "near": "yaqinida",
   "trees": "daraxt",
   "grass": "o‘t, maysa",
   "even": "hatto",
   "some": "ba’zi; biroz",
   "their": "ularning",
   "best": "eng yaxshi",
   "ideas": "g‘oya, fikr",
   "come": "kelmoq",
   "when": "qachon; …ganda",
   "they": "ular",
   "are": "bo‘lmoq (…dir)",
   "try": "harakat qilmoq",
   "ten": "o‘n",
   "thousand": "ming",
   "steps": "qadam",
   "this": "bu",
   "number": "raqam; son",
   "first": "birinchi; avval",
   "came": "keldi",
   "from": "…dan",
   "japan": "Yaponiya",
   "s": "(1990s — 1990-yillar)",
   "but": "lekin",
   "scientists": "olim",
   "seven": "yetti",
   "health": "sog‘liq",
   "lot": "ko‘p (a lot of)",
   "how": "qanday; qancha",
   "can": "…a olmoq",
   "more": "ko‘proq",
   "school": "maktab",
   "shop": "do‘kon",
   "instead": "o‘rniga",
   "of": "…ning",
   "taking": "olmoq",
   "bus": "avtobus",
   "use": "ishlatmoq",
   "stairs": "zinapoya",
   "lift": "lift",
   "go": "bormoq",
   "with": "bilan",
   "friend": "do‘st",
   "after": "keyin",
   "dinner": "kechki ovqat",
   "small": "kichik",
   "changes": "o‘zgarmoq; o‘zgarish",
   "make": "qilmoq, yasamoq",
   "big": "katta",
   "difference": "farq"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "You need special clothes for walking.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Doctors say we should walk at least thirty minutes a day.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "People who walk every day often sleep better.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Walking is more popular than football in Japan.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "Where is a walk even better, according to the passage?",
    "options": [
     "in a shopping centre",
     "in a park, near trees and grass",
     "on a busy road"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Where did the idea of ten thousand steps come from?",
    "options": [
     "Japan",
     "the United States",
     "Uzbekistan"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "Which is NOT a way to walk more?",
    "options": [
     "Walk to school.",
     "Use the stairs.",
     "Take the lift."
    ],
    "answer": 2
   },
   {
    "type": "gap",
    "q": "Walking makes the heart and the ___ stronger.",
    "answer": "lungs"
   },
   {
    "type": "gap",
    "q": "Scientists say that even seven ___ steps a day helps your health.",
    "answer": "thousand"
   },
   {
    "type": "gap",
    "q": "Small changes can make a big ___ .",
    "answer": "difference"
   }
  ],
  "length": 188
 },
 {
  "n": 20,
  "week": 7,
  "topic": "Education",
  "title": "Is homework a good idea?",
  "gapWords": 1,
  "text": [
   "Students all over the world do homework. But how much homework is good, and does it really help?",
   "Homework has many good sides. Students practise what they learnt in class, so they remember it better. They learn to work alone and to plan their time. Parents can also see what their children are learning at school.",
   "But too much homework can be a problem. Some students do three or four hours of homework every evening. They have no time to play, to do sport or to be with their families. They feel tired and stressed, and some of them start to hate school.",
   "Countries have different ideas about homework. In Finland, students get very little homework, but they do very well in international tests. In some Asian countries, students get a lot of homework and go to extra lessons in the evening.",
   "Many teachers today say that the best homework is short and interesting. For young children, ten minutes of reading every day is better than long writing tasks. For older students, homework should practise the lesson, not teach new things."
  ],
  "words": [
   {
    "en": "homework",
    "uz": "uy vazifasi"
   },
   {
    "en": "practise",
    "uz": "mashq qilmoq"
   },
   {
    "en": "alone",
    "uz": "yolg‘iz, mustaqil"
   },
   {
    "en": "plan",
    "uz": "rejalashtirmoq"
   },
   {
    "en": "hate",
    "uz": "yomon ko‘rmoq"
   },
   {
    "en": "international",
    "uz": "xalqaro"
   },
   {
    "en": "test",
    "uz": "test, sinov"
   },
   {
    "en": "Asian",
    "uz": "osiyolik"
   },
   {
    "en": "extra",
    "uz": "qo‘shimcha"
   },
   {
    "en": "task",
    "uz": "topshiriq"
   },
   {
    "en": "older",
    "uz": "kattaroq"
   }
  ],
  "marks": [
   {
    "f": "international",
    "uz": "xalqaro",
    "en": "international"
   },
   {
    "f": "homework",
    "uz": "uy vazifasi",
    "en": "homework"
   },
   {
    "f": "practise",
    "uz": "mashq qilmoq",
    "en": "practise"
   },
   {
    "f": "alone",
    "uz": "yolg‘iz, mustaqil",
    "en": "alone"
   },
   {
    "f": "tests",
    "uz": "test, sinov",
    "en": "test"
   },
   {
    "f": "asian",
    "uz": "osiyolik",
    "en": "Asian"
   },
   {
    "f": "extra",
    "uz": "qo‘shimcha",
    "en": "extra"
   },
   {
    "f": "tasks",
    "uz": "topshiriq",
    "en": "task"
   },
   {
    "f": "older",
    "uz": "kattaroq",
    "en": "older"
   },
   {
    "f": "plan",
    "uz": "rejalashtirmoq",
    "en": "plan"
   },
   {
    "f": "hate",
    "uz": "yomon ko‘rmoq",
    "en": "hate"
   }
  ],
  "ideas": [
   {
    "label": "For homework",
    "text": "practise and remember; learn to work alone and plan time; parents see what children learn."
   },
   {
    "label": "Against too much homework",
    "text": "no time for play, sport and family; tired and stressed students."
   },
   {
    "label": "Example",
    "text": "Finland — little homework, but good results in international tests."
   },
   {
    "label": "Opinion",
    "text": "The best homework is short and interesting."
   }
  ],
  "gloss": {
   "students": "o‘quvchi, talaba",
   "all": "hamma, barcha",
   "over": "ustida; …dan ortiq",
   "the": "(aniq artikl)",
   "world": "dunyo",
   "do": "qilmoq",
   "homework": "uy vazifasi",
   "but": "lekin",
   "how": "qanday; qancha",
   "much": "ko‘p",
   "is": "bo‘lmoq (…dir)",
   "good": "yaxshi",
   "and": "va",
   "does": "qilmoq",
   "it": "u (narsa)",
   "really": "haqiqiy",
   "help": "yordam bermoq; yordam",
   "has": "ega bo‘lmoq",
   "many": "ko‘p",
   "sides": "tomon, jamoa",
   "practise": "mashq qilmoq",
   "what": "nima",
   "they": "ular",
   "learnt": "o‘rgandi",
   "in": "…da, ichida",
   "class": "sinf; dars",
   "so": "shuning uchun; shunday",
   "remember": "eslamoq",
   "better": "yaxshiroq",
   "learn": "o‘rganmoq",
   "to": "…ga",
   "work": "ishlamoq; ish",
   "alone": "yolg‘iz, mustaqil",
   "plan": "rejalashtirmoq",
   "their": "ularning",
   "time": "vaqt; marta",
   "parents": "ota-ona",
   "can": "…a olmoq",
   "also": "ham, shuningdek",
   "see": "ko‘rmoq",
   "children": "bolalar",
   "are": "bo‘lmoq (…dir)",
   "learning": "o‘rganmoq",
   "at": "…da",
   "school": "maktab",
   "too": "ham; juda (ortiqcha)",
   "be": "bo‘lmoq (…dir)",
   "a": "bitta, bir (artikl)",
   "problem": "muammo",
   "some": "ba’zi; biroz",
   "three": "uch",
   "or": "yoki",
   "four": "to‘rt",
   "hours": "soat",
   "of": "…ning",
   "every": "har bir",
   "evening": "kechqurun",
   "have": "ega bo‘lmoq",
   "no": "yo‘q; hech",
   "play": "o‘ynamoq",
   "sport": "sport",
   "with": "bilan",
   "families": "oila",
   "feel": "his qilmoq",
   "tired": "charchagan",
   "stressed": "stress, zo‘riqish",
   "them": "ularni",
   "start": "boshlamoq",
   "hate": "yomon ko‘rmoq",
   "countries": "mamlakat",
   "different": "turli; farqli",
   "ideas": "g‘oya, fikr",
   "about": "haqida; taxminan",
   "finland": "Finlandiya",
   "get": "olmoq; bo‘lib qolmoq",
   "very": "juda",
   "little": "kichik; oz",
   "well": "yaxshi",
   "international": "xalqaro",
   "tests": "test, sinov",
   "asian": "osiyolik",
   "lot": "ko‘p (a lot of)",
   "go": "bormoq",
   "extra": "qo‘shimcha",
   "lessons": "dars",
   "teachers": "o‘qituvchi",
   "today": "bugun",
   "say": "aytmoq",
   "that": "u; bu; …ki",
   "best": "eng yaxshi",
   "short": "qisqa",
   "interesting": "qiziqarli",
   "for": "uchun",
   "young": "yosh",
   "ten": "o‘n",
   "minutes": "daqiqa",
   "reading": "o‘qimoq",
   "day": "kun",
   "than": "…dan (ko‘ra)",
   "long": "uzun; uzoq",
   "writing": "yozmoq",
   "tasks": "topshiriq",
   "older": "kattaroq",
   "should": "…ishi kerak",
   "lesson": "dars",
   "not": "emas",
   "teach": "o‘rgatmoq",
   "new": "yangi",
   "things": "narsa"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Homework helps students remember what they learnt in class.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Students who do a lot of homework always like school.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Finnish students get very little homework.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Students in Asian countries are happier than students in Finland.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "What is a problem with too much homework?",
    "options": [
     "Students learn too much.",
     "Students have no time to play or be with their families.",
     "Parents do the homework."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What is the best homework for young children?",
    "options": [
     "long writing tasks",
     "ten minutes of reading every day",
     "three hours every evening"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What should homework do for older students?",
    "options": [
     "teach new things",
     "practise the lesson",
     "be very long"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Homework helps students learn to work ___ .",
    "answer": "alone"
   },
   {
    "type": "gap",
    "q": "Some students do three or four hours of homework every ___ .",
    "answer": "evening"
   },
   {
    "type": "gap",
    "q": "Many teachers say the best homework is short and ___ .",
    "answer": "interesting"
   }
  ],
  "length": 181
 },
 {
  "n": 21,
  "week": 7,
  "topic": "Environment",
  "title": "Every drop counts",
  "gapWords": 1,
  "text": [
   "Our planet looks blue from space, because most of it is water. But almost all this water is salty sea water. Only about three percent of the water on Earth is fresh water, and most of it is ice. So the water that we can drink is very valuable.",
   "In many countries, there is not enough water. Central Asia, and Uzbekistan too, is a dry place with very little rain. Rivers bring water from the mountains, and farmers use most of this water for their fields.",
   "How can we save water at home? Here are some easy ideas. Turn off the tap when you brush your teeth. A running tap uses many litres of water every minute. Take a short shower, not a bath. Fix a tap that drips; a dripping tap can waste thousands of litres a year. Wash clothes only when the washing machine is full.",
   "Farmers can save water too. Drip irrigation gives water to each plant through small pipes, so very little water is lost.",
   "Every drop of water is important. If every person saves a little, together we save a lot."
  ],
  "words": [
   {
    "en": "drop",
    "uz": "tomchi"
   },
   {
    "en": "space",
    "uz": "koinot"
   },
   {
    "en": "salty",
    "uz": "sho‘r"
   },
   {
    "en": "fresh water",
    "uz": "chuchuk suv"
   },
   {
    "en": "ice",
    "uz": "muz"
   },
   {
    "en": "mountain",
    "uz": "tog‘"
   },
   {
    "en": "turn off",
    "uz": "o‘chirmoq, yopmoq"
   },
   {
    "en": "tap",
    "uz": "jo‘mrak"
   },
   {
    "en": "brush",
    "uz": "tozalamoq (tish)"
   },
   {
    "en": "litre",
    "uz": "litr"
   },
   {
    "en": "shower",
    "uz": "dush"
   },
   {
    "en": "fix",
    "uz": "tuzatmoq"
   },
   {
    "en": "drip",
    "uz": "tomchilamoq"
   },
   {
    "en": "waste",
    "uz": "isrof qilmoq"
   },
   {
    "en": "irrigation",
    "uz": "sug‘orish"
   },
   {
    "en": "pipe",
    "uz": "quvur"
   }
  ],
  "marks": [
   {
    "f": "fresh water",
    "uz": "chuchuk suv",
    "en": "fresh water"
   },
   {
    "f": "irrigation",
    "uz": "sug‘orish",
    "en": "irrigation"
   },
   {
    "f": "mountains",
    "uz": "tog‘",
    "en": "mountain"
   },
   {
    "f": "turn off",
    "uz": "o‘chirmoq, yopmoq",
    "en": "turn off"
   },
   {
    "f": "dripping",
    "uz": "tomchilamoq",
    "en": "drip"
   },
   {
    "f": "litres",
    "uz": "litr",
    "en": "litre"
   },
   {
    "f": "shower",
    "uz": "dush",
    "en": "shower"
   },
   {
    "f": "space",
    "uz": "koinot",
    "en": "space"
   },
   {
    "f": "salty",
    "uz": "sho‘r",
    "en": "salty"
   },
   {
    "f": "brush",
    "uz": "tozalamoq (tish)",
    "en": "brush"
   },
   {
    "f": "drips",
    "uz": "tomchilamoq",
    "en": "drip"
   },
   {
    "f": "waste",
    "uz": "isrof qilmoq",
    "en": "waste"
   },
   {
    "f": "pipes",
    "uz": "quvur",
    "en": "pipe"
   },
   {
    "f": "drop",
    "uz": "tomchi",
    "en": "drop"
   },
   {
    "f": "drip",
    "uz": "tomchilamoq",
    "en": "drip"
   },
   {
    "f": "ice",
    "uz": "muz",
    "en": "ice"
   },
   {
    "f": "tap",
    "uz": "jo‘mrak",
    "en": "tap"
   },
   {
    "f": "fix",
    "uz": "tuzatmoq",
    "en": "fix"
   }
  ],
  "ideas": [
   {
    "label": "Fact",
    "text": "Only about three percent of the water on Earth is fresh water, and most of it is ice."
   },
   {
    "label": "Problem",
    "text": "Central Asia is dry; farmers use most of the river water."
   },
   {
    "label": "Solutions at home",
    "text": "turn off the tap, short showers, fix dripping taps, full washing machines."
   },
   {
    "label": "Solution on farms",
    "text": "drip irrigation through small pipes."
   }
  ],
  "gloss": {
   "our": "bizning",
   "planet": "sayyora",
   "looks": "ko‘rinadi",
   "blue": "ko‘k",
   "from": "…dan",
   "space": "koinot",
   "because": "chunki",
   "most": "eng ko‘p; ko‘pchilik",
   "of": "…ning",
   "it": "u (narsa)",
   "is": "bo‘lmoq (…dir)",
   "water": "suv",
   "but": "lekin",
   "almost": "deyarli",
   "all": "hamma, barcha",
   "this": "bu",
   "salty": "sho‘r",
   "sea": "dengiz",
   "only": "faqat",
   "about": "haqida; taxminan",
   "three": "uch",
   "percent": "foiz",
   "the": "(aniq artikl)",
   "on": "…da, ustida",
   "earth": "yer (sayyora)",
   "fresh": "toza; yangi",
   "and": "va",
   "ice": "muz",
   "so": "shuning uchun; shunday",
   "that": "u; bu; …ki",
   "we": "biz",
   "can": "…a olmoq",
   "drink": "ichmoq",
   "very": "juda",
   "valuable": "qimmatli / foydali",
   "in": "…da, ichida",
   "many": "ko‘p",
   "countries": "mamlakat",
   "there": "u yerda; (there is/are) bor",
   "not": "emas",
   "enough": "yetarli",
   "central": "markaziy",
   "asia": "Osiyo",
   "uzbekistan": "O‘zbekiston",
   "too": "ham; juda (ortiqcha)",
   "a": "bitta, bir (artikl)",
   "dry": "quruq",
   "place": "joy",
   "with": "bilan",
   "little": "kichik; oz",
   "rain": "yomg‘ir",
   "rivers": "daryo",
   "bring": "olib kelmoq",
   "mountains": "tog‘",
   "farmers": "dehqon",
   "use": "ishlatmoq",
   "for": "uchun",
   "their": "ularning",
   "fields": "dala, maydon",
   "how": "qanday; qancha",
   "save": "tejamoq; qutqarmoq",
   "at": "…da",
   "home": "uy",
   "here": "bu yerda",
   "are": "bo‘lmoq (…dir)",
   "some": "ba’zi; biroz",
   "easy": "oson",
   "ideas": "g‘oya, fikr",
   "turn": "burilmoq (turn off — o‘chirmoq)",
   "off": "(o‘chiq)",
   "tap": "jo‘mrak",
   "when": "qachon; …ganda",
   "you": "sen, siz",
   "brush": "tozalamoq (tish)",
   "your": "sening, sizning",
   "teeth": "tishlar",
   "running": "yugurmoq",
   "uses": "ishlatmoq",
   "litres": "litr",
   "every": "har bir",
   "minute": "daqiqa",
   "take": "olmoq",
   "short": "qisqa",
   "shower": "dush",
   "bath": "vanna",
   "fix": "tuzatmoq",
   "drips": "tomchilamoq",
   "dripping": "tomchilamoq",
   "waste": "isrof qilmoq",
   "thousands": "ming",
   "year": "yil",
   "wash": "yuvmoq",
   "clothes": "kiyim-kechak",
   "washing": "yuvmoq",
   "machine": "mashina, qurilma",
   "full": "to‘la",
   "drip": "tomchilamoq",
   "irrigation": "sug‘orish",
   "gives": "bermoq",
   "to": "…ga",
   "each": "har bir",
   "plant": "o‘simlik; ekmoq",
   "through": "orqali",
   "small": "kichik",
   "pipes": "quvur",
   "lost": "yo‘qotdi; adashgan",
   "drop": "tomchi",
   "important": "muhim",
   "if": "agar",
   "person": "odam, shaxs",
   "saves": "tejaydi; qutqaradi",
   "together": "birga",
   "lot": "ko‘p (a lot of)"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Most of the water on Earth is salty.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Most fresh water is in rivers.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Uzbekistan has very little rain.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "The writer says that a short shower is better than a bath.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "What do farmers in Central Asia use most of the river water for?",
    "options": [
     "their fields",
     "drinking",
     "washing clothes"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "How much water can a dripping tap waste in a year?",
    "options": [
     "a few litres",
     "thousands of litres",
     "one bath"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What is drip irrigation?",
    "options": [
     "Rain on the fields.",
     "Giving water to each plant through small pipes.",
     "Washing plants with a shower."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Only about three ___ of the water on Earth is fresh water.",
    "answer": "percent"
   },
   {
    "type": "gap",
    "q": "Turn off the ___ when you brush your teeth.",
    "answer": "tap"
   },
   {
    "type": "gap",
    "q": "Wash clothes only when the washing machine is ___ .",
    "answer": "full"
   }
  ],
  "length": 186
 },
 {
  "n": 22,
  "week": 8,
  "topic": "Technology",
  "title": "Video games: good or bad?",
  "gapWords": 1,
  "text": [
   "Millions of children and adults play video games every day. Some parents think games are a waste of time. But are they really bad?",
   "Scientists say that some games have good sides. Action games can help players think and react quickly. Puzzle games can help with problem-solving. In team games, players learn to work together and to talk to each other. Some games even teach history, languages or maths.",
   "But video games can have bad sides too. Players who play for many hours often sit too long and do not move enough. Some play late at night and do not sleep enough. Some games are very violent and are not right for children. For a small number of people, games become a real problem: they cannot stop playing, and their studies and family life suffer. In 2019, the World Health Organization called this \"gaming disorder\".",
   "So, what is the answer? Most experts say games are fine, but in a healthy way. Play for a short time, take breaks, choose games that are right for your age and never play instead of sleeping or doing homework."
  ],
  "words": [
   {
    "en": "video game",
    "uz": "video o‘yin"
   },
   {
    "en": "waste of time",
    "uz": "vaqtni behuda sarflash"
   },
   {
    "en": "action game",
    "uz": "jangari o‘yin"
   },
   {
    "en": "react",
    "uz": "ta’sirlanmoq, javob bermoq"
   },
   {
    "en": "puzzle",
    "uz": "jumboq, boshqotirma"
   },
   {
    "en": "problem-solving",
    "uz": "muammoni hal qilish"
   },
   {
    "en": "history",
    "uz": "tarix"
   },
   {
    "en": "violent",
    "uz": "zo‘ravonlikka to‘la"
   },
   {
    "en": "suffer",
    "uz": "zarar ko‘rmoq"
   },
   {
    "en": "organization",
    "uz": "tashkilot"
   },
   {
    "en": "disorder",
    "uz": "buzilish (kasallik)"
   },
   {
    "en": "age",
    "uz": "yosh"
   }
  ],
  "marks": [
   {
    "f": "problem-solving",
    "uz": "muammoni hal qilish",
    "en": "problem-solving"
   },
   {
    "f": "waste of time",
    "uz": "vaqtni behuda sarflash",
    "en": "waste of time"
   },
   {
    "f": "action games",
    "uz": "jangari o‘yin",
    "en": "action game"
   },
   {
    "f": "organization",
    "uz": "tashkilot",
    "en": "organization"
   },
   {
    "f": "video games",
    "uz": "video o‘yin",
    "en": "video game"
   },
   {
    "f": "disorder",
    "uz": "buzilish (kasallik)",
    "en": "disorder"
   },
   {
    "f": "history",
    "uz": "tarix",
    "en": "history"
   },
   {
    "f": "violent",
    "uz": "zo‘ravonlikka to‘la",
    "en": "violent"
   },
   {
    "f": "puzzle",
    "uz": "jumboq, boshqotirma",
    "en": "puzzle"
   },
   {
    "f": "suffer",
    "uz": "zarar ko‘rmoq",
    "en": "suffer"
   },
   {
    "f": "react",
    "uz": "ta’sirlanmoq, javob bermoq",
    "en": "react"
   },
   {
    "f": "age",
    "uz": "yosh",
    "en": "age"
   }
  ],
  "ideas": [
   {
    "label": "Good sides",
    "text": "quick thinking, problem-solving, teamwork, some games teach history or languages."
   },
   {
    "label": "Bad sides",
    "text": "sitting too long, less sleep, violent games, \"gaming disorder\" for a small number of people."
   },
   {
    "label": "Advice",
    "text": "short time, breaks, games right for your age, never instead of sleep or homework."
   },
   {
    "label": "Essay idea",
    "text": "Video games can be useful if children play them in a healthy way."
   }
  ],
  "gloss": {
   "millions": "million",
   "of": "…ning",
   "children": "bolalar",
   "and": "va",
   "adults": "katta yoshli odam",
   "play": "o‘ynamoq",
   "video": "video",
   "games": "o‘yin",
   "every": "har bir",
   "day": "kun",
   "some": "ba’zi; biroz",
   "parents": "ota-ona",
   "think": "o‘ylamoq",
   "are": "bo‘lmoq (…dir)",
   "a": "bitta, bir (artikl)",
   "waste": "isrof qilmoq / chiqindi",
   "time": "vaqt; marta",
   "but": "lekin",
   "they": "ular",
   "really": "haqiqiy",
   "bad": "yomon",
   "scientists": "olim",
   "say": "aytmoq",
   "that": "u; bu; …ki",
   "have": "ega bo‘lmoq",
   "good": "yaxshi",
   "sides": "tomon, jamoa",
   "action": "harakat",
   "can": "…a olmoq",
   "help": "yordam bermoq; yordam",
   "players": "o‘yinchi",
   "react": "ta’sirlanmoq, javob bermoq",
   "quickly": "tez",
   "puzzle": "jumboq, boshqotirma",
   "with": "bilan",
   "problem": "muammo",
   "solving": "hal qilmoq",
   "in": "…da, ichida",
   "team": "jamoa, guruh",
   "learn": "o‘rganmoq",
   "to": "…ga",
   "work": "ishlamoq; ish",
   "together": "birga",
   "talk": "gaplashmoq",
   "each": "har bir",
   "other": "boshqa",
   "even": "hatto",
   "teach": "o‘rgatmoq",
   "history": "tarix",
   "languages": "til",
   "or": "yoki",
   "maths": "matematika",
   "too": "ham; juda (ortiqcha)",
   "who": "kim",
   "for": "uchun",
   "many": "ko‘p",
   "hours": "soat",
   "often": "tez-tez",
   "sit": "o‘tirmoq",
   "long": "uzun; uzoq",
   "do": "qilmoq",
   "not": "emas",
   "move": "harakatlanmoq; ko‘chmoq",
   "enough": "yetarli",
   "late": "kech",
   "at": "…da",
   "night": "tun, kecha",
   "sleep": "uxlamoq; uyqu",
   "very": "juda",
   "violent": "zo‘ravonlikka to‘la",
   "right": "to‘g‘ri; o‘ng",
   "small": "kichik",
   "number": "raqam; son",
   "people": "odamlar",
   "become": "bo‘lib qolmoq",
   "real": "haqiqiy",
   "cannot": "…a olmaydi",
   "stop": "to‘xtatmoq; to‘xtamoq",
   "playing": "o‘ynamoq",
   "their": "ularning",
   "studies": "o‘qimoq; tadqiqot",
   "family": "oila",
   "life": "hayot",
   "suffer": "zarar ko‘rmoq",
   "the": "(aniq artikl)",
   "world": "dunyo",
   "health": "sog‘liq",
   "organization": "tashkilot",
   "called": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "this": "bu",
   "gaming": "o‘yin",
   "disorder": "buzilish (kasallik)",
   "so": "shuning uchun; shunday",
   "what": "nima",
   "is": "bo‘lmoq (…dir)",
   "answer": "javob bermoq; javob",
   "most": "eng ko‘p; ko‘pchilik",
   "experts": "mutaxassis",
   "fine": "yaxshi, joyida",
   "healthy": "sog‘lom",
   "way": "yo‘l; usul",
   "short": "qisqa",
   "take": "olmoq",
   "breaks": "sinmoq; tanaffus",
   "choose": "tanlamoq",
   "your": "sening, sizning",
   "age": "yosh",
   "never": "hech qachon",
   "instead": "o‘rniga",
   "sleeping": "uxlamoq; uyqu",
   "doing": "qilayotgan",
   "homework": "uy vazifasi"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Some parents think video games are a waste of time.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Puzzle games can help with problem-solving.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "All violent games are banned for children.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Most people who play games cannot stop playing.",
    "answer": "F"
   },
   {
    "type": "mc",
    "q": "What can action games help players do?",
    "options": [
     "sleep better",
     "think and react quickly",
     "learn maths"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What did the World Health Organization do in 2019?",
    "options": [
     "It banned video games.",
     "It called game addiction \"gaming disorder\".",
     "It made a new game."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What do most experts say about games?",
    "options": [
     "Children should never play them.",
     "They are fine in a healthy way.",
     "Adults should not play them."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "In team games, players learn to work ___ .",
    "answer": "together"
   },
   {
    "type": "gap",
    "q": "Some games are very ___ and are not right for children.",
    "answer": "violent"
   },
   {
    "type": "gap",
    "q": "Choose games that are right for your ___ .",
    "answer": "age"
   }
  ],
  "length": 185
 },
 {
  "n": 23,
  "week": 8,
  "topic": "Work",
  "title": "Life as a pilot",
  "gapWords": 1,
  "text": [
   "Many children dream of becoming a pilot. Flying a plane looks exciting. But what is the job really like?",
   "To become a pilot, you need to study for a long time. Pilots go to a flight school for about two years. They study maths, physics, weather and English, because English is the language of the sky all over the world. Then they fly with a teacher for hundreds of hours.",
   "On a big plane, there are always two pilots: the captain and the first officer. Before every flight, they check the plane and the weather. During the flight, the plane flies on autopilot for a long time, but the pilots watch everything carefully. The most difficult parts of a flight are taking off and landing.",
   "Pilots often sleep in hotels in other cities and countries. They work at night, at weekends and on holidays, so they spend a lot of time away from their families. Pilots must also be healthy. They see a doctor every year, or more often when they are older.",
   "Is it a good job? The money is usually good, and pilots see the world. And of course, they have the best view from the office window!"
  ],
  "words": [
   {
    "en": "pilot",
    "uz": "uchuvchi"
   },
   {
    "en": "dream",
    "uz": "orzu qilmoq"
   },
   {
    "en": "exciting",
    "uz": "hayajonli"
   },
   {
    "en": "flight",
    "uz": "parvoz"
   },
   {
    "en": "physics",
    "uz": "fizika"
   },
   {
    "en": "captain",
    "uz": "kapitan"
   },
   {
    "en": "first officer",
    "uz": "ikkinchi uchuvchi"
   },
   {
    "en": "autopilot",
    "uz": "avtopilot"
   },
   {
    "en": "take off",
    "uz": "havoga ko‘tarilmoq"
   },
   {
    "en": "land",
    "uz": "qo‘nmoq"
   },
   {
    "en": "hotel",
    "uz": "mehmonxona"
   },
   {
    "en": "view",
    "uz": "manzara"
   }
  ],
  "marks": [
   {
    "f": "first officer",
    "uz": "ikkinchi uchuvchi",
    "en": "first officer"
   },
   {
    "f": "taking off",
    "uz": "havoga ko‘tarilmoq",
    "en": "take off"
   },
   {
    "f": "autopilot",
    "uz": "avtopilot",
    "en": "autopilot"
   },
   {
    "f": "exciting",
    "uz": "hayajonli",
    "en": "exciting"
   },
   {
    "f": "physics",
    "uz": "fizika",
    "en": "physics"
   },
   {
    "f": "captain",
    "uz": "kapitan",
    "en": "captain"
   },
   {
    "f": "landing",
    "uz": "qo‘nmoq",
    "en": "land"
   },
   {
    "f": "pilots",
    "uz": "uchuvchi",
    "en": "pilot"
   },
   {
    "f": "flight",
    "uz": "parvoz",
    "en": "flight"
   },
   {
    "f": "hotels",
    "uz": "mehmonxona",
    "en": "hotel"
   },
   {
    "f": "pilot",
    "uz": "uchuvchi",
    "en": "pilot"
   },
   {
    "f": "dream",
    "uz": "orzu qilmoq",
    "en": "dream"
   },
   {
    "f": "view",
    "uz": "manzara",
    "en": "view"
   }
  ],
  "ideas": [
   {
    "label": "How to become a pilot",
    "text": "flight school for about two years; maths, physics, weather, English; hundreds of hours with a teacher."
   },
   {
    "label": "Advantages",
    "text": "good money, seeing the world, a great view."
   },
   {
    "label": "Disadvantages",
    "text": "nights, weekends and holidays at work; time away from family; a health check every year."
   },
   {
    "label": "Fact",
    "text": "English is the language of the sky all over the world."
   }
  ],
  "gloss": {
   "many": "ko‘p",
   "children": "bolalar",
   "dream": "orzu qilmoq",
   "of": "…ning",
   "becoming": "bo‘lib qolmoq",
   "a": "bitta, bir (artikl)",
   "pilot": "uchuvchi",
   "flying": "uchmoq",
   "plane": "samolyot",
   "looks": "ko‘rinadi",
   "exciting": "hayajonli",
   "but": "lekin",
   "what": "nima",
   "is": "bo‘lmoq (…dir)",
   "the": "(aniq artikl)",
   "job": "ish",
   "really": "haqiqiy",
   "like": "kabi; yoqtirmoq",
   "to": "…ga",
   "become": "bo‘lib qolmoq",
   "you": "sen, siz",
   "need": "kerak bo‘lmoq",
   "study": "o‘qimoq; tadqiqot",
   "for": "uchun",
   "long": "uzun; uzoq",
   "time": "vaqt; marta",
   "pilots": "uchuvchi",
   "go": "bormoq",
   "flight": "parvoz",
   "school": "maktab",
   "about": "haqida; taxminan",
   "two": "ikki",
   "years": "yil",
   "they": "ular",
   "maths": "matematika",
   "physics": "fizika",
   "weather": "ob-havo",
   "and": "va",
   "english": "ingliz (tili)",
   "because": "chunki",
   "language": "til",
   "sky": "osmon",
   "all": "hamma, barcha",
   "over": "ustida; …dan ortiq",
   "world": "dunyo",
   "then": "keyin; o‘shanda",
   "fly": "uchmoq",
   "with": "bilan",
   "teacher": "o‘qituvchi",
   "hundreds": "yuz",
   "hours": "soat",
   "on": "…da, ustida",
   "big": "katta",
   "there": "u yerda; (there is/are) bor",
   "are": "bo‘lmoq (…dir)",
   "always": "doim",
   "captain": "kapitan",
   "first": "birinchi; avval",
   "officer": "xodim, ofitser",
   "before": "oldin",
   "every": "har bir",
   "check": "tekshirmoq",
   "during": "davomida",
   "flies": "uchmoq",
   "autopilot": "avtopilot",
   "watch": "tomosha qilmoq",
   "everything": "hamma narsa",
   "carefully": "ehtiyotkorlik bilan",
   "most": "eng ko‘p; ko‘pchilik",
   "difficult": "qiyin",
   "parts": "qism",
   "taking": "olmoq",
   "off": "(o‘chiq)",
   "landing": "qo‘nmoq",
   "often": "tez-tez",
   "sleep": "uxlamoq; uyqu",
   "in": "…da, ichida",
   "hotels": "mehmonxona",
   "other": "boshqa",
   "cities": "shahar",
   "countries": "mamlakat",
   "work": "ishlamoq; ish",
   "at": "…da",
   "night": "tun, kecha",
   "weekends": "hafta oxiri",
   "holidays": "ta’til, bayram",
   "so": "shuning uchun; shunday",
   "spend": "sarflamoq",
   "lot": "ko‘p (a lot of)",
   "away": "uzoqqa",
   "from": "…dan",
   "their": "ularning",
   "families": "oila",
   "must": "…ishi shart",
   "also": "ham, shuningdek",
   "be": "bo‘lmoq (…dir)",
   "healthy": "sog‘lom",
   "see": "ko‘rmoq",
   "doctor": "shifokor",
   "year": "yil",
   "or": "yoki",
   "more": "ko‘proq",
   "when": "qachon; …ganda",
   "older": "eski; qari",
   "it": "u (narsa)",
   "good": "yaxshi",
   "money": "pul",
   "usually": "odatda",
   "course": "kurs (of course — albatta)",
   "have": "ega bo‘lmoq",
   "best": "eng yaxshi",
   "view": "manzara",
   "office": "ofis",
   "window": "deraza"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Pilots study English at flight school.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "On a big plane, there is only one pilot.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Most pilots are men.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Taking off and landing are the most difficult parts of a flight.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "How long do pilots usually study at flight school?",
    "options": [
     "six months",
     "about two years",
     "ten years"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What do pilots do before every flight?",
    "options": [
     "They sleep in a hotel.",
     "They check the plane and the weather.",
     "They see a doctor."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why do pilots spend a lot of time away from their families?",
    "options": [
     "They live in hotels.",
     "They work at night, at weekends and on holidays.",
     "They study a lot."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "English is the language of the ___ all over the world.",
    "answer": "sky"
   },
   {
    "type": "gap",
    "q": "The two pilots are the captain and the first ___ .",
    "answer": "officer"
   },
   {
    "type": "gap",
    "q": "Pilots see a ___ every year.",
    "answer": "doctor"
   }
  ],
  "length": 200
 },
 {
  "n": 24,
  "week": 8,
  "topic": "Crime",
  "title": "Cameras in the streets",
  "gapWords": 1,
  "text": [
   "In many cities, there are cameras in the streets, in shops, in buses and in schools. These cameras are called CCTV. Are they a good idea?",
   "Many people say yes. When there are cameras, people often feel safer. Criminals do not like cameras, because the police can see them. When there is a crime, the police can watch the video and find the criminal. Cameras on the roads also catch drivers who drive too fast or go through red lights.",
   "Some cities have thousands of cameras. London, for example, has hundreds of thousands of CCTV cameras. Some new cameras can even recognise people's faces.",
   "But other people are not happy about so many cameras. They say that cameras watch everyone, not only criminals. They ask: \"Who watches the videos? How long do they keep them?\" They think that people have a right to privacy.",
   "So, cameras can help to stop crime, but we need good rules. Many countries have laws about where cameras can be and who can watch the videos."
  ],
  "words": [
   {
    "en": "camera",
    "uz": "kamera"
   },
   {
    "en": "CCTV",
    "uz": "kuzatuv kameralari"
   },
   {
    "en": "safer",
    "uz": "xavfsizroq"
   },
   {
    "en": "red light",
    "uz": "qizil chiroq (svetofor)"
   },
   {
    "en": "recognise",
    "uz": "tanimoq"
   },
   {
    "en": "face",
    "uz": "yuz"
   },
   {
    "en": "right",
    "uz": "huquq"
   },
   {
    "en": "privacy",
    "uz": "shaxsiy hayot daxlsizligi"
   },
   {
    "en": "rule",
    "uz": "qoida"
   },
   {
    "en": "law",
    "uz": "qonun"
   }
  ],
  "marks": [
   {
    "f": "red lights",
    "uz": "qizil chiroq (svetofor)",
    "en": "red light"
   },
   {
    "f": "recognise",
    "uz": "tanimoq",
    "en": "recognise"
   },
   {
    "f": "cameras",
    "uz": "kamera",
    "en": "camera"
   },
   {
    "f": "privacy",
    "uz": "shaxsiy hayot daxlsizligi",
    "en": "privacy"
   },
   {
    "f": "safer",
    "uz": "xavfsizroq",
    "en": "safer"
   },
   {
    "f": "faces",
    "uz": "yuz",
    "en": "face"
   },
   {
    "f": "right",
    "uz": "huquq",
    "en": "right"
   },
   {
    "f": "rules",
    "uz": "qoida",
    "en": "rule"
   },
   {
    "f": "cctv",
    "uz": "kuzatuv kameralari",
    "en": "CCTV"
   },
   {
    "f": "laws",
    "uz": "qonun",
    "en": "law"
   }
  ],
  "ideas": [
   {
    "label": "For cameras",
    "text": "people feel safer; the police find criminals; road cameras catch fast drivers."
   },
   {
    "label": "Against cameras",
    "text": "they watch everyone; who watches the videos and how long they keep them."
   },
   {
    "label": "Balance",
    "text": "cameras help to stop crime, but we need good rules and laws."
   },
   {
    "label": "Essay idea",
    "text": "CCTV cameras in schools — a good idea or not?"
   }
  ],
  "gloss": {
   "in": "…da, ichida",
   "many": "ko‘p",
   "cities": "shahar",
   "there": "u yerda; (there is/are) bor",
   "are": "bo‘lmoq (…dir)",
   "cameras": "kamera",
   "the": "(aniq artikl)",
   "streets": "ko‘cha",
   "shops": "do‘kon",
   "buses": "avtobus",
   "and": "va",
   "schools": "maktab",
   "these": "bular",
   "called": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "cctv": "kuzatuv kameralari",
   "they": "ular",
   "a": "bitta, bir (artikl)",
   "good": "yaxshi",
   "idea": "g‘oya, fikr",
   "people": "odamlar",
   "say": "aytmoq",
   "yes": "ha",
   "when": "qachon; …ganda",
   "often": "tez-tez",
   "feel": "his qilmoq",
   "safer": "xavfsizroq",
   "criminals": "jinoyatchi / jinoiy",
   "do": "qilmoq",
   "not": "emas",
   "like": "kabi; yoqtirmoq",
   "because": "chunki",
   "police": "politsiya",
   "can": "…a olmoq",
   "see": "ko‘rmoq",
   "them": "ularni",
   "is": "bo‘lmoq (…dir)",
   "crime": "jinoyat",
   "watch": "tomosha qilmoq",
   "video": "video",
   "find": "topmoq",
   "criminal": "jinoyatchi / jinoiy",
   "on": "…da, ustida",
   "roads": "yo‘l",
   "also": "ham, shuningdek",
   "catch": "tutmoq, ushlamoq",
   "drivers": "haydovchi",
   "who": "kim",
   "drive": "(mashina) haydamoq",
   "too": "ham; juda (ortiqcha)",
   "fast": "tez",
   "or": "yoki",
   "go": "bormoq",
   "through": "orqali",
   "red": "qizil",
   "lights": "yorug‘; yengil",
   "some": "ba’zi; biroz",
   "have": "ega bo‘lmoq",
   "thousands": "ming",
   "of": "…ning",
   "london": "London",
   "for": "uchun",
   "example": "misol",
   "has": "ega bo‘lmoq",
   "hundreds": "yuz",
   "new": "yangi",
   "even": "hatto",
   "recognise": "tanimoq",
   "people's": "odamlar",
   "faces": "yuz",
   "but": "lekin",
   "other": "boshqa",
   "happy": "baxtli, xursand",
   "about": "haqida; taxminan",
   "so": "shuning uchun; shunday",
   "that": "u; bu; …ki",
   "everyone": "hamma",
   "only": "faqat",
   "ask": "so‘ramoq",
   "watches": "tomosha qilmoq",
   "videos": "video",
   "how": "qanday; qancha",
   "long": "uzun; uzoq",
   "keep": "saqlamoq",
   "think": "o‘ylamoq",
   "right": "huquq",
   "to": "…ga",
   "privacy": "shaxsiy hayot daxlsizligi",
   "help": "yordam bermoq; yordam",
   "stop": "to‘xtatmoq; to‘xtamoq",
   "we": "biz",
   "need": "kerak bo‘lmoq",
   "rules": "qoida",
   "countries": "mamlakat",
   "laws": "qonun",
   "where": "qayerda",
   "be": "bo‘lmoq (…dir)"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "CCTV cameras can be in buses and schools.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Criminals like cameras.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "London has more cameras than any other city.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Some new cameras can recognise faces.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "How do road cameras help?",
    "options": [
     "They show drivers the way.",
     "They catch drivers who drive too fast.",
     "They make the roads safer at night."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What do some people worry about?",
    "options": [
     "Cameras are too expensive.",
     "Cameras watch everyone, not only criminals.",
     "Cameras do not work."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What does the writer say at the end?",
    "options": [
     "We do not need cameras.",
     "Cameras can help, but we need good rules.",
     "Every street needs a camera."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "When there are cameras, people often feel ___ .",
    "answer": "safer"
   },
   {
    "type": "gap",
    "q": "Some people think that people have a right to ___ .",
    "answer": "privacy"
   },
   {
    "type": "gap",
    "q": "Many countries have ___ about where cameras can be.",
    "answer": "laws"
   }
  ],
  "length": 171
 },
 {
  "n": 25,
  "week": 9,
  "topic": "Health",
  "title": "Screens and your eyes",
  "gapWords": 1,
  "text": [
   "Today, many people look at screens for eight hours a day or more: phones, computers, tablets and TVs. What does this do to our eyes?",
   "When we look at a screen, we blink less. Usually, we blink about fifteen times a minute, but in front of a screen, we sometimes blink only half as often. Our eyes become dry and tired. Some people also get headaches.",
   "Eye doctors have an easy rule for screen users. It is called the 20-20-20 rule. Every twenty minutes, look at something twenty feet away, about six metres, for twenty seconds. This gives the eyes a short rest.",
   "Here are some more tips. Do not hold your phone too close to your face. Make the screen not too bright and not too dark. Sit at a good distance from the computer, about one arm away.",
   "For children, time outside is very important. Scientists say that children who play outside for one or two hours a day are less likely to become short-sighted. So, put down the tablet and go to the park!"
  ],
  "words": [
   {
    "en": "screen",
    "uz": "ekran"
   },
   {
    "en": "tablet",
    "uz": "planshet"
   },
   {
    "en": "blink",
    "uz": "ko‘z qisib-ochmoq, ko‘z pirpiratmoq"
   },
   {
    "en": "in front of",
    "uz": "oldida"
   },
   {
    "en": "rule",
    "uz": "qoida"
   },
   {
    "en": "metre",
    "uz": "metr"
   },
   {
    "en": "tip",
    "uz": "maslahat"
   },
   {
    "en": "close",
    "uz": "yaqin"
   },
   {
    "en": "bright",
    "uz": "yorqin"
   },
   {
    "en": "distance",
    "uz": "masofa"
   },
   {
    "en": "arm",
    "uz": "qo‘l (yelkadan bilakkacha)"
   },
   {
    "en": "likely",
    "uz": "ehtimoli bor"
   },
   {
    "en": "short-sighted",
    "uz": "yaqindan ko‘radigan (miyop)"
   }
  ],
  "marks": [
   {
    "f": "short-sighted",
    "uz": "yaqindan ko‘radigan (miyop)",
    "en": "short-sighted"
   },
   {
    "f": "in front of",
    "uz": "oldida",
    "en": "in front of"
   },
   {
    "f": "distance",
    "uz": "masofa",
    "en": "distance"
   },
   {
    "f": "screens",
    "uz": "ekran",
    "en": "screen"
   },
   {
    "f": "tablets",
    "uz": "planshet",
    "en": "tablet"
   },
   {
    "f": "screen",
    "uz": "ekran",
    "en": "screen"
   },
   {
    "f": "tablet",
    "uz": "planshet",
    "en": "tablet"
   },
   {
    "f": "metres",
    "uz": "metr",
    "en": "metre"
   },
   {
    "f": "bright",
    "uz": "yorqin",
    "en": "bright"
   },
   {
    "f": "likely",
    "uz": "ehtimoli bor",
    "en": "likely"
   },
   {
    "f": "blink",
    "uz": "ko‘z qisib-ochmoq, ko‘z pirpiratmoq",
    "en": "blink"
   },
   {
    "f": "close",
    "uz": "yaqin",
    "en": "close"
   },
   {
    "f": "rule",
    "uz": "qoida",
    "en": "rule"
   },
   {
    "f": "tips",
    "uz": "maslahat",
    "en": "tip"
   },
   {
    "f": "arm",
    "uz": "qo‘l (yelkadan bilakkacha)",
    "en": "arm"
   }
  ],
  "ideas": [
   {
    "label": "Problem",
    "text": "People look at screens for many hours; they blink less, and their eyes become dry and tired."
   },
   {
    "label": "Solution",
    "text": "the 20-20-20 rule; the phone not too close; the right brightness; good distance."
   },
   {
    "label": "For children",
    "text": "one or two hours outside a day helps to protect their eyes."
   },
   {
    "label": "Essay idea",
    "text": "Schools should limit screen time and give children more time outside."
   }
  ],
  "gloss": {
   "today": "bugun",
   "many": "ko‘p",
   "people": "odamlar",
   "look": "qaramoq",
   "at": "…da",
   "screens": "ekran",
   "for": "uchun",
   "eight": "sakkiz",
   "hours": "soat",
   "a": "bitta, bir (artikl)",
   "day": "kun",
   "or": "yoki",
   "more": "ko‘proq",
   "phones": "telefon",
   "computers": "kompyuter",
   "tablets": "planshet",
   "and": "va",
   "tvs": "televizor",
   "what": "nima",
   "does": "qilmoq",
   "this": "bu",
   "do": "qilmoq",
   "to": "…ga",
   "our": "bizning",
   "eyes": "ko‘z",
   "when": "qachon; …ganda",
   "we": "biz",
   "screen": "ekran",
   "blink": "ko‘z qisib-ochmoq, ko‘z pirpiratmoq",
   "less": "kamroq",
   "usually": "odatda",
   "about": "haqida; taxminan",
   "fifteen": "o‘n besh",
   "times": "Tim (ism)",
   "minute": "daqiqa",
   "but": "lekin",
   "in": "…da, ichida",
   "front": "old tomon",
   "of": "…ning",
   "sometimes": "ba’zan",
   "only": "faqat",
   "half": "yarim",
   "as": "…dek; sifatida",
   "often": "tez-tez",
   "become": "bo‘lib qolmoq",
   "dry": "quruq",
   "tired": "charchagan",
   "some": "ba’zi; biroz",
   "also": "ham, shuningdek",
   "get": "olmoq; bo‘lib qolmoq",
   "headaches": "bosh og‘rig‘i",
   "eye": "ko‘z",
   "doctors": "shifokor",
   "have": "ega bo‘lmoq",
   "an": "bitta, bir (artikl)",
   "easy": "oson",
   "rule": "qoida",
   "users": "foydalanuvchi",
   "it": "u (narsa)",
   "is": "bo‘lmoq (…dir)",
   "called": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "the": "(aniq artikl)",
   "every": "har bir",
   "twenty": "yigirma",
   "minutes": "daqiqa",
   "something": "nimadir",
   "feet": "fut (o‘lchov, ~30 sm); oyoqlar",
   "away": "uzoqqa",
   "six": "olti",
   "metres": "metr",
   "seconds": "ikkinchi; soniya",
   "gives": "bermoq",
   "short": "qisqa",
   "rest": "dam; qolgan qism",
   "here": "bu yerda",
   "are": "bo‘lmoq (…dir)",
   "tips": "maslahat",
   "not": "emas",
   "hold": "ushlab turmoq",
   "your": "sening, sizning",
   "phone": "telefon",
   "too": "ham; juda (ortiqcha)",
   "close": "yaqin",
   "face": "yuz; duch kelmoq",
   "make": "qilmoq, yasamoq",
   "bright": "yorqin",
   "dark": "qorong‘i",
   "sit": "o‘tirmoq",
   "good": "yaxshi",
   "distance": "masofa",
   "from": "…dan",
   "computer": "kompyuter",
   "one": "bir",
   "arm": "qo‘l (yelkadan bilakkacha)",
   "children": "bolalar",
   "time": "vaqt; marta",
   "outside": "tashqarida",
   "very": "juda",
   "important": "muhim",
   "scientists": "olim",
   "say": "aytmoq",
   "that": "u; bu; …ki",
   "who": "kim",
   "play": "o‘ynamoq",
   "two": "ikki",
   "likely": "ehtimoli bor",
   "sighted": "(short-sighted — yaqindan ko‘radigan)",
   "so": "shuning uchun; shunday",
   "put": "qo‘ymoq",
   "down": "pastga",
   "tablet": "planshet",
   "go": "bormoq",
   "park": "bog‘"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "We blink less when we look at a screen.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "The 20-20-20 rule was made by children.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Twenty feet is about six metres.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Your phone should be very close to your face.",
    "answer": "F"
   },
   {
    "type": "mc",
    "q": "What happens to our eyes when we use screens for a long time?",
    "options": [
     "They become wet.",
     "They become dry and tired.",
     "They become stronger."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "How far should you sit from a computer?",
    "options": [
     "about ten metres",
     "about one arm away",
     "very close"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What helps children's eyes, according to scientists?",
    "options": [
     "bigger tablets",
     "playing outside for one or two hours a day",
     "sleeping in the afternoon"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Usually, we blink about ___ times a minute.",
    "answer": "fifteen|15"
   },
   {
    "type": "gap",
    "q": "Every twenty minutes, look at something far away for twenty ___ .",
    "answer": "seconds"
   },
   {
    "type": "gap",
    "q": "Make the screen not too ___ and not too dark.",
    "answer": "bright"
   }
  ],
  "length": 177
 },
 {
  "n": 26,
  "week": 9,
  "topic": "Education",
  "title": "Learning online",
  "gapWords": 1,
  "text": [
   "Ten years ago, most students learnt only in a classroom. Today, millions of people learn online. They watch video lessons, do tests on their phones and talk to teachers on video calls.",
   "Online learning has many advantages. You can study at home, so you do not need to travel. You can watch a lesson again and again if you do not understand it. You can study at any time, in the morning or late at night. And you can learn from great teachers in other cities and countries.",
   "But online learning is not easy for everyone. At home, there are many distractions: the TV, games, social media and family. Some students cannot concentrate, and they stop watching after ten minutes. You also need a good computer or phone and a fast internet connection, and not every family has them. And many students miss their friends and their teachers.",
   "So, which is better? Many schools today mix the two. Students learn in the classroom with a teacher, and they practise and watch extra lessons online. This is called blended learning."
  ],
  "words": [
   {
    "en": "online",
    "uz": "onlayn"
   },
   {
    "en": "video lesson",
    "uz": "video dars"
   },
   {
    "en": "advantage",
    "uz": "afzallik"
   },
   {
    "en": "understand",
    "uz": "tushunmoq"
   },
   {
    "en": "distraction",
    "uz": "chalg‘ituvchi narsa"
   },
   {
    "en": "connection",
    "uz": "ulanish"
   },
   {
    "en": "miss",
    "uz": "sog‘inmoq"
   },
   {
    "en": "mix",
    "uz": "aralashtirmoq"
   },
   {
    "en": "blended learning",
    "uz": "aralash ta’lim"
   }
  ],
  "marks": [
   {
    "f": "blended learning",
    "uz": "aralash ta’lim",
    "en": "blended learning"
   },
   {
    "f": "video lessons",
    "uz": "video dars",
    "en": "video lesson"
   },
   {
    "f": "distractions",
    "uz": "chalg‘ituvchi narsa",
    "en": "distraction"
   },
   {
    "f": "advantages",
    "uz": "afzallik",
    "en": "advantage"
   },
   {
    "f": "understand",
    "uz": "tushunmoq",
    "en": "understand"
   },
   {
    "f": "connection",
    "uz": "ulanish",
    "en": "connection"
   },
   {
    "f": "online",
    "uz": "onlayn",
    "en": "online"
   },
   {
    "f": "miss",
    "uz": "sog‘inmoq",
    "en": "miss"
   },
   {
    "f": "mix",
    "uz": "aralashtirmoq",
    "en": "mix"
   }
  ],
  "ideas": [
   {
    "label": "Advantages",
    "text": "study at home; watch lessons again; study at any time; learn from great teachers."
   },
   {
    "label": "Disadvantages",
    "text": "distractions at home; it is hard to concentrate; you need a good device and fast internet; students miss friends."
   },
   {
    "label": "Solution",
    "text": "blended learning — classroom lessons plus online practice."
   },
   {
    "label": "Essay idea",
    "text": "Online learning cannot fully replace school."
   }
  ],
  "gloss": {
   "ten": "o‘n",
   "years": "yil",
   "ago": "oldin",
   "most": "eng ko‘p; ko‘pchilik",
   "students": "o‘quvchi, talaba",
   "learnt": "o‘rgandi",
   "only": "faqat",
   "in": "…da, ichida",
   "a": "bitta, bir (artikl)",
   "classroom": "sinf xonasi",
   "today": "bugun",
   "millions": "million",
   "of": "…ning",
   "people": "odamlar",
   "learn": "o‘rganmoq",
   "online": "onlayn",
   "they": "ular",
   "watch": "tomosha qilmoq",
   "video": "video",
   "lessons": "dars",
   "do": "qilmoq",
   "tests": "test, sinov",
   "on": "…da, ustida",
   "their": "ularning",
   "phones": "telefon",
   "and": "va",
   "talk": "gaplashmoq",
   "to": "…ga",
   "teachers": "o‘qituvchi",
   "calls": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "learning": "o‘rganmoq",
   "has": "ega bo‘lmoq",
   "many": "ko‘p",
   "advantages": "afzallik",
   "you": "sen, siz",
   "can": "…a olmoq",
   "study": "o‘qimoq; tadqiqot",
   "at": "…da",
   "home": "uy",
   "so": "shuning uchun; shunday",
   "not": "emas",
   "need": "kerak bo‘lmoq",
   "travel": "sayohat qilmoq",
   "lesson": "dars",
   "again": "yana",
   "if": "agar",
   "understand": "tushunmoq",
   "it": "u (narsa)",
   "any": "har qanday; biror",
   "time": "vaqt; marta",
   "the": "(aniq artikl)",
   "morning": "ertalab",
   "or": "yoki",
   "late": "kech",
   "night": "tun, kecha",
   "from": "…dan",
   "great": "katta, ajoyib",
   "other": "boshqa",
   "cities": "shahar",
   "countries": "mamlakat",
   "but": "lekin",
   "is": "bo‘lmoq (…dir)",
   "easy": "oson",
   "for": "uchun",
   "everyone": "hamma",
   "there": "u yerda; (there is/are) bor",
   "are": "bo‘lmoq (…dir)",
   "distractions": "chalg‘ituvchi narsa",
   "tv": "televizor",
   "games": "o‘yin",
   "social": "ijtimoiy",
   "media": "ommaviy axborot vositalari",
   "family": "oila",
   "some": "ba’zi; biroz",
   "cannot": "…a olmaydi",
   "concentrate": "diqqatni jamlamoq",
   "stop": "to‘xtatmoq; to‘xtamoq",
   "watching": "tomosha qilmoq",
   "after": "keyin",
   "minutes": "daqiqa",
   "also": "ham, shuningdek",
   "good": "yaxshi",
   "computer": "kompyuter",
   "phone": "telefon",
   "fast": "tez",
   "internet": "internet",
   "connection": "ulanish",
   "every": "har bir",
   "them": "ularni",
   "miss": "sog‘inmoq",
   "friends": "do‘st",
   "which": "qaysi",
   "better": "yaxshiroq",
   "schools": "maktab",
   "mix": "aralashtirmoq",
   "two": "ikki",
   "with": "bilan",
   "teacher": "o‘qituvchi",
   "practise": "mashq qilmoq",
   "extra": "qo‘shimcha",
   "this": "bu",
   "called": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "blended": "aralashtirmoq"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Millions of people learn online today.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "You cannot watch an online lesson again.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Online lessons are cheaper than lessons in a classroom.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Some students miss their friends when they learn online.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "Why is it hard for some students to learn at home?",
    "options": [
     "Lessons are too long.",
     "There are many distractions.",
     "Teachers are not good."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What do you need for online learning?",
    "options": [
     "a big classroom",
     "a good computer or phone and fast internet",
     "a car"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What is blended learning?",
    "options": [
     "learning only online",
     "learning only in a classroom",
     "learning in the classroom and online"
    ],
    "answer": 2
   },
   {
    "type": "gap",
    "q": "You can study at any ___ , in the morning or late at night.",
    "answer": "time"
   },
   {
    "type": "gap",
    "q": "Some students stop watching after ten ___ .",
    "answer": "minutes"
   },
   {
    "type": "gap",
    "q": "Many schools today ___ the two.",
    "answer": "mix"
   }
  ],
  "length": 179
 },
 {
  "n": 27,
  "week": 9,
  "topic": "Environment",
  "title": "Recycling: give rubbish a new life",
  "gapWords": 1,
  "text": [
   "Every person makes rubbish every day: paper, bottles, cans, food and packaging. In big cities, this is thousands of tonnes a day. Where does it all go?",
   "Much of our rubbish goes to landfills. A landfill is a big hole in the ground, full of rubbish. Landfills are ugly and smell bad, and they can make the soil and water dirty.",
   "There is a better way: recycling. When we recycle, old things become new things. Old paper becomes new paper. Plastic bottles can become clothes or furniture. Glass is special: it can be recycled again and again, many times, and it is still good glass.",
   "Recycling saves energy and materials. For example, making a can from old cans uses much less energy than making a new can from metal in the ground. It also means less rubbish in landfills.",
   "How can you help? Put paper, plastic, glass and metal in different bins. Wash bottles and cans before you put them in the bin. But remember: the best rubbish is no rubbish. Buy less, use things for a long time and repair them when they break."
  ],
  "words": [
   {
    "en": "recycle",
    "uz": "qayta ishlamoq"
   },
   {
    "en": "packaging",
    "uz": "qadoq"
   },
   {
    "en": "landfill",
    "uz": "axlat poligoni"
   },
   {
    "en": "hole",
    "uz": "chuqur"
   },
   {
    "en": "ugly",
    "uz": "xunuk"
   },
   {
    "en": "smell",
    "uz": "hid chiqarmoq"
   },
   {
    "en": "furniture",
    "uz": "mebel"
   },
   {
    "en": "glass",
    "uz": "shisha"
   },
   {
    "en": "material",
    "uz": "material, xomashyo"
   },
   {
    "en": "metal",
    "uz": "metall"
   },
   {
    "en": "repair",
    "uz": "ta’mirlamoq"
   }
  ],
  "marks": [
   {
    "f": "recycling",
    "uz": "qayta ishlamoq",
    "en": "recycle"
   },
   {
    "f": "packaging",
    "uz": "qadoq",
    "en": "packaging"
   },
   {
    "f": "landfills",
    "uz": "axlat poligoni",
    "en": "landfill"
   },
   {
    "f": "furniture",
    "uz": "mebel",
    "en": "furniture"
   },
   {
    "f": "materials",
    "uz": "material, xomashyo",
    "en": "material"
   },
   {
    "f": "recycled",
    "uz": "qayta ishlamoq",
    "en": "recycle"
   },
   {
    "f": "landfill",
    "uz": "axlat poligoni",
    "en": "landfill"
   },
   {
    "f": "recycle",
    "uz": "qayta ishlamoq",
    "en": "recycle"
   },
   {
    "f": "repair",
    "uz": "ta’mirlamoq",
    "en": "repair"
   },
   {
    "f": "smell",
    "uz": "hid chiqarmoq",
    "en": "smell"
   },
   {
    "f": "glass",
    "uz": "shisha",
    "en": "glass"
   },
   {
    "f": "metal",
    "uz": "metall",
    "en": "metal"
   },
   {
    "f": "hole",
    "uz": "chuqur",
    "en": "hole"
   },
   {
    "f": "ugly",
    "uz": "xunuk",
    "en": "ugly"
   }
  ],
  "ideas": [
   {
    "label": "Problem",
    "text": "Most rubbish goes to landfills — ugly, smelly, dirty soil and water."
   },
   {
    "label": "Solution",
    "text": "recycling — old paper, plastic, glass and metal become new things."
   },
   {
    "label": "Advantages",
    "text": "it saves energy and materials; less rubbish in landfills."
   },
   {
    "label": "Best idea",
    "text": "buy less, use things for a long time and repair them."
   }
  ],
  "gloss": {
   "every": "har bir",
   "person": "odam, shaxs",
   "makes": "qilmoq, yasamoq",
   "rubbish": "axlat, chiqindi",
   "day": "kun",
   "paper": "qog‘oz; ilmiy maqola",
   "bottles": "shisha",
   "cans": "(konserva) bankalar",
   "food": "ovqat",
   "and": "va",
   "packaging": "qadoq",
   "in": "…da, ichida",
   "big": "katta",
   "cities": "shahar",
   "this": "bu",
   "is": "bo‘lmoq (…dir)",
   "thousands": "ming",
   "of": "…ning",
   "tonnes": "tonna",
   "a": "bitta, bir (artikl)",
   "where": "qayerda",
   "does": "qilmoq",
   "it": "u (narsa)",
   "all": "hamma, barcha",
   "go": "bormoq",
   "much": "ko‘p",
   "our": "bizning",
   "goes": "bormoq",
   "to": "…ga",
   "landfills": "axlat poligoni",
   "landfill": "axlat poligoni",
   "hole": "chuqur",
   "the": "(aniq artikl)",
   "ground": "yer",
   "full": "to‘la",
   "are": "bo‘lmoq (…dir)",
   "ugly": "xunuk",
   "smell": "hid chiqarmoq",
   "bad": "yomon",
   "they": "ular",
   "can": "…a olmoq",
   "make": "qilmoq, yasamoq",
   "soil": "tuproq",
   "water": "suv",
   "dirty": "iflos",
   "there": "u yerda; (there is/are) bor",
   "better": "yaxshiroq",
   "way": "yo‘l; usul",
   "recycling": "qayta ishlamoq",
   "when": "qachon; …ganda",
   "we": "biz",
   "recycle": "qayta ishlamoq",
   "old": "eski; qari",
   "things": "narsa",
   "become": "bo‘lib qolmoq",
   "new": "yangi",
   "becomes": "bo‘lib qolmoq",
   "plastic": "plastmassa",
   "clothes": "kiyim-kechak",
   "or": "yoki",
   "furniture": "mebel",
   "glass": "shisha",
   "special": "maxsus",
   "be": "bo‘lmoq (…dir)",
   "recycled": "qayta ishlamoq",
   "again": "yana",
   "many": "ko‘p",
   "times": "Tim (ism)",
   "still": "hali ham",
   "good": "yaxshi",
   "saves": "tejaydi; qutqaradi",
   "energy": "energiya",
   "materials": "material, xomashyo",
   "for": "uchun",
   "example": "misol",
   "making": "qilmoq, yasamoq",
   "from": "…dan",
   "uses": "ishlatmoq",
   "less": "kamroq",
   "than": "…dan (ko‘ra)",
   "metal": "metall",
   "also": "ham, shuningdek",
   "means": "anglatmoq",
   "how": "qanday; qancha",
   "you": "sen, siz",
   "help": "yordam bermoq; yordam",
   "put": "qo‘ymoq",
   "different": "turli; farqli",
   "bins": "quti, konteyner",
   "wash": "yuvmoq",
   "before": "oldin",
   "them": "ularni",
   "bin": "quti, konteyner",
   "but": "lekin",
   "remember": "eslamoq",
   "best": "eng yaxshi",
   "no": "yo‘q; hech",
   "buy": "sotib olmoq",
   "use": "ishlatmoq",
   "long": "uzun; uzoq",
   "time": "vaqt; marta",
   "repair": "ta’mirlamoq",
   "break": "sinmoq; tanaffus"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "A landfill is a big hole full of rubbish.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Glass can be recycled only once.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Plastic bottles can become clothes.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Most people in big cities recycle their rubbish.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "What can landfills do?",
    "options": [
     "make the soil and water dirty",
     "make new paper",
     "save energy"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "Why is recycling cans a good idea?",
    "options": [
     "Cans are heavy.",
     "It uses much less energy than making a new can.",
     "Metal is cheap."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What should you do before you put bottles in the bin?",
    "options": [
     "Break them.",
     "Wash them.",
     "Paint them."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Plastic bottles can become clothes or ___ .",
    "answer": "furniture"
   },
   {
    "type": "gap",
    "q": "Recycling saves energy and ___ .",
    "answer": "materials"
   },
   {
    "type": "gap",
    "q": "The best rubbish is ___ rubbish.",
    "answer": "no"
   }
  ],
  "length": 185
 },
 {
  "n": 28,
  "week": 10,
  "topic": "Technology",
  "title": "Electric cars",
  "gapWords": 1,
  "text": [
   "More and more people today drive electric cars. These cars do not use petrol. They have a big battery, and you charge it from electricity, like a phone.",
   "Here is a surprise: electric cars are not new. The first electric cars were on the roads more than one hundred years ago. But petrol cars were cheaper and could go further, so people stopped buying electric cars. Today, batteries are much better, and electric cars are back.",
   "Electric cars have many advantages. They do not make smoke, so the air in cities is cleaner. They are very quiet. Electricity is often cheaper than petrol, and electric cars need fewer repairs.",
   "But there are disadvantages too. Electric cars are often expensive to buy. Charging takes time: from thirty minutes to many hours. On a long journey, drivers need to find charging stations. Also, if the electricity comes from coal, it still makes the air dirty.",
   "In Uzbekistan, the number of electric cars is growing fast, and new charging stations open in many cities. Maybe your next car will be electric too!"
  ],
  "words": [
   {
    "en": "electric",
    "uz": "elektr bilan ishlaydigan"
   },
   {
    "en": "petrol",
    "uz": "benzin"
   },
   {
    "en": "charge",
    "uz": "quvvatlamoq"
   },
   {
    "en": "electricity",
    "uz": "elektr energiyasi"
   },
   {
    "en": "surprise",
    "uz": "kutilmagan narsa"
   },
   {
    "en": "further",
    "uz": "uzoqroq"
   },
   {
    "en": "smoke",
    "uz": "tutun"
   },
   {
    "en": "repair",
    "uz": "ta’mirlash"
   },
   {
    "en": "journey",
    "uz": "safar"
   },
   {
    "en": "charging station",
    "uz": "quvvatlash stansiyasi"
   },
   {
    "en": "coal",
    "uz": "ko‘mir"
   }
  ],
  "marks": [
   {
    "f": "charging stations",
    "uz": "quvvatlash stansiyasi",
    "en": "charging station"
   },
   {
    "f": "electricity",
    "uz": "elektr energiyasi",
    "en": "electricity"
   },
   {
    "f": "electric",
    "uz": "elektr bilan ishlaydigan",
    "en": "electric"
   },
   {
    "f": "charging",
    "uz": "quvvatlamoq",
    "en": "charge"
   },
   {
    "f": "surprise",
    "uz": "kutilmagan narsa",
    "en": "surprise"
   },
   {
    "f": "further",
    "uz": "uzoqroq",
    "en": "further"
   },
   {
    "f": "repairs",
    "uz": "ta’mirlash",
    "en": "repair"
   },
   {
    "f": "journey",
    "uz": "safar",
    "en": "journey"
   },
   {
    "f": "petrol",
    "uz": "benzin",
    "en": "petrol"
   },
   {
    "f": "charge",
    "uz": "quvvatlamoq",
    "en": "charge"
   },
   {
    "f": "smoke",
    "uz": "tutun",
    "en": "smoke"
   },
   {
    "f": "coal",
    "uz": "ko‘mir",
    "en": "coal"
   }
  ],
  "ideas": [
   {
    "label": "History",
    "text": "electric cars more than one hundred years ago; petrol cars won; today better batteries."
   },
   {
    "label": "Advantages",
    "text": "no smoke, cleaner air, quiet, cheaper electricity, fewer repairs."
   },
   {
    "label": "Disadvantages",
    "text": "expensive, charging takes time, charging stations on long journeys, coal electricity."
   },
   {
    "label": "Essay idea",
    "text": "Governments should build more charging stations to help people buy electric cars."
   }
  ],
  "gloss": {
   "more": "ko‘proq",
   "and": "va",
   "people": "odamlar",
   "today": "bugun",
   "drive": "(mashina) haydamoq",
   "electric": "elektr bilan ishlaydigan",
   "cars": "mashina",
   "these": "bular",
   "do": "qilmoq",
   "not": "emas",
   "use": "ishlatmoq",
   "petrol": "benzin",
   "they": "ular",
   "have": "ega bo‘lmoq",
   "a": "bitta, bir (artikl)",
   "big": "katta",
   "battery": "batareya",
   "you": "sen, siz",
   "charge": "quvvatlamoq",
   "it": "u (narsa)",
   "from": "…dan",
   "electricity": "elektr energiyasi",
   "like": "kabi; yoqtirmoq",
   "phone": "telefon",
   "here": "bu yerda",
   "is": "bo‘lmoq (…dir)",
   "surprise": "kutilmagan narsa",
   "are": "bo‘lmoq (…dir)",
   "new": "yangi",
   "the": "(aniq artikl)",
   "first": "birinchi; avval",
   "were": "edi",
   "on": "…da, ustida",
   "roads": "yo‘l",
   "than": "…dan (ko‘ra)",
   "one": "bir",
   "hundred": "yuz",
   "years": "yil",
   "ago": "oldin",
   "but": "lekin",
   "cheaper": "arzon",
   "could": "…a olardi",
   "go": "bormoq",
   "further": "uzoqroq",
   "so": "shuning uchun; shunday",
   "stopped": "to‘xtatmoq; to‘xtamoq",
   "buying": "sotib olmoq",
   "batteries": "batareya",
   "much": "ko‘p",
   "better": "yaxshiroq",
   "back": "orqaga; qaytib",
   "many": "ko‘p",
   "advantages": "ustunlik",
   "make": "qilmoq, yasamoq",
   "smoke": "tutun",
   "air": "havo",
   "in": "…da, ichida",
   "cities": "shahar",
   "cleaner": "farrosh",
   "very": "juda",
   "quiet": "tinch, jim",
   "often": "tez-tez",
   "need": "kerak bo‘lmoq",
   "fewer": "oz",
   "repairs": "ta’mirlash",
   "there": "u yerda; (there is/are) bor",
   "disadvantages": "kamchilik",
   "too": "ham; juda (ortiqcha)",
   "expensive": "qimmat",
   "to": "…ga",
   "buy": "sotib olmoq",
   "charging": "quvvatlamoq",
   "takes": "olmoq",
   "time": "vaqt; marta",
   "thirty": "o‘ttiz",
   "minutes": "daqiqa",
   "hours": "soat",
   "long": "uzun; uzoq",
   "journey": "safar",
   "drivers": "haydovchi",
   "find": "topmoq",
   "stations": "stantsiya",
   "also": "ham, shuningdek",
   "if": "agar",
   "comes": "kelmoq",
   "coal": "ko‘mir",
   "still": "hali ham",
   "makes": "qilmoq, yasamoq",
   "dirty": "iflos",
   "uzbekistan": "O‘zbekiston",
   "number": "raqam; son",
   "of": "…ning",
   "growing": "o‘smoq",
   "fast": "tez",
   "open": "ochmoq; ochiq",
   "maybe": "balki",
   "your": "sening, sizning",
   "next": "keyingi",
   "car": "mashina",
   "will": "…adi (kelasi zamon)",
   "be": "bo‘lmoq (…dir)"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Electric cars use petrol.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "There were electric cars more than one hundred years ago.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Electric cars are faster than petrol cars.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Electric cars are very quiet.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "Why did people stop buying electric cars in the past?",
    "options": [
     "They were too fast.",
     "Petrol cars were cheaper and could go further.",
     "They made too much smoke."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "How long does charging take?",
    "options": [
     "five minutes",
     "from thirty minutes to many hours",
     "two days"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "When can an electric car still make the air dirty?",
    "options": [
     "when it is old",
     "when the electricity comes from coal",
     "when it is fast"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Electric cars do not make ___ , so the air in cities is cleaner.",
    "answer": "smoke"
   },
   {
    "type": "gap",
    "q": "On a long ___ , drivers need to find charging stations.",
    "answer": "journey"
   },
   {
    "type": "gap",
    "q": "In Uzbekistan, the number of electric cars is growing ___ .",
    "answer": "fast"
   }
  ],
  "length": 179
 },
 {
  "n": 29,
  "week": 10,
  "topic": "Work",
  "title": "Teenagers and summer jobs",
  "gapWords": 1,
  "text": [
   "In many countries, teenagers get a job in the summer holidays. They work in cafés, shops, hotels and on farms. In some families, they help in the family business.",
   "Why do they work? Most of them want to earn their own money. They buy clothes, phones or games, or they save money for university. But a summer job gives them much more than money.",
   "Teenagers with a job learn to be responsible. They must come to work on time, listen to their boss and do the job well. They learn to talk to customers and to work in a team. They also learn how hard people work for their money. This helps them to spend it more carefully!",
   "A first job can also help teenagers decide what they want to do in the future. A girl who works in a pharmacy may want to become a doctor. A boy who helps in a garage may want to study engineering.",
   "But there are rules. In many countries, young teenagers can only work a few hours a day, and they cannot do dangerous work. School always comes first."
  ],
  "words": [
   {
    "en": "earn",
    "uz": "(pul) ishlab topmoq"
   },
   {
    "en": "university",
    "uz": "universitet"
   },
   {
    "en": "responsible",
    "uz": "mas’uliyatli"
   },
   {
    "en": "on time",
    "uz": "o‘z vaqtida"
   },
   {
    "en": "boss",
    "uz": "boshliq"
   },
   {
    "en": "customer",
    "uz": "mijoz"
   },
   {
    "en": "decide",
    "uz": "qaror qilmoq"
   },
   {
    "en": "future",
    "uz": "kelajak"
   },
   {
    "en": "pharmacy",
    "uz": "dorixona"
   },
   {
    "en": "garage",
    "uz": "avtoservis, garaj"
   },
   {
    "en": "engineering",
    "uz": "muhandislik"
   }
  ],
  "marks": [
   {
    "f": "responsible",
    "uz": "mas’uliyatli",
    "en": "responsible"
   },
   {
    "f": "engineering",
    "uz": "muhandislik",
    "en": "engineering"
   },
   {
    "f": "university",
    "uz": "universitet",
    "en": "university"
   },
   {
    "f": "customers",
    "uz": "mijoz",
    "en": "customer"
   },
   {
    "f": "pharmacy",
    "uz": "dorixona",
    "en": "pharmacy"
   },
   {
    "f": "on time",
    "uz": "o‘z vaqtida",
    "en": "on time"
   },
   {
    "f": "decide",
    "uz": "qaror qilmoq",
    "en": "decide"
   },
   {
    "f": "future",
    "uz": "kelajak",
    "en": "future"
   },
   {
    "f": "garage",
    "uz": "avtoservis, garaj",
    "en": "garage"
   },
   {
    "f": "earn",
    "uz": "(pul) ishlab topmoq",
    "en": "earn"
   },
   {
    "f": "boss",
    "uz": "boshliq",
    "en": "boss"
   }
  ],
  "ideas": [
   {
    "label": "Why teenagers work",
    "text": "to earn money, buy things or save for university."
   },
   {
    "label": "What they learn",
    "text": "responsibility, coming on time, talking to customers, teamwork, the value of money."
   },
   {
    "label": "Future",
    "text": "A first job can help teenagers decide what to study."
   },
   {
    "label": "Limits",
    "text": "only a few hours a day, no dangerous work; school comes first."
   }
  ],
  "gloss": {
   "in": "…da, ichida",
   "many": "ko‘p",
   "countries": "mamlakat",
   "teenagers": "o‘smir",
   "get": "olmoq; bo‘lib qolmoq",
   "a": "bitta, bir (artikl)",
   "job": "ish",
   "the": "(aniq artikl)",
   "summer": "yoz",
   "holidays": "ta’til, bayram",
   "they": "ular",
   "work": "ishlamoq; ish",
   "cafés": "kafe",
   "shops": "do‘kon",
   "hotels": "mehmonxona",
   "and": "va",
   "on": "…da, ustida",
   "farms": "ferma",
   "some": "ba’zi; biroz",
   "families": "oila",
   "help": "yordam bermoq; yordam",
   "family": "oila",
   "business": "biznes, tijorat",
   "why": "nega",
   "do": "qilmoq",
   "most": "eng ko‘p; ko‘pchilik",
   "of": "…ning",
   "them": "ularni",
   "want": "xohlamoq",
   "to": "…ga",
   "earn": "(pul) ishlab topmoq",
   "their": "ularning",
   "own": "o‘z",
   "money": "pul",
   "buy": "sotib olmoq",
   "clothes": "kiyim-kechak",
   "phones": "telefon",
   "or": "yoki",
   "games": "o‘yin",
   "save": "tejamoq; qutqarmoq",
   "for": "uchun",
   "university": "universitet",
   "but": "lekin",
   "gives": "bermoq",
   "much": "ko‘p",
   "more": "ko‘proq",
   "than": "…dan (ko‘ra)",
   "with": "bilan",
   "learn": "o‘rganmoq",
   "be": "bo‘lmoq (…dir)",
   "responsible": "mas’uliyatli",
   "must": "…ishi shart",
   "come": "kelmoq",
   "time": "vaqt; marta",
   "listen": "tinglamoq",
   "boss": "boshliq",
   "well": "yaxshi",
   "talk": "gaplashmoq",
   "customers": "mijoz",
   "team": "jamoa, guruh",
   "also": "ham, shuningdek",
   "how": "qanday; qancha",
   "hard": "qiyin; qattiq",
   "people": "odamlar",
   "this": "bu",
   "helps": "yordam bermoq; yordam",
   "spend": "sarflamoq",
   "it": "u (narsa)",
   "carefully": "ehtiyotkorlik bilan",
   "first": "birinchi; avval",
   "can": "…a olmoq",
   "decide": "qaror qilmoq",
   "what": "nima",
   "future": "kelajak",
   "girl": "qiz bola",
   "who": "kim",
   "works": "ishlamoq; ish",
   "pharmacy": "dorixona",
   "may": "…ishi mumkin",
   "become": "bo‘lib qolmoq",
   "doctor": "shifokor",
   "boy": "o‘g‘il bola",
   "garage": "avtoservis, garaj",
   "study": "o‘qimoq; tadqiqot",
   "engineering": "muhandislik",
   "there": "u yerda; (there is/are) bor",
   "are": "bo‘lmoq (…dir)",
   "rules": "qoida",
   "young": "yosh",
   "only": "faqat",
   "few": "oz",
   "hours": "soat",
   "day": "kun",
   "cannot": "…a olmaydi",
   "dangerous": "xavfli",
   "school": "maktab",
   "always": "doim",
   "comes": "kelmoq"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Some teenagers help in their family business.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Teenagers work only for money.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Most teenagers work in cafés.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "A summer job can help teenagers decide about their future.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "What do teenagers learn about money?",
    "options": [
     "how to spend it fast",
     "how hard people work for it",
     "how to get it from parents"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What may the girl in the pharmacy want to become?",
    "options": [
     "a pilot",
     "a doctor",
     "an engineer"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What does the rule say about young teenagers?",
    "options": [
     "They cannot work at all.",
     "They can only work a few hours a day.",
     "They can do any job."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Most teenagers want to ___ their own money.",
    "answer": "earn"
   },
   {
    "type": "gap",
    "q": "They must come to work on ___ .",
    "answer": "time"
   },
   {
    "type": "gap",
    "q": "___ always comes first.",
    "answer": "school"
   }
  ],
  "length": 186
 },
 {
  "n": 30,
  "week": 10,
  "topic": "Crime",
  "title": "Staying safe in the city",
  "gapWords": 1,
  "text": [
   "Cities are exciting places, but crowded places can be a good place for thieves. Pickpockets are thieves who take things from people's pockets and bags. They often work in busy places: buses, markets, train stations and tourist streets.",
   "Pickpockets work quickly and quietly. Often, one person makes you look the other way, and another person takes your phone or wallet. You do not feel anything until it is too late.",
   "Here is some advice from the police. Keep your phone and wallet in a front pocket, not a back pocket. Carry your bag in front of you in crowded places, and close it. Do not show large amounts of money. Do not leave your phone on the table in a café. And be careful when a stranger stands very close to you or asks you many questions.",
   "If someone steals your things, stay calm. Do not run after the thief. Call the police on 102 and tell them what happened. Also call your bank and stop your bank card.",
   "Most cities are safe, and most people are friendly and honest. But a little care can save you a lot of trouble."
  ],
  "words": [
   {
    "en": "crowded",
    "uz": "gavjum"
   },
   {
    "en": "pickpocket",
    "uz": "cho‘ntakkesar"
   },
   {
    "en": "market",
    "uz": "bozor"
   },
   {
    "en": "train station",
    "uz": "vokzal"
   },
   {
    "en": "tourist",
    "uz": "sayyoh"
   },
   {
    "en": "wallet",
    "uz": "hamyon"
   },
   {
    "en": "front",
    "uz": "old"
   },
   {
    "en": "amount",
    "uz": "miqdor"
   },
   {
    "en": "stranger",
    "uz": "notanish odam"
   },
   {
    "en": "bank card",
    "uz": "bank kartasi"
   },
   {
    "en": "friendly",
    "uz": "do‘stona"
   },
   {
    "en": "honest",
    "uz": "halol"
   },
   {
    "en": "trouble",
    "uz": "muammo, tashvish"
   }
  ],
  "marks": [
   {
    "f": "train stations",
    "uz": "vokzal",
    "en": "train station"
   },
   {
    "f": "pickpockets",
    "uz": "cho‘ntakkesar",
    "en": "pickpocket"
   },
   {
    "f": "bank card",
    "uz": "bank kartasi",
    "en": "bank card"
   },
   {
    "f": "stranger",
    "uz": "notanish odam",
    "en": "stranger"
   },
   {
    "f": "friendly",
    "uz": "do‘stona",
    "en": "friendly"
   },
   {
    "f": "crowded",
    "uz": "gavjum",
    "en": "crowded"
   },
   {
    "f": "markets",
    "uz": "bozor",
    "en": "market"
   },
   {
    "f": "tourist",
    "uz": "sayyoh",
    "en": "tourist"
   },
   {
    "f": "amounts",
    "uz": "miqdor",
    "en": "amount"
   },
   {
    "f": "trouble",
    "uz": "muammo, tashvish",
    "en": "trouble"
   },
   {
    "f": "wallet",
    "uz": "hamyon",
    "en": "wallet"
   },
   {
    "f": "honest",
    "uz": "halol",
    "en": "honest"
   },
   {
    "f": "front",
    "uz": "old",
    "en": "front"
   }
  ],
  "ideas": [
   {
    "label": "Problem",
    "text": "Pickpockets work in crowded places: buses, markets, stations, tourist streets."
   },
   {
    "label": "How they work",
    "text": "one person makes you look away, another takes your phone or wallet."
   },
   {
    "label": "Advice",
    "text": "front pockets, bag in front, no large amounts of money, phone not on the table, watch strangers."
   },
   {
    "label": "If it happens",
    "text": "stay calm, call 102, stop your bank card."
   }
  ],
  "gloss": {
   "cities": "shahar",
   "are": "bo‘lmoq (…dir)",
   "exciting": "hayajonli",
   "places": "joy",
   "but": "lekin",
   "crowded": "gavjum",
   "can": "…a olmoq",
   "be": "bo‘lmoq (…dir)",
   "a": "bitta, bir (artikl)",
   "good": "yaxshi",
   "place": "joy",
   "for": "uchun",
   "thieves": "o‘g‘ri",
   "pickpockets": "cho‘ntakkesar",
   "who": "kim",
   "take": "olmoq",
   "things": "narsa",
   "from": "…dan",
   "people's": "odamlar",
   "pockets": "cho‘ntak",
   "and": "va",
   "bags": "sumka",
   "they": "ular",
   "often": "tez-tez",
   "work": "ishlamoq; ish",
   "in": "…da, ichida",
   "busy": "band",
   "buses": "avtobus",
   "markets": "bozor",
   "train": "poyezd",
   "stations": "stantsiya",
   "tourist": "sayyoh",
   "streets": "ko‘cha",
   "quickly": "tez",
   "quietly": "jimgina",
   "one": "bir",
   "person": "odam, shaxs",
   "makes": "qilmoq, yasamoq",
   "you": "sen, siz",
   "look": "qaramoq",
   "the": "(aniq artikl)",
   "other": "boshqa",
   "way": "yo‘l; usul",
   "another": "boshqa bir",
   "takes": "olmoq",
   "your": "sening, sizning",
   "phone": "telefon",
   "or": "yoki",
   "wallet": "hamyon",
   "do": "qilmoq",
   "not": "emas",
   "feel": "his qilmoq",
   "anything": "biror narsa, hech narsa",
   "until": "…gacha",
   "it": "u (narsa)",
   "is": "bo‘lmoq (…dir)",
   "too": "ham; juda (ortiqcha)",
   "late": "kech",
   "here": "bu yerda",
   "some": "ba’zi; biroz",
   "advice": "maslahat",
   "police": "politsiya",
   "keep": "saqlamoq",
   "front": "old",
   "pocket": "cho‘ntak",
   "back": "orqaga; qaytib",
   "carry": "olib yurmoq, tashimoq",
   "bag": "sumka",
   "of": "…ning",
   "close": "yopmoq",
   "show": "ko‘rsatmoq",
   "large": "katta",
   "amounts": "miqdor",
   "money": "pul",
   "leave": "qoldirmoq; ketmoq",
   "on": "…da, ustida",
   "table": "stol",
   "café": "kafe",
   "careful": "ehtiyotkor",
   "when": "qachon; …ganda",
   "stranger": "notanish odam",
   "stands": "turmoq",
   "very": "juda",
   "to": "…ga",
   "asks": "so‘ramoq",
   "many": "ko‘p",
   "questions": "savol",
   "if": "agar",
   "someone": "kimdir",
   "steals": "o‘g‘irlamoq",
   "stay": "turmoq, qolmoq",
   "calm": "xotirjam, sokin",
   "run": "yugurmoq",
   "after": "keyin",
   "thief": "o‘g‘ri",
   "call": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "tell": "aytmoq",
   "them": "ularni",
   "what": "nima",
   "happened": "sodir bo‘lmoq",
   "also": "ham, shuningdek",
   "bank": "bank",
   "stop": "to‘xtatmoq; to‘xtamoq",
   "card": "karta",
   "most": "eng ko‘p; ko‘pchilik",
   "safe": "xavfsiz",
   "people": "odamlar",
   "friendly": "do‘stona",
   "honest": "halol",
   "little": "kichik; oz",
   "care": "g‘amxo‘rlik",
   "save": "tejamoq; qutqarmoq",
   "lot": "ko‘p (a lot of)",
   "trouble": "muammo, tashvish"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Pickpockets often work in busy places.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "You usually feel it when a pickpocket takes your phone.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Most pickpockets are teenagers.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "You should keep your wallet in a front pocket.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "How do pickpockets often work?",
    "options": [
     "alone at night",
     "one person makes you look away, another takes your things",
     "they ask for money"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What should you NOT do if someone steals your things?",
    "options": [
     "stay calm",
     "call the police",
     "run after the thief"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "Who else should you call?",
    "options": [
     "your teacher",
     "your bank",
     "a taxi"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Carry your bag in ___ of you in crowded places.",
    "answer": "front"
   },
   {
    "type": "gap",
    "q": "Do not show large ___ of money.",
    "answer": "amounts"
   },
   {
    "type": "gap",
    "q": "Most people are friendly and ___ .",
    "answer": "honest"
   }
  ],
  "length": 190
 },
 {
  "n": 31,
  "week": 11,
  "topic": "Health",
  "title": "Clean hands, healthy body",
  "gapWords": 1,
  "text": [
   "Every day, our hands touch many things: doors, phones, money, tables and other people's hands. On these things, there are germs. Germs are very small, so we cannot see them, but some of them make us ill.",
   "When we touch our eyes, nose or mouth with dirty hands, germs go into our body. This is how many illnesses, like colds and flu, go from person to person.",
   "The good news is that washing your hands is one of the easiest ways to stop illness. But you need to wash them well. Doctors say: use soap and water, and wash for at least twenty seconds. That is as long as singing the \"Happy Birthday\" song two times. Wash between your fingers and under your nails too.",
   "When should you wash your hands? Before you eat or cook, after you use the toilet, after you play with animals, and when you come home from the street.",
   "About one hundred and seventy years ago, a doctor in Vienna called Ignaz Semmelweis asked doctors to wash their hands. Fewer mothers died in his hospital. At first, other doctors laughed at him. Today, every doctor knows he was right."
  ],
  "words": [
   {
    "en": "germ",
    "uz": "mikrob"
   },
   {
    "en": "nose",
    "uz": "burun"
   },
   {
    "en": "mouth",
    "uz": "og‘iz"
   },
   {
    "en": "cold",
    "uz": "shamollash"
   },
   {
    "en": "flu",
    "uz": "gripp"
   },
   {
    "en": "news",
    "uz": "yangilik"
   },
   {
    "en": "soap",
    "uz": "sovun"
   },
   {
    "en": "nail",
    "uz": "tirnoq"
   },
   {
    "en": "cook",
    "uz": "ovqat pishirmoq"
   },
   {
    "en": "die",
    "uz": "vafot etmoq"
   },
   {
    "en": "laugh at",
    "uz": "ustidan kulmoq"
   }
  ],
  "marks": [
   {
    "f": "laughed at",
    "uz": "ustidan kulmoq",
    "en": "laugh at"
   },
   {
    "f": "germs",
    "uz": "mikrob",
    "en": "germ"
   },
   {
    "f": "mouth",
    "uz": "og‘iz",
    "en": "mouth"
   },
   {
    "f": "colds",
    "uz": "shamollash",
    "en": "cold"
   },
   {
    "f": "nails",
    "uz": "tirnoq",
    "en": "nail"
   },
   {
    "f": "nose",
    "uz": "burun",
    "en": "nose"
   },
   {
    "f": "news",
    "uz": "yangilik",
    "en": "news"
   },
   {
    "f": "soap",
    "uz": "sovun",
    "en": "soap"
   },
   {
    "f": "cook",
    "uz": "ovqat pishirmoq",
    "en": "cook"
   },
   {
    "f": "died",
    "uz": "vafot etmoq",
    "en": "die"
   },
   {
    "f": "flu",
    "uz": "gripp",
    "en": "flu"
   }
  ],
  "ideas": [
   {
    "label": "How illness spreads",
    "text": "germs on our hands go into the body through the eyes, nose or mouth."
   },
   {
    "label": "Solution",
    "text": "wash with soap and water for at least twenty seconds."
   },
   {
    "label": "When",
    "text": "before eating or cooking, after the toilet, after animals, after coming home."
   },
   {
    "label": "History",
    "text": "Ignaz Semmelweis — hand washing saved mothers' lives."
   }
  ],
  "gloss": {
   "every": "har bir",
   "day": "kun",
   "our": "bizning",
   "hands": "qo‘l",
   "touch": "tegmoq",
   "many": "ko‘p",
   "things": "narsa",
   "doors": "eshik",
   "phones": "telefon",
   "money": "pul",
   "tables": "stollar; jadvallar",
   "and": "va",
   "other": "boshqa",
   "people's": "odamlar",
   "on": "…da, ustida",
   "these": "bular",
   "there": "u yerda; (there is/are) bor",
   "are": "bo‘lmoq (…dir)",
   "germs": "mikrob",
   "very": "juda",
   "small": "kichik",
   "so": "shuning uchun; shunday",
   "we": "biz",
   "cannot": "…a olmaydi",
   "see": "ko‘rmoq",
   "them": "ularni",
   "but": "lekin",
   "some": "ba’zi; biroz",
   "of": "…ning",
   "make": "qilmoq, yasamoq",
   "us": "bizni",
   "ill": "kasal",
   "when": "qachon; …ganda",
   "eyes": "ko‘z",
   "nose": "burun",
   "or": "yoki",
   "mouth": "og‘iz",
   "with": "bilan",
   "dirty": "iflos",
   "go": "bormoq",
   "into": "ichiga",
   "body": "tana",
   "this": "bu",
   "is": "bo‘lmoq (…dir)",
   "how": "qanday; qancha",
   "illnesses": "kasallik",
   "like": "kabi; yoqtirmoq",
   "colds": "shamollash",
   "flu": "gripp",
   "from": "…dan",
   "person": "odam, shaxs",
   "to": "…ga",
   "the": "(aniq artikl)",
   "good": "yaxshi",
   "news": "yangilik",
   "that": "u; bu; …ki",
   "washing": "yuvmoq",
   "your": "sening, sizning",
   "one": "bir",
   "easiest": "oson",
   "ways": "yo‘l; usul",
   "stop": "to‘xtatmoq; to‘xtamoq",
   "illness": "kasallik",
   "you": "sen, siz",
   "need": "kerak bo‘lmoq",
   "wash": "yuvmoq",
   "well": "yaxshi",
   "doctors": "shifokor",
   "say": "aytmoq",
   "use": "ishlatmoq",
   "soap": "sovun",
   "water": "suv",
   "for": "uchun",
   "at": "…da",
   "least": "eng kami",
   "twenty": "yigirma",
   "seconds": "ikkinchi; soniya",
   "as": "…dek; sifatida",
   "long": "uzun; uzoq",
   "singing": "qo‘shiq aytmoq",
   "happy": "baxtli, xursand",
   "birthday": "tug‘ilgan kun",
   "song": "qo‘shiq",
   "two": "ikki",
   "times": "Tim (ism)",
   "between": "orasida",
   "fingers": "barmoq",
   "under": "ostida",
   "nails": "tirnoq",
   "too": "ham; juda (ortiqcha)",
   "should": "…ishi kerak",
   "before": "oldin",
   "eat": "yemoq",
   "cook": "ovqat pishirmoq",
   "after": "keyin",
   "toilet": "hojatxona",
   "play": "o‘ynamoq",
   "animals": "hayvon",
   "come": "kelmoq",
   "home": "uy",
   "street": "ko‘cha",
   "about": "haqida; taxminan",
   "hundred": "yuz",
   "seventy": "yetmish",
   "years": "yil",
   "ago": "oldin",
   "a": "bitta, bir (artikl)",
   "doctor": "shifokor",
   "in": "…da, ichida",
   "vienna": "Vena (Avstriya poytaxti)",
   "called": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "ignaz": "Ignats (ism)",
   "semmelweis": "Zemmelvays (familiya)",
   "asked": "so‘ramoq",
   "their": "ularning",
   "fewer": "oz",
   "mothers": "ona",
   "died": "vafot etmoq",
   "his": "uning",
   "hospital": "kasalxona",
   "first": "birinchi; avval",
   "laughed": "kulgi",
   "him": "uni (erkak)",
   "today": "bugun",
   "knows": "bilmoq",
   "he": "u (erkak)",
   "was": "edi",
   "right": "to‘g‘ri; o‘ng"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "We can see germs on our hands.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Colds and flu can go from person to person.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "You should wash your hands for at least twenty seconds.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Semmelweis was the first doctor in Vienna.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "How long is singing \"Happy Birthday\" two times?",
    "options": [
     "five seconds",
     "about twenty seconds",
     "one minute"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "When should you wash your hands?",
    "options": [
     "only in the morning",
     "after you play with animals",
     "before you sleep"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What happened in Semmelweis's hospital?",
    "options": [
     "More doctors came.",
     "Fewer mothers died.",
     "Doctors stopped working."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Use soap and water to wash your ___ .",
    "answer": "hands"
   },
   {
    "type": "gap",
    "q": "Wash between your fingers and under your ___ too.",
    "answer": "nails"
   },
   {
    "type": "gap",
    "q": "At first, other doctors ___ at him.",
    "answer": "laughed"
   }
  ],
  "length": 194
 },
 {
  "n": 32,
  "week": 11,
  "topic": "Education",
  "title": "Reading for fun",
  "gapWords": 1,
  "text": [
   "Many students read only for school. But people who read for fun get many benefits.",
   "First, reading helps your language. When you read a lot, you learn new words without trying, and you see how good sentences are made. Students who read every day usually write better too.",
   "Second, reading makes you think. When you read a story, you imagine the people and places in your head. You also learn how other people think and feel. Some scientists say that people who read stories understand other people better.",
   "Third, reading is good for your mind and your sleep. Reading a paper book before bed helps you relax. A phone screen, on the other hand, can keep you awake.",
   "How can you start? Choose books that you really want to read: adventure stories, books about sport, comics or books about famous people. It is fine to stop a book if you do not like it. Read for twenty minutes a day, on the bus, after school or before bed. And talk to your friends about the books you read. Maybe you will find your next favourite book!"
  ],
  "words": [
   {
    "en": "for fun",
    "uz": "zavq uchun, ermak uchun"
   },
   {
    "en": "benefit",
    "uz": "foyda"
   },
   {
    "en": "without",
    "uz": "…siz"
   },
   {
    "en": "imagine",
    "uz": "tasavvur qilmoq"
   },
   {
    "en": "relax",
    "uz": "dam olmoq, bo‘shashmoq"
   },
   {
    "en": "on the other hand",
    "uz": "boshqa tomondan"
   },
   {
    "en": "awake",
    "uz": "bedor, uyg‘oq"
   },
   {
    "en": "adventure",
    "uz": "sarguzasht"
   },
   {
    "en": "comic",
    "uz": "komiks"
   },
   {
    "en": "famous",
    "uz": "mashhur"
   }
  ],
  "marks": [
   {
    "f": "on the other hand",
    "uz": "boshqa tomondan",
    "en": "on the other hand"
   },
   {
    "f": "adventure",
    "uz": "sarguzasht",
    "en": "adventure"
   },
   {
    "f": "benefits",
    "uz": "foyda",
    "en": "benefit"
   },
   {
    "f": "for fun",
    "uz": "zavq uchun, ermak uchun",
    "en": "for fun"
   },
   {
    "f": "without",
    "uz": "…siz",
    "en": "without"
   },
   {
    "f": "imagine",
    "uz": "tasavvur qilmoq",
    "en": "imagine"
   },
   {
    "f": "comics",
    "uz": "komiks",
    "en": "comic"
   },
   {
    "f": "famous",
    "uz": "mashhur",
    "en": "famous"
   },
   {
    "f": "relax",
    "uz": "dam olmoq, bo‘shashmoq",
    "en": "relax"
   },
   {
    "f": "awake",
    "uz": "bedor, uyg‘oq",
    "en": "awake"
   }
  ],
  "ideas": [
   {
    "label": "Benefits",
    "text": "new words, better writing, imagination, understanding other people, better sleep."
   },
   {
    "label": "Advice",
    "text": "choose books you like; read twenty minutes a day; talk about books with friends."
   },
   {
    "label": "Comparison",
    "text": "a paper book before bed helps you relax; a phone screen keeps you awake."
   },
   {
    "label": "Essay idea",
    "text": "Schools should give students time to read books they choose themselves."
   }
  ],
  "gloss": {
   "many": "ko‘p",
   "students": "o‘quvchi, talaba",
   "read": "o‘qimoq",
   "only": "faqat",
   "for": "uchun",
   "school": "maktab",
   "but": "lekin",
   "people": "odamlar",
   "who": "kim",
   "fun": "zavq, ko‘ngilochar",
   "get": "olmoq; bo‘lib qolmoq",
   "benefits": "foyda",
   "first": "birinchi; avval",
   "reading": "o‘qimoq",
   "helps": "yordam bermoq; yordam",
   "your": "sening, sizning",
   "language": "til",
   "when": "qachon; …ganda",
   "you": "sen, siz",
   "a": "bitta, bir (artikl)",
   "lot": "ko‘p (a lot of)",
   "learn": "o‘rganmoq",
   "new": "yangi",
   "words": "so‘z",
   "without": "…siz",
   "trying": "harakat qilmoq",
   "and": "va",
   "see": "ko‘rmoq",
   "how": "qanday; qancha",
   "good": "yaxshi",
   "sentences": "gap",
   "are": "bo‘lmoq (…dir)",
   "made": "qildi, yasadi",
   "every": "har bir",
   "day": "kun",
   "usually": "odatda",
   "write": "yozmoq",
   "better": "yaxshiroq",
   "too": "ham; juda (ortiqcha)",
   "second": "ikkinchi; soniya",
   "makes": "qilmoq, yasamoq",
   "think": "o‘ylamoq",
   "story": "hikoya",
   "imagine": "tasavvur qilmoq",
   "the": "(aniq artikl)",
   "places": "joy",
   "in": "…da, ichida",
   "head": "bosh",
   "also": "ham, shuningdek",
   "other": "boshqa",
   "feel": "his qilmoq",
   "some": "ba’zi; biroz",
   "scientists": "olim",
   "say": "aytmoq",
   "that": "u; bu; …ki",
   "stories": "hikoya",
   "understand": "tushunmoq",
   "third": "uchinchi",
   "is": "bo‘lmoq (…dir)",
   "mind": "fikr, xotira",
   "sleep": "uxlamoq; uyqu",
   "paper": "qog‘oz; ilmiy maqola",
   "book": "kitob",
   "before": "oldin",
   "bed": "karavot (go to bed — yotmoq)",
   "relax": "dam olmoq, bo‘shashmoq",
   "phone": "telefon",
   "screen": "ekran",
   "on": "…da, ustida",
   "hand": "qo‘l",
   "can": "…a olmoq",
   "keep": "saqlamoq",
   "awake": "bedor, uyg‘oq",
   "start": "boshlamoq",
   "choose": "tanlamoq",
   "books": "kitob",
   "really": "haqiqiy",
   "want": "xohlamoq",
   "to": "…ga",
   "adventure": "sarguzasht",
   "about": "haqida; taxminan",
   "sport": "sport",
   "comics": "komiks",
   "or": "yoki",
   "famous": "mashhur",
   "it": "u (narsa)",
   "fine": "yaxshi, joyida",
   "stop": "to‘xtatmoq; to‘xtamoq",
   "if": "agar",
   "do": "qilmoq",
   "not": "emas",
   "like": "kabi; yoqtirmoq",
   "twenty": "yigirma",
   "minutes": "daqiqa",
   "bus": "avtobus",
   "after": "keyin",
   "talk": "gaplashmoq",
   "friends": "do‘st",
   "maybe": "balki",
   "will": "…adi (kelasi zamon)",
   "find": "topmoq",
   "next": "keyingi",
   "favourite": "sevimli"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "People who read a lot learn new words without trying.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Reading a phone before bed helps you sleep.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Students like adventure stories more than comics.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "It is fine to stop a book if you do not like it.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "What do some scientists say about people who read stories?",
    "options": [
     "They sleep more.",
     "They understand other people better.",
     "They write longer sentences."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "How long should you read every day, according to the passage?",
    "options": [
     "five minutes",
     "twenty minutes",
     "two hours"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Which books should you choose?",
    "options": [
     "very long books",
     "books your teacher likes",
     "books that you really want to read"
    ],
    "answer": 2
   },
   {
    "type": "gap",
    "q": "Students who read every day usually ___ better too.",
    "answer": "write"
   },
   {
    "type": "gap",
    "q": "When you read a story, you ___ the people and places in your head.",
    "answer": "imagine"
   },
   {
    "type": "gap",
    "q": "Reading a paper book before bed helps you ___ .",
    "answer": "relax"
   }
  ],
  "length": 186
 },
 {
  "n": 33,
  "week": 11,
  "topic": "Environment",
  "title": "The Aral Sea",
  "gapWords": 1,
  "text": [
   "Sixty years ago, the Aral Sea, between Uzbekistan and Kazakhstan, was the fourth biggest lake in the world. There were fishing towns on its coast, and thousands of people worked there.",
   "Two big rivers, the Amu Darya and the Syr Darya, brought water to the sea. But from the 1960s, people took more and more water from these rivers for cotton fields. Less and less water reached the sea, and it started to dry up.",
   "Today, most of the old sea is a desert. In the town of Moynaq, old fishing boats stand in the sand, far from the water. The dry seabed is full of salt and dust. Strong winds carry this dust to towns and fields, and many people in the region have health problems.",
   "But there is some good news. Uzbekistan has planted saxaul trees on hundreds of thousands of hectares of the dry seabed. These desert trees hold the sand and the salt. In the north, in Kazakhstan, a dam helped the small part of the sea to grow again, and fish came back.",
   "The Aral Sea teaches us an important lesson: when we take too much from nature, everyone pays the price."
  ],
  "words": [
   {
    "en": "lake",
    "uz": "ko‘l"
   },
   {
    "en": "fishing",
    "uz": "baliqchilik"
   },
   {
    "en": "coast",
    "uz": "qirg‘oq"
   },
   {
    "en": "reach",
    "uz": "yetib bormoq"
   },
   {
    "en": "dry up",
    "uz": "qurib qolmoq"
   },
   {
    "en": "desert",
    "uz": "cho‘l"
   },
   {
    "en": "boat",
    "uz": "qayiq, kema"
   },
   {
    "en": "sand",
    "uz": "qum"
   },
   {
    "en": "seabed",
    "uz": "dengiz tubi"
   },
   {
    "en": "salt",
    "uz": "tuz"
   },
   {
    "en": "dust",
    "uz": "chang"
   },
   {
    "en": "region",
    "uz": "mintaqa"
   },
   {
    "en": "saxaul",
    "uz": "saksovul"
   },
   {
    "en": "hectare",
    "uz": "gektar"
   },
   {
    "en": "dam",
    "uz": "to‘g‘on"
   },
   {
    "en": "nature",
    "uz": "tabiat"
   },
   {
    "en": "pay the price",
    "uz": "bahosini to‘lamoq"
   }
  ],
  "marks": [
   {
    "f": "pays the price",
    "uz": "bahosini to‘lamoq",
    "en": "pay the price"
   },
   {
    "f": "hectares",
    "uz": "gektar",
    "en": "hectare"
   },
   {
    "f": "fishing",
    "uz": "baliqchilik",
    "en": "fishing"
   },
   {
    "f": "reached",
    "uz": "yetib bormoq",
    "en": "reach"
   },
   {
    "f": "dry up",
    "uz": "qurib qolmoq",
    "en": "dry up"
   },
   {
    "f": "desert",
    "uz": "cho‘l",
    "en": "desert"
   },
   {
    "f": "seabed",
    "uz": "dengiz tubi",
    "en": "seabed"
   },
   {
    "f": "region",
    "uz": "mintaqa",
    "en": "region"
   },
   {
    "f": "saxaul",
    "uz": "saksovul",
    "en": "saxaul"
   },
   {
    "f": "nature",
    "uz": "tabiat",
    "en": "nature"
   },
   {
    "f": "coast",
    "uz": "qirg‘oq",
    "en": "coast"
   },
   {
    "f": "boats",
    "uz": "qayiq, kema",
    "en": "boat"
   },
   {
    "f": "lake",
    "uz": "ko‘l",
    "en": "lake"
   },
   {
    "f": "sand",
    "uz": "qum",
    "en": "sand"
   },
   {
    "f": "salt",
    "uz": "tuz",
    "en": "salt"
   },
   {
    "f": "dust",
    "uz": "chang",
    "en": "dust"
   },
   {
    "f": "dam",
    "uz": "to‘g‘on",
    "en": "dam"
   }
  ],
  "ideas": [
   {
    "label": "Cause",
    "text": "from the 1960s, people took too much river water for cotton fields."
   },
   {
    "label": "Effects",
    "text": "the sea dried up; boats in the desert at Moynaq; salt and dust; health problems."
   },
   {
    "label": "Solutions",
    "text": "saxaul trees on the dry seabed; a dam in the north helped part of the sea grow again."
   },
   {
    "label": "Lesson",
    "text": "when we take too much from nature, everyone pays the price."
   }
  ],
  "gloss": {
   "sixty": "oltmish",
   "years": "yil",
   "ago": "oldin",
   "the": "(aniq artikl)",
   "aral": "Orol",
   "sea": "dengiz",
   "between": "orasida",
   "uzbekistan": "O‘zbekiston",
   "and": "va",
   "kazakhstan": "Qozog‘iston",
   "was": "edi",
   "fourth": "to‘rtinchi",
   "biggest": "katta",
   "lake": "ko‘l",
   "in": "…da, ichida",
   "world": "dunyo",
   "there": "u yerda; (there is/are) bor",
   "were": "edi",
   "fishing": "baliqchilik",
   "towns": "shaharcha",
   "on": "…da, ustida",
   "its": "uning",
   "coast": "qirg‘oq",
   "thousands": "ming",
   "of": "…ning",
   "people": "odamlar",
   "worked": "ishlamoq; ish",
   "two": "ikki",
   "big": "katta",
   "rivers": "daryo",
   "amu": "Amudaryo",
   "darya": "daryo (Amudaryo, Sirdaryo)",
   "syr": "Sirdaryo",
   "brought": "olib keldi",
   "water": "suv",
   "to": "…ga",
   "but": "lekin",
   "from": "…dan",
   "s": "(1990s — 1990-yillar)",
   "took": "oldi",
   "more": "ko‘proq",
   "these": "bular",
   "for": "uchun",
   "cotton": "paxta, ip mato",
   "fields": "dala, maydon",
   "less": "kamroq",
   "reached": "yetib bormoq",
   "it": "u (narsa)",
   "started": "boshlamoq",
   "dry": "quruq",
   "up": "yuqoriga",
   "today": "bugun",
   "most": "eng ko‘p; ko‘pchilik",
   "old": "eski; qari",
   "is": "bo‘lmoq (…dir)",
   "a": "bitta, bir (artikl)",
   "desert": "cho‘l",
   "town": "shaharcha",
   "moynaq": "Mo‘ynoq",
   "boats": "qayiq, kema",
   "stand": "turmoq",
   "sand": "qum",
   "far": "uzoq",
   "seabed": "dengiz tubi",
   "full": "to‘la",
   "salt": "tuz",
   "dust": "chang",
   "strong": "kuchli",
   "winds": "shamol",
   "carry": "olib yurmoq, tashimoq",
   "this": "bu",
   "many": "ko‘p",
   "region": "mintaqa",
   "have": "ega bo‘lmoq",
   "health": "sog‘liq",
   "problems": "muammo",
   "some": "ba’zi; biroz",
   "good": "yaxshi",
   "news": "yangilik",
   "has": "ega bo‘lmoq",
   "planted": "o‘simlik; ekmoq",
   "saxaul": "saksovul",
   "trees": "daraxt",
   "hundreds": "yuz",
   "hectares": "gektar",
   "hold": "ushlab turmoq",
   "north": "shimol",
   "dam": "to‘g‘on",
   "helped": "yordam bermoq; yordam",
   "small": "kichik",
   "part": "qism",
   "grow": "o‘smoq",
   "again": "yana",
   "fish": "baliq",
   "came": "keldi",
   "back": "orqaga; qaytib",
   "teaches": "o‘rgatmoq",
   "us": "bizni",
   "an": "bitta, bir (artikl)",
   "important": "muhim",
   "lesson": "dars",
   "when": "qachon; …ganda",
   "we": "biz",
   "take": "olmoq",
   "too": "ham; juda (ortiqcha)",
   "much": "ko‘p",
   "nature": "tabiat",
   "everyone": "hamma",
   "pays": "to‘lamoq",
   "price": "narx"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "The Aral Sea was once the fourth biggest lake in the world.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "The Aral Sea dried up because of hot summers.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Moynaq has a new fishing port today.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Dust from the dry seabed causes health problems.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "Which rivers brought water to the Aral Sea?",
    "options": [
     "the Volga and the Ural",
     "the Amu Darya and the Syr Darya",
     "the Nile and the Amu Darya"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why did people take water from the rivers?",
    "options": [
     "for drinking",
     "for cotton fields",
     "for new lakes"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What do saxaul trees do?",
    "options": [
     "They give water.",
     "They hold the sand and the salt.",
     "They make the sea bigger."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "In Moynaq, old fishing boats stand in the ___ .",
    "answer": "sand"
   },
   {
    "type": "gap",
    "q": "The dry seabed is full of salt and ___ .",
    "answer": "dust"
   },
   {
    "type": "gap",
    "q": "In the north, a ___ helped the small part of the sea to grow again.",
    "answer": "dam"
   }
  ],
  "length": 197
 },
 {
  "n": 34,
  "week": 12,
  "topic": "Technology",
  "title": "Should children have smartphones?",
  "gapWords": 1,
  "text": [
   "Today, many children get their first smartphone when they are ten or eleven years old, and some get one much earlier. Is this a good idea? Parents, teachers and doctors do not agree.",
   "Some people say yes. With a phone, children can call their parents at any time, and parents know where their children are. Phones can also help children learn: there are useful apps for languages, maths and reading. And most of their friends have phones, so children want to be part of the group.",
   "Other people say no. Children with phones often spend many hours on social media and games. They move less, sleep less and spend less time with friends face to face. Some children see things online that are not right for their age. Some also become victims of bullying on the internet.",
   "Many schools have made rules. In France, children cannot use their phones at school. Other countries and schools ask children to keep their phones in their bags during lessons.",
   "Many experts give parents this advice: wait until the child is older, start with a simple phone, and make clear rules about when and where to use it."
  ],
  "words": [
   {
    "en": "agree",
    "uz": "rozi bo‘lmoq"
   },
   {
    "en": "app",
    "uz": "ilova"
   },
   {
    "en": "part of the group",
    "uz": "guruhning bir qismi"
   },
   {
    "en": "move",
    "uz": "harakat qilmoq"
   },
   {
    "en": "face to face",
    "uz": "yuzma-yuz"
   },
   {
    "en": "victim",
    "uz": "jabrlanuvchi"
   },
   {
    "en": "bullying",
    "uz": "haqorat qilish, tazyiq"
   },
   {
    "en": "France",
    "uz": "Fransiya"
   },
   {
    "en": "clear",
    "uz": "aniq"
   },
   {
    "en": "expert",
    "uz": "mutaxassis"
   }
  ],
  "marks": [
   {
    "f": "part of the group",
    "uz": "guruhning bir qismi",
    "en": "part of the group"
   },
   {
    "f": "face to face",
    "uz": "yuzma-yuz",
    "en": "face to face"
   },
   {
    "f": "bullying",
    "uz": "haqorat qilish, tazyiq",
    "en": "bullying"
   },
   {
    "f": "victims",
    "uz": "jabrlanuvchi",
    "en": "victim"
   },
   {
    "f": "experts",
    "uz": "mutaxassis",
    "en": "expert"
   },
   {
    "f": "france",
    "uz": "Fransiya",
    "en": "France"
   },
   {
    "f": "agree",
    "uz": "rozi bo‘lmoq",
    "en": "agree"
   },
   {
    "f": "clear",
    "uz": "aniq",
    "en": "clear"
   },
   {
    "f": "apps",
    "uz": "ilova",
    "en": "app"
   },
   {
    "f": "move",
    "uz": "harakat qilmoq",
    "en": "move"
   }
  ],
  "ideas": [
   {
    "label": "For",
    "text": "children can call parents; useful learning apps; being part of the group."
   },
   {
    "label": "Against",
    "text": "too much social media and games; less movement and sleep; dangerous content; online bullying."
   },
   {
    "label": "Rules",
    "text": "France — no phones at school; other schools — phones in bags during lessons."
   },
   {
    "label": "Advice",
    "text": "wait until the child is older, start with a simple phone, make clear rules."
   }
  ],
  "gloss": {
   "today": "bugun",
   "many": "ko‘p",
   "children": "bolalar",
   "get": "olmoq; bo‘lib qolmoq",
   "their": "ularning",
   "first": "birinchi; avval",
   "smartphone": "smartfon",
   "when": "qachon; …ganda",
   "they": "ular",
   "are": "bo‘lmoq (…dir)",
   "ten": "o‘n",
   "or": "yoki",
   "eleven": "o‘n bir",
   "years": "yil",
   "old": "eski; qari",
   "and": "va",
   "some": "ba’zi; biroz",
   "one": "bir",
   "much": "ko‘p",
   "earlier": "erta",
   "is": "bo‘lmoq (…dir)",
   "this": "bu",
   "a": "bitta, bir (artikl)",
   "good": "yaxshi",
   "idea": "g‘oya, fikr",
   "parents": "ota-ona",
   "teachers": "o‘qituvchi",
   "doctors": "shifokor",
   "do": "qilmoq",
   "not": "emas",
   "agree": "rozi bo‘lmoq",
   "people": "odamlar",
   "say": "aytmoq",
   "yes": "ha",
   "with": "bilan",
   "phone": "telefon",
   "can": "…a olmoq",
   "call": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "at": "…da",
   "any": "har qanday; biror",
   "time": "vaqt; marta",
   "know": "bilmoq",
   "where": "qayerda",
   "phones": "telefon",
   "also": "ham, shuningdek",
   "help": "yordam bermoq; yordam",
   "learn": "o‘rganmoq",
   "there": "u yerda; (there is/are) bor",
   "useful": "foydali",
   "apps": "ilova",
   "for": "uchun",
   "languages": "til",
   "maths": "matematika",
   "reading": "o‘qimoq",
   "most": "eng ko‘p; ko‘pchilik",
   "of": "…ning",
   "friends": "do‘st",
   "have": "ega bo‘lmoq",
   "so": "shuning uchun; shunday",
   "want": "xohlamoq",
   "to": "…ga",
   "be": "bo‘lmoq (…dir)",
   "part": "qism",
   "the": "(aniq artikl)",
   "group": "guruh",
   "other": "boshqa",
   "no": "yo‘q; hech",
   "often": "tez-tez",
   "spend": "sarflamoq",
   "hours": "soat",
   "on": "…da, ustida",
   "social": "ijtimoiy",
   "media": "ommaviy axborot vositalari",
   "games": "o‘yin",
   "move": "harakat qilmoq",
   "less": "kamroq",
   "sleep": "uxlamoq; uyqu",
   "face": "yuz; duch kelmoq",
   "see": "ko‘rmoq",
   "things": "narsa",
   "online": "onlayn, internetda",
   "that": "u; bu; …ki",
   "right": "to‘g‘ri; o‘ng",
   "age": "yosh",
   "become": "bo‘lib qolmoq",
   "victims": "jabrlanuvchi",
   "bullying": "haqorat qilish, tazyiq",
   "internet": "internet",
   "schools": "maktab",
   "made": "qildi, yasadi",
   "rules": "qoida",
   "in": "…da, ichida",
   "france": "Fransiya",
   "cannot": "…a olmaydi",
   "use": "ishlatmoq",
   "school": "maktab",
   "countries": "mamlakat",
   "ask": "so‘ramoq",
   "keep": "saqlamoq",
   "bags": "sumka",
   "during": "davomida",
   "lessons": "dars",
   "experts": "mutaxassis",
   "give": "bermoq",
   "advice": "maslahat",
   "wait": "kutmoq",
   "until": "…gacha",
   "child": "bola",
   "older": "eski; qari",
   "start": "boshlamoq",
   "simple": "oddiy",
   "make": "qilmoq, yasamoq",
   "clear": "aniq",
   "about": "haqida; taxminan",
   "it": "u (narsa)"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Many children get their first smartphone at ten or eleven.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Parents, teachers and doctors all agree about phones.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Children in France cannot use their phones at school.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Children with phones get better marks at school.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "Why do some people think phones are good for children?",
    "options": [
     "They are cheap.",
     "Children can call their parents at any time.",
     "Children can sleep more."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What is one problem for children with phones?",
    "options": [
     "They talk to their parents too much.",
     "They move less and sleep less.",
     "They read more books."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What do many experts advise parents?",
    "options": [
     "Buy the best phone.",
     "Start with a simple phone and make clear rules.",
     "Never give a child a phone."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "There are useful ___ for languages, maths and reading.",
    "answer": "apps"
   },
   {
    "type": "gap",
    "q": "Children spend less time with friends face to ___ .",
    "answer": "face"
   },
   {
    "type": "gap",
    "q": "Some children become victims of ___ on the internet.",
    "answer": "bullying"
   }
  ],
  "length": 194
 },
 {
  "n": 35,
  "week": 12,
  "topic": "Work",
  "title": "Jobs of the future",
  "gapWords": 1,
  "text": [
   "When your grandparents were young, there were no app designers, no YouTubers and no drone pilots. What jobs will there be when you are an adult?",
   "Computers and robots are changing work very fast. Some jobs are disappearing. For example, many shops now have self-service checkouts, so they need fewer cashiers. Machines can also answer phone calls and translate simple texts.",
   "But new jobs are appearing too. Companies need people who can build apps and websites, keep computers safe from criminals and work with data. People who can make videos, design games or fix robots are also in demand.",
   "Some jobs will always need people. Robots cannot easily look after children, help sick people or understand how a person feels. Nurses, teachers, doctors and social workers will be important for many years.",
   "So, what should students learn today? Experts say three things. First, learn to use computers well. Second, learn languages, especially English. Third, learn to work with people: to talk, to listen and to solve problems together. And never stop learning, because the world of work will keep changing."
  ],
  "words": [
   {
    "en": "grandparents",
    "uz": "bobo va buvilar"
   },
   {
    "en": "designer",
    "uz": "dizayner"
   },
   {
    "en": "disappear",
    "uz": "yo‘qolmoq"
   },
   {
    "en": "self-service",
    "uz": "o‘z-o‘ziga xizmat"
   },
   {
    "en": "checkout",
    "uz": "kassa"
   },
   {
    "en": "cashier",
    "uz": "kassir"
   },
   {
    "en": "translate",
    "uz": "tarjima qilmoq"
   },
   {
    "en": "appear",
    "uz": "paydo bo‘lmoq"
   },
   {
    "en": "data",
    "uz": "ma’lumotlar"
   },
   {
    "en": "in demand",
    "uz": "talab yuqori"
   },
   {
    "en": "sick",
    "uz": "kasal"
   },
   {
    "en": "social worker",
    "uz": "ijtimoiy xodim"
   },
   {
    "en": "especially",
    "uz": "ayniqsa"
   },
   {
    "en": "solve",
    "uz": "hal qilmoq"
   }
  ],
  "marks": [
   {
    "f": "social workers",
    "uz": "ijtimoiy xodim",
    "en": "social worker"
   },
   {
    "f": "grandparents",
    "uz": "bobo va buvilar",
    "en": "grandparents"
   },
   {
    "f": "disappearing",
    "uz": "yo‘qolmoq",
    "en": "disappear"
   },
   {
    "f": "self-service",
    "uz": "o‘z-o‘ziga xizmat",
    "en": "self-service"
   },
   {
    "f": "especially",
    "uz": "ayniqsa",
    "en": "especially"
   },
   {
    "f": "designers",
    "uz": "dizayner",
    "en": "designer"
   },
   {
    "f": "checkouts",
    "uz": "kassa",
    "en": "checkout"
   },
   {
    "f": "translate",
    "uz": "tarjima qilmoq",
    "en": "translate"
   },
   {
    "f": "appearing",
    "uz": "paydo bo‘lmoq",
    "en": "appear"
   },
   {
    "f": "in demand",
    "uz": "talab yuqori",
    "en": "in demand"
   },
   {
    "f": "cashiers",
    "uz": "kassir",
    "en": "cashier"
   },
   {
    "f": "solve",
    "uz": "hal qilmoq",
    "en": "solve"
   },
   {
    "f": "data",
    "uz": "ma’lumotlar",
    "en": "data"
   },
   {
    "f": "sick",
    "uz": "kasal",
    "en": "sick"
   }
  ],
  "ideas": [
   {
    "label": "Jobs disappearing",
    "text": "cashiers (self-service checkouts), simple phone and translation work."
   },
   {
    "label": "New jobs",
    "text": "apps and websites, computer safety, data, videos, games, robots."
   },
   {
    "label": "Human jobs",
    "text": "nurses, teachers, doctors, social workers — robots cannot care for people."
   },
   {
    "label": "Skills for the future",
    "text": "computers, languages (especially English), working with people, lifelong learning."
   }
  ],
  "gloss": {
   "when": "qachon; …ganda",
   "your": "sening, sizning",
   "grandparents": "bobo va buvilar",
   "were": "edi",
   "young": "yosh",
   "there": "u yerda; (there is/are) bor",
   "no": "yo‘q; hech",
   "app": "ilova, dastur",
   "designers": "dizayner",
   "youtubers": "YouTube blogeri",
   "and": "va",
   "drone": "dron",
   "pilots": "uchuvchi",
   "what": "nima",
   "jobs": "ish",
   "will": "…adi (kelasi zamon)",
   "be": "bo‘lmoq (…dir)",
   "you": "sen, siz",
   "are": "bo‘lmoq (…dir)",
   "an": "bitta, bir (artikl)",
   "adult": "katta yoshli odam",
   "computers": "kompyuter",
   "robots": "robot",
   "changing": "o‘zgarmoq; o‘zgarish",
   "work": "ishlamoq; ish",
   "very": "juda",
   "fast": "tez",
   "some": "ba’zi; biroz",
   "disappearing": "yo‘qolmoq",
   "for": "uchun",
   "example": "misol",
   "many": "ko‘p",
   "shops": "do‘kon",
   "now": "hozir",
   "have": "ega bo‘lmoq",
   "self": "o‘zi (self-service — o‘z-o‘ziga xizmat)",
   "service": "xizmat",
   "checkouts": "kassa",
   "so": "shuning uchun; shunday",
   "they": "ular",
   "need": "kerak bo‘lmoq",
   "fewer": "oz",
   "cashiers": "kassir",
   "machines": "mashina, qurilma",
   "can": "…a olmoq",
   "also": "ham, shuningdek",
   "answer": "javob bermoq; javob",
   "phone": "telefon",
   "calls": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "translate": "tarjima qilmoq",
   "simple": "oddiy",
   "texts": "matn",
   "but": "lekin",
   "new": "yangi",
   "appearing": "paydo bo‘lmoq",
   "too": "ham; juda (ortiqcha)",
   "companies": "kompaniya",
   "people": "odamlar",
   "who": "kim",
   "build": "qurmoq",
   "apps": "ilova, dastur",
   "websites": "veb-sayt",
   "keep": "saqlamoq",
   "safe": "xavfsiz",
   "from": "…dan",
   "criminals": "jinoyatchi / jinoiy",
   "with": "bilan",
   "data": "ma’lumotlar",
   "make": "qilmoq, yasamoq",
   "videos": "video",
   "design": "loyihalashtirmoq / dizayn",
   "games": "o‘yin",
   "or": "yoki",
   "fix": "ta’mirlamoq",
   "in": "…da, ichida",
   "demand": "talab qilmoq",
   "always": "doim",
   "cannot": "…a olmaydi",
   "easily": "oson",
   "look": "qaramoq",
   "after": "keyin",
   "children": "bolalar",
   "help": "yordam bermoq; yordam",
   "sick": "kasal",
   "understand": "tushunmoq",
   "how": "qanday; qancha",
   "a": "bitta, bir (artikl)",
   "person": "odam, shaxs",
   "feels": "his qilmoq",
   "nurses": "hamshira",
   "teachers": "o‘qituvchi",
   "doctors": "shifokor",
   "social": "ijtimoiy",
   "workers": "ishchi",
   "important": "muhim",
   "years": "yil",
   "should": "…ishi kerak",
   "students": "o‘quvchi, talaba",
   "learn": "o‘rganmoq",
   "today": "bugun",
   "experts": "mutaxassis",
   "say": "aytmoq",
   "three": "uch",
   "things": "narsa",
   "first": "birinchi; avval",
   "to": "…ga",
   "use": "ishlatmoq",
   "well": "yaxshi",
   "second": "ikkinchi; soniya",
   "languages": "til",
   "especially": "ayniqsa",
   "english": "ingliz (tili)",
   "third": "uchinchi",
   "talk": "gaplashmoq",
   "listen": "tinglamoq",
   "solve": "hal qilmoq",
   "problems": "muammo",
   "together": "birga",
   "never": "hech qachon",
   "stop": "to‘xtatmoq; to‘xtamoq",
   "learning": "o‘rganmoq",
   "because": "chunki",
   "the": "(aniq artikl)",
   "world": "dunyo",
   "of": "…ning"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "There were no app designers when our grandparents were young.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Shops with self-service checkouts need more cashiers.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Robots can easily look after children.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Most new jobs are in big cities.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "Which new job is mentioned in the passage?",
    "options": [
     "keeping computers safe from criminals",
     "driving buses",
     "selling newspapers"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "Which jobs will be important for many years?",
    "options": [
     "cashiers",
     "nurses and teachers",
     "translators of simple texts"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What is the writer's last advice?",
    "options": [
     "Learn only English.",
     "Never stop learning.",
     "Find a job early."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Machines can ___ simple texts.",
    "answer": "translate"
   },
   {
    "type": "gap",
    "q": "People who can fix robots are in ___ .",
    "answer": "demand"
   },
   {
    "type": "gap",
    "q": "Learn languages, ___ English.",
    "answer": "especially"
   }
  ],
  "length": 181
 },
 {
  "n": 36,
  "week": 12,
  "topic": "Crime",
  "title": "Road safety",
  "gapWords": 1,
  "text": [
   "Every year, more than one million people die in road accidents around the world. Many of them are young people. But most accidents do not just happen. Usually, someone made a mistake.",
   "The biggest dangers on the road are speed, phones and not wearing a seat belt. When a car goes fast, the driver needs more time and space to stop. A driver who looks at a phone for two or three seconds does not see the road at all. Seat belts save thousands of lives every year, in the front and in the back of the car.",
   "Pedestrians need to be careful too. Cross the road at a zebra crossing or at the traffic lights. Look left and right before you cross. Do not look at your phone or listen to loud music when you cross the road. At night, wear light or bright clothes, so drivers can see you.",
   "Cyclists should always wear a helmet. A helmet protects the head if you fall.",
   "In many countries, breaking traffic rules is a crime. Drivers pay fines or lose their licence. But the real reason to follow the rules is not the fine. It is to stay alive."
  ],
  "words": [
   {
    "en": "road accident",
    "uz": "yo‘l-transport hodisasi"
   },
   {
    "en": "speed",
    "uz": "tezlik"
   },
   {
    "en": "seat belt",
    "uz": "xavfsizlik kamari"
   },
   {
    "en": "pedestrian",
    "uz": "piyoda"
   },
   {
    "en": "cross",
    "uz": "kesib o‘tmoq"
   },
   {
    "en": "zebra crossing",
    "uz": "piyodalar o‘tish joyi"
   },
   {
    "en": "traffic lights",
    "uz": "svetofor"
   },
   {
    "en": "loud",
    "uz": "baland (ovoz)"
   },
   {
    "en": "cyclist",
    "uz": "velosipedchi"
   },
   {
    "en": "helmet",
    "uz": "dubulg‘a"
   },
   {
    "en": "fall",
    "uz": "yiqilmoq"
   },
   {
    "en": "fine",
    "uz": "jarima"
   },
   {
    "en": "licence",
    "uz": "guvohnoma (haydovchilik)"
   },
   {
    "en": "follow",
    "uz": "rioya qilmoq"
   },
   {
    "en": "alive",
    "uz": "tirik"
   }
  ],
  "marks": [
   {
    "f": "road accidents",
    "uz": "yo‘l-transport hodisasi",
    "en": "road accident"
   },
   {
    "f": "zebra crossing",
    "uz": "piyodalar o‘tish joyi",
    "en": "zebra crossing"
   },
   {
    "f": "traffic lights",
    "uz": "svetofor",
    "en": "traffic lights"
   },
   {
    "f": "pedestrians",
    "uz": "piyoda",
    "en": "pedestrian"
   },
   {
    "f": "seat belts",
    "uz": "xavfsizlik kamari",
    "en": "seat belt"
   },
   {
    "f": "seat belt",
    "uz": "xavfsizlik kamari",
    "en": "seat belt"
   },
   {
    "f": "crossing",
    "uz": "kesib o‘tmoq",
    "en": "cross"
   },
   {
    "f": "cyclists",
    "uz": "velosipedchi",
    "en": "cyclist"
   },
   {
    "f": "licence",
    "uz": "guvohnoma (haydovchilik)",
    "en": "licence"
   },
   {
    "f": "helmet",
    "uz": "dubulg‘a",
    "en": "helmet"
   },
   {
    "f": "follow",
    "uz": "rioya qilmoq",
    "en": "follow"
   },
   {
    "f": "speed",
    "uz": "tezlik",
    "en": "speed"
   },
   {
    "f": "cross",
    "uz": "kesib o‘tmoq",
    "en": "cross"
   },
   {
    "f": "fines",
    "uz": "jarima",
    "en": "fine"
   },
   {
    "f": "alive",
    "uz": "tirik",
    "en": "alive"
   },
   {
    "f": "loud",
    "uz": "baland (ovoz)",
    "en": "loud"
   },
   {
    "f": "fall",
    "uz": "yiqilmoq",
    "en": "fall"
   },
   {
    "f": "fine",
    "uz": "jarima",
    "en": "fine"
   }
  ],
  "ideas": [
   {
    "label": "Problem",
    "text": "more than one million people die in road accidents every year; many are young."
   },
   {
    "label": "Causes",
    "text": "speed, phones, no seat belts."
   },
   {
    "label": "Advice",
    "text": "pedestrians — crossings, look left and right, no phones; cyclists — helmets."
   },
   {
    "label": "Rules",
    "text": "fines and losing your licence; but the real reason is to stay alive."
   }
  ],
  "gloss": {
   "every": "har bir",
   "year": "yil",
   "more": "ko‘proq",
   "than": "…dan (ko‘ra)",
   "one": "bir",
   "million": "million",
   "people": "odamlar",
   "die": "vafot etmoq",
   "in": "…da, ichida",
   "road": "yo‘l",
   "accidents": "tasodifiy hodisa, avariya",
   "around": "atrofida",
   "the": "(aniq artikl)",
   "world": "dunyo",
   "many": "ko‘p",
   "of": "…ning",
   "them": "ularni",
   "are": "bo‘lmoq (…dir)",
   "young": "yosh",
   "but": "lekin",
   "most": "eng ko‘p; ko‘pchilik",
   "do": "qilmoq",
   "not": "emas",
   "just": "shunchaki; hozirgina",
   "happen": "sodir bo‘lmoq",
   "usually": "odatda",
   "someone": "kimdir",
   "made": "qildi, yasadi",
   "a": "bitta, bir (artikl)",
   "mistake": "xato",
   "biggest": "katta",
   "dangers": "xavf",
   "on": "…da, ustida",
   "speed": "tezlik",
   "phones": "telefon",
   "and": "va",
   "wearing": "kiymoq",
   "seat": "o‘rindiq",
   "belt": "kamar",
   "when": "qachon; …ganda",
   "car": "mashina",
   "goes": "bormoq",
   "fast": "tez",
   "driver": "haydovchi",
   "needs": "kerak bo‘lmoq",
   "time": "vaqt; marta",
   "space": "bo‘sh joy; makon",
   "to": "…ga",
   "stop": "to‘xtatmoq; to‘xtamoq",
   "who": "kim",
   "looks": "ko‘rinadi",
   "at": "…da",
   "phone": "telefon",
   "for": "uchun",
   "two": "ikki",
   "or": "yoki",
   "three": "uch",
   "seconds": "ikkinchi; soniya",
   "does": "qilmoq",
   "see": "ko‘rmoq",
   "all": "hamma, barcha",
   "belts": "kamar",
   "save": "tejamoq; qutqarmoq",
   "thousands": "ming",
   "lives": "hayot",
   "front": "old tomon",
   "back": "orqaga; qaytib",
   "pedestrians": "piyoda",
   "need": "kerak bo‘lmoq",
   "be": "bo‘lmoq (…dir)",
   "careful": "ehtiyotkor",
   "too": "ham; juda (ortiqcha)",
   "cross": "kesib o‘tmoq",
   "zebra": "zebra (zebra crossing — piyodalar o‘tish joyi)",
   "crossing": "kesib o‘tmoq",
   "traffic": "transport harakati, tirbandlik",
   "lights": "yorug‘; yengil",
   "look": "qaramoq",
   "left": "qoldirdi; chap",
   "right": "to‘g‘ri; o‘ng",
   "before": "oldin",
   "you": "sen, siz",
   "your": "sening, sizning",
   "listen": "tinglamoq",
   "loud": "baland (ovoz)",
   "music": "musiqa",
   "night": "tun, kecha",
   "wear": "kiymoq",
   "light": "yorug‘; yengil",
   "bright": "yorqin",
   "clothes": "kiyim-kechak",
   "so": "shuning uchun; shunday",
   "drivers": "haydovchi",
   "can": "…a olmoq",
   "cyclists": "velosipedchi",
   "should": "…ishi kerak",
   "always": "doim",
   "helmet": "dubulg‘a",
   "protects": "himoya qilmoq",
   "head": "bosh",
   "if": "agar",
   "fall": "yiqilmoq",
   "countries": "mamlakat",
   "breaking": "sinmoq; tanaffus",
   "rules": "qoida",
   "is": "bo‘lmoq (…dir)",
   "crime": "jinoyat",
   "pay": "to‘lamoq",
   "fines": "jarima",
   "lose": "yo‘qotmoq",
   "their": "ularning",
   "licence": "guvohnoma (haydovchilik)",
   "real": "haqiqiy",
   "reason": "sabab",
   "follow": "rioya qilmoq",
   "fine": "jarima",
   "it": "u (narsa)",
   "stay": "turmoq, qolmoq",
   "alive": "tirik"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "More than one million people die in road accidents every year.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Seat belts are only important in the front of the car.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Most road accidents happen at night.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Cyclists should always wear a helmet.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "Why is speed dangerous?",
    "options": [
     "Cars use more petrol.",
     "The driver needs more time and space to stop.",
     "The road gets hot."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What should pedestrians wear at night?",
    "options": [
     "dark clothes",
     "light or bright clothes",
     "a helmet"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What is the real reason to follow the rules, according to the writer?",
    "options": [
     "to pay less",
     "to keep your licence",
     "to stay alive"
    ],
    "answer": 2
   },
   {
    "type": "gap",
    "q": "A driver who looks at a phone for two or three ___ does not see the road.",
    "answer": "seconds"
   },
   {
    "type": "gap",
    "q": "Cross the road at a zebra crossing or at the traffic ___ .",
    "answer": "lights"
   },
   {
    "type": "gap",
    "q": "A helmet ___ the head if you fall.",
    "answer": "protects"
   }
  ],
  "length": 198
 }
];

export default READING_A1;
