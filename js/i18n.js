/*
 * Interface strings. Lesson content lives in lessons.js.
 * Placeholders in braces, e.g. {n}, are filled in by Keste.t().
 */
window.Keste = window.Keste || {};

Keste.LANGS = [
  { code: 'en', label: 'EN',  name: 'English' },
  { code: 'kk', label: 'ҚАЗ', name: 'Қазақша' },
  { code: 'ru', label: 'РУС', name: 'Русский' }
];

Keste.STRINGS = {
  en: {
    'brand.tagline': 'SQL workshop',
    'nav.course': 'Course',
    'nav.playground': 'Playground',
    'nav.schema': 'Database',
    'nav.progress': 'Progress',
    'theme.toggle': 'Switch colour theme',
    'lang.label': 'Interface language',

    'home.eyebrow': 'Interactive SQL course',
    'home.title': 'Learn SQL by writing real queries.',
    'home.lead': '{lessons} short lessons, a real SQLite database running in your browser and instant feedback on every answer. Nothing to install, no sign-up.',
    'home.start': 'Start the course',
    'home.continue': 'Continue',
    'home.playground': 'Open the playground',
    'home.stat.lessons': 'lessons',
    'home.stat.modules': 'modules',
    'home.stat.done': 'completed',
    'home.how': 'How it works',
    'home.step1.t': 'Read',
    'home.step1.d': 'Each lesson is one idea: a short explanation and an example you can run straight away.',
    'home.step2.t': 'Write',
    'home.step2.d': 'Queries run against a real SQLite database inside the page. You see the result in milliseconds.',
    'home.step3.t': 'Check',
    'home.step3.d': 'Your result is compared with the reference answer. If something is off, you are told what exactly.',
    'home.program': 'Course programme',
    'home.reset': 'Reset progress',
    'home.resetConfirm': 'Reset all progress and saved queries?',
    'home.preview': 'example',

    'learn.module': 'Module {n}',
    'learn.lesson': 'Lesson {n}',
    'learn.task': 'Task',
    'learn.hint': 'Hint',
    'learn.solution': 'Show solution',
    'learn.hideSolution': 'Hide solution',
    'learn.useSolution': 'Paste into editor',
    'learn.prev': 'Previous',
    'learn.next': 'Next lesson',
    'learn.finish': 'Back to the programme',
    'learn.done': 'Completed',
    'learn.allLessons': 'All lessons',
    'learn.fresh': 'Every run starts from a clean copy of the database.',

    'ed.run': 'Run',
    'ed.check': 'Check',
    'ed.reset': 'Reset',
    'ed.resetDb': 'Reset database',
    'ed.shortcut': 'Ctrl + Enter',

    'res.title': 'Result',
    'res.empty': 'Run a query to see the result here.',
    'res.noRows': 'The query returned no rows.',
    'res.ok': 'Statement executed. Rows changed: {n}.',
    'res.error': 'SQL error',
    'res.truncated': 'Showing the first {n} rows.',
    'res.nothing': 'The editor is empty.',

    'check.correct': 'Correct. The task is solved.',
    'check.cols': 'Expected {e} columns, but your query returned {a}.',
    'check.rows': 'Expected {e} rows, but your query returned {a}.',
    'check.values': 'The number of rows matches, but the values differ. Check your conditions.',
    'check.order': 'The values are right, but the order is not. Check ORDER BY.',
    'check.noResult': 'The query did not return a table. This task expects the result of a SELECT.',
    'check.state': 'The data in the table is not what was expected. Review the query and try again.',
    'check.empty': 'Write a query first.',
    'check.error': 'The query failed with an error:',

    'play.title': 'Playground',
    'play.lead': 'Free mode. Changes persist until you reset the database or reload the page.',
    'play.tables': 'Tables',
    'play.history': 'History',
    'play.historyEmpty': 'Queries you run will appear here.',
    'play.resetDone': 'Database restored to its original state.',

    'schema.title': 'Training database',
    'schema.lead': 'A small online store in Kazakhstan. Every lesson and the playground use this database.',
    'schema.column': 'Column',
    'schema.type': 'Type',
    'schema.rows': '{n} rows',
    'schema.relations': 'Relationships',
    'schema.open': 'Open in playground',

    'load.engine': 'Loading the database engine…',
    'load.fail': 'Could not load the SQL engine. Check your internet connection and reload the page.',
    'footer.note': 'SQLite runs in your browser via WebAssembly. Progress is stored only on this device.'
  },

  kk: {
    'brand.tagline': 'SQL шеберханасы',
    'nav.course': 'Курс',
    'nav.playground': 'Тәжірибе алаңы',
    'nav.schema': 'Дерекқор',
    'nav.progress': 'Үлгерім',
    'theme.toggle': 'Түс тақырыбын ауыстыру',
    'lang.label': 'Интерфейс тілі',

    'home.eyebrow': 'Интерактивті SQL курсы',
    'home.title': 'SQL-ді нақты сұраныстар жазып үйреніңіз.',
    'home.lead': '{lessons} қысқа сабақ, браузерде жұмыс істейтін нағыз SQLite дерекқоры және әр жауапты лезде тексеру. Ештеңе орнатудың да, тіркелудің де қажеті жоқ.',
    'home.start': 'Курсты бастау',
    'home.continue': 'Жалғастыру',
    'home.playground': 'Тәжірибе алаңын ашу',
    'home.stat.lessons': 'сабақ',
    'home.stat.modules': 'модуль',
    'home.stat.done': 'орындалды',
    'home.how': 'Қалай жұмыс істейді',
    'home.step1.t': 'Оқыңыз',
    'home.step1.d': 'Әр сабақ — бір идея: қысқа түсіндірме және бірден іске қосуға болатын мысал.',
    'home.step2.t': 'Жазыңыз',
    'home.step2.d': 'Сұраныстар беттің ішіндегі нағыз SQLite дерекқорында орындалады. Нәтиже бірнеше миллисекундта көрінеді.',
    'home.step3.t': 'Тексеріңіз',
    'home.step3.d': 'Нәтижеңіз эталонды жауаппен салыстырылады. Қате болса, нақты не дұрыс емес екені айтылады.',
    'home.program': 'Курс бағдарламасы',
    'home.reset': 'Үлгерімді тазарту',
    'home.resetConfirm': 'Барлық үлгерім мен сақталған сұраныстар өшірілсін бе?',
    'home.preview': 'мысал',

    'learn.module': '{n}-модуль',
    'learn.lesson': '{n}-сабақ',
    'learn.task': 'Тапсырма',
    'learn.hint': 'Кеңес',
    'learn.solution': 'Шешімін көрсету',
    'learn.hideSolution': 'Шешімін жасыру',
    'learn.useSolution': 'Редакторға қою',
    'learn.prev': 'Алдыңғы',
    'learn.next': 'Келесі сабақ',
    'learn.finish': 'Бағдарламаға оралу',
    'learn.done': 'Орындалды',
    'learn.allLessons': 'Барлық сабақтар',
    'learn.fresh': 'Әр іске қосу дерекқордың таза көшірмесінен басталады.',

    'ed.run': 'Іске қосу',
    'ed.check': 'Тексеру',
    'ed.reset': 'Тазарту',
    'ed.resetDb': 'Дерекқорды қалпына келтіру',
    'ed.shortcut': 'Ctrl + Enter',

    'res.title': 'Нәтиже',
    'res.empty': 'Нәтижені осы жерден көру үшін сұранысты іске қосыңыз.',
    'res.noRows': 'Сұраныс бірде-бір жол қайтармады.',
    'res.ok': 'Сұраныс орындалды. Өзгерген жолдар: {n}.',
    'res.error': 'SQL қатесі',
    'res.truncated': 'Алғашқы {n} жол көрсетілген.',
    'res.nothing': 'Редактор бос.',

    'check.correct': 'Дұрыс. Тапсырма орындалды.',
    'check.cols': 'Күтілген бағандар саны — {e}, ал сұранысыңыз {a} баған қайтарды.',
    'check.rows': 'Күтілген жолдар саны — {e}, ал сұранысыңыз {a} жол қайтарды.',
    'check.values': 'Жолдар саны сәйкес, бірақ мәндері басқа. Шарттарды тексеріңіз.',
    'check.order': 'Мәндері дұрыс, бірақ реті сәйкес емес. ORDER BY бөлігін тексеріңіз.',
    'check.noResult': 'Сұраныс кесте қайтармады. Бұл тапсырма SELECT нәтижесін күтеді.',
    'check.state': 'Кестедегі деректер күтілгендей емес. Сұранысты қарап шығып, қайталап көріңіз.',
    'check.empty': 'Алдымен сұраныс жазыңыз.',
    'check.error': 'Сұраныс қатемен аяқталды:',

    'play.title': 'Тәжірибе алаңы',
    'play.lead': 'Еркін режим. Өзгерістер дерекқорды қалпына келтіргенше немесе бетті жаңартқанша сақталады.',
    'play.tables': 'Кестелер',
    'play.history': 'Тарих',
    'play.historyEmpty': 'Іске қосылған сұраныстар осында пайда болады.',
    'play.resetDone': 'Дерекқор бастапқы күйіне келтірілді.',

    'schema.title': 'Оқу дерекқоры',
    'schema.lead': 'Қазақстандағы шағын интернет-дүкен. Барлық сабақтар мен тәжірибе алаңы осы дерекқорды пайдаланады.',
    'schema.column': 'Баған',
    'schema.type': 'Түрі',
    'schema.rows': '{n} жол',
    'schema.relations': 'Байланыстар',
    'schema.open': 'Тәжірибе алаңында ашу',

    'load.engine': 'Дерекқор қозғалтқышы жүктелуде…',
    'load.fail': 'SQL қозғалтқышын жүктеу мүмкін болмады. Интернет байланысын тексеріп, бетті жаңартыңыз.',
    'footer.note': 'SQLite браузерде WebAssembly арқылы жұмыс істейді. Үлгерім тек осы құрылғыда сақталады.'
  },

  ru: {
    'brand.tagline': 'мастерская SQL',
    'nav.course': 'Курс',
    'nav.playground': 'Песочница',
    'nav.schema': 'База данных',
    'nav.progress': 'Прогресс',
    'theme.toggle': 'Сменить цветовую тему',
    'lang.label': 'Язык интерфейса',

    'home.eyebrow': 'Интерактивный курс SQL',
    'home.title': 'Изучайте SQL, сразу работая с настоящими запросами.',
    'home.lead': '{lessons} коротких уроков, настоящая база SQLite прямо в браузере и мгновенная проверка каждого ответа. Ничего не нужно устанавливать, регистрация не требуется.',
    'home.start': 'Начать курс',
    'home.continue': 'Продолжить',
    'home.playground': 'Открыть песочницу',
    'home.stat.lessons': 'уроков',
    'home.stat.modules': 'модулей',
    'home.stat.done': 'пройдено',
    'home.how': 'Как это устроено',
    'home.step1.t': 'Читайте',
    'home.step1.d': 'Один урок — одна идея: короткое объяснение и пример, который можно сразу запустить.',
    'home.step2.t': 'Пишите',
    'home.step2.d': 'Запросы выполняются на настоящей базе SQLite внутри страницы. Результат появляется за миллисекунды.',
    'home.step3.t': 'Проверяйте',
    'home.step3.d': 'Ваш результат сравнивается с эталонным. Если что-то не так, вы увидите, что именно.',
    'home.program': 'Программа курса',
    'home.reset': 'Сбросить прогресс',
    'home.resetConfirm': 'Сбросить весь прогресс и сохранённые запросы?',
    'home.preview': 'пример',

    'learn.module': 'Модуль {n}',
    'learn.lesson': 'Урок {n}',
    'learn.task': 'Задание',
    'learn.hint': 'Подсказка',
    'learn.solution': 'Показать решение',
    'learn.hideSolution': 'Скрыть решение',
    'learn.useSolution': 'Вставить в редактор',
    'learn.prev': 'Назад',
    'learn.next': 'Следующий урок',
    'learn.finish': 'К программе курса',
    'learn.done': 'Пройден',
    'learn.allLessons': 'Все уроки',
    'learn.fresh': 'Каждый запуск выполняется на чистой копии базы.',

    'ed.run': 'Выполнить',
    'ed.check': 'Проверить',
    'ed.reset': 'Сбросить',
    'ed.resetDb': 'Восстановить базу',
    'ed.shortcut': 'Ctrl + Enter',

    'res.title': 'Результат',
    'res.empty': 'Выполните запрос, чтобы увидеть результат.',
    'res.noRows': 'Запрос не вернул ни одной строки.',
    'res.ok': 'Запрос выполнен. Изменено строк: {n}.',
    'res.error': 'Ошибка SQL',
    'res.truncated': 'Показаны первые {n} строк.',
    'res.nothing': 'Редактор пуст.',

    'check.correct': 'Верно. Задание выполнено.',
    'check.cols': 'Ожидалось столбцов: {e}, а ваш запрос вернул {a}.',
    'check.rows': 'Ожидалось строк: {e}, а ваш запрос вернул {a}.',
    'check.values': 'Количество строк совпадает, но значения отличаются. Проверьте условия.',
    'check.order': 'Значения верные, но порядок не совпадает. Проверьте ORDER BY.',
    'check.noResult': 'Запрос не вернул таблицу. В этом задании нужен результат SELECT.',
    'check.state': 'Данные в таблице не совпадают с ожидаемыми. Проверьте запрос и попробуйте ещё раз.',
    'check.empty': 'Сначала напишите запрос.',
    'check.error': 'Запрос завершился ошибкой:',

    'play.title': 'Песочница',
    'play.lead': 'Свободный режим. Изменения сохраняются, пока вы не восстановите базу или не перезагрузите страницу.',
    'play.tables': 'Таблицы',
    'play.history': 'История',
    'play.historyEmpty': 'Здесь появятся выполненные запросы.',
    'play.resetDone': 'База восстановлена в исходное состояние.',

    'schema.title': 'Учебная база данных',
    'schema.lead': 'Небольшой интернет-магазин в Казахстане. Все уроки и песочница работают с этой базой.',
    'schema.column': 'Столбец',
    'schema.type': 'Тип',
    'schema.rows': '{n} строк',
    'schema.relations': 'Связи',
    'schema.open': 'Открыть в песочнице',

    'load.engine': 'Загрузка движка базы данных…',
    'load.fail': 'Не удалось загрузить движок SQL. Проверьте подключение к интернету и обновите страницу.',
    'footer.note': 'SQLite работает в браузере через WebAssembly. Прогресс хранится только на этом устройстве.'
  }
};

Keste.MODULES = [
  { id: 'm1', title: { en: 'Fundamentals',   kk: 'Негіздер',               ru: 'Основы' } },
  { id: 'm2', title: { en: 'Filtering rows', kk: 'Жолдарды сүзу',          ru: 'Фильтрация строк' } },
  { id: 'm3', title: { en: 'Aggregation',    kk: 'Агрегация және топтау',  ru: 'Агрегация и группировка' } },
  { id: 'm4', title: { en: 'Joining tables', kk: 'Кестелерді біріктіру',   ru: 'Соединение таблиц' } },
  { id: 'm5', title: { en: 'Subqueries and changing data', kk: 'Ішкі сұраныстар және деректерді өзгерту', ru: 'Подзапросы и изменение данных' } }
];

/* Row-count wording with proper plural forms. */
Keste.rowsWord = function (lang, n) {
  if (lang === 'en') return n === 1 ? 'row' : 'rows';
  if (lang === 'kk') return 'жол';
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return 'строка';
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 'строки';
  return 'строк';
};
