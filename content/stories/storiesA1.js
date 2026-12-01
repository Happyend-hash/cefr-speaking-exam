/**
 * Reading — Stories A1 (written 2026-12-01 with Jamshid; project doc
 * claude/STORIES-A1.md). 36 original stories, 3 a week over the 12 weeks of
 * A1. Each has a word list and a 10-question test: 6 multiple choice
 * (`answer` = the index of the right option; the site shuffles them) and
 * 4 gap fills (typed; compared without case, spaces or final punctuation).
 * 8/10 (80%) passes; retakes are allowed. The answers never leave the server.
 */
export const STORIES_A1 = [
 {
  "n": 1,
  "week": 1,
  "title": "At the Market",
  "grammar": "Unit 1: plurals",
  "text": [
   "This is Malika. She is twelve. This is her mum, Dilnoza. They are at the market in Tashkent. The market is big and busy.",
   "Here are the fruits. The cherries are red. The strawberries are red too. The peaches are soft and yellow. Here are the vegetables. The tomatoes are big. The potatoes are brown and dirty. And the melon is very big!",
   "Mum's basket is full. Malika's bag is full too.",
   "\"Mum, these eggs are for Granny,\" says Malika."
  ],
  "words": [
   {
    "en": "cherries",
    "uz": "gilos"
   },
   {
    "en": "strawberries",
    "uz": "qulupnay"
   },
   {
    "en": "peaches",
    "uz": "shaftoli"
   },
   {
    "en": "tomatoes",
    "uz": "pomidorlar"
   },
   {
    "en": "potatoes",
    "uz": "kartoshka"
   },
   {
    "en": "melon",
    "uz": "qovun"
   },
   {
    "en": "basket",
    "uz": "savat"
   },
   {
    "en": "bag",
    "uz": "sumka"
   },
   {
    "en": "eggs",
    "uz": "tuxumlar"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "Where are Malika and her mum?",
    "options": [
     "at school",
     "at the market",
     "at home",
     "in the park"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "How old is Malika?",
    "options": [
     "ten",
     "eleven",
     "twelve",
     "thirteen"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What colour are the cherries?",
    "options": [
     "yellow",
     "red",
     "brown",
     "green"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "The potatoes are ___.",
    "options": [
     "soft and yellow",
     "big and red",
     "brown and dirty",
     "small and green"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What is very big?",
    "options": [
     "the melon",
     "the basket",
     "the egg",
     "the peach"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "Who are the eggs for?",
    "options": [
     "Mum",
     "Sardor",
     "Granny",
     "Malika"
    ],
    "answer": 2
   },
   {
    "type": "gap",
    "q": "The ___ are soft and yellow.",
    "answer": "peaches"
   },
   {
    "type": "gap",
    "q": "The ___ are big.",
    "answer": "tomatoes"
   },
   {
    "type": "gap",
    "q": "Mum's ___ is full.",
    "answer": "basket"
   },
   {
    "type": "gap",
    "q": "Malika's ___ is full too.",
    "answer": "bag"
   }
  ]
 },
 {
  "n": 2,
  "week": 1,
  "title": "A Day at the Zoo",
  "grammar": "Unit 2: subject pronouns, the verb \"to be\"",
  "text": [
   "This is Sardor. He is nine, and he is Malika's brother. Today he is at the zoo with his dad. Sardor is very happy.",
   "\"Look, Dad! Those are giraffes. They are very tall!\"",
   "The elephants are big and grey. The hippos are in the water. They are fat and slow. Two wolves are under a tree. They are not friendly. Near the lake there are swans and ducks. The swans are white. The parrots are green, red and blue. They are very noisy!",
   "\"Dad, I am hungry,\" says Sardor.",
   "\"Me too,\" says Dad. \"Let's eat.\""
  ],
  "words": [
   {
    "en": "giraffes",
    "uz": "jirafalar"
   },
   {
    "en": "elephants",
    "uz": "fillar"
   },
   {
    "en": "hippos",
    "uz": "begemotlar"
   },
   {
    "en": "wolves",
    "uz": "bo'rilar"
   },
   {
    "en": "swans",
    "uz": "oqqushlar"
   },
   {
    "en": "ducks",
    "uz": "o'rdaklar"
   },
   {
    "en": "parrots",
    "uz": "to'tiqushlar"
   },
   {
    "en": "hungry",
    "uz": "och (qorni och)"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "Who is with Sardor at the zoo?",
    "options": [
     "Mum",
     "Dad",
     "Granny",
     "Malika"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "How old is Sardor?",
    "options": [
     "seven",
     "eight",
     "nine",
     "ten"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "The giraffes are ___.",
    "options": [
     "very tall",
     "fat and slow",
     "not friendly",
     "noisy"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "Where are the hippos?",
    "options": [
     "under a tree",
     "in the water",
     "near the lake",
     "in a cage"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What colour are the swans?",
    "options": [
     "grey",
     "green",
     "white",
     "blue"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "How is Sardor at the end of the story?",
    "options": [
     "tired",
     "sad",
     "hungry",
     "angry"
    ],
    "answer": 2
   },
   {
    "type": "gap",
    "q": "Two ___ are under a tree.",
    "answer": "wolves"
   },
   {
    "type": "gap",
    "q": "The ___ are green, red and blue.",
    "answer": "parrots"
   },
   {
    "type": "gap",
    "q": "The ___ are big and grey.",
    "answer": "elephants"
   },
   {
    "type": "gap",
    "q": "Near the lake there are swans and ___.",
    "answer": "ducks"
   }
  ]
 },
 {
  "n": 3,
  "week": 1,
  "title": "Malika's Room",
  "grammar": "Unit 2: the verb \"to be\" (is / are)",
  "text": [
   "This is Malika's room. It is small, but it is nice. The walls are yellow.",
   "Her desk is near the window. On the desk there are books, pens and a clock. In the corner there is an armchair. It is Granny's old armchair.",
   "Her dresses and skirts are in the wardrobe. Her toys are in a big box: three dolls, a ball and a small radio.",
   "Mosh, the cat, is on the bed. He is asleep. Malika is at her desk. Her pencils and paper are ready. It is time to draw!"
  ],
  "words": [
   {
    "en": "desk",
    "uz": "yozuv stoli"
   },
   {
    "en": "clock",
    "uz": "soat (devor/stol soati)"
   },
   {
    "en": "armchair",
    "uz": "kreslo"
   },
   {
    "en": "dresses",
    "uz": "ko'ylaklar"
   },
   {
    "en": "skirts",
    "uz": "yubkalar"
   },
   {
    "en": "box",
    "uz": "quti"
   },
   {
    "en": "dolls",
    "uz": "qo'g'irchoqlar"
   },
   {
    "en": "paper",
    "uz": "qog'oz"
   },
   {
    "en": "draw",
    "uz": "rasm chizmoq"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "What colour are the walls?",
    "options": [
     "white",
     "blue",
     "yellow",
     "green"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "Where is the desk?",
    "options": [
     "near the window",
     "in the corner",
     "near the door",
     "next to the bed"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "Whose old armchair is it?",
    "options": [
     "Mum's",
     "Granny's",
     "Sardor's",
     "Dad's"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Where are Malika's dolls?",
    "options": [
     "on the desk",
     "in the wardrobe",
     "in a big box",
     "on the bed"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "Where is Mosh, the cat?",
    "options": [
     "on the bed",
     "on the desk",
     "in the box",
     "in the armchair"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What is Malika ready to do?",
    "options": [
     "sleep",
     "cook",
     "read",
     "draw"
    ],
    "answer": 3
   },
   {
    "type": "gap",
    "q": "Her ___ and skirts are in the wardrobe.",
    "answer": "dresses"
   },
   {
    "type": "gap",
    "q": "In the corner there is an ___.",
    "answer": "armchair"
   },
   {
    "type": "gap",
    "q": "Her toys are in a big ___.",
    "answer": "box"
   },
   {
    "type": "gap",
    "q": "Her pencils and ___ are ready.",
    "answer": "paper"
   }
  ]
 },
 {
  "n": 4,
  "week": 2,
  "title": "Granny's Photos",
  "grammar": "Unit 3: a / an / the; this – that – these – those",
  "text": [
   "Here is Granny's old photo album. Malika and Sardor are on the sofa with Granny.",
   "\"Look! Who is this?\" asks Malika.",
   "\"That is your grandfather. That is his old hat, and these are his glasses.\"",
   "\"And who are those children?\"",
   "\"Those are your dad and your aunt. Your dad is six in this photo. That is his first bicycle.\"",
   "\"Is that a piano, Granny?\"",
   "\"Yes, it is. It is my piano. It is in the village now.\"",
   "The next photo is a wedding photo. \"That's me in a white dress!\" says Granny.",
   "\"You are beautiful, Granny,\" says Sardor."
  ],
  "words": [
   {
    "en": "photo",
    "uz": "surat, fotosurat"
   },
   {
    "en": "hat",
    "uz": "shlyapa"
   },
   {
    "en": "glasses",
    "uz": "ko'zoynak"
   },
   {
    "en": "children",
    "uz": "bolalar"
   },
   {
    "en": "bicycle",
    "uz": "velosiped"
   },
   {
    "en": "piano",
    "uz": "pianino"
   },
   {
    "en": "wedding",
    "uz": "to'y"
   },
   {
    "en": "dress",
    "uz": "ko'ylak"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "Where are the children?",
    "options": [
     "on the sofa",
     "in the garden",
     "at school",
     "in the kitchen"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "Whose old hat is it?",
    "options": [
     "Dad's",
     "Sardor's",
     "Grandfather's",
     "Granny's"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "How old is Dad in the photo?",
    "options": [
     "four",
     "six",
     "eight",
     "ten"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Where is Granny's piano now?",
    "options": [
     "in the village",
     "in Tashkent",
     "at school",
     "in the living room"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What is the next photo?",
    "options": [
     "a school photo",
     "a zoo photo",
     "a wedding photo",
     "a birthday photo"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What colour is Granny's dress?",
    "options": [
     "red",
     "blue",
     "green",
     "white"
    ],
    "answer": 3
   },
   {
    "type": "gap",
    "q": "These are his ___.",
    "answer": "glasses"
   },
   {
    "type": "gap",
    "q": "That is his first ___.",
    "answer": "bicycle"
   },
   {
    "type": "gap",
    "q": "Is that a ___, Granny?",
    "answer": "piano"
   },
   {
    "type": "gap",
    "q": "That's me in a white ___!",
    "answer": "dress"
   }
  ]
 },
 {
  "n": 5,
  "week": 2,
  "title": "Dad Is a Pilot",
  "grammar": "Unit 3: a / an / the; this – that",
  "text": [
   "Malika's dad, Akmal, is a pilot. His uniform is dark blue, and his hat is blue too. His briefcase is black and heavy. Dad's plane is big and white.",
   "Today Dad is not at home. He is in Istanbul. Istanbul is in Turkey, and Turkey is a beautiful country.",
   "On the kitchen table there is a big map of the world. Sardor and Malika are at the table.",
   "\"Here is Uzbekistan, and here is Turkey,\" says Sardor.",
   "\"Where is the beach?\" asks Malika.",
   "\"Here, near the sea. Look, it's blue!\"",
   "\"Let's send a photo of the map to Dad,\" says Malika. \"Dad, come home soon!\""
  ],
  "words": [
   {
    "en": "pilot",
    "uz": "uchuvchi"
   },
   {
    "en": "uniform",
    "uz": "forma"
   },
   {
    "en": "briefcase",
    "uz": "portfel"
   },
   {
    "en": "heavy",
    "uz": "og'ir"
   },
   {
    "en": "country",
    "uz": "mamlakat"
   },
   {
    "en": "map",
    "uz": "xarita"
   },
   {
    "en": "beach",
    "uz": "plyaj, dengiz sohili"
   },
   {
    "en": "come",
    "uz": "kelmoq"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "What is Dad's job?",
    "options": [
     "teacher",
     "doctor",
     "pilot",
     "driver"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What colour is his uniform?",
    "options": [
     "black",
     "dark blue",
     "white",
     "grey"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Where is Dad today?",
    "options": [
     "at home",
     "in Tashkent",
     "in Istanbul",
     "in London"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What is on the kitchen table?",
    "options": [
     "a map of the world",
     "a plane",
     "Dad's briefcase",
     "a photo album"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "Who finds Turkey on the map?",
    "options": [
     "Malika",
     "Mum",
     "Sardor",
     "Dad"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What do the children want to send to Dad?",
    "options": [
     "a letter",
     "a photo of the map",
     "a cake",
     "a video"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "His ___ is black and heavy.",
    "answer": "briefcase"
   },
   {
    "type": "gap",
    "q": "Turkey is a beautiful ___.",
    "answer": "country"
   },
   {
    "type": "gap",
    "q": "\"Where is the ___?\" asks Malika.",
    "answer": "beach"
   },
   {
    "type": "gap",
    "q": "His ___ is dark blue.",
    "answer": "uniform"
   }
  ]
 },
 {
  "n": 6,
  "week": 2,
  "title": "The New Boy",
  "grammar": "Unit 4: have got / can",
  "text": [
   "There is a new boy in Malika's class. His name is Tom, and he is from London. He has got red hair and green eyes. He has got a little brother too.",
   "\"Can you speak Uzbek?\" asks Malika.",
   "\"No, I can't. But I can speak English and a little Russian.\"",
   "Tom is very sporty. He can swim very well, and he can dive. But he can't ski. Malika can't swim, but she can draw and paint. Her pictures are beautiful.",
   "\"Can you ride a horse?\" asks Tom.",
   "\"Yes, I can! My grandfather has got two horses in the village.\"",
   "\"Wow! Can I come and see them?\"",
   "\"Of course you can!\""
  ],
  "words": [
   {
    "en": "speak",
    "uz": "gapirmoq (tilda)"
   },
   {
    "en": "swim",
    "uz": "suzmoq"
   },
   {
    "en": "dive",
    "uz": "sho'ng'imoq"
   },
   {
    "en": "ski",
    "uz": "chang'i uchmoq"
   },
   {
    "en": "draw",
    "uz": "rasm chizmoq"
   },
   {
    "en": "paint",
    "uz": "bo'yoq bilan rasm chizmoq"
   },
   {
    "en": "ride",
    "uz": "minmoq (otga, velosipedga)"
   },
   {
    "en": "hair",
    "uz": "soch"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "Where is Tom from?",
    "options": [
     "Tashkent",
     "Moscow",
     "London",
     "Istanbul"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What colour is Tom's hair?",
    "options": [
     "black",
     "brown",
     "red",
     "yellow"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "Can Tom speak Uzbek?",
    "options": [
     "Yes, he can.",
     "No, he can't.",
     "Yes, very well.",
     "A little."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What can't Tom do?",
    "options": [
     "swim",
     "dive",
     "ski",
     "speak English"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What can't Malika do?",
    "options": [
     "draw",
     "swim",
     "paint",
     "ride a horse"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Who has got two horses?",
    "options": [
     "Tom",
     "Tom's brother",
     "Malika's grandfather",
     "Malika's teacher"
    ],
    "answer": 2
   },
   {
    "type": "gap",
    "q": "He can swim very well, and he can ___.",
    "answer": "dive"
   },
   {
    "type": "gap",
    "q": "She can draw and ___.",
    "answer": "paint"
   },
   {
    "type": "gap",
    "q": "Can you ___ a horse?",
    "answer": "ride"
   },
   {
    "type": "gap",
    "q": "He has got red ___ and green eyes.",
    "answer": "hair"
   }
  ]
 },
 {
  "n": 7,
  "week": 3,
  "title": "A Rainy Saturday",
  "grammar": "Unit 4: can / can't",
  "text": [
   "It is Saturday, but the weather is bad. Rain is on the windows, and the sun can't shine today. Sardor is bored.",
   "\"Mum, can I go out?\"",
   "\"No, you can't. It is wet outside. But you can help me. Your room is not tidy. Your clothes are on the floor!\"",
   "Sardor is not happy. Then he has got an idea. \"Mum, can Rex help me?\"",
   "Rex is the family dog. He is big and brown, and he can't stand still. Rex can find socks under the bed, and he can carry shoes. Sardor can laugh again.",
   "One hour later, the room is clean.",
   "\"Good boys!\" says Mum with a smile. \"Would you like some hot soup?\"",
   "\"Yes, please! We are very hungry!\""
  ],
  "words": [
   {
    "en": "rain",
    "uz": "yomg'ir"
   },
   {
    "en": "window",
    "uz": "deraza"
   },
   {
    "en": "shine",
    "uz": "charaqlamoq (quyosh)"
   },
   {
    "en": "tidy",
    "uz": "ozoda, yig'ishtirilgan"
   },
   {
    "en": "clothes",
    "uz": "kiyimlar"
   },
   {
    "en": "stand",
    "uz": "turmoq"
   },
   {
    "en": "laugh",
    "uz": "kulmoq"
   },
   {
    "en": "clean",
    "uz": "toza"
   },
   {
    "en": "smile",
    "uz": "tabassum"
   },
   {
    "en": "would like",
    "uz": "xohlamoq (xushmuomala)"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "What day is it?",
    "options": [
     "Friday",
     "Saturday",
     "Sunday",
     "Monday"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why can't Sardor go out?",
    "options": [
     "He is ill.",
     "It is wet outside.",
     "It is late.",
     "He has got homework."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Where are Sardor's clothes?",
    "options": [
     "on the floor",
     "in the wardrobe",
     "on the bed",
     "in the box"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "Who is Rex?",
    "options": [
     "Sardor's friend",
     "the cat",
     "the family dog",
     "Sardor's cousin"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What can Rex find under the bed?",
    "options": [
     "toys",
     "books",
     "socks",
     "a ball"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What would Mum like to give the boys?",
    "options": [
     "hot tea",
     "hot soup",
     "a cake",
     "bread"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Your room is not ___.",
    "answer": "tidy"
   },
   {
    "type": "gap",
    "q": "The sun can't ___ today.",
    "answer": "shine"
   },
   {
    "type": "gap",
    "q": "One hour later, the room is ___.",
    "answer": "clean"
   },
   {
    "type": "gap",
    "q": "\"Good boys!\" says Mum with a ___.",
    "answer": "smile"
   }
  ]
 },
 {
  "n": 8,
  "week": 3,
  "title": "Whose Backpack?",
  "grammar": "Unit 5: possessives (Sardor's, mine, yours)",
  "text": [
   "It is Monday morning, and the children are late. Two blue backpacks are on the chair.",
   "\"Which one is mine?\" asks Sardor.",
   "\"This one is mine,\" says Malika. \"Yours has got a little dinosaur on it.\"",
   "Sardor's backpack is very heavy. \"What's in your bag?\" asks Malika.",
   "\"My books, my football and... Rex's old ball!\"",
   "\"Rex's ball? Take it out!\"",
   "Mum is at the door with two lunch boxes. \"This box is Sardor's, and that box is Malika's. Don't skip lunch!\"",
   "\"Thanks, Mum!\"",
   "Dad's car is outside. \"Hurry up, children! Malika, hold your brother's hand. The road is very busy.\"",
   "\"OK, Dad!\""
  ],
  "words": [
   {
    "en": "backpack",
    "uz": "ryukzak"
   },
   {
    "en": "mine",
    "uz": "meniki"
   },
   {
    "en": "yours",
    "uz": "seniki"
   },
   {
    "en": "heavy",
    "uz": "og'ir"
   },
   {
    "en": "skip",
    "uz": "o'tkazib yubormoq"
   },
   {
    "en": "lunch",
    "uz": "tushlik"
   },
   {
    "en": "hold",
    "uz": "ushlamoq"
   },
   {
    "en": "busy",
    "uz": "gavjum; band"
   },
   {
    "en": "hurry up",
    "uz": "shoshil!"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "What day is it?",
    "options": [
     "Sunday",
     "Monday",
     "Tuesday",
     "Friday"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What colour are the two backpacks?",
    "options": [
     "red",
     "black",
     "blue",
     "green"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What is on Sardor's backpack?",
    "options": [
     "a cat",
     "a little dinosaur",
     "a football",
     "a flower"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What is in Sardor's backpack?",
    "options": [
     "books, a football and Rex's ball",
     "only books",
     "lunch boxes",
     "Malika's pens"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "Who has got the lunch boxes?",
    "options": [
     "Dad",
     "Granny",
     "Mum",
     "Malika"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "Why must Malika hold her brother's hand?",
    "options": [
     "He is sad.",
     "The road is very busy.",
     "He is ill.",
     "It is dark."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "\"This one is ___,\" says Malika.",
    "answer": "mine"
   },
   {
    "type": "gap",
    "q": "Don't ___ lunch!",
    "answer": "skip"
   },
   {
    "type": "gap",
    "q": "___ your brother's hand.",
    "answer": "hold"
   },
   {
    "type": "gap",
    "q": "Two blue ___ are on the chair.",
    "answer": "backpacks"
   }
  ]
 },
 {
  "n": 9,
  "week": 3,
  "title": "Granny's Bread",
  "grammar": "Unit 5: possessives; the imperative (wash, take, put)",
  "text": [
   "Granny is the best cook in the family. Her bread is delicious. Today is a special day. It is Granny's cooking lesson for Malika!",
   "\"First, wash your hands,\" says Granny. \"Now take the flour from the cupboard. Put it in a big bowl. Add some warm water and a little salt. Now mix it with your hands.\"",
   "\"It is very sticky, Granny!\"",
   "\"That's OK. Be patient. Now put some butter on that plate.\"",
   "After one hour, the bread is in the oven. Mmm! The smell is wonderful.",
   "Sardor is at the kitchen door. \"Can I have some bread, Granny?\"",
   "\"Not yet! Be polite and wait,\" says Granny with a smile."
  ],
  "words": [
   {
    "en": "delicious",
    "uz": "mazali"
   },
   {
    "en": "flour",
    "uz": "un"
   },
   {
    "en": "cupboard",
    "uz": "shkaf (oshxona javoni)"
   },
   {
    "en": "bowl",
    "uz": "kosa, tog'ora"
   },
   {
    "en": "butter",
    "uz": "sariyog'"
   },
   {
    "en": "plate",
    "uz": "likopcha"
   },
   {
    "en": "smell",
    "uz": "hid"
   },
   {
    "en": "polite",
    "uz": "odobli, xushmuomala"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "Who is the best cook in the family?",
    "options": [
     "Mum",
     "Granny",
     "Malika",
     "Dad"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Where is the flour?",
    "options": [
     "in the fridge",
     "on the table",
     "in the cupboard",
     "in the oven"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What do they add to the flour?",
    "options": [
     "milk and sugar",
     "warm water and salt",
     "eggs and butter",
     "cold water and honey"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "The mixture is very ___.",
    "options": [
     "sticky",
     "dry",
     "cold",
     "hard"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "Where is the bread after one hour?",
    "options": [
     "on the plate",
     "in the cupboard",
     "in the oven",
     "in the bowl"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What does Sardor want?",
    "options": [
     "some bread",
     "some water",
     "a cake",
     "some butter"
    ],
    "answer": 0
   },
   {
    "type": "gap",
    "q": "Her bread is ___.",
    "answer": "delicious"
   },
   {
    "type": "gap",
    "q": "Take the ___ from the cupboard.",
    "answer": "flour"
   },
   {
    "type": "gap",
    "q": "The ___ is wonderful.",
    "answer": "smell"
   },
   {
    "type": "gap",
    "q": "Be ___ and wait.",
    "answer": "polite"
   }
  ]
 },
 {
  "n": 10,
  "week": 4,
  "title": "Aunt Nodira's Wedding",
  "grammar": "Unit 6: Present Continuous",
  "text": [
   "Today is a big day. Malika's aunt, Nodira, is getting married! The wedding hall is crowded. All the relatives are here. The music is loud, and there is a lot of noise.",
   "Granny is sitting at a big table with the other guests. She is smiling. Dad is taking photos. Mum is talking to Aunt Nodira's new husband. Sardor and Tom are dancing in the corner. Tom is a guest too.",
   "\"This is my first Uzbek wedding!\" he shouts. \"It's fantastic!\"",
   "Malika is wearing a long green dress. She is holding a card with a message for her aunt.",
   "On the stage, a famous singer is singing. Everybody is happy."
  ],
  "words": [
   {
    "en": "wedding",
    "uz": "to'y"
   },
   {
    "en": "crowded",
    "uz": "odam gavjum"
   },
   {
    "en": "relatives",
    "uz": "qarindoshlar"
   },
   {
    "en": "noise",
    "uz": "shovqin"
   },
   {
    "en": "guest",
    "uz": "mehmon"
   },
   {
    "en": "shout",
    "uz": "baqirmoq"
   },
   {
    "en": "message",
    "uz": "xabar, tilak"
   },
   {
    "en": "famous",
    "uz": "mashhur"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "Who is getting married?",
    "options": [
     "Mum",
     "Aunt Nodira",
     "Granny",
     "Malika"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What is Granny doing?",
    "options": [
     "dancing",
     "singing",
     "sitting and smiling",
     "taking photos"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What is Dad doing?",
    "options": [
     "taking photos",
     "talking to the husband",
     "dancing",
     "singing"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "Who is dancing in the corner?",
    "options": [
     "Malika and Granny",
     "Mum and Dad",
     "Sardor and Tom",
     "the singer"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What is Malika wearing?",
    "options": [
     "a white dress",
     "a long green dress",
     "a red skirt",
     "a blue uniform"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Who is singing on the stage?",
    "options": [
     "Aunt Nodira",
     "Tom",
     "a famous singer",
     "Granny"
    ],
    "answer": 2
   },
   {
    "type": "gap",
    "q": "The wedding hall is ___.",
    "answer": "crowded"
   },
   {
    "type": "gap",
    "q": "All the ___ are here.",
    "answer": "relatives"
   },
   {
    "type": "gap",
    "q": "There is a lot of ___.",
    "answer": "noise"
   },
   {
    "type": "gap",
    "q": "\"This is my first Uzbek wedding!\" he ___.",
    "answer": "shouts"
   }
  ]
 },
 {
  "n": 11,
  "week": 4,
  "title": "A Surprise for Granny",
  "grammar": "Unit 7: object pronouns (me, him, her); the imperative",
  "text": [
   "Tomorrow is Granny's birthday, and the family is preparing a surprise. Granny is at her friend's house, so everybody is very busy.",
   "Mum is baking a big cake in the kitchen. \"Sardor, help me, please. Give me the eggs.\"",
   "Dad is standing on a ladder. He is decorating the living room with balloons. \"Malika, pass me the red balloon. No, not that one, the big one!\"",
   "Sardor is hiding Granny's present behind the curtain. It is a warm scarf. Malika is writing a birthday card for her.",
   "\"Don't forget the candles!\" says Mum. \"They are in the cupboard, next to the plates.\"",
   "At midnight, everything is ready. \"Granny is lucky. She has got a great family,\" whispers Malika."
  ],
  "words": [
   {
    "en": "busy",
    "uz": "band"
   },
   {
    "en": "bake",
    "uz": "pishirmoq (pechda)"
   },
   {
    "en": "ladder",
    "uz": "narvon"
   },
   {
    "en": "decorate",
    "uz": "bezamoq"
   },
   {
    "en": "present",
    "uz": "sovg'a"
   },
   {
    "en": "behind",
    "uz": "orqasida"
   },
   {
    "en": "curtain",
    "uz": "parda"
   },
   {
    "en": "forget",
    "uz": "unutmoq"
   },
   {
    "en": "next to",
    "uz": "yonida"
   },
   {
    "en": "midnight",
    "uz": "yarim tun"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "Whose birthday is tomorrow?",
    "options": [
     "Mum's",
     "Granny's",
     "Malika's",
     "Tom's"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Where is Granny?",
    "options": [
     "in the kitchen",
     "at her friend's house",
     "in the village",
     "at the market"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What is Mum doing?",
    "options": [
     "decorating the room",
     "writing a card",
     "baking a cake",
     "hiding a present"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What is Dad standing on?",
    "options": [
     "a chair",
     "a table",
     "a ladder",
     "the sofa"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What is Granny's present?",
    "options": [
     "a warm scarf",
     "a cake",
     "a book",
     "a photo album"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "Where are the candles?",
    "options": [
     "on the table",
     "in the cupboard, next to the plates",
     "behind the curtain",
     "in the fridge"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "He is ___ the living room with balloons.",
    "answer": "decorating"
   },
   {
    "type": "gap",
    "q": "Sardor is hiding Granny's present behind the ___.",
    "answer": "curtain"
   },
   {
    "type": "gap",
    "q": "Don't ___ the candles!",
    "answer": "forget"
   },
   {
    "type": "gap",
    "q": "At ___, everything is ready.",
    "answer": "midnight"
   }
  ]
 },
 {
  "n": 12,
  "week": 4,
  "title": "Poor Sardor",
  "grammar": "Unit 7: object pronouns; the imperative",
  "text": [
   "Poor Sardor! He has got a cold and a sore throat. He is lying in bed under a warm blanket.",
   "Mum is talking to the doctor on the phone. \"Give him this medicine three times a day,\" says the doctor. \"Don't let him go out, and keep him warm.\"",
   "Granny is making hot tea with honey and lemon for him. \"Drink it slowly. It's hot,\" she says.",
   "Sardor is not happy. \"I'm bored! Can Tom visit me?\"",
   "\"Not today. Call him on the phone,\" says Mum.",
   "Malika is reading a funny book to him. Rex is sleeping next to his bed. He isn't leaving him for a minute.",
   "\"Rex is my best doctor!\" laughs Sardor.",
   "Remember: your health is important. Take care of it!"
  ],
  "words": [
   {
    "en": "cold",
    "uz": "shamollash"
   },
   {
    "en": "sore throat",
    "uz": "tomoq og'rig'i"
   },
   {
    "en": "warm",
    "uz": "iliq"
   },
   {
    "en": "medicine",
    "uz": "dori"
   },
   {
    "en": "honey",
    "uz": "asal"
   },
   {
    "en": "slowly",
    "uz": "sekin"
   },
   {
    "en": "call",
    "uz": "qo'ng'iroq qilmoq"
   },
   {
    "en": "health",
    "uz": "sog'liq"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "What is wrong with Sardor?",
    "options": [
     "He has got a toothache.",
     "He has got a cold and a sore throat.",
     "He is hungry.",
     "He is sad about school."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Who is Mum talking to on the phone?",
    "options": [
     "Tom",
     "the teacher",
     "the doctor",
     "Dad"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "How often must Sardor take the medicine?",
    "options": [
     "once a day",
     "two times a day",
     "three times a day",
     "every hour"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What is Granny making?",
    "options": [
     "hot soup",
     "hot tea with honey and lemon",
     "bread",
     "a cake"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Can Tom visit Sardor today?",
    "options": [
     "Yes, he can.",
     "No, not today.",
     "Yes, after school.",
     "Only for one hour."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Where is Rex sleeping?",
    "options": [
     "on the sofa",
     "in the kitchen",
     "next to Sardor's bed",
     "in the garden"
    ],
    "answer": 2
   },
   {
    "type": "gap",
    "q": "Give him this ___ three times a day.",
    "answer": "medicine"
   },
   {
    "type": "gap",
    "q": "Keep him ___.",
    "answer": "warm"
   },
   {
    "type": "gap",
    "q": "Drink it ___. It's hot.",
    "answer": "slowly"
   },
   {
    "type": "gap",
    "q": "Your ___ is important.",
    "answer": "health"
   }
  ]
 },
 {
  "n": 13,
  "week": 5,
  "title": "The Club Fair",
  "grammar": "Unit 8: there is / there are; some / any / no",
  "text": [
   "It is Friday afternoon, and there is a club fair at Malika's school. There are a lot of tables in the hall. There is a chess club, a robot club, a football club and an art club. The students are preparing their tables, and they are smiling at everybody.",
   "Malika is thinking about her choice. \"There are so many clubs! I can't make a decision,\" she says.",
   "Tom is standing at the robot club table. \"Look, Malika! Here you can create your own robot. It's a great opportunity!\"",
   "\"Are there any girls in this club?\" asks Malika.",
   "\"Yes, there are some. And the teacher is very friendly.\"",
   "At the art club there aren't any free places. It is full.",
   "\"OK,\" says Malika. \"Robots! It is a new experience for me.\"",
   "The robot teacher is happy. \"Welcome to the club! Your first goal is a robot that can draw.\""
  ],
  "words": [
   {
    "en": "prepare",
    "uz": "tayyorlamoq"
   },
   {
    "en": "choice",
    "uz": "tanlov"
   },
   {
    "en": "decision",
    "uz": "qaror"
   },
   {
    "en": "create",
    "uz": "yaratmoq"
   },
   {
    "en": "opportunity",
    "uz": "imkoniyat"
   },
   {
    "en": "any",
    "uz": "hech qanday (so'roq/inkorda)"
   },
   {
    "en": "experience",
    "uz": "tajriba"
   },
   {
    "en": "goal",
    "uz": "maqsad"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "Where is the club fair?",
    "options": [
     "in the playground",
     "in the school hall",
     "in the park",
     "in the library"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Which table is Tom standing at?",
    "options": [
     "the chess club",
     "the art club",
     "the robot club",
     "the football club"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What can you create in the robot club?",
    "options": [
     "a picture",
     "your own robot",
     "a football team",
     "a chess game"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Are there any girls in the robot club?",
    "options": [
     "No, there aren't any.",
     "Yes, there are some.",
     "Only one.",
     "We don't know."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why can't Malika join the art club?",
    "options": [
     "It is boring.",
     "There aren't any free places.",
     "The teacher isn't friendly.",
     "It is very expensive."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What is Malika's first goal in the club?",
    "options": [
     "a robot that can draw",
     "a robot that can dance",
     "a new painting",
     "a chess prize"
    ],
    "answer": 0
   },
   {
    "type": "gap",
    "q": "I can't make a ___.",
    "answer": "decision"
   },
   {
    "type": "gap",
    "q": "It's a great ___!",
    "answer": "opportunity"
   },
   {
    "type": "gap",
    "q": "It is a new ___ for me.",
    "answer": "experience"
   },
   {
    "type": "gap",
    "q": "Malika is thinking about her ___.",
    "answer": "choice"
   }
  ]
 },
 {
  "n": 14,
  "week": 5,
  "title": "Trouble in the Playground",
  "grammar": "Unit 8: there is / there are; Present Continuous",
  "text": [
   "It is break time, and the children are in the playground. Sardor and his friends are playing football. Suddenly, the ball is flying over the fence!",
   "\"Oh no! We are in trouble!\" says Sardor.",
   "The ball is in old Mr Karimov's garden. There is a big sign on his gate: WARNING! DOG!",
   "\"Is there a dog in the garden?\" The boys are arguing. \"You go!\" \"No, you go!\"",
   "Then a little white dog appears at the gate. It is carrying the ball in its mouth! Mr Karimov is standing behind it, and he is smiling.",
   "\"Is this your ball, boys?\"",
   "\"Yes, it is. Sorry, sir!\"",
   "\"No problem. But be careful. There are some windows here, and I'd like to keep them!\"",
   "\"Thank you, sir!\" The boys are laughing now. There isn't any trouble after all."
  ],
  "words": [
   {
    "en": "playground",
    "uz": "o'yin maydonchasi"
   },
   {
    "en": "trouble",
    "uz": "muammo, ko'ngilsizlik"
   },
   {
    "en": "fence",
    "uz": "devor, to'siq"
   },
   {
    "en": "warning",
    "uz": "ogohlantirish"
   },
   {
    "en": "argue",
    "uz": "bahslashmoq"
   },
   {
    "en": "appear",
    "uz": "paydo bo'lmoq"
   },
   {
    "en": "carry",
    "uz": "ko'tarib olib yurmoq"
   },
   {
    "en": "careful",
    "uz": "ehtiyotkor"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "Where are the children?",
    "options": [
     "in the classroom",
     "in the playground",
     "in the park",
     "at home"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What are Sardor and his friends playing?",
    "options": [
     "basketball",
     "chess",
     "football",
     "tennis"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "Where is the ball?",
    "options": [
     "on the roof",
     "in Mr Karimov's garden",
     "in the street",
     "in the classroom"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What is on Mr Karimov's gate?",
    "options": [
     "a warning sign",
     "a flower",
     "a letter",
     "a bicycle"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What is the little dog carrying?",
    "options": [
     "a stick",
     "a shoe",
     "the ball",
     "a bone"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "How is Mr Karimov at the gate?",
    "options": [
     "angry",
     "smiling",
     "shouting",
     "crying"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "We are in ___!",
    "answer": "trouble"
   },
   {
    "type": "gap",
    "q": "The boys are ___.",
    "answer": "arguing"
   },
   {
    "type": "gap",
    "q": "Then a little white dog ___ at the gate.",
    "answer": "appears"
   },
   {
    "type": "gap",
    "q": "But be ___.",
    "answer": "careful"
   }
  ]
 },
 {
  "n": 15,
  "week": 5,
  "title": "Mum's Cake Business",
  "grammar": "Unit 9: Present Simple",
  "text": [
   "Malika's mum, Dilnoza, has a small cake business. She bakes cakes at home and sells them online.",
   "Every morning she wakes up at six o'clock. She turns on the oven and starts work. People order cakes on Telegram. At eleven o'clock a delivery driver collects the cakes and delivers them to the customers. A big birthday cake costs 300,000 sum. Mum earns good money, and her business is very successful.",
   "Malika helps her on Saturdays. She writes the names on the cakes with chocolate. Sardor doesn't help. He only tests the cakes!",
   "\"Do you like this one?\" Mum asks him.",
   "\"Mmm... I'm not sure,\" says Sardor. \"I need to test it again.\"",
   "Everybody laughs. Sardor tests a lot of cakes, but he never says no to a second piece."
  ],
  "words": [
   {
    "en": "turn on",
    "uz": "yoqmoq"
   },
   {
    "en": "order",
    "uz": "buyurtma bermoq"
   },
   {
    "en": "collect",
    "uz": "olib ketmoq, yig'moq"
   },
   {
    "en": "deliver",
    "uz": "yetkazib bermoq"
   },
   {
    "en": "cost",
    "uz": "narxi ... bo'lmoq"
   },
   {
    "en": "earn",
    "uz": "pul ishlab topmoq"
   },
   {
    "en": "successful",
    "uz": "muvaffaqiyatli"
   },
   {
    "en": "test",
    "uz": "sinab ko'rmoq"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "What does Mum make at home?",
    "options": [
     "bread",
     "cakes",
     "sweets",
     "pizza"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What time does Mum wake up?",
    "options": [
     "at five",
     "at six",
     "at seven",
     "at eleven"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "How do people order cakes?",
    "options": [
     "by phone",
     "on Telegram",
     "at the market",
     "in a shop"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "How much does a big birthday cake cost?",
    "options": [
     "100,000 sum",
     "200,000 sum",
     "300,000 sum",
     "500,000 sum"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What does Malika do on Saturdays?",
    "options": [
     "She delivers the cakes.",
     "She writes the names on the cakes.",
     "She bakes bread.",
     "She sells cakes at school."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What does Sardor do?",
    "options": [
     "He helps Mum a lot.",
     "He delivers cakes.",
     "He tests the cakes.",
     "He washes the plates."
    ],
    "answer": 2
   },
   {
    "type": "gap",
    "q": "She ___ on the oven and starts work.",
    "answer": "turns"
   },
   {
    "type": "gap",
    "q": "At eleven o'clock a delivery driver ___ the cakes.",
    "answer": "collects"
   },
   {
    "type": "gap",
    "q": "Mum ___ good money.",
    "answer": "earns"
   },
   {
    "type": "gap",
    "q": "Her business is very ___.",
    "answer": "successful"
   }
  ]
 },
 {
  "n": 16,
  "week": 6,
  "title": "Plov on Sunday",
  "grammar": "Unit 9: Present Simple vs Present Continuous",
  "text": [
   "In London, Tom usually has sandwiches for lunch. But today is different. Today he is at Malika's house, and he is eating plov instead!",
   "Granny makes plov every Sunday. She cooks it in a big black pot in the garden. The whole family sits at a long table, and everybody talks and laughs.",
   "\"Can you describe the taste, Tom?\" asks Malika.",
   "\"Hmm... It is similar to the rice in London, but the difference is huge! It's delicious, especially the carrots.\"",
   "Tom eats nearly everything on his plate. \"I don't usually eat so much,\" he says.",
   "Granny is smiling. She expects every guest to eat a lot. \"Perhaps one more plate?\" she asks.",
   "\"Yes, please! That's exactly what I need,\" says Tom.",
   "Now Tom is eating his second plate, and Sardor is counting the carrots on it."
  ],
  "words": [
   {
    "en": "usually",
    "uz": "odatda"
   },
   {
    "en": "instead",
    "uz": "o'rniga"
   },
   {
    "en": "describe",
    "uz": "tasvirlab bermoq"
   },
   {
    "en": "similar",
    "uz": "o'xshash"
   },
   {
    "en": "difference",
    "uz": "farq"
   },
   {
    "en": "especially",
    "uz": "ayniqsa"
   },
   {
    "en": "nearly",
    "uz": "deyarli"
   },
   {
    "en": "expect",
    "uz": "kutmoq"
   },
   {
    "en": "perhaps",
    "uz": "balki"
   },
   {
    "en": "exactly",
    "uz": "aynan"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "What does Tom usually have for lunch in London?",
    "options": [
     "plov",
     "soup",
     "sandwiches",
     "pizza"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What is Tom eating today?",
    "options": [
     "sandwiches",
     "plov",
     "fish and chips",
     "cake"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "When does Granny make plov?",
    "options": [
     "every Saturday",
     "every Sunday",
     "every day",
     "on birthdays"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What does Tom like especially?",
    "options": [
     "the rice",
     "the meat",
     "the carrots",
     "the bread"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "How much of his first plate does Tom eat?",
    "options": [
     "a little",
     "half of it",
     "nearly everything",
     "nothing"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What is Sardor doing at the end?",
    "options": [
     "eating plov",
     "counting the carrots on Tom's plate",
     "washing the plates",
     "talking to Granny"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "He is eating plov ___!",
    "answer": "instead"
   },
   {
    "type": "gap",
    "q": "It is ___ to the rice in London.",
    "answer": "similar"
   },
   {
    "type": "gap",
    "q": "But the ___ is huge!",
    "answer": "difference"
   },
   {
    "type": "gap",
    "q": "Tom eats ___ everything on his plate.",
    "answer": "nearly"
   }
  ]
 },
 {
  "n": 17,
  "week": 6,
  "title": "The Big Race",
  "grammar": "Unit 10: a lot of / much / many / a few / a little",
  "text": [
   "Every spring, Sardor's school has a big race. A lot of children take part in it. This year there are many runners, more than a hundred!",
   "Sardor is very competitive. He trains every evening with Dad in the park. He doesn't eat much sugar now, and he drinks a lot of water.",
   "On the day of the race, Sardor is nervous. \"Don't worry,\" says Dad. \"Stay calm and be confident.\"",
   "The race starts. After a few minutes Sardor is tired, and his legs hurt. But he doesn't give up. He is determined. He runs and runs, and he finishes fourth.",
   "\"Only fourth?\" he complains.",
   "\"Fourth from more than a hundred? That's great!\" says Malika. \"We are very proud of you.\"",
   "\"Let's celebrate,\" says Mum. \"A little ice cream for our champion!\""
  ],
  "words": [
   {
    "en": "take part",
    "uz": "qatnashmoq"
   },
   {
    "en": "competitive",
    "uz": "raqobatchi, g'olib bo'lishni yaxshi ko'radigan"
   },
   {
    "en": "calm",
    "uz": "xotirjam"
   },
   {
    "en": "confident",
    "uz": "o'ziga ishongan"
   },
   {
    "en": "give up",
    "uz": "taslim bo'lmoq, voz kechmoq"
   },
   {
    "en": "determined",
    "uz": "qat'iyatli"
   },
   {
    "en": "complain",
    "uz": "shikoyat qilmoq"
   },
   {
    "en": "celebrate",
    "uz": "nishonlamoq"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "When is the big race?",
    "options": [
     "every winter",
     "every spring",
     "every summer",
     "every month"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "How many runners are there this year?",
    "options": [
     "about fifty",
     "a few",
     "more than a hundred",
     "twenty"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "Who does Sardor train with?",
    "options": [
     "Tom",
     "Malika",
     "Dad",
     "his teacher"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What does Dad tell Sardor?",
    "options": [
     "Run very fast.",
     "Stay calm and be confident.",
     "Eat some sugar.",
     "Don't take part."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What place does Sardor finish?",
    "options": [
     "first",
     "second",
     "third",
     "fourth"
    ],
    "answer": 3
   },
   {
    "type": "mc",
    "q": "How does the family celebrate?",
    "options": [
     "with a big cake",
     "with a little ice cream",
     "with plov",
     "with a party"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "A lot of children ___ in it.",
    "answer": "take part"
   },
   {
    "type": "gap",
    "q": "But he doesn't ___.",
    "answer": "give up"
   },
   {
    "type": "gap",
    "q": "Stay ___ and be confident.",
    "answer": "calm"
   },
   {
    "type": "gap",
    "q": "\"Only fourth?\" he ___.",
    "answer": "complains"
   }
  ]
 },
 {
  "n": 18,
  "week": 6,
  "title": "Looking After Kesha",
  "grammar": "Unit 10: much / many / a few / a little",
  "text": [
   "Malika's neighbour, Aunt Zuhra, is in Samarkand for a week, and Malika is looking after her parrot, Kesha.",
   "Kesha is very curious, and he is a little dangerous too: he bites! Every morning Malika gives him a little food, a few seeds and a piece of apple. Aunt Zuhra writes in her message: \"He doesn't need much water. Just a little, but make sure it is fresh!\"",
   "Kesha is clever and creative. He can say a few words: \"Hello!\" and \"Tea, please!\" But he annoys Mosh, the cat. He shouts \"Mosh! Mosh!\" all day, and Mosh hides under the sofa. Mosh and Kesha don't get along!",
   "At the end of the week, Aunt Zuhra comes back. She is delighted. \"Kesha looks great. Thank you, Malika!\"",
   "She gives Malika a big box of chocolates. \"Thank you!\" says Malika. \"Tea, please!\" says Kesha."
  ],
  "words": [
   {
    "en": "look after",
    "uz": "g'amxo'rlik qilmoq, qarab turmoq"
   },
   {
    "en": "curious",
    "uz": "qiziquvchan"
   },
   {
    "en": "dangerous",
    "uz": "xavfli"
   },
   {
    "en": "make sure",
    "uz": "ishonch hosil qilmoq"
   },
   {
    "en": "creative",
    "uz": "ijodkor"
   },
   {
    "en": "annoy",
    "uz": "jig'iga tegmoq"
   },
   {
    "en": "get along",
    "uz": "til topishmoq"
   },
   {
    "en": "delighted",
    "uz": "juda xursand"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "Who is Kesha?",
    "options": [
     "Aunt Zuhra's cat",
     "Aunt Zuhra's parrot",
     "Malika's dog",
     "Malika's cousin"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "How long is Aunt Zuhra in Samarkand?",
    "options": [
     "a day",
     "a weekend",
     "a week",
     "a month"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What does Kesha eat in the morning?",
    "options": [
     "a lot of bread",
     "a few seeds and a piece of apple",
     "some cake",
     "meat"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "How much water does Kesha need?",
    "options": [
     "a lot",
     "not much, just a little",
     "none",
     "two bottles"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What can Kesha say?",
    "options": [
     "\"Hello!\" and \"Tea, please!\"",
     "\"Goodbye!\" and \"Bread!\"",
     "\"Malika!\" only",
     "nothing"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What does Aunt Zuhra give Malika?",
    "options": [
     "a parrot",
     "some money",
     "a big box of chocolates",
     "a book"
    ],
    "answer": 2
   },
   {
    "type": "gap",
    "q": "Malika is ___ her parrot, Kesha.",
    "answer": "looking after"
   },
   {
    "type": "gap",
    "q": "Kesha is very ___.",
    "answer": "curious"
   },
   {
    "type": "gap",
    "q": "But he ___ Mosh, the cat.",
    "answer": "annoys"
   },
   {
    "type": "gap",
    "q": "She is ___.",
    "answer": "delighted"
   }
  ]
 },
 {
  "n": 19,
  "week": 7,
  "title": "At the Museum",
  "grammar": "Unit 11: Past Simple of \"to be\" (was / were)",
  "text": [
   "Last Sunday, the family was at the history museum in Tashkent. It was cold outside, but the museum was warm and quiet.",
   "There were a lot of ancient things in the big rooms: old coins, silver plates and beautiful pots. In one room there were the clothes of old soldiers. Their swords were long and heavy.",
   "Sardor's favourite room was the explorers' room. On the wall there was a big map of the Silk Road.",
   "\"Were there any cars then, Dad?\"",
   "\"No, there weren't. There were camels!\"",
   "Malika's favourite thing was a pretty silver bracelet. It was about nine hundred years old!",
   "At the end of the day, the children were tired but happy.",
   "\"Can we come again?\" asked Malika.",
   "\"Yes, I promise,\" said Dad. \"Next time, the museum in Samarkand.\""
  ],
  "words": [
   {
    "en": "ancient",
    "uz": "qadimiy"
   },
   {
    "en": "coin",
    "uz": "tanga"
   },
   {
    "en": "silver",
    "uz": "kumush"
   },
   {
    "en": "soldier",
    "uz": "askar"
   },
   {
    "en": "sword",
    "uz": "qilich"
   },
   {
    "en": "explorer",
    "uz": "tadqiqotchi, sayyoh"
   },
   {
    "en": "pretty",
    "uz": "chiroyli"
   },
   {
    "en": "promise",
    "uz": "va'da bermoq"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "Where was the family last Sunday?",
    "options": [
     "at the zoo",
     "at the history museum",
     "at the market",
     "in Samarkand"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What was the weather like?",
    "options": [
     "hot",
     "rainy",
     "cold",
     "windy"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What was in one room?",
    "options": [
     "cars",
     "the clothes of old soldiers",
     "toys",
     "animals"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What was Sardor's favourite room?",
    "options": [
     "the soldiers' room",
     "the explorers' room",
     "the coin room",
     "the café"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Were there any cars on the Silk Road?",
    "options": [
     "Yes, there were.",
     "No, there weren't. There were camels.",
     "Only a few.",
     "Yes, red cars."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "How old was the silver bracelet?",
    "options": [
     "about ninety years",
     "about nine hundred years",
     "about nine years",
     "about two thousand years"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "There were a lot of ___ things in the big rooms.",
    "answer": "ancient"
   },
   {
    "type": "gap",
    "q": "Old coins, ___ plates and beautiful pots.",
    "answer": "silver"
   },
   {
    "type": "gap",
    "q": "Malika's favourite thing was a ___ silver bracelet.",
    "answer": "pretty"
   },
   {
    "type": "gap",
    "q": "\"Yes, I ___,\" said Dad.",
    "answer": "promise"
   }
  ]
 },
 {
  "n": 20,
  "week": 7,
  "title": "The Circus",
  "grammar": "Unit 12: Past Simple (regular and irregular verbs)",
  "text": [
   "Last Saturday, Dad took the children to the circus. Sardor was very excited, but he didn't behave well in the car. He kicked Malika's seat and shouted.",
   "\"Stop it, or we return home!\" Dad warned him. After that, Sardor was quiet.",
   "The show started at five o'clock. First, funny clowns ran into the ring. Then three acrobats climbed a tall tower of chairs. It looked very dangerous! After that, a man rode a bicycle on a rope.",
   "In the break, Sardor was thirsty, so Dad bought him some juice.",
   "After the show, Sardor was quite upset.",
   "\"What's wrong?\" asked Dad.",
   "\"I'm sorry about the car, Dad. I was naughty. Can you forgive me?\"",
   "Dad smiled and gave him a hug. \"Of course. Thank you for telling me the truth.\""
  ],
  "words": [
   {
    "en": "behave",
    "uz": "o'zini tutmoq"
   },
   {
    "en": "warn",
    "uz": "ogohlantirmoq"
   },
   {
    "en": "return",
    "uz": "qaytmoq"
   },
   {
    "en": "tower",
    "uz": "minora"
   },
   {
    "en": "dangerous",
    "uz": "xavfli"
   },
   {
    "en": "thirsty",
    "uz": "chanqagan"
   },
   {
    "en": "upset",
    "uz": "xafa"
   },
   {
    "en": "forgive",
    "uz": "kechirmoq"
   },
   {
    "en": "truth",
    "uz": "haqiqat, rost"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "Where did Dad take the children?",
    "options": [
     "to the zoo",
     "to the circus",
     "to the cinema",
     "to the museum"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What did Sardor do in the car?",
    "options": [
     "He slept.",
     "He kicked Malika's seat and shouted.",
     "He read a book.",
     "He sang a song."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "When did the show start?",
    "options": [
     "at three o'clock",
     "at four o'clock",
     "at five o'clock",
     "at six o'clock"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What did the acrobats climb?",
    "options": [
     "a ladder",
     "a tree",
     "a tall tower of chairs",
     "a rope"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What did Dad buy Sardor in the break?",
    "options": [
     "ice cream",
     "some juice",
     "popcorn",
     "a toy"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Why was Sardor upset after the show?",
    "options": [
     "He didn't like the clowns.",
     "He was sorry about the car.",
     "He was hungry.",
     "He lost his juice."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "He didn't ___ well in the car.",
    "answer": "behave"
   },
   {
    "type": "gap",
    "q": "\"Stop it, or we return home!\" Dad ___ him.",
    "answer": "warned"
   },
   {
    "type": "gap",
    "q": "In the break, Sardor was ___.",
    "answer": "thirsty"
   },
   {
    "type": "gap",
    "q": "Can you ___ me?",
    "answer": "forgive"
   }
  ]
 },
 {
  "n": 21,
  "week": 7,
  "title": "The Power Cut",
  "grammar": "Unit 12: Past Simple",
  "text": [
   "Last Tuesday, there was a power cut in our street. Suddenly, all the lights went off. The TV stopped, and the fridge was quiet.",
   "\"Don't move!\" said Mum. She found some candles in the kitchen drawer and lit them. Sardor wanted to help, but he dropped a candle on the floor. Luckily, it didn't burn anything.",
   "There was no internet, so nobody used their phones. The family sat together in the living room. Granny told them a story about her childhood in the village. Then Dad found his old trumpet in the cupboard and played a funny song. It was very loud, and the neighbours complained!",
   "At ten o'clock, the lights came back.",
   "\"Oh no!\" said Sardor. \"I want more stories!\"",
   "Malika didn't regret the power cut. It was the best evening of the month."
  ],
  "words": [
   {
    "en": "power cut",
    "uz": "elektr o'chishi"
   },
   {
    "en": "candle",
    "uz": "sham"
   },
   {
    "en": "drop",
    "uz": "tushirib yubormoq"
   },
   {
    "en": "burn",
    "uz": "yondirmoq, kuydirmoq"
   },
   {
    "en": "childhood",
    "uz": "bolalik"
   },
   {
    "en": "trumpet",
    "uz": "truba (musiqa asbobi)"
   },
   {
    "en": "complain",
    "uz": "shikoyat qilmoq"
   },
   {
    "en": "regret",
    "uz": "afsuslanmoq"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "When was the power cut?",
    "options": [
     "last Monday",
     "last Tuesday",
     "last Friday",
     "last Sunday"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Where did Mum find the candles?",
    "options": [
     "in the kitchen drawer",
     "in the garden",
     "under the bed",
     "in the car"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What did Sardor drop?",
    "options": [
     "a phone",
     "a candle",
     "a cup",
     "the trumpet"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What did Granny do?",
    "options": [
     "She cooked soup.",
     "She told a story about her childhood.",
     "She played the trumpet.",
     "She went to bed."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What did Dad play on his trumpet?",
    "options": [
     "a sad song",
     "a funny song",
     "the national anthem",
     "nothing"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "When did the lights come back?",
    "options": [
     "at eight o'clock",
     "at nine o'clock",
     "at ten o'clock",
     "in the morning"
    ],
    "answer": 2
   },
   {
    "type": "gap",
    "q": "But he ___ a candle on the floor.",
    "answer": "dropped"
   },
   {
    "type": "gap",
    "q": "Luckily, it didn't ___ anything.",
    "answer": "burn"
   },
   {
    "type": "gap",
    "q": "The neighbours ___!",
    "answer": "complained"
   },
   {
    "type": "gap",
    "q": "Malika didn't ___ the power cut.",
    "answer": "regret"
   }
  ]
 },
 {
  "n": 22,
  "week": 8,
  "title": "A Postcard from Tom",
  "grammar": "Unit 13: Present Perfect",
  "text": [
   "Tom has gone back to England for the winter holidays. This morning, a postcard has arrived for Malika. On the front there is a photo of a little white cottage by the sea. Here is the postcard:",
   "\"Hi Malika!",
   "We have arrived in Cornwall! We have rented a small cottage near the sea. It's very old, and it has got a big fireplace. The streets here are very narrow, and the houses are tiny.",
   "I have visited an old cathedral, and I have bought a silk scarf for your Granny. It was cheap! I have eaten fish and chips every day. My English granny is very generous. She has given me a lot of presents.",
   "Have you finished your robot? I haven't forgotten my Uzbek words: salom, rahmat, osh!",
   "See you soon,Tom\"",
   "Malika smiles. She has put the postcard on her desk, next to her robot."
  ],
  "words": [
   {
    "en": "postcard",
    "uz": "otkritka"
   },
   {
    "en": "cottage",
    "uz": "kichik qishloq uyi"
   },
   {
    "en": "fireplace",
    "uz": "kamin"
   },
   {
    "en": "narrow",
    "uz": "tor"
   },
   {
    "en": "cathedral",
    "uz": "sobor (katta cherkov)"
   },
   {
    "en": "silk",
    "uz": "ipak"
   },
   {
    "en": "cheap",
    "uz": "arzon"
   },
   {
    "en": "generous",
    "uz": "saxiy"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "Where has Tom gone for the holidays?",
    "options": [
     "to Samarkand",
     "to England",
     "to Turkey",
     "to the mountains"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What is on the front of the postcard?",
    "options": [
     "a big castle",
     "a white cottage by the sea",
     "a red bus",
     "a cathedral"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What has the cottage got?",
    "options": [
     "a big garden",
     "a swimming pool",
     "a big fireplace",
     "a robot"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What has Tom bought for Malika's Granny?",
    "options": [
     "a silk scarf",
     "a postcard",
     "a book",
     "some chocolate"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What has Tom eaten every day?",
    "options": [
     "plov",
     "fish and chips",
     "sandwiches",
     "pizza"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Where has Malika put the postcard?",
    "options": [
     "on the fridge",
     "in her bag",
     "on her desk",
     "under her bed"
    ],
    "answer": 2
   },
   {
    "type": "gap",
    "q": "We have rented a small ___ near the sea.",
    "answer": "cottage"
   },
   {
    "type": "gap",
    "q": "The streets here are very ___.",
    "answer": "narrow"
   },
   {
    "type": "gap",
    "q": "I have visited an old ___.",
    "answer": "cathedral"
   },
   {
    "type": "gap",
    "q": "My English granny is very ___.",
    "answer": "generous"
   }
  ]
 },
 {
  "n": 23,
  "week": 8,
  "title": "The Roller Coaster",
  "grammar": "Unit 13: Present Perfect (ever / never) vs Past Simple",
  "text": [
   "\"Have you ever been on a roller coaster?\" asked Malika's cousin, Anvar.",
   "\"No, I haven't,\" said Malika. \"It looks scary!\"",
   "Last weekend, the family went to the funfair in Tashkent. At the entrance, Dad bought the tickets, and Mum bought some hot doughnuts. Anvar is fourteen, and he has been on every ride in the park.",
   "\"This one is the best. Come on!\" he said.",
   "Malika's hands were cold, but she got on the roller coaster. It went up, up, up... and then down! Malika screamed all the way. After the ride, she was exhausted, but she laughed and laughed.",
   "\"I have never done anything so strange and exciting!\" she said.",
   "Sardor was very small for the roller coaster, so he rode the little octopus with Granny. Granny screamed more than Sardor!",
   "Now Malika has a new hobby: funfairs."
  ],
  "words": [
   {
    "en": "ever",
    "uz": "hech (qachon) — so'roqda"
   },
   {
    "en": "never",
    "uz": "hech qachon"
   },
   {
    "en": "scary",
    "uz": "qo'rqinchli"
   },
   {
    "en": "funfair",
    "uz": "attraksionlar bog'i"
   },
   {
    "en": "entrance",
    "uz": "kirish joyi"
   },
   {
    "en": "doughnut",
    "uz": "ponchik"
   },
   {
    "en": "exhausted",
    "uz": "juda charchagan"
   },
   {
    "en": "strange",
    "uz": "g'alati"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "Has Malika been on a roller coaster before this story?",
    "options": [
     "Yes, many times.",
     "No, she hasn't.",
     "Yes, once.",
     "We don't know."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What did Mum buy at the entrance?",
    "options": [
     "tickets",
     "hot doughnuts",
     "ice cream",
     "juice"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "How old is Anvar?",
    "options": [
     "twelve",
     "thirteen",
     "fourteen",
     "fifteen"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "How did Malika feel after the ride?",
    "options": [
     "She was angry.",
     "She was exhausted, but she laughed.",
     "She was ill.",
     "She was bored."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Which ride did Sardor go on?",
    "options": [
     "the roller coaster",
     "the little octopus",
     "the big wheel",
     "the cars"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Who screamed more on the octopus?",
    "options": [
     "Sardor",
     "Granny",
     "Anvar",
     "Mum"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "It looks ___!",
    "answer": "scary"
   },
   {
    "type": "gap",
    "q": "At the ___, Dad bought the tickets.",
    "answer": "entrance"
   },
   {
    "type": "gap",
    "q": "After the ride, she was ___.",
    "answer": "exhausted"
   },
   {
    "type": "gap",
    "q": "I have never done anything so ___ and exciting!",
    "answer": "strange"
   }
  ]
 },
 {
  "n": 24,
  "week": 8,
  "title": "Camping in the Mountains",
  "grammar": "Unit 14: prepositions of time, place and movement",
  "text": [
   "In June, the family went camping in the Chimgan mountains. They left home on Saturday at seven o'clock in the morning. Dad drove along a narrow road, through small villages and over an old bridge. They arrived at noon.",
   "Dad and Sardor put up the tent next to a river. Malika had binoculars, so she watched the birds in the trees.",
   "In the afternoon, they walked up a hill. \"I can hardly walk!\" said Sardor.",
   "\"We are almost at the top!\" said Dad.",
   "Eventually, they reached the top. The view was amazing: mountains, green fields and a blue lake below them.",
   "At night, they sat around the fire and told stories. Then they went into the tent. Suddenly, Sardor saw something crawling across the ceiling of the tent. It was a spider! He screamed.",
   "Actually, it was very small. Everybody laughed, and Malika carried it outside."
  ],
  "words": [
   {
    "en": "camping",
    "uz": "chodirda dam olish, lagerda yashash"
   },
   {
    "en": "binoculars",
    "uz": "durbin"
   },
   {
    "en": "hardly",
    "uz": "arang, zo'rg'a"
   },
   {
    "en": "almost",
    "uz": "deyarli"
   },
   {
    "en": "eventually",
    "uz": "oxir-oqibat"
   },
   {
    "en": "below",
    "uz": "pastda"
   },
   {
    "en": "crawl",
    "uz": "o'rmalamoq"
   },
   {
    "en": "ceiling",
    "uz": "shift"
   },
   {
    "en": "actually",
    "uz": "aslida"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "Where did the family go camping?",
    "options": [
     "near the sea",
     "in the Chimgan mountains",
     "in the desert",
     "in London"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What time did they leave home?",
    "options": [
     "at six o'clock",
     "at seven o'clock",
     "at noon",
     "at night"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Where did they put up the tent?",
    "options": [
     "on the hill",
     "next to a river",
     "in a village",
     "on the bridge"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What did Malika watch with her binoculars?",
    "options": [
     "the stars",
     "the birds in the trees",
     "the cars",
     "the fish"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What was on the ceiling of the tent?",
    "options": [
     "a bird",
     "a small spider",
     "a big snake",
     "a mouse"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What did they do at night?",
    "options": [
     "They watched TV.",
     "They sat around the fire and told stories.",
     "They went home.",
     "They swam in the lake."
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "\"I can ___ walk!\" said Sardor.",
    "answer": "hardly"
   },
   {
    "type": "gap",
    "q": "\"We are ___ at the top!\" said Dad.",
    "answer": "almost"
   },
   {
    "type": "gap",
    "q": "___, they reached the top.",
    "answer": "eventually"
   },
   {
    "type": "gap",
    "q": "___, it was very small.",
    "answer": "actually"
   }
  ]
 },
 {
  "n": 25,
  "week": 9,
  "title": "The Volcano Project",
  "grammar": "Unit 14: prepositions of time, place and movement",
  "text": [
   "On Monday, Malika's science teacher gave the class a new project: \"Make a volcano.\" Malika and Tom worked together.",
   "On Wednesday after school, they went to the school laboratory. It was on the second floor, at the end of a long corridor. Their teacher, Mrs Aliyeva, stood in the middle of the room. \"Be careful,\" she said. \"Some chemicals in this room are dangerous.\"",
   "Tom put a small bottle inside a mountain of clay. Malika poured some vinegar into the bottle, and then Tom added a spoon of baking soda. For a moment, nothing happened. Then, WHOOSH! Red foam came out of the top of the volcano and ran down onto the table. Tom jumped back from the table, and Malika laughed.",
   "\"Ugh! It smells terrible!\" she said.",
   "On Friday morning, they showed the volcano to the class. Everybody agreed it was the best project. Mrs Aliyeva was very pleased.",
   "\"What's your secret?\" she asked.",
   "\"Teamwork!\" replied Malika."
  ],
  "words": [
   {
    "en": "project",
    "uz": "loyiha"
   },
   {
    "en": "laboratory",
    "uz": "laboratoriya"
   },
   {
    "en": "middle",
    "uz": "o'rta"
   },
   {
    "en": "chemical",
    "uz": "kimyoviy modda"
   },
   {
    "en": "moment",
    "uz": "lahza, on"
   },
   {
    "en": "smell",
    "uz": "hidi kelmoq"
   },
   {
    "en": "terrible",
    "uz": "dahshatli, juda yomon"
   },
   {
    "en": "agree",
    "uz": "rozi bo'lmoq"
   },
   {
    "en": "pleased",
    "uz": "mamnun"
   },
   {
    "en": "reply",
    "uz": "javob bermoq"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "What was the new project?",
    "options": [
     "Make a robot.",
     "Make a volcano.",
     "Draw a map.",
     "Write a poem."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Where was the laboratory?",
    "options": [
     "on the first floor",
     "on the second floor",
     "in the garden",
     "next to the gym"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What did Malika pour into the bottle?",
    "options": [
     "water",
     "milk",
     "vinegar",
     "juice"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What came out of the volcano?",
    "options": [
     "red foam",
     "black smoke",
     "hot water",
     "fire"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What did Malika say about the smell?",
    "options": [
     "It smells great!",
     "It smells terrible!",
     "It smells like cake.",
     "It has no smell."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What was their secret?",
    "options": [
     "a book",
     "teamwork",
     "a video",
     "Mrs Aliyeva"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Mrs Aliyeva stood in the ___ of the room.",
    "answer": "middle"
   },
   {
    "type": "gap",
    "q": "For a ___, nothing happened.",
    "answer": "moment"
   },
   {
    "type": "gap",
    "q": "Everybody ___ it was the best project.",
    "answer": "agreed"
   },
   {
    "type": "gap",
    "q": "Mrs Aliyeva was very ___.",
    "answer": "pleased"
   }
  ]
 },
 {
  "n": 26,
  "week": 9,
  "title": "Our Universe",
  "grammar": "Unit 15: the future (will / be going to / Present Continuous)",
  "text": [
   "Next week, Malika has got a big science test. The topic is \"Our Universe\". She is going to write a report about the planets, and she is going to make a chart for it, too.",
   "On Saturday morning, she is going to the library with Tom.",
   "\"I suppose the library will be quiet,\" says Malika.",
   "\"I hope so,\" says Tom. \"I'm going to read about Mars. Do you think there are aliens on other planets?\"",
   "\"I don't know. Maybe we will find out one day!\"",
   "On Saturday evening, the family is going to the planetarium. Dad has already bought the tickets. There, they will see thousands of stars and the planets on a big round ceiling.",
   "\"Will there be a view of Saturn?\" asks Sardor.",
   "\"Yes, I'm sure there will,\" says Dad.",
   "Malika feels positive. She isn't going to fail this test. She will study hard, and she will get a good grade. And maybe, one day, she will fly into space!"
  ],
  "words": [
   {
    "en": "universe",
    "uz": "koinot"
   },
   {
    "en": "report",
    "uz": "hisobot, ma'ruza"
   },
   {
    "en": "planet",
    "uz": "sayyora"
   },
   {
    "en": "chart",
    "uz": "jadval, diagramma"
   },
   {
    "en": "library",
    "uz": "kutubxona"
   },
   {
    "en": "suppose",
    "uz": "deb o'ylamoq"
   },
   {
    "en": "alien",
    "uz": "o'zga sayyoralik"
   },
   {
    "en": "view",
    "uz": "manzara, ko'rinish"
   },
   {
    "en": "positive",
    "uz": "ijobiy, umidli"
   },
   {
    "en": "grade",
    "uz": "baho"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "What is the topic of the science test?",
    "options": [
     "Our Planet",
     "Our Universe",
     "Our Body",
     "Our City"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What is Malika going to make for her report?",
    "options": [
     "a model",
     "a chart",
     "a video",
     "a poster"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Where is Malika going on Saturday morning?",
    "options": [
     "to the planetarium",
     "to the library",
     "to school",
     "to the market"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What is Tom going to read about?",
    "options": [
     "Saturn",
     "the Moon",
     "Mars",
     "the Sun"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "Where is the family going on Saturday evening?",
    "options": [
     "to the cinema",
     "to the planetarium",
     "to the theatre",
     "to Granny's house"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Which planet does Sardor want to see?",
    "options": [
     "Mars",
     "Jupiter",
     "Saturn",
     "Earth"
    ],
    "answer": 2
   },
   {
    "type": "gap",
    "q": "She is going to write a ___ about the planets.",
    "answer": "report"
   },
   {
    "type": "gap",
    "q": "Do you think there are ___ on other planets?",
    "answer": "aliens"
   },
   {
    "type": "gap",
    "q": "Malika feels ___.",
    "answer": "positive"
   },
   {
    "type": "gap",
    "q": "She will get a good ___.",
    "answer": "grade"
   }
  ]
 },
 {
  "n": 27,
  "week": 9,
  "title": "The Hurt Bird",
  "grammar": "Unit 15: will / be going to",
  "text": [
   "On Sunday, Sardor and Dad were in the field behind their house. Suddenly, Sardor saw a small bird on the ground. One of its wings was hurt.",
   "\"Dad, can we take it home? Will it survive?\"",
   "\"I'm not sure. It's a wild bird. Let's take it to an expert.\"",
   "Dad called the vet, Doctor Ergash, and they drove to his clinic. The doctor looked at the bird carefully.",
   "\"This is a rare bird,\" he said. \"It's lucky. I think it will be OK. Its wing will get better in two weeks. Keep it in a warm box, and don't let your cat near it!\"",
   "At home, Sardor made a special request. \"Mum, can I keep it as a pet?\"",
   "\"No,\" said Mum. \"A wild bird belongs in the wild. When it is healthy, we are going to return it to the field.\"",
   "Sardor was a little upset, but he understood.",
   "Two weeks later, the bird was ready to fly again. \"Next Sunday we are going to let it go,\" Dad announced.",
   "\"I will miss it,\" said Sardor. \"But it's the right choice.\""
  ],
  "words": [
   {
    "en": "field",
    "uz": "dala"
   },
   {
    "en": "hurt",
    "uz": "jarohatlangan"
   },
   {
    "en": "survive",
    "uz": "omon qolmoq"
   },
   {
    "en": "wild",
    "uz": "yovvoyi"
   },
   {
    "en": "expert",
    "uz": "mutaxassis"
   },
   {
    "en": "rare",
    "uz": "noyob, kam uchraydigan"
   },
   {
    "en": "request",
    "uz": "iltimos"
   },
   {
    "en": "belong",
    "uz": "tegishli bo'lmoq, joyi ... bo'lmoq"
   },
   {
    "en": "upset",
    "uz": "xafa"
   },
   {
    "en": "announce",
    "uz": "e'lon qilmoq"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "Where did Sardor find the bird?",
    "options": [
     "in the garden",
     "in the field behind the house",
     "in the park",
     "at school"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What was wrong with the bird?",
    "options": [
     "It was hungry.",
     "One of its wings was hurt.",
     "It was very old.",
     "It couldn't sing."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Who did Dad call?",
    "options": [
     "the police",
     "Granny",
     "the vet, Doctor Ergash",
     "Tom"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "When will the bird's wing get better?",
    "options": [
     "in two days",
     "in one week",
     "in two weeks",
     "in a month"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What did Sardor want to do?",
    "options": [
     "keep the bird as a pet",
     "sell the bird",
     "give the bird to Tom",
     "take the bird to school"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What is the family going to do next Sunday?",
    "options": [
     "buy a cage",
     "let the bird go",
     "visit the vet again",
     "go to the zoo"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "It's a ___ bird.",
    "answer": "wild"
   },
   {
    "type": "gap",
    "q": "\"This is a ___ bird,\" he said.",
    "answer": "rare"
   },
   {
    "type": "gap",
    "q": "A wild bird ___ in the wild.",
    "answer": "belongs"
   },
   {
    "type": "gap",
    "q": "Sardor was a little ___.",
    "answer": "upset"
   }
  ]
 },
 {
  "n": 28,
  "week": 10,
  "title": "A Holiday by the Sea",
  "grammar": "Unit 16: adjectives, adverbs and comparisons",
  "text": [
   "In August, Dad arranged a family holiday in Antalya, in Turkey. It was the first time Sardor saw the sea.",
   "\"It's huge!\" he shouted. \"It's much bigger than the lake in Chimgan!\"",
   "The water was warmer than the river at home, and the waves were higher. For Malika, the beach was the most beautiful place in the world.",
   "Every morning, they walked slowly along the beach. Sardor threw stones into the waves, and Malika discovered small shells between the rocks.",
   "One day, the waves were stronger than usual. \"Don't swim far,\" said Mum. \"Stay closer to the beach.\" Dad swims better than everybody in the family, but that day even he stayed near the rocks.",
   "In the evening, they tried Turkish food. \"The fish tastes great,\" said Sardor, \"but Granny's plov is tastier!\"",
   "On the last day, Malika was sad. \"This was the most pleasant holiday of my life,\" she said.",
   "Mum encouraged her. \"Perhaps we'll come back next year. And next time we'll bring Granny!\""
  ],
  "words": [
   {
    "en": "arrange",
    "uz": "tashkil qilmoq"
   },
   {
    "en": "huge",
    "uz": "ulkan"
   },
   {
    "en": "wave",
    "uz": "to'lqin"
   },
   {
    "en": "throw (threw)",
    "uz": "otmoq"
   },
   {
    "en": "discover",
    "uz": "topmoq, kashf qilmoq"
   },
   {
    "en": "rock",
    "uz": "qoya, katta tosh"
   },
   {
    "en": "taste",
    "uz": "ta'mi ... bo'lmoq"
   },
   {
    "en": "pleasant",
    "uz": "yoqimli"
   },
   {
    "en": "encourage",
    "uz": "ruhlantirmoq"
   },
   {
    "en": "perhaps",
    "uz": "balki"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "Who arranged the holiday?",
    "options": [
     "Mum",
     "Granny",
     "Dad",
     "Tom"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "Where was the holiday?",
    "options": [
     "in Istanbul",
     "in Antalya",
     "in Chimgan",
     "in London"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What did Sardor say about the sea?",
    "options": [
     "It's very cold.",
     "It's much bigger than the lake in Chimgan.",
     "It's smaller than the river.",
     "It's dirty."
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What did Malika find between the rocks?",
    "options": [
     "fish",
     "small shells",
     "coins",
     "a bottle"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Who swims best in the family?",
    "options": [
     "Malika",
     "Sardor",
     "Mum",
     "Dad"
    ],
    "answer": 3
   },
   {
    "type": "mc",
    "q": "What does Sardor think is tastier than the Turkish fish?",
    "options": [
     "Turkish bread",
     "ice cream",
     "Granny's plov",
     "Mum's cake"
    ],
    "answer": 2
   },
   {
    "type": "gap",
    "q": "The water was ___ than the river at home.",
    "answer": "warmer"
   },
   {
    "type": "gap",
    "q": "Sardor ___ stones into the waves.",
    "answer": "threw"
   },
   {
    "type": "gap",
    "q": "Malika ___ small shells between the rocks.",
    "answer": "discovered"
   },
   {
    "type": "gap",
    "q": "This was the most ___ holiday of my life.",
    "answer": "pleasant"
   }
  ]
 },
 {
  "n": 29,
  "week": 10,
  "title": "An Interview with an Artist",
  "grammar": "Unit 17: questions (Wh- questions, subject questions, question tags)",
  "text": [
   "Malika writes articles for the school magazine. This month, her topic is \"People in our neighbourhood\". She decided to interview Mr Rustam, an artist. He lives alone in the apartment above theirs. Here is part of their conversation.",
   "Malika: When did you become an artist?Mr Rustam: When I was eight. I painted on the walls of our house! My mother wasn't very happy.",
   "Malika: Who taught you?Mr Rustam: My grandfather. He was a professional artist too.",
   "Malika: What do you paint?Mr Rustam: Mostly animals and strange creatures from old stories, like dragons.",
   "Malika: Which material do you prefer?Mr Rustam: Oil paint. The quality is better, but it's expensive, isn't it?",
   "Malika: What is your method?Mr Rustam: I focus on the shapes first. Then I add the colours.",
   "Malika: You don't paint every day, do you?Mr Rustam: Actually, I do! Even on Sundays.",
   "Malika: What is your advice for young artists?Mr Rustam: Don't compare your pictures with other people's. Just enjoy it.",
   "Malika was proud of her article. Her teacher put it on the first page of the magazine!"
  ],
  "words": [
   {
    "en": "article",
    "uz": "maqola"
   },
   {
    "en": "magazine",
    "uz": "jurnal"
   },
   {
    "en": "alone",
    "uz": "yolg'iz"
   },
   {
    "en": "apartment",
    "uz": "kvartira"
   },
   {
    "en": "conversation",
    "uz": "suhbat"
   },
   {
    "en": "professional",
    "uz": "professional"
   },
   {
    "en": "creature",
    "uz": "maxluq, jonzot"
   },
   {
    "en": "quality",
    "uz": "sifat"
   },
   {
    "en": "focus",
    "uz": "diqqatni qaratmoq"
   },
   {
    "en": "compare",
    "uz": "solishtirmoq"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "What does Malika write for?",
    "options": [
     "a newspaper",
     "the school magazine",
     "a website",
     "a book"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Where does Mr Rustam live?",
    "options": [
     "in a village",
     "in the apartment above Malika's family",
     "next to the school",
     "in London"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Who taught Mr Rustam?",
    "options": [
     "his mother",
     "his teacher",
     "his grandfather",
     "nobody"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What does he paint mostly?",
    "options": [
     "people",
     "cities",
     "animals and creatures from old stories",
     "flowers"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "Which material does he prefer?",
    "options": [
     "pencils",
     "oil paint",
     "water colours",
     "paper"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Where did the teacher put Malika's article?",
    "options": [
     "on the last page",
     "on the wall",
     "on the first page",
     "on the website"
    ],
    "answer": 2
   },
   {
    "type": "gap",
    "q": "He lives ___ in the apartment above theirs.",
    "answer": "alone"
   },
   {
    "type": "gap",
    "q": "He was a ___ artist too.",
    "answer": "professional"
   },
   {
    "type": "gap",
    "q": "I ___ on the shapes first.",
    "answer": "focus"
   },
   {
    "type": "gap",
    "q": "Don't ___ your pictures with other people's.",
    "answer": "compare"
   }
  ]
 },
 {
  "n": 30,
  "week": 10,
  "title": "Sardor the Farmer",
  "grammar": "Unit 17: subject and object questions; question tags",
  "text": [
   "In the summer holidays, Sardor spent two weeks at his grandfather's farm in the village.",
   "\"Who feeds the animals here, Grandpa?\" Sardor asked on the first morning.",
   "\"I do. But now you are responsible for the chickens, aren't you?\" laughed Grandpa.",
   "Every morning, Sardor woke up at six. He fed the chickens and collected the eggs. Grandpa grows several crops: wheat, cotton and melons.",
   "\"What do the melons need?\" asked Sardor.",
   "\"Sun, water and a lot of patience,\" said Grandpa.",
   "One day, they found a big hole in the fence. \"Who made this hole?\" asked Sardor.",
   "\"A fox, I think. It wanted our chickens!\" They fixed the hole together.",
   "Grandpa controls everything on the farm, but he doesn't use much technology.",
   "\"You haven't got a computer, have you, Grandpa?\"",
   "\"No. I have got my eyes and my hands.\"",
   "On the last evening, the whole family came to the farm. Sardor raised a big melon above his head.",
   "\"I grew this, didn't I, Grandpa?\"",
   "\"Yes, you did. You're a real farmer now!\""
  ],
  "words": [
   {
    "en": "feed (fed)",
    "uz": "boqmoq, ovqat bermoq"
   },
   {
    "en": "responsible",
    "uz": "mas'ul"
   },
   {
    "en": "crop",
    "uz": "ekin"
   },
   {
    "en": "patience",
    "uz": "sabr"
   },
   {
    "en": "hole",
    "uz": "teshik"
   },
   {
    "en": "fence",
    "uz": "to'siq, devor"
   },
   {
    "en": "control",
    "uz": "boshqarmoq"
   },
   {
    "en": "technology",
    "uz": "texnologiya"
   },
   {
    "en": "whole",
    "uz": "butun"
   },
   {
    "en": "raise",
    "uz": "ko'tarmoq"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "How long did Sardor stay at the farm?",
    "options": [
     "two days",
     "one week",
     "two weeks",
     "the whole summer"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What was Sardor responsible for?",
    "options": [
     "the cows",
     "the chickens",
     "the melons",
     "the horses"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Which crops does Grandpa grow?",
    "options": [
     "apples and grapes",
     "wheat, cotton and melons",
     "rice and carrots",
     "only melons"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What do melons need, says Grandpa?",
    "options": [
     "sun, water and a lot of patience",
     "a computer",
     "a lot of sugar",
     "cold weather"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "Who made the hole in the fence?",
    "options": [
     "a dog",
     "Sardor",
     "a fox",
     "a cow"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What did Sardor raise above his head?",
    "options": [
     "a chicken",
     "a big melon",
     "a basket of eggs",
     "his grandfather's hat"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Who ___ the animals here, Grandpa?",
    "answer": "feeds"
   },
   {
    "type": "gap",
    "q": "You are ___ for the chickens.",
    "answer": "responsible"
   },
   {
    "type": "gap",
    "q": "Grandpa grows several ___.",
    "answer": "crops"
   },
   {
    "type": "gap",
    "q": "They found a big ___ in the fence.",
    "answer": "hole"
   }
  ]
 },
 {
  "n": 31,
  "week": 11,
  "title": "The Concert",
  "grammar": "Unit 18: modal verbs (must, mustn't, should, can, may, could)",
  "text": [
   "The school is having a big concert at the end of the season, and Malika is going to play the piano. She has never played in front of so many people, and she has a big fear of making mistakes.",
   "\"You should practise every day,\" says her music teacher, Mrs Saida. \"And you mustn't stop if you make a mistake. Just continue.\"",
   "Every evening, Malika practises for an hour. Sardor wants to watch cartoons, but he mustn't make any noise.",
   "\"Can I watch TV with no sound?\" he asks.",
   "\"You may,\" says Mum.",
   "On the day of the concert, the hall is full. Malika's hands are cold.",
   "\"Remember to breathe slowly,\" whispers Mum. \"You can do it.\"",
   "Malika plays. She makes one small mistake, but she doesn't stop. At the end, everybody claps. Malika realizes that the audience didn't even notice the mistake!",
   "After the concert, Mrs Saida says, \"You must be very proud. You could play at the city competition next year.\"",
   "Malika is so excited. What a great opportunity!"
  ],
  "words": [
   {
    "en": "season",
    "uz": "fasl, mavsum"
   },
   {
    "en": "fear",
    "uz": "qo'rquv"
   },
   {
    "en": "mistake",
    "uz": "xato"
   },
   {
    "en": "practise",
    "uz": "mashq qilmoq"
   },
   {
    "en": "breathe",
    "uz": "nafas olmoq"
   },
   {
    "en": "realize",
    "uz": "anglab yetmoq"
   },
   {
    "en": "audience",
    "uz": "tomoshabinlar"
   },
   {
    "en": "excited",
    "uz": "hayajonlangan"
   },
   {
    "en": "opportunity",
    "uz": "imkoniyat"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "What instrument is Malika going to play?",
    "options": [
     "the guitar",
     "the piano",
     "the trumpet",
     "the violin"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What is Malika afraid of?",
    "options": [
     "the teacher",
     "making mistakes",
     "the dark",
     "Sardor"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What does Mrs Saida say Malika should do?",
    "options": [
     "practise every day",
     "stop after a mistake",
     "play very fast",
     "sing a song"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What can Sardor do while Malika practises?",
    "options": [
     "play football inside",
     "watch TV with no sound",
     "play the trumpet",
     "shout"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What does Mum whisper before Malika plays?",
    "options": [
     "\"Play fast.\"",
     "\"Remember to breathe slowly.\"",
     "\"Don't make mistakes.\"",
     "\"Let's go home.\""
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Where could Malika play next year?",
    "options": [
     "in London",
     "on TV",
     "at the city competition",
     "at a wedding"
    ],
    "answer": 2
   },
   {
    "type": "gap",
    "q": "She has a big ___ of making mistakes.",
    "answer": "fear"
   },
   {
    "type": "gap",
    "q": "Remember to ___ slowly.",
    "answer": "breathe"
   },
   {
    "type": "gap",
    "q": "Malika ___ that the audience didn't even notice the mistake!",
    "answer": "realizes"
   },
   {
    "type": "gap",
    "q": "What a great ___!",
    "answer": "opportunity"
   }
  ]
 },
 {
  "n": 32,
  "week": 11,
  "title": "At Chorsu Bazaar",
  "grammar": "Unit 18: modal verbs (could, should, must, may)",
  "text": [
   "On Sunday, Malika and Tom went to Chorsu Bazaar with Granny. Tom is foreign, so he wanted to explore the famous market.",
   "There was a big crowd, and there were hundreds of items: fresh fruit, spices, dishes, wooden spoons and colourful bags.",
   "\"Could you help me, Granny?\" asked Tom. \"I want to purchase a present for my mum.\"",
   "\"You should look at the dishes,\" Granny recommended. \"They are beautiful, and they are not expensive.\"",
   "Tom selected a blue dish with a white pattern. \"How much is it?\"",
   "\"Two hundred thousand,\" said the seller.",
   "Granny shook her head. \"That price is very high. You must offer less, Tom. In a bazaar, people always argue about the price.\"",
   "Tom was nervous, but he tried. \"May I pay one hundred and fifty thousand?\"",
   "The seller laughed. \"You talk like a real Uzbek! OK, one hundred and sixty.\"",
   "Tom was glad. \"I could live here!\" he said.",
   "On the way home, Granny bought some fresh bread. \"Bread from Chorsu is the best in Tashkent,\" she said. \"Nobody can doubt it!\""
  ],
  "words": [
   {
    "en": "foreign",
    "uz": "chet ellik"
   },
   {
    "en": "explore",
    "uz": "kezib chiqmoq, o'rganmoq"
   },
   {
    "en": "crowd",
    "uz": "olomon"
   },
   {
    "en": "item",
    "uz": "buyum, narsa"
   },
   {
    "en": "purchase",
    "uz": "sotib olmoq"
   },
   {
    "en": "recommend",
    "uz": "tavsiya qilmoq"
   },
   {
    "en": "select",
    "uz": "tanlamoq"
   },
   {
    "en": "price",
    "uz": "narx"
   },
   {
    "en": "offer",
    "uz": "taklif qilmoq"
   },
   {
    "en": "glad",
    "uz": "xursand"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "Where did Malika and Tom go on Sunday?",
    "options": [
     "to a supermarket",
     "to Chorsu Bazaar",
     "to the museum",
     "to Samarkand"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What did Tom want to buy?",
    "options": [
     "a present for his mum",
     "bread for Granny",
     "a bag for Malika",
     "spices"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "What did Granny recommend?",
    "options": [
     "the spices",
     "the dishes",
     "the bags",
     "the spoons"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What did the dish look like?",
    "options": [
     "red with yellow flowers",
     "blue with a white pattern",
     "green and black",
     "white with a blue bird"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "How much did Tom pay in the end?",
    "options": [
     "200,000",
     "150,000",
     "160,000",
     "100,000"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What did Granny buy on the way home?",
    "options": [
     "fresh bread",
     "a dish",
     "fruit",
     "a bag"
    ],
    "answer": 0
   },
   {
    "type": "gap",
    "q": "There was a big ___.",
    "answer": "crowd"
   },
   {
    "type": "gap",
    "q": "\"You should look at the dishes,\" Granny ___.",
    "answer": "recommended"
   },
   {
    "type": "gap",
    "q": "That ___ is very high.",
    "answer": "price"
   },
   {
    "type": "gap",
    "q": "Tom was ___.",
    "answer": "glad"
   }
  ]
 },
 {
  "n": 33,
  "week": 11,
  "title": "Career Day",
  "grammar": "Unit 19: to + infinitive / -ing form; too / enough",
  "text": [
   "Last Friday was Career Day at Malika's school. Parents came to talk about their jobs. Malika's aunt, Nodira, is a nurse in a big hospital, and she told the class about her work.",
   "\"I start work at seven, so I need to wake up very early. I enjoy helping people. Sometimes it's hard, though. Patients are often in pain, and you have to be strong and kind at the same time.\"",
   "A boy asked, \"Is it worth it?\"",
   "\"Yes,\" she said. \"When a patient leaves the hospital healthy, it's the best reward.\"",
   "After her talk, Malika made a decision. \"I want to become a doctor,\" she told Mum that evening.",
   "\"Good idea! But you will have to make a big effort,\" said Mum. \"You should start studying biology seriously.\"",
   "Sardor laughed. \"You're too young to be a doctor!\"",
   "\"I'm not old enough yet, but I can work hard. It's my goal.\"",
   "Sardor thought for a moment. \"Then I want to be a hero, like a firefighter!\"",
   "\"You're not brave enough,\" laughed Malika. \"You're scared of spiders!\""
  ],
  "words": [
   {
    "en": "career",
    "uz": "kasb, martaba"
   },
   {
    "en": "nurse",
    "uz": "hamshira"
   },
   {
    "en": "enjoy",
    "uz": "zavq olmoq, yoqtirmoq"
   },
   {
    "en": "pain",
    "uz": "og'riq"
   },
   {
    "en": "though",
    "uz": "lekin, baribir"
   },
   {
    "en": "worth",
    "uz": "arziydi"
   },
   {
    "en": "reward",
    "uz": "mukofot"
   },
   {
    "en": "effort",
    "uz": "harakat, kuch"
   },
   {
    "en": "goal",
    "uz": "maqsad"
   },
   {
    "en": "hero",
    "uz": "qahramon"
   },
   {
    "en": "enough",
    "uz": "yetarli"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "What was last Friday?",
    "options": [
     "a holiday",
     "Career Day",
     "Sports Day",
     "an exam"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What is Aunt Nodira's job?",
    "options": [
     "a teacher",
     "a doctor",
     "a nurse",
     "a pilot"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What time does Aunt Nodira start work?",
    "options": [
     "at six",
     "at seven",
     "at eight",
     "at nine"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What is the best reward for Aunt Nodira?",
    "options": [
     "money",
     "a patient who leaves the hospital healthy",
     "a long holiday",
     "a new car"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What does Malika want to become?",
    "options": [
     "a nurse",
     "a doctor",
     "a teacher",
     "a firefighter"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What does Sardor want to be?",
    "options": [
     "a doctor",
     "a pilot",
     "a hero, like a firefighter",
     "a farmer"
    ],
    "answer": 2
   },
   {
    "type": "gap",
    "q": "I enjoy ___ people.",
    "answer": "helping"
   },
   {
    "type": "gap",
    "q": "Patients are often in ___.",
    "answer": "pain"
   },
   {
    "type": "gap",
    "q": "You're too ___ to be a doctor!",
    "answer": "young"
   },
   {
    "type": "gap",
    "q": "You're not brave ___.",
    "answer": "enough"
   }
  ]
 },
 {
  "n": 34,
  "week": 12,
  "title": "The Final Match",
  "grammar": "Unit 19: too / enough; to + infinitive / -ing",
  "text": [
   "Sardor is a member of his school football team. This term, the team reached the final of the city championship. It was the biggest event of the year!",
   "For two weeks, the coach gave them hard exercises every day. \"You need to be fit enough to run for sixty minutes,\" he said.",
   "On the day of the match, there was a lot of pressure. The other team was bigger and older.",
   "\"They're too strong for us,\" said one boy.",
   "\"Stop worrying and start playing,\" said the coach. \"Remember: we are a team. We support each other.\"",
   "The whole family came to cheer. Even Granny shouted, \"Go, Sardor, go!\"",
   "At half-time, the score was 0–1. Sardor was too tired to run fast, but he didn't stop. In the last minute, he passed the ball to his best friend, Jasur, and Jasur shot... GOAL!",
   "The match finished 1–1, and Sardor's team won on penalties.",
   "After the match, the coach said, \"Football isn't only about winning. It's about friendship.\"",
   "Sardor agreed. But winning felt great too!"
  ],
  "words": [
   {
    "en": "member",
    "uz": "a'zo"
   },
   {
    "en": "term",
    "uz": "chorak, o'quv davri"
   },
   {
    "en": "event",
    "uz": "tadbir, voqea"
   },
   {
    "en": "exercise",
    "uz": "mashq"
   },
   {
    "en": "fit",
    "uz": "chiniqqan, sog'lom"
   },
   {
    "en": "pressure",
    "uz": "bosim"
   },
   {
    "en": "support",
    "uz": "qo'llab-quvvatlamoq"
   },
   {
    "en": "cheer",
    "uz": "olqishlab qo'llab-quvvatlamoq"
   },
   {
    "en": "shoot (shot)",
    "uz": "zarba bermoq (to'pni tepmoq)"
   },
   {
    "en": "friendship",
    "uz": "do'stlik"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "What is Sardor a member of?",
    "options": [
     "the school chess club",
     "the school football team",
     "the robot club",
     "a music band"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What did the team reach this term?",
    "options": [
     "the final of the city championship",
     "the first place in the country",
     "a match in London",
     "a new school"
    ],
    "answer": 0
   },
   {
    "type": "mc",
    "q": "How long did the players need to run?",
    "options": [
     "thirty minutes",
     "forty-five minutes",
     "sixty minutes",
     "ninety minutes"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What did Granny shout?",
    "options": [
     "\"Stop!\"",
     "\"Go, Sardor, go!\"",
     "\"Be careful!\"",
     "\"Come home!\""
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What was the score at half-time?",
    "options": [
     "0–0",
     "1–0",
     "0–1",
     "1–1"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "Who scored the goal?",
    "options": [
     "Sardor",
     "Jasur",
     "the coach",
     "Tom"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "You need to be ___ enough to run for sixty minutes.",
    "answer": "fit"
   },
   {
    "type": "gap",
    "q": "There was a lot of ___.",
    "answer": "pressure"
   },
   {
    "type": "gap",
    "q": "We ___ each other.",
    "answer": "support"
   },
   {
    "type": "gap",
    "q": "It's about ___.",
    "answer": "friendship"
   }
  ]
 },
 {
  "n": 35,
  "week": 12,
  "title": "Clean-up Day",
  "grammar": "Unit 20: both / neither / all / none",
  "text": [
   "Malika's class decided to organize a clean-up day in the park near their school. \"Our environment is important,\" said their teacher. \"We all need to help.\"",
   "On Saturday morning, all of the students came. Both Malika and Tom brought big trash bags and gloves. The park was in a bad state. There was trash everywhere: along the river, under the trees and near the playground.",
   "\"People drop bottles and don't even pay attention,\" said Tom.",
   "They divided the work. Some students collected plastic, and the others collected paper. Neither Sardor nor his friend Jasur wanted to pick up old food, so they cleaned the benches instead.",
   "At lunchtime, the park looked completely different. None of the trash bags were empty!",
   "\"Let's make this a tradition,\" suggested Malika. \"We can come here every month.\"",
   "All of them agreed. A man from a newspaper came and took photos. \"This is a great example for our society,\" he said.",
   "The next week, the photo was in the newspaper, and both Malika and Tom were in it.",
   "\"We're famous!\" laughed Tom.",
   "\"No,\" said Malika. \"The park is famous.\""
  ],
  "words": [
   {
    "en": "organize",
    "uz": "tashkil qilmoq"
   },
   {
    "en": "environment",
    "uz": "atrof-muhit"
   },
   {
    "en": "trash",
    "uz": "axlat"
   },
   {
    "en": "along",
    "uz": "bo'ylab"
   },
   {
    "en": "drop",
    "uz": "tashlab yubormoq"
   },
   {
    "en": "attention",
    "uz": "e'tibor"
   },
   {
    "en": "neither ... nor",
    "uz": "na ... na"
   },
   {
    "en": "tradition",
    "uz": "an'ana"
   },
   {
    "en": "suggest",
    "uz": "taklif qilmoq"
   },
   {
    "en": "society",
    "uz": "jamiyat"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "Where was the clean-up day?",
    "options": [
     "at the beach",
     "in the park near the school",
     "in the school yard",
     "in the village"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What did both Malika and Tom bring?",
    "options": [
     "sandwiches",
     "big trash bags and gloves",
     "a camera",
     "flowers"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Where was the trash?",
    "options": [
     "only near the river",
     "everywhere in the park",
     "only in the bins",
     "nowhere"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "What did Sardor and Jasur clean?",
    "options": [
     "the river",
     "the playground",
     "the benches",
     "the trees"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "What did Malika suggest?",
    "options": [
     "to go home",
     "to make the clean-up a tradition",
     "to call the police",
     "to buy new bins"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Who was in the newspaper photo?",
    "options": [
     "only the teacher",
     "both Malika and Tom",
     "neither Malika nor Tom",
     "Sardor and Jasur"
    ],
    "answer": 1
   },
   {
    "type": "gap",
    "q": "Our ___ is important.",
    "answer": "environment"
   },
   {
    "type": "gap",
    "q": "People drop bottles and don't even pay ___.",
    "answer": "attention"
   },
   {
    "type": "gap",
    "q": "___ Sardor nor his friend Jasur wanted to pick up old food.",
    "answer": "neither"
   },
   {
    "type": "gap",
    "q": "Let's make this a ___.",
    "answer": "tradition"
   }
  ]
 },
 {
  "n": 36,
  "week": 12,
  "title": "The English Competition",
  "grammar": "Unit 20: both / neither / all / none (and a review of A1)",
  "text": [
   "It was the end of the school year, and there was an English competition at school. Every class had to choose a team of two students. Malika's class voted, and both Malika and her friend Laylo got the most votes.",
   "The competition had three sections: a quiz, a story and a speech. Neither Malika nor Laylo was nervous about the quiz. They knew all of the answers. The story section was harder. They had to listen to a story and tell it again in their own words.",
   "Then came the speech. Malika stood on the stage in front of a big audience. Her topic was \"My English Year\". She talked about the market, the zoo, the robot club and Kesha the parrot.",
   "\"A year ago, I barely knew any English,\" she said. \"Now I can share my memories with you in English. My knowledge is growing every day.\"",
   "The audience clapped loudly. None of the other teams had such a good speech, and Malika's team won first prize!",
   "Granny was in the audience, and she was crying with happiness. Tom ran to the stage.",
   "\"What's next?\" he asked.",
   "\"A2, of course!\" said Malika."
  ],
  "words": [
   {
    "en": "competition",
    "uz": "musobaqa, tanlov"
   },
   {
    "en": "vote",
    "uz": "ovoz bermoq"
   },
   {
    "en": "section",
    "uz": "bo'lim"
   },
   {
    "en": "stage",
    "uz": "sahna"
   },
   {
    "en": "audience",
    "uz": "tomoshabinlar"
   },
   {
    "en": "barely",
    "uz": "arang, zo'rg'a"
   },
   {
    "en": "share",
    "uz": "bo'lishmoq"
   },
   {
    "en": "memory",
    "uz": "xotira, esdalik"
   },
   {
    "en": "knowledge",
    "uz": "bilim"
   },
   {
    "en": "prize",
    "uz": "sovrin"
   }
  ],
  "questions": [
   {
    "type": "mc",
    "q": "What was at school at the end of the year?",
    "options": [
     "a concert",
     "an English competition",
     "a football match",
     "a clean-up day"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Who was in Malika's team?",
    "options": [
     "Tom",
     "Sardor",
     "Laylo",
     "Jasur"
    ],
    "answer": 2
   },
   {
    "type": "mc",
    "q": "How many sections did the competition have?",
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
    "q": "What was the topic of Malika's speech?",
    "options": [
     "My Family",
     "My English Year",
     "My City",
     "My Dream"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Which team won first prize?",
    "options": [
     "the team from class 7B",
     "Malika's team",
     "Tom's team",
     "nobody"
    ],
    "answer": 1
   },
   {
    "type": "mc",
    "q": "Who was crying with happiness?",
    "options": [
     "Mum",
     "Laylo",
     "Granny",
     "Mrs Saida"
    ],
    "answer": 2
   },
   {
    "type": "gap",
    "q": "Malika's class ___, and both Malika and her friend Laylo got the most votes.",
    "answer": "voted"
   },
   {
    "type": "gap",
    "q": "Malika stood on the ___ in front of a big audience.",
    "answer": "stage"
   },
   {
    "type": "gap",
    "q": "A year ago, I ___ knew any English.",
    "answer": "barely"
   },
   {
    "type": "gap",
    "q": "My ___ is growing every day.",
    "answer": "knowledge"
   }
  ]
 }
];

export default STORIES_A1;
