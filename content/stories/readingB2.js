/**
 * Reading B2 (Jamshid, 2026-12-13): 36 original informational passages in the style of IELTS
 * Reading Passage 1 — Education, Technology, Environment, Health, Work, Crime and other useful topics —
 * so students learn about the world and gather ideas for their essays. 3 a week over 12 weeks.
 * Each passage: text, topic vocabulary (highlighted in the text: `marks`), an idea bank for essays,
 * `gloss` (an Uzbek meaning for every word, shown when the student taps it) and 10 questions:
 * True / False / Not Given (`answer` T | F | NG), multiple choice (`answer` = option index; the site
 * shuffles them) and sentence completion (typed; `answer` alternatives split by |).
 * 8/10 (80%) passes. The answers never leave the server.
 * Made by tools/reading/build.py from tools/reading/src/B2-*.txt — edit those, then build again.
 */
export const READING_B2 = [
 {
  "n": 1,
  "week": 1,
  "topic": "Health",
  "title": "The invisible organ: our microbiome",
  "gapWords": 3,
  "text": [
   "For most of the twentieth century, bacteria were seen mainly as enemies: germs to be destroyed with soap, disinfectant and antibiotics. Today, scientists are discovering that this view was badly incomplete. Living in and on each of us are trillions of microorganisms — bacteria, viruses and fungi — known collectively as the human microbiome. Far from being harmful, most of them are essential to our health.",
   "The largest community lives in the gut, particularly the large intestine. It was once commonly claimed that bacterial cells outnumber human cells by ten to one. A more careful estimate, published in 2016, suggested that the ratio is closer to one to one: roughly thirty-eight trillion bacteria compared with around thirty trillion human cells. Even so, the gut microbiome contains far more genes than the human genome, and together its members weigh about as much as a small organ.",
   "These microbes perform tasks our bodies cannot manage alone. They break down dietary fibre that our own enzymes cannot digest, producing short-chain fatty acids that nourish the cells lining the gut and help to reduce inflammation. They produce certain vitamins, such as vitamin K. They train the immune system, teaching it to distinguish between harmless substances and real threats, and they occupy space that might otherwise be colonised by dangerous bacteria.",
   "Research has linked an unhealthy or less diverse microbiome to a surprising range of conditions, including obesity, type 2 diabetes, inflammatory bowel disease and allergies. Some scientists are investigating the so-called gut–brain axis, the communication network between the digestive system and the brain, and have found intriguing associations between gut bacteria and mood, anxiety and even certain neurological diseases. However, it is important to be cautious. In many cases, researchers have found correlations, not proof of causation: it is often unclear whether changes in the microbiome cause a disease or are a consequence of it.",
   "What shapes our microbiome? It begins at birth: babies born naturally are first colonised by their mother's vaginal and gut bacteria, while those born by caesarean section initially acquire more bacteria from the skin and hospital environment. Breastfeeding, diet, antibiotics, where we live and even whether we grow up with pets or siblings all play a role. Antibiotics are particularly significant. While they are life-saving, they can kill beneficial bacteria along with harmful ones, and the microbiome may take months to recover.",
   "One of the most striking applications of microbiome science is faecal microbiota transplantation, in which bacteria from a healthy donor are transferred to a patient's gut. It has proved highly effective against recurrent infections caused by the bacterium Clostridioides difficile, which can be life-threatening and resistant to antibiotics. Scientists hope that, in the future, more precise treatments based on specific bacteria may help with other diseases.",
   "Meanwhile, the food industry has been quick to market probiotic yoghurts and supplements, often with ambitious health claims. The evidence for many of these products is weak, partly because the microbiome varies so much from person to person. The advice supported by the strongest evidence is less exciting but more reliable: eat a wide variety of plant foods rich in fibre, such as vegetables, fruit, beans and whole grains, include fermented foods like yoghurt, and avoid using antibiotics unless they are really needed. Traditional diets, including many in Central Asia that combine bread, vegetables, pulses and fermented dairy products such as qatiq, may have been looking after our microbes long before scientists knew they existed."
  ],
  "words": [
   {
    "en": "germ",
    "uz": "mikrob"
   },
   {
    "en": "disinfectant",
    "uz": "dezinfeksiyalovchi vosita"
   },
   {
    "en": "incomplete",
    "uz": "to‘liq bo‘lmagan"
   },
   {
    "en": "microorganism",
    "uz": "mikroorganizm"
   },
   {
    "en": "fungi",
    "uz": "zamburug‘lar"
   },
   {
    "en": "collectively",
    "uz": "birgalikda"
   },
   {
    "en": "microbiome",
    "uz": "mikrobiom"
   },
   {
    "en": "gut",
    "uz": "ichak"
   },
   {
    "en": "intestine",
    "uz": "ichak"
   },
   {
    "en": "outnumber",
    "uz": "sonda ustun bo‘lmoq"
   },
   {
    "en": "ratio",
    "uz": "nisbat"
   },
   {
    "en": "genome",
    "uz": "genom"
   },
   {
    "en": "dietary fibre",
    "uz": "parhez tolasi (kletchatka)"
   },
   {
    "en": "enzyme",
    "uz": "ferment"
   },
   {
    "en": "nourish",
    "uz": "oziqlantirmoq"
   },
   {
    "en": "inflammation",
    "uz": "yallig‘lanish"
   },
   {
    "en": "distinguish",
    "uz": "farqlamoq"
   },
   {
    "en": "colonise",
    "uz": "joylashib olmoq, egallamoq"
   },
   {
    "en": "diverse",
    "uz": "xilma-xil"
   },
   {
    "en": "diabetes",
    "uz": "qandli diabet"
   },
   {
    "en": "allergy",
    "uz": "allergiya"
   },
   {
    "en": "axis",
    "uz": "o‘q, bog‘lanish yo‘li"
   },
   {
    "en": "intriguing",
    "uz": "qiziqtiradigan"
   },
   {
    "en": "neurological",
    "uz": "nevrologik"
   },
   {
    "en": "correlation",
    "uz": "bog‘liqlik (korrelyatsiya)"
   },
   {
    "en": "causation",
    "uz": "sababiyat"
   },
   {
    "en": "caesarean section",
    "uz": "kesarcha kesish"
   },
   {
    "en": "acquire",
    "uz": "orttirmoq"
   },
   {
    "en": "sibling",
    "uz": "aka-uka, opa-singil"
   },
   {
    "en": "beneficial",
    "uz": "foydali"
   },
   {
    "en": "transplantation",
    "uz": "ko‘chirib o‘tkazish"
   },
   {
    "en": "donor",
    "uz": "donor"
   },
   {
    "en": "recurrent",
    "uz": "takrorlanuvchi"
   },
   {
    "en": "probiotic",
    "uz": "probiotik"
   },
   {
    "en": "supplement",
    "uz": "qo‘shimcha (oziq-ovqat)"
   },
   {
    "en": "fermented",
    "uz": "achitilgan"
   }
  ],
  "marks": [
   {
    "f": "caesarean section",
    "uz": "kesarcha kesish",
    "en": "caesarean section"
   },
   {
    "f": "transplantation",
    "uz": "ko‘chirib o‘tkazish",
    "en": "transplantation"
   },
   {
    "f": "microorganisms",
    "uz": "mikroorganizm",
    "en": "microorganism"
   },
   {
    "f": "dietary fibre",
    "uz": "parhez tolasi (kletchatka)",
    "en": "dietary fibre"
   },
   {
    "f": "disinfectant",
    "uz": "dezinfeksiyalovchi vosita",
    "en": "disinfectant"
   },
   {
    "f": "collectively",
    "uz": "birgalikda",
    "en": "collectively"
   },
   {
    "f": "inflammation",
    "uz": "yallig‘lanish",
    "en": "inflammation"
   },
   {
    "f": "neurological",
    "uz": "nevrologik",
    "en": "neurological"
   },
   {
    "f": "correlations",
    "uz": "bog‘liqlik (korrelyatsiya)",
    "en": "correlation"
   },
   {
    "f": "distinguish",
    "uz": "farqlamoq",
    "en": "distinguish"
   },
   {
    "f": "supplements",
    "uz": "qo‘shimcha (oziq-ovqat)",
    "en": "supplement"
   },
   {
    "f": "incomplete",
    "uz": "to‘liq bo‘lmagan",
    "en": "incomplete"
   },
   {
    "f": "microbiome",
    "uz": "mikrobiom",
    "en": "microbiome"
   },
   {
    "f": "intriguing",
    "uz": "qiziqtiradigan",
    "en": "intriguing"
   },
   {
    "f": "beneficial",
    "uz": "foydali",
    "en": "beneficial"
   },
   {
    "f": "intestine",
    "uz": "ichak",
    "en": "intestine"
   },
   {
    "f": "outnumber",
    "uz": "sonda ustun bo‘lmoq",
    "en": "outnumber"
   },
   {
    "f": "colonised",
    "uz": "joylashib olmoq, egallamoq",
    "en": "colonise"
   },
   {
    "f": "allergies",
    "uz": "allergiya",
    "en": "allergy"
   },
   {
    "f": "causation",
    "uz": "sababiyat",
    "en": "causation"
   },
   {
    "f": "recurrent",
    "uz": "takrorlanuvchi",
    "en": "recurrent"
   },
   {
    "f": "probiotic",
    "uz": "probiotik",
    "en": "probiotic"
   },
   {
    "f": "fermented",
    "uz": "achitilgan",
    "en": "fermented"
   },
   {
    "f": "diabetes",
    "uz": "qandli diabet",
    "en": "diabetes"
   },
   {
    "f": "siblings",
    "uz": "aka-uka, opa-singil",
    "en": "sibling"
   },
   {
    "f": "enzymes",
    "uz": "ferment",
    "en": "enzyme"
   },
   {
    "f": "nourish",
    "uz": "oziqlantirmoq",
    "en": "nourish"
   },
   {
    "f": "diverse",
    "uz": "xilma-xil",
    "en": "diverse"
   },
   {
    "f": "acquire",
    "uz": "orttirmoq",
    "en": "acquire"
   },
   {
    "f": "genome",
    "uz": "genom",
    "en": "genome"
   },
   {
    "f": "germs",
    "uz": "mikrob",
    "en": "germ"
   },
   {
    "f": "fungi",
    "uz": "zamburug‘lar",
    "en": "fungi"
   },
   {
    "f": "ratio",
    "uz": "nisbat",
    "en": "ratio"
   },
   {
    "f": "donor",
    "uz": "donor",
    "en": "donor"
   },
   {
    "f": "axis",
    "uz": "o‘q, bog‘lanish yo‘li",
    "en": "axis"
   },
   {
    "f": "gut",
    "uz": "ichak",
    "en": "gut"
   }
  ],
  "ideas": [
   {
    "label": "What",
    "text": "trillions of microbes, mostly in the gut; about one bacterium per human cell, but far more genes."
   },
   {
    "label": "Functions",
    "text": "digest fibre, make vitamins, train the immune system, block harmful bacteria."
   },
   {
    "label": "Links",
    "text": "obesity, diabetes, allergies, mood (gut–brain axis) — but mostly correlation, not proof of causation."
   },
   {
    "label": "Influences and advice",
    "text": "birth, breastfeeding, diet, antibiotics; faecal transplants work for C. difficile; eat varied fibre-rich and fermented foods, avoid unnecessary antibiotics."
   }
  ],
  "gloss": {
   "for": "uchun",
   "most": "eng ko‘p; ko‘pchilik",
   "of": "…ning",
   "the": "(aniq artikl)",
   "twentieth": "yigirmanchi",
   "century": "asr",
   "bacteria": "bakteriyalar",
   "were": "edi",
   "seen": "ko‘rilgan",
   "mainly": "asosan",
   "as": "…dek; sifatida",
   "enemies": "dushman",
   "germs": "mikrob",
   "to": "…ga",
   "be": "bo‘lmoq (…dir)",
   "destroyed": "vayron qilmoq",
   "with": "bilan",
   "soap": "sovun",
   "disinfectant": "dezinfeksiyalovchi vosita",
   "and": "va",
   "antibiotics": "antibiotik",
   "today": "bugun",
   "scientists": "olim",
   "are": "bo‘lmoq (…dir)",
   "discovering": "kashf qilmoq",
   "that": "u; bu; …ki",
   "this": "bu",
   "view": "manzara",
   "was": "edi",
   "badly": "yomon tarzda",
   "incomplete": "to‘liq bo‘lmagan",
   "living": "yashamoq",
   "in": "…da, ichida",
   "on": "…da, ustida",
   "each": "har bir",
   "us": "bizni",
   "trillions": "trillion",
   "microorganisms": "mikroorganizm",
   "viruses": "viruslar",
   "fungi": "zamburug‘lar",
   "known": "ma’lum, taniqli",
   "collectively": "birgalikda",
   "human": "inson",
   "microbiome": "mikrobiom",
   "far": "uzoq",
   "from": "…dan",
   "being": "bo‘layotgan",
   "harmful": "zararli",
   "them": "ularni",
   "essential": "zarur; muhim",
   "our": "bizning",
   "health": "sog‘liq",
   "largest": "katta",
   "community": "jamoa, hamjamiyat",
   "lives": "hayot",
   "gut": "ichak",
   "particularly": "ayniqsa",
   "large": "katta",
   "intestine": "ichak",
   "it": "u (narsa)",
   "once": "bir marta",
   "commonly": "keng tarqalgan; odatiy",
   "claimed": "da’vo qilmoq",
   "bacterial": "bakterial",
   "cells": "hujayra; kamera",
   "outnumber": "sonda ustun bo‘lmoq",
   "by": "tomonidan; yonida",
   "ten": "o‘n",
   "one": "bir",
   "a": "bitta, bir (artikl)",
   "more": "ko‘proq",
   "careful": "ehtiyotkor",
   "estimate": "taxmin qilmoq, baholamoq",
   "published": "nashr etmoq",
   "suggested": "taklif qilmoq",
   "ratio": "nisbat",
   "is": "bo‘lmoq (…dir)",
   "closer": "yopmoq",
   "roughly": "taxminan",
   "thirty": "o‘ttiz",
   "eight": "sakkiz",
   "trillion": "trillion",
   "compared": "solishtirmoq",
   "around": "atrofida",
   "even": "hatto",
   "so": "shuning uchun; shunday",
   "contains": "tarkibida bo‘lmoq",
   "genes": "genlar",
   "than": "…dan (ko‘ra)",
   "genome": "genom",
   "together": "birga",
   "its": "uning",
   "members": "a’zo",
   "weigh": "tortmoq (vazn)",
   "about": "haqida; taxminan",
   "much": "ko‘p",
   "small": "kichik",
   "organ": "a’zo (organ)",
   "these": "bular",
   "microbes": "mikrob",
   "perform": "ijro etmoq",
   "tasks": "vazifa",
   "bodies": "tana",
   "cannot": "…a olmaydi",
   "manage": "boshqarmoq",
   "alone": "yolg‘iz",
   "they": "ular",
   "break": "sinmoq; tanaffus",
   "down": "pastga",
   "dietary": "parhezga oid",
   "fibre": "kletchatka (tola)",
   "own": "o‘z",
   "enzymes": "ferment",
   "digest": "hazm qilmoq",
   "producing": "ishlab chiqarmoq",
   "short": "qisqa",
   "chain": "zanjir",
   "fatty": "yog‘li",
   "acids": "kislota",
   "nourish": "oziqlantirmoq",
   "lining": "qoplab turgan",
   "help": "yordam bermoq; yordam",
   "reduce": "kamaytirmoq",
   "inflammation": "yallig‘lanish",
   "produce": "ishlab chiqarmoq",
   "certain": "aniq, ishonchli",
   "vitamins": "vitamin",
   "such": "shunday",
   "vitamin": "vitamin",
   "k": "K (vitamin)",
   "train": "poyezd",
   "immune": "immun; ta’sirlanmaydigan",
   "system": "tizim",
   "teaching": "o‘rgatmoq",
   "distinguish": "farqlamoq",
   "between": "orasida",
   "harmless": "zararsiz",
   "substances": "modda",
   "real": "haqiqiy",
   "threats": "tahdid",
   "occupy": "egallamoq",
   "space": "bo‘sh joy; makon",
   "might": "…ishi mumkin",
   "otherwise": "aks holda",
   "colonised": "joylashib olmoq, egallamoq",
   "dangerous": "xavfli",
   "research": "tadqiqot",
   "has": "ega bo‘lmoq",
   "linked": "bog‘lamoq / havola",
   "an": "bitta, bir (artikl)",
   "unhealthy": "nosog‘lom",
   "or": "yoki",
   "less": "kamroq",
   "diverse": "xilma-xil",
   "surprising": "hayrat, ajablanish",
   "range": "diapazon; qator",
   "conditions": "holat; shart",
   "including": "o‘z ichiga olmoq",
   "obesity": "semizlik",
   "type": "tur",
   "diabetes": "qandli diabet",
   "inflammatory": "yallig‘lanishli",
   "bowel": "ichak",
   "disease": "kasallik (tibbiy)",
   "allergies": "allergiya",
   "some": "ba’zi; biroz",
   "investigating": "tekshirmoq, tergov qilmoq",
   "called": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "brain": "miya",
   "axis": "o‘q, bog‘lanish yo‘li",
   "communication": "muloqot, aloqa",
   "network": "tarmoq, aloqalar tizimi",
   "digestive": "hazm qilish (tizimi)",
   "have": "ega bo‘lmoq",
   "found": "topdi",
   "intriguing": "qiziqtiradigan",
   "associations": "bog‘liqlik",
   "mood": "kayfiyat",
   "anxiety": "tashvish",
   "neurological": "nevrologik",
   "diseases": "kasallik (tibbiy)",
   "however": "biroq",
   "important": "muhim",
   "cautious": "ehtiyotkor",
   "many": "ko‘p",
   "cases": "holatlar",
   "researchers": "tadqiqotchi",
   "correlations": "bog‘liqlik (korrelyatsiya)",
   "not": "emas",
   "proof": "dalil, isbot",
   "causation": "sababiyat",
   "often": "tez-tez",
   "unclear": "noaniq",
   "whether": "...mi yoki yo‘qmi",
   "changes": "o‘zgarmoq; o‘zgarish",
   "cause": "sabab bo‘lmoq / sabab",
   "consequence": "oqibat",
   "what": "nima",
   "shapes": "shakl",
   "begins": "boshlamoq",
   "at": "…da",
   "birth": "tug‘ilish",
   "babies": "chaqaloq",
   "born": "tug‘ilgan",
   "naturally": "tabiiy",
   "first": "birinchi; avval",
   "their": "ularning",
   "mother's": "ona",
   "vaginal": "vaginal (tug‘ruq yo‘li)",
   "while": "…ayotganda",
   "those": "ular, o‘shalar",
   "caesarean": "kesarcha",
   "section": "bo‘lim",
   "initially": "dastlab",
   "acquire": "orttirmoq",
   "skin": "teri",
   "hospital": "kasalxona",
   "environment": "atrof-muhit",
   "breastfeeding": "ko‘krak suti bilan emizish",
   "diet": "ovqatlanish tartibi; parhez",
   "where": "qayerda",
   "we": "biz",
   "live": "yashamoq",
   "grow": "o‘smoq",
   "up": "yuqoriga",
   "pets": "uy hayvoni",
   "siblings": "aka-uka, opa-singil",
   "all": "hamma, barcha",
   "play": "o‘ynamoq",
   "role": "rol; vazifa",
   "significant": "muhim, sezilarli",
   "life": "hayot",
   "saving": "qutqarib; tejash",
   "can": "…a olmoq",
   "kill": "o‘ldirmoq",
   "beneficial": "foydali",
   "along": "bo‘ylab",
   "ones": "bir",
   "may": "…ishi mumkin",
   "take": "olmoq",
   "months": "oy",
   "recover": "tuzalmoq, tiklanmoq",
   "striking": "hayratlanarli",
   "applications": "ariza",
   "science": "fan",
   "faecal": "najas (ga oid)",
   "microbiota": "mikrobiota",
   "transplantation": "ko‘chirib o‘tkazish",
   "which": "qaysi",
   "healthy": "sog‘lom",
   "donor": "donor",
   "transferred": "o‘tkazmoq, ko‘chirmoq",
   "patient's": "bemorning",
   "proved": "isbotlamoq",
   "highly": "baland",
   "effective": "samarali",
   "against": "qarshi",
   "recurrent": "takrorlanuvchi",
   "infections": "infeksiya",
   "caused": "sabab bo‘lmoq / sabab",
   "bacterium": "bakteriya",
   "clostridioides": "Clostridioides (bakteriya)",
   "difficile": "difficile (bakteriya nomi)",
   "threatening": "tahdid qilmoq",
   "resistant": "chidamli",
   "hope": "umid qilmoq",
   "future": "kelajak",
   "precise": "aniq; ravshan",
   "treatments": "davolash",
   "based": "asos; asoslamoq",
   "specific": "aniq; muayyan",
   "other": "boshqa",
   "meanwhile": "shu orada",
   "food": "ovqat",
   "industry": "sanoat, soha",
   "been": "bo‘lgan",
   "quick": "tez",
   "market": "bozor",
   "probiotic": "probiotik",
   "yoghurts": "yogurt",
   "supplements": "qo‘shimcha (oziq-ovqat)",
   "ambitious": "ambitsiyali",
   "claims": "da’vo qilmoq",
   "evidence": "dalil",
   "products": "mahsulotlar",
   "weak": "kuchsiz",
   "partly": "qisman",
   "because": "chunki",
   "varies": "farq qilmoq, o‘zgarmoq",
   "person": "odam, shaxs",
   "advice": "maslahat",
   "supported": "qo‘llab- quvvatlamoq / qo‘llab-quvvatlash",
   "strongest": "kuchli",
   "exciting": "hayajonli",
   "but": "lekin",
   "reliable": "ishonchli",
   "eat": "yemoq",
   "wide": "engli; keng",
   "variety": "xillar, turlar",
   "plant": "o‘simlik; ekmoq",
   "foods": "ovqat",
   "rich": "boy",
   "vegetables": "sabzavot",
   "fruit": "meva",
   "beans": "loviya",
   "whole": "butun",
   "grains": "don",
   "include": "o‘z ichiga olmoq",
   "fermented": "achitilgan",
   "like": "kabi; yoqtirmoq",
   "yoghurt": "yogurt",
   "avoid": "qochmoq, oldini olmoq",
   "using": "ishlatmoq",
   "unless": "agar ... bo‘lmasa",
   "really": "haqiqiy",
   "needed": "kerak bo‘lmoq",
   "traditional": "an’anaviy",
   "diets": "ovqatlanish tartibi; parhez",
   "central": "markaziy",
   "asia": "Osiyo",
   "combine": "birlashtirmoq",
   "bread": "non",
   "pulses": "tomir urishi",
   "dairy": "qishloq xo‘jaligiga oid sut mahsulotlari",
   "qatiq": "qatiq",
   "looking": "qaramoq",
   "after": "keyin",
   "long": "uzun; uzoq",
   "before": "oldin",
   "knew": "bilardi",
   "existed": "mavjud bo‘lmoq"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "A 2016 estimate suggested bacterial cells outnumber human cells by ten to one.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Gut bacteria help to produce vitamin K.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Scientists have proved that gut bacteria cause anxiety.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Babies born by caesarean section initially acquire more bacteria from the skin and hospital.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Faecal microbiota transplantation is now the most common treatment for obesity.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "Why is it difficult to say whether the microbiome causes disease?",
    "options": [
     "There are too few bacteria to study.",
     "Researchers often find correlations rather than proof of causation.",
     "Hospitals do not allow research."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What does the writer say about probiotic products?",
    "options": [
     "They are the best way to improve the microbiome.",
     "The evidence for many of them is weak.",
     "They are dangerous."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Microbes produce short-chain fatty acids that help to reduce ___ .",
    "answer": "inflammation"
   },
   {
    "type": "gap",
    "q": "The communication network between the digestive system and the brain is called the ___ .",
    "answer": "gut–brain axis|gut-brain axis"
   },
   {
    "type": "gap",
    "q": "Faecal transplants are effective against ___ infections caused by Clostridioides difficile.",
    "answer": "recurrent"
   }
  ],
  "length": 576
 },
 {
  "n": 2,
  "week": 1,
  "topic": "Education",
  "title": "The bilingual brain",
  "gapWords": 3,
  "text": [
   "More than half of the world's population is thought to use two or more languages in daily life. In Uzbekistan, it is common for people to grow up speaking Uzbek at home, learning Russian through media and everyday contact, and studying English at school — and many speak Tajik, Karakalpak, Kazakh or another language too. Yet for much of the twentieth century, raising children with more than one language was regarded with suspicion, particularly in monolingual countries. Some educators warned that it would confuse children, slow their development and harm their performance at school.",
   "Early studies seemed to support these fears, showing that bilingual children performed worse on intelligence tests. However, later researchers pointed out serious flaws in this work: many of the bilingual children tested were from poor immigrant families and were assessed in a language they had not yet mastered. In 1962, a landmark Canadian study by Elizabeth Peal and Wallace Lambert, which compared bilingual and monolingual children from similar backgrounds, found that the bilingual children actually performed better on many measures. The debate had turned.",
   "Over the following decades, a large body of research suggested that bilingualism might bring cognitive advantages beyond language itself. Because bilinguals constantly have both languages active in their minds, they must continually select one and suppress the other. Some researchers, most notably the Canadian psychologist Ellen Bialystok, proposed that this constant mental juggling strengthens executive function: the set of skills that allow us to focus attention, ignore distractions and switch between tasks. Several studies also reported that bilingual patients developed the symptoms of dementia several years later, on average, than monolingual patients with similar levels of brain damage, suggesting that a lifetime of using two languages might build up a kind of \"cognitive reserve\".",
   "In recent years, however, the so-called bilingual advantage has become one of the most hotly debated topics in psychology. A number of large, carefully designed studies have failed to find any consistent executive function advantage in bilingual children or adults. Critics argue that earlier positive results may partly reflect publication bias — the tendency for studies with exciting results to be published more often than those that find nothing — as well as differences in income, education and culture between the groups being compared. The evidence on dementia is also mixed. Researchers continue to argue about whether the advantage is small, depends on how and when languages are used, or does not exist at all.",
   "What is no longer seriously disputed is that bilingualism does not harm children. Children raised with two languages may at first have a slightly smaller vocabulary in each language than monolingual children, but their total vocabulary across both languages is typically similar, and they catch up as they grow older. They reach the major milestones of language development, such as first words and first sentences, at the same ages. Mixing languages in the same sentence, which worried parents often notice, is a normal and skilful feature of bilingual speech, not a sign of confusion.",
   "Whatever the debate about brain training, the practical benefits of speaking more than one language are clear. Bilinguals can communicate with more people, access more information and culture, and often have better job prospects in an international economy. Many researchers now argue that these are the best reasons to learn languages, and that supporting children's home languages at school, rather than replacing them, helps them both academically and in their sense of identity. The most important message for parents may be the simplest: speaking two languages is not a burden on the brain, but an opportunity."
  ],
  "words": [
   {
    "en": "bilingual",
    "uz": "ikki tilli"
   },
   {
    "en": "regard",
    "uz": "deb hisoblamoq"
   },
   {
    "en": "suspicion",
    "uz": "shubha"
   },
   {
    "en": "monolingual",
    "uz": "bir tilli"
   },
   {
    "en": "flaw",
    "uz": "kamchilik"
   },
   {
    "en": "immigrant",
    "uz": "muhojir"
   },
   {
    "en": "assess",
    "uz": "baholamoq"
   },
   {
    "en": "master",
    "uz": "o‘zlashtirmoq"
   },
   {
    "en": "landmark",
    "uz": "muhim burilish nuqtasi (bo‘lgan)"
   },
   {
    "en": "cognitive",
    "uz": "bilish (kognitiv)"
   },
   {
    "en": "continually",
    "uz": "uzluksiz"
   },
   {
    "en": "suppress",
    "uz": "bostirmoq"
   },
   {
    "en": "notably",
    "uz": "ayniqsa"
   },
   {
    "en": "juggling",
    "uz": "birdan bir necha ishni uddalash"
   },
   {
    "en": "executive function",
    "uz": "ijro funksiyasi (miya boshqaruvi)"
   },
   {
    "en": "distraction",
    "uz": "chalg‘ituvchi narsa"
   },
   {
    "en": "cognitive reserve",
    "uz": "kognitiv zaxira"
   },
   {
    "en": "hotly debated",
    "uz": "qizg‘in muhokama qilinayotgan"
   },
   {
    "en": "consistent",
    "uz": "izchil, barqaror"
   },
   {
    "en": "publication bias",
    "uz": "nashr tarafkashligi"
   },
   {
    "en": "tendency",
    "uz": "moyillik"
   },
   {
    "en": "dispute",
    "uz": "bahslashmoq"
   },
   {
    "en": "milestone",
    "uz": "muhim bosqich"
   },
   {
    "en": "skilful",
    "uz": "mohirona"
   },
   {
    "en": "prospects",
    "uz": "istiqbollar"
   },
   {
    "en": "academically",
    "uz": "o‘qish jihatidan"
   },
   {
    "en": "burden",
    "uz": "yuk"
   }
  ],
  "marks": [
   {
    "f": "executive function",
    "uz": "ijro funksiyasi (miya boshqaruvi)",
    "en": "executive function"
   },
   {
    "f": "cognitive reserve",
    "uz": "kognitiv zaxira",
    "en": "cognitive reserve"
   },
   {
    "f": "publication bias",
    "uz": "nashr tarafkashligi",
    "en": "publication bias"
   },
   {
    "f": "hotly debated",
    "uz": "qizg‘in muhokama qilinayotgan",
    "en": "hotly debated"
   },
   {
    "f": "distractions",
    "uz": "chalg‘ituvchi narsa",
    "en": "distraction"
   },
   {
    "f": "academically",
    "uz": "o‘qish jihatidan",
    "en": "academically"
   },
   {
    "f": "monolingual",
    "uz": "bir tilli",
    "en": "monolingual"
   },
   {
    "f": "continually",
    "uz": "uzluksiz",
    "en": "continually"
   },
   {
    "f": "bilinguals",
    "uz": "ikki tilli",
    "en": "bilingual"
   },
   {
    "f": "consistent",
    "uz": "izchil, barqaror",
    "en": "consistent"
   },
   {
    "f": "milestones",
    "uz": "muhim bosqich",
    "en": "milestone"
   },
   {
    "f": "bilingual",
    "uz": "ikki tilli",
    "en": "bilingual"
   },
   {
    "f": "suspicion",
    "uz": "shubha",
    "en": "suspicion"
   },
   {
    "f": "immigrant",
    "uz": "muhojir",
    "en": "immigrant"
   },
   {
    "f": "cognitive",
    "uz": "bilish (kognitiv)",
    "en": "cognitive"
   },
   {
    "f": "prospects",
    "uz": "istiqbollar",
    "en": "prospects"
   },
   {
    "f": "regarded",
    "uz": "deb hisoblamoq",
    "en": "regard"
   },
   {
    "f": "assessed",
    "uz": "baholamoq",
    "en": "assess"
   },
   {
    "f": "mastered",
    "uz": "o‘zlashtirmoq",
    "en": "master"
   },
   {
    "f": "landmark",
    "uz": "muhim burilish nuqtasi (bo‘lgan)",
    "en": "landmark"
   },
   {
    "f": "suppress",
    "uz": "bostirmoq",
    "en": "suppress"
   },
   {
    "f": "juggling",
    "uz": "birdan bir necha ishni uddalash",
    "en": "juggling"
   },
   {
    "f": "tendency",
    "uz": "moyillik",
    "en": "tendency"
   },
   {
    "f": "disputed",
    "uz": "bahslashmoq",
    "en": "dispute"
   },
   {
    "f": "notably",
    "uz": "ayniqsa",
    "en": "notably"
   },
   {
    "f": "skilful",
    "uz": "mohirona",
    "en": "skilful"
   },
   {
    "f": "burden",
    "uz": "yuk",
    "en": "burden"
   },
   {
    "f": "flaws",
    "uz": "kamchilik",
    "en": "flaw"
   }
  ],
  "ideas": [
   {
    "label": "History",
    "text": "bilingualism was once feared; a 1962 Canadian study (Peal and Lambert) changed the debate."
   },
   {
    "label": "The \"bilingual advantage\"",
    "text": "better executive function and later dementia symptoms — but large recent studies often find no consistent advantage (publication bias, background differences)."
   },
   {
    "label": "Agreed",
    "text": "bilingualism does not harm children; total vocabulary is similar; mixing languages is normal."
   },
   {
    "label": "Practical benefits",
    "text": "communication, culture, jobs, identity; support home languages at school."
   }
  ],
  "gloss": {
   "more": "ko‘proq",
   "than": "…dan (ko‘ra)",
   "half": "yarim",
   "of": "…ning",
   "the": "(aniq artikl)",
   "world's": "dunyo",
   "population": "aholi",
   "is": "bo‘lmoq (…dir)",
   "thought": "o‘yladi",
   "to": "…ga",
   "use": "ishlatmoq",
   "two": "ikki",
   "or": "yoki",
   "languages": "til",
   "in": "…da, ichida",
   "daily": "kunlik",
   "life": "hayot",
   "uzbekistan": "O‘zbekiston",
   "it": "u (narsa)",
   "common": "keng tarqalgan; odatiy",
   "for": "uchun",
   "people": "odamlar",
   "grow": "o‘smoq",
   "up": "yuqoriga",
   "speaking": "gapirmoq",
   "uzbek": "o‘zbek",
   "at": "…da",
   "home": "uy",
   "learning": "o‘rganmoq",
   "russian": "rossiyalik",
   "through": "orqali",
   "media": "ommaviy axborot vositalari",
   "and": "va",
   "everyday": "kundalik, oddiy",
   "contact": "bog‘lanmoq / aloqa",
   "studying": "o‘qimoq; tadqiqot",
   "english": "ingliz (tili)",
   "school": "maktab",
   "many": "ko‘p",
   "speak": "gapirmoq",
   "tajik": "tojik",
   "karakalpak": "qoraqalpoq",
   "kazakh": "qozoq",
   "another": "boshqa bir",
   "language": "til",
   "too": "ham; juda (ortiqcha)",
   "yet": "hali; ammo",
   "much": "ko‘p",
   "twentieth": "yigirmanchi",
   "century": "asr",
   "raising": "ko‘tarmoq, oshirmoq",
   "children": "bolalar",
   "with": "bilan",
   "one": "bir",
   "was": "edi",
   "regarded": "deb hisoblamoq",
   "suspicion": "shubha",
   "particularly": "ayniqsa",
   "monolingual": "bir tilli",
   "countries": "mamlakat",
   "some": "ba’zi; biroz",
   "educators": "muallim, pedagog",
   "warned": "ogohlantirmoq",
   "that": "u; bu; …ki",
   "would": "…ardi",
   "confuse": "chalkashtirmoq",
   "slow": "sekin",
   "their": "ularning",
   "development": "rivojlanish",
   "harm": "zarar",
   "performance": "ish ko‘rsatkich; tomosha",
   "early": "erta",
   "studies": "o‘qimoq; tadqiqot",
   "seemed": "ko‘rinmoq",
   "support": "qo‘llab- quvvatlamoq / qo‘llab-quvvatlash",
   "these": "bular",
   "fears": "qo‘rquv; qo‘rqmoq",
   "showing": "ko‘rsatmoq",
   "bilingual": "ikki tilli",
   "performed": "ijro etmoq",
   "worse": "yomonroq",
   "on": "…da, ustida",
   "intelligence": "aql-zakovat",
   "tests": "test, sinov",
   "however": "biroq",
   "later": "keyinroq",
   "researchers": "tadqiqotchi",
   "pointed": "nuqta; point out — ta’kidlamoq",
   "out": "tashqariga",
   "serious": "jiddiy",
   "flaws": "kamchilik",
   "this": "bu",
   "work": "ishlamoq; ish",
   "tested": "test, sinov",
   "were": "edi",
   "from": "…dan",
   "poor": "kambag‘al",
   "immigrant": "muhojir",
   "families": "oila",
   "assessed": "baholamoq",
   "a": "bitta, bir (artikl)",
   "they": "ular",
   "had": "ega edi",
   "not": "emas",
   "mastered": "o‘zlashtirmoq",
   "landmark": "muhim burilish nuqtasi (bo‘lgan)",
   "canadian": "kanadalik",
   "study": "o‘qimoq; tadqiqot",
   "by": "tomonidan; yonida",
   "elizabeth": "Elizabet (ism)",
   "peal": "Pil (familiya)",
   "wallace": "Uolles (ism)",
   "lambert": "Lambert (familiya)",
   "which": "qaysi",
   "compared": "solishtirmoq",
   "similar": "o‘xshash",
   "backgrounds": "kelib chiqish; fon",
   "found": "topdi",
   "actually": "aslida",
   "better": "yaxshiroq",
   "measures": "o‘lchamoq",
   "debate": "bahs, munozara",
   "turned": "burilmoq (turn off — o‘chirmoq)",
   "over": "ustida; …dan ortiq",
   "following": "...dan keyin (rasmiy)",
   "decades": "o‘n yillik",
   "large": "katta",
   "body": "tana",
   "research": "tadqiqot",
   "suggested": "taklif qilmoq",
   "bilingualism": "ikki tillilik",
   "might": "…ishi mumkin",
   "bring": "olib kelmoq",
   "cognitive": "bilish (kognitiv)",
   "advantages": "ustunlik",
   "beyond": "narigi tomonida, ...dan tashqari",
   "itself": "o‘zini",
   "because": "chunki",
   "bilinguals": "ikki tilli",
   "constantly": "doimiy",
   "have": "ega bo‘lmoq",
   "both": "ikkalasi",
   "active": "faol",
   "minds": "fikr, xotira",
   "must": "…ishi shart",
   "continually": "uzluksiz",
   "select": "tanlamoq",
   "suppress": "bostirmoq",
   "other": "boshqa",
   "most": "eng ko‘p; ko‘pchilik",
   "notably": "ayniqsa",
   "psychologist": "psixolog",
   "ellen": "Ellen (ism)",
   "bialystok": "Byalistok (familiya)",
   "proposed": "taklif qilmoq",
   "constant": "doimiy",
   "mental": "aqliy, ruhiy",
   "juggling": "birdan bir necha ishni uddalash",
   "strengthens": "mustahkamlaydi",
   "executive": "rahbar; ijrochi xodim",
   "function": "funksiya; vazifa",
   "set": "qo‘ymoq; to‘plam",
   "skills": "mahorat, ko‘nikma",
   "allow": "ruxsat bermoq",
   "us": "bizni",
   "focus": "diqqatni jamlamoq",
   "attention": "e’tibor",
   "ignore": "e’tiborsiz qoldirmoq",
   "distractions": "chalg‘ituvchi narsa",
   "switch": "almashtirmoq; o‘zgartirgich",
   "between": "orasida",
   "tasks": "vazifa",
   "several": "bir nechta",
   "also": "ham, shuningdek",
   "reported": "xabar bermoq",
   "patients": "bemorlar",
   "developed": "rivojlangan",
   "symptoms": "alomat",
   "dementia": "demensiya, aqlning zaiflashuvi",
   "years": "yil",
   "average": "o‘rtacha",
   "levels": "daraja",
   "brain": "miya",
   "damage": "zarar",
   "suggesting": "taklif qilmoq",
   "lifetime": "butun umr",
   "using": "ishlatmoq",
   "build": "qurmoq",
   "kind": "tur (a kind of — …ning bir turi); mehribon",
   "reserve": "zaxira; band qilmoq",
   "recent": "yaqindagi",
   "so": "shuning uchun; shunday",
   "called": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "advantage": "ustunlik",
   "has": "ega bo‘lmoq",
   "become": "bo‘lib qolmoq",
   "hotly": "issiq",
   "debated": "bahs, munozara",
   "topics": "mavzu, tema",
   "psychology": "psixologiya",
   "number": "raqam; son",
   "carefully": "ehtiyotkorlik bilan",
   "designed": "loyihalashtirmoq / dizayn",
   "failed": "yiqilmoq, muvaffaqiyatsizlikka uchramoq",
   "find": "topmoq",
   "any": "har qanday; biror",
   "consistent": "izchil, barqaror",
   "adults": "katta yoshli odam",
   "critics": "tanqidchi",
   "argue": "bahslashmoq",
   "earlier": "erta",
   "positive": "ijobiy",
   "results": "natijalar",
   "may": "…ishi mumkin",
   "partly": "qisman",
   "reflect": "aks ettirmoq; o‘ylamoq",
   "publication": "nashr",
   "bias": "tarafkashlik",
   "tendency": "moyillik",
   "exciting": "hayajonli",
   "be": "bo‘lmoq (…dir)",
   "published": "nashr etmoq",
   "often": "tez-tez",
   "those": "ular, o‘shalar",
   "nothing": "hech narsa",
   "as": "…dek; sifatida",
   "well": "yaxshi",
   "differences": "farq",
   "income": "daromad",
   "education": "ta’lim",
   "culture": "madaniyat",
   "groups": "guruh",
   "being": "bo‘layotgan",
   "evidence": "dalil",
   "mixed": "aralashtirmoq",
   "continue": "davom etmoq",
   "about": "haqida; taxminan",
   "whether": "...mi yoki yo‘qmi",
   "small": "kichik",
   "depends": "bog‘liq bo‘lmoq",
   "how": "qanday; qancha",
   "when": "qachon; …ganda",
   "are": "bo‘lmoq (…dir)",
   "used": "ishlatmoq",
   "does": "qilmoq",
   "exist": "mavjud bo‘lmoq",
   "all": "hamma, barcha",
   "what": "nima",
   "no": "yo‘q; hech",
   "longer": "uzun; uzoq",
   "seriously": "jiddiy",
   "disputed": "bahslashmoq",
   "raised": "ko‘tarmoq, oshirmoq",
   "first": "birinchi; avval",
   "slightly": "ozgina",
   "smaller": "kichik",
   "vocabulary": "lug‘at (so‘z boyligi)",
   "each": "har bir",
   "but": "lekin",
   "total": "umumiy, jami",
   "across": "bo‘ylab",
   "typically": "odatiy, tipik",
   "catch": "tutmoq, ushlamoq",
   "older": "eski; qari",
   "reach": "yetib bormoq",
   "major": "asosiy; mutaxassislik",
   "milestones": "muhim bosqich",
   "such": "shunday",
   "words": "so‘z",
   "sentences": "gap",
   "same": "bir xil",
   "ages": "yosh",
   "mixing": "aralashtirmoq",
   "sentence": "gap",
   "worried": "xavotirlanmoq",
   "parents": "ota-ona",
   "notice": "payqamoq / e’lon",
   "normal": "odatiy; normal",
   "skilful": "mohirona",
   "feature": "xususiyat",
   "speech": "nutq",
   "sign": "belgi; ishora",
   "confusion": "chalkashlik",
   "whatever": "nima bo‘lishidan qat’i nazar",
   "training": "poyezd",
   "practical": "amaliy, foydali",
   "benefits": "foyda ko‘rmoq / foyda",
   "clear": "aniq, tushunarli",
   "can": "…a olmoq",
   "communicate": "muloqot qilmoq",
   "access": "kirish imkoniyati",
   "information": "ma’lumot",
   "job": "ish",
   "prospects": "istiqbollar",
   "an": "bitta, bir (artikl)",
   "international": "xalqaro",
   "economy": "iqtisodiyot",
   "now": "hozir",
   "best": "eng yaxshi",
   "reasons": "sabab",
   "learn": "o‘rganmoq",
   "supporting": "qo‘llab- quvvatlamoq / qo‘llab-quvvatlash",
   "children's": "bolalar",
   "rather": "ancha; afzal ko‘rmoq",
   "replacing": "almashtirmoq",
   "them": "ularni",
   "helps": "yordam bermoq; yordam",
   "academically": "o‘qish jihatidan",
   "sense": "his qilish",
   "identity": "o‘zlik; o‘ziga xoslik",
   "important": "muhim",
   "message": "xabar",
   "simplest": "oddiy",
   "burden": "yuk",
   "opportunity": "imkoniyat"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Early studies suggested bilingual children performed worse on intelligence tests.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "The 1962 study compared bilingual and monolingual children from similar backgrounds.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "All recent studies have confirmed the bilingual advantage in executive function.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Bilingual children say their first words later than monolingual children.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Most bilingual people in Uzbekistan learned English before Russian.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "What is \"publication bias\"?",
    "options": [
     "publishing studies only in English",
     "the tendency for studies with exciting results to be published more often",
     "journals refusing studies about bilingualism"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What does the writer say about mixing languages in one sentence?",
    "options": [
     "It shows the child is confused.",
     "It is a normal and skilful feature of bilingual speech.",
     "It should be stopped at school."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Some researchers proposed that bilingualism strengthens ___ .",
    "answer": "executive function"
   },
   {
    "type": "gap",
    "q": "A lifetime of using two languages might build up cognitive ___ .",
    "answer": "reserve"
   },
   {
    "type": "gap",
    "q": "Bilingual children may at first have a slightly smaller ___ in each language.",
    "answer": "vocabulary"
   }
  ],
  "length": 594
 },
 {
  "n": 3,
  "week": 1,
  "topic": "Environment",
  "title": "Rewilding: letting nature take the lead",
  "gapWords": 3,
  "text": [
   "For centuries, conservation has often meant protecting what remains: fencing off a forest, guarding a rare species or managing a nature reserve so that it stays exactly as it is. Rewilding takes a bolder approach. Its aim is to restore natural processes and allow ecosystems to manage themselves, often by bringing back missing species and then, as far as possible, stepping back.",
   "The idea rests on a key insight from ecology: some species have effects on their environment far greater than their numbers would suggest. Large predators control the numbers and behaviour of grazing animals; large herbivores shape vegetation by grazing, trampling and breaking branches; beavers build dams that create wetlands, slow floods and filter water. When such species disappear, whole ecosystems can change. Rewilders argue that returning them can restart processes that humans would otherwise need to manage at great expense.",
   "Europe offers several high-profile examples. At the Knepp estate in southern England, the owners stopped intensive farming on their land in 2001 and introduced free-roaming cattle, pigs, ponies and deer, which act as substitutes for the wild grazers that once lived there. Scrub and young trees spread, and populations of rare birds and insects, including turtle doves and purple emperor butterflies, increased dramatically. In 2022, European bison were released into a woodland in Kent, the first wild bison in Britain for thousands of years. Across Europe, beavers have returned to rivers from which they had been hunted to extinction, sometimes released deliberately, sometimes spreading on their own.",
   "Central Asia has its own success story. The saiga, a strange-looking antelope with a large, flexible nose, once roamed the steppes in vast numbers, but hunting for its horns, which are used in traditional medicine, caused its population to collapse after the fall of the Soviet Union. In Kazakhstan, strict protection, anti-poaching patrols and new protected areas allowed numbers to recover from a few tens of thousands in the early 2000s to more than a million. In 2023, the International Union for Conservation of Nature moved the species from \"critically endangered\" to \"near threatened\". The recovery has even created a new dilemma: farmers complain that large herds compete with livestock for grass.",
   "Rewilding is not without controversy. In the Netherlands, the Oostvaardersplassen reserve was stocked with deer, cattle and horses but had no large predators. After a hard winter in 2017–2018, thousands of animals starved, causing public anger and forcing managers to reduce the herds. Farmers often fear that returning wolves or lynx will attack their sheep, and some rural communities resent outsiders deciding how their land should be used. There are also practical questions: in a crowded continent, how much land can be given back to nature, and who will pay?",
   "Supporters respond that rewilding need not mean removing people. Many projects combine nature recovery with new sources of income, such as wildlife tourism, and compensate farmers for losses. They also point out that rewilded landscapes can provide services that benefit everyone: wetlands store carbon and reduce flood risk downstream, diverse forests are more resilient to drought and disease, and wild places improve people's mental and physical health.",
   "Perhaps the deepest change rewilding asks for is psychological. It requires us to accept a degree of uncertainty — to let a river find its own course or a field turn into scrubland — rather than controlling every detail. In an age of biodiversity loss and climate change, many ecologists believe that this willingness to let nature lead may be one of our most powerful tools."
  ],
  "words": [
   {
    "en": "rewilding",
    "uz": "yovvoyi tabiatni tiklash"
   },
   {
    "en": "conservation",
    "uz": "tabiatni muhofaza qilish"
   },
   {
    "en": "fence off",
    "uz": "devor bilan o‘rab olmoq"
   },
   {
    "en": "species",
    "uz": "tur (hayvon, o‘simlik)"
   },
   {
    "en": "nature reserve",
    "uz": "qo‘riqxona"
   },
   {
    "en": "bold (bolder)",
    "uz": "jasur"
   },
   {
    "en": "ecosystem",
    "uz": "ekotizim"
   },
   {
    "en": "insight",
    "uz": "chuqur tushuncha"
   },
   {
    "en": "ecology",
    "uz": "ekologiya"
   },
   {
    "en": "predator",
    "uz": "yirtqich"
   },
   {
    "en": "herbivore",
    "uz": "o‘txo‘r hayvon"
   },
   {
    "en": "trample",
    "uz": "oyoq osti qilmoq"
   },
   {
    "en": "beaver",
    "uz": "qunduz"
   },
   {
    "en": "dam",
    "uz": "to‘g‘on"
   },
   {
    "en": "wetland",
    "uz": "botqoqli yer"
   },
   {
    "en": "high-profile",
    "uz": "mashhur, diqqat markazidagi"
   },
   {
    "en": "estate",
    "uz": "mulk, yer-mulk"
   },
   {
    "en": "intensive farming",
    "uz": "jadal dehqonchilik"
   },
   {
    "en": "free-roaming",
    "uz": "erkin yuradigan"
   },
   {
    "en": "substitute",
    "uz": "o‘rinbosar"
   },
   {
    "en": "scrub",
    "uz": "butazor"
   },
   {
    "en": "bison",
    "uz": "zubr (bizon)"
   },
   {
    "en": "extinction",
    "uz": "yo‘q bo‘lib ketish"
   },
   {
    "en": "antelope",
    "uz": "antilopa"
   },
   {
    "en": "roam",
    "uz": "kezib yurmoq"
   },
   {
    "en": "steppes",
    "uz": "dashtlar"
   },
   {
    "en": "horn",
    "uz": "shox"
   },
   {
    "en": "collapse",
    "uz": "keskin qisqarmoq"
   },
   {
    "en": "poaching",
    "uz": "brakonerlik"
   },
   {
    "en": "critically endangered",
    "uz": "yo‘qolib ketish xavfi juda yuqori"
   },
   {
    "en": "dilemma",
    "uz": "dilemma, qiyin tanlov"
   },
   {
    "en": "controversy",
    "uz": "bahs-munozara"
   },
   {
    "en": "starve",
    "uz": "ochlikdan o‘lmoq"
   },
   {
    "en": "lynx",
    "uz": "silovsin"
   },
   {
    "en": "resent",
    "uz": "norozi bo‘lmoq"
   },
   {
    "en": "compensate",
    "uz": "tovon to‘lamoq"
   },
   {
    "en": "downstream",
    "uz": "daryo quyi oqimida"
   },
   {
    "en": "resilient",
    "uz": "chidamli"
   },
   {
    "en": "uncertainty",
    "uz": "noaniqlik"
   },
   {
    "en": "biodiversity",
    "uz": "biologik xilma-xillik"
   }
  ],
  "marks": [
   {
    "f": "critically endangered",
    "uz": "yo‘qolib ketish xavfi juda yuqori",
    "en": "critically endangered"
   },
   {
    "f": "intensive farming",
    "uz": "jadal dehqonchilik",
    "en": "intensive farming"
   },
   {
    "f": "nature reserve",
    "uz": "qo‘riqxona",
    "en": "nature reserve"
   },
   {
    "f": "conservation",
    "uz": "tabiatni muhofaza qilish",
    "en": "conservation"
   },
   {
    "f": "high-profile",
    "uz": "mashhur, diqqat markazidagi",
    "en": "high-profile"
   },
   {
    "f": "free-roaming",
    "uz": "erkin yuradigan",
    "en": "free-roaming"
   },
   {
    "f": "biodiversity",
    "uz": "biologik xilma-xillik",
    "en": "biodiversity"
   },
   {
    "f": "fencing off",
    "uz": "devor bilan o‘rab olmoq",
    "en": "fence off"
   },
   {
    "f": "substitutes",
    "uz": "o‘rinbosar",
    "en": "substitute"
   },
   {
    "f": "controversy",
    "uz": "bahs-munozara",
    "en": "controversy"
   },
   {
    "f": "uncertainty",
    "uz": "noaniqlik",
    "en": "uncertainty"
   },
   {
    "f": "ecosystems",
    "uz": "ekotizim",
    "en": "ecosystem"
   },
   {
    "f": "herbivores",
    "uz": "o‘txo‘r hayvon",
    "en": "herbivore"
   },
   {
    "f": "extinction",
    "uz": "yo‘q bo‘lib ketish",
    "en": "extinction"
   },
   {
    "f": "compensate",
    "uz": "tovon to‘lamoq",
    "en": "compensate"
   },
   {
    "f": "downstream",
    "uz": "daryo quyi oqimida",
    "en": "downstream"
   },
   {
    "f": "rewilding",
    "uz": "yovvoyi tabiatni tiklash",
    "en": "rewilding"
   },
   {
    "f": "predators",
    "uz": "yirtqich",
    "en": "predator"
   },
   {
    "f": "trampling",
    "uz": "oyoq osti qilmoq",
    "en": "trample"
   },
   {
    "f": "resilient",
    "uz": "chidamli",
    "en": "resilient"
   },
   {
    "f": "wetlands",
    "uz": "botqoqli yer",
    "en": "wetland"
   },
   {
    "f": "antelope",
    "uz": "antilopa",
    "en": "antelope"
   },
   {
    "f": "collapse",
    "uz": "keskin qisqarmoq",
    "en": "collapse"
   },
   {
    "f": "poaching",
    "uz": "brakonerlik",
    "en": "poaching"
   },
   {
    "f": "species",
    "uz": "tur (hayvon, o‘simlik)",
    "en": "species"
   },
   {
    "f": "insight",
    "uz": "chuqur tushuncha",
    "en": "insight"
   },
   {
    "f": "ecology",
    "uz": "ekologiya",
    "en": "ecology"
   },
   {
    "f": "beavers",
    "uz": "qunduz",
    "en": "beaver"
   },
   {
    "f": "roaming",
    "uz": "kezib yurmoq",
    "en": "roam"
   },
   {
    "f": "steppes",
    "uz": "dashtlar",
    "en": "steppes"
   },
   {
    "f": "dilemma",
    "uz": "dilemma, qiyin tanlov",
    "en": "dilemma"
   },
   {
    "f": "starved",
    "uz": "ochlikdan o‘lmoq",
    "en": "starve"
   },
   {
    "f": "bolder",
    "uz": "jasur",
    "en": "bold (bolder)"
   },
   {
    "f": "estate",
    "uz": "mulk, yer-mulk",
    "en": "estate"
   },
   {
    "f": "roamed",
    "uz": "kezib yurmoq",
    "en": "roam"
   },
   {
    "f": "resent",
    "uz": "norozi bo‘lmoq",
    "en": "resent"
   },
   {
    "f": "scrub",
    "uz": "butazor",
    "en": "scrub"
   },
   {
    "f": "bison",
    "uz": "zubr (bizon)",
    "en": "bison"
   },
   {
    "f": "horns",
    "uz": "shox",
    "en": "horn"
   },
   {
    "f": "dams",
    "uz": "to‘g‘on",
    "en": "dam"
   },
   {
    "f": "lynx",
    "uz": "silovsin",
    "en": "lynx"
   }
  ],
  "ideas": [
   {
    "label": "Idea",
    "text": "restore natural processes and missing species, then step back."
   },
   {
    "label": "Why",
    "text": "key species (predators, grazers, beavers) shape whole ecosystems."
   },
   {
    "label": "Examples",
    "text": "Knepp estate, bison in Kent (2022), beavers in Europe; saiga recovery in Kazakhstan (IUCN 2023)."
   },
   {
    "label": "Problems and answers",
    "text": "starving animals in the Netherlands, farmers' fears, land and cost; wildlife tourism, compensation, flood control, carbon storage, health."
   }
  ],
  "gloss": {
   "for": "uchun",
   "centuries": "asr",
   "conservation": "tabiatni muhofaza qilish",
   "has": "ega bo‘lmoq",
   "often": "tez-tez",
   "meant": "anglatdi",
   "protecting": "himoya qilmoq",
   "what": "nima",
   "remains": "qolmoq",
   "fencing": "panjara",
   "off": "(o‘chiq)",
   "a": "bitta, bir (artikl)",
   "forest": "o‘rmon",
   "guarding": "qorovul; qo‘riqlamoq",
   "rare": "kam uchraydigan",
   "species": "tur (hayvon, o‘simlik)",
   "or": "yoki",
   "managing": "boshqarmoq",
   "nature": "tabiat",
   "reserve": "zaxira; band qilmoq",
   "so": "shuning uchun; shunday",
   "that": "u; bu; …ki",
   "it": "u (narsa)",
   "stays": "turmoq, qolmoq",
   "exactly": "aniq",
   "as": "…dek; sifatida",
   "is": "bo‘lmoq (…dir)",
   "rewilding": "yovvoyi tabiatni tiklash",
   "takes": "olmoq",
   "bolder": "jasur",
   "approach": "yaqinlashmoq",
   "its": "uning",
   "aim": "maqsad",
   "to": "…ga",
   "restore": "tiklamoq",
   "natural": "tabiiy",
   "processes": "jarayon",
   "and": "va",
   "allow": "ruxsat bermoq",
   "ecosystems": "ekotizim",
   "manage": "boshqarmoq",
   "themselves": "o‘zlarini",
   "by": "tomonidan; yonida",
   "bringing": "olib kelmoq",
   "back": "orqaga; qaytib",
   "missing": "o‘tkazib yubormoq",
   "then": "keyin; o‘shanda",
   "far": "uzoq",
   "possible": "mumkin",
   "stepping": "qadam",
   "the": "(aniq artikl)",
   "idea": "g‘oya, fikr",
   "rests": "asoslanadi",
   "on": "…da, ustida",
   "key": "kalit; asosiy",
   "insight": "chuqur tushuncha",
   "from": "…dan",
   "ecology": "ekologiya",
   "some": "ba’zi; biroz",
   "have": "ega bo‘lmoq",
   "effects": "ta’sir, natija",
   "their": "ularning",
   "environment": "atrof-muhit",
   "greater": "katta, ajoyib",
   "than": "…dan (ko‘ra)",
   "numbers": "raqam; son",
   "would": "…ardi",
   "suggest": "taklif qilmoq",
   "large": "katta",
   "predators": "yirtqich",
   "control": "nazorat",
   "behaviour": "xulq-atvor",
   "of": "…ning",
   "grazing": "o‘tlamoq",
   "animals": "hayvon",
   "herbivores": "o‘txo‘r hayvon",
   "shape": "shakl",
   "vegetation": "o‘simliklar qoplami",
   "trampling": "oyoq osti qilmoq",
   "breaking": "sinmoq; tanaffus",
   "branches": "shoxlar",
   "beavers": "qunduz",
   "build": "qurmoq",
   "dams": "to‘g‘on",
   "create": "yaratmoq",
   "wetlands": "botqoqli yer",
   "slow": "sekin",
   "floods": "suv toshqini",
   "filter": "filtr",
   "water": "suv",
   "when": "qachon; …ganda",
   "such": "shunday",
   "disappear": "g‘oyib bo‘lmoq",
   "whole": "butun",
   "can": "…a olmoq",
   "change": "o‘zgarmoq; o‘zgarish",
   "rewilders": "tabiatni tiklovchilar",
   "argue": "bahslashmoq",
   "returning": "qaytmoq",
   "them": "ularni",
   "restart": "qayta boshlamoq",
   "humans": "inson",
   "otherwise": "aks holda",
   "need": "kerak bo‘lmoq",
   "at": "…da",
   "great": "katta, ajoyib",
   "expense": "xarajat",
   "europe": "Yevropa",
   "offers": "taklif qilmoq",
   "several": "bir nechta",
   "high": "baland",
   "profile": "profil; qiyofa; tavsif",
   "examples": "misol",
   "knepp": "Knepp (mulk nomi)",
   "estate": "mulk, yer-mulk",
   "in": "…da, ichida",
   "southern": "janubiy",
   "england": "Angliya",
   "owners": "egalar",
   "stopped": "to‘xtatmoq; to‘xtamoq",
   "intensive": "jadal",
   "farming": "ferma",
   "land": "yer, quruqlik",
   "introduced": "tanishtirmoq",
   "free": "bepul; bo‘sh",
   "roaming": "kezib yurmoq",
   "cattle": "chorva",
   "pigs": "cho‘chqalar",
   "ponies": "poni otlar",
   "deer": "bug‘u",
   "which": "qaysi",
   "act": "harakat qilmoq",
   "substitutes": "o‘rinbosar",
   "wild": "yovvoyi",
   "grazers": "o‘txo‘r hayvonlar",
   "once": "bir marta",
   "lived": "yashamoq",
   "there": "u yerda; (there is/are) bor",
   "scrub": "butazor",
   "young": "yosh",
   "trees": "daraxt",
   "spread": "tarqalish",
   "populations": "aholi",
   "birds": "qush",
   "insects": "hasharot",
   "including": "o‘z ichiga olmoq",
   "turtle": "turtle (kaptar turi); toshbaqa",
   "doves": "kaptarlar",
   "purple": "binafsha",
   "emperor": "imperator",
   "butterflies": "kapalaklar",
   "increased": "oshish",
   "dramatically": "keskin ravishda",
   "european": "yevropa",
   "bison": "zubr (bizon)",
   "were": "edi",
   "released": "ozod qilmoq; chiqarmoq",
   "into": "ichiga",
   "woodland": "o‘rmonzor",
   "kent": "Kent (grafligi)",
   "first": "birinchi; avval",
   "britain": "Britaniya",
   "thousands": "ming",
   "years": "yil",
   "across": "bo‘ylab",
   "returned": "qaytmoq",
   "rivers": "daryo",
   "they": "ular",
   "had": "ega edi",
   "been": "bo‘lgan",
   "hunted": "ov qilmoq",
   "extinction": "yo‘q bo‘lib ketish",
   "sometimes": "ba’zan",
   "deliberately": "ataylab, qasddan",
   "spreading": "tarqalish",
   "own": "o‘z",
   "central": "markaziy",
   "asia": "Osiyo",
   "success": "muvaffaqiyat",
   "story": "hikoya",
   "saiga": "sayg‘oq",
   "strange": "g‘alati",
   "looking": "qaramoq",
   "antelope": "antilopa",
   "with": "bilan",
   "flexible": "moslashuvchan",
   "nose": "burun",
   "roamed": "kezib yurmoq",
   "steppes": "dashtlar",
   "vast": "ulkan; keng",
   "but": "lekin",
   "hunting": "ov qilmoq",
   "horns": "shox",
   "are": "bo‘lmoq (…dir)",
   "used": "ishlatmoq",
   "traditional": "an’anaviy",
   "medicine": "dori, tibbiyot",
   "caused": "sabab bo‘lmoq / sabab",
   "population": "aholi",
   "collapse": "keskin qisqarmoq",
   "after": "keyin",
   "fall": "yiqilmoq",
   "soviet": "sovet",
   "union": "kasaba uyushmasi",
   "kazakhstan": "Qozog‘iston",
   "strict": "qat’iy",
   "protection": "himoya",
   "anti": "qarshi",
   "poaching": "brakonerlik",
   "patrols": "patrullar",
   "new": "yangi",
   "protected": "himoya qilmoq",
   "areas": "hudud, mintaqa",
   "allowed": "ruxsat etilgan",
   "recover": "tuzalmoq, tiklanmoq",
   "few": "oz",
   "tens": "o‘n",
   "early": "erta",
   "s": "(1990s — 1990-yillar)",
   "more": "ko‘proq",
   "million": "million",
   "international": "xalqaro",
   "moved": "harakatlanmoq; ko‘chmoq",
   "critically": "tanqidiy; muhim",
   "endangered": "yo‘qolib ketish xavfi ostidagi",
   "near": "yaqinida",
   "threatened": "xavf ostida",
   "recovery": "sog‘ayish",
   "even": "hatto",
   "created": "yaratmoq",
   "dilemma": "dilemma, qiyin tanlov",
   "farmers": "dehqon",
   "complain": "shikoyat qilmoq",
   "herds": "poda",
   "compete": "musobaqalashmoq",
   "livestock": "chorva mollari",
   "grass": "maysa",
   "not": "emas",
   "without": "…siz",
   "controversy": "bahs-munozara",
   "netherlands": "Niderlandiya",
   "oostvaardersplassen": "Ostfardersplassen (qo‘riqxona)",
   "was": "edi",
   "stocked": "to‘ldirilgan",
   "horses": "otlar",
   "no": "yo‘q; hech",
   "hard": "qiyin; qattiq",
   "winter": "qish",
   "starved": "ochlikdan o‘lmoq",
   "causing": "sabab bo‘lmoq / sabab",
   "public": "jamoatchilik; ommaviy",
   "anger": "g‘azab",
   "forcing": "majburlamoq",
   "managers": "menejer, boshqaruvchi",
   "reduce": "kamaytirmoq",
   "fear": "qo‘rquv; qo‘rqmoq",
   "wolves": "bo‘ri",
   "lynx": "silovsin",
   "will": "…adi (kelasi zamon)",
   "attack": "hujum qilmoq",
   "sheep": "qo‘y",
   "rural": "qishloqqa oid",
   "communities": "jamoa, hamjamiyat",
   "resent": "norozi bo‘lmoq",
   "outsiders": "begonalar",
   "deciding": "qaror qilmoq",
   "how": "qanday; qancha",
   "should": "…ishi kerak",
   "be": "bo‘lmoq (…dir)",
   "also": "ham, shuningdek",
   "practical": "amaliy, foydali",
   "questions": "savol",
   "crowded": "gavjum, odam ko‘p",
   "continent": "qit’a",
   "much": "ko‘p",
   "given": "berilgan",
   "who": "kim",
   "pay": "to‘lamoq",
   "supporters": "tarafdor",
   "respond": "javob bermoq; munosabat bildirmoq",
   "mean": "anglatmoq",
   "removing": "olib tashlamoq",
   "people": "odamlar",
   "many": "ko‘p",
   "projects": "loyiha",
   "combine": "birlashtirmoq",
   "sources": "manba",
   "income": "daromad",
   "wildlife": "yovvoyi tabiat",
   "tourism": "turizm",
   "compensate": "tovon to‘lamoq",
   "losses": "yo‘qotish",
   "point": "nuqta; point out — ta’kidlamoq",
   "out": "tashqariga",
   "rewilded": "yovvoyilashtirilgan",
   "landscapes": "manzara",
   "provide": "ta’minlamoq; bermoq",
   "services": "xizmat",
   "benefit": "foyda ko‘rmoq / foyda",
   "everyone": "hamma",
   "store": "do‘kon; saqlamoq",
   "carbon": "uglerod",
   "flood": "suv toshqini",
   "risk": "xavf ostiga qo‘ymoq / xavf, tavakkal",
   "downstream": "daryo quyi oqimida",
   "diverse": "xilma-xil",
   "forests": "o‘rmon",
   "resilient": "chidamli",
   "drought": "qurg‘oqchilik",
   "disease": "kasallik (tibbiy)",
   "places": "joy",
   "improve": "yaxshilamoq",
   "people's": "odamlar",
   "mental": "aqliy, ruhiy",
   "physical": "jismoniy, moddiy",
   "health": "sog‘liq",
   "perhaps": "ehtimol",
   "deepest": "chuqur",
   "asks": "so‘ramoq",
   "psychological": "psixologik",
   "requires": "talab qilmoq, zarur bo‘lmoq",
   "us": "bizni",
   "accept": "qabul qilmoq",
   "degree": "diplom, daraja",
   "uncertainty": "noaniqlik",
   "let": "ruxsat bermoq",
   "river": "daryo",
   "find": "topmoq",
   "course": "kurs (of course — albatta)",
   "field": "dala, maydon",
   "turn": "burilmoq (turn off — o‘chirmoq)",
   "scrubland": "butazor yer",
   "rather": "ancha; afzal ko‘rmoq",
   "controlling": "nazorat",
   "every": "har bir",
   "detail": "tafsilot",
   "an": "bitta, bir (artikl)",
   "age": "yosh",
   "biodiversity": "biologik xilma-xillik",
   "loss": "yo‘qotish",
   "climate": "iqlim",
   "ecologists": "ekolog",
   "believe": "ishonmoq",
   "this": "bu",
   "willingness": "ixtiyoriylik, xohish",
   "lead": "olib kelmoq (lead to — …ga olib kelmoq)",
   "may": "…ishi mumkin",
   "one": "bir",
   "our": "bizning",
   "most": "eng ko‘p; ko‘pchilik",
   "powerful": "kuchli",
   "tools": "asbob"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "At Knepp, intensive farming stopped in 2001.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "European bison were released in Kent in 2022.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Saiga numbers fell because of a disease.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "The IUCN moved the saiga to \"near threatened\" in 2023.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "The Oostvaardersplassen reserve now has wolves.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "What happened at the Oostvaardersplassen reserve after the winter of 2017–2018?",
    "options": [
     "Wolves attacked the cattle.",
     "Thousands of animals starved.",
     "Beavers flooded the reserve."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What is described as the deepest change rewilding asks for?",
    "options": [
     "spending more money",
     "accepting uncertainty instead of controlling every detail",
     "removing all farmers"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Beavers build dams that create ___ .",
    "answer": "wetlands"
   },
   {
    "type": "gap",
    "q": "Saiga horns are used in ___ .",
    "answer": "traditional medicine"
   },
   {
    "type": "gap",
    "q": "Many projects combine nature recovery with income from wildlife ___ .",
    "answer": "tourism"
   }
  ],
  "length": 582
 },
 {
  "n": 4,
  "week": 2,
  "topic": "Technology",
  "title": "Inside the filter bubble",
  "gapWords": 3,
  "text": [
   "When two people search for the same word online or open the same social media app, they do not necessarily see the same results. Search engines, news feeds and video platforms use algorithms that personalise content according to each user's past behaviour: what they have clicked, liked, watched, shared and how long they have looked at it. The aim is to show people what they are most likely to engage with. But critics fear that this personalisation has an unintended side effect.",
   "In 2011, the internet activist Eli Pariser popularised the term \"filter bubble\" to describe a situation in which algorithms gradually surround users with information that confirms their existing views while hiding what challenges them. A related idea is the \"echo chamber\", in which people mainly hear opinions that repeat and amplify their own, because they follow like-minded people and avoid those who disagree. According to this theory, filter bubbles and echo chambers contribute to political polarisation, make people more vulnerable to misinformation and reduce the common ground needed for democratic debate.",
   "The concern is intuitively convincing. Platforms make money from advertising, so they have a strong incentive to maximise the time users spend on them. Content that provokes strong emotions, especially anger and outrage, tends to attract more engagement, and so algorithms may promote it. Humans also have a well-documented tendency known as confirmation bias: we pay more attention to information that supports what we already believe and are more likely to dismiss evidence against it.",
   "Yet the research evidence is more complicated than the popular story suggests. Several large studies have found that most people's online news diet is more varied than expected, and that social media users are often exposed to a wider range of sources than people who do not use social media at all. In 2023, a series of studies carried out in collaboration with Meta during the United States elections experimented with changing users' Facebook and Instagram feeds — for instance, by showing posts in chronological order rather than ranked by an algorithm. The changes altered what people saw and how much time they spent on the platforms, but had little measurable effect on their political attitudes over the three months studied. Some researchers argue that the most polarised people are not trapped in bubbles by algorithms but actively seek out partisan content themselves.",
   "This does not mean that algorithms are harmless. Even if their effect on the average user is modest, they may have a significant impact on smaller groups, for example by recommending increasingly extreme content to people who are already drawn to it. And the effects of a few months may not reveal what happens over years. Researchers also complain that they have limited access to platforms' data, which makes independent study difficult. In response, the European Union's Digital Services Act requires the largest platforms to assess systemic risks, give vetted researchers access to data and offer users at least one option for a feed that is not based on profiling.",
   "What can individuals do? Media literacy experts recommend deliberately following a range of reliable sources, including some that challenge your opinions; checking where information comes from before sharing it; noticing when content is designed to make you angry; and occasionally clearing your history or using chronological feeds. Perhaps the most important step is simply awareness. The feed on our screen is not a neutral window onto the world but a selection, made for us by systems whose priorities are not necessarily our own."
  ],
  "words": [
   {
    "en": "necessarily",
    "uz": "albatta, majburan"
   },
   {
    "en": "algorithm",
    "uz": "algoritm"
   },
   {
    "en": "personalise",
    "uz": "shaxsiylashtirmoq"
   },
   {
    "en": "engage with",
    "uz": "…bilan faol munosabatda bo‘lmoq"
   },
   {
    "en": "unintended",
    "uz": "ko‘zda tutilmagan"
   },
   {
    "en": "activist",
    "uz": "faol, aktivist"
   },
   {
    "en": "popularise",
    "uz": "ommalashtirmoq"
   },
   {
    "en": "filter bubble",
    "uz": "filtr pufagi"
   },
   {
    "en": "echo chamber",
    "uz": "aks-sado xonasi"
   },
   {
    "en": "amplify",
    "uz": "kuchaytirmoq"
   },
   {
    "en": "like-minded",
    "uz": "fikrdosh"
   },
   {
    "en": "polarisation",
    "uz": "qutblanish"
   },
   {
    "en": "vulnerable",
    "uz": "zaif, himoyasiz"
   },
   {
    "en": "misinformation",
    "uz": "noto‘g‘ri ma’lumot"
   },
   {
    "en": "common ground",
    "uz": "umumiy nuqta"
   },
   {
    "en": "intuitively",
    "uz": "sezgi bilan"
   },
   {
    "en": "incentive",
    "uz": "rag‘bat"
   },
   {
    "en": "provoke",
    "uz": "qo‘zg‘atmoq"
   },
   {
    "en": "outrage",
    "uz": "g‘azab"
   },
   {
    "en": "engagement",
    "uz": "faollik (foydalanuvchilar)"
   },
   {
    "en": "confirmation bias",
    "uz": "tasdiqlash tarafkashligi"
   },
   {
    "en": "dismiss",
    "uz": "rad etmoq"
   },
   {
    "en": "exposed to",
    "uz": "…ga duch kelgan"
   },
   {
    "en": "collaboration",
    "uz": "hamkorlik"
   },
   {
    "en": "chronological",
    "uz": "xronologik"
   },
   {
    "en": "alter",
    "uz": "o‘zgartirmoq"
   },
   {
    "en": "attitude",
    "uz": "munosabat, qarash"
   },
   {
    "en": "partisan",
    "uz": "bir tomonlama, partiyaviy"
   },
   {
    "en": "modest",
    "uz": "kamtarona, uncha katta bo‘lmagan"
   },
   {
    "en": "extreme",
    "uz": "ekstremal, haddan oshgan"
   },
   {
    "en": "systemic",
    "uz": "tizimli"
   },
   {
    "en": "vetted",
    "uz": "tekshirilgan"
   },
   {
    "en": "profiling",
    "uz": "profillash"
   },
   {
    "en": "media literacy",
    "uz": "media savodxonlik"
   },
   {
    "en": "awareness",
    "uz": "xabardorlik"
   },
   {
    "en": "neutral",
    "uz": "betaraf"
   },
   {
    "en": "priority",
    "uz": "ustuvorlik"
   }
  ],
  "marks": [
   {
    "f": "confirmation bias",
    "uz": "tasdiqlash tarafkashligi",
    "en": "confirmation bias"
   },
   {
    "f": "filter bubbles",
    "uz": "filtr pufagi",
    "en": "filter bubble"
   },
   {
    "f": "misinformation",
    "uz": "noto‘g‘ri ma’lumot",
    "en": "misinformation"
   },
   {
    "f": "media literacy",
    "uz": "media savodxonlik",
    "en": "media literacy"
   },
   {
    "f": "filter bubble",
    "uz": "filtr pufagi",
    "en": "filter bubble"
   },
   {
    "f": "echo chambers",
    "uz": "aks-sado xonasi",
    "en": "echo chamber"
   },
   {
    "f": "common ground",
    "uz": "umumiy nuqta",
    "en": "common ground"
   },
   {
    "f": "collaboration",
    "uz": "hamkorlik",
    "en": "collaboration"
   },
   {
    "f": "chronological",
    "uz": "xronologik",
    "en": "chronological"
   },
   {
    "f": "echo chamber",
    "uz": "aks-sado xonasi",
    "en": "echo chamber"
   },
   {
    "f": "polarisation",
    "uz": "qutblanish",
    "en": "polarisation"
   },
   {
    "f": "necessarily",
    "uz": "albatta, majburan",
    "en": "necessarily"
   },
   {
    "f": "personalise",
    "uz": "shaxsiylashtirmoq",
    "en": "personalise"
   },
   {
    "f": "engage with",
    "uz": "…bilan faol munosabatda bo‘lmoq",
    "en": "engage with"
   },
   {
    "f": "popularised",
    "uz": "ommalashtirmoq",
    "en": "popularise"
   },
   {
    "f": "like-minded",
    "uz": "fikrdosh",
    "en": "like-minded"
   },
   {
    "f": "intuitively",
    "uz": "sezgi bilan",
    "en": "intuitively"
   },
   {
    "f": "algorithms",
    "uz": "algoritm",
    "en": "algorithm"
   },
   {
    "f": "unintended",
    "uz": "ko‘zda tutilmagan",
    "en": "unintended"
   },
   {
    "f": "vulnerable",
    "uz": "zaif, himoyasiz",
    "en": "vulnerable"
   },
   {
    "f": "engagement",
    "uz": "faollik (foydalanuvchilar)",
    "en": "engagement"
   },
   {
    "f": "exposed to",
    "uz": "…ga duch kelgan",
    "en": "exposed to"
   },
   {
    "f": "priorities",
    "uz": "ustuvorlik",
    "en": "priority"
   },
   {
    "f": "algorithm",
    "uz": "algoritm",
    "en": "algorithm"
   },
   {
    "f": "incentive",
    "uz": "rag‘bat",
    "en": "incentive"
   },
   {
    "f": "attitudes",
    "uz": "munosabat, qarash",
    "en": "attitude"
   },
   {
    "f": "profiling",
    "uz": "profillash",
    "en": "profiling"
   },
   {
    "f": "awareness",
    "uz": "xabardorlik",
    "en": "awareness"
   },
   {
    "f": "activist",
    "uz": "faol, aktivist",
    "en": "activist"
   },
   {
    "f": "provokes",
    "uz": "qo‘zg‘atmoq",
    "en": "provoke"
   },
   {
    "f": "partisan",
    "uz": "bir tomonlama, partiyaviy",
    "en": "partisan"
   },
   {
    "f": "systemic",
    "uz": "tizimli",
    "en": "systemic"
   },
   {
    "f": "amplify",
    "uz": "kuchaytirmoq",
    "en": "amplify"
   },
   {
    "f": "outrage",
    "uz": "g‘azab",
    "en": "outrage"
   },
   {
    "f": "dismiss",
    "uz": "rad etmoq",
    "en": "dismiss"
   },
   {
    "f": "altered",
    "uz": "o‘zgartirmoq",
    "en": "alter"
   },
   {
    "f": "extreme",
    "uz": "ekstremal, haddan oshgan",
    "en": "extreme"
   },
   {
    "f": "neutral",
    "uz": "betaraf",
    "en": "neutral"
   },
   {
    "f": "modest",
    "uz": "kamtarona, uncha katta bo‘lmagan",
    "en": "modest"
   },
   {
    "f": "vetted",
    "uz": "tekshirilgan",
    "en": "vetted"
   }
  ],
  "ideas": [
   {
    "label": "Theory",
    "text": "algorithms create filter bubbles and echo chambers that increase polarisation and misinformation (Eli Pariser, 2011)."
   },
   {
    "label": "Why plausible",
    "text": "advertising income, outrage gets engagement, confirmation bias."
   },
   {
    "label": "Evidence",
    "text": "online news diets are often varied; 2023 studies with Meta found feed changes had little effect on political attitudes."
   },
   {
    "label": "Responses",
    "text": "concerns for small groups and long-term effects; the EU Digital Services Act; media literacy — varied sources, checking, awareness."
   }
  ],
  "gloss": {
   "when": "qachon; …ganda",
   "two": "ikki",
   "people": "odamlar",
   "search": "qidirmoq / qidiruv",
   "for": "uchun",
   "the": "(aniq artikl)",
   "same": "bir xil",
   "word": "so‘z",
   "online": "onlayn, internetda",
   "or": "yoki",
   "open": "ochmoq; ochiq",
   "social": "ijtimoiy",
   "media": "ommaviy axborot vositalari",
   "app": "ilova, dastur",
   "they": "ular",
   "do": "qilmoq",
   "not": "emas",
   "necessarily": "albatta, majburan",
   "see": "ko‘rmoq",
   "results": "natijalar",
   "engines": "dvigatel",
   "news": "yangilik",
   "feeds": "lentalar (yangiliklar)",
   "and": "va",
   "video": "video",
   "platforms": "platforma, peron",
   "use": "ishlatmoq",
   "algorithms": "algoritm",
   "that": "u; bu; …ki",
   "personalise": "shaxsiylashtirmoq",
   "content": "mazmun; mamnun",
   "according": "(according to — …ga ko‘ra)",
   "to": "…ga",
   "each": "har bir",
   "user's": "foydalanuvchi",
   "past": "o‘tmish",
   "behaviour": "xulq-atvor",
   "what": "nima",
   "have": "ega bo‘lmoq",
   "clicked": "bosmoq (sichqonchani)",
   "liked": "kabi; yoqtirmoq",
   "watched": "tomosha qilmoq",
   "shared": "bo‘lishmoq",
   "how": "qanday; qancha",
   "long": "uzun; uzoq",
   "looked": "qaramoq",
   "at": "…da",
   "it": "u (narsa)",
   "aim": "maqsad",
   "is": "bo‘lmoq (…dir)",
   "show": "ko‘rsatmoq",
   "are": "bo‘lmoq (…dir)",
   "most": "eng ko‘p; ko‘pchilik",
   "likely": "ehtimol",
   "engage": "jalb qilmoq, shug‘ullanmoq",
   "with": "bilan",
   "but": "lekin",
   "critics": "tanqidchi",
   "fear": "qo‘rquv; qo‘rqmoq",
   "this": "bu",
   "personalisation": "shaxsiylashtirish",
   "has": "ega bo‘lmoq",
   "an": "bitta, bir (artikl)",
   "unintended": "ko‘zda tutilmagan",
   "side": "tomon, jamoa",
   "effect": "ta’sir, natija",
   "in": "…da, ichida",
   "internet": "internet",
   "activist": "faol, aktivist",
   "eli": "Eli (ism)",
   "pariser": "Pariser (familiya)",
   "popularised": "ommalashtirmoq",
   "term": "muddat",
   "filter": "filtr",
   "bubble": "pufak",
   "describe": "tasvirlamoq",
   "a": "bitta, bir (artikl)",
   "situation": "vaziyat, holat",
   "which": "qaysi",
   "gradually": "asta-sekin",
   "surround": "o‘rab olmoq",
   "users": "foydalanuvchi",
   "information": "ma’lumot",
   "confirms": "tasdiqlamoq",
   "their": "ularning",
   "existing": "mavjud bo‘lmoq",
   "views": "manzara",
   "while": "…ayotganda",
   "hiding": "yashirmoq; berkinmoq",
   "challenges": "da’vat qilmoq / qiyin vazifa",
   "them": "ularni",
   "related": "bog‘liq bo‘lmoq",
   "idea": "g‘oya, fikr",
   "echo": "aks-sado",
   "chamber": "xona, kamera",
   "mainly": "asosan",
   "hear": "eshitmoq",
   "opinions": "fikr",
   "repeat": "takrorlamoq",
   "amplify": "kuchaytirmoq",
   "own": "o‘z",
   "because": "chunki",
   "follow": "ergashmoq; kuzatmoq",
   "like": "kabi; yoqtirmoq",
   "minded": "fikr, xotira",
   "avoid": "qochmoq, oldini olmoq",
   "those": "ular, o‘shalar",
   "who": "kim",
   "disagree": "rozi bo‘lmaslik",
   "theory": "nazariya",
   "bubbles": "pufak",
   "chambers": "xona, kamera",
   "contribute": "hissa qo‘shmoq",
   "political": "siyosiy",
   "polarisation": "qutblanish",
   "make": "qilmoq, yasamoq",
   "more": "ko‘proq",
   "vulnerable": "zaif, himoyasiz",
   "misinformation": "noto‘g‘ri ma’lumot",
   "reduce": "kamaytirmoq",
   "common": "keng tarqalgan; odatiy",
   "ground": "yer",
   "needed": "kerak bo‘lmoq",
   "democratic": "demokratik",
   "debate": "bahs, munozara",
   "concern": "tashvish; tashvishga solmoq",
   "intuitively": "sezgi bilan",
   "convincing": "ishonarli",
   "money": "pul",
   "from": "…dan",
   "advertising": "reklama sohasi",
   "so": "shuning uchun; shunday",
   "strong": "kuchli",
   "incentive": "rag‘bat",
   "maximise": "maksimallashtirmoq",
   "time": "vaqt; marta",
   "spend": "sarflamoq",
   "on": "…da, ustida",
   "provokes": "qo‘zg‘atmoq",
   "emotions": "his-tuyg‘u",
   "especially": "ayniqsa",
   "anger": "g‘azab",
   "outrage": "g‘azab",
   "tends": "moyil bo‘lmoq",
   "attract": "jalb qilmoq",
   "engagement": "faollik (foydalanuvchilar)",
   "may": "…ishi mumkin",
   "promote": "targ‘ib qilmoq; lavozimini oshirmoq",
   "humans": "inson",
   "also": "ham, shuningdek",
   "well": "yaxshi",
   "documented": "hujjatlashtirilgan",
   "tendency": "moyillik",
   "known": "ma’lum, taniqli",
   "as": "…dek; sifatida",
   "confirmation": "tasdiqlash",
   "bias": "tarafkashlik",
   "we": "biz",
   "pay": "to‘lamoq",
   "attention": "e’tibor",
   "supports": "qo‘llab- quvvatlamoq / qo‘llab-quvvatlash",
   "already": "allaqachon",
   "believe": "ishonmoq",
   "dismiss": "rad etmoq",
   "evidence": "dalil",
   "against": "qarshi",
   "yet": "hali; ammo",
   "research": "tadqiqot",
   "complicated": "murakkab",
   "than": "…dan (ko‘ra)",
   "popular": "mashhur, sevimli",
   "story": "hikoya",
   "suggests": "taklif qilmoq",
   "several": "bir nechta",
   "large": "katta",
   "studies": "o‘qimoq; tadqiqot",
   "found": "topdi",
   "people's": "odamlar",
   "diet": "ovqatlanish tartibi; parhez",
   "varied": "xilma-xil",
   "expected": "kutilgan",
   "often": "tez-tez",
   "exposed": "oshkor qilmoq",
   "wider": "engli; keng",
   "range": "diapazon; qator",
   "of": "…ning",
   "sources": "manba",
   "all": "hamma, barcha",
   "series": "turkum",
   "carried": "olib yurmoq, tashimoq",
   "out": "tashqariga",
   "collaboration": "hamkorlik",
   "meta": "Meta (kompaniya)",
   "during": "davomida",
   "united": "birlashgan",
   "states": "shtat; davlat",
   "elections": "saylov",
   "experimented": "tajriba o‘tkazmoq / tajriba",
   "changing": "o‘zgarmoq; o‘zgarish",
   "facebook": "Facebook",
   "instagram": "Instagram",
   "instance": "misol; holat",
   "by": "tomonidan; yonida",
   "showing": "ko‘rsatmoq",
   "posts": "post; joylashtirmoq",
   "chronological": "xronologik",
   "order": "buyurtma qilmoq; tartib",
   "rather": "ancha; afzal ko‘rmoq",
   "ranked": "daraja",
   "algorithm": "algoritm",
   "changes": "o‘zgarmoq; o‘zgarish",
   "altered": "o‘zgartirmoq",
   "saw": "ko‘rdi",
   "much": "ko‘p",
   "spent": "sarfladi",
   "had": "ega edi",
   "little": "kichik; oz",
   "measurable": "o‘lchash mumkin bo‘lgan",
   "attitudes": "munosabat, qarash",
   "over": "ustida; …dan ortiq",
   "three": "uch",
   "months": "oy",
   "studied": "o‘qimoq; tadqiqot",
   "some": "ba’zi; biroz",
   "researchers": "tadqiqotchi",
   "argue": "bahslashmoq",
   "polarised": "qutblashgan",
   "trapped": "tuzoq",
   "actively": "faol",
   "seek": "izlamoq",
   "partisan": "bir tomonlama, partiyaviy",
   "themselves": "o‘zlarini",
   "does": "qilmoq",
   "mean": "anglatmoq",
   "harmless": "zararsiz",
   "even": "hatto",
   "if": "agar",
   "average": "o‘rtacha",
   "user": "foydalanuvchi",
   "modest": "kamtarona, uncha katta bo‘lmagan",
   "significant": "muhim, sezilarli",
   "impact": "ta’sir",
   "smaller": "kichik",
   "groups": "guruh",
   "example": "misol",
   "recommending": "tavsiya qilmoq",
   "increasingly": "tobora ko‘proq",
   "extreme": "ekstremal, haddan oshgan",
   "drawn": "jalb qilingan",
   "effects": "ta’sir, natija",
   "few": "oz",
   "reveal": "oshkor qilmoq",
   "happens": "sodir bo‘lmoq",
   "years": "yil",
   "complain": "shikoyat qilmoq",
   "limited": "cheklamoq / chegara",
   "access": "kirish imkoniyati",
   "data": "ma’lumotlar",
   "makes": "qilmoq, yasamoq",
   "independent": "mustaqil",
   "study": "o‘qimoq; tadqiqot",
   "difficult": "qiyin",
   "response": "javob; munosabat",
   "european": "yevropa",
   "union's": "kasaba uyushmasi",
   "digital": "raqamli",
   "services": "xizmat",
   "act": "harakat qilmoq",
   "requires": "talab qilmoq, zarur bo‘lmoq",
   "largest": "katta",
   "assess": "baholamoq",
   "systemic": "tizimli",
   "risks": "xavf ostiga qo‘ymoq / xavf, tavakkal",
   "give": "bermoq",
   "vetted": "tekshirilgan",
   "offer": "taklif qilmoq",
   "least": "eng kami",
   "one": "bir",
   "option": "variant; tanlov",
   "feed": "oziqlantirmoq",
   "based": "asos; asoslamoq",
   "profiling": "profillash",
   "can": "…a olmoq",
   "individuals": "alohida shaxs",
   "literacy": "savodxonlik",
   "experts": "mutaxassis",
   "recommend": "tavsiya qilmoq",
   "deliberately": "ataylab, qasddan",
   "following": "...dan keyin (rasmiy)",
   "reliable": "ishonchli",
   "including": "o‘z ichiga olmoq",
   "challenge": "da’vat qilmoq / qiyin vazifa",
   "your": "sening, sizning",
   "checking": "tekshirmoq",
   "where": "qayerda",
   "comes": "kelmoq",
   "before": "oldin",
   "sharing": "bo‘lishmoq",
   "noticing": "payqamoq / e’lon",
   "designed": "loyihalashtirmoq / dizayn",
   "you": "sen, siz",
   "angry": "g‘azablangan; jahli chiqqan",
   "occasionally": "ba’zan",
   "clearing": "tozalash (kesib)",
   "history": "tarix",
   "using": "ishlatmoq",
   "perhaps": "ehtimol",
   "important": "muhim",
   "step": "qadam",
   "simply": "oddiygina",
   "awareness": "xabardorlik",
   "our": "bizning",
   "screen": "ekran",
   "neutral": "betaraf",
   "window": "deraza",
   "onto": "…ga (ustiga)",
   "world": "dunyo",
   "selection": "tanlanish",
   "made": "qildi, yasadi",
   "us": "bizni",
   "systems": "tizim",
   "whose": "kimning",
   "priorities": "ustuvorlik"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Eli Pariser popularised the term \"filter bubble\" in 2011.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Content that provokes anger tends to attract more engagement.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "The 2023 studies found that chronological feeds strongly changed users' political attitudes.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Most researchers have full access to platforms' data.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "The Digital Services Act has reduced polarisation in Europe.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "What is confirmation bias?",
    "options": [
     "trusting only official sources",
     "paying more attention to information that supports what we already believe",
     "sharing information without reading it"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What do some researchers say about the most polarised people?",
    "options": [
     "Algorithms trap them in bubbles.",
     "They actively seek out partisan content themselves.",
     "They do not use social media."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Platforms have a strong ___ to maximise the time users spend on them.",
    "answer": "incentive"
   },
   {
    "type": "gap",
    "q": "The Digital Services Act gives ___ researchers access to data.",
    "answer": "vetted"
   },
   {
    "type": "gap",
    "q": "The feed is not a ___ window onto the world.",
    "answer": "neutral"
   }
  ],
  "length": 583
 },
 {
  "n": 5,
  "week": 2,
  "topic": "Work",
  "title": "The gig economy",
  "gapWords": 3,
  "text": [
   "A delivery rider waits outside a restaurant, phone in hand, for the next order to appear. A freelance designer in another country finishes a logo for a client she has never met. A driver accepts a ride request and follows the app's directions across the city. All three are part of the gig economy: a labour market in which people work on short-term tasks, or \"gigs\", usually found through digital platforms, rather than in permanent jobs with a single employer.",
   "The gig economy has grown rapidly since the 2010s, driven by smartphones and companies such as Uber, Deliveroo and Upwork. In Uzbekistan, too, ride-hailing and food delivery apps have become a familiar part of city life, providing work for thousands of drivers and couriers. Estimates of the size of the gig workforce vary widely, partly because many people do platform work only occasionally, to supplement income from another job.",
   "For many workers, the main attraction is flexibility. They can decide when, where and how much to work, fitting work around studies, childcare or other commitments. Entry barriers are low: a person with a bicycle or a car and a smartphone can often start earning within days. For students, migrants and people who struggle to find conventional employment, gig work can be an important source of income. For consumers, platforms offer convenience and low prices, and for businesses, they provide access to a large pool of workers who can be hired only when needed.",
   "Critics, however, argue that this flexibility comes at a high price, and that the risks are shifted from companies to workers. Most platforms classify their workers as independent contractors or self-employed rather than employees. As a result, workers typically have no guaranteed minimum wage, no sick pay, no paid holidays and no pension contributions from the company. They often pay for their own vehicles, fuel, insurance and phone data. Earnings can be unpredictable, depending on demand, weather and the platform's pricing decisions, which may change without warning. Many workers also complain about \"algorithmic management\": being directed, rated and sometimes deactivated by an app, with little opportunity to speak to a human or appeal against decisions.",
   "These concerns have led to legal battles in many countries. In 2021, the UK Supreme Court ruled that Uber drivers should be classified as \"workers\", entitling them to the minimum wage and holiday pay, because the company controlled key aspects of their work, such as prices and the way drivers were rated. In 2024, the European Union adopted a directive on platform work, which creates a presumption that platform workers are employees when the platform controls their work, unless the company can prove otherwise, and requires greater transparency about how algorithms make decisions affecting workers.",
   "Platforms respond that most of their workers value their independence and would not want traditional employment contracts with fixed hours. They warn that stricter rules could raise prices, reduce the number of available gigs and make the services unviable. Some have experimented with alternatives, such as providing insurance or minimum earnings guarantees while keeping self-employed status.",
   "The challenge for policymakers is to combine the genuine benefits of flexibility with a basic level of security. Proposals include portable benefits, which follow a worker from one platform to another; collective representation through unions or worker associations; and clearer rules on algorithmic decisions. As more work becomes organised through apps, the question of what we owe to people who work \"on demand\" will only become more important."
  ],
  "words": [
   {
    "en": "gig economy",
    "uz": "gig iqtisodiyoti (vaqtinchalik ishlar)"
   },
   {
    "en": "delivery rider",
    "uz": "yetkazib beruvchi kuryer"
   },
   {
    "en": "freelance",
    "uz": "frilans"
   },
   {
    "en": "client",
    "uz": "mijoz"
   },
   {
    "en": "rapidly",
    "uz": "tez sur’atda"
   },
   {
    "en": "ride-hailing",
    "uz": "taksi chaqirish xizmati"
   },
   {
    "en": "courier",
    "uz": "kuryer"
   },
   {
    "en": "workforce",
    "uz": "ishchi kuchi"
   },
   {
    "en": "supplement",
    "uz": "to‘ldirmoq"
   },
   {
    "en": "commitment",
    "uz": "majburiyat"
   },
   {
    "en": "entry barrier",
    "uz": "kirish to‘sig‘i"
   },
   {
    "en": "conventional",
    "uz": "an’anaviy, odatiy"
   },
   {
    "en": "convenience",
    "uz": "qulaylik"
   },
   {
    "en": "pool",
    "uz": "zaxira, guruh"
   },
   {
    "en": "classify",
    "uz": "tasniflamoq"
   },
   {
    "en": "contractor",
    "uz": "pudratchi"
   },
   {
    "en": "self-employed",
    "uz": "o‘zini o‘zi band qilgan"
   },
   {
    "en": "pension",
    "uz": "pensiya"
   },
   {
    "en": "contribution",
    "uz": "badal, hissa"
   },
   {
    "en": "unpredictable",
    "uz": "oldindan aytib bo‘lmaydigan"
   },
   {
    "en": "deactivate",
    "uz": "o‘chirib qo‘ymoq"
   },
   {
    "en": "appeal",
    "uz": "shikoyat qilmoq"
   },
   {
    "en": "Supreme Court",
    "uz": "Oliy sud"
   },
   {
    "en": "entitle",
    "uz": "huquq bermoq"
   },
   {
    "en": "aspect",
    "uz": "jihat"
   },
   {
    "en": "directive",
    "uz": "direktiva, ko‘rsatma"
   },
   {
    "en": "presumption",
    "uz": "taxmin, prezumpsiya"
   },
   {
    "en": "unviable",
    "uz": "yashovchan emas"
   },
   {
    "en": "policymaker",
    "uz": "siyosatni belgilovchi"
   },
   {
    "en": "portable",
    "uz": "ko‘chma, olib yuriladigan"
   },
   {
    "en": "collective",
    "uz": "jamoaviy"
   },
   {
    "en": "representation",
    "uz": "vakillik"
   },
   {
    "en": "on demand",
    "uz": "talabga ko‘ra"
   }
  ],
  "marks": [
   {
    "f": "delivery rider",
    "uz": "yetkazib beruvchi kuryer",
    "en": "delivery rider"
   },
   {
    "f": "entry barriers",
    "uz": "kirish to‘sig‘i",
    "en": "entry barrier"
   },
   {
    "f": "representation",
    "uz": "vakillik",
    "en": "representation"
   },
   {
    "f": "self-employed",
    "uz": "o‘zini o‘zi band qilgan",
    "en": "self-employed"
   },
   {
    "f": "contributions",
    "uz": "badal, hissa",
    "en": "contribution"
   },
   {
    "f": "unpredictable",
    "uz": "oldindan aytib bo‘lmaydigan",
    "en": "unpredictable"
   },
   {
    "f": "supreme court",
    "uz": "Oliy sud",
    "en": "Supreme Court"
   },
   {
    "f": "ride-hailing",
    "uz": "taksi chaqirish xizmati",
    "en": "ride-hailing"
   },
   {
    "f": "conventional",
    "uz": "an’anaviy, odatiy",
    "en": "conventional"
   },
   {
    "f": "policymakers",
    "uz": "siyosatni belgilovchi",
    "en": "policymaker"
   },
   {
    "f": "gig economy",
    "uz": "gig iqtisodiyoti (vaqtinchalik ishlar)",
    "en": "gig economy"
   },
   {
    "f": "commitments",
    "uz": "majburiyat",
    "en": "commitment"
   },
   {
    "f": "convenience",
    "uz": "qulaylik",
    "en": "convenience"
   },
   {
    "f": "contractors",
    "uz": "pudratchi",
    "en": "contractor"
   },
   {
    "f": "deactivated",
    "uz": "o‘chirib qo‘ymoq",
    "en": "deactivate"
   },
   {
    "f": "presumption",
    "uz": "taxmin, prezumpsiya",
    "en": "presumption"
   },
   {
    "f": "supplement",
    "uz": "to‘ldirmoq",
    "en": "supplement"
   },
   {
    "f": "classified",
    "uz": "tasniflamoq",
    "en": "classify"
   },
   {
    "f": "collective",
    "uz": "jamoaviy",
    "en": "collective"
   },
   {
    "f": "freelance",
    "uz": "frilans",
    "en": "freelance"
   },
   {
    "f": "workforce",
    "uz": "ishchi kuchi",
    "en": "workforce"
   },
   {
    "f": "entitling",
    "uz": "huquq bermoq",
    "en": "entitle"
   },
   {
    "f": "directive",
    "uz": "direktiva, ko‘rsatma",
    "en": "directive"
   },
   {
    "f": "on demand",
    "uz": "talabga ko‘ra",
    "en": "on demand"
   },
   {
    "f": "couriers",
    "uz": "kuryer",
    "en": "courier"
   },
   {
    "f": "classify",
    "uz": "tasniflamoq",
    "en": "classify"
   },
   {
    "f": "unviable",
    "uz": "yashovchan emas",
    "en": "unviable"
   },
   {
    "f": "portable",
    "uz": "ko‘chma, olib yuriladigan",
    "en": "portable"
   },
   {
    "f": "rapidly",
    "uz": "tez sur’atda",
    "en": "rapidly"
   },
   {
    "f": "pension",
    "uz": "pensiya",
    "en": "pension"
   },
   {
    "f": "aspects",
    "uz": "jihat",
    "en": "aspect"
   },
   {
    "f": "client",
    "uz": "mijoz",
    "en": "client"
   },
   {
    "f": "appeal",
    "uz": "shikoyat qilmoq",
    "en": "appeal"
   },
   {
    "f": "pool",
    "uz": "zaxira, guruh",
    "en": "pool"
   }
  ],
  "ideas": [
   {
    "label": "What",
    "text": "short-term tasks found through apps — delivery, ride-hailing, freelance work."
   },
   {
    "label": "Benefits",
    "text": "flexibility, low entry barriers, income for students and migrants, convenience for consumers."
   },
   {
    "label": "Problems",
    "text": "no minimum wage, sick pay or pension; unpredictable earnings; algorithmic management."
   },
   {
    "label": "Responses",
    "text": "UK Supreme Court on Uber (2021), EU platform work directive (2024); portable benefits, unions, transparent algorithms."
   }
  ],
  "gloss": {
   "a": "bitta, bir (artikl)",
   "delivery": "yetkazib berish",
   "rider": "haydovchi (velosiped/moped)",
   "waits": "kutmoq",
   "outside": "tashqarida",
   "restaurant": "restoran",
   "phone": "telefon",
   "in": "…da, ichida",
   "hand": "qo‘l",
   "for": "uchun",
   "the": "(aniq artikl)",
   "next": "keyingi",
   "order": "buyurtma qilmoq; tartib",
   "to": "…ga",
   "appear": "ko‘rinmoq",
   "freelance": "frilans",
   "designer": "dizayner",
   "another": "boshqa bir",
   "country": "mamlakat",
   "finishes": "tugatmoq",
   "logo": "logotip",
   "client": "mijoz",
   "she": "u (ayol)",
   "has": "ega bo‘lmoq",
   "never": "hech qachon",
   "met": "uchrashdi",
   "driver": "haydovchi",
   "accepts": "qabul qilmoq",
   "ride": "minmoq",
   "request": "so‘ramoq / iltimos",
   "and": "va",
   "follows": "ergashmoq; kuzatmoq",
   "app's": "ilova, dastur",
   "directions": "yo‘nalish",
   "across": "bo‘ylab",
   "city": "shahar",
   "all": "hamma, barcha",
   "three": "uch",
   "are": "bo‘lmoq (…dir)",
   "part": "qism",
   "of": "…ning",
   "gig": "vaqtinchalik ish",
   "economy": "iqtisodiyot",
   "labour": "mehnat, ishchilar",
   "market": "bozor",
   "which": "qaysi",
   "people": "odamlar",
   "work": "ishlamoq; ish",
   "on": "…da, ustida",
   "short": "qisqa",
   "term": "muddat",
   "tasks": "vazifa",
   "or": "yoki",
   "gigs": "vaqtinchalik ish",
   "usually": "odatda",
   "found": "topdi",
   "through": "orqali",
   "digital": "raqamli",
   "platforms": "platforma, peron",
   "rather": "ancha; afzal ko‘rmoq",
   "than": "…dan (ko‘ra)",
   "permanent": "doimiy",
   "jobs": "ish",
   "with": "bilan",
   "single": "bitta, yagona",
   "employer": "ish beruvchi",
   "grown": "o‘sgan",
   "rapidly": "tez sur’atda",
   "since": "…dan beri",
   "s": "(1990s — 1990-yillar)",
   "driven": "haydalgan",
   "by": "tomonidan; yonida",
   "smartphones": "smartfon",
   "companies": "kompaniya",
   "such": "shunday",
   "as": "…dek; sifatida",
   "uber": "Uber (kompaniya)",
   "deliveroo": "Deliveroo (kompaniya)",
   "upwork": "Upwork (platforma)",
   "uzbekistan": "O‘zbekiston",
   "too": "ham; juda (ortiqcha)",
   "hailing": "chaqirish",
   "food": "ovqat",
   "apps": "ilova, dastur",
   "have": "ega bo‘lmoq",
   "become": "bo‘lib qolmoq",
   "familiar": "tanish",
   "life": "hayot",
   "providing": "ta’minlamoq; bermoq",
   "thousands": "ming",
   "drivers": "haydovchi",
   "couriers": "kuryer",
   "estimates": "taxmin qilmoq, baholamoq",
   "size": "o‘lcham",
   "workforce": "ishchi kuchi",
   "vary": "farq qilmoq, o‘zgarmoq",
   "widely": "engli; keng",
   "partly": "qisman",
   "because": "chunki",
   "many": "ko‘p",
   "do": "qilmoq",
   "platform": "platforma, peron",
   "only": "faqat",
   "occasionally": "ba’zan",
   "supplement": "to‘ldirmoq",
   "income": "daromad",
   "from": "…dan",
   "job": "ish",
   "workers": "ishchi",
   "main": "asosiy",
   "attraction": "jozibali tomon",
   "is": "bo‘lmoq (…dir)",
   "flexibility": "moslashuvchanlik",
   "they": "ular",
   "can": "…a olmoq",
   "decide": "qaror qilmoq",
   "when": "qachon; …ganda",
   "where": "qayerda",
   "how": "qanday; qancha",
   "much": "ko‘p",
   "fitting": "mos kelmoq",
   "around": "atrofida",
   "studies": "o‘qimoq; tadqiqot",
   "childcare": "bola parvarishi",
   "other": "boshqa",
   "commitments": "majburiyat",
   "entry": "kirish",
   "barriers": "to‘siq",
   "low": "past",
   "person": "odam, shaxs",
   "bicycle": "velosiped",
   "car": "mashina",
   "smartphone": "smartfon",
   "often": "tez-tez",
   "start": "boshlamoq",
   "earning": "pul topmoq",
   "within": "ichida; davomida",
   "days": "kun",
   "students": "o‘quvchi, talaba",
   "migrants": "migrantlar",
   "who": "kim",
   "struggle": "kurashmoq",
   "find": "topmoq",
   "conventional": "an’anaviy, odatiy",
   "employment": "ish, band bo‘lish",
   "be": "bo‘lmoq (…dir)",
   "an": "bitta, bir (artikl)",
   "important": "muhim",
   "source": "manba",
   "consumers": "iste’molchi",
   "offer": "taklif qilmoq",
   "convenience": "qulaylik",
   "prices": "narx",
   "businesses": "biznes, tijorat",
   "provide": "ta’minlamoq; bermoq",
   "access": "kirish imkoniyati",
   "large": "katta",
   "pool": "zaxira, guruh",
   "hired": "ishga olmoq",
   "needed": "kerak bo‘lmoq",
   "critics": "tanqidchi",
   "however": "biroq",
   "argue": "bahslashmoq",
   "that": "u; bu; …ki",
   "this": "bu",
   "comes": "kelmoq",
   "at": "…da",
   "high": "baland",
   "price": "narx",
   "risks": "xavf ostiga qo‘ymoq / xavf, tavakkal",
   "shifted": "o‘zgarish, smena",
   "most": "eng ko‘p; ko‘pchilik",
   "classify": "tasniflamoq",
   "their": "ularning",
   "independent": "mustaqil",
   "contractors": "pudratchi",
   "self": "o‘zi (self-service — o‘z-o‘ziga xizmat)",
   "employed": "ishga olmoq",
   "employees": "xodim",
   "result": "natijalanmoq / natija",
   "typically": "odatiy, tipik",
   "no": "yo‘q; hech",
   "guaranteed": "kafolat bermoq",
   "minimum": "minimal, eng kam",
   "wage": "ish haqi",
   "sick": "kasal",
   "pay": "to‘lamoq",
   "paid": "to‘ladi",
   "holidays": "ta’til, bayram",
   "pension": "pensiya",
   "contributions": "badal, hissa",
   "company": "kompaniya",
   "own": "o‘z",
   "vehicles": "transport vositasi",
   "fuel": "yoqilg‘i",
   "insurance": "sug‘urta",
   "data": "ma’lumotlar",
   "earnings": "daromad",
   "unpredictable": "oldindan aytib bo‘lmaydigan",
   "depending": "bog‘liq bo‘lmoq",
   "demand": "talab qilmoq",
   "weather": "ob-havo",
   "platform's": "platforma, peron",
   "pricing": "narx",
   "decisions": "qaror",
   "may": "…ishi mumkin",
   "change": "o‘zgarmoq; o‘zgarish",
   "without": "…siz",
   "warning": "ogohlantirmoq",
   "also": "ham, shuningdek",
   "complain": "shikoyat qilmoq",
   "about": "haqida; taxminan",
   "algorithmic": "algoritmik",
   "management": "boshqaruv",
   "being": "bo‘layotgan",
   "directed": "yo‘naltirilgan",
   "rated": "baholangan",
   "sometimes": "ba’zan",
   "deactivated": "o‘chirib qo‘ymoq",
   "app": "ilova, dastur",
   "little": "kichik; oz",
   "opportunity": "imkoniyat",
   "speak": "gapirmoq",
   "human": "inson",
   "appeal": "shikoyat qilmoq",
   "against": "qarshi",
   "these": "bular",
   "concerns": "tashvish; tashvishga solmoq",
   "led": "olib keldi; boshqargan",
   "legal": "qonuniy",
   "battles": "jang, urush",
   "countries": "mamlakat",
   "uk": "Buyuk Britaniya",
   "supreme": "oliy",
   "court": "sud",
   "ruled": "qaror chiqardi",
   "should": "…ishi kerak",
   "classified": "tasniflamoq",
   "entitling": "huquq bermoq",
   "them": "ularni",
   "holiday": "ta’til, bayram",
   "controlled": "nazorat",
   "key": "kalit; asosiy",
   "aspects": "jihat",
   "way": "yo‘l; usul",
   "were": "edi",
   "european": "yevropa",
   "union": "kasaba uyushmasi",
   "adopted": "asrab olmoq, qabul qilmoq",
   "directive": "direktiva, ko‘rsatma",
   "creates": "yaratmoq",
   "presumption": "taxmin, prezumpsiya",
   "controls": "nazorat",
   "unless": "agar ... bo‘lmasa",
   "prove": "isbotlamoq",
   "otherwise": "aks holda",
   "requires": "talab qilmoq, zarur bo‘lmoq",
   "greater": "katta, ajoyib",
   "transparency": "shaffoflik",
   "algorithms": "algoritm",
   "make": "qilmoq, yasamoq",
   "affecting": "ta’sir qiladigan",
   "respond": "javob bermoq; munosabat bildirmoq",
   "value": "qiymat",
   "independence": "mustaqillik",
   "would": "…ardi",
   "not": "emas",
   "want": "xohlamoq",
   "traditional": "an’anaviy",
   "contracts": "shartnoma",
   "fixed": "ta’mirlamoq",
   "hours": "soat",
   "warn": "ogohlantirmoq",
   "stricter": "qat’iy",
   "rules": "qoida",
   "could": "…a olardi",
   "raise": "ko‘tarmoq, oshirmoq",
   "reduce": "kamaytirmoq",
   "number": "raqam; son",
   "available": "mavjud; foydalanish mumkin",
   "services": "xizmat",
   "unviable": "yashovchan emas",
   "some": "ba’zi; biroz",
   "experimented": "tajriba o‘tkazmoq / tajriba",
   "alternatives": "muqobil",
   "guarantees": "kafolat bermoq",
   "while": "…ayotganda",
   "keeping": "saqlamoq",
   "status": "maqom; holat",
   "challenge": "da’vat qilmoq / qiyin vazifa",
   "policymakers": "siyosatni belgilovchi",
   "combine": "birlashtirmoq",
   "genuine": "haqiqiy; asl",
   "benefits": "foyda ko‘rmoq / foyda",
   "basic": "asosiy",
   "level": "daraja",
   "security": "xavfsizlik",
   "proposals": "taklif",
   "include": "o‘z ichiga olmoq",
   "portable": "ko‘chma, olib yuriladigan",
   "follow": "ergashmoq; kuzatmoq",
   "worker": "ishchi",
   "one": "bir",
   "collective": "jamoaviy",
   "representation": "vakillik",
   "unions": "kasaba uyushmasi",
   "associations": "bog‘liqlik",
   "clearer": "aniq, tushunarli",
   "more": "ko‘proq",
   "becomes": "bo‘lib qolmoq",
   "organised": "tashkil qilmoq",
   "question": "savol",
   "what": "nima",
   "we": "biz",
   "owe": "qarzdor bo‘lmoq",
   "will": "…adi (kelasi zamon)"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Estimates of the size of the gig workforce vary widely.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Most platforms classify their workers as employees.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Gig workers often pay for their own fuel and insurance.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "The UK Supreme Court ruled in 2021 that Uber drivers should be classified as workers.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Most gig workers in Uzbekistan work more than forty hours a week.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "What is \"algorithmic management\"?",
    "options": [
     "managers using computers",
     "being directed, rated and deactivated by an app",
     "workers creating their own apps"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What does the 2024 EU directive create?",
    "options": [
     "a ban on gig work",
     "a presumption that platform workers are employees when the platform controls their work",
     "a minimum price for deliveries"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "For many workers, the main attraction of gig work is ___ .",
    "answer": "flexibility"
   },
   {
    "type": "gap",
    "q": "Critics argue that risks are shifted from companies to ___ .",
    "answer": "workers"
   },
   {
    "type": "gap",
    "q": "Portable ___ follow a worker from one platform to another.",
    "answer": "benefits"
   }
  ],
  "length": 579
 },
 {
  "n": 6,
  "week": 2,
  "topic": "Crime",
  "title": "Can we trust what witnesses remember?",
  "gapWords": 3,
  "text": [
   "For centuries, courts have treated eyewitness testimony as one of the most powerful forms of evidence. When a witness points at the accused and says, \"That is the man I saw,\" juries are often deeply persuaded. Yet decades of psychological research have shown that human memory is far less reliable than most people assume, and that confident witnesses can be completely wrong.",
   "The problem begins with how memory works. We tend to imagine it as a video camera that records events and plays them back accurately. In reality, memory is reconstructive: each time we remember an event, we rebuild it from fragments, filling gaps with expectations, general knowledge and information acquired later. This process usually serves us well in daily life, but it makes memories vulnerable to distortion.",
   "One of the most famous demonstrations came from the American psychologist Elizabeth Loftus. In a 1974 study with John Palmer, participants watched films of car accidents and were then asked how fast the cars were going when they \"smashed into\", \"collided with\", \"bumped into\", \"hit\" or \"contacted\" each other. Those who heard the word \"smashed\" gave higher estimates of speed. A week later, they were also more likely to report having seen broken glass, even though there was none in the film. A single word in a question had changed what they remembered. Later studies showed that it is even possible to implant memories of entire events that never happened, such as being lost in a shopping centre as a child.",
   "Real crimes create additional difficulties. Witnesses are often frightened, and stress can impair the ability to encode details. When a weapon is present, attention tends to focus on it rather than on the criminal's face, a phenomenon known as \"weapon focus\". People are also generally worse at recognising faces of people from ethnic groups other than their own. And memory can be contaminated after the event, for example through conversations with other witnesses, media reports or suggestive questions from investigators.",
   "The consequences can be tragic. In the United States, the Innocence Project, an organisation that uses DNA testing to challenge convictions, has found that mistaken eyewitness identification played a role in roughly seven out of ten cases in which people were later proved innocent by DNA evidence. Some of these people spent decades in prison for crimes they did not commit.",
   "Research has also led to practical reforms. Psychologists recommend that identity parades, or line-ups, should be conducted \"double-blind\", meaning that the officer running the procedure does not know which person is the suspect and therefore cannot unintentionally influence the witness. Witnesses should be told that the culprit may not be present, and their level of confidence should be recorded immediately, before any feedback, because confidence tends to grow over time and an initial hesitant identification can become a certain one by the time of the trial. Police interviewers are increasingly trained in the \"cognitive interview\", a technique that encourages witnesses to recall the context and report every detail freely, using open rather than leading questions.",
   "None of this means that eyewitnesses are useless; many identifications are accurate, and witness accounts often provide vital leads. But the research shows that memory should be treated like physical evidence: something that can be contaminated, and that must be collected and preserved with great care. As Loftus has argued, the fact that someone remembers something vividly and confidently does not prove that it happened."
  ],
  "words": [
   {
    "en": "eyewitness",
    "uz": "guvoh (o‘z ko‘zi bilan ko‘rgan)"
   },
   {
    "en": "testimony",
    "uz": "guvohlik"
   },
   {
    "en": "jury",
    "uz": "hakamlar hay’ati"
   },
   {
    "en": "persuade",
    "uz": "ishontirmoq"
   },
   {
    "en": "reconstructive",
    "uz": "qayta tiklovchi"
   },
   {
    "en": "distortion",
    "uz": "buzilish"
   },
   {
    "en": "demonstration",
    "uz": "isbot, namoyish"
   },
   {
    "en": "smash into",
    "uz": "urilib ketmoq"
   },
   {
    "en": "collide",
    "uz": "to‘qnashmoq"
   },
   {
    "en": "estimate",
    "uz": "taxmin"
   },
   {
    "en": "implant",
    "uz": "singdirmoq"
   },
   {
    "en": "impair",
    "uz": "susaytirmoq"
   },
   {
    "en": "encode",
    "uz": "(xotiraga) yozib olmoq"
   },
   {
    "en": "weapon focus",
    "uz": "qurolga e’tibor qaratish"
   },
   {
    "en": "ethnic",
    "uz": "etnik"
   },
   {
    "en": "contaminate",
    "uz": "ifloslantirmoq, buzmoq"
   },
   {
    "en": "suggestive",
    "uz": "yo‘naltiruvchi"
   },
   {
    "en": "investigator",
    "uz": "tergovchi"
   },
   {
    "en": "tragic",
    "uz": "fojiali"
   },
   {
    "en": "conviction",
    "uz": "ayblov hukmi"
   },
   {
    "en": "identification",
    "uz": "tanib olish"
   },
   {
    "en": "identity parade",
    "uz": "tanib olish uchun qator"
   },
   {
    "en": "line-up",
    "uz": "tanib olish qatori"
   },
   {
    "en": "suspect",
    "uz": "gumondor"
   },
   {
    "en": "unintentionally",
    "uz": "bilmagan holda"
   },
   {
    "en": "culprit",
    "uz": "aybdor"
   },
   {
    "en": "hesitant",
    "uz": "ikkilanuvchi"
   },
   {
    "en": "recall",
    "uz": "eslamoq"
   },
   {
    "en": "leading question",
    "uz": "yo‘naltiruvchi savol"
   },
   {
    "en": "vital",
    "uz": "hayotiy muhim"
   },
   {
    "en": "lead",
    "uz": "iz, ko‘rsatma"
   },
   {
    "en": "preserve",
    "uz": "saqlab qolmoq"
   },
   {
    "en": "vividly",
    "uz": "yorqin"
   }
  ],
  "marks": [
   {
    "f": "leading questions",
    "uz": "yo‘naltiruvchi savol",
    "en": "leading question"
   },
   {
    "f": "identity parades",
    "uz": "tanib olish uchun qator",
    "en": "identity parade"
   },
   {
    "f": "identifications",
    "uz": "tanib olish",
    "en": "identification"
   },
   {
    "f": "unintentionally",
    "uz": "bilmagan holda",
    "en": "unintentionally"
   },
   {
    "f": "reconstructive",
    "uz": "qayta tiklovchi",
    "en": "reconstructive"
   },
   {
    "f": "demonstrations",
    "uz": "isbot, namoyish",
    "en": "demonstration"
   },
   {
    "f": "identification",
    "uz": "tanib olish",
    "en": "identification"
   },
   {
    "f": "investigators",
    "uz": "tergovchi",
    "en": "investigator"
   },
   {
    "f": "eyewitnesses",
    "uz": "guvoh (o‘z ko‘zi bilan ko‘rgan)",
    "en": "eyewitness"
   },
   {
    "f": "smashed into",
    "uz": "urilib ketmoq",
    "en": "smash into"
   },
   {
    "f": "weapon focus",
    "uz": "qurolga e’tibor qaratish",
    "en": "weapon focus"
   },
   {
    "f": "contaminated",
    "uz": "ifloslantirmoq, buzmoq",
    "en": "contaminate"
   },
   {
    "f": "convictions",
    "uz": "ayblov hukmi",
    "en": "conviction"
   },
   {
    "f": "eyewitness",
    "uz": "guvoh (o‘z ko‘zi bilan ko‘rgan)",
    "en": "eyewitness"
   },
   {
    "f": "distortion",
    "uz": "buzilish",
    "en": "distortion"
   },
   {
    "f": "suggestive",
    "uz": "yo‘naltiruvchi",
    "en": "suggestive"
   },
   {
    "f": "testimony",
    "uz": "guvohlik",
    "en": "testimony"
   },
   {
    "f": "persuaded",
    "uz": "ishontirmoq",
    "en": "persuade"
   },
   {
    "f": "estimates",
    "uz": "taxmin",
    "en": "estimate"
   },
   {
    "f": "preserved",
    "uz": "saqlab qolmoq",
    "en": "preserve"
   },
   {
    "f": "collided",
    "uz": "to‘qnashmoq",
    "en": "collide"
   },
   {
    "f": "line-ups",
    "uz": "tanib olish qatori",
    "en": "line-up"
   },
   {
    "f": "hesitant",
    "uz": "ikkilanuvchi",
    "en": "hesitant"
   },
   {
    "f": "implant",
    "uz": "singdirmoq",
    "en": "implant"
   },
   {
    "f": "suspect",
    "uz": "gumondor",
    "en": "suspect"
   },
   {
    "f": "culprit",
    "uz": "aybdor",
    "en": "culprit"
   },
   {
    "f": "leading",
    "uz": "iz, ko‘rsatma",
    "en": "lead"
   },
   {
    "f": "vividly",
    "uz": "yorqin",
    "en": "vividly"
   },
   {
    "f": "juries",
    "uz": "hakamlar hay’ati",
    "en": "jury"
   },
   {
    "f": "impair",
    "uz": "susaytirmoq",
    "en": "impair"
   },
   {
    "f": "encode",
    "uz": "(xotiraga) yozib olmoq",
    "en": "encode"
   },
   {
    "f": "ethnic",
    "uz": "etnik",
    "en": "ethnic"
   },
   {
    "f": "tragic",
    "uz": "fojiali",
    "en": "tragic"
   },
   {
    "f": "recall",
    "uz": "eslamoq",
    "en": "recall"
   },
   {
    "f": "vital",
    "uz": "hayotiy muhim",
    "en": "vital"
   },
   {
    "f": "leads",
    "uz": "iz, ko‘rsatma",
    "en": "lead"
   }
  ],
  "ideas": [
   {
    "label": "Problem",
    "text": "memory is reconstructive, not a video recording; confident witnesses can be wrong."
   },
   {
    "label": "Evidence",
    "text": "Loftus and Palmer (1974) — \"smashed\" changed speed estimates and created false memories of broken glass; implanted memories."
   },
   {
    "label": "Real crimes",
    "text": "stress, weapon focus, other-ethnicity faces, contamination; mistaken identification in about 7 of 10 DNA exonerations."
   },
   {
    "label": "Reforms",
    "text": "double-blind line-ups, warning the culprit may be absent, recording confidence immediately, the cognitive interview."
   }
  ],
  "gloss": {
   "for": "uchun",
   "centuries": "asr",
   "courts": "sud",
   "have": "ega bo‘lmoq",
   "treated": "davolamoq",
   "eyewitness": "guvoh (o‘z ko‘zi bilan ko‘rgan)",
   "testimony": "guvohlik",
   "as": "…dek; sifatida",
   "one": "bir",
   "of": "…ning",
   "the": "(aniq artikl)",
   "most": "eng ko‘p; ko‘pchilik",
   "powerful": "kuchli",
   "forms": "shakl; tur",
   "evidence": "dalil",
   "when": "qachon; …ganda",
   "a": "bitta, bir (artikl)",
   "witness": "guvoh",
   "points": "nuqta; point out — ta’kidlamoq",
   "at": "…da",
   "accused": "ayblanuvchi",
   "and": "va",
   "says": "aytmoq",
   "that": "u; bu; …ki",
   "is": "bo‘lmoq (…dir)",
   "man": "erkak",
   "i": "men",
   "saw": "ko‘rdi",
   "juries": "hakamlar hay’ati",
   "are": "bo‘lmoq (…dir)",
   "often": "tez-tez",
   "deeply": "chuqur",
   "persuaded": "ishontirmoq",
   "yet": "hali; ammo",
   "decades": "o‘n yillik",
   "psychological": "psixologik",
   "research": "tadqiqot",
   "shown": "ko‘rsatilgan",
   "human": "inson",
   "memory": "xotira",
   "far": "uzoq",
   "less": "kamroq",
   "reliable": "ishonchli",
   "than": "…dan (ko‘ra)",
   "people": "odamlar",
   "assume": "faraz qilmoq",
   "confident": "o‘ziga ishonchli",
   "witnesses": "guvoh",
   "can": "…a olmoq",
   "be": "bo‘lmoq (…dir)",
   "completely": "butunlay",
   "wrong": "noto‘g‘ri",
   "problem": "muammo",
   "begins": "boshlamoq",
   "with": "bilan",
   "how": "qanday; qancha",
   "works": "ishlamoq; ish",
   "we": "biz",
   "tend": "moyil bo‘lmoq",
   "to": "…ga",
   "imagine": "tasavvur qilmoq",
   "it": "u (narsa)",
   "video": "video",
   "camera": "kamera",
   "records": "yozuvlar, ma’lumotlar",
   "events": "voqea; tadbir",
   "plays": "o‘ynamoq",
   "them": "ularni",
   "back": "orqaga; qaytib",
   "accurately": "aniq",
   "in": "…da, ichida",
   "reality": "haqiqat, voqelik",
   "reconstructive": "qayta tiklovchi",
   "each": "har bir",
   "time": "vaqt; marta",
   "remember": "eslamoq",
   "an": "bitta, bir (artikl)",
   "event": "voqea; tadbir",
   "rebuild": "qayta qurmoq",
   "from": "…dan",
   "fragments": "parcha; bo‘lak",
   "filling": "to‘ldirmoq",
   "gaps": "farq, tafovut",
   "expectations": "kutilma, umid",
   "general": "umumiy",
   "knowledge": "bilim",
   "information": "ma’lumot",
   "acquired": "qo‘lga kiritmoq",
   "later": "keyinroq",
   "this": "bu",
   "process": "jarayon",
   "usually": "odatda",
   "serves": "xizmat qilmoq",
   "us": "bizni",
   "well": "yaxshi",
   "daily": "kunlik",
   "life": "hayot",
   "but": "lekin",
   "makes": "qilmoq, yasamoq",
   "memories": "xotira",
   "vulnerable": "himoyasiz; osonlikcha zarar ko‘radigan",
   "distortion": "buzilish",
   "famous": "taniqli, mashhur",
   "demonstrations": "isbot, namoyish",
   "came": "keldi",
   "american": "amerikalik",
   "psychologist": "psixolog",
   "elizabeth": "Elizabet (ism)",
   "loftus": "Loftus (familiya)",
   "study": "o‘qimoq; tadqiqot",
   "john": "Jon (ism)",
   "palmer": "Palmer (familiya)",
   "participants": "ishtirokchi",
   "watched": "tomosha qilmoq",
   "films": "film",
   "car": "mashina",
   "accidents": "tasodifiy hodisa, avariya",
   "were": "edi",
   "then": "keyin; o‘shanda",
   "asked": "so‘ramoq",
   "fast": "tez",
   "cars": "mashina",
   "going": "borayotgan",
   "they": "ular",
   "smashed": "chilparchin qilmoq",
   "into": "ichiga",
   "collided": "to‘qnashmoq",
   "bumped": "urilib ketmoq",
   "hit": "urilmoq",
   "or": "yoki",
   "contacted": "bog‘lanmoq / aloqa",
   "other": "boshqa",
   "those": "ular, o‘shalar",
   "who": "kim",
   "heard": "eshitmoq",
   "word": "so‘z",
   "gave": "berdi",
   "higher": "baland",
   "estimates": "taxmin",
   "speed": "tezlik",
   "week": "hafta",
   "also": "ham, shuningdek",
   "more": "ko‘proq",
   "likely": "ehtimol",
   "report": "xabar bermoq",
   "having": "ega bo‘lmoq",
   "seen": "ko‘rilgan",
   "broken": "singan",
   "glass": "stakan; shisha",
   "even": "hatto",
   "though": "garchi; bo‘lsa-da",
   "there": "u yerda; (there is/are) bor",
   "was": "edi",
   "none": "hech biri",
   "film": "film",
   "single": "bitta, yagona",
   "question": "savol",
   "had": "ega edi",
   "changed": "o‘zgarmoq; o‘zgarish",
   "what": "nima",
   "remembered": "eslamoq",
   "studies": "o‘qimoq; tadqiqot",
   "showed": "ko‘rsatmoq",
   "possible": "mumkin",
   "implant": "singdirmoq",
   "entire": "butun",
   "never": "hech qachon",
   "happened": "sodir bo‘lmoq",
   "such": "shunday",
   "being": "bo‘layotgan",
   "lost": "yo‘qotdi; adashgan",
   "shopping": "xarid qilish",
   "centre": "markaz",
   "child": "bola",
   "real": "haqiqiy",
   "crimes": "jinoyat",
   "create": "yaratmoq",
   "additional": "qo‘shimcha",
   "difficulties": "qiyinchiliklar",
   "frightened": "qo‘rqib ketgan",
   "stress": "stress, zo‘riqish",
   "impair": "susaytirmoq",
   "ability": "qobiliyat",
   "encode": "(xotiraga) yozib olmoq",
   "details": "tafsilot",
   "weapon": "qurol",
   "present": "mavjud, hozir",
   "attention": "e’tibor",
   "tends": "moyil bo‘lmoq",
   "focus": "diqqatni jamlamoq",
   "on": "…da, ustida",
   "rather": "ancha; afzal ko‘rmoq",
   "criminal's": "jinoyatchi / jinoiy",
   "face": "yuz; duch kelmoq",
   "phenomenon": "hodisa",
   "known": "ma’lum, taniqli",
   "generally": "umuman olganda",
   "worse": "yomonroq",
   "recognising": "tanimoq",
   "faces": "yuz; duch kelmoq",
   "ethnic": "etnik",
   "groups": "guruh",
   "their": "ularning",
   "own": "o‘z",
   "contaminated": "ifloslantirmoq, buzmoq",
   "after": "keyin",
   "example": "misol",
   "through": "orqali",
   "conversations": "suhbat",
   "media": "ommaviy axborot vositalari",
   "reports": "xabar bermoq",
   "suggestive": "yo‘naltiruvchi",
   "questions": "savol",
   "investigators": "tergovchi",
   "consequences": "oqibat",
   "tragic": "fojiali",
   "united": "birlashgan",
   "states": "shtat; davlat",
   "innocence": "begunohlik",
   "project": "loyiha",
   "organisation": "tashkilot",
   "uses": "ishlatmoq",
   "dna": "DNK",
   "testing": "test, sinov",
   "challenge": "da’vat qilmoq / qiyin vazifa",
   "convictions": "ayblov hukmi",
   "has": "ega bo‘lmoq",
   "found": "topdi",
   "mistaken": "xato",
   "identification": "tanib olish",
   "played": "o‘ynamoq",
   "role": "rol; vazifa",
   "roughly": "taxminan",
   "seven": "yetti",
   "out": "tashqariga",
   "ten": "o‘n",
   "cases": "holatlar",
   "which": "qaysi",
   "proved": "isbotlamoq",
   "innocent": "aybsiz",
   "by": "tomonidan; yonida",
   "some": "ba’zi; biroz",
   "these": "bular",
   "spent": "sarfladi",
   "prison": "qamoqxona",
   "did": "qildi",
   "not": "emas",
   "commit": "(jinoyat) sodir etmoq",
   "led": "olib keldi; boshqargan",
   "practical": "amaliy, foydali",
   "reforms": "islohot",
   "psychologists": "psixolog",
   "recommend": "tavsiya qilmoq",
   "identity": "o‘zlik; o‘ziga xoslik",
   "parades": "parad",
   "line": "chiziq, chegara",
   "ups": "(line-ups) qatorlar",
   "should": "…ishi kerak",
   "conducted": "o‘tkazilgan",
   "double": "ikki baravar qilmoq",
   "blind": "ko‘r",
   "meaning": "anglatmoq",
   "officer": "xodim, ofitser",
   "running": "yugurmoq",
   "procedure": "tartib / protsedura",
   "does": "qilmoq",
   "know": "bilmoq",
   "person": "odam, shaxs",
   "suspect": "gumondor",
   "therefore": "shuning uchun",
   "cannot": "…a olmaydi",
   "unintentionally": "bilmagan holda",
   "influence": "ta’sir",
   "told": "aytdi",
   "culprit": "aybdor",
   "may": "…ishi mumkin",
   "level": "daraja",
   "confidence": "o‘ziga ishonch",
   "recorded": "qayd etilgan",
   "immediately": "darhol",
   "before": "oldin",
   "any": "har qanday; biror",
   "feedback": "fikr-mulohaza; qaytar aloqa",
   "because": "chunki",
   "grow": "o‘smoq",
   "over": "ustida; …dan ortiq",
   "initial": "dastlabki",
   "hesitant": "ikkilanuvchi",
   "become": "bo‘lib qolmoq",
   "certain": "aniq, ishonchli",
   "trial": "sud jarayoni",
   "police": "politsiya",
   "interviewers": "suhbat o‘tkazuvchilar",
   "increasingly": "tobora ko‘proq",
   "trained": "poyezd",
   "cognitive": "kognitiv; bilish-idrok bilan bog‘liq",
   "interview": "suhbat o‘tkazmoq / suhbat",
   "technique": "texnika, usul",
   "encourages": "rag‘batlantirmoq",
   "recall": "eslamoq",
   "context": "kontekst, mazmun",
   "every": "har bir",
   "detail": "tafsilot",
   "freely": "bepul; bo‘sh",
   "using": "ishlatmoq",
   "open": "ochmoq; ochiq",
   "leading": "iz, ko‘rsatma",
   "means": "anglatmoq",
   "eyewitnesses": "guvoh (o‘z ko‘zi bilan ko‘rgan)",
   "useless": "foydasiz",
   "many": "ko‘p",
   "identifications": "tanib olish",
   "accurate": "aniq",
   "accounts": "hisob",
   "provide": "ta’minlamoq; bermoq",
   "vital": "hayotiy muhim",
   "leads": "iz, ko‘rsatma",
   "shows": "ko‘rsatmoq",
   "like": "kabi; yoqtirmoq",
   "physical": "jismoniy, moddiy",
   "something": "nimadir",
   "must": "…ishi shart",
   "collected": "to‘plamoq",
   "preserved": "saqlab qolmoq",
   "great": "katta, ajoyib",
   "care": "g‘amxo‘rlik",
   "argued": "bahslashmoq",
   "fact": "fakt",
   "someone": "kimdir",
   "remembers": "eslamoq",
   "vividly": "yorqin",
   "confidently": "o‘ziga ishonchli",
   "prove": "isbotlamoq"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Memory works like a video camera.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Participants who heard \"smashed\" gave higher estimates of speed.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "There was broken glass in the film shown by Loftus and Palmer.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Stress can impair the ability to encode details.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Most countries now use the cognitive interview.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "Why should line-ups be conducted \"double-blind\"?",
    "options": [
     "so the witness cannot see the suspect",
     "so the officer cannot unintentionally influence the witness",
     "to make the procedure faster"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why should a witness's confidence be recorded immediately?",
    "options": [
     "Witnesses forget their names.",
     "Confidence tends to grow over time.",
     "Courts do not accept later statements."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "When a weapon is present, attention focuses on it, which is called ___ .",
    "answer": "weapon focus"
   },
   {
    "type": "gap",
    "q": "Witnesses should be told that the ___ may not be present.",
    "answer": "culprit"
   },
   {
    "type": "gap",
    "q": "Memory should be treated like physical ___ .",
    "answer": "evidence"
   }
  ],
  "length": 571
 },
 {
  "n": 7,
  "week": 3,
  "topic": "Health",
  "title": "Taxing sugar",
  "gapWords": 3,
  "text": [
   "Sugar has become one of the main targets of public health campaigns. The World Health Organization recommends that adults and children should get less than ten percent of their daily energy from \"free sugars\" — sugars added to food and drinks, plus those naturally present in honey, syrups and fruit juices — and suggests that reducing this to below five percent would bring further benefits. Yet in many countries, people consume far more, and a large share comes from sugary drinks such as fizzy drinks, energy drinks and sweetened juices.",
   "Sugary drinks are a particular concern because they provide a lot of calories without making people feel full, and they are strongly associated with weight gain, type 2 diabetes and tooth decay. Tooth decay remains one of the most common reasons for children to be admitted to hospital in some countries. As obesity rates have risen around the world, more and more governments have turned to an economic tool: taxing sugary drinks.",
   "Mexico, which has one of the highest rates of soft drink consumption in the world, introduced a tax of one peso per litre on sugar-sweetened beverages in 2014, roughly a ten percent price increase. Studies found that purchases of taxed drinks fell in the following years, with the largest reductions among low-income households, while purchases of bottled water increased. The United Kingdom took a different approach. Its Soft Drinks Industry Levy, which came into force in 2018, taxed manufacturers rather than consumers, with a higher rate for drinks containing more sugar. The aim was to encourage companies to change their recipes — and many did so even before the tax began. The average sugar content of soft drinks covered by the levy fell sharply, and the total amount of sugar sold in these drinks dropped substantially, while sales of the drinks themselves remained broadly stable.",
   "Supporters argue that such taxes are justified because the health costs of excessive sugar consumption are borne by society as a whole, through healthcare spending and lost productivity. They also point out that tobacco taxes have been one of the most effective tools for reducing smoking. The money raised can be used for health programmes; in the UK, revenue from the levy was initially promised to school sports and healthy breakfast clubs.",
   "Critics raise several objections. They argue that sugar taxes are regressive: poorer households spend a larger proportion of their income on food and drink, so they pay a larger share of their income in tax. Supporters reply that poorer households also suffer more from diet-related illness and are more likely to change their behaviour in response to price, so they may gain most in health terms. Other critics see the taxes as paternalistic — an example of the \"nanny state\" interfering in personal choices. Some economists also question whether people simply switch to other sugary or high-calorie products that are not taxed, such as sweets or cakes, reducing the overall effect.",
   "It is still too early to measure the long-term impact of sugar taxes on obesity and diabetes, which develop over many years and have many causes. Most experts therefore see them not as a complete solution but as one part of a wider strategy that may include clearer food labelling, restrictions on advertising unhealthy food to children, healthier school meals and access to clean drinking water. In Uzbekistan, where traditional drinks such as green tea are usually drunk without sugar, but sweetened soft drinks are increasingly popular among young people, such debates may become more relevant in the coming years."
  ],
  "words": [
   {
    "en": "target",
    "uz": "nishon, maqsad"
   },
   {
    "en": "free sugars",
    "uz": "erkin shakarlar"
   },
   {
    "en": "syrup",
    "uz": "sharbat (sirop)"
   },
   {
    "en": "consume",
    "uz": "iste’mol qilmoq"
   },
   {
    "en": "fizzy drink",
    "uz": "gazli ichimlik"
   },
   {
    "en": "sweetened",
    "uz": "shirinlashtirilgan"
   },
   {
    "en": "weight gain",
    "uz": "vazn ortishi"
   },
   {
    "en": "tooth decay",
    "uz": "tish chirishi"
   },
   {
    "en": "admit",
    "uz": "(kasalxonaga) yotqizmoq"
   },
   {
    "en": "soft drink",
    "uz": "alkogolsiz ichimlik"
   },
   {
    "en": "beverage",
    "uz": "ichimlik"
   },
   {
    "en": "purchase",
    "uz": "xarid"
   },
   {
    "en": "household",
    "uz": "xonadon"
   },
   {
    "en": "levy",
    "uz": "yig‘im, soliq"
   },
   {
    "en": "come into force (came into force)",
    "uz": "kuchga kirmoq"
   },
   {
    "en": "manufacturer",
    "uz": "ishlab chiqaruvchi"
   },
   {
    "en": "recipe",
    "uz": "retsept"
   },
   {
    "en": "substantially",
    "uz": "sezilarli darajada"
   },
   {
    "en": "broadly",
    "uz": "umuman olganda"
   },
   {
    "en": "justified",
    "uz": "asosli"
   },
   {
    "en": "excessive",
    "uz": "haddan tashqari"
   },
   {
    "en": "bear (borne)",
    "uz": "ko‘tarmoq (xarajatni)"
   },
   {
    "en": "productivity",
    "uz": "unumdorlik"
   },
   {
    "en": "revenue",
    "uz": "daromad (davlat)"
   },
   {
    "en": "regressive",
    "uz": "regressiv (kambag‘alga og‘irroq)"
   },
   {
    "en": "paternalistic",
    "uz": "homiylik qiluvchi"
   },
   {
    "en": "nanny state",
    "uz": "\"enaga davlat\""
   },
   {
    "en": "labelling",
    "uz": "yorliqlash"
   },
   {
    "en": "restriction",
    "uz": "cheklov"
   },
   {
    "en": "relevant",
    "uz": "dolzarb, tegishli"
   }
  ],
  "marks": [
   {
    "f": "came into force",
    "uz": "kuchga kirmoq",
    "en": "come into force (came into force)"
   },
   {
    "f": "manufacturers",
    "uz": "ishlab chiqaruvchi",
    "en": "manufacturer"
   },
   {
    "f": "substantially",
    "uz": "sezilarli darajada",
    "en": "substantially"
   },
   {
    "f": "paternalistic",
    "uz": "homiylik qiluvchi",
    "en": "paternalistic"
   },
   {
    "f": "fizzy drinks",
    "uz": "gazli ichimlik",
    "en": "fizzy drink"
   },
   {
    "f": "productivity",
    "uz": "unumdorlik",
    "en": "productivity"
   },
   {
    "f": "restrictions",
    "uz": "cheklov",
    "en": "restriction"
   },
   {
    "f": "free sugars",
    "uz": "erkin shakarlar",
    "en": "free sugars"
   },
   {
    "f": "weight gain",
    "uz": "vazn ortishi",
    "en": "weight gain"
   },
   {
    "f": "tooth decay",
    "uz": "tish chirishi",
    "en": "tooth decay"
   },
   {
    "f": "soft drinks",
    "uz": "alkogolsiz ichimlik",
    "en": "soft drink"
   },
   {
    "f": "nanny state",
    "uz": "\"enaga davlat\"",
    "en": "nanny state"
   },
   {
    "f": "soft drink",
    "uz": "alkogolsiz ichimlik",
    "en": "soft drink"
   },
   {
    "f": "households",
    "uz": "xonadon",
    "en": "household"
   },
   {
    "f": "regressive",
    "uz": "regressiv (kambag‘alga og‘irroq)",
    "en": "regressive"
   },
   {
    "f": "sweetened",
    "uz": "shirinlashtirilgan",
    "en": "sweetened"
   },
   {
    "f": "beverages",
    "uz": "ichimlik",
    "en": "beverage"
   },
   {
    "f": "purchases",
    "uz": "xarid",
    "en": "purchase"
   },
   {
    "f": "justified",
    "uz": "asosli",
    "en": "justified"
   },
   {
    "f": "excessive",
    "uz": "haddan tashqari",
    "en": "excessive"
   },
   {
    "f": "labelling",
    "uz": "yorliqlash",
    "en": "labelling"
   },
   {
    "f": "admitted",
    "uz": "(kasalxonaga) yotqizmoq",
    "en": "admit"
   },
   {
    "f": "relevant",
    "uz": "dolzarb, tegishli",
    "en": "relevant"
   },
   {
    "f": "targets",
    "uz": "nishon, maqsad",
    "en": "target"
   },
   {
    "f": "consume",
    "uz": "iste’mol qilmoq",
    "en": "consume"
   },
   {
    "f": "recipes",
    "uz": "retsept",
    "en": "recipe"
   },
   {
    "f": "broadly",
    "uz": "umuman olganda",
    "en": "broadly"
   },
   {
    "f": "revenue",
    "uz": "daromad (davlat)",
    "en": "revenue"
   },
   {
    "f": "syrups",
    "uz": "sharbat (sirop)",
    "en": "syrup"
   },
   {
    "f": "borne",
    "uz": "ko‘tarmoq (xarajatni)",
    "en": "bear (borne)"
   },
   {
    "f": "levy",
    "uz": "yig‘im, soliq",
    "en": "levy"
   }
  ],
  "ideas": [
   {
    "label": "Problem",
    "text": "too much free sugar, especially from drinks — weight gain, diabetes, tooth decay; WHO advises under 10%, ideally 5%."
   },
   {
    "label": "Examples",
    "text": "Mexico's tax (2014) cut purchases; the UK levy (2018) made companies cut sugar in recipes."
   },
   {
    "label": "For",
    "text": "society pays the health costs; tobacco taxes worked; revenue for health programmes."
   },
   {
    "label": "Against",
    "text": "regressive, paternalistic, people switch to other sweets; a sugar tax is one part of a wider strategy."
   }
  ],
  "gloss": {
   "sugar": "shakar",
   "has": "ega bo‘lmoq",
   "become": "bo‘lib qolmoq",
   "one": "bir",
   "of": "…ning",
   "the": "(aniq artikl)",
   "main": "asosiy",
   "targets": "nishon, maqsad",
   "public": "jamoatchilik; ommaviy",
   "health": "sog‘liq",
   "campaigns": "kampaniya, harakat",
   "world": "dunyo",
   "organization": "tashkilot",
   "recommends": "tavsiya qilmoq",
   "that": "u; bu; …ki",
   "adults": "katta yoshli odam",
   "and": "va",
   "children": "bolalar",
   "should": "…ishi kerak",
   "get": "olmoq; bo‘lib qolmoq",
   "less": "kamroq",
   "than": "…dan (ko‘ra)",
   "ten": "o‘n",
   "percent": "foiz",
   "their": "ularning",
   "daily": "kunlik",
   "energy": "energiya",
   "from": "…dan",
   "free": "bepul; bo‘sh",
   "sugars": "shakar",
   "added": "qo‘shmoq",
   "to": "…ga",
   "food": "ovqat",
   "drinks": "ichmoq",
   "plus": "qo‘shimcha ravishda (norasmiy)",
   "those": "ular, o‘shalar",
   "naturally": "tabiiy",
   "present": "mavjud, hozir",
   "in": "…da, ichida",
   "honey": "asal",
   "syrups": "sharbat (sirop)",
   "fruit": "meva",
   "juices": "sharbat",
   "suggests": "taklif qilmoq",
   "reducing": "kamaytirmoq",
   "this": "bu",
   "below": "ostida",
   "five": "besh",
   "would": "…ardi",
   "bring": "olib kelmoq",
   "further": "yanada; uzoqroq",
   "benefits": "foyda ko‘rmoq / foyda",
   "yet": "hali; ammo",
   "many": "ko‘p",
   "countries": "mamlakat",
   "people": "odamlar",
   "consume": "iste’mol qilmoq",
   "far": "uzoq",
   "more": "ko‘proq",
   "a": "bitta, bir (artikl)",
   "large": "katta",
   "share": "bo‘lishmoq",
   "comes": "kelmoq",
   "sugary": "shakarli",
   "such": "shunday",
   "as": "…dek; sifatida",
   "fizzy": "gazli",
   "sweetened": "shirinlashtirilgan",
   "are": "bo‘lmoq (…dir)",
   "particular": "alohida; o‘ziga xos; talabchan",
   "concern": "tashvish; tashvishga solmoq",
   "because": "chunki",
   "they": "ular",
   "provide": "ta’minlamoq; bermoq",
   "lot": "ko‘p (a lot of)",
   "calories": "kaloriya",
   "without": "…siz",
   "making": "qilmoq, yasamoq",
   "feel": "his qilmoq",
   "full": "to‘la",
   "strongly": "kuchli",
   "associated": "bog‘lamoq",
   "with": "bilan",
   "weight": "vazn",
   "gain": "qo‘lga kiritmoq",
   "type": "tur",
   "diabetes": "qandli diabet",
   "tooth": "tish",
   "decay": "chirimoq",
   "remains": "qolmoq",
   "most": "eng ko‘p; ko‘pchilik",
   "common": "keng tarqalgan; odatiy",
   "reasons": "sabab",
   "for": "uchun",
   "be": "bo‘lmoq (…dir)",
   "admitted": "(kasalxonaga) yotqizmoq",
   "hospital": "kasalxona",
   "some": "ba’zi; biroz",
   "obesity": "semizlik",
   "rates": "sur’at; tezlik",
   "have": "ega bo‘lmoq",
   "risen": "oshgan, ko‘tarilgan",
   "around": "atrofida",
   "governments": "hukumat",
   "turned": "burilmoq (turn off — o‘chirmoq)",
   "an": "bitta, bir (artikl)",
   "economic": "iqtisodiy",
   "tool": "asbob",
   "taxing": "soliq solmoq / soliq",
   "mexico": "Meksika",
   "which": "qaysi",
   "highest": "baland",
   "soft": "yumshoq",
   "drink": "ichmoq",
   "consumption": "iste’mol",
   "introduced": "tanishtirmoq",
   "tax": "soliq solmoq / soliq",
   "peso": "peso (pul)",
   "per": "har bir; ...ga",
   "litre": "litr",
   "on": "…da, ustida",
   "beverages": "ichimlik",
   "roughly": "taxminan",
   "price": "narx",
   "increase": "oshish",
   "studies": "o‘qimoq; tadqiqot",
   "found": "topdi",
   "purchases": "xarid",
   "taxed": "soliq solmoq / soliq",
   "fell": "tushdi, kamaydi",
   "following": "...dan keyin (rasmiy)",
   "years": "yil",
   "largest": "katta",
   "reductions": "kamayish",
   "among": "orasida",
   "low": "past",
   "income": "daromad",
   "households": "xonadon",
   "while": "…ayotganda",
   "bottled": "shisha",
   "water": "suv",
   "increased": "oshish",
   "united": "birlashgan",
   "kingdom": "qirollik",
   "took": "oldi",
   "different": "turli; farqli",
   "approach": "yaqinlashmoq",
   "its": "uning",
   "industry": "sanoat, soha",
   "levy": "yig‘im, soliq",
   "came": "keldi",
   "into": "ichiga",
   "force": "majburlamoq",
   "manufacturers": "ishlab chiqaruvchi",
   "rather": "ancha; afzal ko‘rmoq",
   "consumers": "iste’molchi",
   "higher": "baland",
   "rate": "sur’at; tezlik",
   "containing": "tarkibida bo‘lmoq",
   "aim": "maqsad",
   "was": "edi",
   "encourage": "rag‘batlantirmoq",
   "companies": "kompaniya",
   "change": "o‘zgarmoq; o‘zgarish",
   "recipes": "retsept",
   "did": "qildi",
   "so": "shuning uchun; shunday",
   "even": "hatto",
   "before": "oldin",
   "began": "boshladi",
   "average": "o‘rtacha",
   "content": "mazmun; mamnun",
   "covered": "yopmoq",
   "by": "tomonidan; yonida",
   "sharply": "keskin ravishda",
   "total": "umumiy, jami",
   "amount": "miqdor",
   "sold": "sotildi",
   "these": "bular",
   "dropped": "tushirmoq; tomchi",
   "substantially": "sezilarli darajada",
   "sales": "chegirma savdosi, sotuv",
   "themselves": "o‘zlarini",
   "remained": "qolmoq",
   "broadly": "umuman olganda",
   "stable": "barqaror",
   "supporters": "tarafdor",
   "argue": "bahslashmoq",
   "taxes": "soliq solmoq / soliq",
   "justified": "asosli",
   "costs": "turmoq (narxda) / narx",
   "excessive": "haddan tashqari",
   "borne": "ko‘tarmoq (xarajatni)",
   "society": "jamiyat",
   "whole": "butun",
   "through": "orqali",
   "healthcare": "tibbiy yordam",
   "spending": "sarflamoq",
   "lost": "yo‘qotdi; adashgan",
   "productivity": "unumdorlik",
   "also": "ham, shuningdek",
   "point": "nuqta; point out — ta’kidlamoq",
   "out": "tashqariga",
   "tobacco": "tamaki",
   "been": "bo‘lgan",
   "effective": "samarali",
   "tools": "asbob",
   "smoking": "chekish",
   "money": "pul",
   "raised": "ko‘tarmoq, oshirmoq",
   "can": "…a olmoq",
   "used": "ishlatmoq",
   "programmes": "dasturlamoq / dastur",
   "uk": "Buyuk Britaniya",
   "revenue": "daromad (davlat)",
   "initially": "dastlab",
   "promised": "va’da",
   "school": "maktab",
   "sports": "sport",
   "healthy": "sog‘lom",
   "breakfast": "nonushta",
   "clubs": "klub, jamiyat",
   "critics": "tanqidchi",
   "raise": "ko‘tarmoq, oshirmoq",
   "several": "bir nechta",
   "objections": "e’tiroz",
   "regressive": "regressiv (kambag‘alga og‘irroq)",
   "poorer": "kambag‘al",
   "spend": "sarflamoq",
   "larger": "katta",
   "proportion": "nisbat, ulush",
   "pay": "to‘lamoq",
   "reply": "javob bermoq",
   "suffer": "azob chekmoq, aziyat chekmoq",
   "diet": "ovqatlanish tartibi; parhez",
   "related": "bog‘liq bo‘lmoq",
   "illness": "kasallik",
   "likely": "ehtimol",
   "behaviour": "xulq-atvor",
   "response": "javob; munosabat",
   "may": "…ishi mumkin",
   "terms": "shartlar; muddat",
   "other": "boshqa",
   "see": "ko‘rmoq",
   "paternalistic": "homiylik qiluvchi",
   "example": "misol",
   "nanny": "enaga",
   "state": "shtat; davlat",
   "interfering": "aralashmoq",
   "personal": "shaxsiy",
   "choices": "tanlov",
   "economists": "iqtisodchi",
   "question": "savol",
   "whether": "...mi yoki yo‘qmi",
   "simply": "oddiygina",
   "switch": "almashtirmoq; o‘zgartirgich",
   "or": "yoki",
   "high": "baland",
   "calorie": "kaloriya",
   "products": "mahsulotlar",
   "not": "emas",
   "sweets": "shirin",
   "cakes": "tort, pirog",
   "overall": "umuman; umumiy olganda",
   "effect": "ta’sir, natija",
   "it": "u (narsa)",
   "is": "bo‘lmoq (…dir)",
   "still": "hali ham",
   "too": "ham; juda (ortiqcha)",
   "early": "erta",
   "measure": "o‘lchamoq",
   "long": "uzun; uzoq",
   "term": "muddat",
   "impact": "ta’sir",
   "develop": "rivojlanmoq",
   "over": "ustida; …dan ortiq",
   "causes": "sabab bo‘lmoq / sabab",
   "experts": "mutaxassis",
   "therefore": "shuning uchun",
   "them": "ularni",
   "complete": "tugatmoq, yakunlamoq",
   "solution": "yechim",
   "but": "lekin",
   "part": "qism",
   "wider": "engli; keng",
   "strategy": "strategiya",
   "include": "o‘z ichiga olmoq",
   "clearer": "aniq, tushunarli",
   "labelling": "yorliqlash",
   "restrictions": "cheklov",
   "advertising": "reklama sohasi",
   "unhealthy": "nosog‘lom",
   "healthier": "sog‘lom",
   "meals": "ovqatlanish, taom",
   "access": "kirish imkoniyati",
   "clean": "toza; tozalamoq",
   "drinking": "ichmoq",
   "uzbekistan": "O‘zbekiston",
   "where": "qayerda",
   "traditional": "an’anaviy",
   "green": "yashil",
   "tea": "choy",
   "usually": "odatda",
   "drunk": "mast",
   "increasingly": "tobora ko‘proq",
   "popular": "mashhur, sevimli",
   "young": "yosh",
   "debates": "bahs, munozara",
   "relevant": "dolzarb, tegishli",
   "coming": "kelmoq"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "The WHO suggests that reducing free sugars to below five percent would bring further benefits.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Mexico's tax was about a ten percent price increase.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "The UK levy taxed consumers rather than manufacturers.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Sales of soft drinks in the UK fell sharply after 2018.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Uzbekistan plans to introduce a sugar tax.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "Why do critics call sugar taxes \"regressive\"?",
    "options": [
     "They reduce company profits.",
     "Poorer households pay a larger share of their income in tax.",
     "They are old-fashioned."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "How do most experts see sugar taxes?",
    "options": [
     "as a complete solution",
     "as one part of a wider strategy",
     "as a failure"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "In Mexico, purchases of ___ increased after the tax.",
    "answer": "bottled water"
   },
   {
    "type": "gap",
    "q": "The UK levy aimed to encourage companies to change their ___ .",
    "answer": "recipes"
   },
   {
    "type": "gap",
    "q": "Some critics call sugar taxes an example of the ___ .",
    "answer": "nanny state"
   }
  ],
  "length": 588
 },
 {
  "n": 8,
  "week": 3,
  "topic": "Education",
  "title": "The trouble with tests",
  "gapWords": 3,
  "text": [
   "In many education systems, a single exam can shape a young person's future. Each summer in Uzbekistan, hundreds of thousands of school leavers sit national entrance tests that decide whether they will win a place at university and whether it will be state-funded. In South Korea, the College Scholastic Ability Test is so important that planes are grounded during the listening section so as not to disturb candidates. Standardised tests — exams in which all students answer the same questions under the same conditions and are scored in the same way — are a central feature of modern education. Yet they remain deeply controversial.",
   "Supporters of standardised testing make a strong case. Because everyone takes the same test, results can be compared fairly across schools and regions, regardless of who the teacher is. Tests can reveal gaps in achievement between groups of students and hold schools accountable for results. Perhaps most importantly, a transparent, objective test can reduce corruption and favouritism: places are awarded on the basis of a score rather than on personal connections or the ability to pay. Many educational reforms, including the computer-based testing used in several countries, have been introduced precisely to make admissions more fair.",
   "Critics, however, point to serious side effects, particularly when tests carry high stakes for students, teachers or schools. One is \"teaching to the test\": when results matter a great deal, teachers may concentrate on the content and question types that appear in exams, neglecting subjects, skills and activities that are not tested, such as art, music, creative writing, discussion and practical projects. Students may learn to recognise patterns of questions rather than understand ideas deeply. This illustrates what is known as Campbell's law, named after the social scientist Donald Campbell: the more a quantitative indicator is used to make important social decisions, the more it will be subject to pressures that distort and corrupt the very processes it is intended to monitor.",
   "High-stakes exams can also create intense stress. Students may spend years in private tutoring, often at great cost to their families, which gives an advantage to wealthier students and partly undermines the fairness that tests are supposed to provide. In some countries, concerns about student well-being have become a major public issue.",
   "Moreover, tests inevitably measure only part of what matters. A multiple-choice exam can assess knowledge and some reasoning skills efficiently, but it struggles to capture creativity, collaboration, perseverance or the ability to carry out an extended project. A single test on a single day can also be affected by illness, anxiety or luck.",
   "Interestingly, some of the world's most admired school systems rely relatively little on standardised testing. In Finland, there are no national standardised exams until the matriculation examination at the end of upper secondary school; teachers, who are highly trained and respected, assess students using their own classroom-based methods. However, Finland's model is closely connected to its particular culture of trust in teachers, and it may not be easy to copy elsewhere.",
   "Many experts now argue that the question is not whether to test but how. Suggestions include combining exam results with coursework and teacher assessment; designing tests that require explanation and problem-solving rather than memorisation; reducing the stakes for individual teachers and schools; and using frequent low-stakes quizzes for learning rather than only for selection. Tests, they argue, should be servants of education, not its masters."
  ],
  "words": [
   {
    "en": "school leaver",
    "uz": "maktab bitiruvchisi"
   },
   {
    "en": "standardised test",
    "uz": "standartlashtirilgan test"
   },
   {
    "en": "ground",
    "uz": "(samolyotni) uchishdan to‘xtatmoq"
   },
   {
    "en": "disturb",
    "uz": "bezovta qilmoq"
   },
   {
    "en": "controversial",
    "uz": "munozarali"
   },
   {
    "en": "regardless of",
    "uz": "…dan qat’i nazar"
   },
   {
    "en": "achievement",
    "uz": "o‘zlashtirish, yutuq"
   },
   {
    "en": "accountable",
    "uz": "javobgar"
   },
   {
    "en": "favouritism",
    "uz": "tanish-bilishchilik"
   },
   {
    "en": "admissions",
    "uz": "qabul (o‘qishga)"
   },
   {
    "en": "high stakes",
    "uz": "yuqori ahamiyat (natijasi og‘ir)"
   },
   {
    "en": "teaching to the test",
    "uz": "testga moslab o‘qitish"
   },
   {
    "en": "neglect",
    "uz": "e’tiborsiz qoldirmoq"
   },
   {
    "en": "illustrate",
    "uz": "ko‘rsatib bermoq"
   },
   {
    "en": "quantitative",
    "uz": "miqdoriy"
   },
   {
    "en": "indicator",
    "uz": "ko‘rsatkich"
   },
   {
    "en": "distort",
    "uz": "buzmoq"
   },
   {
    "en": "tutoring",
    "uz": "repetitorlik"
   },
   {
    "en": "undermine",
    "uz": "putur yetkazmoq"
   },
   {
    "en": "inevitably",
    "uz": "muqarrar ravishda"
   },
   {
    "en": "reasoning",
    "uz": "mulohaza yuritish"
   },
   {
    "en": "capture",
    "uz": "qamrab olmoq"
   },
   {
    "en": "perseverance",
    "uz": "qat’iyat"
   },
   {
    "en": "extended",
    "uz": "kengaytirilgan"
   },
   {
    "en": "admired",
    "uz": "qadrlanadigan"
   },
   {
    "en": "matriculation examination",
    "uz": "yakuniy davlat imtihoni"
   },
   {
    "en": "upper secondary school",
    "uz": "yuqori o‘rta maktab"
   },
   {
    "en": "coursework",
    "uz": "kurs ishi"
   },
   {
    "en": "memorisation",
    "uz": "yod olish"
   },
   {
    "en": "quiz (quizzes)",
    "uz": "qisqa test"
   },
   {
    "en": "selection",
    "uz": "tanlov, saralash"
   }
  ],
  "marks": [
   {
    "f": "matriculation examination",
    "uz": "yakuniy davlat imtihoni",
    "en": "matriculation examination"
   },
   {
    "f": "upper secondary school",
    "uz": "yuqori o‘rta maktab",
    "en": "upper secondary school"
   },
   {
    "f": "standardised testing",
    "uz": "standartlashtirilgan test",
    "en": "standardised test"
   },
   {
    "f": "teaching to the test",
    "uz": "testga moslab o‘qitish",
    "en": "teaching to the test"
   },
   {
    "f": "standardised tests",
    "uz": "standartlashtirilgan test",
    "en": "standardised test"
   },
   {
    "f": "school leavers",
    "uz": "maktab bitiruvchisi",
    "en": "school leaver"
   },
   {
    "f": "controversial",
    "uz": "munozarali",
    "en": "controversial"
   },
   {
    "f": "regardless of",
    "uz": "…dan qat’i nazar",
    "en": "regardless of"
   },
   {
    "f": "quantitative",
    "uz": "miqdoriy",
    "en": "quantitative"
   },
   {
    "f": "perseverance",
    "uz": "qat’iyat",
    "en": "perseverance"
   },
   {
    "f": "memorisation",
    "uz": "yod olish",
    "en": "memorisation"
   },
   {
    "f": "achievement",
    "uz": "o‘zlashtirish, yutuq",
    "en": "achievement"
   },
   {
    "f": "accountable",
    "uz": "javobgar",
    "en": "accountable"
   },
   {
    "f": "favouritism",
    "uz": "tanish-bilishchilik",
    "en": "favouritism"
   },
   {
    "f": "high stakes",
    "uz": "yuqori ahamiyat (natijasi og‘ir)",
    "en": "high stakes"
   },
   {
    "f": "illustrates",
    "uz": "ko‘rsatib bermoq",
    "en": "illustrate"
   },
   {
    "f": "admissions",
    "uz": "qabul (o‘qishga)",
    "en": "admissions"
   },
   {
    "f": "neglecting",
    "uz": "e’tiborsiz qoldirmoq",
    "en": "neglect"
   },
   {
    "f": "undermines",
    "uz": "putur yetkazmoq",
    "en": "undermine"
   },
   {
    "f": "inevitably",
    "uz": "muqarrar ravishda",
    "en": "inevitably"
   },
   {
    "f": "coursework",
    "uz": "kurs ishi",
    "en": "coursework"
   },
   {
    "f": "indicator",
    "uz": "ko‘rsatkich",
    "en": "indicator"
   },
   {
    "f": "reasoning",
    "uz": "mulohaza yuritish",
    "en": "reasoning"
   },
   {
    "f": "selection",
    "uz": "tanlov, saralash",
    "en": "selection"
   },
   {
    "f": "grounded",
    "uz": "(samolyotni) uchishdan to‘xtatmoq",
    "en": "ground"
   },
   {
    "f": "tutoring",
    "uz": "repetitorlik",
    "en": "tutoring"
   },
   {
    "f": "extended",
    "uz": "kengaytirilgan",
    "en": "extended"
   },
   {
    "f": "disturb",
    "uz": "bezovta qilmoq",
    "en": "disturb"
   },
   {
    "f": "distort",
    "uz": "buzmoq",
    "en": "distort"
   },
   {
    "f": "capture",
    "uz": "qamrab olmoq",
    "en": "capture"
   },
   {
    "f": "admired",
    "uz": "qadrlanadigan",
    "en": "admired"
   },
   {
    "f": "quizzes",
    "uz": "qisqa test",
    "en": "quiz (quizzes)"
   }
  ],
  "ideas": [
   {
    "label": "For tests",
    "text": "fair comparison, reveal achievement gaps, accountability, less corruption and favouritism."
   },
   {
    "label": "Against",
    "text": "teaching to the test, narrow learning (Campbell's law), stress, expensive tutoring, measure only part of what matters."
   },
   {
    "label": "Example",
    "text": "Finland — almost no standardised tests until the matriculation exam; trust in teachers."
   },
   {
    "label": "Better",
    "text": "combine exams with coursework, test understanding, lower the stakes, use quizzes for learning."
   }
  ],
  "gloss": {
   "in": "…da, ichida",
   "many": "ko‘p",
   "education": "ta’lim",
   "systems": "tizim",
   "a": "bitta, bir (artikl)",
   "single": "bitta, yagona",
   "exam": "imtihon",
   "can": "…a olmoq",
   "shape": "shakl",
   "young": "yosh",
   "person's": "odam, shaxs",
   "future": "kelajak",
   "each": "har bir",
   "summer": "yoz",
   "uzbekistan": "O‘zbekiston",
   "hundreds": "yuz",
   "of": "…ning",
   "thousands": "ming",
   "school": "maktab",
   "leavers": "bitiruvchilar",
   "sit": "o‘tirmoq",
   "national": "milliy",
   "entrance": "kirish joyi",
   "tests": "test, sinov",
   "that": "u; bu; …ki",
   "decide": "qaror qilmoq",
   "whether": "...mi yoki yo‘qmi",
   "they": "ular",
   "will": "…adi (kelasi zamon)",
   "win": "g‘alaba qozonmoq",
   "place": "joy",
   "at": "…da",
   "university": "universitet",
   "and": "va",
   "it": "u (narsa)",
   "be": "bo‘lmoq (…dir)",
   "state": "shtat; davlat",
   "funded": "mablag‘ bilan ta’minlamoq",
   "south": "janub",
   "korea": "Koreya",
   "the": "(aniq artikl)",
   "college": "kollej, universitet",
   "scholastic": "o‘quv (ilmiy)",
   "ability": "qobiliyat",
   "test": "test, sinov",
   "is": "bo‘lmoq (…dir)",
   "so": "shuning uchun; shunday",
   "important": "muhim",
   "planes": "samolyotlar",
   "are": "bo‘lmoq (…dir)",
   "grounded": "(samolyotni) uchishdan to‘xtatmoq",
   "during": "davomida",
   "listening": "tinglamoq",
   "section": "bo‘lim",
   "as": "…dek; sifatida",
   "not": "emas",
   "to": "…ga",
   "disturb": "bezovta qilmoq",
   "candidates": "nomzod",
   "standardised": "standartlashtirilgan",
   "exams": "imtihon",
   "which": "qaysi",
   "all": "hamma, barcha",
   "students": "o‘quvchi, talaba",
   "answer": "javob bermoq; javob",
   "same": "bir xil",
   "questions": "savol",
   "under": "ostida",
   "conditions": "holat; shart",
   "scored": "ochko to‘plamoq / hisob, natija",
   "way": "yo‘l; usul",
   "central": "markaziy",
   "feature": "xususiyat",
   "modern": "zamonaviy",
   "yet": "hali; ammo",
   "remain": "qolmoq",
   "deeply": "chuqur",
   "controversial": "munozarali",
   "supporters": "tarafdor",
   "testing": "test, sinov",
   "make": "qilmoq, yasamoq",
   "strong": "kuchli",
   "case": "holat",
   "because": "chunki",
   "everyone": "hamma",
   "takes": "olmoq",
   "results": "natijalar",
   "compared": "solishtirmoq",
   "fairly": "adolatli; yarmarka",
   "across": "bo‘ylab",
   "schools": "maktab",
   "regions": "hudud, mintaqa",
   "regardless": "qat’i nazar",
   "who": "kim",
   "teacher": "o‘qituvchi",
   "reveal": "oshkor qilmoq",
   "gaps": "farq, tafovut",
   "achievement": "o‘zlashtirish, yutuq",
   "between": "orasida",
   "groups": "guruh",
   "hold": "ushlab turmoq",
   "accountable": "javobgar",
   "for": "uchun",
   "perhaps": "ehtimol",
   "most": "eng ko‘p; ko‘pchilik",
   "importantly": "muhim",
   "transparent": "shaffof, aniq ko‘rinadigan",
   "objective": "maqsad; xolis",
   "reduce": "kamaytirmoq",
   "corruption": "korruptsiya, poraxo‘rlik",
   "favouritism": "tanish-bilishchilik",
   "places": "joy",
   "awarded": "mukofot",
   "on": "…da, ustida",
   "basis": "asos",
   "score": "ochko to‘plamoq / hisob, natija",
   "rather": "ancha; afzal ko‘rmoq",
   "than": "…dan (ko‘ra)",
   "personal": "shaxsiy",
   "connections": "aloqa, bog‘lanish",
   "or": "yoki",
   "pay": "to‘lamoq",
   "educational": "ta’limiy",
   "reforms": "islohot",
   "including": "o‘z ichiga olmoq",
   "computer": "kompyuter",
   "based": "asos; asoslamoq",
   "used": "ishlatmoq",
   "several": "bir nechta",
   "countries": "mamlakat",
   "have": "ega bo‘lmoq",
   "been": "bo‘lgan",
   "introduced": "tanishtirmoq",
   "precisely": "aniq; ravshan",
   "admissions": "qabul (o‘qishga)",
   "more": "ko‘proq",
   "fair": "adolatli; yarmarka",
   "critics": "tanqidchi",
   "however": "biroq",
   "point": "nuqta; point out — ta’kidlamoq",
   "serious": "jiddiy",
   "side": "tomon, jamoa",
   "effects": "ta’sir, natija",
   "particularly": "ayniqsa",
   "when": "qachon; …ganda",
   "carry": "olib yurmoq, tashimoq",
   "high": "baland",
   "stakes": "qoziq",
   "teachers": "o‘qituvchi",
   "one": "bir",
   "teaching": "o‘rgatmoq",
   "matter": "ahamiyatga ega bo‘lmoq",
   "great": "katta, ajoyib",
   "deal": "bitim; muomala qilmoq",
   "may": "…ishi mumkin",
   "concentrate": "diqqatni jamlamoq",
   "content": "mazmun; mamnun",
   "question": "savol",
   "types": "tur",
   "appear": "ko‘rinmoq",
   "neglecting": "e’tiborsiz qoldirmoq",
   "subjects": "fan, mavzu",
   "skills": "mahorat, ko‘nikma",
   "activities": "faoliyat, mashg‘ulot",
   "tested": "test, sinov",
   "such": "shunday",
   "art": "san’at",
   "music": "musiqa",
   "creative": "ijodkor",
   "writing": "yozmoq",
   "discussion": "muhokama",
   "practical": "amaliy, foydali",
   "projects": "loyiha",
   "learn": "o‘rganmoq",
   "recognise": "tanimoq",
   "patterns": "naqsh, andaza",
   "understand": "tushunmoq",
   "ideas": "g‘oya, fikr",
   "this": "bu",
   "illustrates": "ko‘rsatib bermoq",
   "what": "nima",
   "known": "ma’lum, taniqli",
   "campbell's": "Kempbell (familiya)",
   "law": "qonun",
   "named": "ism",
   "after": "keyin",
   "social": "ijtimoiy",
   "scientist": "olim",
   "donald": "Donald (ism)",
   "campbell": "Kempbell (familiya)",
   "quantitative": "miqdoriy",
   "indicator": "ko‘rsatkich",
   "decisions": "qaror",
   "subject": "fan, mavzu",
   "pressures": "bosim, stress",
   "distort": "buzmoq",
   "corrupt": "korrupsiyalashgan; poraxo‘r",
   "very": "juda",
   "processes": "jarayon",
   "intended": "niyat qilmoq",
   "monitor": "kuzatib bormoq",
   "also": "ham, shuningdek",
   "create": "yaratmoq",
   "intense": "kuchli, jadal",
   "stress": "stress, zo‘riqish",
   "spend": "sarflamoq",
   "years": "yil",
   "private": "shaxsiy, maxfiy",
   "tutoring": "repetitorlik",
   "often": "tez-tez",
   "cost": "turmoq (narxda) / narx",
   "their": "ularning",
   "families": "oila",
   "gives": "bermoq",
   "an": "bitta, bir (artikl)",
   "advantage": "ustunlik",
   "wealthier": "badavlat, boy",
   "partly": "qisman",
   "undermines": "putur yetkazmoq",
   "fairness": "adolatlilik",
   "supposed": "faraz qilmoq",
   "provide": "ta’minlamoq; bermoq",
   "some": "ba’zi; biroz",
   "concerns": "tashvish; tashvishga solmoq",
   "about": "haqida; taxminan",
   "student": "o‘quvchi, talaba",
   "well": "yaxshi",
   "being": "bo‘layotgan",
   "become": "bo‘lib qolmoq",
   "major": "asosiy; mutaxassislik",
   "public": "jamoatchilik; ommaviy",
   "issue": "masala; muammo",
   "moreover": "bundan tashqari",
   "inevitably": "muqarrar ravishda",
   "measure": "o‘lchamoq",
   "only": "faqat",
   "part": "qism",
   "matters": "ahamiyatga ega bo‘lmoq",
   "multiple": "ko‘p; bir nechta",
   "choice": "tanlov",
   "assess": "baholamoq",
   "knowledge": "bilim",
   "reasoning": "mulohaza yuritish",
   "efficiently": "samarali",
   "but": "lekin",
   "struggles": "kurashmoq",
   "capture": "qamrab olmoq",
   "creativity": "ijodkorlik, kreativlik",
   "collaboration": "hamkorlik",
   "perseverance": "qat’iyat",
   "out": "tashqariga",
   "extended": "kengaytirilgan",
   "project": "loyiha",
   "day": "kun",
   "affected": "ta’sir qilgan; zarar ko‘rgan",
   "by": "tomonidan; yonida",
   "illness": "kasallik",
   "anxiety": "tashvish",
   "luck": "omad",
   "interestingly": "qiziqarli",
   "world's": "dunyo",
   "admired": "qadrlanadigan",
   "rely": "tayanmoq",
   "relatively": "nisbatan",
   "little": "kichik; oz",
   "finland": "Finlandiya",
   "there": "u yerda; (there is/are) bor",
   "no": "yo‘q; hech",
   "until": "…gacha",
   "matriculation": "yakuniy (attestatsiya)",
   "examination": "imtihon",
   "end": "oxir",
   "upper": "yuqori",
   "secondary": "o‘rta (ta’lim)",
   "highly": "baland",
   "trained": "poyezd",
   "respected": "hurmat qilmoq / hurmat",
   "using": "ishlatmoq",
   "own": "o‘z",
   "classroom": "sinf xonasi",
   "methods": "usul",
   "finland's": "Finlandiya",
   "model": "model, nusxa",
   "closely": "yopmoq",
   "connected": "ulamoq",
   "its": "uning",
   "particular": "alohida; o‘ziga xos; talabchan",
   "culture": "madaniyat",
   "trust": "ishonmoq / ishonch",
   "easy": "oson",
   "copy": "nusxa ko‘chirmoq",
   "elsewhere": "boshqa joyda",
   "experts": "mutaxassis",
   "now": "hozir",
   "argue": "bahslashmoq",
   "how": "qanday; qancha",
   "suggestions": "taklif",
   "include": "o‘z ichiga olmoq",
   "combining": "birlashtirmoq",
   "with": "bilan",
   "coursework": "kurs ishi",
   "assessment": "baholash",
   "designing": "loyihalashtirmoq / dizayn",
   "require": "talab qilmoq, zarur bo‘lmoq",
   "explanation": "tushuntirish",
   "problem": "muammo",
   "solving": "hal qilmoq",
   "memorisation": "yod olish",
   "reducing": "kamaytirmoq",
   "individual": "alohida shaxs",
   "frequent": "tez-tez bo‘ladigan; muntazam",
   "low": "past",
   "quizzes": "qisqa test",
   "learning": "o‘rganmoq",
   "selection": "tanlov, saralash",
   "should": "…ishi kerak",
   "servants": "xizmatkor",
   "masters": "xo‘jayinlar"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "In South Korea, planes are grounded during the listening section of the College Scholastic Ability Test.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Supporters say objective tests can reduce favouritism.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Campbell's law says that indicators become more reliable when used for important decisions.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Finland has national standardised exams every year from primary school.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Private tutoring is banned in South Korea.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "What is \"teaching to the test\"?",
    "options": [
     "teaching students how to cheat",
     "concentrating on what appears in exams and neglecting other things",
     "testing teachers every year"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What do many experts now argue?",
    "options": [
     "Tests should be abolished.",
     "The question is not whether to test but how.",
     "Only teachers should assess students."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "High-stakes exams can give an advantage to ___ students who pay for tutoring.",
    "answer": "wealthier"
   },
   {
    "type": "gap",
    "q": "A multiple-choice exam struggles to capture creativity, collaboration and ___ .",
    "answer": "perseverance"
   },
   {
    "type": "gap",
    "q": "Tests should be servants of education, not its ___ .",
    "answer": "masters"
   }
  ],
  "length": 569
 },
 {
  "n": 9,
  "week": 3,
  "topic": "Environment",
  "title": "Empty nets: the problem of overfishing",
  "gapWords": 3,
  "text": [
   "For thousands of years, the ocean seemed inexhaustible. Fish were so plentiful in some places that early explorers described cod so thick off the coast of Newfoundland that they could be caught simply by lowering baskets into the water. Yet in 1992, the Canadian government was forced to close the northern cod fishery completely. After decades of industrial fishing, the population had collapsed to a tiny fraction of its former size. Around thirty thousand people lost their jobs almost overnight, and more than thirty years later, the cod have still not fully recovered.",
   "The story of the Grand Banks cod illustrates a global problem. According to the Food and Agriculture Organization of the United Nations, the proportion of the world's assessed fish stocks that are overfished — caught faster than they can reproduce — has risen from about ten percent in the 1970s to more than a third today. Most of the remaining stocks are fished at the maximum sustainable level, leaving little room for growth. Meanwhile, more than three billion people rely on fish and other aquatic foods for a significant share of their animal protein, and tens of millions of people depend on fishing for their livelihoods.",
   "Several factors drive overfishing. Modern fleets use powerful technology, including sonar to locate shoals, enormous nets and vessels that can freeze and process catches at sea, allowing them to fish far from home for months. Governments in many countries pay billions of dollars in subsidies, for example for fuel, which keep fleets operating even when they would otherwise be unprofitable. Illegal, unreported and unregulated fishing accounts for a substantial share of the global catch and undermines efforts to manage stocks. And because the high seas belong to no single country, there is a classic \"tragedy of the commons\": each fleet has an incentive to catch as much as possible before others do.",
   "Overfishing also harms entire marine ecosystems. Many fishing methods catch large numbers of unwanted animals, known as bycatch, including dolphins, turtles, seabirds and young fish, which are often thrown back dead. Bottom trawling, in which heavy nets are dragged across the seabed, can destroy coral, sponges and other habitats that take decades or centuries to grow. Removing large predatory fish can change food webs in unpredictable ways.",
   "The situation is not hopeless. Where fisheries are well managed, stocks have often recovered. Effective management typically involves setting scientific catch limits, monitoring catches, restricting fishing in breeding areas and seasons, and giving fishers secure rights so that they have a long-term interest in conservation. Marine protected areas, where fishing is limited or banned, can allow populations to recover and spill over into surrounding waters. In 2022, nearly two hundred countries agreed, under the Kunming–Montreal Global Biodiversity Framework, to protect thirty percent of the world's land and oceans by 2030. In the same year, members of the World Trade Organization agreed to ban some of the most harmful fishing subsidies, although the deal still needed to be ratified.",
   "Consumers can play a role too: choosing fish from well-managed sources, often identified by certification labels such as that of the Marine Stewardship Council; eating a wider range of species rather than only the most popular; and avoiding species known to be overfished. Aquaculture, or fish farming, now supplies about half of the fish eaten worldwide and could reduce pressure on wild stocks, but it brings its own problems, including pollution, disease and the use of wild fish as feed.",
   "The fate of the northern cod is a warning. The ocean is vast, but it is not limitless, and once a fishery collapses, recovery can take generations."
  ],
  "words": [
   {
    "en": "overfishing",
    "uz": "haddan tashqari baliq ovlash"
   },
   {
    "en": "inexhaustible",
    "uz": "tuganmas"
   },
   {
    "en": "plentiful",
    "uz": "mo‘l-ko‘l"
   },
   {
    "en": "cod",
    "uz": "treska (baliq)"
   },
   {
    "en": "fishery",
    "uz": "baliqchilik xo‘jaligi"
   },
   {
    "en": "fraction",
    "uz": "ulush, kichik qism"
   },
   {
    "en": "overnight",
    "uz": "bir kechada"
   },
   {
    "en": "stock",
    "uz": "zaxira (baliq populyatsiyasi)"
   },
   {
    "en": "reproduce",
    "uz": "ko‘paymoq"
   },
   {
    "en": "sustainable",
    "uz": "barqaror"
   },
   {
    "en": "aquatic",
    "uz": "suvda yashovchi"
   },
   {
    "en": "livelihood",
    "uz": "tirikchilik"
   },
   {
    "en": "fleet",
    "uz": "flot (kemalar)"
   },
   {
    "en": "sonar",
    "uz": "sonar"
   },
   {
    "en": "shoal",
    "uz": "baliq galasi"
   },
   {
    "en": "vessel",
    "uz": "kema"
   },
   {
    "en": "subsidy",
    "uz": "subsidiya"
   },
   {
    "en": "unprofitable",
    "uz": "foydasiz"
   },
   {
    "en": "unregulated",
    "uz": "tartibga solinmagan"
   },
   {
    "en": "high seas",
    "uz": "ochiq dengiz"
   },
   {
    "en": "tragedy of the commons",
    "uz": "umumiy mulk fojiasi"
   },
   {
    "en": "marine",
    "uz": "dengizga oid"
   },
   {
    "en": "bycatch",
    "uz": "tasodifiy ov"
   },
   {
    "en": "bottom trawling",
    "uz": "tubdan trol bilan ovlash"
   },
   {
    "en": "coral",
    "uz": "marjon (korall)"
   },
   {
    "en": "habitat",
    "uz": "yashash joyi"
   },
   {
    "en": "food web",
    "uz": "oziq-ovqat zanjiri tarmog‘i"
   },
   {
    "en": "breeding",
    "uz": "ko‘payish"
   },
   {
    "en": "spill over",
    "uz": "toshib o‘tmoq"
   },
   {
    "en": "framework",
    "uz": "asos, tizim"
   },
   {
    "en": "ratify",
    "uz": "ratifikatsiya qilmoq"
   },
   {
    "en": "certification",
    "uz": "sertifikatlash"
   },
   {
    "en": "aquaculture",
    "uz": "akvakultura (baliq yetishtirish)"
   },
   {
    "en": "fate",
    "uz": "taqdir"
   },
   {
    "en": "limitless",
    "uz": "cheksiz"
   }
  ],
  "marks": [
   {
    "f": "tragedy of the commons",
    "uz": "umumiy mulk fojiasi",
    "en": "tragedy of the commons"
   },
   {
    "f": "bottom trawling",
    "uz": "tubdan trol bilan ovlash",
    "en": "bottom trawling"
   },
   {
    "f": "inexhaustible",
    "uz": "tuganmas",
    "en": "inexhaustible"
   },
   {
    "f": "certification",
    "uz": "sertifikatlash",
    "en": "certification"
   },
   {
    "f": "unprofitable",
    "uz": "foydasiz",
    "en": "unprofitable"
   },
   {
    "f": "overfishing",
    "uz": "haddan tashqari baliq ovlash",
    "en": "overfishing"
   },
   {
    "f": "sustainable",
    "uz": "barqaror",
    "en": "sustainable"
   },
   {
    "f": "livelihoods",
    "uz": "tirikchilik",
    "en": "livelihood"
   },
   {
    "f": "unregulated",
    "uz": "tartibga solinmagan",
    "en": "unregulated"
   },
   {
    "f": "aquaculture",
    "uz": "akvakultura (baliq yetishtirish)",
    "en": "aquaculture"
   },
   {
    "f": "spill over",
    "uz": "toshib o‘tmoq",
    "en": "spill over"
   },
   {
    "f": "plentiful",
    "uz": "mo‘l-ko‘l",
    "en": "plentiful"
   },
   {
    "f": "fisheries",
    "uz": "baliqchilik xo‘jaligi",
    "en": "fishery"
   },
   {
    "f": "overnight",
    "uz": "bir kechada",
    "en": "overnight"
   },
   {
    "f": "reproduce",
    "uz": "ko‘paymoq",
    "en": "reproduce"
   },
   {
    "f": "subsidies",
    "uz": "subsidiya",
    "en": "subsidy"
   },
   {
    "f": "high seas",
    "uz": "ochiq dengiz",
    "en": "high seas"
   },
   {
    "f": "food webs",
    "uz": "oziq-ovqat zanjiri tarmog‘i",
    "en": "food web"
   },
   {
    "f": "framework",
    "uz": "asos, tizim",
    "en": "framework"
   },
   {
    "f": "limitless",
    "uz": "cheksiz",
    "en": "limitless"
   },
   {
    "f": "fraction",
    "uz": "ulush, kichik qism",
    "en": "fraction"
   },
   {
    "f": "habitats",
    "uz": "yashash joyi",
    "en": "habitat"
   },
   {
    "f": "breeding",
    "uz": "ko‘payish",
    "en": "breeding"
   },
   {
    "f": "ratified",
    "uz": "ratifikatsiya qilmoq",
    "en": "ratify"
   },
   {
    "f": "fishery",
    "uz": "baliqchilik xo‘jaligi",
    "en": "fishery"
   },
   {
    "f": "aquatic",
    "uz": "suvda yashovchi",
    "en": "aquatic"
   },
   {
    "f": "vessels",
    "uz": "kema",
    "en": "vessel"
   },
   {
    "f": "bycatch",
    "uz": "tasodifiy ov",
    "en": "bycatch"
   },
   {
    "f": "stocks",
    "uz": "zaxira (baliq populyatsiyasi)",
    "en": "stock"
   },
   {
    "f": "fleets",
    "uz": "flot (kemalar)",
    "en": "fleet"
   },
   {
    "f": "shoals",
    "uz": "baliq galasi",
    "en": "shoal"
   },
   {
    "f": "marine",
    "uz": "dengizga oid",
    "en": "marine"
   },
   {
    "f": "fleet",
    "uz": "flot (kemalar)",
    "en": "fleet"
   },
   {
    "f": "sonar",
    "uz": "sonar",
    "en": "sonar"
   },
   {
    "f": "coral",
    "uz": "marjon (korall)",
    "en": "coral"
   },
   {
    "f": "fate",
    "uz": "taqdir",
    "en": "fate"
   },
   {
    "f": "cod",
    "uz": "treska (baliq)",
    "en": "cod"
   }
  ],
  "ideas": [
   {
    "label": "Warning",
    "text": "the Grand Banks cod collapse (1992) — about 30,000 jobs lost, still not recovered."
   },
   {
    "label": "Scale",
    "text": "more than a third of assessed stocks are overfished; over 3 billion people rely on aquatic food."
   },
   {
    "label": "Causes",
    "text": "powerful fleets, subsidies, illegal fishing, the tragedy of the commons; bycatch and bottom trawling harm ecosystems."
   },
   {
    "label": "Solutions",
    "text": "scientific catch limits, marine protected areas (30% by 2030), WTO subsidy deal, certified fish, careful aquaculture."
   }
  ],
  "gloss": {
   "for": "uchun",
   "thousands": "ming",
   "of": "…ning",
   "years": "yil",
   "the": "(aniq artikl)",
   "ocean": "okean",
   "seemed": "ko‘rinmoq",
   "inexhaustible": "tuganmas",
   "fish": "baliq",
   "were": "edi",
   "so": "shuning uchun; shunday",
   "plentiful": "mo‘l-ko‘l",
   "in": "…da, ichida",
   "some": "ba’zi; biroz",
   "places": "joy",
   "that": "u; bu; …ki",
   "early": "erta",
   "explorers": "tadqiqotchi",
   "described": "tasvirlamoq",
   "cod": "treska (baliq)",
   "thick": "qalin",
   "off": "(o‘chiq)",
   "coast": "sohil",
   "newfoundland": "Nyufaundlend",
   "they": "ular",
   "could": "…a olardi",
   "be": "bo‘lmoq (…dir)",
   "caught": "tutdi; yuqtirdi (kasallik)",
   "simply": "oddiygina",
   "by": "tomonidan; yonida",
   "lowering": "pasaytirmoq; pastki",
   "baskets": "savat",
   "into": "ichiga",
   "water": "suv",
   "yet": "hali; ammo",
   "canadian": "kanadalik",
   "government": "hukumat",
   "was": "edi",
   "forced": "majburlamoq",
   "to": "…ga",
   "close": "yopmoq",
   "northern": "shimoliy",
   "fishery": "baliqchilik xo‘jaligi",
   "completely": "butunlay",
   "after": "keyin",
   "decades": "o‘n yillik",
   "industrial": "sanoat",
   "fishing": "baliq ovlash",
   "population": "aholi",
   "had": "ega edi",
   "collapsed": "qulamoq",
   "a": "bitta, bir (artikl)",
   "tiny": "juda kichik",
   "fraction": "ulush, kichik qism",
   "its": "uning",
   "former": "sobiq",
   "size": "o‘lcham",
   "around": "atrofida",
   "thirty": "o‘ttiz",
   "thousand": "ming",
   "people": "odamlar",
   "lost": "yo‘qotdi; adashgan",
   "their": "ularning",
   "jobs": "ish",
   "almost": "deyarli",
   "overnight": "bir kechada",
   "and": "va",
   "more": "ko‘proq",
   "than": "…dan (ko‘ra)",
   "later": "keyinroq",
   "have": "ega bo‘lmoq",
   "still": "hali ham",
   "not": "emas",
   "fully": "to‘liq",
   "recovered": "tuzalmoq, tiklanmoq",
   "story": "hikoya",
   "grand": "ulug‘vor, katta",
   "banks": "bank",
   "illustrates": "tasvirlamoq, misol bilan tushuntirmoq",
   "global": "global, dunyo miqyosidagi",
   "problem": "muammo",
   "according": "(according to — …ga ko‘ra)",
   "food": "ovqat",
   "agriculture": "qishloq xo‘jaligi",
   "organization": "tashkilot",
   "united": "birlashgan",
   "nations": "millat",
   "proportion": "nisbat, ulush",
   "world's": "dunyo",
   "assessed": "baholamoq",
   "stocks": "zaxira (baliq populyatsiyasi)",
   "are": "bo‘lmoq (…dir)",
   "overfished": "haddan tashqari ovlangan",
   "faster": "tez",
   "can": "…a olmoq",
   "reproduce": "ko‘paymoq",
   "has": "ega bo‘lmoq",
   "risen": "oshgan, ko‘tarilgan",
   "from": "…dan",
   "about": "haqida; taxminan",
   "ten": "o‘n",
   "percent": "foiz",
   "s": "(1990s — 1990-yillar)",
   "third": "uchinchi",
   "today": "bugun",
   "most": "eng ko‘p; ko‘pchilik",
   "remaining": "qolmoq",
   "fished": "baliq",
   "at": "…da",
   "maximum": "maksimal, eng yuqori",
   "sustainable": "barqaror",
   "level": "daraja",
   "leaving": "qoldirmoq; ketmoq",
   "little": "kichik; oz",
   "room": "xona",
   "growth": "o‘sish",
   "meanwhile": "shu orada",
   "three": "uch",
   "billion": "milliard",
   "rely": "tayanmoq",
   "on": "…da, ustida",
   "other": "boshqa",
   "aquatic": "suvda yashovchi",
   "foods": "ovqat",
   "significant": "muhim, sezilarli",
   "share": "bo‘lishmoq",
   "animal": "hayvon",
   "protein": "oqsil",
   "tens": "o‘n",
   "millions": "million",
   "depend": "bog‘liq bo‘lmoq",
   "livelihoods": "tirikchilik",
   "several": "bir nechta",
   "factors": "omil",
   "drive": "(mashina) haydamoq",
   "overfishing": "haddan tashqari baliq ovlash",
   "modern": "zamonaviy",
   "fleets": "flot (kemalar)",
   "use": "ishlatmoq",
   "powerful": "kuchli",
   "technology": "texnologiya",
   "including": "o‘z ichiga olmoq",
   "sonar": "sonar",
   "locate": "joylashtirmoq, topmoq",
   "shoals": "baliq galasi",
   "enormous": "ulkan",
   "nets": "to‘r",
   "vessels": "kema",
   "freeze": "muzlamoq",
   "process": "jarayon",
   "catches": "tutmoq, ushlamoq",
   "sea": "dengiz",
   "allowing": "ruxsat bermoq",
   "them": "ularni",
   "far": "uzoq",
   "home": "uy",
   "months": "oy",
   "governments": "hukumat",
   "many": "ko‘p",
   "countries": "mamlakat",
   "pay": "to‘lamoq",
   "billions": "milliard",
   "dollars": "dollar",
   "subsidies": "subsidiya",
   "example": "misol",
   "fuel": "yoqilg‘i",
   "which": "qaysi",
   "keep": "saqlamoq",
   "operating": "boshqarmoq, ishlatmoq",
   "even": "hatto",
   "when": "qachon; …ganda",
   "would": "…ardi",
   "otherwise": "aks holda",
   "unprofitable": "foydasiz",
   "illegal": "noqonuniy",
   "unreported": "qayd etilmagan",
   "unregulated": "tartibga solinmagan",
   "accounts": "hisob",
   "substantial": "sezilarli; ancha katta",
   "catch": "tutmoq, ushlamoq",
   "undermines": "buzmoq; zaiflashtirmoq",
   "efforts": "harakat, zahmat",
   "manage": "boshqarmoq",
   "because": "chunki",
   "high": "baland",
   "seas": "dengiz",
   "belong": "tegishli bo‘lmoq",
   "no": "yo‘q; hech",
   "single": "bitta, yagona",
   "country": "mamlakat",
   "there": "u yerda; (there is/are) bor",
   "is": "bo‘lmoq (…dir)",
   "classic": "mumtoz, klassik",
   "tragedy": "fojia",
   "commons": "umumiy mulk",
   "each": "har bir",
   "fleet": "flot (kemalar)",
   "an": "bitta, bir (artikl)",
   "incentive": "rag‘bat; undov",
   "as": "…dek; sifatida",
   "much": "ko‘p",
   "possible": "mumkin",
   "before": "oldin",
   "others": "boshqa",
   "do": "qilmoq",
   "also": "ham, shuningdek",
   "harms": "zarar",
   "entire": "butun",
   "marine": "dengizga oid",
   "ecosystems": "ekotizim",
   "methods": "usul",
   "large": "katta",
   "numbers": "raqam; son",
   "unwanted": "keraksiz",
   "animals": "hayvon",
   "known": "ma’lum, taniqli",
   "bycatch": "tasodifiy ov",
   "dolphins": "delfin",
   "turtles": "toshbaqalar",
   "seabirds": "dengiz qushi",
   "young": "yosh",
   "often": "tez-tez",
   "thrown": "tashlangan",
   "back": "orqaga; qaytib",
   "dead": "o‘lik",
   "bottom": "tub",
   "trawling": "trol bilan ovlash",
   "heavy": "og‘ir",
   "dragged": "sudramoq",
   "across": "bo‘ylab",
   "seabed": "dengiz tubi",
   "destroy": "vayron qilmoq",
   "coral": "marjon (korall)",
   "sponges": "dengiz gubkalari",
   "habitats": "yashash joyi",
   "take": "olmoq",
   "or": "yoki",
   "centuries": "asr",
   "grow": "o‘smoq",
   "removing": "olib tashlamoq",
   "predatory": "yirtqich",
   "change": "o‘zgarmoq; o‘zgarish",
   "webs": "to‘r; internet",
   "unpredictable": "oldindan aytib bo‘lmaydigan",
   "ways": "yo‘l; usul",
   "situation": "vaziyat, holat",
   "hopeless": "umidsiz",
   "where": "qayerda",
   "fisheries": "baliqchilik xo‘jaligi",
   "well": "yaxshi",
   "managed": "boshqarmoq",
   "effective": "samarali",
   "management": "boshqaruv",
   "typically": "odatiy, tipik",
   "involves": "o‘z ichiga olmoq, jalb qilmoq",
   "setting": "qo‘ymoq; to‘plam",
   "scientific": "ilmiy",
   "limits": "cheklamoq / chegara",
   "monitoring": "kuzatib bormoq",
   "restricting": "cheklamoq",
   "breeding": "ko‘payish",
   "areas": "hudud, mintaqa",
   "seasons": "fasl; mavsum",
   "giving": "bermoq",
   "fishers": "baliqchilar",
   "secure": "xavfsiz",
   "rights": "huquqlar",
   "long": "uzun; uzoq",
   "term": "muddat",
   "interest": "qiziqtirmoq / qiziqish",
   "conservation": "muhofaza qilish",
   "protected": "himoya qilmoq",
   "limited": "cheklamoq / chegara",
   "banned": "taqiqlamoq",
   "allow": "ruxsat bermoq",
   "populations": "aholi",
   "recover": "tuzalmoq, tiklanmoq",
   "spill": "to‘kib yubormoq",
   "over": "ustida; …dan ortiq",
   "surrounding": "o‘rab olmoq",
   "waters": "suv",
   "nearly": "deyarli",
   "two": "ikki",
   "hundred": "yuz",
   "agreed": "rozi bo‘lmoq",
   "under": "ostida",
   "kunming": "Kunming",
   "montreal": "Monreal",
   "biodiversity": "biologik xilma-xillik",
   "framework": "asos, tizim",
   "protect": "himoya qilmoq",
   "land": "yer, quruqlik",
   "oceans": "okean",
   "same": "bir xil",
   "year": "yil",
   "members": "a’zo",
   "world": "dunyo",
   "trade": "savdo qilmoq",
   "ban": "taqiqlamoq",
   "harmful": "zararli",
   "although": "garchi",
   "deal": "bitim; muomala qilmoq",
   "needed": "kerak bo‘lmoq",
   "ratified": "ratifikatsiya qilmoq",
   "consumers": "iste’molchi",
   "play": "o‘ynamoq",
   "role": "rol; vazifa",
   "too": "ham; juda (ortiqcha)",
   "choosing": "tanlamoq",
   "sources": "manba",
   "identified": "aniqlamoq",
   "certification": "sertifikatlash",
   "labels": "yorliq",
   "such": "shunday",
   "stewardship": "boshqaruv, g‘amxo‘rlik",
   "council": "kengash",
   "eating": "yemoq",
   "wider": "engli; keng",
   "range": "diapazon; qator",
   "species": "tur (biologik)",
   "rather": "ancha; afzal ko‘rmoq",
   "only": "faqat",
   "popular": "mashhur, sevimli",
   "avoiding": "qochmoq, oldini olmoq",
   "aquaculture": "akvakultura (baliq yetishtirish)",
   "farming": "ferma",
   "now": "hozir",
   "supplies": "zaxiralar, ta’minot",
   "half": "yarim",
   "eaten": "yeyilgan",
   "worldwide": "butun dunyo bo‘ylab",
   "reduce": "kamaytirmoq",
   "pressure": "bosim, stress",
   "wild": "yovvoyi",
   "but": "lekin",
   "it": "u (narsa)",
   "brings": "olib kelmoq",
   "own": "o‘z",
   "problems": "muammo",
   "pollution": "ifloslanish",
   "disease": "kasallik (tibbiy)",
   "feed": "oziqlantirmoq",
   "fate": "taqdir",
   "warning": "ogohlantirmoq",
   "vast": "ulkan; keng",
   "limitless": "cheksiz",
   "once": "bir marta",
   "collapses": "qulamoq",
   "recovery": "sog‘ayish",
   "generations": "avlod"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Canada closed the northern cod fishery in 1992.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "The northern cod have fully recovered.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "About ten percent of assessed stocks were overfished in the 1970s.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Aquaculture supplies about half of the fish eaten worldwide.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Most bycatch animals survive after being thrown back.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "What is the \"tragedy of the commons\" in fishing?",
    "options": [
     "Fish are too expensive.",
     "Each fleet has an incentive to catch as much as possible before others do.",
     "Fishers share their catch."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What did members of the World Trade Organization agree in 2022?",
    "options": [
     "to ban all fishing",
     "to ban some of the most harmful fishing subsidies",
     "to protect thirty percent of the oceans"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Heavy nets dragged across the seabed are called bottom ___ .",
    "answer": "trawling"
   },
   {
    "type": "gap",
    "q": "Marine protected areas allow populations to recover and spill over into ___ waters.",
    "answer": "surrounding"
   },
   {
    "type": "gap",
    "q": "Once a fishery collapses, recovery can take ___ .",
    "answer": "generations"
   }
  ],
  "length": 601
 },
 {
  "n": 10,
  "week": 4,
  "topic": "Technology",
  "title": "The face as a password",
  "gapWords": 3,
  "text": [
   "Not long ago, facial recognition seemed like science fiction. Today, millions of people unlock their phones with a glance, pass through airport gates without showing a boarding pass and tag friends automatically in photos. Behind these conveniences lies a powerful technology: software that maps the geometry of a face — the distance between the eyes, the shape of the jaw, the contours of the cheekbones — and compares it with stored images to verify or identify a person.",
   "It is important to distinguish between two uses. Verification is one-to-one: the system checks whether you are who you claim to be, as when a phone compares your face with the one you registered. Identification is one-to-many: the system compares a face with a large database to find out who someone is, as when police search for a suspect in a crowd. The second use raises far more serious concerns.",
   "Supporters argue that facial recognition can make society safer and more efficient. Police forces have used it to identify suspects, find missing children and detect people using false identities. Airports and border controls can process passengers faster. Banks can use it to prevent fraud. In some cases, it has helped to solve serious crimes that might otherwise have remained unsolved.",
   "Critics, however, raise three main objections. The first is accuracy and bias. In 2018, a widely cited study called Gender Shades tested commercial facial analysis systems and found that they misclassified the gender of darker-skinned women far more often than that of lighter-skinned men — error rates of up to about one in three compared with less than one in a hundred. Developers have since improved their systems, and the best algorithms are now extremely accurate in ideal conditions. But performance can still drop with poor lighting, low-quality images or unusual angles, and even a small error rate can produce many false matches when millions of faces are scanned. Several people in the United States are known to have been wrongly arrested after facial recognition matches, in cases where officers relied on the technology without sufficient further investigation.",
   "The second objection concerns privacy. Unlike a password, a face cannot be changed if it is stolen, and unlike fingerprints, it can be captured from a distance without a person's knowledge or consent. Some companies have collected billions of images from social media to build searchable databases, prompting legal action and fines in several countries. The third objection is about power. Critics warn that widespread real-time surveillance could allow governments to track people's movements, identify protesters and discourage free expression, changing the relationship between citizens and the state.",
   "Societies have responded in different ways. Several American cities, beginning with San Francisco in 2019, banned their own agencies from using facial recognition. The European Union's Artificial Intelligence Act, adopted in 2024, prohibits the use of real-time remote biometric identification in publicly accessible spaces for law enforcement, with narrow exceptions such as searching for victims of kidnapping or preventing an imminent terrorist attack, and classifies many other uses as high-risk, subject to strict requirements. Other countries have embraced the technology much more widely, deploying it in public transport, schools and city streets.",
   "The debate is unlikely to disappear, because both sides are defending real values: safety and convenience on one side, privacy and freedom on the other. Many experts argue that the key questions are not technical but political. Who is allowed to use the technology, for what purposes, with what oversight, and how can people challenge mistakes? Answering these questions democratically, before the technology becomes too widespread to control, may be one of the important challenges of the coming decade."
  ],
  "words": [
   {
    "en": "facial recognition",
    "uz": "yuzni tanib olish"
   },
   {
    "en": "glance",
    "uz": "bir qarash"
   },
   {
    "en": "boarding pass",
    "uz": "bortga chiqish taloni"
   },
   {
    "en": "tag",
    "uz": "belgilamoq"
   },
   {
    "en": "geometry",
    "uz": "geometriya"
   },
   {
    "en": "jaw",
    "uz": "jag‘"
   },
   {
    "en": "contour",
    "uz": "kontur, chiziq"
   },
   {
    "en": "cheekbone",
    "uz": "yonoq suyagi"
   },
   {
    "en": "verify",
    "uz": "tasdiqlamoq"
   },
   {
    "en": "verification",
    "uz": "tasdiqlash"
   },
   {
    "en": "border control",
    "uz": "chegara nazorati"
   },
   {
    "en": "bias",
    "uz": "tarafkashlik"
   },
   {
    "en": "commercial",
    "uz": "tijoriy"
   },
   {
    "en": "misclassify",
    "uz": "noto‘g‘ri tasniflamoq"
   },
   {
    "en": "angle",
    "uz": "burchak"
   },
   {
    "en": "false match",
    "uz": "noto‘g‘ri moslik"
   },
   {
    "en": "sufficient",
    "uz": "yetarli"
   },
   {
    "en": "fingerprint",
    "uz": "barmoq izi"
   },
   {
    "en": "prompt",
    "uz": "sabab bo‘lmoq"
   },
   {
    "en": "real-time",
    "uz": "real vaqtda"
   },
   {
    "en": "surveillance",
    "uz": "kuzatuv"
   },
   {
    "en": "protester",
    "uz": "namoyishchi"
   },
   {
    "en": "expression",
    "uz": "ifoda (so‘z erkinligi)"
   },
   {
    "en": "prohibit",
    "uz": "taqiqlamoq"
   },
   {
    "en": "biometric",
    "uz": "biometrik"
   },
   {
    "en": "kidnapping",
    "uz": "odam o‘g‘irlash"
   },
   {
    "en": "imminent",
    "uz": "yaqinlashib kelayotgan"
   },
   {
    "en": "embrace",
    "uz": "qabul qilmoq"
   },
   {
    "en": "deploy",
    "uz": "joriy etmoq"
   },
   {
    "en": "oversight",
    "uz": "nazorat"
   },
   {
    "en": "democratically",
    "uz": "demokratik yo‘l bilan"
   }
  ],
  "marks": [
   {
    "f": "facial recognition",
    "uz": "yuzni tanib olish",
    "en": "facial recognition"
   },
   {
    "f": "border controls",
    "uz": "chegara nazorati",
    "en": "border control"
   },
   {
    "f": "democratically",
    "uz": "demokratik yo‘l bilan",
    "en": "democratically"
   },
   {
    "f": "boarding pass",
    "uz": "bortga chiqish taloni",
    "en": "boarding pass"
   },
   {
    "f": "misclassified",
    "uz": "noto‘g‘ri tasniflamoq",
    "en": "misclassify"
   },
   {
    "f": "false matches",
    "uz": "noto‘g‘ri moslik",
    "en": "false match"
   },
   {
    "f": "verification",
    "uz": "tasdiqlash",
    "en": "verification"
   },
   {
    "f": "fingerprints",
    "uz": "barmoq izi",
    "en": "fingerprint"
   },
   {
    "f": "surveillance",
    "uz": "kuzatuv",
    "en": "surveillance"
   },
   {
    "f": "cheekbones",
    "uz": "yonoq suyagi",
    "en": "cheekbone"
   },
   {
    "f": "commercial",
    "uz": "tijoriy",
    "en": "commercial"
   },
   {
    "f": "sufficient",
    "uz": "yetarli",
    "en": "sufficient"
   },
   {
    "f": "protesters",
    "uz": "namoyishchi",
    "en": "protester"
   },
   {
    "f": "expression",
    "uz": "ifoda (so‘z erkinligi)",
    "en": "expression"
   },
   {
    "f": "kidnapping",
    "uz": "odam o‘g‘irlash",
    "en": "kidnapping"
   },
   {
    "f": "prompting",
    "uz": "sabab bo‘lmoq",
    "en": "prompt"
   },
   {
    "f": "real-time",
    "uz": "real vaqtda",
    "en": "real-time"
   },
   {
    "f": "prohibits",
    "uz": "taqiqlamoq",
    "en": "prohibit"
   },
   {
    "f": "biometric",
    "uz": "biometrik",
    "en": "biometric"
   },
   {
    "f": "deploying",
    "uz": "joriy etmoq",
    "en": "deploy"
   },
   {
    "f": "oversight",
    "uz": "nazorat",
    "en": "oversight"
   },
   {
    "f": "geometry",
    "uz": "geometriya",
    "en": "geometry"
   },
   {
    "f": "contours",
    "uz": "kontur, chiziq",
    "en": "contour"
   },
   {
    "f": "imminent",
    "uz": "yaqinlashib kelayotgan",
    "en": "imminent"
   },
   {
    "f": "embraced",
    "uz": "qabul qilmoq",
    "en": "embrace"
   },
   {
    "f": "glance",
    "uz": "bir qarash",
    "en": "glance"
   },
   {
    "f": "verify",
    "uz": "tasdiqlamoq",
    "en": "verify"
   },
   {
    "f": "angles",
    "uz": "burchak",
    "en": "angle"
   },
   {
    "f": "bias",
    "uz": "tarafkashlik",
    "en": "bias"
   },
   {
    "f": "tag",
    "uz": "belgilamoq",
    "en": "tag"
   },
   {
    "f": "jaw",
    "uz": "jag‘",
    "en": "jaw"
   }
  ],
  "ideas": [
   {
    "label": "How",
    "text": "software maps facial geometry; verification (one-to-one) versus identification (one-to-many)."
   },
   {
    "label": "Benefits",
    "text": "identifying suspects and missing children, faster borders, fraud prevention."
   },
   {
    "label": "Concerns",
    "text": "bias and errors (Gender Shades, 2018; wrongful arrests), privacy (a face cannot be changed), surveillance power."
   },
   {
    "label": "Responses",
    "text": "city bans (San Francisco, 2019), the EU AI Act (2024); key questions are political — who, why, oversight, appeals."
   }
  ],
  "gloss": {
   "not": "emas",
   "long": "uzun; uzoq",
   "ago": "oldin",
   "facial": "yuzga oid",
   "recognition": "tan olish, e’tirof",
   "seemed": "ko‘rinmoq",
   "like": "kabi; yoqtirmoq",
   "science": "fan",
   "fiction": "badiiy adabiyot",
   "today": "bugun",
   "millions": "million",
   "of": "…ning",
   "people": "odamlar",
   "unlock": "qulfdan chiqarmoq",
   "their": "ularning",
   "phones": "telefon",
   "with": "bilan",
   "a": "bitta, bir (artikl)",
   "glance": "bir qarash",
   "pass": "(imtihondan) o‘tmoq",
   "through": "orqali",
   "airport": "aeroport",
   "gates": "darvoza",
   "without": "…siz",
   "showing": "ko‘rsatmoq",
   "boarding": "bortga chiqish",
   "and": "va",
   "tag": "belgilamoq",
   "friends": "do‘st",
   "automatically": "avtomatik ravishda",
   "in": "…da, ichida",
   "photos": "surat",
   "behind": "orqasida",
   "these": "bular",
   "conveniences": "qulaylik",
   "lies": "joylashgan; yolg‘onlar",
   "powerful": "kuchli",
   "technology": "texnologiya",
   "software": "dasturiy ta’minot",
   "that": "u; bu; …ki",
   "maps": "xarita",
   "the": "(aniq artikl)",
   "geometry": "geometriya",
   "face": "yuz; duch kelmoq",
   "distance": "masofa",
   "between": "orasida",
   "eyes": "ko‘z",
   "shape": "shakl",
   "jaw": "jag‘",
   "contours": "kontur, chiziq",
   "cheekbones": "yonoq suyagi",
   "compares": "solishtirmoq",
   "it": "u (narsa)",
   "stored": "do‘kon; saqlamoq",
   "images": "rasm, tasvir",
   "to": "…ga",
   "verify": "tasdiqlamoq",
   "or": "yoki",
   "identify": "aniqlamoq",
   "person": "odam, shaxs",
   "is": "bo‘lmoq (…dir)",
   "important": "muhim",
   "distinguish": "farqlamoq",
   "two": "ikki",
   "uses": "ishlatmoq",
   "verification": "tasdiqlash",
   "one": "bir",
   "system": "tizim",
   "checks": "tekshirmoq",
   "whether": "...mi yoki yo‘qmi",
   "you": "sen, siz",
   "are": "bo‘lmoq (…dir)",
   "who": "kim",
   "claim": "da’vo qilmoq",
   "be": "bo‘lmoq (…dir)",
   "as": "…dek; sifatida",
   "when": "qachon; …ganda",
   "phone": "telefon",
   "your": "sening, sizning",
   "registered": "ro‘yxatdan o‘tkazmoq",
   "identification": "tanib olish",
   "many": "ko‘p",
   "large": "katta",
   "database": "ma’lumotlar bazasi",
   "find": "topmoq",
   "out": "tashqariga",
   "someone": "kimdir",
   "police": "politsiya",
   "search": "qidirmoq / qidiruv",
   "for": "uchun",
   "suspect": "gumon qilinuvchi",
   "crowd": "olomon",
   "second": "ikkinchi; soniya",
   "use": "ishlatmoq",
   "raises": "ko‘tarmoq, oshirmoq",
   "far": "uzoq",
   "more": "ko‘proq",
   "serious": "jiddiy",
   "concerns": "tashvish; tashvishga solmoq",
   "supporters": "tarafdor",
   "argue": "bahslashmoq",
   "can": "…a olmoq",
   "make": "qilmoq, yasamoq",
   "society": "jamiyat",
   "safer": "xavfsiz",
   "efficient": "samarali",
   "forces": "majburlamoq",
   "have": "ega bo‘lmoq",
   "used": "ishlatmoq",
   "suspects": "gumon qilinuvchi",
   "missing": "o‘tkazib yubormoq",
   "children": "bolalar",
   "detect": "aniqlamoq",
   "using": "ishlatmoq",
   "false": "yolg‘on, noto‘g‘ri",
   "identities": "o‘zlik; o‘ziga xoslik",
   "airports": "aeroport",
   "border": "chegara",
   "controls": "nazorat",
   "process": "jarayon",
   "passengers": "yo‘lovchi",
   "faster": "tez",
   "banks": "bank",
   "prevent": "oldini olmoq",
   "fraud": "firibgarlik; aldov",
   "some": "ba’zi; biroz",
   "cases": "holatlar",
   "has": "ega bo‘lmoq",
   "helped": "yordam bermoq; yordam",
   "solve": "hal qilmoq",
   "crimes": "jinoyat",
   "might": "…ishi mumkin",
   "otherwise": "aks holda",
   "remained": "qolmoq",
   "unsolved": "ochilmagan",
   "critics": "tanqidchi",
   "however": "biroq",
   "raise": "ko‘tarmoq, oshirmoq",
   "three": "uch",
   "main": "asosiy",
   "objections": "e’tiroz",
   "first": "birinchi; avval",
   "accuracy": "aniqlik",
   "bias": "tarafkashlik",
   "widely": "engli; keng",
   "cited": "keltirilgan, iqtibos qilingan",
   "study": "o‘qimoq; tadqiqot",
   "called": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "gender": "jins",
   "shades": "soya",
   "tested": "test, sinov",
   "commercial": "tijoriy",
   "analysis": "tahlil",
   "systems": "tizim",
   "found": "topdi",
   "they": "ular",
   "misclassified": "noto‘g‘ri tasniflamoq",
   "darker": "qorong‘i",
   "skinned": "teri",
   "women": "ayollar",
   "often": "tez-tez",
   "than": "…dan (ko‘ra)",
   "lighter": "yorug‘; yengil",
   "men": "erkaklar",
   "error": "xato",
   "rates": "sur’at; tezlik",
   "up": "yuqoriga",
   "about": "haqida; taxminan",
   "compared": "solishtirmoq",
   "less": "kamroq",
   "hundred": "yuz",
   "developers": "ishlab chiqaruvchi, dasturchi",
   "since": "…dan beri",
   "improved": "yaxshilamoq",
   "best": "eng yaxshi",
   "algorithms": "algoritm",
   "now": "hozir",
   "extremely": "juda, haddan tashqari",
   "accurate": "aniq",
   "ideal": "ideal, mukammal",
   "conditions": "holat; shart",
   "but": "lekin",
   "performance": "ish ko‘rsatkich; tomosha",
   "still": "hali ham",
   "drop": "tushirmoq; tomchi",
   "poor": "kambag‘al",
   "lighting": "yorug‘; yengil",
   "low": "past",
   "quality": "sifat",
   "unusual": "g‘ayrioddiy",
   "angles": "burchak",
   "even": "hatto",
   "small": "kichik",
   "rate": "sur’at; tezlik",
   "produce": "ishlab chiqarmoq",
   "matches": "mos kelmoq",
   "faces": "yuz; duch kelmoq",
   "scanned": "sinchiklab ko‘rmoq; skaner qilmoq",
   "several": "bir nechta",
   "united": "birlashgan",
   "states": "shtat; davlat",
   "known": "ma’lum, taniqli",
   "been": "bo‘lgan",
   "wrongly": "noto‘g‘ri",
   "arrested": "hibsga olmoq",
   "after": "keyin",
   "where": "qayerda",
   "officers": "xodim, ofitser",
   "relied": "tayanmoq",
   "on": "…da, ustida",
   "sufficient": "yetarli",
   "further": "yanada; uzoqroq",
   "investigation": "tergov, tekshiruv",
   "objection": "e’tiroz",
   "privacy": "shaxsiy hayot",
   "unlike": "...dan farqli o‘laroq",
   "password": "parol",
   "cannot": "…a olmaydi",
   "changed": "o‘zgarmoq; o‘zgarish",
   "if": "agar",
   "stolen": "o‘g‘irlangan",
   "fingerprints": "barmoq izi",
   "captured": "qo‘lga olingan, egallangan",
   "from": "…dan",
   "person's": "odam, shaxs",
   "knowledge": "bilim",
   "consent": "rozilik; rozi bo‘lmoq",
   "companies": "kompaniya",
   "collected": "to‘plamoq",
   "billions": "milliard",
   "social": "ijtimoiy",
   "media": "ommaviy axborot vositalari",
   "build": "qurmoq",
   "searchable": "qidirib bo‘ladigan",
   "databases": "ma’lumotlar bazasi",
   "prompting": "sabab bo‘lmoq",
   "legal": "qonuniy",
   "action": "harakat",
   "fines": "yaxshi, joyida",
   "countries": "mamlakat",
   "third": "uchinchi",
   "power": "kuch, hokimiyat",
   "warn": "ogohlantirmoq",
   "widespread": "keng tarqalgan",
   "real": "haqiqiy",
   "time": "vaqt; marta",
   "surveillance": "kuzatuv",
   "could": "…a olardi",
   "allow": "ruxsat bermoq",
   "governments": "hukumat",
   "track": "kuzatmoq; iz",
   "people's": "odamlar",
   "movements": "harakat",
   "protesters": "namoyishchi",
   "discourage": "ko‘nglini sovutmoq",
   "free": "bepul; bo‘sh",
   "expression": "ifoda (so‘z erkinligi)",
   "changing": "o‘zgarmoq; o‘zgarish",
   "relationship": "munosabat, aloqa",
   "citizens": "fuqaro",
   "state": "shtat; davlat",
   "societies": "jamiyat",
   "responded": "javob bermoq; munosabat bildirmoq",
   "different": "turli; farqli",
   "ways": "yo‘l; usul",
   "american": "amerikalik",
   "cities": "shahar",
   "beginning": "boshlanish",
   "san": "San",
   "francisco": "Fransisko",
   "banned": "taqiqlamoq",
   "own": "o‘z",
   "agencies": "agentlik",
   "european": "yevropa",
   "union's": "kasaba uyushmasi",
   "artificial": "sun’iy",
   "intelligence": "aql-zakovat",
   "act": "harakat qilmoq",
   "adopted": "asrab olmoq, qabul qilmoq",
   "prohibits": "taqiqlamoq",
   "remote": "olis, chekka",
   "biometric": "biometrik",
   "publicly": "jamoatchilik; ommaviy",
   "accessible": "foydalanish mumkin bo‘lgan; qulay",
   "spaces": "bo‘sh joy; makon",
   "law": "qonun",
   "enforcement": "ijro; nazorat",
   "narrow": "tor",
   "exceptions": "istisno",
   "such": "shunday",
   "searching": "qidirmoq / qidiruv",
   "victims": "jabrlanganlar",
   "kidnapping": "odam o‘g‘irlash",
   "preventing": "oldini olmoq",
   "an": "bitta, bir (artikl)",
   "imminent": "yaqinlashib kelayotgan",
   "terrorist": "terroristik",
   "attack": "hujum qilmoq",
   "classifies": "tasniflamoq",
   "other": "boshqa",
   "high": "baland",
   "risk": "xavf ostiga qo‘ymoq / xavf, tavakkal",
   "subject": "fan, mavzu",
   "strict": "qat’iy",
   "requirements": "talab",
   "embraced": "qabul qilmoq",
   "much": "ko‘p",
   "deploying": "joriy etmoq",
   "public": "jamoatchilik; ommaviy",
   "transport": "transport",
   "schools": "maktab",
   "city": "shahar",
   "streets": "ko‘cha",
   "debate": "bahs, munozara",
   "unlikely": "ehtimoli kam",
   "disappear": "g‘oyib bo‘lmoq",
   "because": "chunki",
   "both": "ikkalasi",
   "sides": "tomon, jamoa",
   "defending": "himoya qilmoq",
   "values": "qadriyatlar",
   "safety": "xavfsizlik",
   "convenience": "qulaylik",
   "side": "tomon, jamoa",
   "freedom": "erkinlik",
   "experts": "mutaxassis",
   "key": "kalit; asosiy",
   "questions": "savol",
   "technical": "texnik",
   "political": "siyosiy",
   "allowed": "ruxsat etilgan",
   "what": "nima",
   "purposes": "maqsad",
   "oversight": "nazorat",
   "how": "qanday; qancha",
   "challenge": "da’vat qilmoq / qiyin vazifa",
   "mistakes": "xato",
   "answering": "javob bermoq; javob",
   "democratically": "demokratik yo‘l bilan",
   "before": "oldin",
   "becomes": "bo‘lib qolmoq",
   "too": "ham; juda (ortiqcha)",
   "control": "nazorat",
   "may": "…ishi mumkin",
   "challenges": "da’vat qilmoq / qiyin vazifa",
   "coming": "kelmoq",
   "decade": "o‘n yillik"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Verification compares a face with a large database to find out who someone is.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "The Gender Shades study was published in 2018.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "The best algorithms are now extremely accurate in ideal conditions.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "San Francisco was the first American city to ban its agencies from using facial recognition.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Most people in Europe support facial recognition by police.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "Why is a stolen face more serious than a stolen password?",
    "options": [
     "Faces are more expensive.",
     "A face cannot be changed.",
     "Faces are easier to remember."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "According to many experts, what kind of questions are the key questions?",
    "options": [
     "technical",
     "political",
     "financial"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Some companies collected billions of images from ___ to build databases.",
    "answer": "social media"
   },
   {
    "type": "gap",
    "q": "The EU AI Act allows exceptions such as preventing an ___ terrorist attack.",
    "answer": "imminent"
   },
   {
    "type": "gap",
    "q": "Societies need to decide who uses the technology and with what ___ .",
    "answer": "oversight"
   }
  ],
  "length": 609
 },
 {
  "n": 11,
  "week": 4,
  "topic": "Work",
  "title": "Burnout: more than just tiredness",
  "gapWords": 3,
  "text": [
   "Everyone feels tired after a demanding week. Burnout is something different. It is a state of physical, emotional and mental exhaustion caused by long-term stress at work, in which a person feels drained, detached from their job and unable to perform as before. The term was popularised in the 1970s by the American psychologist Herbert Freudenberger, who observed it among volunteers at a free health clinic, many of whom were idealistic people who had begun their work with great enthusiasm. Since then, burnout has become one of the most discussed problems of modern working life.",
   "In 2019, the World Health Organization included burnout in its International Classification of Diseases, but it was careful to describe it as an \"occupational phenomenon\", not a medical condition. According to the WHO, burnout results from chronic workplace stress that has not been successfully managed, and it has three dimensions: feelings of energy depletion or exhaustion; increased mental distance from one's job, or feelings of negativity or cynicism about it; and reduced professional efficacy. These dimensions reflect decades of research by the psychologist Christina Maslach, whose questionnaire remains the most widely used tool for measuring burnout.",
   "Burnout is particularly common in professions involving intense contact with other people and high emotional demands, such as healthcare, teaching and social work. During the COVID-19 pandemic, surveys reported alarming levels of burnout among doctors and nurses. But it can occur in any job. Researchers have identified several key causes: an excessive workload; lack of control over how work is done; insufficient reward, whether financial or in the form of recognition; a breakdown of community, such as conflict with colleagues; perceived unfairness; and a mismatch between a person's values and those of the organisation.",
   "This list contains an important message. Burnout is often treated as an individual problem — a sign that someone is not resilient enough or needs to manage their time better — and the solutions offered are individual too: yoga classes, mindfulness apps, wellness days. Such measures can help, but many researchers argue that they address the symptoms rather than the causes. If the workload is unrealistic, the deadlines impossible or the culture toxic, teaching employees to breathe deeply will not solve the problem. Maslach has compared this approach to putting canaries back into a coal mine without fixing the poisonous air.",
   "The costs are significant. Burnout is associated with depression, anxiety, sleep problems and physical illnesses such as heart disease. For organisations, it leads to absenteeism, high staff turnover, mistakes and lower quality of service. In healthcare, burnout among staff has been linked to more medical errors and lower patient satisfaction.",
   "What does prevention look like? At the organisational level, it involves realistic workloads and staffing, giving employees more autonomy over their work, recognising effort fairly, training managers to notice warning signs, and creating a culture in which people can talk about stress without fear of being seen as weak. Clear boundaries between work and private life, including limits on emails outside working hours, also help. At the individual level, protecting sleep, taking real breaks, maintaining relationships outside work and seeking help early remain important.",
   "Perhaps the most useful shift is in how we think about burnout. It is not a personal failure or a badge of honour that proves how hard we work. It is a signal that the relationship between people and their work has become unsustainable — and that something in that relationship needs to change."
  ],
  "words": [
   {
    "en": "burnout",
    "uz": "kuyish (ruhiy charchash)"
   },
   {
    "en": "drained",
    "uz": "holdan toygan"
   },
   {
    "en": "detached",
    "uz": "befarq, uzoqlashgan"
   },
   {
    "en": "clinic",
    "uz": "klinika"
   },
   {
    "en": "idealistic",
    "uz": "idealist"
   },
   {
    "en": "enthusiasm",
    "uz": "ishtiyoq"
   },
   {
    "en": "classification",
    "uz": "tasnif"
   },
   {
    "en": "occupational",
    "uz": "kasbga oid"
   },
   {
    "en": "dimension",
    "uz": "o‘lchov, jihat"
   },
   {
    "en": "depletion",
    "uz": "tugashi, kamayishi"
   },
   {
    "en": "cynicism",
    "uz": "kinizm, ishonchsizlik"
   },
   {
    "en": "efficacy",
    "uz": "samaradorlik"
   },
   {
    "en": "questionnaire",
    "uz": "so‘rovnoma"
   },
   {
    "en": "alarming",
    "uz": "xavotirli"
   },
   {
    "en": "workload",
    "uz": "ish hajmi"
   },
   {
    "en": "insufficient",
    "uz": "yetarli emas"
   },
   {
    "en": "recognition",
    "uz": "e’tirof"
   },
   {
    "en": "perceive",
    "uz": "his qilmoq, idrok etmoq"
   },
   {
    "en": "mismatch",
    "uz": "nomuvofiqlik"
   },
   {
    "en": "mindfulness",
    "uz": "ongli xotirjamlik (mindfulness)"
   },
   {
    "en": "wellness",
    "uz": "salomatlik, farovonlik"
   },
   {
    "en": "toxic",
    "uz": "zaharli"
   },
   {
    "en": "canary",
    "uz": "kanareyka"
   },
   {
    "en": "absenteeism",
    "uz": "ishga kelmaslik"
   },
   {
    "en": "turnover",
    "uz": "kadrlar almashinuvi"
   },
   {
    "en": "staffing",
    "uz": "xodimlar bilan ta’minlash"
   },
   {
    "en": "autonomy",
    "uz": "mustaqillik"
   },
   {
    "en": "boundary",
    "uz": "chegara"
   },
   {
    "en": "badge of honour",
    "uz": "faxr belgisi"
   },
   {
    "en": "unsustainable",
    "uz": "barqaror emas"
   }
  ],
  "marks": [
   {
    "f": "badge of honour",
    "uz": "faxr belgisi",
    "en": "badge of honour"
   },
   {
    "f": "classification",
    "uz": "tasnif",
    "en": "classification"
   },
   {
    "f": "questionnaire",
    "uz": "so‘rovnoma",
    "en": "questionnaire"
   },
   {
    "f": "unsustainable",
    "uz": "barqaror emas",
    "en": "unsustainable"
   },
   {
    "f": "occupational",
    "uz": "kasbga oid",
    "en": "occupational"
   },
   {
    "f": "insufficient",
    "uz": "yetarli emas",
    "en": "insufficient"
   },
   {
    "f": "recognition",
    "uz": "e’tirof",
    "en": "recognition"
   },
   {
    "f": "mindfulness",
    "uz": "ongli xotirjamlik (mindfulness)",
    "en": "mindfulness"
   },
   {
    "f": "absenteeism",
    "uz": "ishga kelmaslik",
    "en": "absenteeism"
   },
   {
    "f": "idealistic",
    "uz": "idealist",
    "en": "idealistic"
   },
   {
    "f": "enthusiasm",
    "uz": "ishtiyoq",
    "en": "enthusiasm"
   },
   {
    "f": "dimensions",
    "uz": "o‘lchov, jihat",
    "en": "dimension"
   },
   {
    "f": "boundaries",
    "uz": "chegara",
    "en": "boundary"
   },
   {
    "f": "depletion",
    "uz": "tugashi, kamayishi",
    "en": "depletion"
   },
   {
    "f": "workloads",
    "uz": "ish hajmi",
    "en": "workload"
   },
   {
    "f": "perceived",
    "uz": "his qilmoq, idrok etmoq",
    "en": "perceive"
   },
   {
    "f": "detached",
    "uz": "befarq, uzoqlashgan",
    "en": "detached"
   },
   {
    "f": "cynicism",
    "uz": "kinizm, ishonchsizlik",
    "en": "cynicism"
   },
   {
    "f": "efficacy",
    "uz": "samaradorlik",
    "en": "efficacy"
   },
   {
    "f": "alarming",
    "uz": "xavotirli",
    "en": "alarming"
   },
   {
    "f": "workload",
    "uz": "ish hajmi",
    "en": "workload"
   },
   {
    "f": "mismatch",
    "uz": "nomuvofiqlik",
    "en": "mismatch"
   },
   {
    "f": "wellness",
    "uz": "salomatlik, farovonlik",
    "en": "wellness"
   },
   {
    "f": "canaries",
    "uz": "kanareyka",
    "en": "canary"
   },
   {
    "f": "turnover",
    "uz": "kadrlar almashinuvi",
    "en": "turnover"
   },
   {
    "f": "staffing",
    "uz": "xodimlar bilan ta’minlash",
    "en": "staffing"
   },
   {
    "f": "autonomy",
    "uz": "mustaqillik",
    "en": "autonomy"
   },
   {
    "f": "burnout",
    "uz": "kuyish (ruhiy charchash)",
    "en": "burnout"
   },
   {
    "f": "drained",
    "uz": "holdan toygan",
    "en": "drained"
   },
   {
    "f": "clinic",
    "uz": "klinika",
    "en": "clinic"
   },
   {
    "f": "toxic",
    "uz": "zaharli",
    "en": "toxic"
   }
  ],
  "ideas": [
   {
    "label": "What",
    "text": "exhaustion, cynicism and reduced efficacy from unmanaged chronic work stress (WHO, 2019: an occupational phenomenon)."
   },
   {
    "label": "Causes",
    "text": "excessive workload, lack of control, little reward or recognition, conflict, unfairness, clashing values."
   },
   {
    "label": "Problem with individual solutions",
    "text": "yoga and apps treat symptoms, not causes (\"canaries in a coal mine\")."
   },
   {
    "label": "Prevention",
    "text": "realistic workloads, autonomy, recognition, trained managers, boundaries; personal sleep, breaks and early help."
   }
  ],
  "gloss": {
   "everyone": "hamma",
   "feels": "his qilmoq",
   "tired": "charchagan",
   "after": "keyin",
   "a": "bitta, bir (artikl)",
   "demanding": "talab qilmoq",
   "week": "hafta",
   "burnout": "kuyish (ruhiy charchash)",
   "is": "bo‘lmoq (…dir)",
   "something": "nimadir",
   "different": "turli; farqli",
   "it": "u (narsa)",
   "state": "shtat; davlat",
   "of": "…ning",
   "physical": "jismoniy, moddiy",
   "emotional": "hissiy",
   "and": "va",
   "mental": "aqliy, ruhiy",
   "exhaustion": "holdan toyish",
   "caused": "sabab bo‘lmoq / sabab",
   "by": "tomonidan; yonida",
   "long": "uzun; uzoq",
   "term": "muddat",
   "stress": "stress, zo‘riqish",
   "at": "…da",
   "work": "ishlamoq; ish",
   "in": "…da, ichida",
   "which": "qaysi",
   "person": "odam, shaxs",
   "drained": "holdan toygan",
   "detached": "befarq, uzoqlashgan",
   "from": "…dan",
   "their": "ularning",
   "job": "ish",
   "unable": "qodir emas",
   "to": "…ga",
   "perform": "ijro etmoq",
   "as": "…dek; sifatida",
   "before": "oldin",
   "the": "(aniq artikl)",
   "was": "edi",
   "popularised": "ommalashtirilgan",
   "s": "(1990s — 1990-yillar)",
   "american": "amerikalik",
   "psychologist": "psixolog",
   "herbert": "Herbert (ism)",
   "freudenberger": "Froydenberger (familiya)",
   "who": "kim",
   "observed": "kuzatmoq",
   "among": "orasida",
   "volunteers": "ko‘ngilli",
   "free": "bepul; bo‘sh",
   "health": "sog‘liq",
   "clinic": "klinika",
   "many": "ko‘p",
   "whom": "kimni, kimlar",
   "were": "edi",
   "idealistic": "idealist",
   "people": "odamlar",
   "had": "ega edi",
   "begun": "boshlangan",
   "with": "bilan",
   "great": "katta, ajoyib",
   "enthusiasm": "ishtiyoq",
   "since": "…dan beri",
   "then": "keyin; o‘shanda",
   "has": "ega bo‘lmoq",
   "become": "bo‘lib qolmoq",
   "one": "bir",
   "most": "eng ko‘p; ko‘pchilik",
   "discussed": "muhokama qilmoq",
   "problems": "muammo",
   "modern": "zamonaviy",
   "working": "ishlamoq; ish",
   "life": "hayot",
   "world": "dunyo",
   "organization": "tashkilot",
   "included": "o‘z ichiga olmoq",
   "its": "uning",
   "international": "xalqaro",
   "classification": "tasnif",
   "diseases": "kasallik (tibbiy)",
   "but": "lekin",
   "careful": "ehtiyotkor",
   "describe": "tasvirlamoq",
   "an": "bitta, bir (artikl)",
   "occupational": "kasbga oid",
   "phenomenon": "hodisa",
   "not": "emas",
   "medical": "tibbiy",
   "condition": "holat; shart",
   "according": "(according to — …ga ko‘ra)",
   "results": "natijalar",
   "chronic": "surunkali, uzoq davom etuvchi",
   "workplace": "ish joyi",
   "that": "u; bu; …ki",
   "been": "bo‘lgan",
   "successfully": "muvaffaqiyatli tarzda",
   "managed": "boshqarmoq",
   "three": "uch",
   "dimensions": "o‘lchov, jihat",
   "feelings": "tuyg‘u, his",
   "energy": "energiya",
   "depletion": "tugashi, kamayishi",
   "or": "yoki",
   "increased": "oshish",
   "distance": "masofa",
   "one's": "bir",
   "negativity": "salbiylik",
   "cynicism": "kinizm, ishonchsizlik",
   "about": "haqida; taxminan",
   "reduced": "kamaytirilgan",
   "professional": "professional, kasbiy",
   "efficacy": "samaradorlik",
   "these": "bular",
   "reflect": "aks ettirmoq; o‘ylamoq",
   "decades": "o‘n yillik",
   "research": "tadqiqot",
   "christina": "Kristina (ism)",
   "maslach": "Maslach (familiya)",
   "whose": "kimning",
   "questionnaire": "so‘rovnoma",
   "remains": "qolmoq",
   "widely": "engli; keng",
   "used": "ishlatmoq",
   "tool": "asbob",
   "for": "uchun",
   "measuring": "o‘lchamoq",
   "particularly": "ayniqsa",
   "common": "keng tarqalgan; odatiy",
   "professions": "kasb",
   "involving": "o‘z ichiga olmoq, jalb qilmoq",
   "intense": "kuchli, jadal",
   "contact": "bog‘lanmoq / aloqa",
   "other": "boshqa",
   "high": "baland",
   "demands": "talab qilmoq",
   "such": "shunday",
   "healthcare": "tibbiy yordam",
   "teaching": "o‘rgatmoq",
   "social": "ijtimoiy",
   "during": "davomida",
   "covid": "COVID",
   "pandemic": "pandemiya",
   "surveys": "so‘rovnoma / tadqiqot",
   "reported": "xabar bermoq",
   "alarming": "xavotirli",
   "levels": "daraja",
   "doctors": "shifokor",
   "nurses": "hamshira",
   "can": "…a olmoq",
   "occur": "yuz bermoq",
   "any": "har qanday; biror",
   "researchers": "tadqiqotchi",
   "have": "ega bo‘lmoq",
   "identified": "aniqlamoq",
   "several": "bir nechta",
   "key": "kalit; asosiy",
   "causes": "sabab bo‘lmoq / sabab",
   "excessive": "haddan tashqari",
   "workload": "ish hajmi",
   "lack": "yetishmaslik, kamlik",
   "control": "nazorat",
   "over": "ustida; …dan ortiq",
   "how": "qanday; qancha",
   "done": "qilingan",
   "insufficient": "yetarli emas",
   "reward": "mukofot, taqdirlash",
   "whether": "...mi yoki yo‘qmi",
   "financial": "moliyaviy",
   "form": "shakl; tur",
   "recognition": "e’tirof",
   "breakdown": "buzilish; inqiroz",
   "community": "jamoa, hamjamiyat",
   "conflict": "mojaro; ziddiyat",
   "colleagues": "hamkasb",
   "perceived": "his qilmoq, idrok etmoq",
   "unfairness": "adolatsizlik",
   "mismatch": "nomuvofiqlik",
   "between": "orasida",
   "person's": "odam, shaxs",
   "values": "qadriyatlar",
   "those": "ular, o‘shalar",
   "organisation": "tashkilot",
   "this": "bu",
   "list": "ro‘yxat",
   "contains": "tarkibida bo‘lmoq",
   "important": "muhim",
   "message": "xabar",
   "often": "tez-tez",
   "treated": "davolamoq",
   "individual": "alohida shaxs",
   "problem": "muammo",
   "sign": "belgi; ishora",
   "someone": "kimdir",
   "resilient": "bardoshli",
   "enough": "yetarli",
   "needs": "kerak bo‘lmoq",
   "manage": "boshqarmoq",
   "time": "vaqt; marta",
   "better": "yaxshiroq",
   "solutions": "yechim",
   "offered": "taklif qilmoq",
   "are": "bo‘lmoq (…dir)",
   "too": "ham; juda (ortiqcha)",
   "yoga": "yoga",
   "classes": "sinf; dars",
   "mindfulness": "ongli xotirjamlik (mindfulness)",
   "apps": "ilova, dastur",
   "wellness": "salomatlik, farovonlik",
   "days": "kun",
   "measures": "o‘lchamoq",
   "help": "yordam bermoq; yordam",
   "argue": "bahslashmoq",
   "they": "ular",
   "address": "manzil",
   "symptoms": "alomat",
   "rather": "ancha; afzal ko‘rmoq",
   "than": "…dan (ko‘ra)",
   "if": "agar",
   "unrealistic": "real bo‘lmagan",
   "deadlines": "muddat, oxirgi sana",
   "impossible": "imkonsiz",
   "culture": "madaniyat",
   "toxic": "zaharli",
   "employees": "xodim",
   "breathe": "nafas olmoq",
   "deeply": "chuqur",
   "will": "…adi (kelasi zamon)",
   "solve": "hal qilmoq",
   "compared": "solishtirmoq",
   "approach": "yaqinlashmoq",
   "putting": "qo‘ymoq",
   "canaries": "kanareyka",
   "back": "orqaga; qaytib",
   "into": "ichiga",
   "coal": "ko‘mir",
   "mine": "kon",
   "without": "…siz",
   "fixing": "ta’mirlamoq",
   "poisonous": "zaharli",
   "air": "havo",
   "costs": "turmoq (narxda) / narx",
   "significant": "muhim, sezilarli",
   "associated": "bog‘lamoq",
   "depression": "depressiya",
   "anxiety": "tashvish",
   "sleep": "uxlamoq; uyqu",
   "illnesses": "kasallik",
   "heart": "yurak",
   "disease": "kasallik (tibbiy)",
   "organisations": "tashkilot",
   "leads": "olib kelmoq (lead to — …ga olib kelmoq)",
   "absenteeism": "ishga kelmaslik",
   "staff": "xodimlar",
   "turnover": "kadrlar almashinuvi",
   "mistakes": "xato",
   "lower": "pasaytirmoq; pastki",
   "quality": "sifat",
   "service": "xizmat",
   "linked": "bog‘lamoq / havola",
   "more": "ko‘proq",
   "errors": "xato",
   "patient": "bemor",
   "satisfaction": "qoniqish",
   "what": "nima",
   "does": "qilmoq",
   "prevention": "profilaktika, oldini olish",
   "look": "qaramoq",
   "like": "kabi; yoqtirmoq",
   "organisational": "tashkiliy",
   "level": "daraja",
   "involves": "o‘z ichiga olmoq, jalb qilmoq",
   "realistic": "real, haqiqiy",
   "workloads": "ish hajmi",
   "staffing": "xodimlar bilan ta’minlash",
   "giving": "bermoq",
   "autonomy": "mustaqillik",
   "recognising": "tanimoq",
   "effort": "harakat, zahmat",
   "fairly": "adolatli; yarmarka",
   "training": "poyezd",
   "managers": "menejer, boshqaruvchi",
   "notice": "payqamoq / e’lon",
   "warning": "ogohlantirmoq",
   "signs": "belgi; ishora",
   "creating": "yaratmoq",
   "talk": "gaplashmoq",
   "fear": "qo‘rquv; qo‘rqmoq",
   "being": "bo‘layotgan",
   "seen": "ko‘rilgan",
   "weak": "kuchsiz",
   "clear": "aniq, tushunarli",
   "boundaries": "chegara",
   "private": "shaxsiy, maxfiy",
   "including": "o‘z ichiga olmoq",
   "limits": "cheklamoq / chegara",
   "on": "…da, ustida",
   "emails": "elektron pochta",
   "outside": "tashqarida",
   "hours": "soat",
   "also": "ham, shuningdek",
   "protecting": "himoya qilmoq",
   "taking": "olmoq",
   "real": "haqiqiy",
   "breaks": "sinmoq; tanaffus",
   "maintaining": "saqlab turmoq, parvarish qilmoq",
   "relationships": "munosabat, aloqa",
   "seeking": "izlamoq",
   "early": "erta",
   "remain": "qolmoq",
   "perhaps": "ehtimol",
   "useful": "foydali",
   "shift": "o‘zgarish, smena",
   "we": "biz",
   "think": "o‘ylamoq",
   "personal": "shaxsiy",
   "failure": "muvaffaqiyatsizlik",
   "badge": "nishon, belgi",
   "honour": "sharaf",
   "proves": "isbotlamoq",
   "hard": "qiyin; qattiq",
   "signal": "signal, belgi",
   "relationship": "munosabat, aloqa",
   "unsustainable": "barqaror emas",
   "change": "o‘zgarmoq; o‘zgarish"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Herbert Freudenberger observed burnout among volunteers at a free health clinic.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "The WHO describes burnout as a medical condition.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Christina Maslach's questionnaire is the most widely used tool for measuring burnout.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Burnout only occurs in healthcare and teaching.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Most companies now limit emails outside working hours.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "Why do many researchers criticise individual solutions such as yoga classes?",
    "options": [
     "They are too expensive.",
     "They address the symptoms rather than the causes.",
     "Employees do not like them."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What does Maslach's canary comparison mean?",
    "options": [
     "Workers should leave dangerous jobs.",
     "Helping individuals is useless if the workplace itself stays harmful.",
     "Animals suffer from stress too."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "The WHO calls burnout an occupational ___ .",
    "answer": "phenomenon"
   },
   {
    "type": "gap",
    "q": "Burnout leads to absenteeism and high staff ___ .",
    "answer": "turnover"
   },
   {
    "type": "gap",
    "q": "Burnout is not a personal failure or a badge of ___ .",
    "answer": "honour"
   }
  ],
  "length": 571
 },
 {
  "n": 12,
  "week": 4,
  "topic": "Crime",
  "title": "Prisons that rehabilitate",
  "gapWords": 3,
  "text": [
   "On an island in the Oslo fjord, prisoners live in wooden houses, work on a farm, cook their own meals and ride bicycles. On the mainland, Halden prison, which opened in 2010, has no bars on its windows, and its cells resemble small student rooms, with a private bathroom, a desk and a fridge. Guards eat and play sport with prisoners. To many visitors, Norway's prisons look more like holiday camps than places of punishment. Yet Norway is often cited as having one of the lowest reoffending rates in the world.",
   "Norway's approach is based on the principle of \"normality\": life inside prison should resemble life outside as closely as possible, because almost all prisoners will one day return to society. The punishment is the loss of liberty itself; prison conditions should not add further suffering. Prisoners have access to education, vocational training, work and healthcare, and preparation for release begins from the first day of the sentence. Prison officers undergo two to three years of training, which includes law, ethics, psychology and criminology, and they are expected to act as mentors and role models rather than simply guards. The maximum ordinary sentence is twenty-one years, although longer detention can be imposed on people considered a continuing danger to society.",
   "The results appear impressive. Studies have found that only around one in five prisoners released in Norway is convicted of a new crime and returned to prison within two years. By comparison, in many other countries, a large proportion of released prisoners reoffend; in the United States, a government study that followed prisoners released in 2005 found that around two-thirds were arrested again within three years. However, such international comparisons must be made carefully, because countries measure reoffending in different ways, and differences in society, such as Norway's strong welfare state, low inequality and relatively small prison population, also play a role.",
   "The Norwegian model was not always like this. In the 1990s, its prisons were more traditional and reoffending rates were much higher. Reforms in the late 1990s and 2000s shifted the focus from security and punishment towards rehabilitation, alongside wider investment in social services that help former prisoners find housing and work.",
   "Critics raise a number of objections. Some argue that comfortable prisons are unfair to victims and fail to express society's condemnation of serious crimes. Others worry that they may not deter potential criminals. The Norwegian approach is also expensive: the cost of keeping one person in prison for a year is among the highest in Europe. Supporters reply that the real comparison is with the costs of reoffending — new victims, police investigations, trials and further imprisonment — and that a former prisoner who finds a job pays taxes instead of costing the state money. They also point out that research on deterrence suggests that the certainty of being caught matters far more than the harshness of punishment.",
   "Other countries have borrowed elements of the model. Some prisons in the United States, Germany and elsewhere have introduced education programmes, more humane conditions and better training for staff, and several have reported promising results. Many experts agree that, regardless of a country's resources, certain principles can be applied widely: helping prisoners maintain contact with their families, offering education and skills, treating addiction and mental illness, and supporting people after release.",
   "At its heart, the debate is about the purpose of prison. Is it mainly to punish, to protect the public, or to change people? Norway's experience suggests that, for the great majority of prisoners, the best way to protect the public in the long term may be to prepare them to live as good neighbours."
  ],
  "words": [
   {
    "en": "fjord",
    "uz": "fyord"
   },
   {
    "en": "mainland",
    "uz": "materik"
   },
   {
    "en": "bars",
    "uz": "panjara"
   },
   {
    "en": "cell",
    "uz": "kamera (qamoqxonada)"
   },
   {
    "en": "resemble",
    "uz": "o‘xshamoq"
   },
   {
    "en": "guard",
    "uz": "qo‘riqchi"
   },
   {
    "en": "liberty",
    "uz": "erkinlik"
   },
   {
    "en": "vocational training",
    "uz": "kasbiy ta’lim"
   },
   {
    "en": "release",
    "uz": "ozod qilish"
   },
   {
    "en": "undergo",
    "uz": "o‘tmoq (tayyorgarlikdan)"
   },
   {
    "en": "ethics",
    "uz": "etika"
   },
   {
    "en": "criminology",
    "uz": "kriminologiya"
   },
   {
    "en": "mentor",
    "uz": "ustoz"
   },
   {
    "en": "role model",
    "uz": "namuna"
   },
   {
    "en": "detention",
    "uz": "hibsda saqlash"
   },
   {
    "en": "impose",
    "uz": "tayinlamoq"
   },
   {
    "en": "convict",
    "uz": "aybdor deb topmoq"
   },
   {
    "en": "welfare state",
    "uz": "farovonlik davlati"
   },
   {
    "en": "rehabilitation",
    "uz": "reabilitatsiya"
   },
   {
    "en": "condemnation",
    "uz": "qoralash"
   },
   {
    "en": "deter",
    "uz": "qaytarmoq, cho‘chitmoq"
   },
   {
    "en": "potential",
    "uz": "ehtimoliy"
   },
   {
    "en": "imprisonment",
    "uz": "qamoq jazosi"
   },
   {
    "en": "deterrence",
    "uz": "qo‘rqitish orqali oldini olish"
   },
   {
    "en": "certainty",
    "uz": "aniqlik, muqarrarlik"
   },
   {
    "en": "harshness",
    "uz": "qattiqqo‘llik"
   },
   {
    "en": "humane",
    "uz": "insonparvar"
   },
   {
    "en": "addiction",
    "uz": "qaramlik"
   }
  ],
  "marks": [
   {
    "f": "vocational training",
    "uz": "kasbiy ta’lim",
    "en": "vocational training"
   },
   {
    "f": "rehabilitation",
    "uz": "reabilitatsiya",
    "en": "rehabilitation"
   },
   {
    "f": "welfare state",
    "uz": "farovonlik davlati",
    "en": "welfare state"
   },
   {
    "f": "condemnation",
    "uz": "qoralash",
    "en": "condemnation"
   },
   {
    "f": "imprisonment",
    "uz": "qamoq jazosi",
    "en": "imprisonment"
   },
   {
    "f": "criminology",
    "uz": "kriminologiya",
    "en": "criminology"
   },
   {
    "f": "role models",
    "uz": "namuna",
    "en": "role model"
   },
   {
    "f": "deterrence",
    "uz": "qo‘rqitish orqali oldini olish",
    "en": "deterrence"
   },
   {
    "f": "detention",
    "uz": "hibsda saqlash",
    "en": "detention"
   },
   {
    "f": "convicted",
    "uz": "aybdor deb topmoq",
    "en": "convict"
   },
   {
    "f": "potential",
    "uz": "ehtimoliy",
    "en": "potential"
   },
   {
    "f": "certainty",
    "uz": "aniqlik, muqarrarlik",
    "en": "certainty"
   },
   {
    "f": "harshness",
    "uz": "qattiqqo‘llik",
    "en": "harshness"
   },
   {
    "f": "addiction",
    "uz": "qaramlik",
    "en": "addiction"
   },
   {
    "f": "mainland",
    "uz": "materik",
    "en": "mainland"
   },
   {
    "f": "resemble",
    "uz": "o‘xshamoq",
    "en": "resemble"
   },
   {
    "f": "released",
    "uz": "ozod qilish",
    "en": "release"
   },
   {
    "f": "liberty",
    "uz": "erkinlik",
    "en": "liberty"
   },
   {
    "f": "release",
    "uz": "ozod qilish",
    "en": "release"
   },
   {
    "f": "undergo",
    "uz": "o‘tmoq (tayyorgarlikdan)",
    "en": "undergo"
   },
   {
    "f": "mentors",
    "uz": "ustoz",
    "en": "mentor"
   },
   {
    "f": "imposed",
    "uz": "tayinlamoq",
    "en": "impose"
   },
   {
    "f": "guards",
    "uz": "qo‘riqchi",
    "en": "guard"
   },
   {
    "f": "ethics",
    "uz": "etika",
    "en": "ethics"
   },
   {
    "f": "humane",
    "uz": "insonparvar",
    "en": "humane"
   },
   {
    "f": "fjord",
    "uz": "fyord",
    "en": "fjord"
   },
   {
    "f": "cells",
    "uz": "kamera (qamoqxonada)",
    "en": "cell"
   },
   {
    "f": "deter",
    "uz": "qaytarmoq, cho‘chitmoq",
    "en": "deter"
   },
   {
    "f": "bars",
    "uz": "panjara",
    "en": "bars"
   }
  ],
  "ideas": [
   {
    "label": "Model",
    "text": "Norway's \"normality\" principle — the loss of liberty is the punishment; education, work and training; officers as mentors."
   },
   {
    "label": "Results",
    "text": "about 1 in 5 released prisoners reconvicted within two years, versus about two-thirds rearrested within three years in a US study — but comparisons are difficult."
   },
   {
    "label": "Criticism",
    "text": "unfair to victims, may not deter, expensive; replies — reoffending costs more, certainty matters more than harshness."
   },
   {
    "label": "Lessons",
    "text": "family contact, education, addiction and mental health treatment, support after release."
   }
  ],
  "gloss": {
   "on": "…da, ustida",
   "an": "bitta, bir (artikl)",
   "island": "orol",
   "in": "…da, ichida",
   "the": "(aniq artikl)",
   "oslo": "Oslo",
   "fjord": "fyord",
   "prisoners": "mahbus",
   "live": "yashamoq",
   "wooden": "yog‘och",
   "houses": "uy",
   "work": "ishlamoq; ish",
   "a": "bitta, bir (artikl)",
   "farm": "ferma",
   "cook": "ovqat pishirmoq",
   "their": "ularning",
   "own": "o‘z",
   "meals": "ovqatlanish, taom",
   "and": "va",
   "ride": "minmoq",
   "bicycles": "velosiped",
   "mainland": "materik",
   "halden": "Halden (qamoqxona)",
   "prison": "qamoqxona",
   "which": "qaysi",
   "opened": "ochmoq; ochiq",
   "has": "ega bo‘lmoq",
   "no": "yo‘q; hech",
   "bars": "panjara",
   "its": "uning",
   "windows": "derazalar; Windows (operatsion tizim)",
   "cells": "kamera (qamoqxonada)",
   "resemble": "o‘xshamoq",
   "small": "kichik",
   "student": "o‘quvchi, talaba",
   "rooms": "xona",
   "with": "bilan",
   "private": "shaxsiy, maxfiy",
   "bathroom": "hammom",
   "desk": "stol (ish stoli)",
   "fridge": "sovutgich",
   "guards": "qo‘riqchi",
   "eat": "yemoq",
   "play": "o‘ynamoq",
   "sport": "sport",
   "to": "…ga",
   "many": "ko‘p",
   "visitors": "mehmonlar",
   "norway's": "Norvegiya",
   "prisons": "qamoqxona",
   "look": "qaramoq",
   "more": "ko‘proq",
   "like": "kabi; yoqtirmoq",
   "holiday": "ta’til, bayram",
   "camps": "lagerlar",
   "than": "…dan (ko‘ra)",
   "places": "joy",
   "of": "…ning",
   "punishment": "jazolash",
   "yet": "hali; ammo",
   "norway": "Norvegiya",
   "is": "bo‘lmoq (…dir)",
   "often": "tez-tez",
   "cited": "keltirilgan, iqtibos qilingan",
   "as": "…dek; sifatida",
   "having": "ega bo‘lmoq",
   "one": "bir",
   "lowest": "past",
   "reoffending": "qayta jinoyat qilmoq",
   "rates": "sur’at; tezlik",
   "world": "dunyo",
   "approach": "yaqinlashmoq",
   "based": "asos; asoslamoq",
   "principle": "tamoyil",
   "normality": "odatiylik",
   "life": "hayot",
   "inside": "ichki qism; ichida",
   "should": "…ishi kerak",
   "outside": "tashqarida",
   "closely": "yopmoq",
   "possible": "mumkin",
   "because": "chunki",
   "almost": "deyarli",
   "all": "hamma, barcha",
   "will": "…adi (kelasi zamon)",
   "day": "kun",
   "return": "qaytmoq",
   "society": "jamiyat",
   "loss": "yo‘qotish",
   "liberty": "erkinlik",
   "itself": "o‘zini",
   "conditions": "holat; shart",
   "not": "emas",
   "add": "qo‘shmoq",
   "further": "yanada; uzoqroq",
   "suffering": "azob chekmoq, aziyat chekmoq",
   "have": "ega bo‘lmoq",
   "access": "kirish imkoniyati",
   "education": "ta’lim",
   "vocational": "kasbiy, kasb-hunar",
   "training": "poyezd",
   "healthcare": "tibbiy yordam",
   "preparation": "tayyorgarlik",
   "for": "uchun",
   "release": "ozod qilish",
   "begins": "boshlamoq",
   "from": "…dan",
   "first": "birinchi; avval",
   "sentence": "gap",
   "officers": "xodim, ofitser",
   "undergo": "o‘tmoq (tayyorgarlikdan)",
   "two": "ikki",
   "three": "uch",
   "years": "yil",
   "includes": "o‘z ichiga olmoq",
   "law": "qonun",
   "ethics": "etika",
   "psychology": "psixologiya",
   "criminology": "kriminologiya",
   "they": "ular",
   "are": "bo‘lmoq (…dir)",
   "expected": "kutilgan",
   "act": "harakat qilmoq",
   "mentors": "ustoz",
   "role": "rol; vazifa",
   "models": "model, nusxa",
   "rather": "ancha; afzal ko‘rmoq",
   "simply": "oddiygina",
   "maximum": "maksimal, eng yuqori",
   "ordinary": "oddiy",
   "twenty": "yigirma",
   "although": "garchi",
   "longer": "uzun; uzoq",
   "detention": "hibsda saqlash",
   "can": "…a olmoq",
   "be": "bo‘lmoq (…dir)",
   "imposed": "tayinlamoq",
   "people": "odamlar",
   "considered": "o‘ylab ko‘rmoq, hisobga olmoq",
   "continuing": "davom etmoq",
   "danger": "xavf",
   "results": "natijalar",
   "appear": "ko‘rinmoq",
   "impressive": "ta’sirli",
   "studies": "o‘qimoq; tadqiqot",
   "found": "topdi",
   "that": "u; bu; …ki",
   "only": "faqat",
   "around": "atrofida",
   "five": "besh",
   "released": "ozod qilish",
   "convicted": "aybdor deb topmoq",
   "new": "yangi",
   "crime": "jinoyat",
   "returned": "qaytmoq",
   "within": "ichida; davomida",
   "by": "tomonidan; yonida",
   "comparison": "taqqoslash",
   "other": "boshqa",
   "countries": "mamlakat",
   "large": "katta",
   "proportion": "nisbat, ulush",
   "reoffend": "qayta jinoyat qilmoq",
   "united": "birlashgan",
   "states": "shtat; davlat",
   "government": "hukumat",
   "study": "o‘qimoq; tadqiqot",
   "followed": "ergashmoq; kuzatmoq",
   "thirds": "uchinchi",
   "were": "edi",
   "arrested": "hibsga olmoq",
   "again": "yana",
   "however": "biroq",
   "such": "shunday",
   "international": "xalqaro",
   "comparisons": "taqqoslash",
   "must": "…ishi shart",
   "made": "qildi, yasadi",
   "carefully": "ehtiyotkorlik bilan",
   "measure": "o‘lchamoq",
   "different": "turli; farqli",
   "ways": "yo‘l; usul",
   "differences": "farq",
   "strong": "kuchli",
   "welfare": "farovonlik, g‘amxo‘rlik",
   "state": "shtat; davlat",
   "low": "past",
   "inequality": "tengsizlik",
   "relatively": "nisbatan",
   "population": "aholi",
   "also": "ham, shuningdek",
   "norwegian": "norvegiyalik",
   "model": "model, nusxa",
   "was": "edi",
   "always": "doim",
   "this": "bu",
   "s": "(1990s — 1990-yillar)",
   "traditional": "an’anaviy",
   "much": "ko‘p",
   "higher": "baland",
   "reforms": "islohot",
   "late": "kech",
   "shifted": "o‘zgarish, smena",
   "focus": "diqqatni jamlamoq",
   "security": "xavfsizlik",
   "towards": "tomon",
   "rehabilitation": "reabilitatsiya",
   "alongside": "yonma-yon",
   "wider": "engli; keng",
   "investment": "investitsiya, qo‘yilma",
   "social": "ijtimoiy",
   "services": "xizmat",
   "help": "yordam bermoq; yordam",
   "former": "sobiq",
   "find": "topmoq",
   "housing": "uy-joy",
   "critics": "tanqidchi",
   "raise": "ko‘tarmoq, oshirmoq",
   "number": "raqam; son",
   "objections": "e’tiroz",
   "some": "ba’zi; biroz",
   "argue": "bahslashmoq",
   "comfortable": "qulay",
   "unfair": "adolatsiz",
   "victims": "jabrlanganlar",
   "fail": "yiqilmoq, muvaffaqiyatsizlikka uchramoq",
   "express": "ifodalamoq",
   "society's": "jamiyat",
   "condemnation": "qoralash",
   "serious": "jiddiy",
   "crimes": "jinoyat",
   "others": "boshqa",
   "worry": "xavotirlanmoq",
   "may": "…ishi mumkin",
   "deter": "qaytarmoq, cho‘chitmoq",
   "potential": "ehtimoliy",
   "criminals": "jinoyatchi / jinoiy",
   "expensive": "qimmat",
   "cost": "turmoq (narxda) / narx",
   "keeping": "saqlamoq",
   "person": "odam, shaxs",
   "year": "yil",
   "among": "orasida",
   "highest": "baland",
   "europe": "Yevropa",
   "supporters": "tarafdor",
   "reply": "javob bermoq",
   "real": "haqiqiy",
   "costs": "turmoq (narxda) / narx",
   "police": "politsiya",
   "investigations": "tergov, tekshiruv",
   "trials": "sud jarayoni",
   "imprisonment": "qamoq jazosi",
   "prisoner": "mahbus",
   "who": "kim",
   "finds": "topmoq",
   "job": "ish",
   "pays": "to‘lamoq",
   "taxes": "soliq solmoq / soliq",
   "instead": "o‘rniga",
   "costing": "turmoq (narxda) / narx",
   "money": "pul",
   "point": "nuqta; point out — ta’kidlamoq",
   "out": "tashqariga",
   "research": "tadqiqot",
   "deterrence": "qo‘rqitish orqali oldini olish",
   "suggests": "taklif qilmoq",
   "certainty": "aniqlik, muqarrarlik",
   "being": "bo‘layotgan",
   "caught": "tutdi; yuqtirdi (kasallik)",
   "matters": "ahamiyatga ega bo‘lmoq",
   "far": "uzoq",
   "harshness": "qattiqqo‘llik",
   "borrowed": "olingan",
   "elements": "unsur",
   "germany": "Germaniya",
   "elsewhere": "boshqa joyda",
   "introduced": "tanishtirmoq",
   "programmes": "dasturlamoq / dastur",
   "humane": "insonparvar",
   "better": "yaxshiroq",
   "staff": "xodimlar",
   "several": "bir nechta",
   "reported": "xabar bermoq",
   "promising": "umidli, istiqbolli",
   "experts": "mutaxassis",
   "agree": "rozi bo‘lmoq",
   "regardless": "qat’i nazar",
   "country's": "mamlakat",
   "resources": "resurs; manba",
   "certain": "aniq, ishonchli",
   "principles": "tamoyil",
   "applied": "ariza bermoq",
   "widely": "engli; keng",
   "helping": "yordam bermoq; yordam",
   "maintain": "saqlab turmoq, parvarish qilmoq",
   "contact": "bog‘lanmoq / aloqa",
   "families": "oila",
   "offering": "taklif qilmoq",
   "skills": "mahorat, ko‘nikma",
   "treating": "davolamoq",
   "addiction": "qaramlik",
   "mental": "aqliy, ruhiy",
   "illness": "kasallik",
   "supporting": "qo‘llab- quvvatlamoq / qo‘llab-quvvatlash",
   "after": "keyin",
   "at": "…da",
   "heart": "yurak",
   "debate": "bahs, munozara",
   "about": "haqida; taxminan",
   "purpose": "maqsad",
   "it": "u (narsa)",
   "mainly": "asosan",
   "punish": "jazolamoq",
   "protect": "himoya qilmoq",
   "public": "jamoatchilik; ommaviy",
   "or": "yoki",
   "change": "o‘zgarmoq; o‘zgarish",
   "experience": "boshdan kechirmoq / tajriba",
   "great": "katta, ajoyib",
   "majority": "ko‘pchilik",
   "best": "eng yaxshi",
   "way": "yo‘l; usul",
   "long": "uzun; uzoq",
   "term": "muddat",
   "prepare": "tayyorlamoq",
   "them": "ularni",
   "good": "yaxshi",
   "neighbours": "qo‘shni"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Halden prison opened in 2010.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Norwegian prison officers receive only a few weeks of training.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Norway's prisons have always followed the principle of normality.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Keeping a person in prison in Norway is relatively expensive.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Most Norwegian prisoners complete a university degree.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "Why must international comparisons of reoffending be made carefully?",
    "options": [
     "Norway has more prisoners.",
     "Countries measure reoffending differently and societies differ.",
     "American prisons do not publish data."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What does research on deterrence suggest?",
    "options": [
     "Harsh punishment is the most important factor.",
     "The certainty of being caught matters more than harshness.",
     "Prisons cannot deter anyone."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "In Norway, the punishment is the loss of ___ itself.",
    "answer": "liberty"
   },
   {
    "type": "gap",
    "q": "Prison officers are expected to act as mentors and role ___ .",
    "answer": "models"
   },
   {
    "type": "gap",
    "q": "Many experts say prisoners should be helped to maintain contact with their ___ .",
    "answer": "families"
   }
  ],
  "length": 606
 },
 {
  "n": 13,
  "week": 5,
  "topic": "Health",
  "title": "Why do some people fear vaccines?",
  "gapWords": 3,
  "text": [
   "Vaccines are among the greatest achievements in the history of medicine. Smallpox, which killed hundreds of millions of people in the twentieth century alone, was eradicated through vaccination. Polio, once a disease that paralysed thousands of children every year, has been eliminated from most of the world. A study published by the World Health Organization in 2024 estimated that vaccination programmes had saved around one hundred and fifty-four million lives over the previous fifty years, most of them young children. Yet in 2019, the WHO listed \"vaccine hesitancy\" — the delay in acceptance or refusal of vaccines despite their availability — as one of the ten biggest threats to global health.",
   "Vaccine hesitancy is not the same as being strongly \"anti-vaccine\". Most hesitant people are not opposed to all vaccines; they may simply have questions, worry about side effects, prefer to delay a vaccination or accept some vaccines but not others. Understanding their reasons is essential, because treating them as ignorant or foolish tends to increase resistance rather than reduce it.",
   "Researchers have identified several factors that influence people's decisions. One is confidence: trust in the safety and effectiveness of vaccines, in the health professionals who give them and in the governments and companies behind them. Where trust in institutions is low, for example because of corruption or past scandals, vaccine hesitancy is often higher. A second factor is complacency. Ironically, vaccines are victims of their own success: because most parents today have never seen a child die of measles or diphtheria, these diseases no longer seem dangerous, while the rare side effects of vaccines seem more real. A third factor is convenience: if vaccines are expensive, clinics are far away or appointments are difficult to arrange, people may not get vaccinated even if they intend to.",
   "Misinformation plays a major role too. In 1998, a British doctor published a small study in a medical journal suggesting a link between the measles, mumps and rubella vaccine and autism. The study was later found to be fraudulent, the journal retracted it in 2010, and the author was removed from the medical register. Dozens of large studies involving millions of children have found no link between vaccines and autism. Nevertheless, the claim spread widely and is still repeated today, particularly on social media, where emotional personal stories often travel faster than scientific evidence.",
   "The consequences are measurable. Measles is one of the most contagious diseases known: one infected person can infect up to nine out of ten unprotected people around them. To prevent outbreaks, around ninety-five percent of a population needs to be immune. When vaccination rates fall below this level, the disease returns. In recent years, measles outbreaks have occurred in many countries where the disease had previously been under control, causing deaths that could have been prevented.",
   "How can hesitancy be addressed? Research suggests that simply presenting facts is often not enough, and that aggressive arguments can backfire. Health workers are usually the most trusted source of information, so training them to listen to parents' concerns respectfully and answer questions honestly is one of the most effective strategies. Making vaccination easy — free, nearby and with reminders — removes practical barriers. Some countries make certain vaccines a requirement for attending school, although such policies are debated. Communication campaigns work best when they come from trusted local voices, such as community and religious leaders, and when they explain not only the risks of vaccines, which are real but very small, but also the much larger risks of the diseases they prevent.",
   "Ultimately, vaccination is not only an individual choice but a collective one. When enough people are vaccinated, they also protect those who cannot be, such as newborn babies and people with weakened immune systems. This \"herd immunity\" is a reminder that public health depends on trust — between patients and doctors, citizens and institutions, and neighbours."
  ],
  "words": [
   {
    "en": "vaccine",
    "uz": "vaksina"
   },
   {
    "en": "smallpox",
    "uz": "chechak"
   },
   {
    "en": "eradicate",
    "uz": "butunlay yo‘q qilmoq"
   },
   {
    "en": "polio",
    "uz": "poliomiyelit"
   },
   {
    "en": "paralyse",
    "uz": "falaj qilmoq"
   },
   {
    "en": "eliminate",
    "uz": "yo‘q qilmoq"
   },
   {
    "en": "vaccine hesitancy",
    "uz": "vaksinadan ikkilanish"
   },
   {
    "en": "refusal",
    "uz": "rad etish"
   },
   {
    "en": "availability",
    "uz": "mavjudlik"
   },
   {
    "en": "opposed",
    "uz": "qarshi"
   },
   {
    "en": "ignorant",
    "uz": "johil, bexabar"
   },
   {
    "en": "foolish",
    "uz": "ahmoqona"
   },
   {
    "en": "scandal",
    "uz": "janjal, mojaro"
   },
   {
    "en": "complacency",
    "uz": "beparvolik, o‘zidan mamnunlik"
   },
   {
    "en": "measles",
    "uz": "qizamiq"
   },
   {
    "en": "diphtheria",
    "uz": "difteriya"
   },
   {
    "en": "mumps",
    "uz": "tepki (parotit)"
   },
   {
    "en": "rubella",
    "uz": "qizilcha"
   },
   {
    "en": "autism",
    "uz": "autizm"
   },
   {
    "en": "fraudulent",
    "uz": "soxta"
   },
   {
    "en": "retract",
    "uz": "qaytarib olmoq (maqolani)"
   },
   {
    "en": "register",
    "uz": "reyestr, ro‘yxat"
   },
   {
    "en": "contagious",
    "uz": "yuqumli"
   },
   {
    "en": "outbreak",
    "uz": "epidemiya avj olishi"
   },
   {
    "en": "immune",
    "uz": "immunitetga ega"
   },
   {
    "en": "backfire",
    "uz": "teskari natija bermoq"
   },
   {
    "en": "respectfully",
    "uz": "hurmat bilan"
   },
   {
    "en": "requirement",
    "uz": "talab"
   },
   {
    "en": "ultimately",
    "uz": "oxir-oqibat"
   },
   {
    "en": "newborn",
    "uz": "yangi tug‘ilgan"
   },
   {
    "en": "herd immunity",
    "uz": "jamoaviy immunitet"
   }
  ],
  "marks": [
   {
    "f": "vaccine hesitancy",
    "uz": "vaksinadan ikkilanish",
    "en": "vaccine hesitancy"
   },
   {
    "f": "herd immunity",
    "uz": "jamoaviy immunitet",
    "en": "herd immunity"
   },
   {
    "f": "availability",
    "uz": "mavjudlik",
    "en": "availability"
   },
   {
    "f": "respectfully",
    "uz": "hurmat bilan",
    "en": "respectfully"
   },
   {
    "f": "complacency",
    "uz": "beparvolik, o‘zidan mamnunlik",
    "en": "complacency"
   },
   {
    "f": "requirement",
    "uz": "talab",
    "en": "requirement"
   },
   {
    "f": "eradicated",
    "uz": "butunlay yo‘q qilmoq",
    "en": "eradicate"
   },
   {
    "f": "eliminated",
    "uz": "yo‘q qilmoq",
    "en": "eliminate"
   },
   {
    "f": "diphtheria",
    "uz": "difteriya",
    "en": "diphtheria"
   },
   {
    "f": "fraudulent",
    "uz": "soxta",
    "en": "fraudulent"
   },
   {
    "f": "contagious",
    "uz": "yuqumli",
    "en": "contagious"
   },
   {
    "f": "ultimately",
    "uz": "oxir-oqibat",
    "en": "ultimately"
   },
   {
    "f": "paralysed",
    "uz": "falaj qilmoq",
    "en": "paralyse"
   },
   {
    "f": "retracted",
    "uz": "qaytarib olmoq (maqolani)",
    "en": "retract"
   },
   {
    "f": "outbreaks",
    "uz": "epidemiya avj olishi",
    "en": "outbreak"
   },
   {
    "f": "vaccines",
    "uz": "vaksina",
    "en": "vaccine"
   },
   {
    "f": "smallpox",
    "uz": "chechak",
    "en": "smallpox"
   },
   {
    "f": "ignorant",
    "uz": "johil, bexabar",
    "en": "ignorant"
   },
   {
    "f": "scandals",
    "uz": "janjal, mojaro",
    "en": "scandal"
   },
   {
    "f": "register",
    "uz": "reyestr, ro‘yxat",
    "en": "register"
   },
   {
    "f": "backfire",
    "uz": "teskari natija bermoq",
    "en": "backfire"
   },
   {
    "f": "vaccine",
    "uz": "vaksina",
    "en": "vaccine"
   },
   {
    "f": "refusal",
    "uz": "rad etish",
    "en": "refusal"
   },
   {
    "f": "opposed",
    "uz": "qarshi",
    "en": "opposed"
   },
   {
    "f": "foolish",
    "uz": "ahmoqona",
    "en": "foolish"
   },
   {
    "f": "measles",
    "uz": "qizamiq",
    "en": "measles"
   },
   {
    "f": "rubella",
    "uz": "qizilcha",
    "en": "rubella"
   },
   {
    "f": "newborn",
    "uz": "yangi tug‘ilgan",
    "en": "newborn"
   },
   {
    "f": "autism",
    "uz": "autizm",
    "en": "autism"
   },
   {
    "f": "immune",
    "uz": "immunitetga ega",
    "en": "immune"
   },
   {
    "f": "polio",
    "uz": "poliomiyelit",
    "en": "polio"
   },
   {
    "f": "mumps",
    "uz": "tepki (parotit)",
    "en": "mumps"
   }
  ],
  "ideas": [
   {
    "label": "Success",
    "text": "smallpox eradicated, polio nearly gone; about 154 million lives saved in 50 years (WHO, 2024)."
   },
   {
    "label": "Hesitancy",
    "text": "not the same as anti-vaccine; factors — confidence, complacency, convenience."
   },
   {
    "label": "Misinformation",
    "text": "the fraudulent 1998 autism study, retracted in 2010; spread on social media; measles returns below 95% coverage."
   },
   {
    "label": "Solutions",
    "text": "trusted health workers who listen, easy free access, local voices, explaining disease risks; herd immunity protects the vulnerable."
   }
  ],
  "gloss": {
   "vaccines": "vaksina",
   "are": "bo‘lmoq (…dir)",
   "among": "orasida",
   "the": "(aniq artikl)",
   "greatest": "katta, ajoyib",
   "achievements": "yutuq",
   "in": "…da, ichida",
   "history": "tarix",
   "of": "…ning",
   "medicine": "dori, tibbiyot",
   "smallpox": "chechak",
   "which": "qaysi",
   "killed": "o‘ldirmoq",
   "hundreds": "yuz",
   "millions": "million",
   "people": "odamlar",
   "twentieth": "yigirmanchi",
   "century": "asr",
   "alone": "yolg‘iz",
   "was": "edi",
   "eradicated": "butunlay yo‘q qilmoq",
   "through": "orqali",
   "vaccination": "emlash",
   "polio": "poliomiyelit",
   "once": "bir marta",
   "a": "bitta, bir (artikl)",
   "disease": "kasallik (tibbiy)",
   "that": "u; bu; …ki",
   "paralysed": "falaj qilmoq",
   "thousands": "ming",
   "children": "bolalar",
   "every": "har bir",
   "year": "yil",
   "has": "ega bo‘lmoq",
   "been": "bo‘lgan",
   "eliminated": "yo‘q qilmoq",
   "from": "…dan",
   "most": "eng ko‘p; ko‘pchilik",
   "world": "dunyo",
   "study": "o‘qimoq; tadqiqot",
   "published": "nashr etmoq",
   "by": "tomonidan; yonida",
   "health": "sog‘liq",
   "organization": "tashkilot",
   "estimated": "taxmin qilmoq, baholamoq",
   "programmes": "dasturlamoq / dastur",
   "had": "ega edi",
   "saved": "tejamoq; qutqarmoq",
   "around": "atrofida",
   "one": "bir",
   "hundred": "yuz",
   "and": "va",
   "fifty": "ellik",
   "four": "to‘rt",
   "million": "million",
   "lives": "hayot",
   "over": "ustida; …dan ortiq",
   "previous": "oldingi",
   "years": "yil",
   "them": "ularni",
   "young": "yosh",
   "yet": "hali; ammo",
   "who": "kim",
   "listed": "ro‘yxat",
   "vaccine": "vaksina",
   "hesitancy": "ikkilanish",
   "delay": "kechiktirmoq / kechikish",
   "acceptance": "qabul qilish",
   "or": "yoki",
   "refusal": "rad etish",
   "despite": "...ga qaramay",
   "their": "ularning",
   "availability": "mavjudlik",
   "as": "…dek; sifatida",
   "ten": "o‘n",
   "biggest": "katta",
   "threats": "tahdid",
   "to": "…ga",
   "global": "global, dunyo miqyosidagi",
   "is": "bo‘lmoq (…dir)",
   "not": "emas",
   "same": "bir xil",
   "being": "bo‘layotgan",
   "strongly": "kuchli",
   "anti": "qarshi",
   "hesitant": "ikkilanuvchi, cho‘chib turuvchi",
   "opposed": "qarshi",
   "all": "hamma, barcha",
   "they": "ular",
   "may": "…ishi mumkin",
   "simply": "oddiygina",
   "have": "ega bo‘lmoq",
   "questions": "savol",
   "worry": "xavotirlanmoq",
   "about": "haqida; taxminan",
   "side": "tomon, jamoa",
   "effects": "ta’sir, natija",
   "prefer": "afzal ko‘rmoq",
   "accept": "qabul qilmoq",
   "some": "ba’zi; biroz",
   "but": "lekin",
   "others": "boshqa",
   "understanding": "tushunmoq",
   "reasons": "sabab",
   "essential": "zarur; muhim",
   "because": "chunki",
   "treating": "davolamoq",
   "ignorant": "johil, bexabar",
   "foolish": "ahmoqona",
   "tends": "moyil bo‘lmoq",
   "increase": "oshish",
   "resistance": "qarshilik",
   "rather": "ancha; afzal ko‘rmoq",
   "than": "…dan (ko‘ra)",
   "reduce": "kamaytirmoq",
   "it": "u (narsa)",
   "researchers": "tadqiqotchi",
   "identified": "aniqlamoq",
   "several": "bir nechta",
   "factors": "omil",
   "influence": "ta’sir",
   "people's": "odamlar",
   "decisions": "qaror",
   "confidence": "o‘ziga ishonch",
   "trust": "ishonmoq / ishonch",
   "safety": "xavfsizlik",
   "effectiveness": "samaradorlik",
   "professionals": "professional, kasbiy",
   "give": "bermoq",
   "governments": "hukumat",
   "companies": "kompaniya",
   "behind": "orqasida",
   "where": "qayerda",
   "institutions": "muassasa",
   "low": "past",
   "for": "uchun",
   "example": "misol",
   "corruption": "korruptsiya, poraxo‘rlik",
   "past": "o‘tmish",
   "scandals": "janjal, mojaro",
   "often": "tez-tez",
   "higher": "baland",
   "second": "ikkinchi; soniya",
   "factor": "omil",
   "complacency": "beparvolik, o‘zidan mamnunlik",
   "ironically": "kinoyali tarzda",
   "victims": "jabrlanganlar",
   "own": "o‘z",
   "success": "muvaffaqiyat",
   "parents": "ota-ona",
   "today": "bugun",
   "never": "hech qachon",
   "seen": "ko‘rilgan",
   "child": "bola",
   "die": "vafot etmoq",
   "measles": "qizamiq",
   "diphtheria": "difteriya",
   "these": "bular",
   "diseases": "kasallik (tibbiy)",
   "no": "yo‘q; hech",
   "longer": "uzun; uzoq",
   "seem": "ko‘rinmoq",
   "dangerous": "xavfli",
   "while": "…ayotganda",
   "rare": "kam uchraydigan",
   "more": "ko‘proq",
   "real": "haqiqiy",
   "third": "uchinchi",
   "convenience": "qulaylik",
   "if": "agar",
   "expensive": "qimmat",
   "clinics": "poliklinika",
   "far": "uzoq",
   "away": "uzoqqa",
   "appointments": "uchrashuv (shifokor)",
   "difficult": "qiyin",
   "arrange": "tartibga solmoq / kelishmoq",
   "get": "olmoq; bo‘lib qolmoq",
   "vaccinated": "emlangan",
   "even": "hatto",
   "intend": "niyat qilmoq",
   "misinformation": "noto‘g‘ri ma’lumot",
   "plays": "o‘ynamoq",
   "major": "asosiy; mutaxassislik",
   "role": "rol; vazifa",
   "too": "ham; juda (ortiqcha)",
   "british": "britaniyalik",
   "doctor": "shifokor",
   "small": "kichik",
   "medical": "tibbiy",
   "journal": "jurnal",
   "suggesting": "taklif qilmoq",
   "link": "bog‘lamoq / havola",
   "between": "orasida",
   "mumps": "tepki (parotit)",
   "rubella": "qizilcha",
   "autism": "autizm",
   "later": "keyinroq",
   "found": "topdi",
   "be": "bo‘lmoq (…dir)",
   "fraudulent": "soxta",
   "retracted": "qaytarib olmoq (maqolani)",
   "author": "muallif",
   "removed": "olib tashlamoq",
   "register": "reyestr, ro‘yxat",
   "dozens": "o‘nlab",
   "large": "katta",
   "studies": "o‘qimoq; tadqiqot",
   "involving": "o‘z ichiga olmoq, jalb qilmoq",
   "nevertheless": "shunga qaramay",
   "claim": "da’vo qilmoq",
   "spread": "tarqalish",
   "widely": "engli; keng",
   "still": "hali ham",
   "repeated": "takrorlamoq",
   "particularly": "ayniqsa",
   "on": "…da, ustida",
   "social": "ijtimoiy",
   "media": "ommaviy axborot vositalari",
   "emotional": "hissiy",
   "personal": "shaxsiy",
   "stories": "hikoya",
   "travel": "sayohat qilmoq",
   "faster": "tez",
   "scientific": "ilmiy",
   "evidence": "dalil",
   "consequences": "oqibat",
   "measurable": "o‘lchash mumkin bo‘lgan",
   "contagious": "yuqumli",
   "known": "ma’lum, taniqli",
   "infected": "yuqtirmoq",
   "person": "odam, shaxs",
   "can": "…a olmoq",
   "infect": "yuqtirmoq",
   "up": "yuqoriga",
   "nine": "to‘qqiz",
   "out": "tashqariga",
   "unprotected": "himoyasiz",
   "prevent": "oldini olmoq",
   "outbreaks": "epidemiya avj olishi",
   "ninety": "to‘qson",
   "five": "besh",
   "percent": "foiz",
   "population": "aholi",
   "needs": "kerak bo‘lmoq",
   "immune": "immunitetga ega",
   "when": "qachon; …ganda",
   "rates": "sur’at; tezlik",
   "fall": "yiqilmoq",
   "below": "ostida",
   "this": "bu",
   "level": "daraja",
   "returns": "qaytmoq",
   "recent": "yaqindagi",
   "occurred": "yuz bermoq",
   "many": "ko‘p",
   "countries": "mamlakat",
   "previously": "ilgari",
   "under": "ostida",
   "control": "nazorat",
   "causing": "sabab bo‘lmoq / sabab",
   "deaths": "o‘lim",
   "could": "…a olardi",
   "prevented": "oldini olmoq",
   "how": "qanday; qancha",
   "addressed": "hal qilingan",
   "research": "tadqiqot",
   "suggests": "taklif qilmoq",
   "presenting": "mavjud, hozir",
   "facts": "fakt",
   "enough": "yetarli",
   "aggressive": "tajovuzkor",
   "arguments": "bahs, tortishuv",
   "backfire": "teskari natija bermoq",
   "workers": "ishchi",
   "usually": "odatda",
   "trusted": "ishonmoq / ishonch",
   "source": "manba",
   "information": "ma’lumot",
   "so": "shuning uchun; shunday",
   "training": "poyezd",
   "listen": "tinglamoq",
   "concerns": "tashvish; tashvishga solmoq",
   "respectfully": "hurmat bilan",
   "answer": "javob bermoq; javob",
   "honestly": "halol",
   "effective": "samarali",
   "strategies": "strategiya",
   "making": "qilmoq, yasamoq",
   "easy": "oson",
   "free": "bepul; bo‘sh",
   "nearby": "yaqin, yaqin atrofda",
   "with": "bilan",
   "reminders": "eslatmalar",
   "removes": "olib tashlamoq",
   "practical": "amaliy, foydali",
   "barriers": "to‘siq",
   "make": "qilmoq, yasamoq",
   "certain": "aniq, ishonchli",
   "requirement": "talab",
   "attending": "qatnashmoq (darsga)",
   "school": "maktab",
   "although": "garchi",
   "such": "shunday",
   "policies": "siyosat; qoida",
   "debated": "bahs, munozara",
   "communication": "muloqot, aloqa",
   "campaigns": "kampaniya, harakat",
   "work": "ishlamoq; ish",
   "best": "eng yaxshi",
   "come": "kelmoq",
   "local": "mahalliy",
   "voices": "ovoz",
   "community": "jamoa, hamjamiyat",
   "religious": "diniy",
   "leaders": "rahbar, yetakchi",
   "explain": "tushuntirmoq",
   "only": "faqat",
   "risks": "xavf ostiga qo‘ymoq / xavf, tavakkal",
   "very": "juda",
   "also": "ham, shuningdek",
   "much": "ko‘p",
   "larger": "katta",
   "ultimately": "oxir-oqibat",
   "an": "bitta, bir (artikl)",
   "individual": "alohida shaxs",
   "choice": "tanlov",
   "collective": "jamlovchi",
   "protect": "himoya qilmoq",
   "those": "ular, o‘shalar",
   "cannot": "…a olmaydi",
   "newborn": "yangi tug‘ilgan",
   "babies": "chaqaloq",
   "weakened": "zaiflashgan",
   "systems": "tizim",
   "herd": "poda",
   "immunity": "immunitet, qarshilik kuchi",
   "reminder": "eslatmoq",
   "public": "jamoatchilik; ommaviy",
   "depends": "bog‘liq bo‘lmoq",
   "patients": "bemorlar",
   "doctors": "shifokor",
   "citizens": "fuqaro",
   "neighbours": "qo‘shni"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "The WHO listed vaccine hesitancy as one of the ten biggest threats to global health in 2019.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Most vaccine-hesitant people are opposed to all vaccines.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "The 1998 study was retracted in 2010.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Large studies have found a weak link between vaccines and autism.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Measles outbreaks have increased most in Europe.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "Why are vaccines described as \"victims of their own success\"?",
    "options": [
     "They are too expensive to produce.",
     "Because most parents have never seen the diseases, these no longer seem dangerous.",
     "Too many people want them."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Who is usually the most trusted source of information about vaccines?",
    "options": [
     "politicians",
     "health workers",
     "journalists"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Around ___ percent of a population needs to be immune to prevent measles outbreaks.",
    "answer": "ninety-five|95"
   },
   {
    "type": "gap",
    "q": "Aggressive arguments can ___ .",
    "answer": "backfire"
   },
   {
    "type": "gap",
    "q": "Vaccination protects people who cannot be vaccinated through herd ___ .",
    "answer": "immunity"
   }
  ],
  "length": 640
 },
 {
  "n": 14,
  "week": 5,
  "topic": "Education",
  "title": "Artificial intelligence in the classroom",
  "gapWords": 3,
  "text": [
   "When ChatGPT was released to the public in November 2022, it reached a hundred million users within about two months, faster than any consumer application before it. Teachers were among the first to feel the impact. Almost overnight, students had access to a tool that could write essays, solve maths problems, summarise books and produce computer code in seconds. Some schools and universities responded by banning it; others rushed to rewrite their assignments. A few years later, generative artificial intelligence has become a permanent part of education, and the debate has shifted from whether it should be used to how.",
   "The most immediate concern was cheating. If an AI can produce a competent essay on almost any topic, how can teachers know whether students have done their own work? Detection tools were quickly developed, but they proved unreliable: they missed AI-generated text and, more worryingly, sometimes falsely accused students, particularly those writing in a second language, whose writing can appear more predictable. Many educators concluded that trying to catch AI use was a losing battle, and that assessment itself needed to change. Some have returned to handwritten exams and oral presentations; others ask students to submit drafts, notes and reflections that show their thinking process, or design tasks that require personal experience, local knowledge or class discussions that an AI cannot easily reproduce.",
   "A deeper concern is learning itself. Writing an essay is not only a way of showing knowledge but a way of developing it: struggling to organise ideas, find evidence and express an argument clearly is precisely how students learn to think. Psychologists call this kind of challenge \"desirable difficulty\". If students hand over the struggle to a machine, they may produce better-looking work while learning less. Some early studies have found that students who used AI to complete practice exercises performed better during practice but worse in later tests taken without it, unless the AI was designed to guide them rather than simply give answers.",
   "Yet the same technology also offers remarkable opportunities. Used well, AI can act as a patient tutor available at any time, explaining a concept in different ways, giving instant feedback on a draft or generating practice questions at exactly the right level. For students who cannot afford private tutoring, this could reduce inequality. Language learners can practise conversation, ask for explanations of grammar or vocabulary and receive corrections without embarrassment. Teachers can use AI to prepare materials, adapt texts for different levels and reduce time spent on administration, freeing them to focus on their students.",
   "There are other risks as well. AI systems sometimes produce \"hallucinations\" — confident statements that are completely false, including invented facts and sources. They can reflect biases present in their training data. Questions of privacy arise when students enter personal information into commercial systems. And access is unequal: students with fast internet and paid subscriptions may benefit far more than others.",
   "Many education systems are therefore focusing on AI literacy: teaching students how these tools work, what they can and cannot do, how to check their output and when using them is appropriate. UNESCO, the United Nations' education organisation, published guidance in 2023 calling for a human-centred approach, including age limits and teacher training. Some schools now set clear rules for each task, explaining whether AI is forbidden, allowed for brainstorming only, or allowed with acknowledgement.",
   "The arrival of AI may ultimately force schools to reconsider a fundamental question: what is education for? If machines can produce information and even polished writing, the most valuable human skills may be the ability to ask good questions, judge the quality of answers, think critically, communicate with others and take responsibility for one's own ideas. These are not skills that AI makes unnecessary. They are skills it makes more important than ever."
  ],
  "words": [
   {
    "en": "release",
    "uz": "chiqarmoq (ommaga)"
   },
   {
    "en": "consumer",
    "uz": "iste’molchi"
   },
   {
    "en": "summarise",
    "uz": "qisqacha bayon qilmoq"
   },
   {
    "en": "assignment",
    "uz": "topshiriq"
   },
   {
    "en": "generative",
    "uz": "generativ (yaratuvchi)"
   },
   {
    "en": "competent",
    "uz": "malakali, yaxshi darajadagi"
   },
   {
    "en": "unreliable",
    "uz": "ishonchsiz"
   },
   {
    "en": "falsely",
    "uz": "noto‘g‘ri, nohaq"
   },
   {
    "en": "accuse",
    "uz": "ayblamoq"
   },
   {
    "en": "predictable",
    "uz": "oldindan aytsa bo‘ladigan"
   },
   {
    "en": "handwritten",
    "uz": "qo‘lda yozilgan"
   },
   {
    "en": "oral",
    "uz": "og‘zaki"
   },
   {
    "en": "submit",
    "uz": "topshirmoq"
   },
   {
    "en": "draft",
    "uz": "qoralama"
   },
   {
    "en": "reflection",
    "uz": "mulohaza"
   },
   {
    "en": "desirable difficulty",
    "uz": "foydali qiyinchilik"
   },
   {
    "en": "hand over",
    "uz": "topshirib qo‘ymoq"
   },
   {
    "en": "remarkable",
    "uz": "ajoyib"
   },
   {
    "en": "instant",
    "uz": "bir zumda"
   },
   {
    "en": "embarrassment",
    "uz": "xijolat"
   },
   {
    "en": "hallucination",
    "uz": "gallyutsinatsiya (to‘qima javob)"
   },
   {
    "en": "subscription",
    "uz": "obuna"
   },
   {
    "en": "literacy",
    "uz": "savodxonlik"
   },
   {
    "en": "appropriate",
    "uz": "o‘rinli, mos"
   },
   {
    "en": "guidance",
    "uz": "yo‘riqnoma"
   },
   {
    "en": "human-centred",
    "uz": "insonga yo‘naltirilgan"
   },
   {
    "en": "forbidden",
    "uz": "taqiqlangan"
   },
   {
    "en": "brainstorming",
    "uz": "aqliy hujum"
   },
   {
    "en": "acknowledgement",
    "uz": "e’tirof etish"
   },
   {
    "en": "reconsider",
    "uz": "qayta ko‘rib chiqmoq"
   },
   {
    "en": "polished",
    "uz": "sayqallangan"
   }
  ],
  "marks": [
   {
    "f": "desirable difficulty",
    "uz": "foydali qiyinchilik",
    "en": "desirable difficulty"
   },
   {
    "f": "acknowledgement",
    "uz": "e’tirof etish",
    "en": "acknowledgement"
   },
   {
    "f": "hallucinations",
    "uz": "gallyutsinatsiya (to‘qima javob)",
    "en": "hallucination"
   },
   {
    "f": "embarrassment",
    "uz": "xijolat",
    "en": "embarrassment"
   },
   {
    "f": "subscriptions",
    "uz": "obuna",
    "en": "subscription"
   },
   {
    "f": "human-centred",
    "uz": "insonga yo‘naltirilgan",
    "en": "human-centred"
   },
   {
    "f": "brainstorming",
    "uz": "aqliy hujum",
    "en": "brainstorming"
   },
   {
    "f": "assignments",
    "uz": "topshiriq",
    "en": "assignment"
   },
   {
    "f": "predictable",
    "uz": "oldindan aytsa bo‘ladigan",
    "en": "predictable"
   },
   {
    "f": "handwritten",
    "uz": "qo‘lda yozilgan",
    "en": "handwritten"
   },
   {
    "f": "reflections",
    "uz": "mulohaza",
    "en": "reflection"
   },
   {
    "f": "appropriate",
    "uz": "o‘rinli, mos",
    "en": "appropriate"
   },
   {
    "f": "generative",
    "uz": "generativ (yaratuvchi)",
    "en": "generative"
   },
   {
    "f": "unreliable",
    "uz": "ishonchsiz",
    "en": "unreliable"
   },
   {
    "f": "remarkable",
    "uz": "ajoyib",
    "en": "remarkable"
   },
   {
    "f": "reconsider",
    "uz": "qayta ko‘rib chiqmoq",
    "en": "reconsider"
   },
   {
    "f": "summarise",
    "uz": "qisqacha bayon qilmoq",
    "en": "summarise"
   },
   {
    "f": "competent",
    "uz": "malakali, yaxshi darajadagi",
    "en": "competent"
   },
   {
    "f": "hand over",
    "uz": "topshirib qo‘ymoq",
    "en": "hand over"
   },
   {
    "f": "forbidden",
    "uz": "taqiqlangan",
    "en": "forbidden"
   },
   {
    "f": "released",
    "uz": "chiqarmoq (ommaga)",
    "en": "release"
   },
   {
    "f": "consumer",
    "uz": "iste’molchi",
    "en": "consumer"
   },
   {
    "f": "literacy",
    "uz": "savodxonlik",
    "en": "literacy"
   },
   {
    "f": "guidance",
    "uz": "yo‘riqnoma",
    "en": "guidance"
   },
   {
    "f": "polished",
    "uz": "sayqallangan",
    "en": "polished"
   },
   {
    "f": "falsely",
    "uz": "noto‘g‘ri, nohaq",
    "en": "falsely"
   },
   {
    "f": "accused",
    "uz": "ayblamoq",
    "en": "accuse"
   },
   {
    "f": "instant",
    "uz": "bir zumda",
    "en": "instant"
   },
   {
    "f": "submit",
    "uz": "topshirmoq",
    "en": "submit"
   },
   {
    "f": "drafts",
    "uz": "qoralama",
    "en": "draft"
   },
   {
    "f": "draft",
    "uz": "qoralama",
    "en": "draft"
   },
   {
    "f": "oral",
    "uz": "og‘zaki",
    "en": "oral"
   }
  ],
  "ideas": [
   {
    "label": "Change",
    "text": "ChatGPT (November 2022) reached 100 million users in two months; the debate moved from whether to how."
   },
   {
    "label": "Problems",
    "text": "cheating, unreliable detectors, losing \"desirable difficulty\", hallucinations, bias, privacy, unequal access."
   },
   {
    "label": "Opportunities",
    "text": "a patient tutor, instant feedback, practice for language learners, less administration for teachers."
   },
   {
    "label": "Responses",
    "text": "new kinds of assessment, AI literacy, UNESCO guidance (2023), clear rules; human skills become more important."
   }
  ],
  "gloss": {
   "when": "qachon; …ganda",
   "chatgpt": "ChatGPT",
   "was": "edi",
   "released": "chiqarmoq (ommaga)",
   "to": "…ga",
   "the": "(aniq artikl)",
   "public": "jamoatchilik; ommaviy",
   "in": "…da, ichida",
   "november": "noyabr",
   "it": "u (narsa)",
   "reached": "yetib bormoq",
   "a": "bitta, bir (artikl)",
   "hundred": "yuz",
   "million": "million",
   "users": "foydalanuvchi",
   "within": "ichida; davomida",
   "about": "haqida; taxminan",
   "two": "ikki",
   "months": "oy",
   "faster": "tez",
   "than": "…dan (ko‘ra)",
   "any": "har qanday; biror",
   "consumer": "iste’molchi",
   "application": "ariza",
   "before": "oldin",
   "teachers": "o‘qituvchi",
   "were": "edi",
   "among": "orasida",
   "first": "birinchi; avval",
   "feel": "his qilmoq",
   "impact": "ta’sir",
   "almost": "deyarli",
   "overnight": "bir kechada",
   "students": "o‘quvchi, talaba",
   "had": "ega edi",
   "access": "kirish imkoniyati",
   "tool": "asbob",
   "that": "u; bu; …ki",
   "could": "…a olardi",
   "write": "yozmoq",
   "essays": "insho",
   "solve": "hal qilmoq",
   "maths": "matematika",
   "problems": "muammo",
   "summarise": "qisqacha bayon qilmoq",
   "books": "kitob",
   "and": "va",
   "produce": "ishlab chiqarmoq",
   "computer": "kompyuter",
   "code": "kod",
   "seconds": "ikkinchi; soniya",
   "some": "ba’zi; biroz",
   "schools": "maktab",
   "universities": "universitet",
   "responded": "javob bermoq; munosabat bildirmoq",
   "by": "tomonidan; yonida",
   "banning": "taqiqlamoq",
   "others": "boshqa",
   "rushed": "shoshilmoq; shoshilish",
   "rewrite": "qayta yozmoq",
   "their": "ularning",
   "assignments": "topshiriq",
   "few": "oz",
   "years": "yil",
   "later": "keyinroq",
   "generative": "generativ (yaratuvchi)",
   "artificial": "sun’iy",
   "intelligence": "aql-zakovat",
   "has": "ega bo‘lmoq",
   "become": "bo‘lib qolmoq",
   "permanent": "doimiy",
   "part": "qism",
   "of": "…ning",
   "education": "ta’lim",
   "debate": "bahs, munozara",
   "shifted": "o‘zgarish, smena",
   "from": "…dan",
   "whether": "...mi yoki yo‘qmi",
   "should": "…ishi kerak",
   "be": "bo‘lmoq (…dir)",
   "used": "ishlatmoq",
   "how": "qanday; qancha",
   "most": "eng ko‘p; ko‘pchilik",
   "immediate": "darholgi",
   "concern": "tashvish; tashvishga solmoq",
   "cheating": "aldamoq, firibgarlik qilmoq",
   "if": "agar",
   "an": "bitta, bir (artikl)",
   "ai": "AI (sun’iy intellekt)",
   "can": "…a olmoq",
   "competent": "malakali, yaxshi darajadagi",
   "essay": "insho",
   "on": "…da, ustida",
   "topic": "mavzu, tema",
   "know": "bilmoq",
   "have": "ega bo‘lmoq",
   "done": "qilingan",
   "own": "o‘z",
   "work": "ishlamoq; ish",
   "detection": "aniqlash",
   "tools": "asbob",
   "quickly": "tez",
   "developed": "rivojlangan",
   "but": "lekin",
   "they": "ular",
   "proved": "isbotlamoq",
   "unreliable": "ishonchsiz",
   "missed": "o‘tkazib yubormoq",
   "generated": "hosil qilmoq",
   "text": "matn",
   "more": "ko‘proq",
   "worryingly": "xavotirli tomoni",
   "sometimes": "ba’zan",
   "falsely": "noto‘g‘ri, nohaq",
   "accused": "ayblamoq",
   "particularly": "ayniqsa",
   "those": "ular, o‘shalar",
   "writing": "yozmoq",
   "second": "ikkinchi; soniya",
   "language": "til",
   "whose": "kimning",
   "appear": "ko‘rinmoq",
   "predictable": "oldindan aytsa bo‘ladigan",
   "many": "ko‘p",
   "educators": "muallim, pedagog",
   "concluded": "xulosa qilmoq",
   "trying": "harakat qilmoq",
   "catch": "tutmoq, ushlamoq",
   "use": "ishlatmoq",
   "losing": "yo‘qotmoq",
   "battle": "jang, urush",
   "assessment": "baholash",
   "itself": "o‘zini",
   "needed": "kerak bo‘lmoq",
   "change": "o‘zgarmoq; o‘zgarish",
   "returned": "qaytmoq",
   "handwritten": "qo‘lda yozilgan",
   "exams": "imtihon",
   "oral": "og‘zaki",
   "presentations": "taqdimot",
   "ask": "so‘ramoq",
   "submit": "topshirmoq",
   "drafts": "qoralama",
   "notes": "emas",
   "reflections": "mulohaza",
   "show": "ko‘rsatmoq",
   "thinking": "o‘ylamoq",
   "process": "jarayon",
   "or": "yoki",
   "design": "loyihalashtirmoq / dizayn",
   "tasks": "vazifa",
   "require": "talab qilmoq, zarur bo‘lmoq",
   "personal": "shaxsiy",
   "experience": "boshdan kechirmoq / tajriba",
   "local": "mahalliy",
   "knowledge": "bilim",
   "class": "sinf; dars",
   "discussions": "muhokama",
   "cannot": "…a olmaydi",
   "easily": "oson",
   "reproduce": "ko‘paytirmoq",
   "deeper": "chuqur",
   "is": "bo‘lmoq (…dir)",
   "learning": "o‘rganmoq",
   "not": "emas",
   "only": "faqat",
   "way": "yo‘l; usul",
   "showing": "ko‘rsatmoq",
   "developing": "rivojlanayotgan",
   "struggling": "kurashmoq",
   "organise": "tashkil qilmoq",
   "ideas": "g‘oya, fikr",
   "find": "topmoq",
   "evidence": "dalil",
   "express": "ifodalamoq",
   "argument": "bahs, tortishuv",
   "clearly": "aniq, tushunarli",
   "precisely": "aniq; ravshan",
   "learn": "o‘rganmoq",
   "think": "o‘ylamoq",
   "psychologists": "psixolog",
   "call": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "this": "bu",
   "kind": "tur (a kind of — …ning bir turi); mehribon",
   "challenge": "da’vat qilmoq / qiyin vazifa",
   "desirable": "maqbul, foydali",
   "difficulty": "qiyinchilik",
   "hand": "qo‘l",
   "over": "ustida; …dan ortiq",
   "struggle": "kurashmoq",
   "machine": "mashina, qurilma",
   "may": "…ishi mumkin",
   "better": "yaxshiroq",
   "looking": "qaramoq",
   "while": "…ayotganda",
   "less": "kamroq",
   "early": "erta",
   "studies": "o‘qimoq; tadqiqot",
   "found": "topdi",
   "who": "kim",
   "complete": "tugatmoq, yakunlamoq",
   "practice": "amaliyot, mashq",
   "exercises": "mashq qilmoq / mashq",
   "performed": "ijro etmoq",
   "during": "davomida",
   "worse": "yomonroq",
   "tests": "test, sinov",
   "taken": "olingan",
   "without": "…siz",
   "unless": "agar ... bo‘lmasa",
   "designed": "loyihalashtirmoq / dizayn",
   "guide": "gid, yo‘lboshchi",
   "them": "ularni",
   "rather": "ancha; afzal ko‘rmoq",
   "simply": "oddiygina",
   "give": "bermoq",
   "answers": "javob bermoq; javob",
   "yet": "hali; ammo",
   "same": "bir xil",
   "technology": "texnologiya",
   "also": "ham, shuningdek",
   "offers": "taklif qilmoq",
   "remarkable": "ajoyib",
   "opportunities": "imkoniyat",
   "well": "yaxshi",
   "act": "harakat qilmoq",
   "as": "…dek; sifatida",
   "patient": "bemor",
   "tutor": "repetitor, o‘qituvchi",
   "available": "mavjud; foydalanish mumkin",
   "at": "…da",
   "time": "vaqt; marta",
   "explaining": "tushuntirmoq",
   "concept": "tushuncha",
   "different": "turli; farqli",
   "ways": "yo‘l; usul",
   "giving": "bermoq",
   "instant": "bir zumda",
   "feedback": "fikr-mulohaza; qaytar aloqa",
   "draft": "qoralama",
   "generating": "hosil qilmoq",
   "questions": "savol",
   "exactly": "aniq",
   "right": "to‘g‘ri; o‘ng",
   "level": "daraja",
   "for": "uchun",
   "afford": "pul yetkazmoq (xarid uchun)",
   "private": "shaxsiy, maxfiy",
   "tutoring": "repetitor, o‘qituvchi",
   "reduce": "kamaytirmoq",
   "inequality": "tengsizlik",
   "learners": "o‘quvchilar",
   "practise": "mashq qilmoq",
   "conversation": "suhbat",
   "explanations": "tushuntirish",
   "grammar": "grammatika",
   "vocabulary": "lug‘at (so‘z boyligi)",
   "receive": "qabul qilmoq; olmoq",
   "corrections": "tuzatishlar",
   "embarrassment": "xijolat",
   "prepare": "tayyorlamoq",
   "materials": "material, mato",
   "adapt": "moslashmoq",
   "texts": "matn",
   "levels": "daraja",
   "spent": "sarfladi",
   "administration": "boshqaruv; ma’muriyat",
   "freeing": "bepul; bo‘sh",
   "focus": "diqqatni jamlamoq",
   "there": "u yerda; (there is/are) bor",
   "are": "bo‘lmoq (…dir)",
   "other": "boshqa",
   "risks": "xavf ostiga qo‘ymoq / xavf, tavakkal",
   "systems": "tizim",
   "hallucinations": "gallyutsinatsiya (to‘qima javob)",
   "confident": "o‘ziga ishonchli",
   "statements": "bayonot, gap",
   "completely": "butunlay",
   "false": "yolg‘on, noto‘g‘ri",
   "including": "o‘z ichiga olmoq",
   "invented": "ixtiro qilmoq",
   "facts": "fakt",
   "sources": "manba",
   "reflect": "aks ettirmoq; o‘ylamoq",
   "biases": "tarafkashlik",
   "present": "mavjud, hozir",
   "training": "poyezd",
   "data": "ma’lumotlar",
   "privacy": "shaxsiy hayot",
   "arise": "paydo bo‘lmoq",
   "enter": "kirmoq",
   "information": "ma’lumot",
   "into": "ichiga",
   "commercial": "reklama, tijoriy",
   "unequal": "teng emas",
   "with": "bilan",
   "fast": "tez",
   "internet": "internet",
   "paid": "to‘ladi",
   "subscriptions": "obuna",
   "benefit": "foyda ko‘rmoq / foyda",
   "far": "uzoq",
   "therefore": "shuning uchun",
   "focusing": "diqqatni jamlamoq",
   "literacy": "savodxonlik",
   "teaching": "o‘rgatmoq",
   "these": "bular",
   "what": "nima",
   "do": "qilmoq",
   "check": "tekshirmoq",
   "output": "ishlab chiqarish hajmi; natija",
   "using": "ishlatmoq",
   "appropriate": "o‘rinli, mos",
   "unesco": "YuNESKO",
   "united": "birlashgan",
   "nations": "millat",
   "organisation": "tashkilot",
   "published": "nashr etmoq",
   "guidance": "yo‘riqnoma",
   "calling": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "human": "inson",
   "centred": "markaz",
   "approach": "yaqinlashmoq",
   "age": "yosh",
   "limits": "cheklamoq / chegara",
   "teacher": "o‘qituvchi",
   "now": "hozir",
   "set": "qo‘ymoq; to‘plam",
   "clear": "aniq, tushunarli",
   "rules": "qoida",
   "each": "har bir",
   "task": "vazifa",
   "forbidden": "taqiqlangan",
   "allowed": "ruxsat etilgan",
   "brainstorming": "aqliy hujum",
   "acknowledgement": "e’tirof etish",
   "arrival": "yetib kelish",
   "ultimately": "oxir-oqibat",
   "force": "majburlamoq",
   "reconsider": "qayta ko‘rib chiqmoq",
   "fundamental": "asosiy; fundamental",
   "question": "savol",
   "machines": "mashina, qurilma",
   "even": "hatto",
   "polished": "sayqallangan",
   "valuable": "qimmatli / foydali",
   "skills": "mahorat, ko‘nikma",
   "ability": "qobiliyat",
   "good": "yaxshi",
   "judge": "baholamoq, hukm qilmoq",
   "quality": "sifat",
   "critically": "tanqidiy; muhim",
   "communicate": "muloqot qilmoq",
   "take": "olmoq",
   "responsibility": "mas’uliyat",
   "one's": "bir",
   "makes": "qilmoq, yasamoq",
   "unnecessary": "keraksiz",
   "important": "muhim",
   "ever": "biror marta; hech qachon"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "ChatGPT reached a hundred million users within about two months.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "AI detection tools proved to be very reliable.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Detection tools sometimes falsely accused students writing in a second language.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "All schools banned ChatGPT in 2023.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Most teachers now use AI to prepare materials.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "What did some early studies find about students who used AI for practice exercises?",
    "options": [
     "They did better in later tests.",
     "They did better during practice but worse in later tests without AI.",
     "They stopped doing homework."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "According to the writer, which skills become more important because of AI?",
    "options": [
     "typing quickly and memorising facts",
     "asking good questions, judging answers and thinking critically",
     "using many apps"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Struggling to organise ideas is a kind of desirable ___ .",
    "answer": "difficulty"
   },
   {
    "type": "gap",
    "q": "Confident false statements produced by AI are called ___ .",
    "answer": "hallucinations"
   },
   {
    "type": "gap",
    "q": "UNESCO called for a ___ approach.",
    "answer": "human-centred"
   }
  ],
  "length": 632
 },
 {
  "n": 15,
  "week": 5,
  "topic": "Environment",
  "title": "The water we do not see",
  "gapWords": 3,
  "text": [
   "How much water do you use in a day? Most people think of the water they drink, cook with and use for washing — perhaps one or two hundred litres. But this is only a small part of the story. Almost everything we eat, wear and buy required water to produce. The water used to make a product is known as its \"virtual water\", and when it is counted, the average person's daily water footprint rises to several thousand litres.",
   "The concept of virtual water was developed in the 1990s by the British geographer John Anthony Allan, who later won the Stockholm Water Prize for his work. The numbers can be surprising. According to estimates by the Water Footprint Network, producing a kilogram of beef requires, on average, around fifteen thousand litres of water, most of it used to grow animal feed. A cotton T-shirt can require more than two thousand litres, and a cup of coffee about one hundred and thirty litres. These figures vary greatly depending on climate, farming methods and whether the water comes from rain or from irrigation, which matters most in dry regions.",
   "Agriculture is by far the largest user of fresh water, accounting for around seventy percent of all withdrawals worldwide. As the global population grows and diets change, demand for water is increasing, while climate change is making rainfall less predictable in many regions. According to the United Nations, around two billion people still lack access to safely managed drinking water, and billions experience water scarcity for at least part of the year. Many of the world's great rivers, including the Colorado, the Yellow River and the Amu Darya, now carry far less water to their mouths than they once did, and in some years barely reach the sea at all.",
   "Virtual water also reveals hidden connections between countries. When a dry country imports wheat, it is effectively importing the water used to grow it, saving its own scarce supplies. Some researchers argue that this trade has helped to prevent water conflicts, as countries in the Middle East and North Africa, for example, rely on imported grain. On the other hand, exporting water-intensive crops from dry regions can be risky. Central Asia offers a clear example: the expansion of irrigated cotton in the Soviet era drew enormous volumes of water from the Amu Darya and Syr Darya rivers and contributed directly to the shrinking of the Aral Sea, one of the worst environmental disasters of the twentieth century.",
   "There are many ways to use water more wisely. In agriculture, drip irrigation, which delivers water directly to plant roots through pipes, can use far less water than traditional flood irrigation, in which fields are covered with water. Uzbekistan has been expanding drip irrigation and other water-saving technologies in recent years, and farmers are being encouraged to grow crops that need less water. Repairing leaking canals, which can lose a large share of their water before it reaches fields, is another important step. In cities, fixing leaks in pipes, reusing treated wastewater and pricing water so that it reflects its real value can reduce waste.",
   "Individuals can make a difference too, often more through what they buy than how long they spend in the shower. Wasting less food, eating less water-intensive meat, buying fewer but longer-lasting clothes and repairing rather than replacing products all reduce our hidden water footprint.",
   "Water has long been treated as cheap and unlimited. The idea of virtual water reminds us that it is neither. Every product carries a story of the rivers, aquifers and rain that made it possible — and understanding that story is the first step towards a future in which there is enough water for everyone."
  ],
  "words": [
   {
    "en": "virtual water",
    "uz": "virtual suv (yashirin suv sarfi)"
   },
   {
    "en": "water footprint",
    "uz": "suv izi"
   },
   {
    "en": "geographer",
    "uz": "geograf"
   },
   {
    "en": "withdrawal",
    "uz": "olish (suv)"
   },
   {
    "en": "rainfall",
    "uz": "yog‘ingarchilik"
   },
   {
    "en": "scarcity",
    "uz": "tanqislik"
   },
   {
    "en": "mouth",
    "uz": "(daryo) quyilish joyi"
   },
   {
    "en": "barely",
    "uz": "zo‘rg‘a"
   },
   {
    "en": "import",
    "uz": "import qilmoq"
   },
   {
    "en": "effectively",
    "uz": "amalda"
   },
   {
    "en": "scarce",
    "uz": "kam, tanqis"
   },
   {
    "en": "grain",
    "uz": "don"
   },
   {
    "en": "water-intensive",
    "uz": "ko‘p suv talab qiladigan"
   },
   {
    "en": "expansion",
    "uz": "kengayish"
   },
   {
    "en": "volume",
    "uz": "hajm"
   },
   {
    "en": "shrinking",
    "uz": "qisqarish"
   },
   {
    "en": "disaster",
    "uz": "falokat"
   },
   {
    "en": "drip irrigation",
    "uz": "tomchilatib sug‘orish"
   },
   {
    "en": "flood irrigation",
    "uz": "bostirib sug‘orish"
   },
   {
    "en": "leaking",
    "uz": "oqadigan"
   },
   {
    "en": "wastewater",
    "uz": "oqova suv"
   },
   {
    "en": "treated",
    "uz": "tozalangan"
   },
   {
    "en": "aquifer",
    "uz": "yer osti suv qatlami"
   },
   {
    "en": "unlimited",
    "uz": "cheksiz"
   }
  ],
  "marks": [
   {
    "f": "flood irrigation",
    "uz": "bostirib sug‘orish",
    "en": "flood irrigation"
   },
   {
    "f": "water footprint",
    "uz": "suv izi",
    "en": "water footprint"
   },
   {
    "f": "water-intensive",
    "uz": "ko‘p suv talab qiladigan",
    "en": "water-intensive"
   },
   {
    "f": "drip irrigation",
    "uz": "tomchilatib sug‘orish",
    "en": "drip irrigation"
   },
   {
    "f": "virtual water",
    "uz": "virtual suv (yashirin suv sarfi)",
    "en": "virtual water"
   },
   {
    "f": "withdrawals",
    "uz": "olish (suv)",
    "en": "withdrawal"
   },
   {
    "f": "effectively",
    "uz": "amalda",
    "en": "effectively"
   },
   {
    "f": "geographer",
    "uz": "geograf",
    "en": "geographer"
   },
   {
    "f": "wastewater",
    "uz": "oqova suv",
    "en": "wastewater"
   },
   {
    "f": "importing",
    "uz": "import qilmoq",
    "en": "import"
   },
   {
    "f": "expansion",
    "uz": "kengayish",
    "en": "expansion"
   },
   {
    "f": "shrinking",
    "uz": "qisqarish",
    "en": "shrinking"
   },
   {
    "f": "disasters",
    "uz": "falokat",
    "en": "disaster"
   },
   {
    "f": "unlimited",
    "uz": "cheksiz",
    "en": "unlimited"
   },
   {
    "f": "rainfall",
    "uz": "yog‘ingarchilik",
    "en": "rainfall"
   },
   {
    "f": "scarcity",
    "uz": "tanqislik",
    "en": "scarcity"
   },
   {
    "f": "imported",
    "uz": "import qilmoq",
    "en": "import"
   },
   {
    "f": "aquifers",
    "uz": "yer osti suv qatlami",
    "en": "aquifer"
   },
   {
    "f": "imports",
    "uz": "import qilmoq",
    "en": "import"
   },
   {
    "f": "volumes",
    "uz": "hajm",
    "en": "volume"
   },
   {
    "f": "leaking",
    "uz": "oqadigan",
    "en": "leaking"
   },
   {
    "f": "treated",
    "uz": "tozalangan",
    "en": "treated"
   },
   {
    "f": "mouths",
    "uz": "(daryo) quyilish joyi",
    "en": "mouth"
   },
   {
    "f": "barely",
    "uz": "zo‘rg‘a",
    "en": "barely"
   },
   {
    "f": "scarce",
    "uz": "kam, tanqis",
    "en": "scarce"
   },
   {
    "f": "grain",
    "uz": "don",
    "en": "grain"
   }
  ],
  "ideas": [
   {
    "label": "Concept",
    "text": "virtual water — the water used to make products (J. A. Allan); beef about 15,000 litres per kg, a T-shirt over 2,000."
   },
   {
    "label": "Scale",
    "text": "agriculture uses about 70% of fresh water; about two billion people lack safe drinking water; great rivers barely reach the sea."
   },
   {
    "label": "Trade",
    "text": "importing food saves water in dry countries; exporting thirsty crops is risky — cotton and the Aral Sea."
   },
   {
    "label": "Solutions",
    "text": "drip irrigation, repairing canals, reusing wastewater, fair water prices; individuals — less waste, less meat, fewer clothes."
   }
  ],
  "gloss": {
   "how": "qanday; qancha",
   "much": "ko‘p",
   "water": "suv",
   "do": "qilmoq",
   "you": "sen, siz",
   "use": "ishlatmoq",
   "in": "…da, ichida",
   "a": "bitta, bir (artikl)",
   "day": "kun",
   "most": "eng ko‘p; ko‘pchilik",
   "people": "odamlar",
   "think": "o‘ylamoq",
   "of": "…ning",
   "the": "(aniq artikl)",
   "they": "ular",
   "drink": "ichmoq",
   "cook": "ovqat pishirmoq",
   "with": "bilan",
   "and": "va",
   "for": "uchun",
   "washing": "yuvmoq",
   "perhaps": "ehtimol",
   "one": "bir",
   "or": "yoki",
   "two": "ikki",
   "hundred": "yuz",
   "litres": "litr",
   "but": "lekin",
   "this": "bu",
   "is": "bo‘lmoq (…dir)",
   "only": "faqat",
   "small": "kichik",
   "part": "qism",
   "story": "hikoya",
   "almost": "deyarli",
   "everything": "hamma narsa",
   "we": "biz",
   "eat": "yemoq",
   "wear": "kiymoq",
   "buy": "sotib olmoq",
   "required": "talab qilmoq, zarur bo‘lmoq",
   "to": "…ga",
   "produce": "ishlab chiqarmoq",
   "used": "ishlatmoq",
   "make": "qilmoq, yasamoq",
   "product": "mahsulot",
   "known": "ma’lum, taniqli",
   "as": "…dek; sifatida",
   "its": "uning",
   "virtual": "virtual",
   "when": "qachon; …ganda",
   "it": "u (narsa)",
   "counted": "sanamoq",
   "average": "o‘rtacha",
   "person's": "odam, shaxs",
   "daily": "kunlik",
   "footprint": "iz",
   "rises": "ko‘tarilish",
   "several": "bir nechta",
   "thousand": "ming",
   "concept": "tushuncha",
   "was": "edi",
   "developed": "rivojlangan",
   "s": "(1990s — 1990-yillar)",
   "by": "tomonidan; yonida",
   "british": "britaniyalik",
   "geographer": "geograf",
   "john": "Jon (ism)",
   "anthony": "Entoni (ism)",
   "allan": "Allan (familiya)",
   "who": "kim",
   "later": "keyinroq",
   "won": "yutdi",
   "stockholm": "Stokgolm",
   "prize": "mukofot; sovrin",
   "his": "uning",
   "work": "ishlamoq; ish",
   "numbers": "raqam; son",
   "can": "…a olmoq",
   "be": "bo‘lmoq (…dir)",
   "surprising": "hayrat, ajablanish",
   "according": "(according to — …ga ko‘ra)",
   "estimates": "taxmin qilmoq, baholamoq",
   "network": "tarmoq, aloqalar tizimi",
   "producing": "ishlab chiqarmoq",
   "kilogram": "kilogramm",
   "beef": "mol go‘shti",
   "requires": "talab qilmoq, zarur bo‘lmoq",
   "on": "…da, ustida",
   "around": "atrofida",
   "fifteen": "o‘n besh",
   "grow": "o‘smoq",
   "animal": "hayvon",
   "feed": "oziqlantirmoq",
   "cotton": "paxta, ip mato",
   "t": "(T-shirt — futbolka)",
   "shirt": "ko‘ylak",
   "require": "talab qilmoq, zarur bo‘lmoq",
   "more": "ko‘proq",
   "than": "…dan (ko‘ra)",
   "cup": "chashka, piyola",
   "coffee": "qahva",
   "about": "haqida; taxminan",
   "thirty": "o‘ttiz",
   "these": "bular",
   "figures": "raqam, ko‘rsatkich",
   "vary": "farq qilmoq, o‘zgarmoq",
   "greatly": "katta, ajoyib",
   "depending": "bog‘liq bo‘lmoq",
   "climate": "iqlim",
   "farming": "ferma",
   "methods": "usul",
   "whether": "...mi yoki yo‘qmi",
   "comes": "kelmoq",
   "from": "…dan",
   "rain": "yomg‘ir",
   "irrigation": "sug‘orish",
   "which": "qaysi",
   "matters": "ahamiyatga ega bo‘lmoq",
   "dry": "quruq",
   "regions": "hudud, mintaqa",
   "agriculture": "qishloq xo‘jaligi",
   "far": "uzoq",
   "largest": "katta",
   "user": "foydalanuvchi",
   "fresh": "toza; yangi",
   "accounting": "hisob",
   "seventy": "yetmish",
   "percent": "foiz",
   "all": "hamma, barcha",
   "withdrawals": "olish (suv)",
   "worldwide": "butun dunyo bo‘ylab",
   "global": "global, dunyo miqyosidagi",
   "population": "aholi",
   "grows": "o‘smoq",
   "diets": "ovqatlanish tartibi; parhez",
   "change": "o‘zgarmoq; o‘zgarish",
   "demand": "talab qilmoq",
   "increasing": "ortib borayotgan",
   "while": "…ayotganda",
   "making": "qilmoq, yasamoq",
   "rainfall": "yog‘ingarchilik",
   "less": "kamroq",
   "predictable": "oldindan aytsa bo‘ladigan",
   "many": "ko‘p",
   "united": "birlashgan",
   "nations": "millat",
   "billion": "milliard",
   "still": "hali ham",
   "lack": "yetishmaslik, kamlik",
   "access": "kirish imkoniyati",
   "safely": "xavfsiz",
   "managed": "boshqarmoq",
   "drinking": "ichmoq",
   "billions": "milliard",
   "experience": "boshdan kechirmoq / tajriba",
   "scarcity": "tanqislik",
   "at": "…da",
   "least": "eng kami",
   "year": "yil",
   "world's": "dunyo",
   "great": "katta, ajoyib",
   "rivers": "daryo",
   "including": "o‘z ichiga olmoq",
   "colorado": "Kolorado",
   "yellow": "sariq",
   "river": "daryo",
   "amu": "Amudaryo",
   "darya": "daryo (Amudaryo, Sirdaryo)",
   "now": "hozir",
   "carry": "olib yurmoq, tashimoq",
   "their": "ularning",
   "mouths": "(daryo) quyilish joyi",
   "once": "bir marta",
   "did": "qildi",
   "some": "ba’zi; biroz",
   "years": "yil",
   "barely": "zo‘rg‘a",
   "reach": "yetib bormoq",
   "sea": "dengiz",
   "also": "ham, shuningdek",
   "reveals": "oshkor qilmoq",
   "hidden": "yashirin",
   "connections": "aloqa, bog‘lanish",
   "between": "orasida",
   "countries": "mamlakat",
   "country": "mamlakat",
   "imports": "import qilmoq",
   "wheat": "bug‘doy",
   "effectively": "amalda",
   "importing": "import qilmoq",
   "saving": "qutqarib; tejash",
   "own": "o‘z",
   "scarce": "kam, tanqis",
   "supplies": "zaxiralar, ta’minot",
   "researchers": "tadqiqotchi",
   "argue": "bahslashmoq",
   "that": "u; bu; …ki",
   "trade": "savdo qilmoq",
   "has": "ega bo‘lmoq",
   "helped": "yordam bermoq; yordam",
   "prevent": "oldini olmoq",
   "conflicts": "mojaro; ziddiyat",
   "middle": "o‘rta; markaz",
   "east": "sharq",
   "north": "shimol",
   "africa": "Afrika",
   "example": "misol",
   "rely": "tayanmoq",
   "imported": "import qilmoq",
   "grain": "don",
   "other": "boshqa",
   "hand": "qo‘l",
   "exporting": "eksport qilmoq",
   "intensive": "jadal",
   "crops": "ekinlar",
   "risky": "xavfli",
   "central": "markaziy",
   "asia": "Osiyo",
   "offers": "taklif qilmoq",
   "clear": "aniq, tushunarli",
   "expansion": "kengayish",
   "irrigated": "sug‘ormoq",
   "soviet": "sovet",
   "era": "davr",
   "drew": "chizdi",
   "enormous": "ulkan",
   "volumes": "hajm",
   "syr": "Sirdaryo",
   "contributed": "hissa qo‘shmoq",
   "directly": "to‘g‘ridan-to‘g‘ri",
   "shrinking": "qisqarish",
   "aral": "Orol",
   "worst": "eng yomon",
   "environmental": "ekologik, atrof-muhit",
   "disasters": "falokat",
   "twentieth": "yigirmanchi",
   "century": "asr",
   "there": "u yerda; (there is/are) bor",
   "are": "bo‘lmoq (…dir)",
   "ways": "yo‘l; usul",
   "wisely": "dono; oqil",
   "drip": "tomchilamoq",
   "delivers": "yetkazib bermoq",
   "plant": "o‘simlik; ekmoq",
   "roots": "ildizlar",
   "through": "orqali",
   "pipes": "quvur",
   "traditional": "an’anaviy",
   "flood": "suv toshqini",
   "fields": "dala, maydon",
   "covered": "yopmoq",
   "uzbekistan": "O‘zbekiston",
   "been": "bo‘lgan",
   "expanding": "kengayib borayotgan",
   "technologies": "texnologiya",
   "recent": "yaqindagi",
   "farmers": "dehqon",
   "being": "bo‘layotgan",
   "encouraged": "rag‘batlantirmoq",
   "need": "kerak bo‘lmoq",
   "repairing": "ta’mirlamoq",
   "leaking": "oqadigan",
   "canals": "kanal",
   "lose": "yo‘qotmoq",
   "large": "katta",
   "share": "bo‘lishmoq",
   "before": "oldin",
   "reaches": "yetib bormoq",
   "another": "boshqa bir",
   "important": "muhim",
   "step": "qadam",
   "cities": "shahar",
   "fixing": "ta’mirlamoq",
   "leaks": "oqish",
   "reusing": "qayta ishlatmoq",
   "treated": "tozalangan",
   "wastewater": "oqova suv",
   "pricing": "narx",
   "so": "shuning uchun; shunday",
   "reflects": "aks ettirmoq; o‘ylamoq",
   "real": "haqiqiy",
   "value": "qiymat",
   "reduce": "kamaytirmoq",
   "waste": "isrof qilmoq / chiqindi",
   "individuals": "alohida shaxs",
   "difference": "farq",
   "too": "ham; juda (ortiqcha)",
   "often": "tez-tez",
   "what": "nima",
   "long": "uzun; uzoq",
   "spend": "sarflamoq",
   "shower": "dush",
   "wasting": "isrof qilmoq / chiqindi",
   "food": "ovqat",
   "eating": "yemoq",
   "meat": "go‘sht",
   "buying": "sotib olmoq",
   "fewer": "oz",
   "longer": "uzun; uzoq",
   "lasting": "oxirgi",
   "clothes": "kiyim-kechak",
   "rather": "ancha; afzal ko‘rmoq",
   "replacing": "almashtirmoq",
   "products": "mahsulotlar",
   "our": "bizning",
   "cheap": "arzon",
   "unlimited": "cheksiz",
   "idea": "g‘oya, fikr",
   "reminds": "eslatmoq",
   "us": "bizni",
   "neither": "ikkalasidan ham hech biri",
   "every": "har bir",
   "carries": "olib yurmoq, tashimoq",
   "aquifers": "yer osti suv qatlami",
   "made": "qildi, yasadi",
   "possible": "mumkin",
   "understanding": "tushunmoq",
   "first": "birinchi; avval",
   "towards": "tomon",
   "future": "kelajak",
   "enough": "yetarli",
   "everyone": "hamma"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "The concept of virtual water was developed in the 1990s.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Most of the water used to produce beef is used to grow animal feed.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Agriculture accounts for around seventy percent of fresh water withdrawals.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Drip irrigation uses more water than flood irrigation.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Uzbekistan has stopped growing cotton.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "How can importing wheat help a dry country?",
    "options": [
     "It makes bread cheaper.",
     "It effectively imports the water used to grow the wheat.",
     "It creates more farms."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "According to the writer, how can individuals reduce their water footprint most?",
    "options": [
     "by taking shorter showers only",
     "through what they buy, such as less meat and fewer clothes",
     "by drinking less water"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "A cotton T-shirt can require more than two ___ litres.",
    "answer": "thousand"
   },
   {
    "type": "gap",
    "q": "Repairing ___ canals is another important step.",
    "answer": "leaking"
   },
   {
    "type": "gap",
    "q": "Rivers, ___ and rain make every product possible.",
    "answer": "aquifers"
   }
  ],
  "length": 622
 },
 {
  "n": 16,
  "week": 6,
  "topic": "Technology",
  "title": "Smartphones and the teenage mind",
  "gapWords": 3,
  "text": [
   "Around the early 2010s, something changed in the lives of teenagers. Smartphones with front-facing cameras and fast mobile internet became common, and social media platforms built around images, likes and endless scrolling became central to young people's social lives. At roughly the same time, in the United States, the United Kingdom and several other countries, rates of anxiety, depression and self-harm among adolescents — particularly girls — began to rise sharply. Were the two trends connected?",
   "Some prominent researchers believe they were. They argue that smartphones and social media have \"rewired\" childhood, replacing face-to-face play, physical activity and sleep with hours of screen time. Social media, in this view, exposes young people to constant social comparison with idealised images, to cyberbullying and to pressure to perform for an audience, while notifications fragment their attention. Girls may be especially affected because their online lives often centre on appearance and relationships. Supporters of this view point to surveys showing that heavy users report worse mental health than light users, and to some experiments in which adults who reduced their social media use reported feeling better.",
   "Other researchers are more sceptical. They point out that the association between screen time and well-being in large datasets is generally small — in one widely discussed analysis, comparable to the association between well-being and eating potatoes. Correlation does not prove causation: teenagers who are already unhappy may use social media more, rather than social media making them unhappy. Mental health has also been affected by many other factors during the same period, including academic pressure, economic insecurity and changes in how distress is diagnosed and discussed. And in many countries, the trends do not fit the smartphone explanation neatly. Critics warn that focusing on phones may distract attention from other causes and from the needs of young people who find valuable support and community online, including those who feel isolated where they live.",
   "Despite this scientific disagreement, governments have increasingly acted. Many countries, including France, the Netherlands and several others, have restricted or banned mobile phones in schools, with the aim of improving concentration and encouraging face-to-face interaction during breaks. In late 2024, Australia passed a law requiring social media platforms to take reasonable steps to prevent children under sixteen from having accounts, which came into effect at the end of 2025. Elsewhere, regulators have demanded that platforms change their design for young users, for example by turning off autoplay, limiting notifications at night and making accounts private by default.",
   "These policies raise practical and ethical questions. How can age be verified without collecting large amounts of personal data? Will teenagers simply move to less regulated platforms or use their parents' accounts? Is it right to restrict young people's access to information and communication? Supporters respond that societies already set age limits for driving, alcohol and many other activities, and that the burden of proof should lie with technology companies to show their products are safe for children.",
   "For families, many experts recommend a balanced approach rather than panic. Practical steps include keeping phones out of bedrooms at night, since sleep is one of the factors most clearly linked to mental health; agreeing on screen-free times, such as meals; delaying the age at which children get their first smartphone; and, perhaps most importantly, talking openly with young people about what they do online and how it makes them feel. Parents' own behaviour matters too: children notice when adults cannot put their own phones down.",
   "The full story of smartphones and the teenage mind is still being written. What seems clear is that technology is not neutral, and that young people deserve digital environments designed with their well-being, not just their attention, in mind."
  ],
  "words": [
   {
    "en": "front-facing",
    "uz": "old tomondagi"
   },
   {
    "en": "endless",
    "uz": "cheksiz"
   },
   {
    "en": "scrolling",
    "uz": "sahifani aylantirish"
   },
   {
    "en": "self-harm",
    "uz": "o‘ziga zarar yetkazish"
   },
   {
    "en": "prominent",
    "uz": "taniqli"
   },
   {
    "en": "rewire",
    "uz": "qayta \"ulamoq\", tubdan o‘zgartirmoq"
   },
   {
    "en": "social comparison",
    "uz": "o‘zini boshqalar bilan solishtirish"
   },
   {
    "en": "idealised",
    "uz": "ideallashtirilgan"
   },
   {
    "en": "cyberbullying",
    "uz": "kiberbezorilik"
   },
   {
    "en": "notification",
    "uz": "bildirishnoma"
   },
   {
    "en": "fragment",
    "uz": "bo‘laklarga bo‘lmoq"
   },
   {
    "en": "appearance",
    "uz": "tashqi ko‘rinish"
   },
   {
    "en": "sceptical",
    "uz": "shubhali, ishonqiramaydigan"
   },
   {
    "en": "dataset",
    "uz": "ma’lumotlar to‘plami"
   },
   {
    "en": "insecurity",
    "uz": "ishonchsizlik"
   },
   {
    "en": "distress",
    "uz": "ruhiy iztirob"
   },
   {
    "en": "diagnose",
    "uz": "tashxis qo‘ymoq"
   },
   {
    "en": "neatly",
    "uz": "aniq, tartibli"
   },
   {
    "en": "interaction",
    "uz": "o‘zaro muloqot"
   },
   {
    "en": "reasonable",
    "uz": "oqilona"
   },
   {
    "en": "come into effect (came into effect)",
    "uz": "kuchga kirmoq"
   },
   {
    "en": "regulator",
    "uz": "tartibga soluvchi organ"
   },
   {
    "en": "autoplay",
    "uz": "avtomatik ijro"
   },
   {
    "en": "by default",
    "uz": "standart holatda"
   },
   {
    "en": "burden of proof",
    "uz": "isbotlash majburiyati"
   },
   {
    "en": "screen-free",
    "uz": "ekransiz"
   }
  ],
  "marks": [
   {
    "f": "social comparison",
    "uz": "o‘zini boshqalar bilan solishtirish",
    "en": "social comparison"
   },
   {
    "f": "came into effect",
    "uz": "kuchga kirmoq",
    "en": "come into effect (came into effect)"
   },
   {
    "f": "burden of proof",
    "uz": "isbotlash majburiyati",
    "en": "burden of proof"
   },
   {
    "f": "cyberbullying",
    "uz": "kiberbezorilik",
    "en": "cyberbullying"
   },
   {
    "f": "notifications",
    "uz": "bildirishnoma",
    "en": "notification"
   },
   {
    "f": "front-facing",
    "uz": "old tomondagi",
    "en": "front-facing"
   },
   {
    "f": "interaction",
    "uz": "o‘zaro muloqot",
    "en": "interaction"
   },
   {
    "f": "screen-free",
    "uz": "ekransiz",
    "en": "screen-free"
   },
   {
    "f": "appearance",
    "uz": "tashqi ko‘rinish",
    "en": "appearance"
   },
   {
    "f": "insecurity",
    "uz": "ishonchsizlik",
    "en": "insecurity"
   },
   {
    "f": "reasonable",
    "uz": "oqilona",
    "en": "reasonable"
   },
   {
    "f": "regulators",
    "uz": "tartibga soluvchi organ",
    "en": "regulator"
   },
   {
    "f": "by default",
    "uz": "standart holatda",
    "en": "by default"
   },
   {
    "f": "scrolling",
    "uz": "sahifani aylantirish",
    "en": "scrolling"
   },
   {
    "f": "self-harm",
    "uz": "o‘ziga zarar yetkazish",
    "en": "self-harm"
   },
   {
    "f": "prominent",
    "uz": "taniqli",
    "en": "prominent"
   },
   {
    "f": "idealised",
    "uz": "ideallashtirilgan",
    "en": "idealised"
   },
   {
    "f": "sceptical",
    "uz": "shubhali, ishonqiramaydigan",
    "en": "sceptical"
   },
   {
    "f": "diagnosed",
    "uz": "tashxis qo‘ymoq",
    "en": "diagnose"
   },
   {
    "f": "fragment",
    "uz": "bo‘laklarga bo‘lmoq",
    "en": "fragment"
   },
   {
    "f": "datasets",
    "uz": "ma’lumotlar to‘plami",
    "en": "dataset"
   },
   {
    "f": "distress",
    "uz": "ruhiy iztirob",
    "en": "distress"
   },
   {
    "f": "autoplay",
    "uz": "avtomatik ijro",
    "en": "autoplay"
   },
   {
    "f": "endless",
    "uz": "cheksiz",
    "en": "endless"
   },
   {
    "f": "rewired",
    "uz": "qayta \"ulamoq\", tubdan o‘zgartirmoq",
    "en": "rewire"
   },
   {
    "f": "neatly",
    "uz": "aniq, tartibli",
    "en": "neatly"
   }
  ],
  "ideas": [
   {
    "label": "Trend",
    "text": "since the early 2010s, smartphones and image-based social media spread while teenage anxiety and depression rose."
   },
   {
    "label": "Argument for a link",
    "text": "less sleep and play, social comparison, cyberbullying, fragmented attention; girls most affected."
   },
   {
    "label": "Sceptics",
    "text": "small associations, correlation not causation, other causes, online support for isolated young people."
   },
   {
    "label": "Responses",
    "text": "school phone bans, Australia's under-16 law (in effect 2025), safer design; families — no phones at night, screen-free meals, later first phones, open talk."
   }
  ],
  "gloss": {
   "around": "atrofida",
   "the": "(aniq artikl)",
   "early": "erta",
   "s": "(1990s — 1990-yillar)",
   "something": "nimadir",
   "changed": "o‘zgarmoq; o‘zgarish",
   "in": "…da, ichida",
   "lives": "hayot",
   "of": "…ning",
   "teenagers": "o‘smir",
   "smartphones": "smartfon",
   "with": "bilan",
   "front": "old tomon",
   "facing": "yuz; duch kelmoq",
   "cameras": "kamera",
   "and": "va",
   "fast": "tez",
   "mobile": "mobil; ko‘chma",
   "internet": "internet",
   "became": "bo‘lib qoldi",
   "common": "keng tarqalgan; odatiy",
   "social": "ijtimoiy",
   "media": "ommaviy axborot vositalari",
   "platforms": "platforma, peron",
   "built": "qurdi",
   "images": "rasm, tasvir",
   "likes": "kabi; yoqtirmoq",
   "endless": "cheksiz",
   "scrolling": "sahifani aylantirish",
   "central": "markaziy",
   "to": "…ga",
   "young": "yosh",
   "people's": "odamlar",
   "at": "…da",
   "roughly": "taxminan",
   "same": "bir xil",
   "time": "vaqt; marta",
   "united": "birlashgan",
   "states": "shtat; davlat",
   "kingdom": "qirollik",
   "several": "bir nechta",
   "other": "boshqa",
   "countries": "mamlakat",
   "rates": "sur’at; tezlik",
   "anxiety": "tashvish",
   "depression": "depressiya",
   "self": "o‘zi (self-service — o‘z-o‘ziga xizmat)",
   "harm": "zarar",
   "among": "orasida",
   "adolescents": "o‘smirlikdagi",
   "particularly": "ayniqsa",
   "girls": "qiz bola",
   "began": "boshladi",
   "rise": "ko‘tarilish",
   "sharply": "keskin ravishda",
   "were": "edi",
   "two": "ikki",
   "trends": "tendensiya, moda",
   "connected": "ulamoq",
   "some": "ba’zi; biroz",
   "prominent": "taniqli",
   "researchers": "tadqiqotchi",
   "believe": "ishonmoq",
   "they": "ular",
   "argue": "bahslashmoq",
   "that": "u; bu; …ki",
   "have": "ega bo‘lmoq",
   "rewired": "qayta \"ulamoq\", tubdan o‘zgartirmoq",
   "childhood": "bolalik",
   "replacing": "almashtirmoq",
   "face": "yuz; duch kelmoq",
   "play": "o‘ynamoq",
   "physical": "jismoniy, moddiy",
   "activity": "faoliyat, mashg‘ulot",
   "sleep": "uxlamoq; uyqu",
   "hours": "soat",
   "screen": "ekran",
   "this": "bu",
   "view": "manzara",
   "exposes": "oshkor qilmoq",
   "people": "odamlar",
   "constant": "doimiy",
   "comparison": "taqqoslash",
   "idealised": "ideallashtirilgan",
   "cyberbullying": "kiberbezorilik",
   "pressure": "bosim, stress",
   "perform": "ijro etmoq",
   "for": "uchun",
   "an": "bitta, bir (artikl)",
   "audience": "tomoshabinlar",
   "while": "…ayotganda",
   "notifications": "bildirishnoma",
   "fragment": "bo‘laklarga bo‘lmoq",
   "their": "ularning",
   "attention": "e’tibor",
   "may": "…ishi mumkin",
   "be": "bo‘lmoq (…dir)",
   "especially": "ayniqsa",
   "affected": "ta’sir qilgan; zarar ko‘rgan",
   "because": "chunki",
   "online": "onlayn, internetda",
   "often": "tez-tez",
   "centre": "markaz",
   "on": "…da, ustida",
   "appearance": "tashqi ko‘rinish",
   "relationships": "munosabat, aloqa",
   "supporters": "tarafdor",
   "point": "nuqta; point out — ta’kidlamoq",
   "surveys": "so‘rovnoma / tadqiqot",
   "showing": "ko‘rsatmoq",
   "heavy": "og‘ir",
   "users": "foydalanuvchi",
   "report": "xabar bermoq",
   "worse": "yomonroq",
   "mental": "aqliy, ruhiy",
   "health": "sog‘liq",
   "than": "…dan (ko‘ra)",
   "light": "yorug‘; yengil",
   "experiments": "tajriba o‘tkazmoq / tajriba",
   "which": "qaysi",
   "adults": "katta yoshli odam",
   "who": "kim",
   "reduced": "kamaytirilgan",
   "use": "ishlatmoq",
   "reported": "xabar bermoq",
   "feeling": "tuyg‘u, his",
   "better": "yaxshiroq",
   "are": "bo‘lmoq (…dir)",
   "more": "ko‘proq",
   "sceptical": "shubhali, ishonqiramaydigan",
   "out": "tashqariga",
   "association": "bog‘liqlik",
   "between": "orasida",
   "well": "yaxshi",
   "being": "bo‘layotgan",
   "large": "katta",
   "datasets": "ma’lumotlar to‘plami",
   "is": "bo‘lmoq (…dir)",
   "generally": "umuman olganda",
   "small": "kichik",
   "one": "bir",
   "widely": "engli; keng",
   "discussed": "muhokama qilmoq",
   "analysis": "tahlil",
   "comparable": "o‘xshash, qiyoslasa bo‘ladigan",
   "eating": "yemoq",
   "potatoes": "kartoshka",
   "correlation": "o‘zaro bog‘liqlik",
   "does": "qilmoq",
   "not": "emas",
   "prove": "isbotlamoq",
   "causation": "sababiy bog‘liqlik",
   "already": "allaqachon",
   "unhappy": "baxtsiz, xafa",
   "rather": "ancha; afzal ko‘rmoq",
   "making": "qilmoq, yasamoq",
   "them": "ularni",
   "has": "ega bo‘lmoq",
   "also": "ham, shuningdek",
   "been": "bo‘lgan",
   "by": "tomonidan; yonida",
   "many": "ko‘p",
   "factors": "omil",
   "during": "davomida",
   "period": "davr, muddat",
   "including": "o‘z ichiga olmoq",
   "academic": "akademik; ta’limga oid",
   "economic": "iqtisodiy",
   "insecurity": "ishonchsizlik",
   "changes": "o‘zgarmoq; o‘zgarish",
   "how": "qanday; qancha",
   "distress": "ruhiy iztirob",
   "diagnosed": "tashxis qo‘ymoq",
   "do": "qilmoq",
   "fit": "mos kelmoq",
   "smartphone": "smartfon",
   "explanation": "tushuntirish",
   "neatly": "aniq, tartibli",
   "critics": "tanqidchi",
   "warn": "ogohlantirmoq",
   "focusing": "diqqatni jamlamoq",
   "phones": "telefon",
   "distract": "chalg‘itmoq",
   "from": "…dan",
   "causes": "sabab bo‘lmoq / sabab",
   "needs": "kerak bo‘lmoq",
   "find": "topmoq",
   "valuable": "qimmatli / foydali",
   "support": "qo‘llab- quvvatlamoq / qo‘llab-quvvatlash",
   "community": "jamoa, hamjamiyat",
   "those": "ular, o‘shalar",
   "feel": "his qilmoq",
   "isolated": "ajratilgan, yakkalangan",
   "where": "qayerda",
   "live": "yashamoq",
   "despite": "...ga qaramay",
   "scientific": "ilmiy",
   "disagreement": "kelishmovchilik",
   "governments": "hukumat",
   "increasingly": "tobora ko‘proq",
   "acted": "harakat qilmoq",
   "france": "Fransiya",
   "netherlands": "Niderlandiya",
   "others": "boshqa",
   "restricted": "cheklamoq",
   "or": "yoki",
   "banned": "taqiqlamoq",
   "schools": "maktab",
   "aim": "maqsad",
   "improving": "yaxshilamoq",
   "concentration": "to‘planish darajasi",
   "encouraging": "rag‘batlantirmoq",
   "interaction": "o‘zaro muloqot",
   "breaks": "sinmoq; tanaffus",
   "late": "kech",
   "australia": "Avstraliya",
   "passed": "(imtihondan) o‘tmoq",
   "a": "bitta, bir (artikl)",
   "law": "qonun",
   "requiring": "talab qilmoq, zarur bo‘lmoq",
   "take": "olmoq",
   "reasonable": "oqilona",
   "steps": "qadam",
   "prevent": "oldini olmoq",
   "children": "bolalar",
   "under": "ostida",
   "sixteen": "o‘n olti",
   "having": "ega bo‘lmoq",
   "accounts": "hisob",
   "came": "keldi",
   "into": "ichiga",
   "effect": "ta’sir, natija",
   "end": "oxir",
   "elsewhere": "boshqa joyda",
   "regulators": "tartibga soluvchi organ",
   "demanded": "talab qilmoq",
   "change": "o‘zgarmoq; o‘zgarish",
   "design": "loyihalashtirmoq / dizayn",
   "example": "misol",
   "turning": "burilmoq (turn off — o‘chirmoq)",
   "off": "(o‘chiq)",
   "autoplay": "avtomatik ijro",
   "limiting": "cheklamoq / chegara",
   "night": "tun, kecha",
   "private": "shaxsiy, maxfiy",
   "default": "standart holat",
   "these": "bular",
   "policies": "siyosat; qoida",
   "raise": "ko‘tarmoq, oshirmoq",
   "practical": "amaliy, foydali",
   "ethical": "axloqiy",
   "questions": "savol",
   "can": "…a olmoq",
   "age": "yosh",
   "verified": "tekshirmoq, tasdiqlamoq",
   "without": "…siz",
   "collecting": "to‘plamoq",
   "amounts": "miqdor",
   "personal": "shaxsiy",
   "data": "ma’lumotlar",
   "will": "…adi (kelasi zamon)",
   "simply": "oddiygina",
   "move": "harakatlanmoq; ko‘chmoq",
   "less": "kamroq",
   "regulated": "tartibga solmoq",
   "parents": "ota-ona",
   "it": "u (narsa)",
   "right": "to‘g‘ri; o‘ng",
   "restrict": "cheklamoq",
   "access": "kirish imkoniyati",
   "information": "ma’lumot",
   "communication": "muloqot, aloqa",
   "respond": "javob bermoq; munosabat bildirmoq",
   "societies": "jamiyat",
   "set": "qo‘ymoq; to‘plam",
   "limits": "cheklamoq / chegara",
   "driving": "(mashina) haydamoq",
   "alcohol": "spirtli ichimlik",
   "activities": "faoliyat, mashg‘ulot",
   "burden": "yuk; og‘ir mas’uliyat",
   "proof": "dalil, isbot",
   "should": "…ishi kerak",
   "lie": "joylashmoq, bo‘lmoq",
   "technology": "texnologiya",
   "companies": "kompaniya",
   "show": "ko‘rsatmoq",
   "products": "mahsulotlar",
   "safe": "xavfsiz",
   "families": "oila",
   "experts": "mutaxassis",
   "recommend": "tavsiya qilmoq",
   "balanced": "muvozanatli",
   "approach": "yaqinlashmoq",
   "panic": "vahima",
   "include": "o‘z ichiga olmoq",
   "keeping": "saqlamoq",
   "bedrooms": "yotoq xona",
   "since": "…dan beri",
   "most": "eng ko‘p; ko‘pchilik",
   "clearly": "aniq, tushunarli",
   "linked": "bog‘lamoq / havola",
   "agreeing": "rozi bo‘lmoq",
   "free": "bepul; bo‘sh",
   "times": "Tim (ism)",
   "such": "shunday",
   "as": "…dek; sifatida",
   "meals": "ovqatlanish, taom",
   "delaying": "kechiktirmoq / kechikish",
   "get": "olmoq; bo‘lib qolmoq",
   "first": "birinchi; avval",
   "perhaps": "ehtimol",
   "importantly": "muhim",
   "talking": "gaplashmoq",
   "openly": "ochmoq; ochiq",
   "about": "haqida; taxminan",
   "what": "nima",
   "makes": "qilmoq, yasamoq",
   "own": "o‘z",
   "behaviour": "xulq-atvor",
   "matters": "ahamiyatga ega bo‘lmoq",
   "too": "ham; juda (ortiqcha)",
   "notice": "payqamoq / e’lon",
   "when": "qachon; …ganda",
   "cannot": "…a olmaydi",
   "put": "qo‘ymoq",
   "down": "pastga",
   "full": "to‘la",
   "story": "hikoya",
   "teenage": "o‘smirlik",
   "mind": "fikr, xotira",
   "still": "hali ham",
   "written": "yozilgan",
   "seems": "ko‘rinmoq",
   "clear": "aniq, tushunarli",
   "neutral": "betaraf",
   "deserve": "loyiq bo‘lmoq",
   "digital": "raqamli",
   "environments": "atrof-muhit",
   "designed": "loyihalashtirmoq / dizayn",
   "just": "shunchaki; hozirgina"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Rates of anxiety and depression among adolescents rose sharply in several countries from the early 2010s.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Supporters of the link say girls may be especially affected.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "In large datasets, the association between screen time and well-being is generally very strong.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Australia's law applies to children under sixteen.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Phone bans in French schools improved exam results.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "Why do sceptics say the link may be misleading?",
    "options": [
     "Teenagers do not use phones much.",
     "Unhappy teenagers may use social media more, rather than social media causing unhappiness.",
     "Phones improve mental health."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Which factor does the writer say is most clearly linked to mental health?",
    "options": [
     "music",
     "sleep",
     "homework"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Notifications ___ young people's attention.",
    "answer": "fragment"
   },
   {
    "type": "gap",
    "q": "Supporters say the burden of ___ should lie with technology companies.",
    "answer": "proof"
   },
   {
    "type": "gap",
    "q": "Some regulators demand that accounts are private by ___ .",
    "answer": "default"
   }
  ],
  "length": 622
 },
 {
  "n": 17,
  "week": 6,
  "topic": "Work",
  "title": "The minimum wage debate",
  "gapWords": 3,
  "text": [
   "Few economic policies are as widely discussed — or as politically charged — as the minimum wage: a legal lower limit on what employers may pay workers per hour, day or month. Today, most countries in the world have some form of minimum wage. Supporters see it as a basic protection against exploitation and poverty; opponents fear that it destroys the very jobs it is supposed to improve. For decades, economists have tried to settle the argument with evidence.",
   "The traditional economic argument against minimum wages is straightforward in theory. If the price of labour is pushed above the level that the market would set, employers will demand less of it. They may hire fewer workers, cut hours, replace staff with machines or, in extreme cases, close their businesses. Those most likely to lose out are young and low-skilled workers, precisely the people the policy aims to help. For much of the twentieth century, this view was widely accepted among economists.",
   "In the 1990s, however, the debate was transformed by a famous study. The economists David Card and Alan Krueger compared fast-food restaurants in New Jersey, which raised its minimum wage in 1992, with similar restaurants just across the border in eastern Pennsylvania, which did not. Contrary to the traditional prediction, they found no evidence that employment fell in New Jersey; if anything, it rose slightly. The study was heavily criticised and debated, but it encouraged a new generation of research using similar \"natural experiments\". Card later shared the Nobel Prize in Economics in 2021, partly for this work.",
   "Why might a higher minimum wage not destroy jobs? One explanation is that, in many labour markets, employers have more power than the traditional model assumes. If there are few employers in an area, or if workers find it difficult to change jobs, companies can pay less than the value of workers' output. Economists call this \"monopsony\". In such conditions, a moderate minimum wage can raise pay without reducing employment. Higher wages can also reduce staff turnover, saving employers the cost of recruiting and training new workers, and they can motivate employees to work harder. In addition, low-paid workers tend to spend most of their extra income, which increases demand in the local economy.",
   "Most economists today would agree on a more nuanced conclusion: the effects depend on the level. A moderate minimum wage, set in relation to typical local wages, appears to have small or no negative effects on employment in many studies. A very high minimum wage, however, is more likely to reduce jobs, particularly in poorer regions where average wages are low. That is why some countries set different rates for different regions or age groups, and why many governments rely on independent commissions to recommend increases based on evidence. The United Kingdom's Low Pay Commission, created when the national minimum wage was introduced in 1999, is often cited as a model. Germany introduced a national minimum wage only in 2015, and early fears of large job losses did not come true.",
   "The minimum wage is also not the only tool for helping low-paid workers. Some economists prefer tax credits, which top up the incomes of low-earning families through the tax system, arguing that they target poverty more precisely, since not all minimum-wage workers live in poor households. Others argue that the two policies work best together, because tax credits alone can allow employers to keep wages low while the state pays the difference.",
   "In developing economies, where many people work in the informal sector without contracts, a minimum wage may reach only part of the workforce. Even so, it can act as a reference point for wages more generally.",
   "The debate has not ended, but it has matured. Instead of asking simply whether minimum wages are good or bad, economists now ask more useful questions: how high, for whom, where, and alongside what other policies?"
  ],
  "words": [
   {
    "en": "minimum wage",
    "uz": "eng kam ish haqi"
   },
   {
    "en": "politically charged",
    "uz": "siyosiy jihatdan keskin"
   },
   {
    "en": "exploitation",
    "uz": "ekspluatatsiya"
   },
   {
    "en": "opponent",
    "uz": "raqib, qarshi chiquvchi"
   },
   {
    "en": "settle",
    "uz": "hal qilmoq"
   },
   {
    "en": "straightforward",
    "uz": "sodda, oddiy"
   },
   {
    "en": "low-skilled",
    "uz": "malakasi past"
   },
   {
    "en": "contrary to",
    "uz": "…ga zid ravishda"
   },
   {
    "en": "prediction",
    "uz": "bashorat"
   },
   {
    "en": "natural experiment",
    "uz": "tabiiy tajriba"
   },
   {
    "en": "output",
    "uz": "mahsulot, natija"
   },
   {
    "en": "monopsony",
    "uz": "monopsoniya (yagona xaridor/ish beruvchi)"
   },
   {
    "en": "recruit",
    "uz": "ishga yollamoq"
   },
   {
    "en": "nuanced",
    "uz": "nozik farqlarni hisobga olgan"
   },
   {
    "en": "in relation to",
    "uz": "…ga nisbatan"
   },
   {
    "en": "tax credit",
    "uz": "soliq imtiyozi"
   },
   {
    "en": "informal sector",
    "uz": "norasmiy sektor"
   },
   {
    "en": "reference point",
    "uz": "mo‘ljal nuqtasi"
   },
   {
    "en": "mature",
    "uz": "yetilmoq"
   }
  ],
  "marks": [
   {
    "f": "politically charged",
    "uz": "siyosiy jihatdan keskin",
    "en": "politically charged"
   },
   {
    "f": "natural experiments",
    "uz": "tabiiy tajriba",
    "en": "natural experiment"
   },
   {
    "f": "straightforward",
    "uz": "sodda, oddiy",
    "en": "straightforward"
   },
   {
    "f": "informal sector",
    "uz": "norasmiy sektor",
    "en": "informal sector"
   },
   {
    "f": "reference point",
    "uz": "mo‘ljal nuqtasi",
    "en": "reference point"
   },
   {
    "f": "in relation to",
    "uz": "…ga nisbatan",
    "en": "in relation to"
   },
   {
    "f": "minimum wages",
    "uz": "eng kam ish haqi",
    "en": "minimum wage"
   },
   {
    "f": "minimum wage",
    "uz": "eng kam ish haqi",
    "en": "minimum wage"
   },
   {
    "f": "exploitation",
    "uz": "ekspluatatsiya",
    "en": "exploitation"
   },
   {
    "f": "low-skilled",
    "uz": "malakasi past",
    "en": "low-skilled"
   },
   {
    "f": "contrary to",
    "uz": "…ga zid ravishda",
    "en": "contrary to"
   },
   {
    "f": "tax credits",
    "uz": "soliq imtiyozi",
    "en": "tax credit"
   },
   {
    "f": "prediction",
    "uz": "bashorat",
    "en": "prediction"
   },
   {
    "f": "recruiting",
    "uz": "ishga yollamoq",
    "en": "recruit"
   },
   {
    "f": "opponents",
    "uz": "raqib, qarshi chiquvchi",
    "en": "opponent"
   },
   {
    "f": "monopsony",
    "uz": "monopsoniya (yagona xaridor/ish beruvchi)",
    "en": "monopsony"
   },
   {
    "f": "nuanced",
    "uz": "nozik farqlarni hisobga olgan",
    "en": "nuanced"
   },
   {
    "f": "matured",
    "uz": "yetilmoq",
    "en": "mature"
   },
   {
    "f": "settle",
    "uz": "hal qilmoq",
    "en": "settle"
   },
   {
    "f": "output",
    "uz": "mahsulot, natija",
    "en": "output"
   }
  ],
  "ideas": [
   {
    "label": "Traditional view",
    "text": "wages above the market level reduce jobs, especially for young and low-skilled workers."
   },
   {
    "label": "New evidence",
    "text": "Card and Krueger (New Jersey, 1992) found no fall in employment; Card shared the Nobel Prize in 2021."
   },
   {
    "label": "Explanations",
    "text": "monopsony power, lower turnover, motivation, local spending."
   },
   {
    "label": "Conclusion",
    "text": "the level matters; independent commissions (UK, 1999), Germany (2015); tax credits as a complement; informal sectors limit reach."
   }
  ],
  "gloss": {
   "few": "oz",
   "economic": "iqtisodiy",
   "policies": "siyosat; qoida",
   "are": "bo‘lmoq (…dir)",
   "as": "…dek; sifatida",
   "widely": "engli; keng",
   "discussed": "muhokama qilmoq",
   "or": "yoki",
   "politically": "siyosiy jihatdan",
   "charged": "ayblamoq",
   "the": "(aniq artikl)",
   "minimum": "minimal, eng kam",
   "wage": "ish haqi",
   "a": "bitta, bir (artikl)",
   "legal": "qonuniy",
   "lower": "pasaytirmoq; pastki",
   "limit": "cheklamoq / chegara",
   "on": "…da, ustida",
   "what": "nima",
   "employers": "ish beruvchi",
   "may": "…ishi mumkin",
   "pay": "to‘lamoq",
   "workers": "ishchi",
   "per": "har bir; ...ga",
   "hour": "soat",
   "day": "kun",
   "month": "oy",
   "today": "bugun",
   "most": "eng ko‘p; ko‘pchilik",
   "countries": "mamlakat",
   "in": "…da, ichida",
   "world": "dunyo",
   "have": "ega bo‘lmoq",
   "some": "ba’zi; biroz",
   "form": "shakl; tur",
   "of": "…ning",
   "supporters": "tarafdor",
   "see": "ko‘rmoq",
   "it": "u (narsa)",
   "basic": "asosiy",
   "protection": "himoya",
   "against": "qarshi",
   "exploitation": "ekspluatatsiya",
   "and": "va",
   "poverty": "qashshoqlik",
   "opponents": "raqib, qarshi chiquvchi",
   "fear": "qo‘rquv; qo‘rqmoq",
   "that": "u; bu; …ki",
   "destroys": "vayron qilmoq",
   "very": "juda",
   "jobs": "ish",
   "is": "bo‘lmoq (…dir)",
   "supposed": "faraz qilmoq",
   "to": "…ga",
   "improve": "yaxshilamoq",
   "for": "uchun",
   "decades": "o‘n yillik",
   "economists": "iqtisodchi",
   "tried": "harakat qilmoq",
   "settle": "hal qilmoq",
   "argument": "bahs, tortishuv",
   "with": "bilan",
   "evidence": "dalil",
   "traditional": "an’anaviy",
   "wages": "ish haqi",
   "straightforward": "sodda, oddiy",
   "theory": "nazariya",
   "if": "agar",
   "price": "narx",
   "labour": "mehnat, ishchilar",
   "pushed": "itarib chiqardi, oshirdi",
   "above": "ustida; yuqorida",
   "level": "daraja",
   "market": "bozor",
   "would": "…ardi",
   "set": "qo‘ymoq; to‘plam",
   "will": "…adi (kelasi zamon)",
   "demand": "talab qilmoq",
   "less": "kamroq",
   "they": "ular",
   "hire": "ishga olmoq",
   "fewer": "oz",
   "cut": "kesmoq",
   "hours": "soat",
   "replace": "almashtirmoq",
   "staff": "xodimlar",
   "machines": "mashina, qurilma",
   "extreme": "o‘ta, keskin",
   "cases": "holatlar",
   "close": "yopmoq",
   "their": "ularning",
   "businesses": "biznes, tijorat",
   "those": "ular, o‘shalar",
   "likely": "ehtimol",
   "lose": "yo‘qotmoq",
   "out": "tashqariga",
   "young": "yosh",
   "low": "past",
   "skilled": "mahorat, ko‘nikma",
   "precisely": "aniq; ravshan",
   "people": "odamlar",
   "policy": "siyosat; qoida",
   "aims": "maqsad",
   "help": "yordam bermoq; yordam",
   "much": "ko‘p",
   "twentieth": "yigirmanchi",
   "century": "asr",
   "this": "bu",
   "view": "manzara",
   "was": "edi",
   "accepted": "qabul qilmoq",
   "among": "orasida",
   "s": "(1990s — 1990-yillar)",
   "however": "biroq",
   "debate": "bahs, munozara",
   "transformed": "o‘zgartirmoq",
   "by": "tomonidan; yonida",
   "famous": "taniqli, mashhur",
   "study": "o‘qimoq; tadqiqot",
   "david": "Devid (ism)",
   "card": "karta",
   "alan": "Alan (ism)",
   "krueger": "Kruger (familiya)",
   "compared": "solishtirmoq",
   "fast": "tez",
   "food": "ovqat",
   "restaurants": "restoran",
   "new": "yangi",
   "jersey": "Jersi",
   "which": "qaysi",
   "raised": "ko‘tarmoq, oshirmoq",
   "its": "uning",
   "similar": "o‘xshash",
   "just": "shunchaki; hozirgina",
   "across": "bo‘ylab",
   "border": "chegara",
   "eastern": "sharqiy",
   "pennsylvania": "Pensilvaniya",
   "did": "qildi",
   "not": "emas",
   "contrary": "aksincha",
   "prediction": "bashorat",
   "found": "topdi",
   "no": "yo‘q; hech",
   "employment": "ish, band bo‘lish",
   "fell": "tushdi, kamaydi",
   "anything": "biror narsa, hech narsa",
   "rose": "ko‘tarildi, oshdi",
   "slightly": "ozgina",
   "heavily": "og‘ir",
   "criticised": "tanqid qilmoq",
   "debated": "bahs, munozara",
   "but": "lekin",
   "encouraged": "rag‘batlantirmoq",
   "generation": "avlod",
   "research": "tadqiqot",
   "using": "ishlatmoq",
   "natural": "tabiiy",
   "experiments": "tajriba o‘tkazmoq / tajriba",
   "later": "keyinroq",
   "shared": "bo‘lishmoq",
   "nobel": "Nobel",
   "prize": "mukofot; sovrin",
   "economics": "iqtisodiyot (fan)",
   "partly": "qisman",
   "work": "ishlamoq; ish",
   "why": "nega",
   "might": "…ishi mumkin",
   "higher": "baland",
   "destroy": "vayron qilmoq",
   "one": "bir",
   "explanation": "tushuntirish",
   "many": "ko‘p",
   "markets": "bozor",
   "more": "ko‘proq",
   "power": "kuch, hokimiyat",
   "than": "…dan (ko‘ra)",
   "model": "model, nusxa",
   "assumes": "faraz qilmoq",
   "there": "u yerda; (there is/are) bor",
   "an": "bitta, bir (artikl)",
   "area": "hudud, mintaqa",
   "find": "topmoq",
   "difficult": "qiyin",
   "change": "o‘zgarmoq; o‘zgarish",
   "companies": "kompaniya",
   "can": "…a olmoq",
   "value": "qiymat",
   "output": "mahsulot, natija",
   "call": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "monopsony": "monopsoniya (yagona xaridor/ish beruvchi)",
   "such": "shunday",
   "conditions": "holat; shart",
   "moderate": "mo‘tadil; o‘rtacha",
   "raise": "ko‘tarmoq, oshirmoq",
   "without": "…siz",
   "reducing": "kamaytirmoq",
   "also": "ham, shuningdek",
   "reduce": "kamaytirmoq",
   "turnover": "aylanma mablag‘ / kadrlar almashinuvi",
   "saving": "qutqarib; tejash",
   "cost": "turmoq (narxda) / narx",
   "recruiting": "ishga yollamoq",
   "training": "poyezd",
   "motivate": "rag‘batlantirmoq",
   "employees": "xodim",
   "harder": "qiyin; qattiq",
   "addition": "qo‘shimcha",
   "paid": "to‘ladi",
   "tend": "moyil bo‘lmoq",
   "spend": "sarflamoq",
   "extra": "qo‘shimcha",
   "income": "daromad",
   "increases": "oshish",
   "local": "mahalliy",
   "economy": "iqtisodiyot",
   "agree": "rozi bo‘lmoq",
   "nuanced": "nozik farqlarni hisobga olgan",
   "conclusion": "xulosa",
   "effects": "ta’sir, natija",
   "depend": "bog‘liq bo‘lmoq",
   "relation": "munosabat, qarindosh",
   "typical": "odatiy, tipik",
   "appears": "ko‘rinmoq",
   "small": "kichik",
   "negative": "salbiy",
   "studies": "o‘qimoq; tadqiqot",
   "high": "baland",
   "particularly": "ayniqsa",
   "poorer": "kambag‘al",
   "regions": "hudud, mintaqa",
   "where": "qayerda",
   "average": "o‘rtacha",
   "different": "turli; farqli",
   "rates": "sur’at; tezlik",
   "age": "yosh",
   "groups": "guruh",
   "governments": "hukumat",
   "rely": "tayanmoq",
   "independent": "mustaqil",
   "commissions": "komissiya",
   "recommend": "tavsiya qilmoq",
   "based": "asos; asoslamoq",
   "united": "birlashgan",
   "kingdom's": "qirollik",
   "commission": "komissiya",
   "created": "yaratmoq",
   "when": "qachon; …ganda",
   "national": "milliy",
   "introduced": "tanishtirmoq",
   "often": "tez-tez",
   "cited": "keltirilgan, iqtibos qilingan",
   "germany": "Germaniya",
   "only": "faqat",
   "early": "erta",
   "fears": "qo‘rquv; qo‘rqmoq",
   "large": "katta",
   "job": "ish",
   "losses": "yo‘qotish",
   "come": "kelmoq",
   "true": "to‘g‘ri, haqiqiy",
   "tool": "asbob",
   "helping": "yordam bermoq; yordam",
   "prefer": "afzal ko‘rmoq",
   "tax": "soliq solmoq / soliq",
   "credits": "kredit",
   "top": "ustki qism, tepa",
   "up": "yuqoriga",
   "incomes": "daromad",
   "earning": "pul topmoq",
   "families": "oila",
   "through": "orqali",
   "system": "tizim",
   "arguing": "bahslashmoq",
   "target": "maqsad, nishon",
   "since": "…dan beri",
   "all": "hamma, barcha",
   "live": "yashamoq",
   "poor": "kambag‘al",
   "households": "uy xo‘jaligi, bir uyda yashovchilar",
   "others": "boshqa",
   "argue": "bahslashmoq",
   "two": "ikki",
   "best": "eng yaxshi",
   "together": "birga",
   "because": "chunki",
   "alone": "yolg‘iz",
   "allow": "ruxsat bermoq",
   "keep": "saqlamoq",
   "while": "…ayotganda",
   "state": "shtat; davlat",
   "pays": "to‘lamoq",
   "difference": "farq",
   "developing": "rivojlanayotgan",
   "economies": "iqtisodiyot",
   "informal": "norasmiy",
   "sector": "sektor; soha",
   "contracts": "shartnoma",
   "reach": "yetib bormoq",
   "part": "qism",
   "workforce": "ishchi kuchi",
   "even": "hatto",
   "so": "shuning uchun; shunday",
   "act": "harakat qilmoq",
   "reference": "havola, manba",
   "point": "nuqta; point out — ta’kidlamoq",
   "generally": "umuman olganda",
   "has": "ega bo‘lmoq",
   "ended": "oxir",
   "matured": "yetilmoq",
   "instead": "o‘rniga",
   "asking": "so‘ramoq",
   "simply": "oddiygina",
   "whether": "...mi yoki yo‘qmi",
   "good": "yaxshi",
   "bad": "yomon",
   "now": "hozir",
   "ask": "so‘ramoq",
   "useful": "foydali",
   "questions": "savol",
   "how": "qanday; qancha",
   "whom": "kimni, kimlar",
   "alongside": "yonma-yon",
   "other": "boshqa"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Most countries in the world have some form of minimum wage.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Card and Krueger found that employment fell sharply in New Jersey.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "David Card shared the Nobel Prize in Economics in 2021.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Germany introduced a national minimum wage in 1999.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "The UK's Low Pay Commission has more members than any similar commission.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "What is \"monopsony\"?",
    "options": [
     "a market with many employers",
     "a situation in which employers have power to pay less than the value of workers' output",
     "a type of tax credit"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What do most economists today conclude?",
    "options": [
     "Minimum wages always destroy jobs.",
     "The effects depend on the level.",
     "Minimum wages should be abolished."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Higher wages can reduce staff ___ .",
    "answer": "turnover"
   },
   {
    "type": "gap",
    "q": "Tax credits top up the incomes of ___ families.",
    "answer": "low-earning"
   },
   {
    "type": "gap",
    "q": "In developing economies, many people work in the ___ sector.",
    "answer": "informal"
   }
  ],
  "length": 648
 },
 {
  "n": 18,
  "week": 6,
  "topic": "Crime",
  "title": "Broken windows",
  "gapWords": 3,
  "text": [
   "In 1982, the American social scientists James Q. Wilson and George Kelling published an article in The Atlantic magazine with a memorable title: \"Broken Windows\". Their argument was simple. If a broken window in a building is left unrepaired, the rest of the windows will soon be broken too, because the damage signals that no one cares and no one is in charge. In the same way, they suggested, visible signs of disorder in a neighbourhood — graffiti, litter, public drinking, aggressive begging — create an atmosphere in which more serious crime can flourish. Residents become fearful, withdraw from public spaces and stop watching out for one another, and criminals conclude that they are unlikely to be challenged.",
   "The theory had a powerful influence on policing. Its best-known application was in New York City in the 1990s, when the police department focused heavily on minor offences such as fare evasion on the subway, vandalism and public disorder. During the same decade, crime in New York fell dramatically: the number of murders dropped by around three-quarters. Supporters of the approach, including the city's leaders at the time, credited \"broken windows policing\" with much of this success, and the strategy was copied by police forces around the world.",
   "Researchers, however, have questioned this explanation. Crime fell sharply across the United States in the 1990s, including in cities that did not adopt broken windows policing. Many other factors were changing at the same time: the decline of the crack cocaine epidemic, a growing economy with more jobs, an ageing population, larger police forces and changes in technology and policing methods. Separating the effect of one strategy from all these influences is extremely difficult, and studies have produced mixed results.",
   "Experimental research has provided some support for the basic idea. In a series of field experiments published in 2008, researchers in the Netherlands found that people were more likely to drop litter, ignore signs or even steal an envelope visibly containing money when the surrounding environment showed signs of disorder, such as graffiti or uncollected rubbish. Disorder, it seems, can encourage further rule-breaking.",
   "The way the theory was put into practice has been heavily criticised. In some cities, it was associated with aggressive \"zero tolerance\" policing and large numbers of stops and searches, which fell disproportionately on young men from ethnic minorities. In New York, a federal court ruled in 2013 that the way the police had used stop-and-frisk tactics violated constitutional rights. Critics argue that such tactics damaged trust between police and communities, without which effective policing is impossible, and that arresting large numbers of people for minor offences gave them criminal records that harmed their future employment.",
   "Kelling himself argued that his ideas had often been misunderstood. In his view, the goal was not mass arrests but order maintenance through a range of tools, many of which involved no punishment at all: repairing damage quickly, cleaning up streets, improving lighting and working closely with residents to identify the problems that mattered most to them.",
   "This broader interpretation has influenced a different approach, sometimes called problem-oriented or community policing. Some of the strongest evidence comes from studies in which vacant lots were cleaned and planted with grass and trees: in Philadelphia, a large experiment found that this simple, inexpensive intervention significantly reduced gun violence in the surrounding area, and residents reported feeling safer.",
   "The lesson of the broken windows debate may be that environment matters, but that the way we respond to disorder matters even more. Fixing the window is not the same as arresting the person who broke it — and sometimes, it is more effective."
  ],
  "words": [
   {
    "en": "memorable",
    "uz": "esda qolarli"
   },
   {
    "en": "unrepaired",
    "uz": "tuzatilmagan"
   },
   {
    "en": "in charge",
    "uz": "mas’ul"
   },
   {
    "en": "disorder",
    "uz": "tartibsizlik"
   },
   {
    "en": "graffiti",
    "uz": "graffiti (devorga yozuv)"
   },
   {
    "en": "litter",
    "uz": "axlat; axlat tashlamoq"
   },
   {
    "en": "begging",
    "uz": "tilanchilik"
   },
   {
    "en": "flourish",
    "uz": "gullab-yashnamoq"
   },
   {
    "en": "withdraw",
    "uz": "chekinmoq"
   },
   {
    "en": "policing",
    "uz": "politsiya faoliyati"
   },
   {
    "en": "minor offence",
    "uz": "kichik huquqbuzarlik"
   },
   {
    "en": "fare evasion",
    "uz": "yo‘l haqini to‘lamaslik"
   },
   {
    "en": "subway",
    "uz": "metro"
   },
   {
    "en": "vandalism",
    "uz": "vandalizm"
   },
   {
    "en": "credit",
    "uz": "…ga bog‘lamoq (muvaffaqiyatni)"
   },
   {
    "en": "crack cocaine",
    "uz": "krek kokain"
   },
   {
    "en": "ageing",
    "uz": "qariyotgan"
   },
   {
    "en": "field experiment",
    "uz": "dala tajribasi"
   },
   {
    "en": "envelope",
    "uz": "konvert"
   },
   {
    "en": "rule-breaking",
    "uz": "qoidabuzarlik"
   },
   {
    "en": "zero tolerance",
    "uz": "murosasizlik siyosati"
   },
   {
    "en": "disproportionately",
    "uz": "nomutanosib ravishda"
   },
   {
    "en": "minority",
    "uz": "ozchilik"
   },
   {
    "en": "stop-and-frisk",
    "uz": "to‘xtatib tintuv qilish"
   },
   {
    "en": "tactics",
    "uz": "taktika"
   },
   {
    "en": "violate",
    "uz": "buzmoq"
   },
   {
    "en": "constitutional",
    "uz": "konstitutsiyaviy"
   },
   {
    "en": "criminal record",
    "uz": "sudlanganlik"
   },
   {
    "en": "order maintenance",
    "uz": "tartibni saqlash"
   },
   {
    "en": "interpretation",
    "uz": "talqin"
   },
   {
    "en": "community policing",
    "uz": "jamoatchilik bilan politsiya ishi"
   },
   {
    "en": "vacant lot",
    "uz": "bo‘sh yer uchastkasi"
   },
   {
    "en": "intervention",
    "uz": "aralashuv, chora"
   }
  ],
  "marks": [
   {
    "f": "disproportionately",
    "uz": "nomutanosib ravishda",
    "en": "disproportionately"
   },
   {
    "f": "community policing",
    "uz": "jamoatchilik bilan politsiya ishi",
    "en": "community policing"
   },
   {
    "f": "field experiments",
    "uz": "dala tajribasi",
    "en": "field experiment"
   },
   {
    "f": "order maintenance",
    "uz": "tartibni saqlash",
    "en": "order maintenance"
   },
   {
    "f": "criminal records",
    "uz": "sudlanganlik",
    "en": "criminal record"
   },
   {
    "f": "minor offences",
    "uz": "kichik huquqbuzarlik",
    "en": "minor offence"
   },
   {
    "f": "zero tolerance",
    "uz": "murosasizlik siyosati",
    "en": "zero tolerance"
   },
   {
    "f": "stop-and-frisk",
    "uz": "to‘xtatib tintuv qilish",
    "en": "stop-and-frisk"
   },
   {
    "f": "constitutional",
    "uz": "konstitutsiyaviy",
    "en": "constitutional"
   },
   {
    "f": "interpretation",
    "uz": "talqin",
    "en": "interpretation"
   },
   {
    "f": "crack cocaine",
    "uz": "krek kokain",
    "en": "crack cocaine"
   },
   {
    "f": "rule-breaking",
    "uz": "qoidabuzarlik",
    "en": "rule-breaking"
   },
   {
    "f": "fare evasion",
    "uz": "yo‘l haqini to‘lamaslik",
    "en": "fare evasion"
   },
   {
    "f": "intervention",
    "uz": "aralashuv, chora",
    "en": "intervention"
   },
   {
    "f": "vacant lots",
    "uz": "bo‘sh yer uchastkasi",
    "en": "vacant lot"
   },
   {
    "f": "unrepaired",
    "uz": "tuzatilmagan",
    "en": "unrepaired"
   },
   {
    "f": "minorities",
    "uz": "ozchilik",
    "en": "minority"
   },
   {
    "f": "memorable",
    "uz": "esda qolarli",
    "en": "memorable"
   },
   {
    "f": "in charge",
    "uz": "mas’ul",
    "en": "in charge"
   },
   {
    "f": "vandalism",
    "uz": "vandalizm",
    "en": "vandalism"
   },
   {
    "f": "disorder",
    "uz": "tartibsizlik",
    "en": "disorder"
   },
   {
    "f": "graffiti",
    "uz": "graffiti (devorga yozuv)",
    "en": "graffiti"
   },
   {
    "f": "flourish",
    "uz": "gullab-yashnamoq",
    "en": "flourish"
   },
   {
    "f": "withdraw",
    "uz": "chekinmoq",
    "en": "withdraw"
   },
   {
    "f": "policing",
    "uz": "politsiya faoliyati",
    "en": "policing"
   },
   {
    "f": "credited",
    "uz": "…ga bog‘lamoq (muvaffaqiyatni)",
    "en": "credit"
   },
   {
    "f": "envelope",
    "uz": "konvert",
    "en": "envelope"
   },
   {
    "f": "violated",
    "uz": "buzmoq",
    "en": "violate"
   },
   {
    "f": "begging",
    "uz": "tilanchilik",
    "en": "begging"
   },
   {
    "f": "tactics",
    "uz": "taktika",
    "en": "tactics"
   },
   {
    "f": "litter",
    "uz": "axlat; axlat tashlamoq",
    "en": "litter"
   },
   {
    "f": "subway",
    "uz": "metro",
    "en": "subway"
   },
   {
    "f": "ageing",
    "uz": "qariyotgan",
    "en": "ageing"
   }
  ],
  "ideas": [
   {
    "label": "Theory",
    "text": "visible disorder (broken windows, graffiti, litter) signals no one cares and invites serious crime (Wilson and Kelling, 1982)."
   },
   {
    "label": "New York",
    "text": "focus on minor offences in the 1990s; murders fell by about three-quarters — but crime fell everywhere for many reasons."
   },
   {
    "label": "Evidence and criticism",
    "text": "Dutch experiments (2008) support the idea; zero tolerance and stop-and-frisk harmed minorities and trust (court ruling, 2013)."
   },
   {
    "label": "Better practice",
    "text": "repair and clean quickly, community policing; greening vacant lots in Philadelphia reduced gun violence."
   }
  ],
  "gloss": {
   "in": "…da, ichida",
   "the": "(aniq artikl)",
   "american": "amerikalik",
   "social": "ijtimoiy",
   "scientists": "olim",
   "james": "Jeyms (ism)",
   "q": "Q (ism bosh harfi)",
   "wilson": "Uilson (familiya)",
   "and": "va",
   "george": "Jorj (ism)",
   "kelling": "Kelling (familiya)",
   "published": "nashr etmoq",
   "an": "bitta, bir (artikl)",
   "article": "maqola",
   "atlantic": "Atlantic (jurnal nomi)",
   "magazine": "jurnal",
   "with": "bilan",
   "a": "bitta, bir (artikl)",
   "memorable": "esda qolarli",
   "title": "sarlavha",
   "broken": "singan",
   "windows": "derazalar; Windows (operatsion tizim)",
   "their": "ularning",
   "argument": "bahs, tortishuv",
   "was": "edi",
   "simple": "oddiy",
   "if": "agar",
   "window": "deraza",
   "building": "bino",
   "is": "bo‘lmoq (…dir)",
   "left": "qoldirdi; chap",
   "unrepaired": "tuzatilmagan",
   "rest": "dam; qolgan qism",
   "of": "…ning",
   "will": "…adi (kelasi zamon)",
   "soon": "tez orada",
   "be": "bo‘lmoq (…dir)",
   "too": "ham; juda (ortiqcha)",
   "because": "chunki",
   "damage": "zarar",
   "signals": "signal, belgi",
   "that": "u; bu; …ki",
   "no": "yo‘q; hech",
   "one": "bir",
   "cares": "mashina",
   "charge": "ayblamoq",
   "same": "bir xil",
   "way": "yo‘l; usul",
   "they": "ular",
   "suggested": "taklif qilmoq",
   "visible": "ko‘rinadigan",
   "signs": "belgi; ishora",
   "disorder": "tartibsizlik",
   "neighbourhood": "mahalla, atrof- hudud",
   "graffiti": "graffiti (devorga yozuv)",
   "litter": "axlat; axlat tashlamoq",
   "public": "jamoatchilik; ommaviy",
   "drinking": "ichmoq",
   "aggressive": "tajovuzkor",
   "begging": "tilanchilik",
   "create": "yaratmoq",
   "atmosphere": "atmosfera; muhit",
   "which": "qaysi",
   "more": "ko‘proq",
   "serious": "jiddiy",
   "crime": "jinoyat",
   "can": "…a olmoq",
   "flourish": "gullab-yashnamoq",
   "residents": "aholi, tura oluvchi",
   "become": "bo‘lib qolmoq",
   "fearful": "qo‘rqqan",
   "withdraw": "chekinmoq",
   "from": "…dan",
   "spaces": "bo‘sh joy; makon",
   "stop": "to‘xtatmoq; to‘xtamoq",
   "watching": "tomosha qilmoq",
   "out": "tashqariga",
   "for": "uchun",
   "another": "boshqa bir",
   "criminals": "jinoyatchi / jinoiy",
   "conclude": "xulosa qilmoq",
   "are": "bo‘lmoq (…dir)",
   "unlikely": "ehtimoli kam",
   "to": "…ga",
   "challenged": "da’vat qilmoq / qiyin vazifa",
   "theory": "nazariya",
   "had": "ega edi",
   "powerful": "kuchli",
   "influence": "ta’sir",
   "on": "…da, ustida",
   "policing": "politsiya faoliyati",
   "its": "uning",
   "best": "eng yaxshi",
   "known": "ma’lum, taniqli",
   "application": "ariza",
   "new": "yangi",
   "york": "(Nyu-)York",
   "city": "shahar",
   "s": "(1990s — 1990-yillar)",
   "when": "qachon; …ganda",
   "police": "politsiya",
   "department": "bo‘lim",
   "focused": "diqqatni jamlamoq",
   "heavily": "og‘ir",
   "minor": "kichik / uncha jiddiy bo‘lmagan",
   "offences": "jinoyat, huquqbuzarlik",
   "such": "shunday",
   "as": "…dek; sifatida",
   "fare": "yo‘l haqi",
   "evasion": "qochish",
   "subway": "metro",
   "vandalism": "vandalizm",
   "during": "davomida",
   "decade": "o‘n yillik",
   "fell": "tushdi, kamaydi",
   "dramatically": "keskin ravishda",
   "number": "raqam; son",
   "murders": "qotillik",
   "dropped": "tushirmoq; tomchi",
   "by": "tomonidan; yonida",
   "around": "atrofida",
   "three": "uch",
   "quarters": "chorak",
   "supporters": "tarafdor",
   "approach": "yaqinlashmoq",
   "including": "o‘z ichiga olmoq",
   "city's": "shahar",
   "leaders": "rahbar, yetakchi",
   "at": "…da",
   "time": "vaqt; marta",
   "credited": "…ga bog‘lamoq (muvaffaqiyatni)",
   "much": "ko‘p",
   "this": "bu",
   "success": "muvaffaqiyat",
   "strategy": "strategiya",
   "copied": "nusxa ko‘chirmoq",
   "forces": "majburlamoq",
   "world": "dunyo",
   "researchers": "tadqiqotchi",
   "however": "biroq",
   "have": "ega bo‘lmoq",
   "questioned": "savol",
   "explanation": "tushuntirish",
   "sharply": "keskin ravishda",
   "across": "bo‘ylab",
   "united": "birlashgan",
   "states": "shtat; davlat",
   "cities": "shahar",
   "did": "qildi",
   "not": "emas",
   "adopt": "asrab olmoq, qabul qilmoq",
   "many": "ko‘p",
   "other": "boshqa",
   "factors": "omil",
   "were": "edi",
   "changing": "o‘zgarmoq; o‘zgarish",
   "decline": "pasaymoq; rad etmoq",
   "crack": "yoriq; yorilmoq",
   "cocaine": "kokain",
   "epidemic": "epidemiya",
   "growing": "o‘smoq",
   "economy": "iqtisodiyot",
   "jobs": "ish",
   "ageing": "qariyotgan",
   "population": "aholi",
   "larger": "katta",
   "changes": "o‘zgarmoq; o‘zgarish",
   "technology": "texnologiya",
   "methods": "usul",
   "separating": "ajratmoq; alohida",
   "effect": "ta’sir, natija",
   "all": "hamma, barcha",
   "these": "bular",
   "influences": "ta’sir",
   "extremely": "juda, haddan tashqari",
   "difficult": "qiyin",
   "studies": "o‘qimoq; tadqiqot",
   "produced": "ishlab chiqarmoq",
   "mixed": "aralashtirmoq",
   "results": "natijalar",
   "experimental": "tajribaga oid",
   "research": "tadqiqot",
   "has": "ega bo‘lmoq",
   "provided": "taqdim etgan, bergan",
   "some": "ba’zi; biroz",
   "support": "qo‘llab- quvvatlamoq / qo‘llab-quvvatlash",
   "basic": "asosiy",
   "idea": "g‘oya, fikr",
   "series": "turkum",
   "field": "dala, maydon",
   "experiments": "tajriba o‘tkazmoq / tajriba",
   "netherlands": "Niderlandiya",
   "found": "topdi",
   "people": "odamlar",
   "likely": "ehtimol",
   "drop": "tushirmoq; tomchi",
   "ignore": "e’tiborsiz qoldirmoq",
   "or": "yoki",
   "even": "hatto",
   "steal": "o‘g‘irlamoq",
   "envelope": "konvert",
   "visibly": "ko‘rinib turgan holda",
   "containing": "tarkibida bo‘lmoq",
   "money": "pul",
   "surrounding": "o‘rab olmoq",
   "environment": "atrof-muhit",
   "showed": "ko‘rsatmoq",
   "uncollected": "yig‘ilmagan",
   "rubbish": "axlat, chiqindi",
   "it": "u (narsa)",
   "seems": "ko‘rinmoq",
   "encourage": "rag‘batlantirmoq",
   "further": "yanada; uzoqroq",
   "rule": "qoida",
   "breaking": "sinmoq; tanaffus",
   "put": "qo‘ymoq",
   "into": "ichiga",
   "practice": "amaliyot, mashq",
   "been": "bo‘lgan",
   "criticised": "tanqid qilmoq",
   "associated": "bog‘lamoq",
   "zero": "nol",
   "tolerance": "bag‘rikenglik, toqatlilik",
   "large": "katta",
   "numbers": "raqam; son",
   "stops": "to‘xtatmoq; to‘xtamoq",
   "searches": "qidirmoq / qidiruv",
   "disproportionately": "nomutanosib ravishda",
   "young": "yosh",
   "men": "erkaklar",
   "ethnic": "etnik; millatga oid",
   "minorities": "ozchilik",
   "federal": "federal",
   "court": "sud",
   "ruled": "qaror chiqardi",
   "used": "ishlatmoq",
   "frisk": "tintuv qilmoq",
   "tactics": "taktika",
   "violated": "buzmoq",
   "constitutional": "konstitutsiyaviy",
   "rights": "huquqlar",
   "critics": "tanqidchi",
   "argue": "bahslashmoq",
   "damaged": "shikastlangan",
   "trust": "ishonmoq / ishonch",
   "between": "orasida",
   "communities": "jamoa, hamjamiyat",
   "without": "…siz",
   "effective": "samarali",
   "impossible": "imkonsiz",
   "arresting": "hibsga olmoq",
   "gave": "berdi",
   "them": "ularni",
   "criminal": "jinoyatchi / jinoiy",
   "records": "yozuvlar, ma’lumotlar",
   "harmed": "zarar",
   "future": "kelajak",
   "employment": "ish, band bo‘lish",
   "himself": "o‘zi",
   "argued": "bahslashmoq",
   "his": "uning",
   "ideas": "g‘oya, fikr",
   "often": "tez-tez",
   "misunderstood": "noto‘g‘ri tushunilgan",
   "view": "manzara",
   "goal": "maqsad",
   "mass": "massa; katta miqdor",
   "arrests": "hibsga olmoq",
   "but": "lekin",
   "order": "buyurtma qilmoq; tartib",
   "maintenance": "texnik xizmat / ta’mirlash",
   "through": "orqali",
   "range": "diapazon; qator",
   "tools": "asbob",
   "involved": "o‘z ichiga olmoq, jalb qilmoq",
   "punishment": "jazolash",
   "repairing": "ta’mirlamoq",
   "quickly": "tez",
   "cleaning": "toza; tozalamoq",
   "up": "yuqoriga",
   "streets": "ko‘cha",
   "improving": "yaxshilamoq",
   "lighting": "yorug‘; yengil",
   "working": "ishlamoq; ish",
   "closely": "yopmoq",
   "identify": "aniqlamoq",
   "problems": "muammo",
   "mattered": "ahamiyatga ega bo‘lmoq",
   "most": "eng ko‘p; ko‘pchilik",
   "broader": "keng",
   "interpretation": "talqin",
   "influenced": "ta’sir",
   "different": "turli; farqli",
   "sometimes": "ba’zan",
   "called": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "problem": "muammo",
   "oriented": "yo‘naltirmoq",
   "community": "jamoa, hamjamiyat",
   "strongest": "kuchli",
   "evidence": "dalil",
   "comes": "kelmoq",
   "vacant": "bo‘sh",
   "lots": "ko‘p (a lot of)",
   "cleaned": "toza; tozalamoq",
   "planted": "o‘simlik; ekmoq",
   "grass": "maysa",
   "trees": "daraxt",
   "philadelphia": "Filadelfiya",
   "experiment": "tajriba o‘tkazmoq / tajriba",
   "inexpensive": "arzon",
   "intervention": "aralashuv, chora",
   "significantly": "sezilarli darajada",
   "reduced": "kamaytirilgan",
   "gun": "o‘qotar qurol",
   "violence": "zo‘ravonlik",
   "area": "hudud, mintaqa",
   "reported": "xabar bermoq",
   "feeling": "tuyg‘u, his",
   "safer": "xavfsiz",
   "lesson": "dars",
   "debate": "bahs, munozara",
   "may": "…ishi mumkin",
   "matters": "ahamiyatga ega bo‘lmoq",
   "we": "biz",
   "respond": "javob bermoq; munosabat bildirmoq",
   "fixing": "ta’mirlamoq",
   "person": "odam, shaxs",
   "who": "kim",
   "broke": "sindirdi"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "\"Broken Windows\" was published in 1982.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Murders in New York fell by around three-quarters in the 1990s.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Crime fell only in cities that used broken windows policing.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "A federal court ruled in 2013 that stop-and-frisk tactics in New York violated constitutional rights.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "The Dutch experiments were repeated in New York.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "What did the Dutch field experiments find?",
    "options": [
     "Graffiti had no effect on behaviour.",
     "People broke more rules when the environment showed disorder.",
     "People stole less money in dirty streets."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "How did Kelling describe the real goal of his ideas?",
    "options": [
     "mass arrests",
     "order maintenance through a range of tools",
     "more police officers"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "The New York police focused on minor offences such as fare ___ .",
    "answer": "evasion"
   },
   {
    "type": "gap",
    "q": "Arrests for minor offences gave people criminal ___ .",
    "answer": "records"
   },
   {
    "type": "gap",
    "q": "In Philadelphia, cleaning and planting ___ reduced gun violence.",
    "answer": "vacant lots"
   }
  ],
  "length": 604
 },
 {
  "n": 19,
  "week": 7,
  "topic": "Health",
  "title": "The weight of the world",
  "gapWords": 3,
  "text": [
   "For most of human history, the main nutritional problem was not having enough food. Today, the world faces a strange double burden: while hundreds of millions of people still suffer from hunger, more than a billion are living with obesity. According to the World Health Organization, in 2022 around one in eight people in the world were obese. Adult obesity has more than doubled worldwide since 1990, and obesity among children and adolescents has quadrupled. The problem is no longer limited to rich countries; some of the fastest increases are now occurring in low- and middle-income countries, including in Central Asia.",
   "Obesity is usually defined using the body mass index, or BMI, calculated by dividing a person's weight in kilograms by the square of their height in metres. Adults with a BMI of thirty or more are classified as obese. BMI is a crude measure — it does not distinguish between muscle and fat, or show where fat is stored — so doctors increasingly also measure waist size, because fat around the abdomen is particularly associated with health risks. Obesity significantly increases the risk of type 2 diabetes, heart disease, stroke, several types of cancer, joint problems and depression.",
   "Why has obesity risen so fast? Our genes cannot have changed significantly in a few decades, so the main explanation must lie in our environment. Researchers often describe modern societies as \"obesogenic\": environments that make it easy to gain weight and hard to lose it. Ultra-processed foods — industrially produced products such as packaged snacks, sweetened drinks, instant noodles and many ready meals — are cheap, convenient, heavily advertised and engineered to be extremely tasty. In a carefully controlled 2019 experiment at the US National Institutes of Health, volunteers who were offered an ultra-processed diet ate around five hundred more calories a day than when they were offered an unprocessed diet, even though the meals were matched for sugar, fat and fibre, and they gained weight. Portion sizes have grown, and people eat out more often.",
   "At the same time, physical activity has declined. Many jobs that once involved physical work are now done sitting at a desk; cars have replaced walking and cycling; and leisure time is increasingly spent in front of screens. Lack of sleep, stress and certain medications can also contribute to weight gain.",
   "Because obesity is so often seen as a matter of personal willpower, people living with it frequently face stigma and discrimination, including from health professionals. Experts warn that this blame is not only unfair but counterproductive: weight stigma is linked to stress, avoidance of medical care and further weight gain. Genetics also influences how easily individuals gain weight, which helps to explain why people living in the same environment can be very different in size. Many medical organisations now describe obesity as a chronic disease that requires long-term management, rather than simply a lifestyle choice.",
   "Treatment has changed dramatically in recent years. A new class of medicines that mimic the hormone GLP-1, originally developed for diabetes, reduces appetite and can help patients lose a substantial proportion of their body weight. These drugs have been hailed as a breakthrough, but they are expensive, can cause side effects, and many patients regain weight when they stop taking them. They cannot, on their own, solve a problem rooted in how societies produce, sell and consume food.",
   "That is why public health experts emphasise prevention at the level of whole populations: taxes on sugary drinks, clear front-of-pack food labels, restrictions on marketing unhealthy food to children, healthier school meals, and cities designed for walking and cycling, with safe parks and playgrounds. Traditional diets based on fresh vegetables, fruit, bread, pulses and modest amounts of meat, along with daily physical activity, offer valuable lessons. Tackling obesity, in the end, is less about individual blame and more about building a world in which the healthy choice is the easy choice."
  ],
  "words": [
   {
    "en": "nutritional",
    "uz": "ovqatlanishga oid"
   },
   {
    "en": "double burden",
    "uz": "ikki tomonlama yuk"
   },
   {
    "en": "obesity",
    "uz": "semizlik"
   },
   {
    "en": "obese",
    "uz": "semiz"
   },
   {
    "en": "quadruple",
    "uz": "to‘rt baravar oshmoq"
   },
   {
    "en": "body mass index",
    "uz": "tana massasi indeksi"
   },
   {
    "en": "square",
    "uz": "kvadrat"
   },
   {
    "en": "crude",
    "uz": "qo‘pol, taxminiy"
   },
   {
    "en": "waist",
    "uz": "bel"
   },
   {
    "en": "abdomen",
    "uz": "qorin"
   },
   {
    "en": "joint",
    "uz": "bo‘g‘in"
   },
   {
    "en": "obesogenic",
    "uz": "semirishga olib keluvchi"
   },
   {
    "en": "ultra-processed",
    "uz": "o‘ta qayta ishlangan"
   },
   {
    "en": "packaged",
    "uz": "qadoqlangan"
   },
   {
    "en": "instant noodles",
    "uz": "tez tayyorlanadigan makaron"
   },
   {
    "en": "ready meal",
    "uz": "tayyor taom"
   },
   {
    "en": "engineered",
    "uz": "maxsus ishlab chiqilgan"
   },
   {
    "en": "unprocessed",
    "uz": "qayta ishlanmagan"
   },
   {
    "en": "leisure",
    "uz": "bo‘sh vaqt"
   },
   {
    "en": "willpower",
    "uz": "iroda kuchi"
   },
   {
    "en": "stigma",
    "uz": "tamg‘a, kamsitish"
   },
   {
    "en": "counterproductive",
    "uz": "teskari natija beradigan"
   },
   {
    "en": "avoidance",
    "uz": "qochish"
   },
   {
    "en": "lifestyle",
    "uz": "turmush tarzi"
   },
   {
    "en": "mimic",
    "uz": "taqlid qilmoq"
   },
   {
    "en": "appetite",
    "uz": "ishtaha"
   },
   {
    "en": "hail",
    "uz": "olqishlamoq"
   },
   {
    "en": "breakthrough",
    "uz": "katta yutuq"
   },
   {
    "en": "regain",
    "uz": "qayta orttirmoq"
   },
   {
    "en": "rooted",
    "uz": "ildiz otgan"
   },
   {
    "en": "front-of-pack",
    "uz": "qadoq old tomonidagi"
   },
   {
    "en": "playground",
    "uz": "o‘yin maydonchasi"
   },
   {
    "en": "tackle",
    "uz": "hal qilishga kirishmoq"
   }
  ],
  "marks": [
   {
    "f": "counterproductive",
    "uz": "teskari natija beradigan",
    "en": "counterproductive"
   },
   {
    "f": "body mass index",
    "uz": "tana massasi indeksi",
    "en": "body mass index"
   },
   {
    "f": "ultra-processed",
    "uz": "o‘ta qayta ishlangan",
    "en": "ultra-processed"
   },
   {
    "f": "instant noodles",
    "uz": "tez tayyorlanadigan makaron",
    "en": "instant noodles"
   },
   {
    "f": "double burden",
    "uz": "ikki tomonlama yuk",
    "en": "double burden"
   },
   {
    "f": "front-of-pack",
    "uz": "qadoq old tomonidagi",
    "en": "front-of-pack"
   },
   {
    "f": "breakthrough",
    "uz": "katta yutuq",
    "en": "breakthrough"
   },
   {
    "f": "nutritional",
    "uz": "ovqatlanishga oid",
    "en": "nutritional"
   },
   {
    "f": "ready meals",
    "uz": "tayyor taom",
    "en": "ready meal"
   },
   {
    "f": "unprocessed",
    "uz": "qayta ishlanmagan",
    "en": "unprocessed"
   },
   {
    "f": "playgrounds",
    "uz": "o‘yin maydonchasi",
    "en": "playground"
   },
   {
    "f": "quadrupled",
    "uz": "to‘rt baravar oshmoq",
    "en": "quadruple"
   },
   {
    "f": "obesogenic",
    "uz": "semirishga olib keluvchi",
    "en": "obesogenic"
   },
   {
    "f": "engineered",
    "uz": "maxsus ishlab chiqilgan",
    "en": "engineered"
   },
   {
    "f": "willpower",
    "uz": "iroda kuchi",
    "en": "willpower"
   },
   {
    "f": "avoidance",
    "uz": "qochish",
    "en": "avoidance"
   },
   {
    "f": "lifestyle",
    "uz": "turmush tarzi",
    "en": "lifestyle"
   },
   {
    "f": "packaged",
    "uz": "qadoqlangan",
    "en": "packaged"
   },
   {
    "f": "appetite",
    "uz": "ishtaha",
    "en": "appetite"
   },
   {
    "f": "tackling",
    "uz": "hal qilishga kirishmoq",
    "en": "tackle"
   },
   {
    "f": "obesity",
    "uz": "semizlik",
    "en": "obesity"
   },
   {
    "f": "abdomen",
    "uz": "qorin",
    "en": "abdomen"
   },
   {
    "f": "leisure",
    "uz": "bo‘sh vaqt",
    "en": "leisure"
   },
   {
    "f": "square",
    "uz": "kvadrat",
    "en": "square"
   },
   {
    "f": "stigma",
    "uz": "tamg‘a, kamsitish",
    "en": "stigma"
   },
   {
    "f": "hailed",
    "uz": "olqishlamoq",
    "en": "hail"
   },
   {
    "f": "regain",
    "uz": "qayta orttirmoq",
    "en": "regain"
   },
   {
    "f": "rooted",
    "uz": "ildiz otgan",
    "en": "rooted"
   },
   {
    "f": "obese",
    "uz": "semiz",
    "en": "obese"
   },
   {
    "f": "crude",
    "uz": "qo‘pol, taxminiy",
    "en": "crude"
   },
   {
    "f": "waist",
    "uz": "bel",
    "en": "waist"
   },
   {
    "f": "joint",
    "uz": "bo‘g‘in",
    "en": "joint"
   },
   {
    "f": "mimic",
    "uz": "taqlid qilmoq",
    "en": "mimic"
   }
  ],
  "ideas": [
   {
    "label": "Scale",
    "text": "about one in eight people obese (WHO, 2022); adult obesity doubled since 1990, child obesity quadrupled."
   },
   {
    "label": "Causes",
    "text": "obesogenic environments — ultra-processed food (2019 NIH experiment: +500 calories a day), bigger portions, less activity, poor sleep."
   },
   {
    "label": "Stigma",
    "text": "blame is unfair and counterproductive; genetics matters; obesity as a chronic disease."
   },
   {
    "label": "Solutions",
    "text": "GLP-1 medicines help but are not enough; prevention — taxes, labels, marketing limits, school meals, walkable cities."
   }
  ],
  "gloss": {
   "for": "uchun",
   "most": "eng ko‘p; ko‘pchilik",
   "of": "…ning",
   "human": "inson",
   "history": "tarix",
   "the": "(aniq artikl)",
   "main": "asosiy",
   "nutritional": "ovqatlanishga oid",
   "problem": "muammo",
   "was": "edi",
   "not": "emas",
   "having": "ega bo‘lmoq",
   "enough": "yetarli",
   "food": "ovqat",
   "today": "bugun",
   "world": "dunyo",
   "faces": "yuz; duch kelmoq",
   "a": "bitta, bir (artikl)",
   "strange": "g‘alati",
   "double": "ikki baravar qilmoq",
   "burden": "yuk; og‘ir mas’uliyat",
   "while": "…ayotganda",
   "hundreds": "yuz",
   "millions": "million",
   "people": "odamlar",
   "still": "hali ham",
   "suffer": "azob chekmoq, aziyat chekmoq",
   "from": "…dan",
   "hunger": "ochlik",
   "more": "ko‘proq",
   "than": "…dan (ko‘ra)",
   "billion": "milliard",
   "are": "bo‘lmoq (…dir)",
   "living": "yashamoq",
   "with": "bilan",
   "obesity": "semizlik",
   "according": "(according to — …ga ko‘ra)",
   "to": "…ga",
   "health": "sog‘liq",
   "organization": "tashkilot",
   "in": "…da, ichida",
   "around": "atrofida",
   "one": "bir",
   "eight": "sakkiz",
   "were": "edi",
   "obese": "semiz",
   "adult": "katta yoshli odam",
   "has": "ega bo‘lmoq",
   "doubled": "ikki baravar qilmoq",
   "worldwide": "butun dunyo bo‘ylab",
   "since": "…dan beri",
   "and": "va",
   "among": "orasida",
   "children": "bolalar",
   "adolescents": "o‘smirlikdagi",
   "quadrupled": "to‘rt baravar oshmoq",
   "is": "bo‘lmoq (…dir)",
   "no": "yo‘q; hech",
   "longer": "uzun; uzoq",
   "limited": "cheklamoq / chegara",
   "rich": "boy",
   "countries": "mamlakat",
   "some": "ba’zi; biroz",
   "fastest": "tez",
   "increases": "oshish",
   "now": "hozir",
   "occurring": "yuz bermoq",
   "low": "past",
   "middle": "o‘rta; markaz",
   "income": "daromad",
   "including": "o‘z ichiga olmoq",
   "central": "markaziy",
   "asia": "Osiyo",
   "usually": "odatda",
   "defined": "ta’riflamoq",
   "using": "ishlatmoq",
   "body": "tana",
   "mass": "massa; katta miqdor",
   "index": "ko‘rsatkich; mundarija",
   "or": "yoki",
   "bmi": "TMI (tana massasi indeksi)",
   "calculated": "hisoblamoq",
   "by": "tomonidan; yonida",
   "dividing": "bo‘lmoq",
   "person's": "odam, shaxs",
   "weight": "vazn",
   "kilograms": "kilogramm",
   "square": "kvadrat",
   "their": "ularning",
   "height": "balandlik",
   "metres": "metr",
   "adults": "katta yoshli odam",
   "thirty": "o‘ttiz",
   "classified": "tasniflamoq",
   "as": "…dek; sifatida",
   "crude": "qo‘pol, taxminiy",
   "measure": "o‘lchamoq",
   "it": "u (narsa)",
   "does": "qilmoq",
   "distinguish": "farqlamoq",
   "between": "orasida",
   "muscle": "mushak",
   "fat": "yog‘",
   "show": "ko‘rsatmoq",
   "where": "qayerda",
   "stored": "do‘kon; saqlamoq",
   "so": "shuning uchun; shunday",
   "doctors": "shifokor",
   "increasingly": "tobora ko‘proq",
   "also": "ham, shuningdek",
   "waist": "bel",
   "size": "o‘lcham",
   "because": "chunki",
   "abdomen": "qorin",
   "particularly": "ayniqsa",
   "associated": "bog‘lamoq",
   "risks": "xavf ostiga qo‘ymoq / xavf, tavakkal",
   "significantly": "sezilarli darajada",
   "risk": "xavf ostiga qo‘ymoq / xavf, tavakkal",
   "type": "tur",
   "diabetes": "qandli diabet",
   "heart": "yurak",
   "disease": "kasallik (tibbiy)",
   "stroke": "insult/zarba",
   "several": "bir nechta",
   "types": "tur",
   "cancer": "saraton",
   "joint": "bo‘g‘in",
   "problems": "muammo",
   "depression": "depressiya",
   "why": "nega",
   "risen": "oshgan, ko‘tarilgan",
   "fast": "tez",
   "our": "bizning",
   "genes": "genlar",
   "cannot": "…a olmaydi",
   "have": "ega bo‘lmoq",
   "changed": "o‘zgarmoq; o‘zgarish",
   "few": "oz",
   "decades": "o‘n yillik",
   "explanation": "tushuntirish",
   "must": "…ishi shart",
   "lie": "joylashmoq, bo‘lmoq",
   "environment": "atrof-muhit",
   "researchers": "tadqiqotchi",
   "often": "tez-tez",
   "describe": "tasvirlamoq",
   "modern": "zamonaviy",
   "societies": "jamiyat",
   "obesogenic": "semirishga olib keluvchi",
   "environments": "atrof-muhit",
   "that": "u; bu; …ki",
   "make": "qilmoq, yasamoq",
   "easy": "oson",
   "gain": "qo‘lga kiritmoq",
   "hard": "qiyin; qattiq",
   "lose": "yo‘qotmoq",
   "ultra": "o‘ta",
   "processed": "qayta ishlangan",
   "foods": "ovqat",
   "industrially": "sanoat",
   "produced": "ishlab chiqarmoq",
   "products": "mahsulotlar",
   "such": "shunday",
   "packaged": "qadoqlangan",
   "snacks": "yengil tamaddi; tamaddi qilmoq",
   "sweetened": "shirinlashtirilgan",
   "drinks": "ichmoq",
   "instant": "lahza, bir zumlik",
   "noodles": "lag‘mon, makaron",
   "many": "ko‘p",
   "ready": "tayyor",
   "meals": "ovqatlanish, taom",
   "cheap": "arzon",
   "convenient": "qulay",
   "heavily": "og‘ir",
   "advertised": "reklama qilmoq",
   "engineered": "maxsus ishlab chiqilgan",
   "be": "bo‘lmoq (…dir)",
   "extremely": "juda, haddan tashqari",
   "tasty": "mazali",
   "carefully": "ehtiyotkorlik bilan",
   "controlled": "nazorat",
   "experiment": "tajriba o‘tkazmoq / tajriba",
   "at": "…da",
   "us": "bizni",
   "national": "milliy",
   "institutes": "institut; joriy qilmoq",
   "volunteers": "ko‘ngilli",
   "who": "kim",
   "offered": "taklif qilmoq",
   "an": "bitta, bir (artikl)",
   "diet": "ovqatlanish tartibi; parhez",
   "ate": "yedi",
   "five": "besh",
   "hundred": "yuz",
   "calories": "kaloriya",
   "day": "kun",
   "when": "qachon; …ganda",
   "they": "ular",
   "unprocessed": "qayta ishlanmagan",
   "even": "hatto",
   "though": "garchi; bo‘lsa-da",
   "matched": "mos kelmoq",
   "sugar": "shakar",
   "fibre": "kletchatka (tola)",
   "gained": "qo‘lga kiritmoq",
   "portion": "qism",
   "sizes": "o‘lcham",
   "grown": "o‘sgan",
   "eat": "yemoq",
   "out": "tashqariga",
   "same": "bir xil",
   "time": "vaqt; marta",
   "physical": "jismoniy, moddiy",
   "activity": "faoliyat, mashg‘ulot",
   "declined": "pasaymoq; rad etmoq",
   "jobs": "ish",
   "once": "bir marta",
   "involved": "o‘z ichiga olmoq, jalb qilmoq",
   "work": "ishlamoq; ish",
   "done": "qilingan",
   "sitting": "o‘tirmoq",
   "desk": "stol (ish stoli)",
   "cars": "mashina",
   "replaced": "almashtirmoq",
   "walking": "piyoda yurish",
   "cycling": "velosiped haydash",
   "leisure": "bo‘sh vaqt",
   "spent": "sarfladi",
   "front": "old tomon",
   "screens": "ekran",
   "lack": "yetishmaslik, kamlik",
   "sleep": "uxlamoq; uyqu",
   "stress": "stress, zo‘riqish",
   "certain": "aniq, ishonchli",
   "medications": "dori-darmon, davo",
   "can": "…a olmoq",
   "contribute": "hissa qo‘shmoq",
   "seen": "ko‘rilgan",
   "matter": "ahamiyatga ega bo‘lmoq",
   "personal": "shaxsiy",
   "willpower": "iroda kuchi",
   "frequently": "tez-tez",
   "face": "yuz; duch kelmoq",
   "stigma": "tamg‘a, kamsitish",
   "discrimination": "kamsitish, diskriminatsiya",
   "professionals": "professional, kasbiy",
   "experts": "mutaxassis",
   "warn": "ogohlantirmoq",
   "this": "bu",
   "blame": "ayb",
   "only": "faqat",
   "unfair": "adolatsiz",
   "but": "lekin",
   "counterproductive": "teskari natija beradigan",
   "linked": "bog‘lamoq / havola",
   "avoidance": "qochish",
   "medical": "tibbiy",
   "care": "g‘amxo‘rlik",
   "further": "yanada; uzoqroq",
   "genetics": "genetik",
   "influences": "ta’sir",
   "how": "qanday; qancha",
   "easily": "oson",
   "individuals": "alohida shaxs",
   "which": "qaysi",
   "helps": "yordam bermoq; yordam",
   "explain": "tushuntirmoq",
   "very": "juda",
   "different": "turli; farqli",
   "organisations": "tashkilot",
   "chronic": "surunkali, uzoq davom etuvchi",
   "requires": "talab qilmoq, zarur bo‘lmoq",
   "long": "uzun; uzoq",
   "term": "muddat",
   "management": "boshqaruv",
   "rather": "ancha; afzal ko‘rmoq",
   "simply": "oddiygina",
   "lifestyle": "turmush tarzi",
   "choice": "tanlov",
   "treatment": "davolash",
   "dramatically": "keskin ravishda",
   "recent": "yaqindagi",
   "years": "yil",
   "new": "yangi",
   "class": "sinf; dars",
   "medicines": "dori, tibbiyot",
   "mimic": "taqlid qilmoq",
   "hormone": "gormon",
   "glp": "GLP (gormon nomi)",
   "originally": "dastlab, asli",
   "developed": "rivojlangan",
   "reduces": "kamaytirmoq",
   "appetite": "ishtaha",
   "help": "yordam bermoq; yordam",
   "patients": "bemorlar",
   "substantial": "sezilarli; ancha katta",
   "proportion": "nisbat, ulush",
   "these": "bular",
   "drugs": "dori; giyohvand modda",
   "been": "bo‘lgan",
   "hailed": "olqishlamoq",
   "breakthrough": "katta yutuq",
   "expensive": "qimmat",
   "cause": "sabab bo‘lmoq / sabab",
   "side": "tomon, jamoa",
   "effects": "ta’sir, natija",
   "regain": "qayta orttirmoq",
   "stop": "to‘xtatmoq; to‘xtamoq",
   "taking": "olmoq",
   "them": "ularni",
   "on": "…da, ustida",
   "own": "o‘z",
   "solve": "hal qilmoq",
   "rooted": "ildiz otgan",
   "produce": "ishlab chiqarmoq",
   "sell": "sotmoq",
   "consume": "iste’mol qilmoq",
   "public": "jamoatchilik; ommaviy",
   "emphasise": "ta’kidlamoq",
   "prevention": "profilaktika, oldini olish",
   "level": "daraja",
   "whole": "butun",
   "populations": "aholi",
   "taxes": "soliq solmoq / soliq",
   "sugary": "shakarli",
   "clear": "aniq, tushunarli",
   "pack": "qadoq",
   "labels": "yorliq",
   "restrictions": "cheklov",
   "marketing": "marketing",
   "unhealthy": "nosog‘lom",
   "healthier": "sog‘lom",
   "school": "maktab",
   "cities": "shahar",
   "designed": "loyihalashtirmoq / dizayn",
   "safe": "xavfsiz",
   "parks": "bog‘",
   "playgrounds": "o‘yin maydonchasi",
   "traditional": "an’anaviy",
   "diets": "ovqatlanish tartibi; parhez",
   "based": "asos; asoslamoq",
   "fresh": "toza; yangi",
   "vegetables": "sabzavot",
   "fruit": "meva",
   "bread": "non",
   "pulses": "tomir urishi",
   "modest": "kamtar",
   "amounts": "miqdor",
   "meat": "go‘sht",
   "along": "bo‘ylab",
   "daily": "kunlik",
   "offer": "taklif qilmoq",
   "valuable": "qimmatli / foydali",
   "lessons": "dars",
   "tackling": "hal qilishga kirishmoq",
   "end": "oxir",
   "less": "kamroq",
   "about": "haqida; taxminan",
   "individual": "alohida shaxs",
   "building": "bino",
   "healthy": "sog‘lom"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "In 2022, around one in eight people in the world were obese.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Obesity is now limited to rich countries.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "BMI distinguishes between muscle and fat.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "In the 2019 experiment, volunteers on the ultra-processed diet ate around five hundred more calories a day.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "GLP-1 medicines are cheaper than most other treatments.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "Why does the writer say weight stigma is counterproductive?",
    "options": [
     "It makes people exercise too much.",
     "It is linked to stress, avoidance of medical care and further weight gain.",
     "It reduces the price of food."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What do public health experts emphasise?",
    "options": [
     "new medicines only",
     "prevention at the level of whole populations",
     "individual willpower"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Adults with a BMI of ___ or more are classified as obese.",
    "answer": "thirty|30"
   },
   {
    "type": "gap",
    "q": "Environments that make it easy to gain weight are called ___ .",
    "answer": "obesogenic"
   },
   {
    "type": "gap",
    "q": "The aim is a world in which the healthy choice is the ___ choice.",
    "answer": "easy"
   }
  ],
  "length": 648
 },
 {
  "n": 20,
  "week": 7,
  "topic": "Education",
  "title": "Learning at home",
  "gapWords": 3,
  "text": [
   "In most countries, sending children to school is so normal that it is rarely questioned. Yet a growing number of families choose a different path: homeschooling, in which parents take responsibility for their children's education at home, sometimes with the help of tutors, online courses or groups of other homeschooling families. In the United States, where homeschooling is legal in every state, estimates suggest that several percent of school-age children are educated at home, and the number rose sharply during and after the COVID-19 pandemic, when many parents experienced home-based learning for the first time.",
   "Families choose homeschooling for many reasons. Some are dissatisfied with the quality of local schools or concerned about bullying, violence or negative peer pressure. Others want to give their children an education based on their own religious or philosophical values. Parents of children with special educational needs, or of children who are exceptionally gifted, sometimes feel that schools cannot meet their needs. And some families simply value flexibility: the freedom to travel, to follow a child's interests in depth or to learn at a pace that suits the individual child rather than a class of thirty.",
   "Supporters highlight several advantages. One-to-one teaching allows lessons to be tailored precisely to a child's level and learning speed. Children can spend more time on subjects they find difficult and move quickly through those they master. Learning can take place outside the classroom — in museums, nature, workshops and everyday life. Some studies have found that homeschooled students perform as well as or better than their peers on standardised tests and do well at university. However, researchers caution that these studies often rely on volunteers from highly motivated, well-educated families, so they may not represent homeschoolers as a whole.",
   "Critics raise a number of concerns. The most common is socialisation: school is not only a place for academic learning but a community where children learn to get along with people from different backgrounds, deal with conflict, work in teams and follow shared rules. Homeschooling families respond that their children often take part in sports, clubs, cooperative classes and community activities, and that real life is not divided into groups of children of exactly the same age. Nevertheless, the quality of social experience varies greatly from family to family.",
   "A second concern is quality. Teaching a full curriculum, especially advanced subjects such as chemistry, physics or foreign languages at higher levels, requires knowledge, time and resources that not all parents have. Homeschooling usually requires one parent to reduce or give up paid work, which is not possible for many families. A third, more serious concern is child protection. Schools are places where teachers can notice signs of neglect or abuse; children who are educated at home and rarely seen by professionals may be more vulnerable if something is wrong at home.",
   "These concerns explain why countries regulate homeschooling very differently. In some places, parents need only to inform the authorities; in others, they must follow a curriculum, submit learning plans or have their children assessed regularly. In Germany, compulsory school attendance means that homeschooling is generally not permitted, with only rare exceptions, a position that has been upheld by the European Court of Human Rights. Supporters of strict rules argue that the state has a duty to guarantee every child an adequate education and contact with the wider society; opponents see them as an unjustified restriction on parents' rights.",
   "The debate touches on a fundamental question: who is ultimately responsible for a child's education — the family or the state? Most societies answer that it is a shared responsibility. As online learning, hybrid models and flexible schooling become more common, the line between learning at school and learning at home may become less clear, offering families more choices while raising new questions about how to ensure that every child receives a good education."
  ],
  "words": [
   {
    "en": "homeschooling",
    "uz": "uyda ta’lim olish"
   },
   {
    "en": "tutor",
    "uz": "repetitor, murabbiy"
   },
   {
    "en": "dissatisfied",
    "uz": "norozi"
   },
   {
    "en": "peer pressure",
    "uz": "tengdoshlar bosimi"
   },
   {
    "en": "philosophical",
    "uz": "falsafiy"
   },
   {
    "en": "special educational needs",
    "uz": "alohida ta’lim ehtiyojlari"
   },
   {
    "en": "exceptionally",
    "uz": "alohida darajada"
   },
   {
    "en": "gifted",
    "uz": "iqtidorli"
   },
   {
    "en": "in depth",
    "uz": "chuqur"
   },
   {
    "en": "pace",
    "uz": "sur’at"
   },
   {
    "en": "highlight",
    "uz": "alohida ta’kidlamoq"
   },
   {
    "en": "tailor",
    "uz": "moslashtirmoq"
   },
   {
    "en": "workshop",
    "uz": "ustaxona; seminar"
   },
   {
    "en": "peer",
    "uz": "tengdosh"
   },
   {
    "en": "caution",
    "uz": "ogohlantirmoq"
   },
   {
    "en": "socialisation",
    "uz": "ijtimoiylashuv"
   },
   {
    "en": "get along with",
    "uz": "…bilan chiqishmoq"
   },
   {
    "en": "cooperative",
    "uz": "hamkorlikdagi"
   },
   {
    "en": "curriculum",
    "uz": "o‘quv dasturi"
   },
   {
    "en": "child protection",
    "uz": "bolalarni himoya qilish"
   },
   {
    "en": "neglect",
    "uz": "qarovsiz qoldirish"
   },
   {
    "en": "inform",
    "uz": "xabardor qilmoq"
   },
   {
    "en": "compulsory",
    "uz": "majburiy"
   },
   {
    "en": "permit",
    "uz": "ruxsat bermoq"
   },
   {
    "en": "uphold (upheld)",
    "uz": "qo‘llab-quvvatlamoq (qarorni)"
   },
   {
    "en": "adequate",
    "uz": "yetarli, munosib"
   },
   {
    "en": "unjustified",
    "uz": "asossiz"
   },
   {
    "en": "hybrid",
    "uz": "aralash (gibrid)"
   }
  ],
  "marks": [
   {
    "f": "special educational needs",
    "uz": "alohida ta’lim ehtiyojlari",
    "en": "special educational needs"
   },
   {
    "f": "child protection",
    "uz": "bolalarni himoya qilish",
    "en": "child protection"
   },
   {
    "f": "get along with",
    "uz": "…bilan chiqishmoq",
    "en": "get along with"
   },
   {
    "f": "homeschooling",
    "uz": "uyda ta’lim olish",
    "en": "homeschooling"
   },
   {
    "f": "peer pressure",
    "uz": "tengdoshlar bosimi",
    "en": "peer pressure"
   },
   {
    "f": "philosophical",
    "uz": "falsafiy",
    "en": "philosophical"
   },
   {
    "f": "exceptionally",
    "uz": "alohida darajada",
    "en": "exceptionally"
   },
   {
    "f": "socialisation",
    "uz": "ijtimoiylashuv",
    "en": "socialisation"
   },
   {
    "f": "dissatisfied",
    "uz": "norozi",
    "en": "dissatisfied"
   },
   {
    "f": "cooperative",
    "uz": "hamkorlikdagi",
    "en": "cooperative"
   },
   {
    "f": "unjustified",
    "uz": "asossiz",
    "en": "unjustified"
   },
   {
    "f": "curriculum",
    "uz": "o‘quv dasturi",
    "en": "curriculum"
   },
   {
    "f": "compulsory",
    "uz": "majburiy",
    "en": "compulsory"
   },
   {
    "f": "highlight",
    "uz": "alohida ta’kidlamoq",
    "en": "highlight"
   },
   {
    "f": "workshops",
    "uz": "ustaxona; seminar",
    "en": "workshop"
   },
   {
    "f": "permitted",
    "uz": "ruxsat bermoq",
    "en": "permit"
   },
   {
    "f": "in depth",
    "uz": "chuqur",
    "en": "in depth"
   },
   {
    "f": "tailored",
    "uz": "moslashtirmoq",
    "en": "tailor"
   },
   {
    "f": "adequate",
    "uz": "yetarli, munosib",
    "en": "adequate"
   },
   {
    "f": "caution",
    "uz": "ogohlantirmoq",
    "en": "caution"
   },
   {
    "f": "neglect",
    "uz": "qarovsiz qoldirish",
    "en": "neglect"
   },
   {
    "f": "tutors",
    "uz": "repetitor, murabbiy",
    "en": "tutor"
   },
   {
    "f": "gifted",
    "uz": "iqtidorli",
    "en": "gifted"
   },
   {
    "f": "inform",
    "uz": "xabardor qilmoq",
    "en": "inform"
   },
   {
    "f": "upheld",
    "uz": "qo‘llab-quvvatlamoq (qarorni)",
    "en": "uphold (upheld)"
   },
   {
    "f": "hybrid",
    "uz": "aralash (gibrid)",
    "en": "hybrid"
   },
   {
    "f": "peers",
    "uz": "tengdosh",
    "en": "peer"
   },
   {
    "f": "pace",
    "uz": "sur’at",
    "en": "pace"
   },
   {
    "f": "peer",
    "uz": "tengdosh",
    "en": "peer"
   }
  ],
  "ideas": [
   {
    "label": "What",
    "text": "parents educate children at home; growing after the pandemic (several percent of US children)."
   },
   {
    "label": "Reasons",
    "text": "unhappy with schools, bullying, values, special needs, giftedness, flexibility."
   },
   {
    "label": "For",
    "text": "tailored one-to-one learning, learning outside the classroom; good results — but studies may be biased."
   },
   {
    "label": "Against",
    "text": "socialisation, quality, one parent's lost income, child protection; regulation varies (Germany generally bans it); a shared family–state responsibility."
   }
  ],
  "gloss": {
   "in": "…da, ichida",
   "most": "eng ko‘p; ko‘pchilik",
   "countries": "mamlakat",
   "sending": "yubormoq",
   "children": "bolalar",
   "to": "…ga",
   "school": "maktab",
   "is": "bo‘lmoq (…dir)",
   "so": "shuning uchun; shunday",
   "normal": "odatiy; normal",
   "that": "u; bu; …ki",
   "it": "u (narsa)",
   "rarely": "kamdan-kam",
   "questioned": "savol",
   "yet": "hali; ammo",
   "a": "bitta, bir (artikl)",
   "growing": "o‘smoq",
   "number": "raqam; son",
   "of": "…ning",
   "families": "oila",
   "choose": "tanlamoq",
   "different": "turli; farqli",
   "path": "so‘qmoq, yo‘l",
   "homeschooling": "uyda ta’lim olish",
   "which": "qaysi",
   "parents": "ota-ona",
   "take": "olmoq",
   "responsibility": "mas’uliyat",
   "for": "uchun",
   "their": "ularning",
   "children's": "bolalar",
   "education": "ta’lim",
   "at": "…da",
   "home": "uy",
   "sometimes": "ba’zan",
   "with": "bilan",
   "the": "(aniq artikl)",
   "help": "yordam bermoq; yordam",
   "tutors": "repetitor, murabbiy",
   "online": "onlayn, internetda",
   "courses": "kurs (of course — albatta)",
   "or": "yoki",
   "groups": "guruh",
   "other": "boshqa",
   "united": "birlashgan",
   "states": "shtat; davlat",
   "where": "qayerda",
   "legal": "qonuniy",
   "every": "har bir",
   "state": "shtat; davlat",
   "estimates": "taxmin qilmoq, baholamoq",
   "suggest": "taklif qilmoq",
   "several": "bir nechta",
   "percent": "foiz",
   "age": "yosh",
   "are": "bo‘lmoq (…dir)",
   "educated": "ma’lumotli",
   "and": "va",
   "rose": "ko‘tarildi, oshdi",
   "sharply": "keskin ravishda",
   "during": "davomida",
   "after": "keyin",
   "covid": "COVID",
   "pandemic": "pandemiya",
   "when": "qachon; …ganda",
   "many": "ko‘p",
   "experienced": "tajribali",
   "based": "asos; asoslamoq",
   "learning": "o‘rganmoq",
   "first": "birinchi; avval",
   "time": "vaqt; marta",
   "reasons": "sabab",
   "some": "ba’zi; biroz",
   "dissatisfied": "norozi",
   "quality": "sifat",
   "local": "mahalliy",
   "schools": "maktab",
   "concerned": "tashvish; tashvishga solmoq",
   "about": "haqida; taxminan",
   "bullying": "bezorilik, qo‘rqitish",
   "violence": "zo‘ravonlik",
   "negative": "salbiy",
   "peer": "tengdosh",
   "pressure": "bosim, stress",
   "others": "boshqa",
   "want": "xohlamoq",
   "give": "bermoq",
   "an": "bitta, bir (artikl)",
   "on": "…da, ustida",
   "own": "o‘z",
   "religious": "diniy",
   "philosophical": "falsafiy",
   "values": "qadriyatlar",
   "special": "maxsus",
   "educational": "ta’limiy",
   "needs": "kerak bo‘lmoq",
   "who": "kim",
   "exceptionally": "alohida darajada",
   "gifted": "iqtidorli",
   "feel": "his qilmoq",
   "cannot": "…a olmaydi",
   "meet": "uchrashmoq",
   "simply": "oddiygina",
   "value": "qiymat",
   "flexibility": "moslashuvchanlik",
   "freedom": "erkinlik",
   "travel": "sayohat qilmoq",
   "follow": "ergashmoq; kuzatmoq",
   "child's": "bola",
   "interests": "qiziqtirmoq / qiziqish",
   "depth": "chuqurlik",
   "learn": "o‘rganmoq",
   "pace": "sur’at",
   "suits": "kostyumlar",
   "individual": "alohida shaxs",
   "child": "bola",
   "rather": "ancha; afzal ko‘rmoq",
   "than": "…dan (ko‘ra)",
   "class": "sinf; dars",
   "thirty": "o‘ttiz",
   "supporters": "tarafdor",
   "highlight": "alohida ta’kidlamoq",
   "advantages": "ustunlik",
   "one": "bir",
   "teaching": "o‘rgatmoq",
   "allows": "ruxsat bermoq",
   "lessons": "dars",
   "be": "bo‘lmoq (…dir)",
   "tailored": "moslashtirmoq",
   "precisely": "aniq; ravshan",
   "level": "daraja",
   "speed": "tezlik",
   "can": "…a olmoq",
   "spend": "sarflamoq",
   "more": "ko‘proq",
   "subjects": "fan, mavzu",
   "they": "ular",
   "find": "topmoq",
   "difficult": "qiyin",
   "move": "harakatlanmoq; ko‘chmoq",
   "quickly": "tez",
   "through": "orqali",
   "those": "ular, o‘shalar",
   "master": "usta; mohir",
   "place": "joy",
   "outside": "tashqarida",
   "classroom": "sinf xonasi",
   "museums": "muzey",
   "nature": "tabiat",
   "workshops": "ustaxona; seminar",
   "everyday": "kundalik, oddiy",
   "life": "hayot",
   "studies": "o‘qimoq; tadqiqot",
   "have": "ega bo‘lmoq",
   "found": "topdi",
   "homeschooled": "uyda o‘qitilgan",
   "students": "o‘quvchi, talaba",
   "perform": "ijro etmoq",
   "as": "…dek; sifatida",
   "well": "yaxshi",
   "better": "yaxshiroq",
   "peers": "tengdosh",
   "standardised": "standartlashtirilgan",
   "tests": "test, sinov",
   "do": "qilmoq",
   "university": "universitet",
   "however": "biroq",
   "researchers": "tadqiqotchi",
   "caution": "ogohlantirmoq",
   "these": "bular",
   "often": "tez-tez",
   "rely": "tayanmoq",
   "volunteers": "ko‘ngilli",
   "from": "…dan",
   "highly": "baland",
   "motivated": "rag‘batlantirmoq",
   "may": "…ishi mumkin",
   "not": "emas",
   "represent": "ifodalamoq; vakillik qilmoq",
   "homeschoolers": "uyda o‘qiydiganlar",
   "whole": "butun",
   "critics": "tanqidchi",
   "raise": "ko‘tarmoq, oshirmoq",
   "concerns": "tashvish; tashvishga solmoq",
   "common": "keng tarqalgan; odatiy",
   "socialisation": "ijtimoiylashuv",
   "only": "faqat",
   "academic": "akademik; ta’limga oid",
   "but": "lekin",
   "community": "jamoa, hamjamiyat",
   "get": "olmoq; bo‘lib qolmoq",
   "along": "bo‘ylab",
   "people": "odamlar",
   "backgrounds": "kelib chiqish; fon",
   "deal": "bitim; muomala qilmoq",
   "conflict": "mojaro; ziddiyat",
   "work": "ishlamoq; ish",
   "teams": "jamoa, guruh",
   "shared": "bo‘lishmoq",
   "rules": "qoida",
   "respond": "javob bermoq; munosabat bildirmoq",
   "part": "qism",
   "sports": "sport",
   "clubs": "klub, jamiyat",
   "cooperative": "hamkorlikdagi",
   "classes": "sinf; dars",
   "activities": "faoliyat, mashg‘ulot",
   "real": "haqiqiy",
   "divided": "bo‘lmoq",
   "into": "ichiga",
   "exactly": "aniq",
   "same": "bir xil",
   "nevertheless": "shunga qaramay",
   "social": "ijtimoiy",
   "experience": "boshdan kechirmoq / tajriba",
   "varies": "farq qilmoq, o‘zgarmoq",
   "greatly": "katta, ajoyib",
   "family": "oila",
   "second": "ikkinchi; soniya",
   "concern": "tashvish; tashvishga solmoq",
   "full": "to‘la",
   "curriculum": "o‘quv dasturi",
   "especially": "ayniqsa",
   "advanced": "rivojlangan, ilg‘or",
   "such": "shunday",
   "chemistry": "kimyo",
   "physics": "fizika",
   "foreign": "chet elga oid",
   "languages": "til",
   "higher": "baland",
   "levels": "daraja",
   "requires": "talab qilmoq, zarur bo‘lmoq",
   "knowledge": "bilim",
   "resources": "resurs; manba",
   "all": "hamma, barcha",
   "usually": "odatda",
   "parent": "ota-ona",
   "reduce": "kamaytirmoq",
   "up": "yuqoriga",
   "paid": "to‘ladi",
   "possible": "mumkin",
   "third": "uchinchi",
   "serious": "jiddiy",
   "protection": "himoya",
   "places": "joy",
   "teachers": "o‘qituvchi",
   "notice": "payqamoq / e’lon",
   "signs": "belgi; ishora",
   "neglect": "qarovsiz qoldirish",
   "abuse": "suiiste’mol qilmoq, zo‘ravonlik",
   "seen": "ko‘rilgan",
   "by": "tomonidan; yonida",
   "professionals": "professional, kasbiy",
   "vulnerable": "himoyasiz; osonlikcha zarar ko‘radigan",
   "if": "agar",
   "something": "nimadir",
   "wrong": "noto‘g‘ri",
   "explain": "tushuntirmoq",
   "why": "nega",
   "regulate": "tartibga solmoq",
   "very": "juda",
   "differently": "turli; farqli",
   "need": "kerak bo‘lmoq",
   "inform": "xabardor qilmoq",
   "authorities": "hokimiyat, vakolat",
   "must": "…ishi shart",
   "submit": "bo‘ysunmoq, topshirmoq",
   "plans": "rejalashtirmoq",
   "assessed": "baholamoq",
   "regularly": "muntazam; odatiy",
   "germany": "Germaniya",
   "compulsory": "majburiy",
   "attendance": "qatnashuv",
   "means": "anglatmoq",
   "generally": "umuman olganda",
   "permitted": "ruxsat bermoq",
   "rare": "kam uchraydigan",
   "exceptions": "istisno",
   "position": "lavozim; holat",
   "has": "ega bo‘lmoq",
   "been": "bo‘lgan",
   "upheld": "qo‘llab-quvvatlamoq (qarorni)",
   "european": "yevropa",
   "court": "sud",
   "human": "inson",
   "rights": "huquqlar",
   "strict": "qat’iy",
   "argue": "bahslashmoq",
   "duty": "burch, vazifa",
   "guarantee": "kafolat bermoq",
   "adequate": "yetarli, munosib",
   "contact": "bog‘lanmoq / aloqa",
   "wider": "engli; keng",
   "society": "jamiyat",
   "opponents": "raqib",
   "see": "ko‘rmoq",
   "them": "ularni",
   "unjustified": "asossiz",
   "restriction": "cheklov",
   "debate": "bahs, munozara",
   "touches": "tegmoq",
   "fundamental": "asosiy; fundamental",
   "question": "savol",
   "ultimately": "oxir-oqibat",
   "responsible": "mas’ul",
   "societies": "jamiyat",
   "answer": "javob bermoq; javob",
   "hybrid": "aralash (gibrid)",
   "models": "model, nusxa",
   "flexible": "moslashuvchan",
   "schooling": "maktab ta’limi",
   "become": "bo‘lib qolmoq",
   "line": "chiziq, chegara",
   "between": "orasida",
   "less": "kamroq",
   "clear": "aniq, tushunarli",
   "offering": "taklif qilmoq",
   "choices": "tanlov",
   "while": "…ayotganda",
   "raising": "ko‘tarmoq, oshirmoq",
   "new": "yangi",
   "questions": "savol",
   "how": "qanday; qancha",
   "ensure": "ishonch hosil qilmoq",
   "receives": "qabul qilmoq; olmoq",
   "good": "yaxshi"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Homeschooling is legal in every American state.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "The number of homeschooled children rose after the COVID-19 pandemic.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Studies of homeschooled students always use representative samples.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Homeschooling is generally not permitted in Germany.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Most homeschooling families in the United States are religious.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "Why do researchers caution about studies showing good results for homeschoolers?",
    "options": [
     "The tests were too easy.",
     "They often rely on volunteers from highly motivated, well-educated families.",
     "They were done before the pandemic."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What is the \"more serious\" third concern?",
    "options": [
     "cost",
     "child protection",
     "the lack of sports"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "One-to-one teaching allows lessons to be ___ to a child's level.",
    "answer": "tailored"
   },
   {
    "type": "gap",
    "q": "Homeschooling usually requires one parent to reduce or give up paid ___ .",
    "answer": "work"
   },
   {
    "type": "gap",
    "q": "Most societies answer that education is a ___ responsibility.",
    "answer": "shared"
   }
  ],
  "length": 646
 },
 {
  "n": 21,
  "week": 7,
  "topic": "Environment",
  "title": "Nuclear power: friend or foe of the climate?",
  "gapWords": 3,
  "text": [
   "Few energy sources divide opinion as sharply as nuclear power. To its supporters, it is a reliable source of large amounts of low-carbon electricity that the world urgently needs to tackle climate change. To its critics, it is dangerous, expensive and leaves behind waste that will remain hazardous for thousands of years. As countries try to reduce their dependence on fossil fuels, the debate has returned with new intensity.",
   "Nuclear power stations generate electricity by splitting atoms of uranium in a process called fission, which releases heat used to produce steam and drive turbines. Crucially, this process does not burn fuel and produces almost no carbon dioxide. Over their entire life cycle, including mining and construction, nuclear plants have emissions comparable to wind power and lower than solar. Unlike wind and solar, nuclear plants can produce electricity continuously, regardless of the weather or time of day. France, which built a large fleet of reactors after the oil crisis of the 1970s, generates the majority of its electricity from nuclear power and has one of the lowest-carbon electricity systems among large economies.",
   "Safety is the issue that most shapes public opinion. The disaster at Chernobyl in Soviet Ukraine in 1986, caused by a flawed reactor design and serious operator errors during a test, released large amounts of radiation across Europe and forced the permanent evacuation of a wide area. In 2011, a huge earthquake and tsunami in Japan disabled the cooling systems at the Fukushima Daiichi plant, leading to meltdowns in three reactors and the evacuation of more than a hundred thousand people. These events left deep fears. Yet when deaths per unit of electricity are calculated, including accidents and the effects of air pollution, nuclear power is among the safest energy sources, far safer than coal, oil and gas, whose pollution causes millions of premature deaths every year.",
   "Waste remains a difficult problem. Spent nuclear fuel is highly radioactive and must be isolated for many thousands of years. Most is currently stored at power stations in cooling pools or sealed steel and concrete containers. Finland is building the world's first permanent deep geological repository, called Onkalo, where waste will be sealed in copper canisters hundreds of metres underground in stable rock. The volume of waste is relatively small, but finding communities willing to host such sites is politically challenging in many countries.",
   "Cost and time are perhaps the strongest arguments against new nuclear plants. Several recent projects in Europe and the United States have been completed years late and billions of dollars over budget. Meanwhile, the costs of wind and solar power have fallen dramatically, making them the cheapest sources of new electricity in many parts of the world. Critics argue that money spent on nuclear plants would reduce emissions faster if invested in renewables, storage and energy efficiency.",
   "Countries have reached very different conclusions. After Fukushima, Germany decided to phase out nuclear power and closed its last three reactors in April 2023. Others, including France, the United Kingdom, China and India, plan to build new reactors. A growing number of countries are interested in small modular reactors — smaller, factory-built designs that supporters hope will be cheaper and faster to construct, though few have yet been built. Uzbekistan, which currently depends heavily on natural gas for electricity, has signed agreements to build its first nuclear power plant, including small modular reactors, as part of its plans to diversify its energy supply.",
   "The question may not be whether nuclear or renewable energy is better, but what combination of low-carbon sources each country needs, given its resources, geography, finances and public opinion. Most climate scenarios from international bodies include some role for nuclear power, though the size of that role varies widely. What is clear is that the decision involves difficult trade-offs, with no option entirely free of risks or costs."
  ],
  "words": [
   {
    "en": "low-carbon",
    "uz": "kam uglerodli"
   },
   {
    "en": "urgently",
    "uz": "shoshilinch ravishda"
   },
   {
    "en": "hazardous",
    "uz": "xavfli"
   },
   {
    "en": "dependence",
    "uz": "qaramlik"
   },
   {
    "en": "fossil fuels",
    "uz": "qazilma yoqilg‘ilar"
   },
   {
    "en": "intensity",
    "uz": "shiddat"
   },
   {
    "en": "atom",
    "uz": "atom"
   },
   {
    "en": "uranium",
    "uz": "uran"
   },
   {
    "en": "fission",
    "uz": "bo‘linish (yadro)"
   },
   {
    "en": "steam",
    "uz": "bug‘"
   },
   {
    "en": "turbine",
    "uz": "turbina"
   },
   {
    "en": "crucially",
    "uz": "eng muhimi"
   },
   {
    "en": "life cycle",
    "uz": "hayotiy sikl"
   },
   {
    "en": "reactor",
    "uz": "reaktor"
   },
   {
    "en": "flawed",
    "uz": "nuqsonli"
   },
   {
    "en": "operator",
    "uz": "operator"
   },
   {
    "en": "radiation",
    "uz": "radiatsiya"
   },
   {
    "en": "evacuation",
    "uz": "evakuatsiya"
   },
   {
    "en": "earthquake",
    "uz": "zilzila"
   },
   {
    "en": "tsunami",
    "uz": "tsunami"
   },
   {
    "en": "meltdown",
    "uz": "(reaktor) erib ketishi"
   },
   {
    "en": "premature",
    "uz": "bevaqt"
   },
   {
    "en": "spent nuclear fuel",
    "uz": "ishlatilgan yadro yoqilg‘isi"
   },
   {
    "en": "radioactive",
    "uz": "radioaktiv"
   },
   {
    "en": "seal",
    "uz": "muhrlamoq, germetik yopmoq"
   },
   {
    "en": "geological",
    "uz": "geologik"
   },
   {
    "en": "repository",
    "uz": "ombor, saqlash joyi"
   },
   {
    "en": "canister",
    "uz": "konteyner, idish"
   },
   {
    "en": "host",
    "uz": "joylashtirmoq, mezbonlik qilmoq"
   },
   {
    "en": "renewables",
    "uz": "qayta tiklanuvchi energiya manbalari"
   },
   {
    "en": "phase out",
    "uz": "bosqichma-bosqich to‘xtatmoq"
   },
   {
    "en": "modular",
    "uz": "modulli"
   },
   {
    "en": "diversify",
    "uz": "diversifikatsiya qilmoq"
   },
   {
    "en": "scenario",
    "uz": "ssenariy"
   },
   {
    "en": "trade-off",
    "uz": "murosa, kelishuv"
   }
  ],
  "marks": [
   {
    "f": "spent nuclear fuel",
    "uz": "ishlatilgan yadro yoqilg‘isi",
    "en": "spent nuclear fuel"
   },
   {
    "f": "fossil fuels",
    "uz": "qazilma yoqilg‘ilar",
    "en": "fossil fuels"
   },
   {
    "f": "radioactive",
    "uz": "radioaktiv",
    "en": "radioactive"
   },
   {
    "f": "low-carbon",
    "uz": "kam uglerodli",
    "en": "low-carbon"
   },
   {
    "f": "dependence",
    "uz": "qaramlik",
    "en": "dependence"
   },
   {
    "f": "life cycle",
    "uz": "hayotiy sikl",
    "en": "life cycle"
   },
   {
    "f": "evacuation",
    "uz": "evakuatsiya",
    "en": "evacuation"
   },
   {
    "f": "earthquake",
    "uz": "zilzila",
    "en": "earthquake"
   },
   {
    "f": "geological",
    "uz": "geologik",
    "en": "geological"
   },
   {
    "f": "repository",
    "uz": "ombor, saqlash joyi",
    "en": "repository"
   },
   {
    "f": "renewables",
    "uz": "qayta tiklanuvchi energiya manbalari",
    "en": "renewables"
   },
   {
    "f": "trade-offs",
    "uz": "murosa, kelishuv",
    "en": "trade-off"
   },
   {
    "f": "hazardous",
    "uz": "xavfli",
    "en": "hazardous"
   },
   {
    "f": "intensity",
    "uz": "shiddat",
    "en": "intensity"
   },
   {
    "f": "crucially",
    "uz": "eng muhimi",
    "en": "crucially"
   },
   {
    "f": "radiation",
    "uz": "radiatsiya",
    "en": "radiation"
   },
   {
    "f": "meltdowns",
    "uz": "(reaktor) erib ketishi",
    "en": "meltdown"
   },
   {
    "f": "premature",
    "uz": "bevaqt",
    "en": "premature"
   },
   {
    "f": "canisters",
    "uz": "konteyner, idish",
    "en": "canister"
   },
   {
    "f": "phase out",
    "uz": "bosqichma-bosqich to‘xtatmoq",
    "en": "phase out"
   },
   {
    "f": "diversify",
    "uz": "diversifikatsiya qilmoq",
    "en": "diversify"
   },
   {
    "f": "scenarios",
    "uz": "ssenariy",
    "en": "scenario"
   },
   {
    "f": "urgently",
    "uz": "shoshilinch ravishda",
    "en": "urgently"
   },
   {
    "f": "turbines",
    "uz": "turbina",
    "en": "turbine"
   },
   {
    "f": "reactors",
    "uz": "reaktor",
    "en": "reactor"
   },
   {
    "f": "operator",
    "uz": "operator",
    "en": "operator"
   },
   {
    "f": "uranium",
    "uz": "uran",
    "en": "uranium"
   },
   {
    "f": "fission",
    "uz": "bo‘linish (yadro)",
    "en": "fission"
   },
   {
    "f": "reactor",
    "uz": "reaktor",
    "en": "reactor"
   },
   {
    "f": "tsunami",
    "uz": "tsunami",
    "en": "tsunami"
   },
   {
    "f": "modular",
    "uz": "modulli",
    "en": "modular"
   },
   {
    "f": "flawed",
    "uz": "nuqsonli",
    "en": "flawed"
   },
   {
    "f": "sealed",
    "uz": "muhrlamoq, germetik yopmoq",
    "en": "seal"
   },
   {
    "f": "atoms",
    "uz": "atom",
    "en": "atom"
   },
   {
    "f": "steam",
    "uz": "bug‘",
    "en": "steam"
   },
   {
    "f": "host",
    "uz": "joylashtirmoq, mezbonlik qilmoq",
    "en": "host"
   }
  ],
  "ideas": [
   {
    "label": "For",
    "text": "low-carbon (comparable to wind), continuous power; France's low-carbon system; among the safest sources per unit of electricity."
   },
   {
    "label": "Against",
    "text": "Chernobyl (1986) and Fukushima (2011) fears, long-lived waste (Finland's Onkalo), high costs and delays, cheaper renewables."
   },
   {
    "label": "Choices",
    "text": "Germany closed its last reactors (April 2023); France, UK, China, India build; small modular reactors; Uzbekistan's first plant plans."
   },
   {
    "label": "Conclusion",
    "text": "each country needs its own low-carbon mix; every option has trade-offs."
   }
  ],
  "gloss": {
   "few": "oz",
   "energy": "energiya",
   "sources": "manba",
   "divide": "bo‘lmoq",
   "opinion": "fikr",
   "as": "…dek; sifatida",
   "sharply": "keskin ravishda",
   "nuclear": "yadroviy",
   "power": "kuch, hokimiyat",
   "to": "…ga",
   "its": "uning",
   "supporters": "tarafdor",
   "it": "u (narsa)",
   "is": "bo‘lmoq (…dir)",
   "a": "bitta, bir (artikl)",
   "reliable": "ishonchli",
   "source": "manba",
   "of": "…ning",
   "large": "katta",
   "amounts": "miqdor",
   "low": "past",
   "carbon": "uglerod",
   "electricity": "elektr energiyasi",
   "that": "u; bu; …ki",
   "the": "(aniq artikl)",
   "world": "dunyo",
   "urgently": "shoshilinch ravishda",
   "needs": "kerak bo‘lmoq",
   "tackle": "hal qilmoq (muammoni); kurashmoq",
   "climate": "iqlim",
   "change": "o‘zgarmoq; o‘zgarish",
   "critics": "tanqidchi",
   "dangerous": "xavfli",
   "expensive": "qimmat",
   "and": "va",
   "leaves": "qoldiradi; barglar",
   "behind": "orqasida",
   "waste": "isrof qilmoq / chiqindi",
   "will": "…adi (kelasi zamon)",
   "remain": "qolmoq",
   "hazardous": "xavfli",
   "for": "uchun",
   "thousands": "ming",
   "years": "yil",
   "countries": "mamlakat",
   "try": "harakat qilmoq",
   "reduce": "kamaytirmoq",
   "their": "ularning",
   "dependence": "qaramlik",
   "on": "…da, ustida",
   "fossil": "fosil; qazilma qoldiq",
   "fuels": "yoqilg‘i",
   "debate": "bahs, munozara",
   "has": "ega bo‘lmoq",
   "returned": "qaytmoq",
   "with": "bilan",
   "new": "yangi",
   "intensity": "shiddat",
   "stations": "stantsiya",
   "generate": "hosil qilmoq",
   "by": "tomonidan; yonida",
   "splitting": "bo‘lish, parchalash",
   "atoms": "atom",
   "uranium": "uran",
   "in": "…da, ichida",
   "process": "jarayon",
   "called": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "fission": "bo‘linish (yadro)",
   "which": "qaysi",
   "releases": "ozod qilmoq; chiqarmoq",
   "heat": "issiqlik; isitmoq",
   "used": "ishlatmoq",
   "produce": "ishlab chiqarmoq",
   "steam": "bug‘",
   "drive": "(mashina) haydamoq",
   "turbines": "turbina",
   "crucially": "eng muhimi",
   "this": "bu",
   "does": "qilmoq",
   "not": "emas",
   "burn": "yoqmoq; kuymoq",
   "fuel": "yoqilg‘i",
   "produces": "ishlab chiqarmoq",
   "almost": "deyarli",
   "no": "yo‘q; hech",
   "dioxide": "dioksid",
   "over": "ustida; …dan ortiq",
   "entire": "butun",
   "life": "hayot",
   "cycle": "velosiped haydamoq",
   "including": "o‘z ichiga olmoq",
   "mining": "kon qazish",
   "construction": "qurilish",
   "plants": "o‘simlik; ekmoq",
   "have": "ega bo‘lmoq",
   "emissions": "chiqindi gaz, emissiya",
   "comparable": "o‘xshash, qiyoslasa bo‘ladigan",
   "wind": "shamol",
   "lower": "pasaytirmoq; pastki",
   "than": "…dan (ko‘ra)",
   "solar": "quyoshga oid",
   "unlike": "...dan farqli o‘laroq",
   "can": "…a olmoq",
   "continuously": "uzluksiz",
   "regardless": "qat’i nazar",
   "weather": "ob-havo",
   "or": "yoki",
   "time": "vaqt; marta",
   "day": "kun",
   "france": "Fransiya",
   "built": "qurdi",
   "fleet": "flot; park",
   "reactors": "reaktor",
   "after": "keyin",
   "oil": "neft; yog‘",
   "crisis": "inqiroz",
   "s": "(1990s — 1990-yillar)",
   "generates": "hosil qilmoq",
   "majority": "ko‘pchilik",
   "from": "…dan",
   "one": "bir",
   "lowest": "past",
   "systems": "tizim",
   "among": "orasida",
   "economies": "iqtisodiyot",
   "safety": "xavfsizlik",
   "issue": "masala; muammo",
   "most": "eng ko‘p; ko‘pchilik",
   "shapes": "shakl",
   "public": "jamoatchilik; ommaviy",
   "disaster": "falokat",
   "at": "…da",
   "chernobyl": "Chernobil",
   "soviet": "sovet",
   "ukraine": "Ukraina",
   "caused": "sabab bo‘lmoq / sabab",
   "flawed": "nuqsonli",
   "reactor": "reaktor",
   "design": "loyihalashtirmoq / dizayn",
   "serious": "jiddiy",
   "operator": "operator",
   "errors": "xato",
   "during": "davomida",
   "test": "test, sinov",
   "released": "ozod qilmoq; chiqarmoq",
   "radiation": "radiatsiya",
   "across": "bo‘ylab",
   "europe": "Yevropa",
   "forced": "majburlamoq",
   "permanent": "doimiy",
   "evacuation": "evakuatsiya",
   "wide": "engli; keng",
   "area": "hudud, mintaqa",
   "huge": "ulkan",
   "earthquake": "zilzila",
   "tsunami": "tsunami",
   "japan": "Yaponiya",
   "disabled": "nogiron",
   "cooling": "salqin",
   "fukushima": "Fukusima",
   "daiichi": "Daiichi (stansiya nomi)",
   "plant": "o‘simlik; ekmoq",
   "leading": "olib kelmoq (lead to — …ga olib kelmoq)",
   "meltdowns": "(reaktor) erib ketishi",
   "three": "uch",
   "more": "ko‘proq",
   "hundred": "yuz",
   "thousand": "ming",
   "people": "odamlar",
   "these": "bular",
   "events": "voqea; tadbir",
   "left": "qoldirdi; chap",
   "deep": "chuqur",
   "fears": "qo‘rquv; qo‘rqmoq",
   "yet": "hali; ammo",
   "when": "qachon; …ganda",
   "deaths": "o‘lim",
   "per": "har bir; ...ga",
   "unit": "birlik",
   "are": "bo‘lmoq (…dir)",
   "calculated": "hisoblamoq",
   "accidents": "tasodifiy hodisa, avariya",
   "effects": "ta’sir, natija",
   "air": "havo",
   "pollution": "ifloslanish",
   "safest": "xavfsiz",
   "far": "uzoq",
   "safer": "xavfsiz",
   "coal": "ko‘mir",
   "gas": "gaz",
   "whose": "kimning",
   "causes": "sabab bo‘lmoq / sabab",
   "millions": "million",
   "premature": "bevaqt",
   "every": "har bir",
   "year": "yil",
   "remains": "qolmoq",
   "difficult": "qiyin",
   "problem": "muammo",
   "spent": "sarfladi",
   "highly": "baland",
   "radioactive": "radioaktiv",
   "must": "…ishi shart",
   "be": "bo‘lmoq (…dir)",
   "isolated": "ajratilgan, yakkalangan",
   "many": "ko‘p",
   "currently": "hozirda",
   "stored": "do‘kon; saqlamoq",
   "pools": "hovuzlar",
   "sealed": "muhrlamoq, germetik yopmoq",
   "steel": "po‘lat",
   "concrete": "beton; aniq",
   "containers": "konteynerlar",
   "finland": "Finlandiya",
   "building": "bino",
   "world's": "dunyo",
   "first": "birinchi; avval",
   "geological": "geologik",
   "repository": "ombor, saqlash joyi",
   "onkalo": "Onkalo (ombor nomi)",
   "where": "qayerda",
   "copper": "mis",
   "canisters": "konteyner, idish",
   "hundreds": "yuz",
   "metres": "metr",
   "underground": "yer osti",
   "stable": "barqaror",
   "rock": "qoya; tosh",
   "volume": "hajm",
   "relatively": "nisbatan",
   "small": "kichik",
   "but": "lekin",
   "finding": "aniqlangan natija",
   "communities": "jamoa, hamjamiyat",
   "willing": "tayyor, xohishli",
   "host": "joylashtirmoq, mezbonlik qilmoq",
   "such": "shunday",
   "sites": "o‘tirmoq",
   "politically": "siyosiy jihatdan",
   "challenging": "qiyin",
   "cost": "turmoq (narxda) / narx",
   "perhaps": "ehtimol",
   "strongest": "kuchli",
   "arguments": "bahs, tortishuv",
   "against": "qarshi",
   "several": "bir nechta",
   "recent": "yaqindagi",
   "projects": "loyiha",
   "united": "birlashgan",
   "states": "shtat; davlat",
   "been": "bo‘lgan",
   "completed": "tugatmoq, yakunlamoq",
   "late": "kech",
   "billions": "milliard",
   "dollars": "dollar",
   "budget": "byudjet, sarf-xarajat",
   "meanwhile": "shu orada",
   "costs": "turmoq (narxda) / narx",
   "fallen": "tushgan, pasaygan",
   "dramatically": "keskin ravishda",
   "making": "qilmoq, yasamoq",
   "them": "ularni",
   "cheapest": "arzon",
   "parts": "qism",
   "argue": "bahslashmoq",
   "money": "pul",
   "would": "…ardi",
   "faster": "tez",
   "if": "agar",
   "invested": "sarmoya kiritmoq",
   "renewables": "qayta tiklanuvchi energiya manbalari",
   "storage": "saqlash",
   "efficiency": "samaradorlik",
   "reached": "yetib bormoq",
   "very": "juda",
   "different": "turli; farqli",
   "conclusions": "xulosa",
   "germany": "Germaniya",
   "decided": "qaror qilmoq",
   "phase": "bosqich, faza",
   "out": "tashqariga",
   "closed": "yopmoq",
   "last": "oxirgi",
   "april": "aprel",
   "others": "boshqa",
   "kingdom": "qirollik",
   "china": "Xitoy",
   "india": "Hindiston",
   "plan": "rejalashtirmoq",
   "build": "qurmoq",
   "growing": "o‘smoq",
   "number": "raqam; son",
   "interested": "qiziqtirmoq / qiziqish",
   "modular": "modulli",
   "smaller": "kichik",
   "factory": "zavod, fabrika",
   "designs": "loyihalashtirmoq / dizayn",
   "hope": "umid qilmoq",
   "cheaper": "arzon",
   "construct": "qurmoq; tuzmoq",
   "though": "garchi; bo‘lsa-da",
   "uzbekistan": "O‘zbekiston",
   "depends": "bog‘liq bo‘lmoq",
   "heavily": "og‘ir",
   "natural": "tabiiy",
   "signed": "belgi; ishora",
   "agreements": "kelishuv",
   "part": "qism",
   "plans": "rejalashtirmoq",
   "diversify": "diversifikatsiya qilmoq",
   "supply": "ta’minlamoq / ta’minot",
   "question": "savol",
   "may": "…ishi mumkin",
   "whether": "...mi yoki yo‘qmi",
   "renewable": "qayta tiklanuvchi",
   "better": "yaxshiroq",
   "what": "nima",
   "combination": "kombinatsiya",
   "each": "har bir",
   "country": "mamlakat",
   "given": "berilgan",
   "resources": "resurs; manba",
   "geography": "geografiya",
   "finances": "moliya",
   "scenarios": "ssenariy",
   "international": "xalqaro",
   "bodies": "tana",
   "include": "o‘z ichiga olmoq",
   "some": "ba’zi; biroz",
   "role": "rol; vazifa",
   "size": "o‘lcham",
   "varies": "farq qilmoq, o‘zgarmoq",
   "widely": "engli; keng",
   "clear": "aniq, tushunarli",
   "decision": "qaror",
   "involves": "o‘z ichiga olmoq, jalb qilmoq",
   "trade": "savdo qilmoq",
   "offs": "(o‘chiq)",
   "option": "variant; tanlov",
   "entirely": "butun",
   "free": "bepul; bo‘sh",
   "risks": "xavf ostiga qo‘ymoq / xavf, tavakkal"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Nuclear power stations produce electricity by splitting atoms of uranium.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Nuclear plants have higher life-cycle emissions than coal.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "The Fukushima disaster was caused by an earthquake and tsunami.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Germany closed its last three reactors in April 2023.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Onkalo will be completed in 2030.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "Why are cost and time strong arguments against new nuclear plants?",
    "options": [
     "Uranium is very expensive.",
     "Recent projects were years late and billions over budget, while renewables became cheaper.",
     "Workers refuse to build them."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What are small modular reactors?",
    "options": [
     "old reactors that have been repaired",
     "smaller, factory-built designs that supporters hope will be cheaper and faster",
     "reactors that use wind"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Nuclear fission releases heat used to produce ___ .",
    "answer": "steam"
   },
   {
    "type": "gap",
    "q": "Spent fuel in Finland will be sealed in copper ___ .",
    "answer": "canisters"
   },
   {
    "type": "gap",
    "q": "The decision involves difficult ___ .",
    "answer": "trade-offs"
   }
  ],
  "length": 641
 },
 {
  "n": 22,
  "week": 8,
  "topic": "Technology",
  "title": "The right to repair",
  "gapWords": 3,
  "text": [
   "When a washing machine breaks down, a smartphone screen cracks or a laptop battery stops holding its charge, many people face a frustrating choice: pay a high price for an official repair, or throw the device away and buy a new one. Increasingly, the second option wins. Electronic waste has become one of the fastest-growing waste streams in the world: according to the United Nations, more than sixty million tonnes were generated in 2022, and less than a quarter was documented as properly collected and recycled. In response, a movement known as \"right to repair\" has gained momentum, arguing that consumers and independent repairers should be able to fix the products they own.",
   "Why have many products become so difficult to repair? Critics point to several practices by manufacturers. Some devices are glued together or use special screws that require unusual tools. Spare parts and repair manuals may be unavailable or extremely expensive. In some cases, software prevents replacement parts from working unless they are installed by an authorised technician, a practice known as \"parts pairing\". Farmers in the United States became some of the most active campaigners after discovering that they could not repair their own tractors without access to software controlled by the manufacturer. Critics also accuse some companies of \"planned obsolescence\": designing products to wear out or become outdated quickly so that customers buy replacements.",
   "Manufacturers have defended their approach. They argue that restricting repairs protects consumers' safety — for example, poorly replaced lithium batteries can catch fire — as well as data security and intellectual property. They also say that compact, sealed designs allow devices to be thinner, lighter and more water-resistant, which consumers want. And they warn that badly performed independent repairs could damage their brand reputation.",
   "Nevertheless, the movement has achieved significant legal victories. France introduced a \"repairability index\" in 2021, requiring manufacturers of certain products, such as smartphones, laptops and washing machines, to display a score from one to ten indicating how easy they are to repair. The European Union has introduced rules requiring manufacturers to make spare parts available for many years for products such as washing machines, dishwashers and refrigerators, and in 2024 it adopted a directive on the right to repair, which obliges manufacturers to repair certain products at a reasonable price and prohibits practices that prevent independent repair. The EU also requires that many phones sold from 2027 have batteries that users can remove and replace. In the United States, several states, including New York, Minnesota and California, have passed laws requiring manufacturers to provide parts, tools and information to consumers and independent repair shops.",
   "Some companies have changed their policies in response, launching self-service repair programmes or designing more modular products. A few smaller manufacturers have built their entire brands around repairability, selling phones and laptops that can be opened with a simple screwdriver and upgraded part by part.",
   "The benefits of repair are not only environmental. Extending the life of products reduces the demand for raw materials, including minerals whose extraction can harm communities and ecosystems. Repair can save consumers money and supports local jobs in repair shops, which often provide employment to people with practical skills. In many countries, including Uzbekistan, small repair workshops for phones, televisions and household appliances have long been a familiar part of every neighbourhood, keeping devices working far beyond the time when people in richer countries might have replaced them.",
   "The right to repair movement raises a broader question about ownership in the digital age. When we buy a product whose software, parts and repair are controlled by the manufacturer, do we really own it? Supporters believe that the answer should be yes — and that a more sustainable economy will depend on products that are built to last and designed to be fixed."
  ],
  "words": [
   {
    "en": "right to repair",
    "uz": "ta’mirlash huquqi"
   },
   {
    "en": "crack",
    "uz": "yorilmoq"
   },
   {
    "en": "frustrating",
    "uz": "asabni buzadigan"
   },
   {
    "en": "electronic waste",
    "uz": "elektron chiqindi"
   },
   {
    "en": "waste stream",
    "uz": "chiqindi oqimi"
   },
   {
    "en": "documented",
    "uz": "qayd etilgan"
   },
   {
    "en": "momentum",
    "uz": "tezlik, kuch (harakatning)"
   },
   {
    "en": "repairer",
    "uz": "ta’mirlovchi usta"
   },
   {
    "en": "glue",
    "uz": "yelimlamoq"
   },
   {
    "en": "screw",
    "uz": "vint"
   },
   {
    "en": "spare parts",
    "uz": "ehtiyot qismlar"
   },
   {
    "en": "manual",
    "uz": "qo‘llanma"
   },
   {
    "en": "authorised",
    "uz": "vakolatli"
   },
   {
    "en": "technician",
    "uz": "texnik usta"
   },
   {
    "en": "parts pairing",
    "uz": "qismlarni bog‘lash (dasturiy)"
   },
   {
    "en": "campaigner",
    "uz": "kampaniya tashkilotchisi"
   },
   {
    "en": "tractor",
    "uz": "traktor"
   },
   {
    "en": "planned obsolescence",
    "uz": "rejalashtirilgan eskirish"
   },
   {
    "en": "wear out",
    "uz": "eskirmoq, yeyilmoq"
   },
   {
    "en": "outdated",
    "uz": "eskirgan"
   },
   {
    "en": "intellectual property",
    "uz": "intellektual mulk"
   },
   {
    "en": "compact",
    "uz": "ixcham"
   },
   {
    "en": "water-resistant",
    "uz": "suv o‘tkazmaydigan"
   },
   {
    "en": "repairability",
    "uz": "ta’mirlanuvchanlik"
   },
   {
    "en": "dishwasher",
    "uz": "idish yuvish mashinasi"
   },
   {
    "en": "refrigerator",
    "uz": "muzlatkich"
   },
   {
    "en": "oblige",
    "uz": "majbur qilmoq"
   },
   {
    "en": "self-service",
    "uz": "o‘z-o‘ziga xizmat"
   },
   {
    "en": "screwdriver",
    "uz": "otvertka"
   },
   {
    "en": "upgrade",
    "uz": "yangilamoq, yaxshilamoq"
   },
   {
    "en": "extraction",
    "uz": "qazib olish"
   },
   {
    "en": "household appliance",
    "uz": "maishiy texnika"
   },
   {
    "en": "ownership",
    "uz": "egalik"
   },
   {
    "en": "built to last",
    "uz": "uzoq xizmat qilishga mo‘ljallangan"
   }
  ],
  "marks": [
   {
    "f": "intellectual property",
    "uz": "intellektual mulk",
    "en": "intellectual property"
   },
   {
    "f": "planned obsolescence",
    "uz": "rejalashtirilgan eskirish",
    "en": "planned obsolescence"
   },
   {
    "f": "household appliances",
    "uz": "maishiy texnika",
    "en": "household appliance"
   },
   {
    "f": "electronic waste",
    "uz": "elektron chiqindi",
    "en": "electronic waste"
   },
   {
    "f": "right to repair",
    "uz": "ta’mirlash huquqi",
    "en": "right to repair"
   },
   {
    "f": "water-resistant",
    "uz": "suv o‘tkazmaydigan",
    "en": "water-resistant"
   },
   {
    "f": "waste streams",
    "uz": "chiqindi oqimi",
    "en": "waste stream"
   },
   {
    "f": "parts pairing",
    "uz": "qismlarni bog‘lash (dasturiy)",
    "en": "parts pairing"
   },
   {
    "f": "repairability",
    "uz": "ta’mirlanuvchanlik",
    "en": "repairability"
   },
   {
    "f": "refrigerators",
    "uz": "muzlatkich",
    "en": "refrigerator"
   },
   {
    "f": "built to last",
    "uz": "uzoq xizmat qilishga mo‘ljallangan",
    "en": "built to last"
   },
   {
    "f": "self-service",
    "uz": "o‘z-o‘ziga xizmat",
    "en": "self-service"
   },
   {
    "f": "frustrating",
    "uz": "asabni buzadigan",
    "en": "frustrating"
   },
   {
    "f": "spare parts",
    "uz": "ehtiyot qismlar",
    "en": "spare parts"
   },
   {
    "f": "campaigners",
    "uz": "kampaniya tashkilotchisi",
    "en": "campaigner"
   },
   {
    "f": "dishwashers",
    "uz": "idish yuvish mashinasi",
    "en": "dishwasher"
   },
   {
    "f": "screwdriver",
    "uz": "otvertka",
    "en": "screwdriver"
   },
   {
    "f": "documented",
    "uz": "qayd etilgan",
    "en": "documented"
   },
   {
    "f": "authorised",
    "uz": "vakolatli",
    "en": "authorised"
   },
   {
    "f": "technician",
    "uz": "texnik usta",
    "en": "technician"
   },
   {
    "f": "extraction",
    "uz": "qazib olish",
    "en": "extraction"
   },
   {
    "f": "repairers",
    "uz": "ta’mirlovchi usta",
    "en": "repairer"
   },
   {
    "f": "ownership",
    "uz": "egalik",
    "en": "ownership"
   },
   {
    "f": "momentum",
    "uz": "tezlik, kuch (harakatning)",
    "en": "momentum"
   },
   {
    "f": "tractors",
    "uz": "traktor",
    "en": "tractor"
   },
   {
    "f": "wear out",
    "uz": "eskirmoq, yeyilmoq",
    "en": "wear out"
   },
   {
    "f": "outdated",
    "uz": "eskirgan",
    "en": "outdated"
   },
   {
    "f": "upgraded",
    "uz": "yangilamoq, yaxshilamoq",
    "en": "upgrade"
   },
   {
    "f": "manuals",
    "uz": "qo‘llanma",
    "en": "manual"
   },
   {
    "f": "compact",
    "uz": "ixcham",
    "en": "compact"
   },
   {
    "f": "obliges",
    "uz": "majbur qilmoq",
    "en": "oblige"
   },
   {
    "f": "cracks",
    "uz": "yorilmoq",
    "en": "crack"
   },
   {
    "f": "screws",
    "uz": "vint",
    "en": "screw"
   },
   {
    "f": "glued",
    "uz": "yelimlamoq",
    "en": "glue"
   }
  ],
  "ideas": [
   {
    "label": "Problem",
    "text": "over 60 million tonnes of e-waste (2022), under a quarter properly recycled; devices hard to repair."
   },
   {
    "label": "Practices",
    "text": "glue, special screws, no parts or manuals, parts pairing, planned obsolescence (US farmers and tractors)."
   },
   {
    "label": "Manufacturers' view",
    "text": "safety, data security, intellectual property, thin water-resistant designs."
   },
   {
    "label": "Laws and benefits",
    "text": "France's repairability index (2021), EU right to repair directive (2024), US state laws; less waste and mining, savings, local jobs — and real ownership."
   }
  ],
  "gloss": {
   "when": "qachon; …ganda",
   "a": "bitta, bir (artikl)",
   "washing": "yuvmoq",
   "machine": "mashina, qurilma",
   "breaks": "sinmoq; tanaffus",
   "down": "pastga",
   "smartphone": "smartfon",
   "screen": "ekran",
   "cracks": "yorilmoq",
   "or": "yoki",
   "laptop": "noutbuk",
   "battery": "batareya",
   "stops": "to‘xtatmoq; to‘xtamoq",
   "holding": "ushlab turmoq",
   "its": "uning",
   "charge": "ayblamoq",
   "many": "ko‘p",
   "people": "odamlar",
   "face": "yuz; duch kelmoq",
   "frustrating": "asabni buzadigan",
   "choice": "tanlov",
   "pay": "to‘lamoq",
   "high": "baland",
   "price": "narx",
   "for": "uchun",
   "an": "bitta, bir (artikl)",
   "official": "rasmiy",
   "repair": "ta’mirlamoq",
   "throw": "uloqtirmoq",
   "the": "(aniq artikl)",
   "device": "qurilma",
   "away": "uzoqqa",
   "and": "va",
   "buy": "sotib olmoq",
   "new": "yangi",
   "one": "bir",
   "increasingly": "tobora ko‘proq",
   "second": "ikkinchi; soniya",
   "option": "variant; tanlov",
   "wins": "g‘alaba qozonmoq",
   "electronic": "elektron",
   "waste": "isrof qilmoq / chiqindi",
   "has": "ega bo‘lmoq",
   "become": "bo‘lib qolmoq",
   "of": "…ning",
   "fastest": "tez",
   "growing": "o‘smoq",
   "streams": "oqim, soy",
   "in": "…da, ichida",
   "world": "dunyo",
   "according": "(according to — …ga ko‘ra)",
   "to": "…ga",
   "united": "birlashgan",
   "nations": "millat",
   "more": "ko‘proq",
   "than": "…dan (ko‘ra)",
   "sixty": "oltmish",
   "million": "million",
   "tonnes": "tonna",
   "were": "edi",
   "generated": "hosil qilmoq",
   "less": "kamroq",
   "quarter": "chorak",
   "was": "edi",
   "documented": "qayd etilgan",
   "as": "…dek; sifatida",
   "properly": "to‘g‘ri; munosib",
   "collected": "to‘plamoq",
   "recycled": "qayta ishlamoq",
   "response": "javob; munosabat",
   "movement": "harakat",
   "known": "ma’lum, taniqli",
   "right": "to‘g‘ri; o‘ng",
   "gained": "qo‘lga kiritmoq",
   "momentum": "tezlik, kuch (harakatning)",
   "arguing": "bahslashmoq",
   "that": "u; bu; …ki",
   "consumers": "iste’molchi",
   "independent": "mustaqil",
   "repairers": "ta’mirlovchi usta",
   "should": "…ishi kerak",
   "be": "bo‘lmoq (…dir)",
   "able": "qodir",
   "fix": "ta’mirlamoq",
   "products": "mahsulotlar",
   "they": "ular",
   "own": "o‘z",
   "why": "nega",
   "have": "ega bo‘lmoq",
   "so": "shuning uchun; shunday",
   "difficult": "qiyin",
   "critics": "tanqidchi",
   "point": "nuqta; point out — ta’kidlamoq",
   "several": "bir nechta",
   "practices": "amaliyot, mashq",
   "by": "tomonidan; yonida",
   "manufacturers": "ishlab chiqaruvchilar",
   "some": "ba’zi; biroz",
   "devices": "qurilma",
   "are": "bo‘lmoq (…dir)",
   "glued": "yelimlamoq",
   "together": "birga",
   "use": "ishlatmoq",
   "special": "maxsus",
   "screws": "vint",
   "require": "talab qilmoq, zarur bo‘lmoq",
   "unusual": "g‘ayrioddiy",
   "tools": "asbob",
   "spare": "zaxira, ortiqcha",
   "parts": "qism",
   "manuals": "qo‘llanma",
   "may": "…ishi mumkin",
   "unavailable": "mavjud emas",
   "extremely": "juda, haddan tashqari",
   "expensive": "qimmat",
   "cases": "holatlar",
   "software": "dasturiy ta’minot",
   "prevents": "oldini olmoq",
   "replacement": "almashtirish",
   "from": "…dan",
   "working": "ishlamoq; ish",
   "unless": "agar ... bo‘lmasa",
   "installed": "o‘rnatmoq",
   "authorised": "vakolatli",
   "technician": "texnik usta",
   "practice": "amaliyot, mashq",
   "pairing": "juftlash",
   "farmers": "dehqon",
   "states": "shtat; davlat",
   "became": "bo‘lib qoldi",
   "most": "eng ko‘p; ko‘pchilik",
   "active": "faol",
   "campaigners": "kampaniya tashkilotchisi",
   "after": "keyin",
   "discovering": "kashf qilmoq",
   "could": "…a olardi",
   "not": "emas",
   "their": "ularning",
   "tractors": "traktor",
   "without": "…siz",
   "access": "kirish imkoniyati",
   "controlled": "nazorat",
   "manufacturer": "ishlab chiqarmoq",
   "also": "ham, shuningdek",
   "accuse": "ayblamoq",
   "companies": "kompaniya",
   "planned": "rejalashtirmoq",
   "obsolescence": "eskirish",
   "designing": "loyihalashtirmoq / dizayn",
   "wear": "kiymoq",
   "out": "tashqariga",
   "outdated": "eskirgan",
   "quickly": "tez",
   "customers": "mijoz",
   "replacements": "almashtirish",
   "defended": "himoya qilmoq",
   "approach": "yaqinlashmoq",
   "argue": "bahslashmoq",
   "restricting": "cheklamoq",
   "repairs": "ta’mirlamoq",
   "protects": "himoya qilmoq",
   "safety": "xavfsizlik",
   "example": "misol",
   "poorly": "yomon",
   "replaced": "almashtirmoq",
   "lithium": "litiy",
   "batteries": "batareya",
   "can": "…a olmoq",
   "catch": "tutmoq, ushlamoq",
   "fire": "olov; yong‘in",
   "well": "yaxshi",
   "data": "ma’lumotlar",
   "security": "xavfsizlik",
   "intellectual": "intellektual",
   "property": "mulk, ko‘chmas mulk",
   "say": "aytmoq",
   "compact": "ixcham",
   "sealed": "germetik yopilgan",
   "designs": "loyihalashtirmoq / dizayn",
   "allow": "ruxsat bermoq",
   "thinner": "ingichkaroq",
   "lighter": "yorug‘; yengil",
   "water": "suv",
   "resistant": "chidamli",
   "which": "qaysi",
   "want": "xohlamoq",
   "warn": "ogohlantirmoq",
   "badly": "yomon tarzda",
   "performed": "ijro etmoq",
   "damage": "zarar",
   "brand": "brend, marka",
   "reputation": "obro‘, shuhrat",
   "nevertheless": "shunga qaramay",
   "achieved": "erishmoq, amalga oshirmoq",
   "significant": "muhim, sezilarli",
   "legal": "qonuniy",
   "victories": "g‘alabalar",
   "france": "Fransiya",
   "introduced": "tanishtirmoq",
   "repairability": "ta’mirlanuvchanlik",
   "index": "ko‘rsatkich; mundarija",
   "requiring": "talab qilmoq, zarur bo‘lmoq",
   "certain": "aniq, ishonchli",
   "such": "shunday",
   "smartphones": "smartfon",
   "laptops": "noutbuk",
   "machines": "mashina, qurilma",
   "display": "namoyish qilmoq; ko‘rgazma",
   "score": "ochko to‘plamoq / hisob, natija",
   "ten": "o‘n",
   "indicating": "ko‘rsatmoq",
   "how": "qanday; qancha",
   "easy": "oson",
   "european": "yevropa",
   "union": "kasaba uyushmasi",
   "rules": "qoida",
   "make": "qilmoq, yasamoq",
   "available": "mavjud; foydalanish mumkin",
   "years": "yil",
   "dishwashers": "idish yuvish mashinasi",
   "refrigerators": "muzlatkich",
   "it": "u (narsa)",
   "adopted": "asrab olmoq, qabul qilmoq",
   "directive": "direktiva",
   "on": "…da, ustida",
   "obliges": "majbur qilmoq",
   "at": "…da",
   "reasonable": "oqilona, mantiqli",
   "prohibits": "taqiqlamoq",
   "prevent": "oldini olmoq",
   "eu": "YeI (Yevropa Ittifoqi)",
   "requires": "talab qilmoq, zarur bo‘lmoq",
   "phones": "telefon",
   "sold": "sotildi",
   "users": "foydalanuvchi",
   "remove": "olib tashlamoq",
   "replace": "almashtirmoq",
   "including": "o‘z ichiga olmoq",
   "york": "(Nyu-)York",
   "minnesota": "Minnesota",
   "california": "Kaliforniya",
   "passed": "(imtihondan) o‘tmoq",
   "laws": "qonun",
   "provide": "ta’minlamoq; bermoq",
   "information": "ma’lumot",
   "shops": "do‘kon",
   "changed": "o‘zgarmoq; o‘zgarish",
   "policies": "siyosat; qoida",
   "launching": "ishga tushirmoq",
   "self": "o‘zi (self-service — o‘z-o‘ziga xizmat)",
   "service": "xizmat",
   "programmes": "dasturlamoq / dastur",
   "modular": "modulli",
   "few": "oz",
   "smaller": "kichik",
   "built": "qurdi",
   "entire": "butun",
   "brands": "brend, marka",
   "around": "atrofida",
   "selling": "sotish",
   "opened": "ochmoq; ochiq",
   "with": "bilan",
   "simple": "oddiy",
   "screwdriver": "otvertka",
   "upgraded": "yangilamoq, yaxshilamoq",
   "part": "qism",
   "benefits": "foyda ko‘rmoq / foyda",
   "only": "faqat",
   "environmental": "ekologik, atrof-muhit",
   "extending": "uzaytirmoq",
   "life": "hayot",
   "reduces": "kamaytirmoq",
   "demand": "talab qilmoq",
   "raw": "xom",
   "materials": "material, mato",
   "minerals": "mineral",
   "whose": "kimning",
   "extraction": "qazib olish",
   "harm": "zarar",
   "communities": "jamoa, hamjamiyat",
   "ecosystems": "ekotizim",
   "save": "tejamoq; qutqarmoq",
   "money": "pul",
   "supports": "qo‘llab- quvvatlamoq / qo‘llab-quvvatlash",
   "local": "mahalliy",
   "jobs": "ish",
   "often": "tez-tez",
   "employment": "ish, band bo‘lish",
   "practical": "amaliy, foydali",
   "skills": "mahorat, ko‘nikma",
   "countries": "mamlakat",
   "uzbekistan": "O‘zbekiston",
   "small": "kichik",
   "workshops": "ustaxona, amaliy mashg‘ulot",
   "televisions": "televizor",
   "household": "uy xo‘jaligi, bir uyda yashovchilar",
   "appliances": "jihoz",
   "long": "uzun; uzoq",
   "been": "bo‘lgan",
   "familiar": "tanish",
   "every": "har bir",
   "neighbourhood": "mahalla, atrof- hudud",
   "keeping": "saqlamoq",
   "far": "uzoq",
   "beyond": "narigi tomonida, ...dan tashqari",
   "time": "vaqt; marta",
   "richer": "boy",
   "might": "…ishi mumkin",
   "them": "ularni",
   "raises": "ko‘tarmoq, oshirmoq",
   "broader": "keng",
   "question": "savol",
   "about": "haqida; taxminan",
   "ownership": "egalik",
   "digital": "raqamli",
   "age": "yosh",
   "we": "biz",
   "product": "mahsulot",
   "do": "qilmoq",
   "really": "haqiqiy",
   "supporters": "tarafdor",
   "believe": "ishonmoq",
   "answer": "javob bermoq; javob",
   "yes": "ha",
   "sustainable": "barqaror, uzoq muddatli",
   "economy": "iqtisodiyot",
   "will": "…adi (kelasi zamon)",
   "depend": "bog‘liq bo‘lmoq",
   "last": "oxirgi",
   "designed": "loyihalashtirmoq / dizayn",
   "fixed": "ta’mirlamoq"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "More than sixty million tonnes of electronic waste were generated in 2022.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Most electronic waste is properly collected and recycled.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "France introduced a repairability index in 2021.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "The EU requires many phones sold from 2027 to have replaceable batteries.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Repair shops in Uzbekistan are cheaper than those in Europe.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "What is \"parts pairing\"?",
    "options": [
     "selling parts in pairs",
     "software preventing replacement parts from working unless installed by an authorised technician",
     "repairing two devices together"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why do manufacturers say they restrict repairs?",
    "options": [
     "to sell more screwdrivers",
     "to protect safety, data security and intellectual property",
     "because repair is illegal"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Designing products to wear out quickly is called planned ___ .",
    "answer": "obsolescence"
   },
   {
    "type": "gap",
    "q": "Some small manufacturers sell devices that can be opened with a simple ___ .",
    "answer": "screwdriver"
   },
   {
    "type": "gap",
    "q": "A sustainable economy depends on products that are built to ___ .",
    "answer": "last"
   }
  ],
  "length": 629
 },
 {
  "n": 23,
  "week": 8,
  "topic": "Work",
  "title": "Brain drain or brain gain?",
  "gapWords": 3,
  "text": [
   "Every year, millions of skilled people leave their home countries in search of better opportunities abroad: doctors and nurses moving to wealthier health systems, engineers and programmers attracted by higher salaries, researchers seeking better-equipped laboratories, and students who complete their studies overseas and never return. For the countries they leave, this movement is often described as a \"brain drain\" — a loss of talent, skills and investment in education.",
   "The concern is easy to understand. When a country trains a doctor, it invests years of public resources in that person's education. If the doctor then emigrates, the country loses not only the investment but also the services the doctor would have provided. The effects can be severe in small or low-income countries. In some African and Caribbean countries, a large proportion of doctors and nurses trained locally are working abroad, while their home health systems struggle with shortages. The World Health Organization has published a list of countries facing the most serious health workforce shortages and has called on richer countries to avoid actively recruiting health workers from them.",
   "Several forces drive skilled migration. Push factors include low salaries, poor working conditions, limited career prospects, political instability and corruption. Pull factors include higher pay, better equipment and research funding, opportunities for professional development, and a better quality of life for families. Many richer countries actively attract skilled migrants through special visas, partly because their own populations are ageing and they face labour shortages.",
   "Yet the picture is more complex than a simple story of loss. Economists increasingly speak of \"brain circulation\" and even \"brain gain\". First, migrants send money home. Remittances to low- and middle-income countries amount to hundreds of billions of dollars a year — more than foreign aid — and support families' spending on education, healthcare and small businesses. In Central Asia, remittances from workers abroad, many of them in Russia, have been a major source of income for households and a significant share of national income in Uzbekistan, Tajikistan and Kyrgyzstan.",
   "Second, the prospect of working abroad can encourage more people to invest in education at home. If only some of them eventually leave, the country may end up with more educated people than it would otherwise have had. Third, migrants who return — sometimes after years abroad — bring back knowledge, experience, savings and international contacts. Return migrants have played important roles in the growth of technology industries in countries such as India, China and Taiwan. Even those who stay abroad can contribute through diaspora networks, investing in businesses at home, sharing expertise and building trade links.",
   "Governments have tried various strategies to make the most of migration. Some offer incentives for professionals to return, such as research grants or tax benefits. Others build partnerships with countries that recruit their workers, for example by training extra nurses specifically so that some can work abroad while others stay. Uzbekistan's El-Yurt Umidi Foundation, established in 2018, funds talented young people to study at leading universities abroad and encourages them to bring their skills back home, and it also works to engage Uzbek professionals living abroad.",
   "Ultimately, many experts argue that the most effective way to reduce harmful brain drain is not to restrict people's freedom to move, which is both unfair and usually ineffective, but to address the reasons they leave: improving pay and working conditions, investing in universities and research, fighting corruption and creating an environment where talented people can build successful careers at home. When people choose to stay — or to return — because the opportunities at home are good, brain drain can turn into brain gain."
  ],
  "words": [
   {
    "en": "brain drain",
    "uz": "intellektual salohiyatning chetga ketishi"
   },
   {
    "en": "brain gain",
    "uz": "intellektual salohiyat orttirish"
   },
   {
    "en": "skilled",
    "uz": "malakali"
   },
   {
    "en": "overseas",
    "uz": "chet elda"
   },
   {
    "en": "emigrate",
    "uz": "boshqa mamlakatga ko‘chib ketmoq"
   },
   {
    "en": "Caribbean",
    "uz": "Karib (dengizi mamlakatlari)"
   },
   {
    "en": "push factor",
    "uz": "itaruvchi omil"
   },
   {
    "en": "pull factor",
    "uz": "tortuvchi omil"
   },
   {
    "en": "instability",
    "uz": "beqarorlik"
   },
   {
    "en": "visa",
    "uz": "viza"
   },
   {
    "en": "circulation",
    "uz": "aylanish"
   },
   {
    "en": "remittances",
    "uz": "pul o‘tkazmalari (muhojirlardan)"
   },
   {
    "en": "foreign aid",
    "uz": "xorijiy yordam"
   },
   {
    "en": "prospect",
    "uz": "istiqbol"
   },
   {
    "en": "diaspora",
    "uz": "diaspora"
   },
   {
    "en": "expertise",
    "uz": "mutaxassislik bilimi"
   },
   {
    "en": "partnership",
    "uz": "hamkorlik"
   },
   {
    "en": "foundation",
    "uz": "jamg‘arma"
   },
   {
    "en": "engage",
    "uz": "jalb qilmoq"
   },
   {
    "en": "ineffective",
    "uz": "samarasiz"
   }
  ],
  "marks": [
   {
    "f": "push factors",
    "uz": "itaruvchi omil",
    "en": "push factor"
   },
   {
    "f": "pull factors",
    "uz": "tortuvchi omil",
    "en": "pull factor"
   },
   {
    "f": "partnerships",
    "uz": "hamkorlik",
    "en": "partnership"
   },
   {
    "f": "brain drain",
    "uz": "intellektual salohiyatning chetga ketishi",
    "en": "brain drain"
   },
   {
    "f": "instability",
    "uz": "beqarorlik",
    "en": "instability"
   },
   {
    "f": "circulation",
    "uz": "aylanish",
    "en": "circulation"
   },
   {
    "f": "remittances",
    "uz": "pul o‘tkazmalari (muhojirlardan)",
    "en": "remittances"
   },
   {
    "f": "foreign aid",
    "uz": "xorijiy yordam",
    "en": "foreign aid"
   },
   {
    "f": "ineffective",
    "uz": "samarasiz",
    "en": "ineffective"
   },
   {
    "f": "brain gain",
    "uz": "intellektual salohiyat orttirish",
    "en": "brain gain"
   },
   {
    "f": "foundation",
    "uz": "jamg‘arma",
    "en": "foundation"
   },
   {
    "f": "emigrates",
    "uz": "boshqa mamlakatga ko‘chib ketmoq",
    "en": "emigrate"
   },
   {
    "f": "caribbean",
    "uz": "Karib (dengizi mamlakatlari)",
    "en": "Caribbean"
   },
   {
    "f": "prospects",
    "uz": "istiqbol",
    "en": "prospect"
   },
   {
    "f": "expertise",
    "uz": "mutaxassislik bilimi",
    "en": "expertise"
   },
   {
    "f": "overseas",
    "uz": "chet elda",
    "en": "overseas"
   },
   {
    "f": "prospect",
    "uz": "istiqbol",
    "en": "prospect"
   },
   {
    "f": "diaspora",
    "uz": "diaspora",
    "en": "diaspora"
   },
   {
    "f": "skilled",
    "uz": "malakali",
    "en": "skilled"
   },
   {
    "f": "engage",
    "uz": "jalb qilmoq",
    "en": "engage"
   },
   {
    "f": "visas",
    "uz": "viza",
    "en": "visa"
   }
  ],
  "ideas": [
   {
    "label": "Problem",
    "text": "skilled people leave; countries lose investment and services (doctors and nurses in Africa and the Caribbean; WHO list)."
   },
   {
    "label": "Drivers",
    "text": "push factors (low pay, corruption, instability) and pull factors (higher pay, research funding, ageing rich countries)."
   },
   {
    "label": "Gains",
    "text": "remittances larger than foreign aid (important in Central Asia), more education at home, returnees, diaspora networks."
   },
   {
    "label": "Policy",
    "text": "return incentives, partnerships, Uzbekistan's El-Yurt Umidi Foundation (2018); fix the reasons people leave instead of restricting movement."
   }
  ],
  "gloss": {
   "every": "har bir",
   "year": "yil",
   "millions": "million",
   "of": "…ning",
   "skilled": "malakali",
   "people": "odamlar",
   "leave": "qoldirmoq; ketmoq",
   "their": "ularning",
   "home": "uy",
   "countries": "mamlakat",
   "in": "…da, ichida",
   "search": "qidirmoq / qidiruv",
   "better": "yaxshiroq",
   "opportunities": "imkoniyat",
   "abroad": "chet elda / chet elga",
   "doctors": "shifokor",
   "and": "va",
   "nurses": "hamshira",
   "moving": "harakatlanmoq; ko‘chmoq",
   "to": "…ga",
   "wealthier": "badavlat, boy",
   "health": "sog‘liq",
   "systems": "tizim",
   "engineers": "muhandis",
   "programmers": "dasturchilar",
   "attracted": "jalb qilmoq",
   "by": "tomonidan; yonida",
   "higher": "baland",
   "salaries": "maosh",
   "researchers": "tadqiqotchi",
   "seeking": "izlamoq",
   "equipped": "jihozlamoq",
   "laboratories": "laboratoriya",
   "students": "o‘quvchi, talaba",
   "who": "kim",
   "complete": "tugatmoq, yakunlamoq",
   "studies": "o‘qimoq; tadqiqot",
   "overseas": "chet elda",
   "never": "hech qachon",
   "return": "qaytmoq",
   "for": "uchun",
   "the": "(aniq artikl)",
   "they": "ular",
   "this": "bu",
   "movement": "harakat",
   "is": "bo‘lmoq (…dir)",
   "often": "tez-tez",
   "described": "tasvirlamoq",
   "as": "…dek; sifatida",
   "a": "bitta, bir (artikl)",
   "brain": "miya",
   "drain": "suvini chiqarib yubormoq",
   "loss": "yo‘qotish",
   "talent": "iqtidor",
   "skills": "mahorat, ko‘nikma",
   "investment": "investitsiya, qo‘yilma",
   "education": "ta’lim",
   "concern": "tashvish; tashvishga solmoq",
   "easy": "oson",
   "understand": "tushunmoq",
   "when": "qachon; …ganda",
   "country": "mamlakat",
   "trains": "poyezd",
   "doctor": "shifokor",
   "it": "u (narsa)",
   "invests": "sarmoya kiritmoq",
   "years": "yil",
   "public": "jamoatchilik; ommaviy",
   "resources": "resurs; manba",
   "that": "u; bu; …ki",
   "person's": "odam, shaxs",
   "if": "agar",
   "then": "keyin; o‘shanda",
   "emigrates": "boshqa mamlakatga ko‘chib ketmoq",
   "loses": "yo‘qotmoq",
   "not": "emas",
   "only": "faqat",
   "but": "lekin",
   "also": "ham, shuningdek",
   "services": "xizmat",
   "would": "…ardi",
   "have": "ega bo‘lmoq",
   "provided": "taqdim etgan, bergan",
   "effects": "ta’sir, natija",
   "can": "…a olmoq",
   "be": "bo‘lmoq (…dir)",
   "severe": "og‘ir, jiddiy",
   "small": "kichik",
   "or": "yoki",
   "low": "past",
   "income": "daromad",
   "some": "ba’zi; biroz",
   "african": "Afrika (ga oid)",
   "caribbean": "Karib (dengizi mamlakatlari)",
   "large": "katta",
   "proportion": "nisbat, ulush",
   "trained": "poyezd",
   "locally": "mahalliy",
   "are": "bo‘lmoq (…dir)",
   "working": "ishlamoq; ish",
   "while": "…ayotganda",
   "struggle": "kurashmoq",
   "with": "bilan",
   "shortages": "tanqislik",
   "world": "dunyo",
   "organization": "tashkilot",
   "has": "ega bo‘lmoq",
   "published": "nashr etmoq",
   "list": "ro‘yxat",
   "facing": "yuz; duch kelmoq",
   "most": "eng ko‘p; ko‘pchilik",
   "serious": "jiddiy",
   "workforce": "ishchi kuchi",
   "called": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "on": "…da, ustida",
   "richer": "boy",
   "avoid": "qochmoq, oldini olmoq",
   "actively": "faol",
   "recruiting": "yollamoq",
   "workers": "ishchi",
   "from": "…dan",
   "them": "ularni",
   "several": "bir nechta",
   "forces": "majburlamoq",
   "drive": "(mashina) haydamoq",
   "migration": "migratsiya, ko‘chish",
   "push": "undamoq",
   "factors": "omil",
   "include": "o‘z ichiga olmoq",
   "poor": "kambag‘al",
   "conditions": "holat; shart",
   "limited": "cheklamoq / chegara",
   "career": "karyera, kasb",
   "prospects": "istiqbol",
   "political": "siyosiy",
   "instability": "beqarorlik",
   "corruption": "korruptsiya, poraxo‘rlik",
   "pull": "tortmoq",
   "pay": "to‘lamoq",
   "equipment": "jihoz, uskuna",
   "research": "tadqiqot",
   "funding": "moliyalashtirish",
   "professional": "professional, kasbiy",
   "development": "rivojlanish",
   "quality": "sifat",
   "life": "hayot",
   "families": "oila",
   "many": "ko‘p",
   "attract": "jalb qilmoq",
   "migrants": "migrantlar",
   "through": "orqali",
   "special": "maxsus",
   "visas": "viza",
   "partly": "qisman",
   "because": "chunki",
   "own": "o‘z",
   "populations": "aholi",
   "ageing": "qariyotgan",
   "face": "yuz; duch kelmoq",
   "labour": "mehnat, ishchilar",
   "yet": "hali; ammo",
   "picture": "rasm",
   "more": "ko‘proq",
   "complex": "murakkab",
   "than": "…dan (ko‘ra)",
   "simple": "oddiy",
   "story": "hikoya",
   "economists": "iqtisodchi",
   "increasingly": "tobora ko‘proq",
   "speak": "gapirmoq",
   "circulation": "aylanish",
   "even": "hatto",
   "gain": "qo‘lga kiritmoq",
   "first": "birinchi; avval",
   "send": "yubormoq",
   "money": "pul",
   "remittances": "pul o‘tkazmalari (muhojirlardan)",
   "middle": "o‘rta; markaz",
   "amount": "miqdor",
   "hundreds": "yuz",
   "billions": "milliard",
   "dollars": "dollar",
   "foreign": "chet elga oid",
   "aid": "yordam bermoq",
   "support": "qo‘llab- quvvatlamoq / qo‘llab-quvvatlash",
   "spending": "sarflamoq",
   "healthcare": "tibbiy yordam",
   "businesses": "biznes, tijorat",
   "central": "markaziy",
   "asia": "Osiyo",
   "russia": "Rossiya",
   "been": "bo‘lgan",
   "major": "asosiy; mutaxassislik",
   "source": "manba",
   "households": "uy xo‘jaligi, bir uyda yashovchilar",
   "significant": "muhim, sezilarli",
   "share": "bo‘lishmoq",
   "national": "milliy",
   "uzbekistan": "O‘zbekiston",
   "tajikistan": "Tojikiston",
   "kyrgyzstan": "Qirg‘iziston",
   "second": "ikkinchi; soniya",
   "prospect": "istiqbol",
   "encourage": "rag‘batlantirmoq",
   "invest": "sarmoya kiritmoq",
   "at": "…da",
   "eventually": "oxir-oqibat",
   "may": "…ishi mumkin",
   "end": "oxir",
   "up": "yuqoriga",
   "educated": "ma’lumotli",
   "otherwise": "aks holda",
   "had": "ega edi",
   "third": "uchinchi",
   "sometimes": "ba’zan",
   "after": "keyin",
   "bring": "olib kelmoq",
   "back": "orqaga; qaytib",
   "knowledge": "bilim",
   "experience": "boshdan kechirmoq / tajriba",
   "savings": "jamg‘arma",
   "international": "xalqaro",
   "contacts": "bog‘lanmoq / aloqa",
   "played": "o‘ynamoq",
   "important": "muhim",
   "roles": "rol; vazifa",
   "growth": "o‘sish",
   "technology": "texnologiya",
   "industries": "sanoat, soha",
   "such": "shunday",
   "india": "Hindiston",
   "china": "Xitoy",
   "taiwan": "Tayvan",
   "those": "ular, o‘shalar",
   "stay": "turmoq, qolmoq",
   "contribute": "hissa qo‘shmoq",
   "diaspora": "diaspora",
   "networks": "tarmoq, aloqalar tizimi",
   "investing": "sarmoya kiritmoq",
   "sharing": "bo‘lishmoq",
   "expertise": "mutaxassislik bilimi",
   "building": "bino",
   "trade": "savdo qilmoq",
   "links": "bog‘lamoq / havola",
   "governments": "hukumat",
   "tried": "harakat qilmoq",
   "various": "turli xil",
   "strategies": "strategiya",
   "make": "qilmoq, yasamoq",
   "offer": "taklif qilmoq",
   "incentives": "rag‘bat; undov",
   "professionals": "professional, kasbiy",
   "grants": "bermoq, grant",
   "tax": "soliq solmoq / soliq",
   "benefits": "foyda ko‘rmoq / foyda",
   "others": "boshqa",
   "build": "qurmoq",
   "partnerships": "hamkorlik",
   "recruit": "yollamoq",
   "example": "misol",
   "training": "poyezd",
   "extra": "qo‘shimcha",
   "specifically": "aniqrog‘i",
   "so": "shuning uchun; shunday",
   "work": "ishlamoq; ish",
   "uzbekistan's": "O‘zbekiston",
   "el": "El",
   "yurt": "Yurt",
   "umidi": "Umidi",
   "foundation": "jamg‘arma",
   "established": "tashkil qilmoq; o‘rnatmoq",
   "funds": "mablag‘ bilan ta’minlamoq",
   "talented": "iqtidorli, iste’dodli",
   "young": "yosh",
   "study": "o‘qimoq; tadqiqot",
   "leading": "olib kelmoq (lead to — …ga olib kelmoq)",
   "universities": "universitet",
   "encourages": "rag‘batlantirmoq",
   "works": "ishlamoq; ish",
   "engage": "jalb qilmoq",
   "uzbek": "o‘zbek",
   "living": "yashamoq",
   "ultimately": "oxir-oqibat",
   "experts": "mutaxassis",
   "argue": "bahslashmoq",
   "effective": "samarali",
   "way": "yo‘l; usul",
   "reduce": "kamaytirmoq",
   "harmful": "zararli",
   "restrict": "cheklamoq",
   "people's": "odamlar",
   "freedom": "erkinlik",
   "move": "harakatlanmoq; ko‘chmoq",
   "which": "qaysi",
   "both": "ikkalasi",
   "unfair": "adolatsiz",
   "usually": "odatda",
   "ineffective": "samarasiz",
   "address": "manzil",
   "reasons": "sabab",
   "improving": "yaxshilamoq",
   "fighting": "urishish, mushtlashish",
   "creating": "yaratmoq",
   "an": "bitta, bir (artikl)",
   "environment": "atrof-muhit",
   "where": "qayerda",
   "successful": "muvaffaqiyatli",
   "careers": "karyera, kasb",
   "choose": "tanlamoq",
   "good": "yaxshi",
   "turn": "burilmoq (turn off — o‘chirmoq)",
   "into": "ichiga"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "The WHO has called on richer countries to avoid actively recruiting health workers from countries with serious shortages.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Remittances to low- and middle-income countries are smaller than foreign aid.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Many richer countries attract skilled migrants partly because their populations are ageing.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Most Uzbek students who study abroad return home.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "The El-Yurt Umidi Foundation was established in 2018.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "How can the prospect of working abroad lead to \"brain gain\"?",
    "options": [
     "Migrants never return.",
     "It encourages more people to invest in education, and not all of them leave.",
     "It makes education free."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "According to many experts, what is the most effective way to reduce harmful brain drain?",
    "options": [
     "restricting people's freedom to move",
     "addressing the reasons people leave",
     "paying migrants to stay abroad"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Low salaries and corruption are examples of ___ factors.",
    "answer": "push"
   },
   {
    "type": "gap",
    "q": "Return migrants helped technology industries grow in India, China and ___ .",
    "answer": "Taiwan"
   },
   {
    "type": "gap",
    "q": "Migrants abroad can contribute through ___ networks.",
    "answer": "diaspora"
   }
  ],
  "length": 598
 },
 {
  "n": 24,
  "week": 8,
  "topic": "Crime",
  "title": "How young is too young to be a criminal?",
  "gapWords": 3,
  "text": [
   "In every legal system, there is an age below which a child cannot be prosecuted for a crime, no matter how serious. This is known as the minimum age of criminal responsibility. Below this age, children who break the law are dealt with through welfare, education or family support rather than criminal courts. But the age itself varies remarkably from country to country, and it is one of the most emotionally charged questions in criminal justice.",
   "In England and Wales, the age of criminal responsibility is ten — one of the lowest in Europe. In Scotland, it was raised from eight to twelve in 2019. In most European countries, it is fourteen or fifteen, and in some it is higher still. In the United States, it varies by state, and some states have no set minimum age at all. The United Nations Committee on the Rights of the Child has recommended that countries set the age at no lower than fourteen.",
   "The debate rests on a basic principle of criminal law: to be held responsible for a crime, a person must be capable of understanding that what they are doing is wrong and of controlling their behaviour. Supporters of a higher age argue that young children simply lack this capacity in a mature form. Research in neuroscience has added weight to their argument. The prefrontal cortex, the part of the brain associated with planning, impulse control and weighing consequences, continues to develop throughout adolescence and into the mid-twenties. Adolescents are also more sensitive to peer influence and to immediate rewards, which helps to explain why they take more risks, especially in groups.",
   "Supporters of a higher age also point to evidence about outcomes. Children who are drawn into the criminal justice system at a young age are more likely, not less, to commit further crimes, partly because of contact with older offenders, interrupted education and the stigma of a criminal record. Many children who offend have experienced abuse, neglect, poverty, learning difficulties or mental health problems. Responding to these underlying problems through specialist welfare services, they argue, is both more humane and more effective at preventing future crime.",
   "Opponents of raising the age raise different concerns. Some argue that even young children know that serious acts such as violence are wrong, and that a low age of responsibility allows the justice system to intervene early and hold young offenders accountable. They worry that, without criminal consequences, some children could be exploited by adult criminals who use them to carry drugs or commit crimes, knowing that they cannot be prosecuted. Victims and their families may also feel that justice has not been done when serious harm goes unpunished. Cases in which very young children have committed terrible crimes have strongly shaped public opinion in some countries.",
   "Many systems try to balance these views with special procedures for young people. Juvenile courts are usually less formal than adult courts, and their proceedings are often closed to the public to protect children's privacy. Sentences emphasise education and rehabilitation, and records may be removed after a period of time so that a mistake made in childhood does not ruin a person's adult life. Some countries also use family group conferences, which bring together the young offender, their family, victims and professionals to agree on a plan to repair the harm and prevent reoffending. New Zealand introduced this approach for young people in 1989, inspired partly by Māori traditions.",
   "In the end, the question of age reflects deeper beliefs about childhood, responsibility and the purpose of justice. Is a child who commits a crime primarily an offender to be punished, or a young person in difficulty who needs help? Most experts would say that the answer is often both — and that society's response should be designed with the child's future, as well as public safety, in mind."
  ],
  "words": [
   {
    "en": "prosecute",
    "uz": "jinoiy javobgarlikka tortmoq"
   },
   {
    "en": "criminal responsibility",
    "uz": "jinoiy javobgarlik"
   },
   {
    "en": "remarkably",
    "uz": "sezilarli darajada"
   },
   {
    "en": "emotionally charged",
    "uz": "hissiyotga boy"
   },
   {
    "en": "capacity",
    "uz": "qobiliyat"
   },
   {
    "en": "neuroscience",
    "uz": "neyrobiologiya"
   },
   {
    "en": "prefrontal cortex",
    "uz": "peshona oldi po‘stlog‘i (miya)"
   },
   {
    "en": "impulse control",
    "uz": "o‘zini tiyish"
   },
   {
    "en": "weigh",
    "uz": "o‘lchab ko‘rmoq"
   },
   {
    "en": "peer influence",
    "uz": "tengdoshlar ta’siri"
   },
   {
    "en": "interrupted",
    "uz": "to‘xtatilgan, uzilgan"
   },
   {
    "en": "underlying",
    "uz": "asosiy, yashirin (sabab)"
   },
   {
    "en": "specialist",
    "uz": "ixtisoslashgan"
   },
   {
    "en": "intervene",
    "uz": "aralashmoq"
   },
   {
    "en": "exploit",
    "uz": "foydalanmoq (yomon niyatda)"
   },
   {
    "en": "unpunished",
    "uz": "jazosiz"
   },
   {
    "en": "juvenile court",
    "uz": "voyaga yetmaganlar sudi"
   },
   {
    "en": "proceedings",
    "uz": "sud jarayoni"
   },
   {
    "en": "family group conference",
    "uz": "oila guruhi kengashi"
   },
   {
    "en": "Māori",
    "uz": "maori (xalqi)"
   }
  ],
  "marks": [
   {
    "f": "family group conferences",
    "uz": "oila guruhi kengashi",
    "en": "family group conference"
   },
   {
    "f": "criminal responsibility",
    "uz": "jinoiy javobgarlik",
    "en": "criminal responsibility"
   },
   {
    "f": "emotionally charged",
    "uz": "hissiyotga boy",
    "en": "emotionally charged"
   },
   {
    "f": "prefrontal cortex",
    "uz": "peshona oldi po‘stlog‘i (miya)",
    "en": "prefrontal cortex"
   },
   {
    "f": "impulse control",
    "uz": "o‘zini tiyish",
    "en": "impulse control"
   },
   {
    "f": "juvenile courts",
    "uz": "voyaga yetmaganlar sudi",
    "en": "juvenile court"
   },
   {
    "f": "peer influence",
    "uz": "tengdoshlar ta’siri",
    "en": "peer influence"
   },
   {
    "f": "neuroscience",
    "uz": "neyrobiologiya",
    "en": "neuroscience"
   },
   {
    "f": "interrupted",
    "uz": "to‘xtatilgan, uzilgan",
    "en": "interrupted"
   },
   {
    "f": "proceedings",
    "uz": "sud jarayoni",
    "en": "proceedings"
   },
   {
    "f": "prosecuted",
    "uz": "jinoiy javobgarlikka tortmoq",
    "en": "prosecute"
   },
   {
    "f": "remarkably",
    "uz": "sezilarli darajada",
    "en": "remarkably"
   },
   {
    "f": "underlying",
    "uz": "asosiy, yashirin (sabab)",
    "en": "underlying"
   },
   {
    "f": "specialist",
    "uz": "ixtisoslashgan",
    "en": "specialist"
   },
   {
    "f": "unpunished",
    "uz": "jazosiz",
    "en": "unpunished"
   },
   {
    "f": "intervene",
    "uz": "aralashmoq",
    "en": "intervene"
   },
   {
    "f": "exploited",
    "uz": "foydalanmoq (yomon niyatda)",
    "en": "exploit"
   },
   {
    "f": "capacity",
    "uz": "qobiliyat",
    "en": "capacity"
   },
   {
    "f": "weighing",
    "uz": "o‘lchab ko‘rmoq",
    "en": "weigh"
   },
   {
    "f": "māori",
    "uz": "maori (xalqi)",
    "en": "Māori"
   }
  ],
  "ideas": [
   {
    "label": "Facts",
    "text": "age of criminal responsibility — 10 in England and Wales, 12 in Scotland (since 2019), 14–15 in most of Europe; the UN recommends at least 14."
   },
   {
    "label": "For a higher age",
    "text": "brains still developing (prefrontal cortex), peer influence, early prosecution increases reoffending, underlying problems need welfare."
   },
   {
    "label": "For a lower age",
    "text": "children know violence is wrong, early accountability, exploitation by adult criminals, justice for victims."
   },
   {
    "label": "Balance",
    "text": "juvenile courts, privacy, removable records, family group conferences (New Zealand, 1989)."
   }
  ],
  "gloss": {
   "in": "…da, ichida",
   "every": "har bir",
   "legal": "qonuniy",
   "system": "tizim",
   "there": "u yerda; (there is/are) bor",
   "is": "bo‘lmoq (…dir)",
   "an": "bitta, bir (artikl)",
   "age": "yosh",
   "below": "ostida",
   "which": "qaysi",
   "a": "bitta, bir (artikl)",
   "child": "bola",
   "cannot": "…a olmaydi",
   "be": "bo‘lmoq (…dir)",
   "prosecuted": "jinoiy javobgarlikka tortmoq",
   "for": "uchun",
   "crime": "jinoyat",
   "no": "yo‘q; hech",
   "matter": "ahamiyatga ega bo‘lmoq",
   "how": "qanday; qancha",
   "serious": "jiddiy",
   "this": "bu",
   "known": "ma’lum, taniqli",
   "as": "…dek; sifatida",
   "the": "(aniq artikl)",
   "minimum": "minimal, eng kam",
   "of": "…ning",
   "criminal": "jinoyatchi / jinoiy",
   "responsibility": "mas’uliyat",
   "children": "bolalar",
   "who": "kim",
   "break": "sinmoq; tanaffus",
   "law": "qonun",
   "are": "bo‘lmoq (…dir)",
   "dealt": "ko‘rib chiqilgan",
   "with": "bilan",
   "through": "orqali",
   "welfare": "farovonlik, g‘amxo‘rlik",
   "education": "ta’lim",
   "or": "yoki",
   "family": "oila",
   "support": "qo‘llab- quvvatlamoq / qo‘llab-quvvatlash",
   "rather": "ancha; afzal ko‘rmoq",
   "than": "…dan (ko‘ra)",
   "courts": "sud",
   "but": "lekin",
   "itself": "o‘zini",
   "varies": "farq qilmoq, o‘zgarmoq",
   "remarkably": "sezilarli darajada",
   "from": "…dan",
   "country": "mamlakat",
   "to": "…ga",
   "and": "va",
   "it": "u (narsa)",
   "one": "bir",
   "most": "eng ko‘p; ko‘pchilik",
   "emotionally": "hissiy",
   "charged": "ayblamoq",
   "questions": "savol",
   "justice": "adolat",
   "england": "Angliya",
   "wales": "Uels",
   "ten": "o‘n",
   "lowest": "past",
   "europe": "Yevropa",
   "scotland": "Shotlandiya",
   "was": "edi",
   "raised": "ko‘tarmoq, oshirmoq",
   "eight": "sakkiz",
   "twelve": "o‘n ikki",
   "european": "yevropa",
   "countries": "mamlakat",
   "fourteen": "o‘n to‘rt",
   "fifteen": "o‘n besh",
   "some": "ba’zi; biroz",
   "higher": "baland",
   "still": "hali ham",
   "united": "birlashgan",
   "states": "shtat; davlat",
   "by": "tomonidan; yonida",
   "state": "shtat; davlat",
   "have": "ega bo‘lmoq",
   "set": "qo‘ymoq; to‘plam",
   "at": "…da",
   "all": "hamma, barcha",
   "nations": "millat",
   "committee": "qo‘mita",
   "on": "…da, ustida",
   "rights": "huquqlar",
   "has": "ega bo‘lmoq",
   "recommended": "tavsiya qilmoq",
   "that": "u; bu; …ki",
   "lower": "pasaytirmoq; pastki",
   "debate": "bahs, munozara",
   "rests": "asoslanadi",
   "basic": "asosiy",
   "principle": "tamoyil",
   "held": "ushlab turdi",
   "responsible": "mas’ul",
   "person": "odam, shaxs",
   "must": "…ishi shart",
   "capable": "qodir, qobiliyatli",
   "understanding": "tushunmoq",
   "what": "nima",
   "they": "ular",
   "doing": "qilayotgan",
   "wrong": "noto‘g‘ri",
   "controlling": "nazorat",
   "their": "ularning",
   "behaviour": "xulq-atvor",
   "supporters": "tarafdor",
   "argue": "bahslashmoq",
   "young": "yosh",
   "simply": "oddiygina",
   "lack": "yetishmaslik, kamlik",
   "capacity": "qobiliyat",
   "mature": "yetuk; pishmoq",
   "form": "shakl; tur",
   "research": "tadqiqot",
   "neuroscience": "neyrobiologiya",
   "added": "qo‘shmoq",
   "weight": "vazn",
   "argument": "bahs, tortishuv",
   "prefrontal": "peshona oldi",
   "cortex": "po‘stloq (miya)",
   "part": "qism",
   "brain": "miya",
   "associated": "bog‘lamoq",
   "planning": "rejalashtirmoq",
   "impulse": "turtki; ichki intilish",
   "control": "nazorat",
   "weighing": "o‘lchab ko‘rmoq",
   "consequences": "oqibat",
   "continues": "davom etmoq",
   "develop": "rivojlanmoq",
   "throughout": "davomida, butun mobaynida",
   "adolescence": "o‘smirlik davri",
   "into": "ichiga",
   "mid": "o‘rtasi (mid-twenties — yigirma besh yosh atrofi)",
   "twenties": "yigirma",
   "adolescents": "o‘smirlikdagi",
   "also": "ham, shuningdek",
   "more": "ko‘proq",
   "sensitive": "sezgir, ta’sirchan",
   "peer": "tengdosh",
   "influence": "ta’sir",
   "immediate": "darholgi",
   "rewards": "mukofot, taqdirlash",
   "helps": "yordam bermoq; yordam",
   "explain": "tushuntirmoq",
   "why": "nega",
   "take": "olmoq",
   "risks": "xavf ostiga qo‘ymoq / xavf, tavakkal",
   "especially": "ayniqsa",
   "groups": "guruh",
   "point": "nuqta; point out — ta’kidlamoq",
   "evidence": "dalil",
   "about": "haqida; taxminan",
   "outcomes": "natija",
   "drawn": "jalb qilingan",
   "likely": "ehtimol",
   "not": "emas",
   "less": "kamroq",
   "commit": "(jinoyat) sodir etmoq",
   "further": "yanada; uzoqroq",
   "crimes": "jinoyat",
   "partly": "qisman",
   "because": "chunki",
   "contact": "bog‘lanmoq / aloqa",
   "older": "eski; qari",
   "offenders": "huquqbuzar",
   "interrupted": "to‘xtatilgan, uzilgan",
   "stigma": "tamg‘a, kamsitish",
   "record": "yozuv, qayd",
   "many": "ko‘p",
   "offend": "ranjitmoq",
   "experienced": "tajribali",
   "abuse": "suiiste’mol qilmoq, zo‘ravonlik",
   "neglect": "e’tiborsiz qoldirmoq",
   "poverty": "qashshoqlik",
   "learning": "o‘rganmoq",
   "difficulties": "qiyinchiliklar",
   "mental": "aqliy, ruhiy",
   "health": "sog‘liq",
   "problems": "muammo",
   "responding": "javob bermoq; munosabat bildirmoq",
   "these": "bular",
   "underlying": "asosiy, yashirin (sabab)",
   "specialist": "ixtisoslashgan",
   "services": "xizmat",
   "both": "ikkalasi",
   "humane": "insonparvar; rahmdil",
   "effective": "samarali",
   "preventing": "oldini olmoq",
   "future": "kelajak",
   "opponents": "raqib",
   "raising": "ko‘tarmoq, oshirmoq",
   "raise": "ko‘tarmoq, oshirmoq",
   "different": "turli; farqli",
   "concerns": "tashvish; tashvishga solmoq",
   "even": "hatto",
   "know": "bilmoq",
   "acts": "harakat qilmoq",
   "such": "shunday",
   "violence": "zo‘ravonlik",
   "low": "past",
   "allows": "ruxsat bermoq",
   "intervene": "aralashmoq",
   "early": "erta",
   "hold": "ushlab turmoq",
   "accountable": "javobgar",
   "worry": "xavotirlanmoq",
   "without": "…siz",
   "could": "…a olardi",
   "exploited": "foydalanmoq (yomon niyatda)",
   "adult": "katta yoshli odam",
   "criminals": "jinoyatchi / jinoiy",
   "use": "ishlatmoq",
   "them": "ularni",
   "carry": "olib yurmoq, tashimoq",
   "drugs": "dori; giyohvand modda",
   "knowing": "bilmoq",
   "victims": "jabrlanganlar",
   "families": "oila",
   "may": "…ishi mumkin",
   "feel": "his qilmoq",
   "been": "bo‘lgan",
   "done": "qilingan",
   "when": "qachon; …ganda",
   "harm": "zarar",
   "goes": "bormoq",
   "unpunished": "jazosiz",
   "cases": "holatlar",
   "very": "juda",
   "committed": "sodiq, bag‘ishlangan",
   "terrible": "qo‘rqinchli; juda yomon",
   "strongly": "kuchli",
   "shaped": "shakl",
   "public": "jamoatchilik; ommaviy",
   "opinion": "fikr",
   "systems": "tizim",
   "try": "harakat qilmoq",
   "balance": "muvozanat saqlamoq / muvozanat",
   "views": "manzara",
   "special": "maxsus",
   "procedures": "tartib / protsedura",
   "people": "odamlar",
   "juvenile": "voyaga yetmagan",
   "usually": "odatda",
   "formal": "rasmiy",
   "proceedings": "sud jarayoni",
   "often": "tez-tez",
   "closed": "yopmoq",
   "protect": "himoya qilmoq",
   "children's": "bolalar",
   "privacy": "shaxsiy hayot",
   "sentences": "gap",
   "emphasise": "ta’kidlamoq",
   "rehabilitation": "qayta tarbiyalash; reabilitatsiya",
   "records": "yozuvlar, ma’lumotlar",
   "removed": "olib tashlamoq",
   "after": "keyin",
   "period": "davr, muddat",
   "time": "vaqt; marta",
   "so": "shuning uchun; shunday",
   "mistake": "xato",
   "made": "qildi, yasadi",
   "childhood": "bolalik",
   "does": "qilmoq",
   "ruin": "vayron qilmoq; xaroba",
   "person's": "odam, shaxs",
   "life": "hayot",
   "group": "guruh",
   "conferences": "kengashlar",
   "bring": "olib kelmoq",
   "together": "birga",
   "offender": "huquqbuzar",
   "professionals": "professional, kasbiy",
   "agree": "rozi bo‘lmoq",
   "plan": "rejalashtirmoq",
   "repair": "ta’mirlamoq",
   "prevent": "oldini olmoq",
   "reoffending": "qayta jinoyat qilmoq",
   "new": "yangi",
   "zealand": "Zelandiya",
   "introduced": "tanishtirmoq",
   "approach": "yaqinlashmoq",
   "inspired": "ilhomlangan",
   "māori": "maori (xalqi)",
   "traditions": "an’ana",
   "end": "oxir",
   "question": "savol",
   "reflects": "aks ettirmoq; o‘ylamoq",
   "deeper": "chuqur",
   "beliefs": "ishonch",
   "purpose": "maqsad",
   "commits": "(jinoyat) sodir etmoq",
   "primarily": "asosan",
   "punished": "jazolamoq",
   "difficulty": "qiyinchilik",
   "needs": "kerak bo‘lmoq",
   "help": "yordam bermoq; yordam",
   "experts": "mutaxassis",
   "would": "…ardi",
   "say": "aytmoq",
   "answer": "javob bermoq; javob",
   "society's": "jamiyat",
   "response": "javob; munosabat",
   "should": "…ishi kerak",
   "designed": "loyihalashtirmoq / dizayn",
   "child's": "bola",
   "well": "yaxshi",
   "safety": "xavfsizlik",
   "mind": "fikr, xotira"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "The age of criminal responsibility in England and Wales is ten.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Scotland raised its age of criminal responsibility from eight to twelve in 2019.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "The UN recommends an age of no lower than twelve.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "The prefrontal cortex is fully developed by the age of twelve.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Most crimes by children are committed in groups.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "Why might children drawn into the justice system early commit more crimes?",
    "options": [
     "They become more mature.",
     "Contact with older offenders, interrupted education and the stigma of a record.",
     "Courts are too friendly."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What is one concern of opponents of raising the age?",
    "options": [
     "Children will stop going to school.",
     "Adult criminals could use children to commit crimes.",
     "Courts will become too expensive."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "The part of the brain associated with impulse control is the prefrontal ___ .",
    "answer": "cortex"
   },
   {
    "type": "gap",
    "q": "Juvenile court proceedings are often closed to protect children's ___ .",
    "answer": "privacy"
   },
   {
    "type": "gap",
    "q": "New Zealand introduced family group ___ in 1989.",
    "answer": "conferences"
   }
  ],
  "length": 640
 },
 {
  "n": 25,
  "week": 9,
  "topic": "Health",
  "title": "The air we breathe",
  "gapWords": 3,
  "text": [
   "In December 1952, a thick, yellow-black fog settled over London for five days. Cold, still weather trapped smoke from millions of coal fires and factories close to the ground, and visibility fell so low that buses had to be guided by people walking in front with torches. At the time, the deaths of around four thousand people were linked to the smog; later estimates suggest the true figure may have been considerably higher. The disaster led to the Clean Air Act of 1956, one of the first modern laws to control air pollution, and it showed the world that the air we breathe can kill.",
   "Seventy years later, air pollution remains one of the greatest environmental threats to human health. According to the World Health Organization, almost the entire global population breathes air that exceeds its recommended limits for at least one major pollutant, and the combined effects of outdoor and household air pollution are associated with around seven million premature deaths every year — more than many well-known diseases.",
   "The most harmful pollutant is fine particulate matter, known as PM2.5: particles smaller than two and a half micrometres in diameter, roughly thirty times thinner than a human hair. These tiny particles come from vehicle exhausts, power stations, industry, the burning of wood, coal and waste, and natural sources such as desert dust. Because they are so small, they can travel deep into the lungs and even enter the bloodstream. Long-term exposure increases the risk of heart attacks, strokes, lung cancer, chronic respiratory diseases and asthma, and researchers are finding links with diabetes, low birth weight and dementia. Other important pollutants include nitrogen dioxide, produced mainly by road traffic, and ground-level ozone, which forms when pollutants react in sunlight.",
   "The burden is not shared equally. Most deaths occur in low- and middle-income countries, where cities are growing rapidly and regulation may be weak. Household air pollution is a particular problem: more than two billion people still cook using open fires or simple stoves burning wood, charcoal, crop waste or kerosene, filling their homes with smoke. Women and young children, who spend most time near the fire, are most exposed. Within cities, poorer neighbourhoods are often located closer to busy roads and industrial areas.",
   "Central Asian cities face their own challenges. In winter, when heating demand is high and cold, still air traps pollution near the ground, residents of cities such as Tashkent have experienced periods of poor air quality, and concerns about dust from construction sites, older vehicles and the drying Aral Sea have increased. Authorities have responded by expanding air quality monitoring, planting trees and introducing measures to control dust and emissions.",
   "The good news is that air pollution is a problem with known solutions, and history shows they work. Since the 1970s, laws in Europe and North America have greatly reduced emissions of many pollutants, even as economies grew. Many cities have introduced low-emission zones, where the most polluting vehicles must pay a charge or are banned; London's Ultra Low Emission Zone, introduced in 2019 and later expanded, was followed by significant falls in nitrogen dioxide levels in central areas. China's action plans since 2013, including closing coal plants near cities and replacing coal heating, led to large reductions in PM2.5 in many cities within a few years.",
   "Effective measures include cleaner public transport, safe routes for walking and cycling, stricter standards for vehicles and industry, a shift from coal to cleaner energy, and access to clean cooking fuels for households. Individuals can reduce their own exposure by checking air quality forecasts, avoiding exercise next to busy roads on polluted days and ventilating homes when cooking.",
   "Air pollution is often invisible, and its victims rarely appear in headlines, because its effects build up slowly over years. But the lesson of London's great smog still holds: clean air is not a luxury. It is a basic condition for a healthy life, and it can be achieved when societies decide it matters."
  ],
  "words": [
   {
    "en": "settle",
    "uz": "cho‘kmoq, o‘rnashmoq"
   },
   {
    "en": "visibility",
    "uz": "ko‘rinish masofasi"
   },
   {
    "en": "torch",
    "uz": "mash’al, fonar"
   },
   {
    "en": "smog",
    "uz": "smog (tutunli tuman)"
   },
   {
    "en": "considerably",
    "uz": "ancha"
   },
   {
    "en": "exceed",
    "uz": "oshib ketmoq"
   },
   {
    "en": "particulate matter",
    "uz": "mayda zarrachalar"
   },
   {
    "en": "micrometre",
    "uz": "mikrometr"
   },
   {
    "en": "diameter",
    "uz": "diametr"
   },
   {
    "en": "bloodstream",
    "uz": "qon oqimi"
   },
   {
    "en": "respiratory",
    "uz": "nafas olish (ga oid)"
   },
   {
    "en": "asthma",
    "uz": "astma"
   },
   {
    "en": "birth weight",
    "uz": "tug‘ilgandagi vazn"
   },
   {
    "en": "nitrogen dioxide",
    "uz": "azot dioksidi"
   },
   {
    "en": "ozone",
    "uz": "ozon"
   },
   {
    "en": "regulation",
    "uz": "tartibga solish"
   },
   {
    "en": "stove",
    "uz": "pechka"
   },
   {
    "en": "charcoal",
    "uz": "pista ko‘mir"
   },
   {
    "en": "kerosene",
    "uz": "kerosin"
   },
   {
    "en": "heating",
    "uz": "isitish"
   },
   {
    "en": "low-emission zone",
    "uz": "kam chiqindili zona"
   },
   {
    "en": "charge",
    "uz": "to‘lov"
   },
   {
    "en": "standard",
    "uz": "standart, me’yor"
   },
   {
    "en": "ventilate",
    "uz": "shamollatmoq"
   },
   {
    "en": "headline",
    "uz": "sarlavha (yangilik)"
   }
  ],
  "marks": [
   {
    "f": "particulate matter",
    "uz": "mayda zarrachalar",
    "en": "particulate matter"
   },
   {
    "f": "low-emission zones",
    "uz": "kam chiqindili zona",
    "en": "low-emission zone"
   },
   {
    "f": "nitrogen dioxide",
    "uz": "azot dioksidi",
    "en": "nitrogen dioxide"
   },
   {
    "f": "considerably",
    "uz": "ancha",
    "en": "considerably"
   },
   {
    "f": "birth weight",
    "uz": "tug‘ilgandagi vazn",
    "en": "birth weight"
   },
   {
    "f": "micrometres",
    "uz": "mikrometr",
    "en": "micrometre"
   },
   {
    "f": "bloodstream",
    "uz": "qon oqimi",
    "en": "bloodstream"
   },
   {
    "f": "respiratory",
    "uz": "nafas olish (ga oid)",
    "en": "respiratory"
   },
   {
    "f": "ventilating",
    "uz": "shamollatmoq",
    "en": "ventilate"
   },
   {
    "f": "visibility",
    "uz": "ko‘rinish masofasi",
    "en": "visibility"
   },
   {
    "f": "regulation",
    "uz": "tartibga solish",
    "en": "regulation"
   },
   {
    "f": "standards",
    "uz": "standart, me’yor",
    "en": "standard"
   },
   {
    "f": "headlines",
    "uz": "sarlavha (yangilik)",
    "en": "headline"
   },
   {
    "f": "diameter",
    "uz": "diametr",
    "en": "diameter"
   },
   {
    "f": "charcoal",
    "uz": "pista ko‘mir",
    "en": "charcoal"
   },
   {
    "f": "kerosene",
    "uz": "kerosin",
    "en": "kerosene"
   },
   {
    "f": "settled",
    "uz": "cho‘kmoq, o‘rnashmoq",
    "en": "settle"
   },
   {
    "f": "torches",
    "uz": "mash’al, fonar",
    "en": "torch"
   },
   {
    "f": "exceeds",
    "uz": "oshib ketmoq",
    "en": "exceed"
   },
   {
    "f": "heating",
    "uz": "isitish",
    "en": "heating"
   },
   {
    "f": "asthma",
    "uz": "astma",
    "en": "asthma"
   },
   {
    "f": "stoves",
    "uz": "pechka",
    "en": "stove"
   },
   {
    "f": "charge",
    "uz": "to‘lov",
    "en": "charge"
   },
   {
    "f": "ozone",
    "uz": "ozon",
    "en": "ozone"
   },
   {
    "f": "smog",
    "uz": "smog (tutunli tuman)",
    "en": "smog"
   }
  ],
  "ideas": [
   {
    "label": "History",
    "text": "the 1952 London smog killed thousands and led to the Clean Air Act (1956)."
   },
   {
    "label": "Scale",
    "text": "almost everyone breathes air above WHO limits; about 7 million premature deaths a year."
   },
   {
    "label": "Causes and harms",
    "text": "PM2.5 from traffic, industry, burning and dust; heart disease, stroke, cancer, asthma; household smoke from cooking; poorer areas most exposed."
   },
   {
    "label": "Solutions",
    "text": "clean air laws, low-emission zones (London 2019), China's plans since 2013, clean transport and cooking fuels, personal precautions."
   }
  ],
  "gloss": {
   "in": "…da, ichida",
   "december": "dekabr",
   "a": "bitta, bir (artikl)",
   "thick": "qalin",
   "yellow": "sariq",
   "black": "qora",
   "fog": "tuman",
   "settled": "cho‘kmoq, o‘rnashmoq",
   "over": "ustida; …dan ortiq",
   "london": "London",
   "for": "uchun",
   "five": "besh",
   "days": "kun",
   "cold": "sovuq",
   "still": "hali ham",
   "weather": "ob-havo",
   "trapped": "tuzoq",
   "smoke": "tutun",
   "from": "…dan",
   "millions": "million",
   "of": "…ning",
   "coal": "ko‘mir",
   "fires": "olov; yong‘in",
   "and": "va",
   "factories": "zavod, fabrika",
   "close": "yopmoq",
   "to": "…ga",
   "the": "(aniq artikl)",
   "ground": "yer",
   "visibility": "ko‘rinish masofasi",
   "fell": "tushdi, kamaydi",
   "so": "shuning uchun; shunday",
   "low": "past",
   "that": "u; bu; …ki",
   "buses": "avtobus",
   "had": "ega edi",
   "be": "bo‘lmoq (…dir)",
   "guided": "gid, yo‘lboshchi",
   "by": "tomonidan; yonida",
   "people": "odamlar",
   "walking": "piyoda yurish",
   "front": "old tomon",
   "with": "bilan",
   "torches": "mash’al, fonar",
   "at": "…da",
   "time": "vaqt; marta",
   "deaths": "o‘lim",
   "around": "atrofida",
   "four": "to‘rt",
   "thousand": "ming",
   "were": "edi",
   "linked": "bog‘lamoq / havola",
   "smog": "smog (tutunli tuman)",
   "later": "keyinroq",
   "estimates": "taxmin qilmoq, baholamoq",
   "suggest": "taklif qilmoq",
   "true": "to‘g‘ri, haqiqiy",
   "figure": "raqam, ko‘rsatkich",
   "may": "…ishi mumkin",
   "have": "ega bo‘lmoq",
   "been": "bo‘lgan",
   "considerably": "ancha",
   "higher": "baland",
   "disaster": "falokat",
   "led": "olib keldi; boshqargan",
   "clean": "toza; tozalamoq",
   "air": "havo",
   "act": "harakat qilmoq",
   "one": "bir",
   "first": "birinchi; avval",
   "modern": "zamonaviy",
   "laws": "qonun",
   "control": "nazorat",
   "pollution": "ifloslanish",
   "it": "u (narsa)",
   "showed": "ko‘rsatmoq",
   "world": "dunyo",
   "we": "biz",
   "breathe": "nafas olmoq",
   "can": "…a olmoq",
   "kill": "o‘ldirmoq",
   "seventy": "yetmish",
   "years": "yil",
   "remains": "qolmoq",
   "greatest": "katta, ajoyib",
   "environmental": "ekologik, atrof-muhit",
   "threats": "tahdid",
   "human": "inson",
   "health": "sog‘liq",
   "according": "(according to — …ga ko‘ra)",
   "organization": "tashkilot",
   "almost": "deyarli",
   "entire": "butun",
   "global": "global, dunyo miqyosidagi",
   "population": "aholi",
   "breathes": "nafas",
   "exceeds": "oshib ketmoq",
   "its": "uning",
   "recommended": "tavsiya qilmoq",
   "limits": "cheklamoq / chegara",
   "least": "eng kami",
   "major": "asosiy; mutaxassislik",
   "pollutant": "ifloslantiruvchi modda",
   "combined": "birlashtirmoq",
   "effects": "ta’sir, natija",
   "outdoor": "tashqi, ochiq havodagi",
   "household": "uy xo‘jaligi, bir uyda yashovchilar",
   "are": "bo‘lmoq (…dir)",
   "associated": "bog‘lamoq",
   "seven": "yetti",
   "million": "million",
   "premature": "muddatidan oldingi; erta",
   "every": "har bir",
   "year": "yil",
   "more": "ko‘proq",
   "than": "…dan (ko‘ra)",
   "many": "ko‘p",
   "well": "yaxshi",
   "known": "ma’lum, taniqli",
   "diseases": "kasallik (tibbiy)",
   "most": "eng ko‘p; ko‘pchilik",
   "harmful": "zararli",
   "is": "bo‘lmoq (…dir)",
   "fine": "yaxshi, joyida",
   "particulate": "zarrachali",
   "matter": "ahamiyatga ega bo‘lmoq",
   "as": "…dek; sifatida",
   "pm": "PM (zarracha)",
   "particles": "zarracha",
   "smaller": "kichik",
   "two": "ikki",
   "half": "yarim",
   "micrometres": "mikrometr",
   "diameter": "diametr",
   "roughly": "taxminan",
   "thirty": "o‘ttiz",
   "times": "Tim (ism)",
   "thinner": "ingichkaroq",
   "hair": "soch",
   "these": "bular",
   "tiny": "juda kichik",
   "come": "kelmoq",
   "vehicle": "transport vositasi",
   "exhausts": "chiqindi gaz",
   "power": "kuch, hokimiyat",
   "stations": "stantsiya",
   "industry": "sanoat, soha",
   "burning": "yoqmoq; kuymoq",
   "wood": "yog‘och",
   "waste": "isrof qilmoq / chiqindi",
   "natural": "tabiiy",
   "sources": "manba",
   "such": "shunday",
   "desert": "cho‘l",
   "dust": "chang",
   "because": "chunki",
   "they": "ular",
   "small": "kichik",
   "travel": "sayohat qilmoq",
   "deep": "chuqur",
   "into": "ichiga",
   "lungs": "o‘pka",
   "even": "hatto",
   "enter": "kirmoq",
   "bloodstream": "qon oqimi",
   "long": "uzun; uzoq",
   "term": "muddat",
   "exposure": "duch kelish; ta’sir doirasi",
   "increases": "oshish",
   "risk": "xavf ostiga qo‘ymoq / xavf, tavakkal",
   "heart": "yurak",
   "attacks": "hujum qilmoq",
   "strokes": "insult/zarba",
   "lung": "o‘pka",
   "cancer": "saraton",
   "chronic": "surunkali, uzoq davom etuvchi",
   "respiratory": "nafas olish (ga oid)",
   "asthma": "astma",
   "researchers": "tadqiqotchi",
   "finding": "aniqlangan natija",
   "links": "bog‘lamoq / havola",
   "diabetes": "qandli diabet",
   "birth": "tug‘ilish",
   "weight": "vazn",
   "dementia": "demensiya, aqlning zaiflashuvi",
   "other": "boshqa",
   "important": "muhim",
   "pollutants": "ifloslantiruvchi modda",
   "include": "o‘z ichiga olmoq",
   "nitrogen": "azot",
   "dioxide": "dioksid",
   "produced": "ishlab chiqarmoq",
   "mainly": "asosan",
   "road": "yo‘l",
   "traffic": "transport harakati, tirbandlik",
   "level": "daraja",
   "ozone": "ozon",
   "which": "qaysi",
   "forms": "shakl; tur",
   "when": "qachon; …ganda",
   "react": "munosabat bildirmoq, reaksiya berish",
   "sunlight": "quyosh nuri",
   "burden": "yuk; og‘ir mas’uliyat",
   "not": "emas",
   "shared": "bo‘lishmoq",
   "equally": "teng",
   "occur": "yuz bermoq",
   "middle": "o‘rta; markaz",
   "income": "daromad",
   "countries": "mamlakat",
   "where": "qayerda",
   "cities": "shahar",
   "growing": "o‘smoq",
   "rapidly": "tezlik bilan, jadal",
   "regulation": "tartibga solish",
   "weak": "kuchsiz",
   "particular": "alohida; o‘ziga xos; talabchan",
   "problem": "muammo",
   "billion": "milliard",
   "cook": "ovqat pishirmoq",
   "using": "ishlatmoq",
   "open": "ochmoq; ochiq",
   "or": "yoki",
   "simple": "oddiy",
   "stoves": "pechka",
   "charcoal": "pista ko‘mir",
   "crop": "ekin; hosil",
   "kerosene": "kerosin",
   "filling": "to‘ldirmoq",
   "their": "ularning",
   "homes": "uy",
   "women": "ayollar",
   "young": "yosh",
   "children": "bolalar",
   "who": "kim",
   "spend": "sarflamoq",
   "near": "yaqinida",
   "fire": "olov; yong‘in",
   "exposed": "oshkor qilmoq",
   "within": "ichida; davomida",
   "poorer": "kambag‘al",
   "neighbourhoods": "mahalla, atrof- hudud",
   "often": "tez-tez",
   "located": "joylashtirmoq, topmoq",
   "closer": "yopmoq",
   "busy": "band",
   "roads": "yo‘l",
   "industrial": "sanoat",
   "areas": "hudud, mintaqa",
   "central": "markaziy",
   "asian": "Osiyo (ga oid)",
   "face": "yuz; duch kelmoq",
   "own": "o‘z",
   "challenges": "da’vat qilmoq / qiyin vazifa",
   "winter": "qish",
   "heating": "isitish",
   "demand": "talab qilmoq",
   "high": "baland",
   "traps": "tuzoq",
   "residents": "aholi, tura oluvchi",
   "tashkent": "Toshkent",
   "experienced": "tajribali",
   "periods": "davr, muddat",
   "poor": "kambag‘al",
   "quality": "sifat",
   "concerns": "tashvish; tashvishga solmoq",
   "about": "haqida; taxminan",
   "construction": "qurilish",
   "sites": "o‘tirmoq",
   "older": "eski; qari",
   "vehicles": "transport vositasi",
   "drying": "quruq",
   "aral": "Orol",
   "sea": "dengiz",
   "increased": "oshish",
   "authorities": "hokimiyat, vakolat",
   "responded": "javob bermoq; munosabat bildirmoq",
   "expanding": "kengayib borayotgan",
   "monitoring": "kuzatib bormoq",
   "planting": "o‘simlik; ekmoq",
   "trees": "daraxt",
   "introducing": "tanishtirmoq",
   "measures": "o‘lchamoq",
   "emissions": "chiqindi gaz, emissiya",
   "good": "yaxshi",
   "news": "yangilik",
   "solutions": "yechim",
   "history": "tarix",
   "shows": "ko‘rsatmoq",
   "work": "ishlamoq; ish",
   "since": "…dan beri",
   "s": "(1990s — 1990-yillar)",
   "europe": "Yevropa",
   "north": "shimol",
   "america": "Amerika",
   "greatly": "katta, ajoyib",
   "reduced": "kamaytirilgan",
   "economies": "iqtisodiyot",
   "grew": "o‘sdi",
   "introduced": "tanishtirmoq",
   "emission": "chiqindi gaz, emissiya",
   "zones": "zona, hudud",
   "polluting": "ifloslantirmoq",
   "must": "…ishi shart",
   "pay": "to‘lamoq",
   "charge": "to‘lov",
   "banned": "taqiqlamoq",
   "london's": "London",
   "ultra": "o‘ta",
   "zone": "zona, hudud",
   "expanded": "kengaytirmoq",
   "was": "edi",
   "followed": "ergashmoq; kuzatmoq",
   "significant": "muhim, sezilarli",
   "falls": "yiqilmoq",
   "levels": "daraja",
   "china's": "Xitoy",
   "action": "harakat",
   "plans": "rejalashtirmoq",
   "including": "o‘z ichiga olmoq",
   "closing": "yopmoq",
   "plants": "o‘simlik; ekmoq",
   "replacing": "almashtirmoq",
   "large": "katta",
   "reductions": "kamayish",
   "few": "oz",
   "effective": "samarali",
   "cleaner": "farrosh",
   "public": "jamoatchilik; ommaviy",
   "transport": "transport",
   "safe": "xavfsiz",
   "routes": "marshrut",
   "cycling": "velosiped haydash",
   "stricter": "qat’iy",
   "standards": "standart, me’yor",
   "shift": "o‘zgarish, smena",
   "energy": "energiya",
   "access": "kirish imkoniyati",
   "cooking": "ovqat pishirmoq",
   "fuels": "yoqilg‘i",
   "households": "uy xo‘jaligi, bir uyda yashovchilar",
   "individuals": "alohida shaxs",
   "reduce": "kamaytirmoq",
   "checking": "tekshirmoq",
   "forecasts": "bashorat qilmoq / bashorat",
   "avoiding": "qochmoq, oldini olmoq",
   "exercise": "mashq qilmoq / mashq",
   "next": "keyingi",
   "on": "…da, ustida",
   "polluted": "ifloslangan",
   "ventilating": "shamollatmoq",
   "invisible": "ko‘rinmas",
   "victims": "jabrlanganlar",
   "rarely": "kamdan-kam",
   "appear": "ko‘rinmoq",
   "headlines": "sarlavha (yangilik)",
   "build": "qurmoq",
   "up": "yuqoriga",
   "slowly": "sekin",
   "but": "lekin",
   "lesson": "dars",
   "great": "katta, ajoyib",
   "holds": "ushlab turmoq",
   "luxury": "hashamat",
   "basic": "asosiy",
   "condition": "holat; shart",
   "healthy": "sog‘lom",
   "life": "hayot",
   "achieved": "erishmoq, amalga oshirmoq",
   "societies": "jamiyat",
   "decide": "qaror qilmoq",
   "matters": "ahamiyatga ega bo‘lmoq"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "The London smog of 1952 lasted for five days.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "PM2.5 particles are roughly thirty times thinner than a human hair.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Most deaths from air pollution occur in high-income countries.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "More than two billion people still cook using open fires or simple stoves.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Tashkent has the worst air quality in Central Asia.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "Why are PM2.5 particles especially dangerous?",
    "options": [
     "They smell bad.",
     "They can travel deep into the lungs and enter the bloodstream.",
     "They are only produced in winter."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What happened after China's action plans from 2013?",
    "options": [
     "Emissions rose.",
     "PM2.5 fell substantially in many cities within a few years.",
     "Coal heating increased."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "The disaster led to the Clean Air ___ of 1956.",
    "answer": "Act"
   },
   {
    "type": "gap",
    "q": "In low-emission zones, the most polluting vehicles must pay a ___ or are banned.",
    "answer": "charge"
   },
   {
    "type": "gap",
    "q": "Individuals can reduce exposure by checking air quality ___ .",
    "answer": "forecasts"
   }
  ],
  "length": 663
 },
 {
  "n": 26,
  "week": 9,
  "topic": "Education",
  "title": "The case for reading for pleasure",
  "gapWords": 3,
  "text": [
   "In an age of endless scrolling, short videos and instant messages, the habit of sitting down with a book for its own sake can seem old-fashioned. International surveys suggest that the proportion of young people who read for enjoyment has fallen in many countries over the past two decades. In the OECD's PISA assessments, many fifteen-year-olds now report that they read only if they have to. Does this matter, as long as students can find the information they need?",
   "A growing body of research suggests that it does. One of the most frequently cited studies was carried out by researchers at the Institute of Education in London, who analysed data from a large British study that has followed thousands of people born in 1970 throughout their lives. They found that children who read for pleasure at the ages of ten and sixteen made significantly more progress between these ages in vocabulary, spelling and even mathematics than those who rarely read, even after accounting for their parents' education and social background. The effect on vocabulary was particularly strong.",
   "Why should reading novels or comics improve mathematics? Researchers suggest that strong reading skills help students understand complex information in every subject, including written problems. More broadly, reading exposes young people to a far richer vocabulary than everyday conversation or most television. Books contain many words that rarely appear in speech, and readers meet them in meaningful contexts, gradually absorbing their meanings and grammatical patterns. Sustained reading also builds concentration — the ability to follow a long, complex argument or story without distraction — which is increasingly rare and valuable.",
   "There may be social and emotional benefits too. Several studies have found that people who read fiction perform slightly better on tests of empathy and understanding other people's thoughts and feelings, perhaps because stories allow us to experience the world from perspectives very different from our own. While the size of these effects is debated, many readers recognise the experience of being transported into another life, place or time.",
   "Does the format matter? Many young people now read mostly on screens, and digital texts bring real advantages: they are cheap or free, portable and searchable. However, research comparing reading on paper and on screens has produced a consistent finding for certain kinds of reading. A large meta-analysis published in 2018, which combined dozens of studies, found that readers understood informational texts better on paper than on screens, especially when they were under time pressure. Researchers have suggested that people tend to read more quickly and superficially on screens, skimming rather than reading deeply, and that they are often overconfident about how much they have understood. For short or simple texts, the difference is small, and for reading for pleasure, the most important thing may simply be that young people read at all.",
   "What encourages young people to read? Research consistently highlights the importance of choice: children are more likely to enjoy reading when they can choose what to read, including comics, graphic novels, magazines and books about their own interests, rather than only texts selected by adults. Access matters too; homes and schools with plenty of books, and well-stocked libraries, make a difference. Adults' example is powerful: children who see their parents and teachers reading for enjoyment, and who are read to when they are young, are more likely to become readers themselves. Some schools set aside time every day for silent reading, during which everyone, including teachers, reads a book of their choice.",
   "For language learners, the benefits are even greater. Extensive reading — reading large quantities of easy, enjoyable material — is one of the most effective ways to build vocabulary and fluency in a foreign language. Graded readers, written specially for learners at different levels, make this possible from an early stage.",
   "Reading for pleasure, in other words, is not a luxury or a waste of study time. It may be one of the most powerful educational tools available — and one of the simplest."
  ],
  "words": [
   {
    "en": "for its own sake",
    "uz": "o‘zi uchun"
   },
   {
    "en": "old-fashioned",
    "uz": "eskicha"
   },
   {
    "en": "OECD",
    "uz": "IHTT (Iqtisodiy hamkorlik va taraqqiyot tashkiloti)"
   },
   {
    "en": "PISA",
    "uz": "PISA (xalqaro baholash dasturi)"
   },
   {
    "en": "frequently",
    "uz": "tez-tez"
   },
   {
    "en": "spelling",
    "uz": "imlo"
   },
   {
    "en": "account for",
    "uz": "hisobga olmoq"
   },
   {
    "en": "novel",
    "uz": "roman"
   },
   {
    "en": "comic",
    "uz": "komiks"
   },
   {
    "en": "absorb",
    "uz": "o‘zlashtirmoq, singdirmoq"
   },
   {
    "en": "grammatical",
    "uz": "grammatik"
   },
   {
    "en": "sustained",
    "uz": "uzluksiz"
   },
   {
    "en": "perspective",
    "uz": "nuqtai nazar"
   },
   {
    "en": "transported",
    "uz": "(xayolan) olib ketilgan"
   },
   {
    "en": "format",
    "uz": "shakl, format"
   },
   {
    "en": "meta-analysis",
    "uz": "meta-tahlil"
   },
   {
    "en": "informational",
    "uz": "axborot beruvchi"
   },
   {
    "en": "superficially",
    "uz": "yuzaki"
   },
   {
    "en": "skim",
    "uz": "ko‘z yugurtirib chiqmoq"
   },
   {
    "en": "overconfident",
    "uz": "o‘ziga haddan ortiq ishongan"
   },
   {
    "en": "graphic novel",
    "uz": "grafik roman"
   },
   {
    "en": "well-stocked",
    "uz": "boy (kitoblarga)"
   },
   {
    "en": "set aside",
    "uz": "ajratmoq"
   },
   {
    "en": "extensive reading",
    "uz": "keng (ko‘p) o‘qish"
   },
   {
    "en": "fluency",
    "uz": "ravonlik"
   },
   {
    "en": "graded reader",
    "uz": "darajalangan kitob"
   }
  ],
  "marks": [
   {
    "f": "extensive reading",
    "uz": "keng (ko‘p) o‘qish",
    "en": "extensive reading"
   },
   {
    "f": "for its own sake",
    "uz": "o‘zi uchun",
    "en": "for its own sake"
   },
   {
    "f": "accounting for",
    "uz": "hisobga olmoq",
    "en": "account for"
   },
   {
    "f": "graphic novels",
    "uz": "grafik roman",
    "en": "graphic novel"
   },
   {
    "f": "graded readers",
    "uz": "darajalangan kitob",
    "en": "graded reader"
   },
   {
    "f": "old-fashioned",
    "uz": "eskicha",
    "en": "old-fashioned"
   },
   {
    "f": "meta-analysis",
    "uz": "meta-tahlil",
    "en": "meta-analysis"
   },
   {
    "f": "informational",
    "uz": "axborot beruvchi",
    "en": "informational"
   },
   {
    "f": "superficially",
    "uz": "yuzaki",
    "en": "superficially"
   },
   {
    "f": "overconfident",
    "uz": "o‘ziga haddan ortiq ishongan",
    "en": "overconfident"
   },
   {
    "f": "perspectives",
    "uz": "nuqtai nazar",
    "en": "perspective"
   },
   {
    "f": "well-stocked",
    "uz": "boy (kitoblarga)",
    "en": "well-stocked"
   },
   {
    "f": "grammatical",
    "uz": "grammatik",
    "en": "grammatical"
   },
   {
    "f": "transported",
    "uz": "(xayolan) olib ketilgan",
    "en": "transported"
   },
   {
    "f": "frequently",
    "uz": "tez-tez",
    "en": "frequently"
   },
   {
    "f": "absorbing",
    "uz": "o‘zlashtirmoq, singdirmoq",
    "en": "absorb"
   },
   {
    "f": "sustained",
    "uz": "uzluksiz",
    "en": "sustained"
   },
   {
    "f": "set aside",
    "uz": "ajratmoq",
    "en": "set aside"
   },
   {
    "f": "spelling",
    "uz": "imlo",
    "en": "spelling"
   },
   {
    "f": "skimming",
    "uz": "ko‘z yugurtirib chiqmoq",
    "en": "skim"
   },
   {
    "f": "fluency",
    "uz": "ravonlik",
    "en": "fluency"
   },
   {
    "f": "novels",
    "uz": "roman",
    "en": "novel"
   },
   {
    "f": "comics",
    "uz": "komiks",
    "en": "comic"
   },
   {
    "f": "format",
    "uz": "shakl, format",
    "en": "format"
   },
   {
    "f": "oecd",
    "uz": "IHTT (Iqtisodiy hamkorlik va taraqqiyot tashkiloti)",
    "en": "OECD"
   },
   {
    "f": "pisa",
    "uz": "PISA (xalqaro baholash dasturi)",
    "en": "PISA"
   }
  ],
  "ideas": [
   {
    "label": "Trend",
    "text": "fewer young people read for enjoyment (PISA)."
   },
   {
    "label": "Evidence",
    "text": "a British cohort study — reading for pleasure at 10 and 16 linked to more progress in vocabulary, spelling and maths."
   },
   {
    "label": "Why",
    "text": "rich vocabulary in context, concentration, empathy and new perspectives."
   },
   {
    "label": "Format and advice",
    "text": "paper beats screens for informational texts under time pressure (2018 meta-analysis); choice, access, adult example, daily silent reading, extensive reading for language learners."
   }
  ],
  "gloss": {
   "in": "…da, ichida",
   "an": "bitta, bir (artikl)",
   "age": "yosh",
   "of": "…ning",
   "endless": "cheksiz",
   "scrolling": "aylantirmoq (ekranni)",
   "short": "qisqa",
   "videos": "video",
   "and": "va",
   "instant": "lahza, bir zumlik",
   "messages": "xabar",
   "the": "(aniq artikl)",
   "habit": "odat",
   "sitting": "o‘tirmoq",
   "down": "pastga",
   "with": "bilan",
   "a": "bitta, bir (artikl)",
   "book": "kitob",
   "for": "uchun",
   "its": "uning",
   "own": "o‘z",
   "sake": "uchun; manfaat",
   "can": "…a olmoq",
   "seem": "ko‘rinmoq",
   "old": "eski; qari",
   "fashioned": "moda",
   "international": "xalqaro",
   "surveys": "so‘rovnoma / tadqiqot",
   "suggest": "taklif qilmoq",
   "that": "u; bu; …ki",
   "proportion": "nisbat, ulush",
   "young": "yosh",
   "people": "odamlar",
   "who": "kim",
   "read": "o‘qimoq",
   "enjoyment": "zavq",
   "has": "ega bo‘lmoq",
   "fallen": "tushgan, pasaygan",
   "many": "ko‘p",
   "countries": "mamlakat",
   "over": "ustida; …dan ortiq",
   "past": "o‘tmish",
   "two": "ikki",
   "decades": "o‘n yillik",
   "oecd's": "IHTT (Iqtisodiy hamkorlik va taraqqiyot tashkiloti)",
   "pisa": "PISA (xalqaro baholash dasturi)",
   "assessments": "baholash",
   "fifteen": "o‘n besh",
   "year": "yil",
   "olds": "eski; qari",
   "now": "hozir",
   "report": "xabar bermoq",
   "they": "ular",
   "only": "faqat",
   "if": "agar",
   "have": "ega bo‘lmoq",
   "to": "…ga",
   "does": "qilmoq",
   "this": "bu",
   "matter": "ahamiyatga ega bo‘lmoq",
   "as": "…dek; sifatida",
   "long": "uzun; uzoq",
   "students": "o‘quvchi, talaba",
   "find": "topmoq",
   "information": "ma’lumot",
   "need": "kerak bo‘lmoq",
   "growing": "o‘smoq",
   "body": "tana",
   "research": "tadqiqot",
   "suggests": "taklif qilmoq",
   "it": "u (narsa)",
   "one": "bir",
   "most": "eng ko‘p; ko‘pchilik",
   "frequently": "tez-tez",
   "cited": "keltirilgan, iqtibos qilingan",
   "studies": "o‘qimoq; tadqiqot",
   "was": "edi",
   "carried": "olib yurmoq, tashimoq",
   "out": "tashqariga",
   "by": "tomonidan; yonida",
   "researchers": "tadqiqotchi",
   "at": "…da",
   "institute": "institut; joriy qilmoq",
   "education": "ta’lim",
   "london": "London",
   "analysed": "tahlil qilmoq",
   "data": "ma’lumotlar",
   "from": "…dan",
   "large": "katta",
   "british": "britaniyalik",
   "study": "o‘qimoq; tadqiqot",
   "followed": "ergashmoq; kuzatmoq",
   "thousands": "ming",
   "born": "tug‘ilgan",
   "throughout": "davomida, butun mobaynida",
   "their": "ularning",
   "lives": "hayot",
   "found": "topdi",
   "children": "bolalar",
   "pleasure": "zavq, xursandchilik",
   "ages": "yosh",
   "ten": "o‘n",
   "sixteen": "o‘n olti",
   "made": "qildi, yasadi",
   "significantly": "sezilarli darajada",
   "more": "ko‘proq",
   "progress": "taraqqiyot",
   "between": "orasida",
   "these": "bular",
   "vocabulary": "lug‘at (so‘z boyligi)",
   "spelling": "imlo",
   "even": "hatto",
   "mathematics": "matematika",
   "than": "…dan (ko‘ra)",
   "those": "ular, o‘shalar",
   "rarely": "kamdan-kam",
   "after": "keyin",
   "accounting": "hisob",
   "parents": "ota-ona",
   "social": "ijtimoiy",
   "background": "kelib chiqish; fon",
   "effect": "ta’sir, natija",
   "on": "…da, ustida",
   "particularly": "ayniqsa",
   "strong": "kuchli",
   "why": "nega",
   "should": "…ishi kerak",
   "reading": "o‘qimoq",
   "novels": "roman",
   "or": "yoki",
   "comics": "komiks",
   "improve": "yaxshilamoq",
   "skills": "mahorat, ko‘nikma",
   "help": "yordam bermoq; yordam",
   "understand": "tushunmoq",
   "complex": "murakkab",
   "every": "har bir",
   "subject": "fan, mavzu",
   "including": "o‘z ichiga olmoq",
   "written": "yozilgan",
   "problems": "muammo",
   "broadly": "umuman olganda",
   "exposes": "oshkor qilmoq",
   "far": "uzoq",
   "richer": "boy",
   "everyday": "kundalik, oddiy",
   "conversation": "suhbat",
   "television": "televizor",
   "books": "kitob",
   "contain": "tarkibida bo‘lmoq",
   "words": "so‘z",
   "appear": "ko‘rinmoq",
   "speech": "nutq",
   "readers": "o‘quvchi (o‘qiydigan odam)",
   "meet": "uchrashmoq",
   "them": "ularni",
   "meaningful": "mazmunli",
   "contexts": "kontekst, mazmun",
   "gradually": "asta-sekin",
   "absorbing": "o‘zlashtirmoq, singdirmoq",
   "meanings": "ma’nolar",
   "grammatical": "grammatik",
   "patterns": "naqsh, andaza",
   "sustained": "uzluksiz",
   "also": "ham, shuningdek",
   "builds": "qurmoq",
   "concentration": "to‘planish darajasi",
   "ability": "qobiliyat",
   "follow": "ergashmoq; kuzatmoq",
   "argument": "bahs, tortishuv",
   "story": "hikoya",
   "without": "…siz",
   "distraction": "chalg‘ituvchi narsa",
   "which": "qaysi",
   "is": "bo‘lmoq (…dir)",
   "increasingly": "tobora ko‘proq",
   "rare": "kam uchraydigan",
   "valuable": "qimmatli / foydali",
   "there": "u yerda; (there is/are) bor",
   "may": "…ishi mumkin",
   "be": "bo‘lmoq (…dir)",
   "emotional": "hissiy",
   "benefits": "foyda ko‘rmoq / foyda",
   "too": "ham; juda (ortiqcha)",
   "several": "bir nechta",
   "fiction": "badiiy adabiyot",
   "perform": "ijro etmoq",
   "slightly": "ozgina",
   "better": "yaxshiroq",
   "tests": "test, sinov",
   "empathy": "hamdardlik; hamdillik",
   "understanding": "tushunmoq",
   "other": "boshqa",
   "people's": "odamlar",
   "thoughts": "o‘yladi",
   "feelings": "tuyg‘u, his",
   "perhaps": "ehtimol",
   "because": "chunki",
   "stories": "hikoya",
   "allow": "ruxsat bermoq",
   "us": "bizni",
   "experience": "boshdan kechirmoq / tajriba",
   "world": "dunyo",
   "perspectives": "nuqtai nazar",
   "very": "juda",
   "different": "turli; farqli",
   "our": "bizning",
   "while": "…ayotganda",
   "size": "o‘lcham",
   "effects": "ta’sir, natija",
   "debated": "bahs, munozara",
   "recognise": "tanimoq",
   "being": "bo‘layotgan",
   "transported": "(xayolan) olib ketilgan",
   "into": "ichiga",
   "another": "boshqa bir",
   "life": "hayot",
   "place": "joy",
   "time": "vaqt; marta",
   "format": "shakl, format",
   "mostly": "eng ko‘p; ko‘pchilik",
   "screens": "ekran",
   "digital": "raqamli",
   "texts": "matn",
   "bring": "olib kelmoq",
   "real": "haqiqiy",
   "advantages": "ustunlik",
   "are": "bo‘lmoq (…dir)",
   "cheap": "arzon",
   "free": "bepul; bo‘sh",
   "portable": "ko‘chma",
   "searchable": "qidirib bo‘ladigan",
   "however": "biroq",
   "comparing": "solishtirmoq",
   "paper": "qog‘oz; ilmiy maqola",
   "produced": "ishlab chiqarmoq",
   "consistent": "izchil; barqaror",
   "finding": "aniqlangan natija",
   "certain": "aniq, ishonchli",
   "kinds": "tur (a kind of — …ning bir turi); mehribon",
   "meta": "Meta (kompaniya)",
   "analysis": "tahlil",
   "published": "nashr etmoq",
   "combined": "birlashtirmoq",
   "dozens": "o‘nlab",
   "understood": "tushundi",
   "informational": "axborot beruvchi",
   "especially": "ayniqsa",
   "when": "qachon; …ganda",
   "were": "edi",
   "under": "ostida",
   "pressure": "bosim, stress",
   "suggested": "taklif qilmoq",
   "tend": "moyil bo‘lmoq",
   "quickly": "tez",
   "superficially": "yuzaki",
   "skimming": "ko‘z yugurtirib chiqmoq",
   "rather": "ancha; afzal ko‘rmoq",
   "deeply": "chuqur",
   "often": "tez-tez",
   "overconfident": "o‘ziga haddan ortiq ishongan",
   "about": "haqida; taxminan",
   "how": "qanday; qancha",
   "much": "ko‘p",
   "simple": "oddiy",
   "difference": "farq",
   "small": "kichik",
   "important": "muhim",
   "thing": "narsa",
   "simply": "oddiygina",
   "all": "hamma, barcha",
   "what": "nima",
   "encourages": "rag‘batlantirmoq",
   "consistently": "izchil; barqaror",
   "highlights": "ta’kidlamoq; ajratib ko‘rsatmoq",
   "importance": "ahamiyat",
   "choice": "tanlov",
   "likely": "ehtimol",
   "enjoy": "zavqlanmoq",
   "choose": "tanlamoq",
   "graphic": "grafik",
   "magazines": "jurnal",
   "interests": "qiziqtirmoq / qiziqish",
   "selected": "tanlamoq",
   "adults": "katta yoshli odam",
   "access": "kirish imkoniyati",
   "matters": "ahamiyatga ega bo‘lmoq",
   "homes": "uy",
   "schools": "maktab",
   "plenty": "ko‘p, yetarlicha",
   "well": "yaxshi",
   "stocked": "to‘ldirilgan",
   "libraries": "kutubxona",
   "make": "qilmoq, yasamoq",
   "example": "misol",
   "powerful": "kuchli",
   "see": "ko‘rmoq",
   "teachers": "o‘qituvchi",
   "become": "bo‘lib qolmoq",
   "themselves": "o‘zlarini",
   "some": "ba’zi; biroz",
   "set": "qo‘ymoq; to‘plam",
   "aside": "chetga",
   "day": "kun",
   "silent": "jim",
   "during": "davomida",
   "everyone": "hamma",
   "reads": "o‘qimoq",
   "language": "til",
   "learners": "o‘quvchilar",
   "greater": "katta, ajoyib",
   "extensive": "keng, katta hajmli",
   "quantities": "miqdor",
   "easy": "oson",
   "enjoyable": "yoqimli",
   "material": "material, mato",
   "effective": "samarali",
   "ways": "yo‘l; usul",
   "build": "qurmoq",
   "fluency": "ravonlik",
   "foreign": "chet elga oid",
   "graded": "baho",
   "specially": "maxsus",
   "levels": "daraja",
   "possible": "mumkin",
   "early": "erta",
   "stage": "bosqich",
   "not": "emas",
   "luxury": "hashamat",
   "waste": "isrof qilmoq / chiqindi",
   "educational": "ta’limiy",
   "tools": "asbob",
   "available": "mavjud; foydalanish mumkin",
   "simplest": "oddiy"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "The British study followed people born in 1970.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Children who read for pleasure made more progress in mathematics.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "The effect on vocabulary was weaker than on mathematics.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "The 2018 meta-analysis found that readers understood informational texts better on screens.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Most schools set aside time every day for silent reading.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "Why might people understand less when reading on screens?",
    "options": [
     "Screens are too small.",
     "They tend to read quickly and superficially and are overconfident.",
     "Digital texts contain more mistakes."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "According to research, what is especially important in encouraging children to read?",
    "options": [
     "reading only classic books",
     "choice",
     "long tests after reading"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Sustained reading builds ___ .",
    "answer": "concentration"
   },
   {
    "type": "gap",
    "q": "On screens, people tend to read quickly, ___ rather than reading deeply.",
    "answer": "skimming"
   },
   {
    "type": "gap",
    "q": "Graded ___ are written specially for learners at different levels.",
    "answer": "readers"
   }
  ],
  "length": 663
 },
 {
  "n": 27,
  "week": 9,
  "topic": "Environment",
  "title": "The true cost of fast fashion",
  "gapWords": 3,
  "text": [
   "Clothes have never been cheaper or more plentiful. Large retailers now introduce new designs every few weeks, and online companies add thousands of new items daily. Between 2000 and 2014, global clothing production roughly doubled, while the average number of times a garment was worn before being thrown away declined. This model, known as fast fashion, has made fashion accessible to millions, but its environmental and human costs are increasingly difficult to ignore.",
   "The fashion industry has a heavy environmental footprint. Estimates of its share of global greenhouse gas emissions vary widely, from around two to eight percent, but even the lower figures are significant. Most emissions come from producing fibres and fabrics, processes that often rely on electricity from coal. Textile production also uses huge amounts of water: growing cotton is thirsty work, and dyeing and finishing fabrics can release toxic chemicals into rivers in producing countries. More than half of all clothing is now made from synthetic fibres such as polyester, which are derived from fossil fuels. When synthetic clothes are washed, they shed tiny plastic fibres, a significant source of the microplastics found in oceans.",
   "The end of a garment's life is equally problematic. According to the Ellen MacArthur Foundation, the equivalent of one rubbish truck of textiles is landfilled or burned every second, and less than one percent of the material used to make clothing is recycled into new clothing. Much of what people donate to charity in rich countries is exported to poorer ones, where it can overwhelm local markets and end up in dumps. In the Atacama Desert in Chile, mountains of discarded clothing have become a symbol of the problem.",
   "The human cost is just as serious. Much of the world's clothing is made in countries where wages are low and labour protections are weak. On 24 April 2013, the Rana Plaza building near Dhaka in Bangladesh, which housed several garment factories, collapsed, killing more than eleven hundred workers. Cracks had appeared in the building the day before, but workers were ordered to return. The disaster led to the Bangladesh Accord on Fire and Building Safety, a legally binding agreement between brands and trade unions that has carried out thousands of factory inspections. Nevertheless, low wages, long hours and unsafe conditions remain common in parts of the industry.",
   "The industry is under pressure to change. Some brands are investing in recycled and organic materials, offering repair services or creating second-hand platforms. New technologies aim to recycle old textiles into new fibres. The European Union has introduced rules requiring member states to collect textiles separately and is moving towards making producers responsible for the waste their products create, as well as banning the destruction of unsold clothing. Critics warn, however, of \"greenwashing\": marketing that presents products as environmentally friendly without real evidence, or highlights a small sustainable collection while the overall business model remains unchanged.",
   "Uzbekistan, one of the world's major cotton producers, has been transforming its textile industry, moving from exporting raw cotton towards producing yarn, fabric and finished garments within the country. This creates jobs and value, but it also raises the same questions faced by producers everywhere: how to use water efficiently, reduce chemical pollution and ensure decent working conditions. After the international boycott of Uzbek cotton ended in 2022, some producers have pursued international sustainability certifications to reassure foreign buyers.",
   "For consumers, the most sustainable garment is usually the one already in the wardrobe. Buying fewer, better-quality clothes and wearing them for longer, repairing, swapping and buying second-hand, and washing synthetic items less often and at lower temperatures can all reduce the impact. Fashion will always be about change and self-expression. The challenge is to find ways of enjoying it that do not cost the earth."
  ],
  "words": [
   {
    "en": "fast fashion",
    "uz": "tezkor moda (arzon, tez almashadigan kiyimlar)"
   },
   {
    "en": "retailer",
    "uz": "chakana savdogar"
   },
   {
    "en": "garment",
    "uz": "kiyim"
   },
   {
    "en": "accessible",
    "uz": "hamma uchun ochiq, arzon"
   },
   {
    "en": "fibre",
    "uz": "tola"
   },
   {
    "en": "fabric",
    "uz": "mato"
   },
   {
    "en": "thirsty",
    "uz": "ko‘p suv talab qiladigan"
   },
   {
    "en": "dye",
    "uz": "bo‘yamoq"
   },
   {
    "en": "synthetic",
    "uz": "sintetik"
   },
   {
    "en": "polyester",
    "uz": "poliester"
   },
   {
    "en": "derive",
    "uz": "olinmoq (…dan)"
   },
   {
    "en": "shed",
    "uz": "to‘kmoq, tashlamoq"
   },
   {
    "en": "landfill",
    "uz": "axlatxonaga ko‘mmoq"
   },
   {
    "en": "overwhelm",
    "uz": "to‘lib-toshirmoq"
   },
   {
    "en": "dump",
    "uz": "axlatxona"
   },
   {
    "en": "discarded",
    "uz": "tashlab yuborilgan"
   },
   {
    "en": "symbol",
    "uz": "ramz"
   },
   {
    "en": "labour protection",
    "uz": "mehnatni muhofaza qilish"
   },
   {
    "en": "house",
    "uz": "joylashtirmoq"
   },
   {
    "en": "accord",
    "uz": "kelishuv"
   },
   {
    "en": "legally binding",
    "uz": "yuridik majburiy"
   },
   {
    "en": "trade union",
    "uz": "kasaba uyushmasi"
   },
   {
    "en": "second-hand",
    "uz": "ishlatilgan"
   },
   {
    "en": "greenwashing",
    "uz": "\"yashil\" niqob (soxta ekologik reklama)"
   },
   {
    "en": "yarn",
    "uz": "ip"
   },
   {
    "en": "pursue",
    "uz": "intilmoq"
   },
   {
    "en": "reassure",
    "uz": "ishontirmoq, tinchlantirmoq"
   },
   {
    "en": "wardrobe",
    "uz": "kiyim javoni"
   },
   {
    "en": "swap",
    "uz": "almashtirmoq"
   },
   {
    "en": "self-expression",
    "uz": "o‘zini ifoda etish"
   }
  ],
  "marks": [
   {
    "f": "labour protections",
    "uz": "mehnatni muhofaza qilish",
    "en": "labour protection"
   },
   {
    "f": "legally binding",
    "uz": "yuridik majburiy",
    "en": "legally binding"
   },
   {
    "f": "self-expression",
    "uz": "o‘zini ifoda etish",
    "en": "self-expression"
   },
   {
    "f": "fast fashion",
    "uz": "tezkor moda (arzon, tez almashadigan kiyimlar)",
    "en": "fast fashion"
   },
   {
    "f": "trade unions",
    "uz": "kasaba uyushmasi",
    "en": "trade union"
   },
   {
    "f": "greenwashing",
    "uz": "\"yashil\" niqob (soxta ekologik reklama)",
    "en": "greenwashing"
   },
   {
    "f": "second-hand",
    "uz": "ishlatilgan",
    "en": "second-hand"
   },
   {
    "f": "accessible",
    "uz": "hamma uchun ochiq, arzon",
    "en": "accessible"
   },
   {
    "f": "landfilled",
    "uz": "axlatxonaga ko‘mmoq",
    "en": "landfill"
   },
   {
    "f": "retailers",
    "uz": "chakana savdogar",
    "en": "retailer"
   },
   {
    "f": "synthetic",
    "uz": "sintetik",
    "en": "synthetic"
   },
   {
    "f": "polyester",
    "uz": "poliester",
    "en": "polyester"
   },
   {
    "f": "overwhelm",
    "uz": "to‘lib-toshirmoq",
    "en": "overwhelm"
   },
   {
    "f": "discarded",
    "uz": "tashlab yuborilgan",
    "en": "discarded"
   },
   {
    "f": "according",
    "uz": "kelishuv",
    "en": "accord"
   },
   {
    "f": "garments",
    "uz": "kiyim",
    "en": "garment"
   },
   {
    "f": "reassure",
    "uz": "ishontirmoq, tinchlantirmoq",
    "en": "reassure"
   },
   {
    "f": "wardrobe",
    "uz": "kiyim javoni",
    "en": "wardrobe"
   },
   {
    "f": "swapping",
    "uz": "almashtirmoq",
    "en": "swap"
   },
   {
    "f": "garment",
    "uz": "kiyim",
    "en": "garment"
   },
   {
    "f": "fabrics",
    "uz": "mato",
    "en": "fabric"
   },
   {
    "f": "thirsty",
    "uz": "ko‘p suv talab qiladigan",
    "en": "thirsty"
   },
   {
    "f": "derived",
    "uz": "olinmoq (…dan)",
    "en": "derive"
   },
   {
    "f": "pursued",
    "uz": "intilmoq",
    "en": "pursue"
   },
   {
    "f": "fibres",
    "uz": "tola",
    "en": "fibre"
   },
   {
    "f": "fabric",
    "uz": "mato",
    "en": "fabric"
   },
   {
    "f": "dyeing",
    "uz": "bo‘yamoq",
    "en": "dye"
   },
   {
    "f": "symbol",
    "uz": "ramz",
    "en": "symbol"
   },
   {
    "f": "housed",
    "uz": "joylashtirmoq",
    "en": "house"
   },
   {
    "f": "accord",
    "uz": "kelishuv",
    "en": "accord"
   },
   {
    "f": "dumps",
    "uz": "axlatxona",
    "en": "dump"
   },
   {
    "f": "shed",
    "uz": "to‘kmoq, tashlamoq",
    "en": "shed"
   },
   {
    "f": "yarn",
    "uz": "ip",
    "en": "yarn"
   }
  ],
  "ideas": [
   {
    "label": "Scale",
    "text": "clothing production roughly doubled (2000–2014); garments worn fewer times."
   },
   {
    "label": "Environment",
    "text": "2–8% of emissions, water and toxic dyes, synthetic microfibres; less than 1% recycled into new clothing; Atacama dumps."
   },
   {
    "label": "People",
    "text": "Rana Plaza (2013, over 1,100 deaths) and the Bangladesh Accord; low wages remain."
   },
   {
    "label": "Change",
    "text": "recycled materials, EU rules, warnings about greenwashing; Uzbekistan's textile industry and certifications; buy less, wear longer, repair, second-hand."
   }
  ],
  "gloss": {
   "clothes": "kiyim-kechak",
   "have": "ega bo‘lmoq",
   "never": "hech qachon",
   "been": "bo‘lgan",
   "cheaper": "arzon",
   "or": "yoki",
   "more": "ko‘proq",
   "plentiful": "mo‘l-ko‘l",
   "large": "katta",
   "retailers": "chakana savdogar",
   "now": "hozir",
   "introduce": "tanishtirmoq",
   "new": "yangi",
   "designs": "loyihalashtirmoq / dizayn",
   "every": "har bir",
   "few": "oz",
   "weeks": "hafta",
   "and": "va",
   "online": "onlayn, internetda",
   "companies": "kompaniya",
   "add": "qo‘shmoq",
   "thousands": "ming",
   "of": "…ning",
   "items": "buyum; band",
   "daily": "kunlik",
   "between": "orasida",
   "global": "global, dunyo miqyosidagi",
   "clothing": "kiyim-kechak",
   "production": "ishlab chiqarish",
   "roughly": "taxminan",
   "doubled": "ikki baravar qilmoq",
   "while": "…ayotganda",
   "the": "(aniq artikl)",
   "average": "o‘rtacha",
   "number": "raqam; son",
   "times": "Tim (ism)",
   "a": "bitta, bir (artikl)",
   "garment": "kiyim",
   "was": "edi",
   "worn": "kiyilgan",
   "before": "oldin",
   "being": "bo‘layotgan",
   "thrown": "tashlangan",
   "away": "uzoqqa",
   "declined": "pasaymoq; rad etmoq",
   "this": "bu",
   "model": "model, nusxa",
   "known": "ma’lum, taniqli",
   "as": "…dek; sifatida",
   "fast": "tez",
   "fashion": "moda",
   "has": "ega bo‘lmoq",
   "made": "qildi, yasadi",
   "accessible": "hamma uchun ochiq, arzon",
   "to": "…ga",
   "millions": "million",
   "but": "lekin",
   "its": "uning",
   "environmental": "ekologik, atrof-muhit",
   "human": "inson",
   "costs": "turmoq (narxda) / narx",
   "are": "bo‘lmoq (…dir)",
   "increasingly": "tobora ko‘proq",
   "difficult": "qiyin",
   "ignore": "e’tiborsiz qoldirmoq",
   "industry": "sanoat, soha",
   "heavy": "og‘ir",
   "footprint": "iz",
   "estimates": "taxmin qilmoq, baholamoq",
   "share": "bo‘lishmoq",
   "greenhouse": "issiqxona",
   "gas": "gaz",
   "emissions": "chiqindi gaz, emissiya",
   "vary": "farq qilmoq, o‘zgarmoq",
   "widely": "engli; keng",
   "from": "…dan",
   "around": "atrofida",
   "two": "ikki",
   "eight": "sakkiz",
   "percent": "foiz",
   "even": "hatto",
   "lower": "pasaytirmoq; pastki",
   "figures": "raqam, ko‘rsatkich",
   "significant": "muhim, sezilarli",
   "most": "eng ko‘p; ko‘pchilik",
   "come": "kelmoq",
   "producing": "ishlab chiqarmoq",
   "fibres": "tola",
   "fabrics": "mato",
   "processes": "jarayon",
   "that": "u; bu; …ki",
   "often": "tez-tez",
   "rely": "tayanmoq",
   "on": "…da, ustida",
   "electricity": "elektr energiyasi",
   "coal": "ko‘mir",
   "textile": "to‘qimachilik mahsuloti",
   "also": "ham, shuningdek",
   "uses": "ishlatmoq",
   "huge": "ulkan",
   "amounts": "miqdor",
   "water": "suv",
   "growing": "o‘smoq",
   "cotton": "paxta, ip mato",
   "is": "bo‘lmoq (…dir)",
   "thirsty": "ko‘p suv talab qiladigan",
   "work": "ishlamoq; ish",
   "dyeing": "bo‘yamoq",
   "finishing": "tugatmoq",
   "can": "…a olmoq",
   "release": "ozod qilmoq; chiqarmoq",
   "toxic": "zaharli",
   "chemicals": "kimyoviy modda",
   "into": "ichiga",
   "rivers": "daryo",
   "in": "…da, ichida",
   "countries": "mamlakat",
   "than": "…dan (ko‘ra)",
   "half": "yarim",
   "all": "hamma, barcha",
   "synthetic": "sintetik",
   "such": "shunday",
   "polyester": "poliester",
   "which": "qaysi",
   "derived": "olinmoq (…dan)",
   "fossil": "fosil; qazilma qoldiq",
   "fuels": "yoqilg‘i",
   "when": "qachon; …ganda",
   "washed": "yuvmoq",
   "they": "ular",
   "shed": "to‘kmoq, tashlamoq",
   "tiny": "juda kichik",
   "plastic": "plastmassa",
   "source": "manba",
   "microplastics": "mikroplastik",
   "found": "topdi",
   "oceans": "okean",
   "end": "oxir",
   "garment's": "kiyim",
   "life": "hayot",
   "equally": "teng",
   "problematic": "muammoli",
   "according": "kelishuv",
   "ellen": "Ellen (ism)",
   "macarthur": "MacArthur (jamg‘arma nomi)",
   "foundation": "poydevor, asos",
   "equivalent": "teng, muqobil",
   "one": "bir",
   "rubbish": "axlat, chiqindi",
   "truck": "yuk mashinasi",
   "textiles": "to‘qimachilik mahsuloti",
   "landfilled": "axlatxonaga ko‘mmoq",
   "burned": "yoqmoq; kuymoq",
   "second": "ikkinchi; soniya",
   "less": "kamroq",
   "material": "material, mato",
   "used": "ishlatmoq",
   "make": "qilmoq, yasamoq",
   "recycled": "qayta ishlamoq",
   "much": "ko‘p",
   "what": "nima",
   "people": "odamlar",
   "donate": "ehson qilmoq",
   "charity": "xayriya",
   "rich": "boy",
   "exported": "eksport qilmoq",
   "poorer": "kambag‘al",
   "ones": "bir",
   "where": "qayerda",
   "it": "u (narsa)",
   "overwhelm": "to‘lib-toshirmoq",
   "local": "mahalliy",
   "markets": "bozor",
   "up": "yuqoriga",
   "dumps": "axlatxona",
   "atacama": "Atakama (cho‘l)",
   "desert": "cho‘l",
   "chile": "Chili",
   "mountains": "tog‘",
   "discarded": "tashlab yuborilgan",
   "become": "bo‘lib qolmoq",
   "symbol": "ramz",
   "problem": "muammo",
   "cost": "turmoq (narxda) / narx",
   "just": "shunchaki; hozirgina",
   "serious": "jiddiy",
   "world's": "dunyo",
   "wages": "ish haqi",
   "low": "past",
   "labour": "mehnat, ishchilar",
   "protections": "himoya",
   "weak": "kuchsiz",
   "april": "aprel",
   "rana": "Rana (bino nomi)",
   "plaza": "Plaza (bino nomi)",
   "building": "bino",
   "near": "yaqinida",
   "dhaka": "Dakka",
   "bangladesh": "Bangladesh",
   "housed": "joylashtirmoq",
   "several": "bir nechta",
   "factories": "zavod, fabrika",
   "collapsed": "qulamoq",
   "killing": "o‘ldirmoq",
   "eleven": "o‘n bir",
   "hundred": "yuz",
   "workers": "ishchi",
   "cracks": "yoriq; yorilmoq",
   "had": "ega edi",
   "appeared": "ko‘rinmoq",
   "day": "kun",
   "were": "edi",
   "ordered": "buyurtma qilmoq; tartib",
   "return": "qaytmoq",
   "disaster": "falokat",
   "led": "olib keldi; boshqargan",
   "accord": "kelishuv",
   "fire": "olov; yong‘in",
   "safety": "xavfsizlik",
   "legally": "qonuniy ravishda",
   "binding": "bog‘lamoq",
   "agreement": "kelishuv",
   "brands": "brend, marka",
   "trade": "savdo qilmoq",
   "unions": "kasaba uyushmasi",
   "carried": "olib yurmoq, tashimoq",
   "out": "tashqariga",
   "factory": "zavod, fabrika",
   "inspections": "tekshiruvlar",
   "nevertheless": "shunga qaramay",
   "long": "uzun; uzoq",
   "hours": "soat",
   "unsafe": "xavfli",
   "conditions": "holat; shart",
   "remain": "qolmoq",
   "common": "keng tarqalgan; odatiy",
   "parts": "qism",
   "under": "ostida",
   "pressure": "bosim, stress",
   "change": "o‘zgarmoq; o‘zgarish",
   "some": "ba’zi; biroz",
   "investing": "sarmoya kiritmoq",
   "organic": "organik",
   "materials": "material, mato",
   "offering": "taklif qilmoq",
   "repair": "ta’mirlamoq",
   "services": "xizmat",
   "creating": "yaratmoq",
   "hand": "qo‘l",
   "platforms": "platforma, peron",
   "technologies": "texnologiya",
   "aim": "maqsad",
   "recycle": "qayta ishlamoq",
   "old": "eski; qari",
   "european": "yevropa",
   "union": "kasaba uyushmasi",
   "introduced": "tanishtirmoq",
   "rules": "qoida",
   "requiring": "talab qilmoq, zarur bo‘lmoq",
   "member": "a’zo",
   "states": "shtat; davlat",
   "collect": "to‘plamoq",
   "separately": "ajratmoq; alohida",
   "moving": "harakatlanmoq; ko‘chmoq",
   "towards": "tomon",
   "making": "qilmoq, yasamoq",
   "producers": "ishlab chiqaruvchi",
   "responsible": "mas’ul",
   "for": "uchun",
   "waste": "isrof qilmoq / chiqindi",
   "their": "ularning",
   "products": "mahsulotlar",
   "create": "yaratmoq",
   "well": "yaxshi",
   "banning": "taqiqlamoq",
   "destruction": "vayronagarchilik",
   "unsold": "sotilmagan",
   "critics": "tanqidchi",
   "warn": "ogohlantirmoq",
   "however": "biroq",
   "greenwashing": "\"yashil\" niqob (soxta ekologik reklama)",
   "marketing": "marketing",
   "presents": "mavjud, hozir",
   "environmentally": "ekologik jihatdan",
   "friendly": "do‘stona",
   "without": "…siz",
   "real": "haqiqiy",
   "evidence": "dalil",
   "highlights": "ta’kidlamoq; ajratib ko‘rsatmoq",
   "small": "kichik",
   "sustainable": "barqaror, uzoq muddatli",
   "collection": "kolleksiya, to‘plam",
   "overall": "umuman; umumiy olganda",
   "business": "biznes, tijorat",
   "remains": "qolmoq",
   "unchanged": "o‘zgarmagan",
   "uzbekistan": "O‘zbekiston",
   "major": "asosiy; mutaxassislik",
   "transforming": "o‘zgartirmoq",
   "exporting": "eksport qilmoq",
   "raw": "xom",
   "yarn": "ip",
   "fabric": "mato",
   "finished": "tugatmoq",
   "garments": "kiyim",
   "within": "ichida; davomida",
   "country": "mamlakat",
   "creates": "yaratmoq",
   "jobs": "ish",
   "value": "qiymat",
   "raises": "ko‘tarmoq, oshirmoq",
   "same": "bir xil",
   "questions": "savol",
   "faced": "yuz; duch kelmoq",
   "by": "tomonidan; yonida",
   "everywhere": "hamma joyda",
   "how": "qanday; qancha",
   "use": "ishlatmoq",
   "efficiently": "samarali",
   "reduce": "kamaytirmoq",
   "chemical": "kimyoviy modda",
   "pollution": "ifloslanish",
   "ensure": "ishonch hosil qilmoq",
   "decent": "yaxshi/ma’qul",
   "working": "ishlamoq; ish",
   "after": "keyin",
   "international": "xalqaro",
   "boycott": "boykot",
   "uzbek": "o‘zbek",
   "ended": "oxir",
   "pursued": "intilmoq",
   "sustainability": "barqarorlik",
   "certifications": "sertifikatlar",
   "reassure": "ishontirmoq, tinchlantirmoq",
   "foreign": "chet elga oid",
   "buyers": "xaridorlar",
   "consumers": "iste’molchi",
   "usually": "odatda",
   "already": "allaqachon",
   "wardrobe": "kiyim javoni",
   "buying": "sotib olmoq",
   "fewer": "oz",
   "better": "yaxshiroq",
   "quality": "sifat",
   "wearing": "kiymoq",
   "them": "ularni",
   "longer": "uzun; uzoq",
   "repairing": "ta’mirlamoq",
   "swapping": "almashtirmoq",
   "washing": "yuvmoq",
   "at": "…da",
   "temperatures": "harorat",
   "impact": "ta’sir",
   "will": "…adi (kelasi zamon)",
   "always": "doim",
   "be": "bo‘lmoq (…dir)",
   "about": "haqida; taxminan",
   "self": "o‘zi (self-service — o‘z-o‘ziga xizmat)",
   "expression": "ifoda",
   "challenge": "da’vat qilmoq / qiyin vazifa",
   "find": "topmoq",
   "ways": "yo‘l; usul",
   "enjoying": "zavqlanmoq",
   "do": "qilmoq",
   "not": "emas",
   "earth": "yer (sayyora)"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Global clothing production roughly doubled between 2000 and 2014.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Most clothing is now made from natural fibres such as cotton.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Less than one percent of clothing material is recycled into new clothing.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "The Rana Plaza building collapsed in 2013.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Uzbekistan is the world's largest producer of cotton.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "What is \"greenwashing\"?",
    "options": [
     "washing clothes in cold water",
     "marketing that presents products as environmentally friendly without real evidence",
     "recycling old clothes"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "According to the writer, what is usually the most sustainable garment?",
    "options": [
     "a new organic one",
     "the one already in the wardrobe",
     "a synthetic one"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "When synthetic clothes are washed, they shed tiny plastic ___ .",
    "answer": "fibres"
   },
   {
    "type": "gap",
    "q": "The Bangladesh Accord is a legally ___ agreement.",
    "answer": "binding"
   },
   {
    "type": "gap",
    "q": "Uzbekistan is moving from exporting raw cotton towards producing yarn, ___ and garments.",
    "answer": "fabric"
   }
  ],
  "length": 625
 },
 {
  "n": 28,
  "week": 10,
  "topic": "Technology",
  "title": "Editing the code of life",
  "gapWords": 3,
  "text": [
   "In 2012, the scientists Jennifer Doudna and Emmanuelle Charpentier published a paper describing how a system that bacteria use to defend themselves against viruses could be turned into a precise tool for editing DNA. The system, known as CRISPR-Cas9, works a little like a pair of molecular scissors guided by a GPS. A short piece of genetic material directs an enzyme to a specific location in the genome, where it cuts the DNA, allowing scientists to disable a gene, correct an error or insert new genetic information. Eight years later, Doudna and Charpentier were awarded the Nobel Prize in Chemistry. Rarely has a discovery moved from the laboratory to the clinic so quickly.",
   "Scientists had been able to modify genes before, but earlier methods were slow, expensive and difficult. CRISPR is cheap, relatively easy to use and remarkably versatile. Within a few years, laboratories around the world were using it to study diseases, develop new crops and create animal models for research.",
   "The most dramatic progress has been in medicine. In 2023, regulators in the United Kingdom and the United States approved the first therapy based on CRISPR, for sickle cell disease and a related blood disorder called beta thalassaemia. These inherited conditions, caused by mutations in a single gene, can cause severe pain, organ damage and early death. In the treatment, doctors remove stem cells from the patient's bone marrow, edit them in the laboratory so that they produce a healthy form of haemoglobin, and return them to the body. Many patients in clinical trials became free of the painful crises that had dominated their lives. However, the treatment is extremely expensive and requires intensive hospital care, raising questions about who will be able to access it.",
   "In agriculture, gene editing offers the possibility of crops that are more resistant to drought, heat and disease, or more nutritious, developed faster than through conventional breeding. Some countries regulate gene-edited crops less strictly than older genetically modified organisms when no foreign DNA is added, while others treat them in the same way, reflecting continuing public debate.",
   "The most controversial use of gene editing concerns human embryos. Editing an embryo's genes would affect not only the individual but all their descendants, because the changes would be present in eggs and sperm. This is known as germline editing, in contrast to somatic editing, which affects only the treated patient. In 2018, a Chinese researcher shocked the world by announcing the birth of twin girls whose genes he had edited as embryos in an attempt to make them resistant to HIV. The experiment was widely condemned as unethical and medically unjustified, and he was sentenced to three years in prison. The case prompted calls for an international moratorium on heritable human gene editing.",
   "The objections to germline editing are both practical and ethical. Practically, CRISPR can sometimes make unintended \"off-target\" cuts in the wrong places, and the long-term effects of changes passed down through generations cannot be predicted. Ethically, critics fear a slide from preventing serious diseases towards \"designer babies\", in which wealthy parents select traits such as height or intelligence, potentially increasing inequality and changing how society views people with disabilities. Others argue that, if the technology becomes safe, it would be wrong to deny families the chance to avoid passing on devastating inherited diseases.",
   "Gene editing also raises questions beyond human health. \"Gene drives\" could spread a genetic change rapidly through a wild population — for example, to reduce the number of mosquitoes that transmit malaria, a disease that kills hundreds of thousands of people every year. But releasing such organisms could have unpredictable effects on ecosystems and would affect countries far beyond those that made the decision.",
   "CRISPR has given humanity an extraordinary power: the ability to rewrite the code of life. How that power is used will depend not only on scientists, but on public discussion, international agreements and careful regulation that balances the enormous potential benefits against the risks."
  ],
  "words": [
   {
    "en": "molecular",
    "uz": "molekulyar"
   },
   {
    "en": "scissors",
    "uz": "qaychi"
   },
   {
    "en": "genetic",
    "uz": "genetik"
   },
   {
    "en": "disable",
    "uz": "o‘chirib qo‘ymoq"
   },
   {
    "en": "insert",
    "uz": "qo‘shmoq, kiritmoq"
   },
   {
    "en": "award",
    "uz": "topshirmoq (mukofot)"
   },
   {
    "en": "modify",
    "uz": "o‘zgartirmoq"
   },
   {
    "en": "versatile",
    "uz": "ko‘p qirrali"
   },
   {
    "en": "therapy",
    "uz": "davolash usuli"
   },
   {
    "en": "sickle cell disease",
    "uz": "o‘roqsimon hujayrali kamqonlik"
   },
   {
    "en": "disorder",
    "uz": "kasallik, buzilish"
   },
   {
    "en": "inherited",
    "uz": "irsiy"
   },
   {
    "en": "mutation",
    "uz": "mutatsiya"
   },
   {
    "en": "stem cell",
    "uz": "o‘zak hujayra"
   },
   {
    "en": "bone marrow",
    "uz": "ilik"
   },
   {
    "en": "haemoglobin",
    "uz": "gemoglobin"
   },
   {
    "en": "clinical trial",
    "uz": "klinik sinov"
   },
   {
    "en": "nutritious",
    "uz": "to‘yimli"
   },
   {
    "en": "genetically modified organism",
    "uz": "genetik modifikatsiyalangan organizm"
   },
   {
    "en": "embryo",
    "uz": "embrion"
   },
   {
    "en": "descendant",
    "uz": "avlod"
   },
   {
    "en": "germline",
    "uz": "jinsiy hujayra liniyasi"
   },
   {
    "en": "somatic",
    "uz": "somatik"
   },
   {
    "en": "condemn",
    "uz": "qoralamoq"
   },
   {
    "en": "unethical",
    "uz": "axloqsiz"
   },
   {
    "en": "moratorium",
    "uz": "moratoriy (vaqtinchalik taqiq)"
   },
   {
    "en": "heritable",
    "uz": "nasldan naslga o‘tadigan"
   },
   {
    "en": "off-target",
    "uz": "noto‘g‘ri nishonga"
   },
   {
    "en": "designer baby",
    "uz": "\"buyurtma\" chaqaloq"
   },
   {
    "en": "trait",
    "uz": "belgi, xususiyat"
   },
   {
    "en": "disability",
    "uz": "nogironlik"
   },
   {
    "en": "devastating",
    "uz": "vayronkor"
   },
   {
    "en": "gene drive",
    "uz": "gen drayvi"
   },
   {
    "en": "mosquito",
    "uz": "chivin"
   },
   {
    "en": "transmit",
    "uz": "yuqtirmoq"
   },
   {
    "en": "malaria",
    "uz": "bezgak"
   },
   {
    "en": "extraordinary",
    "uz": "favqulodda"
   }
  ],
  "marks": [
   {
    "f": "genetically modified organisms",
    "uz": "genetik modifikatsiyalangan organizm",
    "en": "genetically modified organism"
   },
   {
    "f": "sickle cell disease",
    "uz": "o‘roqsimon hujayrali kamqonlik",
    "en": "sickle cell disease"
   },
   {
    "f": "clinical trials",
    "uz": "klinik sinov",
    "en": "clinical trial"
   },
   {
    "f": "designer babies",
    "uz": "\"buyurtma\" chaqaloq",
    "en": "designer baby"
   },
   {
    "f": "extraordinary",
    "uz": "favqulodda",
    "en": "extraordinary"
   },
   {
    "f": "disabilities",
    "uz": "nogironlik",
    "en": "disability"
   },
   {
    "f": "bone marrow",
    "uz": "ilik",
    "en": "bone marrow"
   },
   {
    "f": "haemoglobin",
    "uz": "gemoglobin",
    "en": "haemoglobin"
   },
   {
    "f": "descendants",
    "uz": "avlod",
    "en": "descendant"
   },
   {
    "f": "devastating",
    "uz": "vayronkor",
    "en": "devastating"
   },
   {
    "f": "gene drives",
    "uz": "gen drayvi",
    "en": "gene drive"
   },
   {
    "f": "stem cells",
    "uz": "o‘zak hujayra",
    "en": "stem cell"
   },
   {
    "f": "nutritious",
    "uz": "to‘yimli",
    "en": "nutritious"
   },
   {
    "f": "moratorium",
    "uz": "moratoriy (vaqtinchalik taqiq)",
    "en": "moratorium"
   },
   {
    "f": "off-target",
    "uz": "noto‘g‘ri nishonga",
    "en": "off-target"
   },
   {
    "f": "mosquitoes",
    "uz": "chivin",
    "en": "mosquito"
   },
   {
    "f": "molecular",
    "uz": "molekulyar",
    "en": "molecular"
   },
   {
    "f": "versatile",
    "uz": "ko‘p qirrali",
    "en": "versatile"
   },
   {
    "f": "inherited",
    "uz": "irsiy",
    "en": "inherited"
   },
   {
    "f": "mutations",
    "uz": "mutatsiya",
    "en": "mutation"
   },
   {
    "f": "condemned",
    "uz": "qoralamoq",
    "en": "condemn"
   },
   {
    "f": "unethical",
    "uz": "axloqsiz",
    "en": "unethical"
   },
   {
    "f": "heritable",
    "uz": "nasldan naslga o‘tadigan",
    "en": "heritable"
   },
   {
    "f": "scissors",
    "uz": "qaychi",
    "en": "scissors"
   },
   {
    "f": "modified",
    "uz": "o‘zgartirmoq",
    "en": "modify"
   },
   {
    "f": "disorder",
    "uz": "kasallik, buzilish",
    "en": "disorder"
   },
   {
    "f": "germline",
    "uz": "jinsiy hujayra liniyasi",
    "en": "germline"
   },
   {
    "f": "transmit",
    "uz": "yuqtirmoq",
    "en": "transmit"
   },
   {
    "f": "genetic",
    "uz": "genetik",
    "en": "genetic"
   },
   {
    "f": "disable",
    "uz": "o‘chirib qo‘ymoq",
    "en": "disable"
   },
   {
    "f": "awarded",
    "uz": "topshirmoq (mukofot)",
    "en": "award"
   },
   {
    "f": "therapy",
    "uz": "davolash usuli",
    "en": "therapy"
   },
   {
    "f": "embryos",
    "uz": "embrion",
    "en": "embryo"
   },
   {
    "f": "somatic",
    "uz": "somatik",
    "en": "somatic"
   },
   {
    "f": "malaria",
    "uz": "bezgak",
    "en": "malaria"
   },
   {
    "f": "insert",
    "uz": "qo‘shmoq, kiritmoq",
    "en": "insert"
   },
   {
    "f": "modify",
    "uz": "o‘zgartirmoq",
    "en": "modify"
   },
   {
    "f": "embryo",
    "uz": "embrion",
    "en": "embryo"
   },
   {
    "f": "traits",
    "uz": "belgi, xususiyat",
    "en": "trait"
   }
  ],
  "ideas": [
   {
    "label": "Discovery",
    "text": "CRISPR-Cas9 (Doudna and Charpentier, 2012) — molecular scissors; Nobel Prize 2020."
   },
   {
    "label": "Medicine",
    "text": "first CRISPR therapy approved in 2023 for sickle cell disease and beta thalassaemia — life-changing but very expensive."
   },
   {
    "label": "Agriculture",
    "text": "crops resistant to drought and disease; different regulations."
   },
   {
    "label": "Ethics",
    "text": "germline editing and the 2018 twins case, off-target cuts, designer babies, inequality; gene drives against malaria and ecosystem risks; need for regulation."
   }
  ],
  "gloss": {
   "in": "…da, ichida",
   "the": "(aniq artikl)",
   "scientists": "olim",
   "jennifer": "Jennifer (ism)",
   "doudna": "Dudna (familiya)",
   "and": "va",
   "emmanuelle": "Emmanuel (ism)",
   "charpentier": "Sharpantye (familiya)",
   "published": "nashr etmoq",
   "a": "bitta, bir (artikl)",
   "paper": "qog‘oz; ilmiy maqola",
   "describing": "tasvirlamoq",
   "how": "qanday; qancha",
   "system": "tizim",
   "that": "u; bu; …ki",
   "bacteria": "bakteriyalar",
   "use": "ishlatmoq",
   "to": "…ga",
   "defend": "himoya qilmoq",
   "themselves": "o‘zlarini",
   "against": "qarshi",
   "viruses": "viruslar",
   "could": "…a olardi",
   "be": "bo‘lmoq (…dir)",
   "turned": "burilmoq (turn off — o‘chirmoq)",
   "into": "ichiga",
   "precise": "aniq; ravshan",
   "tool": "asbob",
   "for": "uchun",
   "editing": "tahrir qilmoq",
   "dna": "DNK",
   "known": "ma’lum, taniqli",
   "as": "…dek; sifatida",
   "crispr": "CRISPR (gen tahrirlash usuli)",
   "cas": "Cas (ferment nomi)",
   "works": "ishlamoq; ish",
   "little": "kichik; oz",
   "like": "kabi; yoqtirmoq",
   "pair": "juft",
   "of": "…ning",
   "molecular": "molekulyar",
   "scissors": "qaychi",
   "guided": "gid, yo‘lboshchi",
   "by": "tomonidan; yonida",
   "gps": "GPS (sun’iy yo‘ldosh navigatsiyasi)",
   "short": "qisqa",
   "piece": "bo‘lak",
   "genetic": "genetik",
   "material": "material, mato",
   "directs": "yo‘naltiradi",
   "an": "bitta, bir (artikl)",
   "enzyme": "ferment",
   "specific": "aniq; muayyan",
   "location": "joy",
   "genome": "genom",
   "where": "qayerda",
   "it": "u (narsa)",
   "cuts": "kesmoq",
   "allowing": "ruxsat bermoq",
   "disable": "o‘chirib qo‘ymoq",
   "gene": "gen",
   "correct": "to‘g‘ri",
   "error": "xato",
   "or": "yoki",
   "insert": "qo‘shmoq, kiritmoq",
   "new": "yangi",
   "information": "ma’lumot",
   "eight": "sakkiz",
   "years": "yil",
   "later": "keyinroq",
   "were": "edi",
   "awarded": "topshirmoq (mukofot)",
   "nobel": "Nobel",
   "prize": "mukofot; sovrin",
   "chemistry": "kimyo",
   "rarely": "kamdan-kam",
   "has": "ega bo‘lmoq",
   "discovery": "kashfiyot",
   "moved": "harakatlanmoq; ko‘chmoq",
   "from": "…dan",
   "laboratory": "laboratoriya",
   "clinic": "poliklinika",
   "so": "shuning uchun; shunday",
   "quickly": "tez",
   "had": "ega edi",
   "been": "bo‘lgan",
   "able": "qodir",
   "modify": "o‘zgartirmoq",
   "genes": "genlar",
   "before": "oldin",
   "but": "lekin",
   "earlier": "erta",
   "methods": "usul",
   "slow": "sekin",
   "expensive": "qimmat",
   "difficult": "qiyin",
   "is": "bo‘lmoq (…dir)",
   "cheap": "arzon",
   "relatively": "nisbatan",
   "easy": "oson",
   "remarkably": "ajoyib darajada",
   "versatile": "ko‘p qirrali",
   "within": "ichida; davomida",
   "few": "oz",
   "laboratories": "laboratoriya",
   "around": "atrofida",
   "world": "dunyo",
   "using": "ishlatmoq",
   "study": "o‘qimoq; tadqiqot",
   "diseases": "kasallik (tibbiy)",
   "develop": "rivojlanmoq",
   "crops": "ekinlar",
   "create": "yaratmoq",
   "animal": "hayvon",
   "models": "model, nusxa",
   "research": "tadqiqot",
   "most": "eng ko‘p; ko‘pchilik",
   "dramatic": "dramatik, keskin",
   "progress": "taraqqiyot",
   "medicine": "dori, tibbiyot",
   "regulators": "nazorat organlari",
   "united": "birlashgan",
   "kingdom": "qirollik",
   "states": "shtat; davlat",
   "approved": "ma’qullamoq",
   "first": "birinchi; avval",
   "therapy": "davolash usuli",
   "based": "asos; asoslamoq",
   "on": "…da, ustida",
   "sickle": "o‘roq",
   "cell": "hujayra; kamera",
   "disease": "kasallik (tibbiy)",
   "related": "bog‘liq bo‘lmoq",
   "blood": "qon",
   "disorder": "kasallik, buzilish",
   "called": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "beta": "beta",
   "thalassaemia": "talassemiya",
   "these": "bular",
   "inherited": "irsiy",
   "conditions": "holat; shart",
   "caused": "sabab bo‘lmoq / sabab",
   "mutations": "mutatsiya",
   "single": "bitta, yagona",
   "can": "…a olmoq",
   "cause": "sabab bo‘lmoq / sabab",
   "severe": "og‘ir, jiddiy",
   "pain": "og‘riq",
   "organ": "a’zo (organ)",
   "damage": "zarar",
   "early": "erta",
   "death": "o‘lim",
   "treatment": "davolash",
   "doctors": "shifokor",
   "remove": "olib tashlamoq",
   "stem": "novda",
   "cells": "hujayra; kamera",
   "patient's": "bemorning",
   "bone": "suyak",
   "marrow": "suyak iligi",
   "edit": "tahrir qilmoq",
   "them": "ularni",
   "they": "ular",
   "produce": "ishlab chiqarmoq",
   "healthy": "sog‘lom",
   "form": "shakl; tur",
   "haemoglobin": "gemoglobin",
   "return": "qaytmoq",
   "body": "tana",
   "many": "ko‘p",
   "patients": "bemorlar",
   "clinical": "klinik, tibbiy",
   "trials": "sud jarayoni",
   "became": "bo‘lib qoldi",
   "free": "bepul; bo‘sh",
   "painful": "og‘riqli",
   "crises": "xurujlar, inqirozlar",
   "dominated": "hukmronlik qilmoq",
   "their": "ularning",
   "lives": "hayot",
   "however": "biroq",
   "extremely": "juda, haddan tashqari",
   "requires": "talab qilmoq, zarur bo‘lmoq",
   "intensive": "jadal",
   "hospital": "kasalxona",
   "care": "g‘amxo‘rlik",
   "raising": "ko‘tarmoq, oshirmoq",
   "questions": "savol",
   "about": "haqida; taxminan",
   "who": "kim",
   "will": "…adi (kelasi zamon)",
   "access": "kirish imkoniyati",
   "agriculture": "qishloq xo‘jaligi",
   "offers": "taklif qilmoq",
   "possibility": "imkoniyat",
   "are": "bo‘lmoq (…dir)",
   "more": "ko‘proq",
   "resistant": "chidamli",
   "drought": "qurg‘oqchilik",
   "heat": "issiqlik; isitmoq",
   "nutritious": "to‘yimli",
   "developed": "rivojlangan",
   "faster": "tez",
   "than": "…dan (ko‘ra)",
   "through": "orqali",
   "conventional": "an’anaviy",
   "breeding": "ko‘paytirish, naslchilik",
   "some": "ba’zi; biroz",
   "countries": "mamlakat",
   "regulate": "tartibga solmoq",
   "edited": "tahrir qilmoq",
   "less": "kamroq",
   "strictly": "qat’iy",
   "older": "eski; qari",
   "genetically": "genetik jihatdan",
   "modified": "o‘zgartirmoq",
   "organisms": "organizm",
   "when": "qachon; …ganda",
   "no": "yo‘q; hech",
   "foreign": "chet elga oid",
   "added": "qo‘shmoq",
   "while": "…ayotganda",
   "others": "boshqa",
   "treat": "davolamoq",
   "same": "bir xil",
   "way": "yo‘l; usul",
   "reflecting": "aks ettirmoq; o‘ylamoq",
   "continuing": "davom etmoq",
   "public": "jamoatchilik; ommaviy",
   "debate": "bahs, munozara",
   "controversial": "bahsli, munozarali",
   "concerns": "tashvish; tashvishga solmoq",
   "human": "inson",
   "embryos": "embrion",
   "embryo's": "embrion",
   "would": "…ardi",
   "affect": "ta’sir qilmoq",
   "not": "emas",
   "only": "faqat",
   "individual": "alohida shaxs",
   "all": "hamma, barcha",
   "descendants": "avlod",
   "because": "chunki",
   "changes": "o‘zgarmoq; o‘zgarish",
   "present": "mavjud, hozir",
   "eggs": "tuxum",
   "sperm": "sperma",
   "this": "bu",
   "germline": "jinsiy hujayra liniyasi",
   "contrast": "qarama-qarshilik; farq",
   "somatic": "somatik",
   "which": "qaysi",
   "affects": "ta’sir qilmoq",
   "treated": "davolamoq",
   "patient": "bemor",
   "chinese": "xitoy (tili)",
   "researcher": "tadqiqotchi",
   "shocked": "hayratga solmoq, shok",
   "announcing": "e’lon qilmoq",
   "birth": "tug‘ilish",
   "twin": "egizak",
   "girls": "qiz bola",
   "whose": "kimning",
   "he": "u (erkak)",
   "attempt": "urinish",
   "make": "qilmoq, yasamoq",
   "hiv": "OIV",
   "experiment": "tajriba o‘tkazmoq / tajriba",
   "was": "edi",
   "widely": "engli; keng",
   "condemned": "qoralamoq",
   "unethical": "axloqsiz",
   "medically": "tibbiy",
   "unjustified": "asossiz",
   "sentenced": "gap",
   "three": "uch",
   "prison": "qamoqxona",
   "case": "holat",
   "prompted": "undamoq, sabab bo‘lmoq",
   "calls": "qo‘ng‘iroq qilmoq; chaqirmoq",
   "international": "xalqaro",
   "moratorium": "moratoriy (vaqtinchalik taqiq)",
   "heritable": "nasldan naslga o‘tadigan",
   "objections": "e’tiroz",
   "both": "ikkalasi",
   "practical": "amaliy, foydali",
   "ethical": "axloqiy",
   "practically": "amaliy, foydali",
   "sometimes": "ba’zan",
   "unintended": "ko‘zda tutilmagan",
   "off": "(o‘chiq)",
   "target": "maqsad, nishon",
   "wrong": "noto‘g‘ri",
   "places": "joy",
   "long": "uzun; uzoq",
   "term": "muddat",
   "effects": "ta’sir, natija",
   "passed": "(imtihondan) o‘tmoq",
   "down": "pastga",
   "generations": "avlod",
   "cannot": "…a olmaydi",
   "predicted": "bashorat qilmoq",
   "ethically": "axloqiy jihatdan",
   "critics": "tanqidchi",
   "fear": "qo‘rquv; qo‘rqmoq",
   "slide": "sirpanish, asta-sekin o‘tish",
   "preventing": "oldini olmoq",
   "serious": "jiddiy",
   "towards": "tomon",
   "designer": "dizayner",
   "babies": "chaqaloq",
   "wealthy": "badavlat, boy",
   "parents": "ota-ona",
   "select": "tanlamoq",
   "traits": "belgi, xususiyat",
   "such": "shunday",
   "height": "balandlik",
   "intelligence": "aql-zakovat",
   "potentially": "ehtimoliy ravishda",
   "increasing": "ortib borayotgan",
   "inequality": "tengsizlik",
   "changing": "o‘zgarmoq; o‘zgarish",
   "society": "jamiyat",
   "views": "manzara",
   "people": "odamlar",
   "with": "bilan",
   "disabilities": "nogironlik",
   "argue": "bahslashmoq",
   "if": "agar",
   "technology": "texnologiya",
   "becomes": "bo‘lib qolmoq",
   "safe": "xavfsiz",
   "deny": "rad etmoq, inkor qilmoq",
   "families": "oila",
   "chance": "imkoniyat",
   "avoid": "qochmoq, oldini olmoq",
   "passing": "(imtihondan) o‘tmoq",
   "devastating": "vayronkor",
   "also": "ham, shuningdek",
   "raises": "ko‘tarmoq, oshirmoq",
   "beyond": "narigi tomonida, ...dan tashqari",
   "health": "sog‘liq",
   "drives": "(mashina) haydamoq",
   "spread": "tarqalish",
   "change": "o‘zgarmoq; o‘zgarish",
   "rapidly": "tezlik bilan, jadal",
   "wild": "yovvoyi",
   "population": "aholi",
   "example": "misol",
   "reduce": "kamaytirmoq",
   "number": "raqam; son",
   "mosquitoes": "chivin",
   "transmit": "yuqtirmoq",
   "malaria": "bezgak",
   "kills": "o‘ldirmoq",
   "hundreds": "yuz",
   "thousands": "ming",
   "every": "har bir",
   "year": "yil",
   "releasing": "ozod qilmoq; chiqarmoq",
   "have": "ega bo‘lmoq",
   "unpredictable": "oldindan aytib bo‘lmaydigan",
   "ecosystems": "ekotizim",
   "far": "uzoq",
   "those": "ular, o‘shalar",
   "made": "qildi, yasadi",
   "decision": "qaror",
   "given": "berilgan",
   "humanity": "insoniyat",
   "extraordinary": "favqulodda",
   "power": "kuch, hokimiyat",
   "ability": "qobiliyat",
   "rewrite": "qayta yozmoq",
   "code": "kod",
   "life": "hayot",
   "used": "ishlatmoq",
   "depend": "bog‘liq bo‘lmoq",
   "discussion": "muhokama",
   "agreements": "kelishuv",
   "careful": "ehtiyotkor",
   "regulation": "qoida, tartib",
   "balances": "muvozanat saqlamoq / muvozanat",
   "enormous": "ulkan",
   "potential": "salohiyat",
   "benefits": "foyda ko‘rmoq / foyda",
   "risks": "xavf ostiga qo‘ymoq / xavf, tavakkal"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Doudna and Charpentier described the CRISPR-Cas9 tool in 2012.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "The first CRISPR therapy was approved in 2023.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "The sickle cell treatment is cheap and easy to access.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Somatic editing affects all the patient's descendants.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Most countries have banned gene-edited crops.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "Why is germline editing especially controversial?",
    "options": [
     "It is cheaper than somatic editing.",
     "The changes would be passed on to all future descendants.",
     "It only works in animals."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What could gene drives be used for?",
    "options": [
     "making crops taste better",
     "reducing the number of mosquitoes that transmit malaria",
     "curing sickle cell disease"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "CRISPR works a little like a pair of molecular ___ .",
    "answer": "scissors"
   },
   {
    "type": "gap",
    "q": "Doctors remove stem cells from the patient's bone ___ .",
    "answer": "marrow"
   },
   {
    "type": "gap",
    "q": "Critics fear a slide towards designer ___ .",
    "answer": "babies"
   }
  ],
  "length": 660
 },
 {
  "n": 29,
  "week": 10,
  "topic": "Work",
  "title": "The right to switch off",
  "gapWords": 3,
  "text": [
   "For most of the twentieth century, work had clear physical and time boundaries. People left the office or factory at the end of the day, and unless there was an emergency, their employer could not easily reach them until the next morning. Smartphones, laptops and messaging apps have dissolved these boundaries. Today, many employees receive work emails late at night, answer messages from their managers at weekends and check their inbox on holiday. The COVID-19 pandemic, which moved millions of people to working from home, blurred the line even further.",
   "This \"always-on\" culture has costs. Research has linked frequent out-of-hours contact with higher stress, poorer sleep, emotional exhaustion and conflicts between work and family life. Even the expectation of having to respond can be harmful: one study found that employees experienced anxiety simply because they felt they might be contacted, whether or not messages actually arrived. Psychologists stress the importance of \"psychological detachment\" — mentally switching off from work during free time — for recovering energy and avoiding burnout. Paradoxically, constant availability may reduce productivity, because tired employees make more mistakes and find it harder to concentrate.",
   "In response, several countries have introduced a legal \"right to disconnect\". France was a pioneer: since 2017, companies with fifty or more employees have been required to negotiate with staff about how and when digital tools may be used outside working hours, and to put in place measures to protect rest time. Portugal went further in 2021, making it generally unlawful for employers to contact workers outside working hours except in cases of force majeure. In 2024, Australia gave employees the right to refuse to monitor, read or respond to contact from their employer outside working hours, unless refusing is unreasonable, taking into account factors such as the reason for the contact, the employee's role and whether they are paid for being available. Other countries, including Belgium, Ireland and Spain, have introduced their own rules or codes of practice.",
   "Some companies have taken action voluntarily. A well-known example is the German car manufacturer that, in 2011, configured its servers to stop forwarding emails to many employees' phones in the evenings and at weekends. Other organisations automatically delete emails sent to employees on holiday, inform senders that the message will not be read and suggest alternative contacts, or encourage managers to schedule messages to arrive only during working hours.",
   "The right to disconnect is not without critics. Some employers argue that rigid rules are unsuitable for global businesses that operate across time zones, for senior roles with high responsibility, or for jobs in which flexibility is essential. Many employees themselves value flexibility: a parent may prefer to leave work early to collect children and then finish tasks in the evening. A strict ban on evening emails could make such arrangements harder. Others point out that laws are difficult to enforce, and that in competitive workplaces, employees may feel pressure to remain available regardless of their legal rights.",
   "For these reasons, many experts argue that culture matters as much as legislation. If managers send messages at midnight, employees will feel obliged to respond, whatever the law says. Clear agreements within teams about response times, the use of urgent channels only for genuine emergencies, and managers who model healthy behaviour by switching off themselves can make a significant difference. Technology can help too, through features that pause notifications or delay sending.",
   "The debate over the right to disconnect reflects a broader question about the place of work in our lives. Technology has given us the ability to work anywhere, at any time. The challenge now is to ensure that \"anywhere, any time\" does not become \"everywhere, all the time\"."
  ],
  "words": [
   {
    "en": "switch off",
    "uz": "(xayolan) o‘chirmoq, dam olmoq"
   },
   {
    "en": "dissolve",
    "uz": "eritib yubormoq, yo‘q qilmoq"
   },
   {
    "en": "inbox",
    "uz": "kiruvchi xatlar qutisi"
   },
   {
    "en": "blur",
    "uz": "xiralashtirmoq"
   },
   {
    "en": "always-on",
    "uz": "doim aloqada"
   },
   {
    "en": "out-of-hours",
    "uz": "ish vaqtidan tashqari"
   },
   {
    "en": "psychological detachment",
    "uz": "ruhiy uzilish (ishdan)"
   },
   {
    "en": "paradoxically",
    "uz": "paradoksal tarzda"
   },
   {
    "en": "availability",
    "uz": "mavjudlik, aloqada bo‘lish"
   },
   {
    "en": "pioneer",
    "uz": "kashshof"
   },
   {
    "en": "negotiate",
    "uz": "muzokara olib bormoq"
   },
   {
    "en": "unlawful",
    "uz": "noqonuniy"
   },
   {
    "en": "force majeure",
    "uz": "fors-major"
   },
   {
    "en": "code of practice",
    "uz": "amaliyot qoidalari"
   },
   {
    "en": "configure",
    "uz": "sozlamoq"
   },
   {
    "en": "server",
    "uz": "server"
   },
   {
    "en": "forward",
    "uz": "yo‘naltirmoq (xatni)"
   },
   {
    "en": "schedule",
    "uz": "rejalashtirmoq"
   },
   {
    "en": "rigid",
    "uz": "qat’iy, egiluvchan bo‘lmagan"
   },
   {
    "en": "time zone",
    "uz": "vaqt mintaqasi"
   },
   {
    "en": "competitive",
    "uz": "raqobatli"
   },
   {
    "en": "legislation",
    "uz": "qonunchilik"
   },
   {
    "en": "obliged",
    "uz": "majbur"
   },
   {
    "en": "genuine",
    "uz": "haqiqiy"
   },
   {
    "en": "model",
    "uz": "namuna ko‘rsatmoq"
   }
  ],
  "marks": [
   {
    "f": "psychological detachment",
    "uz": "ruhiy uzilish (ishdan)",
    "en": "psychological detachment"
   },
   {
    "f": "codes of practice",
    "uz": "amaliyot qoidalari",
    "en": "code of practice"
   },
   {
    "f": "switching off",
    "uz": "(xayolan) o‘chirmoq, dam olmoq",
    "en": "switch off"
   },
   {
    "f": "paradoxically",
    "uz": "paradoksal tarzda",
    "en": "paradoxically"
   },
   {
    "f": "force majeure",
    "uz": "fors-major",
    "en": "force majeure"
   },
   {
    "f": "out-of-hours",
    "uz": "ish vaqtidan tashqari",
    "en": "out-of-hours"
   },
   {
    "f": "availability",
    "uz": "mavjudlik, aloqada bo‘lish",
    "en": "availability"
   },
   {
    "f": "competitive",
    "uz": "raqobatli",
    "en": "competitive"
   },
   {
    "f": "legislation",
    "uz": "qonunchilik",
    "en": "legislation"
   },
   {
    "f": "configured",
    "uz": "sozlamoq",
    "en": "configure"
   },
   {
    "f": "forwarding",
    "uz": "yo‘naltirmoq (xatni)",
    "en": "forward"
   },
   {
    "f": "time zones",
    "uz": "vaqt mintaqasi",
    "en": "time zone"
   },
   {
    "f": "dissolved",
    "uz": "eritib yubormoq, yo‘q qilmoq",
    "en": "dissolve"
   },
   {
    "f": "always-on",
    "uz": "doim aloqada",
    "en": "always-on"
   },
   {
    "f": "negotiate",
    "uz": "muzokara olib bormoq",
    "en": "negotiate"
   },
   {
    "f": "unlawful",
    "uz": "noqonuniy",
    "en": "unlawful"
   },
   {
    "f": "schedule",
    "uz": "rejalashtirmoq",
    "en": "schedule"
   },
   {
    "f": "blurred",
    "uz": "xiralashtirmoq",
    "en": "blur"
   },
   {
    "f": "pioneer",
    "uz": "kashshof",
    "en": "pioneer"
   },
   {
    "f": "servers",
    "uz": "server",
    "en": "server"
   },
   {
    "f": "obliged",
    "uz": "majbur",
    "en": "obliged"
   },
   {
    "f": "genuine",
    "uz": "haqiqiy",
    "en": "genuine"
   },
   {
    "f": "inbox",
    "uz": "kiruvchi xatlar qutisi",
    "en": "inbox"
   },
   {
    "f": "rigid",
    "uz": "qat’iy, egiluvchan bo‘lmagan",
    "en": "rigid"
   },
   {
    "f": "model",
    "uz": "namuna ko‘rsatmoq",
    "en": "model"
   }
  ],
  "ideas": [
   {
    "label": "Problem",
    "text": "smartphones and remote work blur boundaries; out-of-hours contact raises stress and lowers productivity; psychological detachment matters."
   },
   {
    "label": "Laws",
    "text": "France (2017), Portugal (2021), Australia (2024), Belgium, Ireland, Spain."
   },
   {
    "label": "Company action",
    "text": "servers that stop forwarding emails, auto-deleting holiday emails, scheduled messages."
   },
   {
    "label": "Criticism and culture",
    "text": "time zones, valued flexibility, enforcement; managers' example and team agreements matter as much as laws."
   }
  ],
  "gloss": {
   "for": "uchun",
   "most": "eng ko‘p; ko‘pchilik",
   "of": "…ning",
   "the": "(aniq artikl)",
   "twentieth": "yigirmanchi",
   "century": "asr",
   "work": "ishlamoq; ish",
   "had": "ega edi",
   "clear": "aniq, tushunarli",
   "physical": "jismoniy, moddiy",
   "and": "va",
   "time": "vaqt; marta",
   "boundaries": "chegara",
   "people": "odamlar",
   "left": "qoldirdi; chap",
   "office": "ofis",
   "or": "yoki",
   "factory": "zavod, fabrika",
   "at": "…da",
   "end": "oxir",
   "day": "kun",
   "unless": "agar ... bo‘lmasa",
   "there": "u yerda; (there is/are) bor",
   "was": "edi",
   "an": "bitta, bir (artikl)",
   "emergency": "favqulodda holat",
   "their": "ularning",
   "employer": "ish beruvchi",
   "could": "…a olardi",
   "not": "emas",
   "easily": "oson",
   "reach": "yetib bormoq",
   "them": "ularni",
   "until": "…gacha",
   "next": "keyingi",
   "morning": "ertalab",
   "smartphones": "smartfon",
   "laptops": "noutbuk",
   "messaging": "xabar",
   "apps": "ilova, dastur",
   "have": "ega bo‘lmoq",
   "dissolved": "eritib yubormoq, yo‘q qilmoq",
   "these": "bular",
   "today": "bugun",
   "many": "ko‘p",
   "employees": "xodim",
   "receive": "qabul qilmoq; olmoq",
   "emails": "elektron pochta",
   "late": "kech",
   "night": "tun, kecha",
   "answer": "javob bermoq; javob",
   "messages": "xabar",
   "from": "…dan",
   "managers": "menejer, boshqaruvchi",
   "weekends": "hafta oxiri",
   "check": "tekshirmoq",
   "inbox": "kiruvchi xatlar qutisi",
   "on": "…da, ustida",
   "holiday": "ta’til, bayram",
   "covid": "COVID",
   "pandemic": "pandemiya",
   "which": "qaysi",
   "moved": "harakatlanmoq; ko‘chmoq",
   "millions": "million",
   "to": "…ga",
   "working": "ishlamoq; ish",
   "home": "uy",
   "blurred": "xiralashtirmoq",
   "line": "chiziq, chegara",
   "even": "hatto",
   "further": "yanada; uzoqroq",
   "this": "bu",
   "always": "doim",
   "culture": "madaniyat",
   "has": "ega bo‘lmoq",
   "costs": "turmoq (narxda) / narx",
   "research": "tadqiqot",
   "linked": "bog‘lamoq / havola",
   "frequent": "tez-tez bo‘ladigan; muntazam",
   "out": "tashqariga",
   "hours": "soat",
   "contact": "bog‘lanmoq / aloqa",
   "with": "bilan",
   "higher": "baland",
   "stress": "stress, zo‘riqish",
   "poorer": "kambag‘al",
   "sleep": "uxlamoq; uyqu",
   "emotional": "hissiy",
   "exhaustion": "holdan toyish",
   "conflicts": "mojaro; ziddiyat",
   "between": "orasida",
   "family": "oila",
   "life": "hayot",
   "expectation": "kutilma, umid",
   "having": "ega bo‘lmoq",
   "respond": "javob bermoq; munosabat bildirmoq",
   "can": "…a olmoq",
   "be": "bo‘lmoq (…dir)",
   "harmful": "zararli",
   "one": "bir",
   "study": "o‘qimoq; tadqiqot",
   "found": "topdi",
   "that": "u; bu; …ki",
   "experienced": "tajribali",
   "anxiety": "tashvish",
   "simply": "oddiygina",
   "because": "chunki",
   "they": "ular",
   "felt": "his qildi",
   "might": "…ishi mumkin",
   "contacted": "bog‘lanmoq / aloqa",
   "whether": "...mi yoki yo‘qmi",
   "actually": "aslida",
   "arrived": "yetib kelmoq",
   "psychologists": "psixolog",
   "importance": "ahamiyat",
   "psychological": "psixologik",
   "detachment": "uzilish",
   "mentally": "aqliy, ruhiy",
   "switching": "almashtirmoq; o‘zgartirgich",
   "off": "(o‘chiq)",
   "during": "davomida",
   "free": "bepul; bo‘sh",
   "recovering": "tuzalmoq, tiklanmoq",
   "energy": "energiya",
   "avoiding": "qochmoq, oldini olmoq",
   "burnout": "ruhiy kuyish",
   "paradoxically": "paradoksal tarzda",
   "constant": "doimiy",
   "availability": "mavjudlik, aloqada bo‘lish",
   "may": "…ishi mumkin",
   "reduce": "kamaytirmoq",
   "productivity": "mehnat unumdorligi",
   "tired": "charchagan",
   "make": "qilmoq, yasamoq",
   "more": "ko‘proq",
   "mistakes": "xato",
   "find": "topmoq",
   "it": "u (narsa)",
   "harder": "qiyin; qattiq",
   "concentrate": "diqqatni jamlamoq",
   "in": "…da, ichida",
   "response": "javob; munosabat",
   "several": "bir nechta",
   "countries": "mamlakat",
   "introduced": "tanishtirmoq",
   "a": "bitta, bir (artikl)",
   "legal": "qonuniy",
   "right": "to‘g‘ri; o‘ng",
   "disconnect": "aloqani uzmoq",
   "france": "Fransiya",
   "pioneer": "kashshof",
   "since": "…dan beri",
   "companies": "kompaniya",
   "fifty": "ellik",
   "been": "bo‘lgan",
   "required": "talab qilmoq, zarur bo‘lmoq",
   "negotiate": "muzokara olib bormoq",
   "staff": "xodimlar",
   "about": "haqida; taxminan",
   "how": "qanday; qancha",
   "when": "qachon; …ganda",
   "digital": "raqamli",
   "tools": "asbob",
   "used": "ishlatmoq",
   "outside": "tashqarida",
   "put": "qo‘ymoq",
   "place": "joy",
   "measures": "o‘lchamoq",
   "protect": "himoya qilmoq",
   "rest": "dam; qolgan qism",
   "portugal": "Portugaliya",
   "went": "bordi",
   "making": "qilmoq, yasamoq",
   "generally": "umuman olganda",
   "unlawful": "noqonuniy",
   "employers": "ish beruvchi",
   "workers": "ishchi",
   "except": "bundan tashqari",
   "cases": "holatlar",
   "force": "majburlamoq",
   "majeure": "majeure (fors-major)",
   "australia": "Avstraliya",
   "gave": "berdi",
   "refuse": "rad etmoq",
   "monitor": "kuzatib bormoq",
   "read": "o‘qimoq",
   "refusing": "rad etmoq",
   "is": "bo‘lmoq (…dir)",
   "unreasonable": "asossiz",
   "taking": "olmoq",
   "into": "ichiga",
   "account": "hisob",
   "factors": "omil",
   "such": "shunday",
   "as": "…dek; sifatida",
   "reason": "sabab",
   "employee's": "xodim",
   "role": "rol; vazifa",
   "are": "bo‘lmoq (…dir)",
   "paid": "to‘ladi",
   "being": "bo‘layotgan",
   "available": "mavjud; foydalanish mumkin",
   "other": "boshqa",
   "including": "o‘z ichiga olmoq",
   "belgium": "Belgiya",
   "ireland": "Irlandiya",
   "spain": "Ispaniya",
   "own": "o‘z",
   "rules": "qoida",
   "codes": "kod",
   "practice": "amaliyot, mashq",
   "some": "ba’zi; biroz",
   "taken": "olingan",
   "action": "harakat",
   "voluntarily": "ixtiyoriy ravishda",
   "well": "yaxshi",
   "known": "ma’lum, taniqli",
   "example": "misol",
   "german": "nemis",
   "car": "mashina",
   "manufacturer": "ishlab chiqarmoq",
   "configured": "sozlamoq",
   "its": "uning",
   "servers": "server",
   "stop": "to‘xtatmoq; to‘xtamoq",
   "forwarding": "yo‘naltirmoq (xatni)",
   "phones": "telefon",
   "evenings": "kechqurun",
   "organisations": "tashkilot",
   "automatically": "avtomatik ravishda",
   "delete": "o‘chirmoq",
   "sent": "yubordi",
   "inform": "xabar bermoq",
   "senders": "yuboruvchilar",
   "message": "xabar",
   "will": "…adi (kelasi zamon)",
   "suggest": "taklif qilmoq",
   "alternative": "muqobil",
   "contacts": "bog‘lanmoq / aloqa",
   "encourage": "rag‘batlantirmoq",
   "schedule": "rejalashtirmoq",
   "arrive": "yetib kelmoq",
   "only": "faqat",
   "without": "…siz",
   "critics": "tanqidchi",
   "argue": "bahslashmoq",
   "rigid": "qat’iy, egiluvchan bo‘lmagan",
   "unsuitable": "mos emas",
   "global": "global, dunyo miqyosidagi",
   "businesses": "biznes, tijorat",
   "operate": "boshqarmoq, ishlatmoq",
   "across": "bo‘ylab",
   "zones": "zona, hudud",
   "senior": "katta lavozimli, yoshi katta",
   "roles": "rol; vazifa",
   "high": "baland",
   "responsibility": "mas’uliyat",
   "jobs": "ish",
   "flexibility": "moslashuvchanlik",
   "essential": "zarur; muhim",
   "themselves": "o‘zlarini",
   "value": "qiymat",
   "parent": "ota-ona",
   "prefer": "afzal ko‘rmoq",
   "leave": "qoldirmoq; ketmoq",
   "early": "erta",
   "collect": "to‘plamoq",
   "children": "bolalar",
   "then": "keyin; o‘shanda",
   "finish": "tugatmoq",
   "tasks": "vazifa",
   "evening": "kechqurun",
   "strict": "qat’iy",
   "ban": "taqiqlamoq",
   "arrangements": "kelishuv, reja",
   "others": "boshqa",
   "point": "nuqta; point out — ta’kidlamoq",
   "laws": "qonun",
   "difficult": "qiyin",
   "enforce": "majbur qilmoq",
   "competitive": "raqobatli",
   "workplaces": "ish joyi",
   "feel": "his qilmoq",
   "pressure": "bosim, stress",
   "remain": "qolmoq",
   "regardless": "qat’i nazar",
   "rights": "huquqlar",
   "reasons": "sabab",
   "experts": "mutaxassis",
   "matters": "ahamiyatga ega bo‘lmoq",
   "much": "ko‘p",
   "legislation": "qonunchilik",
   "if": "agar",
   "send": "yubormoq",
   "midnight": "yarim tun",
   "obliged": "majbur",
   "whatever": "nima bo‘lishidan qat’i nazar",
   "law": "qonun",
   "says": "aytmoq",
   "agreements": "kelishuv",
   "within": "ichida; davomida",
   "teams": "jamoa, guruh",
   "times": "Tim (ism)",
   "use": "ishlatmoq",
   "urgent": "shoshilinch",
   "channels": "kanal",
   "genuine": "haqiqiy",
   "emergencies": "favqulodda holat",
   "who": "kim",
   "model": "namuna ko‘rsatmoq",
   "healthy": "sog‘lom",
   "behaviour": "xulq-atvor",
   "by": "tomonidan; yonida",
   "significant": "muhim, sezilarli",
   "difference": "farq",
   "technology": "texnologiya",
   "help": "yordam bermoq; yordam",
   "too": "ham; juda (ortiqcha)",
   "through": "orqali",
   "features": "xususiyatlar",
   "pause": "to‘xtatib turmoq / tanaffus",
   "notifications": "bildirishnoma",
   "delay": "kechiktirmoq / kechikish",
   "sending": "yubormoq",
   "debate": "bahs, munozara",
   "over": "ustida; …dan ortiq",
   "reflects": "aks ettirmoq; o‘ylamoq",
   "broader": "keng",
   "question": "savol",
   "our": "bizning",
   "lives": "hayot",
   "given": "berilgan",
   "us": "bizni",
   "ability": "qobiliyat",
   "anywhere": "istalgan joyda",
   "any": "har qanday; biror",
   "challenge": "da’vat qilmoq / qiyin vazifa",
   "now": "hozir",
   "ensure": "ishonch hosil qilmoq",
   "does": "qilmoq",
   "become": "bo‘lib qolmoq",
   "everywhere": "hamma joyda",
   "all": "hamma, barcha"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "France's rules apply to companies with fifty or more employees.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Portugal's 2021 law allows employers to contact workers at any time.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Australia gave employees the right to disconnect in 2024.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "The German car manufacturer's policy reduced employee burnout by half.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Some employees value the flexibility of finishing tasks in the evening.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "What is \"psychological detachment\"?",
    "options": [
     "leaving a job permanently",
     "mentally switching off from work during free time",
     "working without a manager"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why do many experts say culture matters as much as legislation?",
    "options": [
     "Laws are too expensive.",
     "If managers send messages at midnight, employees will feel obliged to respond.",
     "Employees never read the law."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Since 2017, French companies have had to ___ with staff about digital tools.",
    "answer": "negotiate"
   },
   {
    "type": "gap",
    "q": "Some employers say rigid rules are unsuitable for businesses across time ___ .",
    "answer": "zones"
   },
   {
    "type": "gap",
    "q": "Managers can ___ healthy behaviour by switching off themselves.",
    "answer": "model"
   }
  ],
  "length": 611
 },
 {
  "n": 30,
  "week": 10,
  "topic": "Crime",
  "title": "The death penalty: a debate without end",
  "gapWords": 3,
  "text": [
   "For most of human history, execution was a common punishment, not only for murder but for crimes such as theft, forgery or rebellion. Over the past century, however, the world has moved steadily away from capital punishment. According to Amnesty International, more than two-thirds of the world's countries have now abolished the death penalty in law or in practice. Uzbekistan abolished it from 1 January 2008, replacing it with life imprisonment or long-term imprisonment, and neighbouring Kazakhstan completed its abolition in 2021. Yet the death penalty remains in use in a number of countries, including some of the most populous in the world, and the debate over it continues.",
   "The case for the death penalty rests on several arguments. The first is retribution: the belief that people who commit the most terrible crimes, such as deliberate murder, deserve the most severe punishment, and that justice requires the punishment to match the crime. For some victims' families, an execution represents justice being done. The second argument is deterrence: supporters claim that the fear of death will discourage potential murderers more effectively than imprisonment. A third argument is incapacitation: an executed criminal can never harm anyone again.",
   "Opponents respond to each point. On deterrence, the evidence is weak. In 2012, a committee of the United States National Research Council reviewed decades of research and concluded that studies claiming to show a deterrent effect, or the absence of one, were fundamentally flawed and should not be used to inform policy. Comparisons between countries and between American states with and without the death penalty have not shown that it reduces murder rates. Criminologists suggest that many murders are committed in moments of extreme emotion, under the influence of drugs or alcohol, or by people who do not expect to be caught, so the severity of the punishment plays little role in their decisions.",
   "The strongest argument against the death penalty, for many people, is the risk of executing the innocent. No justice system is perfect. In the United States, nearly two hundred people who had been sentenced to death have later been exonerated since 1973, sometimes after spending decades on death row, often thanks to DNA evidence or the discovery of police or prosecution misconduct. It is impossible to know how many innocent people may have been executed. Unlike imprisonment, an execution cannot be reversed or compensated.",
   "Critics also point to unequal application. Studies in several countries have found that the poor, members of ethnic minorities and people with intellectual disabilities or mental illness are over-represented among those sentenced to death, often because they cannot afford good lawyers. In addition, the long appeals process, which is necessary to reduce the risk of errors, makes the death penalty very expensive — in the United States, generally more expensive than life imprisonment.",
   "Beyond these practical concerns lies a moral question about the power of the state. Opponents argue that execution violates the right to life and the prohibition of cruel and inhuman punishment, both recognised in international human rights law, and that a state which kills to show that killing is wrong sends a contradictory message. Supporters reply that the state already uses force in many ways to protect citizens, and that some crimes are so terrible that society has the right to respond with the ultimate penalty.",
   "Public opinion is complex. Surveys in some countries show majority support for capital punishment in principle, but support often falls when people are offered the alternative of life imprisonment without parole or are informed about the risk of wrongful convictions. The global trend is clear: each decade, more countries abandon the death penalty. Yet as long as terrible crimes occur, the question of how societies should respond to them will continue to divide opinion."
  ],
  "words": [
   {
    "en": "execution",
    "uz": "qatl"
   },
   {
    "en": "forgery",
    "uz": "qalbakilashtirish"
   },
   {
    "en": "rebellion",
    "uz": "qo‘zg‘olon"
   },
   {
    "en": "capital punishment",
    "uz": "o‘lim jazosi"
   },
   {
    "en": "abolish",
    "uz": "bekor qilmoq"
   },
   {
    "en": "abolition",
    "uz": "bekor qilinishi"
   },
   {
    "en": "life imprisonment",
    "uz": "umrbod qamoq"
   },
   {
    "en": "populous",
    "uz": "aholisi ko‘p"
   },
   {
    "en": "retribution",
    "uz": "qasos, jazo"
   },
   {
    "en": "incapacitation",
    "uz": "zararsizlantirish"
   },
   {
    "en": "deterrent",
    "uz": "qaytaruvchi (vosita)"
   },
   {
    "en": "absence",
    "uz": "yo‘qligi"
   },
   {
    "en": "severity",
    "uz": "og‘irlik"
   },
   {
    "en": "exonerate",
    "uz": "oqlamoq"
   },
   {
    "en": "death row",
    "uz": "o‘lim jazosini kutayotganlar"
   },
   {
    "en": "prosecution",
    "uz": "ayblov tomoni"
   },
   {
    "en": "misconduct",
    "uz": "noto‘g‘ri xatti-harakat"
   },
   {
    "en": "reverse",
    "uz": "bekor qilmoq, qaytarmoq"
   },
   {
    "en": "intellectual disability",
    "uz": "aqliy nogironlik"
   },
   {
    "en": "over-represented",
    "uz": "ortiqcha vakil bo‘lgan"
   },
   {
    "en": "appeal",
    "uz": "apellyatsiya"
   },
   {
    "en": "prohibition",
    "uz": "taqiq"
   },
   {
    "en": "inhuman",
    "uz": "g‘ayriinsoniy"
   },
   {
    "en": "contradictory",
    "uz": "qarama-qarshi"
   },
   {
    "en": "ultimate",
    "uz": "oliy, eng og‘ir"
   },
   {
    "en": "parole",
    "uz": "shartli ozod qilish"
   },
   {
    "en": "wrongful",
    "uz": "noto‘g‘ri, adolatsiz"
   },
   {
    "en": "abandon",
    "uz": "voz kechmoq"
   }
  ],
  "marks": [
   {
    "f": "intellectual disabilities",
    "uz": "aqliy nogironlik",
    "en": "intellectual disability"
   },
   {
    "f": "capital punishment",
    "uz": "o‘lim jazosi",
    "en": "capital punishment"
   },
   {
    "f": "life imprisonment",
    "uz": "umrbod qamoq",
    "en": "life imprisonment"
   },
   {
    "f": "over-represented",
    "uz": "ortiqcha vakil bo‘lgan",
    "en": "over-represented"
   },
   {
    "f": "incapacitation",
    "uz": "zararsizlantirish",
    "en": "incapacitation"
   },
   {
    "f": "contradictory",
    "uz": "qarama-qarshi",
    "en": "contradictory"
   },
   {
    "f": "retribution",
    "uz": "qasos, jazo",
    "en": "retribution"
   },
   {
    "f": "prosecution",
    "uz": "ayblov tomoni",
    "en": "prosecution"
   },
   {
    "f": "prohibition",
    "uz": "taqiq",
    "en": "prohibition"
   },
   {
    "f": "exonerated",
    "uz": "oqlamoq",
    "en": "exonerate"
   },
   {
    "f": "misconduct",
    "uz": "noto‘g‘ri xatti-harakat",
    "en": "misconduct"
   },
   {
    "f": "execution",
    "uz": "qatl",
    "en": "execution"
   },
   {
    "f": "rebellion",
    "uz": "qo‘zg‘olon",
    "en": "rebellion"
   },
   {
    "f": "abolished",
    "uz": "bekor qilmoq",
    "en": "abolish"
   },
   {
    "f": "abolition",
    "uz": "bekor qilinishi",
    "en": "abolition"
   },
   {
    "f": "deterrent",
    "uz": "qaytaruvchi (vosita)",
    "en": "deterrent"
   },
   {
    "f": "death row",
    "uz": "o‘lim jazosini kutayotganlar",
    "en": "death row"
   },
   {
    "f": "populous",
    "uz": "aholisi ko‘p",
    "en": "populous"
   },
   {
    "f": "severity",
    "uz": "og‘irlik",
    "en": "severity"
   },
   {
    "f": "reversed",
    "uz": "bekor qilmoq, qaytarmoq",
    "en": "reverse"
   },
   {
    "f": "ultimate",
    "uz": "oliy, eng og‘ir",
    "en": "ultimate"
   },
   {
    "f": "wrongful",
    "uz": "noto‘g‘ri, adolatsiz",
    "en": "wrongful"
   },
   {
    "f": "forgery",
    "uz": "qalbakilashtirish",
    "en": "forgery"
   },
   {
    "f": "absence",
    "uz": "yo‘qligi",
    "en": "absence"
   },
   {
    "f": "appeals",
    "uz": "apellyatsiya",
    "en": "appeal"
   },
   {
    "f": "inhuman",
    "uz": "g‘ayriinsoniy",
    "en": "inhuman"
   },
   {
    "f": "abandon",
    "uz": "voz kechmoq",
    "en": "abandon"
   },
   {
    "f": "parole",
    "uz": "shartli ozod qilish",
    "en": "parole"
   }
  ],
  "ideas": [
   {
    "label": "Trend",
    "text": "more than two-thirds of countries have abolished the death penalty in law or practice; Uzbekistan (2008), Kazakhstan (2021)."
   },
   {
    "label": "For",
    "text": "retribution, deterrence, incapacitation."
   },
   {
    "label": "Against",
    "text": "weak evidence of deterrence (US National Research Council, 2012), nearly 200 US death row exonerations since 1973, unequal application, high cost, human rights."
   },
   {
    "label": "Public opinion",
    "text": "support falls when life without parole is offered or wrongful convictions are explained."
   }
  ],
  "gloss": {
   "for": "uchun",
   "most": "eng ko‘p; ko‘pchilik",
   "of": "…ning",
   "human": "inson",
   "history": "tarix",
   "execution": "qatl",
   "was": "edi",
   "a": "bitta, bir (artikl)",
   "common": "keng tarqalgan; odatiy",
   "punishment": "jazolash",
   "not": "emas",
   "only": "faqat",
   "murder": "qotillik",
   "but": "lekin",
   "crimes": "jinoyat",
   "such": "shunday",
   "as": "…dek; sifatida",
   "theft": "o‘g‘rilik",
   "forgery": "qalbakilashtirish",
   "or": "yoki",
   "rebellion": "qo‘zg‘olon",
   "over": "ustida; …dan ortiq",
   "the": "(aniq artikl)",
   "past": "o‘tmish",
   "century": "asr",
   "however": "biroq",
   "world": "dunyo",
   "has": "ega bo‘lmoq",
   "moved": "harakatlanmoq; ko‘chmoq",
   "steadily": "barqaror ravishda",
   "away": "uzoqqa",
   "from": "…dan",
   "capital": "poytaxt",
   "according": "(according to — …ga ko‘ra)",
   "to": "…ga",
   "amnesty": "Amnesty (xalqaro tashkilot)",
   "international": "xalqaro",
   "more": "ko‘proq",
   "than": "…dan (ko‘ra)",
   "two": "ikki",
   "thirds": "uchinchi",
   "world's": "dunyo",
   "countries": "mamlakat",
   "have": "ega bo‘lmoq",
   "now": "hozir",
   "abolished": "bekor qilmoq",
   "death": "o‘lim",
   "penalty": "jazo",
   "in": "…da, ichida",
   "law": "qonun",
   "practice": "amaliyot, mashq",
   "uzbekistan": "O‘zbekiston",
   "it": "u (narsa)",
   "january": "yanvar",
   "replacing": "almashtirmoq",
   "with": "bilan",
   "life": "hayot",
   "imprisonment": "qamoqqa olish",
   "long": "uzun; uzoq",
   "term": "muddat",
   "and": "va",
   "neighbouring": "qo‘shni",
   "kazakhstan": "Qozog‘iston",
   "completed": "tugatmoq, yakunlamoq",
   "its": "uning",
   "abolition": "bekor qilinishi",
   "yet": "hali; ammo",
   "remains": "qolmoq",
   "use": "ishlatmoq",
   "number": "raqam; son",
   "including": "o‘z ichiga olmoq",
   "some": "ba’zi; biroz",
   "populous": "aholisi ko‘p",
   "debate": "bahs, munozara",
   "continues": "davom etmoq",
   "case": "holat",
   "rests": "asoslanadi",
   "on": "…da, ustida",
   "several": "bir nechta",
   "arguments": "bahs, tortishuv",
   "first": "birinchi; avval",
   "is": "bo‘lmoq (…dir)",
   "retribution": "qasos, jazo",
   "belief": "ishonch",
   "that": "u; bu; …ki",
   "people": "odamlar",
   "who": "kim",
   "commit": "(jinoyat) sodir etmoq",
   "terrible": "qo‘rqinchli; juda yomon",
   "deliberate": "qasddan",
   "deserve": "loyiq bo‘lmoq",
   "severe": "og‘ir, jiddiy",
   "justice": "adolat",
   "requires": "talab qilmoq, zarur bo‘lmoq",
   "match": "mos kelmoq",
   "crime": "jinoyat",
   "victims": "jabrlanganlar",
   "families": "oila",
   "an": "bitta, bir (artikl)",
   "represents": "ifodalamoq; vakillik qilmoq",
   "being": "bo‘layotgan",
   "done": "qilingan",
   "second": "ikkinchi; soniya",
   "argument": "bahs, tortishuv",
   "deterrence": "qo‘rqitish orqali oldini olish",
   "supporters": "tarafdor",
   "claim": "da’vo qilmoq",
   "fear": "qo‘rquv; qo‘rqmoq",
   "will": "…adi (kelasi zamon)",
   "discourage": "ko‘nglini sovutmoq",
   "potential": "salohiyat",
   "murderers": "qotillar",
   "effectively": "samarali ravishda",
   "third": "uchinchi",
   "incapacitation": "zararsizlantirish",
   "executed": "qatl qilingan",
   "criminal": "jinoyatchi / jinoiy",
   "can": "…a olmoq",
   "never": "hech qachon",
   "harm": "zarar",
   "anyone": "har kim",
   "again": "yana",
   "opponents": "raqib",
   "respond": "javob bermoq; munosabat bildirmoq",
   "each": "har bir",
   "point": "nuqta; point out — ta’kidlamoq",
   "evidence": "dalil",
   "weak": "kuchsiz",
   "committee": "qo‘mita",
   "united": "birlashgan",
   "states": "shtat; davlat",
   "national": "milliy",
   "research": "tadqiqot",
   "council": "kengash",
   "reviewed": "taqriz, sharh",
   "decades": "o‘n yillik",
   "concluded": "xulosa qilmoq",
   "studies": "o‘qimoq; tadqiqot",
   "claiming": "da’vo qilmoq",
   "show": "ko‘rsatmoq",
   "deterrent": "qaytaruvchi (vosita)",
   "effect": "ta’sir, natija",
   "absence": "yo‘qligi",
   "one": "bir",
   "were": "edi",
   "fundamentally": "asosiy; fundamental",
   "flawed": "kamchilik; nuqson",
   "should": "…ishi kerak",
   "be": "bo‘lmoq (…dir)",
   "used": "ishlatmoq",
   "inform": "xabar bermoq",
   "policy": "siyosat; qoida",
   "comparisons": "taqqoslash",
   "between": "orasida",
   "american": "amerikalik",
   "without": "…siz",
   "shown": "ko‘rsatilgan",
   "reduces": "kamaytirmoq",
   "rates": "sur’at; tezlik",
   "criminologists": "kriminologlar",
   "suggest": "taklif qilmoq",
   "many": "ko‘p",
   "murders": "qotillik",
   "are": "bo‘lmoq (…dir)",
   "committed": "sodiq, bag‘ishlangan",
   "moments": "lahza; bir zum",
   "extreme": "o‘ta, keskin",
   "emotion": "his-tuyg‘u",
   "under": "ostida",
   "influence": "ta’sir",
   "drugs": "dori; giyohvand modda",
   "alcohol": "spirtli ichimlik",
   "by": "tomonidan; yonida",
   "do": "qilmoq",
   "expect": "kutmoq",
   "caught": "tutdi; yuqtirdi (kasallik)",
   "so": "shuning uchun; shunday",
   "severity": "og‘irlik",
   "plays": "o‘ynamoq",
   "little": "kichik; oz",
   "role": "rol; vazifa",
   "their": "ularning",
   "decisions": "qaror",
   "strongest": "kuchli",
   "against": "qarshi",
   "risk": "xavf ostiga qo‘ymoq / xavf, tavakkal",
   "executing": "qatl qilish",
   "innocent": "aybsiz",
   "no": "yo‘q; hech",
   "system": "tizim",
   "perfect": "mukammal",
   "nearly": "deyarli",
   "hundred": "yuz",
   "had": "ega edi",
   "been": "bo‘lgan",
   "sentenced": "gap",
   "later": "keyinroq",
   "exonerated": "oqlamoq",
   "since": "…dan beri",
   "sometimes": "ba’zan",
   "after": "keyin",
   "spending": "sarflamoq",
   "row": "qator",
   "often": "tez-tez",
   "thanks": "rahmat aytmoq",
   "dna": "DNK",
   "discovery": "kashfiyot",
   "police": "politsiya",
   "prosecution": "ayblov tomoni",
   "misconduct": "noto‘g‘ri xatti-harakat",
   "impossible": "imkonsiz",
   "know": "bilmoq",
   "how": "qanday; qancha",
   "may": "…ishi mumkin",
   "unlike": "...dan farqli o‘laroq",
   "cannot": "…a olmaydi",
   "reversed": "bekor qilmoq, qaytarmoq",
   "compensated": "kompensatsiya qilmoq",
   "critics": "tanqidchi",
   "also": "ham, shuningdek",
   "unequal": "teng emas",
   "application": "ariza",
   "found": "topdi",
   "poor": "kambag‘al",
   "members": "a’zo",
   "ethnic": "etnik; millatga oid",
   "minorities": "ozchilik",
   "intellectual": "intellektual",
   "disabilities": "nogironlik",
   "mental": "aqliy, ruhiy",
   "illness": "kasallik",
   "represented": "ifodalamoq; vakillik qilmoq",
   "among": "orasida",
   "those": "ular, o‘shalar",
   "because": "chunki",
   "they": "ular",
   "afford": "pul yetkazmoq (xarid uchun)",
   "good": "yaxshi",
   "lawyers": "advokat, yurist",
   "addition": "qo‘shimcha",
   "appeals": "apellyatsiya",
   "process": "jarayon",
   "which": "qaysi",
   "necessary": "zarur",
   "reduce": "kamaytirmoq",
   "errors": "xato",
   "makes": "qilmoq, yasamoq",
   "very": "juda",
   "expensive": "qimmat",
   "generally": "umuman olganda",
   "beyond": "narigi tomonida, ...dan tashqari",
   "these": "bular",
   "practical": "amaliy, foydali",
   "concerns": "tashvish; tashvishga solmoq",
   "lies": "joylashgan; yolg‘onlar",
   "moral": "axloqiy; axloq",
   "question": "savol",
   "about": "haqida; taxminan",
   "power": "kuch, hokimiyat",
   "state": "shtat; davlat",
   "argue": "bahslashmoq",
   "violates": "buzmoq (qonun, qoida)",
   "right": "to‘g‘ri; o‘ng",
   "prohibition": "taqiq",
   "cruel": "shafqatsiz",
   "inhuman": "g‘ayriinsoniy",
   "both": "ikkalasi",
   "recognised": "tanimoq",
   "rights": "huquqlar",
   "kills": "o‘ldirmoq",
   "killing": "o‘ldirmoq",
   "wrong": "noto‘g‘ri",
   "sends": "yubormoq",
   "contradictory": "qarama-qarshi",
   "message": "xabar",
   "reply": "javob bermoq",
   "already": "allaqachon",
   "uses": "ishlatmoq",
   "force": "majburlamoq",
   "ways": "yo‘l; usul",
   "protect": "himoya qilmoq",
   "citizens": "fuqaro",
   "society": "jamiyat",
   "ultimate": "oliy, eng og‘ir",
   "public": "jamoatchilik; ommaviy",
   "opinion": "fikr",
   "complex": "murakkab",
   "surveys": "so‘rovnoma / tadqiqot",
   "majority": "ko‘pchilik",
   "support": "qo‘llab- quvvatlamoq / qo‘llab-quvvatlash",
   "principle": "tamoyil",
   "falls": "yiqilmoq",
   "when": "qachon; …ganda",
   "offered": "taklif qilmoq",
   "alternative": "muqobil",
   "parole": "shartli ozod qilish",
   "informed": "xabar bermoq",
   "wrongful": "noto‘g‘ri, adolatsiz",
   "convictions": "aybdor deb topish",
   "global": "global, dunyo miqyosidagi",
   "trend": "tendensiya, moda",
   "clear": "aniq, tushunarli",
   "decade": "o‘n yillik",
   "abandon": "voz kechmoq",
   "occur": "yuz bermoq",
   "societies": "jamiyat",
   "them": "ularni",
   "continue": "davom etmoq",
   "divide": "bo‘lmoq"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Uzbekistan abolished the death penalty from 1 January 2008.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Kazakhstan completed its abolition in 2021.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "The National Research Council concluded that the death penalty clearly deters murder.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "In the United States, the death penalty is generally cheaper than life imprisonment.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Most countries that abolished the death penalty did so after 2000.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "Why do criminologists think the severity of punishment plays little role in many murders?",
    "options": [
     "Murderers do not know the law.",
     "Many murders happen in extreme emotion, under drugs or alcohol, or by people who do not expect to be caught.",
     "Prisons are too comfortable."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "When does public support for capital punishment often fall?",
    "options": [
     "when crime rises",
     "when people are offered life imprisonment without parole or told about wrongful convictions",
     "when executions are public"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "The belief that terrible crimes deserve the most severe punishment is called ___ .",
    "answer": "retribution"
   },
   {
    "type": "gap",
    "q": "Nearly two hundred people sentenced to death in the US have been ___ since 1973.",
    "answer": "exonerated"
   },
   {
    "type": "gap",
    "q": "Unlike imprisonment, an execution cannot be ___ .",
    "answer": "reversed"
   }
  ],
  "length": 623
 },
 {
  "n": 31,
  "week": 11,
  "topic": "Health",
  "title": "An ounce of prevention",
  "gapWords": 3,
  "text": [
   "In the early 1970s, the people of North Karelia, a rural region in eastern Finland, had one of the highest rates of death from heart disease in the world. Men in their forties and fifties were dying of heart attacks at alarming rates. The local diet was rich in butter, fatty meat and salt and poor in vegetables, and many men smoked heavily. In 1972, after local people petitioned the government for help, a public health project was launched with an ambitious aim: to change the lifestyle of an entire region.",
   "The North Karelia Project worked on many levels at once. Health workers organised education campaigns about diet and smoking, and community organisations, schools, workplaces and local media were involved. The project worked with food producers to develop lower-fat and lower-salt products, and with farmers to encourage the production of berries and vegetable oils instead of dairy fat. Shops promoted healthier options. Doctors and nurses were trained to measure blood pressure and cholesterol and to advise patients. Over time, the approach was extended across Finland and supported by national policies, including strict tobacco controls.",
   "The results were remarkable. Over the following decades, deaths from heart disease among working-age men in North Karelia fell by around eighty percent, and life expectancy rose significantly. Studies showed that most of the decline could be explained by falling levels of the main risk factors: cholesterol, blood pressure and smoking. The project became a model studied by public health experts around the world, demonstrating that changing the behaviour of whole populations can be more powerful than treating individuals after they become ill.",
   "The North Karelia story illustrates a principle that public health experts repeat often: prevention is better than cure. Many of the leading causes of death in the world today — heart disease, stroke, type 2 diabetes, many cancers and chronic lung disease — are strongly influenced by a small number of risk factors, including tobacco use, unhealthy diets, physical inactivity, harmful use of alcohol and air pollution. The World Health Organization estimates that a large proportion of premature deaths from these non-communicable diseases could be prevented.",
   "Yet health systems in most countries spend only a small fraction of their budgets on prevention — according to the OECD, typically less than five percent — while the vast majority goes on treating illness. There are several reasons for this imbalance. The benefits of prevention are often invisible: a heart attack that does not happen is not reported in the news. They also take years or decades to appear, while politicians and budgets work in much shorter cycles. Treatment, by contrast, produces visible results and has powerful supporters, including hospitals and pharmaceutical companies. And some preventive measures, such as taxes on tobacco or rules on food marketing, face opposition from industries whose profits are affected.",
   "Prevention can take different forms. Primary prevention aims to stop disease from developing at all, for example through vaccination, clean water, tobacco control or healthier environments. Secondary prevention aims to detect diseases early, when they are easier to treat, through screening programmes such as blood pressure checks or cancer screening. Tertiary prevention aims to reduce the impact of an existing disease, for example through rehabilitation after a heart attack.",
   "Tobacco control is perhaps the clearest global example of successful primary prevention. The WHO Framework Convention on Tobacco Control, which came into force in 2005, has been ratified by most countries in the world. Measures such as high taxes, bans on advertising, smoke-free public places and graphic warnings on packets have helped to reduce smoking rates in many countries.",
   "In Uzbekistan and across Central Asia, where heart disease is a leading cause of death, the lessons of North Karelia are highly relevant. Reducing salt intake, encouraging physical activity, controlling blood pressure and discouraging smoking could save many lives at relatively low cost. As the old saying goes, an ounce of prevention is worth a pound of cure."
  ],
  "words": [
   {
    "en": "ounce",
    "uz": "unsiya (o‘lchov birligi)"
   },
   {
    "en": "prevention",
    "uz": "oldini olish"
   },
   {
    "en": "petition",
    "uz": "iltimosnoma bilan murojaat qilmoq"
   },
   {
    "en": "cholesterol",
    "uz": "xolesterin"
   },
   {
    "en": "blood pressure",
    "uz": "qon bosimi"
   },
   {
    "en": "life expectancy",
    "uz": "umr ko‘rish davomiyligi"
   },
   {
    "en": "risk factor",
    "uz": "xavf omili"
   },
   {
    "en": "inactivity",
    "uz": "kamharakatlik"
   },
   {
    "en": "non-communicable disease",
    "uz": "yuqumli bo‘lmagan kasallik"
   },
   {
    "en": "imbalance",
    "uz": "nomutanosiblik"
   },
   {
    "en": "pharmaceutical",
    "uz": "farmatsevtika"
   },
   {
    "en": "preventive",
    "uz": "profilaktik"
   },
   {
    "en": "primary prevention",
    "uz": "birlamchi profilaktika"
   },
   {
    "en": "screening",
    "uz": "skrining (tekshiruv)"
   },
   {
    "en": "tertiary",
    "uz": "uchlamchi"
   },
   {
    "en": "convention",
    "uz": "konvensiya"
   },
   {
    "en": "smoke-free",
    "uz": "chekilmaydigan"
   },
   {
    "en": "graphic",
    "uz": "yaqqol, dahshatli (tasvir)"
   },
   {
    "en": "intake",
    "uz": "iste’mol miqdori"
   },
   {
    "en": "pound",
    "uz": "funt (o‘lchov birligi)"
   }
  ],
  "marks": [
   {
    "f": "non-communicable diseases",
    "uz": "yuqumli bo‘lmagan kasallik",
    "en": "non-communicable disease"
   },
   {
    "f": "primary prevention",
    "uz": "birlamchi profilaktika",
    "en": "primary prevention"
   },
   {
    "f": "life expectancy",
    "uz": "umr ko‘rish davomiyligi",
    "en": "life expectancy"
   },
   {
    "f": "blood pressure",
    "uz": "qon bosimi",
    "en": "blood pressure"
   },
   {
    "f": "pharmaceutical",
    "uz": "farmatsevtika",
    "en": "pharmaceutical"
   },
   {
    "f": "risk factors",
    "uz": "xavf omili",
    "en": "risk factor"
   },
   {
    "f": "cholesterol",
    "uz": "xolesterin",
    "en": "cholesterol"
   },
   {
    "f": "prevention",
    "uz": "oldini olish",
    "en": "prevention"
   },
   {
    "f": "petitioned",
    "uz": "iltimosnoma bilan murojaat qilmoq",
    "en": "petition"
   },
   {
    "f": "inactivity",
    "uz": "kamharakatlik",
    "en": "inactivity"
   },
   {
    "f": "preventive",
    "uz": "profilaktik",
    "en": "preventive"
   },
   {
    "f": "convention",
    "uz": "konvensiya",
    "en": "convention"
   },
   {
    "f": "smoke-free",
    "uz": "chekilmaydigan",
    "en": "smoke-free"
   },
   {
    "f": "imbalance",
    "uz": "nomutanosiblik",
    "en": "imbalance"
   },
   {
    "f": "screening",
    "uz": "skrining (tekshiruv)",
    "en": "screening"
   },
   {
    "f": "tertiary",
    "uz": "uchlamchi",
    "en": "tertiary"
   },
   {
    "f": "graphic",
    "uz": "yaqqol, dahshatli (tasvir)",
    "en": "graphic"
   },
   {
    "f": "intake",
    "uz": "iste’mol miqdori",
    "en": "intake"
   },
   {
    "f": "ounce",
    "uz": "unsiya (o‘lchov birligi)",
    "en": "ounce"
   },
   {
    "f": "pound",
    "uz": "funt (o‘lchov birligi)",
    "en": "pound"
   }
  ],
  "ideas": [
   {
    "label": "Example",
    "text": "North Karelia (1972) — community campaigns, food industry and farmers, trained health workers; heart disease deaths among working-age men fell by about 80%."
   },
   {
    "label": "Principle",
    "text": "most leading causes of death come from a few risk factors — tobacco, diet, inactivity, alcohol, air pollution."
   },
   {
    "label": "Imbalance",
    "text": "less than 5% of health budgets on prevention; benefits invisible and slow; opposition from industries."
   },
   {
    "label": "Types and lessons",
    "text": "primary, secondary, tertiary prevention; the WHO tobacco convention (2005); salt, activity, blood pressure and smoking in Central Asia."
   }
  ],
  "gloss": {
   "in": "…da, ichida",
   "the": "(aniq artikl)",
   "early": "erta",
   "s": "(1990s — 1990-yillar)",
   "people": "odamlar",
   "of": "…ning",
   "north": "shimol",
   "karelia": "Kareliya",
   "a": "bitta, bir (artikl)",
   "rural": "qishloqqa oid",
   "region": "hudud, mintaqa",
   "eastern": "sharqiy",
   "finland": "Finlandiya",
   "had": "ega edi",
   "one": "bir",
   "highest": "baland",
   "rates": "sur’at; tezlik",
   "death": "o‘lim",
   "from": "…dan",
   "heart": "yurak",
   "disease": "kasallik (tibbiy)",
   "world": "dunyo",
   "men": "erkaklar",
   "their": "ularning",
   "forties": "qirq",
   "and": "va",
   "fifties": "ellik",
   "were": "edi",
   "dying": "o‘layotgan",
   "attacks": "hujum qilmoq",
   "at": "…da",
   "alarming": "xavotirli",
   "local": "mahalliy",
   "diet": "ovqatlanish tartibi; parhez",
   "was": "edi",
   "rich": "boy",
   "butter": "sariyog‘",
   "fatty": "yog‘li",
   "meat": "go‘sht",
   "salt": "tuz",
   "poor": "kambag‘al",
   "vegetables": "sabzavot",
   "many": "ko‘p",
   "smoked": "chekkan",
   "heavily": "og‘ir",
   "after": "keyin",
   "petitioned": "iltimosnoma bilan murojaat qilmoq",
   "government": "hukumat",
   "for": "uchun",
   "help": "yordam bermoq; yordam",
   "public": "jamoatchilik; ommaviy",
   "health": "sog‘liq",
   "project": "loyiha",
   "launched": "ishga tushirmoq",
   "with": "bilan",
   "an": "bitta, bir (artikl)",
   "ambitious": "ambitsiyali",
   "aim": "maqsad",
   "to": "…ga",
   "change": "o‘zgarmoq; o‘zgarish",
   "lifestyle": "turmush tarzi",
   "entire": "butun",
   "worked": "ishlamoq; ish",
   "on": "…da, ustida",
   "levels": "daraja",
   "once": "bir marta",
   "workers": "ishchi",
   "organised": "tashkil qilmoq",
   "education": "ta’lim",
   "campaigns": "kampaniya, harakat",
   "about": "haqida; taxminan",
   "smoking": "chekish",
   "community": "jamoa, hamjamiyat",
   "organisations": "tashkilot",
   "schools": "maktab",
   "workplaces": "ish joyi",
   "media": "ommaviy axborot vositalari",
   "involved": "o‘z ichiga olmoq, jalb qilmoq",
   "food": "ovqat",
   "producers": "ishlab chiqaruvchi",
   "develop": "rivojlanmoq",
   "lower": "pasaytirmoq; pastki",
   "fat": "yog‘",
   "products": "mahsulotlar",
   "farmers": "dehqon",
   "encourage": "rag‘batlantirmoq",
   "production": "ishlab chiqarish",
   "berries": "rezavor meva",
   "vegetable": "sabzavot",
   "oils": "neft; yog‘",
   "instead": "o‘rniga",
   "dairy": "qishloq xo‘jaligiga oid sut mahsulotlari",
   "shops": "do‘kon",
   "promoted": "targ‘ib qilmoq; lavozimini oshirmoq",
   "healthier": "sog‘lom",
   "options": "variant; tanlov",
   "doctors": "shifokor",
   "nurses": "hamshira",
   "trained": "poyezd",
   "measure": "o‘lchamoq",
   "blood": "qon",
   "pressure": "bosim, stress",
   "cholesterol": "xolesterin",
   "advise": "maslahat bermoq",
   "patients": "bemorlar",
   "over": "ustida; …dan ortiq",
   "time": "vaqt; marta",
   "approach": "yaqinlashmoq",
   "extended": "uzaytirmoq",
   "across": "bo‘ylab",
   "supported": "qo‘llab- quvvatlamoq / qo‘llab-quvvatlash",
   "by": "tomonidan; yonida",
   "national": "milliy",
   "policies": "siyosat; qoida",
   "including": "o‘z ichiga olmoq",
   "strict": "qat’iy",
   "tobacco": "tamaki",
   "controls": "nazorat",
   "results": "natijalar",
   "remarkable": "ajoyib, e’tiborli",
   "following": "...dan keyin (rasmiy)",
   "decades": "o‘n yillik",
   "deaths": "o‘lim",
   "among": "orasida",
   "working": "ishlamoq; ish",
   "age": "yosh",
   "fell": "tushdi, kamaydi",
   "around": "atrofida",
   "eighty": "sakson",
   "percent": "foiz",
   "life": "hayot",
   "expectancy": "davomiylik (kutilgan)",
   "rose": "ko‘tarildi, oshdi",
   "significantly": "sezilarli darajada",
   "studies": "o‘qimoq; tadqiqot",
   "showed": "ko‘rsatmoq",
   "that": "u; bu; …ki",
   "most": "eng ko‘p; ko‘pchilik",
   "decline": "pasaymoq; rad etmoq",
   "could": "…a olardi",
   "be": "bo‘lmoq (…dir)",
   "explained": "tushuntirmoq",
   "falling": "yiqilmoq",
   "main": "asosiy",
   "risk": "xavf ostiga qo‘ymoq / xavf, tavakkal",
   "factors": "omil",
   "became": "bo‘lib qoldi",
   "model": "model, nusxa",
   "studied": "o‘qimoq; tadqiqot",
   "experts": "mutaxassis",
   "demonstrating": "namoyish qilmoq",
   "changing": "o‘zgarmoq; o‘zgarish",
   "behaviour": "xulq-atvor",
   "whole": "butun",
   "populations": "aholi",
   "can": "…a olmoq",
   "more": "ko‘proq",
   "powerful": "kuchli",
   "than": "…dan (ko‘ra)",
   "treating": "davolamoq",
   "individuals": "alohida shaxs",
   "they": "ular",
   "become": "bo‘lib qolmoq",
   "ill": "kasal",
   "story": "hikoya",
   "illustrates": "tasvirlamoq, misol bilan tushuntirmoq",
   "principle": "tamoyil",
   "repeat": "takrorlamoq",
   "often": "tez-tez",
   "prevention": "oldini olish",
   "is": "bo‘lmoq (…dir)",
   "better": "yaxshiroq",
   "cure": "davolamoq / davo",
   "leading": "olib kelmoq (lead to — …ga olib kelmoq)",
   "causes": "sabab bo‘lmoq / sabab",
   "today": "bugun",
   "stroke": "insult/zarba",
   "type": "tur",
   "diabetes": "qandli diabet",
   "cancers": "saraton",
   "chronic": "surunkali, uzoq davom etuvchi",
   "lung": "o‘pka",
   "are": "bo‘lmoq (…dir)",
   "strongly": "kuchli",
   "influenced": "ta’sir",
   "small": "kichik",
   "number": "raqam; son",
   "use": "ishlatmoq",
   "unhealthy": "nosog‘lom",
   "diets": "ovqatlanish tartibi; parhez",
   "physical": "jismoniy, moddiy",
   "inactivity": "kamharakatlik",
   "harmful": "zararli",
   "alcohol": "spirtli ichimlik",
   "air": "havo",
   "pollution": "ifloslanish",
   "organization": "tashkilot",
   "estimates": "taxmin qilmoq, baholamoq",
   "large": "katta",
   "proportion": "nisbat, ulush",
   "premature": "muddatidan oldingi; erta",
   "these": "bular",
   "non": "no-, -siz",
   "communicable": "yuqumli",
   "diseases": "kasallik (tibbiy)",
   "prevented": "oldini olmoq",
   "yet": "hali; ammo",
   "systems": "tizim",
   "countries": "mamlakat",
   "spend": "sarflamoq",
   "only": "faqat",
   "fraction": "ulush",
   "budgets": "byudjet, sarf-xarajat",
   "according": "(according to — …ga ko‘ra)",
   "oecd": "IHTT (OECD)",
   "typically": "odatiy, tipik",
   "less": "kamroq",
   "five": "besh",
   "while": "…ayotganda",
   "vast": "ulkan; keng",
   "majority": "ko‘pchilik",
   "goes": "bormoq",
   "illness": "kasallik",
   "there": "u yerda; (there is/are) bor",
   "several": "bir nechta",
   "reasons": "sabab",
   "this": "bu",
   "imbalance": "nomutanosiblik",
   "benefits": "foyda ko‘rmoq / foyda",
   "invisible": "ko‘rinmas",
   "attack": "hujum qilmoq",
   "does": "qilmoq",
   "not": "emas",
   "happen": "sodir bo‘lmoq",
   "reported": "xabar bermoq",
   "news": "yangilik",
   "also": "ham, shuningdek",
   "take": "olmoq",
   "years": "yil",
   "or": "yoki",
   "appear": "ko‘rinmoq",
   "politicians": "siyosatchi",
   "work": "ishlamoq; ish",
   "much": "ko‘p",
   "shorter": "qisqa",
   "cycles": "velosiped haydamoq",
   "treatment": "davolash",
   "contrast": "qarama-qarshilik; farq",
   "produces": "ishlab chiqarmoq",
   "visible": "ko‘rinadigan",
   "has": "ega bo‘lmoq",
   "supporters": "tarafdor",
   "hospitals": "kasalxona",
   "pharmaceutical": "farmatsevtika",
   "companies": "kompaniya",
   "some": "ba’zi; biroz",
   "preventive": "profilaktik",
   "measures": "o‘lchamoq",
   "such": "shunday",
   "as": "…dek; sifatida",
   "taxes": "soliq solmoq / soliq",
   "rules": "qoida",
   "marketing": "marketing",
   "face": "yuz; duch kelmoq",
   "opposition": "qarshilik",
   "industries": "sanoat, soha",
   "whose": "kimning",
   "profits": "foyda",
   "affected": "ta’sir qilgan; zarar ko‘rgan",
   "different": "turli; farqli",
   "forms": "shakl; tur",
   "primary": "boshlang‘ich",
   "aims": "maqsad",
   "stop": "to‘xtatmoq; to‘xtamoq",
   "developing": "rivojlanayotgan",
   "all": "hamma, barcha",
   "example": "misol",
   "through": "orqali",
   "vaccination": "emlash",
   "clean": "toza; tozalamoq",
   "water": "suv",
   "control": "nazorat",
   "environments": "atrof-muhit",
   "secondary": "o‘rta (ta’lim)",
   "detect": "aniqlamoq",
   "when": "qachon; …ganda",
   "easier": "oson",
   "treat": "davolamoq",
   "screening": "skrining (tekshiruv)",
   "programmes": "dasturlamoq / dastur",
   "checks": "tekshirmoq",
   "cancer": "saraton",
   "tertiary": "uchlamchi",
   "reduce": "kamaytirmoq",
   "impact": "ta’sir",
   "existing": "mavjud bo‘lmoq",
   "rehabilitation": "qayta tarbiyalash; reabilitatsiya",
   "perhaps": "ehtimol",
   "clearest": "aniq, tushunarli",
   "global": "global, dunyo miqyosidagi",
   "successful": "muvaffaqiyatli",
   "who": "kim",
   "framework": "tuzilma, asos",
   "convention": "konvensiya",
   "which": "qaysi",
   "came": "keldi",
   "into": "ichiga",
   "force": "majburlamoq",
   "been": "bo‘lgan",
   "ratified": "tasdiqlamoq, ratifikatsiya qilmoq",
   "high": "baland",
   "bans": "taqiqlamoq",
   "advertising": "reklama sohasi",
   "smoke": "tutun",
   "free": "bepul; bo‘sh",
   "places": "joy",
   "graphic": "yaqqol, dahshatli (tasvir)",
   "warnings": "ogohlantirishlar",
   "packets": "paket, quti",
   "have": "ega bo‘lmoq",
   "helped": "yordam bermoq; yordam",
   "uzbekistan": "O‘zbekiston",
   "central": "markaziy",
   "asia": "Osiyo",
   "where": "qayerda",
   "cause": "sabab bo‘lmoq / sabab",
   "lessons": "dars",
   "highly": "baland",
   "relevant": "tegishli, ahamiyatli",
   "reducing": "kamaytirmoq",
   "intake": "iste’mol miqdori",
   "encouraging": "rag‘batlantirmoq",
   "activity": "faoliyat, mashg‘ulot",
   "controlling": "nazorat",
   "discouraging": "ko‘nglini sovutmoq",
   "save": "tejamoq; qutqarmoq",
   "lives": "hayot",
   "relatively": "nisbatan",
   "low": "past",
   "cost": "turmoq (narxda) / narx",
   "old": "eski; qari",
   "saying": "aytmoq",
   "ounce": "unsiya (o‘lchov birligi)",
   "worth": "arziydigan",
   "pound": "funt (o‘lchov birligi)"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "The North Karelia Project was launched in 1972.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "The project focused only on treating patients in hospitals.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Deaths from heart disease among working-age men in North Karelia fell by around eighty percent.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Most health systems spend more than half of their budgets on prevention.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Smoking rates in Uzbekistan have fallen since 2005.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "Why is prevention often underfunded?",
    "options": [
     "It is more expensive than treatment.",
     "Its benefits are invisible and slow to appear, and some industries oppose it.",
     "Doctors do not believe in it."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What is secondary prevention?",
    "options": [
     "stopping disease from developing at all",
     "detecting diseases early through screening",
     "rehabilitation after a heart attack"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "The project worked with farmers to encourage the production of berries and vegetable ___ .",
    "answer": "oils"
   },
   {
    "type": "gap",
    "q": "Diseases such as heart disease and diabetes are called non-___ diseases.",
    "answer": "communicable"
   },
   {
    "type": "gap",
    "q": "The WHO Framework Convention on Tobacco Control came into force in ___ .",
    "answer": "2005"
   }
  ],
  "length": 653
 },
 {
  "n": 32,
  "week": 11,
  "topic": "Education",
  "title": "Learning a trade",
  "gapWords": 3,
  "text": [
   "In many societies, going to university is seen as the natural route to a successful career, while vocational education — training for a specific trade or occupation, such as electrician, mechanic, chef or nurse — is often regarded as a second-best option for students who did not do well at school. Yet some of the world's most successful economies take a very different view, and growing numbers of economists and employers argue that the prestige gap between academic and vocational education is both unfair and economically damaging.",
   "Germany and Switzerland are the best-known examples of strong vocational systems. In their \"dual system\", young people typically spend part of the week at a vocational school and the rest working in a company as apprentices, earning a wage while they learn. Apprenticeships usually last two to four years and lead to nationally recognised qualifications in hundreds of occupations, from banking and IT to plumbing and hotel management. In Switzerland, around two-thirds of young people choose a vocational path after compulsory schooling, and many later continue to higher professional education or even university. Employers play a central role: they help design training programmes, assess apprentices and often hire them after they qualify.",
   "The benefits are visible in the labour market. Countries with strong apprenticeship systems tend to have low youth unemployment, because young people gain experience and contacts with employers while still in training, and the transition from education to work is smoother. Employers, for their part, gain workers whose skills match their needs. Because training combines theory and practice, it can also suit students who learn better through doing than through purely academic study.",
   "In contrast, in many countries, the expansion of university education has produced a different set of problems. A significant proportion of graduates work in jobs that do not require a degree, while employers report shortages of skilled technicians, builders, electricians and care workers. Graduates may finish their studies with debts and without practical experience, while some trades offer good wages, job security and the possibility of starting a business. Demand for many skilled trades is likely to grow, for example in installing solar panels, heat pumps and electric vehicle charging points, as countries move towards cleaner energy.",
   "Why, then, does vocational education still suffer from low prestige in many places? Part of the reason is history and culture: in many societies, office work and academic titles have long been associated with higher social status than manual work. In some countries, vocational schools have been underfunded and poorly connected to employers, so that their qualifications have little value in the labour market. And once students enter a vocational track, it can be difficult to switch to an academic route later, which makes families reluctant to choose it.",
   "Reformers suggest several solutions. Vocational programmes need strong links with employers, so that training reflects real needs and leads to jobs. Qualifications should be clearly recognised and allow progression to higher levels, including university, so that choosing a trade does not close any doors. Career guidance in schools should present vocational options fairly, with accurate information about wages and prospects. Public campaigns and competitions such as WorldSkills, an international championship in which young people compete in trades from welding to web development, can help to raise the status of skilled work.",
   "Uzbekistan has reorganised its system of vocational schools and colleges in recent years, creating new types of institutions and short training courses intended to teach skills in demand, and many young people also seek skills that allow them to work abroad. The challenge, as in many countries, is to ensure that training is of high quality, connected to employers and respected by society.",
   "Ultimately, a modern economy needs both academic and practical skills. As many advocates of vocational education put it, the goal should not be to send everyone to university, but to give every young person a valuable route to a meaningful career."
  ],
  "words": [
   {
    "en": "trade",
    "uz": "kasb, hunar"
   },
   {
    "en": "vocational education",
    "uz": "kasbiy ta’lim"
   },
   {
    "en": "occupation",
    "uz": "kasb"
   },
   {
    "en": "electrician",
    "uz": "elektrik"
   },
   {
    "en": "mechanic",
    "uz": "mexanik"
   },
   {
    "en": "chef",
    "uz": "oshpaz"
   },
   {
    "en": "second-best",
    "uz": "ikkinchi darajali"
   },
   {
    "en": "prestige",
    "uz": "nufuz"
   },
   {
    "en": "dual system",
    "uz": "dual tizim (o‘qish va ish birga)"
   },
   {
    "en": "apprentice",
    "uz": "shogird"
   },
   {
    "en": "apprenticeship",
    "uz": "shogirdlik (amaliy o‘qish)"
   },
   {
    "en": "qualification",
    "uz": "malaka"
   },
   {
    "en": "plumbing",
    "uz": "santexnika"
   },
   {
    "en": "qualify",
    "uz": "malaka olmoq"
   },
   {
    "en": "transition",
    "uz": "o‘tish"
   },
   {
    "en": "heat pump",
    "uz": "issiqlik nasosi"
   },
   {
    "en": "charging point",
    "uz": "quvvatlash nuqtasi"
   },
   {
    "en": "status",
    "uz": "maqom"
   },
   {
    "en": "manual work",
    "uz": "qo‘l mehnati"
   },
   {
    "en": "underfunded",
    "uz": "yetarli moliyalashtirilmagan"
   },
   {
    "en": "track",
    "uz": "yo‘nalish"
   },
   {
    "en": "reluctant",
    "uz": "istamaydigan"
   },
   {
    "en": "progression",
    "uz": "rivojlanish, yuqoriga o‘tish"
   },
   {
    "en": "career guidance",
    "uz": "kasbga yo‘naltirish"
   },
   {
    "en": "championship",
    "uz": "chempionat"
   },
   {
    "en": "welding",
    "uz": "payvandlash"
   },
   {
    "en": "advocate",
    "uz": "tarafdor"
   }
  ],
  "marks": [
   {
    "f": "vocational education",
    "uz": "kasbiy ta’lim",
    "en": "vocational education"
   },
   {
    "f": "apprenticeships",
    "uz": "shogirdlik (amaliy o‘qish)",
    "en": "apprenticeship"
   },
   {
    "f": "charging points",
    "uz": "quvvatlash nuqtasi",
    "en": "charging point"
   },
   {
    "f": "career guidance",
    "uz": "kasbga yo‘naltirish",
    "en": "career guidance"
   },
   {
    "f": "apprenticeship",
    "uz": "shogirdlik (amaliy o‘qish)",
    "en": "apprenticeship"
   },
   {
    "f": "qualifications",
    "uz": "malaka",
    "en": "qualification"
   },
   {
    "f": "electricians",
    "uz": "elektrik",
    "en": "electrician"
   },
   {
    "f": "championship",
    "uz": "chempionat",
    "en": "championship"
   },
   {
    "f": "occupations",
    "uz": "kasb",
    "en": "occupation"
   },
   {
    "f": "electrician",
    "uz": "elektrik",
    "en": "electrician"
   },
   {
    "f": "second-best",
    "uz": "ikkinchi darajali",
    "en": "second-best"
   },
   {
    "f": "dual system",
    "uz": "dual tizim (o‘qish va ish birga)",
    "en": "dual system"
   },
   {
    "f": "apprentices",
    "uz": "shogird",
    "en": "apprentice"
   },
   {
    "f": "manual work",
    "uz": "qo‘l mehnati",
    "en": "manual work"
   },
   {
    "f": "underfunded",
    "uz": "yetarli moliyalashtirilmagan",
    "en": "underfunded"
   },
   {
    "f": "progression",
    "uz": "rivojlanish, yuqoriga o‘tish",
    "en": "progression"
   },
   {
    "f": "occupation",
    "uz": "kasb",
    "en": "occupation"
   },
   {
    "f": "transition",
    "uz": "o‘tish",
    "en": "transition"
   },
   {
    "f": "heat pumps",
    "uz": "issiqlik nasosi",
    "en": "heat pump"
   },
   {
    "f": "reluctant",
    "uz": "istamaydigan",
    "en": "reluctant"
   },
   {
    "f": "advocates",
    "uz": "tarafdor",
    "en": "advocate"
   },
   {
    "f": "mechanic",
    "uz": "mexanik",
    "en": "mechanic"
   },
   {
    "f": "prestige",
    "uz": "nufuz",
    "en": "prestige"
   },
   {
    "f": "plumbing",
    "uz": "santexnika",
    "en": "plumbing"
   },
   {
    "f": "qualify",
    "uz": "malaka olmoq",
    "en": "qualify"
   },
   {
    "f": "welding",
    "uz": "payvandlash",
    "en": "welding"
   },
   {
    "f": "trades",
    "uz": "kasb, hunar",
    "en": "trade"
   },
   {
    "f": "status",
    "uz": "maqom",
    "en": "status"
   },
   {
    "f": "trade",
    "uz": "kasb, hunar",
    "en": "trade"
   },
   {
    "f": "track",
    "uz": "yo‘nalish",
    "en": "track"
   },
   {
    "f": "chef",
    "uz": "oshpaz",
    "en": "chef"
   }
  ],
  "ideas": [
   {
    "label": "Problem",
    "text": "vocational education is often seen as second-best; a prestige gap."
   },
   {
    "label": "Model",
    "text": "the dual system in Germany and Switzerland (about two-thirds of Swiss young people) — school plus paid apprenticeship; employers involved."
   },
   {
    "label": "Benefits",
    "text": "low youth unemployment, smooth transitions, skills that match needs; graduates in non-graduate jobs; growing green trades."
   },
   {
    "label": "Solutions",
    "text": "employer links, recognised qualifications with progression, fair career guidance, WorldSkills; Uzbekistan's reforms; every young person needs a valuable route."
   }
  ],
  "gloss": {
   "in": "…da, ichida",
   "many": "ko‘p",
   "societies": "jamiyat",
   "going": "borayotgan",
   "to": "…ga",
   "university": "universitet",
   "is": "bo‘lmoq (…dir)",
   "seen": "ko‘rilgan",
   "as": "…dek; sifatida",
   "the": "(aniq artikl)",
   "natural": "tabiiy",
   "route": "marshrut",
   "a": "bitta, bir (artikl)",
   "successful": "muvaffaqiyatli",
   "career": "karyera, kasb",
   "while": "…ayotganda",
   "vocational": "kasbiy, kasb-hunar",
   "education": "ta’lim",
   "training": "poyezd",
   "for": "uchun",
   "specific": "aniq; muayyan",
   "trade": "kasb, hunar",
   "or": "yoki",
   "occupation": "kasb",
   "such": "shunday",
   "electrician": "elektrik",
   "mechanic": "mexanik",
   "chef": "oshpaz",
   "nurse": "hamshira",
   "often": "tez-tez",
   "regarded": "hisoblamoq",
   "second": "ikkinchi; soniya",
   "best": "eng yaxshi",
   "option": "variant; tanlov",
   "students": "o‘quvchi, talaba",
   "who": "kim",
   "did": "qildi",
   "not": "emas",
   "do": "qilmoq",
   "well": "yaxshi",
   "at": "…da",
   "school": "maktab",
   "yet": "hali; ammo",
   "some": "ba’zi; biroz",
   "of": "…ning",
   "world's": "dunyo",
   "most": "eng ko‘p; ko‘pchilik",
   "economies": "iqtisodiyot",
   "take": "olmoq",
   "very": "juda",
   "different": "turli; farqli",
   "view": "manzara",
   "and": "va",
   "growing": "o‘smoq",
   "numbers": "raqam; son",
   "economists": "iqtisodchi",
   "employers": "ish beruvchi",
   "argue": "bahslashmoq",
   "that": "u; bu; …ki",
   "prestige": "nufuz",
   "gap": "farq, tafovut",
   "between": "orasida",
   "academic": "akademik; ta’limga oid",
   "both": "ikkalasi",
   "unfair": "adolatsiz",
   "economically": "iqtisodiy jihatdan",
   "damaging": "zarar",
   "germany": "Germaniya",
   "switzerland": "Shveytsariya",
   "are": "bo‘lmoq (…dir)",
   "known": "ma’lum, taniqli",
   "examples": "misol",
   "strong": "kuchli",
   "systems": "tizim",
   "their": "ularning",
   "dual": "ikki tomonlama; qo‘sh",
   "system": "tizim",
   "young": "yosh",
   "people": "odamlar",
   "typically": "odatiy, tipik",
   "spend": "sarflamoq",
   "part": "qism",
   "week": "hafta",
   "rest": "dam; qolgan qism",
   "working": "ishlamoq; ish",
   "company": "kompaniya",
   "apprentices": "shogird",
   "earning": "pul topmoq",
   "wage": "ish haqi",
   "they": "ular",
   "learn": "o‘rganmoq",
   "apprenticeships": "shogirdlik (amaliy o‘qish)",
   "usually": "odatda",
   "last": "oxirgi",
   "two": "ikki",
   "four": "to‘rt",
   "years": "yil",
   "lead": "olib kelmoq (lead to — …ga olib kelmoq)",
   "nationally": "milliy",
   "recognised": "tanimoq",
   "qualifications": "malaka",
   "hundreds": "yuz",
   "occupations": "kasb",
   "from": "…dan",
   "banking": "bank ishi",
   "it": "u (narsa)",
   "plumbing": "santexnika",
   "hotel": "mehmonxona",
   "management": "boshqaruv",
   "around": "atrofida",
   "thirds": "uchinchi",
   "choose": "tanlamoq",
   "path": "so‘qmoq, yo‘l",
   "after": "keyin",
   "compulsory": "majburiy",
   "schooling": "maktab ta’limi",
   "later": "keyinroq",
   "continue": "davom etmoq",
   "higher": "baland",
   "professional": "professional, kasbiy",
   "even": "hatto",
   "play": "o‘ynamoq",
   "central": "markaziy",
   "role": "rol; vazifa",
   "help": "yordam bermoq; yordam",
   "design": "loyihalashtirmoq / dizayn",
   "programmes": "dasturlamoq / dastur",
   "assess": "baholamoq",
   "hire": "ishga olmoq",
   "them": "ularni",
   "qualify": "malaka olmoq",
   "benefits": "foyda ko‘rmoq / foyda",
   "visible": "ko‘rinadigan",
   "labour": "mehnat, ishchilar",
   "market": "bozor",
   "countries": "mamlakat",
   "with": "bilan",
   "apprenticeship": "shogirdlik (amaliy o‘qish)",
   "tend": "moyil bo‘lmoq",
   "have": "ega bo‘lmoq",
   "low": "past",
   "youth": "yoshlik, yoshlar",
   "unemployment": "ishsizlik",
   "because": "chunki",
   "gain": "qo‘lga kiritmoq",
   "experience": "boshdan kechirmoq / tajriba",
   "contacts": "bog‘lanmoq / aloqa",
   "still": "hali ham",
   "transition": "o‘tish",
   "work": "ishlamoq; ish",
   "smoother": "silliq",
   "workers": "ishchi",
   "whose": "kimning",
   "skills": "mahorat, ko‘nikma",
   "match": "mos kelmoq",
   "needs": "kerak bo‘lmoq",
   "combines": "birlashtirmoq",
   "theory": "nazariya",
   "practice": "amaliyot, mashq",
   "can": "…a olmoq",
   "also": "ham, shuningdek",
   "suit": "mos kelmoq",
   "better": "yaxshiroq",
   "through": "orqali",
   "doing": "qilayotgan",
   "than": "…dan (ko‘ra)",
   "purely": "sof",
   "study": "o‘qimoq; tadqiqot",
   "contrast": "qarama-qarshilik; farq",
   "expansion": "kengayish",
   "has": "ega bo‘lmoq",
   "produced": "ishlab chiqarmoq",
   "set": "qo‘ymoq; to‘plam",
   "problems": "muammo",
   "significant": "muhim, sezilarli",
   "proportion": "nisbat, ulush",
   "graduates": "bitiruvchilar",
   "jobs": "ish",
   "require": "talab qilmoq, zarur bo‘lmoq",
   "degree": "diplom, daraja",
   "report": "xabar bermoq",
   "shortages": "tanqislik",
   "skilled": "mahorat, ko‘nikma",
   "technicians": "texnik mutaxassis",
   "builders": "quruvchilar",
   "electricians": "elektrik",
   "care": "g‘amxo‘rlik",
   "may": "…ishi mumkin",
   "finish": "tugatmoq",
   "studies": "o‘qimoq; tadqiqot",
   "debts": "qarz",
   "without": "…siz",
   "practical": "amaliy, foydali",
   "trades": "kasb, hunar",
   "offer": "taklif qilmoq",
   "good": "yaxshi",
   "wages": "ish haqi",
   "job": "ish",
   "security": "xavfsizlik",
   "possibility": "imkoniyat",
   "starting": "boshlamoq",
   "business": "biznes, tijorat",
   "demand": "talab qilmoq",
   "likely": "ehtimol",
   "grow": "o‘smoq",
   "example": "misol",
   "installing": "o‘rnatmoq",
   "solar": "quyoshga oid",
   "panels": "panel",
   "heat": "issiqlik; isitmoq",
   "pumps": "nasoslar",
   "electric": "elektr (bilan ishlaydigan)",
   "vehicle": "transport vositasi",
   "charging": "to‘lov olish; quvvatlash",
   "points": "nuqta; point out — ta’kidlamoq",
   "move": "harakatlanmoq; ko‘chmoq",
   "towards": "tomon",
   "cleaner": "farrosh",
   "energy": "energiya",
   "why": "nega",
   "then": "keyin; o‘shanda",
   "does": "qilmoq",
   "suffer": "azob chekmoq, aziyat chekmoq",
   "places": "joy",
   "reason": "sabab",
   "history": "tarix",
   "culture": "madaniyat",
   "office": "ofis",
   "titles": "sarlavha",
   "long": "uzun; uzoq",
   "been": "bo‘lgan",
   "associated": "bog‘lamoq",
   "social": "ijtimoiy",
   "status": "maqom",
   "manual": "qo‘l (mehnati)",
   "schools": "maktab",
   "underfunded": "yetarli moliyalashtirilmagan",
   "poorly": "yomon",
   "connected": "ulamoq",
   "so": "shuning uchun; shunday",
   "little": "kichik; oz",
   "value": "qiymat",
   "once": "bir marta",
   "enter": "kirmoq",
   "track": "yo‘nalish",
   "be": "bo‘lmoq (…dir)",
   "difficult": "qiyin",
   "switch": "almashtirmoq; o‘zgartirgich",
   "an": "bitta, bir (artikl)",
   "which": "qaysi",
   "makes": "qilmoq, yasamoq",
   "families": "oila",
   "reluctant": "istamaydigan",
   "reformers": "islohotchilar",
   "suggest": "taklif qilmoq",
   "several": "bir nechta",
   "solutions": "yechim",
   "need": "kerak bo‘lmoq",
   "links": "bog‘lamoq / havola",
   "reflects": "aks ettirmoq; o‘ylamoq",
   "real": "haqiqiy",
   "leads": "olib kelmoq (lead to — …ga olib kelmoq)",
   "should": "…ishi kerak",
   "clearly": "aniq, tushunarli",
   "allow": "ruxsat bermoq",
   "progression": "rivojlanish, yuqoriga o‘tish",
   "levels": "daraja",
   "including": "o‘z ichiga olmoq",
   "choosing": "tanlamoq",
   "close": "yopmoq",
   "any": "har qanday; biror",
   "doors": "eshik",
   "guidance": "yo‘l-yo‘riq, maslahat",
   "present": "mavjud, hozir",
   "options": "variant; tanlov",
   "fairly": "adolatli; yarmarka",
   "accurate": "aniq",
   "information": "ma’lumot",
   "about": "haqida; taxminan",
   "prospects": "istiqbol",
   "public": "jamoatchilik; ommaviy",
   "campaigns": "kampaniya, harakat",
   "competitions": "musobaqa, tanlov",
   "worldskills": "WorldSkills (kasb chempionati)",
   "international": "xalqaro",
   "championship": "chempionat",
   "compete": "musobaqalashmoq",
   "welding": "payvandlash",
   "web": "to‘r; internet",
   "development": "rivojlanish",
   "raise": "ko‘tarmoq, oshirmoq",
   "uzbekistan": "O‘zbekiston",
   "reorganised": "qayta tashkil qilingan",
   "its": "uning",
   "colleges": "kollej, universitet",
   "recent": "yaqindagi",
   "creating": "yaratmoq",
   "new": "yangi",
   "types": "tur",
   "institutions": "muassasa",
   "short": "qisqa",
   "courses": "kurs (of course — albatta)",
   "intended": "niyat qilmoq",
   "teach": "o‘rgatmoq",
   "seek": "izlamoq",
   "abroad": "chet elda / chet elga",
   "challenge": "da’vat qilmoq / qiyin vazifa",
   "ensure": "ishonch hosil qilmoq",
   "high": "baland",
   "quality": "sifat",
   "respected": "hurmat qilmoq / hurmat",
   "by": "tomonidan; yonida",
   "society": "jamiyat",
   "ultimately": "oxir-oqibat",
   "modern": "zamonaviy",
   "economy": "iqtisodiyot",
   "advocates": "tarafdor",
   "put": "qo‘ymoq",
   "goal": "maqsad",
   "send": "yubormoq",
   "everyone": "hamma",
   "but": "lekin",
   "give": "bermoq",
   "every": "har bir",
   "person": "odam, shaxs",
   "valuable": "qimmatli / foydali",
   "meaningful": "mazmunli"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "In the dual system, apprentices earn a wage while they learn.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "In Switzerland, around two-thirds of young people choose a vocational path after compulsory schooling.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Countries with strong apprenticeship systems tend to have high youth unemployment.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "WorldSkills is held every year in Germany.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "Demand for some skilled trades is likely to grow with the move to cleaner energy.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "Why are some families reluctant to choose vocational education?",
    "options": [
     "It is more expensive than university.",
     "It can be difficult to switch to an academic route later.",
     "Vocational schools are too far away."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "According to advocates, what should the goal be?",
    "options": [
     "to send everyone to university",
     "to give every young person a valuable route to a meaningful career",
     "to close vocational schools"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "In the dual system, young people work in a company as ___ .",
    "answer": "apprentices"
   },
   {
    "type": "gap",
    "q": "Employers often hire apprentices after they ___ .",
    "answer": "qualify"
   },
   {
    "type": "gap",
    "q": "Qualifications should allow ___ to higher levels.",
    "answer": "progression"
   }
  ],
  "length": 654
 },
 {
  "n": 33,
  "week": 11,
  "topic": "Environment",
  "title": "Too many tourists?",
  "gapWords": 3,
  "text": [
   "In the summer of 2024, residents of Barcelona marched through the city's tourist areas carrying water pistols, playfully spraying visitors as they ate in restaurants. Their message was serious: \"Tourists go home.\" A few months earlier, Venice had become the first city in the world to charge day-trippers an entry fee on its busiest days. In Amsterdam, Kyoto and on the Greek island of Santorini, authorities have introduced measures to limit cruise ships, restrict new hotels or control crowds. A new word has entered the vocabulary of travel: overtourism.",
   "International tourism has grown enormously. According to UN Tourism, the number of international tourist arrivals rose from about twenty-five million in 1950 to around 1.5 billion before the COVID-19 pandemic, and by 2024 it had largely recovered to that level. Cheaper flights, a growing middle class in countries such as China and India, online booking platforms and social media have made travel accessible to more people than ever. Instagram has turned certain viewpoints, streets and beaches into destinations that thousands of visitors want to photograph in exactly the same way.",
   "Tourism brings enormous benefits. It accounts for a significant share of global economic output and employment, and for many countries and regions it is a major source of income and foreign currency. It can fund the preservation of historic monuments and natural areas, support local crafts and cuisine, and encourage understanding between cultures. For a country like Uzbekistan, whose cities of Samarkand, Bukhara and Khiva contain some of the most remarkable architecture on the ancient Silk Road, tourism has become an important part of economic development, especially since visa requirements were relaxed for many countries from 2019.",
   "But when visitors become too concentrated in particular places and seasons, the costs can outweigh the benefits for local people. Popular historic centres become overcrowded, making daily life difficult for residents. Housing is a major issue: as more apartments are rented to tourists through short-term rental platforms, rents rise and long-term residents, including young families, are forced out of central neighbourhoods. Traditional shops are replaced by souvenir stores and fast-food outlets, and some historic centres risk becoming theme parks rather than living communities. Large cruise ships can bring thousands of passengers who spend a few hours in a city, add to crowds and pollution, and spend relatively little money.",
   "The environmental impact is also significant. Tourism is responsible for a substantial share of global greenhouse gas emissions, mainly from aviation. Popular natural sites can suffer from erosion, litter, pressure on water supplies and damage to wildlife. In Thailand, Maya Bay, made famous by a film, was closed to visitors from 2018 to 2022 to allow its coral reefs and beaches to recover after years of mass tourism.",
   "Governments and cities are experimenting with different solutions. Some use pricing: Bhutan, a small Himalayan kingdom, has long followed a policy of \"high value, low volume\" tourism, charging visitors a daily sustainable development fee. Others limit numbers, for example through timed tickets for popular attractions or caps on cruise ship visits. Regulating short-term rentals, encouraging visitors to travel outside peak seasons and promoting lesser-known destinations can spread tourists more evenly. Some argue that more of the money from tourism should stay in local communities, through locally owned businesses and fair wages.",
   "Travellers can also make a difference: staying longer in one place rather than rushing between many, visiting in the off-season, choosing locally owned accommodation and restaurants, respecting local customs and rules, and remembering that a famous destination is also someone's home.",
   "Tourism need not be the enemy of the places it loves. Managed well, it can protect heritage, support communities and connect people across the world. Managed badly, it risks destroying the very qualities that made those places worth visiting in the first place."
  ],
  "words": [
   {
    "en": "water pistol",
    "uz": "suv to‘pponcha"
   },
   {
    "en": "playfully",
    "uz": "o‘ynoqi tarzda"
   },
   {
    "en": "spray",
    "uz": "sepmoq"
   },
   {
    "en": "day-tripper",
    "uz": "bir kunlik sayyoh"
   },
   {
    "en": "entry fee",
    "uz": "kirish to‘lovi"
   },
   {
    "en": "cruise ship",
    "uz": "kruiz kemasi"
   },
   {
    "en": "overtourism",
    "uz": "haddan tashqari turizm"
   },
   {
    "en": "arrival",
    "uz": "kelish"
   },
   {
    "en": "booking",
    "uz": "bron qilish"
   },
   {
    "en": "viewpoint",
    "uz": "manzara nuqtasi"
   },
   {
    "en": "foreign currency",
    "uz": "xorijiy valyuta"
   },
   {
    "en": "preservation",
    "uz": "saqlab qolish"
   },
   {
    "en": "monument",
    "uz": "yodgorlik"
   },
   {
    "en": "craft",
    "uz": "hunarmandchilik"
   },
   {
    "en": "cuisine",
    "uz": "oshxona (milliy taomlar)"
   },
   {
    "en": "Silk Road",
    "uz": "Buyuk ipak yo‘li"
   },
   {
    "en": "relax",
    "uz": "yumshatmoq (qoidani)"
   },
   {
    "en": "outweigh",
    "uz": "ustun kelmoq"
   },
   {
    "en": "overcrowded",
    "uz": "haddan tashqari gavjum"
   },
   {
    "en": "short-term rental",
    "uz": "qisqa muddatli ijara"
   },
   {
    "en": "souvenir",
    "uz": "esdalik sovg‘a"
   },
   {
    "en": "outlet",
    "uz": "savdo shoxobchasi"
   },
   {
    "en": "theme park",
    "uz": "attraksionlar bog‘i"
   },
   {
    "en": "aviation",
    "uz": "aviatsiya"
   },
   {
    "en": "erosion",
    "uz": "eroziya"
   },
   {
    "en": "reef",
    "uz": "rif"
   },
   {
    "en": "Himalayan",
    "uz": "Himolay"
   },
   {
    "en": "timed ticket",
    "uz": "vaqti belgilangan chipta"
   },
   {
    "en": "cap",
    "uz": "cheklov"
   },
   {
    "en": "peak season",
    "uz": "mavsum avji"
   },
   {
    "en": "accommodation",
    "uz": "turar joy"
   },
   {
    "en": "custom",
    "uz": "urf-odat"
   },
   {
    "en": "off-season",
    "uz": "mavsumdan tashqari"
   },
   {
    "en": "heritage",
    "uz": "meros"
   }
  ],
  "marks": [
   {
    "f": "short-term rentals",
    "uz": "qisqa muddatli ijara",
    "en": "short-term rental"
   },
   {
    "f": "short-term rental",
    "uz": "qisqa muddatli ijara",
    "en": "short-term rental"
   },
   {
    "f": "foreign currency",
    "uz": "xorijiy valyuta",
    "en": "foreign currency"
   },
   {
    "f": "water pistols",
    "uz": "suv to‘pponcha",
    "en": "water pistol"
   },
   {
    "f": "timed tickets",
    "uz": "vaqti belgilangan chipta",
    "en": "timed ticket"
   },
   {
    "f": "accommodation",
    "uz": "turar joy",
    "en": "accommodation"
   },
   {
    "f": "day-trippers",
    "uz": "bir kunlik sayyoh",
    "en": "day-tripper"
   },
   {
    "f": "cruise ships",
    "uz": "kruiz kemasi",
    "en": "cruise ship"
   },
   {
    "f": "preservation",
    "uz": "saqlab qolish",
    "en": "preservation"
   },
   {
    "f": "peak seasons",
    "uz": "mavsum avji",
    "en": "peak season"
   },
   {
    "f": "cruise ship",
    "uz": "kruiz kemasi",
    "en": "cruise ship"
   },
   {
    "f": "overtourism",
    "uz": "haddan tashqari turizm",
    "en": "overtourism"
   },
   {
    "f": "overcrowded",
    "uz": "haddan tashqari gavjum",
    "en": "overcrowded"
   },
   {
    "f": "theme parks",
    "uz": "attraksionlar bog‘i",
    "en": "theme park"
   },
   {
    "f": "viewpoints",
    "uz": "manzara nuqtasi",
    "en": "viewpoint"
   },
   {
    "f": "off-season",
    "uz": "mavsumdan tashqari",
    "en": "off-season"
   },
   {
    "f": "playfully",
    "uz": "o‘ynoqi tarzda",
    "en": "playfully"
   },
   {
    "f": "entry fee",
    "uz": "kirish to‘lovi",
    "en": "entry fee"
   },
   {
    "f": "monuments",
    "uz": "yodgorlik",
    "en": "monument"
   },
   {
    "f": "silk road",
    "uz": "Buyuk ipak yo‘li",
    "en": "Silk Road"
   },
   {
    "f": "himalayan",
    "uz": "Himolay",
    "en": "Himalayan"
   },
   {
    "f": "spraying",
    "uz": "sepmoq",
    "en": "spray"
   },
   {
    "f": "arrivals",
    "uz": "kelish",
    "en": "arrival"
   },
   {
    "f": "outweigh",
    "uz": "ustun kelmoq",
    "en": "outweigh"
   },
   {
    "f": "souvenir",
    "uz": "esdalik sovg‘a",
    "en": "souvenir"
   },
   {
    "f": "aviation",
    "uz": "aviatsiya",
    "en": "aviation"
   },
   {
    "f": "heritage",
    "uz": "meros",
    "en": "heritage"
   },
   {
    "f": "booking",
    "uz": "bron qilish",
    "en": "booking"
   },
   {
    "f": "cuisine",
    "uz": "oshxona (milliy taomlar)",
    "en": "cuisine"
   },
   {
    "f": "relaxed",
    "uz": "yumshatmoq (qoidani)",
    "en": "relax"
   },
   {
    "f": "outlets",
    "uz": "savdo shoxobchasi",
    "en": "outlet"
   },
   {
    "f": "erosion",
    "uz": "eroziya",
    "en": "erosion"
   },
   {
    "f": "customs",
    "uz": "urf-odat",
    "en": "custom"
   },
   {
    "f": "crafts",
    "uz": "hunarmandchilik",
    "en": "craft"
   },
   {
    "f": "reefs",
    "uz": "rif",
    "en": "reef"
   },
   {
    "f": "caps",
    "uz": "cheklov",
    "en": "cap"
   }
  ],
  "ideas": [
   {
    "label": "Signs",
    "text": "protests in Barcelona (2024), Venice's day-tripper fee, limits in Amsterdam, Kyoto, Santorini."
   },
   {
    "label": "Growth",
    "text": "from about 25 million arrivals (1950) to about 1.5 billion; cheap flights, middle classes, social media."
   },
   {
    "label": "Benefits and costs",
    "text": "income, jobs, heritage funding (Samarkand, Bukhara, Khiva; visa changes from 2019) versus crowds, rising rents, souvenir shops, cruise ships, aviation emissions, damaged nature (Maya Bay)."
   },
   {
    "label": "Solutions",
    "text": "pricing (Bhutan), caps and timed tickets, rental rules, off-season travel, local ownership, respectful travellers."
   }
  ],
  "gloss": {
   "in": "…da, ichida",
   "the": "(aniq artikl)",
   "summer": "yoz",
   "of": "…ning",
   "residents": "aholi, tura oluvchi",
   "barcelona": "Barselona",
   "marched": "mart",
   "through": "orqali",
   "city's": "shahar",
   "tourist": "sayyoh",
   "areas": "hudud, mintaqa",
   "carrying": "olib yurmoq, tashimoq",
   "water": "suv",
   "pistols": "to‘pponchalar",
   "playfully": "o‘ynoqi tarzda",
   "spraying": "sepmoq",
   "visitors": "mehmonlar",
   "as": "…dek; sifatida",
   "they": "ular",
   "ate": "yedi",
   "restaurants": "restoran",
   "their": "ularning",
   "message": "xabar",
   "was": "edi",
   "serious": "jiddiy",
   "tourists": "sayyoh",
   "go": "bormoq",
   "home": "uy",
   "a": "bitta, bir (artikl)",
   "few": "oz",
   "months": "oy",
   "earlier": "erta",
   "venice": "Venetsiya",
   "had": "ega edi",
   "become": "bo‘lib qolmoq",
   "first": "birinchi; avval",
   "city": "shahar",
   "world": "dunyo",
   "to": "…ga",
   "charge": "ayblamoq",
   "day": "kun",
   "trippers": "sayohatchilar",
   "an": "bitta, bir (artikl)",
   "entry": "kirish",
   "fee": "to‘lov, haq",
   "on": "…da, ustida",
   "its": "uning",
   "busiest": "band",
   "days": "kun",
   "amsterdam": "Amsterdam",
   "kyoto": "Kioto",
   "and": "va",
   "greek": "yunon",
   "island": "orol",
   "santorini": "Santorini",
   "authorities": "hokimiyat, vakolat",
   "have": "ega bo‘lmoq",
   "introduced": "tanishtirmoq",
   "measures": "o‘lchamoq",
   "limit": "cheklamoq / chegara",
   "cruise": "dengiz sayohati, kruiz",
   "ships": "kema",
   "restrict": "cheklamoq",
   "new": "yangi",
   "hotels": "mehmonxona",
   "or": "yoki",
   "control": "nazorat",
   "crowds": "olomon",
   "word": "so‘z",
   "has": "ega bo‘lmoq",
   "entered": "kirmoq",
   "vocabulary": "lug‘at (so‘z boyligi)",
   "travel": "sayohat qilmoq",
   "overtourism": "haddan tashqari turizm",
   "international": "xalqaro",
   "tourism": "turizm",
   "grown": "o‘sgan",
   "enormously": "ulkan",
   "according": "(according to — …ga ko‘ra)",
   "un": "BMT",
   "number": "raqam; son",
   "arrivals": "kelish",
   "rose": "ko‘tarildi, oshdi",
   "from": "…dan",
   "about": "haqida; taxminan",
   "twenty": "yigirma",
   "five": "besh",
   "million": "million",
   "around": "atrofida",
   "billion": "milliard",
   "before": "oldin",
   "covid": "COVID",
   "pandemic": "pandemiya",
   "by": "tomonidan; yonida",
   "it": "u (narsa)",
   "largely": "asosan; katta darajada",
   "recovered": "tuzalmoq, tiklanmoq",
   "that": "u; bu; …ki",
   "level": "daraja",
   "cheaper": "arzon",
   "flights": "parvoz",
   "growing": "o‘smoq",
   "middle": "o‘rta; markaz",
   "class": "sinf; dars",
   "countries": "mamlakat",
   "such": "shunday",
   "china": "Xitoy",
   "india": "Hindiston",
   "online": "onlayn, internetda",
   "booking": "bron qilish",
   "platforms": "platforma, peron",
   "social": "ijtimoiy",
   "media": "ommaviy axborot vositalari",
   "made": "qildi, yasadi",
   "accessible": "foydalanish mumkin bo‘lgan; qulay",
   "more": "ko‘proq",
   "people": "odamlar",
   "than": "…dan (ko‘ra)",
   "ever": "biror marta; hech qachon",
   "instagram": "Instagram",
   "turned": "burilmoq (turn off — o‘chirmoq)",
   "certain": "aniq, ishonchli",
   "viewpoints": "manzara nuqtasi",
   "streets": "ko‘cha",
   "beaches": "sohil; plyaj",
   "into": "ichiga",
   "destinations": "manzil",
   "thousands": "ming",
   "want": "xohlamoq",
   "photograph": "fotosurat",
   "exactly": "aniq",
   "same": "bir xil",
   "way": "yo‘l; usul",
   "brings": "olib kelmoq",
   "enormous": "ulkan",
   "benefits": "foyda ko‘rmoq / foyda",
   "accounts": "hisob",
   "for": "uchun",
   "significant": "muhim, sezilarli",
   "share": "bo‘lishmoq",
   "global": "global, dunyo miqyosidagi",
   "economic": "iqtisodiy",
   "output": "ishlab chiqarish hajmi; natija",
   "employment": "ish, band bo‘lish",
   "many": "ko‘p",
   "regions": "hudud, mintaqa",
   "is": "bo‘lmoq (…dir)",
   "major": "asosiy; mutaxassislik",
   "source": "manba",
   "income": "daromad",
   "foreign": "chet elga oid",
   "currency": "valyuta, pul birligi",
   "can": "…a olmoq",
   "fund": "mablag‘ bilan ta’minlamoq",
   "preservation": "saqlab qolish",
   "historic": "tarixiy",
   "monuments": "yodgorlik",
   "natural": "tabiiy",
   "support": "qo‘llab- quvvatlamoq / qo‘llab-quvvatlash",
   "local": "mahalliy",
   "crafts": "hunarmandchilik",
   "cuisine": "oshxona (milliy taomlar)",
   "encourage": "rag‘batlantirmoq",
   "understanding": "tushunmoq",
   "between": "orasida",
   "cultures": "madaniyat",
   "country": "mamlakat",
   "like": "kabi; yoqtirmoq",
   "uzbekistan": "O‘zbekiston",
   "whose": "kimning",
   "cities": "shahar",
   "samarkand": "Samarqand",
   "bukhara": "Buxoro",
   "khiva": "Xiva",
   "contain": "tarkibida bo‘lmoq",
   "some": "ba’zi; biroz",
   "most": "eng ko‘p; ko‘pchilik",
   "remarkable": "ajoyib, e’tiborli",
   "architecture": "me’morchilik",
   "ancient": "qadimiy",
   "silk": "ipak",
   "road": "yo‘l",
   "important": "muhim",
   "part": "qism",
   "development": "rivojlanish",
   "especially": "ayniqsa",
   "since": "…dan beri",
   "visa": "viza",
   "requirements": "talab",
   "were": "edi",
   "relaxed": "yumshatmoq (qoidani)",
   "but": "lekin",
   "when": "qachon; …ganda",
   "too": "ham; juda (ortiqcha)",
   "concentrated": "diqqatni jamlamoq",
   "particular": "alohida; o‘ziga xos; talabchan",
   "places": "joy",
   "seasons": "fasl; mavsum",
   "costs": "turmoq (narxda) / narx",
   "outweigh": "ustun kelmoq",
   "popular": "mashhur, sevimli",
   "centres": "markaz",
   "overcrowded": "haddan tashqari gavjum",
   "making": "qilmoq, yasamoq",
   "daily": "kunlik",
   "life": "hayot",
   "difficult": "qiyin",
   "housing": "uy-joy",
   "issue": "masala; muammo",
   "apartments": "kvartira",
   "are": "bo‘lmoq (…dir)",
   "rented": "ijaraga olmoq / ijara haqi",
   "short": "qisqa",
   "term": "muddat",
   "rental": "ijara",
   "rents": "ijaraga olmoq / ijara haqi",
   "rise": "ko‘tarilish",
   "long": "uzun; uzoq",
   "including": "o‘z ichiga olmoq",
   "young": "yosh",
   "families": "oila",
   "forced": "majburlamoq",
   "out": "tashqariga",
   "central": "markaziy",
   "neighbourhoods": "mahalla, atrof- hudud",
   "traditional": "an’anaviy",
   "shops": "do‘kon",
   "replaced": "almashtirmoq",
   "souvenir": "esdalik sovg‘a",
   "stores": "do‘kon; saqlamoq",
   "fast": "tez",
   "food": "ovqat",
   "outlets": "savdo shoxobchasi",
   "risk": "xavf ostiga qo‘ymoq / xavf, tavakkal",
   "becoming": "bo‘lib qolmoq",
   "theme": "mavzu; g‘oya",
   "parks": "bog‘",
   "rather": "ancha; afzal ko‘rmoq",
   "living": "yashamoq",
   "communities": "jamoa, hamjamiyat",
   "large": "katta",
   "bring": "olib kelmoq",
   "passengers": "yo‘lovchi",
   "who": "kim",
   "spend": "sarflamoq",
   "hours": "soat",
   "add": "qo‘shmoq",
   "pollution": "ifloslanish",
   "relatively": "nisbatan",
   "little": "kichik; oz",
   "money": "pul",
   "environmental": "ekologik, atrof-muhit",
   "impact": "ta’sir",
   "also": "ham, shuningdek",
   "responsible": "mas’ul",
   "substantial": "sezilarli; ancha katta",
   "greenhouse": "issiqxona",
   "gas": "gaz",
   "emissions": "chiqindi gaz, emissiya",
   "mainly": "asosan",
   "aviation": "aviatsiya",
   "sites": "o‘tirmoq",
   "suffer": "azob chekmoq, aziyat chekmoq",
   "erosion": "eroziya",
   "litter": "axlat tashlamoq / axlat",
   "pressure": "bosim, stress",
   "supplies": "zaxiralar, ta’minot",
   "damage": "zarar",
   "wildlife": "yovvoyi tabiat",
   "thailand": "Tailand",
   "maya": "Maya",
   "bay": "qo‘ltiq",
   "famous": "taniqli, mashhur",
   "film": "film",
   "closed": "yopmoq",
   "allow": "ruxsat bermoq",
   "coral": "marjon",
   "reefs": "rif",
   "recover": "tuzalmoq, tiklanmoq",
   "after": "keyin",
   "years": "yil",
   "mass": "massa; katta miqdor",
   "governments": "hukumat",
   "experimenting": "tajriba o‘tkazmoq / tajriba",
   "with": "bilan",
   "different": "turli; farqli",
   "solutions": "yechim",
   "use": "ishlatmoq",
   "pricing": "narx",
   "bhutan": "Butan",
   "small": "kichik",
   "himalayan": "Himolay",
   "kingdom": "qirollik",
   "followed": "ergashmoq; kuzatmoq",
   "policy": "siyosat; qoida",
   "high": "baland",
   "value": "qiymat",
   "low": "past",
   "volume": "hajm",
   "charging": "to‘lov olish; quvvatlash",
   "sustainable": "barqaror, uzoq muddatli",
   "others": "boshqa",
   "numbers": "raqam; son",
   "example": "misol",
   "timed": "Tim (ism)",
   "tickets": "chipta",
   "attractions": "jozibali tomon",
   "caps": "cheklov",
   "ship": "kema",
   "visits": "tashrif buyurmoq",
   "regulating": "tartibga solmoq",
   "rentals": "ijara",
   "encouraging": "rag‘batlantirmoq",
   "outside": "tashqarida",
   "peak": "cho‘qqi",
   "promoting": "targ‘ib qilmoq; lavozimini oshirmoq",
   "lesser": "kamroq",
   "known": "ma’lum, taniqli",
   "spread": "tarqalish",
   "evenly": "teng ravishda",
   "argue": "bahslashmoq",
   "should": "…ishi kerak",
   "stay": "turmoq, qolmoq",
   "locally": "mahalliy",
   "owned": "o‘z",
   "businesses": "biznes, tijorat",
   "fair": "adolatli; yarmarka",
   "wages": "ish haqi",
   "travellers": "sayohatchi",
   "make": "qilmoq, yasamoq",
   "difference": "farq",
   "staying": "turmoq, qolmoq",
   "longer": "uzun; uzoq",
   "one": "bir",
   "place": "joy",
   "rushing": "shoshilmoq; shoshilish",
   "visiting": "tashrif buyurmoq",
   "off": "(o‘chiq)",
   "season": "fasl; mavsum",
   "choosing": "tanlamoq",
   "accommodation": "turar joy",
   "respecting": "hurmat qilmoq / hurmat",
   "customs": "urf-odat",
   "rules": "qoida",
   "remembering": "eslamoq",
   "destination": "manzil",
   "someone's": "kimdir",
   "need": "kerak bo‘lmoq",
   "not": "emas",
   "be": "bo‘lmoq (…dir)",
   "enemy": "dushman",
   "loves": "sevmoq, yoqtirmoq",
   "managed": "boshqarmoq",
   "well": "yaxshi",
   "protect": "himoya qilmoq",
   "heritage": "meros",
   "connect": "ulamoq",
   "across": "bo‘ylab",
   "badly": "yomon tarzda",
   "risks": "xavf ostiga qo‘ymoq / xavf, tavakkal",
   "destroying": "vayron qilmoq",
   "very": "juda",
   "qualities": "fazilatlar",
   "those": "ular, o‘shalar",
   "worth": "arziydigan"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "Venice was the first city in the world to charge day-trippers an entry fee.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "International tourist arrivals were about twenty-five million in 1950.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Large cruise ship passengers usually spend a lot of money in cities.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Maya Bay was closed to visitors from 2018 to 2022.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Bhutan receives more tourists than Uzbekistan.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "How do short-term rentals affect residents?",
    "options": [
     "They make rents cheaper.",
     "Rents rise and long-term residents are forced out of central neighbourhoods.",
     "They create more parks."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What does Bhutan's policy of \"high value, low volume\" involve?",
    "options": [
     "free entry for all",
     "charging visitors a daily sustainable development fee",
     "banning foreign tourists"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Tourism's greenhouse gas emissions come mainly from ___ .",
    "answer": "aviation"
   },
   {
    "type": "gap",
    "q": "Some popular attractions use ___ tickets to limit numbers.",
    "answer": "timed"
   },
   {
    "type": "gap",
    "q": "Managed well, tourism can protect ___ and support communities.",
    "answer": "heritage"
   }
  ],
  "length": 629
 },
 {
  "n": 34,
  "week": 12,
  "topic": "Technology",
  "title": "Will we still need to learn languages?",
  "gapWords": 3,
  "text": [
   "Point your phone at a menu in Japanese, and the text appears in Uzbek. Speak into an app in English, and it answers aloud in Spanish. Put on a pair of earbuds, and a conversation in a language you do not know is translated into your ear almost as it happens. Machine translation, once a source of jokes because of its absurd mistakes, has improved so dramatically that many people now ask a question that would have seemed fanciful twenty years ago: is there still any point in learning foreign languages?",
   "The progress has been remarkable. Early translation systems, developed from the 1950s onwards, relied on hand-written rules and dictionaries and struggled with ambiguity and idiom. Later statistical systems, including the first versions of Google Translate launched in 2006, learned from huge collections of texts that had already been translated by humans. From around 2016, systems based on neural networks produced far more fluent translations, and today's large language models can translate, summarise and adapt the tone of texts in dozens of languages, often with impressive quality.",
   "There are obvious benefits. Travellers can read signs and order food in unfamiliar countries. Migrants can communicate with doctors, teachers and government offices. Businesses can reach international customers cheaply, and researchers can read scientific papers published in languages they do not speak. For people who speak less widely used languages, translation tools can open access to information that was previously available only in English or other major languages.",
   "Yet machine translation still has important limitations. Quality is much higher for languages with vast amounts of digital text, such as English, Spanish or Chinese, than for \"low-resource\" languages, which include many of the world's roughly seven thousand languages. Systems can produce fluent sentences that are subtly or seriously wrong, and because the output sounds natural, users who do not know the language may not notice. In high-stakes situations, such as medical instructions, legal contracts or asylum interviews, such errors can have grave consequences. Machines also struggle with humour, irony, cultural references, poetry and the precise tone appropriate to a particular relationship, all of which depend on deep cultural knowledge.",
   "More fundamentally, many linguists and teachers argue that the question misunderstands why people learn languages. A language is not only a code for transferring information; it is a way of understanding the world and connecting with people. Speaking someone's language, even imperfectly, builds trust and relationships in a way that talking through a device cannot. It allows you to understand jokes, songs, films and conversations that you overhear, and to experience a culture from the inside. Many employers value language skills not only for communication but because they indicate intercultural competence, adaptability and the discipline required to learn them.",
   "Language learning also brings personal benefits. It trains memory and attention, improves understanding of one's own language and can be a lifelong source of pleasure. And despite the advances of technology, people who rely entirely on translation tools are dependent on batteries, internet connections and the reliability of software they cannot check.",
   "Perhaps the most realistic answer is that machine translation will change the reasons and ways we learn languages rather than eliminate the need. Fewer people may learn a language simply to read a menu or a website. But for those who want to work closely with people from other countries, study abroad, build friendships or truly understand another culture, language skills will remain valuable. Translation tools may even help learners, by providing instant explanations, examples and conversation practice.",
   "For students in Uzbekistan learning English, Russian or other languages, the lesson is encouraging. Technology can be a powerful assistant, but it cannot replace the human ability to understand and be understood in someone else's language."
  ],
  "words": [
   {
    "en": "earbuds",
    "uz": "quloqchinlar"
   },
   {
    "en": "machine translation",
    "uz": "mashina tarjimasi"
   },
   {
    "en": "absurd",
    "uz": "bema’ni"
   },
   {
    "en": "fanciful",
    "uz": "xayoliy"
   },
   {
    "en": "onwards",
    "uz": "…dan boshlab"
   },
   {
    "en": "ambiguity",
    "uz": "noaniqlik, ikki ma’nolilik"
   },
   {
    "en": "idiom",
    "uz": "ibora (idioma)"
   },
   {
    "en": "statistical",
    "uz": "statistik"
   },
   {
    "en": "neural network",
    "uz": "neyron tarmoq"
   },
   {
    "en": "fluent",
    "uz": "ravon"
   },
   {
    "en": "large language model",
    "uz": "katta til modeli"
   },
   {
    "en": "tone",
    "uz": "ohang"
   },
   {
    "en": "low-resource",
    "uz": "resursi kam"
   },
   {
    "en": "subtly",
    "uz": "nozik tarzda"
   },
   {
    "en": "asylum",
    "uz": "boshpana"
   },
   {
    "en": "grave",
    "uz": "jiddiy, og‘ir"
   },
   {
    "en": "irony",
    "uz": "kinoya"
   },
   {
    "en": "cultural reference",
    "uz": "madaniy ishora"
   },
   {
    "en": "linguist",
    "uz": "tilshunos"
   },
   {
    "en": "imperfectly",
    "uz": "mukammal bo‘lmagan tarzda"
   },
   {
    "en": "overhear",
    "uz": "tasodifan eshitib qolmoq"
   },
   {
    "en": "intercultural competence",
    "uz": "madaniyatlararo kompetensiya"
   },
   {
    "en": "discipline",
    "uz": "intizom"
   },
   {
    "en": "lifelong",
    "uz": "umrbod"
   },
   {
    "en": "dependent on",
    "uz": "…ga qaram"
   }
  ],
  "marks": [
   {
    "f": "intercultural competence",
    "uz": "madaniyatlararo kompetensiya",
    "en": "intercultural competence"
   },
   {
    "f": "large language models",
    "uz": "katta til modeli",
    "en": "large language model"
   },
   {
    "f": "machine translation",
    "uz": "mashina tarjimasi",
    "en": "machine translation"
   },
   {
    "f": "cultural references",
    "uz": "madaniy ishora",
    "en": "cultural reference"
   },
   {
    "f": "neural networks",
    "uz": "neyron tarmoq",
    "en": "neural network"
   },
   {
    "f": "low-resource",
    "uz": "resursi kam",
    "en": "low-resource"
   },
   {
    "f": "dependent on",
    "uz": "…ga qaram",
    "en": "dependent on"
   },
   {
    "f": "statistical",
    "uz": "statistik",
    "en": "statistical"
   },
   {
    "f": "imperfectly",
    "uz": "mukammal bo‘lmagan tarzda",
    "en": "imperfectly"
   },
   {
    "f": "discipline",
    "uz": "intizom",
    "en": "discipline"
   },
   {
    "f": "ambiguity",
    "uz": "noaniqlik, ikki ma’nolilik",
    "en": "ambiguity"
   },
   {
    "f": "linguists",
    "uz": "tilshunos",
    "en": "linguist"
   },
   {
    "f": "fanciful",
    "uz": "xayoliy",
    "en": "fanciful"
   },
   {
    "f": "overhear",
    "uz": "tasodifan eshitib qolmoq",
    "en": "overhear"
   },
   {
    "f": "lifelong",
    "uz": "umrbod",
    "en": "lifelong"
   },
   {
    "f": "earbuds",
    "uz": "quloqchinlar",
    "en": "earbuds"
   },
   {
    "f": "onwards",
    "uz": "…dan boshlab",
    "en": "onwards"
   },
   {
    "f": "absurd",
    "uz": "bema’ni",
    "en": "absurd"
   },
   {
    "f": "fluent",
    "uz": "ravon",
    "en": "fluent"
   },
   {
    "f": "subtly",
    "uz": "nozik tarzda",
    "en": "subtly"
   },
   {
    "f": "asylum",
    "uz": "boshpana",
    "en": "asylum"
   },
   {
    "f": "idiom",
    "uz": "ibora (idioma)",
    "en": "idiom"
   },
   {
    "f": "grave",
    "uz": "jiddiy, og‘ir",
    "en": "grave"
   },
   {
    "f": "irony",
    "uz": "kinoya",
    "en": "irony"
   },
   {
    "f": "tone",
    "uz": "ohang",
    "en": "tone"
   }
  ],
  "ideas": [
   {
    "label": "Progress",
    "text": "rule-based systems, statistical Google Translate (2006), neural networks (2016), large language models."
   },
   {
    "label": "Benefits",
    "text": "travel, migrants' access to services, business, research, access for speakers of smaller languages."
   },
   {
    "label": "Limits",
    "text": "weaker for low-resource languages, fluent but wrong output, risky in medicine and law, humour and culture."
   },
   {
    "label": "Why still learn",
    "text": "trust and relationships, culture from the inside, valued by employers, mental benefits, independence from devices; technology changes how we learn, not whether."
   }
  ],
  "gloss": {
   "point": "nuqta; point out — ta’kidlamoq",
   "your": "sening, sizning",
   "phone": "telefon",
   "at": "…da",
   "a": "bitta, bir (artikl)",
   "menu": "menyu",
   "in": "…da, ichida",
   "japanese": "yapon",
   "and": "va",
   "the": "(aniq artikl)",
   "text": "matn",
   "appears": "ko‘rinmoq",
   "uzbek": "o‘zbek",
   "speak": "gapirmoq",
   "into": "ichiga",
   "an": "bitta, bir (artikl)",
   "app": "ilova, dastur",
   "english": "ingliz (tili)",
   "it": "u (narsa)",
   "answers": "javob bermoq; javob",
   "aloud": "baland ovozda",
   "spanish": "ispan (tili)",
   "put": "qo‘ymoq",
   "on": "…da, ustida",
   "pair": "juft",
   "of": "…ning",
   "earbuds": "quloqchinlar",
   "conversation": "suhbat",
   "language": "til",
   "you": "sen, siz",
   "do": "qilmoq",
   "not": "emas",
   "know": "bilmoq",
   "is": "bo‘lmoq (…dir)",
   "translated": "tarjima qilmoq",
   "ear": "quloq",
   "almost": "deyarli",
   "as": "…dek; sifatida",
   "happens": "sodir bo‘lmoq",
   "machine": "mashina, qurilma",
   "translation": "tarjima",
   "once": "bir marta",
   "source": "manba",
   "jokes": "hazil, latifa",
   "because": "chunki",
   "its": "uning",
   "absurd": "bema’ni",
   "mistakes": "xato",
   "has": "ega bo‘lmoq",
   "improved": "yaxshilamoq",
   "so": "shuning uchun; shunday",
   "dramatically": "keskin ravishda",
   "that": "u; bu; …ki",
   "many": "ko‘p",
   "people": "odamlar",
   "now": "hozir",
   "ask": "so‘ramoq",
   "question": "savol",
   "would": "…ardi",
   "have": "ega bo‘lmoq",
   "seemed": "ko‘rinmoq",
   "fanciful": "xayoliy",
   "twenty": "yigirma",
   "years": "yil",
   "ago": "oldin",
   "there": "u yerda; (there is/are) bor",
   "still": "hali ham",
   "any": "har qanday; biror",
   "learning": "o‘rganmoq",
   "foreign": "chet elga oid",
   "languages": "til",
   "progress": "taraqqiyot",
   "been": "bo‘lgan",
   "remarkable": "ajoyib, e’tiborli",
   "early": "erta",
   "systems": "tizim",
   "developed": "rivojlangan",
   "from": "…dan",
   "s": "(1990s — 1990-yillar)",
   "onwards": "…dan boshlab",
   "relied": "tayanmoq",
   "hand": "qo‘l",
   "written": "yozilgan",
   "rules": "qoida",
   "dictionaries": "lug‘at",
   "struggled": "kurashmoq",
   "with": "bilan",
   "ambiguity": "noaniqlik, ikki ma’nolilik",
   "idiom": "ibora (idioma)",
   "later": "keyinroq",
   "statistical": "statistik",
   "including": "o‘z ichiga olmoq",
   "first": "birinchi; avval",
   "versions": "versiya",
   "google": "Google",
   "translate": "tarjima qilmoq",
   "launched": "ishga tushirmoq",
   "learned": "o‘rganmoq",
   "huge": "ulkan",
   "collections": "to‘plamlar",
   "texts": "matn",
   "had": "ega edi",
   "already": "allaqachon",
   "by": "tomonidan; yonida",
   "humans": "inson",
   "around": "atrofida",
   "based": "asos; asoslamoq",
   "neural": "neyron",
   "networks": "tarmoq, aloqalar tizimi",
   "produced": "ishlab chiqarmoq",
   "far": "uzoq",
   "more": "ko‘proq",
   "fluent": "ravon",
   "translations": "tarjima",
   "today's": "bugun",
   "large": "katta",
   "models": "model, nusxa",
   "can": "…a olmoq",
   "summarise": "xulosa chiqarmoq",
   "adapt": "moslashmoq",
   "tone": "ohang",
   "dozens": "o‘nlab",
   "often": "tez-tez",
   "impressive": "ta’sirli",
   "quality": "sifat",
   "are": "bo‘lmoq (…dir)",
   "obvious": "aniq, ravshan",
   "benefits": "foyda ko‘rmoq / foyda",
   "travellers": "sayohatchi",
   "read": "o‘qimoq",
   "signs": "belgi; ishora",
   "order": "buyurtma qilmoq; tartib",
   "food": "ovqat",
   "unfamiliar": "notanish",
   "countries": "mamlakat",
   "migrants": "migrantlar",
   "communicate": "muloqot qilmoq",
   "doctors": "shifokor",
   "teachers": "o‘qituvchi",
   "government": "hukumat",
   "offices": "ofis",
   "businesses": "biznes, tijorat",
   "reach": "yetib bormoq",
   "international": "xalqaro",
   "customers": "mijoz",
   "cheaply": "arzon",
   "researchers": "tadqiqotchi",
   "scientific": "ilmiy",
   "papers": "qog‘ozlar; ilmiy maqolalar",
   "published": "nashr etmoq",
   "they": "ular",
   "for": "uchun",
   "who": "kim",
   "less": "kamroq",
   "widely": "engli; keng",
   "used": "ishlatmoq",
   "tools": "asbob",
   "open": "ochmoq; ochiq",
   "access": "kirish imkoniyati",
   "to": "…ga",
   "information": "ma’lumot",
   "was": "edi",
   "previously": "ilgari",
   "available": "mavjud; foydalanish mumkin",
   "only": "faqat",
   "or": "yoki",
   "other": "boshqa",
   "major": "asosiy; mutaxassislik",
   "yet": "hali; ammo",
   "important": "muhim",
   "limitations": "cheklov",
   "much": "ko‘p",
   "higher": "baland",
   "vast": "ulkan; keng",
   "amounts": "miqdor",
   "digital": "raqamli",
   "such": "shunday",
   "chinese": "xitoy (tili)",
   "than": "…dan (ko‘ra)",
   "low": "past",
   "resource": "resurs; manba",
   "which": "qaysi",
   "include": "o‘z ichiga olmoq",
   "world's": "dunyo",
   "roughly": "taxminan",
   "seven": "yetti",
   "thousand": "ming",
   "produce": "ishlab chiqarmoq",
   "sentences": "gap",
   "subtly": "nozik tarzda",
   "seriously": "jiddiy",
   "wrong": "noto‘g‘ri",
   "output": "ishlab chiqarish hajmi; natija",
   "sounds": "tuyuladi; ovozlar",
   "natural": "tabiiy",
   "users": "foydalanuvchi",
   "may": "…ishi mumkin",
   "notice": "payqamoq / e’lon",
   "high": "baland",
   "stakes": "qoziq",
   "situations": "vaziyat, holat",
   "medical": "tibbiy",
   "instructions": "ko‘rsatma",
   "legal": "qonuniy",
   "contracts": "shartnoma",
   "asylum": "boshpana",
   "interviews": "suhbat o‘tkazmoq / suhbat",
   "errors": "xato",
   "grave": "jiddiy, og‘ir",
   "consequences": "oqibat",
   "machines": "mashina, qurilma",
   "also": "ham, shuningdek",
   "struggle": "kurashmoq",
   "humour": "hazil, kulgi",
   "irony": "kinoya",
   "cultural": "madaniy",
   "references": "havola, manba",
   "poetry": "she’riyat",
   "precise": "aniq; ravshan",
   "appropriate": "mos; o‘rinli",
   "particular": "alohida; o‘ziga xos; talabchan",
   "relationship": "munosabat, aloqa",
   "all": "hamma, barcha",
   "depend": "bog‘liq bo‘lmoq",
   "deep": "chuqur",
   "knowledge": "bilim",
   "fundamentally": "asosiy; fundamental",
   "linguists": "tilshunos",
   "argue": "bahslashmoq",
   "misunderstands": "noto‘g‘ri tushunadi",
   "why": "nega",
   "learn": "o‘rganmoq",
   "code": "kod",
   "transferring": "o‘tkazmoq, ko‘chirmoq",
   "way": "yo‘l; usul",
   "understanding": "tushunmoq",
   "world": "dunyo",
   "connecting": "ulamoq",
   "speaking": "gapirmoq",
   "someone's": "kimdir",
   "even": "hatto",
   "imperfectly": "mukammal bo‘lmagan tarzda",
   "builds": "qurmoq",
   "trust": "ishonmoq / ishonch",
   "relationships": "munosabat, aloqa",
   "talking": "gaplashmoq",
   "through": "orqali",
   "device": "qurilma",
   "cannot": "…a olmaydi",
   "allows": "ruxsat bermoq",
   "understand": "tushunmoq",
   "songs": "qo‘shiq",
   "films": "film",
   "conversations": "suhbat",
   "overhear": "tasodifan eshitib qolmoq",
   "experience": "boshdan kechirmoq / tajriba",
   "culture": "madaniyat",
   "inside": "ichki qism; ichida",
   "employers": "ish beruvchi",
   "value": "qiymat",
   "skills": "mahorat, ko‘nikma",
   "communication": "muloqot, aloqa",
   "but": "lekin",
   "indicate": "ko‘rsatmoq",
   "intercultural": "madaniyatlararo",
   "competence": "layoqat; malaka",
   "adaptability": "moslashuvchanlik",
   "discipline": "intizom",
   "required": "talab qilmoq, zarur bo‘lmoq",
   "them": "ularni",
   "brings": "olib kelmoq",
   "personal": "shaxsiy",
   "trains": "poyezd",
   "memory": "xotira",
   "attention": "e’tibor",
   "improves": "yaxshilamoq",
   "one's": "bir",
   "own": "o‘z",
   "be": "bo‘lmoq (…dir)",
   "lifelong": "umrbod",
   "pleasure": "zavq, xursandchilik",
   "despite": "...ga qaramay",
   "advances": "oldindan; ilgarilash",
   "technology": "texnologiya",
   "rely": "tayanmoq",
   "entirely": "butun",
   "dependent": "qaram",
   "batteries": "batareya",
   "internet": "internet",
   "connections": "aloqa, bog‘lanish",
   "reliability": "ishonchlilik",
   "software": "dasturiy ta’minot",
   "check": "tekshirmoq",
   "perhaps": "ehtimol",
   "most": "eng ko‘p; ko‘pchilik",
   "realistic": "real, haqiqiy",
   "answer": "javob bermoq; javob",
   "will": "…adi (kelasi zamon)",
   "change": "o‘zgarmoq; o‘zgarish",
   "reasons": "sabab",
   "ways": "yo‘l; usul",
   "we": "biz",
   "rather": "ancha; afzal ko‘rmoq",
   "eliminate": "yo‘q qilmoq",
   "need": "kerak bo‘lmoq",
   "fewer": "oz",
   "simply": "oddiygina",
   "website": "veb-sayt",
   "those": "ular, o‘shalar",
   "want": "xohlamoq",
   "work": "ishlamoq; ish",
   "closely": "yopmoq",
   "study": "o‘qimoq; tadqiqot",
   "abroad": "chet elda / chet elga",
   "build": "qurmoq",
   "friendships": "do‘stlik",
   "truly": "chindan",
   "another": "boshqa bir",
   "remain": "qolmoq",
   "valuable": "qimmatli / foydali",
   "help": "yordam bermoq; yordam",
   "learners": "o‘quvchilar",
   "providing": "ta’minlamoq; bermoq",
   "instant": "lahza, bir zumlik",
   "explanations": "tushuntirish",
   "examples": "misol",
   "practice": "amaliyot, mashq",
   "students": "o‘quvchi, talaba",
   "uzbekistan": "O‘zbekiston",
   "russian": "rossiyalik",
   "lesson": "dars",
   "encouraging": "rag‘batlantirmoq",
   "powerful": "kuchli",
   "assistant": "yordamchi",
   "replace": "almashtirmoq",
   "human": "inson",
   "ability": "qobiliyat",
   "understood": "tushundi",
   "someone": "kimdir",
   "else's": "boshqa (someone else — boshqa birov)"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "The first version of Google Translate was launched in 2006.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Translation quality is the same for all languages.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Fluent machine translations are always correct.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Most employers now prefer translation apps to staff with language skills.",
    "answer": "NG"
   },
   {
    "type": "tfng",
    "q": "The writer believes translation tools can help language learners.",
    "answer": "T"
   },
   {
    "type": "mc",
    "q": "Why can errors in machine translation be hard to notice?",
    "options": [
     "They are written in capital letters.",
     "The output sounds natural to users who do not know the language.",
     "Machines hide their errors on purpose."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What is the writer's most realistic answer to the question in the title?",
    "options": [
     "Nobody will need to learn languages.",
     "Machine translation will change the reasons and ways we learn rather than eliminate the need.",
     "Everyone must learn at least five languages."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Early systems struggled with ambiguity and ___ .",
    "answer": "idiom|idioms"
   },
   {
    "type": "gap",
    "q": "Many of the world's languages are called low-___ languages.",
    "answer": "resource"
   },
   {
    "type": "gap",
    "q": "Employers see language skills as a sign of intercultural ___ .",
    "answer": "competence"
   }
  ],
  "length": 621
 },
 {
  "n": 35,
  "week": 12,
  "topic": "Work",
  "title": "Working longer: the retirement age debate",
  "gapWords": 3,
  "text": [
   "In 2023, millions of people in France took to the streets in months of strikes and protests. The cause was a reform raising the minimum state pension age from sixty-two to sixty-four. Two years later, Denmark's parliament approved a plan to raise its retirement age gradually to seventy by 2040, which would make it one of the highest in the world. Across the developed world and beyond, governments are grappling with the same difficult question: at what age should people be able to stop working and receive a pension?",
   "The pressure comes mainly from demographics. People are living much longer than when most pension systems were designed. When Germany introduced one of the first state pension systems in the 1880s, few workers lived long enough to claim it for many years. Today, in many countries, a person who reaches sixty-five can expect to live for around twenty more years. At the same time, birth rates have fallen below the level needed to replace the population in most developed countries and many developing ones. As a result, the ratio of retired people to people of working age — known as the old-age dependency ratio — is rising rapidly.",
   "This matters because most state pension systems are \"pay-as-you-go\": the pensions of today's retirees are paid largely from the taxes and contributions of today's workers. When there are fewer workers for each pensioner, the system comes under strain. Governments have three basic options: increase contributions or taxes on workers, reduce the value of pensions, or raise the age at which people can receive them. Each option is unpopular, but raising the pension age is often seen by economists as the fairest way to adjust to longer lives, especially when it is linked automatically to life expectancy, as in Denmark and several other countries.",
   "Opponents raise important objections. Average life expectancy hides large differences between groups. People with lower incomes and less education tend to die earlier and spend more years in poor health than wealthier, better-educated people. A higher pension age can therefore take proportionally more from those who have the least. Workers in physically demanding jobs — construction workers, nurses, factory workers — may simply be unable to continue working into their late sixties. And older workers who lose their jobs often struggle to find new ones because of age discrimination, so a higher pension age may push them into unemployment or disability benefits rather than work.",
   "Supporters of reform respond that pension systems can be designed to address these concerns, for example by allowing earlier retirement for people with long careers or in particularly demanding occupations, and by investing in retraining and health programmes for older workers. They also point out that many older people want to keep working, at least part-time, for financial, social or psychological reasons, and that experienced older workers are a valuable resource for employers facing labour shortages. Japan, which has one of the oldest populations in the world, encourages companies to employ people up to the age of seventy, and a high proportion of Japanese people in their late sixties are still in work.",
   "Some countries in Central Asia face a different situation, with relatively young populations. In Uzbekistan, the retirement age is sixty for men and fifty-five for women, and the population is growing. However, life expectancy is rising and birth rates are gradually falling, so pension systems in the region will face similar pressures in the coming decades. The gap between men's and women's retirement ages, which exists in several countries, is also a subject of debate, since women generally live longer but often have lower pensions because of lower wages and career breaks for childcare.",
   "There is no perfect answer. The retirement age debate involves economics, fairness between generations and between social groups, and personal ideas about what a good later life should look like. What is clear is that, as societies age, the question of how to support people in old age while keeping pension systems sustainable will be one of the defining policy challenges of the century."
  ],
  "words": [
   {
    "en": "retirement",
    "uz": "nafaqaga chiqish"
   },
   {
    "en": "strike",
    "uz": "ish tashlash"
   },
   {
    "en": "state pension age",
    "uz": "davlat pensiyasi yoshi"
   },
   {
    "en": "parliament",
    "uz": "parlament"
   },
   {
    "en": "grapple with",
    "uz": "…bilan kurashmoq"
   },
   {
    "en": "demographics",
    "uz": "demografiya"
   },
   {
    "en": "birth rate",
    "uz": "tug‘ilish darajasi"
   },
   {
    "en": "old-age dependency ratio",
    "uz": "keksalar yuklama koeffitsiyenti"
   },
   {
    "en": "pay-as-you-go",
    "uz": "joriy to‘lovlar asosidagi tizim"
   },
   {
    "en": "retiree",
    "uz": "nafaqaxo‘r"
   },
   {
    "en": "pensioner",
    "uz": "pensioner"
   },
   {
    "en": "strain",
    "uz": "zo‘riqish"
   },
   {
    "en": "adjust",
    "uz": "moslashmoq"
   },
   {
    "en": "proportionally",
    "uz": "mutanosib ravishda"
   },
   {
    "en": "age discrimination",
    "uz": "yoshga ko‘ra kamsitish"
   },
   {
    "en": "disability benefits",
    "uz": "nogironlik nafaqasi"
   },
   {
    "en": "career break",
    "uz": "ishdagi tanaffus"
   },
   {
    "en": "defining",
    "uz": "belgilovchi"
   }
  ],
  "marks": [
   {
    "f": "old-age dependency ratio",
    "uz": "keksalar yuklama koeffitsiyenti",
    "en": "old-age dependency ratio"
   },
   {
    "f": "disability benefits",
    "uz": "nogironlik nafaqasi",
    "en": "disability benefits"
   },
   {
    "f": "age discrimination",
    "uz": "yoshga ko‘ra kamsitish",
    "en": "age discrimination"
   },
   {
    "f": "state pension age",
    "uz": "davlat pensiyasi yoshi",
    "en": "state pension age"
   },
   {
    "f": "grappling with",
    "uz": "…bilan kurashmoq",
    "en": "grapple with"
   },
   {
    "f": "proportionally",
    "uz": "mutanosib ravishda",
    "en": "proportionally"
   },
   {
    "f": "pay-as-you-go",
    "uz": "joriy to‘lovlar asosidagi tizim",
    "en": "pay-as-you-go"
   },
   {
    "f": "career breaks",
    "uz": "ishdagi tanaffus",
    "en": "career break"
   },
   {
    "f": "demographics",
    "uz": "demografiya",
    "en": "demographics"
   },
   {
    "f": "birth rates",
    "uz": "tug‘ilish darajasi",
    "en": "birth rate"
   },
   {
    "f": "retirement",
    "uz": "nafaqaga chiqish",
    "en": "retirement"
   },
   {
    "f": "parliament",
    "uz": "parlament",
    "en": "parliament"
   },
   {
    "f": "pensioner",
    "uz": "pensioner",
    "en": "pensioner"
   },
   {
    "f": "retirees",
    "uz": "nafaqaxo‘r",
    "en": "retiree"
   },
   {
    "f": "defining",
    "uz": "belgilovchi",
    "en": "defining"
   },
   {
    "f": "strikes",
    "uz": "ish tashlash",
    "en": "strike"
   },
   {
    "f": "strain",
    "uz": "zo‘riqish",
    "en": "strain"
   },
   {
    "f": "adjust",
    "uz": "moslashmoq",
    "en": "adjust"
   }
  ],
  "ideas": [
   {
    "label": "Events",
    "text": "France raised the pension age from 62 to 64 (2023, protests); Denmark plans 70 by 2040."
   },
   {
    "label": "Cause",
    "text": "longer lives and low birth rates — a rising old-age dependency ratio strains pay-as-you-go systems."
   },
   {
    "label": "For raising",
    "text": "fairest way to adjust, link to life expectancy, many older people want to work (Japan)."
   },
   {
    "label": "Against",
    "text": "poorer people die earlier, physically demanding jobs, age discrimination; Uzbekistan (60 men, 55 women) will face similar pressures; gender gap debate."
   }
  ],
  "gloss": {
   "in": "…da, ichida",
   "millions": "million",
   "of": "…ning",
   "people": "odamlar",
   "france": "Fransiya",
   "took": "oldi",
   "to": "…ga",
   "the": "(aniq artikl)",
   "streets": "ko‘cha",
   "months": "oy",
   "strikes": "ish tashlash",
   "and": "va",
   "protests": "norozilik bildirmoq / norozilik namoyishi",
   "cause": "sabab bo‘lmoq / sabab",
   "was": "edi",
   "a": "bitta, bir (artikl)",
   "reform": "islohot",
   "raising": "ko‘tarmoq, oshirmoq",
   "minimum": "minimal, eng kam",
   "state": "shtat; davlat",
   "pension": "pensiya",
   "age": "yosh",
   "from": "…dan",
   "sixty": "oltmish",
   "two": "ikki",
   "four": "to‘rt",
   "years": "yil",
   "later": "keyinroq",
   "denmark's": "Daniya",
   "parliament": "parlament",
   "approved": "ma’qullamoq",
   "plan": "rejalashtirmoq",
   "raise": "ko‘tarmoq, oshirmoq",
   "its": "uning",
   "retirement": "nafaqaga chiqish",
   "gradually": "asta-sekin",
   "seventy": "yetmish",
   "by": "tomonidan; yonida",
   "which": "qaysi",
   "would": "…ardi",
   "make": "qilmoq, yasamoq",
   "it": "u (narsa)",
   "one": "bir",
   "highest": "baland",
   "world": "dunyo",
   "across": "bo‘ylab",
   "developed": "rivojlangan",
   "beyond": "narigi tomonida, ...dan tashqari",
   "governments": "hukumat",
   "are": "bo‘lmoq (…dir)",
   "grappling": "kurashmoqda",
   "with": "bilan",
   "same": "bir xil",
   "difficult": "qiyin",
   "question": "savol",
   "at": "…da",
   "what": "nima",
   "should": "…ishi kerak",
   "be": "bo‘lmoq (…dir)",
   "able": "qodir",
   "stop": "to‘xtatmoq; to‘xtamoq",
   "working": "ishlamoq; ish",
   "receive": "qabul qilmoq; olmoq",
   "pressure": "bosim, stress",
   "comes": "kelmoq",
   "mainly": "asosan",
   "demographics": "demografiya",
   "living": "yashamoq",
   "much": "ko‘p",
   "longer": "uzun; uzoq",
   "than": "…dan (ko‘ra)",
   "when": "qachon; …ganda",
   "most": "eng ko‘p; ko‘pchilik",
   "systems": "tizim",
   "were": "edi",
   "designed": "loyihalashtirmoq / dizayn",
   "germany": "Germaniya",
   "introduced": "tanishtirmoq",
   "first": "birinchi; avval",
   "s": "(1990s — 1990-yillar)",
   "few": "oz",
   "workers": "ishchi",
   "lived": "yashamoq",
   "long": "uzun; uzoq",
   "enough": "yetarli",
   "claim": "da’vo qilmoq",
   "for": "uchun",
   "many": "ko‘p",
   "today": "bugun",
   "countries": "mamlakat",
   "person": "odam, shaxs",
   "who": "kim",
   "reaches": "yetib bormoq",
   "five": "besh",
   "can": "…a olmoq",
   "expect": "kutmoq",
   "live": "yashamoq",
   "around": "atrofida",
   "twenty": "yigirma",
   "more": "ko‘proq",
   "time": "vaqt; marta",
   "birth": "tug‘ilish",
   "rates": "sur’at; tezlik",
   "have": "ega bo‘lmoq",
   "fallen": "tushgan, pasaygan",
   "below": "ostida",
   "level": "daraja",
   "needed": "kerak bo‘lmoq",
   "replace": "almashtirmoq",
   "population": "aholi",
   "developing": "rivojlanayotgan",
   "ones": "bir",
   "as": "…dek; sifatida",
   "result": "natijalanmoq / natija",
   "ratio": "nisbat",
   "retired": "nafaqaga chiqmoq",
   "known": "ma’lum, taniqli",
   "old": "eski; qari",
   "dependency": "qaramlik; bog‘liqlik",
   "is": "bo‘lmoq (…dir)",
   "rising": "ko‘tarilish",
   "rapidly": "tezlik bilan, jadal",
   "this": "bu",
   "matters": "ahamiyatga ega bo‘lmoq",
   "because": "chunki",
   "pay": "to‘lamoq",
   "you": "sen, siz",
   "go": "bormoq",
   "pensions": "pensiya",
   "today's": "bugun",
   "retirees": "nafaqaxo‘r",
   "paid": "to‘ladi",
   "largely": "asosan; katta darajada",
   "taxes": "soliq solmoq / soliq",
   "contributions": "hissa, yordam",
   "there": "u yerda; (there is/are) bor",
   "fewer": "oz",
   "each": "har bir",
   "pensioner": "pensioner",
   "system": "tizim",
   "under": "ostida",
   "strain": "zo‘riqish",
   "three": "uch",
   "basic": "asosiy",
   "options": "variant; tanlov",
   "increase": "oshish",
   "or": "yoki",
   "on": "…da, ustida",
   "reduce": "kamaytirmoq",
   "value": "qiymat",
   "them": "ularni",
   "option": "variant; tanlov",
   "unpopular": "mashhur emas",
   "but": "lekin",
   "often": "tez-tez",
   "seen": "ko‘rilgan",
   "economists": "iqtisodchi",
   "fairest": "adolatli; yarmarka",
   "way": "yo‘l; usul",
   "adjust": "moslashmoq",
   "lives": "hayot",
   "especially": "ayniqsa",
   "linked": "bog‘lamoq / havola",
   "automatically": "avtomatik ravishda",
   "life": "hayot",
   "expectancy": "davomiylik (kutilgan)",
   "denmark": "Daniya",
   "several": "bir nechta",
   "other": "boshqa",
   "opponents": "raqib",
   "important": "muhim",
   "objections": "e’tiroz",
   "average": "o‘rtacha",
   "hides": "yashirmoq; berkinmoq",
   "large": "katta",
   "differences": "farq",
   "between": "orasida",
   "groups": "guruh",
   "lower": "pasaytirmoq; pastki",
   "incomes": "daromad",
   "less": "kamroq",
   "education": "ta’lim",
   "tend": "moyil bo‘lmoq",
   "die": "vafot etmoq",
   "earlier": "erta",
   "spend": "sarflamoq",
   "poor": "kambag‘al",
   "health": "sog‘liq",
   "wealthier": "badavlat, boy",
   "better": "yaxshiroq",
   "educated": "ma’lumotli",
   "higher": "baland",
   "therefore": "shuning uchun",
   "take": "olmoq",
   "proportionally": "mutanosib ravishda",
   "those": "ular, o‘shalar",
   "least": "eng kami",
   "physically": "jismoniy, moddiy",
   "demanding": "talab qilmoq",
   "jobs": "ish",
   "construction": "qurilish",
   "nurses": "hamshira",
   "factory": "zavod, fabrika",
   "may": "…ishi mumkin",
   "simply": "oddiygina",
   "unable": "qodir emas",
   "continue": "davom etmoq",
   "into": "ichiga",
   "their": "ularning",
   "late": "kech",
   "sixties": "oltmish",
   "older": "eski; qari",
   "lose": "yo‘qotmoq",
   "struggle": "kurashmoq",
   "find": "topmoq",
   "new": "yangi",
   "discrimination": "kamsitish, diskriminatsiya",
   "so": "shuning uchun; shunday",
   "push": "undamoq",
   "unemployment": "ishsizlik",
   "disability": "nogironlik",
   "benefits": "foyda ko‘rmoq / foyda",
   "rather": "ancha; afzal ko‘rmoq",
   "work": "ishlamoq; ish",
   "supporters": "tarafdor",
   "respond": "javob bermoq; munosabat bildirmoq",
   "that": "u; bu; …ki",
   "address": "manzil",
   "these": "bular",
   "concerns": "tashvish; tashvishga solmoq",
   "example": "misol",
   "allowing": "ruxsat bermoq",
   "careers": "karyera, kasb",
   "particularly": "ayniqsa",
   "occupations": "kasb, mashg‘ulot",
   "investing": "sarmoya kiritmoq",
   "retraining": "qayta o‘qitish",
   "programmes": "dasturlamoq / dastur",
   "they": "ular",
   "also": "ham, shuningdek",
   "point": "nuqta; point out — ta’kidlamoq",
   "out": "tashqariga",
   "want": "xohlamoq",
   "keep": "saqlamoq",
   "part": "qism",
   "financial": "moliyaviy",
   "social": "ijtimoiy",
   "psychological": "psixologik",
   "reasons": "sabab",
   "experienced": "tajribali",
   "valuable": "qimmatli / foydali",
   "resource": "resurs; manba",
   "employers": "ish beruvchi",
   "facing": "yuz; duch kelmoq",
   "labour": "mehnat, ishchilar",
   "shortages": "tanqislik",
   "japan": "Yaponiya",
   "has": "ega bo‘lmoq",
   "oldest": "eski; qari",
   "populations": "aholi",
   "encourages": "rag‘batlantirmoq",
   "companies": "kompaniya",
   "employ": "ishga olmoq",
   "up": "yuqoriga",
   "high": "baland",
   "proportion": "nisbat, ulush",
   "japanese": "yapon",
   "still": "hali ham",
   "some": "ba’zi; biroz",
   "central": "markaziy",
   "asia": "Osiyo",
   "face": "yuz; duch kelmoq",
   "different": "turli; farqli",
   "situation": "vaziyat, holat",
   "relatively": "nisbatan",
   "young": "yosh",
   "uzbekistan": "O‘zbekiston",
   "men": "erkaklar",
   "fifty": "ellik",
   "women": "ayollar",
   "growing": "o‘smoq",
   "however": "biroq",
   "falling": "yiqilmoq",
   "region": "hudud, mintaqa",
   "will": "…adi (kelasi zamon)",
   "similar": "o‘xshash",
   "pressures": "bosim, stress",
   "coming": "kelmoq",
   "decades": "o‘n yillik",
   "gap": "farq, tafovut",
   "men's": "erkaklar",
   "women's": "ayollar",
   "ages": "yosh",
   "exists": "mavjud bo‘lmoq",
   "subject": "fan, mavzu",
   "debate": "bahs, munozara",
   "since": "…dan beri",
   "generally": "umuman olganda",
   "wages": "ish haqi",
   "career": "karyera, kasb",
   "breaks": "sinmoq; tanaffus",
   "childcare": "bola parvarishi",
   "no": "yo‘q; hech",
   "perfect": "mukammal",
   "answer": "javob bermoq; javob",
   "involves": "o‘z ichiga olmoq, jalb qilmoq",
   "economics": "iqtisodiyot (fan)",
   "fairness": "adolatlilik",
   "generations": "avlod",
   "personal": "shaxsiy",
   "ideas": "g‘oya, fikr",
   "about": "haqida; taxminan",
   "good": "yaxshi",
   "look": "qaramoq",
   "like": "kabi; yoqtirmoq",
   "clear": "aniq, tushunarli",
   "societies": "jamiyat",
   "how": "qanday; qancha",
   "support": "qo‘llab- quvvatlamoq / qo‘llab-quvvatlash",
   "while": "…ayotganda",
   "keeping": "saqlamoq",
   "sustainable": "barqaror, uzoq muddatli",
   "defining": "belgilovchi",
   "policy": "siyosat; qoida",
   "challenges": "da’vat qilmoq / qiyin vazifa",
   "century": "asr"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "France raised the minimum state pension age from sixty-two to sixty-four.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Denmark plans to raise its retirement age to seventy by 2040.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "In pay-as-you-go systems, pensions are paid mainly from today's workers' contributions.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "People with lower incomes tend to live longer than wealthier people.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "Most Japanese companies employ people until they are seventy-five.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "Why do economists often see raising the pension age as the fairest option?",
    "options": [
     "It is the cheapest for governments.",
     "It adjusts to longer lives, especially when linked to life expectancy.",
     "Workers prefer it."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why might women receive lower pensions?",
    "options": [
     "They retire later.",
     "Lower wages and career breaks for childcare.",
     "They work only in the public sector."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "The ratio of retired people to people of working age is the old-age ___ ratio.",
    "answer": "dependency"
   },
   {
    "type": "gap",
    "q": "Older workers who lose their jobs often face age ___ .",
    "answer": "discrimination"
   },
   {
    "type": "gap",
    "q": "In Uzbekistan, the retirement age is sixty for men and ___ for women.",
    "answer": "fifty-five|55"
   }
  ],
  "length": 680
 },
 {
  "n": 36,
  "week": 12,
  "topic": "Crime",
  "title": "The trade that empties forests",
  "gapWords": 3,
  "text": [
   "In the mountains of Uzbekistan, a snow leopard moves silently across a rocky slope. Few people will ever see one: there may be only a few thousand left in the wild across the mountains of Central and South Asia, and their thick, spotted fur and bones are valuable on illegal markets. The snow leopard is one of thousands of species threatened by a crime that rarely makes headlines but has devastating consequences: illegal wildlife trade.",
   "Wildlife trafficking includes the poaching, smuggling and sale of protected animals and plants, alive or dead, and products made from them. It ranges from elephant ivory and rhinoceros horn to rare birds and reptiles sold as exotic pets, tropical timber, medicinal plants and the scales of pangolins. Estimates of its value are uncertain, but the United Nations Environment Programme and INTERPOL have suggested that, together with related environmental crimes, it is worth billions of dollars a year, placing it among the largest forms of transnational organised crime, alongside the trafficking of drugs, people and weapons.",
   "The scale of the damage is enormous. During the poaching crisis of the early 2010s, tens of thousands of African elephants were killed for their ivory every year. Rhinoceros populations were devastated by demand for their horns, which are made of keratin, the same substance as human fingernails, but are falsely believed to have medicinal properties or are bought as a symbol of wealth. Pangolins, small scaly mammals found in Asia and Africa, are often described as the most trafficked mammals in the world: their scales are used in traditional medicine and their meat is considered a delicacy in some places. All eight species are now threatened with extinction.",
   "The main legal framework for controlling the trade is CITES, the Convention on International Trade in Endangered Species of Wild Fauna and Flora, which came into force in 1975 and has been signed by more than one hundred and eighty countries. It regulates international trade in tens of thousands of species, banning commercial trade in the most endangered and requiring permits for others. However, enforcement depends on national authorities, and traffickers exploit weak border controls, corruption and the low priority that wildlife crime often receives compared with other offences. Penalties in many countries have historically been light, making wildlife crime a low-risk, high-profit business for organised networks.",
   "Wildlife trafficking is not only an environmental problem. It fuels corruption, can be linked to other forms of organised crime and, in some regions, has helped to finance armed groups. Rangers who protect wildlife risk their lives: hundreds have been killed in the line of duty over the past decade. The trade also creates public health risks. When wild animals from different regions are kept together in crowded, unhygienic conditions, diseases can jump from animals to humans. Scientists estimate that the majority of emerging infectious diseases in humans originate in animals.",
   "There have been encouraging successes. At the end of 2017, China, then the world's largest market for ivory, banned its domestic ivory trade, and other countries have followed. Better intelligence sharing, DNA analysis that can trace seized ivory to the place where elephants were killed, sniffer dogs at airports and stronger penalties have led to the arrest of major traffickers. In some places, community-based conservation, which gives local people a share of the benefits from wildlife through tourism or sustainable use, has turned former poachers into protectors.",
   "Uzbekistan has strengthened its protected areas, such as the Chatkal mountains and the Gissar reserve, and works with international organisations to monitor snow leopards using camera traps, which have recorded the animals in several mountain ranges. Protecting such species requires cooperation across borders, because animals — and traffickers — do not recognise national boundaries.",
   "Ultimately, the trade will only end when demand falls. Campaigns to change consumer attitudes, especially in the main markets, are therefore as important as police work. As one conservation slogan puts it: when the buying stops, the killing can too."
  ],
  "words": [
   {
    "en": "snow leopard",
    "uz": "qor qoploni (irbis)"
   },
   {
    "en": "slope",
    "uz": "qiyalik"
   },
   {
    "en": "spotted",
    "uz": "xol-xol"
   },
   {
    "en": "fur",
    "uz": "mo‘yna"
   },
   {
    "en": "wildlife trafficking",
    "uz": "yovvoyi hayvonlar kontrabandasi"
   },
   {
    "en": "smuggling",
    "uz": "kontrabanda"
   },
   {
    "en": "ivory",
    "uz": "fil suyagi"
   },
   {
    "en": "rhinoceros",
    "uz": "karkidon"
   },
   {
    "en": "reptile",
    "uz": "sudralib yuruvchi"
   },
   {
    "en": "exotic",
    "uz": "ekzotik"
   },
   {
    "en": "timber",
    "uz": "yog‘och-taxta"
   },
   {
    "en": "scales",
    "uz": "tangachalar"
   },
   {
    "en": "pangolin",
    "uz": "pangolin (kaltakesaksimon sut emizuvchi)"
   },
   {
    "en": "transnational",
    "uz": "transmilliy"
   },
   {
    "en": "organised crime",
    "uz": "uyushgan jinoyatchilik"
   },
   {
    "en": "keratin",
    "uz": "keratin"
   },
   {
    "en": "fingernail",
    "uz": "tirnoq"
   },
   {
    "en": "delicacy",
    "uz": "noyob taom"
   },
   {
    "en": "endangered",
    "uz": "yo‘qolib ketish xavfi ostidagi"
   },
   {
    "en": "fauna",
    "uz": "hayvonot dunyosi"
   },
   {
    "en": "flora",
    "uz": "o‘simliklar dunyosi"
   },
   {
    "en": "permit",
    "uz": "ruxsatnoma"
   },
   {
    "en": "trafficker",
    "uz": "kontrabandachi"
   },
   {
    "en": "penalty",
    "uz": "jazo"
   },
   {
    "en": "fuel",
    "uz": "kuchaytirmoq, oziqlantirmoq"
   },
   {
    "en": "ranger",
    "uz": "qo‘riqchi (qo‘riqxona)"
   },
   {
    "en": "in the line of duty",
    "uz": "xizmat vazifasini bajarayotganda"
   },
   {
    "en": "unhygienic",
    "uz": "gigiyenaga zid"
   },
   {
    "en": "emerging",
    "uz": "yangi paydo bo‘layotgan"
   },
   {
    "en": "infectious",
    "uz": "yuqumli"
   },
   {
    "en": "originate",
    "uz": "kelib chiqmoq"
   },
   {
    "en": "domestic",
    "uz": "ichki"
   },
   {
    "en": "intelligence",
    "uz": "razvedka ma’lumotlari"
   },
   {
    "en": "seize",
    "uz": "musodara qilmoq"
   },
   {
    "en": "sniffer dog",
    "uz": "iskovuch it"
   },
   {
    "en": "community-based",
    "uz": "jamoaga asoslangan"
   },
   {
    "en": "camera trap",
    "uz": "kamera tuzog‘i"
   },
   {
    "en": "slogan",
    "uz": "shior"
   }
  ],
  "marks": [
   {
    "f": "wildlife trafficking",
    "uz": "yovvoyi hayvonlar kontrabandasi",
    "en": "wildlife trafficking"
   },
   {
    "f": "in the line of duty",
    "uz": "xizmat vazifasini bajarayotganda",
    "en": "in the line of duty"
   },
   {
    "f": "organised crime",
    "uz": "uyushgan jinoyatchilik",
    "en": "organised crime"
   },
   {
    "f": "community-based",
    "uz": "jamoaga asoslangan",
    "en": "community-based"
   },
   {
    "f": "snow leopards",
    "uz": "qor qoploni (irbis)",
    "en": "snow leopard"
   },
   {
    "f": "transnational",
    "uz": "transmilliy",
    "en": "transnational"
   },
   {
    "f": "snow leopard",
    "uz": "qor qoploni (irbis)",
    "en": "snow leopard"
   },
   {
    "f": "intelligence",
    "uz": "razvedka ma’lumotlari",
    "en": "intelligence"
   },
   {
    "f": "sniffer dogs",
    "uz": "iskovuch it",
    "en": "sniffer dog"
   },
   {
    "f": "camera traps",
    "uz": "kamera tuzog‘i",
    "en": "camera trap"
   },
   {
    "f": "fingernails",
    "uz": "tirnoq",
    "en": "fingernail"
   },
   {
    "f": "traffickers",
    "uz": "kontrabandachi",
    "en": "trafficker"
   },
   {
    "f": "rhinoceros",
    "uz": "karkidon",
    "en": "rhinoceros"
   },
   {
    "f": "endangered",
    "uz": "yo‘qolib ketish xavfi ostidagi",
    "en": "endangered"
   },
   {
    "f": "unhygienic",
    "uz": "gigiyenaga zid",
    "en": "unhygienic"
   },
   {
    "f": "infectious",
    "uz": "yuqumli",
    "en": "infectious"
   },
   {
    "f": "smuggling",
    "uz": "kontrabanda",
    "en": "smuggling"
   },
   {
    "f": "pangolins",
    "uz": "pangolin (kaltakesaksimon sut emizuvchi)",
    "en": "pangolin"
   },
   {
    "f": "penalties",
    "uz": "jazo",
    "en": "penalty"
   },
   {
    "f": "originate",
    "uz": "kelib chiqmoq",
    "en": "originate"
   },
   {
    "f": "reptiles",
    "uz": "sudralib yuruvchi",
    "en": "reptile"
   },
   {
    "f": "delicacy",
    "uz": "noyob taom",
    "en": "delicacy"
   },
   {
    "f": "emerging",
    "uz": "yangi paydo bo‘layotgan",
    "en": "emerging"
   },
   {
    "f": "domestic",
    "uz": "ichki",
    "en": "domestic"
   },
   {
    "f": "spotted",
    "uz": "xol-xol",
    "en": "spotted"
   },
   {
    "f": "keratin",
    "uz": "keratin",
    "en": "keratin"
   },
   {
    "f": "permits",
    "uz": "ruxsatnoma",
    "en": "permit"
   },
   {
    "f": "rangers",
    "uz": "qo‘riqchi (qo‘riqxona)",
    "en": "ranger"
   },
   {
    "f": "exotic",
    "uz": "ekzotik",
    "en": "exotic"
   },
   {
    "f": "timber",
    "uz": "yog‘och-taxta",
    "en": "timber"
   },
   {
    "f": "scales",
    "uz": "tangachalar",
    "en": "scales"
   },
   {
    "f": "seized",
    "uz": "musodara qilmoq",
    "en": "seize"
   },
   {
    "f": "slogan",
    "uz": "shior",
    "en": "slogan"
   },
   {
    "f": "slope",
    "uz": "qiyalik",
    "en": "slope"
   },
   {
    "f": "ivory",
    "uz": "fil suyagi",
    "en": "ivory"
   },
   {
    "f": "fauna",
    "uz": "hayvonot dunyosi",
    "en": "fauna"
   },
   {
    "f": "flora",
    "uz": "o‘simliklar dunyosi",
    "en": "flora"
   },
   {
    "f": "fuels",
    "uz": "kuchaytirmoq, oziqlantirmoq",
    "en": "fuel"
   },
   {
    "f": "fur",
    "uz": "mo‘yna",
    "en": "fur"
   }
  ],
  "ideas": [
   {
    "label": "What",
    "text": "poaching, smuggling and selling protected species — ivory, rhino horn, pangolin scales, exotic pets, timber; worth billions a year."
   },
   {
    "label": "Damage",
    "text": "tens of thousands of elephants a year in the early 2010s; rhinos devastated; all eight pangolin species threatened; snow leopards at risk."
   },
   {
    "label": "Problems",
    "text": "CITES (1975) depends on enforcement; corruption, light penalties, armed groups, risks to rangers, diseases jumping from animals."
   },
   {
    "label": "Solutions",
    "text": "China's ivory ban (2017), DNA tracing, sniffer dogs, community conservation, Uzbekistan's reserves and camera traps; reducing demand."
   }
  ],
  "gloss": {
   "in": "…da, ichida",
   "the": "(aniq artikl)",
   "mountains": "tog‘",
   "of": "…ning",
   "uzbekistan": "O‘zbekiston",
   "a": "bitta, bir (artikl)",
   "snow": "qor yog‘moq",
   "leopard": "qoplon",
   "moves": "harakatlanmoq; ko‘chmoq",
   "silently": "jim",
   "across": "bo‘ylab",
   "rocky": "toshloq",
   "slope": "qiyalik",
   "few": "oz",
   "people": "odamlar",
   "will": "…adi (kelasi zamon)",
   "ever": "biror marta; hech qachon",
   "see": "ko‘rmoq",
   "one": "bir",
   "there": "u yerda; (there is/are) bor",
   "may": "…ishi mumkin",
   "be": "bo‘lmoq (…dir)",
   "only": "faqat",
   "thousand": "ming",
   "left": "qoldirdi; chap",
   "wild": "yovvoyi",
   "central": "markaziy",
   "and": "va",
   "south": "janub",
   "asia": "Osiyo",
   "their": "ularning",
   "thick": "qalin",
   "spotted": "xol-xol",
   "fur": "mo‘yna",
   "bones": "suyak",
   "are": "bo‘lmoq (…dir)",
   "valuable": "qimmatli / foydali",
   "on": "…da, ustida",
   "illegal": "noqonuniy",
   "markets": "bozor",
   "is": "bo‘lmoq (…dir)",
   "thousands": "ming",
   "species": "tur (biologik)",
   "threatened": "xavf ostida",
   "by": "tomonidan; yonida",
   "crime": "jinoyat",
   "that": "u; bu; …ki",
   "rarely": "kamdan-kam",
   "makes": "qilmoq, yasamoq",
   "headlines": "sarlavha (gazeta)",
   "but": "lekin",
   "has": "ega bo‘lmoq",
   "devastating": "vayron qilmoq",
   "consequences": "oqibat",
   "wildlife": "yovvoyi tabiat",
   "trade": "savdo qilmoq",
   "trafficking": "kontrabanda (savdosi)",
   "includes": "o‘z ichiga olmoq",
   "poaching": "brakonerlik",
   "smuggling": "kontrabanda",
   "sale": "chegirma savdosi, sotuv",
   "protected": "himoya qilmoq",
   "animals": "hayvon",
   "plants": "o‘simlik; ekmoq",
   "alive": "tirik",
   "or": "yoki",
   "dead": "o‘lik",
   "products": "mahsulotlar",
   "made": "qildi, yasadi",
   "from": "…dan",
   "them": "ularni",
   "it": "u (narsa)",
   "ranges": "diapazon; qator",
   "elephant": "fil",
   "ivory": "fil suyagi",
   "rhinoceros": "karkidon",
   "horn": "shox; signal karnayi",
   "to": "…ga",
   "rare": "kam uchraydigan",
   "birds": "qush",
   "reptiles": "sudralib yuruvchi",
   "sold": "sotildi",
   "as": "…dek; sifatida",
   "exotic": "ekzotik",
   "pets": "uy hayvoni",
   "tropical": "tropik, issiq mintaqa",
   "timber": "yog‘och-taxta",
   "medicinal": "dorivor",
   "scales": "tangachalar",
   "pangolins": "pangolin (kaltakesaksimon sut emizuvchi)",
   "estimates": "taxmin qilmoq, baholamoq",
   "its": "uning",
   "value": "qiymat",
   "uncertain": "noaniq",
   "united": "birlashgan",
   "nations": "millat",
   "environment": "atrof-muhit",
   "programme": "dastur",
   "interpol": "Interpol",
   "have": "ega bo‘lmoq",
   "suggested": "taklif qilmoq",
   "together": "birga",
   "with": "bilan",
   "related": "bog‘liq bo‘lmoq",
   "environmental": "ekologik, atrof-muhit",
   "crimes": "jinoyat",
   "worth": "arziydigan",
   "billions": "milliard",
   "dollars": "dollar",
   "year": "yil",
   "placing": "joy",
   "among": "orasida",
   "largest": "katta",
   "forms": "shakl; tur",
   "transnational": "transmilliy",
   "organised": "tashkil qilmoq",
   "alongside": "yonma-yon",
   "drugs": "dori; giyohvand modda",
   "weapons": "qurol",
   "scale": "miqyos, tarozi",
   "damage": "zarar",
   "enormous": "ulkan",
   "during": "davomida",
   "crisis": "inqiroz",
   "early": "erta",
   "s": "(1990s — 1990-yillar)",
   "tens": "o‘n",
   "african": "Afrika (ga oid)",
   "elephants": "fil",
   "were": "edi",
   "killed": "o‘ldirmoq",
   "for": "uchun",
   "every": "har bir",
   "populations": "aholi",
   "devastated": "vayron bo‘lgan, holsizlangan",
   "demand": "talab qilmoq",
   "horns": "shox; signal karnayi",
   "which": "qaysi",
   "keratin": "keratin",
   "same": "bir xil",
   "substance": "modda",
   "human": "inson",
   "fingernails": "tirnoq",
   "falsely": "yolg‘on, noto‘g‘ri",
   "believed": "ishonmoq",
   "properties": "mulk, ko‘chmas mulk",
   "bought": "sotib oldi",
   "symbol": "ramz; belgi",
   "wealth": "boylik",
   "small": "kichik",
   "scaly": "tangachali",
   "mammals": "sut emizuvchi",
   "found": "topdi",
   "africa": "Afrika",
   "often": "tez-tez",
   "described": "tasvirlamoq",
   "most": "eng ko‘p; ko‘pchilik",
   "trafficked": "kontrabanda qilinadigan",
   "world": "dunyo",
   "used": "ishlatmoq",
   "traditional": "an’anaviy",
   "medicine": "dori, tibbiyot",
   "meat": "go‘sht",
   "considered": "o‘ylab ko‘rmoq, hisobga olmoq",
   "delicacy": "noyob taom",
   "some": "ba’zi; biroz",
   "places": "joy",
   "all": "hamma, barcha",
   "eight": "sakkiz",
   "now": "hozir",
   "extinction": "yo‘q bo‘lib ketish",
   "main": "asosiy",
   "legal": "qonuniy",
   "framework": "tuzilma, asos",
   "controlling": "nazorat",
   "cites": "iqtibos keltirmoq",
   "convention": "konventsiya; urf-odat; anjuman",
   "international": "xalqaro",
   "endangered": "yo‘qolib ketish xavfi ostidagi",
   "fauna": "hayvonot dunyosi",
   "flora": "o‘simliklar dunyosi",
   "came": "keldi",
   "into": "ichiga",
   "force": "majburlamoq",
   "been": "bo‘lgan",
   "signed": "belgi; ishora",
   "more": "ko‘proq",
   "than": "…dan (ko‘ra)",
   "hundred": "yuz",
   "eighty": "sakson",
   "countries": "mamlakat",
   "regulates": "tartibga solmoq",
   "banning": "taqiqlamoq",
   "commercial": "reklama, tijoriy",
   "requiring": "talab qilmoq, zarur bo‘lmoq",
   "permits": "ruxsatnoma",
   "others": "boshqa",
   "however": "biroq",
   "enforcement": "ijro; nazorat",
   "depends": "bog‘liq bo‘lmoq",
   "national": "milliy",
   "authorities": "hokimiyat, vakolat",
   "traffickers": "kontrabandachi",
   "exploit": "ekspluatatsiya qilmoq",
   "weak": "kuchsiz",
   "border": "chegara",
   "controls": "nazorat",
   "corruption": "korruptsiya, poraxo‘rlik",
   "low": "past",
   "priority": "ustuvorlik",
   "receives": "qabul qilmoq; olmoq",
   "compared": "solishtirmoq",
   "other": "boshqa",
   "offences": "jinoyat, huquqbuzarlik",
   "penalties": "jazo",
   "many": "ko‘p",
   "historically": "tarixiy",
   "light": "yorug‘; yengil",
   "making": "qilmoq, yasamoq",
   "risk": "xavf ostiga qo‘ymoq / xavf, tavakkal",
   "high": "baland",
   "profit": "foyda",
   "business": "biznes, tijorat",
   "networks": "tarmoq, aloqalar tizimi",
   "not": "emas",
   "an": "bitta, bir (artikl)",
   "problem": "muammo",
   "fuels": "kuchaytirmoq, oziqlantirmoq",
   "can": "…a olmoq",
   "linked": "bog‘lamoq / havola",
   "regions": "hudud, mintaqa",
   "helped": "yordam bermoq; yordam",
   "finance": "moliya",
   "armed": "qurollangan",
   "groups": "guruh",
   "rangers": "qo‘riqchi (qo‘riqxona)",
   "who": "kim",
   "protect": "himoya qilmoq",
   "lives": "hayot",
   "hundreds": "yuz",
   "line": "chiziq, chegara",
   "duty": "burch, vazifa",
   "over": "ustida; …dan ortiq",
   "past": "o‘tmish",
   "decade": "o‘n yillik",
   "also": "ham, shuningdek",
   "creates": "yaratmoq",
   "public": "jamoatchilik; ommaviy",
   "health": "sog‘liq",
   "risks": "xavf ostiga qo‘ymoq / xavf, tavakkal",
   "when": "qachon; …ganda",
   "different": "turli; farqli",
   "kept": "saqladi",
   "crowded": "gavjum, odam ko‘p",
   "unhygienic": "gigiyenaga zid",
   "conditions": "holat; shart",
   "diseases": "kasallik (tibbiy)",
   "jump": "sakramoq",
   "humans": "inson",
   "scientists": "olim",
   "estimate": "taxmin qilmoq, baholamoq",
   "majority": "ko‘pchilik",
   "emerging": "yangi paydo bo‘layotgan",
   "infectious": "yuqumli",
   "originate": "kelib chiqmoq",
   "encouraging": "rag‘batlantirmoq",
   "successes": "muvaffaqiyat",
   "at": "…da",
   "end": "oxir",
   "china": "Xitoy",
   "then": "keyin; o‘shanda",
   "world's": "dunyo",
   "market": "bozor",
   "banned": "taqiqlamoq",
   "domestic": "ichki",
   "followed": "ergashmoq; kuzatmoq",
   "better": "yaxshiroq",
   "intelligence": "razvedka ma’lumotlari",
   "sharing": "bo‘lishmoq",
   "dna": "DNK",
   "analysis": "tahlil",
   "trace": "kuzatib aniqlamoq",
   "seized": "musodara qilmoq",
   "place": "joy",
   "where": "qayerda",
   "sniffer": "iskovuch",
   "dogs": "itlar",
   "airports": "aeroport",
   "stronger": "kuchli",
   "led": "olib keldi; boshqargan",
   "arrest": "hibsga olmoq",
   "major": "asosiy; mutaxassislik",
   "community": "jamoa, hamjamiyat",
   "based": "asos; asoslamoq",
   "conservation": "muhofaza qilish",
   "gives": "bermoq",
   "local": "mahalliy",
   "share": "bo‘lishmoq",
   "benefits": "foyda ko‘rmoq / foyda",
   "through": "orqali",
   "tourism": "turizm",
   "sustainable": "barqaror, uzoq muddatli",
   "use": "ishlatmoq",
   "turned": "burilmoq (turn off — o‘chirmoq)",
   "former": "sobiq",
   "poachers": "brakonerlar",
   "protectors": "himoyachi",
   "strengthened": "mustahkamlagan",
   "areas": "hudud, mintaqa",
   "such": "shunday",
   "chatkal": "Chotqol",
   "gissar": "Hisor",
   "reserve": "zaxira; band qilmoq",
   "works": "ishlamoq; ish",
   "organisations": "tashkilot",
   "monitor": "kuzatib bormoq",
   "leopards": "qoplon",
   "using": "ishlatmoq",
   "camera": "kamera",
   "traps": "tuzoq",
   "recorded": "qayd etilgan",
   "several": "bir nechta",
   "mountain": "tog‘",
   "protecting": "himoya qilmoq",
   "requires": "talab qilmoq, zarur bo‘lmoq",
   "cooperation": "hamkorlik",
   "borders": "chegara",
   "because": "chunki",
   "do": "qilmoq",
   "recognise": "tanimoq",
   "boundaries": "chegara",
   "ultimately": "oxir-oqibat",
   "falls": "yiqilmoq",
   "campaigns": "kampaniya, harakat",
   "change": "o‘zgarmoq; o‘zgarish",
   "consumer": "iste’molchi",
   "attitudes": "munosabat, qarash",
   "especially": "ayniqsa",
   "therefore": "shuning uchun",
   "important": "muhim",
   "police": "politsiya",
   "work": "ishlamoq; ish",
   "slogan": "shior",
   "puts": "qo‘ymoq",
   "buying": "sotib olmoq",
   "stops": "to‘xtatmoq; to‘xtamoq",
   "killing": "o‘ldirmoq",
   "too": "ham; juda (ortiqcha)"
  },
  "questions": [
   {
    "type": "tfng",
    "q": "There may be only a few thousand snow leopards left in the wild.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Rhinoceros horn is made of keratin.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Only some species of pangolin are threatened with extinction.",
    "answer": "F"
   },
   {
    "type": "tfng",
    "q": "CITES came into force in 1975.",
    "answer": "T"
   },
   {
    "type": "tfng",
    "q": "Most rangers killed in the line of duty worked in Africa.",
    "answer": "NG"
   },
   {
    "type": "mc",
    "q": "Why has wildlife crime been a low-risk, high-profit business?",
    "options": [
     "It is legal in most countries.",
     "Penalties have been light and enforcement weak.",
     "Wild animals are easy to catch."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What has turned some former poachers into protectors?",
    "options": [
     "higher fines",
     "community-based conservation that shares the benefits of wildlife",
     "moving them to cities"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Pangolins are often described as the most ___ mammals in the world.",
    "answer": "trafficked"
   },
   {
    "type": "gap",
    "q": "DNA analysis can trace ___ ivory to the place where elephants were killed.",
    "answer": "seized"
   },
   {
    "type": "gap",
    "q": "Uzbekistan monitors snow leopards using camera ___ .",
    "answer": "traps"
   }
  ],
  "length": 657
 }
];

export default READING_B2;
