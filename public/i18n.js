/*
 * English and Russian for the student site (2026-12-18, the teacher's test
 * profile first). Each row is [Uzbek, English, Russian]. A "#" in the Uzbek
 * stands for any number; in the other two, "#" takes the numbers in order and
 * {1}, {2} … pick one by its place when the order changes. Apostrophes are
 * matched loosely (o‘ o' oʻ are the same). Text that is not here stays Uzbek.
 */
(function () {
  const ROWS = [
    // ---- menus and top bar
    ['Asosiy', 'Home', 'Главная'],
    ['Speaking', 'Speaking', 'Speaking'],
    ['Writing', 'Writing', 'Writing'],
    ['Reading', 'Reading', 'Reading'],
    ['Vocabulary', 'Vocabulary', 'Словарь'],
    ['Ko‘ngilochar', 'Fun', 'Досуг'],
    ['Profil', 'Profile', 'Профиль'],
    ['Testlar', 'Tests', 'Тесты'],
    ['Klub', 'Club', 'Клуб'],
    ['Reyting', 'Ranking', 'Рейтинг'],
    ['Asosiy menyu', 'Main menu', 'Главное меню'],
    ['Asosiy sahifa', 'Home page', 'Главная страница'],
    ['English Hub Family — Asosiy', 'English Hub Family — Home', 'English Hub Family — Главная'],
    ['Tungi rejimga o‘tish', 'Switch to night mode', 'Ночной режим'],
    ['Kunduzgi rejimga o‘tish', 'Switch to day mode', 'Дневной режим'],
    ['Kunduz / Kecha', 'Day / Night', 'День / Ночь'],
    ['Xabarlar', 'Messages', 'Сообщения'],
    ['Xabarlar — # ta yangi', 'Messages — # new', 'Сообщения — новых: #'],
    ['Orqaga', 'Back', 'Назад'],
    ['Til', 'Language', 'Язык'],
    ['Test darajasi', 'Test level', 'Тестовый уровень'],

    // ---- Asosiy
    ['Salom', 'Hello', 'Привет'],
    ['Bugun qaysi bo‘limni mashq qilamiz?', 'Which section shall we practise today?', 'Какой раздел потренируем сегодня?'],
    ['Mening rejam', 'My plan', 'Мой план'],
    ['Umumiy o‘zlashtirish', 'Overall progress', 'Общий прогресс'],
    ['Umumiy o‘zlashtirish: #%', 'Overall progress: #%', 'Общий прогресс: #%'],
    ['Bo‘limlar o‘rtachasi. Bugungacha bajarilishi kerak bo‘lgan, ammo qilinmagan vazifa 0% hisoblanadi.', 'The average of the sections. A task due by today that was not done counts as 0%.', 'Среднее по разделам. Задание, которое нужно было сделать к сегодняшнему дню, но не сделано, считается как 0%.'],
    ['Bugungi vazifalar', 'Today’s tasks', 'Задания на сегодня'],
    ['Bugungi vazifalar bajarildi — barakalla!', 'Today’s tasks are done. Well done!', 'Задания на сегодня выполнены. Молодец!'],
    ['Bo‘limlar', 'Sections', 'Разделы'],
    ['Eng yaxshi natijalar', 'Best results', 'Лучшие результаты'],
    ['Batafsil', 'Details', 'Подробнее'],
    ['# gacha # ball', '{2} points to {1}', 'До {1}: {2} баллов'],
    ['So‘nggi natijalar', 'Latest results', 'Последние результаты'],
    ['Hammasi', 'All', 'Все'],
    ['Speaking mock', 'Speaking mock', 'Speaking mock'],
    ['Writing mock', 'Writing mock', 'Writing mock'],
    ['# qism · # savol', '# parts · # questions', 'Частей: # · вопросов: #'],
    ['# qism · # daqiqa', '# parts · # minutes', 'Частей: # · # минут'],
    ['qism', 'part', 'часть'],
    ['Balans:', 'Balance:', 'Баланс:'],
    ['Balans', 'Balance', 'Баланс'],
    ['speaking #', 'speaking #', 'speaking #'],
    ['writing #', 'writing #', 'writing #'],
    ['Paket sotib olish', 'Buy a package', 'Купить пакет'],
    ['Speaking · Writing · Premium — Click orqali', 'Speaking · Writing · Premium — via Click', 'Speaking · Writing · Premium — через Click'],
    ['# so‘m dan', 'from # so‘m', 'от # сум'],
    ['# so‘m', '# so‘m', '# сум'],
    ['Premium', 'Premium', 'Premium'],
    ['Hali topshirilmagan', 'Not taken yet', 'Ещё не сдавали'],
    ['Eng yuqori daraja', 'Top level', 'Высший уровень'],
    ['ketma-ket faol', 'days in a row', 'дней подряд'],
    ['# kun', '# days', '# дн.'],
    ['Bildirishnomalar yoqildi ✓', 'Notifications are on ✓', 'Уведомления включены ✓'],
    ['Yangi xabarlarni o‘tkazib yubormang 🔔', 'Don’t miss new messages 🔔', 'Не пропускайте новые сообщения 🔔'],
    ['Do‘stlaringiz yozganda, Yordam markazi javob berganda yoki ustoz xabar yuborganda telefoningizga bildirishnoma keladi — ilova belgisida qizil raqam bilan.', 'When friends write, the Help centre answers or the teacher sends a message, your phone gets a notification, with a red number on the app icon.', 'Когда пишут друзья, отвечает центр помощи или учитель отправляет сообщение, на телефон приходит уведомление, а на значке приложения появляется красная цифра.'],
    ['Yoqish', 'Turn on', 'Включить'],
    ['Keyinroq', 'Later', 'Позже'],
    // ---- Profil → Bildirishnomalar and Ta'til vazifasi (2026-12-26)
    ['Bildirishnomalar', 'Notifications', 'Уведомления'],
    ['Uyga vazifa eslatmalari', 'Homework reminders', 'Напоминания о домашнем задании'],
    ['Bajarilmagan vazifalar haqida telefoningizga eslatma keladi', 'Your phone gets a reminder about unfinished homework', 'На телефон приходит напоминание о невыполненных заданиях'],
    ['O‘chirilgan — eslatma kelmaydi', 'Off — no reminders', 'Выключено — напоминаний не будет'],
    ['Eslatma kelishi uchun pastda telefon bildirishnomalarini ham yoqing', 'To get reminders, also turn on phone notifications below', 'Чтобы получать напоминания, включите ниже и уведомления на телефоне'],
    ['Eslatmalar yoqildi ✓', 'Reminders are on ✓', 'Напоминания включены ✓'],
    ['Eslatmalar o‘chirildi', 'Reminders are off', 'Напоминания выключены'],
    ['Saqlab bo‘lmadi, qayta urinib ko‘ring', 'Could not save, try again', 'Не удалось сохранить, попробуйте ещё раз'],
    ['Ta’til vazifasi', 'Holiday homework', 'Задание на каникулы'],
    ['Ta’til: oddiy uyga vazifa to‘xtatilgan. Hozir faqat ta’til vazifasini bajaring.', 'Holiday: regular homework is stopped. For now, do only the holiday homework.', 'Каникулы: обычное домашнее задание остановлено. Сейчас выполняйте только задание на каникулы.'],
    ['Saytdagi vazifalar', 'Tasks on the site', 'Задания на сайте'],
    ['Kitobdan', 'From the book', 'Из книги'],
    ['Daftaringizda bajaring — darsda ustoz tekshiradi', 'Do it in your notebook — the teacher checks it in class', 'Сделайте в тетради — учитель проверит на уроке'],
    ['# ta vazifa qoldi', '# tasks left', 'Осталось заданий: #'],
    ['# ta vazifa qoldi · # kun qoldi', '# tasks left · # days left', 'Осталось заданий: # · дней: #'],
    ['Hammasi bajarildi 🎉', 'All done 🎉', 'Всё выполнено 🎉'],
    ['# kun qoldi', '# days left', 'Осталось дней: #'],
    ['Bugun oxirgi kun!', 'Today is the last day!', 'Сегодня последний день!'],
    ['Muddat tugadi', 'The deadline has passed', 'Срок истёк'],
    ['Bajarish', 'Do it', 'Выполнить'],
    ['Qayta', 'Again', 'Ещё раз'],
    ['Hali bajarilmagan', 'Not done yet', 'Ещё не выполнено'],
    ['Bajarildi', 'Done', 'Выполнено'],
    ['Bajarildi · #%', 'Done · #%', 'Выполнено · #%'],
    ['Eng yaxshi natija #% — o‘tish uchun qayta urinib ko‘ring', 'Best result #% — try again to pass', 'Лучший результат #% — попробуйте ещё раз, чтобы сдать'],
    ['Barakalla! Hammasi bajarildi 🎉', 'Well done! Everything is done 🎉', 'Молодец! Всё выполнено 🎉'],
    ['Ta’til vazifasini to‘liq bajardingiz. Ustozingiz natijangizni ko‘radi.', 'You finished all the holiday homework. Your teacher sees your result.', 'Вы полностью выполнили задание на каникулы. Учитель увидит ваш результат.'],
    ['Hozircha ta’til vazifasi yo‘q.', 'No holiday homework for now.', 'Пока заданий на каникулы нет.'],
    ['CEFR sertifikatingiz sizni kutmoqda! 🎓', 'Your CEFR certificate is waiting for you! 🎓', 'Ваш сертификат CEFR ждёт вас! 🎓'],
    ['Har kuni ozgina — muddatgacha hammasi tayyor bo‘ladi 💪', 'A little every day — all done by the deadline 💪', 'Понемногу каждый день — и к сроку всё готово 💪'],
    ['Kichik qadamlar katta natija beradi 📈', 'Small steps bring big results 📈', 'Маленькие шаги дают большой результат 📈'],
    ['Siz buni uddalaysiz! ✨', 'You can do it! ✨', 'У вас всё получится! ✨'],
    ['Bajarilmagan vazifalar haqida telefoningizga eslatma keladi. O‘chirish: Profil → Bildirishnomalar.', 'Your phone gets reminders about unfinished tasks. To turn them off: Profile → Notifications.', 'На телефон приходят напоминания о невыполненных заданиях. Отключить: Профиль → Уведомления.'],
    ['Bildirishnomalarni yoqish', 'Turn on notifications', 'Включить уведомления'],
    ['Do‘stlar, Yordam markazi va ustoz xabarlari telefoningizga keladi', 'Messages from friends, the Help centre and the teacher come to your phone', 'Сообщения от друзей, центра помощи и учителя приходят на телефон'],
    ['Bildirishnomalar yoqilgan ✓', 'Notifications are on ✓', 'Уведомления включены ✓'],
    ['Yangi xabar kelganda telefoningizga bildirishnoma keladi', 'Your phone gets a notification when a new message arrives', 'Когда приходит новое сообщение, на телефон приходит уведомление'],
    ['Yoqilmoqda…', 'Turning on…', 'Включение…'],
    ['Bildirishnomalar telefon sozlamalarida o‘chirilgan. Sozlamalar → Ilovalar → English Hub → Bildirishnomalar orqali yoqing.', 'Notifications are off in the phone settings. Turn them on in Settings → Apps → English Hub → Notifications.', 'Уведомления выключены в настройках телефона. Включите их: Настройки → Приложения → English Hub → Уведомления.'],

    // ---- exam sections (Speaking, Writing, Reading, Vocabulary)
    ['# gacha # ball qoldi', '{2} points left to {1}', 'До {1} осталось {2} баллов'],
    ['Oxirgi natija: #', 'Last result: #', 'Последний результат: #'],
    ['# ta mock topshirilgan', 'Mocks taken: #', 'Сдано mock-экзаменов: #'],
    ['# ta writing topshirilgan', 'Writing mocks taken: #', 'Сдано writing: #'],
    ['To‘liq mock', 'Full mock', 'Полный mock'],
    ['Qism bo‘yicha mashq', 'Practise by part', 'Практика по частям'],
    ['Barcha mocklar', 'All mocks', 'Все mock-экзамены'],
    ['🎲 Tasodifiy speaking mock', '🎲 Random speaking mock', '🎲 Случайный speaking mock'],
    ['Tarix', 'History', 'История'],
    ['Hali natija yo‘q. Birinchi testdan keyin shu yerda chiqadi.', 'No results yet. They will show here after your first test.', 'Результатов пока нет. Они появятся здесь после первого теста.'],
    ['Speaking mockni boshlash', 'Start a speaking mock', 'Начать speaking mock'],
    ['Yangi mock topshirish', 'Take a new mock', 'Сдать новый mock'],
    ['Writing mockni boshlash', 'Start a writing mock', 'Начать writing mock'],
    ['Writing mockni davom ettirish', 'Continue the writing mock', 'Продолжить writing mock'],
    ['Tayyor ishni tekshirish', 'Check a finished text', 'Проверить готовую работу'],
    ['Barcha writing testlar', 'All writing tests', 'Все writing-тесты'],
    ['Qism yoki tekshiruv', 'A part or a check', 'Часть или проверка'],
    ['Writing mock # · # daqiqa', 'Writing mock # · # minutes', 'Writing mock # · # минут'],
    ['# daqiqa', '# minutes', '# минут'],
    ['o‘rtacha', 'average', 'в среднем'],
    ['# ta matn o‘qilgan', 'Texts read: #', 'Прочитано текстов: #'],
    ['Bu hafta: *', 'This week: *', 'На этой неделе: *'],
    ['Kitob: *', 'Book: *', 'Книга: *'],
    ['# savol', '# questions', 'Вопросов: #'],
    ['Reading mock tez kunda', 'Reading mock coming soon', 'Reading mock скоро'],
    ['# · # savol', '# · # questions', '# · вопросов: #'],
    ['Matnlar', 'Texts', 'Тексты'],
    ['#-hafta', 'Week #', 'Неделя #'],
    ['#-matnni o‘qish', 'Read text #', 'Читать текст #'],
    ['Barcha matnlar o‘tildi', 'All texts are done', 'Все тексты пройдены'],
    // Levelled reading (2026-12-19)
    ['Levelled reading', 'Levelled reading', 'Levelled reading'],
    ['Kursdagi barcha reading matnlari darajalar bo‘yicha. Istalgan matnni tanlab, 10 ta savolga javob bering.', 'All the course reading texts, by level. Pick any text and answer its # questions.', 'Все тексты для чтения из курса, по уровням. Выберите любой текст и ответьте на # вопросов.'],
    ['# ta matn', '# texts', 'Текстов: #'],
    ['# tasi o‘tildi', '# passed', 'Пройдено: #'],
    ['Bu darajada hali matn yo‘q.', 'No texts at this level yet.', 'На этом уровне пока нет текстов.'],
    ['Matnni o‘qing — notanish so‘zga bossangiz, tarjimasi chiqadi. Keyin 10 ta savolga javob bering. 80% (10 tadan 8 ta) bo‘lsa, matn o‘tildi. Bu mashq Kurs vazifasiga hisoblanmaydi.', 'Read the text. Tap any word you don’t know to see its meaning. Then answer the {1} questions. {2}% ({4} of {3}) passes the text. This practice does not count as course homework.', 'Прочитайте текст. Нажмите на незнакомое слово, чтобы увидеть перевод. Затем ответьте на {1} вопросов. {2}% ({4} из {3}) — текст пройден. Эта практика не засчитывается как домашнее задание курса.'],
    ['# ta savol', '# questions', 'Вопросов: #'],
    ['Barcha matnlar', 'All texts', 'Все тексты'],
    // CEFR books analysis (2026-12-19)
    ['CEFR books analysis', 'CEFR books analysis', 'CEFR books analysis'],
    ['Matnini ko‘rish', 'Show its text', 'Показать текст'],
    ['Javobni tanlang', 'Choose an answer', 'Выберите ответ'],
    ['Papkalar', 'Folders', 'Папки'],
    ['CEFR (Multilevel) kitoblaridagi reading matnlari. Har bir javob uchun uni topgan gapingizni belgilang — tekshirgach, to‘g‘ri joy va izoh ko‘rinadi.', 'Reading texts from CEFR (Multilevel) books. For each answer, mark the sentence where you found it. After checking, you see the right spot and an explanation.', 'Тексты для чтения из книг CEFR (Multilevel). Для каждого ответа отметьте предложение, где вы его нашли. После проверки видно правильное место и объяснение.'],
    ['# ta kitob', '# books', 'Книг: #'],
    ['# tasi ishlangan', '# done', 'Выполнено: #'],
    ['Namuna', 'Sample', 'Образец'],
    ['Sinov', 'Trial', 'Проба'],
    ['Namuna kitob', 'Sample book', 'Пробная книга'],
    ['Sinov uchun: Part 4 va Part 5', 'For trying out: Part 4 and Part 5', 'Для пробы: Part 4 и Part 5'],
    ['Hali kitob yo‘q.', 'No books yet.', 'Пока нет книг.'],
    ['Matnni o‘qing — notanish so‘zga bossangiz, o‘zbekcha ma’nosi chiqadi. Har bir savolga javob bering. Xohlasangiz, “Javob joyini belgilash” tugmasi bilan javobni qaysi gapdan topganingizni ham belgilang. Tekshirgandan keyin to‘g‘ri joy yashil rangda ko‘rinadi va har bir javobga izoh beriladi.', 'Read the text. Tap any word you don’t know to see its Uzbek meaning. Answer each question. If you like, use “Mark where you found it” to mark the sentence that gave you the answer. After checking, the right spot shows in green and every answer has an explanation.', 'Прочитайте текст. Нажмите на незнакомое слово, чтобы увидеть перевод на узбекский. Ответьте на каждый вопрос. По желанию отметьте кнопкой «Отметить, где нашли ответ» предложение с ответом. После проверки правильное место будет зелёным, а к каждому ответу есть объяснение.'],
    ['Istalgan so‘zga bosing — o‘zbekcha ma’nosi chiqadi. 🖍 Javob joyini belgilash: javobni topgan gapingizni belgilang.', 'Tap any word to see its Uzbek meaning. 🖍 Mark where you found it: mark the sentence that gave you the answer.', 'Нажмите на любое слово — появится перевод на узбекский. 🖍 Отметить, где нашли ответ: отметьте предложение с ответом.'],
    ['🖍 Javob joyini belgilash', '🖍 Mark where you found it', '🖍 Отметить, где нашли ответ'],
    ['🖍 Belgilangan gap', '🖍 Marked sentence', '🖍 Отмеченное предложение'],
    ['o‘zgartirish', 'change', 'изменить'],
    ['#-savol: javobni topgan gapingizga bosing', 'Question #: tap the sentence where you found the answer', 'Вопрос #: нажмите на предложение, где вы нашли ответ'],
    ['#-savol', 'Question #', 'Вопрос #'],
    ['Javoblarni tekshirish', 'Check answers', 'Проверить ответы'],
    ['Tekshirilmoqda…', 'Checking…', 'Проверяем…'],
    ['# ta savolga javob berilmagan.', '# questions are not answered.', 'Нет ответа на вопросов: #.'],
    ['Javob joyi belgilanmagan savollar: *. Har bir javob uchun uni topgan gapni belgilang (NOT GIVEN / NO INFORMATION javobidan tashqari).', 'Questions with no marked sentence: *. Mark the sentence where you found each answer (not needed for NOT GIVEN / NO INFORMATION).', 'Вопросы без отмеченного предложения: *. Отметьте предложение для каждого ответа (кроме NOT GIVEN / NO INFORMATION).'],
    ['Javoblar', 'Answers', 'Ответы'],
    ['🖍 To‘g‘ri joy', '🖍 Right spot', '🖍 Правильное место'],
    ['To‘g‘ri javob', 'Right answer', 'Правильный ответ'],
    ['✓ Joy to‘g‘ri topildi', '✓ You found the right spot', '✓ Место найдено верно'],
    ['✗ Joy boshqa — to‘g‘ri gap yashil rangda', '✗ Another spot. The right sentence is in green', '✗ Другое место. Правильное предложение выделено зелёным'],
    ['To‘g‘ri gap matnda yashil rangda', 'The right sentence is in green in the text', 'Правильное предложение выделено в тексте зелёным'],
    ['Matnda bu haqida ma’lumot yo‘q, shuning uchun joy yo‘q', 'The text gives no information on this, so there is no spot', 'В тексте об этом ничего нет, поэтому места нет'],
    ['Izoh', 'Explanation', 'Объяснение'],
    ['Matnda ko‘rsatish', 'Show in the text', 'Показать в тексте'],
    ['Hammasini ko‘rsatish', 'Show all', 'Показать все'],
    ['siz belgilagan gap', 'your sentence', 'ваше предложение'],
    ['to‘g‘ri joy', 'right spot', 'правильное место'],
    ['Qayta ishlash', 'Do it again', 'Пройти заново'],
    ['Keyingi matn', 'Next text', 'Следующий текст'],
    ['eng yaxshi natija #%', 'best result #%', 'лучший результат #%'],
    ['# ta savol (#–#)', '# questions ({2}–{3})', 'Вопросов: {1} ({2}–{3})'],
    ['Matn', 'Text', 'Текст'],
    ['Savollar (#)', 'Questions (#)', 'Вопросы (#)'],
    ['Savollarga o‘tish →', 'Go to the questions →', 'К вопросам →'],
    ['Test #', 'Test #', 'Тест #'],
    ['O‘rtacha natija: #%', 'Average result: #%', 'Средний результат: #%'],
    ['Lug‘at', 'Vocabulary', 'Словарь'],
    ['/ # unit', '/ # units', '/ # юнитов'],
    ['O‘tish uchun #%', '#% to pass', 'Для прохождения: #%'],
    ['Unit # testini boshlash', 'Start the Unit # test', 'Начать тест Unit #'],
    ['Unit # ni topshirish', 'Take Unit #', 'Сдать Unit #'],
    ['Boshqa mashqlar', 'Other practice', 'Другие упражнения'],
    ['Vocabulary test', 'Vocabulary test', 'Vocabulary test'],
    ['So‘z o‘yinlari', 'Word games', 'Игры со словами'],
    ['Xatolarim', 'My mistakes', 'Мои ошибки'],
    ['🔁 Xatolarim', '🔁 My mistakes', '🔁 Мои ошибки'],
    ['Kitoblarim', 'My books', 'Мои книги'],
    ['# ta so‘z · o‘tdi', '# words · passed', 'Слов: # · пройдено'],
    ['# ta so‘z', '# words', 'Слов: #'],
    ['Barcha unitlar', 'All units', 'Все юниты'],
    ['Barcha unitlar ochiq', 'All units are open', 'Все юниты открыты'],
    ['Bu kitob tugadi', 'This book is finished', 'Эта книга пройдена'],
    ['# ta so‘z takrorlashni kutmoqda', '# words are waiting for review', 'Слов ждут повторения: #'],
    ['Xatolarimni o‘rganish', 'Study my mistakes', 'Разобрать мои ошибки'],
    ['Materiallar', 'Materials', 'Материалы'],
    ['Ustozning PDF, audio va havolalari', 'The teacher’s PDFs, audio and links', 'PDF, аудио и ссылки учителя'],
    ['Tavsiya', 'Tip', 'Совет'],
    ['Boshlash', 'Start', 'Начать'],
    ['Mashqni boshlash', 'Start practice', 'Начать упражнение'],
    ['Tez kunda', 'Coming soon', 'Скоро'],
    ['Haftalik maqsad', 'Weekly goal', 'Цель на неделю'],
    ['Bugun uchun bitta aniq qadam', 'One clear step for today', 'Один понятный шаг на сегодня'],
    ['Qismlar bo‘yicha mashq', 'Practice by parts', 'Практика по частям'],
    ['Avval qismni, keyin mockni tanlang. Har bir qism — ¼ mock.', 'Pick a part, then a mock. Each part costs ¼ mock.', 'Сначала выберите часть, затем mock. Каждая часть — ¼ mock.'],
    ['Qaysi qism?', 'Which part?', 'Какая часть?'],
    ['Shaxsiy savollar', 'Personal questions', 'Личные вопросы'],
    ['Rasmlarni solishtirish', 'Comparing pictures', 'Сравнение картинок'],
    ['Bir mavzuda gapirish', 'Talking about one topic', 'Рассказ на одну тему'],
    ['Munozara: tarafdor va qarshi', 'Debate: for and against', 'Дебаты: за и против'],
    ['Qaysi mockdan?', 'From which mock?', 'Из какого mock?'],
    ['Sizda # speaking mock bor', 'You have # speaking mocks', 'У вас speaking mock: #'],
    ['¼ mock', '¼ mock', '¼ mock'],
    ['Hali bajarilmagan', 'Not done yet', 'Ещё не выполнено'],
    ['4 qism · 1.1, 1.2, 2, 3 · taxminan 15 daqiqa. Natija 75 ballik shkalada.', '4 parts · 1.1, 1.2, 2, 3 · about 15 minutes. The result is on a 75-point scale.', '4 части · 1.1, 1.2, 2, 3 · около 15 минут. Результат по 75-балльной шкале.'],
    ['Boshlash · # mock', 'Start · # mock', 'Начать · # mock'],
    ['# mock', '# mock', '# mock'],
    ['Bitta qismni tanlang va istalgan mockdan mashq qiling. Har bir qism — ¼ mock.', 'Pick one part and practise it from any mock. Each part costs ¼ mock.', 'Выберите одну часть и тренируйтесь на любом mock. Каждая часть — ¼ mock.'],
    ['Eng yaxshi: # ball', 'Best: # points', 'Лучший: # баллов'],
    ['Natija', 'Result', 'Результат'],
    ['Yozma imtihonga qaytish', 'Back to the writing exam', 'Вернуться к письменному экзамену'],
    ['Tayyor ishimni tekshirish', 'Check my finished text', 'Проверить мою работу'],
    ['Norasmiy xat (do‘stga)', 'Informal letter (to a friend)', 'Неофициальное письмо (другу)'],
    ['Rasmiy xat', 'Formal letter', 'Официальное письмо'],
    ['Blog / maqola', 'Blog / article', 'Блог / статья'],
    ['# so‘z', '# words', 'Слов: #'],
    ['Topshiriq matni (ixtiyoriy)', 'Task text (optional)', 'Текст задания (по желанию)'],
    ['Sizning matningiz', 'Your text', 'Ваш текст'],
    ['Kamida bitta qismni to‘ldiring', 'Fill in at least one part', 'Заполните хотя бы одну часть'],
    ['Tekshirishga yuborish', 'Send for checking', 'Отправить на проверку'],
    ['Nima qilmoqchisiz?', 'What would you like to do?', 'Что вы хотите сделать?'],
    ['Yakka mashq qilish', 'Practise alone', 'Тренироваться самостоятельно'],
    ['So‘zlarni o‘zingiz mashq qiling — hech kimni kutmaysiz', 'Practise the words on your own, with no waiting', 'Тренируйте слова сами, никого не ждёте'],
    ['O‘ynash', 'Play', 'Играть'],
    ['O‘qituvchingiz ochgan xonaga kod bilan qo‘shiling', 'Join your teacher’s room with a code', 'Войдите по коду в комнату учителя'],
    ['Testlarda xato qilgan so‘zlaringiz shu yerga yig‘iladi', 'Words you got wrong in tests are collected here', 'Слова, в которых вы ошиблись в тестах, собираются здесь'],

    ['Matn tanlash', 'Choose a text', 'Выбрать текст'],
    ['/ # matn', '/ # texts', '/ # текстов'],
    ['O‘z darajangizdagi matnni tanlang va 10 ta savolga javob bering.', 'Choose a text at your level and answer 10 questions.', 'Выберите текст своего уровня и ответьте на 10 вопросов.'],

    // ---- Ko'ngilochar
    ['Gaplashing, yozishing, o‘ynang va reytingda o‘rningizni ko‘ring.', 'Talk, chat, play and see your place in the ranking.', 'Общайтесь, переписывайтесь, играйте и смотрите своё место в рейтинге.'],
    ['AI Ustoz', 'AI Teacher', 'AI-учитель'],
    ['AI bilan ovozli suhbat, mock savollari va o‘zbekcha izoh.', 'Voice chat with AI, mock questions and explanations in Uzbek.', 'Голосовой разговор с AI, вопросы mock и объяснения на узбекском.'],
    ['Ovozli xonalar', 'Voice rooms', 'Голосовые комнаты'],
    ['Boshqa o‘quvchilar bilan jonli ingliz tilida gaplashing.', 'Speak English live with other students.', 'Говорите по-английски вживую с другими учениками.'],
    ['Do‘stlar', 'Friends', 'Друзья'],
    ['Suhbatlar, lenta va Klub chat xonalari bir joyda.', 'Chats, the feed and the Club chat rooms in one place.', 'Чаты, лента и чат-комнаты клуба в одном месте.'],
    ['Eshit va yoz', 'Listen and write', 'Слушай и пиши'],
    ['Gapni tinglang va so‘zma-so‘z yozing.', 'Listen to the sentence and write it word by word.', 'Прослушайте предложение и запишите его слово за словом.'],
    ['O‘yinlar', 'Games', 'Игры'],
    ['Error Hunter, Word Duel va boshqa o‘yinlar.', 'Error Hunter, Word Duel and other games.', 'Error Hunter, Word Duel и другие игры.'],
    ['Mock va o‘yinlardagi o‘rningiz.', 'Your place in mocks and games.', 'Ваше место в mock и играх.'],
    ['Klub chat xonalari', 'Club chat rooms', 'Чат-комнаты клуба'],
    ['Hamma uchun ochiq xonalarda ingliz tilida yozishing.', 'Write in English in rooms open to everyone.', 'Пишите по-английски в открытых комнатах.'],
    ['AI Ustoz bilan ovozli suhbat: mock savollari, kundalik suhbat va o‘zbekcha izoh.', 'Voice chat with the AI Teacher: mock questions, everyday talk and explanations in Uzbek.', 'Голосовой разговор с AI-учителем: вопросы mock, повседневные темы и объяснения на узбекском.'],
    ['AI Ustoz tez orada', 'AI Teacher is coming soon', 'AI-учитель скоро'],
    ['Bu bo‘lim hali ishga tushirilmagan. Ustozingiz sozlagandan keyin shu yerda ochiladi.', 'This section is not running yet. It opens here once your teacher sets it up.', 'Этот раздел ещё не запущен. Он откроется здесь, когда учитель его настроит.'],
    ['AI Ustoz bilan gaplashing', 'Talk with the AI Teacher', 'Поговорите с AI-учителем'],
    ['Boshqa o‘quvchilar bilan jonli ingliz tilida gaplashing. Mavzu kartasi imtihondagi haqiqiy savollardan.', 'Speak English live with other students. The topic cards come from real exam questions.', 'Говорите по-английски вживую с другими учениками. Карточки тем взяты из настоящих экзаменационных вопросов.'],
    ['Boshlashdan oldin', 'Before you start', 'Перед началом'],
    ['Xavfsizlik uchun barcha suhbatlar yozib olinadi. Yozuvlarni faqat ustoz eshitishi mumkin va ular # kundan keyin avtomatik o‘chiriladi.', 'For safety, all calls are recorded. Only the teacher can listen to them, and they are deleted automatically after # days.', 'В целях безопасности все разговоры записываются. Слушать записи может только учитель, через # дней они удаляются автоматически.'],
    ['Faqat ingliz tilida gaplashing.', 'Speak only English.', 'Говорите только по-английски.'],
    ['Hurmat bilan gaplashing — haqorat qilgan o‘quvchi bloklanadi.', 'Be respectful. A student who insults others is blocked.', 'Общайтесь уважительно: за оскорбления ученика блокируют.'],
    ['Shaxsiy ma’lumot (telefon, manzil) aytmang.', 'Don’t share personal details (phone, address).', 'Не сообщайте личные данные (телефон, адрес).'],
    ['Shaxsiy ma‘lumot (telefon, manzil) aytmang.', 'Don’t share personal details (phone, address).', 'Не сообщайте личные данные (телефон, адрес).'],
    ['Yomon xulq bo‘lsa, «Shikoyat» tugmasini bosing.', 'If someone behaves badly, press «Report».', 'Если кто-то ведёт себя плохо, нажмите «Пожаловаться».'],
    ['Roziman, davom etish', 'I agree, continue', 'Согласен, продолжить'],
    ['Ingliz tilini o‘yin orqali mashq qiling — har bir o‘yin reytingga ball beradi.', 'Practise English through games. Every game gives ranking points.', 'Тренируйте английский в играх: каждая игра даёт баллы в рейтинг.'],
    ['Kitoblardagi so‘zlar bo‘yicha test: o‘zingiz mashq qiling, o‘qituvchi ochgan xonada poygaga qo‘shiling yoki uyga vazifani topshiring.', 'A test on the words from the books: practise alone, join a race in your teacher’s room or hand in homework.', 'Тест по словам из книг: тренируйтесь сами, участвуйте в гонке в комнате учителя или сдайте домашнее задание.'],
    ['Lug‘at kitoblaridagi so‘zlarni 12 xil o‘yinda yodlang: 60 soniya, So‘z yomg‘iri, Krossvord, Boss jangi va boshqalar. Har bir so‘z amerikacha talaffuzda, unutayotgan so‘zlaringiz o‘z vaqtida qaytadi.', 'Learn the words from the vocabulary books in 12 games: 60 seconds, Word rain, Crossword, Boss battle and more. Every word has American pronunciation, and words you are forgetting come back at the right time.', 'Учите слова из книг в 12 играх: 60 секунд, Дождь слов, Кроссворд, Битва с боссом и другие. У каждого слова американское произношение, а забываемые слова возвращаются вовремя.'],
    ['Bugun: # / # ball', 'Today: # / # points', 'Сегодня: # / # баллов'],
    ['10 ta gap, har birida bitta xato. Xato so‘zni bosing, keyin to‘g‘risini tanlang. Har gapga 20 soniya.', '10 sentences, each with one mistake. Tap the wrong word, then pick the right one. 20 seconds per sentence.', '10 предложений, в каждом одна ошибка. Нажмите неверное слово и выберите правильное. 20 секунд на предложение.'],
    ['Boshqa o‘quvchi bilan bir xil 10 ta savol: tezroq va to‘g‘ri javob bergan yutadi. Raqib 15 soniyada topilmasa — mashq boti.', 'The same 10 questions as another student: the faster correct answers win. If no opponent is found in 15 seconds, you play a practice bot.', 'Те же 10 вопросов, что и у другого ученика: побеждает тот, кто быстрее и правильнее. Если соперник не найден за 15 секунд, играете с ботом.'],
    ['Raqib topish', 'Find an opponent', 'Найти соперника'],
    ['Guruh ovozli xonasida o‘ynaladi: so‘zni taqiqlangan so‘zlarsiz tushuntiring, qolganlar chatda topadi.', 'Played in a group voice room: explain the word without the banned words, and the others guess in the chat.', 'Играют в групповой голосовой комнате: объясните слово без запрещённых слов, остальные угадывают в чате.'],
    ['Ovozli xonalarga o‘tish', 'Go to the voice rooms', 'Перейти в голосовые комнаты'],
    ['Bu haftaning yetakchilari', 'This week’s leaders', 'Лидеры недели'],
    ['Siz hali reytingda yo‘qsiz', 'You’re not in the ranking yet', 'Вас пока нет в рейтинге'],
    ['To‘liq reyting', 'Full ranking', 'Весь рейтинг'],

    // ---- Reyting
    ['Eng yuqori o‘rtacha speaking bali — faqat to‘liq mocklar hisoblanadi', 'Highest average speaking score. Only full mocks count.', 'Самый высокий средний балл speaking. Учитываются только полные mock.'],
    ['Mock', 'Mock', 'Mock'],
    ['Reytingdagi ismingiz:', 'Your name in the ranking:', 'Ваше имя в рейтинге:'],
    ['taxallus tanlanmagan', 'no nickname chosen', 'псевдоним не выбран'],
    ['Taxallus tanlash', 'Choose a nickname', 'Выбрать псевдоним'],
    ['Reyting turi', 'Ranking type', 'Тип рейтинга'],
    ['O‘yinlardagi ballar: Error Hunter, Word Duel va Taboo', 'Game points: Error Hunter, Word Duel and Taboo', 'Баллы в играх: Error Hunter, Word Duel и Taboo'],
    ['Bu hafta', 'This week', 'Эта неделя'],
    ['Umumiy', 'Overall', 'Общий'],
    ['Bu haftaning eng ko‘p ball to‘plaganlari', 'Most points this week', 'Больше всего баллов за неделю'],
    ['Hali hech kim ball to‘plamagan — birinchi bo‘ling!', 'Nobody has points yet. Be the first!', 'Пока никто не набрал баллов. Будьте первым!'],
    ['O‘ynang va reytingga chiqing — Error Hunter, Word Duel va Taboo ball beradi.', 'Play and get into the ranking. Error Hunter, Word Duel and Taboo give points.', 'Играйте и попадайте в рейтинг: баллы дают Error Hunter, Word Duel и Taboo.'],

    // ---- Do'stlar
    ['Faqat do‘stlaringiz ko‘radi', 'Only your friends can see', 'Видят только ваши друзья'],
    ['Suhbatlar', 'Chats', 'Чаты'],
    ['Lenta', 'Feed', 'Лента'],
    ['Odamlar', 'People', 'Люди'],
    ['Hamma o‘quvchilar', 'All students', 'Все ученики'],
    ['Ism bo‘yicha qidirish…', 'Search by name…', 'Поиск по имени…'],
    ['Boshqa o‘quvchilar bilan ingliz tilida yozishing va ovozli xabar yuboring. Xabarlarni ustoz ham ko‘radi.', 'Write in English with other students and send voice messages. The teacher sees the messages too.', 'Переписывайтесь по-английски с другими учениками и отправляйте голосовые сообщения. Учитель тоже видит сообщения.'],
    ['Aloqa uzildi — qayta ulanmoqda…', 'Connection lost, reconnecting…', 'Связь прервалась, переподключение…'],
    ['Suhbat xonalari', 'Chat rooms', 'Чат-комнаты'],
    ['Mavzu tanlang, 10 kishigacha yozishing va ovozli xabar yuboring.', 'Pick a topic, chat with up to 10 people and send voice messages.', 'Выберите тему, переписывайтесь до 10 человек и отправляйте голосовые.'],
    ['Xona ochish faqat Premium o‘quvchilar uchun. Premium — 15 000 so‘m, 30 kun.', 'Only Premium students can open a room. Premium is 15,000 so‘m for 30 days.', 'Открывать комнаты могут только ученики Premium. Premium — 15 000 сум на 30 дней.'],
    ['Xona ochish · Premium', 'Open a room · Premium', 'Открыть комнату · Premium'],
    ['O‘quvchilar xonalari', 'Students’ rooms', 'Комнаты учеников'],
    ['Hozircha ochiq xona yo‘q. Premium o‘quvchilar o‘z xonasini ochishi mumkin.', 'No open rooms yet. Premium students can open their own room.', 'Открытых комнат пока нет. Ученики Premium могут открыть свою комнату.'],
    ['Umumiy xonalar', 'Shared rooms', 'Общие комнаты'],

    // ---- Profil
    ['Ro‘yxatdan o‘tgan email', 'Registered email', 'Email регистрации'],
    ['Nusxa olish', 'Copy', 'Копировать'],
    ['Premium bo‘ling 👑', 'Go Premium 👑', 'Станьте Premium 👑'],
    ['Premium — # so‘m, # kun:', 'Premium — # so‘m, # days:', 'Premium — # сум, # дней:'],
    ['Ismingiz yonida toj belgisi va oltin ism', 'A crown and a gold name beside your name', 'Корона и золотое имя'],
    ['O‘z rasmingiz avatar sifatida', 'Your own photo as your avatar', 'Своё фото на аватаре'],
    ['Rasm qo‘yish', 'Put up a photo', 'Поставить фото'],
    ['Rasmni o‘zgartirish', 'Change photo', 'Сменить фото'],
    ['JPG, PNG yoki WEBP · 2 MB gacha. GIF qo‘yib bo‘lmaydi. Hurmatli rasm tanlang — ustoz noo‘rin rasmni o‘chiradi.', 'JPG, PNG or WEBP · up to 2 MB. GIFs are not allowed. Choose a respectful photo: the teacher removes unsuitable ones.', 'JPG, PNG или WEBP · до 2 МБ. GIF нельзя. Выберите приличное фото: учитель удаляет неподходящие.'],
    ['GIF qo‘yib bo‘lmaydi. Oddiy rasm yuklang: JPG, PNG yoki WEBP.', 'GIFs are not allowed. Upload a still photo: JPG, PNG or WEBP.', 'GIF нельзя. Загрузите обычное фото: JPG, PNG или WEBP.'],
    ['Harakatlanuvchi rasm qo‘yib bo‘lmaydi. Oddiy rasm yuklang: JPG, PNG yoki WEBP.', 'Moving pictures are not allowed. Upload a still photo: JPG, PNG or WEBP.', 'Движущиеся картинки нельзя. Загрузите обычное фото: JPG, PNG или WEBP.'],
    ['Faqat JPG, PNG yoki WEBP rasm yuklang.', 'Upload a JPG, PNG or WEBP photo only.', 'Загружайте только фото JPG, PNG или WEBP.'],
    ['GIF rasmlar endi ko‘rsatilmaydi. Oddiy rasm qo‘ying: JPG, PNG yoki WEBP.', 'GIF pictures are no longer shown. Put up a still photo: JPG, PNG or WEBP.', 'GIF больше не показываются. Поставьте обычное фото: JPG, PNG или WEBP.'],
    ['Reklamasiz sayt', 'No ads on the site', 'Сайт без рекламы'],
    ['AI Ustoz bilan kuniga 15 ta suhbat (bepul: 5 ta)', '15 AI Teacher chats a day (free: 5)', '15 разговоров с AI-учителем в день (бесплатно: 5)'],
    ['Do‘stlar: cheksiz post va hikoya, 3 daqiqalik ovozli xabar', 'Friends: unlimited posts and stories, 3-minute voice messages', 'Друзья: безлимитные посты и истории, голосовые до 3 минут'],
    ['Speaking xonalarida qo‘shimcha joy va birinchi bo‘lib sherik topish', 'An extra seat in speaking rooms and first pick of partners', 'Дополнительное место в speaking-комнатах и первым находите партнёра'],
    ['Premium olish', 'Get Premium', 'Получить Premium'],
    ['Imtihondan yaxshi natija oldingizmi? 🏆', 'Did you do well in your exam? 🏆', 'Хорошо сдали экзамен? 🏆'],
    ['Sertifikatingizni yuklang — hamma ko‘rsin va ilhomlansin!', 'Upload your certificate so everyone can see it and be inspired!', 'Загрузите сертификат, чтобы все увидели и вдохновились!'],
    ['Karta orqali to‘lash', 'Pay by card', 'Оплата картой'],
    ['Click ishlamasa: kartaga o‘tkazing va chekni yuboring', 'If Click doesn’t work: transfer to the card and send the receipt', 'Если Click не работает: переведите на карту и отправьте чек'],
    ['Natijalarim', 'My results', 'Мои результаты'],
    ['# ta urinish', '# attempts', 'Попыток: #'],
    ['Writing natijalari', 'Writing results', 'Результаты writing'],
    ['Writing mock va tekshiruvlar', 'Writing mocks and checks', 'Writing mock и проверки'],
    ['Natijamni yuklash', 'Upload my result', 'Загрузить мой результат'],
    ['Natijalar va fikrlar', 'Results and reviews', 'Результаты и отзывы'],
    ['O‘quvchilar fikrlari', 'Students’ reviews', 'Отзывы учеников'],
    ['Ilovani o‘rnatish', 'Install the app', 'Установить приложение'],
    ['Telefon ekraniga ilova kabi qo‘shing', 'Add it to your phone screen like an app', 'Добавьте на экран телефона как приложение'],
    ['Chiqish', 'Sign out', 'Выйти'],
    ['Hisobni o‘chirish', 'Delete account', 'Удалить аккаунт'],
    ['Hisobingizda:', 'On your account:', 'На вашем счёте:'],

    // ---- Xabarlar
    ['English Hub Support', 'English Hub Support', 'Поддержка English Hub'],
    ['Savol, muammo yoki fikringiz bo‘lsa — bizga yozing', 'Questions, problems or ideas? Write to us', 'Есть вопрос, проблема или идея? Напишите нам'],
    ['📰 Sayt yangiliklari', '📰 Site news', '📰 Новости сайта'],
    ['✨ Yangilanish', '✨ Update', '✨ Обновление'],
    ['📢 Yangilik', '📢 News', '📢 Новость'],
    ['🎉 Tadbir', '🎉 Event', '🎉 Событие'],
    ['Avvalgi yangiliklar', 'Earlier news', 'Предыдущие новости'],
    ['Hozircha xabar yo‘q. English Hub Family jamoasidan yangi xabarlar shu yerda paydo bo‘ladi.', 'No messages yet. New messages from the English Hub Family team will appear here.', 'Сообщений пока нет. Новые сообщения от команды English Hub Family появятся здесь.'],
    ['O‘chirish', 'Delete', 'Удалить'],
    ['Sizga sovg‘a! 🎁', 'A gift for you! 🎁', 'Вам подарок! 🎁'],
    ['Sovg‘ani ochish', 'Open the gift', 'Открыть подарок'],
    ['Faollashtirish', 'Activate', 'Активировать'],
    ['Mock topshirish', 'Take a mock', 'Сдать mock'],
    ['yangi', 'new', 'новое'],

    // ---- Paket sotib olish
    ['Bo‘limni tanlang. To‘lov Click orqali — mock yoki Premium darhol hisobingizga qo‘shiladi.', 'Pick a section. Payment is via Click, and the mocks or Premium are added to your account at once.', 'Выберите раздел. Оплата через Click: mock или Premium сразу добавляются на ваш счёт.'],
    ['Ovozli mock imtihon', 'Spoken mock exam', 'Устный mock-экзамен'],
    ['Yozma mock imtihon', 'Written mock exam', 'Письменный mock-экзамен'],
    ['30 kunlik imkoniyatlar', '30 days of extras', 'Возможности на 30 дней'],
    ['Onlayn to‘lov hozircha ishlamayapti. Karta orqali to‘lash mumkin:', 'Online payment isn’t working right now. You can pay by card:', 'Онлайн-оплата пока не работает. Можно оплатить картой:'],
    ['Karta orqali to‘lash (Profil)', 'Pay by card (Profile)', 'Оплата картой (Профиль)'],

    // ---- small words that show up everywhere
    ['Ko‘rish', 'View', 'Смотреть'],
    ['Yopish', 'Close', 'Закрыть'],
    ['Saqlash', 'Save', 'Сохранить'],
    ['Bekor qilish', 'Cancel', 'Отмена'],
    ['Yuborish', 'Send', 'Отправить'],
    ['Davom etish', 'Continue', 'Продолжить'],
    ['Qayta urinish', 'Try again', 'Попробовать снова'],
    ['Yuklanmoqda…', 'Loading…', 'Загрузка…'],
    ['Natija', 'Result', 'Результат'],
    ['ball', 'points', 'баллов'],
    ['Hali yo‘q', 'Not yet', 'Пока нет']
  ];

  const MONTHS = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];
  const MONTH = {
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ru: ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря']
  };
  const DAYS = ['yakshanba', 'dushanba', 'seshanba', 'chorshanba', 'payshanba', 'juma', 'shanba'];
  const DAY = {
    en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    ru: ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота']
  };

  // A number, or a CEFR level (A1 … C2), which the sentences treat the same way.
  const NUM = () => /\b[ABC][12]\b|\d+(?:[.,\s]\d{3})*(?:[.,]\d+)?/g;
  const norm = t => t.replace(/[‘’ʻʼ`´]/g, "'").replace(NUM(), '#').replace(/\s+/g, ' ');
  const nums = t => t.replace(/[‘’ʻʼ`´]/g, "'").match(NUM()) || [];

  const dict = { en: new Map(), ru: new Map() };
  // A "*" stands for any words (a book or text title); those rows are matched as patterns.
  const wild = [];
  const esc = t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  for (const [uz, en, ru] of ROWS) {
    if (uz.includes('*')) wild.push({ re: new RegExp(`^${esc(norm(uz)).replace('\\*', '(.+)')}$`), en, ru });
    else { dict.en.set(norm(uz), en); dict.ru.set(norm(uz), ru); }
  }

  function fill(out, n) {
    let i = 0;
    return out.replace(/\{(\d)\}|#/g, (m, k) => (k ? n[Number(k) - 1] ?? '' : n[i++] ?? ''));
  }

  function date(t, lang) {
    const m = t.match(/^(?:([A-Za-z]+), )?(\d{1,2})-([a-z]+)$/i);
    if (!m) return null;
    const mi = MONTHS.indexOf(m[3].toLowerCase());
    if (mi < 0) return null;
    const di = m[1] ? DAYS.indexOf(m[1].toLowerCase()) : -1;
    if (m[1] && di < 0) return null;
    const d = lang === 'en' ? `${m[2]} ${MONTH.en[mi]}` : `${m[2]} ${MONTH.ru[mi]}`;
    return di >= 0 ? `${DAY[lang][di]}, ${d}` : d;
  }

  /** The translation of one piece of text, or null if there is none. */
  function one(t, lang) {
    const d = dict[lang];
    const hit = d.get(norm(t));
    if (hit !== undefined) return fill(hit, nums(t));
    for (const w of wild) {
      const m = t.replace(/[‘’ʻʼ`´]/g, "'").match(w.re);
      if (m) return w[lang].replace('*', m[1]);
    }
    const dt = date(t, lang);
    if (dt) return dt;
    const hello = t.match(/^Salom, (.+)$/);
    if (hello) return `${d.get('Salom')}, ${hello[1]}`;
    if (t.startsWith('· ')) { const r = one(t.slice(2), lang); return r === null ? null : `· ${r}`; }
    if (t.endsWith(':')) { const r = one(t.slice(0, -1), lang); return r === null ? null : `${r}:`; }
    return null;
  }

  function translate(text, lang) {
    if (!dict[lang]) return text;
    const lead = text.match(/^\s*/)[0];
    const tail = text.match(/\s*$/)[0];
    const t = text.trim();
    if (!t || !/[A-Za-z]/.test(t)) return text;
    let r = one(t, lang);
    if (r === null && t.includes(' · ')) {
      const parts = t.split(' · ').map(p => one(p, lang) ?? p);
      r = parts.join(' · ');
    }
    return r === null || r === t ? text : lead + r + tail;
  }

  window.EH_I18N = { translate, langs: ['uz', 'en', 'ru'] };
})();
