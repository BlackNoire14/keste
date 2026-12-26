/*
 * Strings for learning aids, gamification, cheat sheet, profile and certificate.
 * Merged into Keste.STRINGS.
 */
(function () {
  'use strict';
  const K = window.Keste;

  const EXTRA = {
    en: {
      'nav.cheatsheet': 'Cheat sheet',
      'nav.profile': 'My progress',

      'home.title': 'Learn SQL step by step — with pictures, practice and instant feedback.',
      'home.lead': '{lessons} short lessons for complete beginners. Every topic is explained in plain words, shown as a picture and practised on a real database right in the browser. Earn XP, unlock achievements and get a certificate.',
      'home.try': 'Try it now: edit the query and press Run',
      'home.how': 'How learning works',
      'home.step1.t': 'Understand',
      'home.step1.d': 'An everyday analogy, a short explanation and an animated picture of what the query does.',
      'home.step2.t': 'Practise',
      'home.step2.d': 'Write the query yourself. It runs on a real SQLite database inside the page.',
      'home.step3.t': 'Check',
      'home.step3.d': 'The platform compares your result with the answer and explains what exactly is wrong.',
      'home.step4.t': 'Level up',
      'home.step4.d': 'Collect XP, unlock achievements and finish the course with a certificate.',
      'home.level': 'Your level',

      'learn.plain': 'In plain words',
      'learn.visual': 'How it works',
      'learn.replay': 'Play again',
      'learn.mistake': 'Common mistake',
      'learn.step.read': 'Theory',
      'learn.step.task': 'Your task',
      'learn.step.quiz': 'Check yourself',
      'learn.expected': 'Expected result: {cols} · {rows}',
      'learn.expectedState': 'After your query the table must look like this',
      'learn.showSample': 'Show a sample',
      'learn.hideSample': 'Hide the sample',
      'learn.data': 'Look at the data:',
      'learn.help': 'How does it work?',
      'learn.bonus': 'Solve it without the hint or solution to get +10 XP bonus.',
      'learn.quizRight': 'Correct!',
      'learn.quizWrong': 'Not quite.',
      'learn.result': 'result',

      'tour.title': 'How to take a lesson',
      'tour.s1': '<b>Read</b> the theory on the left: plain-words explanation, a picture and examples. Examples have a <b>Run</b> button — try them.',
      'tour.s2': '<b>Write</b> your query in the editor on the right.',
      'tour.s3': '<b>Run</b> shows the result without grading — experiment as much as you like.',
      'tour.s4': '<b>Check</b> compares your answer with the correct one. A correct answer earns XP.',
      'tour.ok': 'Got it, let’s start',

      'xp.gain': '+{n} XP',
      'xp.lesson': 'Task solved',
      'xp.clean': 'no hints bonus',
      'xp.quiz': 'Quiz answer',
      'level.label': 'Level {n}',
      'level.next': '{n} XP to the next level',
      'level.max': 'Maximum level reached',
      'level.0': 'Beginner',
      'level.1': 'Trainee',
      'level.2': 'Analyst',
      'level.3': 'Engineer',
      'level.4': 'SQL Master',
      'ach.unlocked': 'Achievement unlocked',

      'profile.title': 'My progress',
      'profile.lead': 'Your level, achievements and certificate. Everything is stored in this browser.',
      'profile.lessons': 'lessons solved',
      'profile.clean': 'without hints',
      'profile.quiz': 'quiz answers',
      'profile.runs': 'queries run',
      'profile.achievements': 'Achievements',
      'profile.certificate': 'Certificate',
      'profile.locked': 'Complete all {total} lessons to unlock the certificate. Lessons left: {left}.',
      'profile.name': 'Your full name',
      'profile.namePh': 'e.g. Aigerim Nurlanova',
      'profile.print': 'Print or save as PDF',

      'cert.title': 'Certificate',
      'cert.of': 'of completion',
      'cert.text': 'confirms the successful completion of the interactive course “SQL from scratch” on the Keste platform: {lessons} lessons, {modules} modules, {xp} XP.',
      'cert.level': 'Level achieved',
      'cert.date': 'Date',
      'cert.noName': 'Your name',

      'cheat.title': 'SQL cheat sheet',
      'cheat.lead': 'Everything from the course on one page. Click any example to open it in the playground.',
      'cheat.order': 'Order of a query',
      'cheat.write': 'How you write it',
      'cheat.exec': 'How the database runs it',
      'cheat.orderNote': 'This is why an alias from SELECT cannot be used in WHERE: WHERE runs earlier.',
      'cheat.lesson': 'lesson',
      'cheat.open': 'Open'
    },

    kk: {
      'nav.cheatsheet': 'Анықтамалық',
      'nav.profile': 'Үлгерімім',

      'home.title': 'SQL-ді қадам бойынша үйреніңіз — суреттер, тәжірибе және лезде тексеру арқылы.',
      'home.lead': 'Мүлдем жаңадан бастағандарға арналған {lessons} қысқа сабақ. Әр тақырып қарапайым тілмен түсіндіріліп, суретпен көрсетіледі және браузердегі нағыз дерекқорда пысықталады. XP жинаңыз, жетістіктер ашыңыз және сертификат алыңыз.',
      'home.try': 'Қазір байқап көріңіз: сұранысты өзгертіп, «Іске қосу» батырмасын басыңыз',
      'home.how': 'Оқу қалай өтеді',
      'home.step1.t': 'Түсініңіз',
      'home.step1.d': 'Күнделікті өмірден мысал, қысқа түсіндірме және сұраныстың не істейтінін көрсететін анимациялық сурет.',
      'home.step2.t': 'Жаттығыңыз',
      'home.step2.d': 'Сұранысты өзіңіз жазыңыз. Ол беттің ішіндегі нағыз SQLite дерекқорында орындалады.',
      'home.step3.t': 'Тексеріңіз',
      'home.step3.d': 'Платформа нәтижеңізді жауаппен салыстырып, нақты не дұрыс емес екенін түсіндіреді.',
      'home.step4.t': 'Деңгейіңізді көтеріңіз',
      'home.step4.d': 'XP жинап, жетістіктер ашыңыз және курсты сертификатпен аяқтаңыз.',
      'home.level': 'Сіздің деңгейіңіз',

      'learn.plain': 'Қарапайым тілмен',
      'learn.visual': 'Бұл қалай жұмыс істейді',
      'learn.replay': 'Қайта көрсету',
      'learn.mistake': 'Жиі кездесетін қате',
      'learn.step.read': 'Теория',
      'learn.step.task': 'Сіздің тапсырмаңыз',
      'learn.step.quiz': 'Өзіңізді тексеріңіз',
      'learn.expected': 'Күтілетін нәтиже: {cols} · {rows}',
      'learn.expectedState': 'Сұранысыңыздан кейін кесте осындай болуы керек',
      'learn.showSample': 'Үлгіні көрсету',
      'learn.hideSample': 'Үлгіні жасыру',
      'learn.data': 'Деректерді қарау:',
      'learn.help': 'Бұл қалай жұмыс істейді?',
      'learn.bonus': 'Кеңес пен шешімсіз орындасаңыз, +10 XP бонус аласыз.',
      'learn.quizRight': 'Дұрыс!',
      'learn.quizWrong': 'Дәл емес.',
      'learn.result': 'нәтиже',

      'tour.title': 'Сабақты қалай өту керек',
      'tour.s1': 'Сол жақтағы теорияны <b>оқыңыз</b>: қарапайым түсіндірме, сурет және мысалдар. Мысалдарда <b>Іске қосу</b> батырмасы бар — байқап көріңіз.',
      'tour.s2': 'Оң жақтағы редакторға сұранысыңызды <b>жазыңыз</b>.',
      'tour.s3': '<b>Іске қосу</b> нәтижені бағаламай көрсетеді — қалағаныңызша тәжірибе жасаңыз.',
      'tour.s4': '<b>Тексеру</b> жауабыңызды дұрыс жауаппен салыстырады. Дұрыс жауап XP әкеледі.',
      'tour.ok': 'Түсінікті, бастайық',

      'xp.gain': '+{n} XP',
      'xp.lesson': 'Тапсырма орындалды',
      'xp.clean': 'кеңессіз бонус',
      'xp.quiz': 'Тест жауабы',
      'level.label': '{n}-деңгей',
      'level.next': 'Келесі деңгейге дейін {n} XP',
      'level.max': 'Ең жоғары деңгейге жеттіңіз',
      'level.0': 'Бастаушы',
      'level.1': 'Тағылымдамашы',
      'level.2': 'Талдаушы',
      'level.3': 'Инженер',
      'level.4': 'SQL шебері',
      'ach.unlocked': 'Жаңа жетістік',

      'profile.title': 'Үлгерімім',
      'profile.lead': 'Деңгейіңіз, жетістіктеріңіз және сертификатыңыз. Барлығы осы браузерде сақталады.',
      'profile.lessons': 'сабақ орындалды',
      'profile.clean': 'кеңессіз',
      'profile.quiz': 'тест жауабы',
      'profile.runs': 'сұраныс орындалды',
      'profile.achievements': 'Жетістіктер',
      'profile.certificate': 'Сертификат',
      'profile.locked': 'Сертификатты ашу үшін барлық {total} сабақты орындаңыз. Қалған сабақтар: {left}.',
      'profile.name': 'Аты-жөніңіз',
      'profile.namePh': 'мысалы, Айгерім Нұрланова',
      'profile.print': 'Басып шығару немесе PDF ретінде сақтау',

      'cert.title': 'Сертификат',
      'cert.of': 'курсты аяқтағаны туралы',
      'cert.text': 'Keste платформасындағы «SQL нөлден» интерактивті курсын сәтті аяқтағанын растайды: {lessons} сабақ, {modules} модуль, {xp} XP.',
      'cert.level': 'Жеткен деңгейі',
      'cert.date': 'Күні',
      'cert.noName': 'Сіздің атыңыз',

      'cheat.title': 'SQL анықтамалығы',
      'cheat.lead': 'Курстағының бәрі бір бетте. Мысалды тәжірибе алаңында ашу үшін оны басыңыз.',
      'cheat.order': 'Сұраныстың реті',
      'cheat.write': 'Қалай жазамыз',
      'cheat.exec': 'Дерекқор қалай орындайды',
      'cheat.orderNote': 'Сондықтан SELECT ішіндегі бүркеншік атты WHERE ішінде қолдануға болмайды: WHERE ертерек орындалады.',
      'cheat.lesson': 'сабақ',
      'cheat.open': 'Ашу'
    },

    ru: {
      'nav.cheatsheet': 'Шпаргалка',
      'nav.profile': 'Мой прогресс',

      'home.title': 'Изучайте SQL шаг за шагом — с картинками, практикой и мгновенной проверкой.',
      'home.lead': '{lessons} коротких уроков для тех, кто начинает с нуля. Каждая тема объясняется простыми словами, показывается на картинке и закрепляется на настоящей базе данных прямо в браузере. Получайте XP, открывайте достижения и заработайте сертификат.',
      'home.try': 'Попробуйте прямо сейчас: измените запрос и нажмите «Выполнить»',
      'home.how': 'Как проходит обучение',
      'home.step1.t': 'Понять',
      'home.step1.d': 'Пример из жизни, короткое объяснение и анимированная схема того, что делает запрос.',
      'home.step2.t': 'Попрактиковаться',
      'home.step2.d': 'Напишите запрос сами. Он выполняется на настоящей базе SQLite внутри страницы.',
      'home.step3.t': 'Проверить',
      'home.step3.d': 'Платформа сравнит ваш результат с ответом и объяснит, что именно не так.',
      'home.step4.t': 'Расти',
      'home.step4.d': 'Копите XP, открывайте достижения и завершите курс с сертификатом.',
      'home.level': 'Ваш уровень',

      'learn.plain': 'Простыми словами',
      'learn.visual': 'Как это работает',
      'learn.replay': 'Показать ещё раз',
      'learn.mistake': 'Частая ошибка',
      'learn.step.read': 'Теория',
      'learn.step.task': 'Ваше задание',
      'learn.step.quiz': 'Проверьте себя',
      'learn.expected': 'Ожидаемый результат: {cols} · {rows}',
      'learn.expectedState': 'После вашего запроса таблица должна выглядеть так',
      'learn.showSample': 'Показать образец',
      'learn.hideSample': 'Скрыть образец',
      'learn.data': 'Посмотреть данные:',
      'learn.help': 'Как проходить урок?',
      'learn.bonus': 'Решите без подсказки и решения — получите бонус +10 XP.',
      'learn.quizRight': 'Верно!',
      'learn.quizWrong': 'Не совсем.',
      'learn.result': 'результат',

      'tour.title': 'Как проходить урок',
      'tour.s1': '<b>Прочитайте</b> теорию слева: объяснение простыми словами, схему и примеры. У примеров есть кнопка <b>Выполнить</b> — попробуйте их.',
      'tour.s2': '<b>Напишите</b> свой запрос в редакторе справа.',
      'tour.s3': '<b>Выполнить</b> показывает результат без оценки — экспериментируйте сколько угодно.',
      'tour.s4': '<b>Проверить</b> сравнивает ваш ответ с правильным. За верный ответ начисляется XP.',
      'tour.ok': 'Понятно, начинаем',

      'xp.gain': '+{n} XP',
      'xp.lesson': 'Задание решено',
      'xp.clean': 'бонус без подсказок',
      'xp.quiz': 'Ответ на тест',
      'level.label': 'Уровень {n}',
      'level.next': 'До следующего уровня {n} XP',
      'level.max': 'Достигнут максимальный уровень',
      'level.0': 'Новичок',
      'level.1': 'Стажёр',
      'level.2': 'Аналитик',
      'level.3': 'Инженер',
      'level.4': 'Мастер SQL',
      'ach.unlocked': 'Новое достижение',

      'profile.title': 'Мой прогресс',
      'profile.lead': 'Ваш уровень, достижения и сертификат. Всё хранится в этом браузере.',
      'profile.lessons': 'уроков решено',
      'profile.clean': 'без подсказок',
      'profile.quiz': 'ответов на тесты',
      'profile.runs': 'запросов выполнено',
      'profile.achievements': 'Достижения',
      'profile.certificate': 'Сертификат',
      'profile.locked': 'Пройдите все {total} уроков, чтобы открыть сертификат. Осталось уроков: {left}.',
      'profile.name': 'Ваши имя и фамилия',
      'profile.namePh': 'например, Айгерим Нурланова',
      'profile.print': 'Распечатать или сохранить в PDF',

      'cert.title': 'Сертификат',
      'cert.of': 'о прохождении курса',
      'cert.text': 'подтверждает успешное прохождение интерактивного курса «SQL с нуля» на платформе Keste: {lessons} уроков, {modules} модулей, {xp} XP.',
      'cert.level': 'Достигнутый уровень',
      'cert.date': 'Дата',
      'cert.noName': 'Ваше имя',

      'cheat.title': 'Шпаргалка по SQL',
      'cheat.lead': 'Всё из курса на одной странице. Нажмите на пример, чтобы открыть его в песочнице.',
      'cheat.order': 'Порядок частей запроса',
      'cheat.write': 'Как мы пишем',
      'cheat.exec': 'Как выполняет база',
      'cheat.orderNote': 'Поэтому псевдоним из SELECT нельзя использовать в WHERE: WHERE выполняется раньше.',
      'cheat.lesson': 'урок',
      'cheat.open': 'Открыть'
    }
  };

  Object.keys(EXTRA).forEach(function (lang) {
    Object.assign(K.STRINGS[lang], EXTRA[lang]);
  });

  K.colsWord = function (lang, n) {
    if (lang === 'en') return n === 1 ? 'column' : 'columns';
    if (lang === 'kk') return 'баған';
    const m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return 'столбец';
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 'столбца';
    return 'столбцов';
  };

  /* ───────── achievements ───────── */

  K.ACHIEVEMENTS = [
    { id: 'first-run', icon: 'play',
      title: { en: 'Hello, database', kk: 'Сәлем, дерекқор', ru: 'Привет, база' },
      desc: { en: 'Run your first query', kk: 'Алғашқы сұранысты іске қосыңыз', ru: 'Выполните первый запрос' } },
    { id: 'first-solve', icon: 'check',
      title: { en: 'First step', kk: 'Алғашқы қадам', ru: 'Первый шаг' },
      desc: { en: 'Solve your first task', kk: 'Алғашқы тапсырманы орындаңыз', ru: 'Решите первое задание' } },
    { id: 'fixer', icon: 'wrench',
      title: { en: 'Learning from mistakes', kk: 'Қателерден үйрену', ru: 'Учусь на ошибках' },
      desc: { en: 'Solve a task after getting an SQL error', kk: 'SQL қатесінен кейін тапсырманы орындаңыз', ru: 'Решите задание после ошибки SQL' } },
    { id: 'clean-5', icon: 'star',
      title: { en: 'On my own', kk: 'Өз бетімше', ru: 'Сам справлюсь' },
      desc: { en: 'Solve 5 tasks without hints', kk: '5 тапсырманы кеңессіз орындаңыз', ru: 'Решите 5 заданий без подсказок' } },
    { id: 'quiz-10', icon: 'bulb',
      title: { en: 'Know-it-all', kk: 'Білгір', ru: 'Знаток' },
      desc: { en: 'Answer 10 quiz questions correctly on the first try', kk: '10 тест сұрағына бірінші реттен дұрыс жауап беріңіз', ru: 'Ответьте правильно с первой попытки на 10 вопросов' } },
    { id: 'explorer', icon: 'compass',
      title: { en: 'Explorer', kk: 'Зерттеуші', ru: 'Исследователь' },
      desc: { en: 'Run 10 queries in the playground', kk: 'Тәжірибе алаңында 10 сұраныс орындаңыз', ru: 'Выполните 10 запросов в песочнице' } },
    { id: 'module-m1', icon: 'm1', module: 'm1',
      title: { en: 'Fundamentals done', kk: 'Негіздер меңгерілді', ru: 'Основы освоены' },
      desc: { en: 'Complete module 1', kk: '1-модульді аяқтаңыз', ru: 'Пройдите модуль 1' } },
    { id: 'module-m2', icon: 'm2', module: 'm2',
      title: { en: 'Master filter', kk: 'Сүзгі шебері', ru: 'Мастер фильтров' },
      desc: { en: 'Complete module 2', kk: '2-модульді аяқтаңыз', ru: 'Пройдите модуль 2' } },
    { id: 'module-m3', icon: 'm3', module: 'm3',
      title: { en: 'Counting pro', kk: 'Санау шебері', ru: 'Счетовод' },
      desc: { en: 'Complete module 3', kk: '3-модульді аяқтаңыз', ru: 'Пройдите модуль 3' } },
    { id: 'module-m4', icon: 'm4', module: 'm4',
      title: { en: 'Connector', kk: 'Байланыстырушы', ru: 'Связной' },
      desc: { en: 'Complete module 4', kk: '4-модульді аяқтаңыз', ru: 'Пройдите модуль 4' } },
    { id: 'module-m5', icon: 'm5', module: 'm5',
      title: { en: 'Data editor', kk: 'Дерек редакторы', ru: 'Редактор данных' },
      desc: { en: 'Complete module 5', kk: '5-модульді аяқтаңыз', ru: 'Пройдите модуль 5' } },
    { id: 'finisher', icon: 'flag',
      title: { en: 'Finish line', kk: 'Мәре', ru: 'Финиш' },
      desc: { en: 'Complete the whole course', kk: 'Бүкіл курсты аяқтаңыз', ru: 'Пройдите весь курс' } }
  ];

  /* ───────── cheat sheet ───────── */

  K.CHEATSHEET = [
    { module: 'm1', items: [
      { sql: 'SELECT * FROM products;', lesson: 'select-all',
        d: { en: 'All columns and rows of a table', kk: 'Кестенің барлық бағандары мен жолдары', ru: 'Все столбцы и строки таблицы' } },
      { sql: 'SELECT name, price AS cost FROM products;', lesson: 'select-columns',
        d: { en: 'Chosen columns; AS renames a column', kk: 'Таңдалған бағандар; AS бағанның атын өзгертеді', ru: 'Выбранные столбцы; AS переименовывает столбец' } },
      { sql: 'SELECT DISTINCT city FROM customers;', lesson: 'distinct',
        d: { en: 'Each value only once', kk: 'Әр мән тек бір рет', ru: 'Каждое значение по одному разу' } },
      { sql: 'SELECT name, price FROM products\nORDER BY price DESC\nLIMIT 3;', lesson: 'order-limit',
        d: { en: 'Sort (ASC / DESC) and keep the first rows', kk: 'Сұрыптау (ASC / DESC) және алғашқы жолдарды қалдыру', ru: 'Сортировка (ASC / DESC) и первые N строк' } }
    ] },
    { module: 'm2', items: [
      { sql: "SELECT * FROM customers\nWHERE city = 'Almaty';", lesson: 'where',
        d: { en: 'Filter rows: = <> < > <= >=', kk: 'Жолдарды сүзу: = <> < > <= >=', ru: 'Отбор строк: = <> < > <= >=' } },
      { sql: 'SELECT * FROM products\nWHERE category_id = 1 AND (price < 30000 OR stock > 50);', lesson: 'and-or',
        d: { en: 'AND — both, OR — at least one, NOT — the opposite', kk: 'AND — екеуі де, OR — кемінде біреуі, NOT — керісінше', ru: 'AND — оба, OR — хотя бы одно, NOT — наоборот' } },
      { sql: "SELECT * FROM orders\nWHERE status IN ('shipped', 'processing');", lesson: 'in-between',
        d: { en: 'Value from a list', kk: 'Тізімдегі мән', ru: 'Значение из списка' } },
      { sql: 'SELECT * FROM products\nWHERE price BETWEEN 10000 AND 30000;', lesson: 'in-between',
        d: { en: 'Range, both ends included', kk: 'Аралық, екі шеті де кіреді', ru: 'Диапазон, границы включены' } },
      { sql: "SELECT * FROM customers\nWHERE last_name LIKE '%ova';", lesson: 'like',
        d: { en: '% — any text, _ — exactly one character', kk: '% — кез келген мәтін, _ — дәл бір таңба', ru: '% — любой текст, _ — ровно один символ' } },
      { sql: 'SELECT * FROM customers\nWHERE email IS NULL;', lesson: 'null',
        d: { en: 'Empty values: IS NULL / IS NOT NULL', kk: 'Бос мәндер: IS NULL / IS NOT NULL', ru: 'Пустые значения: IS NULL / IS NOT NULL' } }
    ] },
    { module: 'm3', items: [
      { sql: 'SELECT COUNT(*), SUM(stock), AVG(price),\n       MIN(price), MAX(price)\nFROM products;', lesson: 'aggregates',
        d: { en: 'Many rows → one number', kk: 'Көп жол → бір сан', ru: 'Много строк → одно число' } },
      { sql: 'SELECT city, COUNT(*)\nFROM customers\nGROUP BY city;', lesson: 'group-by',
        d: { en: 'One result row per group', kk: 'Әр топқа бір нәтиже жолы', ru: 'Одна строка результата на группу' } },
      { sql: 'SELECT city, COUNT(*)\nFROM customers\nGROUP BY city\nHAVING COUNT(*) >= 3;', lesson: 'having',
        d: { en: 'Filter groups after counting', kk: 'Санағаннан кейін топтарды сүзу', ru: 'Фильтр групп после подсчёта' } }
    ] },
    { module: 'm4', items: [
      { sql: 'SELECT o.id, c.first_name\nFROM orders AS o\nJOIN customers AS c ON o.customer_id = c.id;', lesson: 'inner-join',
        d: { en: 'Only rows that have a pair', kk: 'Тек жұбы бар жолдар', ru: 'Только строки, у которых есть пара' } },
      { sql: 'SELECT c.first_name, o.id\nFROM customers AS c\nLEFT JOIN orders AS o ON o.customer_id = c.id;', lesson: 'left-join',
        d: { en: 'All rows of the left table, NULL where no pair', kk: 'Сол кестенің барлық жолы, жұбы жоқ жерде NULL', ru: 'Все строки левой таблицы, NULL где нет пары' } }
    ] },
    { module: 'm5', items: [
      { sql: 'SELECT name FROM products\nWHERE price > (SELECT AVG(price) FROM products);', lesson: 'subquery',
        d: { en: 'A query inside a query', kk: 'Сұраныс ішіндегі сұраныс', ru: 'Запрос внутри запроса' } },
      { sql: "INSERT INTO categories (id, name)\nVALUES (6, 'Toys');", lesson: 'insert',
        d: { en: 'Add a row', kk: 'Жол қосу', ru: 'Добавить строку' } },
      { sql: 'UPDATE products\nSET price = price + 1000\nWHERE category_id = 2;', lesson: 'update',
        d: { en: 'Change rows (never forget WHERE)', kk: 'Жолдарды өзгерту (WHERE-ді ұмытпаңыз)', ru: 'Изменить строки (не забывайте WHERE)' } },
      { sql: "DELETE FROM orders\nWHERE status = 'cancelled';", lesson: 'delete',
        d: { en: 'Delete rows (never forget WHERE)', kk: 'Жолдарды жою (WHERE-ді ұмытпаңыз)', ru: 'Удалить строки (не забывайте WHERE)' } }
    ] }
  ];
})();
