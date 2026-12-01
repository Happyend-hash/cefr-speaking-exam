/**
 * Reading — Stories B1 (written 2026-12-02 with Jamshid; project doc
 * claude/STORIES-B1.md). 36 original stories, 3 a week over the 12 weeks of
 * B1, in the same shape as Stories A1/A2: text, word list, and a 10-question
 * test (multiple choice: `answer` = the right option's index, shuffled on the
 * site; gap fills: typed, compared without case, spaces or final
 * punctuation). 80% passes; retakes allowed. Answers never leave the server.
 */
export const STORIES_B1 = [
 {
  "n": 1,
  "week": 1,
  "title": "The Second Map",
  "grammar": "Present Perfect Continuous",
  "text": [
   "It is the first week of June, and the history museum in Tashkent looks completely different. Workers have been renovating the old hall for six months, and the renovation is finally finished. Tomorrow, a new exhibition opens: \"The Library Under the Sand\".",
   "Aziz, Nilufar, Diyor and Kamila are sixteen now. They have been helping Mr Hamidov all week. Kamila has been painting large artworks of the underground library for the walls. Diyor has been building an interactive screen, and Nilufar has been writing the texts. Aziz has been carrying boxes. \"My workload is the heaviest,\" he says, but nobody believes him.",
   "In the evening, Mr Hamidov calls them into his small office. On the desk lies the old envelope from Khorezm. \"I've been waiting for the right moment,\" he says. \"I think it has come.\"",
   "Inside, there is a map, but it is very different from the first one. It is drawn in green ink, and it shows high mountains, a river and a forest. In the corner, there is a beautiful symbol: a snow leopard with a long tail. Under it, someone has written a name: Saodat Rahimova, 1927.",
   "\"Who was she?\" asks Kamila.",
   "\"A botanist,\" says Mr Hamidov. \"One of the first women scientists in Central Asia. She studied the wild forests of the Western Tian Shan mountains. Then, one day, she disappeared. Her work has never been found.\"",
   "Nilufar looks at the snow leopard. \"Snow leopards are an endangered species,\" she says. \"Their habitat is disappearing. In some places they are close to extinction.\"",
   "\"Exactly,\" says Mr Hamidov. \"Saodat wanted to protect the mountains. I think this map is the key to her work. And I have been trying to understand it for twenty years.\"",
   "Diyor grins. \"Well, you have been working alone. Now you have a team.\"",
   "Aziz looks at the green map. He feels the old excitement in his chest. It's an original document, and it's inspiring. A new adventure has begun."
  ],
  "words": [
   {
    "en": "renovation",
    "uz": "ta'mirlash, yangilash"
   },
   {
    "en": "exhibition",
    "uz": "ko'rgazma"
   },
   {
    "en": "artwork",
    "uz": "san'at asari"
   },
   {
    "en": "workload",
    "uz": "ish hajmi"
   },
   {
    "en": "original",
    "uz": "asl, original"
   },
   {
    "en": "endangered",
    "uz": "yo'qolib ketish xavfidagi"
   },
   {
    "en": "habitat",
    "uz": "yashash muhiti"
   },
   {
    "en": "extinction",
    "uz": "yo'qolib ketish"
   },
   {
    "en": "protect",
    "uz": "himoya qilmoq"
   },
   {
    "en": "inspiring",
    "uz": "ilhomlantiruvchi"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "How long have workers been renovating the old hall?",
    "options": [
     "six weeks",
     "six months",
     "one year",
     "two months"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What has Kamila been doing?",
    "options": [
     "writing the texts",
     "building a screen",
     "painting artworks for the walls",
     "carrying boxes"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What symbol is in the corner of the new map?",
    "options": [
     "a castle",
     "a snow leopard",
     "a red star",
     "a sword"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Who was Saodat Rahimova?",
    "options": [
     "a museum guard",
     "a botanist and one of the first women scientists in Central Asia",
     "Mr Hamidov's teacher",
     "a famous painter"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What does Nilufar say about snow leopards?",
    "options": [
     "They are dangerous.",
     "They are an endangered species.",
     "They live in the desert.",
     "There are too many of them."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "How long has Mr Hamidov been trying to understand the map?",
    "options": [
     "two years",
     "ten years",
     "twenty years",
     "all his life"
    ],
    "answer": 2
   },
   {
    "type": "gap",
    "q": "Workers have been ___ the old hall for six months.",
    "answer": "renovating"
   },
   {
    "type": "gap",
    "q": "Tomorrow, a new ___ opens.",
    "answer": "exhibition"
   },
   {
    "type": "gap",
    "q": "Their ___ is disappearing.",
    "answer": "habitat"
   },
   {
    "type": "gap",
    "q": "Saodat wanted to ___ the mountains.",
    "answer": "protect"
   }
  ]
 },
 {
  "n": 2,
  "week": 1,
  "title": "Saodat's Notebook",
  "grammar": "Present Perfect Continuous vs Present Perfect Simple",
  "text": [
   "Mr Hamidov has arranged a visit to the archive of the Academy of Sciences. The friends have been sitting in the reading room since nine o'clock, and Nilufar has been reading the same old notebook for three hours. It belonged to Saodat Rahimova.",
   "\"This is incredible,\" Nilufar whispers. \"She has written about every tree in the mountains.\"",
   "The notebook is full of drawings: apple trees, walnut trees, flowers and birds. Saodat had done a survey of the Western Tian Shan forests in the 1920s. Her findings were surprising. The wild apple forests there are among the oldest in the world. Many scientists believe that all the apples we eat today come from trees like these.",
   "\"Listen to this,\" says Nilufar, and she reads aloud: \"The mountains are getting drier every year. If the drought continues and people cut the trees, there will be a shortage of water and the forests will die. I have collected seeds from the oldest trees. I have hidden them where only the leopard can see them. They are for the day when the forests need help.\"",
   "Kamila has been drawing the pages carefully. \"So she didn't hide gold,\" she says. \"She hid seeds.\"",
   "\"Seeds are better than gold,\" says Aziz. \"They're alive.\"",
   "Diyor has been searching online. \"I've found a news article from last month,\" he says. \"Look. Scientists have been investigating the forests near Ugam-Chatkal National Park. The evidence shows that the wild apple trees are dying. Biodiversity is falling fast.\"",
   "Nilufar closes the notebook slowly. \"Then this isn't just an adventure,\" she says. \"Saodat's seeds could help the forests.\"",
   "The archivist, an old woman with glasses, has been watching them. She comes over. \"Nobody has asked for this notebook for fifty years,\" she says. \"I hope you find what she hid. Conservation was her whole life.\"",
   "\"Is the information sufficient to find the place?\" asks Kamila.",
   "Nilufar looks at the map and then at the notebook. \"Not yet,\" she says. \"But it reveals one thing: we need to go to the mountains.\""
  ],
  "words": [
   {
    "en": "survey",
    "uz": "tadqiqot, o'rganish"
   },
   {
    "en": "findings",
    "uz": "topilmalar, natijalar"
   },
   {
    "en": "drought",
    "uz": "qurg'oqchilik"
   },
   {
    "en": "shortage",
    "uz": "tanqislik"
   },
   {
    "en": "investigate",
    "uz": "tadqiq qilmoq"
   },
   {
    "en": "evidence",
    "uz": "dalil"
   },
   {
    "en": "biodiversity",
    "uz": "biologik xilma-xillik"
   },
   {
    "en": "conservation",
    "uz": "muhofaza qilish"
   },
   {
    "en": "sufficient",
    "uz": "yetarli"
   },
   {
    "en": "reveal",
    "uz": "ochib bermoq"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "How long has Nilufar been reading the notebook?",
    "options": [
     "one hour",
     "three hours",
     "all day",
     "ten minutes"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What is the notebook full of?",
    "options": [
     "drawings of trees, flowers and birds",
     "maps of cities",
     "photos",
     "poems"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What is special about the wild apple forests?",
    "options": [
     "They are very new.",
     "They are among the oldest in the world.",
     "They are in the desert.",
     "They have no trees."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What did Saodat hide?",
    "options": [
     "gold",
     "seeds from the oldest trees",
     "a sword",
     "her diary"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What does the news article say?",
    "options": [
     "The wild apple trees are dying.",
     "The forests are growing fast.",
     "The park is closed.",
     "A leopard was seen in Tashkent."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "Who has been watching them?",
    "options": [
     "Mr Hamidov",
     "the archivist",
     "a guard",
     "Karim"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Saodat had done a ___ of the Western Tian Shan forests.",
    "answer": "survey"
   },
   {
    "type": "gap",
    "q": "If the ___ continues and people cut the trees, there will be a shortage of water.",
    "answer": "drought"
   },
   {
    "type": "gap",
    "q": "___ is falling fast.",
    "answer": "biodiversity"
   },
   {
    "type": "gap",
    "q": "___ was her whole life.",
    "answer": "conservation"
   }
  ]
 },
 {
  "n": 3,
  "week": 1,
  "title": "Making a Plan",
  "grammar": "Narrative tenses: Past Simple, Past Continuous, Past Perfect",
  "text": [
   "On Saturday afternoon, the four friends were sitting around Aziz's kitchen table. Rain was falling outside, and Aziz's mother had made a huge plate of samsa. A big map of the Western Tian Shan was lying between the plates.",
   "\"We need a strategy,\" said Nilufar. She had already made a list. \"There are three obstacles. First, the area is part of a national park, so we can't just walk in and dig. Second, it's high in the mountains. Third, our parents.\"",
   "\"The third obstacle is the biggest,\" said Diyor, taking his fourth samsa.",
   "Kamila had been thinking about the problem all week. \"What about an alternative?\" she said. \"Every summer, the park runs an eco-camp for teenagers. Students study the forests and the animals. It's completely legal, and the rangers look after everyone.\"",
   "Aziz looked up. \"That's brilliant. It's practical, it's appropriate for our age, and our parents can't say no to a science camp.\"",
   "Nilufar nodded slowly. \"We could implement the plan in two steps. First, we register for the camp. Then, when we are there, we look for the place on the map. But we must take measures to protect the forest. We don't dig anywhere without permission.\"",
   "\"Agreed,\" said everyone.",
   "Then Diyor had an idea. \"We also need a scientific question. Camps love projects. My hypothesis is that the river near the forest has changed. We could do an experiment with the water.\"",
   "Nilufar stared at him. \"Diyor, that was actually clever.\"",
   "\"I have my moments,\" he said modestly.",
   "While they were talking, Aziz's little sister came in. She had been listening at the door. \"Are you going on another adventure?\" she asked.",
   "\"No,\" said Aziz quickly. \"It's a science camp.\"",
   "She looked at the map, at the snow leopard symbol and at the four guilty faces. \"Hmm,\" she said. \"Science camp. Sure.\"",
   "Everybody laughed. But when she left, Aziz looked serious. \"We need to tackle this properly,\" he said. \"Last time, we nearly got lost in a sandstorm.\""
  ],
  "words": [
   {
    "en": "strategy",
    "uz": "strategiya, reja"
   },
   {
    "en": "obstacle",
    "uz": "to'siq"
   },
   {
    "en": "alternative",
    "uz": "muqobil variant"
   },
   {
    "en": "practical",
    "uz": "amaliy"
   },
   {
    "en": "appropriate",
    "uz": "mos, munosib"
   },
   {
    "en": "implement",
    "uz": "amalga oshirmoq"
   },
   {
    "en": "take measures",
    "uz": "choralar ko'rmoq"
   },
   {
    "en": "hypothesis",
    "uz": "faraz"
   },
   {
    "en": "experiment",
    "uz": "tajriba"
   },
   {
    "en": "tackle",
    "uz": "hal qilmoq, kirishmoq"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "What had Aziz's mother made?",
    "options": [
     "plov",
     "a huge plate of samsa",
     "a cake",
     "soup"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "How many obstacles were on Nilufar's list?",
    "options": [
     "two",
     "three",
     "four",
     "five"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What did Kamila suggest?",
    "options": [
     "going alone",
     "a summer eco-camp run by the park",
     "asking the police",
     "waiting a year"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What is Diyor's hypothesis?",
    "options": [
     "The river near the forest has changed.",
     "There are no leopards.",
     "The map is fake.",
     "The forest is new."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "Who had been listening at the door?",
    "options": [
     "Aziz's mother",
     "Aziz's little sister",
     "Mr Hamidov",
     "the neighbour"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What did they promise about digging?",
    "options": [
     "They would dig at night.",
     "They wouldn't dig anywhere without permission.",
     "Diyor would dig alone.",
     "They would dig only near the river."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "We need a ___.",
    "answer": "strategy"
   },
   {
    "type": "gap",
    "q": "What about an ___?",
    "answer": "alternative"
   },
   {
    "type": "gap",
    "q": "My ___ is that the river near the forest has changed.",
    "answer": "hypothesis"
   },
   {
    "type": "gap",
    "q": "We need to ___ this properly.",
    "answer": "tackle"
   }
  ]
 },
 {
  "n": 4,
  "week": 2,
  "title": "Fifty Places",
  "grammar": "Narrative tenses (Past Continuous for background; Past Perfect)",
  "text": [
   "Registration for the eco-camp opened at nine o'clock on Monday morning. By five past nine, Diyor had already filled in the online form for all four of them. The camp had a limited capacity: only fifty participants from the whole country.",
   "\"Have we got places?\" asked Kamila. She was standing behind him, biting her nails.",
   "The screen was loading slowly. Then a message appeared: \"Thank you for signing up for Eco-Camp. Your registration is confirmed.\"",
   "Diyor jumped up so fast that his chair fell over. \"We're in!\"",
   "But there was a problem. The admission fee was higher than they had expected, and their savings were not enough. Kamila had spent most of her money on paints, and Diyor had bought a new phone in the spring.",
   "\"We have a deadline,\" said Nilufar. \"We have to pay by Friday.\"",
   "That week, they all worked. Aziz helped his uncle at his car repair shop. Kamila sold three of her paintings at an art fair. Nilufar gave English lessons to her neighbour's children. And Diyor fixed laptops for half of the school. On Thursday night, they had enough money.",
   "Two weeks later, they were standing at the bus station with their backpacks. The departure board showed their bus: Tashkent – Brichmulla, 7:30. The station was full of commuters and families. A loudspeaker was announcing the timetable.",
   "On the bus, there were other passengers going to the camp. A tall girl with short hair sat next to Kamila. \"Hi, I'm Madina, from Namangan,\" she said. \"Are you here for the forests or for the snow leopards?\"",
   "\"Both,\" said Kamila, and smiled.",
   "The bus left the city and climbed into the mountains. The road was narrow, and the river below was bright blue. When they finally arrived, the organiser, a young woman in a green jacket, was waiting for them. \"Welcome to Ugam-Chatkal,\" she said. \"I'm Zarina. I'm a ranger here. For the next three weeks, these mountains are your classroom.\""
  ],
  "words": [
   {
    "en": "registration",
    "uz": "ro'yxatdan o'tish"
   },
   {
    "en": "fill in",
    "uz": "to'ldirmoq"
   },
   {
    "en": "capacity",
    "uz": "sig'im, joylar soni"
   },
   {
    "en": "participant",
    "uz": "ishtirokchi"
   },
   {
    "en": "sign up for",
    "uz": "...ga yozilmoq"
   },
   {
    "en": "admission fee",
    "uz": "kirish to'lovi"
   },
   {
    "en": "savings",
    "uz": "jamg'arma"
   },
   {
    "en": "deadline",
    "uz": "oxirgi muddat"
   },
   {
    "en": "passenger",
    "uz": "yo'lovchi"
   },
   {
    "en": "organiser",
    "uz": "tashkilotchi"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "How many participants could the camp take?",
    "options": [
     "twenty",
     "forty",
     "fifty",
     "a hundred"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "Who filled in the online form?",
    "options": [
     "Nilufar",
     "Diyor",
     "Aziz",
     "Kamila"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What was the problem after registration?",
    "options": [
     "The camp was full.",
     "The admission fee was higher than expected.",
     "The bus was cancelled.",
     "Their parents said no."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "How did Kamila get money?",
    "options": [
     "She sold three paintings.",
     "She fixed laptops.",
     "She gave English lessons.",
     "She worked at a car shop."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "Who is Madina?",
    "options": [
     "a ranger",
     "a girl from Namangan going to the camp",
     "Kamila's cousin",
     "a bus driver"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Who is Zarina?",
    "options": [
     "a scientist",
     "the camp organiser and a ranger",
     "a journalist",
     "Madina's mother"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "The camp had a limited ___.",
    "answer": "capacity"
   },
   {
    "type": "gap",
    "q": "Their ___ were not enough.",
    "answer": "savings"
   },
   {
    "type": "gap",
    "q": "We have a ___.",
    "answer": "deadline"
   },
   {
    "type": "gap",
    "q": "On the bus, there were other ___ going to the camp.",
    "answer": "passengers"
   }
  ]
 },
 {
  "n": 5,
  "week": 2,
  "title": "Rumours in the Village",
  "grammar": "Past Perfect Continuous",
  "text": [
   "The camp was in a green valley near a small village. In the first few days, the participants learned about the forests, the birds and the rules of the park. But the friends soon noticed that something was wrong.",
   "On Wednesday, they walked down to the village to buy bread. An old farmer called Bobo Ergash was sitting outside his house. He looked tired and angry.",
   "\"My sheep are sick,\" he told them. \"All my livestock. For months, I had been wondering why. Then I realised: they had been drinking from the river.\"",
   "His neighbour, a woman selling apricots, agreed. \"Our harvest is smaller this year too. And it's not the rainfall. It rained enough. It's not pesticides either. We don't use them. Something is in the water.\"",
   "\"Has anyone told the authorities?\" asked Nilufar.",
   "Bobo Ergash laughed bitterly. \"There are a lot of rumours. People say that a new mine opened in the hills last year, upstream from here. Some people say it's polluting the river. But the mining company made a statement on TV. They said that they use no dangerous chemicals and follow every rule.\"",
   "\"And you don't believe them?\" asked Aziz.",
   "\"I believe my sheep,\" said the old man.",
   "The friends walked back to the camp in silence. Kamila was the first to speak. \"Before we came here, I had been imagining a peaceful adventure in the forest,\" she said. \"Not this.\"",
   "\"But this is exactly why Saodat hid the seeds,\" said Nilufar. \"For the day when the mountains need help.\"",
   "That evening, Diyor searched the internet. The local news coverage was very small: one short article and a video. In the video, a man in a suit was smiling. \"GreenPeak Minerals is a responsible, eco-friendly company,\" he said. \"These allegations are false.\"",
   "Diyor showed the video to the others. \"Who do you think is right?\"",
   "\"We don't know yet,\" said Nilufar. \"That's why we need evidence. And now we have a real reason for Diyor's experiment.\"",
   "Aziz felt a mix of frustration and enthusiasm. He was angry about the river, but he was also excited. For the first time, the adventure was not only about a map. It was about real people."
  ],
  "words": [
   {
    "en": "harvest",
    "uz": "hosil"
   },
   {
    "en": "rainfall",
    "uz": "yog'ingarchilik"
   },
   {
    "en": "livestock",
    "uz": "chorva mollari"
   },
   {
    "en": "rumour",
    "uz": "mish-mish"
   },
   {
    "en": "statement",
    "uz": "bayonot"
   },
   {
    "en": "allegation",
    "uz": "ayblov, da'vo"
   },
   {
    "en": "coverage",
    "uz": "yoritish (OAVda)"
   },
   {
    "en": "pesticide",
    "uz": "pestitsid, zaharli kimyoviy modda"
   },
   {
    "en": "frustration",
    "uz": "asabiylashish, alam"
   },
   {
    "en": "enthusiasm",
    "uz": "ishtiyoq, g'ayrat"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "Why were Bobo Ergash's sheep sick?",
    "options": [
     "They were old.",
     "They had been drinking from the river.",
     "They ate bad grass.",
     "Nobody knows."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What did the apricot seller say?",
    "options": [
     "Her harvest is smaller this year.",
     "There was no rain.",
     "She sells a lot.",
     "The mine is good."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What do people say about the new mine?",
    "options": [
     "It is closed.",
     "It might be polluting the river.",
     "It is a museum.",
     "It gives free water."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What did the mining company say on TV?",
    "options": [
     "They use no dangerous chemicals.",
     "They will close the mine.",
     "The river is dirty.",
     "They are sorry."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What had Kamila been imagining?",
    "options": [
     "a peaceful adventure in the forest",
     "a dangerous adventure",
     "a holiday at the sea",
     "a trip to a city"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What is the name of the mining company?",
    "options": [
     "GreenPeak Minerals",
     "Tashkent Gold",
     "Mountain Water",
     "Silk Road Mining"
    ],
    "answer": 0
   },
   {
    "type": "gap",
    "q": "Our ___ is smaller this year too.",
    "answer": "harvest"
   },
   {
    "type": "gap",
    "q": "And it's not the ___.",
    "answer": "rainfall"
   },
   {
    "type": "gap",
    "q": "There are a lot of ___.",
    "answer": "rumours"
   },
   {
    "type": "gap",
    "q": "These ___ are false.",
    "answer": "allegations"
   }
  ]
 },
 {
  "n": 6,
  "week": 2,
  "title": "Testing the Water",
  "grammar": "Past Perfect Continuous vs Past Perfect Simple",
  "text": [
   "The camp's science teacher was a cheerful man called Mr Yusupov. He had been working with water samples for twenty years, and he loved Diyor's idea.",
   "\"An experiment? Excellent,\" he said. \"But it must be precise. We will evaluate the water at five points along the river, from the camp up to the hills. And we must be consistent: same time, same equipment, same method.\"",
   "For three days, the friends climbed along the river with small bottles and a portable test kit. Diyor recorded everything on a tablet. Nilufar wrote notes. Kamila took photos of every point, and Aziz carried the heavy bag, as usual.",
   "At first, the results were normal. But then a pattern began to emerge. The closer they got to the hills, the worse the water became. At the last point, just below the mine, the test kit turned dark orange.",
   "Mr Yusupov looked at the results for a long time. \"These numbers indicate heavy metals in the water,\" he said quietly. \"Probably from mining waste. It's not a final result. We need a laboratory to be sure. But this is relevant information. Apparently, somebody has been putting waste into the river for months.\"",
   "\"So the farmers were right,\" said Kamila. \"Now we need to identify the source.\"",
   "\"It seems so,\" said Mr Yusupov. \"Consequently, the sheep and the fields are suffering. And if this continues, the implications for the forest are serious. Wild apple trees need clean water.\"",
   "That night, nobody could sleep. The friends sat outside their tent under the stars.",
   "\"Before we started, I had been hoping that the company was telling the truth,\" said Nilufar.",
   "\"Me too,\" said Aziz. \"But the numbers don't lie.\"",
   "Diyor was looking at his tablet. Then he frowned. \"That's strange,\" he said. \"Somebody has been trying to log into my account. Five times tonight.\"",
   "The others looked at him. \"Change your password,\" said Nilufar. \"Now.\"",
   "Above them, somewhere in the dark, they heard a soft buzzing sound. It moved across the sky and disappeared towards the hills."
  ],
  "words": [
   {
    "en": "precise",
    "uz": "aniq"
   },
   {
    "en": "evaluate",
    "uz": "baholamoq"
   },
   {
    "en": "consistent",
    "uz": "izchil, bir xil"
   },
   {
    "en": "pattern",
    "uz": "qonuniyat, naqsh"
   },
   {
    "en": "indicate",
    "uz": "ko'rsatmoq"
   },
   {
    "en": "relevant",
    "uz": "tegishli, muhim"
   },
   {
    "en": "apparently",
    "uz": "aftidan"
   },
   {
    "en": "consequently",
    "uz": "natijada"
   },
   {
    "en": "implication",
    "uz": "oqibat, ta'sir"
   },
   {
    "en": "identify",
    "uz": "aniqlamoq"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "Who is Mr Yusupov?",
    "options": [
     "a ranger",
     "the camp's science teacher",
     "a farmer",
     "the mine manager"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "At how many points did they test the water?",
    "options": [
     "three",
     "five",
     "ten",
     "one"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What happened at the last point, below the mine?",
    "options": [
     "The water was perfect.",
     "The test kit turned dark orange.",
     "They saw a leopard.",
     "Diyor fell in the river."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What do the numbers indicate?",
    "options": [
     "heavy metals in the water",
     "too much salt",
     "nothing",
     "sugar"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What did Diyor notice on his tablet?",
    "options": [
     "Somebody had been trying to log into his account.",
     "The battery was dead.",
     "A message from Malohat.",
     "A photo of a leopard."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What did they hear above them?",
    "options": [
     "an owl",
     "a soft buzzing sound",
     "a plane landing",
     "thunder"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "But it must be ___.",
    "answer": "precise"
   },
   {
    "type": "gap",
    "q": "But then a ___ began to emerge.",
    "answer": "pattern"
   },
   {
    "type": "gap",
    "q": "These numbers ___ heavy metals in the water.",
    "answer": "indicate"
   },
   {
    "type": "gap",
    "q": "___, the sheep and the fields are suffering.",
    "answer": "consequently"
   }
  ]
 },
 {
  "n": 7,
  "week": 3,
  "title": "Getting Used to the Mountains",
  "grammar": "used to / be used to / get used to",
  "text": [
   "After a week at the camp, the friends were getting used to mountain life. At home, Diyor used to sleep until ten. Now he got up at six every morning because Ranger Zarina blew a whistle outside the tents.",
   "\"I'll never get used to that whistle,\" he complained.",
   "\"You will,\" laughed Zarina. \"Everybody does.\"",
   "The days were full. The participants learned how to monitor birds, how to identify trees and how to cope with sudden changes in the weather. Kamila had never been good at sport, but she adapted quickly. She was used to sitting for hours with her paints, so she was very patient when they were watching animals. In two weeks, they all acquired more practical skills than in a whole year at school, and Kamila even managed to overcome her fear of heights.",
   "Aziz was not used to listening to other people. At school, he used to be the one who made all the decisions. But in the mountains, he had to follow Zarina's rules. \"Hunting is strictly prohibited in the park,\" she told them on the first day. \"Fires are prohibited outside the camp. And nobody goes into the high valleys without a ranger. That minimises the risk.\"",
   "Despite the rules, Aziz enjoyed the camp more than he had expected. Zarina's knowledge was amazing. She could read the forest like a book. \"Rangers don't only protect animals,\" she explained one evening. \"We encourage local people to protect them too. If the villagers love the forest, it will survive.\"",
   "Moreover, Zarina had seen the snow leopard. \"Only twice in ten years,\" she said. \"They are like ghosts. You don't find them. They find you.\"",
   "The friends looked at each other. \"Have you ever seen this symbol?\" asked Nilufar. She showed Zarina the snow leopard on Saodat's map, but not the whole map.",
   "Zarina studied it. \"That's the old sign of the Leopard Rock, high up the valley. Local people used to say it was a magic place. Why?\"",
   "\"Just curious,\" said Nilufar.",
   "Zarina looked at her with a small smile. \"Curiosity is good. But remember the rule: not without a ranger.\"",
   "Later, Diyor whispered, \"She knows something.\"",
   "\"Of course she does,\" said Kamila. \"She's a ranger. She knows everything.\""
  ],
  "words": [
   {
    "en": "adapt",
    "uz": "moslashmoq"
   },
   {
    "en": "cope with",
    "uz": "bardosh bermoq, uddalamoq"
   },
   {
    "en": "monitor",
    "uz": "kuzatmoq"
   },
   {
    "en": "prohibit",
    "uz": "taqiqlamoq"
   },
   {
    "en": "minimise the risk",
    "uz": "xavfni kamaytirmoq"
   },
   {
    "en": "despite",
    "uz": "...ga qaramay"
   },
   {
    "en": "encourage",
    "uz": "rag'batlantirmoq"
   },
   {
    "en": "moreover",
    "uz": "bundan tashqari"
   },
   {
    "en": "acquire",
    "uz": "egallamoq"
   },
   {
    "en": "overcome",
    "uz": "yengib o'tmoq"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "What time did Diyor use to get up at home?",
    "options": [
     "six",
     "eight",
     "ten",
     "twelve"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "Why does Diyor get up at six now?",
    "options": [
     "He has an alarm.",
     "Ranger Zarina blows a whistle.",
     "He is hungry.",
     "Aziz wakes him up."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What was Aziz not used to?",
    "options": [
     "sleeping in a tent",
     "listening to other people",
     "eating outside",
     "walking"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What is strictly prohibited in the park?",
    "options": [
     "hunting",
     "walking",
     "drawing",
     "swimming"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "How many times has Zarina seen the snow leopard?",
    "options": [
     "never",
     "twice in ten years",
     "every week",
     "once a year"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What is the Leopard Rock, according to Zarina?",
    "options": [
     "a hotel",
     "an old magic place high up the valley",
     "a mine",
     "a village"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "After a week at the camp, the friends were getting ___ to mountain life.",
    "answer": "used"
   },
   {
    "type": "gap",
    "q": "Kamila had never been good at sport, but she ___ quickly.",
    "answer": "adapted"
   },
   {
    "type": "gap",
    "q": "Hunting is strictly ___ in the park.",
    "answer": "prohibited"
   },
   {
    "type": "gap",
    "q": "___ the rules, Aziz enjoyed the camp more than he had expected.",
    "answer": "despite"
   }
  ]
 },
 {
  "n": 8,
  "week": 3,
  "title": "The Mine",
  "grammar": "Future Continuous (will be doing)",
  "text": [
   "On Saturday, Zarina took the group to visit the mine. \"It's important to hear every side,\" she said. \"You will meet the people who work there.\"",
   "The mine was enormous. Huge trucks were moving up and down the hill, and the noise was terrible. At the gate, a young engineer called Javlon met them. He was friendly and proud of his job.",
   "\"This mine is the biggest employer in the valley,\" he explained. \"Before it opened, there was a lot of poverty here. Young people used to leave for Russia to find work. Now, three hundred local residents work here. Next year, we will be employing even more. The recruitment has already started.\"",
   "\"What do you produce?\" asked Nilufar.",
   "\"Copper, mainly. There is a huge demand for copper all over the world. It's used in phones, cars and solar panels. We are part of a global supply chain.\"",
   "Aziz asked the difficult question. \"What about the river? The farmers say their sheep are sick.\"",
   "Javlon's smile disappeared. \"I've heard that. I don't know anything about it. I'm an engineer, not a manager.\" He looked around nervously. \"But if the mine closes, a lot of families will lose their job security. Water is scarce here, and so are jobs.\"",
   "On the way back, the friends were quiet.",
   "\"It's complicated,\" said Kamila. \"The mine helps people, but it might be hurting the river.\"",
   "\"Both things can be true,\" said Nilufar. \"The question is whether they are using too much water and putting excessive waste into the river. If they are, there will be severe consequences for everyone, including the workers.\"",
   "Diyor checked his phone. \"This time next week, Mr Yusupov's friend will be testing our samples in a laboratory in Tashkent. Then we'll know.\"",
   "Aziz looked back at the mine. On the top of the hill, a man in a suit was watching them through binoculars. It was the man from the video.",
   "\"We'll be meeting him soon,\" said Aziz. \"I'm sure of it.\""
  ],
  "words": [
   {
    "en": "employer",
    "uz": "ish beruvchi"
   },
   {
    "en": "poverty",
    "uz": "qashshoqlik"
   },
   {
    "en": "local residents",
    "uz": "mahalliy aholi"
   },
   {
    "en": "recruitment",
    "uz": "ishga yollash"
   },
   {
    "en": "demand",
    "uz": "talab"
   },
   {
    "en": "supply chain",
    "uz": "ta'minot zanjiri"
   },
   {
    "en": "job security",
    "uz": "ish o'rnining kafolati"
   },
   {
    "en": "scarce",
    "uz": "kam, tanqis"
   },
   {
    "en": "excessive",
    "uz": "haddan tashqari"
   },
   {
    "en": "severe consequences",
    "uz": "jiddiy oqibatlar"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "Who met the group at the gate?",
    "options": [
     "the manager",
     "a young engineer called Javlon",
     "a farmer",
     "a police officer"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "How many local residents work at the mine?",
    "options": [
     "thirty",
     "three hundred",
     "three thousand",
     "fifty"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What does the mine mainly produce?",
    "options": [
     "gold",
     "copper",
     "coal",
     "silver"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What did Javlon say when Aziz asked about the river?",
    "options": [
     "He knows everything.",
     "He doesn't know anything about it.",
     "The river is clean.",
     "He will close the mine."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "When will the samples be tested in a laboratory?",
    "options": [
     "today",
     "this time next week",
     "next year",
     "never"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Who was watching them from the top of the hill?",
    "options": [
     "Zarina",
     "the man from the video",
     "Javlon",
     "Bobo Ergash"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "This mine is the biggest ___ in the valley.",
    "answer": "employer"
   },
   {
    "type": "gap",
    "q": "Before it opened, there was a lot of ___ here.",
    "answer": "poverty"
   },
   {
    "type": "gap",
    "q": "The ___ has already started.",
    "answer": "recruitment"
   },
   {
    "type": "gap",
    "q": "Water is ___ here, and so are jobs.",
    "answer": "scarce"
   }
  ]
 },
 {
  "n": 9,
  "week": 3,
  "title": "By the End of the Week",
  "grammar": "Future Perfect (will have done)",
  "text": [
   "Mr Yusupov gathered the friends in the science tent. \"Here is the plan,\" he said. \"A proper scientific study needs a clear hypothesis, a good method and reliable data. Nobody will believe a few orange test results. By Friday, we will have collected forty samples. By next Wednesday, the laboratory will have finished the analysis. And by the end of the camp, we will have written a full report.\"",
   "\"Forty samples!\" said Diyor. \"By Friday, my legs will have walked to China.\"",
   "They worked hard. They took samples from the river, the soil and even the leaves of the apple trees. Nilufar designed a short survey for the villagers: how many animals were sick, when the problems started, and where people got their water.",
   "\"We need to be careful,\" Mr Yusupov told them. \"If our data is biased, the company will say our study is not credible. We must conduct the research honestly, even if the result is not what we expect.\"",
   "While they were working near the forest, Kamila noticed something. Many old apple trees had dry branches, and there were very few young trees. \"The forest isn't growing anymore,\" she said. \"It's only getting older.\"",
   "Zarina was with them. \"You're right,\" she said. \"This whole ecosystem is in danger. When the trees die, the birds and the animals lose their homes. Some species are close to extinction already.\"",
   "\"Saodat wrote about this,\" whispered Nilufar to Aziz. \"A hundred years ago, she was afraid of exactly this.\"",
   "On Thursday night, they counted their bottles. There were forty-two.",
   "\"By the time we go home,\" said Aziz, \"we will have done something real.\"",
   "\"Or,\" said Diyor, \"we will have become the most tired teenagers in Uzbekistan.\"",
   "Before they went to sleep, Zarina came to their tent. She spoke quietly. \"I saw your map today,\" she said. \"The whole map, when Kamila dropped her bag. I know what the Leopard Rock is. On Sunday, I'm going on a patrol up the valley. If you want, you can come with me.\""
  ],
  "words": [
   {
    "en": "hypothesis",
    "uz": "faraz"
   },
   {
    "en": "reliable",
    "uz": "ishonchli"
   },
   {
    "en": "data",
    "uz": "ma'lumotlar"
   },
   {
    "en": "analysis",
    "uz": "tahlil"
   },
   {
    "en": "sample",
    "uz": "namuna"
   },
   {
    "en": "conduct",
    "uz": "o'tkazmoq (tadqiqot)"
   },
   {
    "en": "biased",
    "uz": "xolis bo'lmagan, tarafkash"
   },
   {
    "en": "credible",
    "uz": "ishonchga loyiq"
   },
   {
    "en": "ecosystem",
    "uz": "ekotizim"
   },
   {
    "en": "extinction",
    "uz": "yo'qolib ketish"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "How many samples will they have collected by Friday?",
    "options": [
     "ten",
     "twenty",
     "forty",
     "a hundred"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What did Nilufar design?",
    "options": [
     "a website",
     "a short survey for the villagers",
     "a poster",
     "a water filter"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why must the data not be biased?",
    "options": [
     "The company will say the study is not credible.",
     "It's too expensive.",
     "Zarina will be angry.",
     "The laboratory is closed."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What did Kamila notice about the forest?",
    "options": [
     "There were very few young trees.",
     "It was growing fast.",
     "It had too many birds.",
     "It was on fire."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "How many bottles did they count on Thursday?",
    "options": [
     "forty",
     "forty-two",
     "thirty",
     "fifty"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What did Zarina offer?",
    "options": [
     "to take them on a patrol up the valley on Sunday",
     "to send them home",
     "to buy the map",
     "to call the police"
    ],
    "answer": 0
   },
   {
    "type": "gap",
    "q": "A proper scientific study needs a clear hypothesis, a good method and ___ data.",
    "answer": "reliable"
   },
   {
    "type": "gap",
    "q": "By next Wednesday, the laboratory will have finished the ___.",
    "answer": "analysis"
   },
   {
    "type": "gap",
    "q": "We must ___ the research honestly.",
    "answer": "conduct"
   },
   {
    "type": "gap",
    "q": "This whole ___ is in danger.",
    "answer": "ecosystem"
   }
  ]
 },
 {
  "n": 10,
  "week": 4,
  "title": "Tracks in the Snow",
  "grammar": "Modal verbs of deduction: must / might / can't (present)",
  "text": [
   "On Sunday, they left the camp before sunrise. Zarina walked first, with a rifle for emergencies and a radio. The path went up through the forest and then above it, into a valley of rocks and old snow.",
   "After four hours, Zarina stopped and pointed at the ground. In the snow, there were large round footprints.",
   "\"Those can't be a dog's tracks,\" said Aziz. \"They're too big.\"",
   "\"They might be a wolf's,\" said Diyor nervously.",
   "Zarina knelt down. \"No. Look at the shape. No claws. And see the long line next to them? That's the tail. These must be a snow leopard's tracks. And they're fresh. It must be close.\"",
   "Everybody went silent. Kamila took out her sketchbook with shaking hands.",
   "Zarina explained in a low voice. \"Thirty years ago, there were about twenty leopards in this park. For a long time, the number remained stable. Then it began to decline. At first it was a gradual decline, then a sharp one. Now there might be only six or seven. Scientists believe the decline can be attributed to several causes: poachers, fewer wild goats to hunt, and new roads. The mine has made it worse. Many of the problems originate from the new mine road, which triggered a lot of changes. Since it opened, the numbers have dropped dramatically.\"",
   "\"Is there a correlation between the mine and the leopards?\" asked Nilufar.",
   "\"We think so. The noise and the trucks frighten the goats, and the leopards follow the goats. When one thing changes, everything changes.\"",
   "They walked on. Two hours later, they reached a huge grey rock. On its side, someone had carved a snow leopard, the same as on the map.",
   "\"The Leopard Rock,\" said Zarina. \"Your Saodat must have been here.\"",
   "Nilufar checked the map. \"The notebook says: 'Walk from the leopard's eye towards the morning sun, a hundred steps.'\"",
   "They found the eye: a small round hole in the carving. Aziz turned towards the east and started to count. At step ninety-eight, he stopped. In front of him, there was a steep cliff.",
   "\"It can't be here,\" he said. \"There's nothing.\"",
   "Then Kamila whispered, \"Look up.\"",
   "On the cliff above them, something was moving. Two pale green eyes were watching them."
  ],
  "words": [
   {
    "en": "decline",
    "uz": "kamayish, pasayish"
   },
   {
    "en": "gradual",
    "uz": "asta-sekin"
   },
   {
    "en": "sharp",
    "uz": "keskin"
   },
   {
    "en": "be attributed to",
    "uz": "...ga bog'lanmoq, ...dan deb hisoblanmoq"
   },
   {
    "en": "cause",
    "uz": "sabab"
   },
   {
    "en": "dramatically",
    "uz": "keskin ravishda"
   },
   {
    "en": "correlation",
    "uz": "o'zaro bog'liqlik"
   },
   {
    "en": "trigger",
    "uz": "sabab bo'lmoq, qo'zg'atmoq"
   },
   {
    "en": "remain stable",
    "uz": "barqaror qolmoq"
   },
   {
    "en": "originate",
    "uz": "kelib chiqmoq"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "What did Zarina carry?",
    "options": [
     "a camera",
     "a rifle for emergencies and a radio",
     "a map",
     "food"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why can't the tracks be a dog's?",
    "options": [
     "They are too big.",
     "They are too small.",
     "They are old.",
     "They have claws."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "How many leopards might there be in the park now?",
    "options": [
     "about twenty",
     "only six or seven",
     "a hundred",
     "none"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why do the leopards follow the goats?",
    "options": [
     "They hunt them.",
     "They are friends.",
     "They are lost.",
     "They like the noise."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What was carved on the Leopard Rock?",
    "options": [
     "a snow leopard",
     "a sword",
     "a star",
     "a tree"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What was watching them from the cliff?",
    "options": [
     "a bird",
     "two pale green eyes",
     "a man",
     "a goat"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "At first it was a ___ decline, then a sharp one.",
    "answer": "gradual"
   },
   {
    "type": "gap",
    "q": "The decline can be ___ to several causes.",
    "answer": "attributed"
   },
   {
    "type": "gap",
    "q": "The numbers have dropped ___.",
    "answer": "dramatically"
   },
   {
    "type": "gap",
    "q": "Is there a ___ between the mine and the leopards?",
    "answer": "correlation"
   }
  ]
 },
 {
  "n": 11,
  "week": 4,
  "title": "Ranger Zarina",
  "grammar": "Modal verbs of deduction (present and past introduction)",
  "text": [
   "For a long moment, nobody breathed. The snow leopard was lying on a rock above them. Its fur was grey and white, with black spots, and its tail was almost as long as its body. It looked at them calmly, as if it had been waiting.",
   "Then it stood up and disappeared behind the rocks, as quietly as smoke.",
   "\"It must be a female,\" whispered Zarina. \"She's protecting something up there.\"",
   "Aziz looked at the place where the leopard had been. \"Saodat wrote: 'where only the leopard can see them.' The seeds might be up there!\"",
   "\"Not today,\" said Zarina firmly. \"It's too late, and the weather is changing. We'll come back with ropes.\"",
   "On the way down, the friends asked Zarina about her life. She was twenty-eight. She had grown up in a poor village in these mountains. \"Girls from my village didn't usually go to university,\" she said. \"There were a lot of barriers. My family was disadvantaged. We didn't have money for books or for the bus to the city.\"",
   "\"So how did you become a ranger?\" asked Kamila.",
   "\"When I was fifteen, I did an internship at this park during the summer. The old ranger, Bobo Shokir, taught me everything: how to read tracks, how to use a radio, how to talk to poachers. It was like an apprenticeship. His expertise changed my life. Then I won a scholarship to study biology.\"",
   "\"That must have been hard,\" said Nilufar.",
   "\"It was. But it broadened my horizons and gave me a new perspective. Bobo Shokir's lessons gave me real competence. Before, I only saw my village. Now I see the whole mountain, and the world.\"",
   "Aziz thought about that. \"So you understand both sides: the villagers and the animals.\"",
   "\"Exactly. You have to take everything into account. You can't protect animals if people are hungry. Awareness is important, but people also need jobs.\"",
   "Diyor was walking behind them. Suddenly he stopped. \"Zarina, you can't have seen this,\" he said, holding up his phone. He had found a signal on the ridge. There was a new message from Mr Yusupov: \"Laboratory results ready. Call me. It's worse than we thought.\""
  ],
  "words": [
   {
    "en": "barrier",
    "uz": "to'siq"
   },
   {
    "en": "disadvantaged",
    "uz": "imkoniyati cheklangan, kam ta'minlangan"
   },
   {
    "en": "internship",
    "uz": "amaliyot (stajirovka)"
   },
   {
    "en": "apprenticeship",
    "uz": "shogirdlik"
   },
   {
    "en": "expertise",
    "uz": "mahorat, tajriba"
   },
   {
    "en": "competence",
    "uz": "malaka"
   },
   {
    "en": "broaden one's horizons",
    "uz": "dunyoqarashni kengaytirmoq"
   },
   {
    "en": "take into account",
    "uz": "hisobga olmoq"
   },
   {
    "en": "awareness",
    "uz": "xabardorlik"
   },
   {
    "en": "perspective",
    "uz": "nuqtai nazar"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "What did the snow leopard do?",
    "options": [
     "It attacked them.",
     "It looked at them and disappeared behind the rocks.",
     "It ran down the valley.",
     "It slept."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why didn't they climb up that day?",
    "options": [
     "It was too late and the weather was changing.",
     "Zarina was afraid.",
     "They had no map.",
     "The leopard was there."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "Where did Zarina grow up?",
    "options": [
     "in Tashkent",
     "in a poor village in these mountains",
     "in Samarkand",
     "abroad"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Who taught Zarina everything?",
    "options": [
     "her father",
     "an old ranger, Bobo Shokir",
     "Mr Yusupov",
     "a university teacher"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What did Zarina win?",
    "options": [
     "a prize for photos",
     "a scholarship to study biology",
     "a car",
     "a race"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What did Mr Yusupov's message say?",
    "options": [
     "The water is clean.",
     "The results are worse than we thought.",
     "Come home now.",
     "The laboratory is closed."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "There were a lot of ___.",
    "answer": "barriers"
   },
   {
    "type": "gap",
    "q": "When I was fifteen, I did an ___ at this park.",
    "answer": "internship"
   },
   {
    "type": "gap",
    "q": "His ___ changed my life.",
    "answer": "expertise"
   },
   {
    "type": "gap",
    "q": "You have to take everything into ___.",
    "answer": "account"
   }
  ]
 },
 {
  "n": 12,
  "week": 4,
  "title": "The Drone",
  "grammar": "Past modals of deduction: must have / might have / can't have",
  "text": [
   "When they got back to the camp, it was dark. Diyor immediately called Mr Yusupov.",
   "\"The laboratory has found high levels of copper and arsenic in the water,\" said the teacher. \"Much higher than the legal limit. Someone must have been putting mining waste directly into the river.\"",
   "But that wasn't the only problem. When the friends reached their tent, they found it open. Their bags were on the floor, and their notebooks had been thrown around.",
   "\"Someone must have searched our tent,\" said Nilufar.",
   "\"The map!\" said Aziz. He checked his jacket. The map was still in his inner pocket. He had taken it with him to the mountain. \"They can't have found it.\"",
   "Diyor was looking at his tablet. His face was white. \"It's worse,\" he said. \"Someone has hacked my cloud account. They must have guessed my password. All our photos of the river, the water data, everything is gone. Deleted.\"",
   "\"Who could have done that?\" asked Kamila.",
   "\"Somebody who knows a lot about cybersecurity,\" said Diyor. \"This was unauthorized access by a professional, not a kid. And they might have read all our messages too. It's a total data breach.\"",
   "Aziz remembered the buzzing sound in the night. \"The drone,\" he said. \"Somebody has been monitoring us from the sky. It's surveillance. They must have seen us at the river with the test kit.\"",
   "Nilufar sat down. \"So the company knows about our study. And they want to stop it.\"",
   "For a moment, everyone felt afraid. Then Diyor smiled slowly. \"But they made one mistake,\" he said. \"They thought I keep my data in only one place.\"",
   "He took a small USB stick out of his sock. \"Encrypted. Password-protected. Every photo, every number. I copied everything yesterday. Safeguard your data, kids.\"",
   "Kamila hugged him. \"Diyor, you're a genius.\"",
   "\"I know,\" said Diyor. \"I have been telling you that for years.\"",
   "But Aziz was looking at the dark hills. Somewhere up there, someone was watching. Their privacy was gone, and this was no longer a school project. \"From now on,\" he said, \"nothing goes online. Nothing.\""
  ],
  "words": [
   {
    "en": "cybersecurity",
    "uz": "kiberxavfsizlik"
   },
   {
    "en": "password",
    "uz": "parol"
   },
   {
    "en": "data breach",
    "uz": "ma'lumotlar sizib chiqishi"
   },
   {
    "en": "monitor",
    "uz": "kuzatib turmoq"
   },
   {
    "en": "surveillance",
    "uz": "kuzatuv"
   },
   {
    "en": "encryption",
    "uz": "shifrlash"
   },
   {
    "en": "safeguard",
    "uz": "himoya qilmoq, asramoq"
   },
   {
    "en": "privacy",
    "uz": "shaxsiy daxlsizlik"
   },
   {
    "en": "unauthorized",
    "uz": "ruxsatsiz"
   },
   {
    "en": "hack",
    "uz": "buzib kirmoq (xakerlik)"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "What did the laboratory find in the water?",
    "options": [
     "salt",
     "high levels of copper and arsenic",
     "nothing",
     "sugar"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What did they find when they reached their tent?",
    "options": [
     "a leopard",
     "the tent open and their bags on the floor",
     "a letter",
     "Zarina"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Where was the map?",
    "options": [
     "in the tent",
     "in Aziz's inner pocket",
     "in Diyor's bag",
     "with Zarina"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What happened to Diyor's cloud account?",
    "options": [
     "Someone hacked it and deleted the data.",
     "It was full.",
     "He forgot the password.",
     "Nothing."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "Where did Diyor keep a copy of the data?",
    "options": [
     "on a USB stick in his sock",
     "in the tent",
     "on Kamila's phone",
     "in the laboratory"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What did Aziz decide?",
    "options": [
     "Nothing goes online from now on.",
     "They will go home.",
     "They will post everything.",
     "They will sell the map."
    ],
    "answer": 0
   },
   {
    "type": "gap",
    "q": "Someone must have ___ our tent.",
    "answer": "searched"
   },
   {
    "type": "gap",
    "q": "They must have guessed my ___.",
    "answer": "password"
   },
   {
    "type": "gap",
    "q": "It's a total data ___.",
    "answer": "breach"
   },
   {
    "type": "gap",
    "q": "___ your data, kids.",
    "answer": "safeguard"
   }
  ]
 },
 {
  "n": 13,
  "week": 5,
  "title": "The Manager",
  "grammar": "Past modals: must have / can't have / should have",
  "text": [
   "The next morning, a black car arrived at the camp. A man in an expensive suit got out. It was the man from the video: Rustam Qodirov, the manager of GreenPeak Minerals.",
   "He asked to speak to \"the young scientists\". Zarina agreed, but she stayed in the tent with them.",
   "Mr Qodirov smiled widely. \"I hear you have been studying our river,\" he said. \"That's wonderful. Young people should care about nature. But I'm afraid your tests must have been wrong. Cheap test kits often make mistakes.\"",
   "\"We sent the samples to a laboratory in Tashkent,\" said Nilufar calmly. \"The levels of arsenic are twelve times higher than the legal limit.\"",
   "For a second, his smile disappeared. Then it came back. \"Laboratories make mistakes too. You must understand: this mine is very important. We have increased productivity by forty percent this year. Our efficiency is the best in the country. Before we came, unemployment here was terrible. Families had almost no income. We have helped to alleviate poverty in the whole valley.\"",
   "\"We understand that,\" said Aziz. \"But someone must have put waste into the river. Who is responsible? Where is the accountability?\"",
   "\"There are no problems with regulation,\" said Mr Qodirov. \"We follow every rule.\"",
   "Kamila spoke quietly. \"Then why did someone search our tent?\"",
   "Mr Qodirov stood up. \"I don't know what you're talking about. And I know nothing about your deleted photos. I came here to be friendly. But let me give you some advice. You are children. You can't have understood everything. Sometimes it's better to weigh the risks before you make accusations.\" He looked at Zarina. \"And rangers should remember who pays for the new road to this park.\"",
   "After he left, nobody spoke for a while.",
   "\"That was a threat,\" said Diyor.",
   "\"It's an ethical dilemma for a lot of people,\" said Zarina. \"The mine gives jobs, but it might be destroying the valley. Somebody has to strike a balance. But lying is never part of the balance.\"",
   "Nilufar looked at her notes. \"He shouldn't have mentioned the deleted data,\" she said slowly. \"We never told anyone about it. How did he know?\""
  ],
  "words": [
   {
    "en": "productivity",
    "uz": "unumdorlik"
   },
   {
    "en": "efficiency",
    "uz": "samaradorlik"
   },
   {
    "en": "unemployment",
    "uz": "ishsizlik"
   },
   {
    "en": "income",
    "uz": "daromad"
   },
   {
    "en": "alleviate poverty",
    "uz": "qashshoqlikni kamaytirmoq"
   },
   {
    "en": "accountability",
    "uz": "javobgarlik"
   },
   {
    "en": "regulation",
    "uz": "qoida, tartibga solish"
   },
   {
    "en": "weigh the risks",
    "uz": "xavflarni o'lchab ko'rmoq"
   },
   {
    "en": "ethical dilemma",
    "uz": "axloqiy dilemma"
   },
   {
    "en": "strike a balance",
    "uz": "muvozanatni topmoq"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "Who is Rustam Qodirov?",
    "options": [
     "a scientist",
     "the manager of GreenPeak Minerals",
     "a ranger",
     "a journalist"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What does he say about their tests?",
    "options": [
     "They must have been wrong.",
     "They are perfect.",
     "He wants to buy them.",
     "He has never heard of them."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "How much higher than the legal limit is the arsenic?",
    "options": [
     "two times",
     "five times",
     "twelve times",
     "a hundred times"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What does Mr Qodirov say the mine has done?",
    "options": [
     "closed many shops",
     "helped to alleviate poverty in the valley",
     "built a school",
     "cleaned the river"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What did Zarina say about lying?",
    "options": [
     "It is sometimes necessary.",
     "It is never part of the balance.",
     "It is the manager's job.",
     "Everybody lies."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why is Nilufar suspicious at the end?",
    "options": [
     "He knew about the deleted data, but they never told anyone.",
     "He came in a black car.",
     "He was friendly.",
     "He wore a suit."
    ],
    "answer": 0
   },
   {
    "type": "gap",
    "q": "We have increased ___ by forty percent this year.",
    "answer": "productivity"
   },
   {
    "type": "gap",
    "q": "Before we came, ___ here was terrible.",
    "answer": "unemployment"
   },
   {
    "type": "gap",
    "q": "Where is the ___?",
    "answer": "accountability"
   },
   {
    "type": "gap",
    "q": "Somebody has to strike a ___.",
    "answer": "balance"
   }
  ]
 },
 {
  "n": 14,
  "week": 5,
  "title": "The Snare",
  "grammar": "should have / shouldn't have / could have",
  "text": [
   "Two days later, the friends went back up the valley with Zarina to set up camera traps, small cameras that take photos when an animal walks past. Near the Leopard Rock, Kamila suddenly cried out.",
   "Between two bushes, there was a metal wire with a loop: a snare. Inside it, there was a dead wild goat.",
   "Zarina's face went hard. \"Poachers,\" she said. \"They put snares for goats, but leopards get caught too. Hunting endangered species is a serious crime. If they're caught, the penalty is a big fine or prison.\"",
   "\"We saw a man near here on Sunday,\" said Aziz suddenly. \"A man with a big bag. We thought he was a shepherd.\"",
   "\"You should have told me,\" said Zarina. \"I could have followed him.\"",
   "Aziz felt terrible. \"I'm sorry. We shouldn't have kept quiet. We didn't think.\"",
   "\"It's OK. Now you're a witness. That's important.\" Zarina took photos of the snare and wrote down the GPS position. \"This is evidence. I'll report it to the police and start an investigation.\"",
   "They set up three cameras near the snare. \"The offender usually comes back to check his snares,\" Zarina explained. \"If he comes back, the camera will catch him.\"",
   "On the way down, Diyor was thinking. \"What if the poachers and the mine are connected?\" he said. \"The new mine road goes right up the valley. Before the road, the poachers couldn't have reached this place so easily.\"",
   "\"That's possible,\" said Zarina. \"The road has made everything easier: for trucks, for poachers, for everyone who wants to hurt this place.\"",
   "A week later, they checked the cameras. On the first camera, they saw a fox. On the second, a bear. On the third, at 3:14 in the morning, a man was standing next to the snare. He was wearing a GreenPeak Minerals jacket.",
   "\"We have a suspect,\" said Zarina quietly.",
   "Nilufar looked at the photo for a long time. \"He could have been anyone,\" she said. \"But he's wearing their jacket. That's not a coincidence.\"",
   "The wildlife of the valley had a new enemy, and now they could see his face."
  ],
  "words": [
   {
    "en": "endangered species",
    "uz": "yo'qolib borayotgan turlar"
   },
   {
    "en": "penalty",
    "uz": "jazo"
   },
   {
    "en": "fine",
    "uz": "jarima"
   },
   {
    "en": "witness",
    "uz": "guvoh"
   },
   {
    "en": "evidence",
    "uz": "dalil"
   },
   {
    "en": "investigation",
    "uz": "tergov"
   },
   {
    "en": "offender",
    "uz": "huquqbuzar"
   },
   {
    "en": "suspect",
    "uz": "gumondor"
   },
   {
    "en": "wildlife",
    "uz": "yovvoyi tabiat"
   },
   {
    "en": "crime",
    "uz": "jinoyat"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "What are camera traps?",
    "options": [
     "small cameras that take photos when an animal walks past",
     "traps for leopards",
     "phones",
     "drones"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What did Kamila find?",
    "options": [
     "a snare with a dead wild goat inside",
     "a leopard",
     "a gold coin",
     "a map"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What is the penalty for hunting endangered species?",
    "options": [
     "nothing",
     "a big fine or prison",
     "a warning",
     "a small fee"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What should Aziz have done?",
    "options": [
     "told Zarina about the man with the big bag",
     "followed the man alone",
     "taken a photo",
     "called his parents"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What did the third camera show?",
    "options": [
     "a fox",
     "a bear",
     "a man in a GreenPeak Minerals jacket",
     "nothing"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What has made it easier for poachers to reach the valley?",
    "options": [
     "the new mine road",
     "the river",
     "the camp",
     "the snow"
    ],
    "answer": 0
   },
   {
    "type": "gap",
    "q": "Hunting endangered species is a serious ___.",
    "answer": "crime"
   },
   {
    "type": "gap",
    "q": "You should have told ___.",
    "answer": "me"
   },
   {
    "type": "gap",
    "q": "Now you're a ___.",
    "answer": "witness"
   },
   {
    "type": "gap",
    "q": "We have a ___.",
    "answer": "suspect"
   }
  ]
 },
 {
  "n": 15,
  "week": 5,
  "title": "Night in the Village",
  "grammar": "Zero and First Conditional",
  "text": [
   "That weekend, the camp organised homestays in the village. Aziz and Diyor stayed with Bobo Ergash's family. In the evening, everybody sat on the tapchan under the apricot trees and ate shurpa.",
   "Bobo Ergash's son, Sanjar, was about thirty. He worked as a driver at the mine.",
   "\"If you work at the mine, you get a good wage,\" Sanjar explained. \"It's the only real job in the valley. If the mine closes, I'll have to go to Russia again. I worked there for five years. I don't want to go back.\"",
   "\"Was it hard?\" asked Aziz.",
   "\"Very hard. When you work abroad, you miss everything: your children's birthdays, your parents getting old. But what can you do? You have to earn a living.\"",
   "Bobo Ergash shook his head. \"And if the river dies, there will be no farms. If there are no farms, the village dies too.\"",
   "Diyor looked at the old man and his son. They both had a point. \"So what happens if the mine stays but stops polluting?\" he asked.",
   "Sanjar shrugged. \"Then everyone is happy. But cleaning the waste costs money. If the company has to spend money, they'll say they can't afford it. They always say there is a recession, or financial pressure, or something.\"",
   "\"The unemployment rate in the region is very high,\" said Sanjar's wife, Gulnora, as she poured tea. \"Young people have no career prospects here. When there are no jobs, the best workers leave. The labour market is empty, and the village is losing its workforce.\"",
   "Aziz thought for a long time. \"What if there were other jobs?\" he said. \"Tourism, for example. People come from all over the world to see snow leopards and wild apple forests. If the forest is protected, tourists will come. If tourists come, people will need guides, guesthouses, drivers...\"",
   "Gulnora smiled. \"You sound like an entrepreneur.\"",
   "\"I just think,\" said Aziz, \"that if we only see two choices, we miss the third one.\"",
   "Later, lying on the floor under thick blankets, Diyor whispered, \"That was a good idea, about tourism.\"",
   "\"I know,\" said Aziz. \"But ideas don't change anything. People do.\""
  ],
  "words": [
   {
    "en": "wage",
    "uz": "maosh, ish haqi"
   },
   {
    "en": "earn a living",
    "uz": "tirikchilik qilmoq"
   },
   {
    "en": "recession",
    "uz": "iqtisodiy tanazzul"
   },
   {
    "en": "financial pressure",
    "uz": "moliyaviy bosim"
   },
   {
    "en": "unemployment rate",
    "uz": "ishsizlik darajasi"
   },
   {
    "en": "career prospects",
    "uz": "martaba istiqbollari"
   },
   {
    "en": "labour market",
    "uz": "mehnat bozori"
   },
   {
    "en": "entrepreneur",
    "uz": "tadbirkor"
   },
   {
    "en": "afford",
    "uz": "qurbi yetmoq"
   },
   {
    "en": "workforce",
    "uz": "ishchi kuchi"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "Where did Aziz and Diyor stay?",
    "options": [
     "in a hotel",
     "with Bobo Ergash's family",
     "at the camp",
     "at the mine"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What is Sanjar's job?",
    "options": [
     "a farmer",
     "a driver at the mine",
     "a teacher",
     "a ranger"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What will Sanjar do if the mine closes?",
    "options": [
     "go to Russia again",
     "open a shop",
     "become a farmer",
     "move to Tashkent"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What does Bobo Ergash say will happen if the river dies?",
    "options": [
     "There will be no farms, and the village will die.",
     "Tourists will come.",
     "The mine will close.",
     "Nothing will happen."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What idea did Aziz have?",
    "options": [
     "more mines",
     "tourism",
     "moving the village",
     "a new road"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What did Gulnora say Aziz sounded like?",
    "options": [
     "a teacher",
     "an entrepreneur",
     "a politician",
     "a ranger"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "If you work at the mine, you get a good ___.",
    "answer": "wage"
   },
   {
    "type": "gap",
    "q": "You have to earn a ___.",
    "answer": "living"
   },
   {
    "type": "gap",
    "q": "Young people have no career ___ here.",
    "answer": "prospects"
   },
   {
    "type": "gap",
    "q": "You sound like an ___.",
    "answer": "entrepreneur"
   }
  ]
 },
 {
  "n": 16,
  "week": 6,
  "title": "The Debate",
  "grammar": "Second Conditional",
  "text": [
   "On Monday, Zarina organised a debate at the camp. The topic was: \"Should the GreenPeak mine be closed?\" Half of the participants had to argue for, and half against.",
   "The friends were split. Aziz, Kamila and Madina were on the \"close it\" side. Nilufar and Diyor were against.",
   "\"This is unfair,\" complained Diyor. \"I agree with you!\"",
   "\"That's the point,\" said Zarina. \"If you only argued for what you believe, you would never understand the other side. Good thinkers acknowledge the strongest counterargument.\"",
   "Aziz spoke first. \"If the mine closed, the river would become clean again. The animals would come back, the farms would recover, and the leopards would have a chance. The mine is detrimental to the whole ecosystem. And if we didn't act now, it would be too late.\"",
   "Then Nilufar stood up. Her argument was compelling. \"My standpoint is different. If the mine closed tomorrow, three hundred families would lose their income. Many people would leave for Russia. The village would be empty. Closing the mine has a serious drawback. It isn't a viable solution. A better solution would be to force the company to clean its waste.\"",
   "Kamila raised her hand. \"But if the company cared about the river, it would have cleaned it already. Why should we trust them?\"",
   "\"Because we would make them,\" said Diyor. \"If the government checked the mine every month, they couldn't hide anything.\"",
   "The discussion became controversial and loud. Even the shy students joined in. Madina said, \"If I were the minister, I would give the company one year to clean up. If they didn't, I would close it.\"",
   "At the end, Zarina asked everyone to vote, not for their side, but for the best idea. The winner was Madina's idea.",
   "\"Every argument had merit,\" said Zarina. \"But the best ideas don't come from one side. They come from listening.\"",
   "That evening, Nilufar sat next to Aziz. \"You were good,\" she said.",
   "\"You were better,\" said Aziz. \"If you hadn't been on the other side, I would never have thought about the families.\"",
   "\"That's why debates exist,\" said Nilufar, smiling."
  ],
  "words": [
   {
    "en": "argument",
    "uz": "dalil, bahs"
   },
   {
    "en": "counterargument",
    "uz": "qarshi dalil"
   },
   {
    "en": "acknowledge",
    "uz": "tan olmoq"
   },
   {
    "en": "detrimental",
    "uz": "zararli"
   },
   {
    "en": "compelling",
    "uz": "ishontiruvchi, kuchli"
   },
   {
    "en": "standpoint",
    "uz": "nuqtai nazar"
   },
   {
    "en": "drawback",
    "uz": "kamchilik"
   },
   {
    "en": "viable",
    "uz": "amalga oshiriladigan"
   },
   {
    "en": "controversial",
    "uz": "bahsli"
   },
   {
    "en": "merit",
    "uz": "afzallik, qadr"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "What was the topic of the debate?",
    "options": [
     "Should the GreenPeak mine be closed?",
     "Should students wear uniforms?",
     "Is tourism good?",
     "Should we protect leopards?"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "Which side was Diyor on?",
    "options": [
     "the 'close it' side",
     "against closing the mine",
     "no side",
     "the judges"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What did Aziz say would happen if the mine closed?",
    "options": [
     "The river would become clean again.",
     "Everyone would be rich.",
     "The leopards would leave.",
     "Nothing would change."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What did Nilufar say would happen if the mine closed tomorrow?",
    "options": [
     "Three hundred families would lose their income.",
     "The river would be dirty.",
     "Tourists would come.",
     "The village would grow."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "Whose idea won the vote?",
    "options": [
     "Aziz's",
     "Nilufar's",
     "Madina's",
     "Diyor's"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "Where do the best ideas come from, says Zarina?",
    "options": [
     "from one side",
     "from listening",
     "from the government",
     "from books"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Good thinkers acknowledge the strongest ___.",
    "answer": "counterargument"
   },
   {
    "type": "gap",
    "q": "The mine is ___ to the whole ecosystem.",
    "answer": "detrimental"
   },
   {
    "type": "gap",
    "q": "Her argument was ___.",
    "answer": "compelling"
   },
   {
    "type": "gap",
    "q": "It isn't a ___ solution.",
    "answer": "viable"
   }
  ]
 },
 {
  "n": 17,
  "week": 6,
  "title": "The Report",
  "grammar": "Third Conditional",
  "text": [
   "For the last week of the camp, the friends worked on their report every evening. Mr Yusupov helped them to make it professional.",
   "\"A good report explains its methodology clearly,\" he said. \"How did you choose the sample? How did you collect the data? What are your findings? If you don't explain this, nobody will trust the results.\"",
   "They wrote everything down carefully. They had tested forty-two samples. In the vast majority of them, the water near the mine contained dangerous metals. In roughly half, the levels exceeded the legal limit by more than ten times. The numbers rose sharply below the mine and fell again above it.",
   "\"The empirical evidence is very strong,\" said Mr Yusupov. \"But you must also emphasise the limitations. Be honest about what you don't know.\"",
   "Nilufar added the results of her survey. Seventy percent of the families in the village had sick animals. Most of the problems had started after the mine opened.",
   "One evening, Kamila looked up from the laptop. \"Do you realise how lucky we were?\" she said. \"If Diyor hadn't copied the data, we would have lost everything.\"",
   "\"If we hadn't met Bobo Ergash, we wouldn't have started the water tests,\" added Nilufar.",
   "\"And if Kamila hadn't dropped her bag, Zarina wouldn't have seen the map,\" said Diyor. \"And we wouldn't have seen the leopard.\"",
   "Aziz smiled. \"If Mr Hamidov hadn't kept that envelope for twenty years, none of this would have happened.\"",
   "The final report was twenty pages long, with photos, graphs and Kamila's drawings of the river. Mr Yusupov read it twice. \"This is better than many university reports I've seen,\" he said.",
   "But then he became serious. \"Now, the difficult question. Who will you give it to? If you had given it to the wrong person, it would have disappeared. You need someone with power, someone who can't be bought.\"",
   "The friends looked at each other. They were all thinking of the same people: Zarina, and the police officer who had helped them in the desert.",
   "\"And Malohat,\" said Diyor. \"If a journalist has the report, nobody can hide it.\""
  ],
  "words": [
   {
    "en": "methodology",
    "uz": "metodologiya, uslub"
   },
   {
    "en": "sample",
    "uz": "namuna"
   },
   {
    "en": "findings",
    "uz": "topilmalar, natijalar"
   },
   {
    "en": "the vast majority",
    "uz": "mutlaq ko'pchilik"
   },
   {
    "en": "roughly",
    "uz": "taxminan"
   },
   {
    "en": "exceed",
    "uz": "oshib ketmoq"
   },
   {
    "en": "sharply",
    "uz": "keskin"
   },
   {
    "en": "empirical",
    "uz": "tajribaga asoslangan"
   },
   {
    "en": "emphasise",
    "uz": "ta'kidlamoq"
   },
   {
    "en": "limitation",
    "uz": "cheklov"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "What does a good report explain, according to Mr Yusupov?",
    "options": [
     "its methodology",
     "the weather",
     "only the results",
     "the authors' names"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "How many samples had they tested?",
    "options": [
     "twenty",
     "forty-two",
     "fifty",
     "a hundred"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "In roughly half of the samples, the levels exceeded the limit by...",
    "options": [
     "two times",
     "more than ten times",
     "a little",
     "nothing"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What percentage of families had sick animals?",
    "options": [
     "seventy percent",
     "ten percent",
     "half",
     "all"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "How long was the final report?",
    "options": [
     "five pages",
     "twenty pages",
     "a hundred pages",
     "one page"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Who did Diyor suggest giving the report to?",
    "options": [
     "the mine manager",
     "Malohat the journalist",
     "his parents",
     "the camp director"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "A good report explains its ___ clearly.",
    "answer": "methodology"
   },
   {
    "type": "gap",
    "q": "In the vast ___ of them, the water near the mine contained dangerous metals.",
    "answer": "majority"
   },
   {
    "type": "gap",
    "q": "The numbers rose ___ below the mine.",
    "answer": "sharply"
   },
   {
    "type": "gap",
    "q": "But you must also ___ the limitations.",
    "answer": "emphasise"
   }
  ]
 },
 {
  "n": 18,
  "week": 6,
  "title": "Who Is Responsible?",
  "grammar": "Third Conditional and should have (review)",
  "text": [
   "On the last day of the camp, Zarina drove the friends to the district centre. They wanted to give their report to the local authority responsible for the environment.",
   "The official was a bored man in a small office. He looked at the report for less than a minute. \"Children's science projects are not our obligation,\" he said. \"There is a regulation for this. Complaints must come from adults, on the official form.\"",
   "\"But it's illegal to put arsenic into a river,\" said Nilufar. \"It's a question of public safety. People drink that water.\"",
   "\"The mine has all its permits. Everything is lawful,\" said the official. \"If there had been a problem, our inspectors would have found it.\"",
   "Zarina stepped forward. \"Your inspectors haven't visited the mine for two years,\" she said coldly. \"If they had come, they would have seen the orange water.\"",
   "The man's face went red. \"Are you accusing my office?\"",
   "\"I'm asking who is responsible,\" said Zarina. \"Somebody is committing an offence, and the most vulnerable people are paying the price: farmers, children and animals.\"",
   "The official pushed the report back across the table. \"I can't help you. Good day.\"",
   "Outside, Kamila was almost crying. \"If we'd known it would be like this, we wouldn't have come,\" she said.",
   "\"No,\" said Aziz. \"If we hadn't come, we wouldn't know how the system works. Now we know.\"",
   "Zarina was already on the phone. \"There's another way,\" she said. \"Law enforcement. The environmental police in Tashkent. They don't work for the district.\"",
   "Diyor was on his phone too. He had just sent the report to the officer who had caught Karim in the desert. Five minutes later, the officer called back. \"I've read the first five pages,\" he said. \"This is serious. You should have sent it to me first! I'm forwarding it to the environmental prosecutor. Taxpayers pay for clean rivers. Somebody will have to answer for this.\"",
   "The friends looked at each other. For the first time in days, they felt hope.",
   "\"If that official had helped us,\" said Nilufar, \"we would never have called the police. Maybe he helped us after all.\""
  ],
  "words": [
   {
    "en": "authority",
    "uz": "hokimiyat, mas'ul organ"
   },
   {
    "en": "obligation",
    "uz": "majburiyat"
   },
   {
    "en": "regulation",
    "uz": "qoida, me'yor"
   },
   {
    "en": "illegal",
    "uz": "noqonuniy"
   },
   {
    "en": "public safety",
    "uz": "jamoat xavfsizligi"
   },
   {
    "en": "lawful",
    "uz": "qonuniy"
   },
   {
    "en": "offence",
    "uz": "huquqbuzarlik"
   },
   {
    "en": "vulnerable",
    "uz": "himoyasiz, zaif"
   },
   {
    "en": "law enforcement",
    "uz": "huquqni muhofaza qilish"
   },
   {
    "en": "taxpayer",
    "uz": "soliq to'lovchi"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "Where did the friends take their report first?",
    "options": [
     "to the local authority in the district centre",
     "to the mine",
     "to the newspaper",
     "to Tashkent"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What did the official say?",
    "options": [
     "Children's projects are not his obligation.",
     "He would help immediately.",
     "The river is dirty.",
     "He loved the report."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "When did the inspectors last visit the mine?",
    "options": [
     "last week",
     "two years ago",
     "yesterday",
     "never"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Who are paying the price, according to Zarina?",
    "options": [
     "the most vulnerable people: farmers, children and animals",
     "the mine",
     "the official",
     "the tourists"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "Who did Diyor send the report to?",
    "options": [
     "the officer who had caught Karim",
     "his parents",
     "the mine manager",
     "a TV channel"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What did the officer do with the report?",
    "options": [
     "He deleted it.",
     "He forwarded it to the environmental prosecutor.",
     "He sent it back.",
     "He laughed."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Children's science projects are not our ___.",
    "answer": "obligation"
   },
   {
    "type": "gap",
    "q": "It's a question of public ___.",
    "answer": "safety"
   },
   {
    "type": "gap",
    "q": "Everything is ___.",
    "answer": "lawful"
   },
   {
    "type": "gap",
    "q": "The most ___ people are paying the price.",
    "answer": "vulnerable"
   }
  ]
 },
 {
  "n": 19,
  "week": 7,
  "title": "The Cave of Seeds",
  "grammar": "Mixed Conditionals",
  "text": [
   "Before the camp ended, Zarina kept her promise. Early in the morning, she took the friends back to the Leopard Rock with ropes and helmets.",
   "They counted again: ninety-eight steps from the leopard's eye, then up. With Zarina's help, Aziz climbed the cliff. Near the top, behind a bush, there was a narrow opening in the rock. He shone his torch inside.",
   "\"There's a cave!\" he shouted down.",
   "One by one, they climbed up. The cave was small and dry. At the back, there was a wooden box covered with dust. Inside were dozens of small clay jars, each with a paper label in neat handwriting: \"Malus sieversii, tree no. 1, 1926\", \"Juglans regia, tree no. 7\"...",
   "\"Wild apples and walnuts,\" whispered Nilufar. \"Saodat's seeds. She collected them from the oldest trees a hundred years ago.\"",
   "On top of the jars, there was a letter. Kamila read it aloud:",
   "\"To the person who finds this: if you are reading this, the forests are probably in danger. If people had protected the mountains, you wouldn't need these seeds. But I fear they will not. Use them to restore what was lost. Reforestation is slow work, but every tree matters. These mountains are my home. I hope you feel a sense of belonging here too. — Saodat.\"",
   "For a long time, nobody spoke. Zarina wiped her eyes.",
   "\"If she hadn't hidden them, they would be lost now,\" said Aziz.",
   "\"And if we weren't here, nobody would know about them,\" said Kamila.",
   "\"Can the seeds still be alive after a hundred years?\" asked Diyor.",
   "\"Maybe,\" said Zarina. \"Seeds kept in a dry, cold place can survive for a long time. Scientists will have to test them. If even a few of them grow, we can plant trees from the original forest. It would be a huge help for conservation. Deforestation and habitat loss have destroyed half of this ecosystem.\"",
   "Nilufar was already thinking. \"We have to raise awareness,\" she said. \"People need to know about this. And we have to take action before the mine destroys what's left.\"",
   "Aziz looked out of the cave. Far below, on a rock, a grey shape with a long tail was watching them. The snow leopard had been guarding Saodat's gift all along."
  ],
  "words": [
   {
    "en": "restore",
    "uz": "tiklamoq"
   },
   {
    "en": "reforestation",
    "uz": "o'rmonlarni qayta tiklash"
   },
   {
    "en": "sense of belonging",
    "uz": "daxldorlik hissi"
   },
   {
    "en": "conservation",
    "uz": "muhofaza"
   },
   {
    "en": "deforestation",
    "uz": "o'rmonlarni kesish"
   },
   {
    "en": "habitat loss",
    "uz": "yashash muhitining yo'qolishi"
   },
   {
    "en": "ecosystem",
    "uz": "ekotizim"
   },
   {
    "en": "raise awareness",
    "uz": "xabardorlikni oshirmoq"
   },
   {
    "en": "take action",
    "uz": "chora ko'rmoq"
   },
   {
    "en": "protect",
    "uz": "himoya qilmoq"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "How did they reach the cave?",
    "options": [
     "by car",
     "Aziz climbed the cliff with Zarina's help",
     "by helicopter",
     "through a tunnel"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What was in the wooden box?",
    "options": [
     "gold coins",
     "dozens of small clay jars of seeds",
     "old books",
     "a map"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What kinds of seeds were there?",
    "options": [
     "wild apples and walnuts",
     "rice and wheat",
     "flowers",
     "cotton"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What did Saodat ask in her letter?",
    "options": [
     "to sell the seeds",
     "to use the seeds to restore what was lost",
     "to keep the cave secret forever",
     "to find her family"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Can the seeds still be alive?",
    "options": [
     "No, never.",
     "Maybe, if they were kept dry and cold.",
     "Yes, all of them.",
     "Only the apples."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Who was watching them from below?",
    "options": [
     "the mine manager",
     "the snow leopard",
     "a poacher",
     "Madina"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Use them to ___ what was lost.",
    "answer": "restore"
   },
   {
    "type": "gap",
    "q": "___ is slow work, but every tree matters.",
    "answer": "reforestation"
   },
   {
    "type": "gap",
    "q": "I hope you feel a sense of ___ here too.",
    "answer": "belonging"
   },
   {
    "type": "gap",
    "q": "We have to raise ___.",
    "answer": "awareness"
   }
  ]
 },
 {
  "n": 20,
  "week": 7,
  "title": "The Fake Video",
  "grammar": "wish / if only",
  "text": [
   "Back in Tashkent, the seeds were taken to the Botanical Garden for testing. The friends promised to keep the discovery secret until the scientists finished their work. But three days later, Diyor woke up to forty messages.",
   "A video was going viral on an online platform. It showed four teenagers climbing near the Leopard Rock. A voice said: \"These young 'activists' are trespassing in a protected area and stealing rare plants from the national park! Is this what eco-heroes look like?\"",
   "The video had been cut cleverly. It didn't show Zarina, the ropes or the permission letter. Thousands of people were sharing it. The comments were terrible.",
   "\"I wish I had never posted a single photo online,\" said Kamila. \"Now everyone hates us.\"",
   "\"It's disinformation,\" said Nilufar angrily. \"Somebody filmed us with the drone and made a fake story.\"",
   "Diyor was already investigating. \"The account was created two days ago. It has no other posts. It's not a real person. If only we could prove who made it.\"",
   "He spent the whole night checking the video's digital footprint: when it was uploaded, which accounts shared it first, and where those accounts came from. By morning, he had found something. Three of the first accounts belonged to people who worked in GreenPeak's marketing department.",
   "\"I wish I could show this to everyone,\" he said. \"But it might pose a risk. If I'm wrong, we'll be the ones spreading misinformation. That's a potential risk, and posting things too fast can have unintended consequences.\"",
   "\"Then let's do it properly,\" said Aziz. \"Let's call Malohat. Journalists know how to fact-check.\"",
   "Malohat came to Diyor's house that afternoon. She listened, looked at Diyor's data and made a few calls. \"Your research is good,\" she said finally. \"But I'll check every detail myself. I wish more people did that before they shared videos.\"",
   "That evening, Kamila's mother found her sitting in the dark, scrolling through the comments. \"Stop reading them,\" she said gently. \"Too much screen time and too many strangers. I wish you could see what I see: a brave girl doing something important.\"",
   "Kamila put her phone away. \"If only it were that easy,\" she said. But she smiled a little."
  ],
  "words": [
   {
    "en": "go viral",
    "uz": "tez tarqalib ketmoq"
   },
   {
    "en": "online platform",
    "uz": "onlayn platforma"
   },
   {
    "en": "disinformation",
    "uz": "qasddan tarqatilgan yolg'on ma'lumot"
   },
   {
    "en": "misinformation",
    "uz": "noto'g'ri ma'lumot"
   },
   {
    "en": "digital footprint",
    "uz": "raqamli iz"
   },
   {
    "en": "pose a risk",
    "uz": "xavf tug'dirmoq"
   },
   {
    "en": "fact-check",
    "uz": "faktlarni tekshirmoq"
   },
   {
    "en": "screen time",
    "uz": "ekran oldida o'tkaziladigan vaqt"
   },
   {
    "en": "potential risk",
    "uz": "mumkin bo'lgan xavf"
   },
   {
    "en": "unintended consequence",
    "uz": "kutilmagan oqibat"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "Where were the seeds taken?",
    "options": [
     "to the museum",
     "to the Botanical Garden",
     "to the mine",
     "to the police"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What did the video say about the teenagers?",
    "options": [
     "They were heroes.",
     "They were trespassing and stealing rare plants.",
     "They found treasure.",
     "They were lost."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What didn't the video show?",
    "options": [
     "Zarina, the ropes or the permission letter",
     "the teenagers",
     "the mountains",
     "the Leopard Rock"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What did Diyor find out about the first accounts?",
    "options": [
     "They belonged to people in GreenPeak's marketing department.",
     "They were from London.",
     "They were Zarina's friends.",
     "They were students."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "Why didn't Diyor post his findings himself?",
    "options": [
     "If he was wrong, they would be spreading misinformation.",
     "He was tired.",
     "His phone was broken.",
     "Malohat told him not to."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What did Kamila's mother tell her?",
    "options": [
     "to stop reading the comments",
     "to delete her account",
     "to go to the police",
     "to post a reply"
    ],
    "answer": 0
   },
   {
    "type": "gap",
    "q": "A video was going ___ on an online platform.",
    "answer": "viral"
   },
   {
    "type": "gap",
    "q": "It's ___.",
    "answer": "disinformation"
   },
   {
    "type": "gap",
    "q": "He spent the whole night checking the video's digital ___.",
    "answer": "footprint"
   },
   {
    "type": "gap",
    "q": "Journalists know how to ___.",
    "answer": "fact-check"
   }
  ]
 },
 {
  "n": 21,
  "week": 7,
  "title": "The Root Cause",
  "grammar": "The Passive (all tenses)",
  "text": [
   "A week later, Malohat's article was published on the front page of a national news website. Its title was \"Poisoned River, Fake Video: The Truth About GreenPeak\". Everything had been checked: the laboratory results, the camera trap photo, the fake accounts.",
   "The article was read by more than half a million people in two days. The fake video was removed from the platform, and the marketing employees were suspended by the company. GreenPeak announced that \"an internal investigation is being carried out\".",
   "\"It's not enough,\" said Nilufar at their meeting in Aziz's kitchen. \"They'll fire three people and say the problem has been solved. But that isn't the root cause.\"",
   "\"What is the root cause?\" asked Diyor.",
   "Nilufar had been thinking about it. \"The waste. The mine produces too much waste, and nobody checks it. Even if the managers are changed, the waste will still be put into the river.\"",
   "Aziz agreed. \"We need a real remedy, not a quick one.\"",
   "They talked for hours. Kamila suggested an initiative: a group of volunteers from the village who would be trained to test the water every month. Diyor suggested that the results should be published online, so everyone could see them. Nilufar suggested a government intervention: the mine should be required to build a proper waste treatment system.",
   "\"All three ideas are viable,\" said Aziz. \"But there's a trade-off. A treatment system is expensive. The company might say it can't pay, and the repercussions for the workers could be bad.\"",
   "\"But the benefits outweigh the costs,\" said Nilufar. \"If the river is cleaned, the farms will be saved, and the side effects of the poison will stop. In the long run, it's cheaper for everybody.\"",
   "Aziz's mother had been listening from the doorway. \"You four should be working for the government,\" she said.",
   "\"We're sixteen,\" said Diyor.",
   "\"Then start with a letter,\" she said. \"Letters are read, if they are written well. And these preventive measures need to be heard by the right people.\"",
   "The friends looked at each other. A letter. To the regional council. Why not?"
  ],
  "words": [
   {
    "en": "root cause",
    "uz": "asosiy sabab"
   },
   {
    "en": "remedy",
    "uz": "chora, davo"
   },
   {
    "en": "initiative",
    "uz": "tashabbus"
   },
   {
    "en": "intervention",
    "uz": "aralashuv"
   },
   {
    "en": "viable",
    "uz": "amalga oshiriladigan"
   },
   {
    "en": "trade-off",
    "uz": "murosali tanlov (bir narsa evaziga boshqasi)"
   },
   {
    "en": "repercussion",
    "uz": "salbiy oqibat"
   },
   {
    "en": "outweigh",
    "uz": "...dan ustun kelmoq"
   },
   {
    "en": "side effect",
    "uz": "nojo'ya ta'sir"
   },
   {
    "en": "preventive measure",
    "uz": "oldini olish chorasi"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "Where was Malohat's article published?",
    "options": [
     "in a school magazine",
     "on the front page of a national news website",
     "on TV",
     "in a book"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "How many people read the article in two days?",
    "options": [
     "five thousand",
     "more than half a million",
     "a hundred",
     "fifty thousand"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What happened to the fake video?",
    "options": [
     "It was removed from the platform.",
     "It got more views.",
     "It won a prize.",
     "Nothing."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What is the root cause, according to Nilufar?",
    "options": [
     "the mine's waste, which nobody checks",
     "the fake video",
     "the camp",
     "the leopards"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What did Kamila suggest?",
    "options": [
     "volunteers from the village trained to test the water every month",
     "closing the mine",
     "a new video",
     "moving the village"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "Who suggested writing a letter?",
    "options": [
     "Zarina",
     "Malohat",
     "Aziz's mother",
     "Mr Hamidov"
    ],
    "answer": 2
   },
   {
    "type": "gap",
    "q": "The article was ___ by more than half a million people in two days.",
    "answer": "read"
   },
   {
    "type": "gap",
    "q": "But that isn't the ___ cause.",
    "answer": "root"
   },
   {
    "type": "gap",
    "q": "We need a real ___, not a quick one.",
    "answer": "remedy"
   },
   {
    "type": "gap",
    "q": "But the benefits ___ the costs.",
    "answer": "outweigh"
   }
  ]
 },
 {
  "n": 22,
  "week": 8,
  "title": "A Letter to the Council",
  "grammar": "The Passive (with modals: should be done, must be checked)",
  "text": [
   "The letter took them three evenings to write. Nilufar wrote the first draft, Aziz made it shorter, Kamila made it kinder, and Diyor checked every number. Mr Hamidov read the final version and changed only one word.",
   "\"Dear Members of the Regional Council,\" it began. \"We are writing to raise a concern about the river below the GreenPeak mine...\"",
   "The letter explained the problem clearly. It urged the council to take three steps. First, the mine's waste must be treated before it reaches the river. Second, the water should be tested every month by independent scientists and local volunteers. Third, the results should be made public. \"We would also like to request clarification,\" it ended, \"about when the mine was last inspected, and why.\"",
   "But the friends didn't stop there. Kamila had an idea for a campaign. \"Grassroots,\" she said. \"From the people, not from the top.\" She designed a poster with Saodat's snow leopard and the words: \"Clean River, Living Forest.\" Diyor made a simple website where people could sign the letter.",
   "In the first week, two thousand people signed it. Students from their school joined in. There was some peer pressure at first. Some students only signed because their friends did. But then they started reading about the river, and they became real supporters.",
   "Madina, their friend from the camp, organised a group in Namangan. Bobo Ergash's village signed it too, almost every family, even Sanjar. \"I want my job,\" he told Aziz on the phone, \"but I also want my children to drink clean water. Both can be done.\"",
   "Then something unexpected happened. A member of the regional council called Mr Hamidov. Her name was Dilorom Saidova. \"I've read the letter,\" she said. \"And I've read the article. I want to advocate for this in the council. We have decided to call for a public consultation. Local people will be invited to speak. The company will be asked to answer questions. And your four students should be there.\"",
   "Mr Hamidov put the phone down slowly. \"Well,\" he said to the friends, \"you wanted to be heard. Now you will be.\""
  ],
  "words": [
   {
    "en": "raise a concern",
    "uz": "xavotir bildirmoq"
   },
   {
    "en": "urge",
    "uz": "qat'iy chaqirmoq"
   },
   {
    "en": "take steps",
    "uz": "choralar ko'rmoq"
   },
   {
    "en": "request clarification",
    "uz": "aniqlik kiritishni so'ramoq"
   },
   {
    "en": "campaign",
    "uz": "kampaniya, harakat"
   },
   {
    "en": "grassroots",
    "uz": "oddiy xalqdan boshlangan"
   },
   {
    "en": "peer pressure",
    "uz": "tengdoshlar bosimi"
   },
   {
    "en": "advocate",
    "uz": "himoya qilmoq, qo'llab-quvvatlamoq"
   },
   {
    "en": "call for",
    "uz": "talab qilmoq"
   },
   {
    "en": "public consultation",
    "uz": "jamoatchilik muhokamasi"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "Who checked every number in the letter?",
    "options": [
     "Nilufar",
     "Aziz",
     "Kamila",
     "Diyor"
    ],
    "answer": 3
   },
   {
    "type": "mc",
    "q": "What was the first step the letter asked for?",
    "options": [
     "The mine's waste must be treated before it reaches the river.",
     "The mine must close.",
     "The village must move.",
     "The camp must stop."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What did Kamila design?",
    "options": [
     "a website",
     "a poster with Saodat's snow leopard",
     "a video",
     "a song"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "How many people signed the letter in the first week?",
    "options": [
     "two hundred",
     "two thousand",
     "twenty thousand",
     "fifty"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What did Sanjar say?",
    "options": [
     "He wants his job and clean water — both can be done.",
     "Close the mine.",
     "He won't sign.",
     "He is moving to Russia."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What did Dilorom Saidova decide to call for?",
    "options": [
     "a public consultation",
     "a new mine",
     "a police raid",
     "an election"
    ],
    "answer": 0
   },
   {
    "type": "gap",
    "q": "We are writing to ___ a concern about the river.",
    "answer": "raise"
   },
   {
    "type": "gap",
    "q": "It ___ the council to take three steps.",
    "answer": "urged"
   },
   {
    "type": "gap",
    "q": "We would also like to request ___.",
    "answer": "clarification"
   },
   {
    "type": "gap",
    "q": "We have decided to call for a public ___.",
    "answer": "consultation"
   }
  ]
 },
 {
  "n": 23,
  "week": 8,
  "title": "The Seeds Wake Up",
  "grammar": "Causative: have / get something done",
  "text": [
   "In September, the Botanical Garden called. Professor Mansurova, the head of the seed laboratory, invited the friends to come and see the results.",
   "\"We had the seeds examined one by one,\" she explained, walking them through the greenhouse. \"We had them X-rayed first, to see which ones were still healthy inside. Then we had them carefully treated and planted.\"",
   "She stopped in front of a long table. On it were rows of small pots. In some of them, tiny green leaves were growing.",
   "\"Out of four hundred seeds, thirty-one are alive,\" she said. \"Thirty-one wild apple and walnut trees from the original forest of 1926. Saodat Rahimova would be very happy.\"",
   "Kamila touched a tiny leaf very gently. \"After a hundred years in the dark,\" she said.",
   "\"Nature is full of potential,\" said the professor. \"We just need to unlock it.\"",
   "Nilufar asked the practical question. \"What happens next?\"",
   "\"Next, we grow them here for two years, until they are strong. Then they will be planted in the valley. But we must be careful. The forest is a finite resource; we can't make mistakes. We'll have the soil tested first. And there must be complete transparency. Every stakeholder must be involved: the park, the village, the scientists, and the government.\"",
   "\"And the company?\" asked Diyor.",
   "The professor smiled. \"Apparently, after your campaign, GreenPeak has offered to pay for the reforestation. They want to have their image repaired.\"",
   "\"That's just public relations,\" said Aziz.",
   "\"Maybe,\" said the professor. \"But I'd rather have them pay for trees than for fake videos. The important thing is accountability. We'll evaluate everything they do.\"",
   "Before they left, Professor Mansurova gave each of them a small pot with a seedling. \"One for each of you,\" she said. \"Take care of it. In thirty years, it will be a tree in the mountains, and the wildlife will live under it.\"",
   "On the bus home, Diyor held his pot like a newborn baby. \"I've never had anything alive before,\" he said. \"Except a fish. And I forgot to feed it.\"",
   "\"Then you'd better have a reminder set on your phone,\" laughed Kamila."
  ],
  "words": [
   {
    "en": "examine",
    "uz": "tekshirmoq"
   },
   {
    "en": "potential",
    "uz": "salohiyat, imkoniyat"
   },
   {
    "en": "unlock",
    "uz": "ochib bermoq, yuzaga chiqarmoq"
   },
   {
    "en": "finite resource",
    "uz": "cheklangan resurs"
   },
   {
    "en": "transparency",
    "uz": "shaffoflik"
   },
   {
    "en": "stakeholder",
    "uz": "manfaatdor tomon"
   },
   {
    "en": "reforestation",
    "uz": "o'rmonlarni qayta tiklash"
   },
   {
    "en": "accountability",
    "uz": "javobgarlik"
   },
   {
    "en": "evaluate",
    "uz": "baholamoq"
   },
   {
    "en": "wildlife",
    "uz": "yovvoyi tabiat"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "Who is Professor Mansurova?",
    "options": [
     "the head of the seed laboratory",
     "a ranger",
     "a journalist",
     "the mine manager"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What did they do with the seeds first?",
    "options": [
     "They had them X-rayed.",
     "They planted them all.",
     "They sold them.",
     "They cooked them."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "How many seeds out of four hundred are alive?",
    "options": [
     "four",
     "thirty-one",
     "a hundred",
     "none"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "How long will the seedlings grow at the Botanical Garden?",
    "options": [
     "two months",
     "two years",
     "ten years",
     "one week"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What has GreenPeak offered to do?",
    "options": [
     "pay for the reforestation",
     "close the mine",
     "buy the seeds",
     "make a film"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What did the professor give each of them?",
    "options": [
     "a small pot with a seedling",
     "a book",
     "a certificate",
     "an apple"
    ],
    "answer": 0
   },
   {
    "type": "gap",
    "q": "We had the seeds ___ one by one.",
    "answer": "examined"
   },
   {
    "type": "gap",
    "q": "Nature is full of ___.",
    "answer": "potential"
   },
   {
    "type": "gap",
    "q": "The forest is a ___ resource.",
    "answer": "finite"
   },
   {
    "type": "gap",
    "q": "Every ___ must be involved.",
    "answer": "stakeholder"
   }
  ]
 },
 {
  "n": 24,
  "week": 8,
  "title": "Greenwashing",
  "grammar": "Reported Speech (statements and reporting verbs)",
  "text": [
   "In October, GreenPeak Minerals held a press conference at a big hotel in Tashkent. Malohat got invitations for the friends. \"You should see this,\" she said.",
   "The room was full of cameras. A new manager, a woman called Ms Karimova, stood on the stage. Behind her was a huge green screen with pictures of trees and happy children.",
   "Ms Karimova said that GreenPeak was \"proud to be an eco-friendly company\". She announced that the mine would become carbon-neutral by 2030 and reach net zero emissions by 2040. She said that they had always complied with environmental regulations. She also said that the company would plant one million trees and support sustainable development in the valley.",
   "The audience clapped. But Nilufar was writing quickly in her notebook.",
   "After the presentation, journalists could ask questions. Malohat raised her hand and pointed at Nilufar. \"This young woman wrote the report about the river. She has a question.\"",
   "Nilufar's heart was beating fast, but her voice was calm. \"You said that the company had always complied with environmental regulations. But in our samples, the arsenic was twelve times above the legal limit. So my question is: what are you doing about the waste management at the mine? Not the trees, not the carbon. The waste.\"",
   "The room went silent. Cameras turned towards Nilufar.",
   "Ms Karimova paused. Then she admitted that there had been \"some problems\" in the past. She said that a new waste treatment system was being designed, and that it would be built next year. She promised that the old waste would be removed from the river banks and taken to a proper landfill.",
   "\"Will the results of the water tests be published?\" asked Aziz.",
   "She hesitated, then said that they would be published every month.",
   "After the conference, Malohat laughed. \"Do you know what you just did? You stopped a greenwashing campaign on live TV. They wanted to talk about trees to hide the poison. Now they have to mitigate the real damage, because everyone heard her promise.\"",
   "Diyor was checking his phone. \"Nilufar, you're trending,\" he said. \"People are calling you 'the girl who asked the right question'.\"",
   "Nilufar turned red. \"I just asked what everyone should ask.\""
  ],
  "words": [
   {
    "en": "eco-friendly",
    "uz": "ekologik toza"
   },
   {
    "en": "carbon-neutral",
    "uz": "uglerod jihatdan neytral"
   },
   {
    "en": "net zero",
    "uz": "sof nol (chiqindi gazlar)"
   },
   {
    "en": "comply with regulations",
    "uz": "qoidalarga rioya qilmoq"
   },
   {
    "en": "environmental regulations",
    "uz": "ekologik qoidalar"
   },
   {
    "en": "sustainable development",
    "uz": "barqaror rivojlanish"
   },
   {
    "en": "waste management",
    "uz": "chiqindilarni boshqarish"
   },
   {
    "en": "landfill",
    "uz": "chiqindi poligoni"
   },
   {
    "en": "mitigate",
    "uz": "yumshatmoq, kamaytirmoq"
   },
   {
    "en": "greenwashing",
    "uz": "ekologik imijni soxta ko'rsatish"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "Where did GreenPeak hold the press conference?",
    "options": [
     "at the mine",
     "at a big hotel in Tashkent",
     "at school",
     "in the village"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "When did Ms Karimova say the mine would become carbon-neutral?",
    "options": [
     "by 2025",
     "by 2030",
     "by 2040",
     "never"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What did Nilufar ask about?",
    "options": [
     "the trees",
     "the carbon",
     "the waste management at the mine",
     "the new manager"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What did Ms Karimova admit?",
    "options": [
     "There had been some problems in the past.",
     "Everything was perfect.",
     "The report was fake.",
     "She didn't know about the mine."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What did she promise about the water tests?",
    "options": [
     "They would be published every month.",
     "They would stop.",
     "They would be secret.",
     "They would be done once."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What did Malohat say they had stopped?",
    "options": [
     "a greenwashing campaign",
     "a TV show",
     "the mine",
     "a fake video"
    ],
    "answer": 0
   },
   {
    "type": "gap",
    "q": "She announced that the mine would become ___ by 2030.",
    "answer": "carbon-neutral"
   },
   {
    "type": "gap",
    "q": "She said that they had always complied with environmental ___.",
    "answer": "regulations"
   },
   {
    "type": "gap",
    "q": "What are you doing about the waste ___ at the mine?",
    "answer": "management"
   },
   {
    "type": "gap",
    "q": "Now they have to ___ the real damage.",
    "answer": "mitigate"
   }
  ]
 },
 {
  "n": 25,
  "week": 9,
  "title": "Live on Air",
  "grammar": "Reported Speech: reporting verbs (claim, insist, suggest, promise)",
  "text": [
   "A week after the press conference, the national public broadcaster invited Nilufar to a live talk show about the environment. Ms Karimova from GreenPeak was invited too. Aziz, Diyor and Kamila sat in the studio audience, so nervous that they could hardly breathe.",
   "The host was a famous journalist with a calm voice. He began by asking Ms Karimova about the river. She claimed that the company had always taken environmental action seriously. She insisted that the problems were \"small and in the past\". She suggested that some news outlets had been too sensational and had shown misleading pictures.",
   "Then the host turned to Nilufar. \"Is that true? Was the coverage sensational?\"",
   "Nilufar took a breath. She explained that every number in their report had been checked by a laboratory and by a journalist. She pointed out that anyone could verify the information, because all the data was online. \"We're not trying to destroy a company,\" she said. \"We're trying to protect a river. Those are different things.\"",
   "The host asked who was responsible: the government, the company, or ordinary people.",
   "Nilufar said that it was a shared responsibility. She argued that individual responsibility was important, like using less plastic or saving water, but that it was not enough. \"Some problems need government intervention and stricter measures,\" she said. \"One family can't clean a river. But collective action can.\"",
   "Ms Karimova agreed, to everyone's surprise. She admitted that the company could have acted sooner. She promised that the waste treatment system would be ready by next summer.",
   "At the end, the host asked Nilufar why young people should care.",
   "\"Because we are the future generations that everyone talks about,\" she said. \"If we don't act now, the consequences will be devastating, and we're the ones who will live with them.\"",
   "The audience applauded. In the studio, Diyor checked the live comments. Public opinion had changed completely. Most people now believed the teenagers. Even the mine workers were writing: \"Thank you. We want clean water too.\"",
   "After the show, Ms Karimova came up to Nilufar. \"You were very credible,\" she said quietly. \"Off the record, I'm on your side. I'm trying to change the company from the inside. It's harder than you think.\""
  ],
  "words": [
   {
    "en": "public broadcaster",
    "uz": "davlat teleradiokanali"
   },
   {
    "en": "news outlet",
    "uz": "axborot nashri, OAV"
   },
   {
    "en": "sensational",
    "uz": "shov-shuvli"
   },
   {
    "en": "misleading",
    "uz": "chalg'ituvchi"
   },
   {
    "en": "verify information",
    "uz": "ma'lumotni tekshirmoq"
   },
   {
    "en": "shared responsibility",
    "uz": "umumiy mas'uliyat"
   },
   {
    "en": "collective action",
    "uz": "birgalikdagi harakat"
   },
   {
    "en": "government intervention",
    "uz": "davlat aralashuvi"
   },
   {
    "en": "future generations",
    "uz": "kelajak avlodlar"
   },
   {
    "en": "public opinion",
    "uz": "jamoatchilik fikri"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "Who invited Nilufar to a talk show?",
    "options": [
     "a news website",
     "the national public broadcaster",
     "her school",
     "GreenPeak"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What did Ms Karimova claim?",
    "options": [
     "The company had always taken environmental action seriously.",
     "The river was poisoned on purpose.",
     "The report was perfect.",
     "She was leaving the company."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "Why can anyone verify the information, says Nilufar?",
    "options": [
     "All the data is online.",
     "Malohat has it.",
     "It is on TV.",
     "The police have it."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What does Nilufar say about responsibility?",
    "options": [
     "It is a shared responsibility.",
     "Only the government is responsible.",
     "Only families are responsible.",
     "Nobody is responsible."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "When did Ms Karimova promise the waste treatment system would be ready?",
    "options": [
     "next month",
     "by next summer",
     "in ten years",
     "never"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What did Ms Karimova tell Nilufar off the record?",
    "options": [
     "She is on her side and trying to change the company from the inside.",
     "She will sue her.",
     "She doesn't believe her.",
     "She wants to hire her."
    ],
    "answer": 0
   },
   {
    "type": "gap",
    "q": "She suggested that some news ___ had been too sensational.",
    "answer": "outlets"
   },
   {
    "type": "gap",
    "q": "Anyone could ___ the information.",
    "answer": "verify"
   },
   {
    "type": "gap",
    "q": "Nilufar said that it was a ___ responsibility.",
    "answer": "shared"
   },
   {
    "type": "gap",
    "q": "Public ___ had changed completely.",
    "answer": "opinion"
   }
  ]
 },
 {
  "n": 26,
  "week": 9,
  "title": "The Engineer's Secret",
  "grammar": "Reporting verbs: admit, deny, warn, advise, accuse, refuse",
  "text": [
   "Two days after the show, Aziz got a strange phone call. It was Javlon, the young engineer from the mine.",
   "\"I need to talk to someone,\" Javlon said. His voice was shaking. \"Not on the phone. Can you come to Brichmulla on Saturday?\"",
   "They met in a small café by the reservoir. Javlon looked as if he hadn't slept for days. At first, he refused to talk while Diyor and Kamila were there. Aziz convinced him that they could all be trusted.",
   "Then Javlon admitted everything. Last year, he said, the old manager, Mr Qodirov, had ordered the night drivers to dump waste into the river. Javlon had seen the orders on the company computer. \"He told us it was temporary,\" Javlon said. \"He promised that a treatment system would come soon. It never came.\"",
   "\"Why didn't you tell anyone?\" asked Kamila gently.",
   "\"I was afraid,\" he said. \"Mr Qodirov warned me that I would lose my job. He accused me of being disloyal when I asked questions. My family needs my salary. It's an ethical dilemma: my job or the truth.\"",
   "Diyor was quiet for once. Then he said, \"There's one thing I don't understand. Mr Qodirov denied knowing anything. But he left the company after the article. Where is he now?\"",
   "Javlon looked around nervously. \"He's still working for the owners, but secretly. And he's angry. He blames you for everything.\"",
   "Aziz thought carefully. He tried to make an informed decision, not an emotional one. \"Javlon, we can't tell you what to do. But we advise you to speak to the environmental police. If you go to them yourself, you're a witness. If they find out later, you might be in trouble too.\"",
   "\"What about my online reputation?\" Javlon asked. \"If people find out I worked there, they'll hate me.\"",
   "\"There's a misunderstanding,\" said Kamila. \"People don't hate the workers. They hate the poison. If you tell the truth, you'll convey a clear message: that ordinary people can do the right thing.\"",
   "Javlon looked at the water for a long time. Then he nodded. \"OK. I'll do it. But you must promise to stay out of this now. These people are dangerous.\"",
   "The friends promised. On the bus home, nobody spoke. They had assessed the risks, and they knew Javlon was right."
  ],
  "words": [
   {
    "en": "refuse",
    "uz": "rad etmoq"
   },
   {
    "en": "admit",
    "uz": "tan olmoq"
   },
   {
    "en": "warn",
    "uz": "ogohlantirmoq"
   },
   {
    "en": "accuse",
    "uz": "ayblamoq"
   },
   {
    "en": "deny",
    "uz": "inkor qilmoq"
   },
   {
    "en": "ethical dilemma",
    "uz": "axloqiy dilemma"
   },
   {
    "en": "make an informed decision",
    "uz": "asosli qaror qabul qilmoq"
   },
   {
    "en": "online reputation",
    "uz": "onlayn obro'"
   },
   {
    "en": "misunderstanding",
    "uz": "tushunmovchilik"
   },
   {
    "en": "convey a message",
    "uz": "fikrni yetkazmoq"
   },
   {
    "en": "assess the risks",
    "uz": "xavflarni baholamoq"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "Who called Aziz?",
    "options": [
     "Zarina",
     "Javlon, the young engineer",
     "Mr Qodirov",
     "Malohat"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Where did they meet?",
    "options": [
     "at the mine",
     "in a small café by the reservoir",
     "at school",
     "in Tashkent"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What had Mr Qodirov ordered the night drivers to do?",
    "options": [
     "dump waste into the river",
     "drive faster",
     "plant trees",
     "hide the trucks"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "Why didn't Javlon tell anyone earlier?",
    "options": [
     "He was afraid of losing his job.",
     "He didn't know.",
     "He was abroad.",
     "He agreed with Mr Qodirov."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What did Aziz advise Javlon to do?",
    "options": [
     "speak to the environmental police",
     "leave the country",
     "stay quiet",
     "post a video"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What did Javlon ask the friends to promise?",
    "options": [
     "to stay out of this now",
     "to pay him",
     "to post his story",
     "to visit him every week"
    ],
    "answer": 0
   },
   {
    "type": "gap",
    "q": "At first, he ___ to talk while Diyor and Kamila were there.",
    "answer": "refused"
   },
   {
    "type": "gap",
    "q": "Then Javlon ___ everything.",
    "answer": "admitted"
   },
   {
    "type": "gap",
    "q": "He ___ me of being disloyal.",
    "answer": "accused"
   },
   {
    "type": "gap",
    "q": "Mr Qodirov ___ knowing anything.",
    "answer": "denied"
   }
  ]
 },
 {
  "n": 27,
  "week": 9,
  "title": "The Public Hearing",
  "grammar": "Non-defining relative clauses (who, which, whose)",
  "text": [
   "The public consultation took place in December, in the regional council hall, which was full to the doors. Villagers had come by bus from the valley. Scientists, rangers, journalists and mine workers were there too.",
   "Dilorom Saidova, who had organised the meeting, opened it. \"Today,\" she said, \"we will listen to everyone. Then we will decide.\"",
   "Initially, the meeting was calm. A company lawyer, whose speech was very long, argued that the mine had brought jobs and roads to the region. He pointed out that the company was now building a waste treatment system. He questioned the validity of the teenagers' study. \"It was done by schoolchildren,\" he said. \"We cannot accept it as strong evidence.\"",
   "Then Mr Yusupov stood up. He emphasised that the study had followed a proper scientific method. He highlighted that an official laboratory, which is used by the government, had tested every sample. \"The results support the claim completely,\" he said.",
   "Then came the surprise. Javlon, who had been sitting quietly at the back, walked to the microphone. His hands were shaking. He told the hall about the night orders, the waste and Mr Qodirov's threats. The room went completely silent.",
   "When he finished, Bobo Ergash stood up and walked over to him. The old farmer, whose sheep had been dying for a year, shook the young man's hand. \"Thank you, son,\" he said. Then the whole hall applauded.",
   "The company lawyer looked at his papers. He acknowledged that \"mistakes had been made\".",
   "Ultimately, the council voted. The decision was clear. The mine could stay open, but only if three conditions were met: the waste system had to be finished by summer, the water had to be tested every month by independent scientists, and the company had to pay compensation to the farmers. If any condition was broken, the mine would be closed.",
   "Outside, it was snowing. The friends stood together in the cold.",
   "\"We didn't close the mine,\" said Diyor.",
   "\"We didn't want to,\" said Nilufar. \"We wanted to save the river and the jobs. Javlon gave the most compelling evidence of all.\"",
   "Aziz looked at the snow. \"Saodat would be proud of us,\" he said."
  ],
  "words": [
   {
    "en": "initially",
    "uz": "dastlab"
   },
   {
    "en": "argue that",
    "uz": "...deb da'vo qilmoq"
   },
   {
    "en": "point out",
    "uz": "ta'kidlab o'tmoq"
   },
   {
    "en": "question the validity",
    "uz": "asosliligiga shubha qilmoq"
   },
   {
    "en": "emphasise",
    "uz": "ta'kidlamoq"
   },
   {
    "en": "highlight",
    "uz": "alohida ko'rsatmoq"
   },
   {
    "en": "support a claim",
    "uz": "da'voni qo'llab-quvvatlamoq"
   },
   {
    "en": "acknowledge",
    "uz": "tan olmoq"
   },
   {
    "en": "ultimately",
    "uz": "oxir-oqibat"
   },
   {
    "en": "compelling evidence",
    "uz": "ishonchli dalil"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "Where did the public consultation take place?",
    "options": [
     "in the village",
     "in the regional council hall",
     "at the mine",
     "on TV"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Who had organised the meeting?",
    "options": [
     "Dilorom Saidova",
     "Mr Hamidov",
     "Zarina",
     "Malohat"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What did the company lawyer say about the study?",
    "options": [
     "It was done by schoolchildren, so it isn't strong evidence.",
     "It was excellent.",
     "It was from the government.",
     "He didn't mention it."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "Who surprised everyone by walking to the microphone?",
    "options": [
     "Javlon",
     "Mr Qodirov",
     "Ms Karimova",
     "Sanjar"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What did Bobo Ergash do?",
    "options": [
     "He shook Javlon's hand and thanked him.",
     "He left the hall.",
     "He shouted at the lawyer.",
     "He cried."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What was the council's decision?",
    "options": [
     "The mine could stay open, but only if three conditions were met.",
     "The mine was closed immediately.",
     "Nothing changed.",
     "The village had to move."
    ],
    "answer": 0
   },
   {
    "type": "gap",
    "q": "Dilorom Saidova, ___ had organised the meeting, opened it.",
    "answer": "who"
   },
   {
    "type": "gap",
    "q": "He ___ the validity of the teenagers' study.",
    "answer": "questioned"
   },
   {
    "type": "gap",
    "q": "He ___ that the study had followed a proper scientific method.",
    "answer": "emphasised"
   },
   {
    "type": "gap",
    "q": "___, the council voted.",
    "answer": "ultimately"
   }
  ]
 },
 {
  "n": 28,
  "week": 10,
  "title": "Signs of Change",
  "grammar": "Relative clauses (where, when, which referring to a whole sentence)",
  "text": [
   "By spring, things in the valley had started to change, which surprised even the friends.",
   "The waste treatment system, which GreenPeak had promised, was being built. Until it was finished, the company had stopped all night work, which meant that no more waste went into the river. Every month, independent scientists took samples, and the results were published online.",
   "In April, the friends returned to the village for the spring holidays. They went straight to the river, the place where it had all started. Diyor took out a new test kit.",
   "\"Look at this,\" he said. The colour of the water was almost normal. \"The levels of arsenic have diminished a lot. They're still above zero, but the decrease is substantial.\"",
   "Mr Yusupov, who had come with them, checked the numbers. \"The old waste in the soil will remain for years,\" he said. \"The improvement will be gradual. But the river is capable of recovering. Rivers are stronger than people think. They can withstand a lot, if we give them time.\"",
   "Bobo Ergash met them at his gate with a big smile. \"My sheep are healthier,\" he said. \"The new lambs are strong.\" The harvest of the previous autumn had been poor, but the spring fields looked green.",
   "Zarina told them more good news. Mr Qodirov had been arrested in March, after an investigation which was linked to Javlon's evidence. The police had also found the poacher from the camera photo, a mine security guard who had been working for Mr Qodirov. \"The snares can be attributed to him,\" Zarina said. \"Since he was caught, we haven't found a single one.\"",
   "But not everything was perfect. The fake video had left a widespread belief in some villages that the \"city kids\" were against the mine. Some workers still looked at the friends coldly.",
   "\"Trust deteriorates fast and comes back slowly,\" said Gulnora, Sanjar's wife. \"But it comes back. Sanjar's salary is the same. The negative effects they were afraid of didn't happen.\"",
   "That evening, sitting on the tapchan, Kamila drew the river again. This time, she used blue instead of orange.",
   "\"It's a small change,\" she said.",
   "\"Small changes are the ones that last,\" said Nilufar. \"That's what sustains everything.\""
  ],
  "words": [
   {
    "en": "diminish",
    "uz": "kamaymoq"
   },
   {
    "en": "substantial",
    "uz": "sezilarli"
   },
   {
    "en": "gradual",
    "uz": "asta-sekin"
   },
   {
    "en": "capable of",
    "uz": "...ga qodir"
   },
   {
    "en": "withstand",
    "uz": "bardosh bermoq"
   },
   {
    "en": "linked to",
    "uz": "...ga bog'liq"
   },
   {
    "en": "be attributed to",
    "uz": "...ga tegishli deb topilmoq"
   },
   {
    "en": "widespread",
    "uz": "keng tarqalgan"
   },
   {
    "en": "deteriorate",
    "uz": "yomonlashmoq"
   },
   {
    "en": "sustain",
    "uz": "saqlab turmoq, qo'llab turmoq"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "What had the company stopped until the system was finished?",
    "options": [
     "all night work",
     "all mining",
     "paying workers",
     "testing water"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What did Diyor's test show?",
    "options": [
     "The arsenic levels had diminished a lot.",
     "The water was worse.",
     "The river was dry.",
     "The test kit was broken."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What does Mr Yusupov say about the old waste in the soil?",
    "options": [
     "It will remain for years.",
     "It is gone.",
     "It is safe.",
     "It was never there."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "When was Mr Qodirov arrested?",
    "options": [
     "in March",
     "in December",
     "last summer",
     "in April"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "Who was the poacher?",
    "options": [
     "a mine security guard who worked for Mr Qodirov",
     "a farmer",
     "a tourist",
     "Javlon"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What colour did Kamila use for the river this time?",
    "options": [
     "orange",
     "blue",
     "green",
     "grey"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "The levels of arsenic have ___ a lot.",
    "answer": "diminished"
   },
   {
    "type": "gap",
    "q": "But the decrease is ___.",
    "answer": "substantial"
   },
   {
    "type": "gap",
    "q": "The improvement will be ___.",
    "answer": "gradual"
   },
   {
    "type": "gap",
    "q": "Trust ___ fast and comes back slowly.",
    "answer": "deteriorates"
   }
  ]
 },
 {
  "n": 29,
  "week": 10,
  "title": "Planting Day",
  "grammar": "Participle clauses (Having finished..., Walking up the hill...)",
  "text": [
   "On the last Saturday of April, more than two hundred people came to the valley for the first planting day. Organised by the park and the village together, it was the biggest volunteer event the region had ever seen.",
   "Arriving early, the friends found Zarina already giving instructions. \"We're planting young trees grown in the park's nursery,\" she said. \"Saodat's thirty-one seedlings are still too small and too vulnerable. They'll come in a year or two, when they're stronger.\"",
   "Walking up the hill with shovels and buckets, the volunteers looked like a small army. Schoolchildren, mine workers, grandparents, students from Tashkent and Namangan: everyone was there. Even Ms Karimova from GreenPeak came, wearing old boots and carrying a bag of compost.",
   "Professor Mansurova explained the plan. \"We estimate that the valley needs at least fifty thousand trees,\" she said. \"It isn't feasible to plant them all at once. So we'll do it in stages, over ten years. That's the most cost-effective and sustainable way. Having planted each area, we'll monitor it carefully and replace any trees that die.\"",
   "Kamila was skeptical. \"Fifty thousand? Is that plausible?\"",
   "\"Very,\" said the professor. \"Wild apple trees are resilient. Given clean water and time, they grow well.\"",
   "Having dug his twentieth hole, Diyor lay down on the grass. \"I can't feel my arms,\" he said.",
   "\"You said that after the water samples too,\" laughed Nilufar.",
   "Working side by side, people started talking. Sanjar, the mine driver, was planting trees next to a student from Tashkent who wanted to study ecology. Bobo Ergash was teaching city children how to water a young tree properly. Kamila observed it all and drew quick sketches.",
   "At the end of the day, Aziz counted the trees. Two thousand and forty. He checked it twice to verify the number.",
   "Standing at the top of the hill, the friends looked down at the valley. The small trees looked like green dots on the brown hillside.",
   "\"It doesn't look like much,\" said Diyor.",
   "\"In thirty years, it'll be a forest,\" said Zarina. \"Not for us. For people who aren't born yet. That's what planting a tree means.\""
  ],
  "words": [
   {
    "en": "vulnerable",
    "uz": "zaif, himoyasiz"
   },
   {
    "en": "estimate",
    "uz": "taxmin qilmoq"
   },
   {
    "en": "feasible",
    "uz": "amalga oshiriladigan"
   },
   {
    "en": "cost-effective",
    "uz": "tejamkor, arzonga tushadigan"
   },
   {
    "en": "sustainable",
    "uz": "barqaror"
   },
   {
    "en": "monitor",
    "uz": "kuzatib bormoq"
   },
   {
    "en": "plausible",
    "uz": "ishonarli, mumkin bo'lgan"
   },
   {
    "en": "resilient",
    "uz": "chidamli"
   },
   {
    "en": "observe",
    "uz": "kuzatmoq"
   },
   {
    "en": "verify",
    "uz": "tasdiqlamoq, tekshirmoq"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "How many people came to the first planting day?",
    "options": [
     "twenty",
     "more than two hundred",
     "two thousand",
     "fifty"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why weren't Saodat's seedlings planted?",
    "options": [
     "They were still too small and vulnerable.",
     "They were dead.",
     "They were sold.",
     "Zarina forgot them."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "How many trees does the valley need, according to the professor?",
    "options": [
     "two thousand",
     "at least fifty thousand",
     "one million",
     "a hundred"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Over how many years will they plant?",
    "options": [
     "one",
     "ten",
     "thirty",
     "fifty"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "How many trees did they plant that day?",
    "options": [
     "two thousand and forty",
     "fifty thousand",
     "thirty-one",
     "two hundred"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "Who are the trees for, says Zarina?",
    "options": [
     "for people who aren't born yet",
     "for the mine",
     "for tourists",
     "for the friends"
    ],
    "answer": 0
   },
   {
    "type": "gap",
    "q": "Saodat's thirty-one seedlings are still too small and too ___.",
    "answer": "vulnerable"
   },
   {
    "type": "gap",
    "q": "We ___ that the valley needs at least fifty thousand trees.",
    "answer": "estimate"
   },
   {
    "type": "gap",
    "q": "It isn't ___ to plant them all at once.",
    "answer": "feasible"
   },
   {
    "type": "gap",
    "q": "Wild apple trees are ___.",
    "answer": "resilient"
   }
  ]
 },
 {
  "n": 30,
  "week": 10,
  "title": "The Village Meeting",
  "grammar": "Gerund or infinitive with a change of meaning (remember, stop, try, regret)",
  "text": [
   "In May, Gulnora invited the friends to a village meeting. The topic was tourism. Since Malohat's article and the TV show, people from all over the country, and even from abroad, wanted to visit the valley of the snow leopard.",
   "The meeting took place in the school. Everyone was talking at once. Some villagers were excited; others were worried.",
   "\"I remember living here when there were no visitors,\" said an old woman. \"It was quiet and peaceful. I don't want to stop living like that.\"",
   "A young man disagreed strongly. \"We need jobs! I regret leaving school early. Tourism could give us a chance.\"",
   "Aziz tried to stay out of it. It was their village, not his. But then Gulnora asked him to speak. He remembered what Zarina had taught them: listen first.",
   "\"I'm not from here,\" he said. \"So I can't tell you what to do. But maybe you could try writing some guidelines together, simple rules that everybody agrees to.\"",
   "The idea worked. They stopped arguing and started writing. It took three hours, but by the end there was a consensus. The local authority would have to approve it, but everyone accepted the main points:",
   "Visitors must stay with a local guide in the protected areas.Hunting and fires are prohibited, and anyone who violates the rules must leave.Every guesthouse has to meet basic requirements for clean water and waste.Part of every tourist fee goes to the school and to the park.",
   "\"The procedure is simple,\" said Gulnora. \"If you want to open a guesthouse, you register, and the village committee checks it.\"",
   "The old woman nodded slowly. \"As long as the tourists remember to respect us,\" she said. Her stance had softened.",
   "Walking back, Nilufar was thoughtful. \"Did you notice? At the start, they were divided. At the end, they were together. That's social cohesion.\"",
   "\"They found a balance between money and well-being,\" said Kamila. \"Not everybody got everything, but everybody got something.\"",
   "Diyor stopped to buy some apricots. \"I remember trying these last summer,\" he said. \"Best apricots in the world. I'd pay any tourist fee for them.\""
  ],
  "words": [
   {
    "en": "guideline",
    "uz": "yo'riqnoma, ko'rsatma"
   },
   {
    "en": "consensus",
    "uz": "umumiy kelishuv"
   },
   {
    "en": "local authority",
    "uz": "mahalliy hokimiyat"
   },
   {
    "en": "prohibit",
    "uz": "taqiqlamoq"
   },
   {
    "en": "violate",
    "uz": "buzmoq (qoidani)"
   },
   {
    "en": "requirement",
    "uz": "talab"
   },
   {
    "en": "procedure",
    "uz": "tartib, jarayon"
   },
   {
    "en": "stance",
    "uz": "pozitsiya, munosabat"
   },
   {
    "en": "social cohesion",
    "uz": "ijtimoiy hamjihatlik"
   },
   {
    "en": "well-being",
    "uz": "farovonlik"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "What was the topic of the village meeting?",
    "options": [
     "the mine",
     "tourism",
     "the school",
     "the weather"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What does the old woman remember?",
    "options": [
     "living here when there were no visitors",
     "working at the mine",
     "going to Tashkent",
     "seeing a leopard"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What does the young man regret?",
    "options": [
     "leaving school early",
     "coming to the meeting",
     "working at the mine",
     "moving to the village"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What did Aziz suggest?",
    "options": [
     "writing some guidelines together",
     "closing the village",
     "building a hotel",
     "asking the mine"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "Where does part of every tourist fee go?",
    "options": [
     "to the school and the park",
     "to the mine",
     "to Tashkent",
     "to the guides only"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What does Nilufar call it when the villagers came together?",
    "options": [
     "social cohesion",
     "tourism",
     "an argument",
     "a guideline"
    ],
    "answer": 0
   },
   {
    "type": "gap",
    "q": "Maybe you could try writing some ___ together.",
    "answer": "guidelines"
   },
   {
    "type": "gap",
    "q": "By the end there was a ___.",
    "answer": "consensus"
   },
   {
    "type": "gap",
    "q": "Anyone who ___ the rules must leave.",
    "answer": "violates"
   },
   {
    "type": "gap",
    "q": "Her ___ had softened.",
    "answer": "stance"
   }
  ]
 },
 {
  "n": 31,
  "week": 11,
  "title": "Gulnora's Guesthouse",
  "grammar": "Linking words: admittedly, however, as a result, as opposed to, whereas",
  "text": [
   "By July, Gulnora had opened the first registered guesthouse in the village. She had four rooms, a garden full of roses, and a sign painted by Kamila: \"Snow Leopard Guesthouse\".",
   "The friends came to help for the first weekend. Admittedly, nobody was an expert. Aziz broke two plates, and Diyor set up the Wi-Fi so badly that it worked only in the bathroom. However, the guests didn't mind. As a result of the media coverage, the house was full from the first day.",
   "The first guests were a Dutch couple, two students from Samarkand and a Japanese photographer who wanted to see the snow leopard. \"Undoubtedly, it is the most beautiful valley I have seen,\" said the photographer. \"Whereas other places are crowded, here it is real.\"",
   "Sanjar had made a big decision. He had left his job at the mine and become a local guide. \"Arguably, it's a risk,\" he said. \"At the mine, the salary was certain, as opposed to tourism, which depends on the season. But I want to pursue a goal of my own. I want to show people my mountains.\"",
   "Zarina had trained him herself, and he was good at it. He knew every path, every bird and every story.",
   "Not everyone was happy, though. A few villagers believed that tourism posed a threat to their traditions. One evening, an old man stopped Aziz in the street. \"In ten years, this village will be a hotel,\" he said angrily.",
   "Aziz didn't argue. He listened. Then he said, \"Maybe. Or maybe the young people will stay here instead of going to Russia. Tourism offers an alternative. But it's your village. You decide what it becomes.\"",
   "The old man looked at him for a long time. \"You're a strange boy,\" he said finally. \"You listen. Young people usually don't.\"",
   "Ultimately, the guesthouse was a success. By the end of the summer, three more families had opened guesthouses. The rural area that had once been losing its young people was slowly coming back to life.",
   "On their last evening, Gulnora gave each of the friends a jar of apricot jam. \"Without you, I wouldn't have overcome my fear of starting something new,\" she said.",
   "\"Without you,\" said Kamila, \"we wouldn't have had any jam.\""
  ],
  "words": [
   {
    "en": "admittedly",
    "uz": "tan olish kerakki"
   },
   {
    "en": "as a result of",
    "uz": "...natijasida"
   },
   {
    "en": "undoubtedly",
    "uz": "shubhasiz"
   },
   {
    "en": "whereas",
    "uz": "holbuki"
   },
   {
    "en": "arguably",
    "uz": "ehtimol, aytish mumkinki"
   },
   {
    "en": "as opposed to",
    "uz": "...dan farqli o'laroq"
   },
   {
    "en": "pursue a goal",
    "uz": "maqsadga intilmoq"
   },
   {
    "en": "pose a threat",
    "uz": "xavf solmoq"
   },
   {
    "en": "offer an alternative",
    "uz": "muqobil taklif qilmoq"
   },
   {
    "en": "rural area",
    "uz": "qishloq hududi"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "What was the name of Gulnora's guesthouse?",
    "options": [
     "Snow Leopard Guesthouse",
     "Apricot House",
     "Mountain Hotel",
     "River Inn"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What did Diyor do badly?",
    "options": [
     "He set up the Wi-Fi so it worked only in the bathroom.",
     "He broke two plates.",
     "He burned the food.",
     "He lost the keys."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "Why was the guesthouse full from the first day?",
    "options": [
     "as a result of the media coverage",
     "because it was cheap",
     "because of the mine",
     "because of a festival"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What is Sanjar's new job?",
    "options": [
     "a local guide",
     "a cook",
     "a driver at the mine",
     "a teacher"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What did the old man say about the village?",
    "options": [
     "In ten years, it will be a hotel.",
     "It is too quiet.",
     "It needs a mine.",
     "It is the best village."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "How many more families opened guesthouses by the end of the summer?",
    "options": [
     "one",
     "three",
     "ten",
     "none"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "___, nobody was an expert.",
    "answer": "admittedly"
   },
   {
    "type": "gap",
    "q": "___ other places are crowded, here it is real.",
    "answer": "whereas"
   },
   {
    "type": "gap",
    "q": "I want to ___ a goal of my own.",
    "answer": "pursue"
   },
   {
    "type": "gap",
    "q": "Tourism offers an ___.",
    "answer": "alternative"
   }
  ]
 },
 {
  "n": 32,
  "week": 11,
  "title": "Such a Small Video",
  "grammar": "so / such; too / enough",
  "text": [
   "In August, Zarina sent the friends a message at two o'clock in the morning. It contained only a video and three words: \"Look. Just look.\"",
   "The video came from one of the camera traps near the Leopard Rock. It was so dark at first that they couldn't see anything. Then a snow leopard walked into the frame. Behind her, two small fluffy cubs were jumping and playing with her tail.",
   "Kamila watched it ten times. \"They're so small,\" she said. \"Such tiny feet.\"",
   "The next day, the friends met Zarina in Tashkent. She was so happy that she couldn't sit still. \"Cubs!\" she said. \"It's the first time in eight years. It means the valley is healthy enough for leopards to have a family again.\"",
   "\"Is it because of the river?\" asked Nilufar.",
   "\"Partly,\" said Zarina. \"Since the contamination stopped, the grass is better, so there are more wild goats. Since the poacher was caught, the goats aren't hunted. And the mine's night work has stopped, so the valley is quieter. Biodiversity is coming back. It's such a good result that even the scientists were surprised. It has exceeded all our expectations.\"",
   "Diyor wanted to post the video immediately. \"It'll go viral in an hour!\"",
   "\"Wait,\" said Zarina. \"If we show exactly where the leopards live, poachers might come. We need to be careful enough to protect them.\"",
   "So they made a plan. They would share the video, but not the location. Malohat would write the article and fact-check every detail. Kamila would add a short message about the dangers leopards still face: habitat loss, the depletion of their food, and the scarcity of clean water in a hotter climate.",
   "The media coverage was enormous. Within a week, the video had been watched more than five million times. Schools all over the country showed it to their students.",
   "\"We didn't just raise awareness,\" said Nilufar. \"We helped people fall in love with the mountains.\"",
   "\"That's the only way to protect something,\" said Zarina. \"People protect what they love. And to love it, they need to know it.\"",
   "Aziz thought about the old man in the village, the one who had called him strange. \"It also builds trust,\" he said. \"People believe what they can see with their own eyes.\""
  ],
  "words": [
   {
    "en": "contamination",
    "uz": "ifloslanish"
   },
   {
    "en": "biodiversity",
    "uz": "biologik xilma-xillik"
   },
   {
    "en": "exceed expectations",
    "uz": "kutilganidan oshib ketmoq"
   },
   {
    "en": "fact-check",
    "uz": "faktlarni tekshirmoq"
   },
   {
    "en": "habitat loss",
    "uz": "yashash muhitining yo'qolishi"
   },
   {
    "en": "depletion",
    "uz": "kamayib ketish"
   },
   {
    "en": "scarcity",
    "uz": "tanqislik"
   },
   {
    "en": "media coverage",
    "uz": "OAVda yoritilishi"
   },
   {
    "en": "raise awareness",
    "uz": "xabardorlikni oshirmoq"
   },
   {
    "en": "build trust",
    "uz": "ishonch hosil qilmoq"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "Where did the video come from?",
    "options": [
     "a camera trap near the Leopard Rock",
     "a tourist's phone",
     "a drone",
     "the mine"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What was in the video?",
    "options": [
     "a snow leopard and two cubs",
     "a poacher",
     "a bear",
     "the mine at night"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "When was the last time leopard cubs were seen?",
    "options": [
     "last year",
     "eight years ago",
     "never",
     "two months ago"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why were there more wild goats?",
    "options": [
     "The contamination stopped and the grass is better.",
     "Tourists fed them.",
     "They came from another country.",
     "The mine bred them."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "Why didn't they share the location?",
    "options": [
     "Poachers might come.",
     "They didn't know it.",
     "It was secret from Zarina.",
     "The camera broke."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "How many times was the video watched within a week?",
    "options": [
     "five thousand",
     "more than five million",
     "a hundred",
     "fifty thousand"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Since the ___ stopped, the grass is better.",
    "answer": "contamination"
   },
   {
    "type": "gap",
    "q": "___ is coming back.",
    "answer": "biodiversity"
   },
   {
    "type": "gap",
    "q": "It has ___ all our expectations.",
    "answer": "exceeded"
   },
   {
    "type": "gap",
    "q": "The media ___ was enormous.",
    "answer": "coverage"
   }
  ]
 },
 {
  "n": 33,
  "week": 11,
  "title": "The Questionnaire",
  "grammar": "Indirect questions (Could you tell me...? I'd like to know whether...)",
  "text": [
   "In their last year of school, the friends had to do a research project for their university applications. They decided to study the valley one more time.",
   "\"I'd like to know whether tourism has really changed people's lives,\" said Nilufar. \"Not what we think, but what the data shows.\"",
   "They designed a questionnaire with Mr Yusupov's help. The questions were carefully written: \"Could you tell me how many people in your family work in tourism?\", \"Do you know whether your income has changed in the last year?\", \"Would you say how concerned you are about the future of the village?\"",
   "In October, they spent a week in the village. They interviewed eighty-five survey respondents, almost every family. Some people were reluctant to answer at first. \"Why do you want to know how much money I earn?\" asked one man suspiciously. Nilufar explained that the answers were anonymous, and he agreed.",
   "Back in Tashkent, they analysed the results. On the whole, the findings were positive. By and large, families in tourism earned more than before. Fewer young people had left for Russia. But the data also showed problems. Prices in the village shop had gone up, and some older people were concerned about the noise in summer.",
   "\"There's a correlation between tourism and income,\" said Nilufar, \"but we can't say tourism caused everything. Other things changed too, like the clean river.\"",
   "Mr Yusupov was impressed. \"This is empirical research. Real data, honest limitations. If another team replicated your study next year, they could compare the results. That's how good science works.\"",
   "Diyor was curious about one thing. \"Can you tell me why the data is so important?\" he asked. \"We already knew the answer.\"",
   "\"Did you?\" said Mr Yusupov. \"You thought you knew. Now you have evidence. And you found things you didn't expect, like the prices in the shop. A lack of data leads to bad decisions.\"",
   "At the end of the report, they added a section called \"Recommendations\". The first one was simple: \"Ask the people who live there what they need.\"",
   "\"It sounds obvious,\" said Kamila.",
   "\"The most important things usually are,\" said Aziz. \"But people forget them.\""
  ],
  "words": [
   {
    "en": "questionnaire",
    "uz": "so'rovnoma"
   },
   {
    "en": "survey respondent",
    "uz": "so'rovnoma ishtirokchisi"
   },
   {
    "en": "reluctant to",
    "uz": "...ga istamay turgan"
   },
   {
    "en": "concerned about",
    "uz": "...dan xavotirdagi"
   },
   {
    "en": "on the whole",
    "uz": "umuman olganda"
   },
   {
    "en": "by and large",
    "uz": "asosan, umuman"
   },
   {
    "en": "correlation",
    "uz": "o'zaro bog'liqlik"
   },
   {
    "en": "empirical",
    "uz": "tajribaga asoslangan"
   },
   {
    "en": "replicate",
    "uz": "takrorlamoq (tadqiqotni)"
   },
   {
    "en": "lack of",
    "uz": "...ning yetishmasligi"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "Why did the friends do a research project?",
    "options": [
     "for their university applications",
     "for the mine",
     "for fun",
     "for Malohat"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "How many survey respondents did they interview?",
    "options": [
     "fifteen",
     "eighty-five",
     "two hundred",
     "five"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why did one man not want to answer at first?",
    "options": [
     "He didn't want to say how much money he earned.",
     "He didn't speak Uzbek.",
     "He was busy.",
     "He didn't like the friends."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What problem did the data show?",
    "options": [
     "Prices in the village shop had gone up.",
     "Everyone had left.",
     "The river was dirty again.",
     "Nobody earned money."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What does Mr Yusupov say a lack of data leads to?",
    "options": [
     "bad decisions",
     "good science",
     "more tourists",
     "nothing"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What was their first recommendation?",
    "options": [
     "Ask the people who live there what they need.",
     "Close the guesthouses.",
     "Build a big hotel.",
     "Stop tourism."
    ],
    "answer": 0
   },
   {
    "type": "gap",
    "q": "They designed a ___ with Mr Yusupov's help.",
    "answer": "questionnaire"
   },
   {
    "type": "gap",
    "q": "Some people were ___ to answer at first.",
    "answer": "reluctant"
   },
   {
    "type": "gap",
    "q": "On the ___, the findings were positive.",
    "answer": "whole"
   },
   {
    "type": "gap",
    "q": "A ___ of data leads to bad decisions.",
    "answer": "lack"
   }
  ]
 },
 {
  "n": 34,
  "week": 12,
  "title": "One Year Later",
  "grammar": "Question tags and echo questions (review)",
  "text": [
   "In April, exactly one year after the first planting day, Dilorom Saidova invited everyone back to the regional council to assess the impact of the changes.",
   "\"It's been a busy year, hasn't it?\" she began, smiling at the hall.",
   "Then the reports were presented. The independent scientists had gathered information every month. The water was now within the legal limits for the first time since the mine opened. \"That's a significant difference, isn't it?\" said Mr Yusupov proudly.",
   "Ms Karimova, who had become the director of GreenPeak, reported that the waste treatment system had been finished on time. The company had allocated funding for the reforestation and paid compensation to the farmers. \"We didn't expect it to be beneficial for us,\" she admitted, \"but it has been. Our workers are prouder, and our customers trust us more.\"",
   "Zarina presented the evaluation of the conservation programme. The effectiveness of the new rules was clear: no snares, no poachers, and a new family of leopards. Out of the two thousand trees planted, ninety percent had survived the winter.",
   "Then it was the friends' turn. Nilufar presented their village research: the good results and the harmful ones too, like the higher prices.",
   "\"You didn't only show the positive things, did you?\" asked a council member.",
   "\"No,\" said Nilufar. \"If we only showed the good news, we would miss an opportunity to fix the problems.\"",
   "After the meeting, Dilorom Saidova took them aside. \"You've had to overcome an obstacle almost every month, haven't you? The fake video, the threats, the boring officials...\"",
   "\"We nearly gave up a few times,\" admitted Kamila.",
   "\"But you didn't. And now I have a proposal. The council wants to create a youth environmental board for the region. Young people will advise us on every big decision. We'd like you to help us set it up.\"",
   "The friends looked at each other. \"We're starting university in September,\" said Aziz. \"We'll be in Tashkent.\"",
   "\"So? It's not far, is it? And online meetings exist, don't they?\"",
   "Diyor grinned. \"She's good,\" he whispered. \"She's very good.\"",
   "They said yes. It was an opportunity they couldn't miss, and they all knew it. Seize an opportunity when it comes, Zarina always said. It doesn't knock twice."
  ],
  "words": [
   {
    "en": "assess the impact",
    "uz": "ta'sirini baholamoq"
   },
   {
    "en": "gather information",
    "uz": "ma'lumot to'plamoq"
   },
   {
    "en": "significant difference",
    "uz": "sezilarli farq"
   },
   {
    "en": "allocate funding",
    "uz": "mablag' ajratmoq"
   },
   {
    "en": "beneficial",
    "uz": "foydali"
   },
   {
    "en": "effectiveness",
    "uz": "samaradorlik"
   },
   {
    "en": "harmful",
    "uz": "zararli"
   },
   {
    "en": "miss an opportunity",
    "uz": "imkoniyatni boy bermoq"
   },
   {
    "en": "overcome an obstacle",
    "uz": "to'siqni yengib o'tmoq"
   },
   {
    "en": "seize an opportunity",
    "uz": "imkoniyatdan foydalanmoq"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "Why did Dilorom Saidova invite everyone back?",
    "options": [
     "to assess the impact of the changes",
     "to close the mine",
     "to plant trees",
     "to give prizes"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What was true about the water for the first time since the mine opened?",
    "options": [
     "It was within the legal limits.",
     "It was orange.",
     "It was dry.",
     "It was salty."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What has Ms Karimova become?",
    "options": [
     "the director of GreenPeak",
     "a ranger",
     "a journalist",
     "a teacher"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What percentage of the trees survived the winter?",
    "options": [
     "ninety percent",
     "fifty percent",
     "ten percent",
     "all of them"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What did the council want to create?",
    "options": [
     "a youth environmental board",
     "a new mine",
     "a hotel",
     "a school"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What did the friends answer?",
    "options": [
     "They said yes.",
     "They said no.",
     "They asked for money.",
     "They didn't answer."
    ],
    "answer": 0
   },
   {
    "type": "gap",
    "q": "It's been a busy year, ___ it?",
    "answer": "hasn't"
   },
   {
    "type": "gap",
    "q": "The independent scientists had ___ information every month.",
    "answer": "gathered"
   },
   {
    "type": "gap",
    "q": "The company had ___ funding for the reforestation.",
    "answer": "allocated"
   },
   {
    "type": "gap",
    "q": "If we only showed the good news, we would ___ an opportunity to fix the problems.",
    "answer": "miss"
   }
  ]
 },
 {
  "n": 35,
  "week": 12,
  "title": "The Award",
  "grammar": "Mixed grammar review (passive, conditionals, reported speech)",
  "text": [
   "In June, after their final school exams, the friends received a letter. They had been chosen for the National Youth Award for the Environment. The ceremony was held in a big theatre in Tashkent.",
   "Everyone came: their families, Mr Hamidov, Zarina, Malohat, Bobo Ergash in his best suit, Sanjar and Gulnora, Javlon, Mr Yusupov, Professor Mansurova, and even Grandpa Rustam, who had driven from his village.",
   "The minister who gave the award said that the friends' work was regarded as a model for the whole country. He explained that their study had established a link between the mine's waste and the problems in the valley, and that they had helped to determine the cause of the damage. \"More importantly,\" he said, \"they didn't only identify a problem. They helped to resolve a conflict between the economy and the environment. Many adults believe you have to choose one. These young people showed that it is possible to achieve a balance.\"",
   "Then Aziz had to give a speech. He was reluctant at first, so they had decided that each of them would say one sentence.",
   "Kamila went first. \"We learned that mountains and people are vulnerable to the same things: greed, lies and silence.\"",
   "Diyor was next. \"We learned to protect our data. And that if you want to win an argument, you need evidence, not followers.\"",
   "Nilufar said, \"We learned that the most powerful thing you can do is ask the right question, and then listen to the answer.\"",
   "Finally, Aziz stepped forward. He looked at Grandpa, at Mr Hamidov, at Zarina. \"Three years ago, I found a map in a wall,\" he said. \"I thought it would lead me to treasure. It did, but the treasure wasn't gold. It was people. Everyone in this room contributed significantly to this story. And one woman, Saodat Rahimova, who planted the seed a hundred years ago. This award is hers.\"",
   "The theatre stood up and applauded. Zarina was crying. Grandpa was crying even more.",
   "Afterwards, Mr Hamidov hugged each of them. \"Do you remember what I said about removing barriers?\" he asked. \"You four have removed more barriers than most people do in a lifetime.\""
  ],
  "words": [
   {
    "en": "regarded as",
    "uz": "...deb hisoblangan"
   },
   {
    "en": "establish a link",
    "uz": "bog'liqlikni aniqlamoq"
   },
   {
    "en": "determine the cause",
    "uz": "sababini aniqlamoq"
   },
   {
    "en": "identify",
    "uz": "aniqlamoq"
   },
   {
    "en": "resolve a conflict",
    "uz": "nizoni hal qilmoq"
   },
   {
    "en": "achieve a balance",
    "uz": "muvozanatga erishmoq"
   },
   {
    "en": "reluctant",
    "uz": "istamay turgan, ikkilangan"
   },
   {
    "en": "vulnerable to",
    "uz": "...ga nisbatan zaif"
   },
   {
    "en": "contribute significantly to",
    "uz": "...ga katta hissa qo'shmoq"
   },
   {
    "en": "remove a barrier",
    "uz": "to'siqni olib tashlamoq"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "What award did the friends receive?",
    "options": [
     "the National Youth Award for the Environment",
     "a sports medal",
     "a film prize",
     "a science olympiad"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "Where was the ceremony held?",
    "options": [
     "in a big theatre in Tashkent",
     "at the mine",
     "in the village",
     "at school"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What did the minister say the friends had helped to resolve?",
    "options": [
     "a conflict between the economy and the environment",
     "a crime",
     "a family argument",
     "a football match"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What did Diyor say you need to win an argument?",
    "options": [
     "evidence, not followers",
     "money",
     "a loud voice",
     "friends"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "Who did Aziz say the award belonged to?",
    "options": [
     "Saodat Rahimova",
     "himself",
     "Mr Hamidov",
     "Zarina"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "Who was crying even more than Zarina?",
    "options": [
     "Grandpa",
     "Diyor",
     "Malohat",
     "the minister"
    ],
    "answer": 0
   },
   {
    "type": "gap",
    "q": "The minister who gave the award said that the friends' work was ___ as a model for the whole country.",
    "answer": "regarded"
   },
   {
    "type": "gap",
    "q": "Their study had established a ___ between the mine's waste and the problems in the valley.",
    "answer": "link"
   },
   {
    "type": "gap",
    "q": "These young people showed that it is possible to achieve a ___.",
    "answer": "balance"
   },
   {
    "type": "gap",
    "q": "Everyone in this room ___ significantly to this story.",
    "answer": "contributed"
   }
  ]
 },
 {
  "n": 36,
  "week": 12,
  "title": "Saodat's Forest",
  "grammar": "Review of B1 grammar",
  "text": [
   "One more spring passed. The friends were eighteen now, and they were all students in Tashkent: Nilufar was studying environmental law, Diyor computer security, Kamila architecture, and Aziz, to everyone's surprise, history, just like Mr Hamidov.",
   "In April, they returned to the valley for a special day. Saodat's thirty-one trees, which had been growing in the Botanical Garden for two years, were finally ready to be planted in the mountains.",
   "The trees were carried up to a place near the Leopard Rock, where Saodat had collected the original seeds a hundred years earlier. Professor Mansurova had chosen the spot carefully. \"The soil here is stable, and the water is clean again,\" she said. \"These trees are essential to the future of the forest. Their genes are a hundred years old.\"",
   "The friends planted the first tree together. Kamila had painted a small wooden sign for it: \"Saodat Rahimova, 1898–1931. She planted the future.\"",
   "Nilufar had found out more about Saodat in the archives. She had disappeared during a storm in 1931, high in these mountains. \"A common misconception is that she failed,\" Nilufar said quietly. \"That her work was lost. But it wasn't lost. It was waiting.\"",
   "Zarina brought the latest numbers. The snow leopard population had been steady for two years, and the cubs had grown up. \"Of course, numbers vary considerably from year to year,\" she warned. \"Climate change is still a growing concern. But for now, the population is stable.\"",
   "Diyor looked at the river below, shining blue. \"Remember when it was orange?\" he said.",
   "\"Some things are shaped by one big moment,\" said Aziz. \"And some are driven by a thousand small ones. This was both.\"",
   "When the last tree was planted, the sun was going down. The friends sat on the rock where they had first seen the leopard.",
   "\"So what's next?\" asked Kamila. \"Another map?\"",
   "Aziz laughed. \"Maybe. Or maybe we don't need maps anymore. We know how to find things now.\"",
   "At that moment, high on the cliff, a grey shape appeared. A snow leopard stood in the golden light, looking down at the young trees and the four friends. She stayed there for a long time.",
   "Then, as quietly as smoke, she was gone."
  ],
  "words": [
   {
    "en": "stable",
    "uz": "barqaror"
   },
   {
    "en": "essential to",
    "uz": "...uchun muhim"
   },
   {
    "en": "a common misconception",
    "uz": "keng tarqalgan noto'g'ri fikr"
   },
   {
    "en": "steady",
    "uz": "barqaror, bir tekis"
   },
   {
    "en": "vary considerably",
    "uz": "sezilarli darajada o'zgarib turmoq"
   },
   {
    "en": "a growing concern",
    "uz": "o'sib borayotgan xavotir"
   },
   {
    "en": "shaped by",
    "uz": "...ta'sirida shakllangan"
   },
   {
    "en": "driven by",
    "uz": "...tufayli yuzaga kelgan"
   },
   {
    "en": "population",
    "uz": "aholi, (hayvonlar) soni"
   },
   {
    "en": "climate change",
    "uz": "iqlim o'zgarishi"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "What is Aziz studying at university?",
    "options": [
     "environmental law",
     "computer security",
     "architecture",
     "history"
    ],
    "answer": 3
   },
   {
    "type": "mc",
    "q": "Where were Saodat's trees planted?",
    "options": [
     "in the Botanical Garden",
     "near the Leopard Rock",
     "in Tashkent",
     "in the village"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What did Kamila paint for the first tree?",
    "options": [
     "a small wooden sign",
     "a picture of a leopard",
     "a map",
     "a poster"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What happened to Saodat in 1931?",
    "options": [
     "She disappeared during a storm in the mountains.",
     "She moved to Moscow.",
     "She became a teacher.",
     "She found gold."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What does Zarina say about the snow leopard population?",
    "options": [
     "It has been steady for two years.",
     "It has disappeared.",
     "It is growing very fast.",
     "Nobody knows."
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What did the friends see at the end?",
    "options": [
     "a snow leopard on the cliff",
     "a poacher",
     "a drone",
     "a new map"
    ],
    "answer": 0
   },
   {
    "type": "gap",
    "q": "The soil here is ___, and the water is clean again.",
    "answer": "stable"
   },
   {
    "type": "gap",
    "q": "A common ___ is that she failed.",
    "answer": "misconception"
   },
   {
    "type": "gap",
    "q": "The snow leopard population had been ___ for two years.",
    "answer": "steady"
   },
   {
    "type": "gap",
    "q": "Climate change is still a growing ___.",
    "answer": "concern"
   }
  ]
 }
];

export default STORIES_B1;
