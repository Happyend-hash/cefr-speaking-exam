/**
 * Reading A2 (Jamshid, 2026-12-13): 36 original informational passages in the style of IELTS
 * Reading Passage 1 — Education, Technology, Environment, Health, Work, Crime and other useful topics —
 * so students learn about the world and gather ideas for their essays. 3 a week over 12 weeks.
 * Each passage: text, topic vocabulary (highlighted in the text: `marks`), an idea bank for essays,
 * `gloss` (an Uzbek meaning for every word, shown when the student taps it) and 10 questions:
 * True / False / Not Given (`answer` T | F | NG), multiple choice (`answer` = option index; the site
 * shuffles them) and sentence completion (typed; `answer` alternatives split by |).
 * 8/10 (80%) passes. The answers never leave the server.
 * Made by tools/reading/build.py from tools/reading/src/A2-*.txt — edit those, then build again.
 */
export const READING_A2 = [
 {
  "n": 1,
  "week": 1,
  "topic": "Health",
  "title": "Sugar: sweet but dangerous",
  "gapWords": 2,
  "text": [
   "Sugar makes food taste good, and our brains love it. When we eat something sweet, the brain releases a chemical that makes us feel happy for a short time. This is one reason why it is so hard to stop eating chocolate or biscuits once we have started.",
   "The problem is that most people today eat far too much sugar. The World Health Organization recommends that adults and children should get less than ten percent of their daily energy from added sugar. For an adult, that is about twelve teaspoons a day, and the WHO says that half of that amount is even better. But many people eat much more without knowing it.",
   "Where does all this sugar come from? Some of it is easy to see: sweets, cakes and ice cream. But a lot of sugar is hidden. One can of cola contains about seven to ten teaspoons. There is also sugar in ketchup, breakfast cereals, fruit yoghurts and even bread. Fruit juice from a shop can contain as much sugar as a fizzy drink.",
   "Too much sugar is bad for our health in several ways. It damages our teeth. It can lead to weight gain, and people who are very overweight have a higher risk of diabetes and heart disease. Some studies also show that a lot of sugar can affect our mood and energy: we feel tired after the short \"sugar high\".",
   "The good news is that small changes help. Drink water instead of sweet drinks. Read the labels on food packets. Eat whole fruit instead of juice, because the fibre in fruit makes the sugar enter the blood more slowly. After two or three weeks with less sugar, most people find that they want sweet things less."
  ],
  "words": [
   {
    "en": "release",
    "uz": "ajratib chiqarmoq"
   },
   {
    "en": "recommend",
    "uz": "tavsiya qilmoq"
   },
   {
    "en": "daily",
    "uz": "kundalik"
   },
   {
    "en": "added sugar",
    "uz": "qo‘shilgan shakar"
   },
   {
    "en": "teaspoon",
    "uz": "choy qoshiq"
   },
   {
    "en": "hidden",
    "uz": "yashirin"
   },
   {
    "en": "contain",
    "uz": "tarkibida bo‘lmoq"
   },
   {
    "en": "damage",
    "uz": "zarar yetkazmoq"
   },
   {
    "en": "weight gain",
    "uz": "vazn ortishi"
   },
   {
    "en": "overweight",
    "uz": "ortiqcha vaznli"
   },
   {
    "en": "risk",
    "uz": "xavf"
   },
   {
    "en": "diabetes",
    "uz": "qandli diabet"
   },
   {
    "en": "mood",
    "uz": "kayfiyat"
   },
   {
    "en": "label",
    "uz": "yorliq, etiketka"
   },
   {
    "en": "fibre",
    "uz": "kletchatka (tola)"
   }
  ],
  "marks": [
   {
    "f": "added sugar",
    "uz": "qo‘shilgan shakar",
    "en": "added sugar"
   },
   {
    "f": "weight gain",
    "uz": "vazn ortishi",
    "en": "weight gain"
   },
   {
    "f": "recommends",
    "uz": "tavsiya qilmoq",
    "en": "recommend"
   },
   {
    "f": "overweight",
    "uz": "ortiqcha vaznli",
    "en": "overweight"
   },
   {
    "f": "teaspoons",
    "uz": "choy qoshiq",
    "en": "teaspoon"
   },
   {
    "f": "releases",
    "uz": "ajratib chiqarmoq",
    "en": "release"
   },
   {
    "f": "contains",
    "uz": "tarkibida bo‘lmoq",
    "en": "contain"
   },
   {
    "f": "diabetes",
    "uz": "qandli diabet",
    "en": "diabetes"
   },
   {
    "f": "contain",
    "uz": "tarkibida bo‘lmoq",
    "en": "contain"
   },
   {
    "f": "damages",
    "uz": "zarar yetkazmoq",
    "en": "damage"
   },
   {
    "f": "hidden",
    "uz": "yashirin",
    "en": "hidden"
   },
   {
    "f": "labels",
    "uz": "yorliq, etiketka",
    "en": "label"
   },
   {
    "f": "daily",
    "uz": "kundalik",
    "en": "daily"
   },
   {
    "f": "fibre",
    "uz": "kletchatka (tola)",
    "en": "fibre"
   },
   {
    "f": "risk",
    "uz": "xavf",
    "en": "risk"
   },
   {
    "f": "mood",
    "uz": "kayfiyat",
    "en": "mood"
   }
  ],
  "ideas": [
   {
    "label": "Problem",
    "text": "Most people eat far too much sugar, much of it hidden (cola, ketchup, cereals, juice)."
   },
   {
    "label": "Effects",
    "text": "bad teeth, weight gain, a higher risk of diabetes and heart disease, tiredness after the \"sugar high\"."
   },
   {
    "label": "Solutions",
    "text": "water instead of sweet drinks, read labels, eat whole fruit; after two or three weeks people want less sugar."
   },
   {
    "label": "Essay idea",
    "text": "Governments should put a special tax on sugary drinks."
   }
  ],
  "gloss": {
   "sugar": "shakar",
   "makes": "qilmoq, yasamoq",
   "food": "ovqat",
   "taste": "tatib ko‘rmoq / ta’m",
   "good": "yaxshi",
   "and": "va",
   "our": "bizning",
   "brains": "miya",
   "love": "sevmoq, yoqtirmoq",
   "it": "u (narsa)",
   "when": "qachon; …ganda",
   "we": "biz",
   "eat": "yemoq",
   "something": "nimadir",
   "sweet": "shirin",
   "the": "(aniq artikl)",
   "brain": "miya",
   "releases": "ajratib chiqarmoq",
   "a": "bitta, bir (artikl)",
   "chemical": "kimyoviy modda",
   "that": "u; bu; …ki",
   "us": "bizni",
   "feel": "his qilmoq",
   "happy": "baxtli, xursand",
   "for": "uchun",
   "short": "qisqa",
   "time": "vaqt; marta",
   "this": "bu",
   "is": "bo‘lmoq (…dir)",
   "one": "bir",
   "reason": "sabab",
   "why": "nega",
   "so": "shuning uchun; shunday",
   "hard": "qiyin; qattiq",
   "to": "…ga",
   "stop": "to‘xtatmoq; to‘xtamoq",
   "eating": "yemoq",
   "chocolate": "shokolad",
   "or": "yoki",
   "biscuits": "pechenye",
   "once": "bir marta",
   "have": "ega bo‘lmoq",
   "started": "boshlamoq",
   "problem": "muammo",
   "most": "eng ko‘p; ko‘pchilik",
   "people": "odamlar",
   "today": "bugun",
   "far": "uzoq",
   "too": "ham; juda (ortiqcha)",
   "much": "ko‘p",
   "world": "dunyo",
   "health": "sog‘liq",
   "organization": "tashkilot",
   "recommends": "tavsiya qilmoq",
   "adults": "katta yoshli odam",
   "children": "bolalar",
   "should": "…ishi kerak",
   "get": "olmoq; bo‘lib qolmoq",
   "less": "kamroq",
   "than": "…dan (ko‘ra)",
   "ten": "o‘n",
   "percent": "foiz",
   "of": "…ning",
   "their": "ularning",
   "daily": "kundalik",
   "energy": "energiya",
   "from": "…dan",
   "added": "qo‘shmoq",
   "an": "bitta, bir (artikl)",
   "adult": "katta yoshli odam",
   "about": "haqida; taxminan",
   "twelve": "o‘n ikki",
   "teaspoons": "choy qoshiq",
   "day": "kun",
   "who": "kim",
   "says": "aytmoq",
   "half": "yarim",
   "amount": "miqdor",
   "even": "hatto",
   "better": "yaxshiroq",
   "but": "lekin",
   "many": "ko‘p",
   "more": "ko‘proq",
   "without": "…siz",
   "knowing": "bilmoq",
   "where": "qayerda",
   "does": "qilmoq",
   "all": "hamma, barcha",
   "come": "kelmoq",
   "some": "ba’zi; biroz",
   "easy": "oson",
   "see": "ko‘rmoq",
   "sweets": "shirin",
   "cakes": "tort, pirog",
   "ice": "muz",
   "cream": "qaymoq (ice cream — muzqaymoq)",
   "lot": "ko‘p (a lot of)",
   "hidden": "yashirin",
   "can": "…a olmoq",
   "cola": "kola",
   "contains": "tarkibida bo‘lmoq",
   "seven": "yetti",
   "there": "u yerda; (there is/are) bor",
   "also": "ham, shuningdek",
   "in": "…da, ichida",
   "ketchup": "ketchup",
   "breakfast": "nonushta",
   "cereals": "yorma",
   "fruit": "meva",
   "yoghurts": "yogurt",
   "bread": "non",
   "juice": "sharbat",
   "shop": "do‘kon",
   "contain": "tarkibida bo‘lmoq",
   "as": "…dek; sifatida",
   "fizzy": "gazli",
   "drink": "ichmoq",
   "bad": "yomon",
   "several": "bir nechta",
   "ways": "yo‘l; usul",
   "damages": "zarar yetkazmoq",
   "teeth": "tishlar",
   "lead": "olib kelmoq (lead to — …ga olib kelmoq)",
   "weight": "vazn",
   "gain": "qo‘lga kiritmoq",
   "are": "bo‘lmoq (…dir)",
   "very": "juda",
   "overweight": "ortiqcha vaznli",
   "higher": "baland",
   "risk": "xavf",
   "diabetes": "qandli diabet",
   "heart": "yurak",
   "disease": "kasallik (tibbiy)",
   "studies": "o‘qimoq; tadqiqot",
   "show": "ko‘rsatmoq",
   "affect": "ta’sir qilmoq",
   "mood": "kayfiyat",
   "tired": "charchagan",
   "after": "keyin",
   "high": "baland",
   "news": "yangilik",
   "small": "kichik",
   "changes": "o‘zgarmoq; o‘zgarish",
   "help": "yordam bermoq; yordam",
   "water": "suv",
   "instead": "o‘rniga",
   "drinks": "ichmoq",
   "read": "o‘qimoq",
   "labels": "yorliq, etiketka",
   "on": "…da, ustida",
   "packets": "paket, quti",
   "whole": "butun",
   "because": "chunki",
   "fibre": "kletchatka (tola)",
   "enter": "kirmoq",
   "blood": "qon",
   "slowly": "sekin",
   "two": "ikki",
   "three": "uch",
   "weeks": "hafta",
   "with": "bilan",
   "find": "topmoq",
   "they": "ular",
   "want": "xohlamoq",
   "things": "narsa"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Eating something sweet can make us feel happy for a short time.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "The WHO says adults should eat at least ten percent of their energy as sugar.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Most people know exactly how much sugar they eat.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Shop fruit juice is more expensive than fizzy drinks.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "How much sugar is there in one can of cola?",
    "options": [
     "one or two teaspoons",
     "seven to ten teaspoons",
     "twelve teaspoons"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why is whole fruit better than juice?",
    "options": [
     "It is cheaper.",
     "Its fibre makes sugar enter the blood more slowly.",
     "It has no sugar."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What happens after two or three weeks with less sugar?",
    "options": [
     "People feel tired.",
     "People gain weight.",
     "Most people want sweet things less."
    ],
    "answer": 2
   },
   {
    "type": "gap",
    "q": "A lot of the sugar we eat is ___ , for example in bread and ketchup.",
    "answer": "hidden"
   },
   {
    "type": "gap",
    "q": "Very overweight people have a higher risk of diabetes and ___ .",
    "answer": "heart disease"
   },
   {
    "type": "gap",
    "q": "Read the ___ on food packets.",
    "answer": "labels"
   }
  ],
  "length": 291
 },
 {
  "n": 2,
  "week": 1,
  "topic": "Education",
  "title": "Learning at home",
  "gapWords": 2,
  "text": [
   "Most children go to school, but in some countries, a growing number of families choose a different way: homeschooling. In homeschooling, children learn at home, usually with their parents as teachers. In the United States, for example, millions of children are homeschooled.",
   "Why do parents choose homeschooling? Some families live far from a good school. Others travel a lot because of their jobs. Some parents feel that their child is not happy at school, perhaps because of bullying, or because the lessons are too fast or too slow. At home, a child can learn at their own speed, and the lessons can follow the child's interests. A child who loves science can spend more time on experiments.",
   "Homeschooling also has disadvantages. The biggest one, many experts say, is social. At school, children spend every day with others of the same age. They learn to make friends, solve arguments and work in teams. Homeschooled children need to find these chances in other places, such as sports clubs, music groups or meetings with other homeschooling families.",
   "Homeschooling is also hard work for the parents. One parent often has to stay at home and cannot work full-time. Parents also need to know a lot about many subjects, or pay for extra teachers, especially for older children studying physics or foreign languages.",
   "The rules are different in every country. In some countries, homeschooling is completely legal and common. In others, such as Germany, children must normally go to school, and homeschooling is allowed only in special cases. In many countries, homeschooled children must take tests to show that they are learning enough."
  ],
  "words": [
   {
    "en": "homeschooling",
    "uz": "uyda ta’lim olish"
   },
   {
    "en": "growing",
    "uz": "o‘sib borayotgan"
   },
   {
    "en": "speed",
    "uz": "sur’at, tezlik"
   },
   {
    "en": "interest",
    "uz": "qiziqish"
   },
   {
    "en": "experiment",
    "uz": "tajriba"
   },
   {
    "en": "social",
    "uz": "ijtimoiy"
   },
   {
    "en": "argument",
    "uz": "tortishuv, janjal"
   },
   {
    "en": "chance",
    "uz": "imkoniyat"
   },
   {
    "en": "full-time",
    "uz": "to‘liq stavkada"
   },
   {
    "en": "subject",
    "uz": "fan (maktab fani)"
   },
   {
    "en": "foreign",
    "uz": "chet, xorijiy"
   },
   {
    "en": "legal",
    "uz": "qonuniy"
   },
   {
    "en": "allowed",
    "uz": "ruxsat berilgan"
   }
  ],
  "marks": [
   {
    "f": "homeschooling",
    "uz": "uyda ta’lim olish",
    "en": "homeschooling"
   },
   {
    "f": "experiments",
    "uz": "tajriba",
    "en": "experiment"
   },
   {
    "f": "interests",
    "uz": "qiziqish",
    "en": "interest"
   },
   {
    "f": "arguments",
    "uz": "tortishuv, janjal",
    "en": "argument"
   },
   {
    "f": "full-time",
    "uz": "to‘liq stavkada",
    "en": "full-time"
   },
   {
    "f": "subjects",
    "uz": "fan (maktab fani)",
    "en": "subject"
   },
   {
    "f": "growing",
    "uz": "o‘sib borayotgan",
    "en": "growing"
   },
   {
    "f": "chances",
    "uz": "imkoniyat",
    "en": "chance"
   },
   {
    "f": "foreign",
    "uz": "chet, xorijiy",
    "en": "foreign"
   },
   {
    "f": "allowed",
    "uz": "ruxsat berilgan",
    "en": "allowed"
   },
   {
    "f": "social",
    "uz": "ijtimoiy",
    "en": "social"
   },
   {
    "f": "speed",
    "uz": "sur’at, tezlik",
    "en": "speed"
   },
   {
    "f": "legal",
    "uz": "qonuniy",
    "en": "legal"
   }
  ],
  "ideas": [
   {
    "label": "Reasons for homeschooling",
    "text": "distance from a good school, travel, bullying, lessons too fast or too slow."
   },
   {
    "label": "Advantages",
    "text": "learning at one's own speed; lessons follow the child's interests."
   },
   {
    "label": "Disadvantages",
    "text": "fewer chances to make friends and work in teams; hard work for parents; a parent cannot work full-time."
   },
   {
    "label": "Essay idea",
    "text": "School is better than homeschooling because children learn social skills."
   }
  ],
  "gloss": {
   "most": "eng ko‘p; ko‘pchilik",
   "children": "bolalar",
   "go": "bormoq",
   "to": "…ga",
   "school": "maktab",
   "but": "lekin",
   "in": "…da, ichida",
   "some": "ba’zi; biroz",
   "countries": "mamlakat",
   "a": "bitta, bir (artikl)",
   "growing": "o‘sib borayotgan",
   "number": "raqam; son",
   "of": "…ning",
   "families": "oila",
   "choose": "tanlamoq",
   "different": "turli; farqli",
   "way": "yo‘l; usul",
   "homeschooling": "uyda ta’lim olish",
   "learn": "o‘rganmoq",
   "at": "…da",
   "home": "uy",
   "usually": "odatda",
   "with": "bilan",
   "their": "ularning",
   "parents": "ota-ona",
   "as": "…dek; sifatida",
   "teachers": "o‘qituvchi",
   "the": "(aniq artikl)",
   "united": "birlashgan",
   "states": "shtat; davlat",
   "for": "uchun",
   "example": "misol",
   "millions": "million",
   "are": "bo‘lmoq (…dir)",
   "homeschooled": "uyda o‘qitilgan",
   "why": "nega",
   "do": "qilmoq",
   "live": "yashamoq",
   "far": "uzoq",
   "from": "…dan",
   "good": "yaxshi",
   "others": "boshqa",
   "travel": "sayohat qilmoq",
   "lot": "ko‘p (a lot of)",
   "because": "chunki",
   "jobs": "ish",
   "feel": "his qilmoq",
   "that": "u; bu; …ki",
   "child": "bola",
   "is": "bo‘lmoq (…dir)",
   "not": "emas",
   "happy": "baxtli, xursand",
   "perhaps": "ehtimol",
   "bullying": "bezorilik, qo‘rqitish",
   "or": "yoki",
   "lessons": "dars",
   "too": "ham; juda (ortiqcha)",
   "fast": "tez",
   "slow": "sekin",
   "can": "…a olmoq",
   "own": "o‘z",
   "speed": "sur’at, tezlik",
   "and": "va",
   "follow": "ergashmoq; kuzatmoq",
   "child's": "bola",
   "interests": "qiziqish",
   "who": "kim",
   "loves": "sevmoq, yoqtirmoq",
   "science": "fan",
   "spend": "sarflamoq",
   "more": "ko‘proq",
   "time": "vaqt; marta",
   "on": "…da, ustida",
   "experiments": "tajriba",
   "also": "ham, shuningdek",
   "has": "ega bo‘lmoq",
   "disadvantages": "kamchilik",
   "biggest": "katta",
   "one": "bir",
   "many": "ko‘p",
   "experts": "mutaxassis",
   "say": "aytmoq",
   "social": "ijtimoiy",
   "every": "har bir",
   "day": "kun",
   "same": "bir xil",
   "age": "yosh",
   "they": "ular",
   "make": "qilmoq, yasamoq",
   "friends": "do‘st",
   "solve": "hal qilmoq",
   "arguments": "tortishuv, janjal",
   "work": "ishlamoq; ish",
   "teams": "jamoa, guruh",
   "need": "kerak bo‘lmoq",
   "find": "topmoq",
   "these": "bular",
   "chances": "imkoniyat",
   "other": "boshqa",
   "places": "joy",
   "such": "shunday",
   "sports": "sport",
   "clubs": "klub, jamiyat",
   "music": "musiqa",
   "groups": "guruh",
   "meetings": "yig‘ilish",
   "hard": "qiyin; qattiq",
   "parent": "ota-ona",
   "often": "tez-tez",
   "stay": "turmoq, qolmoq",
   "cannot": "…a olmaydi",
   "full": "to‘la",
   "know": "bilmoq",
   "about": "haqida; taxminan",
   "subjects": "fan (maktab fani)",
   "pay": "to‘lamoq",
   "extra": "qo‘shimcha",
   "especially": "ayniqsa",
   "older": "eski; qari",
   "studying": "o‘qimoq; tadqiqot",
   "physics": "fizika",
   "foreign": "chet, xorijiy",
   "languages": "til",
   "rules": "qoida",
   "country": "mamlakat",
   "completely": "butunlay",
   "legal": "qonuniy",
   "common": "keng tarqalgan; odatiy",
   "germany": "Germaniya",
   "must": "…ishi shart",
   "normally": "odatiy; normal",
   "allowed": "ruxsat berilgan",
   "only": "faqat",
   "special": "maxsus",
   "cases": "holatlar",
   "take": "olmoq",
   "tests": "test, sinov",
   "show": "ko‘rsatmoq",
   "learning": "o‘rganmoq",
   "enough": "yetarli"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Millions of children in the United States are homeschooled.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "All homeschooled children are taught by professional teachers.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Homeschooled children get better exam results than other children.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "In Germany, homeschooling is normally not allowed.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "According to the passage, what is one advantage of homeschooling?",
    "options": [
     "Children make more friends.",
     "Children can learn at their own speed.",
     "Parents can work full-time."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What do experts say is the biggest disadvantage?",
    "options": [
     "the cost",
     "the social side",
     "the long lessons"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What do homeschooled children have to do in many countries?",
    "options": [
     "go to school once a week",
     "take tests",
     "learn a foreign language"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "A child who loves science can spend more time on ___ .",
    "answer": "experiments"
   },
   {
    "type": "gap",
    "q": "Parents may need to pay for ___ for older children.",
    "answer": "extra teachers"
   },
   {
    "type": "gap",
    "q": "In some countries, homeschooling is completely legal and ___ .",
    "answer": "common"
   }
  ],
  "length": 269
 },
 {
  "n": 3,
  "week": 1,
  "topic": "Environment",
  "title": "The real cost of cheap clothes",
  "gapWords": 2,
  "text": [
   "Clothes have never been so cheap. Today, you can buy a T-shirt for the price of a sandwich, and many shops have new designs every few weeks. This is called \"fast fashion\". But cheap clothes have a high cost for the environment.",
   "First, making clothes uses huge amounts of water. Growing the cotton for just one T-shirt can need about 2,700 litres of water. That is enough drinking water for one person for more than two years. In dry regions, cotton farms take water that rivers, lakes and people need.",
   "Second, factories use chemicals to colour the material. In some countries, these chemicals go into rivers, and the water becomes dangerous for fish and for the people who live nearby.",
   "Third, many clothes today are made of polyester, which is a kind of plastic. When we wash them, tiny pieces of plastic, called microfibres, go into the water and finally into the sea.",
   "The biggest problem may be waste. Because clothes are cheap, people buy more and wear them less. Many clothes are worn only a few times before they are thrown away. Only a very small part of old clothes is recycled into new clothes. Most of it ends up in landfills or is burned.",
   "So what can we do? Buy fewer clothes, but better ones that last longer. Look after your clothes: wash them at lower temperatures and repair them. Buy second-hand clothes, or swap clothes with friends. And when you do not need something any more, give it to someone who does. The most sustainable T-shirt is the one that is already in your wardrobe."
  ],
  "words": [
   {
    "en": "fast fashion",
    "uz": "tez moda (arzon, tez almashadigan kiyimlar)"
   },
   {
    "en": "environment",
    "uz": "atrof-muhit"
   },
   {
    "en": "huge",
    "uz": "ulkan"
   },
   {
    "en": "region",
    "uz": "mintaqa"
   },
   {
    "en": "colour",
    "uz": "bo‘yamoq"
   },
   {
    "en": "nearby",
    "uz": "yaqinida"
   },
   {
    "en": "polyester",
    "uz": "poliester"
   },
   {
    "en": "microfibre",
    "uz": "mikrotola"
   },
   {
    "en": "waste",
    "uz": "chiqindi; isrof"
   },
   {
    "en": "thrown away",
    "uz": "tashlab yuborilgan"
   },
   {
    "en": "burn",
    "uz": "yoqmoq"
   },
   {
    "en": "last",
    "uz": "uzoq xizmat qilmoq"
   },
   {
    "en": "temperature",
    "uz": "harorat"
   },
   {
    "en": "second-hand",
    "uz": "ishlatilgan, ikkinchi qo‘l"
   },
   {
    "en": "swap",
    "uz": "almashtirmoq"
   },
   {
    "en": "sustainable",
    "uz": "barqaror, tabiatga zarar yetkazmaydigan"
   },
   {
    "en": "wardrobe",
    "uz": "shkaf (kiyim)"
   }
  ],
  "marks": [
   {
    "f": "fast fashion",
    "uz": "tez moda (arzon, tez almashadigan kiyimlar)",
    "en": "fast fashion"
   },
   {
    "f": "temperatures",
    "uz": "harorat",
    "en": "temperature"
   },
   {
    "f": "environment",
    "uz": "atrof-muhit",
    "en": "environment"
   },
   {
    "f": "microfibres",
    "uz": "mikrotola",
    "en": "microfibre"
   },
   {
    "f": "thrown away",
    "uz": "tashlab yuborilgan",
    "en": "thrown away"
   },
   {
    "f": "second-hand",
    "uz": "ishlatilgan, ikkinchi qo‘l",
    "en": "second-hand"
   },
   {
    "f": "sustainable",
    "uz": "barqaror, tabiatga zarar yetkazmaydigan",
    "en": "sustainable"
   },
   {
    "f": "polyester",
    "uz": "poliester",
    "en": "polyester"
   },
   {
    "f": "wardrobe",
    "uz": "shkaf (kiyim)",
    "en": "wardrobe"
   },
   {
    "f": "regions",
    "uz": "mintaqa",
    "en": "region"
   },
   {
    "f": "colour",
    "uz": "bo‘yamoq",
    "en": "colour"
   },
   {
    "f": "nearby",
    "uz": "yaqinida",
    "en": "nearby"
   },
   {
    "f": "burned",
    "uz": "yoqmoq",
    "en": "burn"
   },
   {
    "f": "waste",
    "uz": "chiqindi; isrof",
    "en": "waste"
   },
   {
    "f": "huge",
    "uz": "ulkan",
    "en": "huge"
   },
   {
    "f": "last",
    "uz": "uzoq xizmat qilmoq",
    "en": "last"
   },
   {
    "f": "swap",
    "uz": "almashtirmoq",
    "en": "swap"
   }
  ],
  "ideas": [
   {
    "label": "Problems of fast fashion",
    "text": "huge amounts of water (about 2,700 litres for one T-shirt), chemicals in rivers, plastic microfibres, waste in landfills."
   },
   {
    "label": "Cause",
    "text": "cheap clothes, so people buy more and wear them less."
   },
   {
    "label": "Solutions",
    "text": "buy fewer but better clothes; repair; second-hand; swap; give away."
   },
   {
    "label": "Essay idea",
    "text": "Fashion companies, not only customers, are responsible for the waste they create."
   }
  ],
  "gloss": {
   "clothes": "kiyim-kechak",
   "have": "ega bo‘lmoq",
   "never": "hech qachon",
   "been": "bo‘lgan",
   "so": "shuning uchun; shunday",
   "cheap": "arzon",
   "today": "bugun",
   "you": "sen, siz",
   "can": "…a olmoq",
   "buy": "sotib olmoq",
   "a": "bitta, bir (artikl)",
   "t": "(T-shirt — futbolka)",
   "shirt": "ko‘ylak",
   "for": "uchun",
   "the": "(aniq artikl)",
   "price": "narx",
   "of": "…ning",
   "sandwich": "sendvich",
   "and": "va",
   "many": "ko‘p",
   "shops": "do‘kon",
   "new": "yangi",
   "designs": "loyihalashtirmoq / dizayn",
   "every": "har bir",
   "few": "oz",
   "weeks": "hafta",
   "this": "bu",
   "is": "bo‘lmoq (…dir)",
   "called": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "fast": "tez",
   "fashion": "moda",
   "but": "lekin",
   "high": "baland",
   "cost": "turmoq (narxda) / narx",
   "environment": "atrof-muhit",
   "first": "birinchi; avval",
   "making": "qilmoq, yasamoq",
   "uses": "ishlatmoq",
   "huge": "ulkan",
   "amounts": "miqdor",
   "water": "suv",
   "growing": "o‘smoq",
   "cotton": "paxta, ip mato",
   "just": "shunchaki; hozirgina",
   "one": "bir",
   "need": "kerak bo‘lmoq",
   "about": "haqida; taxminan",
   "litres": "litr",
   "that": "u; bu; …ki",
   "enough": "yetarli",
   "drinking": "ichmoq",
   "person": "odam, shaxs",
   "more": "ko‘proq",
   "than": "…dan (ko‘ra)",
   "two": "ikki",
   "years": "yil",
   "in": "…da, ichida",
   "dry": "quruq",
   "regions": "mintaqa",
   "farms": "ferma",
   "take": "olmoq",
   "rivers": "daryo",
   "lakes": "ko‘l",
   "people": "odamlar",
   "second": "ikkinchi; soniya",
   "factories": "zavod, fabrika",
   "use": "ishlatmoq",
   "chemicals": "kimyoviy modda",
   "to": "…ga",
   "colour": "bo‘yamoq",
   "material": "material, mato",
   "some": "ba’zi; biroz",
   "countries": "mamlakat",
   "these": "bular",
   "go": "bormoq",
   "into": "ichiga",
   "becomes": "bo‘lib qolmoq",
   "dangerous": "xavfli",
   "fish": "baliq",
   "who": "kim",
   "live": "yashamoq",
   "nearby": "yaqinida",
   "third": "uchinchi",
   "are": "bo‘lmoq (…dir)",
   "made": "qildi, yasadi",
   "polyester": "poliester",
   "which": "qaysi",
   "kind": "tur (a kind of — …ning bir turi); mehribon",
   "plastic": "plastmassa",
   "when": "qachon; …ganda",
   "we": "biz",
   "wash": "yuvmoq",
   "them": "ularni",
   "tiny": "juda kichik",
   "pieces": "bo‘lak",
   "microfibres": "mikrotola",
   "finally": "nihoyat; oxir-oqibat",
   "sea": "dengiz",
   "biggest": "katta",
   "problem": "muammo",
   "may": "…ishi mumkin",
   "be": "bo‘lmoq (…dir)",
   "waste": "chiqindi; isrof",
   "because": "chunki",
   "wear": "kiymoq",
   "less": "kamroq",
   "worn": "kiyilgan",
   "only": "faqat",
   "times": "Tim (ism)",
   "before": "oldin",
   "they": "ular",
   "thrown": "tashlangan",
   "away": "uzoqqa",
   "very": "juda",
   "small": "kichik",
   "part": "qism",
   "old": "eski; qari",
   "recycled": "qayta ishlamoq",
   "most": "eng ko‘p; ko‘pchilik",
   "it": "u (narsa)",
   "ends": "oxir",
   "up": "yuqoriga",
   "landfills": "chiqindixona",
   "or": "yoki",
   "burned": "yoqmoq",
   "what": "nima",
   "do": "qilmoq",
   "fewer": "oz",
   "better": "yaxshiroq",
   "ones": "bir",
   "last": "uzoq xizmat qilmoq",
   "longer": "uzun; uzoq",
   "look": "qaramoq",
   "after": "keyin",
   "your": "sening, sizning",
   "at": "…da",
   "lower": "pasaytirmoq; pastki",
   "temperatures": "harorat",
   "repair": "ta’mirlamoq",
   "hand": "qo‘l",
   "swap": "almashtirmoq",
   "with": "bilan",
   "friends": "do‘st",
   "not": "emas",
   "something": "nimadir",
   "any": "har qanday; biror",
   "give": "bermoq",
   "someone": "kimdir",
   "does": "qilmoq",
   "sustainable": "barqaror, tabiatga zarar yetkazmaydigan",
   "already": "allaqachon",
   "wardrobe": "shkaf (kiyim)"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Some shops have new designs every few weeks.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Growing cotton for one T-shirt needs about 270 litres of water.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Polyester is a kind of plastic.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Most old clothes are recycled into new clothes.",
    "answer": "F"
   },
   {
    "type": "mc",
    "q": "Why is cotton farming a problem in dry regions?",
    "options": [
     "It needs many workers.",
     "It takes water that rivers, lakes and people need.",
     "It uses polyester."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What are microfibres?",
    "options": [
     "small pieces of cotton",
     "tiny pieces of plastic from clothes",
     "a kind of chemical colour"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "According to the writer, what is the most sustainable T-shirt?",
    "options": [
     "a cheap one",
     "a second-hand one",
     "the one you already have"
    ],
    "answer": 2
   },
   {
    "type": "gap",
    "q": "Making clothes uses huge amounts of ___ .",
    "answer": "water"
   },
   {
    "type": "gap",
    "q": "Most old clothes end up in ___ or are burned.",
    "answer": "landfills"
   },
   {
    "type": "gap",
    "q": "Wash clothes at lower ___ and repair them.",
    "answer": "temperatures"
   }
  ],
  "length": 271
 },
 {
  "n": 4,
  "week": 2,
  "topic": "Technology",
  "title": "How does GPS know where you are?",
  "gapWords": 2,
  "text": [
   "When you open a map on your phone, a small blue dot shows exactly where you are. How does your phone know? The answer is GPS, the Global Positioning System.",
   "GPS uses satellites that move around the Earth about twenty thousand kilometres above us. There are around thirty of them, and they are arranged so that, from almost any place on Earth, at least four are always in the sky above you. Each satellite has a very exact clock and sends signals all the time. The signal says what time it is and where the satellite is.",
   "Your phone receives these signals. Because the signals travel at the speed of light, they take a tiny amount of time to arrive. The phone measures this time and calculates how far away each satellite is. When it knows the distance to four satellites, it can calculate its own position. This usually takes a few seconds, and the result is normally correct to within a few metres.",
   "GPS was built by the United States military, and the first satellite went into space in 1978. Today, anyone can use it for free. Other countries and regions have similar systems: Russia has GLONASS, Europe has Galileo and China has BeiDou. Most modern phones use several of these systems together.",
   "GPS is used for much more than maps. Taxi apps use it to find the nearest car. Farmers use it to drive tractors in straight lines. Scientists use it to measure how mountains move. It even helps banks, because their computers use the very exact time from the satellites.",
   "But GPS has limits. It works badly inside buildings, in tunnels and between very tall buildings, because the signals cannot get through walls easily."
  ],
  "words": [
   {
    "en": "satellite",
    "uz": "sun’iy yo‘ldosh"
   },
   {
    "en": "global",
    "uz": "global, jahon"
   },
   {
    "en": "arrange",
    "uz": "joylashtirmoq"
   },
   {
    "en": "exact",
    "uz": "aniq"
   },
   {
    "en": "signal",
    "uz": "signal"
   },
   {
    "en": "receive",
    "uz": "qabul qilmoq"
   },
   {
    "en": "speed of light",
    "uz": "yorug‘lik tezligi"
   },
   {
    "en": "measure",
    "uz": "o‘lchamoq"
   },
   {
    "en": "calculate",
    "uz": "hisoblamoq"
   },
   {
    "en": "position",
    "uz": "joylashuv"
   },
   {
    "en": "military",
    "uz": "harbiy"
   },
   {
    "en": "similar",
    "uz": "o‘xshash"
   },
   {
    "en": "nearest",
    "uz": "eng yaqin"
   },
   {
    "en": "straight",
    "uz": "to‘g‘ri, tekis"
   },
   {
    "en": "tunnel",
    "uz": "tunnel"
   }
  ],
  "marks": [
   {
    "f": "speed of light",
    "uz": "yorug‘lik tezligi",
    "en": "speed of light"
   },
   {
    "f": "positioning",
    "uz": "joylashuv",
    "en": "position"
   },
   {
    "f": "satellites",
    "uz": "sun’iy yo‘ldosh",
    "en": "satellite"
   },
   {
    "f": "calculates",
    "uz": "hisoblamoq",
    "en": "calculate"
   },
   {
    "f": "satellite",
    "uz": "sun’iy yo‘ldosh",
    "en": "satellite"
   },
   {
    "f": "calculate",
    "uz": "hisoblamoq",
    "en": "calculate"
   },
   {
    "f": "arranged",
    "uz": "joylashtirmoq",
    "en": "arrange"
   },
   {
    "f": "receives",
    "uz": "qabul qilmoq",
    "en": "receive"
   },
   {
    "f": "measures",
    "uz": "o‘lchamoq",
    "en": "measure"
   },
   {
    "f": "position",
    "uz": "joylashuv",
    "en": "position"
   },
   {
    "f": "military",
    "uz": "harbiy",
    "en": "military"
   },
   {
    "f": "straight",
    "uz": "to‘g‘ri, tekis",
    "en": "straight"
   },
   {
    "f": "signals",
    "uz": "signal",
    "en": "signal"
   },
   {
    "f": "measure",
    "uz": "o‘lchamoq",
    "en": "measure"
   },
   {
    "f": "similar",
    "uz": "o‘xshash",
    "en": "similar"
   },
   {
    "f": "nearest",
    "uz": "eng yaqin",
    "en": "nearest"
   },
   {
    "f": "tunnels",
    "uz": "tunnel",
    "en": "tunnel"
   },
   {
    "f": "global",
    "uz": "global, jahon",
    "en": "global"
   },
   {
    "f": "signal",
    "uz": "signal",
    "en": "signal"
   },
   {
    "f": "exact",
    "uz": "aniq",
    "en": "exact"
   }
  ],
  "ideas": [
   {
    "label": "How it works",
    "text": "about thirty satellites with exact clocks send signals; the phone measures the time and calculates distances to four satellites."
   },
   {
    "label": "Uses",
    "text": "maps, taxi apps, farming, science, banks."
   },
   {
    "label": "Limits",
    "text": "works badly inside buildings, in tunnels and between tall buildings."
   },
   {
    "label": "Essay idea",
    "text": "Modern life depends on technology that most people do not understand."
   }
  ],
  "gloss": {
   "when": "qachon; …ganda",
   "you": "sen, siz",
   "open": "ochmoq; ochiq",
   "a": "bitta, bir (artikl)",
   "map": "xarita",
   "on": "…da, ustida",
   "your": "sening, sizning",
   "phone": "telefon",
   "small": "kichik",
   "blue": "ko‘k",
   "dot": "nuqta",
   "shows": "ko‘rsatmoq",
   "exactly": "aniq",
   "where": "qayerda",
   "are": "bo‘lmoq (…dir)",
   "how": "qanday; qancha",
   "does": "qilmoq",
   "know": "bilmoq",
   "the": "(aniq artikl)",
   "answer": "javob bermoq; javob",
   "is": "bo‘lmoq (…dir)",
   "gps": "GPS (sun’iy yo‘ldosh navigatsiyasi)",
   "global": "global, jahon",
   "positioning": "joylashuv",
   "system": "tizim",
   "uses": "ishlatmoq",
   "satellites": "sun’iy yo‘ldosh",
   "that": "u; bu; …ki",
   "move": "harakatlanmoq; ko‘chmoq",
   "around": "atrofida",
   "earth": "yer (sayyora)",
   "about": "haqida; taxminan",
   "twenty": "yigirma",
   "thousand": "ming",
   "kilometres": "kilometr",
   "above": "ustida; yuqorida",
   "us": "bizni",
   "there": "u yerda; (there is/are) bor",
   "thirty": "o‘ttiz",
   "of": "…ning",
   "them": "ularni",
   "and": "va",
   "they": "ular",
   "arranged": "joylashtirmoq",
   "so": "shuning uchun; shunday",
   "from": "…dan",
   "almost": "deyarli",
   "any": "har qanday; biror",
   "place": "joy",
   "at": "…da",
   "least": "eng kami",
   "four": "to‘rt",
   "always": "doim",
   "in": "…da, ichida",
   "sky": "osmon",
   "each": "har bir",
   "satellite": "sun’iy yo‘ldosh",
   "has": "ega bo‘lmoq",
   "very": "juda",
   "exact": "aniq",
   "clock": "soat (devor soati)",
   "sends": "yubormoq",
   "signals": "signal",
   "all": "hamma, barcha",
   "time": "vaqt; marta",
   "signal": "signal",
   "says": "aytmoq",
   "what": "nima",
   "it": "u (narsa)",
   "receives": "qabul qilmoq",
   "these": "bular",
   "because": "chunki",
   "travel": "sayohat qilmoq",
   "speed": "tezlik",
   "light": "yorug‘; yengil",
   "take": "olmoq",
   "tiny": "juda kichik",
   "amount": "miqdor",
   "to": "…ga",
   "arrive": "yetib kelmoq",
   "measures": "o‘lchamoq",
   "this": "bu",
   "calculates": "hisoblamoq",
   "far": "uzoq",
   "away": "uzoqqa",
   "knows": "bilmoq",
   "distance": "masofa",
   "can": "…a olmoq",
   "calculate": "hisoblamoq",
   "its": "uning",
   "own": "o‘z",
   "position": "joylashuv",
   "usually": "odatda",
   "takes": "olmoq",
   "few": "oz",
   "seconds": "ikkinchi; soniya",
   "result": "natijalanmoq / natija",
   "normally": "odatiy; normal",
   "correct": "to‘g‘ri",
   "within": "ichida; davomida",
   "metres": "metr",
   "was": "edi",
   "built": "qurdi",
   "by": "tomonidan; yonida",
   "united": "birlashgan",
   "states": "shtat; davlat",
   "military": "harbiy",
   "first": "birinchi; avval",
   "went": "bordi",
   "into": "ichiga",
   "space": "bo‘sh joy; makon",
   "today": "bugun",
   "anyone": "har kim",
   "use": "ishlatmoq",
   "for": "uchun",
   "free": "bepul; bo‘sh",
   "other": "boshqa",
   "countries": "mamlakat",
   "regions": "hudud, mintaqa",
   "have": "ega bo‘lmoq",
   "similar": "o‘xshash",
   "systems": "tizim",
   "russia": "Rossiya",
   "glonass": "GLONASS (Rossiya navigatsiya tizimi)",
   "europe": "Yevropa",
   "galileo": "Galileo (Yevropa navigatsiya tizimi)",
   "china": "Xitoy",
   "beidou": "BeiDou (Xitoy navigatsiya tizimi)",
   "most": "eng ko‘p; ko‘pchilik",
   "modern": "zamonaviy",
   "phones": "telefon",
   "several": "bir nechta",
   "together": "birga",
   "used": "ishlatmoq",
   "much": "ko‘p",
   "more": "ko‘proq",
   "than": "…dan (ko‘ra)",
   "maps": "xarita",
   "taxi": "taksi",
   "apps": "ilova, dastur",
   "find": "topmoq",
   "nearest": "eng yaqin",
   "car": "mashina",
   "farmers": "dehqon",
   "drive": "(mashina) haydamoq",
   "tractors": "traktor",
   "straight": "to‘g‘ri, tekis",
   "lines": "chiziq, chegara",
   "scientists": "olim",
   "measure": "o‘lchamoq",
   "mountains": "tog‘",
   "even": "hatto",
   "helps": "yordam bermoq; yordam",
   "banks": "bank",
   "their": "ularning",
   "computers": "kompyuter",
   "but": "lekin",
   "limits": "cheklamoq / chegara",
   "works": "ishlamoq; ish",
   "badly": "yomon tarzda",
   "inside": "ichki qism; ichida",
   "buildings": "bino",
   "tunnels": "tunnel",
   "between": "orasida",
   "tall": "baland bo‘yli",
   "cannot": "…a olmaydi",
   "get": "olmoq; bo‘lib qolmoq",
   "through": "orqali",
   "walls": "devor",
   "easily": "oson"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "GPS satellites are about twenty thousand kilometres above the Earth.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "A phone needs signals from only one satellite to find its position.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "GLONASS is more exact than GPS.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "People have to pay to use GPS today.",
    "answer": "F"
   },
   {
    "type": "mc",
    "q": "What does each GPS signal say?",
    "options": [
     "the weather and the time",
     "the time and where the satellite is",
     "the distance to the phone"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Who built GPS?",
    "options": [
     "a group of scientists from Europe",
     "the United States military",
     "a taxi company"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why does GPS work badly in tunnels?",
    "options": [
     "The phone is too slow.",
     "The signals cannot get through walls easily.",
     "There are no satellites there."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Each satellite has a very ___ clock.",
    "answer": "exact"
   },
   {
    "type": "gap",
    "q": "The first GPS satellite went into space in ___ .",
    "answer": "1978"
   },
   {
    "type": "gap",
    "q": "Farmers use GPS to drive tractors in ___ lines.",
    "answer": "straight"
   }
  ],
  "length": 286
 },
 {
  "n": 5,
  "week": 2,
  "topic": "Work",
  "title": "A four-day working week",
  "gapWords": 2,
  "text": [
   "For about a hundred years, a normal working week in many countries has been five days long. Now some companies are trying something new: the four-day week. Workers work four days instead of five, but they get the same salary.",
   "The most famous experiment took place in the United Kingdom in 2022. About sixty companies, with nearly three thousand workers, tried the four-day week for six months. At the end, most of the companies decided to continue. Workers said they felt less stressed and tired, and they slept better. Many companies said that their workers did as much work as before, or even more, and fewer people left their jobs.",
   "How is this possible? Supporters say that people work better when they are not tired. With only four days, they waste less time in long meetings and concentrate more on important tasks. A three-day weekend also gives people time for family, hobbies and sport, so they come back to work with more energy.",
   "However, the four-day week does not suit every job. In hospitals, schools, shops and factories, someone must be there every day. These places would need more workers, and that costs money. Some workers in the experiment also said that their four days were very busy and stressful, because they had to do five days of work in less time.",
   "Critics also say that the results came from companies that chose to take part. These companies were probably already interested in new ideas, so we cannot be sure that the four-day week would work everywhere.",
   "Still, interest is growing. Several countries and big companies are now running their own experiments."
  ],
  "words": [
   {
    "en": "working week",
    "uz": "ish haftasi"
   },
   {
    "en": "salary",
    "uz": "maosh"
   },
   {
    "en": "experiment",
    "uz": "tajriba, sinov"
   },
   {
    "en": "take place (took place)",
    "uz": "bo‘lib o‘tmoq"
   },
   {
    "en": "continue",
    "uz": "davom ettirmoq"
   },
   {
    "en": "supporter",
    "uz": "tarafdor"
   },
   {
    "en": "meeting",
    "uz": "yig‘ilish"
   },
   {
    "en": "task",
    "uz": "vazifa"
   },
   {
    "en": "weekend",
    "uz": "dam olish kunlari"
   },
   {
    "en": "hobby",
    "uz": "sevimli mashg‘ulot"
   },
   {
    "en": "suit",
    "uz": "mos kelmoq"
   },
   {
    "en": "stressful",
    "uz": "asabiy, og‘ir"
   },
   {
    "en": "critic",
    "uz": "tanqidchi"
   },
   {
    "en": "take part",
    "uz": "qatnashmoq"
   },
   {
    "en": "interest",
    "uz": "qiziqish"
   }
  ],
  "marks": [
   {
    "f": "working week",
    "uz": "ish haftasi",
    "en": "working week"
   },
   {
    "f": "experiments",
    "uz": "tajriba, sinov",
    "en": "experiment"
   },
   {
    "f": "experiment",
    "uz": "tajriba, sinov",
    "en": "experiment"
   },
   {
    "f": "took place",
    "uz": "bo‘lib o‘tmoq",
    "en": "take place (took place)"
   },
   {
    "f": "supporters",
    "uz": "tarafdor",
    "en": "supporter"
   },
   {
    "f": "interested",
    "uz": "qiziqish",
    "en": "interest"
   },
   {
    "f": "stressful",
    "uz": "asabiy, og‘ir",
    "en": "stressful"
   },
   {
    "f": "take part",
    "uz": "qatnashmoq",
    "en": "take part"
   },
   {
    "f": "continue",
    "uz": "davom ettirmoq",
    "en": "continue"
   },
   {
    "f": "meetings",
    "uz": "yig‘ilish",
    "en": "meeting"
   },
   {
    "f": "interest",
    "uz": "qiziqish",
    "en": "interest"
   },
   {
    "f": "weekend",
    "uz": "dam olish kunlari",
    "en": "weekend"
   },
   {
    "f": "hobbies",
    "uz": "sevimli mashg‘ulot",
    "en": "hobby"
   },
   {
    "f": "critics",
    "uz": "tanqidchi",
    "en": "critic"
   },
   {
    "f": "salary",
    "uz": "maosh",
    "en": "salary"
   },
   {
    "f": "tasks",
    "uz": "vazifa",
    "en": "task"
   },
   {
    "f": "suit",
    "uz": "mos kelmoq",
    "en": "suit"
   }
  ],
  "ideas": [
   {
    "label": "For",
    "text": "less stress and tiredness, better sleep, the same or more work, fewer people leave; more time for family and hobbies."
   },
   {
    "label": "Against",
    "text": "not possible in hospitals, schools, shops and factories without more workers; four busy, stressful days."
   },
   {
    "label": "Doubt",
    "text": "the companies chose to take part, so the results may not work everywhere."
   },
   {
    "label": "Essay question",
    "text": "Should a four-day working week become normal?"
   }
  ],
  "gloss": {
   "for": "uchun",
   "about": "haqida; taxminan",
   "a": "bitta, bir (artikl)",
   "hundred": "yuz",
   "years": "yil",
   "normal": "odatiy; normal",
   "working": "ishlamoq; ish",
   "week": "hafta",
   "in": "…da, ichida",
   "many": "ko‘p",
   "countries": "mamlakat",
   "has": "ega bo‘lmoq",
   "been": "bo‘lgan",
   "five": "besh",
   "days": "kun",
   "long": "uzun; uzoq",
   "now": "hozir",
   "some": "ba’zi; biroz",
   "companies": "kompaniya",
   "are": "bo‘lmoq (…dir)",
   "trying": "harakat qilmoq",
   "something": "nimadir",
   "new": "yangi",
   "the": "(aniq artikl)",
   "four": "to‘rt",
   "day": "kun",
   "workers": "ishchi",
   "work": "ishlamoq; ish",
   "instead": "o‘rniga",
   "of": "…ning",
   "but": "lekin",
   "they": "ular",
   "get": "olmoq; bo‘lib qolmoq",
   "same": "bir xil",
   "salary": "maosh",
   "most": "eng ko‘p; ko‘pchilik",
   "famous": "taniqli, mashhur",
   "experiment": "tajriba, sinov",
   "took": "oldi",
   "place": "joy",
   "united": "birlashgan",
   "kingdom": "qirollik",
   "sixty": "oltmish",
   "with": "bilan",
   "nearly": "deyarli",
   "three": "uch",
   "thousand": "ming",
   "tried": "harakat qilmoq",
   "six": "olti",
   "months": "oy",
   "at": "…da",
   "end": "oxir",
   "decided": "qaror qilmoq",
   "to": "…ga",
   "continue": "davom ettirmoq",
   "said": "aytdi",
   "felt": "his qildi",
   "less": "kamroq",
   "stressed": "stress, zo‘riqish",
   "and": "va",
   "tired": "charchagan",
   "slept": "uxladi",
   "better": "yaxshiroq",
   "that": "u; bu; …ki",
   "their": "ularning",
   "did": "qildi",
   "as": "…dek; sifatida",
   "much": "ko‘p",
   "before": "oldin",
   "or": "yoki",
   "even": "hatto",
   "more": "ko‘proq",
   "fewer": "oz",
   "people": "odamlar",
   "left": "qoldirdi; chap",
   "jobs": "ish",
   "how": "qanday; qancha",
   "is": "bo‘lmoq (…dir)",
   "this": "bu",
   "possible": "mumkin",
   "supporters": "tarafdor",
   "say": "aytmoq",
   "when": "qachon; …ganda",
   "not": "emas",
   "only": "faqat",
   "waste": "isrof qilmoq / chiqindi",
   "time": "vaqt; marta",
   "meetings": "yig‘ilish",
   "concentrate": "diqqatni jamlamoq",
   "on": "…da, ustida",
   "important": "muhim",
   "tasks": "vazifa",
   "weekend": "dam olish kunlari",
   "also": "ham, shuningdek",
   "gives": "bermoq",
   "family": "oila",
   "hobbies": "sevimli mashg‘ulot",
   "sport": "sport",
   "so": "shuning uchun; shunday",
   "come": "kelmoq",
   "back": "orqaga; qaytib",
   "energy": "energiya",
   "however": "biroq",
   "does": "qilmoq",
   "suit": "mos kelmoq",
   "every": "har bir",
   "job": "ish",
   "hospitals": "kasalxona",
   "schools": "maktab",
   "shops": "do‘kon",
   "factories": "zavod, fabrika",
   "someone": "kimdir",
   "must": "…ishi shart",
   "be": "bo‘lmoq (…dir)",
   "there": "u yerda; (there is/are) bor",
   "these": "bular",
   "places": "joy",
   "would": "…ardi",
   "need": "kerak bo‘lmoq",
   "costs": "turmoq (narxda) / narx",
   "money": "pul",
   "were": "edi",
   "very": "juda",
   "busy": "band",
   "stressful": "asabiy, og‘ir",
   "because": "chunki",
   "had": "ega edi",
   "do": "qilmoq",
   "critics": "tanqidchi",
   "results": "natijalar",
   "came": "keldi",
   "from": "…dan",
   "chose": "tanladi",
   "take": "olmoq",
   "part": "qism",
   "probably": "ehtimol",
   "already": "allaqachon",
   "interested": "qiziqish",
   "ideas": "g‘oya, fikr",
   "we": "biz",
   "cannot": "…a olmaydi",
   "sure": "ishonchli, amin",
   "everywhere": "hamma joyda",
   "still": "hali ham",
   "interest": "qiziqish",
   "growing": "o‘smoq",
   "several": "bir nechta",
   "big": "katta",
   "running": "yugurmoq",
   "own": "o‘z",
   "experiments": "tajriba, sinov"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "In the four-day week, workers get less money.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "The UK experiment lasted six months.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "All the companies in the experiment were small.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Most companies in the UK experiment decided to continue.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "Why do supporters say the four-day week works?",
    "options": [
     "Workers earn more money.",
     "People work better when they are not tired.",
     "Meetings are longer."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Which problem do some workers mention?",
    "options": [
     "They feel lonely.",
     "Their four days are very busy.",
     "They lose their weekend."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What do critics say about the results?",
    "options": [
     "They are false.",
     "The companies chose to take part, so the results may not work everywhere.",
     "The experiment was too long."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "About sixty companies, with nearly three ___ workers, took part.",
    "answer": "thousand"
   },
   {
    "type": "gap",
    "q": "With only four days, people waste less time in long ___ .",
    "answer": "meetings"
   },
   {
    "type": "gap",
    "q": "Schools and shops would need more workers, and that costs ___ .",
    "answer": "money"
   }
  ],
  "length": 276
 },
 {
  "n": 6,
  "week": 2,
  "topic": "Crime",
  "title": "Online shopping scams",
  "gapWords": 2,
  "text": [
   "Online shopping is quick and easy, and you can buy almost anything from your sofa. Unfortunately, criminals love online shopping too. Every year, millions of people lose money to online shopping scams.",
   "One common scam is the fake shop. Criminals build a website that looks like a real shop, with nice photos and low prices. You choose a product, pay and wait, but the product never arrives. After a few weeks, the website disappears. Another common trick is the fake seller on a marketplace or social media. The seller asks you to pay by bank transfer \"because it is faster\", and then stops answering.",
   "How can you recognise a scam? The first warning sign is a price that is too good to be true. A new phone that normally costs one thousand dollars will not cost two hundred. Second, look carefully at the website address. Criminals often use names that are similar to famous brands, with one letter changed. Third, search for reviews of the shop on other websites. If you cannot find any, or the reviews are all very bad, be careful. Fourth, be careful if the seller wants you to pay quickly, by bank transfer or with a gift card.",
   "There are also good habits. Use a bank card or a safe payment system, because banks can sometimes return your money. Never send photos of your card or your passport. Never give a code from an SMS to another person, even if they say they work for a bank.",
   "If you think you are a victim of a scam, act quickly. Call your bank immediately, stop your card and report the crime to the police. Then warn your friends, so that they do not become the next victims."
  ],
  "words": [
   {
    "en": "scam",
    "uz": "firibgarlik"
   },
   {
    "en": "unfortunately",
    "uz": "afsuski"
   },
   {
    "en": "fake",
    "uz": "soxta"
   },
   {
    "en": "product",
    "uz": "mahsulot"
   },
   {
    "en": "trick",
    "uz": "hiyla"
   },
   {
    "en": "seller",
    "uz": "sotuvchi"
   },
   {
    "en": "marketplace",
    "uz": "savdo maydonchasi"
   },
   {
    "en": "bank transfer",
    "uz": "bank o‘tkazmasi"
   },
   {
    "en": "warning sign",
    "uz": "ogohlantiruvchi belgi"
   },
   {
    "en": "brand",
    "uz": "brend"
   },
   {
    "en": "review",
    "uz": "sharh, fikr"
   },
   {
    "en": "gift card",
    "uz": "sovg‘a kartasi"
   },
   {
    "en": "habit",
    "uz": "odat"
   },
   {
    "en": "payment",
    "uz": "to‘lov"
   },
   {
    "en": "immediately",
    "uz": "darhol"
   },
   {
    "en": "report",
    "uz": "xabar bermoq"
   }
  ],
  "marks": [
   {
    "f": "unfortunately",
    "uz": "afsuski",
    "en": "unfortunately"
   },
   {
    "f": "bank transfer",
    "uz": "bank o‘tkazmasi",
    "en": "bank transfer"
   },
   {
    "f": "warning sign",
    "uz": "ogohlantiruvchi belgi",
    "en": "warning sign"
   },
   {
    "f": "marketplace",
    "uz": "savdo maydonchasi",
    "en": "marketplace"
   },
   {
    "f": "immediately",
    "uz": "darhol",
    "en": "immediately"
   },
   {
    "f": "gift card",
    "uz": "sovg‘a kartasi",
    "en": "gift card"
   },
   {
    "f": "product",
    "uz": "mahsulot",
    "en": "product"
   },
   {
    "f": "reviews",
    "uz": "sharh, fikr",
    "en": "review"
   },
   {
    "f": "payment",
    "uz": "to‘lov",
    "en": "payment"
   },
   {
    "f": "seller",
    "uz": "sotuvchi",
    "en": "seller"
   },
   {
    "f": "brands",
    "uz": "brend",
    "en": "brand"
   },
   {
    "f": "habits",
    "uz": "odat",
    "en": "habit"
   },
   {
    "f": "report",
    "uz": "xabar bermoq",
    "en": "report"
   },
   {
    "f": "scams",
    "uz": "firibgarlik",
    "en": "scam"
   },
   {
    "f": "trick",
    "uz": "hiyla",
    "en": "trick"
   },
   {
    "f": "scam",
    "uz": "firibgarlik",
    "en": "scam"
   },
   {
    "f": "fake",
    "uz": "soxta",
    "en": "fake"
   }
  ],
  "ideas": [
   {
    "label": "Common scams",
    "text": "fake shops, fake sellers who ask for bank transfers."
   },
   {
    "label": "Warning signs",
    "text": "prices too good to be true, website names similar to famous brands, no reviews, pressure to pay quickly."
   },
   {
    "label": "Good habits",
    "text": "pay by card or a safe system; never share card photos, passports or SMS codes."
   },
   {
    "label": "If it happens",
    "text": "call the bank, stop the card, report to the police, warn friends."
   }
  ],
  "gloss": {
   "online": "onlayn, internetda",
   "shopping": "xarid qilish",
   "is": "bo‘lmoq (…dir)",
   "quick": "tez",
   "and": "va",
   "easy": "oson",
   "you": "sen, siz",
   "can": "…a olmoq",
   "buy": "sotib olmoq",
   "almost": "deyarli",
   "anything": "biror narsa, hech narsa",
   "from": "…dan",
   "your": "sening, sizning",
   "sofa": "divan",
   "unfortunately": "afsuski",
   "criminals": "jinoyatchi / jinoiy",
   "love": "sevmoq, yoqtirmoq",
   "too": "ham; juda (ortiqcha)",
   "every": "har bir",
   "year": "yil",
   "millions": "million",
   "of": "…ning",
   "people": "odamlar",
   "lose": "yo‘qotmoq",
   "money": "pul",
   "to": "…ga",
   "scams": "firibgarlik",
   "one": "bir",
   "common": "keng tarqalgan; odatiy",
   "scam": "firibgarlik",
   "the": "(aniq artikl)",
   "fake": "soxta",
   "shop": "do‘kon",
   "build": "qurmoq",
   "a": "bitta, bir (artikl)",
   "website": "veb-sayt",
   "that": "u; bu; …ki",
   "looks": "ko‘rinadi",
   "like": "kabi; yoqtirmoq",
   "real": "haqiqiy",
   "with": "bilan",
   "nice": "chiroyli, yoqimli",
   "photos": "surat",
   "low": "past",
   "prices": "narx",
   "choose": "tanlamoq",
   "product": "mahsulot",
   "pay": "to‘lamoq",
   "wait": "kutmoq",
   "but": "lekin",
   "never": "hech qachon",
   "arrives": "yetib kelmoq",
   "after": "keyin",
   "few": "oz",
   "weeks": "hafta",
   "disappears": "g‘oyib bo‘lmoq",
   "another": "boshqa bir",
   "trick": "hiyla",
   "seller": "sotuvchi",
   "on": "…da, ustida",
   "marketplace": "savdo maydonchasi",
   "or": "yoki",
   "social": "ijtimoiy",
   "media": "ommaviy axborot vositalari",
   "asks": "so‘ramoq",
   "by": "tomonidan; yonida",
   "bank": "bank",
   "transfer": "o‘tkazmoq, ko‘chirmoq",
   "because": "chunki",
   "it": "u (narsa)",
   "faster": "tez",
   "then": "keyin; o‘shanda",
   "stops": "to‘xtatmoq; to‘xtamoq",
   "answering": "javob bermoq; javob",
   "how": "qanday; qancha",
   "recognise": "tanimoq",
   "first": "birinchi; avval",
   "warning": "ogohlantirmoq",
   "sign": "belgi; ishora",
   "price": "narx",
   "good": "yaxshi",
   "be": "bo‘lmoq (…dir)",
   "true": "to‘g‘ri, haqiqiy",
   "new": "yangi",
   "phone": "telefon",
   "normally": "odatiy; normal",
   "costs": "turmoq (narxda) / narx",
   "thousand": "ming",
   "dollars": "dollar",
   "will": "…adi (kelasi zamon)",
   "not": "emas",
   "cost": "turmoq (narxda) / narx",
   "two": "ikki",
   "hundred": "yuz",
   "second": "ikkinchi; soniya",
   "look": "qaramoq",
   "carefully": "ehtiyotkorlik bilan",
   "at": "…da",
   "address": "manzil",
   "often": "tez-tez",
   "use": "ishlatmoq",
   "names": "ism",
   "are": "bo‘lmoq (…dir)",
   "similar": "o‘xshash",
   "famous": "taniqli, mashhur",
   "brands": "brend",
   "letter": "harf; xat",
   "changed": "o‘zgarmoq; o‘zgarish",
   "third": "uchinchi",
   "search": "qidirmoq / qidiruv",
   "for": "uchun",
   "reviews": "sharh, fikr",
   "other": "boshqa",
   "websites": "veb-sayt",
   "if": "agar",
   "cannot": "…a olmaydi",
   "find": "topmoq",
   "any": "har qanday; biror",
   "all": "hamma, barcha",
   "very": "juda",
   "bad": "yomon",
   "careful": "ehtiyotkor",
   "fourth": "to‘rtinchi",
   "wants": "xohlamoq",
   "quickly": "tez",
   "gift": "sovg‘a",
   "card": "karta",
   "there": "u yerda; (there is/are) bor",
   "also": "ham, shuningdek",
   "habits": "odat",
   "safe": "xavfsiz",
   "payment": "to‘lov",
   "system": "tizim",
   "banks": "bank",
   "sometimes": "ba’zan",
   "return": "qaytmoq",
   "send": "yubormoq",
   "passport": "pasport",
   "give": "bermoq",
   "code": "kod",
   "an": "bitta, bir (artikl)",
   "sms": "SMS",
   "person": "odam, shaxs",
   "even": "hatto",
   "they": "ular",
   "say": "aytmoq",
   "work": "ishlamoq; ish",
   "think": "o‘ylamoq",
   "victim": "jabrlanuvchi",
   "act": "harakat qilmoq",
   "call": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "immediately": "darhol",
   "stop": "to‘xtatmoq; to‘xtamoq",
   "report": "xabar bermoq",
   "crime": "jinoyat",
   "police": "politsiya",
   "warn": "ogohlantirmoq",
   "friends": "do‘st",
   "so": "shuning uchun; shunday",
   "do": "qilmoq",
   "become": "bo‘lib qolmoq",
   "next": "keyingi",
   "victims": "jabrlanganlar"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Every year, millions of people lose money to online shopping scams.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Fake shops usually send cheap products instead of good ones.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Most scams happen on social media.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Banks can sometimes return money to people who paid by card.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "What do fake sellers often ask buyers to do?",
    "options": [
     "pay by card",
     "pay by bank transfer",
     "meet in person"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What is the first warning sign of a scam?",
    "options": [
     "a long website address",
     "a price that is too good to be true",
     "too many photos"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What should you do first if you are a victim?",
    "options": [
     "Write a review.",
     "Wait for the product.",
     "Call your bank immediately."
    ],
    "answer": 2
   },
   {
    "type": "gap",
    "q": "After a few weeks, the fake website ___ .",
    "answer": "disappears"
   },
   {
    "type": "gap",
    "q": "Search for ___ of the shop on other websites.",
    "answer": "reviews"
   },
   {
    "type": "gap",
    "q": "Never give a code from an ___ to another person.",
    "answer": "SMS"
   }
  ],
  "length": 290
 },
 {
  "n": 7,
  "week": 3,
  "topic": "Health",
  "title": "Exam stress",
  "gapWords": 2,
  "text": [
   "Many students feel stressed before exams. Their heart beats faster, they cannot sleep well and they worry that they will forget everything. A little stress is normal and can even be useful, because it gives us energy and helps us to focus. But too much stress makes it harder to learn and to remember.",
   "Psychologists who study learning have found several ways to reduce exam stress. The first is to plan. Students who start revising early, a little every day, feel much calmer than students who try to learn everything the night before. A simple timetable on paper can help: which subject, on which day, for how long.",
   "The second is to study actively. Reading your notes again and again feels useful, but research shows that testing yourself is much better. Close the book and try to write down what you remember, or ask a friend to ask you questions. This is called \"active recall\", and it helps information stay in the memory.",
   "The third is to look after your body. Sleep is very important, because the brain stores new information while we sleep. Staying up all night before an exam usually makes results worse, not better. Short breaks, a walk outside and regular meals also help the brain to work well.",
   "Finally, it helps to talk. Many students feel better when they share their worries with a friend, a parent or a teacher. If stress becomes very strong and lasts for a long time, it is a good idea to talk to a school psychologist or a doctor.",
   "Remember: an exam shows what you know on one day. It does not show who you are or what you can become."
  ],
  "words": [
   {
    "en": "stressed",
    "uz": "stressda, asabiylashgan"
   },
   {
    "en": "worry",
    "uz": "xavotirlanmoq"
   },
   {
    "en": "focus",
    "uz": "diqqat qaratmoq"
   },
   {
    "en": "psychologist",
    "uz": "psixolog"
   },
   {
    "en": "reduce",
    "uz": "kamaytirmoq"
   },
   {
    "en": "revise",
    "uz": "takrorlamoq (imtihonga)"
   },
   {
    "en": "calm (calmer)",
    "uz": "xotirjam(roq)"
   },
   {
    "en": "timetable",
    "uz": "jadval"
   },
   {
    "en": "actively",
    "uz": "faol tarzda"
   },
   {
    "en": "research",
    "uz": "tadqiqot"
   },
   {
    "en": "active recall",
    "uz": "faol eslash"
   },
   {
    "en": "memory",
    "uz": "xotira"
   },
   {
    "en": "store",
    "uz": "saqlamoq"
   },
   {
    "en": "regular",
    "uz": "muntazam"
   },
   {
    "en": "share",
    "uz": "bo‘lishmoq"
   }
  ],
  "marks": [
   {
    "f": "psychologists",
    "uz": "psixolog",
    "en": "psychologist"
   },
   {
    "f": "active recall",
    "uz": "faol eslash",
    "en": "active recall"
   },
   {
    "f": "psychologist",
    "uz": "psixolog",
    "en": "psychologist"
   },
   {
    "f": "timetable",
    "uz": "jadval",
    "en": "timetable"
   },
   {
    "f": "stressed",
    "uz": "stressda, asabiylashgan",
    "en": "stressed"
   },
   {
    "f": "revising",
    "uz": "takrorlamoq (imtihonga)",
    "en": "revise"
   },
   {
    "f": "actively",
    "uz": "faol tarzda",
    "en": "actively"
   },
   {
    "f": "research",
    "uz": "tadqiqot",
    "en": "research"
   },
   {
    "f": "worries",
    "uz": "xavotirlanmoq",
    "en": "worry"
   },
   {
    "f": "regular",
    "uz": "muntazam",
    "en": "regular"
   },
   {
    "f": "reduce",
    "uz": "kamaytirmoq",
    "en": "reduce"
   },
   {
    "f": "calmer",
    "uz": "xotirjam(roq)",
    "en": "calm (calmer)"
   },
   {
    "f": "memory",
    "uz": "xotira",
    "en": "memory"
   },
   {
    "f": "stores",
    "uz": "saqlamoq",
    "en": "store"
   },
   {
    "f": "worry",
    "uz": "xavotirlanmoq",
    "en": "worry"
   },
   {
    "f": "focus",
    "uz": "diqqat qaratmoq",
    "en": "focus"
   },
   {
    "f": "share",
    "uz": "bo‘lishmoq",
    "en": "share"
   }
  ],
  "ideas": [
   {
    "label": "Problem",
    "text": "too much exam stress makes it harder to learn and remember."
   },
   {
    "label": "Solutions",
    "text": "plan and revise early; test yourself (active recall); sleep, breaks and regular meals; talk to someone."
   },
   {
    "label": "Important fact",
    "text": "the brain stores new information while we sleep, so staying up all night makes results worse."
   },
   {
    "label": "Opinion",
    "text": "An exam shows what you know on one day, not who you are."
   }
  ],
  "gloss": {
   "many": "ko‘p",
   "students": "o‘quvchi, talaba",
   "feel": "his qilmoq",
   "stressed": "stressda, asabiylashgan",
   "before": "oldin",
   "exams": "imtihon",
   "their": "ularning",
   "heart": "yurak",
   "beats": "urmoq (yurak)",
   "faster": "tez",
   "they": "ular",
   "cannot": "…a olmaydi",
   "sleep": "uxlamoq; uyqu",
   "well": "yaxshi",
   "and": "va",
   "worry": "xavotirlanmoq",
   "that": "u; bu; …ki",
   "will": "…adi (kelasi zamon)",
   "forget": "unutmoq",
   "everything": "hamma narsa",
   "a": "bitta, bir (artikl)",
   "little": "kichik; oz",
   "stress": "stress, zo‘riqish",
   "is": "bo‘lmoq (…dir)",
   "normal": "odatiy; normal",
   "can": "…a olmoq",
   "even": "hatto",
   "be": "bo‘lmoq (…dir)",
   "useful": "foydali",
   "because": "chunki",
   "it": "u (narsa)",
   "gives": "bermoq",
   "us": "bizni",
   "energy": "energiya",
   "helps": "yordam bermoq; yordam",
   "to": "…ga",
   "focus": "diqqat qaratmoq",
   "but": "lekin",
   "too": "ham; juda (ortiqcha)",
   "much": "ko‘p",
   "makes": "qilmoq, yasamoq",
   "harder": "qiyin; qattiq",
   "learn": "o‘rganmoq",
   "remember": "eslamoq",
   "psychologists": "psixolog",
   "who": "kim",
   "study": "o‘qimoq; tadqiqot",
   "learning": "o‘rganmoq",
   "have": "ega bo‘lmoq",
   "found": "topdi",
   "several": "bir nechta",
   "ways": "yo‘l; usul",
   "reduce": "kamaytirmoq",
   "exam": "imtihon",
   "the": "(aniq artikl)",
   "first": "birinchi; avval",
   "plan": "rejalashtirmoq",
   "start": "boshlamoq",
   "revising": "takrorlamoq (imtihonga)",
   "early": "erta",
   "every": "har bir",
   "day": "kun",
   "calmer": "xotirjam(roq)",
   "than": "…dan (ko‘ra)",
   "try": "harakat qilmoq",
   "night": "tun, kecha",
   "simple": "oddiy",
   "timetable": "jadval",
   "on": "…da, ustida",
   "paper": "qog‘oz; ilmiy maqola",
   "help": "yordam bermoq; yordam",
   "which": "qaysi",
   "subject": "fan, mavzu",
   "for": "uchun",
   "how": "qanday; qancha",
   "long": "uzun; uzoq",
   "second": "ikkinchi; soniya",
   "actively": "faol tarzda",
   "reading": "o‘qimoq",
   "your": "sening, sizning",
   "notes": "emas",
   "again": "yana",
   "feels": "his qilmoq",
   "research": "tadqiqot",
   "shows": "ko‘rsatmoq",
   "testing": "test, sinov",
   "yourself": "o‘zing, o‘zingiz",
   "better": "yaxshiroq",
   "close": "yopmoq",
   "book": "kitob",
   "write": "yozmoq",
   "down": "pastga",
   "what": "nima",
   "you": "sen, siz",
   "or": "yoki",
   "ask": "so‘ramoq",
   "friend": "do‘st",
   "questions": "savol",
   "this": "bu",
   "called": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "active": "faol",
   "recall": "eslamoq",
   "information": "ma’lumot",
   "stay": "turmoq, qolmoq",
   "in": "…da, ichida",
   "memory": "xotira",
   "third": "uchinchi",
   "look": "qaramoq",
   "after": "keyin",
   "body": "tana",
   "very": "juda",
   "important": "muhim",
   "brain": "miya",
   "stores": "saqlamoq",
   "new": "yangi",
   "while": "…ayotganda",
   "we": "biz",
   "staying": "turmoq, qolmoq",
   "up": "yuqoriga",
   "all": "hamma, barcha",
   "an": "bitta, bir (artikl)",
   "usually": "odatda",
   "results": "natijalar",
   "worse": "yomonroq",
   "not": "emas",
   "short": "qisqa",
   "breaks": "sinmoq; tanaffus",
   "walk": "yurmoq; sayr",
   "outside": "tashqarida",
   "regular": "muntazam",
   "meals": "ovqatlanish, taom",
   "also": "ham, shuningdek",
   "work": "ishlamoq; ish",
   "finally": "nihoyat; oxir-oqibat",
   "talk": "gaplashmoq",
   "when": "qachon; …ganda",
   "share": "bo‘lishmoq",
   "worries": "xavotirlanmoq",
   "with": "bilan",
   "parent": "ota-ona",
   "teacher": "o‘qituvchi",
   "if": "agar",
   "becomes": "bo‘lib qolmoq",
   "strong": "kuchli",
   "lasts": "oxirgi",
   "time": "vaqt; marta",
   "good": "yaxshi",
   "idea": "g‘oya, fikr",
   "school": "maktab",
   "psychologist": "psixolog",
   "doctor": "shifokor",
   "know": "bilmoq",
   "one": "bir",
   "does": "qilmoq",
   "show": "ko‘rsatmoq",
   "are": "bo‘lmoq (…dir)",
   "become": "bo‘lib qolmoq"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "A little stress before an exam can be useful.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Students who learn everything the night before feel calmer.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Most students use active recall.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Staying up all night before an exam usually makes results worse.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "What is \"active recall\"?",
    "options": [
     "reading your notes many times",
     "testing yourself on what you remember",
     "studying with music"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why is sleep important before an exam?",
    "options": [
     "The brain stores new information while we sleep.",
     "It makes the exam shorter.",
     "It stops students from eating."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "When should a student talk to a school psychologist?",
    "options": [
     "before every exam",
     "when stress is very strong and lasts a long time",
     "after a bad result"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "A simple ___ on paper can help you plan.",
    "answer": "timetable"
   },
   {
    "type": "gap",
    "q": "Testing yourself helps information stay in the ___ .",
    "answer": "memory"
   },
   {
    "type": "gap",
    "q": "Short breaks, a walk outside and regular ___ also help the brain.",
    "answer": "meals"
   }
  ],
  "length": 281
 },
 {
  "n": 8,
  "week": 3,
  "topic": "Education",
  "title": "School uniforms: yes or no?",
  "gapWords": 2,
  "text": [
   "In many countries, including the United Kingdom, Japan and Uzbekistan, students wear a school uniform. In others, like the United States or Germany, most students can wear what they like. Which system is better? People have argued about this for years.",
   "Supporters of uniforms give several reasons. First, they say uniforms make everyone equal. When all students wear the same clothes, nobody can see who is rich and who is poor, and there is less bullying about clothes. Second, uniforms save time and stress in the morning, because students do not need to choose what to wear. Third, uniforms can create a feeling of belonging. Students feel part of their school, and visitors can see immediately who belongs there.",
   "Opponents disagree. They say that children should learn to express themselves, and clothes are one way to do it. A uniform, they say, hides who the students really are. Some uniforms are also expensive, and parents must buy new ones every year as children grow. Others point out that uniforms are not always comfortable, especially in hot weather.",
   "What does research say? The answer is not clear. Some studies have found that uniforms improve behaviour and attendance a little, while others have found no real difference in school results. Most experts agree that a uniform alone cannot make a school good. Good teachers, interesting lessons and a friendly atmosphere are much more important.",
   "Many schools now choose a middle way. Students wear a simple, cheap uniform, such as a polo shirt in the school colour, but they can choose their own shoes, bags or jackets."
  ],
  "words": [
   {
    "en": "uniform",
    "uz": "forma"
   },
   {
    "en": "including",
    "uz": "jumladan"
   },
   {
    "en": "argue",
    "uz": "bahslashmoq"
   },
   {
    "en": "equal",
    "uz": "teng"
   },
   {
    "en": "poor",
    "uz": "kambag‘al"
   },
   {
    "en": "create",
    "uz": "yaratmoq"
   },
   {
    "en": "belonging",
    "uz": "biror joyga mansublik hissi"
   },
   {
    "en": "visitor",
    "uz": "mehmon, tashrif buyuruvchi"
   },
   {
    "en": "opponent",
    "uz": "qarshi tomon, raqib"
   },
   {
    "en": "express themselves",
    "uz": "o‘zini ifoda etmoq"
   },
   {
    "en": "comfortable",
    "uz": "qulay"
   },
   {
    "en": "improve",
    "uz": "yaxshilamoq"
   },
   {
    "en": "behaviour",
    "uz": "xulq-atvor"
   },
   {
    "en": "attendance",
    "uz": "davomat"
   },
   {
    "en": "atmosphere",
    "uz": "muhit"
   },
   {
    "en": "middle way",
    "uz": "o‘rta yo‘l"
   }
  ],
  "marks": [
   {
    "f": "express themselves",
    "uz": "o‘zini ifoda etmoq",
    "en": "express themselves"
   },
   {
    "f": "comfortable",
    "uz": "qulay",
    "en": "comfortable"
   },
   {
    "f": "attendance",
    "uz": "davomat",
    "en": "attendance"
   },
   {
    "f": "atmosphere",
    "uz": "muhit",
    "en": "atmosphere"
   },
   {
    "f": "middle way",
    "uz": "o‘rta yo‘l",
    "en": "middle way"
   },
   {
    "f": "including",
    "uz": "jumladan",
    "en": "including"
   },
   {
    "f": "belonging",
    "uz": "biror joyga mansublik hissi",
    "en": "belonging"
   },
   {
    "f": "opponents",
    "uz": "qarshi tomon, raqib",
    "en": "opponent"
   },
   {
    "f": "behaviour",
    "uz": "xulq-atvor",
    "en": "behaviour"
   },
   {
    "f": "uniforms",
    "uz": "forma",
    "en": "uniform"
   },
   {
    "f": "visitors",
    "uz": "mehmon, tashrif buyuruvchi",
    "en": "visitor"
   },
   {
    "f": "uniform",
    "uz": "forma",
    "en": "uniform"
   },
   {
    "f": "improve",
    "uz": "yaxshilamoq",
    "en": "improve"
   },
   {
    "f": "argued",
    "uz": "bahslashmoq",
    "en": "argue"
   },
   {
    "f": "create",
    "uz": "yaratmoq",
    "en": "create"
   },
   {
    "f": "equal",
    "uz": "teng",
    "en": "equal"
   },
   {
    "f": "poor",
    "uz": "kambag‘al",
    "en": "poor"
   }
  ],
  "ideas": [
   {
    "label": "For uniforms",
    "text": "equality (no difference between rich and poor), less bullying, less stress in the morning, a feeling of belonging."
   },
   {
    "label": "Against uniforms",
    "text": "no chance to express yourself, cost, not comfortable in hot weather."
   },
   {
    "label": "Research",
    "text": "small or no effect; good teachers and a friendly atmosphere matter more."
   },
   {
    "label": "Compromise",
    "text": "a simple, cheap uniform with free choice of shoes, bags or jackets."
   }
  ],
  "gloss": {
   "in": "…da, ichida",
   "many": "ko‘p",
   "countries": "mamlakat",
   "including": "jumladan",
   "the": "(aniq artikl)",
   "united": "birlashgan",
   "kingdom": "qirollik",
   "japan": "Yaponiya",
   "and": "va",
   "uzbekistan": "O‘zbekiston",
   "students": "o‘quvchi, talaba",
   "wear": "kiymoq",
   "a": "bitta, bir (artikl)",
   "school": "maktab",
   "uniform": "forma",
   "others": "boshqa",
   "like": "kabi; yoqtirmoq",
   "states": "shtat; davlat",
   "or": "yoki",
   "germany": "Germaniya",
   "most": "eng ko‘p; ko‘pchilik",
   "can": "…a olmoq",
   "what": "nima",
   "they": "ular",
   "which": "qaysi",
   "system": "tizim",
   "is": "bo‘lmoq (…dir)",
   "better": "yaxshiroq",
   "people": "odamlar",
   "have": "ega bo‘lmoq",
   "argued": "bahslashmoq",
   "about": "haqida; taxminan",
   "this": "bu",
   "for": "uchun",
   "years": "yil",
   "supporters": "tarafdor",
   "of": "…ning",
   "uniforms": "forma",
   "give": "bermoq",
   "several": "bir nechta",
   "reasons": "sabab",
   "first": "birinchi; avval",
   "say": "aytmoq",
   "make": "qilmoq, yasamoq",
   "everyone": "hamma",
   "equal": "teng",
   "when": "qachon; …ganda",
   "all": "hamma, barcha",
   "same": "bir xil",
   "clothes": "kiyim-kechak",
   "nobody": "hech kim",
   "see": "ko‘rmoq",
   "who": "kim",
   "rich": "boy",
   "poor": "kambag‘al",
   "there": "u yerda; (there is/are) bor",
   "less": "kamroq",
   "bullying": "bezorilik, qo‘rqitish",
   "second": "ikkinchi; soniya",
   "save": "tejamoq; qutqarmoq",
   "time": "vaqt; marta",
   "stress": "stress, zo‘riqish",
   "morning": "ertalab",
   "because": "chunki",
   "do": "qilmoq",
   "not": "emas",
   "need": "kerak bo‘lmoq",
   "to": "…ga",
   "choose": "tanlamoq",
   "third": "uchinchi",
   "create": "yaratmoq",
   "feeling": "tuyg‘u, his",
   "belonging": "biror joyga mansublik hissi",
   "feel": "his qilmoq",
   "part": "qism",
   "their": "ularning",
   "visitors": "mehmon, tashrif buyuruvchi",
   "immediately": "darhol",
   "belongs": "tegishli bo‘lmoq",
   "opponents": "qarshi tomon, raqib",
   "disagree": "rozi bo‘lmaslik",
   "that": "u; bu; …ki",
   "children": "bolalar",
   "should": "…ishi kerak",
   "learn": "o‘rganmoq",
   "express": "ifodalamoq",
   "themselves": "o‘zlarini",
   "are": "bo‘lmoq (…dir)",
   "one": "bir",
   "way": "yo‘l; usul",
   "it": "u (narsa)",
   "hides": "yashirmoq; berkinmoq",
   "really": "haqiqiy",
   "some": "ba’zi; biroz",
   "also": "ham, shuningdek",
   "expensive": "qimmat",
   "parents": "ota-ona",
   "must": "…ishi shart",
   "buy": "sotib olmoq",
   "new": "yangi",
   "ones": "bir",
   "every": "har bir",
   "year": "yil",
   "as": "…dek; sifatida",
   "grow": "o‘smoq",
   "point": "nuqta; point out — ta’kidlamoq",
   "out": "tashqariga",
   "always": "doim",
   "comfortable": "qulay",
   "especially": "ayniqsa",
   "hot": "issiq",
   "weather": "ob-havo",
   "does": "qilmoq",
   "research": "tadqiqot",
   "answer": "javob bermoq; javob",
   "clear": "aniq, tushunarli",
   "studies": "o‘qimoq; tadqiqot",
   "found": "topdi",
   "improve": "yaxshilamoq",
   "behaviour": "xulq-atvor",
   "attendance": "davomat",
   "little": "kichik; oz",
   "while": "…ayotganda",
   "no": "yo‘q; hech",
   "real": "haqiqiy",
   "difference": "farq",
   "results": "natijalar",
   "experts": "mutaxassis",
   "agree": "rozi bo‘lmoq",
   "alone": "yolg‘iz",
   "cannot": "…a olmaydi",
   "good": "yaxshi",
   "teachers": "o‘qituvchi",
   "interesting": "qiziqarli",
   "lessons": "dars",
   "friendly": "do‘stona",
   "atmosphere": "muhit",
   "much": "ko‘p",
   "more": "ko‘proq",
   "important": "muhim",
   "schools": "maktab",
   "now": "hozir",
   "middle": "o‘rta; markaz",
   "simple": "oddiy",
   "cheap": "arzon",
   "such": "shunday",
   "polo": "polo (polo shirt — yoqali futbolka)",
   "shirt": "ko‘ylak",
   "colour": "rang",
   "but": "lekin",
   "own": "o‘z",
   "shoes": "oyoq kiyim",
   "bags": "sumka",
   "jackets": "kurtka"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Students in Uzbekistan wear a school uniform.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Supporters say uniforms make it easier to see who is rich.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Uniforms are more expensive in Japan than in the United Kingdom.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Research clearly shows that uniforms improve school results.",
    "answer": "F"
   },
   {
    "type": "mc",
    "q": "Why do supporters say uniforms save time?",
    "options": [
     "Students go to bed earlier.",
     "Students do not need to choose what to wear.",
     "Uniforms are easy to wash."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What do opponents say about uniforms?",
    "options": [
     "They are too cheap.",
     "They hide who the students really are.",
     "They make students equal."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What do most experts agree on?",
    "options": [
     "Uniforms are the most important thing.",
     "A uniform alone cannot make a school good.",
     "Uniforms should be banned."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Uniforms can create a feeling of ___ .",
    "answer": "belonging"
   },
   {
    "type": "gap",
    "q": "Some studies found that uniforms improve behaviour and ___ a little.",
    "answer": "attendance"
   },
   {
    "type": "gap",
    "q": "Students wear a simple uniform, such as a ___ in the school colour.",
    "answer": "polo shirt"
   }
  ],
  "length": 264
 },
 {
  "n": 9,
  "week": 3,
  "topic": "Environment",
  "title": "The air we breathe",
  "gapWords": 2,
  "text": [
   "Every day, an adult breathes about eleven thousand litres of air. But in many cities, this air is not clean. According to the World Health Organization, almost everyone in the world breathes air that is more polluted than the WHO's guidelines recommend.",
   "What makes air dirty? In cities, the biggest causes are cars, factories and heating. Car engines produce gases and very small particles. Factories and power stations that burn coal add more. In winter, when people heat their homes with coal or wood, the air can become grey and heavy. Dust from building sites and dry land also adds to the problem.",
   "The smallest particles are the most dangerous. They are so tiny that they go deep into our lungs and even into our blood. Air pollution can cause coughing and asthma, and over many years it increases the risk of heart disease, lung disease and strokes. Children and old people are especially at risk. The WHO estimates that air pollution causes millions of early deaths every year.",
   "Many cities are trying to clean their air. Some have created zones where old, dirty cars cannot drive. Others have improved public transport, built cycle lanes and planted trees, because trees catch some of the dust. Some countries are closing coal power stations and building solar and wind farms instead.",
   "Individuals can help too. Walking, cycling or using public transport instead of driving makes a difference. People can also protect themselves. On days when pollution is high, it is better to do sport indoors, keep windows closed and, for people with breathing problems, wear a mask outdoors. Many phone apps now show the air quality in real time."
  ],
  "words": [
   {
    "en": "breathe",
    "uz": "nafas olmoq"
   },
   {
    "en": "polluted",
    "uz": "ifloslangan"
   },
   {
    "en": "guideline",
    "uz": "yo‘riqnoma, me’yor"
   },
   {
    "en": "cause",
    "uz": "sabab; sabab bo‘lmoq"
   },
   {
    "en": "heating",
    "uz": "isitish"
   },
   {
    "en": "engine",
    "uz": "dvigatel"
   },
   {
    "en": "particle",
    "uz": "zarra"
   },
   {
    "en": "power station",
    "uz": "elektr stansiyasi"
   },
   {
    "en": "cough",
    "uz": "yo‘tal"
   },
   {
    "en": "asthma",
    "uz": "astma"
   },
   {
    "en": "stroke",
    "uz": "insult"
   },
   {
    "en": "estimate",
    "uz": "taxmin qilmoq"
   },
   {
    "en": "zone",
    "uz": "hudud"
   },
   {
    "en": "public transport",
    "uz": "jamoat transporti"
   },
   {
    "en": "cycle lane",
    "uz": "velosiped yo‘lagi"
   },
   {
    "en": "individual",
    "uz": "alohida shaxs"
   },
   {
    "en": "indoors",
    "uz": "bino ichida"
   },
   {
    "en": "air quality",
    "uz": "havo sifati"
   }
  ],
  "marks": [
   {
    "f": "public transport",
    "uz": "jamoat transporti",
    "en": "public transport"
   },
   {
    "f": "power stations",
    "uz": "elektr stansiyasi",
    "en": "power station"
   },
   {
    "f": "cycle lanes",
    "uz": "velosiped yo‘lagi",
    "en": "cycle lane"
   },
   {
    "f": "individuals",
    "uz": "alohida shaxs",
    "en": "individual"
   },
   {
    "f": "air quality",
    "uz": "havo sifati",
    "en": "air quality"
   },
   {
    "f": "guidelines",
    "uz": "yo‘riqnoma, me’yor",
    "en": "guideline"
   },
   {
    "f": "breathing",
    "uz": "nafas olmoq",
    "en": "breathe"
   },
   {
    "f": "particles",
    "uz": "zarra",
    "en": "particle"
   },
   {
    "f": "estimates",
    "uz": "taxmin qilmoq",
    "en": "estimate"
   },
   {
    "f": "breathes",
    "uz": "nafas olmoq",
    "en": "breathe"
   },
   {
    "f": "polluted",
    "uz": "ifloslangan",
    "en": "polluted"
   },
   {
    "f": "coughing",
    "uz": "yo‘tal",
    "en": "cough"
   },
   {
    "f": "heating",
    "uz": "isitish",
    "en": "heating"
   },
   {
    "f": "engines",
    "uz": "dvigatel",
    "en": "engine"
   },
   {
    "f": "strokes",
    "uz": "insult",
    "en": "stroke"
   },
   {
    "f": "indoors",
    "uz": "bino ichida",
    "en": "indoors"
   },
   {
    "f": "causes",
    "uz": "sabab; sabab bo‘lmoq",
    "en": "cause"
   },
   {
    "f": "asthma",
    "uz": "astma",
    "en": "asthma"
   },
   {
    "f": "cause",
    "uz": "sabab; sabab bo‘lmoq",
    "en": "cause"
   },
   {
    "f": "zones",
    "uz": "hudud",
    "en": "zone"
   }
  ],
  "ideas": [
   {
    "label": "Causes",
    "text": "cars, factories, coal power stations, heating with coal and wood, dust."
   },
   {
    "label": "Effects",
    "text": "coughing, asthma, heart and lung disease, strokes; millions of early deaths every year."
   },
   {
    "label": "City solutions",
    "text": "low-emission zones, better public transport, cycle lanes, trees, solar and wind instead of coal."
   },
   {
    "label": "Individual action",
    "text": "walk, cycle, use public transport; protect yourself on high-pollution days."
   }
  ],
  "gloss": {
   "every": "har bir",
   "day": "kun",
   "an": "bitta, bir (artikl)",
   "adult": "katta yoshli odam",
   "breathes": "nafas olmoq",
   "about": "haqida; taxminan",
   "eleven": "o‘n bir",
   "thousand": "ming",
   "litres": "litr",
   "of": "…ning",
   "air": "havo",
   "but": "lekin",
   "in": "…da, ichida",
   "many": "ko‘p",
   "cities": "shahar",
   "this": "bu",
   "is": "bo‘lmoq (…dir)",
   "not": "emas",
   "clean": "toza; tozalamoq",
   "according": "(according to — …ga ko‘ra)",
   "to": "…ga",
   "the": "(aniq artikl)",
   "world": "dunyo",
   "health": "sog‘liq",
   "organization": "tashkilot",
   "almost": "deyarli",
   "everyone": "hamma",
   "that": "u; bu; …ki",
   "more": "ko‘proq",
   "polluted": "ifloslangan",
   "than": "…dan (ko‘ra)",
   "who's": "kim",
   "guidelines": "yo‘riqnoma, me’yor",
   "recommend": "tavsiya qilmoq",
   "what": "nima",
   "makes": "qilmoq, yasamoq",
   "dirty": "iflos",
   "biggest": "katta",
   "causes": "sabab; sabab bo‘lmoq",
   "are": "bo‘lmoq (…dir)",
   "cars": "mashina",
   "factories": "zavod, fabrika",
   "and": "va",
   "heating": "isitish",
   "car": "mashina",
   "engines": "dvigatel",
   "produce": "ishlab chiqarmoq",
   "gases": "gaz",
   "very": "juda",
   "small": "kichik",
   "particles": "zarra",
   "power": "kuch, hokimiyat",
   "stations": "stantsiya",
   "burn": "yoqmoq; kuymoq",
   "coal": "ko‘mir",
   "add": "qo‘shmoq",
   "winter": "qish",
   "when": "qachon; …ganda",
   "people": "odamlar",
   "heat": "issiqlik; isitmoq",
   "their": "ularning",
   "homes": "uy",
   "with": "bilan",
   "or": "yoki",
   "wood": "yog‘och",
   "can": "…a olmoq",
   "become": "bo‘lib qolmoq",
   "grey": "kulrang",
   "heavy": "og‘ir",
   "dust": "chang",
   "from": "…dan",
   "building": "bino",
   "sites": "o‘tirmoq",
   "dry": "quruq",
   "land": "yer, quruqlik",
   "also": "ham, shuningdek",
   "adds": "qo‘shmoq",
   "problem": "muammo",
   "smallest": "kichik",
   "most": "eng ko‘p; ko‘pchilik",
   "dangerous": "xavfli",
   "they": "ular",
   "so": "shuning uchun; shunday",
   "tiny": "juda kichik",
   "go": "bormoq",
   "deep": "chuqur",
   "into": "ichiga",
   "our": "bizning",
   "lungs": "o‘pka",
   "even": "hatto",
   "blood": "qon",
   "pollution": "ifloslanish",
   "cause": "sabab; sabab bo‘lmoq",
   "coughing": "yo‘tal",
   "asthma": "astma",
   "over": "ustida; …dan ortiq",
   "years": "yil",
   "it": "u (narsa)",
   "increases": "oshish",
   "risk": "xavf ostiga qo‘ymoq / xavf, tavakkal",
   "heart": "yurak",
   "disease": "kasallik (tibbiy)",
   "lung": "o‘pka",
   "strokes": "insult",
   "children": "bolalar",
   "old": "eski; qari",
   "especially": "ayniqsa",
   "at": "…da",
   "who": "kim",
   "estimates": "taxmin qilmoq",
   "millions": "million",
   "early": "erta",
   "deaths": "o‘lim",
   "year": "yil",
   "trying": "harakat qilmoq",
   "some": "ba’zi; biroz",
   "have": "ega bo‘lmoq",
   "created": "yaratmoq",
   "zones": "hudud",
   "where": "qayerda",
   "cannot": "…a olmaydi",
   "drive": "(mashina) haydamoq",
   "others": "boshqa",
   "improved": "yaxshilamoq",
   "public": "jamoatchilik; ommaviy",
   "transport": "transport",
   "built": "qurdi",
   "cycle": "velosiped haydamoq",
   "lanes": "yo‘lak",
   "planted": "o‘simlik; ekmoq",
   "trees": "daraxt",
   "because": "chunki",
   "catch": "tutmoq, ushlamoq",
   "countries": "mamlakat",
   "closing": "yopmoq",
   "solar": "quyoshga oid",
   "wind": "shamol",
   "farms": "ferma",
   "instead": "o‘rniga",
   "individuals": "alohida shaxs",
   "help": "yordam bermoq; yordam",
   "too": "ham; juda (ortiqcha)",
   "walking": "piyoda yurish",
   "cycling": "velosiped haydash",
   "using": "ishlatmoq",
   "driving": "(mashina) haydamoq",
   "a": "bitta, bir (artikl)",
   "difference": "farq",
   "protect": "himoya qilmoq",
   "themselves": "o‘zlarini",
   "on": "…da, ustida",
   "days": "kun",
   "high": "baland",
   "better": "yaxshiroq",
   "do": "qilmoq",
   "sport": "sport",
   "indoors": "bino ichida",
   "keep": "saqlamoq",
   "windows": "derazalar; Windows (operatsion tizim)",
   "closed": "yopmoq",
   "for": "uchun",
   "breathing": "nafas olmoq",
   "problems": "muammo",
   "wear": "kiymoq",
   "mask": "niqob",
   "outdoors": "ochiq havoda",
   "phone": "telefon",
   "apps": "ilova, dastur",
   "now": "hozir",
   "show": "ko‘rsatmoq",
   "quality": "sifat",
   "real": "haqiqiy",
   "time": "vaqt; marta"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "An adult breathes about eleven thousand litres of air a day.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Large particles are more dangerous than small ones.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Air pollution is worse in summer than in winter.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Trees can catch some of the dust in the air.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "Which group is especially at risk from air pollution?",
    "options": [
     "young adults",
     "children and old people",
     "sports players"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What have some cities done?",
    "options": [
     "created zones where old, dirty cars cannot drive",
     "closed all their factories",
     "stopped public transport"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What should people do on days with high pollution?",
    "options": [
     "do sport outside",
     "open the windows",
     "do sport indoors"
    ],
    "answer": 2
   },
   {
    "type": "gap",
    "q": "In winter, people heat their homes with coal or ___ .",
    "answer": "wood"
   },
   {
    "type": "gap",
    "q": "The smallest particles go deep into our lungs and even into our ___ .",
    "answer": "blood"
   },
   {
    "type": "gap",
    "q": "Many phone apps show the air ___ in real time.",
    "answer": "quality"
   }
  ],
  "length": 277
 },
 {
  "n": 10,
  "week": 4,
  "topic": "Technology",
  "title": "Artificial intelligence in everyday life",
  "gapWords": 2,
  "text": [
   "Many people think that artificial intelligence, or AI, is something from science fiction films. In fact, most of us use AI every day without noticing it.",
   "Artificial intelligence means computer programs that can do tasks that usually need human intelligence, such as understanding language, recognising pictures or making decisions. Most modern AI learns from examples. For instance, to recognise cats in photos, a program is shown millions of photos with and without cats. Slowly, it learns which patterns mean \"cat\".",
   "Where do we meet AI? When your phone unlocks after seeing your face, that is AI. When a video website suggests what to watch next, AI has studied what you and millions of other people watched before. Online translators, voice assistants and the spam filter in your email all use AI. Banks use it to notice strange payments that may be fraud, and doctors use it to look for signs of illness in X-rays.",
   "Recently, chatbots that can write texts, answer questions and help with homework have become very popular. They can be very useful, but they also make mistakes. Sometimes they give wrong information in a very confident way. That is why experts say we should always check important information from AI in other sources.",
   "AI also raises serious questions. Will it take people's jobs? Some jobs will certainly change, but new jobs will also appear. Is it fair? AI learns from data made by people, so it can repeat human mistakes and prejudices. And who is responsible when AI makes a wrong decision?",
   "Like many technologies, AI is a tool. It can make our lives easier, safer and healthier, but people must decide how to use it."
  ],
  "words": [
   {
    "en": "artificial intelligence",
    "uz": "sun’iy intellekt"
   },
   {
    "en": "science fiction",
    "uz": "ilmiy fantastika"
   },
   {
    "en": "notice",
    "uz": "sezmoq"
   },
   {
    "en": "program",
    "uz": "dastur"
   },
   {
    "en": "decision",
    "uz": "qaror"
   },
   {
    "en": "for instance",
    "uz": "masalan"
   },
   {
    "en": "pattern",
    "uz": "qonuniyat, naqsh"
   },
   {
    "en": "unlock",
    "uz": "qulfdan ochmoq"
   },
   {
    "en": "suggest",
    "uz": "taklif qilmoq"
   },
   {
    "en": "voice assistant",
    "uz": "ovozli yordamchi"
   },
   {
    "en": "spam filter",
    "uz": "spam filtri"
   },
   {
    "en": "fraud",
    "uz": "firibgarlik"
   },
   {
    "en": "X-ray",
    "uz": "rentgen"
   },
   {
    "en": "chatbot",
    "uz": "chatbot"
   },
   {
    "en": "confident",
    "uz": "ishonchli, o‘ziga ishongan"
   },
   {
    "en": "source",
    "uz": "manba"
   },
   {
    "en": "raise",
    "uz": "(savol) tug‘dirmoq, ko‘tarmoq"
   },
   {
    "en": "fair",
    "uz": "adolatli"
   },
   {
    "en": "prejudice",
    "uz": "xurofot, noxolis fikr"
   },
   {
    "en": "tool",
    "uz": "vosita, qurol"
   }
  ],
  "marks": [
   {
    "f": "artificial intelligence",
    "uz": "sun’iy intellekt",
    "en": "artificial intelligence"
   },
   {
    "f": "voice assistants",
    "uz": "ovozli yordamchi",
    "en": "voice assistant"
   },
   {
    "f": "science fiction",
    "uz": "ilmiy fantastika",
    "en": "science fiction"
   },
   {
    "f": "for instance",
    "uz": "masalan",
    "en": "for instance"
   },
   {
    "f": "spam filter",
    "uz": "spam filtri",
    "en": "spam filter"
   },
   {
    "f": "prejudices",
    "uz": "xurofot, noxolis fikr",
    "en": "prejudice"
   },
   {
    "f": "decisions",
    "uz": "qaror",
    "en": "decision"
   },
   {
    "f": "confident",
    "uz": "ishonchli, o‘ziga ishongan",
    "en": "confident"
   },
   {
    "f": "noticing",
    "uz": "sezmoq",
    "en": "notice"
   },
   {
    "f": "programs",
    "uz": "dastur",
    "en": "program"
   },
   {
    "f": "decision",
    "uz": "qaror",
    "en": "decision"
   },
   {
    "f": "patterns",
    "uz": "qonuniyat, naqsh",
    "en": "pattern"
   },
   {
    "f": "suggests",
    "uz": "taklif qilmoq",
    "en": "suggest"
   },
   {
    "f": "chatbots",
    "uz": "chatbot",
    "en": "chatbot"
   },
   {
    "f": "program",
    "uz": "dastur",
    "en": "program"
   },
   {
    "f": "unlocks",
    "uz": "qulfdan ochmoq",
    "en": "unlock"
   },
   {
    "f": "sources",
    "uz": "manba",
    "en": "source"
   },
   {
    "f": "notice",
    "uz": "sezmoq",
    "en": "notice"
   },
   {
    "f": "x-rays",
    "uz": "rentgen",
    "en": "X-ray"
   },
   {
    "f": "raises",
    "uz": "(savol) tug‘dirmoq, ko‘tarmoq",
    "en": "raise"
   },
   {
    "f": "fraud",
    "uz": "firibgarlik",
    "en": "fraud"
   },
   {
    "f": "fair",
    "uz": "adolatli",
    "en": "fair"
   },
   {
    "f": "tool",
    "uz": "vosita, qurol",
    "en": "tool"
   }
  ],
  "ideas": [
   {
    "label": "How AI works",
    "text": "it learns patterns from millions of examples."
   },
   {
    "label": "Everyday uses",
    "text": "face unlock, video suggestions, translators, voice assistants, spam filters, fraud detection, X-rays."
   },
   {
    "label": "Problems",
    "text": "chatbots make mistakes confidently; job changes; AI can repeat human prejudices; who is responsible?"
   },
   {
    "label": "Opinion",
    "text": "AI is a tool — people must decide how to use it."
   }
  ],
  "gloss": {
   "many": "ko‘p",
   "people": "odamlar",
   "think": "o‘ylamoq",
   "that": "u; bu; …ki",
   "artificial": "sun’iy",
   "intelligence": "aql-zakovat",
   "or": "yoki",
   "ai": "AI (sun’iy intellekt)",
   "is": "bo‘lmoq (…dir)",
   "something": "nimadir",
   "from": "…dan",
   "science": "fan",
   "fiction": "badiiy adabiyot",
   "films": "film",
   "in": "…da, ichida",
   "fact": "fakt",
   "most": "eng ko‘p; ko‘pchilik",
   "of": "…ning",
   "us": "bizni",
   "use": "ishlatmoq",
   "every": "har bir",
   "day": "kun",
   "without": "…siz",
   "noticing": "sezmoq",
   "it": "u (narsa)",
   "means": "anglatmoq",
   "computer": "kompyuter",
   "programs": "dastur",
   "can": "…a olmoq",
   "do": "qilmoq",
   "tasks": "vazifa",
   "usually": "odatda",
   "need": "kerak bo‘lmoq",
   "human": "inson",
   "such": "shunday",
   "as": "…dek; sifatida",
   "understanding": "tushunmoq",
   "language": "til",
   "recognising": "tanimoq",
   "pictures": "rasm",
   "making": "qilmoq, yasamoq",
   "decisions": "qaror",
   "modern": "zamonaviy",
   "learns": "o‘rganmoq",
   "examples": "misol",
   "for": "uchun",
   "instance": "misol; holat",
   "to": "…ga",
   "recognise": "tanimoq",
   "cats": "mushuk",
   "photos": "surat",
   "a": "bitta, bir (artikl)",
   "program": "dastur",
   "shown": "ko‘rsatilgan",
   "millions": "million",
   "with": "bilan",
   "and": "va",
   "slowly": "sekin",
   "which": "qaysi",
   "patterns": "qonuniyat, naqsh",
   "mean": "anglatmoq",
   "cat": "mushuk",
   "where": "qayerda",
   "we": "biz",
   "meet": "uchrashmoq",
   "when": "qachon; …ganda",
   "your": "sening, sizning",
   "phone": "telefon",
   "unlocks": "qulfdan ochmoq",
   "after": "keyin",
   "seeing": "ko‘rayotgan",
   "face": "yuz; duch kelmoq",
   "video": "video",
   "website": "veb-sayt",
   "suggests": "taklif qilmoq",
   "what": "nima",
   "watch": "tomosha qilmoq",
   "next": "keyingi",
   "has": "ega bo‘lmoq",
   "studied": "o‘qimoq; tadqiqot",
   "you": "sen, siz",
   "other": "boshqa",
   "watched": "tomosha qilmoq",
   "before": "oldin",
   "online": "onlayn, internetda",
   "translators": "tarjimon",
   "voice": "ovoz",
   "assistants": "yordamchi",
   "the": "(aniq artikl)",
   "spam": "spam (keraksiz xabarlar)",
   "filter": "filtr",
   "email": "elektron pochta",
   "all": "hamma, barcha",
   "banks": "bank",
   "notice": "sezmoq",
   "strange": "g‘alati",
   "payments": "to‘lov",
   "may": "…ishi mumkin",
   "be": "bo‘lmoq (…dir)",
   "fraud": "firibgarlik",
   "doctors": "shifokor",
   "look": "qaramoq",
   "signs": "belgi; ishora",
   "illness": "kasallik",
   "x": "(X-ray — rentgen)",
   "rays": "nur",
   "recently": "yaqinda",
   "chatbots": "chatbot",
   "write": "yozmoq",
   "texts": "matn",
   "answer": "javob bermoq; javob",
   "questions": "savol",
   "help": "yordam bermoq; yordam",
   "homework": "uy vazifasi",
   "have": "ega bo‘lmoq",
   "become": "bo‘lib qolmoq",
   "very": "juda",
   "popular": "mashhur, sevimli",
   "they": "ular",
   "useful": "foydali",
   "but": "lekin",
   "also": "ham, shuningdek",
   "make": "qilmoq, yasamoq",
   "mistakes": "xato",
   "sometimes": "ba’zan",
   "give": "bermoq",
   "wrong": "noto‘g‘ri",
   "information": "ma’lumot",
   "confident": "ishonchli, o‘ziga ishongan",
   "way": "yo‘l; usul",
   "why": "nega",
   "experts": "mutaxassis",
   "say": "aytmoq",
   "should": "…ishi kerak",
   "always": "doim",
   "check": "tekshirmoq",
   "important": "muhim",
   "sources": "manba",
   "raises": "(savol) tug‘dirmoq, ko‘tarmoq",
   "serious": "jiddiy",
   "will": "…adi (kelasi zamon)",
   "take": "olmoq",
   "people's": "odamlar",
   "jobs": "ish",
   "some": "ba’zi; biroz",
   "certainly": "albatta",
   "change": "o‘zgarmoq; o‘zgarish",
   "new": "yangi",
   "appear": "ko‘rinmoq",
   "fair": "adolatli",
   "data": "ma’lumotlar",
   "made": "qildi, yasadi",
   "by": "tomonidan; yonida",
   "so": "shuning uchun; shunday",
   "repeat": "takrorlamoq",
   "prejudices": "xurofot, noxolis fikr",
   "who": "kim",
   "responsible": "mas’ul",
   "makes": "qilmoq, yasamoq",
   "decision": "qaror",
   "like": "kabi; yoqtirmoq",
   "technologies": "texnologiya",
   "tool": "vosita, qurol",
   "our": "bizning",
   "lives": "hayot",
   "easier": "oson",
   "safer": "xavfsiz",
   "healthier": "sog‘lom",
   "must": "…ishi shart",
   "decide": "qaror qilmoq",
   "how": "qanday; qancha"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Most people use AI every day without noticing it.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Modern AI usually learns from examples.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Chatbots never give wrong information.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Most doctors use AI every day.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "How does a program learn to recognise cats?",
    "options": [
     "Someone describes cats to it.",
     "It is shown millions of photos with and without cats.",
     "It watches cat videos online."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What do banks use AI for?",
    "options": [
     "to open accounts",
     "to notice strange payments that may be fraud",
     "to print money"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why can AI be unfair?",
    "options": [
     "It is too expensive.",
     "It works too fast.",
     "It learns from data made by people."
    ],
    "answer": 2
   },
   {
    "type": "gap",
    "q": "A video website suggests what to watch ___ .",
    "answer": "next"
   },
   {
    "type": "gap",
    "q": "Check important information from AI in other ___ .",
    "answer": "sources"
   },
   {
    "type": "gap",
    "q": "Like many technologies, AI is a ___ .",
    "answer": "tool"
   }
  ],
  "length": 280
 },
 {
  "n": 11,
  "week": 4,
  "topic": "Work",
  "title": "Working for an app",
  "gapWords": 2,
  "text": [
   "A delivery rider waits outside a restaurant with a big box on his back. A driver picks up a passenger who ordered a car on her phone. Neither of them has a boss in an office. Their \"boss\" is an app. This kind of work is often called the gig economy.",
   "In the gig economy, people do short jobs, or \"gigs\", which they find through an app or a website. Food delivery, taxi services, cleaning, translation and design are common examples. Millions of people around the world now earn some or all of their money in this way.",
   "For many workers, the biggest advantage is freedom. They can choose when to work and for how long. A student can deliver food in the evenings, a parent can work while the children are at school, and someone who has lost a job can start earning quickly. Many apps pay every week, or even every day.",
   "But there are also serious disadvantages. In many countries, gig workers are not employees; they are self-employed. This means they often do not get holiday pay, sick pay or a pension. If they are ill or the app gives them fewer orders, they earn nothing. They also pay for their own bikes, cars, petrol and phones. Delivery riders work in rain, snow and heat, often on busy roads, and accidents happen.",
   "Some workers also say that the app controls them in a hidden way. It decides how much each job pays, and it can give fewer orders to people who refuse jobs or get low ratings from customers.",
   "Because of these problems, some countries are writing new laws to give gig workers more protection, such as a minimum wage and insurance."
  ],
  "words": [
   {
    "en": "delivery rider",
    "uz": "yetkazib beruvchi (velosiped/moped)"
   },
   {
    "en": "passenger",
    "uz": "yo‘lovchi"
   },
   {
    "en": "gig economy",
    "uz": "vaqtinchalik ishlar iqtisodiyoti"
   },
   {
    "en": "translation",
    "uz": "tarjima"
   },
   {
    "en": "freedom",
    "uz": "erkinlik"
   },
   {
    "en": "employee",
    "uz": "xodim (shtatdagi)"
   },
   {
    "en": "self-employed",
    "uz": "o‘zini o‘zi band qilgan"
   },
   {
    "en": "sick pay",
    "uz": "kasallik nafaqasi"
   },
   {
    "en": "pension",
    "uz": "pensiya"
   },
   {
    "en": "order",
    "uz": "buyurtma"
   },
   {
    "en": "control",
    "uz": "nazorat qilmoq"
   },
   {
    "en": "refuse",
    "uz": "rad etmoq"
   },
   {
    "en": "rating",
    "uz": "reyting, baho"
   },
   {
    "en": "protection",
    "uz": "himoya"
   },
   {
    "en": "minimum wage",
    "uz": "eng kam ish haqi"
   },
   {
    "en": "insurance",
    "uz": "sug‘urta"
   }
  ],
  "marks": [
   {
    "f": "delivery riders",
    "uz": "yetkazib beruvchi (velosiped/moped)",
    "en": "delivery rider"
   },
   {
    "f": "delivery rider",
    "uz": "yetkazib beruvchi (velosiped/moped)",
    "en": "delivery rider"
   },
   {
    "f": "self-employed",
    "uz": "o‘zini o‘zi band qilgan",
    "en": "self-employed"
   },
   {
    "f": "minimum wage",
    "uz": "eng kam ish haqi",
    "en": "minimum wage"
   },
   {
    "f": "gig economy",
    "uz": "vaqtinchalik ishlar iqtisodiyoti",
    "en": "gig economy"
   },
   {
    "f": "translation",
    "uz": "tarjima",
    "en": "translation"
   },
   {
    "f": "protection",
    "uz": "himoya",
    "en": "protection"
   },
   {
    "f": "passenger",
    "uz": "yo‘lovchi",
    "en": "passenger"
   },
   {
    "f": "employees",
    "uz": "xodim (shtatdagi)",
    "en": "employee"
   },
   {
    "f": "insurance",
    "uz": "sug‘urta",
    "en": "insurance"
   },
   {
    "f": "sick pay",
    "uz": "kasallik nafaqasi",
    "en": "sick pay"
   },
   {
    "f": "controls",
    "uz": "nazorat qilmoq",
    "en": "control"
   },
   {
    "f": "freedom",
    "uz": "erkinlik",
    "en": "freedom"
   },
   {
    "f": "pension",
    "uz": "pensiya",
    "en": "pension"
   },
   {
    "f": "ordered",
    "uz": "buyurtma",
    "en": "order"
   },
   {
    "f": "ratings",
    "uz": "reyting, baho",
    "en": "rating"
   },
   {
    "f": "orders",
    "uz": "buyurtma",
    "en": "order"
   },
   {
    "f": "refuse",
    "uz": "rad etmoq",
    "en": "refuse"
   }
  ],
  "ideas": [
   {
    "label": "Advantages",
    "text": "freedom to choose when and how long to work; quick start; weekly or daily pay."
   },
   {
    "label": "Disadvantages",
    "text": "no holiday pay, sick pay or pension; workers pay for their own vehicles; dangerous roads; hidden control by the app."
   },
   {
    "label": "Solution",
    "text": "new laws — minimum wage and insurance for gig workers."
   },
   {
    "label": "Essay question",
    "text": "Should companies that use gig workers give them the same rights as employees?"
   }
  ],
  "gloss": {
   "a": "bitta, bir (artikl)",
   "delivery": "yetkazib berish",
   "rider": "haydovchi (velosiped/moped)",
   "waits": "kutmoq",
   "outside": "tashqarida",
   "restaurant": "restoran",
   "with": "bilan",
   "big": "katta",
   "box": "quti",
   "on": "…da, ustida",
   "his": "uning",
   "back": "orqaga; qaytib",
   "driver": "haydovchi",
   "picks": "olib ketmoq",
   "up": "yuqoriga",
   "passenger": "yo‘lovchi",
   "who": "kim",
   "ordered": "buyurtma",
   "car": "mashina",
   "her": "uning; uni (ayol)",
   "phone": "telefon",
   "neither": "ikkalasidan ham hech biri",
   "of": "…ning",
   "them": "ularni",
   "has": "ega bo‘lmoq",
   "boss": "boshliq",
   "in": "…da, ichida",
   "an": "bitta, bir (artikl)",
   "office": "ofis",
   "their": "ularning",
   "is": "bo‘lmoq (…dir)",
   "app": "ilova, dastur",
   "this": "bu",
   "kind": "tur (a kind of — …ning bir turi); mehribon",
   "work": "ishlamoq; ish",
   "often": "tez-tez",
   "called": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "the": "(aniq artikl)",
   "gig": "vaqtinchalik ish",
   "economy": "iqtisodiyot",
   "people": "odamlar",
   "do": "qilmoq",
   "short": "qisqa",
   "jobs": "ish",
   "or": "yoki",
   "gigs": "vaqtinchalik ish",
   "which": "qaysi",
   "they": "ular",
   "find": "topmoq",
   "through": "orqali",
   "website": "veb-sayt",
   "food": "ovqat",
   "taxi": "taksi",
   "services": "xizmat",
   "cleaning": "toza; tozalamoq",
   "translation": "tarjima",
   "and": "va",
   "design": "loyihalashtirmoq / dizayn",
   "are": "bo‘lmoq (…dir)",
   "common": "keng tarqalgan; odatiy",
   "examples": "misol",
   "millions": "million",
   "around": "atrofida",
   "world": "dunyo",
   "now": "hozir",
   "earn": "pul topmoq",
   "some": "ba’zi; biroz",
   "all": "hamma, barcha",
   "money": "pul",
   "way": "yo‘l; usul",
   "for": "uchun",
   "many": "ko‘p",
   "workers": "ishchi",
   "biggest": "katta",
   "advantage": "ustunlik",
   "freedom": "erkinlik",
   "can": "…a olmoq",
   "choose": "tanlamoq",
   "when": "qachon; …ganda",
   "to": "…ga",
   "how": "qanday; qancha",
   "long": "uzun; uzoq",
   "student": "o‘quvchi, talaba",
   "deliver": "yetkazib bermoq",
   "evenings": "kechqurun",
   "parent": "ota-ona",
   "while": "…ayotganda",
   "children": "bolalar",
   "at": "…da",
   "school": "maktab",
   "someone": "kimdir",
   "lost": "yo‘qotdi; adashgan",
   "job": "ish",
   "start": "boshlamoq",
   "earning": "pul topmoq",
   "quickly": "tez",
   "apps": "ilova, dastur",
   "pay": "to‘lamoq",
   "every": "har bir",
   "week": "hafta",
   "even": "hatto",
   "day": "kun",
   "but": "lekin",
   "there": "u yerda; (there is/are) bor",
   "also": "ham, shuningdek",
   "serious": "jiddiy",
   "disadvantages": "kamchilik",
   "countries": "mamlakat",
   "not": "emas",
   "employees": "xodim (shtatdagi)",
   "self": "o‘zi (self-service — o‘z-o‘ziga xizmat)",
   "employed": "ishga olmoq",
   "means": "anglatmoq",
   "get": "olmoq; bo‘lib qolmoq",
   "holiday": "ta’til, bayram",
   "sick": "kasal",
   "pension": "pensiya",
   "if": "agar",
   "ill": "kasal",
   "gives": "bermoq",
   "fewer": "oz",
   "orders": "buyurtma",
   "nothing": "hech narsa",
   "own": "o‘z",
   "bikes": "velosiped",
   "cars": "mashina",
   "petrol": "benzin",
   "phones": "telefon",
   "riders": "haydovchilar (velosiped/moped)",
   "rain": "yomg‘ir",
   "snow": "qor yog‘moq",
   "heat": "issiqlik; isitmoq",
   "busy": "band",
   "roads": "yo‘l",
   "accidents": "tasodifiy hodisa, avariya",
   "happen": "sodir bo‘lmoq",
   "say": "aytmoq",
   "that": "u; bu; …ki",
   "controls": "nazorat qilmoq",
   "hidden": "yashirin",
   "it": "u (narsa)",
   "decides": "qaror qilmoq",
   "much": "ko‘p",
   "each": "har bir",
   "pays": "to‘lamoq",
   "give": "bermoq",
   "refuse": "rad etmoq",
   "low": "past",
   "ratings": "reyting, baho",
   "from": "…dan",
   "customers": "mijoz",
   "because": "chunki",
   "these": "bular",
   "problems": "muammo",
   "writing": "yozmoq",
   "new": "yangi",
   "laws": "qonun",
   "more": "ko‘proq",
   "protection": "himoya",
   "such": "shunday",
   "as": "…dek; sifatida",
   "minimum": "minimal, eng kam",
   "wage": "ish haqi",
   "insurance": "sug‘urta"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Gig workers usually have a boss in an office.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Some apps pay workers every day.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Most gig workers are students.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Gig workers often pay for their own phones and petrol.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "What is the biggest advantage of gig work for many workers?",
    "options": [
     "high pay",
     "freedom to choose when to work",
     "a pension"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What can happen to workers who refuse jobs?",
    "options": [
     "They lose their bikes.",
     "The app can give them fewer orders.",
     "They pay a fine."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What are some countries doing?",
    "options": [
     "closing the apps",
     "writing new laws to protect gig workers",
     "paying riders' petrol"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Short jobs found through an app are called ___ .",
    "answer": "gigs"
   },
   {
    "type": "gap",
    "q": "In many countries, gig workers are ___ , not employees.",
    "answer": "self-employed"
   },
   {
    "type": "gap",
    "q": "Some laws give gig workers a minimum wage and ___ .",
    "answer": "insurance"
   }
  ],
  "length": 286
 },
 {
  "n": 12,
  "week": 4,
  "topic": "Crime",
  "title": "Graffiti: art or crime?",
  "gapWords": 2,
  "text": [
   "In almost every city in the world, you can find graffiti: words and pictures painted on walls, bridges and trains, usually with spray paint. Some people think graffiti is a form of art. Others see it as a crime. Who is right?",
   "Graffiti is very old. People wrote and drew on walls in ancient Egypt and in Roman cities like Pompeii, where you can still read messages that are almost two thousand years old. Modern graffiti started in New York in the 1970s, when young people began to paint their names and large colourful pictures on subway trains.",
   "In most countries, painting on someone else's property without permission is illegal. It is a type of vandalism. Cleaning graffiti costs cities a lot of money every year, and some people say that streets with a lot of graffiti look dirty and feel less safe. Graffiti on historical buildings can cause damage that is very difficult to repair.",
   "However, some graffiti artists have become famous, and their works are sold for huge sums of money. The British artist Banksy is the best-known example. Nobody knows his real name, but his pictures appear on walls around the world, and people travel to see them.",
   "Many cities have now found a middle way. They offer \"legal walls\" where artists can paint without breaking the law. Some cities invite artists to paint huge murals on the sides of buildings. These murals can make grey areas more colourful, attract tourists and give young people a place to show their talent.",
   "So graffiti can be both art and crime. The difference is often permission: the same picture can be a crime on a neighbour's wall and art on a legal one."
  ],
  "words": [
   {
    "en": "graffiti",
    "uz": "graffiti (devorga chizilgan yozuv va rasm)"
   },
   {
    "en": "bridge",
    "uz": "ko‘prik"
   },
   {
    "en": "spray paint",
    "uz": "purkagichli bo‘yoq"
   },
   {
    "en": "art",
    "uz": "san’at"
   },
   {
    "en": "ancient",
    "uz": "qadimiy"
   },
   {
    "en": "Roman",
    "uz": "rimlik"
   },
   {
    "en": "subway",
    "uz": "metro"
   },
   {
    "en": "property",
    "uz": "mulk"
   },
   {
    "en": "permission",
    "uz": "ruxsat"
   },
   {
    "en": "illegal",
    "uz": "noqonuniy"
   },
   {
    "en": "vandalism",
    "uz": "vandalizm (mulkni buzish)"
   },
   {
    "en": "historical",
    "uz": "tarixiy"
   },
   {
    "en": "sum",
    "uz": "summa"
   },
   {
    "en": "mural",
    "uz": "devoriy rasm"
   },
   {
    "en": "attract",
    "uz": "jalb qilmoq"
   },
   {
    "en": "talent",
    "uz": "iste’dod"
   },
   {
    "en": "neighbour",
    "uz": "qo‘shni"
   }
  ],
  "marks": [
   {
    "f": "spray paint",
    "uz": "purkagichli bo‘yoq",
    "en": "spray paint"
   },
   {
    "f": "permission",
    "uz": "ruxsat",
    "en": "permission"
   },
   {
    "f": "historical",
    "uz": "tarixiy",
    "en": "historical"
   },
   {
    "f": "vandalism",
    "uz": "vandalizm (mulkni buzish)",
    "en": "vandalism"
   },
   {
    "f": "neighbour",
    "uz": "qo‘shni",
    "en": "neighbour"
   },
   {
    "f": "graffiti",
    "uz": "graffiti (devorga chizilgan yozuv va rasm)",
    "en": "graffiti"
   },
   {
    "f": "property",
    "uz": "mulk",
    "en": "property"
   },
   {
    "f": "bridges",
    "uz": "ko‘prik",
    "en": "bridge"
   },
   {
    "f": "ancient",
    "uz": "qadimiy",
    "en": "ancient"
   },
   {
    "f": "illegal",
    "uz": "noqonuniy",
    "en": "illegal"
   },
   {
    "f": "attract",
    "uz": "jalb qilmoq",
    "en": "attract"
   },
   {
    "f": "subway",
    "uz": "metro",
    "en": "subway"
   },
   {
    "f": "murals",
    "uz": "devoriy rasm",
    "en": "mural"
   },
   {
    "f": "talent",
    "uz": "iste’dod",
    "en": "talent"
   },
   {
    "f": "roman",
    "uz": "rimlik",
    "en": "Roman"
   },
   {
    "f": "sums",
    "uz": "summa",
    "en": "sum"
   },
   {
    "f": "art",
    "uz": "san’at",
    "en": "art"
   }
  ],
  "ideas": [
   {
    "label": "Against graffiti",
    "text": "illegal without permission (vandalism); cleaning costs; streets look dirty and less safe; damage to historical buildings."
   },
   {
    "label": "For graffiti",
    "text": "some artists are famous (Banksy); murals make grey areas colourful and attract tourists."
   },
   {
    "label": "Solution",
    "text": "legal walls and murals — a place for young people to show their talent."
   },
   {
    "label": "Key point",
    "text": "the difference between art and crime is often permission."
   }
  ],
  "gloss": {
   "in": "…da, ichida",
   "almost": "deyarli",
   "every": "har bir",
   "city": "shahar",
   "the": "(aniq artikl)",
   "world": "dunyo",
   "you": "sen, siz",
   "can": "…a olmoq",
   "find": "topmoq",
   "graffiti": "graffiti (devorga chizilgan yozuv va rasm)",
   "words": "so‘z",
   "and": "va",
   "pictures": "rasm",
   "painted": "bo‘yamoq (rasm)",
   "on": "…da, ustida",
   "walls": "devor",
   "bridges": "ko‘prik",
   "trains": "poyezd",
   "usually": "odatda",
   "with": "bilan",
   "spray": "purkagich",
   "paint": "bo‘yamoq (rasm)",
   "some": "ba’zi; biroz",
   "people": "odamlar",
   "think": "o‘ylamoq",
   "is": "bo‘lmoq (…dir)",
   "a": "bitta, bir (artikl)",
   "form": "shakl; tur",
   "of": "…ning",
   "art": "san’at",
   "others": "boshqa",
   "see": "ko‘rmoq",
   "it": "u (narsa)",
   "as": "…dek; sifatida",
   "crime": "jinoyat",
   "who": "kim",
   "right": "to‘g‘ri; o‘ng",
   "very": "juda",
   "old": "eski; qari",
   "wrote": "yozdi",
   "drew": "chizdi",
   "ancient": "qadimiy",
   "egypt": "Misr",
   "roman": "rimlik",
   "cities": "shahar",
   "like": "kabi; yoqtirmoq",
   "pompeii": "Pompey (qadimgi Rim shahri)",
   "where": "qayerda",
   "still": "hali ham",
   "read": "o‘qimoq",
   "messages": "xabar",
   "that": "u; bu; …ki",
   "are": "bo‘lmoq (…dir)",
   "two": "ikki",
   "thousand": "ming",
   "years": "yil",
   "modern": "zamonaviy",
   "started": "boshlamoq",
   "new": "yangi",
   "york": "(Nyu-)York",
   "s": "(1990s — 1990-yillar)",
   "when": "qachon; …ganda",
   "young": "yosh",
   "began": "boshladi",
   "to": "…ga",
   "their": "ularning",
   "names": "ism",
   "large": "katta",
   "colourful": "rang-barang",
   "subway": "metro",
   "most": "eng ko‘p; ko‘pchilik",
   "countries": "mamlakat",
   "painting": "rasm",
   "someone": "kimdir",
   "else's": "boshqa (someone else — boshqa birov)",
   "property": "mulk",
   "without": "…siz",
   "permission": "ruxsat",
   "illegal": "noqonuniy",
   "type": "tur",
   "vandalism": "vandalizm (mulkni buzish)",
   "cleaning": "toza; tozalamoq",
   "costs": "turmoq (narxda) / narx",
   "lot": "ko‘p (a lot of)",
   "money": "pul",
   "year": "yil",
   "say": "aytmoq",
   "streets": "ko‘cha",
   "look": "qaramoq",
   "dirty": "iflos",
   "feel": "his qilmoq",
   "less": "kamroq",
   "safe": "xavfsiz",
   "historical": "tarixiy",
   "buildings": "bino",
   "cause": "sabab bo‘lmoq / sabab",
   "damage": "zarar",
   "difficult": "qiyin",
   "repair": "ta’mirlamoq",
   "however": "biroq",
   "artists": "rassom; san’atkor",
   "have": "ega bo‘lmoq",
   "become": "bo‘lib qolmoq",
   "famous": "taniqli, mashhur",
   "works": "ishlamoq; ish",
   "sold": "sotildi",
   "for": "uchun",
   "huge": "ulkan",
   "sums": "summa",
   "british": "britaniyalik",
   "artist": "rassom; san’atkor",
   "banksy": "Benksi (ko‘cha rassomi)",
   "best": "eng yaxshi",
   "known": "ma’lum, taniqli",
   "example": "misol",
   "nobody": "hech kim",
   "knows": "bilmoq",
   "his": "uning",
   "real": "haqiqiy",
   "name": "ism",
   "but": "lekin",
   "appear": "ko‘rinmoq",
   "around": "atrofida",
   "travel": "sayohat qilmoq",
   "them": "ularni",
   "many": "ko‘p",
   "now": "hozir",
   "found": "topdi",
   "middle": "o‘rta; markaz",
   "way": "yo‘l; usul",
   "they": "ular",
   "offer": "taklif qilmoq",
   "legal": "qonuniy",
   "breaking": "sinmoq; tanaffus",
   "law": "qonun",
   "invite": "taklif qilmoq",
   "murals": "devoriy rasm",
   "sides": "tomon, jamoa",
   "these": "bular",
   "make": "qilmoq, yasamoq",
   "grey": "kulrang",
   "areas": "hudud, mintaqa",
   "more": "ko‘proq",
   "attract": "jalb qilmoq",
   "tourists": "sayyoh",
   "give": "bermoq",
   "place": "joy",
   "show": "ko‘rsatmoq",
   "talent": "iste’dod",
   "so": "shuning uchun; shunday",
   "be": "bo‘lmoq (…dir)",
   "both": "ikkalasi",
   "difference": "farq",
   "often": "tez-tez",
   "same": "bir xil",
   "picture": "rasm",
   "neighbour's": "qo‘shni",
   "wall": "devor",
   "one": "bir"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "People wrote on walls in ancient Egypt.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Modern graffiti started in London.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Banksy's real name is known by the police.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Some cities invite artists to paint murals.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "Why do some people dislike graffiti?",
    "options": [
     "It is too colourful.",
     "Streets with a lot of graffiti can feel less safe.",
     "It is always expensive art."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What is a \"legal wall\"?",
    "options": [
     "a wall around a city",
     "a place where artists can paint without breaking the law",
     "a wall with laws written on it"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "According to the writer, what is often the difference between art and crime?",
    "options": [
     "the colour",
     "the size",
     "permission"
    ],
    "answer": 2
   },
   {
    "type": "gap",
    "q": "Modern graffiti began on ___ trains in New York.",
    "answer": "subway"
   },
   {
    "type": "gap",
    "q": "Painting on someone else's property without permission is a type of ___ .",
    "answer": "vandalism"
   },
   {
    "type": "gap",
    "q": "Murals can make grey areas more colourful and attract ___ .",
    "answer": "tourists"
   }
  ],
  "length": 285
 },
 {
  "n": 13,
  "week": 5,
  "topic": "Health",
  "title": "Fast food and our health",
  "gapWords": 2,
  "text": [
   "Burgers, fries, pizza and fried chicken are popular all over the world. Fast food is quick, cheap and tasty, and for busy people it seems like a perfect solution. But doctors are worried about how much of it we eat.",
   "Most fast food contains a lot of fat, salt and sugar, and not much fibre or vitamins. A typical meal of a burger, large fries and a sweet drink can contain more than half of the energy an adult needs in a whole day. The portions have also become bigger. In many restaurants, a \"large\" drink today is two or three times bigger than a normal drink was fifty years ago.",
   "Eating this kind of food from time to time is not a problem. The problem starts when it becomes a habit. According to the World Health Organization, the number of people with obesity in the world has more than doubled since 1990. Obesity increases the risk of heart disease, diabetes and some kinds of cancer. Doctors are especially worried because more and more children are overweight.",
   "Why do people eat so much fast food? It is everywhere, it is advertised on TV and online, and it is often cheaper than healthy food. Many people also do not have time or energy to cook after a long day at work.",
   "Some countries have tried to change this. In some places, restaurants must show the number of calories on their menus. Some schools have stopped selling fizzy drinks and crisps. A few countries have taxes on sugary drinks, and in the United Kingdom, a tax made many companies put less sugar in their drinks.",
   "At home, cooking simple meals with vegetables, eggs, beans and rice can be quick and cheap too. And when you do eat fast food, choose a smaller portion and drink water."
  ],
  "words": [
   {
    "en": "fried",
    "uz": "qovurilgan"
   },
   {
    "en": "tasty",
    "uz": "mazali"
   },
   {
    "en": "solution",
    "uz": "yechim"
   },
   {
    "en": "fat",
    "uz": "yog‘"
   },
   {
    "en": "salt",
    "uz": "tuz"
   },
   {
    "en": "vitamin",
    "uz": "vitamin"
   },
   {
    "en": "typical",
    "uz": "odatiy"
   },
   {
    "en": "portion",
    "uz": "porsiya"
   },
   {
    "en": "habit",
    "uz": "odat"
   },
   {
    "en": "obesity",
    "uz": "semizlik"
   },
   {
    "en": "double",
    "uz": "ikki baravar oshmoq"
   },
   {
    "en": "cancer",
    "uz": "saraton"
   },
   {
    "en": "advertise",
    "uz": "reklama qilmoq"
   },
   {
    "en": "calorie",
    "uz": "kaloriya"
   },
   {
    "en": "menu",
    "uz": "menyu"
   },
   {
    "en": "crisps",
    "uz": "chips"
   },
   {
    "en": "tax",
    "uz": "soliq"
   },
   {
    "en": "beans",
    "uz": "loviya"
   }
  ],
  "marks": [
   {
    "f": "advertised",
    "uz": "reklama qilmoq",
    "en": "advertise"
   },
   {
    "f": "solution",
    "uz": "yechim",
    "en": "solution"
   },
   {
    "f": "vitamins",
    "uz": "vitamin",
    "en": "vitamin"
   },
   {
    "f": "portions",
    "uz": "porsiya",
    "en": "portion"
   },
   {
    "f": "calories",
    "uz": "kaloriya",
    "en": "calorie"
   },
   {
    "f": "typical",
    "uz": "odatiy",
    "en": "typical"
   },
   {
    "f": "portion",
    "uz": "porsiya",
    "en": "portion"
   },
   {
    "f": "obesity",
    "uz": "semizlik",
    "en": "obesity"
   },
   {
    "f": "doubled",
    "uz": "ikki baravar oshmoq",
    "en": "double"
   },
   {
    "f": "cancer",
    "uz": "saraton",
    "en": "cancer"
   },
   {
    "f": "crisps",
    "uz": "chips",
    "en": "crisps"
   },
   {
    "f": "fried",
    "uz": "qovurilgan",
    "en": "fried"
   },
   {
    "f": "tasty",
    "uz": "mazali",
    "en": "tasty"
   },
   {
    "f": "habit",
    "uz": "odat",
    "en": "habit"
   },
   {
    "f": "menus",
    "uz": "menyu",
    "en": "menu"
   },
   {
    "f": "taxes",
    "uz": "soliq",
    "en": "tax"
   },
   {
    "f": "beans",
    "uz": "loviya",
    "en": "beans"
   },
   {
    "f": "salt",
    "uz": "tuz",
    "en": "salt"
   },
   {
    "f": "fat",
    "uz": "yog‘",
    "en": "fat"
   },
   {
    "f": "tax",
    "uz": "soliq",
    "en": "tax"
   }
  ],
  "ideas": [
   {
    "label": "Problem",
    "text": "fast food has a lot of fat, salt and sugar; portions are bigger; obesity has more than doubled since 1990."
   },
   {
    "label": "Causes",
    "text": "it is everywhere, advertised, cheap; people have no time to cook."
   },
   {
    "label": "Solutions by governments",
    "text": "calories on menus, no fizzy drinks in schools, taxes on sugary drinks."
   },
   {
    "label": "Personal solutions",
    "text": "simple home cooking; smaller portions; water instead of sweet drinks."
   }
  ],
  "gloss": {
   "burgers": "burger",
   "fries": "kartoshka fri",
   "pizza": "pitsa",
   "and": "va",
   "fried": "qovurilgan",
   "chicken": "tovuq",
   "are": "bo‘lmoq (…dir)",
   "popular": "mashhur, sevimli",
   "all": "hamma, barcha",
   "over": "ustida; …dan ortiq",
   "the": "(aniq artikl)",
   "world": "dunyo",
   "fast": "tez",
   "food": "ovqat",
   "is": "bo‘lmoq (…dir)",
   "quick": "tez",
   "cheap": "arzon",
   "tasty": "mazali",
   "for": "uchun",
   "busy": "band",
   "people": "odamlar",
   "it": "u (narsa)",
   "seems": "ko‘rinmoq",
   "like": "kabi; yoqtirmoq",
   "a": "bitta, bir (artikl)",
   "perfect": "mukammal",
   "solution": "yechim",
   "but": "lekin",
   "doctors": "shifokor",
   "worried": "xavotirlanmoq",
   "about": "haqida; taxminan",
   "how": "qanday; qancha",
   "much": "ko‘p",
   "of": "…ning",
   "we": "biz",
   "eat": "yemoq",
   "most": "eng ko‘p; ko‘pchilik",
   "contains": "tarkibida bo‘lmoq",
   "lot": "ko‘p (a lot of)",
   "fat": "yog‘",
   "salt": "tuz",
   "sugar": "shakar",
   "not": "emas",
   "fibre": "kletchatka (tola)",
   "or": "yoki",
   "vitamins": "vitamin",
   "typical": "odatiy",
   "meal": "ovqatlanish, taom",
   "burger": "burger",
   "large": "katta",
   "sweet": "shirin",
   "drink": "ichmoq",
   "can": "…a olmoq",
   "contain": "tarkibida bo‘lmoq",
   "more": "ko‘proq",
   "than": "…dan (ko‘ra)",
   "half": "yarim",
   "energy": "energiya",
   "an": "bitta, bir (artikl)",
   "adult": "katta yoshli odam",
   "needs": "kerak bo‘lmoq",
   "in": "…da, ichida",
   "whole": "butun",
   "day": "kun",
   "portions": "porsiya",
   "have": "ega bo‘lmoq",
   "also": "ham, shuningdek",
   "become": "bo‘lib qolmoq",
   "bigger": "katta",
   "many": "ko‘p",
   "restaurants": "restoran",
   "today": "bugun",
   "two": "ikki",
   "three": "uch",
   "times": "Tim (ism)",
   "normal": "odatiy; normal",
   "was": "edi",
   "fifty": "ellik",
   "years": "yil",
   "ago": "oldin",
   "eating": "yemoq",
   "this": "bu",
   "kind": "tur (a kind of — …ning bir turi); mehribon",
   "from": "…dan",
   "time": "vaqt; marta",
   "to": "…ga",
   "problem": "muammo",
   "starts": "boshlamoq",
   "when": "qachon; …ganda",
   "becomes": "bo‘lib qolmoq",
   "habit": "odat",
   "according": "(according to — …ga ko‘ra)",
   "health": "sog‘liq",
   "organization": "tashkilot",
   "number": "raqam; son",
   "with": "bilan",
   "obesity": "semizlik",
   "has": "ega bo‘lmoq",
   "doubled": "ikki baravar oshmoq",
   "since": "…dan beri",
   "increases": "oshish",
   "risk": "xavf ostiga qo‘ymoq / xavf, tavakkal",
   "heart": "yurak",
   "disease": "kasallik (tibbiy)",
   "diabetes": "qandli diabet",
   "some": "ba’zi; biroz",
   "kinds": "tur (a kind of — …ning bir turi); mehribon",
   "cancer": "saraton",
   "especially": "ayniqsa",
   "because": "chunki",
   "children": "bolalar",
   "overweight": "ortiqcha vaznli",
   "why": "nega",
   "do": "qilmoq",
   "so": "shuning uchun; shunday",
   "everywhere": "hamma joyda",
   "advertised": "reklama qilmoq",
   "on": "…da, ustida",
   "tv": "televizor",
   "online": "onlayn, internetda",
   "often": "tez-tez",
   "cheaper": "arzon",
   "healthy": "sog‘lom",
   "cook": "ovqat pishirmoq",
   "after": "keyin",
   "long": "uzun; uzoq",
   "at": "…da",
   "work": "ishlamoq; ish",
   "countries": "mamlakat",
   "tried": "harakat qilmoq",
   "change": "o‘zgarmoq; o‘zgarish",
   "places": "joy",
   "must": "…ishi shart",
   "show": "ko‘rsatmoq",
   "calories": "kaloriya",
   "their": "ularning",
   "menus": "menyu",
   "schools": "maktab",
   "stopped": "to‘xtatmoq; to‘xtamoq",
   "selling": "sotish",
   "fizzy": "gazli",
   "drinks": "ichmoq",
   "crisps": "chips",
   "few": "oz",
   "taxes": "soliq",
   "sugary": "shakarli",
   "united": "birlashgan",
   "kingdom": "qirollik",
   "tax": "soliq",
   "made": "qildi, yasadi",
   "companies": "kompaniya",
   "put": "qo‘ymoq",
   "less": "kamroq",
   "home": "uy",
   "cooking": "ovqat pishirmoq",
   "simple": "oddiy",
   "meals": "ovqatlanish, taom",
   "vegetables": "sabzavot",
   "eggs": "tuxum",
   "beans": "loviya",
   "rice": "guruch",
   "be": "bo‘lmoq (…dir)",
   "too": "ham; juda (ortiqcha)",
   "you": "sen, siz",
   "choose": "tanlamoq",
   "smaller": "kichik",
   "portion": "porsiya",
   "water": "suv"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Fast food usually contains a lot of fibre.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Portions in restaurants have become bigger.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Children eat more fast food than adults.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Healthy food is often more expensive than fast food.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "How much energy can one fast-food meal contain?",
    "options": [
     "about a tenth of a day's energy",
     "more than half of a day's energy",
     "the energy for two days"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "When is eating fast food a problem, according to the writer?",
    "options": [
     "always",
     "when it becomes a habit",
     "only for children"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What did a tax in the United Kingdom do?",
    "options": [
     "It closed fast-food restaurants.",
     "It made companies put less sugar in drinks.",
     "It made burgers cheaper."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Obesity increases the risk of heart disease, diabetes and some kinds of ___ .",
    "answer": "cancer"
   },
   {
    "type": "gap",
    "q": "In some places, restaurants must show the number of ___ on their menus.",
    "answer": "calories"
   },
   {
    "type": "gap",
    "q": "When you eat fast food, choose a smaller ___ .",
    "answer": "portion"
   }
  ],
  "length": 303
 },
 {
  "n": 14,
  "week": 5,
  "topic": "Education",
  "title": "Studying abroad",
  "gapWords": 2,
  "text": [
   "Every year, millions of young people leave their home country to study at a university abroad. According to UNESCO, there are now more than six million international students in the world. The most popular countries are the United States, the United Kingdom, Canada, Australia and Germany, but countries like Turkey, Korea and Malaysia are also attracting more students.",
   "Why do students go abroad? Many want a degree from a famous university, which can help them find a good job later. Others want to study a subject that is not taught well in their own country. For many, living abroad is also a chance to improve a foreign language, meet people from all over the world and become more independent.",
   "Studying abroad can change a person. Students learn to cook, manage money and solve problems alone. They learn how people in other cultures think and live. Employers often value these skills.",
   "But it is not always easy. The biggest problem for many students is money. Tuition fees and living costs in some countries are very high, although there are scholarships for good students. Some universities do not charge tuition fees at all; in Germany, for example, most public universities are free. Many students also feel homesick and lonely at first. The food, the weather and the way of teaching can be very different. Some students find it hard to speak in class in a foreign language.",
   "Experts give some advice to students who want to go abroad. Start preparing at least a year before. Improve your English and take the necessary tests. Research scholarships and compare universities carefully. And when you arrive, join clubs and talk to local people, not only to students from your own country."
  ],
  "words": [
   {
    "en": "abroad",
    "uz": "chet elda"
   },
   {
    "en": "international",
    "uz": "xalqaro"
   },
   {
    "en": "attract",
    "uz": "jalb qilmoq"
   },
   {
    "en": "degree",
    "uz": "ilmiy daraja, diplom"
   },
   {
    "en": "independent",
    "uz": "mustaqil"
   },
   {
    "en": "manage",
    "uz": "boshqarmoq, uddalamoq"
   },
   {
    "en": "culture",
    "uz": "madaniyat"
   },
   {
    "en": "employer",
    "uz": "ish beruvchi"
   },
   {
    "en": "value",
    "uz": "qadrlamoq"
   },
   {
    "en": "skill",
    "uz": "ko‘nikma"
   },
   {
    "en": "tuition fee",
    "uz": "o‘qish to‘lovi"
   },
   {
    "en": "living costs",
    "uz": "yashash xarajatlari"
   },
   {
    "en": "scholarship",
    "uz": "grant, stipendiya"
   },
   {
    "en": "charge",
    "uz": "haq olmoq"
   },
   {
    "en": "homesick",
    "uz": "uyini sog‘ingan"
   },
   {
    "en": "necessary",
    "uz": "zarur"
   },
   {
    "en": "compare",
    "uz": "solishtirmoq"
   },
   {
    "en": "join",
    "uz": "qo‘shilmoq"
   }
  ],
  "marks": [
   {
    "f": "international",
    "uz": "xalqaro",
    "en": "international"
   },
   {
    "f": "tuition fees",
    "uz": "o‘qish to‘lovi",
    "en": "tuition fee"
   },
   {
    "f": "living costs",
    "uz": "yashash xarajatlari",
    "en": "living costs"
   },
   {
    "f": "scholarships",
    "uz": "grant, stipendiya",
    "en": "scholarship"
   },
   {
    "f": "independent",
    "uz": "mustaqil",
    "en": "independent"
   },
   {
    "f": "attracting",
    "uz": "jalb qilmoq",
    "en": "attract"
   },
   {
    "f": "employers",
    "uz": "ish beruvchi",
    "en": "employer"
   },
   {
    "f": "necessary",
    "uz": "zarur",
    "en": "necessary"
   },
   {
    "f": "cultures",
    "uz": "madaniyat",
    "en": "culture"
   },
   {
    "f": "homesick",
    "uz": "uyini sog‘ingan",
    "en": "homesick"
   },
   {
    "f": "compare",
    "uz": "solishtirmoq",
    "en": "compare"
   },
   {
    "f": "abroad",
    "uz": "chet elda",
    "en": "abroad"
   },
   {
    "f": "degree",
    "uz": "ilmiy daraja, diplom",
    "en": "degree"
   },
   {
    "f": "manage",
    "uz": "boshqarmoq, uddalamoq",
    "en": "manage"
   },
   {
    "f": "skills",
    "uz": "ko‘nikma",
    "en": "skill"
   },
   {
    "f": "charge",
    "uz": "haq olmoq",
    "en": "charge"
   },
   {
    "f": "value",
    "uz": "qadrlamoq",
    "en": "value"
   },
   {
    "f": "join",
    "uz": "qo‘shilmoq",
    "en": "join"
   }
  ],
  "ideas": [
   {
    "label": "Reasons",
    "text": "a famous degree, better jobs, subjects not taught at home, a foreign language, independence."
   },
   {
    "label": "Benefits",
    "text": "life skills (cooking, money, problem-solving), understanding other cultures; employers value them."
   },
   {
    "label": "Problems",
    "text": "high tuition fees and living costs, homesickness, loneliness, a different way of teaching."
   },
   {
    "label": "Advice",
    "text": "prepare a year before, improve English, research scholarships, talk to local people."
   }
  ],
  "gloss": {
   "every": "har bir",
   "year": "yil",
   "millions": "million",
   "of": "…ning",
   "young": "yosh",
   "people": "odamlar",
   "leave": "qoldirmoq; ketmoq",
   "their": "ularning",
   "home": "uy",
   "country": "mamlakat",
   "to": "…ga",
   "study": "o‘qimoq; tadqiqot",
   "at": "…da",
   "a": "bitta, bir (artikl)",
   "university": "universitet",
   "abroad": "chet elda",
   "according": "(according to — …ga ko‘ra)",
   "unesco": "YuNESKO",
   "there": "u yerda; (there is/are) bor",
   "are": "bo‘lmoq (…dir)",
   "now": "hozir",
   "more": "ko‘proq",
   "than": "…dan (ko‘ra)",
   "six": "olti",
   "million": "million",
   "international": "xalqaro",
   "students": "o‘quvchi, talaba",
   "in": "…da, ichida",
   "the": "(aniq artikl)",
   "world": "dunyo",
   "most": "eng ko‘p; ko‘pchilik",
   "popular": "mashhur, sevimli",
   "countries": "mamlakat",
   "united": "birlashgan",
   "states": "shtat; davlat",
   "kingdom": "qirollik",
   "canada": "Kanada",
   "australia": "Avstraliya",
   "and": "va",
   "germany": "Germaniya",
   "but": "lekin",
   "like": "kabi; yoqtirmoq",
   "turkey": "Turkiya",
   "korea": "Koreya",
   "malaysia": "Malayziya",
   "also": "ham, shuningdek",
   "attracting": "jalb qilmoq",
   "why": "nega",
   "do": "qilmoq",
   "go": "bormoq",
   "many": "ko‘p",
   "want": "xohlamoq",
   "degree": "ilmiy daraja, diplom",
   "from": "…dan",
   "famous": "taniqli, mashhur",
   "which": "qaysi",
   "can": "…a olmoq",
   "help": "yordam bermoq; yordam",
   "them": "ularni",
   "find": "topmoq",
   "good": "yaxshi",
   "job": "ish",
   "later": "keyinroq",
   "others": "boshqa",
   "subject": "fan, mavzu",
   "that": "u; bu; …ki",
   "is": "bo‘lmoq (…dir)",
   "not": "emas",
   "taught": "o‘rgatdi",
   "well": "yaxshi",
   "own": "o‘z",
   "for": "uchun",
   "living": "yashamoq",
   "chance": "imkoniyat",
   "improve": "yaxshilamoq",
   "foreign": "chet elga oid",
   "language": "til",
   "meet": "uchrashmoq",
   "all": "hamma, barcha",
   "over": "ustida; …dan ortiq",
   "become": "bo‘lib qolmoq",
   "independent": "mustaqil",
   "studying": "o‘qimoq; tadqiqot",
   "change": "o‘zgarmoq; o‘zgarish",
   "person": "odam, shaxs",
   "learn": "o‘rganmoq",
   "cook": "ovqat pishirmoq",
   "manage": "boshqarmoq, uddalamoq",
   "money": "pul",
   "solve": "hal qilmoq",
   "problems": "muammo",
   "alone": "yolg‘iz",
   "they": "ular",
   "how": "qanday; qancha",
   "other": "boshqa",
   "cultures": "madaniyat",
   "think": "o‘ylamoq",
   "live": "yashamoq",
   "employers": "ish beruvchi",
   "often": "tez-tez",
   "value": "qadrlamoq",
   "these": "bular",
   "skills": "ko‘nikma",
   "it": "u (narsa)",
   "always": "doim",
   "easy": "oson",
   "biggest": "katta",
   "problem": "muammo",
   "tuition": "o‘qitish, ta’lim",
   "fees": "to‘lov, haq",
   "costs": "turmoq (narxda) / narx",
   "some": "ba’zi; biroz",
   "very": "juda",
   "high": "baland",
   "although": "garchi",
   "scholarships": "grant, stipendiya",
   "universities": "universitet",
   "charge": "haq olmoq",
   "example": "misol",
   "public": "jamoatchilik; ommaviy",
   "free": "bepul; bo‘sh",
   "feel": "his qilmoq",
   "homesick": "uyini sog‘ingan",
   "lonely": "yolg‘iz, tanho",
   "first": "birinchi; avval",
   "food": "ovqat",
   "weather": "ob-havo",
   "way": "yo‘l; usul",
   "teaching": "o‘rgatmoq",
   "be": "bo‘lmoq (…dir)",
   "different": "turli; farqli",
   "hard": "qiyin; qattiq",
   "speak": "gapirmoq",
   "class": "sinf; dars",
   "experts": "mutaxassis",
   "give": "bermoq",
   "advice": "maslahat",
   "who": "kim",
   "start": "boshlamoq",
   "preparing": "tayyorlamoq",
   "least": "eng kami",
   "before": "oldin",
   "your": "sening, sizning",
   "english": "ingliz (tili)",
   "take": "olmoq",
   "necessary": "zarur",
   "tests": "test, sinov",
   "research": "tadqiqot",
   "compare": "solishtirmoq",
   "carefully": "ehtiyotkorlik bilan",
   "when": "qachon; …ganda",
   "you": "sen, siz",
   "arrive": "yetib kelmoq",
   "join": "qo‘shilmoq",
   "clubs": "klub, jamiyat",
   "talk": "gaplashmoq",
   "local": "mahalliy",
   "only": "faqat"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "There are more than six million international students in the world.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Most international students study in Canada.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Most public universities in Germany do not charge tuition fees.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "All international students find it easy to speak in class.",
    "answer": "F"
   },
   {
    "type": "mc",
    "q": "Why do employers often like people who studied abroad?",
    "options": [
     "They have more money.",
     "They have useful skills like solving problems alone.",
     "They speak only English."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What is the biggest problem for many students?",
    "options": [
     "the food",
     "money",
     "the exams"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What do experts advise students to do when they arrive?",
    "options": [
     "Talk only to students from home.",
     "Join clubs and talk to local people.",
     "Stay in their room."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Many students feel ___ and lonely at first.",
    "answer": "homesick"
   },
   {
    "type": "gap",
    "q": "There are ___ for good students.",
    "answer": "scholarships"
   },
   {
    "type": "gap",
    "q": "Start preparing at least a ___ before.",
    "answer": "year"
   }
  ],
  "length": 286
 },
 {
  "n": 15,
  "week": 5,
  "topic": "Environment",
  "title": "Power from the sun and the wind",
  "gapWords": 2,
  "text": [
   "For more than a hundred years, most of the world's electricity has come from burning coal, oil and gas. These fossil fuels are cheap and reliable, but they have a serious problem: when they burn, they produce carbon dioxide, the main gas that is warming our planet. That is why many countries are now turning to renewable energy, especially solar and wind power.",
   "Solar panels turn sunlight directly into electricity. They can be put on the roofs of houses or built in huge solar farms in deserts. Wind turbines use the wind to turn large blades, which drive a generator. Both sources produce almost no pollution while they work, and the sun and the wind will never run out.",
   "The price of solar and wind power has fallen dramatically. In the last ten years, solar electricity has become many times cheaper, and in many places it is now the cheapest way to make new electricity. Countries with a lot of sunshine have a big advantage. Uzbekistan, for example, has more than three hundred sunny days a year in many regions, and the country is building large solar power stations and wind farms.",
   "But renewable energy also has challenges. The sun does not shine at night, and the wind does not always blow. To have electricity all the time, countries need ways to store energy, such as large batteries, and better electricity networks that can move power from one region to another. Solar and wind farms also need a lot of land, and some people do not like how wind turbines look or sound.",
   "Even so, experts agree that the future of electricity is renewable. The question is not whether the world will change, but how fast."
  ],
  "words": [
   {
    "en": "fossil fuel",
    "uz": "qazilma yoqilg‘i"
   },
   {
    "en": "reliable",
    "uz": "ishonchli"
   },
   {
    "en": "produce",
    "uz": "ishlab chiqarmoq"
   },
   {
    "en": "warm",
    "uz": "isitmoq"
   },
   {
    "en": "renewable",
    "uz": "qayta tiklanadigan"
   },
   {
    "en": "solar panel",
    "uz": "quyosh paneli"
   },
   {
    "en": "directly",
    "uz": "bevosita"
   },
   {
    "en": "roof",
    "uz": "tom"
   },
   {
    "en": "wind turbine",
    "uz": "shamol turbinasi"
   },
   {
    "en": "blade",
    "uz": "parrak"
   },
   {
    "en": "generator",
    "uz": "generator"
   },
   {
    "en": "run out",
    "uz": "tugab qolmoq"
   },
   {
    "en": "dramatically",
    "uz": "keskin"
   },
   {
    "en": "sunshine",
    "uz": "quyosh nuri"
   },
   {
    "en": "challenge",
    "uz": "qiyinchilik"
   },
   {
    "en": "shine",
    "uz": "porlamoq"
   },
   {
    "en": "blow",
    "uz": "esmoq"
   },
   {
    "en": "store",
    "uz": "saqlamoq"
   },
   {
    "en": "network",
    "uz": "tarmoq"
   }
  ],
  "marks": [
   {
    "f": "wind turbines",
    "uz": "shamol turbinasi",
    "en": "wind turbine"
   },
   {
    "f": "fossil fuels",
    "uz": "qazilma yoqilg‘i",
    "en": "fossil fuel"
   },
   {
    "f": "solar panels",
    "uz": "quyosh paneli",
    "en": "solar panel"
   },
   {
    "f": "dramatically",
    "uz": "keskin",
    "en": "dramatically"
   },
   {
    "f": "challenges",
    "uz": "qiyinchilik",
    "en": "challenge"
   },
   {
    "f": "renewable",
    "uz": "qayta tiklanadigan",
    "en": "renewable"
   },
   {
    "f": "generator",
    "uz": "generator",
    "en": "generator"
   },
   {
    "f": "reliable",
    "uz": "ishonchli",
    "en": "reliable"
   },
   {
    "f": "directly",
    "uz": "bevosita",
    "en": "directly"
   },
   {
    "f": "sunshine",
    "uz": "quyosh nuri",
    "en": "sunshine"
   },
   {
    "f": "networks",
    "uz": "tarmoq",
    "en": "network"
   },
   {
    "f": "produce",
    "uz": "ishlab chiqarmoq",
    "en": "produce"
   },
   {
    "f": "warming",
    "uz": "isitmoq",
    "en": "warm"
   },
   {
    "f": "run out",
    "uz": "tugab qolmoq",
    "en": "run out"
   },
   {
    "f": "blades",
    "uz": "parrak",
    "en": "blade"
   },
   {
    "f": "roofs",
    "uz": "tom",
    "en": "roof"
   },
   {
    "f": "shine",
    "uz": "porlamoq",
    "en": "shine"
   },
   {
    "f": "store",
    "uz": "saqlamoq",
    "en": "store"
   },
   {
    "f": "blow",
    "uz": "esmoq",
    "en": "blow"
   }
  ],
  "ideas": [
   {
    "label": "Problem",
    "text": "fossil fuels produce carbon dioxide, which warms the planet."
   },
   {
    "label": "Advantages of renewables",
    "text": "almost no pollution, never run out, now very cheap; sunny countries like Uzbekistan have an advantage."
   },
   {
    "label": "Challenges",
    "text": "no sun at night, no wind sometimes, energy storage, networks, land, looks and noise of turbines."
   },
   {
    "label": "Opinion",
    "text": "The future of electricity is renewable; the question is how fast."
   }
  ],
  "gloss": {
   "for": "uchun",
   "more": "ko‘proq",
   "than": "…dan (ko‘ra)",
   "a": "bitta, bir (artikl)",
   "hundred": "yuz",
   "years": "yil",
   "most": "eng ko‘p; ko‘pchilik",
   "of": "…ning",
   "the": "(aniq artikl)",
   "world's": "dunyo",
   "electricity": "elektr energiyasi",
   "has": "ega bo‘lmoq",
   "come": "kelmoq",
   "from": "…dan",
   "burning": "yoqmoq; kuymoq",
   "coal": "ko‘mir",
   "oil": "neft; yog‘",
   "and": "va",
   "gas": "gaz",
   "these": "bular",
   "fossil": "fosil; qazilma qoldiq",
   "fuels": "yoqilg‘i",
   "are": "bo‘lmoq (…dir)",
   "cheap": "arzon",
   "reliable": "ishonchli",
   "but": "lekin",
   "they": "ular",
   "have": "ega bo‘lmoq",
   "serious": "jiddiy",
   "problem": "muammo",
   "when": "qachon; …ganda",
   "burn": "yoqmoq; kuymoq",
   "produce": "ishlab chiqarmoq",
   "carbon": "uglerod",
   "dioxide": "dioksid",
   "main": "asosiy",
   "that": "u; bu; …ki",
   "is": "bo‘lmoq (…dir)",
   "warming": "isitmoq",
   "our": "bizning",
   "planet": "sayyora",
   "why": "nega",
   "many": "ko‘p",
   "countries": "mamlakat",
   "now": "hozir",
   "turning": "burilmoq (turn off — o‘chirmoq)",
   "to": "…ga",
   "renewable": "qayta tiklanadigan",
   "energy": "energiya",
   "especially": "ayniqsa",
   "solar": "quyoshga oid",
   "wind": "shamol",
   "power": "kuch, hokimiyat",
   "panels": "panel",
   "turn": "burilmoq (turn off — o‘chirmoq)",
   "sunlight": "quyosh nuri",
   "directly": "bevosita",
   "into": "ichiga",
   "can": "…a olmoq",
   "be": "bo‘lmoq (…dir)",
   "put": "qo‘ymoq",
   "on": "…da, ustida",
   "roofs": "tom",
   "houses": "uy",
   "or": "yoki",
   "built": "qurdi",
   "in": "…da, ichida",
   "huge": "ulkan",
   "farms": "ferma",
   "deserts": "cho‘l",
   "turbines": "turbina",
   "use": "ishlatmoq",
   "large": "katta",
   "blades": "parrak",
   "which": "qaysi",
   "drive": "(mashina) haydamoq",
   "generator": "generator",
   "both": "ikkalasi",
   "sources": "manba",
   "almost": "deyarli",
   "no": "yo‘q; hech",
   "pollution": "ifloslanish",
   "while": "…ayotganda",
   "work": "ishlamoq; ish",
   "sun": "quyosh",
   "will": "…adi (kelasi zamon)",
   "never": "hech qachon",
   "run": "yugurmoq",
   "out": "tashqariga",
   "price": "narx",
   "fallen": "tushgan, pasaygan",
   "dramatically": "keskin",
   "last": "oxirgi",
   "ten": "o‘n",
   "become": "bo‘lib qolmoq",
   "times": "Tim (ism)",
   "cheaper": "arzon",
   "places": "joy",
   "it": "u (narsa)",
   "cheapest": "arzon",
   "way": "yo‘l; usul",
   "make": "qilmoq, yasamoq",
   "new": "yangi",
   "with": "bilan",
   "lot": "ko‘p (a lot of)",
   "sunshine": "quyosh nuri",
   "big": "katta",
   "advantage": "ustunlik",
   "uzbekistan": "O‘zbekiston",
   "example": "misol",
   "three": "uch",
   "sunny": "quyoshli",
   "days": "kun",
   "year": "yil",
   "regions": "hudud, mintaqa",
   "country": "mamlakat",
   "building": "bino",
   "stations": "stantsiya",
   "also": "ham, shuningdek",
   "challenges": "qiyinchilik",
   "does": "qilmoq",
   "not": "emas",
   "shine": "porlamoq",
   "at": "…da",
   "night": "tun, kecha",
   "always": "doim",
   "blow": "esmoq",
   "all": "hamma, barcha",
   "time": "vaqt; marta",
   "need": "kerak bo‘lmoq",
   "ways": "yo‘l; usul",
   "store": "saqlamoq",
   "such": "shunday",
   "as": "…dek; sifatida",
   "batteries": "batareya",
   "better": "yaxshiroq",
   "networks": "tarmoq",
   "move": "harakatlanmoq; ko‘chmoq",
   "one": "bir",
   "region": "hudud, mintaqa",
   "another": "boshqa bir",
   "land": "yer, quruqlik",
   "some": "ba’zi; biroz",
   "people": "odamlar",
   "do": "qilmoq",
   "like": "kabi; yoqtirmoq",
   "how": "qanday; qancha",
   "look": "qaramoq",
   "sound": "ovoz",
   "even": "hatto",
   "so": "shuning uchun; shunday",
   "experts": "mutaxassis",
   "agree": "rozi bo‘lmoq",
   "future": "kelajak",
   "question": "savol",
   "whether": "...mi yoki yo‘qmi",
   "world": "dunyo",
   "change": "o‘zgarmoq; o‘zgarish",
   "fast": "tez"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Fossil fuels produce carbon dioxide when they burn.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Solar electricity has become more expensive in the last ten years.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Wind power is cheaper than solar power in Uzbekistan.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Many regions of Uzbekistan have more than three hundred sunny days a year.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "How do wind turbines make electricity?",
    "options": [
     "They store sunlight.",
     "The wind turns blades, which drive a generator.",
     "They burn gas."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why do countries need ways to store energy?",
    "options": [
     "Batteries are cheap.",
     "The sun does not shine at night and the wind does not always blow.",
     "People use less electricity at night."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What do experts agree about?",
    "options": [
     "Fossil fuels are the future.",
     "The future of electricity is renewable.",
     "Wind turbines are ugly."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Solar panels can be put on the ___ of houses.",
    "answer": "roofs"
   },
   {
    "type": "gap",
    "q": "The sun and the wind will never ___ .",
    "answer": "run out"
   },
   {
    "type": "gap",
    "q": "Countries need better electricity ___ to move power between regions.",
    "answer": "networks"
   }
  ],
  "length": 286
 },
 {
  "n": 16,
  "week": 6,
  "topic": "Technology",
  "title": "Social media and teenagers",
  "gapWords": 2,
  "text": [
   "Most teenagers today have at least one social media account. They share photos, watch short videos, follow celebrities and chat with friends. Some spend more than three or four hours a day on these apps. Is this good or bad for them?",
   "Social media has real benefits. It helps teenagers stay in touch with friends and family, even when they live far away. Young people who feel different or alone, for example because of an illness or an unusual hobby, can find others like them. Social media can also be a place to learn, to show creative work like drawings or music, and to find out about the world.",
   "However, many doctors and psychologists are worried. Social media apps are designed to keep people scrolling for as long as possible. Notifications, likes and endless feeds make it hard to stop. Heavy use can take time away from sleep, homework, sport and face-to-face friendships.",
   "Another problem is comparison. On social media, people usually post only the best moments of their lives and photos that have been edited to look perfect. Some teenagers compare themselves with these images and start to feel bad about their bodies or their lives. Research suggests that very heavy users, especially girls, are more likely to feel anxious or unhappy, although scientists still argue about how strong this link is.",
   "Some countries are now discussing age limits for social media, and many apps have added tools to limit screen time. Experts suggest some simple rules: turn off notifications, keep the phone out of the bedroom at night, and follow accounts that make you feel good, not bad. Most importantly, remember that what you see online is not the whole story."
  ],
  "words": [
   {
    "en": "account",
    "uz": "akkaunt, hisob"
   },
   {
    "en": "share",
    "uz": "ulashmoq"
   },
   {
    "en": "celebrity",
    "uz": "mashhur shaxs"
   },
   {
    "en": "chat",
    "uz": "yozishmoq"
   },
   {
    "en": "benefit",
    "uz": "foyda"
   },
   {
    "en": "stay in touch",
    "uz": "aloqada bo‘lmoq"
   },
   {
    "en": "unusual",
    "uz": "g‘ayrioddiy"
   },
   {
    "en": "creative",
    "uz": "ijodiy"
   },
   {
    "en": "designed",
    "uz": "mo‘ljallangan, loyihalangan"
   },
   {
    "en": "scroll",
    "uz": "aylantirmoq (ekranni)"
   },
   {
    "en": "notification",
    "uz": "bildirishnoma"
   },
   {
    "en": "endless",
    "uz": "cheksiz"
   },
   {
    "en": "feed",
    "uz": "lenta (ijtimoiy tarmoqda)"
   },
   {
    "en": "comparison",
    "uz": "solishtirish"
   },
   {
    "en": "edit",
    "uz": "tahrirlamoq"
   },
   {
    "en": "image",
    "uz": "tasvir"
   },
   {
    "en": "anxious",
    "uz": "xavotirli"
   },
   {
    "en": "link",
    "uz": "bog‘liqlik"
   },
   {
    "en": "limit",
    "uz": "chegara; cheklamoq"
   }
  ],
  "marks": [
   {
    "f": "stay in touch",
    "uz": "aloqada bo‘lmoq",
    "en": "stay in touch"
   },
   {
    "f": "notifications",
    "uz": "bildirishnoma",
    "en": "notification"
   },
   {
    "f": "celebrities",
    "uz": "mashhur shaxs",
    "en": "celebrity"
   },
   {
    "f": "comparison",
    "uz": "solishtirish",
    "en": "comparison"
   },
   {
    "f": "scrolling",
    "uz": "aylantirmoq (ekranni)",
    "en": "scroll"
   },
   {
    "f": "accounts",
    "uz": "akkaunt, hisob",
    "en": "account"
   },
   {
    "f": "benefits",
    "uz": "foyda",
    "en": "benefit"
   },
   {
    "f": "creative",
    "uz": "ijodiy",
    "en": "creative"
   },
   {
    "f": "designed",
    "uz": "mo‘ljallangan, loyihalangan",
    "en": "designed"
   },
   {
    "f": "account",
    "uz": "akkaunt, hisob",
    "en": "account"
   },
   {
    "f": "unusual",
    "uz": "g‘ayrioddiy",
    "en": "unusual"
   },
   {
    "f": "endless",
    "uz": "cheksiz",
    "en": "endless"
   },
   {
    "f": "anxious",
    "uz": "xavotirli",
    "en": "anxious"
   },
   {
    "f": "edited",
    "uz": "tahrirlamoq",
    "en": "edit"
   },
   {
    "f": "images",
    "uz": "tasvir",
    "en": "image"
   },
   {
    "f": "limits",
    "uz": "chegara; cheklamoq",
    "en": "limit"
   },
   {
    "f": "share",
    "uz": "ulashmoq",
    "en": "share"
   },
   {
    "f": "feeds",
    "uz": "lenta (ijtimoiy tarmoqda)",
    "en": "feed"
   },
   {
    "f": "limit",
    "uz": "chegara; cheklamoq",
    "en": "limit"
   },
   {
    "f": "chat",
    "uz": "yozishmoq",
    "en": "chat"
   },
   {
    "f": "link",
    "uz": "bog‘liqlik",
    "en": "link"
   }
  ],
  "ideas": [
   {
    "label": "Benefits",
    "text": "staying in touch, finding people like you, creative work, learning."
   },
   {
    "label": "Problems",
    "text": "apps designed to keep you scrolling; less sleep, homework and sport; comparison with perfect images; anxiety."
   },
   {
    "label": "Solutions",
    "text": "age limits, screen-time tools; turn off notifications, no phone in the bedroom, follow positive accounts."
   },
   {
    "label": "Essay question",
    "text": "Should there be an age limit for social media?"
   }
  ],
  "gloss": {
   "most": "eng ko‘p; ko‘pchilik",
   "teenagers": "o‘smir",
   "today": "bugun",
   "have": "ega bo‘lmoq",
   "at": "…da",
   "least": "eng kami",
   "one": "bir",
   "social": "ijtimoiy",
   "media": "ommaviy axborot vositalari",
   "account": "akkaunt, hisob",
   "they": "ular",
   "share": "ulashmoq",
   "photos": "surat",
   "watch": "tomosha qilmoq",
   "short": "qisqa",
   "videos": "video",
   "follow": "ergashmoq; kuzatmoq",
   "celebrities": "mashhur shaxs",
   "and": "va",
   "chat": "yozishmoq",
   "with": "bilan",
   "friends": "do‘st",
   "some": "ba’zi; biroz",
   "spend": "sarflamoq",
   "more": "ko‘proq",
   "than": "…dan (ko‘ra)",
   "three": "uch",
   "or": "yoki",
   "four": "to‘rt",
   "hours": "soat",
   "a": "bitta, bir (artikl)",
   "day": "kun",
   "on": "…da, ustida",
   "these": "bular",
   "apps": "ilova, dastur",
   "is": "bo‘lmoq (…dir)",
   "this": "bu",
   "good": "yaxshi",
   "bad": "yomon",
   "for": "uchun",
   "them": "ularni",
   "has": "ega bo‘lmoq",
   "real": "haqiqiy",
   "benefits": "foyda",
   "it": "u (narsa)",
   "helps": "yordam bermoq; yordam",
   "stay": "turmoq, qolmoq",
   "in": "…da, ichida",
   "touch": "tegmoq",
   "family": "oila",
   "even": "hatto",
   "when": "qachon; …ganda",
   "live": "yashamoq",
   "far": "uzoq",
   "away": "uzoqqa",
   "young": "yosh",
   "people": "odamlar",
   "who": "kim",
   "feel": "his qilmoq",
   "different": "turli; farqli",
   "alone": "yolg‘iz",
   "example": "misol",
   "because": "chunki",
   "of": "…ning",
   "an": "bitta, bir (artikl)",
   "illness": "kasallik",
   "unusual": "g‘ayrioddiy",
   "hobby": "sevimli mashg‘ulot",
   "can": "…a olmoq",
   "find": "topmoq",
   "others": "boshqa",
   "like": "kabi; yoqtirmoq",
   "also": "ham, shuningdek",
   "be": "bo‘lmoq (…dir)",
   "place": "joy",
   "to": "…ga",
   "learn": "o‘rganmoq",
   "show": "ko‘rsatmoq",
   "creative": "ijodiy",
   "work": "ishlamoq; ish",
   "drawings": "rasm",
   "music": "musiqa",
   "out": "tashqariga",
   "about": "haqida; taxminan",
   "the": "(aniq artikl)",
   "world": "dunyo",
   "however": "biroq",
   "many": "ko‘p",
   "doctors": "shifokor",
   "psychologists": "psixolog",
   "are": "bo‘lmoq (…dir)",
   "worried": "xavotirlanmoq",
   "designed": "mo‘ljallangan, loyihalangan",
   "keep": "saqlamoq",
   "scrolling": "aylantirmoq (ekranni)",
   "as": "…dek; sifatida",
   "long": "uzun; uzoq",
   "possible": "mumkin",
   "notifications": "bildirishnoma",
   "likes": "kabi; yoqtirmoq",
   "endless": "cheksiz",
   "feeds": "lenta (ijtimoiy tarmoqda)",
   "make": "qilmoq, yasamoq",
   "hard": "qiyin; qattiq",
   "stop": "to‘xtatmoq; to‘xtamoq",
   "heavy": "og‘ir",
   "use": "ishlatmoq",
   "take": "olmoq",
   "time": "vaqt; marta",
   "from": "…dan",
   "sleep": "uxlamoq; uyqu",
   "homework": "uy vazifasi",
   "sport": "sport",
   "face": "yuz; duch kelmoq",
   "friendships": "do‘stlik",
   "another": "boshqa bir",
   "problem": "muammo",
   "comparison": "solishtirish",
   "usually": "odatda",
   "post": "post; joylashtirmoq",
   "only": "faqat",
   "best": "eng yaxshi",
   "moments": "lahza; bir zum",
   "their": "ularning",
   "lives": "hayot",
   "that": "u; bu; …ki",
   "been": "bo‘lgan",
   "edited": "tahrirlamoq",
   "look": "qaramoq",
   "perfect": "mukammal",
   "compare": "solishtirmoq",
   "themselves": "o‘zlarini",
   "images": "tasvir",
   "start": "boshlamoq",
   "bodies": "tana",
   "research": "tadqiqot",
   "suggests": "taklif qilmoq",
   "very": "juda",
   "users": "foydalanuvchi",
   "especially": "ayniqsa",
   "girls": "qiz bola",
   "likely": "ehtimol",
   "anxious": "xavotirli",
   "unhappy": "baxtsiz, xafa",
   "although": "garchi",
   "scientists": "olim",
   "still": "hali ham",
   "argue": "bahslashmoq",
   "how": "qanday; qancha",
   "strong": "kuchli",
   "link": "bog‘liqlik",
   "countries": "mamlakat",
   "now": "hozir",
   "discussing": "muhokama qilmoq",
   "age": "yosh",
   "limits": "chegara; cheklamoq",
   "added": "qo‘shmoq",
   "tools": "asbob",
   "limit": "chegara; cheklamoq",
   "screen": "ekran",
   "experts": "mutaxassis",
   "suggest": "taklif qilmoq",
   "simple": "oddiy",
   "rules": "qoida",
   "turn": "burilmoq (turn off — o‘chirmoq)",
   "off": "(o‘chiq)",
   "phone": "telefon",
   "bedroom": "yotoq xona",
   "night": "tun, kecha",
   "accounts": "akkaunt, hisob",
   "you": "sen, siz",
   "not": "emas",
   "importantly": "muhim",
   "remember": "eslamoq",
   "what": "nima",
   "see": "ko‘rmoq",
   "online": "onlayn, internetda",
   "whole": "butun",
   "story": "hikoya"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Some teenagers spend more than three or four hours a day on social media.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Social media can help lonely teenagers find people like them.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "All scientists agree that social media makes girls unhappy.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Most teenagers turn off their notifications.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "Why is it hard to stop using social media apps?",
    "options": [
     "They are very expensive.",
     "They are designed to keep people scrolling.",
     "Friends ask you to use them."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why do some teenagers feel bad about their lives?",
    "options": [
     "They have no friends online.",
     "They compare themselves with perfect images.",
     "They do too much sport."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Which is one of the experts' rules?",
    "options": [
     "Use the phone in bed.",
     "Keep the phone out of the bedroom at night.",
     "Follow more celebrities."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Social media helps teenagers stay in ___ with friends and family.",
    "answer": "touch"
   },
   {
    "type": "gap",
    "q": "People usually post only the best ___ of their lives.",
    "answer": "moments"
   },
   {
    "type": "gap",
    "q": "What you see online is not the whole ___ .",
    "answer": "story"
   }
  ],
  "length": 285
 },
 {
  "n": 17,
  "week": 6,
  "topic": "Work",
  "title": "Starting your own business",
  "gapWords": 2,
  "text": [
   "Many young people dream of being their own boss. Instead of working for a company, they want to start a business: a café, an online shop, a design studio or an app. In many countries, small businesses are the biggest source of new jobs.",
   "Starting a business has clear attractions. You can work on something you love, make your own decisions and, if things go well, earn much more than in a normal job. Successful entrepreneurs often say that the freedom is the best part.",
   "But the risks are real. Many new businesses close within their first few years. The most common reasons are simple: there are not enough customers, the money runs out, or the owners did not plan well. Running a business also means long hours. In the first years, many owners work evenings and weekends and take very little money for themselves.",
   "So how can you improve your chances? Business advisers usually recommend a few steps. First, test your idea. Before you spend a lot of money, find out if people really want your product. Make a small version and ask potential customers for their opinion. Second, write a business plan. It should show who your customers are, who your competitors are, how much everything will cost and when you will start making a profit. Third, start small and keep your costs low. Many successful companies started at a kitchen table or in a garage.",
   "Finally, do not be afraid of failure. Many famous entrepreneurs failed several times before they succeeded. What matters is to learn from mistakes and try again.",
   "In Uzbekistan, the number of small businesses has grown quickly in recent years, and there are now special programmes that help young people get loans and training to start their own companies."
  ],
  "words": [
   {
    "en": "business",
    "uz": "biznes"
   },
   {
    "en": "attraction",
    "uz": "jozibali tomon"
   },
   {
    "en": "successful",
    "uz": "muvaffaqiyatli"
   },
   {
    "en": "entrepreneur",
    "uz": "tadbirkor"
   },
   {
    "en": "owner",
    "uz": "egasi"
   },
   {
    "en": "adviser",
    "uz": "maslahatchi"
   },
   {
    "en": "potential",
    "uz": "bo‘lajak, ehtimoliy"
   },
   {
    "en": "opinion",
    "uz": "fikr"
   },
   {
    "en": "competitor",
    "uz": "raqobatchi"
   },
   {
    "en": "profit",
    "uz": "foyda"
   },
   {
    "en": "version",
    "uz": "varianti, nusxa"
   },
   {
    "en": "failure",
    "uz": "muvaffaqiyatsizlik"
   },
   {
    "en": "succeed",
    "uz": "muvaffaqiyatga erishmoq"
   },
   {
    "en": "matter",
    "uz": "ahamiyatga ega bo‘lmoq"
   },
   {
    "en": "programme",
    "uz": "dastur"
   },
   {
    "en": "loan",
    "uz": "kredit, qarz"
   },
   {
    "en": "training",
    "uz": "o‘qitish, trening"
   }
  ],
  "marks": [
   {
    "f": "entrepreneurs",
    "uz": "tadbirkor",
    "en": "entrepreneur"
   },
   {
    "f": "attractions",
    "uz": "jozibali tomon",
    "en": "attraction"
   },
   {
    "f": "competitors",
    "uz": "raqobatchi",
    "en": "competitor"
   },
   {
    "f": "businesses",
    "uz": "biznes",
    "en": "business"
   },
   {
    "f": "successful",
    "uz": "muvaffaqiyatli",
    "en": "successful"
   },
   {
    "f": "programmes",
    "uz": "dastur",
    "en": "programme"
   },
   {
    "f": "potential",
    "uz": "bo‘lajak, ehtimoliy",
    "en": "potential"
   },
   {
    "f": "succeeded",
    "uz": "muvaffaqiyatga erishmoq",
    "en": "succeed"
   },
   {
    "f": "business",
    "uz": "biznes",
    "en": "business"
   },
   {
    "f": "advisers",
    "uz": "maslahatchi",
    "en": "adviser"
   },
   {
    "f": "training",
    "uz": "o‘qitish, trening",
    "en": "training"
   },
   {
    "f": "opinion",
    "uz": "fikr",
    "en": "opinion"
   },
   {
    "f": "version",
    "uz": "varianti, nusxa",
    "en": "version"
   },
   {
    "f": "failure",
    "uz": "muvaffaqiyatsizlik",
    "en": "failure"
   },
   {
    "f": "matters",
    "uz": "ahamiyatga ega bo‘lmoq",
    "en": "matter"
   },
   {
    "f": "owners",
    "uz": "egasi",
    "en": "owner"
   },
   {
    "f": "profit",
    "uz": "foyda",
    "en": "profit"
   },
   {
    "f": "loans",
    "uz": "kredit, qarz",
    "en": "loan"
   }
  ],
  "ideas": [
   {
    "label": "Advantages",
    "text": "being your own boss, working on what you love, freedom, possibly higher income; small businesses create jobs."
   },
   {
    "label": "Risks",
    "text": "many close within a few years — not enough customers, money runs out, poor planning; long hours."
   },
   {
    "label": "Advice",
    "text": "test the idea, write a business plan, start small, learn from failure."
   },
   {
    "label": "Essay idea",
    "text": "Governments should help young people start businesses with loans and training."
   }
  ],
  "gloss": {
   "many": "ko‘p",
   "young": "yosh",
   "people": "odamlar",
   "dream": "orzu, tush",
   "of": "…ning",
   "being": "bo‘layotgan",
   "their": "ularning",
   "own": "o‘z",
   "boss": "boshliq",
   "instead": "o‘rniga",
   "working": "ishlamoq; ish",
   "for": "uchun",
   "a": "bitta, bir (artikl)",
   "company": "kompaniya",
   "they": "ular",
   "want": "xohlamoq",
   "to": "…ga",
   "start": "boshlamoq",
   "business": "biznes",
   "café": "kafe",
   "an": "bitta, bir (artikl)",
   "online": "onlayn, internetda",
   "shop": "do‘kon",
   "design": "loyihalashtirmoq / dizayn",
   "studio": "studiya",
   "or": "yoki",
   "app": "ilova, dastur",
   "in": "…da, ichida",
   "countries": "mamlakat",
   "small": "kichik",
   "businesses": "biznes",
   "are": "bo‘lmoq (…dir)",
   "the": "(aniq artikl)",
   "biggest": "katta",
   "source": "manba",
   "new": "yangi",
   "jobs": "ish",
   "starting": "boshlamoq",
   "has": "ega bo‘lmoq",
   "clear": "aniq, tushunarli",
   "attractions": "jozibali tomon",
   "you": "sen, siz",
   "can": "…a olmoq",
   "work": "ishlamoq; ish",
   "on": "…da, ustida",
   "something": "nimadir",
   "love": "sevmoq, yoqtirmoq",
   "make": "qilmoq, yasamoq",
   "your": "sening, sizning",
   "decisions": "qaror",
   "and": "va",
   "if": "agar",
   "things": "narsa",
   "go": "bormoq",
   "well": "yaxshi",
   "earn": "pul topmoq",
   "much": "ko‘p",
   "more": "ko‘proq",
   "than": "…dan (ko‘ra)",
   "normal": "odatiy; normal",
   "job": "ish",
   "successful": "muvaffaqiyatli",
   "entrepreneurs": "tadbirkor",
   "often": "tez-tez",
   "say": "aytmoq",
   "that": "u; bu; …ki",
   "freedom": "erkinlik",
   "is": "bo‘lmoq (…dir)",
   "best": "eng yaxshi",
   "part": "qism",
   "but": "lekin",
   "risks": "xavf ostiga qo‘ymoq / xavf, tavakkal",
   "real": "haqiqiy",
   "close": "yopmoq",
   "within": "ichida; davomida",
   "first": "birinchi; avval",
   "few": "oz",
   "years": "yil",
   "most": "eng ko‘p; ko‘pchilik",
   "common": "keng tarqalgan; odatiy",
   "reasons": "sabab",
   "simple": "oddiy",
   "there": "u yerda; (there is/are) bor",
   "not": "emas",
   "enough": "yetarli",
   "customers": "mijoz",
   "money": "pul",
   "runs": "yugurmoq",
   "out": "tashqariga",
   "owners": "egasi",
   "did": "qildi",
   "plan": "rejalashtirmoq",
   "running": "yugurmoq",
   "also": "ham, shuningdek",
   "means": "anglatmoq",
   "long": "uzun; uzoq",
   "hours": "soat",
   "evenings": "kechqurun",
   "weekends": "hafta oxiri",
   "take": "olmoq",
   "very": "juda",
   "little": "kichik; oz",
   "themselves": "o‘zlarini",
   "so": "shuning uchun; shunday",
   "how": "qanday; qancha",
   "improve": "yaxshilamoq",
   "chances": "imkoniyat",
   "advisers": "maslahatchi",
   "usually": "odatda",
   "recommend": "tavsiya qilmoq",
   "steps": "qadam",
   "test": "test, sinov",
   "idea": "g‘oya, fikr",
   "before": "oldin",
   "spend": "sarflamoq",
   "lot": "ko‘p (a lot of)",
   "find": "topmoq",
   "really": "haqiqiy",
   "product": "mahsulot",
   "version": "varianti, nusxa",
   "ask": "so‘ramoq",
   "potential": "bo‘lajak, ehtimoliy",
   "opinion": "fikr",
   "second": "ikkinchi; soniya",
   "write": "yozmoq",
   "it": "u (narsa)",
   "should": "…ishi kerak",
   "show": "ko‘rsatmoq",
   "who": "kim",
   "competitors": "raqobatchi",
   "everything": "hamma narsa",
   "will": "…adi (kelasi zamon)",
   "cost": "turmoq (narxda) / narx",
   "when": "qachon; …ganda",
   "making": "qilmoq, yasamoq",
   "profit": "foyda",
   "third": "uchinchi",
   "keep": "saqlamoq",
   "costs": "turmoq (narxda) / narx",
   "low": "past",
   "companies": "kompaniya",
   "started": "boshlamoq",
   "at": "…da",
   "kitchen": "oshxona",
   "table": "stol",
   "garage": "garaj",
   "finally": "nihoyat; oxir-oqibat",
   "do": "qilmoq",
   "be": "bo‘lmoq (…dir)",
   "afraid": "qo‘rqayotgan; qo‘rqinchli",
   "failure": "muvaffaqiyatsizlik",
   "famous": "taniqli, mashhur",
   "failed": "yiqilmoq, muvaffaqiyatsizlikka uchramoq",
   "several": "bir nechta",
   "times": "Tim (ism)",
   "succeeded": "muvaffaqiyatga erishmoq",
   "what": "nima",
   "matters": "ahamiyatga ega bo‘lmoq",
   "learn": "o‘rganmoq",
   "from": "…dan",
   "mistakes": "xato",
   "try": "harakat qilmoq",
   "again": "yana",
   "uzbekistan": "O‘zbekiston",
   "number": "raqam; son",
   "grown": "o‘sgan",
   "quickly": "tez",
   "recent": "yaqindagi",
   "now": "hozir",
   "special": "maxsus",
   "programmes": "dastur",
   "help": "yordam bermoq; yordam",
   "get": "olmoq; bo‘lib qolmoq",
   "loans": "kredit, qarz",
   "training": "o‘qitish, trening"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Small businesses are the biggest source of new jobs in many countries.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Most new businesses become successful in their first year.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Online shops are more successful than cafés.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Many famous entrepreneurs failed before they succeeded.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "What is the first step advisers recommend?",
    "options": [
     "Borrow a lot of money.",
     "Test your idea.",
     "Open a big office."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What should a business plan show?",
    "options": [
     "the owner's hobbies",
     "customers, competitors, costs and when you will make a profit",
     "only the name of the company"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What does the passage say about programmes in Uzbekistan?",
    "options": [
     "They help young people get loans and training.",
     "They close small businesses.",
     "They are only for big companies."
    ],
    "answer": 0
   },
   {
    "type": "gap",
    "q": "Many owners work evenings and ___ in the first years.",
    "answer": "weekends"
   },
   {
    "type": "gap",
    "q": "Many successful companies started at a kitchen table or in a ___ .",
    "answer": "garage"
   },
   {
    "type": "gap",
    "q": "What matters is to learn from ___ and try again.",
    "answer": "mistakes"
   }
  ],
  "length": 296
 },
 {
  "n": 18,
  "week": 6,
  "topic": "Crime",
  "title": "Cyberbullying",
  "gapWords": 2,
  "text": [
   "Bullying is not new. For a long time, some children have been hurt, laughed at or left out by others at school. But with smartphones and social media, bullying has moved online. This is called cyberbullying.",
   "Cyberbullying can take many forms: sending cruel messages, posting embarrassing photos or videos, spreading rumours, creating fake accounts in someone's name, or leaving someone out of group chats on purpose. Surveys in many countries show that a large number of teenagers have experienced it at least once.",
   "In some ways, cyberbullying can be worse than bullying at school. It does not stop when the school day ends; it can follow a child home and continue at night. Messages and photos can be shared with hundreds of people in minutes and can stay online for years. Bullies may also hide behind fake names, so the victim does not know who is attacking them.",
   "The effects can be serious. Victims may feel sad, anxious and alone. They may stop wanting to go to school, and their marks often fall. In the worst cases, cyberbullying has been linked to depression and self-harm.",
   "What can be done? Experts give clear advice to victims: do not reply to the bully, take screenshots as evidence, block the person and tell an adult you trust. Most apps allow users to report bullying, and the posts can be removed. Schools should have clear rules about online behaviour and teach students to respect others online as well as offline.",
   "In many countries, serious cyberbullying, such as threats or sharing private photos, is a crime. Bystanders also have a role: if you see someone being bullied online, do not share or like the posts. Support the victim and report what you see."
  ],
  "words": [
   {
    "en": "bullying",
    "uz": "haqoratlash, tazyiq"
   },
   {
    "en": "cyberbullying",
    "uz": "kiberbulling (internetda tazyiq)"
   },
   {
    "en": "cruel",
    "uz": "shafqatsiz"
   },
   {
    "en": "embarrassing",
    "uz": "uyatli, noqulay"
   },
   {
    "en": "spread",
    "uz": "tarqatmoq"
   },
   {
    "en": "rumour",
    "uz": "mish-mish"
   },
   {
    "en": "on purpose",
    "uz": "ataylab"
   },
   {
    "en": "survey",
    "uz": "so‘rovnoma"
   },
   {
    "en": "experience",
    "uz": "boshdan kechirmoq"
   },
   {
    "en": "attack",
    "uz": "hujum qilmoq"
   },
   {
    "en": "mark",
    "uz": "baho"
   },
   {
    "en": "depression",
    "uz": "depressiya"
   },
   {
    "en": "self-harm",
    "uz": "o‘ziga zarar yetkazish"
   },
   {
    "en": "screenshot",
    "uz": "skrinshot"
   },
   {
    "en": "evidence",
    "uz": "dalil"
   },
   {
    "en": "block",
    "uz": "bloklamoq"
   },
   {
    "en": "trust",
    "uz": "ishonmoq"
   },
   {
    "en": "respect",
    "uz": "hurmat qilmoq"
   },
   {
    "en": "threat",
    "uz": "tahdid"
   },
   {
    "en": "private",
    "uz": "shaxsiy"
   },
   {
    "en": "bystander",
    "uz": "guvoh, chetdan kuzatuvchi"
   },
   {
    "en": "support",
    "uz": "qo‘llab-quvvatlamoq"
   }
  ],
  "marks": [
   {
    "f": "cyberbullying",
    "uz": "kiberbulling (internetda tazyiq)",
    "en": "cyberbullying"
   },
   {
    "f": "embarrassing",
    "uz": "uyatli, noqulay",
    "en": "embarrassing"
   },
   {
    "f": "experienced",
    "uz": "boshdan kechirmoq",
    "en": "experience"
   },
   {
    "f": "screenshots",
    "uz": "skrinshot",
    "en": "screenshot"
   },
   {
    "f": "on purpose",
    "uz": "ataylab",
    "en": "on purpose"
   },
   {
    "f": "depression",
    "uz": "depressiya",
    "en": "depression"
   },
   {
    "f": "bystanders",
    "uz": "guvoh, chetdan kuzatuvchi",
    "en": "bystander"
   },
   {
    "f": "spreading",
    "uz": "tarqatmoq",
    "en": "spread"
   },
   {
    "f": "attacking",
    "uz": "hujum qilmoq",
    "en": "attack"
   },
   {
    "f": "self-harm",
    "uz": "o‘ziga zarar yetkazish",
    "en": "self-harm"
   },
   {
    "f": "bullying",
    "uz": "haqoratlash, tazyiq",
    "en": "bullying"
   },
   {
    "f": "evidence",
    "uz": "dalil",
    "en": "evidence"
   },
   {
    "f": "rumours",
    "uz": "mish-mish",
    "en": "rumour"
   },
   {
    "f": "surveys",
    "uz": "so‘rovnoma",
    "en": "survey"
   },
   {
    "f": "respect",
    "uz": "hurmat qilmoq",
    "en": "respect"
   },
   {
    "f": "threats",
    "uz": "tahdid",
    "en": "threat"
   },
   {
    "f": "private",
    "uz": "shaxsiy",
    "en": "private"
   },
   {
    "f": "support",
    "uz": "qo‘llab-quvvatlamoq",
    "en": "support"
   },
   {
    "f": "cruel",
    "uz": "shafqatsiz",
    "en": "cruel"
   },
   {
    "f": "marks",
    "uz": "baho",
    "en": "mark"
   },
   {
    "f": "block",
    "uz": "bloklamoq",
    "en": "block"
   },
   {
    "f": "trust",
    "uz": "ishonmoq",
    "en": "trust"
   }
  ],
  "ideas": [
   {
    "label": "Forms",
    "text": "cruel messages, embarrassing photos, rumours, fake accounts, leaving someone out."
   },
   {
    "label": "Why it can be worse",
    "text": "it follows children home, spreads fast, stays online, bullies hide behind fake names."
   },
   {
    "label": "Effects",
    "text": "sadness, anxiety, falling marks, depression."
   },
   {
    "label": "Solutions",
    "text": "do not reply, take screenshots, block, tell an adult, report; school rules; bystanders should support victims."
   }
  ],
  "gloss": {
   "bullying": "haqoratlash, tazyiq",
   "is": "bo‘lmoq (…dir)",
   "not": "emas",
   "new": "yangi",
   "for": "uchun",
   "a": "bitta, bir (artikl)",
   "long": "uzun; uzoq",
   "time": "vaqt; marta",
   "some": "ba’zi; biroz",
   "children": "bolalar",
   "have": "ega bo‘lmoq",
   "been": "bo‘lgan",
   "hurt": "og‘ritmoq / xafa bo‘lgan",
   "laughed": "kulgi",
   "at": "…da",
   "or": "yoki",
   "left": "qoldirdi; chap",
   "out": "tashqariga",
   "by": "tomonidan; yonida",
   "others": "boshqa",
   "school": "maktab",
   "but": "lekin",
   "with": "bilan",
   "smartphones": "smartfon",
   "and": "va",
   "social": "ijtimoiy",
   "media": "ommaviy axborot vositalari",
   "has": "ega bo‘lmoq",
   "moved": "harakatlanmoq; ko‘chmoq",
   "online": "onlayn, internetda",
   "this": "bu",
   "called": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "cyberbullying": "kiberbulling (internetda tazyiq)",
   "can": "…a olmoq",
   "take": "olmoq",
   "many": "ko‘p",
   "forms": "shakl; tur",
   "sending": "yubormoq",
   "cruel": "shafqatsiz",
   "messages": "xabar",
   "posting": "post; joylashtirmoq",
   "embarrassing": "uyatli, noqulay",
   "photos": "surat",
   "videos": "video",
   "spreading": "tarqatmoq",
   "rumours": "mish-mish",
   "creating": "yaratmoq",
   "fake": "soxta",
   "accounts": "hisob",
   "in": "…da, ichida",
   "someone's": "kimdir",
   "name": "ism",
   "leaving": "qoldirmoq; ketmoq",
   "someone": "kimdir",
   "of": "…ning",
   "group": "guruh",
   "chats": "suhbatlashmoq",
   "on": "…da, ustida",
   "purpose": "maqsad",
   "surveys": "so‘rovnoma",
   "countries": "mamlakat",
   "show": "ko‘rsatmoq",
   "that": "u; bu; …ki",
   "large": "katta",
   "number": "raqam; son",
   "teenagers": "o‘smir",
   "experienced": "boshdan kechirmoq",
   "it": "u (narsa)",
   "least": "eng kami",
   "once": "bir marta",
   "ways": "yo‘l; usul",
   "be": "bo‘lmoq (…dir)",
   "worse": "yomonroq",
   "than": "…dan (ko‘ra)",
   "does": "qilmoq",
   "stop": "to‘xtatmoq; to‘xtamoq",
   "when": "qachon; …ganda",
   "the": "(aniq artikl)",
   "day": "kun",
   "ends": "oxir",
   "follow": "ergashmoq; kuzatmoq",
   "child": "bola",
   "home": "uy",
   "continue": "davom etmoq",
   "night": "tun, kecha",
   "shared": "bo‘lishmoq",
   "hundreds": "yuz",
   "people": "odamlar",
   "minutes": "daqiqa",
   "stay": "turmoq, qolmoq",
   "years": "yil",
   "bullies": "qo‘rqitmoq, xo‘rlamoq / xo‘rlovchi",
   "may": "…ishi mumkin",
   "also": "ham, shuningdek",
   "hide": "yashirmoq; berkinmoq",
   "behind": "orqasida",
   "names": "ism",
   "so": "shuning uchun; shunday",
   "victim": "jabrlanuvchi",
   "know": "bilmoq",
   "who": "kim",
   "attacking": "hujum qilmoq",
   "them": "ularni",
   "effects": "ta’sir, natija",
   "serious": "jiddiy",
   "victims": "jabrlanganlar",
   "feel": "his qilmoq",
   "sad": "xafa",
   "anxious": "xavotirli",
   "alone": "yolg‘iz",
   "they": "ular",
   "wanting": "xohlamoq",
   "to": "…ga",
   "go": "bormoq",
   "their": "ularning",
   "marks": "baho",
   "often": "tez-tez",
   "fall": "yiqilmoq",
   "worst": "eng yomon",
   "cases": "holatlar",
   "linked": "bog‘lamoq / havola",
   "depression": "depressiya",
   "self": "o‘zi (self-service — o‘z-o‘ziga xizmat)",
   "harm": "zarar",
   "what": "nima",
   "done": "qilingan",
   "experts": "mutaxassis",
   "give": "bermoq",
   "clear": "aniq, tushunarli",
   "advice": "maslahat",
   "do": "qilmoq",
   "reply": "javob bermoq",
   "bully": "qo‘rqitmoq, xo‘rlamoq / xo‘rlovchi",
   "screenshots": "skrinshot",
   "as": "…dek; sifatida",
   "evidence": "dalil",
   "block": "bloklamoq",
   "person": "odam, shaxs",
   "tell": "aytmoq",
   "an": "bitta, bir (artikl)",
   "adult": "katta yoshli odam",
   "you": "sen, siz",
   "trust": "ishonmoq",
   "most": "eng ko‘p; ko‘pchilik",
   "apps": "ilova, dastur",
   "allow": "ruxsat bermoq",
   "users": "foydalanuvchi",
   "report": "xabar bermoq",
   "posts": "post; joylashtirmoq",
   "removed": "olib tashlamoq",
   "schools": "maktab",
   "should": "…ishi kerak",
   "rules": "qoida",
   "about": "haqida; taxminan",
   "behaviour": "xulq-atvor",
   "teach": "o‘rgatmoq",
   "students": "o‘quvchi, talaba",
   "respect": "hurmat qilmoq",
   "well": "yaxshi",
   "offline": "oflayn, internetdan tashqari",
   "such": "shunday",
   "threats": "tahdid",
   "sharing": "bo‘lishmoq",
   "private": "shaxsiy",
   "crime": "jinoyat",
   "bystanders": "guvoh, chetdan kuzatuvchi",
   "role": "rol; vazifa",
   "if": "agar",
   "see": "ko‘rmoq",
   "being": "bo‘layotgan",
   "bullied": "qo‘rqitmoq, xo‘rlamoq / xo‘rlovchi",
   "share": "bo‘lishmoq",
   "like": "kabi; yoqtirmoq",
   "support": "qo‘llab-quvvatlamoq"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Cyberbullying can continue at night.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Messages and photos online disappear after one day.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Boys experience more cyberbullying than girls.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Some kinds of cyberbullying are a crime in many countries.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "Why do bullies sometimes hide behind fake names?",
    "options": [
     "to be famous",
     "so the victim does not know who they are",
     "to share more photos"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What should a victim NOT do?",
    "options": [
     "take screenshots",
     "tell an adult",
     "reply to the bully"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What should bystanders do?",
    "options": [
     "Like the posts.",
     "Share the posts.",
     "Support the victim and report the bullying."
    ],
    "answer": 2
   },
   {
    "type": "gap",
    "q": "Victims may stop wanting to go to school, and their ___ often fall.",
    "answer": "marks"
   },
   {
    "type": "gap",
    "q": "Take screenshots as ___ .",
    "answer": "evidence"
   },
   {
    "type": "gap",
    "q": "Schools should teach students to ___ others online.",
    "answer": "respect"
   }
  ],
  "length": 289
 },
 {
  "n": 19,
  "week": 7,
  "topic": "Health",
  "title": "How vaccines changed the world",
  "gapWords": 2,
  "text": [
   "Two hundred years ago, many children did not live to become adults. Diseases like smallpox, measles and polio killed or disabled millions of people every year. Today, these diseases are rare in most countries. One of the main reasons is vaccines.",
   "The story of vaccines began in England in 1796. A doctor called Edward Jenner noticed that women who milked cows and caught a mild disease called cowpox did not get smallpox. He took some material from a cowpox sore and put it into a small cut on a boy's arm. Later, the boy did not get smallpox. This was the first vaccine; the word comes from \"vacca\", the Latin word for cow.",
   "How do vaccines work? A vaccine contains a weak or dead form of a germ, or just a part of it. It cannot make you seriously ill, but it teaches your immune system to recognise the germ. If the real germ enters your body later, your immune system remembers it and destroys it quickly.",
   "Vaccines have had enormous success. Smallpox, which killed hundreds of millions of people in history, was completely eradicated in 1980. Polio has disappeared from almost every country in the world. Scientists estimate that vaccines save millions of lives every year.",
   "Vaccines also protect people who cannot be vaccinated, such as newborn babies or people with some illnesses. When most people in a community are vaccinated, a disease cannot spread easily. This is called herd immunity.",
   "Like all medicines, vaccines can have side effects, such as a sore arm or a mild fever for a day. Serious side effects are very rare. Doctors around the world agree that the benefits of vaccines are much bigger than the risks."
  ],
  "words": [
   {
    "en": "vaccine",
    "uz": "vaksina, emlash"
   },
   {
    "en": "smallpox",
    "uz": "chechak"
   },
   {
    "en": "measles",
    "uz": "qizamiq"
   },
   {
    "en": "polio",
    "uz": "poliomiyelit"
   },
   {
    "en": "disable",
    "uz": "nogiron qilmoq"
   },
   {
    "en": "rare",
    "uz": "kam uchraydigan"
   },
   {
    "en": "mild",
    "uz": "yengil"
   },
   {
    "en": "cowpox",
    "uz": "sigir chechagi"
   },
   {
    "en": "sore",
    "uz": "yara; og‘riyotgan"
   },
   {
    "en": "germ",
    "uz": "mikrob"
   },
   {
    "en": "immune system",
    "uz": "immunitet tizimi"
   },
   {
    "en": "destroy",
    "uz": "yo‘q qilmoq"
   },
   {
    "en": "enormous",
    "uz": "ulkan"
   },
   {
    "en": "eradicate",
    "uz": "butunlay yo‘q qilmoq"
   },
   {
    "en": "newborn",
    "uz": "yangi tug‘ilgan"
   },
   {
    "en": "community",
    "uz": "jamiyat, jamoa"
   },
   {
    "en": "herd immunity",
    "uz": "jamoaviy immunitet"
   },
   {
    "en": "side effect",
    "uz": "nojo‘ya ta’sir"
   },
   {
    "en": "fever",
    "uz": "isitma"
   }
  ],
  "marks": [
   {
    "f": "immune system",
    "uz": "immunitet tizimi",
    "en": "immune system"
   },
   {
    "f": "herd immunity",
    "uz": "jamoaviy immunitet",
    "en": "herd immunity"
   },
   {
    "f": "side effects",
    "uz": "nojo‘ya ta’sir",
    "en": "side effect"
   },
   {
    "f": "eradicated",
    "uz": "butunlay yo‘q qilmoq",
    "en": "eradicate"
   },
   {
    "f": "community",
    "uz": "jamiyat, jamoa",
    "en": "community"
   },
   {
    "f": "vaccines",
    "uz": "vaksina, emlash",
    "en": "vaccine"
   },
   {
    "f": "smallpox",
    "uz": "chechak",
    "en": "smallpox"
   },
   {
    "f": "disabled",
    "uz": "nogiron qilmoq",
    "en": "disable"
   },
   {
    "f": "destroys",
    "uz": "yo‘q qilmoq",
    "en": "destroy"
   },
   {
    "f": "enormous",
    "uz": "ulkan",
    "en": "enormous"
   },
   {
    "f": "vaccine",
    "uz": "vaksina, emlash",
    "en": "vaccine"
   },
   {
    "f": "measles",
    "uz": "qizamiq",
    "en": "measles"
   },
   {
    "f": "newborn",
    "uz": "yangi tug‘ilgan",
    "en": "newborn"
   },
   {
    "f": "cowpox",
    "uz": "sigir chechagi",
    "en": "cowpox"
   },
   {
    "f": "polio",
    "uz": "poliomiyelit",
    "en": "polio"
   },
   {
    "f": "fever",
    "uz": "isitma",
    "en": "fever"
   },
   {
    "f": "rare",
    "uz": "kam uchraydigan",
    "en": "rare"
   },
   {
    "f": "mild",
    "uz": "yengil",
    "en": "mild"
   },
   {
    "f": "sore",
    "uz": "yara; og‘riyotgan",
    "en": "sore"
   },
   {
    "f": "germ",
    "uz": "mikrob",
    "en": "germ"
   }
  ],
  "ideas": [
   {
    "label": "History",
    "text": "Edward Jenner, 1796, cowpox and smallpox — the first vaccine."
   },
   {
    "label": "How they work",
    "text": "a weak or dead germ teaches the immune system to recognise the real one."
   },
   {
    "label": "Success",
    "text": "smallpox eradicated in 1980; polio almost gone; millions of lives saved every year."
   },
   {
    "label": "Herd immunity",
    "text": "when most people are vaccinated, diseases cannot spread; side effects are usually mild."
   }
  ],
  "gloss": {
   "two": "ikki",
   "hundred": "yuz",
   "years": "yil",
   "ago": "oldin",
   "many": "ko‘p",
   "children": "bolalar",
   "did": "qildi",
   "not": "emas",
   "live": "yashamoq",
   "to": "…ga",
   "become": "bo‘lib qolmoq",
   "adults": "katta yoshli odam",
   "diseases": "kasallik (tibbiy)",
   "like": "kabi; yoqtirmoq",
   "smallpox": "chechak",
   "measles": "qizamiq",
   "and": "va",
   "polio": "poliomiyelit",
   "killed": "o‘ldirmoq",
   "or": "yoki",
   "disabled": "nogiron qilmoq",
   "millions": "million",
   "of": "…ning",
   "people": "odamlar",
   "every": "har bir",
   "year": "yil",
   "today": "bugun",
   "these": "bular",
   "are": "bo‘lmoq (…dir)",
   "rare": "kam uchraydigan",
   "in": "…da, ichida",
   "most": "eng ko‘p; ko‘pchilik",
   "countries": "mamlakat",
   "one": "bir",
   "the": "(aniq artikl)",
   "main": "asosiy",
   "reasons": "sabab",
   "is": "bo‘lmoq (…dir)",
   "vaccines": "vaksina, emlash",
   "story": "hikoya",
   "began": "boshladi",
   "england": "Angliya",
   "a": "bitta, bir (artikl)",
   "doctor": "shifokor",
   "called": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "edward": "Edvard (ism)",
   "jenner": "Jenner (familiya)",
   "noticed": "payqamoq / e’lon",
   "that": "u; bu; …ki",
   "women": "ayollar",
   "who": "kim",
   "milked": "sog‘di (sigir)",
   "cows": "sigir",
   "caught": "tutdi; yuqtirdi (kasallik)",
   "mild": "yengil",
   "disease": "kasallik (tibbiy)",
   "cowpox": "sigir chechagi",
   "get": "olmoq; bo‘lib qolmoq",
   "he": "u (erkak)",
   "took": "oldi",
   "some": "ba’zi; biroz",
   "material": "material, mato",
   "from": "…dan",
   "sore": "yara; og‘riyotgan",
   "put": "qo‘ymoq",
   "it": "u (narsa)",
   "into": "ichiga",
   "small": "kichik",
   "cut": "kesmoq",
   "on": "…da, ustida",
   "boy's": "o‘g‘il bola",
   "arm": "qo‘l",
   "later": "keyinroq",
   "boy": "o‘g‘il bola",
   "this": "bu",
   "was": "edi",
   "first": "birinchi; avval",
   "vaccine": "vaksina, emlash",
   "word": "so‘z",
   "comes": "kelmoq",
   "vacca": "vacca (lotincha \"sigir\")",
   "latin": "lotin (tili)",
   "for": "uchun",
   "cow": "sigir",
   "how": "qanday; qancha",
   "do": "qilmoq",
   "work": "ishlamoq; ish",
   "contains": "tarkibida bo‘lmoq",
   "weak": "kuchsiz",
   "dead": "o‘lik",
   "form": "shakl; tur",
   "germ": "mikrob",
   "just": "shunchaki; hozirgina",
   "part": "qism",
   "cannot": "…a olmaydi",
   "make": "qilmoq, yasamoq",
   "you": "sen, siz",
   "seriously": "jiddiy",
   "ill": "kasal",
   "but": "lekin",
   "teaches": "o‘rgatmoq",
   "your": "sening, sizning",
   "immune": "immun; ta’sirlanmaydigan",
   "system": "tizim",
   "recognise": "tanimoq",
   "if": "agar",
   "real": "haqiqiy",
   "enters": "kirmoq",
   "body": "tana",
   "remembers": "eslamoq",
   "destroys": "yo‘q qilmoq",
   "quickly": "tez",
   "have": "ega bo‘lmoq",
   "had": "ega edi",
   "enormous": "ulkan",
   "success": "muvaffaqiyat",
   "which": "qaysi",
   "hundreds": "yuz",
   "history": "tarix",
   "completely": "butunlay",
   "eradicated": "butunlay yo‘q qilmoq",
   "has": "ega bo‘lmoq",
   "disappeared": "g‘oyib bo‘lmoq",
   "almost": "deyarli",
   "country": "mamlakat",
   "world": "dunyo",
   "scientists": "olim",
   "estimate": "taxmin qilmoq, baholamoq",
   "save": "tejamoq; qutqarmoq",
   "lives": "hayot",
   "also": "ham, shuningdek",
   "protect": "himoya qilmoq",
   "be": "bo‘lmoq (…dir)",
   "vaccinated": "emlangan",
   "such": "shunday",
   "as": "…dek; sifatida",
   "newborn": "yangi tug‘ilgan",
   "babies": "chaqaloq",
   "with": "bilan",
   "illnesses": "kasallik",
   "when": "qachon; …ganda",
   "community": "jamiyat, jamoa",
   "spread": "tarqalish",
   "easily": "oson",
   "herd": "poda",
   "immunity": "immunitet, qarshilik kuchi",
   "all": "hamma, barcha",
   "medicines": "dori, tibbiyot",
   "can": "…a olmoq",
   "side": "tomon, jamoa",
   "effects": "ta’sir, natija",
   "fever": "isitma",
   "day": "kun",
   "serious": "jiddiy",
   "very": "juda",
   "doctors": "shifokor",
   "around": "atrofida",
   "agree": "rozi bo‘lmoq",
   "benefits": "foyda ko‘rmoq / foyda",
   "much": "ko‘p",
   "bigger": "katta",
   "than": "…dan (ko‘ra)",
   "risks": "xavf ostiga qo‘ymoq / xavf, tavakkal"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Edward Jenner made the first vaccine in England.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "The word \"vaccine\" comes from the Latin word for cow.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Smallpox still exists in some countries today.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Jenner became rich because of his vaccine.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "What did Jenner notice?",
    "options": [
     "Cows caught smallpox.",
     "Women with cowpox did not get smallpox.",
     "Boys never got smallpox."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What does a vaccine teach the body?",
    "options": [
     "to make new germs",
     "to recognise a germ",
     "to sleep more"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What is herd immunity?",
    "options": [
     "Animals giving us diseases.",
     "When most people are vaccinated, a disease cannot spread easily.",
     "A vaccine for cows."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "A vaccine contains a weak or dead form of a ___ .",
    "answer": "germ"
   },
   {
    "type": "gap",
    "q": "Smallpox was completely ___ in 1980.",
    "answer": "eradicated"
   },
   {
    "type": "gap",
    "q": "Side effects include a sore arm or a mild ___ .",
    "answer": "fever"
   }
  ],
  "length": 282
 },
 {
  "n": 20,
  "week": 7,
  "topic": "Education",
  "title": "Are exams the best way to test students?",
  "gapWords": 2,
  "text": [
   "In most countries, students take important exams at the end of school. The results often decide which university they can go to. But are exams the fairest way to measure what students know and can do?",
   "Supporters of exams have strong arguments. Exams are equal for everyone: all students answer the same questions, in the same time, and their papers are marked by people who do not know them. This makes cheating difficult and the results reliable. Exams also motivate students to study and review a whole subject, not just small parts of it. In many countries, a national exam gives students from poor families or small villages the same chance as students from rich city schools.",
   "Critics point out several problems. An exam shows how a student performs on one day, in a few hours. A student who is ill, tired or very nervous on that day may get a result that does not show their real ability. Exams also test some skills better than others. They are good at testing memory, but weaker at testing creativity, teamwork or the ability to do long projects. And when exams are very important, teachers may \"teach to the test\", focusing only on what will be in the exam.",
   "Some countries use a mix of methods. Students take exams, but they also get marks for coursework, projects and presentations during the year. In Finland, for example, students do not take a national exam until the end of upper secondary school. Teachers assess them during the year instead.",
   "Most experts agree that there is no perfect system. A good system probably uses different kinds of assessment, so that every student has a chance to show what they can do."
  ],
  "words": [
   {
    "en": "fair (fairest)",
    "uz": "adolatli (eng adolatli)"
   },
   {
    "en": "measure",
    "uz": "o‘lchamoq"
   },
   {
    "en": "argument",
    "uz": "dalil"
   },
   {
    "en": "cheating",
    "uz": "ko‘chirish, aldash"
   },
   {
    "en": "reliable",
    "uz": "ishonchli"
   },
   {
    "en": "motivate",
    "uz": "rag‘batlantirmoq"
   },
   {
    "en": "review",
    "uz": "takrorlamoq"
   },
   {
    "en": "national",
    "uz": "milliy"
   },
   {
    "en": "village",
    "uz": "qishloq"
   },
   {
    "en": "perform",
    "uz": "natija ko‘rsatmoq"
   },
   {
    "en": "nervous",
    "uz": "asabiy, hayajonli"
   },
   {
    "en": "ability",
    "uz": "qobiliyat"
   },
   {
    "en": "creativity",
    "uz": "ijodkorlik"
   },
   {
    "en": "project",
    "uz": "loyiha"
   },
   {
    "en": "teach to the test",
    "uz": "faqat imtihon uchun o‘qitmoq"
   },
   {
    "en": "coursework",
    "uz": "yil davomidagi topshiriqlar"
   },
   {
    "en": "presentation",
    "uz": "taqdimot"
   },
   {
    "en": "upper secondary school",
    "uz": "yuqori sinflar (litsey)"
   },
   {
    "en": "assess",
    "uz": "baholamoq"
   },
   {
    "en": "assessment",
    "uz": "baholash"
   }
  ],
  "marks": [
   {
    "f": "upper secondary school",
    "uz": "yuqori sinflar (litsey)",
    "en": "upper secondary school"
   },
   {
    "f": "teach to the test",
    "uz": "faqat imtihon uchun o‘qitmoq",
    "en": "teach to the test"
   },
   {
    "f": "presentations",
    "uz": "taqdimot",
    "en": "presentation"
   },
   {
    "f": "creativity",
    "uz": "ijodkorlik",
    "en": "creativity"
   },
   {
    "f": "coursework",
    "uz": "yil davomidagi topshiriqlar",
    "en": "coursework"
   },
   {
    "f": "assessment",
    "uz": "baholash",
    "en": "assessment"
   },
   {
    "f": "arguments",
    "uz": "dalil",
    "en": "argument"
   },
   {
    "f": "cheating",
    "uz": "ko‘chirish, aldash",
    "en": "cheating"
   },
   {
    "f": "reliable",
    "uz": "ishonchli",
    "en": "reliable"
   },
   {
    "f": "motivate",
    "uz": "rag‘batlantirmoq",
    "en": "motivate"
   },
   {
    "f": "national",
    "uz": "milliy",
    "en": "national"
   },
   {
    "f": "villages",
    "uz": "qishloq",
    "en": "village"
   },
   {
    "f": "performs",
    "uz": "natija ko‘rsatmoq",
    "en": "perform"
   },
   {
    "f": "projects",
    "uz": "loyiha",
    "en": "project"
   },
   {
    "f": "fairest",
    "uz": "adolatli (eng adolatli)",
    "en": "fair (fairest)"
   },
   {
    "f": "measure",
    "uz": "o‘lchamoq",
    "en": "measure"
   },
   {
    "f": "nervous",
    "uz": "asabiy, hayajonli",
    "en": "nervous"
   },
   {
    "f": "ability",
    "uz": "qobiliyat",
    "en": "ability"
   },
   {
    "f": "review",
    "uz": "takrorlamoq",
    "en": "review"
   },
   {
    "f": "assess",
    "uz": "baholamoq",
    "en": "assess"
   }
  ],
  "ideas": [
   {
    "label": "For exams",
    "text": "equal for everyone, hard to cheat, reliable, motivate review, equal chances for poor students."
   },
   {
    "label": "Against exams",
    "text": "one day can be unlucky; they test memory more than creativity or teamwork; teachers \"teach to the test\"."
   },
   {
    "label": "Alternatives",
    "text": "coursework, projects, presentations; Finland — teachers assess during the year."
   },
   {
    "label": "Conclusion",
    "text": "a good system uses different kinds of assessment."
   }
  ],
  "gloss": {
   "in": "…da, ichida",
   "most": "eng ko‘p; ko‘pchilik",
   "countries": "mamlakat",
   "students": "o‘quvchi, talaba",
   "take": "olmoq",
   "important": "muhim",
   "exams": "imtihon",
   "at": "…da",
   "the": "(aniq artikl)",
   "end": "oxir",
   "of": "…ning",
   "school": "maktab",
   "results": "natijalar",
   "often": "tez-tez",
   "decide": "qaror qilmoq",
   "which": "qaysi",
   "university": "universitet",
   "they": "ular",
   "can": "…a olmoq",
   "go": "bormoq",
   "to": "…ga",
   "but": "lekin",
   "are": "bo‘lmoq (…dir)",
   "fairest": "adolatli (eng adolatli)",
   "way": "yo‘l; usul",
   "measure": "o‘lchamoq",
   "what": "nima",
   "know": "bilmoq",
   "and": "va",
   "do": "qilmoq",
   "supporters": "tarafdor",
   "have": "ega bo‘lmoq",
   "strong": "kuchli",
   "arguments": "dalil",
   "equal": "teng",
   "for": "uchun",
   "everyone": "hamma",
   "all": "hamma, barcha",
   "answer": "javob bermoq; javob",
   "same": "bir xil",
   "questions": "savol",
   "time": "vaqt; marta",
   "their": "ularning",
   "papers": "qog‘ozlar; ilmiy maqolalar",
   "marked": "baholamoq / baho",
   "by": "tomonidan; yonida",
   "people": "odamlar",
   "who": "kim",
   "not": "emas",
   "them": "ularni",
   "this": "bu",
   "makes": "qilmoq, yasamoq",
   "cheating": "ko‘chirish, aldash",
   "difficult": "qiyin",
   "reliable": "ishonchli",
   "also": "ham, shuningdek",
   "motivate": "rag‘batlantirmoq",
   "study": "o‘qimoq; tadqiqot",
   "review": "takrorlamoq",
   "a": "bitta, bir (artikl)",
   "whole": "butun",
   "subject": "fan, mavzu",
   "just": "shunchaki; hozirgina",
   "small": "kichik",
   "parts": "qism",
   "it": "u (narsa)",
   "many": "ko‘p",
   "national": "milliy",
   "exam": "imtihon",
   "gives": "bermoq",
   "from": "…dan",
   "poor": "kambag‘al",
   "families": "oila",
   "or": "yoki",
   "villages": "qishloq",
   "chance": "imkoniyat",
   "as": "…dek; sifatida",
   "rich": "boy",
   "city": "shahar",
   "schools": "maktab",
   "critics": "tanqidchi",
   "point": "nuqta; point out — ta’kidlamoq",
   "out": "tashqariga",
   "several": "bir nechta",
   "problems": "muammo",
   "an": "bitta, bir (artikl)",
   "shows": "ko‘rsatmoq",
   "how": "qanday; qancha",
   "student": "o‘quvchi, talaba",
   "performs": "natija ko‘rsatmoq",
   "on": "…da, ustida",
   "one": "bir",
   "day": "kun",
   "few": "oz",
   "hours": "soat",
   "is": "bo‘lmoq (…dir)",
   "ill": "kasal",
   "tired": "charchagan",
   "very": "juda",
   "nervous": "asabiy, hayajonli",
   "that": "u; bu; …ki",
   "may": "…ishi mumkin",
   "get": "olmoq; bo‘lib qolmoq",
   "result": "natijalanmoq / natija",
   "does": "qilmoq",
   "show": "ko‘rsatmoq",
   "real": "haqiqiy",
   "ability": "qobiliyat",
   "test": "test, sinov",
   "some": "ba’zi; biroz",
   "skills": "mahorat, ko‘nikma",
   "better": "yaxshiroq",
   "than": "…dan (ko‘ra)",
   "others": "boshqa",
   "good": "yaxshi",
   "testing": "test, sinov",
   "memory": "xotira",
   "weaker": "kuchsiz",
   "creativity": "ijodkorlik",
   "teamwork": "jamoaviy ish",
   "long": "uzun; uzoq",
   "projects": "loyiha",
   "when": "qachon; …ganda",
   "teachers": "o‘qituvchi",
   "teach": "o‘rgatmoq",
   "focusing": "diqqatni jamlamoq",
   "only": "faqat",
   "will": "…adi (kelasi zamon)",
   "be": "bo‘lmoq (…dir)",
   "use": "ishlatmoq",
   "mix": "aralashtirmoq",
   "methods": "usul",
   "marks": "baholamoq / baho",
   "coursework": "yil davomidagi topshiriqlar",
   "presentations": "taqdimot",
   "during": "davomida",
   "year": "yil",
   "finland": "Finlandiya",
   "example": "misol",
   "until": "…gacha",
   "upper": "yuqori",
   "secondary": "o‘rta (ta’lim)",
   "assess": "baholamoq",
   "instead": "o‘rniga",
   "experts": "mutaxassis",
   "agree": "rozi bo‘lmoq",
   "there": "u yerda; (there is/are) bor",
   "no": "yo‘q; hech",
   "perfect": "mukammal",
   "system": "tizim",
   "probably": "ehtimol",
   "uses": "ishlatmoq",
   "different": "turli; farqli",
   "kinds": "tur (a kind of — …ning bir turi); mehribon",
   "assessment": "baholash",
   "so": "shuning uchun; shunday",
   "every": "har bir",
   "has": "ega bo‘lmoq"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "In exams, all students answer the same questions.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Exams are good at testing creativity.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Students from poor families usually get lower exam results.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "In Finland, there is no national exam until the end of upper secondary school.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "Why are exam results reliable?",
    "options": [
     "Students choose their questions.",
     "Papers are marked by people who do not know the students.",
     "Teachers help students."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What does \"teach to the test\" mean?",
    "options": [
     "teaching very well",
     "focusing only on what will be in the exam",
     "testing teachers"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What do most experts agree on?",
    "options": [
     "Exams should stop.",
     "There is no perfect system.",
     "Projects are always better."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Exams make ___ difficult.",
    "answer": "cheating"
   },
   {
    "type": "gap",
    "q": "Some countries give marks for coursework, projects and ___ .",
    "answer": "presentations"
   },
   {
    "type": "gap",
    "q": "A good system uses different kinds of ___ .",
    "answer": "assessment"
   }
  ],
  "length": 286
 },
 {
  "n": 21,
  "week": 7,
  "topic": "Environment",
  "title": "The snow leopard",
  "gapWords": 2,
  "text": [
   "High in the mountains of Central Asia lives one of the most beautiful and mysterious animals in the world: the snow leopard. It has thick grey fur with dark spots, a long tail and large paws that work like snowshoes. It lives in the mountains of twelve countries, including Uzbekistan, Kazakhstan, Kyrgyzstan, Tajikistan, China, Mongolia and Nepal.",
   "Snow leopards are perfectly adapted to cold, rocky places. Their thick fur keeps them warm at temperatures far below zero. Their long tail helps them to balance on narrow rocks and covers their face like a scarf when they sleep. They can jump up to about fifteen metres, which helps them to catch wild sheep and goats on steep mountain slopes.",
   "Snow leopards are very shy and hard to see. Even people who live in the mountains rarely meet one. For this reason, they are sometimes called \"ghosts of the mountains\". Scientists now study them with camera traps: cameras that take a photo automatically when an animal walks past.",
   "Unfortunately, snow leopards are in danger. Scientists believe there are only a few thousand left in the wild. They are threatened by hunters who sell their fur and bones, by farmers who kill them when they attack sheep, and by climate change, which is making their mountain habitat smaller. When people hunt too many wild sheep and goats, the leopards also lose their food.",
   "Several countries and organisations are working to protect them. In Uzbekistan, snow leopards live in protected areas such as the Ugam-Chatkal National Park. Some projects pay farmers when a leopard kills their animals, so that they do not kill the leopard. Others train local people as rangers. Protecting the snow leopard also protects the whole mountain ecosystem."
  ],
  "words": [
   {
    "en": "snow leopard",
    "uz": "qor qoploni (ilbirs)"
   },
   {
    "en": "mysterious",
    "uz": "sirli"
   },
   {
    "en": "fur",
    "uz": "mo‘yna, jun"
   },
   {
    "en": "spot",
    "uz": "dog‘"
   },
   {
    "en": "tail",
    "uz": "dum"
   },
   {
    "en": "paw",
    "uz": "panja"
   },
   {
    "en": "adapted",
    "uz": "moslashgan"
   },
   {
    "en": "rocky",
    "uz": "toshloq"
   },
   {
    "en": "balance",
    "uz": "muvozanat saqlamoq"
   },
   {
    "en": "narrow",
    "uz": "tor"
   },
   {
    "en": "steep",
    "uz": "tik"
   },
   {
    "en": "slope",
    "uz": "yonbag‘ir"
   },
   {
    "en": "shy",
    "uz": "uyatchan"
   },
   {
    "en": "ghost",
    "uz": "arvoh"
   },
   {
    "en": "camera trap",
    "uz": "fotoqopqon"
   },
   {
    "en": "threaten",
    "uz": "tahdid solmoq"
   },
   {
    "en": "hunter",
    "uz": "ovchi"
   },
   {
    "en": "climate change",
    "uz": "iqlim o‘zgarishi"
   },
   {
    "en": "habitat",
    "uz": "yashash muhiti"
   },
   {
    "en": "protected area",
    "uz": "qo‘riqlanadigan hudud"
   },
   {
    "en": "ranger",
    "uz": "qo‘riqchi"
   },
   {
    "en": "ecosystem",
    "uz": "ekotizim"
   }
  ],
  "marks": [
   {
    "f": "protected areas",
    "uz": "qo‘riqlanadigan hudud",
    "en": "protected area"
   },
   {
    "f": "climate change",
    "uz": "iqlim o‘zgarishi",
    "en": "climate change"
   },
   {
    "f": "snow leopards",
    "uz": "qor qoploni (ilbirs)",
    "en": "snow leopard"
   },
   {
    "f": "snow leopard",
    "uz": "qor qoploni (ilbirs)",
    "en": "snow leopard"
   },
   {
    "f": "camera traps",
    "uz": "fotoqopqon",
    "en": "camera trap"
   },
   {
    "f": "mysterious",
    "uz": "sirli",
    "en": "mysterious"
   },
   {
    "f": "threatened",
    "uz": "tahdid solmoq",
    "en": "threaten"
   },
   {
    "f": "ecosystem",
    "uz": "ekotizim",
    "en": "ecosystem"
   },
   {
    "f": "adapted",
    "uz": "moslashgan",
    "en": "adapted"
   },
   {
    "f": "balance",
    "uz": "muvozanat saqlamoq",
    "en": "balance"
   },
   {
    "f": "hunters",
    "uz": "ovchi",
    "en": "hunter"
   },
   {
    "f": "habitat",
    "uz": "yashash muhiti",
    "en": "habitat"
   },
   {
    "f": "rangers",
    "uz": "qo‘riqchi",
    "en": "ranger"
   },
   {
    "f": "narrow",
    "uz": "tor",
    "en": "narrow"
   },
   {
    "f": "slopes",
    "uz": "yonbag‘ir",
    "en": "slope"
   },
   {
    "f": "ghosts",
    "uz": "arvoh",
    "en": "ghost"
   },
   {
    "f": "spots",
    "uz": "dog‘",
    "en": "spot"
   },
   {
    "f": "rocky",
    "uz": "toshloq",
    "en": "rocky"
   },
   {
    "f": "steep",
    "uz": "tik",
    "en": "steep"
   },
   {
    "f": "tail",
    "uz": "dum",
    "en": "tail"
   },
   {
    "f": "paws",
    "uz": "panja",
    "en": "paw"
   },
   {
    "f": "fur",
    "uz": "mo‘yna, jun",
    "en": "fur"
   },
   {
    "f": "shy",
    "uz": "uyatchan",
    "en": "shy"
   }
  ],
  "ideas": [
   {
    "label": "Facts",
    "text": "lives in the mountains of twelve countries including Uzbekistan; adapted to cold; very shy — \"ghost of the mountains\"."
   },
   {
    "label": "Threats",
    "text": "hunters, farmers who kill them, climate change, less food (wild sheep and goats)."
   },
   {
    "label": "Protection",
    "text": "protected areas (Ugam-Chatkal National Park), paying farmers for lost animals, local rangers, camera traps."
   },
   {
    "label": "Essay idea",
    "text": "Protecting one animal can protect a whole ecosystem."
   }
  ],
  "gloss": {
   "high": "baland",
   "in": "…da, ichida",
   "the": "(aniq artikl)",
   "mountains": "tog‘",
   "of": "…ning",
   "central": "markaziy",
   "asia": "Osiyo",
   "lives": "hayot",
   "one": "bir",
   "most": "eng ko‘p; ko‘pchilik",
   "beautiful": "chiroyli",
   "and": "va",
   "mysterious": "sirli",
   "animals": "hayvon",
   "world": "dunyo",
   "snow": "qor yog‘moq",
   "leopard": "qoplon",
   "it": "u (narsa)",
   "has": "ega bo‘lmoq",
   "thick": "qalin",
   "grey": "kulrang",
   "fur": "mo‘yna, jun",
   "with": "bilan",
   "dark": "qorong‘i",
   "spots": "dog‘",
   "a": "bitta, bir (artikl)",
   "long": "uzun; uzoq",
   "tail": "dum",
   "large": "katta",
   "paws": "panja",
   "that": "u; bu; …ki",
   "work": "ishlamoq; ish",
   "like": "kabi; yoqtirmoq",
   "snowshoes": "qor poyabzali",
   "twelve": "o‘n ikki",
   "countries": "mamlakat",
   "including": "o‘z ichiga olmoq",
   "uzbekistan": "O‘zbekiston",
   "kazakhstan": "Qozog‘iston",
   "kyrgyzstan": "Qirg‘iziston",
   "tajikistan": "Tojikiston",
   "china": "Xitoy",
   "mongolia": "Mo‘g‘uliston",
   "nepal": "Nepal",
   "leopards": "qoplon",
   "are": "bo‘lmoq (…dir)",
   "perfectly": "mukammal",
   "adapted": "moslashgan",
   "to": "…ga",
   "cold": "sovuq",
   "rocky": "toshloq",
   "places": "joy",
   "their": "ularning",
   "keeps": "saqlamoq",
   "them": "ularni",
   "warm": "iliq",
   "at": "…da",
   "temperatures": "harorat",
   "far": "uzoq",
   "below": "ostida",
   "zero": "nol",
   "helps": "yordam bermoq; yordam",
   "balance": "muvozanat saqlamoq",
   "on": "…da, ustida",
   "narrow": "tor",
   "rocks": "qoya; tosh",
   "covers": "yopmoq",
   "face": "yuz; duch kelmoq",
   "scarf": "sharf",
   "when": "qachon; …ganda",
   "they": "ular",
   "sleep": "uxlamoq; uyqu",
   "can": "…a olmoq",
   "jump": "sakramoq",
   "up": "yuqoriga",
   "about": "haqida; taxminan",
   "fifteen": "o‘n besh",
   "metres": "metr",
   "which": "qaysi",
   "catch": "tutmoq, ushlamoq",
   "wild": "yovvoyi",
   "sheep": "qo‘y",
   "goats": "echki",
   "steep": "tik",
   "mountain": "tog‘",
   "slopes": "yonbag‘ir",
   "very": "juda",
   "shy": "uyatchan",
   "hard": "qiyin; qattiq",
   "see": "ko‘rmoq",
   "even": "hatto",
   "people": "odamlar",
   "who": "kim",
   "live": "yashamoq",
   "rarely": "kamdan-kam",
   "meet": "uchrashmoq",
   "for": "uchun",
   "this": "bu",
   "reason": "sabab",
   "sometimes": "ba’zan",
   "called": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "ghosts": "arvoh",
   "scientists": "olim",
   "now": "hozir",
   "study": "o‘qimoq; tadqiqot",
   "camera": "kamera",
   "traps": "tuzoq",
   "cameras": "kamera",
   "take": "olmoq",
   "photo": "surat",
   "automatically": "avtomatik ravishda",
   "an": "bitta, bir (artikl)",
   "animal": "hayvon",
   "walks": "yurmoq; sayr",
   "past": "o‘tmish",
   "unfortunately": "afsuski",
   "danger": "xavf",
   "believe": "ishonmoq",
   "there": "u yerda; (there is/are) bor",
   "only": "faqat",
   "few": "oz",
   "thousand": "ming",
   "left": "qoldirdi; chap",
   "threatened": "tahdid solmoq",
   "by": "tomonidan; yonida",
   "hunters": "ovchi",
   "sell": "sotmoq",
   "bones": "suyak",
   "farmers": "dehqon",
   "kill": "o‘ldirmoq",
   "attack": "hujum qilmoq",
   "climate": "iqlim",
   "change": "o‘zgarmoq; o‘zgarish",
   "is": "bo‘lmoq (…dir)",
   "making": "qilmoq, yasamoq",
   "habitat": "yashash muhiti",
   "smaller": "kichik",
   "hunt": "ov qilmoq",
   "too": "ham; juda (ortiqcha)",
   "many": "ko‘p",
   "also": "ham, shuningdek",
   "lose": "yo‘qotmoq",
   "food": "ovqat",
   "several": "bir nechta",
   "organisations": "tashkilot",
   "working": "ishlamoq; ish",
   "protect": "himoya qilmoq",
   "protected": "himoya qilmoq",
   "areas": "hudud, mintaqa",
   "such": "shunday",
   "as": "…dek; sifatida",
   "ugam": "Ugom (Ugom-Chotqol milliy bog‘i)",
   "chatkal": "Chotqol",
   "national": "milliy",
   "park": "bog‘",
   "some": "ba’zi; biroz",
   "projects": "loyiha",
   "pay": "to‘lamoq",
   "kills": "o‘ldirmoq",
   "so": "shuning uchun; shunday",
   "do": "qilmoq",
   "not": "emas",
   "others": "boshqa",
   "train": "poyezd",
   "local": "mahalliy",
   "rangers": "qo‘riqchi",
   "protecting": "himoya qilmoq",
   "protects": "himoya qilmoq",
   "whole": "butun",
   "ecosystem": "ekotizim"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Snow leopards live in the mountains of Uzbekistan.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Snow leopards are easy to see in the wild.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Snow leopards can jump up to about fifteen metres.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "There are more snow leopards in Mongolia than in any other country.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "How does the snow leopard use its tail?",
    "options": [
     "to catch food",
     "to balance and to cover its face when it sleeps",
     "to dig in the snow"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What is a camera trap?",
    "options": [
     "a trap for catching leopards",
     "a camera that takes a photo when an animal walks past",
     "a camera used by hunters"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why do some projects pay farmers?",
    "options": [
     "to buy their land",
     "so that they do not kill leopards that kill their animals",
     "to feed the leopards"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "The snow leopard's large paws work like ___ .",
    "answer": "snowshoes"
   },
   {
    "type": "gap",
    "q": "Climate change is making the snow leopard's ___ smaller.",
    "answer": "habitat"
   },
   {
    "type": "gap",
    "q": "Some projects train local people as ___ .",
    "answer": "rangers"
   }
  ],
  "length": 288
 },
 {
  "n": 22,
  "week": 8,
  "topic": "Technology",
  "title": "Do we still need cash?",
  "gapWords": 2,
  "text": [
   "Not long ago, most people paid for everything with coins and banknotes. Today, in many countries, people pay with bank cards, phones and even watches. In some shops, you only need to scan a QR code. Will cash disappear completely?",
   "In some countries, it almost has. In Sweden, for example, only a small minority of payments in shops are made in cash, and some shops, cafés and even banks do not accept it at all. In China, hundreds of millions of people pay for almost everything with apps on their phones. In Uzbekistan too, card and QR payments have grown very fast in recent years.",
   "Digital payments have clear advantages. They are fast and convenient, and you do not need to carry a heavy wallet. You can see all your spending in an app, which helps you control your money. Shops do not need to count cash or worry about robberies. Digital payments also make it harder to hide income from the tax office.",
   "But many people worry about a world without cash. Not everyone has a bank account or a smartphone; older people, poor people and people in villages may find digital payments difficult. When the internet or the electricity stops, card payments can stop too. There are also questions about privacy: every digital payment leaves a record, so banks and companies know a lot about how we live. And with digital money, there is a risk of fraud and hacking.",
   "Because of these worries, some countries have decided to protect cash. They have made laws that say shops must accept it, or banks must keep cash machines open in small towns. Most experts think that, for many years, cash and digital payments will exist side by side."
  ],
  "words": [
   {
    "en": "cash",
    "uz": "naqd pul"
   },
   {
    "en": "coin",
    "uz": "tanga"
   },
   {
    "en": "banknote",
    "uz": "qog‘oz pul"
   },
   {
    "en": "scan",
    "uz": "skanerlamoq"
   },
   {
    "en": "QR code",
    "uz": "QR-kod"
   },
   {
    "en": "minority",
    "uz": "ozchilik"
   },
   {
    "en": "accept",
    "uz": "qabul qilmoq"
   },
   {
    "en": "digital",
    "uz": "raqamli"
   },
   {
    "en": "convenient",
    "uz": "qulay"
   },
   {
    "en": "spending",
    "uz": "xarajat"
   },
   {
    "en": "robbery",
    "uz": "talonchilik"
   },
   {
    "en": "income",
    "uz": "daromad"
   },
   {
    "en": "record",
    "uz": "yozuv, qayd"
   },
   {
    "en": "hacking",
    "uz": "xakerlik"
   },
   {
    "en": "cash machine",
    "uz": "bankomat"
   },
   {
    "en": "exist",
    "uz": "mavjud bo‘lmoq"
   },
   {
    "en": "side by side",
    "uz": "yonma-yon"
   }
  ],
  "marks": [
   {
    "f": "cash machines",
    "uz": "bankomat",
    "en": "cash machine"
   },
   {
    "f": "side by side",
    "uz": "yonma-yon",
    "en": "side by side"
   },
   {
    "f": "convenient",
    "uz": "qulay",
    "en": "convenient"
   },
   {
    "f": "banknotes",
    "uz": "qog‘oz pul",
    "en": "banknote"
   },
   {
    "f": "robberies",
    "uz": "talonchilik",
    "en": "robbery"
   },
   {
    "f": "minority",
    "uz": "ozchilik",
    "en": "minority"
   },
   {
    "f": "spending",
    "uz": "xarajat",
    "en": "spending"
   },
   {
    "f": "qr code",
    "uz": "QR-kod",
    "en": "QR code"
   },
   {
    "f": "digital",
    "uz": "raqamli",
    "en": "digital"
   },
   {
    "f": "hacking",
    "uz": "xakerlik",
    "en": "hacking"
   },
   {
    "f": "accept",
    "uz": "qabul qilmoq",
    "en": "accept"
   },
   {
    "f": "income",
    "uz": "daromad",
    "en": "income"
   },
   {
    "f": "record",
    "uz": "yozuv, qayd",
    "en": "record"
   },
   {
    "f": "coins",
    "uz": "tanga",
    "en": "coin"
   },
   {
    "f": "exist",
    "uz": "mavjud bo‘lmoq",
    "en": "exist"
   },
   {
    "f": "cash",
    "uz": "naqd pul",
    "en": "cash"
   },
   {
    "f": "scan",
    "uz": "skanerlamoq",
    "en": "scan"
   }
  ],
  "ideas": [
   {
    "label": "Trend",
    "text": "Sweden, China and Uzbekistan — fast growth of card, phone and QR payments."
   },
   {
    "label": "Advantages",
    "text": "fast, convenient, easy to control spending, no counting cash, fewer robberies, harder to hide income."
   },
   {
    "label": "Disadvantages",
    "text": "not everyone has a bank account or smartphone; no internet or electricity; privacy; fraud and hacking."
   },
   {
    "label": "Conclusion",
    "text": "cash and digital payments will exist side by side for many years."
   }
  ],
  "gloss": {
   "not": "emas",
   "long": "uzun; uzoq",
   "ago": "oldin",
   "most": "eng ko‘p; ko‘pchilik",
   "people": "odamlar",
   "paid": "to‘ladi",
   "for": "uchun",
   "everything": "hamma narsa",
   "with": "bilan",
   "coins": "tanga",
   "and": "va",
   "banknotes": "qog‘oz pul",
   "today": "bugun",
   "in": "…da, ichida",
   "many": "ko‘p",
   "countries": "mamlakat",
   "pay": "to‘lamoq",
   "bank": "bank",
   "cards": "karta",
   "phones": "telefon",
   "even": "hatto",
   "watches": "tomosha qilmoq",
   "some": "ba’zi; biroz",
   "shops": "do‘kon",
   "you": "sen, siz",
   "only": "faqat",
   "need": "kerak bo‘lmoq",
   "to": "…ga",
   "scan": "skanerlamoq",
   "a": "bitta, bir (artikl)",
   "qr": "QR (QR-kod)",
   "code": "kod",
   "will": "…adi (kelasi zamon)",
   "cash": "naqd pul",
   "disappear": "g‘oyib bo‘lmoq",
   "completely": "butunlay",
   "it": "u (narsa)",
   "almost": "deyarli",
   "has": "ega bo‘lmoq",
   "sweden": "Shvetsiya",
   "example": "misol",
   "small": "kichik",
   "minority": "ozchilik",
   "of": "…ning",
   "payments": "to‘lov",
   "are": "bo‘lmoq (…dir)",
   "made": "qildi, yasadi",
   "cafés": "kafe",
   "banks": "bank",
   "do": "qilmoq",
   "accept": "qabul qilmoq",
   "at": "…da",
   "all": "hamma, barcha",
   "china": "Xitoy",
   "hundreds": "yuz",
   "millions": "million",
   "apps": "ilova, dastur",
   "on": "…da, ustida",
   "their": "ularning",
   "uzbekistan": "O‘zbekiston",
   "too": "ham; juda (ortiqcha)",
   "card": "karta",
   "have": "ega bo‘lmoq",
   "grown": "o‘sgan",
   "very": "juda",
   "fast": "tez",
   "recent": "yaqindagi",
   "years": "yil",
   "digital": "raqamli",
   "clear": "aniq, tushunarli",
   "advantages": "ustunlik",
   "they": "ular",
   "convenient": "qulay",
   "carry": "olib yurmoq, tashimoq",
   "heavy": "og‘ir",
   "wallet": "hamyon",
   "can": "…a olmoq",
   "see": "ko‘rmoq",
   "your": "sening, sizning",
   "spending": "xarajat",
   "an": "bitta, bir (artikl)",
   "app": "ilova, dastur",
   "which": "qaysi",
   "helps": "yordam bermoq; yordam",
   "control": "nazorat",
   "money": "pul",
   "count": "sanamoq",
   "or": "yoki",
   "worry": "xavotirlanmoq",
   "about": "haqida; taxminan",
   "robberies": "talonchilik",
   "also": "ham, shuningdek",
   "make": "qilmoq, yasamoq",
   "harder": "qiyin; qattiq",
   "hide": "yashirmoq; berkinmoq",
   "income": "daromad",
   "from": "…dan",
   "the": "(aniq artikl)",
   "tax": "soliq solmoq / soliq",
   "office": "ofis",
   "but": "lekin",
   "world": "dunyo",
   "without": "…siz",
   "everyone": "hamma",
   "account": "hisob",
   "smartphone": "smartfon",
   "older": "eski; qari",
   "poor": "kambag‘al",
   "villages": "qishloq",
   "may": "…ishi mumkin",
   "find": "topmoq",
   "difficult": "qiyin",
   "when": "qachon; …ganda",
   "internet": "internet",
   "electricity": "elektr energiyasi",
   "stops": "to‘xtatmoq; to‘xtamoq",
   "stop": "to‘xtatmoq; to‘xtamoq",
   "there": "u yerda; (there is/are) bor",
   "questions": "savol",
   "privacy": "shaxsiy hayot",
   "every": "har bir",
   "payment": "to‘lov",
   "leaves": "qoldiradi; barglar",
   "record": "yozuv, qayd",
   "so": "shuning uchun; shunday",
   "companies": "kompaniya",
   "know": "bilmoq",
   "lot": "ko‘p (a lot of)",
   "how": "qanday; qancha",
   "we": "biz",
   "live": "yashamoq",
   "is": "bo‘lmoq (…dir)",
   "risk": "xavf ostiga qo‘ymoq / xavf, tavakkal",
   "fraud": "firibgarlik; aldov",
   "hacking": "xakerlik",
   "because": "chunki",
   "these": "bular",
   "worries": "xavotirlanmoq",
   "decided": "qaror qilmoq",
   "protect": "himoya qilmoq",
   "laws": "qonun",
   "that": "u; bu; …ki",
   "say": "aytmoq",
   "must": "…ishi shart",
   "keep": "saqlamoq",
   "machines": "mashina, qurilma",
   "open": "ochmoq; ochiq",
   "towns": "shaharcha",
   "experts": "mutaxassis",
   "think": "o‘ylamoq",
   "exist": "mavjud bo‘lmoq",
   "side": "tomon, jamoa",
   "by": "tomonidan; yonida"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "In Sweden, most payments in shops are made in cash.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Some banks in Sweden do not accept cash.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Card payments have grown fast in Uzbekistan.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Digital payments are cheaper for shops than cash.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "Why can digital payments help people control their money?",
    "options": [
     "They give discounts.",
     "You can see all your spending in an app.",
     "They stop you from buying things."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Who may find digital payments difficult?",
    "options": [
     "young people in cities",
     "older people and people in villages",
     "shop owners"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What have some countries done to protect cash?",
    "options": [
     "banned bank cards",
     "made laws that say shops must accept cash",
     "closed cash machines"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Shops do not need to worry about ___ .",
    "answer": "robberies"
   },
   {
    "type": "gap",
    "q": "Every digital payment leaves a ___ .",
    "answer": "record"
   },
   {
    "type": "gap",
    "q": "Cash and digital payments will exist side by ___ .",
    "answer": "side"
   }
  ],
  "length": 289
 },
 {
  "n": 23,
  "week": 8,
  "topic": "Work",
  "title": "Volunteering",
  "gapWords": 2,
  "text": [
   "A volunteer is someone who works without being paid, usually to help other people, animals or the environment. Volunteers clean parks, teach children, help in hospitals, visit old people, plant trees and work in animal shelters. After natural disasters, thousands of volunteers often arrive to help.",
   "Why would anyone work for free? The most common answer is simple: people want to help. But research shows that volunteering also benefits the volunteers themselves. People who volunteer regularly often feel happier and less lonely. They meet new people from different backgrounds and feel part of their community. Some studies even suggest that older people who volunteer stay healthier for longer.",
   "For young people, volunteering has extra advantages. It is a chance to learn skills that are not taught at school, such as organising events, leading a team or talking to strangers. Volunteers can try a field before choosing a career; for example, a student who volunteers in a hospital can find out if medicine is the right job for them. Many universities and employers also look at volunteering when they choose students or workers, because it shows responsibility and interest in other people.",
   "Volunteering is not always easy. It takes time, and some volunteer work, for example with people who are very ill or after disasters, can be emotionally hard. Good organisations train their volunteers and support them.",
   "How can you start? Think about what you care about and what you are good at. Look for local charities, schools, hospitals or environmental groups, or ask at your mahalla. Even a few hours a month can make a real difference to someone's life, and to your own."
  ],
  "words": [
   {
    "en": "volunteer",
    "uz": "ko‘ngilli"
   },
   {
    "en": "animal shelter",
    "uz": "hayvonlar boshpanasi"
   },
   {
    "en": "natural disaster",
    "uz": "tabiiy ofat"
   },
   {
    "en": "regularly",
    "uz": "muntazam ravishda"
   },
   {
    "en": "background",
    "uz": "kelib chiqish, muhit"
   },
   {
    "en": "organise",
    "uz": "tashkil qilmoq"
   },
   {
    "en": "event",
    "uz": "tadbir"
   },
   {
    "en": "lead",
    "uz": "boshqarmoq"
   },
   {
    "en": "field",
    "uz": "soha"
   },
   {
    "en": "career",
    "uz": "kasb, martaba"
   },
   {
    "en": "medicine",
    "uz": "tibbiyot"
   },
   {
    "en": "responsibility",
    "uz": "mas’uliyat"
   },
   {
    "en": "emotionally",
    "uz": "hissiy jihatdan"
   },
   {
    "en": "charity",
    "uz": "xayriya tashkiloti"
   },
   {
    "en": "environmental",
    "uz": "ekologik"
   },
   {
    "en": "mahalla",
    "uz": "mahalla"
   }
  ],
  "marks": [
   {
    "f": "natural disasters",
    "uz": "tabiiy ofat",
    "en": "natural disaster"
   },
   {
    "f": "animal shelters",
    "uz": "hayvonlar boshpanasi",
    "en": "animal shelter"
   },
   {
    "f": "responsibility",
    "uz": "mas’uliyat",
    "en": "responsibility"
   },
   {
    "f": "environmental",
    "uz": "ekologik",
    "en": "environmental"
   },
   {
    "f": "volunteering",
    "uz": "ko‘ngilli",
    "en": "volunteer"
   },
   {
    "f": "backgrounds",
    "uz": "kelib chiqish, muhit",
    "en": "background"
   },
   {
    "f": "emotionally",
    "uz": "hissiy jihatdan",
    "en": "emotionally"
   },
   {
    "f": "volunteers",
    "uz": "ko‘ngilli",
    "en": "volunteer"
   },
   {
    "f": "organising",
    "uz": "tashkil qilmoq",
    "en": "organise"
   },
   {
    "f": "volunteer",
    "uz": "ko‘ngilli",
    "en": "volunteer"
   },
   {
    "f": "regularly",
    "uz": "muntazam ravishda",
    "en": "regularly"
   },
   {
    "f": "charities",
    "uz": "xayriya tashkiloti",
    "en": "charity"
   },
   {
    "f": "medicine",
    "uz": "tibbiyot",
    "en": "medicine"
   },
   {
    "f": "leading",
    "uz": "boshqarmoq",
    "en": "lead"
   },
   {
    "f": "mahalla",
    "uz": "mahalla",
    "en": "mahalla"
   },
   {
    "f": "events",
    "uz": "tadbir",
    "en": "event"
   },
   {
    "f": "career",
    "uz": "kasb, martaba",
    "en": "career"
   },
   {
    "f": "field",
    "uz": "soha",
    "en": "field"
   }
  ],
  "ideas": [
   {
    "label": "What volunteers do",
    "text": "clean parks, teach, help in hospitals, visit old people, plant trees, help after disasters."
   },
   {
    "label": "Benefits for volunteers",
    "text": "happiness, less loneliness, new people, feeling part of the community, better health."
   },
   {
    "label": "For young people",
    "text": "new skills, trying a career, universities and employers value it."
   },
   {
    "label": "Advice",
    "text": "start with what you care about; even a few hours a month help."
   }
  ],
  "gloss": {
   "a": "bitta, bir (artikl)",
   "volunteer": "ko‘ngilli",
   "is": "bo‘lmoq (…dir)",
   "someone": "kimdir",
   "who": "kim",
   "works": "ishlamoq; ish",
   "without": "…siz",
   "being": "bo‘layotgan",
   "paid": "to‘ladi",
   "usually": "odatda",
   "to": "…ga",
   "help": "yordam bermoq; yordam",
   "other": "boshqa",
   "people": "odamlar",
   "animals": "hayvon",
   "or": "yoki",
   "the": "(aniq artikl)",
   "environment": "atrof-muhit",
   "volunteers": "ko‘ngilli",
   "clean": "toza; tozalamoq",
   "parks": "bog‘",
   "teach": "o‘rgatmoq",
   "children": "bolalar",
   "in": "…da, ichida",
   "hospitals": "kasalxona",
   "visit": "tashrif buyurmoq",
   "old": "eski; qari",
   "plant": "o‘simlik; ekmoq",
   "trees": "daraxt",
   "and": "va",
   "work": "ishlamoq; ish",
   "animal": "hayvon",
   "shelters": "boshpana",
   "after": "keyin",
   "natural": "tabiiy",
   "disasters": "falokat",
   "thousands": "ming",
   "of": "…ning",
   "often": "tez-tez",
   "arrive": "yetib kelmoq",
   "why": "nega",
   "would": "…ardi",
   "anyone": "har kim",
   "for": "uchun",
   "free": "bepul; bo‘sh",
   "most": "eng ko‘p; ko‘pchilik",
   "common": "keng tarqalgan; odatiy",
   "answer": "javob bermoq; javob",
   "simple": "oddiy",
   "want": "xohlamoq",
   "but": "lekin",
   "research": "tadqiqot",
   "shows": "ko‘rsatmoq",
   "that": "u; bu; …ki",
   "volunteering": "ko‘ngilli",
   "also": "ham, shuningdek",
   "benefits": "foyda ko‘rmoq / foyda",
   "themselves": "o‘zlarini",
   "regularly": "muntazam ravishda",
   "feel": "his qilmoq",
   "happier": "baxtli, xursand",
   "less": "kamroq",
   "lonely": "yolg‘iz, tanho",
   "they": "ular",
   "meet": "uchrashmoq",
   "new": "yangi",
   "from": "…dan",
   "different": "turli; farqli",
   "backgrounds": "kelib chiqish, muhit",
   "part": "qism",
   "their": "ularning",
   "community": "jamoa, hamjamiyat",
   "some": "ba’zi; biroz",
   "studies": "o‘qimoq; tadqiqot",
   "even": "hatto",
   "suggest": "taklif qilmoq",
   "older": "eski; qari",
   "stay": "turmoq, qolmoq",
   "healthier": "sog‘lom",
   "longer": "uzun; uzoq",
   "young": "yosh",
   "has": "ega bo‘lmoq",
   "extra": "qo‘shimcha",
   "advantages": "ustunlik",
   "it": "u (narsa)",
   "chance": "imkoniyat",
   "learn": "o‘rganmoq",
   "skills": "mahorat, ko‘nikma",
   "are": "bo‘lmoq (…dir)",
   "not": "emas",
   "taught": "o‘rgatdi",
   "at": "…da",
   "school": "maktab",
   "such": "shunday",
   "as": "…dek; sifatida",
   "organising": "tashkil qilmoq",
   "events": "tadbir",
   "leading": "boshqarmoq",
   "team": "jamoa, guruh",
   "talking": "gaplashmoq",
   "strangers": "notanish odam",
   "can": "…a olmoq",
   "try": "harakat qilmoq",
   "field": "soha",
   "before": "oldin",
   "choosing": "tanlamoq",
   "career": "kasb, martaba",
   "example": "misol",
   "student": "o‘quvchi, talaba",
   "hospital": "kasalxona",
   "find": "topmoq",
   "out": "tashqariga",
   "if": "agar",
   "medicine": "tibbiyot",
   "right": "to‘g‘ri; o‘ng",
   "job": "ish",
   "them": "ularni",
   "many": "ko‘p",
   "universities": "universitet",
   "employers": "ish beruvchi",
   "look": "qaramoq",
   "when": "qachon; …ganda",
   "choose": "tanlamoq",
   "students": "o‘quvchi, talaba",
   "workers": "ishchi",
   "because": "chunki",
   "responsibility": "mas’uliyat",
   "interest": "qiziqtirmoq / qiziqish",
   "always": "doim",
   "easy": "oson",
   "takes": "olmoq",
   "time": "vaqt; marta",
   "with": "bilan",
   "very": "juda",
   "ill": "kasal",
   "be": "bo‘lmoq (…dir)",
   "emotionally": "hissiy jihatdan",
   "hard": "qiyin; qattiq",
   "good": "yaxshi",
   "organisations": "tashkilot",
   "train": "poyezd",
   "support": "qo‘llab- quvvatlamoq / qo‘llab-quvvatlash",
   "how": "qanday; qancha",
   "you": "sen, siz",
   "start": "boshlamoq",
   "think": "o‘ylamoq",
   "about": "haqida; taxminan",
   "what": "nima",
   "care": "g‘amxo‘rlik",
   "local": "mahalliy",
   "charities": "xayriya tashkiloti",
   "schools": "maktab",
   "environmental": "ekologik",
   "groups": "guruh",
   "ask": "so‘ramoq",
   "your": "sening, sizning",
   "mahalla": "mahalla",
   "few": "oz",
   "hours": "soat",
   "month": "oy",
   "make": "qilmoq, yasamoq",
   "real": "haqiqiy",
   "difference": "farq",
   "someone's": "kimdir",
   "life": "hayot",
   "own": "o‘z"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Volunteers are not paid for their work.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "People who volunteer often feel more lonely.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Most volunteers are young people.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Universities sometimes look at volunteering when they choose students.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "How can volunteering help a student choose a career?",
    "options": [
     "It pays well.",
     "The student can try a field first.",
     "It replaces university."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why can some volunteer work be hard?",
    "options": [
     "It is very boring.",
     "It can be emotionally hard.",
     "It needs a lot of money."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "According to the writer, how much time do you need to make a difference?",
    "options": [
     "every day",
     "even a few hours a month",
     "at least a year"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Thousands of volunteers often arrive after natural ___ .",
    "answer": "disasters"
   },
   {
    "type": "gap",
    "q": "Volunteering shows ___ and interest in other people.",
    "answer": "responsibility"
   },
   {
    "type": "gap",
    "q": "Look for local ___ , schools, hospitals or environmental groups.",
    "answer": "charities"
   }
  ],
  "length": 274
 },
 {
  "n": 24,
  "week": 8,
  "topic": "Crime",
  "title": "Why do young people commit crimes?",
  "gapWords": 2,
  "text": [
   "In most countries, crime statistics show a clear pattern: people between the ages of about fifteen and twenty-five commit a large share of crimes such as theft, fighting and damaging property. Most of them stop committing crimes as they get older. Why does this happen, and how can societies prevent it?",
   "Researchers point to several reasons. One is the teenage brain. The part of the brain that controls planning and self-control continues to develop until people are in their mid-twenties. Teenagers are therefore more likely to take risks and act without thinking about the consequences, especially when they are with friends.",
   "Friends are another important factor. Young people want to belong to a group, and if their friends steal or fight, they may do the same. Family problems, such as violence at home or parents who do not care where their children are, also increase the risk. So do poverty, leaving school early and having nothing to do. Boredom, as many youth workers say, is a big reason for trouble.",
   "What works to prevent youth crime? Studies show that harsh punishment alone is not very effective; young people who go to prison often commit more crimes later. Programmes that keep young people busy and give them a future work better: sports clubs, music and art projects, mentoring by older people they respect, and help to finish school and find a job.",
   "Early help for families is also important. When schools, social workers and the police work together, they can notice problems early and help a child before it is too late.",
   "Most young people never commit a serious crime. But for those who do, the right support can turn their lives in a better direction."
  ],
  "words": [
   {
    "en": "commit",
    "uz": "sodir etmoq (jinoyat)"
   },
   {
    "en": "statistics",
    "uz": "statistika"
   },
   {
    "en": "share",
    "uz": "ulush"
   },
   {
    "en": "theft",
    "uz": "o‘g‘irlik"
   },
   {
    "en": "society",
    "uz": "jamiyat"
   },
   {
    "en": "prevent",
    "uz": "oldini olmoq"
   },
   {
    "en": "develop",
    "uz": "rivojlanmoq"
   },
   {
    "en": "self-control",
    "uz": "o‘zini tuta bilish"
   },
   {
    "en": "therefore",
    "uz": "shuning uchun"
   },
   {
    "en": "consequence",
    "uz": "oqibat"
   },
   {
    "en": "factor",
    "uz": "omil"
   },
   {
    "en": "violence",
    "uz": "zo‘ravonlik"
   },
   {
    "en": "poverty",
    "uz": "qashshoqlik"
   },
   {
    "en": "boredom",
    "uz": "zerikish"
   },
   {
    "en": "youth worker",
    "uz": "yoshlar bilan ishlovchi"
   },
   {
    "en": "harsh",
    "uz": "qattiq, shafqatsiz"
   },
   {
    "en": "punishment",
    "uz": "jazo"
   },
   {
    "en": "effective",
    "uz": "samarali"
   },
   {
    "en": "prison",
    "uz": "qamoqxona"
   },
   {
    "en": "mentoring",
    "uz": "murabbiylik, ustozlik"
   },
   {
    "en": "direction",
    "uz": "yo‘nalish"
   }
  ],
  "marks": [
   {
    "f": "youth workers",
    "uz": "yoshlar bilan ishlovchi",
    "en": "youth worker"
   },
   {
    "f": "self-control",
    "uz": "o‘zini tuta bilish",
    "en": "self-control"
   },
   {
    "f": "consequences",
    "uz": "oqibat",
    "en": "consequence"
   },
   {
    "f": "committing",
    "uz": "sodir etmoq (jinoyat)",
    "en": "commit"
   },
   {
    "f": "statistics",
    "uz": "statistika",
    "en": "statistics"
   },
   {
    "f": "punishment",
    "uz": "jazo",
    "en": "punishment"
   },
   {
    "f": "societies",
    "uz": "jamiyat",
    "en": "society"
   },
   {
    "f": "therefore",
    "uz": "shuning uchun",
    "en": "therefore"
   },
   {
    "f": "effective",
    "uz": "samarali",
    "en": "effective"
   },
   {
    "f": "mentoring",
    "uz": "murabbiylik, ustozlik",
    "en": "mentoring"
   },
   {
    "f": "direction",
    "uz": "yo‘nalish",
    "en": "direction"
   },
   {
    "f": "violence",
    "uz": "zo‘ravonlik",
    "en": "violence"
   },
   {
    "f": "prevent",
    "uz": "oldini olmoq",
    "en": "prevent"
   },
   {
    "f": "develop",
    "uz": "rivojlanmoq",
    "en": "develop"
   },
   {
    "f": "poverty",
    "uz": "qashshoqlik",
    "en": "poverty"
   },
   {
    "f": "boredom",
    "uz": "zerikish",
    "en": "boredom"
   },
   {
    "f": "commit",
    "uz": "sodir etmoq (jinoyat)",
    "en": "commit"
   },
   {
    "f": "factor",
    "uz": "omil",
    "en": "factor"
   },
   {
    "f": "prison",
    "uz": "qamoqxona",
    "en": "prison"
   },
   {
    "f": "share",
    "uz": "ulush",
    "en": "share"
   },
   {
    "f": "theft",
    "uz": "o‘g‘irlik",
    "en": "theft"
   },
   {
    "f": "harsh",
    "uz": "qattiq, shafqatsiz",
    "en": "harsh"
   }
  ],
  "ideas": [
   {
    "label": "Causes",
    "text": "the teenage brain (risk-taking), friends, family problems, poverty, leaving school, boredom."
   },
   {
    "label": "What does not work",
    "text": "harsh punishment alone; prison often leads to more crime."
   },
   {
    "label": "What works",
    "text": "sports, music and art, mentoring, help with school and jobs, early help for families."
   },
   {
    "label": "Opinion",
    "text": "The right support can turn young lives in a better direction."
   }
  ],
  "gloss": {
   "in": "…da, ichida",
   "most": "eng ko‘p; ko‘pchilik",
   "countries": "mamlakat",
   "crime": "jinoyat",
   "statistics": "statistika",
   "show": "ko‘rsatmoq",
   "a": "bitta, bir (artikl)",
   "clear": "aniq, tushunarli",
   "pattern": "naqsh, andaza",
   "people": "odamlar",
   "between": "orasida",
   "the": "(aniq artikl)",
   "ages": "yosh",
   "of": "…ning",
   "about": "haqida; taxminan",
   "fifteen": "o‘n besh",
   "and": "va",
   "twenty": "yigirma",
   "five": "besh",
   "commit": "sodir etmoq (jinoyat)",
   "large": "katta",
   "share": "ulush",
   "crimes": "jinoyat",
   "such": "shunday",
   "as": "…dek; sifatida",
   "theft": "o‘g‘irlik",
   "fighting": "urishish, mushtlashish",
   "damaging": "zarar",
   "property": "mulk, ko‘chmas mulk",
   "them": "ularni",
   "stop": "to‘xtatmoq; to‘xtamoq",
   "committing": "sodir etmoq (jinoyat)",
   "they": "ular",
   "get": "olmoq; bo‘lib qolmoq",
   "older": "eski; qari",
   "why": "nega",
   "does": "qilmoq",
   "this": "bu",
   "happen": "sodir bo‘lmoq",
   "how": "qanday; qancha",
   "can": "…a olmoq",
   "societies": "jamiyat",
   "prevent": "oldini olmoq",
   "it": "u (narsa)",
   "researchers": "tadqiqotchi",
   "point": "nuqta; point out — ta’kidlamoq",
   "to": "…ga",
   "several": "bir nechta",
   "reasons": "sabab",
   "one": "bir",
   "is": "bo‘lmoq (…dir)",
   "teenage": "o‘smirlik",
   "brain": "miya",
   "part": "qism",
   "that": "u; bu; …ki",
   "controls": "nazorat",
   "planning": "rejalashtirmoq",
   "self": "o‘zi (self-service — o‘z-o‘ziga xizmat)",
   "control": "nazorat",
   "continues": "davom etmoq",
   "develop": "rivojlanmoq",
   "until": "…gacha",
   "are": "bo‘lmoq (…dir)",
   "their": "ularning",
   "mid": "o‘rtasi (mid-twenties — yigirma besh yosh atrofi)",
   "twenties": "yigirma",
   "teenagers": "o‘smir",
   "therefore": "shuning uchun",
   "more": "ko‘proq",
   "likely": "ehtimol",
   "take": "olmoq",
   "risks": "xavf ostiga qo‘ymoq / xavf, tavakkal",
   "act": "harakat qilmoq",
   "without": "…siz",
   "thinking": "o‘ylamoq",
   "consequences": "oqibat",
   "especially": "ayniqsa",
   "when": "qachon; …ganda",
   "with": "bilan",
   "friends": "do‘st",
   "another": "boshqa bir",
   "important": "muhim",
   "factor": "omil",
   "young": "yosh",
   "want": "xohlamoq",
   "belong": "tegishli bo‘lmoq",
   "group": "guruh",
   "if": "agar",
   "steal": "o‘g‘irlamoq",
   "or": "yoki",
   "fight": "urishmoq",
   "may": "…ishi mumkin",
   "do": "qilmoq",
   "same": "bir xil",
   "family": "oila",
   "problems": "muammo",
   "violence": "zo‘ravonlik",
   "at": "…da",
   "home": "uy",
   "parents": "ota-ona",
   "who": "kim",
   "not": "emas",
   "care": "g‘amxo‘rlik",
   "where": "qayerda",
   "children": "bolalar",
   "also": "ham, shuningdek",
   "increase": "oshish",
   "risk": "xavf ostiga qo‘ymoq / xavf, tavakkal",
   "so": "shuning uchun; shunday",
   "poverty": "qashshoqlik",
   "leaving": "qoldirmoq; ketmoq",
   "school": "maktab",
   "early": "erta",
   "having": "ega bo‘lmoq",
   "nothing": "hech narsa",
   "boredom": "zerikish",
   "many": "ko‘p",
   "youth": "yoshlik, yoshlar",
   "workers": "ishchi",
   "say": "aytmoq",
   "big": "katta",
   "reason": "sabab",
   "for": "uchun",
   "trouble": "muammo; tashvish",
   "what": "nima",
   "works": "ishlamoq; ish",
   "studies": "o‘qimoq; tadqiqot",
   "harsh": "qattiq, shafqatsiz",
   "punishment": "jazo",
   "alone": "yolg‘iz",
   "very": "juda",
   "effective": "samarali",
   "go": "bormoq",
   "prison": "qamoqxona",
   "often": "tez-tez",
   "later": "keyinroq",
   "programmes": "dasturlamoq / dastur",
   "keep": "saqlamoq",
   "busy": "band",
   "give": "bermoq",
   "future": "kelajak",
   "work": "ishlamoq; ish",
   "better": "yaxshiroq",
   "sports": "sport",
   "clubs": "klub, jamiyat",
   "music": "musiqa",
   "art": "san’at",
   "projects": "loyiha",
   "mentoring": "murabbiylik, ustozlik",
   "by": "tomonidan; yonida",
   "respect": "hurmat qilmoq / hurmat",
   "help": "yordam bermoq; yordam",
   "finish": "tugatmoq",
   "find": "topmoq",
   "job": "ish",
   "families": "oila",
   "schools": "maktab",
   "social": "ijtimoiy",
   "police": "politsiya",
   "together": "birga",
   "notice": "payqamoq / e’lon",
   "child": "bola",
   "before": "oldin",
   "too": "ham; juda (ortiqcha)",
   "late": "kech",
   "never": "hech qachon",
   "serious": "jiddiy",
   "but": "lekin",
   "those": "ular, o‘shalar",
   "right": "to‘g‘ri; o‘ng",
   "support": "qo‘llab- quvvatlamoq / qo‘llab-quvvatlash",
   "turn": "burilmoq (turn off — o‘chirmoq)",
   "lives": "hayot",
   "direction": "yo‘nalish"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Most young people who commit crimes stop as they get older.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "The part of the brain that controls planning develops fully by the age of fifteen.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Girls commit fewer crimes than boys.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Harsh punishment alone is not very effective.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "Why are teenagers more likely to take risks?",
    "options": [
     "They have more money.",
     "The part of the brain for self-control is still developing.",
     "They do not go to school."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What do many youth workers say is a big reason for trouble?",
    "options": [
     "homework",
     "boredom",
     "sport"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Which programme works to prevent youth crime?",
    "options": [
     "longer prison sentences",
     "mentoring by older people they respect",
     "closing sports clubs"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Teenagers often act without thinking about the ___ .",
    "answer": "consequences"
   },
   {
    "type": "gap",
    "q": "Poverty and leaving school early increase the ___ .",
    "answer": "risk"
   },
   {
    "type": "gap",
    "q": "When schools, social workers and the police work together, they can notice problems ___ .",
    "answer": "early"
   }
  ],
  "length": 288
 },
 {
  "n": 25,
  "week": 9,
  "topic": "Health",
  "title": "Sitting is the new smoking?",
  "gapWords": 2,
  "text": [
   "Think about your day. You sit at breakfast, sit on the bus, sit at school or at work, sit in front of the TV and sit with your phone. Many people sit for nine or ten hours a day or even more. Some scientists have started to call sitting \"the new smoking\". Is it really so dangerous?",
   "Our bodies were made to move. For most of human history, people walked, carried things and worked with their hands for many hours every day. When we sit for a long time, the big muscles in our legs hardly work. The body burns less energy, the blood moves more slowly, and the body becomes worse at controlling sugar and fat in the blood.",
   "Research shows that people who sit for many hours a day have a higher risk of heart disease, type 2 diabetes and some cancers. Sitting for long periods is also bad for the back and the neck, especially when people sit with a bad posture over a laptop or phone.",
   "How much activity do we need? The World Health Organization recommends that adults do at least 150 minutes of moderate activity a week, such as fast walking or cycling. Children and teenagers should be active for at least sixty minutes every day.",
   "There is also good news: short breaks help. Experts suggest standing up and moving for a few minutes every thirty to sixty minutes. You can walk while you talk on the phone, use the stairs, stand up during adverts on TV or do some simple stretches. Some offices now have standing desks, and some schools give students short \"movement breaks\" between lessons.",
   "So, sitting is not exactly as dangerous as smoking, but too much of it is a real risk. The message is simple: sit less, move more."
  ],
  "words": [
   {
    "en": "smoking",
    "uz": "chekish"
   },
   {
    "en": "muscle",
    "uz": "muskul"
   },
   {
    "en": "hardly",
    "uz": "deyarli … emas"
   },
   {
    "en": "burn (burns)",
    "uz": "yoqmoq, sarflamoq (energiya)"
   },
   {
    "en": "type 2 diabetes",
    "uz": "2-tur qandli diabet"
   },
   {
    "en": "period",
    "uz": "muddat, davr"
   },
   {
    "en": "back",
    "uz": "bel, orqa"
   },
   {
    "en": "neck",
    "uz": "bo‘yin"
   },
   {
    "en": "posture",
    "uz": "qomat, o‘tirish holati"
   },
   {
    "en": "laptop",
    "uz": "noutbuk"
   },
   {
    "en": "activity",
    "uz": "faollik"
   },
   {
    "en": "moderate",
    "uz": "o‘rtacha"
   },
   {
    "en": "active",
    "uz": "faol"
   },
   {
    "en": "stand up",
    "uz": "o‘rnidan turmoq"
   },
   {
    "en": "advert",
    "uz": "reklama"
   },
   {
    "en": "stretch",
    "uz": "cho‘zilish mashqi"
   },
   {
    "en": "standing desk",
    "uz": "tik turib ishlash stoli"
   },
   {
    "en": "movement",
    "uz": "harakat"
   }
  ],
  "marks": [
   {
    "f": "type 2 diabetes",
    "uz": "2-tur qandli diabet",
    "en": "type 2 diabetes"
   },
   {
    "f": "standing desks",
    "uz": "tik turib ishlash stoli",
    "en": "standing desk"
   },
   {
    "f": "standing up",
    "uz": "o‘rnidan turmoq",
    "en": "stand up"
   },
   {
    "f": "stretches",
    "uz": "cho‘zilish mashqi",
    "en": "stretch"
   },
   {
    "f": "activity",
    "uz": "faollik",
    "en": "activity"
   },
   {
    "f": "moderate",
    "uz": "o‘rtacha",
    "en": "moderate"
   },
   {
    "f": "stand up",
    "uz": "o‘rnidan turmoq",
    "en": "stand up"
   },
   {
    "f": "movement",
    "uz": "harakat",
    "en": "movement"
   },
   {
    "f": "smoking",
    "uz": "chekish",
    "en": "smoking"
   },
   {
    "f": "muscles",
    "uz": "muskul",
    "en": "muscle"
   },
   {
    "f": "periods",
    "uz": "muddat, davr",
    "en": "period"
   },
   {
    "f": "posture",
    "uz": "qomat, o‘tirish holati",
    "en": "posture"
   },
   {
    "f": "adverts",
    "uz": "reklama",
    "en": "advert"
   },
   {
    "f": "hardly",
    "uz": "deyarli … emas",
    "en": "hardly"
   },
   {
    "f": "laptop",
    "uz": "noutbuk",
    "en": "laptop"
   },
   {
    "f": "active",
    "uz": "faol",
    "en": "active"
   },
   {
    "f": "burns",
    "uz": "yoqmoq, sarflamoq (energiya)",
    "en": "burn (burns)"
   },
   {
    "f": "back",
    "uz": "bel, orqa",
    "en": "back"
   },
   {
    "f": "neck",
    "uz": "bo‘yin",
    "en": "neck"
   }
  ],
  "ideas": [
   {
    "label": "Problem",
    "text": "many people sit for nine or ten hours a day; the body burns less energy and controls sugar and fat worse."
   },
   {
    "label": "Effects",
    "text": "heart disease, type 2 diabetes, some cancers, back and neck problems."
   },
   {
    "label": "Recommendation",
    "text": "adults 150 minutes of moderate activity a week; children 60 minutes a day."
   },
   {
    "label": "Solutions",
    "text": "stand up every 30–60 minutes, use stairs, stretches, standing desks, movement breaks at school."
   }
  ],
  "gloss": {
   "think": "o‘ylamoq",
   "about": "haqida; taxminan",
   "your": "sening, sizning",
   "day": "kun",
   "you": "sen, siz",
   "sit": "o‘tirmoq",
   "at": "…da",
   "breakfast": "nonushta",
   "on": "…da, ustida",
   "the": "(aniq artikl)",
   "bus": "avtobus",
   "school": "maktab",
   "or": "yoki",
   "work": "ishlamoq; ish",
   "in": "…da, ichida",
   "front": "old tomon",
   "of": "…ning",
   "tv": "televizor",
   "and": "va",
   "with": "bilan",
   "phone": "telefon",
   "many": "ko‘p",
   "people": "odamlar",
   "for": "uchun",
   "nine": "to‘qqiz",
   "ten": "o‘n",
   "hours": "soat",
   "a": "bitta, bir (artikl)",
   "even": "hatto",
   "more": "ko‘proq",
   "some": "ba’zi; biroz",
   "scientists": "olim",
   "have": "ega bo‘lmoq",
   "started": "boshlamoq",
   "to": "…ga",
   "call": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "sitting": "o‘tirmoq",
   "new": "yangi",
   "smoking": "chekish",
   "is": "bo‘lmoq (…dir)",
   "it": "u (narsa)",
   "really": "haqiqiy",
   "so": "shuning uchun; shunday",
   "dangerous": "xavfli",
   "our": "bizning",
   "bodies": "tana",
   "were": "edi",
   "made": "qildi, yasadi",
   "move": "harakatlanmoq; ko‘chmoq",
   "most": "eng ko‘p; ko‘pchilik",
   "human": "inson",
   "history": "tarix",
   "walked": "yurmoq; sayr",
   "carried": "olib yurmoq, tashimoq",
   "things": "narsa",
   "worked": "ishlamoq; ish",
   "their": "ularning",
   "hands": "qo‘l",
   "every": "har bir",
   "when": "qachon; …ganda",
   "we": "biz",
   "long": "uzun; uzoq",
   "time": "vaqt; marta",
   "big": "katta",
   "muscles": "muskul",
   "legs": "oyoq",
   "hardly": "deyarli … emas",
   "body": "tana",
   "burns": "yoqmoq, sarflamoq (energiya)",
   "less": "kamroq",
   "energy": "energiya",
   "blood": "qon",
   "moves": "harakatlanmoq; ko‘chmoq",
   "slowly": "sekin",
   "becomes": "bo‘lib qolmoq",
   "worse": "yomonroq",
   "controlling": "nazorat",
   "sugar": "shakar",
   "fat": "yog‘",
   "research": "tadqiqot",
   "shows": "ko‘rsatmoq",
   "that": "u; bu; …ki",
   "who": "kim",
   "higher": "baland",
   "risk": "xavf ostiga qo‘ymoq / xavf, tavakkal",
   "heart": "yurak",
   "disease": "kasallik (tibbiy)",
   "type": "tur",
   "diabetes": "qandli diabet",
   "cancers": "saraton",
   "periods": "muddat, davr",
   "also": "ham, shuningdek",
   "bad": "yomon",
   "back": "bel, orqa",
   "neck": "bo‘yin",
   "especially": "ayniqsa",
   "posture": "qomat, o‘tirish holati",
   "over": "ustida; …dan ortiq",
   "laptop": "noutbuk",
   "how": "qanday; qancha",
   "much": "ko‘p",
   "activity": "faollik",
   "do": "qilmoq",
   "need": "kerak bo‘lmoq",
   "world": "dunyo",
   "health": "sog‘liq",
   "organization": "tashkilot",
   "recommends": "tavsiya qilmoq",
   "adults": "katta yoshli odam",
   "least": "eng kami",
   "minutes": "daqiqa",
   "moderate": "o‘rtacha",
   "week": "hafta",
   "such": "shunday",
   "as": "…dek; sifatida",
   "fast": "tez",
   "walking": "piyoda yurish",
   "cycling": "velosiped haydash",
   "children": "bolalar",
   "teenagers": "o‘smir",
   "should": "…ishi kerak",
   "be": "bo‘lmoq (…dir)",
   "active": "faol",
   "sixty": "oltmish",
   "there": "u yerda; (there is/are) bor",
   "good": "yaxshi",
   "news": "yangilik",
   "short": "qisqa",
   "breaks": "sinmoq; tanaffus",
   "help": "yordam bermoq; yordam",
   "experts": "mutaxassis",
   "suggest": "taklif qilmoq",
   "standing": "turmoq",
   "up": "yuqoriga",
   "moving": "harakatlanmoq; ko‘chmoq",
   "few": "oz",
   "thirty": "o‘ttiz",
   "can": "…a olmoq",
   "walk": "yurmoq; sayr",
   "while": "…ayotganda",
   "talk": "gaplashmoq",
   "use": "ishlatmoq",
   "stairs": "zinapoya",
   "stand": "turmoq",
   "during": "davomida",
   "adverts": "reklama",
   "simple": "oddiy",
   "stretches": "cho‘zilish mashqi",
   "offices": "ofis",
   "now": "hozir",
   "desks": "stol (ish stoli)",
   "schools": "maktab",
   "give": "bermoq",
   "students": "o‘quvchi, talaba",
   "movement": "harakat",
   "between": "orasida",
   "lessons": "dars",
   "not": "emas",
   "exactly": "aniq",
   "but": "lekin",
   "too": "ham; juda (ortiqcha)",
   "real": "haqiqiy",
   "message": "xabar"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Some scientists call sitting \"the new smoking\".",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "When we sit, the muscles in our legs work very hard.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "People who work in offices sit more than students.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Children should be active for at least sixty minutes every day.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "How much moderate activity does the WHO recommend for adults?",
    "options": [
     "60 minutes a week",
     "150 minutes a week",
     "150 minutes a day"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What do experts suggest?",
    "options": [
     "Sit for two hours, then rest.",
     "Stand up and move every thirty to sixty minutes.",
     "Stop using phones."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What is the writer's final message?",
    "options": [
     "Sitting is worse than smoking.",
     "Sit less, move more.",
     "Never sit down."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Sitting with a bad ___ over a laptop is bad for the back and neck.",
    "answer": "posture"
   },
   {
    "type": "gap",
    "q": "Some offices now have standing ___ .",
    "answer": "desks"
   },
   {
    "type": "gap",
    "q": "Some schools give students short movement ___ between lessons.",
    "answer": "breaks"
   }
  ],
  "length": 298
 },
 {
  "n": 26,
  "week": 9,
  "topic": "Education",
  "title": "How long does it take to become an expert?",
  "gapWords": 2,
  "text": [
   "Have you heard that you need ten thousand hours of practice to become an expert at something? This idea became famous after a popular book in 2008. It was based on research by the psychologist Anders Ericsson, who studied violin students at a music academy in Berlin. He found that the best violinists had practised much more than the others: by the age of twenty, many of them had spent about ten thousand hours practising.",
   "But Ericsson himself said that the famous \"rule\" was too simple. First, ten thousand was only an average; some students practised much more, some less. Second, and more importantly, the type of practice matters as much as the number of hours.",
   "Ericsson called the best kind of practice \"deliberate practice\". It is very different from simply repeating something you can already do. In deliberate practice, you work on the things you cannot do well yet. You set a clear goal, concentrate fully, get feedback from a teacher or coach and then try again. It is often hard and not always fun. A guitarist who plays her favourite songs for two hours is having a nice time, but she may not improve much. A guitarist who spends thirty minutes slowly practising a difficult passage, again and again, until it is right, is doing deliberate practice.",
   "This idea is useful for students learning anything, including English. Reading easy texts and watching films you already understand is pleasant, but you learn faster when you work a little above your level: learning new words, writing and getting corrections, speaking about difficult topics.",
   "So, is talent not important? It plays a role, but research suggests that the right kind of practice is the biggest difference between good and excellent."
  ],
  "words": [
   {
    "en": "expert",
    "uz": "mutaxassis, ustasi"
   },
   {
    "en": "practice",
    "uz": "mashq"
   },
   {
    "en": "based on",
    "uz": "…ga asoslangan"
   },
   {
    "en": "violin",
    "uz": "skripka"
   },
   {
    "en": "academy",
    "uz": "akademiya"
   },
   {
    "en": "average",
    "uz": "o‘rtacha"
   },
   {
    "en": "deliberate practice",
    "uz": "ongli, maqsadli mashq"
   },
   {
    "en": "goal",
    "uz": "maqsad"
   },
   {
    "en": "fully",
    "uz": "to‘liq"
   },
   {
    "en": "feedback",
    "uz": "fikr-mulohaza (baho)"
   },
   {
    "en": "coach",
    "uz": "murabbiy"
   },
   {
    "en": "guitarist",
    "uz": "gitarachi"
   },
   {
    "en": "pleasant",
    "uz": "yoqimli"
   },
   {
    "en": "correction",
    "uz": "tuzatish"
   },
   {
    "en": "topic",
    "uz": "mavzu"
   },
   {
    "en": "talent",
    "uz": "iste’dod"
   },
   {
    "en": "excellent",
    "uz": "a’lo"
   }
  ],
  "marks": [
   {
    "f": "deliberate practice",
    "uz": "ongli, maqsadli mashq",
    "en": "deliberate practice"
   },
   {
    "f": "corrections",
    "uz": "tuzatish",
    "en": "correction"
   },
   {
    "f": "guitarist",
    "uz": "gitarachi",
    "en": "guitarist"
   },
   {
    "f": "excellent",
    "uz": "a’lo",
    "en": "excellent"
   },
   {
    "f": "practice",
    "uz": "mashq",
    "en": "practice"
   },
   {
    "f": "based on",
    "uz": "…ga asoslangan",
    "en": "based on"
   },
   {
    "f": "feedback",
    "uz": "fikr-mulohaza (baho)",
    "en": "feedback"
   },
   {
    "f": "pleasant",
    "uz": "yoqimli",
    "en": "pleasant"
   },
   {
    "f": "academy",
    "uz": "akademiya",
    "en": "academy"
   },
   {
    "f": "average",
    "uz": "o‘rtacha",
    "en": "average"
   },
   {
    "f": "expert",
    "uz": "mutaxassis, ustasi",
    "en": "expert"
   },
   {
    "f": "violin",
    "uz": "skripka",
    "en": "violin"
   },
   {
    "f": "topics",
    "uz": "mavzu",
    "en": "topic"
   },
   {
    "f": "talent",
    "uz": "iste’dod",
    "en": "talent"
   },
   {
    "f": "fully",
    "uz": "to‘liq",
    "en": "fully"
   },
   {
    "f": "coach",
    "uz": "murabbiy",
    "en": "coach"
   },
   {
    "f": "goal",
    "uz": "maqsad",
    "en": "goal"
   }
  ],
  "ideas": [
   {
    "label": "Famous idea",
    "text": "ten thousand hours of practice to become an expert (Ericsson's violin research)."
   },
   {
    "label": "Correction",
    "text": "ten thousand is only an average; the kind of practice matters most."
   },
   {
    "label": "Deliberate practice",
    "text": "clear goals, full concentration, feedback, working on weaknesses."
   },
   {
    "label": "For language learners",
    "text": "work a little above your level — new words, corrected writing, difficult topics."
   }
  ],
  "gloss": {
   "have": "ega bo‘lmoq",
   "you": "sen, siz",
   "heard": "eshitmoq",
   "that": "u; bu; …ki",
   "need": "kerak bo‘lmoq",
   "ten": "o‘n",
   "thousand": "ming",
   "hours": "soat",
   "of": "…ning",
   "practice": "mashq",
   "to": "…ga",
   "become": "bo‘lib qolmoq",
   "an": "bitta, bir (artikl)",
   "expert": "mutaxassis, ustasi",
   "at": "…da",
   "something": "nimadir",
   "this": "bu",
   "idea": "g‘oya, fikr",
   "became": "bo‘lib qoldi",
   "famous": "taniqli, mashhur",
   "after": "keyin",
   "a": "bitta, bir (artikl)",
   "popular": "mashhur, sevimli",
   "book": "kitob",
   "in": "…da, ichida",
   "it": "u (narsa)",
   "was": "edi",
   "based": "asos; asoslamoq",
   "on": "…da, ustida",
   "research": "tadqiqot",
   "by": "tomonidan; yonida",
   "the": "(aniq artikl)",
   "psychologist": "psixolog",
   "anders": "Anders (ism)",
   "ericsson": "Erikson (familiya)",
   "who": "kim",
   "studied": "o‘qimoq; tadqiqot",
   "violin": "skripka",
   "students": "o‘quvchi, talaba",
   "music": "musiqa",
   "academy": "akademiya",
   "berlin": "Berlin",
   "he": "u (erkak)",
   "found": "topdi",
   "best": "eng yaxshi",
   "violinists": "skripkachi",
   "had": "ega edi",
   "practised": "mashq qilmoq",
   "much": "ko‘p",
   "more": "ko‘proq",
   "than": "…dan (ko‘ra)",
   "others": "boshqa",
   "age": "yosh",
   "twenty": "yigirma",
   "many": "ko‘p",
   "them": "ularni",
   "spent": "sarfladi",
   "about": "haqida; taxminan",
   "practising": "mashq qilmoq",
   "but": "lekin",
   "himself": "o‘zi",
   "said": "aytdi",
   "rule": "qoida",
   "too": "ham; juda (ortiqcha)",
   "simple": "oddiy",
   "first": "birinchi; avval",
   "only": "faqat",
   "average": "o‘rtacha",
   "some": "ba’zi; biroz",
   "less": "kamroq",
   "second": "ikkinchi; soniya",
   "and": "va",
   "importantly": "muhim",
   "type": "tur",
   "matters": "ahamiyatga ega bo‘lmoq",
   "as": "…dek; sifatida",
   "number": "raqam; son",
   "called": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "kind": "tur (a kind of — …ning bir turi); mehribon",
   "deliberate": "qasddan",
   "is": "bo‘lmoq (…dir)",
   "very": "juda",
   "different": "turli; farqli",
   "from": "…dan",
   "simply": "oddiygina",
   "repeating": "takrorlamoq",
   "can": "…a olmoq",
   "already": "allaqachon",
   "do": "qilmoq",
   "work": "ishlamoq; ish",
   "things": "narsa",
   "cannot": "…a olmaydi",
   "well": "yaxshi",
   "yet": "hali; ammo",
   "set": "qo‘ymoq; to‘plam",
   "clear": "aniq, tushunarli",
   "goal": "maqsad",
   "concentrate": "diqqatni jamlamoq",
   "fully": "to‘liq",
   "get": "olmoq; bo‘lib qolmoq",
   "feedback": "fikr-mulohaza (baho)",
   "teacher": "o‘qituvchi",
   "or": "yoki",
   "coach": "murabbiy",
   "then": "keyin; o‘shanda",
   "try": "harakat qilmoq",
   "again": "yana",
   "often": "tez-tez",
   "hard": "qiyin; qattiq",
   "not": "emas",
   "always": "doim",
   "fun": "zavq, ko‘ngilochar",
   "guitarist": "gitarachi",
   "plays": "o‘ynamoq",
   "her": "uning; uni (ayol)",
   "favourite": "sevimli",
   "songs": "qo‘shiq",
   "for": "uchun",
   "two": "ikki",
   "having": "ega bo‘lmoq",
   "nice": "chiroyli, yoqimli",
   "time": "vaqt; marta",
   "she": "u (ayol)",
   "may": "…ishi mumkin",
   "improve": "yaxshilamoq",
   "spends": "sarflamoq",
   "thirty": "o‘ttiz",
   "minutes": "daqiqa",
   "slowly": "sekin",
   "difficult": "qiyin",
   "passage": "parcha; o‘tish joyi",
   "until": "…gacha",
   "right": "to‘g‘ri; o‘ng",
   "doing": "qilayotgan",
   "useful": "foydali",
   "learning": "o‘rganmoq",
   "anything": "biror narsa, hech narsa",
   "including": "o‘z ichiga olmoq",
   "english": "ingliz (tili)",
   "reading": "o‘qimoq",
   "easy": "oson",
   "texts": "matn",
   "watching": "tomosha qilmoq",
   "films": "film",
   "understand": "tushunmoq",
   "pleasant": "yoqimli",
   "learn": "o‘rganmoq",
   "faster": "tez",
   "when": "qachon; …ganda",
   "little": "kichik; oz",
   "above": "ustida; yuqorida",
   "your": "sening, sizning",
   "level": "daraja",
   "new": "yangi",
   "words": "so‘z",
   "writing": "yozmoq",
   "getting": "olmoq; bo‘lib qolmoq",
   "corrections": "tuzatish",
   "speaking": "gapirmoq",
   "topics": "mavzu",
   "so": "shuning uchun; shunday",
   "talent": "iste’dod",
   "important": "muhim",
   "role": "rol; vazifa",
   "suggests": "taklif qilmoq",
   "biggest": "katta",
   "difference": "farq",
   "between": "orasida",
   "good": "yaxshi",
   "excellent": "a’lo"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "The ten-thousand-hour idea became famous after a book in 2008.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Ericsson studied football players.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Ericsson said that the \"rule\" was too simple.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Ericsson played the violin himself.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "What is deliberate practice?",
    "options": [
     "repeating what you can already do",
     "working on what you cannot do well yet, with feedback",
     "practising for ten thousand hours"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Which guitarist is doing deliberate practice?",
    "options": [
     "the one who plays her favourite songs",
     "the one who slowly practises a difficult passage until it is right",
     "the one who listens to music"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "According to research, what is the biggest difference between good and excellent?",
    "options": [
     "talent",
     "money",
     "the right kind of practice"
    ],
    "answer": 2
   },
   {
    "type": "gap",
    "q": "Ericsson studied violin students at a music academy in ___ .",
    "answer": "Berlin"
   },
   {
    "type": "gap",
    "q": "In deliberate practice, you get feedback from a teacher or ___ .",
    "answer": "coach"
   },
   {
    "type": "gap",
    "q": "You learn faster when you work a little above your ___ .",
    "answer": "level"
   }
  ],
  "length": 288
 },
 {
  "n": 27,
  "week": 9,
  "topic": "Environment",
  "title": "Food waste",
  "gapWords": 2,
  "text": [
   "Around the world, hundreds of millions of people do not have enough to eat. At the same time, about one third of all the food produced for people is lost or wasted. This is one of the strangest problems of our time.",
   "Food is lost and wasted at every step. On farms, some fruit and vegetables are left in the fields because they are not the \"right\" shape or size for supermarkets. During transport and storage, food can go bad, especially in hot countries without good refrigeration. Shops throw away food that is close to its \"best before\" date. And in homes, people buy too much, cook too much and forget food at the back of the fridge.",
   "Food waste is not only a moral problem; it is also an environmental one. Growing food uses land, water, energy and fertiliser. When food is thrown away, all of these resources are wasted too. Food that ends up in landfills produces methane, a gas that warms the planet even more strongly than carbon dioxide. If food waste were a country, it would be one of the biggest producers of greenhouse gases in the world.",
   "There are many ways to reduce food waste. Some supermarkets now sell \"ugly\" vegetables at lower prices, and some give food that is close to its date to food banks, which share it with people in need. Apps help restaurants sell leftover meals cheaply at the end of the day.",
   "At home, simple habits help: make a shopping list, check the fridge before you shop, store food correctly, use leftovers for the next meal and understand the labels. \"Use by\" means the food may not be safe after that date, but \"best before\" is only about quality; the food is often fine to eat after it."
  ],
  "words": [
   {
    "en": "food waste",
    "uz": "oziq-ovqat isrofi"
   },
   {
    "en": "produce",
    "uz": "ishlab chiqarmoq, yetishtirmoq"
   },
   {
    "en": "shape",
    "uz": "shakl"
   },
   {
    "en": "storage",
    "uz": "saqlash"
   },
   {
    "en": "go bad",
    "uz": "buzilmoq"
   },
   {
    "en": "refrigeration",
    "uz": "sovutish"
   },
   {
    "en": "best before",
    "uz": "…gacha iste’mol qilish ma’qul"
   },
   {
    "en": "fridge",
    "uz": "muzlatkich"
   },
   {
    "en": "moral",
    "uz": "axloqiy"
   },
   {
    "en": "fertiliser",
    "uz": "o‘g‘it"
   },
   {
    "en": "resource",
    "uz": "resurs, manba"
   },
   {
    "en": "methane",
    "uz": "metan"
   },
   {
    "en": "greenhouse gas",
    "uz": "issiqxona gazi"
   },
   {
    "en": "food bank",
    "uz": "oziq-ovqat banki (muhtojlarga beriladi)"
   },
   {
    "en": "in need",
    "uz": "muhtoj"
   },
   {
    "en": "leftover",
    "uz": "ortib qolgan ovqat"
   },
   {
    "en": "use by",
    "uz": "…gacha ishlatish shart"
   }
  ],
  "marks": [
   {
    "f": "greenhouse gases",
    "uz": "issiqxona gazi",
    "en": "greenhouse gas"
   },
   {
    "f": "refrigeration",
    "uz": "sovutish",
    "en": "refrigeration"
   },
   {
    "f": "best before",
    "uz": "…gacha iste’mol qilish ma’qul",
    "en": "best before"
   },
   {
    "f": "food waste",
    "uz": "oziq-ovqat isrofi",
    "en": "food waste"
   },
   {
    "f": "fertiliser",
    "uz": "o‘g‘it",
    "en": "fertiliser"
   },
   {
    "f": "food banks",
    "uz": "oziq-ovqat banki (muhtojlarga beriladi)",
    "en": "food bank"
   },
   {
    "f": "resources",
    "uz": "resurs, manba",
    "en": "resource"
   },
   {
    "f": "leftovers",
    "uz": "ortib qolgan ovqat",
    "en": "leftover"
   },
   {
    "f": "produces",
    "uz": "ishlab chiqarmoq, yetishtirmoq",
    "en": "produce"
   },
   {
    "f": "produced",
    "uz": "ishlab chiqarmoq, yetishtirmoq",
    "en": "produce"
   },
   {
    "f": "leftover",
    "uz": "ortib qolgan ovqat",
    "en": "leftover"
   },
   {
    "f": "storage",
    "uz": "saqlash",
    "en": "storage"
   },
   {
    "f": "methane",
    "uz": "metan",
    "en": "methane"
   },
   {
    "f": "in need",
    "uz": "muhtoj",
    "en": "in need"
   },
   {
    "f": "go bad",
    "uz": "buzilmoq",
    "en": "go bad"
   },
   {
    "f": "fridge",
    "uz": "muzlatkich",
    "en": "fridge"
   },
   {
    "f": "use by",
    "uz": "…gacha ishlatish shart",
    "en": "use by"
   },
   {
    "f": "shape",
    "uz": "shakl",
    "en": "shape"
   },
   {
    "f": "moral",
    "uz": "axloqiy",
    "en": "moral"
   }
  ],
  "ideas": [
   {
    "label": "Problem",
    "text": "about one third of all food is lost or wasted while millions are hungry."
   },
   {
    "label": "Where",
    "text": "farms (\"ugly\" vegetables), transport and storage, shops (\"best before\"), homes (buying and cooking too much)."
   },
   {
    "label": "Environmental effects",
    "text": "wasted land, water, energy, fertiliser; methane from landfills."
   },
   {
    "label": "Solutions",
    "text": "\"ugly\" vegetables, food banks, apps for leftover meals; shopping lists, leftovers, understanding labels."
   }
  ],
  "gloss": {
   "around": "atrofida",
   "the": "(aniq artikl)",
   "world": "dunyo",
   "hundreds": "yuz",
   "of": "…ning",
   "millions": "million",
   "people": "odamlar",
   "do": "qilmoq",
   "not": "emas",
   "have": "ega bo‘lmoq",
   "enough": "yetarli",
   "to": "…ga",
   "eat": "yemoq",
   "at": "…da",
   "same": "bir xil",
   "time": "vaqt; marta",
   "about": "haqida; taxminan",
   "one": "bir",
   "third": "uchinchi",
   "all": "hamma, barcha",
   "food": "ovqat",
   "produced": "ishlab chiqarmoq, yetishtirmoq",
   "for": "uchun",
   "is": "bo‘lmoq (…dir)",
   "lost": "yo‘qotdi; adashgan",
   "or": "yoki",
   "wasted": "isrof qilmoq / chiqindi",
   "this": "bu",
   "strangest": "g‘alati",
   "problems": "muammo",
   "our": "bizning",
   "and": "va",
   "every": "har bir",
   "step": "qadam",
   "on": "…da, ustida",
   "farms": "ferma",
   "some": "ba’zi; biroz",
   "fruit": "meva",
   "vegetables": "sabzavot",
   "are": "bo‘lmoq (…dir)",
   "left": "qoldirdi; chap",
   "in": "…da, ichida",
   "fields": "dala, maydon",
   "because": "chunki",
   "they": "ular",
   "right": "to‘g‘ri; o‘ng",
   "shape": "shakl",
   "size": "o‘lcham",
   "supermarkets": "supermarket",
   "during": "davomida",
   "transport": "transport",
   "storage": "saqlash",
   "can": "…a olmoq",
   "go": "bormoq",
   "bad": "yomon",
   "especially": "ayniqsa",
   "hot": "issiq",
   "countries": "mamlakat",
   "without": "…siz",
   "good": "yaxshi",
   "refrigeration": "sovutish",
   "shops": "do‘kon",
   "throw": "uloqtirmoq",
   "away": "uzoqqa",
   "that": "u; bu; …ki",
   "close": "yopmoq",
   "its": "uning",
   "best": "eng yaxshi",
   "before": "oldin",
   "date": "sana; muddat",
   "homes": "uy",
   "buy": "sotib olmoq",
   "too": "ham; juda (ortiqcha)",
   "much": "ko‘p",
   "cook": "ovqat pishirmoq",
   "forget": "unutmoq",
   "back": "orqaga; qaytib",
   "fridge": "muzlatkich",
   "waste": "isrof qilmoq / chiqindi",
   "only": "faqat",
   "a": "bitta, bir (artikl)",
   "moral": "axloqiy",
   "problem": "muammo",
   "it": "u (narsa)",
   "also": "ham, shuningdek",
   "an": "bitta, bir (artikl)",
   "environmental": "ekologik, atrof-muhit",
   "growing": "o‘smoq",
   "uses": "ishlatmoq",
   "land": "yer, quruqlik",
   "water": "suv",
   "energy": "energiya",
   "fertiliser": "o‘g‘it",
   "when": "qachon; …ganda",
   "thrown": "tashlangan",
   "these": "bular",
   "resources": "resurs, manba",
   "ends": "oxir",
   "up": "yuqoriga",
   "landfills": "chiqindixona",
   "produces": "ishlab chiqarmoq, yetishtirmoq",
   "methane": "metan",
   "gas": "gaz",
   "warms": "iliq",
   "planet": "sayyora",
   "even": "hatto",
   "more": "ko‘proq",
   "strongly": "kuchli",
   "than": "…dan (ko‘ra)",
   "carbon": "uglerod",
   "dioxide": "dioksid",
   "if": "agar",
   "were": "edi",
   "country": "mamlakat",
   "would": "…ardi",
   "be": "bo‘lmoq (…dir)",
   "biggest": "katta",
   "producers": "ishlab chiqaruvchi",
   "greenhouse": "issiqxona",
   "gases": "gaz",
   "there": "u yerda; (there is/are) bor",
   "many": "ko‘p",
   "ways": "yo‘l; usul",
   "reduce": "kamaytirmoq",
   "now": "hozir",
   "sell": "sotmoq",
   "ugly": "xunuk",
   "lower": "pasaytirmoq; pastki",
   "prices": "narx",
   "give": "bermoq",
   "banks": "bank",
   "which": "qaysi",
   "share": "bo‘lishmoq",
   "with": "bilan",
   "need": "kerak bo‘lmoq",
   "apps": "ilova, dastur",
   "help": "yordam bermoq; yordam",
   "restaurants": "restoran",
   "leftover": "ortib qolgan ovqat",
   "meals": "ovqatlanish, taom",
   "cheaply": "arzon",
   "end": "oxir",
   "day": "kun",
   "home": "uy",
   "simple": "oddiy",
   "habits": "odat",
   "make": "qilmoq, yasamoq",
   "shopping": "xarid qilish",
   "list": "ro‘yxat",
   "check": "tekshirmoq",
   "you": "sen, siz",
   "shop": "do‘kon",
   "store": "do‘kon; saqlamoq",
   "correctly": "to‘g‘ri",
   "use": "ishlatmoq",
   "leftovers": "ortib qolgan ovqat",
   "next": "keyingi",
   "meal": "ovqatlanish, taom",
   "understand": "tushunmoq",
   "labels": "yorliq",
   "by": "tomonidan; yonida",
   "means": "anglatmoq",
   "may": "…ishi mumkin",
   "safe": "xavfsiz",
   "after": "keyin",
   "but": "lekin",
   "quality": "sifat",
   "often": "tez-tez",
   "fine": "yaxshi, joyida"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "About one third of food produced for people is lost or wasted.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Supermarkets always accept vegetables of every shape.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "People in rich countries waste more food than people in poor countries.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Methane warms the planet more strongly than carbon dioxide.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "Why does food go bad during transport in hot countries?",
    "options": [
     "People eat it.",
     "There is no good refrigeration.",
     "It is too expensive."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What do food banks do?",
    "options": [
     "They lend money for food.",
     "They share food with people in need.",
     "They sell food at high prices."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What does \"best before\" mean?",
    "options": [
     "The food is dangerous after the date.",
     "The date is about quality; the food is often fine after it.",
     "You must throw the food away."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "People forget food at the back of the ___ .",
    "answer": "fridge"
   },
   {
    "type": "gap",
    "q": "Food in landfills produces ___ .",
    "answer": "methane"
   },
   {
    "type": "gap",
    "q": "Make a shopping ___ and check the fridge before you shop.",
    "answer": "list"
   }
  ],
  "length": 298
 },
 {
  "n": 28,
  "week": 10,
  "topic": "Technology",
  "title": "3D printing",
  "gapWords": 2,
  "text": [
   "A normal printer puts ink on paper. A 3D printer does something much more surprising: it makes real objects. It builds them layer by layer, from plastic, metal, concrete or even chocolate, using a design on a computer.",
   "The idea is not new; the first 3D printer was invented in the 1980s. But for a long time, 3D printers were huge and very expensive, and only big companies used them. Today, a small 3D printer costs about the same as a good phone, and many schools, libraries and families have one.",
   "3D printing is already changing many industries. Engineers use it to make prototypes, which are first test versions of a new product, in a few hours instead of weeks. Car and plane makers print special parts that are lighter and stronger than parts made in the traditional way.",
   "Medicine is one of the most exciting areas. Doctors print exact models of a patient's heart or bones from scans, so they can plan difficult operations. 3D printers can make hearing aids, dental crowns and prosthetic hands that fit one person perfectly. Prosthetic arms printed for children cost much less than traditional ones, which is important because children grow fast and need new ones often. Scientists are even trying to print living tissue.",
   "Construction is another area. In several countries, companies have printed whole houses from concrete in just a few days.",
   "There are problems too. Some people have printed dangerous objects like weapons, and printing with plastic can create waste. Most 3D printers are still slow for making large numbers of products. But many experts believe that in the future, people will print more and more of the things they need, at home or in local workshops, instead of buying them from factories far away."
  ],
  "words": [
   {
    "en": "printer",
    "uz": "printer"
   },
   {
    "en": "ink",
    "uz": "siyoh"
   },
   {
    "en": "object",
    "uz": "buyum, narsa"
   },
   {
    "en": "layer",
    "uz": "qatlam"
   },
   {
    "en": "concrete",
    "uz": "beton"
   },
   {
    "en": "invent",
    "uz": "ixtiro qilmoq"
   },
   {
    "en": "industry",
    "uz": "sanoat"
   },
   {
    "en": "prototype",
    "uz": "prototip (sinov nusxasi)"
   },
   {
    "en": "traditional",
    "uz": "an’anaviy"
   },
   {
    "en": "patient",
    "uz": "bemor"
   },
   {
    "en": "scan",
    "uz": "skanerlash (tasvir)"
   },
   {
    "en": "hearing aid",
    "uz": "eshitish apparati"
   },
   {
    "en": "dental crown",
    "uz": "tish qoplamasi"
   },
   {
    "en": "prosthetic",
    "uz": "protez"
   },
   {
    "en": "tissue",
    "uz": "to‘qima"
   },
   {
    "en": "construction",
    "uz": "qurilish"
   },
   {
    "en": "weapon",
    "uz": "qurol"
   },
   {
    "en": "workshop",
    "uz": "ustaxona"
   }
  ],
  "marks": [
   {
    "f": "dental crowns",
    "uz": "tish qoplamasi",
    "en": "dental crown"
   },
   {
    "f": "hearing aids",
    "uz": "eshitish apparati",
    "en": "hearing aid"
   },
   {
    "f": "construction",
    "uz": "qurilish",
    "en": "construction"
   },
   {
    "f": "traditional",
    "uz": "an’anaviy",
    "en": "traditional"
   },
   {
    "f": "industries",
    "uz": "sanoat",
    "en": "industry"
   },
   {
    "f": "prototypes",
    "uz": "prototip (sinov nusxasi)",
    "en": "prototype"
   },
   {
    "f": "prosthetic",
    "uz": "protez",
    "en": "prosthetic"
   },
   {
    "f": "workshops",
    "uz": "ustaxona",
    "en": "workshop"
   },
   {
    "f": "printers",
    "uz": "printer",
    "en": "printer"
   },
   {
    "f": "concrete",
    "uz": "beton",
    "en": "concrete"
   },
   {
    "f": "invented",
    "uz": "ixtiro qilmoq",
    "en": "invent"
   },
   {
    "f": "printer",
    "uz": "printer",
    "en": "printer"
   },
   {
    "f": "objects",
    "uz": "buyum, narsa",
    "en": "object"
   },
   {
    "f": "patient",
    "uz": "bemor",
    "en": "patient"
   },
   {
    "f": "weapons",
    "uz": "qurol",
    "en": "weapon"
   },
   {
    "f": "tissue",
    "uz": "to‘qima",
    "en": "tissue"
   },
   {
    "f": "layer",
    "uz": "qatlam",
    "en": "layer"
   },
   {
    "f": "scans",
    "uz": "skanerlash (tasvir)",
    "en": "scan"
   },
   {
    "f": "ink",
    "uz": "siyoh",
    "en": "ink"
   }
  ],
  "ideas": [
   {
    "label": "How it works",
    "text": "objects built layer by layer from a computer design."
   },
   {
    "label": "Uses",
    "text": "prototypes, light and strong car and plane parts, medical models, hearing aids, prosthetic hands, houses."
   },
   {
    "label": "Advantages",
    "text": "fast, cheap, made to fit one person perfectly."
   },
   {
    "label": "Problems",
    "text": "dangerous objects like weapons, plastic waste, slow for large numbers."
   }
  ],
  "gloss": {
   "a": "bitta, bir (artikl)",
   "normal": "odatiy; normal",
   "printer": "printer",
   "puts": "qo‘ymoq",
   "ink": "siyoh",
   "on": "…da, ustida",
   "paper": "qog‘oz; ilmiy maqola",
   "d": "(3D — uch o‘lchamli)",
   "does": "qilmoq",
   "something": "nimadir",
   "much": "ko‘p",
   "more": "ko‘proq",
   "surprising": "hayrat, ajablanish",
   "it": "u (narsa)",
   "makes": "qilmoq, yasamoq",
   "real": "haqiqiy",
   "objects": "buyum, narsa",
   "builds": "qurmoq",
   "them": "ularni",
   "layer": "qatlam",
   "by": "tomonidan; yonida",
   "from": "…dan",
   "plastic": "plastmassa",
   "metal": "metall",
   "concrete": "beton",
   "or": "yoki",
   "even": "hatto",
   "chocolate": "shokolad",
   "using": "ishlatmoq",
   "design": "loyihalashtirmoq / dizayn",
   "computer": "kompyuter",
   "the": "(aniq artikl)",
   "idea": "g‘oya, fikr",
   "is": "bo‘lmoq (…dir)",
   "not": "emas",
   "new": "yangi",
   "first": "birinchi; avval",
   "was": "edi",
   "invented": "ixtiro qilmoq",
   "in": "…da, ichida",
   "s": "(1990s — 1990-yillar)",
   "but": "lekin",
   "for": "uchun",
   "long": "uzun; uzoq",
   "time": "vaqt; marta",
   "printers": "printer",
   "were": "edi",
   "huge": "ulkan",
   "and": "va",
   "very": "juda",
   "expensive": "qimmat",
   "only": "faqat",
   "big": "katta",
   "companies": "kompaniya",
   "used": "ishlatmoq",
   "today": "bugun",
   "small": "kichik",
   "costs": "turmoq (narxda) / narx",
   "about": "haqida; taxminan",
   "same": "bir xil",
   "as": "…dek; sifatida",
   "good": "yaxshi",
   "phone": "telefon",
   "many": "ko‘p",
   "schools": "maktab",
   "libraries": "kutubxona",
   "families": "oila",
   "have": "ega bo‘lmoq",
   "one": "bir",
   "printing": "chop etmoq; bosma",
   "already": "allaqachon",
   "changing": "o‘zgarmoq; o‘zgarish",
   "industries": "sanoat",
   "engineers": "muhandis",
   "use": "ishlatmoq",
   "to": "…ga",
   "make": "qilmoq, yasamoq",
   "prototypes": "prototip (sinov nusxasi)",
   "which": "qaysi",
   "are": "bo‘lmoq (…dir)",
   "test": "test, sinov",
   "versions": "versiya",
   "of": "…ning",
   "product": "mahsulot",
   "few": "oz",
   "hours": "soat",
   "instead": "o‘rniga",
   "weeks": "hafta",
   "car": "mashina",
   "plane": "samolyot",
   "makers": "ishlab chiqaruvchi",
   "print": "chop etmoq; bosma",
   "special": "maxsus",
   "parts": "qism",
   "that": "u; bu; …ki",
   "lighter": "yorug‘; yengil",
   "stronger": "kuchli",
   "than": "…dan (ko‘ra)",
   "made": "qildi, yasadi",
   "traditional": "an’anaviy",
   "way": "yo‘l; usul",
   "medicine": "dori, tibbiyot",
   "most": "eng ko‘p; ko‘pchilik",
   "exciting": "hayajonli",
   "areas": "hudud, mintaqa",
   "doctors": "shifokor",
   "exact": "aniq",
   "models": "model, nusxa",
   "patient's": "bemorning",
   "heart": "yurak",
   "bones": "suyak",
   "scans": "skanerlash (tasvir)",
   "so": "shuning uchun; shunday",
   "they": "ular",
   "can": "…a olmoq",
   "plan": "rejalashtirmoq",
   "difficult": "qiyin",
   "operations": "operatsiyalar (jarrohlik)",
   "hearing": "eshitmoq",
   "aids": "yordam bermoq",
   "dental": "tishga oid",
   "crowns": "toj",
   "prosthetic": "protez",
   "hands": "qo‘l",
   "fit": "mos kelmoq",
   "person": "odam, shaxs",
   "perfectly": "mukammal",
   "arms": "qo‘l",
   "printed": "chop etmoq; bosma",
   "children": "bolalar",
   "cost": "turmoq (narxda) / narx",
   "less": "kamroq",
   "ones": "bir",
   "important": "muhim",
   "because": "chunki",
   "grow": "o‘smoq",
   "fast": "tez",
   "need": "kerak bo‘lmoq",
   "often": "tez-tez",
   "scientists": "olim",
   "trying": "harakat qilmoq",
   "living": "yashamoq",
   "tissue": "to‘qima",
   "construction": "qurilish",
   "another": "boshqa bir",
   "area": "hudud, mintaqa",
   "several": "bir nechta",
   "countries": "mamlakat",
   "whole": "butun",
   "houses": "uy",
   "just": "shunchaki; hozirgina",
   "days": "kun",
   "there": "u yerda; (there is/are) bor",
   "problems": "muammo",
   "too": "ham; juda (ortiqcha)",
   "some": "ba’zi; biroz",
   "people": "odamlar",
   "dangerous": "xavfli",
   "like": "kabi; yoqtirmoq",
   "weapons": "qurol",
   "with": "bilan",
   "create": "yaratmoq",
   "waste": "isrof qilmoq / chiqindi",
   "still": "hali ham",
   "slow": "sekin",
   "making": "qilmoq, yasamoq",
   "large": "katta",
   "numbers": "raqam; son",
   "products": "mahsulotlar",
   "experts": "mutaxassis",
   "believe": "ishonmoq",
   "future": "kelajak",
   "will": "…adi (kelasi zamon)",
   "things": "narsa",
   "at": "…da",
   "home": "uy",
   "local": "mahalliy",
   "workshops": "ustaxona",
   "buying": "sotib olmoq",
   "factories": "zavod, fabrika",
   "far": "uzoq",
   "away": "uzoqqa"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "The first 3D printer was invented in the 1980s.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Today, all 3D printers are very expensive.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Most schools in the world have a 3D printer.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Some companies have printed whole houses from concrete.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "What is a prototype?",
    "options": [
     "a very cheap product",
     "a first test version of a new product",
     "a part of a 3D printer"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why are printed prosthetic arms important for children?",
    "options": [
     "They are stronger.",
     "Children grow fast and need new ones often.",
     "They look better."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What do many experts believe about the future?",
    "options": [
     "3D printers will disappear.",
     "People will print more of the things they need.",
     "Factories will print houses only."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "A 3D printer builds objects ___ by layer.",
    "answer": "layer"
   },
   {
    "type": "gap",
    "q": "Doctors print exact models of a patient's heart or bones from ___ .",
    "answer": "scans"
   },
   {
    "type": "gap",
    "q": "Scientists are trying to print living ___ .",
    "answer": "tissue"
   }
  ],
  "length": 295
 },
 {
  "n": 29,
  "week": 10,
  "topic": "Work",
  "title": "Burnout",
  "gapWords": 2,
  "text": [
   "Everyone feels tired after a hard week. But some people feel tired all the time, even after a weekend or a holiday. They have lost interest in their work, they feel that nothing they do matters, and they cannot do their job as well as before. This condition is called burnout.",
   "In 2019, the World Health Organization described burnout in its official list of health problems. It says burnout is caused by stress at work that has not been managed successfully. It has three main signs: feeling exhausted, feeling negative or distant about your job, and doing your job less well.",
   "Burnout is common among people whose jobs are demanding, such as doctors, nurses, teachers and social workers, but it can happen in any job. Students can experience something similar too. The causes are often not only about how much work people have. Feeling that you have no control over your work, not getting recognition for your efforts, unfair treatment and a lack of support from managers and colleagues all increase the risk.",
   "Modern technology can make the problem worse. When people answer emails and messages in the evening and at weekends, they never really rest. Some countries, such as France, now have laws that give workers the \"right to disconnect\": the right not to answer work messages outside working hours.",
   "What can people do? Experts recommend setting clear limits between work and free time, taking real breaks, sleeping enough, doing sport and spending time with friends. Talking about the problem with a manager, a doctor or a psychologist is important. But experts also say that burnout is not just an individual problem. Companies need to organise work in a fair and healthy way, so that people do not burn out in the first place."
  ],
  "words": [
   {
    "en": "burnout",
    "uz": "kuyib qolish (ishdan butunlay charchash)"
   },
   {
    "en": "condition",
    "uz": "holat"
   },
   {
    "en": "describe",
    "uz": "ta’riflamoq"
   },
   {
    "en": "official",
    "uz": "rasmiy"
   },
   {
    "en": "exhausted",
    "uz": "holdan toygan"
   },
   {
    "en": "negative",
    "uz": "salbiy"
   },
   {
    "en": "distant",
    "uz": "befarq, uzoqlashgan"
   },
   {
    "en": "demanding",
    "uz": "og‘ir, ko‘p kuch talab qiladigan"
   },
   {
    "en": "recognition",
    "uz": "e’tirof"
   },
   {
    "en": "effort",
    "uz": "harakat, kuch"
   },
   {
    "en": "unfair",
    "uz": "adolatsiz"
   },
   {
    "en": "treatment",
    "uz": "munosabat"
   },
   {
    "en": "lack",
    "uz": "yetishmovchilik"
   },
   {
    "en": "manager",
    "uz": "rahbar, menejer"
   },
   {
    "en": "disconnect",
    "uz": "uzilmoq (aloqadan)"
   },
   {
    "en": "working hours",
    "uz": "ish vaqti"
   },
   {
    "en": "in the first place",
    "uz": "umuman, avvalo"
   }
  ],
  "marks": [
   {
    "f": "in the first place",
    "uz": "umuman, avvalo",
    "en": "in the first place"
   },
   {
    "f": "working hours",
    "uz": "ish vaqti",
    "en": "working hours"
   },
   {
    "f": "recognition",
    "uz": "e’tirof",
    "en": "recognition"
   },
   {
    "f": "disconnect",
    "uz": "uzilmoq (aloqadan)",
    "en": "disconnect"
   },
   {
    "f": "condition",
    "uz": "holat",
    "en": "condition"
   },
   {
    "f": "described",
    "uz": "ta’riflamoq",
    "en": "describe"
   },
   {
    "f": "exhausted",
    "uz": "holdan toygan",
    "en": "exhausted"
   },
   {
    "f": "demanding",
    "uz": "og‘ir, ko‘p kuch talab qiladigan",
    "en": "demanding"
   },
   {
    "f": "treatment",
    "uz": "munosabat",
    "en": "treatment"
   },
   {
    "f": "official",
    "uz": "rasmiy",
    "en": "official"
   },
   {
    "f": "negative",
    "uz": "salbiy",
    "en": "negative"
   },
   {
    "f": "managers",
    "uz": "rahbar, menejer",
    "en": "manager"
   },
   {
    "f": "burnout",
    "uz": "kuyib qolish (ishdan butunlay charchash)",
    "en": "burnout"
   },
   {
    "f": "distant",
    "uz": "befarq, uzoqlashgan",
    "en": "distant"
   },
   {
    "f": "efforts",
    "uz": "harakat, kuch",
    "en": "effort"
   },
   {
    "f": "manager",
    "uz": "rahbar, menejer",
    "en": "manager"
   },
   {
    "f": "unfair",
    "uz": "adolatsiz",
    "en": "unfair"
   },
   {
    "f": "lack",
    "uz": "yetishmovchilik",
    "en": "lack"
   }
  ],
  "ideas": [
   {
    "label": "What it is",
    "text": "constant tiredness, loss of interest, doing the job less well (WHO, 2019)."
   },
   {
    "label": "Causes",
    "text": "demanding jobs, no control, no recognition, unfair treatment, lack of support, messages after work."
   },
   {
    "label": "Solutions for individuals",
    "text": "clear limits, real breaks, sleep, sport, friends, talking to someone."
   },
   {
    "label": "Solutions for companies and countries",
    "text": "fair and healthy work; the \"right to disconnect\" (France)."
   }
  ],
  "gloss": {
   "everyone": "hamma",
   "feels": "his qilmoq",
   "tired": "charchagan",
   "after": "keyin",
   "a": "bitta, bir (artikl)",
   "hard": "qiyin; qattiq",
   "week": "hafta",
   "but": "lekin",
   "some": "ba’zi; biroz",
   "people": "odamlar",
   "feel": "his qilmoq",
   "all": "hamma, barcha",
   "the": "(aniq artikl)",
   "time": "vaqt; marta",
   "even": "hatto",
   "weekend": "hafta oxiri",
   "or": "yoki",
   "holiday": "ta’til, bayram",
   "they": "ular",
   "have": "ega bo‘lmoq",
   "lost": "yo‘qotdi; adashgan",
   "interest": "qiziqtirmoq / qiziqish",
   "in": "…da, ichida",
   "their": "ularning",
   "work": "ishlamoq; ish",
   "that": "u; bu; …ki",
   "nothing": "hech narsa",
   "do": "qilmoq",
   "matters": "ahamiyatga ega bo‘lmoq",
   "and": "va",
   "cannot": "…a olmaydi",
   "job": "ish",
   "as": "…dek; sifatida",
   "well": "yaxshi",
   "before": "oldin",
   "this": "bu",
   "condition": "holat",
   "is": "bo‘lmoq (…dir)",
   "called": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "burnout": "kuyib qolish (ishdan butunlay charchash)",
   "world": "dunyo",
   "health": "sog‘liq",
   "organization": "tashkilot",
   "described": "ta’riflamoq",
   "its": "uning",
   "official": "rasmiy",
   "list": "ro‘yxat",
   "of": "…ning",
   "problems": "muammo",
   "it": "u (narsa)",
   "says": "aytmoq",
   "caused": "sabab bo‘lmoq / sabab",
   "by": "tomonidan; yonida",
   "stress": "stress, zo‘riqish",
   "at": "…da",
   "has": "ega bo‘lmoq",
   "not": "emas",
   "been": "bo‘lgan",
   "managed": "boshqarmoq",
   "successfully": "muvaffaqiyatli tarzda",
   "three": "uch",
   "main": "asosiy",
   "signs": "belgi; ishora",
   "feeling": "tuyg‘u, his",
   "exhausted": "holdan toygan",
   "negative": "salbiy",
   "distant": "befarq, uzoqlashgan",
   "about": "haqida; taxminan",
   "your": "sening, sizning",
   "doing": "qilayotgan",
   "less": "kamroq",
   "common": "keng tarqalgan; odatiy",
   "among": "orasida",
   "whose": "kimning",
   "jobs": "ish",
   "are": "bo‘lmoq (…dir)",
   "demanding": "og‘ir, ko‘p kuch talab qiladigan",
   "such": "shunday",
   "doctors": "shifokor",
   "nurses": "hamshira",
   "teachers": "o‘qituvchi",
   "social": "ijtimoiy",
   "workers": "ishchi",
   "can": "…a olmoq",
   "happen": "sodir bo‘lmoq",
   "any": "har qanday; biror",
   "students": "o‘quvchi, talaba",
   "experience": "boshdan kechirmoq / tajriba",
   "something": "nimadir",
   "similar": "o‘xshash",
   "too": "ham; juda (ortiqcha)",
   "causes": "sabab bo‘lmoq / sabab",
   "often": "tez-tez",
   "only": "faqat",
   "how": "qanday; qancha",
   "much": "ko‘p",
   "you": "sen, siz",
   "no": "yo‘q; hech",
   "control": "nazorat",
   "over": "ustida; …dan ortiq",
   "getting": "olmoq; bo‘lib qolmoq",
   "recognition": "e’tirof",
   "for": "uchun",
   "efforts": "harakat, kuch",
   "unfair": "adolatsiz",
   "treatment": "munosabat",
   "lack": "yetishmovchilik",
   "support": "qo‘llab- quvvatlamoq / qo‘llab-quvvatlash",
   "from": "…dan",
   "managers": "rahbar, menejer",
   "colleagues": "hamkasb",
   "increase": "oshish",
   "risk": "xavf ostiga qo‘ymoq / xavf, tavakkal",
   "modern": "zamonaviy",
   "technology": "texnologiya",
   "make": "qilmoq, yasamoq",
   "problem": "muammo",
   "worse": "yomonroq",
   "when": "qachon; …ganda",
   "answer": "javob bermoq; javob",
   "emails": "elektron pochta",
   "messages": "xabar",
   "evening": "kechqurun",
   "weekends": "hafta oxiri",
   "never": "hech qachon",
   "really": "haqiqiy",
   "rest": "dam; qolgan qism",
   "countries": "mamlakat",
   "france": "Fransiya",
   "now": "hozir",
   "laws": "qonun",
   "give": "bermoq",
   "right": "to‘g‘ri; o‘ng",
   "to": "…ga",
   "disconnect": "uzilmoq (aloqadan)",
   "outside": "tashqarida",
   "working": "ishlamoq; ish",
   "hours": "soat",
   "what": "nima",
   "experts": "mutaxassis",
   "recommend": "tavsiya qilmoq",
   "setting": "qo‘ymoq; to‘plam",
   "clear": "aniq, tushunarli",
   "limits": "cheklamoq / chegara",
   "between": "orasida",
   "free": "bepul; bo‘sh",
   "taking": "olmoq",
   "real": "haqiqiy",
   "breaks": "sinmoq; tanaffus",
   "sleeping": "uxlamoq; uyqu",
   "enough": "yetarli",
   "sport": "sport",
   "spending": "sarflamoq",
   "with": "bilan",
   "friends": "do‘st",
   "talking": "gaplashmoq",
   "manager": "rahbar, menejer",
   "doctor": "shifokor",
   "psychologist": "psixolog",
   "important": "muhim",
   "also": "ham, shuningdek",
   "say": "aytmoq",
   "just": "shunchaki; hozirgina",
   "an": "bitta, bir (artikl)",
   "individual": "alohida shaxs",
   "companies": "kompaniya",
   "need": "kerak bo‘lmoq",
   "organise": "tashkil qilmoq",
   "fair": "adolatli; yarmarka",
   "healthy": "sog‘lom",
   "way": "yo‘l; usul",
   "so": "shuning uchun; shunday",
   "burn": "yoqmoq; kuymoq",
   "out": "tashqariga",
   "first": "birinchi; avval",
   "place": "joy"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Burnout is the same as feeling tired after a hard week.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "The WHO described burnout in 2019.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Burnout is more common in big companies than in small ones.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "In France, workers have a right not to answer work messages outside working hours.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "Which is one of the three main signs of burnout?",
    "options": [
     "eating too much",
     "feeling exhausted",
     "working longer hours"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why can modern technology make burnout worse?",
    "options": [
     "Computers are slow.",
     "People answer messages in the evening and at weekends.",
     "People use social media at work."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What do experts say about companies?",
    "options": [
     "They cannot help.",
     "They need to organise work in a fair and healthy way.",
     "They should pay more."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Burnout is common in ___ jobs, such as doctors and teachers.",
    "answer": "demanding"
   },
   {
    "type": "gap",
    "q": "Not getting ___ for your efforts increases the risk.",
    "answer": "recognition"
   },
   {
    "type": "gap",
    "q": "Experts recommend setting clear ___ between work and free time.",
    "answer": "limits"
   }
  ],
  "length": 294
 },
 {
  "n": 30,
  "week": 10,
  "topic": "Crime",
  "title": "Prison: punishment or a second chance?",
  "gapWords": 2,
  "text": [
   "What should happen to people who commit crimes? For most of history, the answer was simple: punish them. Prisons were places where criminals were locked away from society, often in very hard conditions. Today, many countries are asking a different question: how can prisons make sure that people do not commit crimes again after they leave?",
   "This question matters because many former prisoners return to crime. In some countries, more than half of the people who leave prison are arrested again within a few years. This is called reoffending, and it costs society a lot of money and causes more victims.",
   "Norway is often given as an example of a different approach. Norwegian prisons look more like student houses than traditional prisons. Prisoners have their own rooms, cook their own food, study and learn a trade. Guards are trained for two or three years and talk to the prisoners as people, not as numbers. The aim is to prepare prisoners for a normal life outside. Norway has one of the lowest reoffending rates in the world.",
   "Supporters of this approach say it is both humane and practical: education and job skills give people a real alternative to crime. Critics say that prison should be a punishment, and that victims and their families may feel that comfortable prisons are unfair. They also point out that Norway is a rich country with low crime, so its system may not work everywhere.",
   "Many countries now try to combine the two ideas. Prisoners lose their freedom as a punishment, but while they are in prison, they can finish school, learn a job and get help with problems such as addiction. After they leave, they get support to find a home and work."
  ],
  "words": [
   {
    "en": "prison",
    "uz": "qamoqxona"
   },
   {
    "en": "punish",
    "uz": "jazolamoq"
   },
   {
    "en": "lock away",
    "uz": "qamab qo‘ymoq"
   },
   {
    "en": "former",
    "uz": "sobiq"
   },
   {
    "en": "prisoner",
    "uz": "mahbus"
   },
   {
    "en": "arrest",
    "uz": "hibsga olmoq"
   },
   {
    "en": "reoffending",
    "uz": "qayta jinoyat qilish"
   },
   {
    "en": "approach",
    "uz": "yondashuv"
   },
   {
    "en": "trade",
    "uz": "hunar, kasb"
   },
   {
    "en": "guard",
    "uz": "qo‘riqchi"
   },
   {
    "en": "aim",
    "uz": "maqsad"
   },
   {
    "en": "rate",
    "uz": "darajasi, ko‘rsatkich"
   },
   {
    "en": "humane",
    "uz": "insonparvar"
   },
   {
    "en": "practical",
    "uz": "amaliy"
   },
   {
    "en": "alternative",
    "uz": "muqobil"
   },
   {
    "en": "combine",
    "uz": "birlashtirmoq"
   },
   {
    "en": "addiction",
    "uz": "qaramlik (giyohvandlik va h.k.)"
   }
  ],
  "marks": [
   {
    "f": "locked away",
    "uz": "qamab qo‘ymoq",
    "en": "lock away"
   },
   {
    "f": "reoffending",
    "uz": "qayta jinoyat qilish",
    "en": "reoffending"
   },
   {
    "f": "alternative",
    "uz": "muqobil",
    "en": "alternative"
   },
   {
    "f": "prisoners",
    "uz": "mahbus",
    "en": "prisoner"
   },
   {
    "f": "practical",
    "uz": "amaliy",
    "en": "practical"
   },
   {
    "f": "addiction",
    "uz": "qaramlik (giyohvandlik va h.k.)",
    "en": "addiction"
   },
   {
    "f": "arrested",
    "uz": "hibsga olmoq",
    "en": "arrest"
   },
   {
    "f": "approach",
    "uz": "yondashuv",
    "en": "approach"
   },
   {
    "f": "prisons",
    "uz": "qamoqxona",
    "en": "prison"
   },
   {
    "f": "combine",
    "uz": "birlashtirmoq",
    "en": "combine"
   },
   {
    "f": "prison",
    "uz": "qamoqxona",
    "en": "prison"
   },
   {
    "f": "punish",
    "uz": "jazolamoq",
    "en": "punish"
   },
   {
    "f": "former",
    "uz": "sobiq",
    "en": "former"
   },
   {
    "f": "guards",
    "uz": "qo‘riqchi",
    "en": "guard"
   },
   {
    "f": "humane",
    "uz": "insonparvar",
    "en": "humane"
   },
   {
    "f": "trade",
    "uz": "hunar, kasb",
    "en": "trade"
   },
   {
    "f": "rates",
    "uz": "darajasi, ko‘rsatkich",
    "en": "rate"
   },
   {
    "f": "aim",
    "uz": "maqsad",
    "en": "aim"
   }
  ],
  "ideas": [
   {
    "label": "Problem",
    "text": "many former prisoners commit crimes again (reoffending), which costs money and creates new victims."
   },
   {
    "label": "Norway's approach",
    "text": "normal rooms, study, trades, trained guards; one of the lowest reoffending rates."
   },
   {
    "label": "For",
    "text": "humane and practical — education and skills give an alternative to crime."
   },
   {
    "label": "Against",
    "text": "prison should be a punishment; victims may feel it is unfair; it may not work everywhere."
   }
  ],
  "gloss": {
   "what": "nima",
   "should": "…ishi kerak",
   "happen": "sodir bo‘lmoq",
   "to": "…ga",
   "people": "odamlar",
   "who": "kim",
   "commit": "(jinoyat) sodir etmoq",
   "crimes": "jinoyat",
   "for": "uchun",
   "most": "eng ko‘p; ko‘pchilik",
   "of": "…ning",
   "history": "tarix",
   "the": "(aniq artikl)",
   "answer": "javob bermoq; javob",
   "was": "edi",
   "simple": "oddiy",
   "punish": "jazolamoq",
   "them": "ularni",
   "prisons": "qamoqxona",
   "were": "edi",
   "places": "joy",
   "where": "qayerda",
   "criminals": "jinoyatchi / jinoiy",
   "locked": "qulflangan, qamalgan",
   "away": "uzoqqa",
   "from": "…dan",
   "society": "jamiyat",
   "often": "tez-tez",
   "in": "…da, ichida",
   "very": "juda",
   "hard": "qiyin; qattiq",
   "conditions": "holat; shart",
   "today": "bugun",
   "many": "ko‘p",
   "countries": "mamlakat",
   "are": "bo‘lmoq (…dir)",
   "asking": "so‘ramoq",
   "a": "bitta, bir (artikl)",
   "different": "turli; farqli",
   "question": "savol",
   "how": "qanday; qancha",
   "can": "…a olmoq",
   "make": "qilmoq, yasamoq",
   "sure": "ishonchli, amin",
   "that": "u; bu; …ki",
   "do": "qilmoq",
   "not": "emas",
   "again": "yana",
   "after": "keyin",
   "they": "ular",
   "leave": "qoldirmoq; ketmoq",
   "this": "bu",
   "matters": "ahamiyatga ega bo‘lmoq",
   "because": "chunki",
   "former": "sobiq",
   "prisoners": "mahbus",
   "return": "qaytmoq",
   "crime": "jinoyat",
   "some": "ba’zi; biroz",
   "more": "ko‘proq",
   "than": "…dan (ko‘ra)",
   "half": "yarim",
   "prison": "qamoqxona",
   "arrested": "hibsga olmoq",
   "within": "ichida; davomida",
   "few": "oz",
   "years": "yil",
   "is": "bo‘lmoq (…dir)",
   "called": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "reoffending": "qayta jinoyat qilish",
   "and": "va",
   "it": "u (narsa)",
   "costs": "turmoq (narxda) / narx",
   "lot": "ko‘p (a lot of)",
   "money": "pul",
   "causes": "sabab bo‘lmoq / sabab",
   "victims": "jabrlanganlar",
   "norway": "Norvegiya",
   "given": "berilgan",
   "as": "…dek; sifatida",
   "an": "bitta, bir (artikl)",
   "example": "misol",
   "approach": "yondashuv",
   "norwegian": "norvegiyalik",
   "look": "qaramoq",
   "like": "kabi; yoqtirmoq",
   "student": "o‘quvchi, talaba",
   "houses": "uy",
   "traditional": "an’anaviy",
   "have": "ega bo‘lmoq",
   "their": "ularning",
   "own": "o‘z",
   "rooms": "xona",
   "cook": "ovqat pishirmoq",
   "food": "ovqat",
   "study": "o‘qimoq; tadqiqot",
   "learn": "o‘rganmoq",
   "trade": "hunar, kasb",
   "guards": "qo‘riqchi",
   "trained": "poyezd",
   "two": "ikki",
   "or": "yoki",
   "three": "uch",
   "talk": "gaplashmoq",
   "numbers": "raqam; son",
   "aim": "maqsad",
   "prepare": "tayyorlamoq",
   "normal": "odatiy; normal",
   "life": "hayot",
   "outside": "tashqarida",
   "has": "ega bo‘lmoq",
   "one": "bir",
   "lowest": "past",
   "rates": "darajasi, ko‘rsatkich",
   "world": "dunyo",
   "supporters": "tarafdor",
   "say": "aytmoq",
   "both": "ikkalasi",
   "humane": "insonparvar",
   "practical": "amaliy",
   "education": "ta’lim",
   "job": "ish",
   "skills": "mahorat, ko‘nikma",
   "give": "bermoq",
   "real": "haqiqiy",
   "alternative": "muqobil",
   "critics": "tanqidchi",
   "be": "bo‘lmoq (…dir)",
   "punishment": "jazolash",
   "families": "oila",
   "may": "…ishi mumkin",
   "feel": "his qilmoq",
   "comfortable": "qulay",
   "unfair": "adolatsiz",
   "also": "ham, shuningdek",
   "point": "nuqta; point out — ta’kidlamoq",
   "out": "tashqariga",
   "rich": "boy",
   "country": "mamlakat",
   "with": "bilan",
   "low": "past",
   "so": "shuning uchun; shunday",
   "its": "uning",
   "system": "tizim",
   "work": "ishlamoq; ish",
   "everywhere": "hamma joyda",
   "now": "hozir",
   "try": "harakat qilmoq",
   "combine": "birlashtirmoq",
   "ideas": "g‘oya, fikr",
   "lose": "yo‘qotmoq",
   "freedom": "erkinlik",
   "but": "lekin",
   "while": "…ayotganda",
   "finish": "tugatmoq",
   "school": "maktab",
   "get": "olmoq; bo‘lib qolmoq",
   "help": "yordam bermoq; yordam",
   "problems": "muammo",
   "such": "shunday",
   "addiction": "qaramlik (giyohvandlik va h.k.)",
   "support": "qo‘llab- quvvatlamoq / qo‘llab-quvvatlash",
   "find": "topmoq",
   "home": "uy"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "In some countries, more than half of former prisoners are arrested again within a few years.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Norwegian prisons look like traditional prisons.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Norwegian prison guards are trained for two or three years.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Most Norwegian prisoners find a job after prison.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "What is \"reoffending\"?",
    "options": [
     "leaving prison early",
     "committing crimes again after prison",
     "working as a guard"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What do critics say about comfortable prisons?",
    "options": [
     "They are too expensive.",
     "Victims and their families may feel they are unfair.",
     "They make guards lazy."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What do many countries now try to do?",
    "options": [
     "close all prisons",
     "copy Norway exactly",
     "combine punishment with education and help"
    ],
    "answer": 2
   },
   {
    "type": "gap",
    "q": "In Norway, prisoners study and learn a ___ .",
    "answer": "trade"
   },
   {
    "type": "gap",
    "q": "Supporters say the approach is both humane and ___ .",
    "answer": "practical"
   },
   {
    "type": "gap",
    "q": "Prisoners can get help with problems such as ___ .",
    "answer": "addiction"
   }
  ],
  "length": 288
 },
 {
  "n": 31,
  "week": 11,
  "topic": "Health",
  "title": "Five a day",
  "gapWords": 2,
  "text": [
   "\"Eat more fruit and vegetables\" is one of the oldest pieces of health advice. But how much is enough? The World Health Organization recommends that adults eat at least four hundred grams of fruit and vegetables a day. Many countries turn this into a simple message: \"five a day\", which means five portions of about eighty grams each. One apple, a handful of grapes, a large tomato or three big spoons of cooked carrots are each one portion.",
   "Why are fruit and vegetables so important? They contain vitamins and minerals that the body needs, for example vitamin C, which helps the immune system, and potassium, which is good for blood pressure. They are rich in fibre, which helps digestion and makes us feel full for longer. Most of them also contain very few calories, so they help people keep a healthy weight. Studies have found that people who eat plenty of fruit and vegetables have a lower risk of heart disease, strokes and some cancers.",
   "Variety is important too. Fruit and vegetables of different colours contain different healthy substances. That is why doctors often say we should \"eat a rainbow\": red tomatoes, orange carrots, green spinach, purple aubergines and so on.",
   "Many people do not reach five a day. Here are some easy ideas. Add fruit to your breakfast. Keep a bowl of fruit on the table, where you can see it. Add extra vegetables to soups, plov and salads. Choose fruit or carrots as a snack instead of crisps or sweets.",
   "In Uzbekistan, this is easier than in many countries, because local markets are full of fresh, cheap and delicious fruit and vegetables for most of the year."
  ],
  "words": [
   {
    "en": "portion",
    "uz": "porsiya"
   },
   {
    "en": "handful",
    "uz": "hovuch"
   },
   {
    "en": "spoon",
    "uz": "qoshiq"
   },
   {
    "en": "carrot",
    "uz": "sabzi"
   },
   {
    "en": "mineral",
    "uz": "mineral modda"
   },
   {
    "en": "immune system",
    "uz": "immunitet tizimi"
   },
   {
    "en": "potassium",
    "uz": "kaliy"
   },
   {
    "en": "blood pressure",
    "uz": "qon bosimi"
   },
   {
    "en": "digestion",
    "uz": "hazm qilish"
   },
   {
    "en": "plenty of",
    "uz": "ko‘p"
   },
   {
    "en": "variety",
    "uz": "xilma-xillik"
   },
   {
    "en": "substance",
    "uz": "modda"
   },
   {
    "en": "rainbow",
    "uz": "kamalak"
   },
   {
    "en": "spinach",
    "uz": "ismaloq"
   },
   {
    "en": "aubergine",
    "uz": "baqlajon"
   },
   {
    "en": "snack",
    "uz": "yengil tamaddi"
   },
   {
    "en": "delicious",
    "uz": "mazali"
   }
  ],
  "marks": [
   {
    "f": "blood pressure",
    "uz": "qon bosimi",
    "en": "blood pressure"
   },
   {
    "f": "immune system",
    "uz": "immunitet tizimi",
    "en": "immune system"
   },
   {
    "f": "substances",
    "uz": "modda",
    "en": "substance"
   },
   {
    "f": "aubergines",
    "uz": "baqlajon",
    "en": "aubergine"
   },
   {
    "f": "potassium",
    "uz": "kaliy",
    "en": "potassium"
   },
   {
    "f": "digestion",
    "uz": "hazm qilish",
    "en": "digestion"
   },
   {
    "f": "plenty of",
    "uz": "ko‘p",
    "en": "plenty of"
   },
   {
    "f": "delicious",
    "uz": "mazali",
    "en": "delicious"
   },
   {
    "f": "portions",
    "uz": "porsiya",
    "en": "portion"
   },
   {
    "f": "minerals",
    "uz": "mineral modda",
    "en": "mineral"
   },
   {
    "f": "portion",
    "uz": "porsiya",
    "en": "portion"
   },
   {
    "f": "handful",
    "uz": "hovuch",
    "en": "handful"
   },
   {
    "f": "carrots",
    "uz": "sabzi",
    "en": "carrot"
   },
   {
    "f": "variety",
    "uz": "xilma-xillik",
    "en": "variety"
   },
   {
    "f": "rainbow",
    "uz": "kamalak",
    "en": "rainbow"
   },
   {
    "f": "spinach",
    "uz": "ismaloq",
    "en": "spinach"
   },
   {
    "f": "spoons",
    "uz": "qoshiq",
    "en": "spoon"
   },
   {
    "f": "snack",
    "uz": "yengil tamaddi",
    "en": "snack"
   }
  ],
  "ideas": [
   {
    "label": "Recommendation",
    "text": "at least 400 grams of fruit and vegetables a day — \"five a day\"."
   },
   {
    "label": "Benefits",
    "text": "vitamins, minerals, fibre, few calories; lower risk of heart disease, strokes and some cancers."
   },
   {
    "label": "Advice",
    "text": "\"eat a rainbow\"; fruit at breakfast; a fruit bowl on the table; extra vegetables; healthy snacks."
   },
   {
    "label": "Uzbekistan",
    "text": "local markets make it easy and cheap."
   }
  ],
  "gloss": {
   "eat": "yemoq",
   "more": "ko‘proq",
   "fruit": "meva",
   "and": "va",
   "vegetables": "sabzavot",
   "is": "bo‘lmoq (…dir)",
   "one": "bir",
   "of": "…ning",
   "the": "(aniq artikl)",
   "oldest": "eski; qari",
   "pieces": "bo‘lak",
   "health": "sog‘liq",
   "advice": "maslahat",
   "but": "lekin",
   "how": "qanday; qancha",
   "much": "ko‘p",
   "enough": "yetarli",
   "world": "dunyo",
   "organization": "tashkilot",
   "recommends": "tavsiya qilmoq",
   "that": "u; bu; …ki",
   "adults": "katta yoshli odam",
   "at": "…da",
   "least": "eng kami",
   "four": "to‘rt",
   "hundred": "yuz",
   "grams": "gramm",
   "a": "bitta, bir (artikl)",
   "day": "kun",
   "many": "ko‘p",
   "countries": "mamlakat",
   "turn": "burilmoq (turn off — o‘chirmoq)",
   "this": "bu",
   "into": "ichiga",
   "simple": "oddiy",
   "message": "xabar",
   "five": "besh",
   "which": "qaysi",
   "means": "anglatmoq",
   "portions": "porsiya",
   "about": "haqida; taxminan",
   "eighty": "sakson",
   "each": "har bir",
   "apple": "olma",
   "handful": "hovuch",
   "grapes": "uzum",
   "large": "katta",
   "tomato": "pomidor",
   "or": "yoki",
   "three": "uch",
   "big": "katta",
   "spoons": "qoshiq",
   "cooked": "ovqat pishirmoq",
   "carrots": "sabzi",
   "are": "bo‘lmoq (…dir)",
   "portion": "porsiya",
   "why": "nega",
   "so": "shuning uchun; shunday",
   "important": "muhim",
   "they": "ular",
   "contain": "tarkibida bo‘lmoq",
   "vitamins": "vitamin",
   "minerals": "mineral modda",
   "body": "tana",
   "needs": "kerak bo‘lmoq",
   "for": "uchun",
   "example": "misol",
   "vitamin": "vitamin",
   "c": "(vitamin C — C vitamini)",
   "helps": "yordam bermoq; yordam",
   "immune": "immun; ta’sirlanmaydigan",
   "system": "tizim",
   "potassium": "kaliy",
   "good": "yaxshi",
   "blood": "qon",
   "pressure": "bosim, stress",
   "rich": "boy",
   "in": "…da, ichida",
   "fibre": "kletchatka (tola)",
   "digestion": "hazm qilish",
   "makes": "qilmoq, yasamoq",
   "us": "bizni",
   "feel": "his qilmoq",
   "full": "to‘la",
   "longer": "uzun; uzoq",
   "most": "eng ko‘p; ko‘pchilik",
   "them": "ularni",
   "also": "ham, shuningdek",
   "very": "juda",
   "few": "oz",
   "calories": "kaloriya",
   "help": "yordam bermoq; yordam",
   "people": "odamlar",
   "keep": "saqlamoq",
   "healthy": "sog‘lom",
   "weight": "vazn",
   "studies": "o‘qimoq; tadqiqot",
   "have": "ega bo‘lmoq",
   "found": "topdi",
   "who": "kim",
   "plenty": "ko‘p, yetarlicha",
   "lower": "pasaytirmoq; pastki",
   "risk": "xavf ostiga qo‘ymoq / xavf, tavakkal",
   "heart": "yurak",
   "disease": "kasallik (tibbiy)",
   "strokes": "insult/zarba",
   "some": "ba’zi; biroz",
   "cancers": "saraton",
   "variety": "xilma-xillik",
   "too": "ham; juda (ortiqcha)",
   "different": "turli; farqli",
   "colours": "rang",
   "substances": "modda",
   "doctors": "shifokor",
   "often": "tez-tez",
   "say": "aytmoq",
   "we": "biz",
   "should": "…ishi kerak",
   "rainbow": "kamalak",
   "red": "qizil",
   "tomatoes": "pomidor",
   "orange": "to‘q sariq; apelsin",
   "green": "yashil",
   "spinach": "ismaloq",
   "purple": "binafsha",
   "aubergines": "baqlajon",
   "on": "…da, ustida",
   "do": "qilmoq",
   "not": "emas",
   "reach": "yetib bormoq",
   "here": "bu yerda",
   "easy": "oson",
   "ideas": "g‘oya, fikr",
   "add": "qo‘shmoq",
   "to": "…ga",
   "your": "sening, sizning",
   "breakfast": "nonushta",
   "bowl": "kosa",
   "table": "stol",
   "where": "qayerda",
   "you": "sen, siz",
   "can": "…a olmoq",
   "see": "ko‘rmoq",
   "it": "u (narsa)",
   "extra": "qo‘shimcha",
   "soups": "sho‘rva",
   "plov": "osh (palov)",
   "salads": "salat",
   "choose": "tanlamoq",
   "as": "…dek; sifatida",
   "snack": "yengil tamaddi",
   "instead": "o‘rniga",
   "crisps": "qarsildoq (ovqat); sof va sovuq (havo)",
   "sweets": "shirin",
   "uzbekistan": "O‘zbekiston",
   "easier": "oson",
   "than": "…dan (ko‘ra)",
   "because": "chunki",
   "local": "mahalliy",
   "markets": "bozor",
   "fresh": "toza; yangi",
   "cheap": "arzon",
   "delicious": "mazali",
   "year": "yil"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "The WHO recommends at least four hundred grams of fruit and vegetables a day.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "One portion is about eighty grams.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Fruit and vegetables usually contain a lot of calories.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Most people in Uzbekistan eat five portions a day.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "What does vitamin C help?",
    "options": [
     "digestion",
     "the immune system",
     "blood pressure"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What does \"eat a rainbow\" mean?",
    "options": [
     "Eat only red fruit.",
     "Eat fruit and vegetables of different colours.",
     "Eat after the rain."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Which is a good snack idea from the passage?",
    "options": [
     "crisps",
     "sweets",
     "fruit or carrots"
    ],
    "answer": 2
   },
   {
    "type": "gap",
    "q": "Fibre helps ___ and makes us feel full for longer.",
    "answer": "digestion"
   },
   {
    "type": "gap",
    "q": "Keep a bowl of fruit on the ___ , where you can see it.",
    "answer": "table"
   },
   {
    "type": "gap",
    "q": "Local markets are full of fresh, cheap and ___ fruit and vegetables.",
    "answer": "delicious"
   }
  ],
  "length": 279
 },
 {
  "n": 32,
  "week": 11,
  "topic": "Education",
  "title": "Paper or screen?",
  "gapWords": 2,
  "text": [
   "More and more students read on screens: textbooks on tablets, articles on laptops and messages on phones. Screens are convenient. One device can hold thousands of books, and digital texts can include videos, links and quizzes. But do we understand and remember as much when we read on a screen?",
   "Several large studies suggest that the answer is often no, at least for longer texts. When researchers compared students who read the same text on paper and on a screen, the paper readers often understood the text better, especially when the text was long and complicated and when they had limited time. Interestingly, many screen readers believed that they had understood well, so they were more confident but less accurate.",
   "Why might this happen? One reason may be the way we read on screens. Because we use screens to scroll quickly through social media and news, we tend to skim instead of reading carefully. Another reason may be that a paper book gives us a physical sense of where information is: we remember that something was \"at the top of a left page, near the beginning\". On a screen, the text moves, and this mental map is weaker.",
   "However, the differences are often small, and they depend on the reader and the task. For short texts, there is little difference. Some digital tools also help learning; for example, students can look up a word instantly or listen to a text read aloud.",
   "What does this mean for students? For important, long texts, such as exam materials, many experts recommend paper, or at least reading slowly on a screen without distractions. Taking notes by hand and asking yourself questions about the text help with both formats."
  ],
  "words": [
   {
    "en": "textbook",
    "uz": "darslik"
   },
   {
    "en": "article",
    "uz": "maqola"
   },
   {
    "en": "device",
    "uz": "qurilma"
   },
   {
    "en": "quiz (quizzes)",
    "uz": "viktorina, qisqa test"
   },
   {
    "en": "complicated",
    "uz": "murakkab"
   },
   {
    "en": "limited",
    "uz": "cheklangan"
   },
   {
    "en": "accurate",
    "uz": "aniq, to‘g‘ri"
   },
   {
    "en": "tend to",
    "uz": "…ga moyil bo‘lmoq"
   },
   {
    "en": "skim",
    "uz": "ko‘z yugurtirmoq"
   },
   {
    "en": "physical",
    "uz": "jismoniy"
   },
   {
    "en": "sense",
    "uz": "tuyg‘u, his"
   },
   {
    "en": "mental",
    "uz": "aqliy, fikriy"
   },
   {
    "en": "depend on",
    "uz": "…ga bog‘liq bo‘lmoq"
   },
   {
    "en": "instantly",
    "uz": "darhol"
   },
   {
    "en": "aloud",
    "uz": "ovoz chiqarib"
   },
   {
    "en": "take notes",
    "uz": "qayd yozmoq"
   },
   {
    "en": "format",
    "uz": "format, shakl"
   }
  ],
  "marks": [
   {
    "f": "taking notes",
    "uz": "qayd yozmoq",
    "en": "take notes"
   },
   {
    "f": "complicated",
    "uz": "murakkab",
    "en": "complicated"
   },
   {
    "f": "textbooks",
    "uz": "darslik",
    "en": "textbook"
   },
   {
    "f": "depend on",
    "uz": "…ga bog‘liq bo‘lmoq",
    "en": "depend on"
   },
   {
    "f": "instantly",
    "uz": "darhol",
    "en": "instantly"
   },
   {
    "f": "articles",
    "uz": "maqola",
    "en": "article"
   },
   {
    "f": "accurate",
    "uz": "aniq, to‘g‘ri",
    "en": "accurate"
   },
   {
    "f": "physical",
    "uz": "jismoniy",
    "en": "physical"
   },
   {
    "f": "quizzes",
    "uz": "viktorina, qisqa test",
    "en": "quiz (quizzes)"
   },
   {
    "f": "limited",
    "uz": "cheklangan",
    "en": "limited"
   },
   {
    "f": "tend to",
    "uz": "…ga moyil bo‘lmoq",
    "en": "tend to"
   },
   {
    "f": "formats",
    "uz": "format, shakl",
    "en": "format"
   },
   {
    "f": "device",
    "uz": "qurilma",
    "en": "device"
   },
   {
    "f": "mental",
    "uz": "aqliy, fikriy",
    "en": "mental"
   },
   {
    "f": "sense",
    "uz": "tuyg‘u, his",
    "en": "sense"
   },
   {
    "f": "aloud",
    "uz": "ovoz chiqarib",
    "en": "aloud"
   },
   {
    "f": "skim",
    "uz": "ko‘z yugurtirmoq",
    "en": "skim"
   }
  ],
  "ideas": [
   {
    "label": "Research",
    "text": "for long, complicated texts, paper readers often understand better; screen readers are more confident but less accurate."
   },
   {
    "label": "Reasons",
    "text": "we skim on screens; paper gives a physical \"mental map\" of the text."
   },
   {
    "label": "Balance",
    "text": "small differences; digital tools (instant dictionaries, audio) help too."
   },
   {
    "label": "Advice",
    "text": "paper for long, important texts; slow reading without distractions; notes by hand."
   }
  ],
  "gloss": {
   "more": "ko‘proq",
   "and": "va",
   "students": "o‘quvchi, talaba",
   "read": "o‘qimoq",
   "on": "…da, ustida",
   "screens": "ekran",
   "textbooks": "darslik",
   "tablets": "planshet",
   "articles": "maqola",
   "laptops": "noutbuk",
   "messages": "xabar",
   "phones": "telefon",
   "are": "bo‘lmoq (…dir)",
   "convenient": "qulay",
   "one": "bir",
   "device": "qurilma",
   "can": "…a olmoq",
   "hold": "ushlab turmoq",
   "thousands": "ming",
   "of": "…ning",
   "books": "kitob",
   "digital": "raqamli",
   "texts": "matn",
   "include": "o‘z ichiga olmoq",
   "videos": "video",
   "links": "bog‘lamoq / havola",
   "quizzes": "viktorina, qisqa test",
   "but": "lekin",
   "do": "qilmoq",
   "we": "biz",
   "understand": "tushunmoq",
   "remember": "eslamoq",
   "as": "…dek; sifatida",
   "much": "ko‘p",
   "when": "qachon; …ganda",
   "a": "bitta, bir (artikl)",
   "screen": "ekran",
   "several": "bir nechta",
   "large": "katta",
   "studies": "o‘qimoq; tadqiqot",
   "suggest": "taklif qilmoq",
   "that": "u; bu; …ki",
   "the": "(aniq artikl)",
   "answer": "javob bermoq; javob",
   "is": "bo‘lmoq (…dir)",
   "often": "tez-tez",
   "no": "yo‘q; hech",
   "at": "…da",
   "least": "eng kami",
   "for": "uchun",
   "longer": "uzun; uzoq",
   "researchers": "tadqiqotchi",
   "compared": "solishtirmoq",
   "who": "kim",
   "same": "bir xil",
   "text": "matn",
   "paper": "qog‘oz; ilmiy maqola",
   "readers": "o‘quvchi (o‘qiydigan odam)",
   "understood": "tushundi",
   "better": "yaxshiroq",
   "especially": "ayniqsa",
   "was": "edi",
   "long": "uzun; uzoq",
   "complicated": "murakkab",
   "they": "ular",
   "had": "ega edi",
   "limited": "cheklangan",
   "time": "vaqt; marta",
   "interestingly": "qiziqarli",
   "many": "ko‘p",
   "believed": "ishonmoq",
   "well": "yaxshi",
   "so": "shuning uchun; shunday",
   "were": "edi",
   "confident": "o‘ziga ishonchli",
   "less": "kamroq",
   "accurate": "aniq, to‘g‘ri",
   "why": "nega",
   "might": "…ishi mumkin",
   "this": "bu",
   "happen": "sodir bo‘lmoq",
   "reason": "sabab",
   "may": "…ishi mumkin",
   "be": "bo‘lmoq (…dir)",
   "way": "yo‘l; usul",
   "because": "chunki",
   "use": "ishlatmoq",
   "to": "…ga",
   "scroll": "aylantirmoq (ekranni)",
   "quickly": "tez",
   "through": "orqali",
   "social": "ijtimoiy",
   "media": "ommaviy axborot vositalari",
   "news": "yangilik",
   "tend": "moyil bo‘lmoq",
   "skim": "ko‘z yugurtirmoq",
   "instead": "o‘rniga",
   "reading": "o‘qimoq",
   "carefully": "ehtiyotkorlik bilan",
   "another": "boshqa bir",
   "book": "kitob",
   "gives": "bermoq",
   "us": "bizni",
   "physical": "jismoniy",
   "sense": "tuyg‘u, his",
   "where": "qayerda",
   "information": "ma’lumot",
   "something": "nimadir",
   "top": "ustki qism, tepa",
   "left": "qoldirdi; chap",
   "page": "sahifa",
   "near": "yaqinida",
   "beginning": "boshlanish",
   "moves": "harakatlanmoq; ko‘chmoq",
   "mental": "aqliy, fikriy",
   "map": "xarita",
   "weaker": "kuchsiz",
   "however": "biroq",
   "differences": "farq",
   "small": "kichik",
   "depend": "bog‘liq bo‘lmoq",
   "reader": "o‘quvchi (o‘qiydigan odam)",
   "task": "vazifa",
   "short": "qisqa",
   "there": "u yerda; (there is/are) bor",
   "little": "kichik; oz",
   "difference": "farq",
   "some": "ba’zi; biroz",
   "tools": "asbob",
   "also": "ham, shuningdek",
   "help": "yordam bermoq; yordam",
   "learning": "o‘rganmoq",
   "example": "misol",
   "look": "qaramoq",
   "up": "yuqoriga",
   "word": "so‘z",
   "instantly": "darhol",
   "or": "yoki",
   "listen": "tinglamoq",
   "aloud": "ovoz chiqarib",
   "what": "nima",
   "does": "qilmoq",
   "mean": "anglatmoq",
   "important": "muhim",
   "such": "shunday",
   "exam": "imtihon",
   "materials": "material, mato",
   "experts": "mutaxassis",
   "recommend": "tavsiya qilmoq",
   "slowly": "sekin",
   "without": "…siz",
   "distractions": "chalg‘ituvchi narsa",
   "taking": "olmoq",
   "notes": "emas",
   "by": "tomonidan; yonida",
   "hand": "qo‘l",
   "asking": "so‘ramoq",
   "yourself": "o‘zing, o‘zingiz",
   "questions": "savol",
   "about": "haqida; taxminan",
   "with": "bilan",
   "both": "ikkalasi",
   "formats": "format, shakl"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "One device can hold thousands of books.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Screen readers usually understood long texts better.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Many screen readers thought they had understood well.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Most students prefer reading on paper.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "Why do we often skim on screens?",
    "options": [
     "Screens are too bright.",
     "We use screens to scroll quickly through social media and news.",
     "Digital texts are shorter."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What does a paper book give us, according to the passage?",
    "options": [
     "a better dictionary",
     "a physical sense of where information is",
     "more pictures"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What do experts recommend for long, important texts?",
    "options": [
     "reading quickly on a phone",
     "paper, or reading slowly on a screen without distractions",
     "listening only"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Paper readers understood better when they had ___ time.",
    "answer": "limited"
   },
   {
    "type": "gap",
    "q": "On a screen, the text moves, and the mental ___ is weaker.",
    "answer": "map"
   },
   {
    "type": "gap",
    "q": "Taking notes by ___ helps with both formats.",
    "answer": "hand"
   }
  ],
  "length": 285
 },
 {
  "n": 33,
  "week": 11,
  "topic": "Environment",
  "title": "Melting glaciers of Central Asia",
  "gapWords": 2,
  "text": [
   "Most of the water that flows through the rivers of Central Asia starts high in the mountains of the Tian Shan and the Pamirs. There, snow and glaciers store water in winter and slowly release it in spring and summer, when farmers need it most. In a dry region like ours, these mountains are like a huge water tower.",
   "But the glaciers are shrinking. As the climate gets warmer, more ice melts in summer than new snow can replace in winter. Scientists who study the region say that many glaciers in Central Asia have lost a large part of their size in the last fifty years, and some small glaciers have already disappeared completely.",
   "At first, melting glaciers can actually give rivers more water, because more ice is melting. But this will not last. When a glacier becomes small, it gives less and less water, especially in late summer, which is exactly when fields need it. Experts warn that, later this century, rivers like the Amu Darya and the Syr Darya could carry less water in the hottest months.",
   "Melting glaciers bring other dangers too. Water from melting ice can collect in lakes behind natural walls of rock and ice. If such a wall breaks, a sudden flood can destroy villages, roads and bridges in the valleys below.",
   "Countries in the region are trying to prepare. They are improving irrigation so that farms use water more efficiently, for example with drip irrigation. They are building early-warning systems for floods and monitoring glaciers with satellites. Because the rivers cross borders, cooperation between countries is essential. The water of the mountains belongs to the whole region, and its future depends on how well neighbours share it."
  ],
  "words": [
   {
    "en": "melt",
    "uz": "erimoq"
   },
   {
    "en": "glacier",
    "uz": "muzlik"
   },
   {
    "en": "flow",
    "uz": "oqmoq"
   },
   {
    "en": "Tian Shan",
    "uz": "Tyan-Shan (tog‘lar)"
   },
   {
    "en": "Pamirs",
    "uz": "Pomir (tog‘lar)"
   },
   {
    "en": "water tower",
    "uz": "suv minorasi"
   },
   {
    "en": "shrink",
    "uz": "qisqarmoq, kichraymoq"
   },
   {
    "en": "replace",
    "uz": "o‘rnini to‘ldirmoq"
   },
   {
    "en": "actually",
    "uz": "aslida"
   },
   {
    "en": "century",
    "uz": "asr"
   },
   {
    "en": "collect",
    "uz": "to‘planmoq"
   },
   {
    "en": "sudden",
    "uz": "to‘satdan"
   },
   {
    "en": "flood",
    "uz": "suv toshqini"
   },
   {
    "en": "valley",
    "uz": "vodiy"
   },
   {
    "en": "efficiently",
    "uz": "samarali"
   },
   {
    "en": "early-warning system",
    "uz": "erta ogohlantirish tizimi"
   },
   {
    "en": "monitor",
    "uz": "kuzatib bormoq"
   },
   {
    "en": "border",
    "uz": "chegara"
   },
   {
    "en": "cooperation",
    "uz": "hamkorlik"
   },
   {
    "en": "essential",
    "uz": "juda zarur"
   }
  ],
  "marks": [
   {
    "f": "early-warning systems",
    "uz": "erta ogohlantirish tizimi",
    "en": "early-warning system"
   },
   {
    "f": "water tower",
    "uz": "suv minorasi",
    "en": "water tower"
   },
   {
    "f": "efficiently",
    "uz": "samarali",
    "en": "efficiently"
   },
   {
    "f": "cooperation",
    "uz": "hamkorlik",
    "en": "cooperation"
   },
   {
    "f": "monitoring",
    "uz": "kuzatib bormoq",
    "en": "monitor"
   },
   {
    "f": "tian shan",
    "uz": "Tyan-Shan (tog‘lar)",
    "en": "Tian Shan"
   },
   {
    "f": "shrinking",
    "uz": "qisqarmoq, kichraymoq",
    "en": "shrink"
   },
   {
    "f": "essential",
    "uz": "juda zarur",
    "en": "essential"
   },
   {
    "f": "glaciers",
    "uz": "muzlik",
    "en": "glacier"
   },
   {
    "f": "actually",
    "uz": "aslida",
    "en": "actually"
   },
   {
    "f": "melting",
    "uz": "erimoq",
    "en": "melt"
   },
   {
    "f": "glacier",
    "uz": "muzlik",
    "en": "glacier"
   },
   {
    "f": "replace",
    "uz": "o‘rnini to‘ldirmoq",
    "en": "replace"
   },
   {
    "f": "century",
    "uz": "asr",
    "en": "century"
   },
   {
    "f": "collect",
    "uz": "to‘planmoq",
    "en": "collect"
   },
   {
    "f": "valleys",
    "uz": "vodiy",
    "en": "valley"
   },
   {
    "f": "borders",
    "uz": "chegara",
    "en": "border"
   },
   {
    "f": "pamirs",
    "uz": "Pomir (tog‘lar)",
    "en": "Pamirs"
   },
   {
    "f": "sudden",
    "uz": "to‘satdan",
    "en": "sudden"
   },
   {
    "f": "floods",
    "uz": "suv toshqini",
    "en": "flood"
   },
   {
    "f": "melts",
    "uz": "erimoq",
    "en": "melt"
   },
   {
    "f": "flows",
    "uz": "oqmoq",
    "en": "flow"
   },
   {
    "f": "flood",
    "uz": "suv toshqini",
    "en": "flood"
   }
  ],
  "ideas": [
   {
    "label": "Role of glaciers",
    "text": "they store water in winter and release it in summer — a \"water tower\" for Central Asia."
   },
   {
    "label": "Problem",
    "text": "a warmer climate is making glaciers shrink; later, rivers may carry less water in the hottest months."
   },
   {
    "label": "Other dangers",
    "text": "glacial lakes can cause sudden floods."
   },
   {
    "label": "Solutions",
    "text": "efficient irrigation, early-warning systems, satellite monitoring, cooperation between countries."
   }
  ],
  "gloss": {
   "most": "eng ko‘p; ko‘pchilik",
   "of": "…ning",
   "the": "(aniq artikl)",
   "water": "suv",
   "that": "u; bu; …ki",
   "flows": "oqmoq",
   "through": "orqali",
   "rivers": "daryo",
   "central": "markaziy",
   "asia": "Osiyo",
   "starts": "boshlamoq",
   "high": "baland",
   "in": "…da, ichida",
   "mountains": "tog‘",
   "tian": "Tyan-Shan (tog‘lar)",
   "shan": "Tyan-Shan (tog‘lar)",
   "and": "va",
   "pamirs": "Pomir (tog‘lar)",
   "there": "u yerda; (there is/are) bor",
   "snow": "qor yog‘moq",
   "glaciers": "muzlik",
   "store": "do‘kon; saqlamoq",
   "winter": "qish",
   "slowly": "sekin",
   "release": "ozod qilmoq; chiqarmoq",
   "it": "u (narsa)",
   "spring": "bahor",
   "summer": "yoz",
   "when": "qachon; …ganda",
   "farmers": "dehqon",
   "need": "kerak bo‘lmoq",
   "a": "bitta, bir (artikl)",
   "dry": "quruq",
   "region": "hudud, mintaqa",
   "like": "kabi; yoqtirmoq",
   "ours": "bizniki",
   "these": "bular",
   "are": "bo‘lmoq (…dir)",
   "huge": "ulkan",
   "tower": "minora",
   "but": "lekin",
   "shrinking": "qisqarmoq, kichraymoq",
   "as": "…dek; sifatida",
   "climate": "iqlim",
   "gets": "olmoq; bo‘lib qolmoq",
   "warmer": "iliq",
   "more": "ko‘proq",
   "ice": "muz",
   "melts": "erimoq",
   "than": "…dan (ko‘ra)",
   "new": "yangi",
   "can": "…a olmoq",
   "replace": "o‘rnini to‘ldirmoq",
   "scientists": "olim",
   "who": "kim",
   "study": "o‘qimoq; tadqiqot",
   "say": "aytmoq",
   "many": "ko‘p",
   "have": "ega bo‘lmoq",
   "lost": "yo‘qotdi; adashgan",
   "large": "katta",
   "part": "qism",
   "their": "ularning",
   "size": "o‘lcham",
   "last": "oxirgi",
   "fifty": "ellik",
   "years": "yil",
   "some": "ba’zi; biroz",
   "small": "kichik",
   "already": "allaqachon",
   "disappeared": "g‘oyib bo‘lmoq",
   "completely": "butunlay",
   "at": "…da",
   "first": "birinchi; avval",
   "melting": "erimoq",
   "actually": "aslida",
   "give": "bermoq",
   "because": "chunki",
   "is": "bo‘lmoq (…dir)",
   "this": "bu",
   "will": "…adi (kelasi zamon)",
   "not": "emas",
   "glacier": "muzlik",
   "becomes": "bo‘lib qolmoq",
   "gives": "bermoq",
   "less": "kamroq",
   "especially": "ayniqsa",
   "late": "kech",
   "which": "qaysi",
   "exactly": "aniq",
   "fields": "dala, maydon",
   "experts": "mutaxassis",
   "warn": "ogohlantirmoq",
   "later": "keyinroq",
   "century": "asr",
   "amu": "Amudaryo",
   "darya": "daryo (Amudaryo, Sirdaryo)",
   "syr": "Sirdaryo",
   "could": "…a olardi",
   "carry": "olib yurmoq, tashimoq",
   "hottest": "issiq",
   "months": "oy",
   "bring": "olib kelmoq",
   "other": "boshqa",
   "dangers": "xavf",
   "too": "ham; juda (ortiqcha)",
   "from": "…dan",
   "collect": "to‘planmoq",
   "lakes": "ko‘l",
   "behind": "orqasida",
   "natural": "tabiiy",
   "walls": "devor",
   "rock": "qoya; tosh",
   "if": "agar",
   "such": "shunday",
   "wall": "devor",
   "breaks": "sinmoq; tanaffus",
   "sudden": "to‘satdan",
   "flood": "suv toshqini",
   "destroy": "vayron qilmoq",
   "villages": "qishloq",
   "roads": "yo‘l",
   "bridges": "ko‘prik",
   "valleys": "vodiy",
   "below": "ostida",
   "countries": "mamlakat",
   "trying": "harakat qilmoq",
   "to": "…ga",
   "prepare": "tayyorlamoq",
   "they": "ular",
   "improving": "yaxshilamoq",
   "irrigation": "sug‘orish",
   "so": "shuning uchun; shunday",
   "farms": "ferma",
   "use": "ishlatmoq",
   "efficiently": "samarali",
   "for": "uchun",
   "example": "misol",
   "with": "bilan",
   "drip": "tomchilamoq",
   "building": "bino",
   "early": "erta",
   "warning": "ogohlantirmoq",
   "systems": "tizim",
   "floods": "suv toshqini",
   "monitoring": "kuzatib bormoq",
   "satellites": "sun’iy yo‘ldosh",
   "cross": "kesib o‘tmoq; xoch",
   "borders": "chegara",
   "cooperation": "hamkorlik",
   "between": "orasida",
   "essential": "juda zarur",
   "belongs": "tegishli bo‘lmoq",
   "whole": "butun",
   "its": "uning",
   "future": "kelajak",
   "depends": "bog‘liq bo‘lmoq",
   "on": "…da, ustida",
   "how": "qanday; qancha",
   "well": "yaxshi",
   "neighbours": "qo‘shni",
   "share": "bo‘lishmoq"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Much of Central Asia's river water starts in the mountains.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Melting glaciers always give rivers less water.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "All the glaciers in the Pamirs will disappear by 2050.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Lakes from melting ice can cause sudden floods.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "When do farmers need water most?",
    "options": [
     "in winter",
     "in spring and summer",
     "at night"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why will rivers get less water in the future?",
    "options": [
     "Farmers will use less.",
     "Small glaciers give less and less water.",
     "There will be more rain."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why is cooperation between countries essential?",
    "options": [
     "Glaciers are expensive.",
     "The rivers cross borders.",
     "Satellites belong to other countries."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "In a dry region, the mountains are like a huge water ___ .",
    "answer": "tower"
   },
   {
    "type": "gap",
    "q": "Countries are improving ___ so that farms use water more efficiently.",
    "answer": "irrigation"
   },
   {
    "type": "gap",
    "q": "They are building early-warning systems for ___ .",
    "answer": "floods"
   }
  ],
  "length": 285
 },
 {
  "n": 34,
  "week": 12,
  "topic": "Technology",
  "title": "Your data and your privacy",
  "gapWords": 2,
  "text": [
   "Every time you use the internet, you leave a trail of information behind you. When you search for something, watch a video, like a post or buy a product, websites and apps can record it. This information is called data, and for many technology companies, it is extremely valuable.",
   "Why do companies want your data? The main reason is advertising. Many popular apps and websites are free because they make money from adverts. The more they know about you, the more precisely they can show you adverts that you are likely to click on. If you search for running shoes, you will probably see adverts for running shoes on other websites for days.",
   "Data is collected in many ways. Apps can ask for permission to use your location, your contacts, your camera or your microphone. Small files called cookies track which websites you visit. Smart devices, such as watches and speakers, collect information about your health, your movements and even your voice.",
   "Most of the time, this happens legally, because users agree to it. But very few people read the long terms and conditions before they click \"I agree\". And data can also be stolen by criminals in data breaches, or used in ways that users did not expect.",
   "Many countries have made laws to protect personal data. In the European Union, for example, a law called the GDPR gives people the right to see what data a company has about them and to ask the company to delete it.",
   "There are also simple things you can do. Check app permissions and turn off the ones an app does not need. Use strong passwords and two-step verification. Think before you post personal information, such as your address or your school. Remember: if a service is free, you may be paying with your data."
  ],
  "words": [
   {
    "en": "trail",
    "uz": "iz"
   },
   {
    "en": "record",
    "uz": "qayd etmoq"
   },
   {
    "en": "extremely",
    "uz": "nihoyatda"
   },
   {
    "en": "advertising",
    "uz": "reklama"
   },
   {
    "en": "precisely",
    "uz": "aniq"
   },
   {
    "en": "location",
    "uz": "joylashuv"
   },
   {
    "en": "contacts",
    "uz": "kontaktlar"
   },
   {
    "en": "microphone",
    "uz": "mikrofon"
   },
   {
    "en": "cookie",
    "uz": "kuki (brauzer fayli)"
   },
   {
    "en": "track",
    "uz": "kuzatmoq"
   },
   {
    "en": "legally",
    "uz": "qonuniy ravishda"
   },
   {
    "en": "terms and conditions",
    "uz": "foydalanish shartlari"
   },
   {
    "en": "data breach",
    "uz": "ma’lumotlar sizib chiqishi"
   },
   {
    "en": "personal",
    "uz": "shaxsiy"
   },
   {
    "en": "European Union",
    "uz": "Yevropa Ittifoqi"
   },
   {
    "en": "delete",
    "uz": "o‘chirmoq"
   },
   {
    "en": "permission",
    "uz": "ruxsat"
   },
   {
    "en": "two-step verification",
    "uz": "ikki bosqichli tasdiqlash"
   }
  ],
  "marks": [
   {
    "f": "two-step verification",
    "uz": "ikki bosqichli tasdiqlash",
    "en": "two-step verification"
   },
   {
    "f": "terms and conditions",
    "uz": "foydalanish shartlari",
    "en": "terms and conditions"
   },
   {
    "f": "european union",
    "uz": "Yevropa Ittifoqi",
    "en": "European Union"
   },
   {
    "f": "data breaches",
    "uz": "ma’lumotlar sizib chiqishi",
    "en": "data breach"
   },
   {
    "f": "advertising",
    "uz": "reklama",
    "en": "advertising"
   },
   {
    "f": "permissions",
    "uz": "ruxsat",
    "en": "permission"
   },
   {
    "f": "microphone",
    "uz": "mikrofon",
    "en": "microphone"
   },
   {
    "f": "permission",
    "uz": "ruxsat",
    "en": "permission"
   },
   {
    "f": "extremely",
    "uz": "nihoyatda",
    "en": "extremely"
   },
   {
    "f": "precisely",
    "uz": "aniq",
    "en": "precisely"
   },
   {
    "f": "location",
    "uz": "joylashuv",
    "en": "location"
   },
   {
    "f": "contacts",
    "uz": "kontaktlar",
    "en": "contacts"
   },
   {
    "f": "personal",
    "uz": "shaxsiy",
    "en": "personal"
   },
   {
    "f": "cookies",
    "uz": "kuki (brauzer fayli)",
    "en": "cookie"
   },
   {
    "f": "legally",
    "uz": "qonuniy ravishda",
    "en": "legally"
   },
   {
    "f": "record",
    "uz": "qayd etmoq",
    "en": "record"
   },
   {
    "f": "delete",
    "uz": "o‘chirmoq",
    "en": "delete"
   },
   {
    "f": "trail",
    "uz": "iz",
    "en": "trail"
   },
   {
    "f": "track",
    "uz": "kuzatmoq",
    "en": "track"
   }
  ],
  "ideas": [
   {
    "label": "Why companies collect data",
    "text": "advertising — free apps make money from targeted adverts."
   },
   {
    "label": "How",
    "text": "permissions (location, contacts, camera, microphone), cookies, smart devices."
   },
   {
    "label": "Risks",
    "text": "people agree without reading; data breaches; unexpected uses."
   },
   {
    "label": "Protection",
    "text": "laws like the GDPR; check permissions, strong passwords, two-step verification, careful posting."
   }
  ],
  "gloss": {
   "every": "har bir",
   "time": "vaqt; marta",
   "you": "sen, siz",
   "use": "ishlatmoq",
   "the": "(aniq artikl)",
   "internet": "internet",
   "leave": "qoldirmoq; ketmoq",
   "a": "bitta, bir (artikl)",
   "trail": "iz",
   "of": "…ning",
   "information": "ma’lumot",
   "behind": "orqasida",
   "when": "qachon; …ganda",
   "search": "qidirmoq / qidiruv",
   "for": "uchun",
   "something": "nimadir",
   "watch": "tomosha qilmoq",
   "video": "video",
   "like": "kabi; yoqtirmoq",
   "post": "post; joylashtirmoq",
   "or": "yoki",
   "buy": "sotib olmoq",
   "product": "mahsulot",
   "websites": "veb-sayt",
   "and": "va",
   "apps": "ilova, dastur",
   "can": "…a olmoq",
   "record": "qayd etmoq",
   "it": "u (narsa)",
   "this": "bu",
   "is": "bo‘lmoq (…dir)",
   "called": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "data": "ma’lumotlar",
   "many": "ko‘p",
   "technology": "texnologiya",
   "companies": "kompaniya",
   "extremely": "nihoyatda",
   "valuable": "qimmatli / foydali",
   "why": "nega",
   "do": "qilmoq",
   "want": "xohlamoq",
   "your": "sening, sizning",
   "main": "asosiy",
   "reason": "sabab",
   "advertising": "reklama",
   "popular": "mashhur, sevimli",
   "are": "bo‘lmoq (…dir)",
   "free": "bepul; bo‘sh",
   "because": "chunki",
   "they": "ular",
   "make": "qilmoq, yasamoq",
   "money": "pul",
   "from": "…dan",
   "adverts": "reklama",
   "more": "ko‘proq",
   "know": "bilmoq",
   "about": "haqida; taxminan",
   "precisely": "aniq",
   "show": "ko‘rsatmoq",
   "that": "u; bu; …ki",
   "likely": "ehtimol",
   "to": "…ga",
   "click": "bosmoq (sichqonchani)",
   "on": "…da, ustida",
   "if": "agar",
   "running": "yugurmoq",
   "shoes": "oyoq kiyim",
   "will": "…adi (kelasi zamon)",
   "probably": "ehtimol",
   "see": "ko‘rmoq",
   "other": "boshqa",
   "days": "kun",
   "collected": "to‘plamoq",
   "in": "…da, ichida",
   "ways": "yo‘l; usul",
   "ask": "so‘ramoq",
   "permission": "ruxsat",
   "location": "joylashuv",
   "contacts": "kontaktlar",
   "camera": "kamera",
   "microphone": "mikrofon",
   "small": "kichik",
   "files": "fayl, hujjat",
   "cookies": "kuki (brauzer fayli)",
   "track": "kuzatmoq",
   "which": "qaysi",
   "visit": "tashrif buyurmoq",
   "smart": "aqlli, zukko",
   "devices": "qurilma",
   "such": "shunday",
   "as": "…dek; sifatida",
   "watches": "tomosha qilmoq",
   "speakers": "karnay; so‘zlovchi",
   "collect": "to‘plamoq",
   "health": "sog‘liq",
   "movements": "harakat",
   "even": "hatto",
   "voice": "ovoz",
   "most": "eng ko‘p; ko‘pchilik",
   "happens": "sodir bo‘lmoq",
   "legally": "qonuniy ravishda",
   "users": "foydalanuvchi",
   "agree": "rozi bo‘lmoq",
   "but": "lekin",
   "very": "juda",
   "few": "oz",
   "people": "odamlar",
   "read": "o‘qimoq",
   "long": "uzun; uzoq",
   "terms": "shartlar; muddat",
   "conditions": "holat; shart",
   "before": "oldin",
   "i": "men",
   "also": "ham, shuningdek",
   "be": "bo‘lmoq (…dir)",
   "stolen": "o‘g‘irlangan",
   "by": "tomonidan; yonida",
   "criminals": "jinoyatchi / jinoiy",
   "breaches": "buzilish, sizib chiqish",
   "used": "ishlatmoq",
   "did": "qildi",
   "not": "emas",
   "expect": "kutmoq",
   "countries": "mamlakat",
   "have": "ega bo‘lmoq",
   "made": "qildi, yasadi",
   "laws": "qonun",
   "protect": "himoya qilmoq",
   "personal": "shaxsiy",
   "european": "yevropa",
   "union": "kasaba uyushmasi",
   "example": "misol",
   "law": "qonun",
   "gdpr": "GDPR (Yevropa ma’lumotlarni himoya qilish qonuni)",
   "gives": "bermoq",
   "right": "to‘g‘ri; o‘ng",
   "what": "nima",
   "company": "kompaniya",
   "has": "ega bo‘lmoq",
   "them": "ularni",
   "delete": "o‘chirmoq",
   "there": "u yerda; (there is/are) bor",
   "simple": "oddiy",
   "things": "narsa",
   "check": "tekshirmoq",
   "app": "ilova, dastur",
   "permissions": "ruxsat",
   "turn": "burilmoq (turn off — o‘chirmoq)",
   "off": "(o‘chiq)",
   "ones": "bir",
   "an": "bitta, bir (artikl)",
   "does": "qilmoq",
   "need": "kerak bo‘lmoq",
   "strong": "kuchli",
   "passwords": "parol",
   "two": "ikki",
   "step": "qadam",
   "verification": "tasdiqlash",
   "think": "o‘ylamoq",
   "address": "manzil",
   "school": "maktab",
   "remember": "eslamoq",
   "service": "xizmat",
   "may": "…ishi mumkin",
   "paying": "to‘lamoq",
   "with": "bilan"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Websites and apps can record what we search for.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Most people read the terms and conditions carefully.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Smart watches collect more data than phones.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "The GDPR lets people ask a company to delete their data.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "Why are many apps free?",
    "options": [
     "Governments pay for them.",
     "They make money from adverts.",
     "They do not collect data."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What are cookies?",
    "options": [
     "small adverts",
     "small files that track which websites you visit",
     "a kind of password"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What does the writer mean by \"you may be paying with your data\"?",
    "options": [
     "You pay with your bank card.",
     "Companies use your information to make money.",
     "Data costs money to send."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Every time you use the internet, you leave a ___ of information.",
    "answer": "trail"
   },
   {
    "type": "gap",
    "q": "Data can be stolen by criminals in data ___ .",
    "answer": "breaches"
   },
   {
    "type": "gap",
    "q": "Use strong passwords and two-step ___ .",
    "answer": "verification"
   }
  ],
  "length": 304
 },
 {
  "n": 35,
  "week": 12,
  "topic": "Work",
  "title": "How to succeed in a job interview",
  "gapWords": 2,
  "text": [
   "For many people, a job interview is one of the most stressful experiences in life. In twenty or thirty minutes, you have to show a stranger that you are the right person for the job. The good news is that interviews are a skill, and like any skill, you can improve with preparation.",
   "The first step is research. Find out what the company does, who its customers are and what the job involves. Read the job advertisement carefully and think about how your experience matches each requirement. Interviewers often ask, \"Why do you want to work here?\" A general answer like \"Because it is a good company\" is weak; a specific answer that shows you know the company is much stronger.",
   "Second, prepare answers to common questions. \"Tell me about yourself\", \"What are your strengths and weaknesses?\" and \"Where do you see yourself in five years?\" come up in almost every interview. For questions about your experience, many advisers recommend the STAR method: describe the Situation, the Task, the Action you took and the Result. Real examples are much more convincing than general statements like \"I am a hard worker\".",
   "Third, think about the first impression. Arrive ten minutes early, dress a little more formally than the people who work there, and greet the interviewer with a smile. For online interviews, check your camera, sound and internet connection beforehand, and choose a quiet place with a neutral background.",
   "Finally, remember that an interview is a conversation in both directions. Prepare one or two questions about the job or the team. This shows interest. After the interview, a short thank-you email can leave a good impression.",
   "If you do not get the job, ask for feedback if possible. Every interview is practice for the next one."
  ],
  "words": [
   {
    "en": "interview",
    "uz": "suhbat (ishga qabul)"
   },
   {
    "en": "preparation",
    "uz": "tayyorgarlik"
   },
   {
    "en": "involve",
    "uz": "o‘z ichiga olmoq"
   },
   {
    "en": "match",
    "uz": "mos kelmoq"
   },
   {
    "en": "requirement",
    "uz": "talab"
   },
   {
    "en": "interviewer",
    "uz": "suhbat o‘tkazuvchi"
   },
   {
    "en": "specific",
    "uz": "aniq, muayyan"
   },
   {
    "en": "strength",
    "uz": "kuchli tomon"
   },
   {
    "en": "weakness",
    "uz": "zaif tomon"
   },
   {
    "en": "situation",
    "uz": "vaziyat"
   },
   {
    "en": "convincing",
    "uz": "ishonarli"
   },
   {
    "en": "statement",
    "uz": "bayonot"
   },
   {
    "en": "impression",
    "uz": "taassurot"
   },
   {
    "en": "formally",
    "uz": "rasmiy tarzda"
   },
   {
    "en": "greet",
    "uz": "salomlashmoq"
   },
   {
    "en": "beforehand",
    "uz": "oldindan"
   },
   {
    "en": "neutral",
    "uz": "betaraf, oddiy"
   },
   {
    "en": "conversation",
    "uz": "suhbat"
   }
  ],
  "marks": [
   {
    "f": "interviewers",
    "uz": "suhbat o‘tkazuvchi",
    "en": "interviewer"
   },
   {
    "f": "conversation",
    "uz": "suhbat",
    "en": "conversation"
   },
   {
    "f": "preparation",
    "uz": "tayyorgarlik",
    "en": "preparation"
   },
   {
    "f": "requirement",
    "uz": "talab",
    "en": "requirement"
   },
   {
    "f": "interviewer",
    "uz": "suhbat o‘tkazuvchi",
    "en": "interviewer"
   },
   {
    "f": "interviews",
    "uz": "suhbat (ishga qabul)",
    "en": "interview"
   },
   {
    "f": "weaknesses",
    "uz": "zaif tomon",
    "en": "weakness"
   },
   {
    "f": "convincing",
    "uz": "ishonarli",
    "en": "convincing"
   },
   {
    "f": "statements",
    "uz": "bayonot",
    "en": "statement"
   },
   {
    "f": "impression",
    "uz": "taassurot",
    "en": "impression"
   },
   {
    "f": "beforehand",
    "uz": "oldindan",
    "en": "beforehand"
   },
   {
    "f": "interview",
    "uz": "suhbat (ishga qabul)",
    "en": "interview"
   },
   {
    "f": "strengths",
    "uz": "kuchli tomon",
    "en": "strength"
   },
   {
    "f": "situation",
    "uz": "vaziyat",
    "en": "situation"
   },
   {
    "f": "involves",
    "uz": "o‘z ichiga olmoq",
    "en": "involve"
   },
   {
    "f": "specific",
    "uz": "aniq, muayyan",
    "en": "specific"
   },
   {
    "f": "formally",
    "uz": "rasmiy tarzda",
    "en": "formally"
   },
   {
    "f": "matches",
    "uz": "mos kelmoq",
    "en": "match"
   },
   {
    "f": "neutral",
    "uz": "betaraf, oddiy",
    "en": "neutral"
   },
   {
    "f": "greet",
    "uz": "salomlashmoq",
    "en": "greet"
   }
  ],
  "ideas": [
   {
    "label": "Preparation",
    "text": "research the company; match your experience to the requirements; specific answers."
   },
   {
    "label": "Common questions",
    "text": "tell me about yourself; strengths and weaknesses; the STAR method with real examples."
   },
   {
    "label": "First impression",
    "text": "arrive early, dress formally, smile; check technology for online interviews."
   },
   {
    "label": "After",
    "text": "ask questions, send a thank-you email, ask for feedback; every interview is practice."
   }
  ],
  "gloss": {
   "for": "uchun",
   "many": "ko‘p",
   "people": "odamlar",
   "a": "bitta, bir (artikl)",
   "job": "ish",
   "interview": "suhbat (ishga qabul)",
   "is": "bo‘lmoq (…dir)",
   "one": "bir",
   "of": "…ning",
   "the": "(aniq artikl)",
   "most": "eng ko‘p; ko‘pchilik",
   "stressful": "stressli, zo‘riqtiruvchi",
   "experiences": "boshdan kechirmoq / tajriba",
   "in": "…da, ichida",
   "life": "hayot",
   "twenty": "yigirma",
   "or": "yoki",
   "thirty": "o‘ttiz",
   "minutes": "daqiqa",
   "you": "sen, siz",
   "have": "ega bo‘lmoq",
   "to": "…ga",
   "show": "ko‘rsatmoq",
   "stranger": "notanish odam",
   "that": "u; bu; …ki",
   "are": "bo‘lmoq (…dir)",
   "right": "to‘g‘ri; o‘ng",
   "person": "odam, shaxs",
   "good": "yaxshi",
   "news": "yangilik",
   "interviews": "suhbat (ishga qabul)",
   "skill": "mahorat, ko‘nikma",
   "and": "va",
   "like": "kabi; yoqtirmoq",
   "any": "har qanday; biror",
   "can": "…a olmoq",
   "improve": "yaxshilamoq",
   "with": "bilan",
   "preparation": "tayyorgarlik",
   "first": "birinchi; avval",
   "step": "qadam",
   "research": "tadqiqot",
   "find": "topmoq",
   "out": "tashqariga",
   "what": "nima",
   "company": "kompaniya",
   "does": "qilmoq",
   "who": "kim",
   "its": "uning",
   "customers": "mijoz",
   "involves": "o‘z ichiga olmoq",
   "read": "o‘qimoq",
   "advertisement": "reklama",
   "carefully": "ehtiyotkorlik bilan",
   "think": "o‘ylamoq",
   "about": "haqida; taxminan",
   "how": "qanday; qancha",
   "your": "sening, sizning",
   "experience": "boshdan kechirmoq / tajriba",
   "matches": "mos kelmoq",
   "each": "har bir",
   "requirement": "talab",
   "interviewers": "suhbat o‘tkazuvchi",
   "often": "tez-tez",
   "ask": "so‘ramoq",
   "why": "nega",
   "do": "qilmoq",
   "want": "xohlamoq",
   "work": "ishlamoq; ish",
   "here": "bu yerda",
   "general": "umumiy",
   "answer": "javob bermoq; javob",
   "because": "chunki",
   "it": "u (narsa)",
   "weak": "kuchsiz",
   "specific": "aniq, muayyan",
   "shows": "ko‘rsatmoq",
   "know": "bilmoq",
   "much": "ko‘p",
   "stronger": "kuchli",
   "second": "ikkinchi; soniya",
   "prepare": "tayyorlamoq",
   "answers": "javob bermoq; javob",
   "common": "keng tarqalgan; odatiy",
   "questions": "savol",
   "tell": "aytmoq",
   "me": "meni, menga",
   "yourself": "o‘zing, o‘zingiz",
   "strengths": "kuchli tomon",
   "weaknesses": "zaif tomon",
   "where": "qayerda",
   "see": "ko‘rmoq",
   "five": "besh",
   "years": "yil",
   "come": "kelmoq",
   "up": "yuqoriga",
   "almost": "deyarli",
   "every": "har bir",
   "advisers": "maslahatchi",
   "recommend": "tavsiya qilmoq",
   "star": "bosh rolni o‘ynamoq",
   "method": "usul",
   "describe": "tasvirlamoq",
   "situation": "vaziyat",
   "task": "vazifa",
   "action": "harakat",
   "took": "oldi",
   "result": "natijalanmoq / natija",
   "real": "haqiqiy",
   "examples": "misol",
   "more": "ko‘proq",
   "convincing": "ishonarli",
   "than": "…dan (ko‘ra)",
   "statements": "bayonot",
   "i": "men",
   "am": "bo‘lmoq (…dir)",
   "hard": "qiyin; qattiq",
   "worker": "ishchi",
   "third": "uchinchi",
   "impression": "taassurot",
   "arrive": "yetib kelmoq",
   "ten": "o‘n",
   "early": "erta",
   "dress": "kiyinmoq",
   "little": "kichik; oz",
   "formally": "rasmiy tarzda",
   "there": "u yerda; (there is/are) bor",
   "greet": "salomlashmoq",
   "interviewer": "suhbat o‘tkazuvchi",
   "smile": "tabassum",
   "online": "onlayn, internetda",
   "check": "tekshirmoq",
   "camera": "kamera",
   "sound": "ovoz",
   "internet": "internet",
   "connection": "aloqa, bog‘lanish",
   "beforehand": "oldindan",
   "choose": "tanlamoq",
   "quiet": "tinch, jim",
   "place": "joy",
   "neutral": "betaraf, oddiy",
   "background": "kelib chiqish; fon",
   "finally": "nihoyat; oxir-oqibat",
   "remember": "eslamoq",
   "an": "bitta, bir (artikl)",
   "conversation": "suhbat",
   "both": "ikkalasi",
   "directions": "yo‘nalish",
   "two": "ikki",
   "team": "jamoa, guruh",
   "this": "bu",
   "interest": "qiziqtirmoq / qiziqish",
   "after": "keyin",
   "short": "qisqa",
   "thank": "rahmat aytmoq",
   "email": "elektron pochta",
   "leave": "qoldirmoq; ketmoq",
   "if": "agar",
   "not": "emas",
   "get": "olmoq; bo‘lib qolmoq",
   "feedback": "fikr-mulohaza; qaytar aloqa",
   "possible": "mumkin",
   "practice": "amaliyot, mashq",
   "next": "keyingi"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Interviews are a skill that people can improve.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "\"Because it is a good company\" is a strong answer.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Most companies now prefer online interviews.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "A short thank-you email can leave a good impression.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "What does the \"A\" in the STAR method mean?",
    "options": [
     "Answer",
     "Action",
     "Advice"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "How should you dress for an interview?",
    "options": [
     "exactly like the people who work there",
     "a little more formally than the people who work there",
     "in sports clothes"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why should you prepare questions for the interviewer?",
    "options": [
     "to make the interview longer",
     "to show interest",
     "to test the interviewer"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Read the job ___ carefully.",
    "answer": "advertisement"
   },
   {
    "type": "gap",
    "q": "Real examples are more ___ than general statements.",
    "answer": "convincing"
   },
   {
    "type": "gap",
    "q": "Arrive ___ minutes early.",
    "answer": "ten|10"
   }
  ],
  "length": 296
 },
 {
  "n": 36,
  "week": 12,
  "topic": "Crime",
  "title": "Fake news: how to spot it",
  "gapWords": 2,
  "text": [
   "A shocking headline appears in a group chat: a famous singer has died, a common food causes cancer, or a new law will close all schools tomorrow. Within hours, thousands of people have shared it. Later, it turns out that the story was false. This is fake news.",
   "Fake news is false or misleading information presented as if it were real news. Some of it is created to make money: shocking stories get many clicks, and every click brings income from adverts. Some is created to influence what people think about politics or health. And sometimes it is simply a mistake or a joke that people take seriously.",
   "Fake news can cause real harm. False health advice can make people ill. Rumours on social media have caused panic buying in shops and even violence against innocent people. In many countries, deliberately spreading dangerous false information is a crime.",
   "Why do people believe fake news? We tend to believe information that matches what we already think, and we share stories that make us feel strong emotions such as fear or anger. Fake news often uses both.",
   "How can you protect yourself? Experts suggest a few questions to ask before you believe or share something. Who published it? Is it a known news organisation, or a website you have never heard of? Do other reliable sources report the same story? Check the date, because old stories are often shared again as if they were new. Look carefully at photos; they may be edited or taken from a different event. You can search for a photo online to see where it first appeared. And if a headline makes you very angry or scared, stop and check before you share.",
   "Sharing less, but checking more, is one of the easiest ways to make the internet a more honest place."
  ],
  "words": [
   {
    "en": "shocking",
    "uz": "hayratlanarli, dahshatli"
   },
   {
    "en": "headline",
    "uz": "sarlavha"
   },
   {
    "en": "turn out",
    "uz": "ma’lum bo‘lmoq"
   },
   {
    "en": "misleading",
    "uz": "chalg‘ituvchi"
   },
   {
    "en": "present",
    "uz": "taqdim etmoq"
   },
   {
    "en": "influence",
    "uz": "ta’sir qilmoq"
   },
   {
    "en": "politics",
    "uz": "siyosat"
   },
   {
    "en": "harm",
    "uz": "zarar"
   },
   {
    "en": "panic buying",
    "uz": "vahima bilan xarid qilish"
   },
   {
    "en": "innocent",
    "uz": "begunoh"
   },
   {
    "en": "deliberately",
    "uz": "ataylab"
   },
   {
    "en": "emotion",
    "uz": "his-tuyg‘u"
   },
   {
    "en": "anger",
    "uz": "g‘azab"
   },
   {
    "en": "publish",
    "uz": "e’lon qilmoq, nashr qilmoq"
   },
   {
    "en": "news organisation",
    "uz": "axborot tashkiloti"
   },
   {
    "en": "scared",
    "uz": "qo‘rqqan"
   }
  ],
  "marks": [
   {
    "f": "news organisation",
    "uz": "axborot tashkiloti",
    "en": "news organisation"
   },
   {
    "f": "panic buying",
    "uz": "vahima bilan xarid qilish",
    "en": "panic buying"
   },
   {
    "f": "deliberately",
    "uz": "ataylab",
    "en": "deliberately"
   },
   {
    "f": "misleading",
    "uz": "chalg‘ituvchi",
    "en": "misleading"
   },
   {
    "f": "turns out",
    "uz": "ma’lum bo‘lmoq",
    "en": "turn out"
   },
   {
    "f": "presented",
    "uz": "taqdim etmoq",
    "en": "present"
   },
   {
    "f": "influence",
    "uz": "ta’sir qilmoq",
    "en": "influence"
   },
   {
    "f": "published",
    "uz": "e’lon qilmoq, nashr qilmoq",
    "en": "publish"
   },
   {
    "f": "shocking",
    "uz": "hayratlanarli, dahshatli",
    "en": "shocking"
   },
   {
    "f": "headline",
    "uz": "sarlavha",
    "en": "headline"
   },
   {
    "f": "politics",
    "uz": "siyosat",
    "en": "politics"
   },
   {
    "f": "innocent",
    "uz": "begunoh",
    "en": "innocent"
   },
   {
    "f": "emotions",
    "uz": "his-tuyg‘u",
    "en": "emotion"
   },
   {
    "f": "scared",
    "uz": "qo‘rqqan",
    "en": "scared"
   },
   {
    "f": "anger",
    "uz": "g‘azab",
    "en": "anger"
   },
   {
    "f": "harm",
    "uz": "zarar",
    "en": "harm"
   }
  ],
  "ideas": [
   {
    "label": "What it is",
    "text": "false or misleading information presented as real news — for money, influence, or by mistake."
   },
   {
    "label": "Harm",
    "text": "dangerous health advice, panic buying, violence against innocent people."
   },
   {
    "label": "Why people believe it",
    "text": "it matches what they think and creates strong emotions."
   },
   {
    "label": "How to check",
    "text": "the source, other reliable sources, the date, the photos; stop before sharing."
   }
  ],
  "gloss": {
   "a": "bitta, bir (artikl)",
   "shocking": "hayratlanarli, dahshatli",
   "headline": "sarlavha",
   "appears": "ko‘rinmoq",
   "in": "…da, ichida",
   "group": "guruh",
   "chat": "suhbatlashmoq",
   "famous": "taniqli, mashhur",
   "singer": "qo‘shiq aytmoq",
   "has": "ega bo‘lmoq",
   "died": "vafot etmoq",
   "common": "keng tarqalgan; odatiy",
   "food": "ovqat",
   "causes": "sabab bo‘lmoq / sabab",
   "cancer": "saraton",
   "or": "yoki",
   "new": "yangi",
   "law": "qonun",
   "will": "…adi (kelasi zamon)",
   "close": "yopmoq",
   "all": "hamma, barcha",
   "schools": "maktab",
   "tomorrow": "ertaga",
   "within": "ichida; davomida",
   "hours": "soat",
   "thousands": "ming",
   "of": "…ning",
   "people": "odamlar",
   "have": "ega bo‘lmoq",
   "shared": "bo‘lishmoq",
   "it": "u (narsa)",
   "later": "keyinroq",
   "turns": "burilmoq (turn off — o‘chirmoq)",
   "out": "tashqariga",
   "that": "u; bu; …ki",
   "the": "(aniq artikl)",
   "story": "hikoya",
   "was": "edi",
   "false": "yolg‘on, noto‘g‘ri",
   "this": "bu",
   "is": "bo‘lmoq (…dir)",
   "fake": "soxta",
   "news": "yangilik",
   "misleading": "chalg‘ituvchi",
   "information": "ma’lumot",
   "presented": "taqdim etmoq",
   "as": "…dek; sifatida",
   "if": "agar",
   "were": "edi",
   "real": "haqiqiy",
   "some": "ba’zi; biroz",
   "created": "yaratmoq",
   "to": "…ga",
   "make": "qilmoq, yasamoq",
   "money": "pul",
   "stories": "hikoya",
   "get": "olmoq; bo‘lib qolmoq",
   "many": "ko‘p",
   "clicks": "bosmoq (sichqonchani)",
   "and": "va",
   "every": "har bir",
   "click": "bosmoq (sichqonchani)",
   "brings": "olib kelmoq",
   "income": "daromad",
   "from": "…dan",
   "adverts": "reklama",
   "influence": "ta’sir qilmoq",
   "what": "nima",
   "think": "o‘ylamoq",
   "about": "haqida; taxminan",
   "politics": "siyosat",
   "health": "sog‘liq",
   "sometimes": "ba’zan",
   "simply": "oddiygina",
   "mistake": "xato",
   "joke": "hazil, latifa",
   "take": "olmoq",
   "seriously": "jiddiy",
   "can": "…a olmoq",
   "cause": "sabab bo‘lmoq / sabab",
   "harm": "zarar",
   "advice": "maslahat",
   "ill": "kasal",
   "rumours": "mish-mish",
   "on": "…da, ustida",
   "social": "ijtimoiy",
   "media": "ommaviy axborot vositalari",
   "caused": "sabab bo‘lmoq / sabab",
   "panic": "vahima",
   "buying": "sotib olmoq",
   "shops": "do‘kon",
   "even": "hatto",
   "violence": "zo‘ravonlik",
   "against": "qarshi",
   "innocent": "begunoh",
   "countries": "mamlakat",
   "deliberately": "ataylab",
   "spreading": "tarqalish",
   "dangerous": "xavfli",
   "crime": "jinoyat",
   "why": "nega",
   "do": "qilmoq",
   "believe": "ishonmoq",
   "we": "biz",
   "tend": "moyil bo‘lmoq",
   "matches": "mos kelmoq",
   "already": "allaqachon",
   "share": "bo‘lishmoq",
   "us": "bizni",
   "feel": "his qilmoq",
   "strong": "kuchli",
   "emotions": "his-tuyg‘u",
   "such": "shunday",
   "fear": "qo‘rquv; qo‘rqmoq",
   "anger": "g‘azab",
   "often": "tez-tez",
   "uses": "ishlatmoq",
   "both": "ikkalasi",
   "how": "qanday; qancha",
   "you": "sen, siz",
   "protect": "himoya qilmoq",
   "yourself": "o‘zing, o‘zingiz",
   "experts": "mutaxassis",
   "suggest": "taklif qilmoq",
   "few": "oz",
   "questions": "savol",
   "ask": "so‘ramoq",
   "before": "oldin",
   "something": "nimadir",
   "who": "kim",
   "published": "e’lon qilmoq, nashr qilmoq",
   "known": "ma’lum, taniqli",
   "organisation": "tashkilot",
   "website": "veb-sayt",
   "never": "hech qachon",
   "heard": "eshitmoq",
   "other": "boshqa",
   "reliable": "ishonchli",
   "sources": "manba",
   "report": "xabar bermoq",
   "same": "bir xil",
   "check": "tekshirmoq",
   "date": "sana; muddat",
   "because": "chunki",
   "old": "eski; qari",
   "are": "bo‘lmoq (…dir)",
   "again": "yana",
   "they": "ular",
   "look": "qaramoq",
   "carefully": "ehtiyotkorlik bilan",
   "at": "…da",
   "photos": "surat",
   "may": "…ishi mumkin",
   "be": "bo‘lmoq (…dir)",
   "edited": "tahrir qilmoq",
   "taken": "olingan",
   "different": "turli; farqli",
   "event": "voqea; tadbir",
   "search": "qidirmoq / qidiruv",
   "for": "uchun",
   "photo": "surat",
   "online": "onlayn, internetda",
   "see": "ko‘rmoq",
   "where": "qayerda",
   "first": "birinchi; avval",
   "appeared": "ko‘rinmoq",
   "makes": "qilmoq, yasamoq",
   "very": "juda",
   "angry": "g‘azablangan; jahli chiqqan",
   "scared": "qo‘rqqan",
   "stop": "to‘xtatmoq; to‘xtamoq",
   "sharing": "bo‘lishmoq",
   "less": "kamroq",
   "but": "lekin",
   "checking": "tekshirmoq",
   "more": "ko‘proq",
   "one": "bir",
   "easiest": "oson",
   "ways": "yo‘l; usul",
   "internet": "internet",
   "honest": "halol",
   "place": "joy"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Fake news is always created to make money.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Shocking stories often get many clicks.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Most fake news is about famous singers.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Old stories are sometimes shared again as if they were new.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "Why do people believe fake news?",
    "options": [
     "It is always well written.",
     "It matches what they already think and creates strong emotions.",
     "It comes from newspapers."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What can you do to check a photo?",
    "options": [
     "Make it bigger.",
     "Search for it online to see where it first appeared.",
     "Ask the person who shared it."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What should you do if a headline makes you very angry?",
    "options": [
     "Share it quickly.",
     "Stop and check before you share.",
     "Write a comment."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Rumours have caused panic ___ in shops.",
    "answer": "buying"
   },
   {
    "type": "gap",
    "q": "Check the ___ , because old stories are often shared again.",
    "answer": "date"
   },
   {
    "type": "gap",
    "q": "Sharing less, but checking more, makes the internet a more ___ place.",
    "answer": "honest"
   }
  ],
  "length": 305
 }
];

export default READING_A2;
