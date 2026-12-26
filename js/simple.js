/*
 * Help for complete beginners:
 *   K.gloss()        a query with a translation under every word
 *   K.wordBank()     the words needed for a task, as buttons
 *   K.explainError() SQLite errors in human language
 *   K.COLUMN_DOCS    what every column means
 * plus the interface strings that go with them (they override the earlier ones).
 */
(function () {
  'use strict';
  const K = window.Keste;

  function T(en, kk, ru) { return { en: en, kk: kk, ru: ru }; }
  function pick(o, lang) { return o ? (o[lang] || o.en) : ''; }

  /* ───────── dictionary ───────── */

  const WORDS = {
    'SELECT': T('show', 'көрсет', 'покажи'),
    'DISTINCT': T('without repeats', 'қайталамай', 'без повторов'),
    'FROM': T('from', 'қайдан', 'из'),
    'WHERE': T('only where', 'тек мынадай', 'только где'),
    'AND': T('and', 'және', 'и'),
    'OR': T('or', 'немесе', 'или'),
    'NOT': T('not', 'емес', 'не'),
    'IN': T('is in the list', 'тізімде бар', 'есть в списке'),
    'BETWEEN': T('from', 'мынадан', 'от'),
    'LIKE': T('looks like', 'ұқсайды', 'похоже на'),
    'IS NULL': T('is empty', 'бос', 'пусто'),
    'IS NOT NULL': T('is filled in', 'толтырылған', 'заполнено'),
    'AS': T('call it', 'деп ата', 'назови'),
    'ORDER BY': T('in order of', 'ретте', 'расставь по'),
    'DESC': T('biggest first', 'алдымен үлкені', 'сначала большие'),
    'ASC': T('smallest first', 'алдымен кішісі', 'сначала маленькие'),
    'LIMIT': T('only the first', 'тек алғашқы', 'только первые'),
    'GROUP BY': T('make piles by', 'бойынша бөл', 'разложи по'),
    'HAVING': T('only piles where', 'тек мынадай топ', 'только кучки, где'),
    'JOIN': T('attach', 'қос', 'приклей'),
    'LEFT JOIN': T('attach, keep everyone', 'қос, бәрін қалдыр', 'приклей, никого не теряя'),
    'ON': T('where these match', 'мыналар сәйкессе', 'где совпадает'),
    'INSERT INTO': T('add to', 'қос', 'добавь в'),
    'VALUES': T('these values', 'мына мәндерді', 'вот такие значения'),
    'UPDATE': T('change', 'өзгерт', 'измени'),
    'SET': T('put', 'қой', 'поставь'),
    'DELETE FROM': T('delete from', 'мынадан жой', 'удали из'),
    'COUNT': T('how many', 'нешеу', 'сколько'),
    'SUM': T('add up', 'қос', 'сложи'),
    'AVG': T('average', 'орташа', 'среднее'),
    'MIN': T('smallest', 'ең кіші', 'самое маленькое'),
    'MAX': T('biggest', 'ең үлкен', 'самое большое')
  };
  const TO = T('to', 'дейін', 'до');
  const ALL = T('all columns', 'барлық баған', 'все столбцы');
  const SIGNS = {
    '=': T('equals', 'тең', 'равно'),
    '<>': T('not equal', 'тең емес', 'не равно'),
    '<': T('less than', 'кіші', 'меньше'),
    '>': T('more than', 'үлкен', 'больше'),
    '<=': T('at most', 'аспайды', 'не больше'),
    '>=': T('at least', 'кем емес', 'не меньше'),
    '*': T('times', 'көбейту', 'умножить на')
  };
  const TABLES = {
    customers: T('customers', 'сатып алушылар', 'покупатели'),
    orders: T('orders', 'тапсырыстар', 'заказы'),
    order_items: T('what is in the orders', 'тапсырыс ішіндегілер', 'что лежит в заказах'),
    products: T('products', 'тауарлар', 'товары'),
    categories: T('categories', 'санаттар', 'категории')
  };
  const COLS = {
    id: T('number', 'нөмірі', 'номер'),
    name: T('name', 'атауы', 'название'),
    price: T('price', 'бағасы', 'цена'),
    stock: T('pieces in stock', 'қоймада неше дана', 'штук на складе'),
    category_id: T('category number', 'санат нөмірі', 'номер категории'),
    first_name: T('first name', 'аты', 'имя'),
    last_name: T('last name', 'тегі', 'фамилия'),
    city: T('city', 'қаласы', 'город'),
    email: T('email', 'пошта', 'почта'),
    registered_at: T('sign-up date', 'тіркелген күні', 'дата регистрации'),
    customer_id: T('customer number', 'сатып алушы нөмірі', 'номер покупателя'),
    order_date: T('order date', 'тапсырыс күні', 'дата заказа'),
    status: T('status', 'мәртебесі', 'статус'),
    order_id: T('order number', 'тапсырыс нөмірі', 'номер заказа'),
    product_id: T('product number', 'тауар нөмірі', 'номер товара'),
    quantity: T('how many pieces', 'неше дана', 'сколько штук')
  };
  const VALUES = {
    delivered: T('delivered', 'жеткізілді', 'доставлен'),
    shipped: T('on the way', 'жолда', 'в пути'),
    processing: T('being packed', 'жиналуда', 'собирается'),
    cancelled: T('cancelled', 'бас тартылды', 'отменён')
  };
  K.COLUMN_DOCS = COLS;
  K.TABLE_NAMES = TABLES;

  const TOKEN = /'[^']*'|\b(?:IS\s+NOT\s+NULL|IS\s+NULL|ORDER\s+BY|GROUP\s+BY|LEFT\s+JOIN|INSERT\s+INTO|DELETE\s+FROM)\b|[A-Za-z_]\w*(?:\.[A-Za-z_]\w*)?|\d+(?:\.\d+)?|<>|<=|>=|[=<>*+\-\/]|[(),;]/gi;

  /* Splits a query into words with captions; punctuation sticks to its neighbour. */
  K.gloss = function (sql, lang) {
    let between = false;
    return '<div class="gloss">' + sql.split('\n').map(function (line) {
      if (!line.trim()) return '<div class="gloss-line is-blank"></div>';
      const words = [];
      let m, prev = '', end = 0;
      TOKEN.lastIndex = 0;
      const indent = line.match(/^ */)[0].length;
      while ((m = TOKEN.exec(line)) !== null) {
        const raw = m[0];
        const tight = m.index === end && words.length > 0;
        end = TOKEN.lastIndex;
        const up = raw.toUpperCase().replace(/\s+/g, ' ');
        const last = words[words.length - 1];
        if (/^[),;]$/.test(raw) || (last && tight && (raw === '(' || raw === '*'))) {
          last.code += raw;
          prev = raw;
          continue;
        }
        let cap = '', cls = '';
        if (raw.charAt(0) === "'") { cls = 's'; cap = pick(VALUES[raw.slice(1, -1)], lang); }
        else if (/^\d/.test(raw)) cls = 'n';
        else if (raw === '*') { cls = 'k'; cap = pick(prev === 'SELECT' ? ALL : SIGNS['*'], lang); }
        else if (SIGNS[raw]) { cls = 'p'; cap = pick(SIGNS[raw], lang); }
        else if (WORDS[up]) {
          cls = 'k';
          cap = pick(up === 'AND' && between ? TO : WORDS[up], lang);
          if (up === 'BETWEEN') between = true; else if (up === 'AND') between = false;
        } else if (prev !== 'AS') {
          const parts = raw.split('.');
          const name = parts[parts.length - 1];
          const table = parts.length === 1 && /^(FROM|JOIN|LEFT JOIN|UPDATE|INSERT INTO|DELETE FROM)$/.test(prev);
          cap = pick(table ? TABLES[name] : COLS[name], lang);
        }
        words.push({ code: raw, cap: cap, cls: cls, tight: tight });
        prev = up;
      }
      return '<div class="gloss-line"' + (indent ? ' style="padding-left:' + indent + 'ch"' : '') + '>' + words.map(function (w) {
        return '<span class="gw' + (w.tight ? ' is-tight' : '') + '"><code class="' + (w.cls ? 't-' + w.cls : '') + '">' + K.escapeHtml(w.code) + '</code>' +
          '<small>' + (w.cap ? K.escapeHtml(w.cap) : '&nbsp;') + '</small></span>';
      }).join('') + '</div>';
    }).join('') + '</div>';
  };

  /* Unique words of a solution: commands first, then names and values, then signs. */
  const BANK = /\b(?:COUNT|SUM|AVG|MIN|MAX)\([^()]*\)|'[^']*'|\b(?:IS\s+NOT\s+NULL|IS\s+NULL|ORDER\s+BY|GROUP\s+BY|LEFT\s+JOIN|INSERT\s+INTO|DELETE\s+FROM)\b|[A-Za-z_]\w*(?:\.[A-Za-z_]\w*)?|\d+|<>|<=|>=|[=<>*+(),;]/g;
  K.wordBank = function (sql) {
    const seen = new Set();
    const groups = [[], [], []];
    (sql.match(BANK) || []).forEach(function (w) {
      if (seen.has(w)) return;
      seen.add(w);
      if (WORDS[w.toUpperCase()]) groups[0].push(w);
      else if (/^[=<>*+(),;]+$/.test(w)) groups[2].push(w);
      else groups[1].push(w);
    });
    groups[1].sort();
    groups[0].sort();
    return groups;
  };
  const FN = {
    COUNT: T('how many rows', 'неше жол', 'сколько строк'), SUM: T('add up', 'қосу', 'сложить'),
    AVG: T('average', 'орташа', 'среднее'), MIN: T('smallest', 'ең кішісі', 'самое маленькое'), MAX: T('biggest', 'ең үлкені', 'самое большое')
  };
  K.wordCaption = function (w, lang, aliases) {
    const f = w.match(/^([A-Z]+)\((.*)\)$/);
    if (f && FN[f[1]]) return pick(FN[f[1]], lang) + (COLS[f[2]] ? ': ' + pick(COLS[f[2]], lang) : '');
    if (w === '*') return pick(ALL, lang);
    if (SIGNS[w]) return pick(SIGNS[w], lang);
    if (w.charAt(0) === "'") return pick(VALUES[w.slice(1, -1)], lang);
    const dot = w.match(/^(\w+)\.(\w+)$/);
    if (dot && aliases && aliases[dot[1]]) return pick(TABLES[aliases[dot[1]]], lang) + ': ' + pick(COLS[dot[2]], lang);
    const name = w.split('.').pop();
    return pick(WORDS[w.toUpperCase()] || (w.indexOf('(') < 0 && (TABLES[w] || COLS[name])), lang);
  };

  /* ───────── errors ───────── */

  const ERR = [
    [/no such column: (.+)/i, T(
      'There is no column called “{1}”. Check the spelling. If it is a word such as a city or a name, put it in quotes: \'{1}\'.',
      '«{1}» деген баған жоқ. Әріптерін тексеріңіз. Егер бұл қала не адам аты сияқты сөз болса, тырнақшаға алыңыз: \'{1}\'.',
      'Нет столбца с именем «{1}». Проверь буквы. Если это слово вроде города или имени, возьми его в кавычки: \'{1}\'.')],
    [/no such table: (.+)/i, T(
      'There is no table called “{1}”. The tables are: customers, orders, order_items, products, categories.',
      '«{1}» деген кесте жоқ. Бар кестелер: customers, orders, order_items, products, categories.',
      'Нет таблицы с именем «{1}». Есть такие: customers, orders, order_items, products, categories.')],
    [/no such function: (.+)/i, T(
      'SQL does not know the word “{1}”. Check the spelling.',
      'SQL «{1}» деген сөзді білмейді. Әріптерін тексеріңіз.',
      'SQL не знает слова «{1}». Проверь буквы.')],
    [/incomplete input/i, T(
      'The query is not finished. Something is missing at the end: a table name, a value or a closing bracket.',
      'Сұраныс аяқталмаған. Соңында бірдеңе жетіспейді: кесте аты, мән немесе жабатын жақша.',
      'Запрос не дописан. В конце чего-то не хватает: имени таблицы, значения или закрывающей скобки.')],
    [/unrecognized token/i, T(
      'There is an extra sign, or a quote that was opened but not closed. Quotes come in pairs: \'Almaty\'.',
      'Артық белгі бар немесе ашылған тырнақша жабылмаған. Тырнақша жұп болуы керек: \'Almaty\'.',
      'Лишний знак или незакрытая кавычка. Кавычки ставят парой: \'Almaty\'.')],
    [/near "(.+)": syntax error/i, T(
      'The database got stuck at “{1}”. The mistake is usually right there or just before it: a typo, a missing comma or a missing word.',
      'Дерекқор «{1}» деген жерде тоқтап қалды. Қате әдетте дәл сол жерде немесе алдында: әріп қатесі, жетіспейтін үтір немесе сөз.',
      'База споткнулась на «{1}». Ошибка обычно прямо тут или чуть раньше: опечатка, пропущенная запятая или слово.')],
    [/ambiguous column name: (.+)/i, T(
      'Both tables have a column “{1}”. Say which table you mean, for example o.{1}.',
      'Екі кестеде де «{1}» бағаны бар. Қай кестенікі екенін жазыңыз, мысалы o.{1}.',
      'Столбец «{1}» есть в обеих таблицах. Уточни, из какой он, например o.{1}.')],
    [/misuse of aggregate/i, T(
      'COUNT, SUM and similar words can’t be used in WHERE. Use HAVING after GROUP BY.',
      'COUNT, SUM сияқты сөздерді WHERE ішінде қолдануға болмайды. GROUP BY сөзінен кейін HAVING жазыңыз.',
      'COUNT, SUM и похожие слова нельзя писать в WHERE. Используй HAVING после GROUP BY.')],
    [/(\d+) values for (\d+) columns/i, T(
      'The numbers don’t match: {2} columns but {1} values.',
      'Саны сәйкес емес: баған — {2}, ал мән — {1}.',
      'Не сходится количество: столбцов {2}, а значений {1}.')],
    [/UNIQUE constraint failed: (.+)/i, T(
      'A row with this number already exists ({1}). Choose another number.',
      'Мұндай нөмірлі жол бар ({1}). Басқа нөмір таңдаңыз.',
      'Строка с таким номером уже есть ({1}). Возьми другой номер.')],
    [/NOT NULL constraint failed: (.+)/i, T(
      'This column can’t be left empty: {1}.',
      'Бұл бағанды бос қалдыруға болмайды: {1}.',
      'Этот столбец нельзя оставить пустым: {1}.')]
  ];
  K.explainError = function (msg, lang) {
    for (let i = 0; i < ERR.length; i++) {
      const m = ERR[i][0].exec(msg);
      if (m) return pick(ERR[i][1], lang).replace(/\{(\d)\}/g, function (_, n) { return m[+n]; });
    }
    return pick(T('The query did not work. Check the spelling and the order of the words.', 'Сұраныс орындалмады. Әріптер мен сөздердің ретін тексеріңіз.', 'Запрос не сработал. Проверь буквы и порядок слов.'), lang);
  };

  /* ───────── first screen ───────── */

  K.DEMOS = [
    { q: T('Who lives in Almaty?', 'Алматыда кім тұрады?', 'Кто живёт в Алматы?'),
      table: 'customers', src: 'SELECT first_name, city FROM customers;', match: function (r) { return r[1] === 'Almaty'; },
      sql: "SELECT first_name, city\nFROM customers\nWHERE city = 'Almaty';" },
    { q: T('What costs less than 10,000 ₸?', '10 000 ₸-ден арзан не бар?', 'Что стоит меньше 10 000 ₸?'),
      table: 'products', src: 'SELECT name, price FROM products;', match: function (r) { return r[1] < 10000; },
      sql: 'SELECT name, price\nFROM products\nWHERE price < 10000;' },
    { q: T('How many customers are there?', 'Неше сатып алушы бар?', 'Сколько всего покупателей?'),
      table: 'customers', src: 'SELECT first_name, city FROM customers;', match: function () { return true; },
      sql: 'SELECT COUNT(*)\nFROM customers;' }
  ];

  /* ───────── strings ───────── */

  const S = {
    'brand.tagline': T('SQL from scratch', 'SQL нөлден', 'SQL с нуля'),
    'nav.course': T('Lessons', 'Сабақтар', 'Уроки'),
    'nav.playground': T('Playground', 'Еркін алаң', 'Песочница'),
    'nav.schema': T('Tables', 'Кестелер', 'Таблицы'),
    'nav.profile': T('My progress', 'Үлгерімім', 'Мои успехи'),
    'home.eyebrow': T('SQL for beginners', 'Жаңадан бастаушыларға SQL', 'SQL для начинающих'),
    'home.title': T('Ask a table a question and it will answer', 'Кестеге сұрақ қойыңыз, ол жауап береді', 'Спроси таблицу, и она ответит'),
    'home.lead': T(
      'SQL is the language used to ask questions. It has few words, and all of them are simple. You will learn them in {lessons} short lessons, even if you have never written code.',
      'SQL — кестеге сұрақ қоятын тіл. Сөздері аз әрі оңай. Бұрын ешқашан код жазбасаңыз да, оларды {lessons} қысқа сабақта үйренесіз.',
      'SQL — это язык, на котором задают вопросы таблицам. Слов в нём мало, и все простые. Ты выучишь их за {lessons} коротких уроков, даже если никогда не писал код.'),
    'home.start': T('Start lesson 1', '1-сабақты бастау', 'Начать первый урок'),
    'home.continue': T('Continue: lesson {n}', 'Жалғастыру: {n}-сабақ', 'Продолжить: урок {n}'),
    'home.ask': T('Choose a question', 'Сұрақ таңдаңыз', 'Выбери вопрос'),
    'home.inSql': T('In SQL it looks like this', 'SQL тілінде былай жазылады', 'На SQL он пишется так'),
    'home.source': T('The {name} table', '{name} кестесі', 'Таблица {name}'),
    'home.answer': T('The answer', 'Жауап', 'Ответ'),
    'home.map': T('Your embroidery', 'Сіздің кестеңіз', 'Твоя вышивка'),
    'home.mapLead': T(
      'In Kazakh, “keste” means both a table and embroidery. Finish a lesson and one pattern gets stitched. Stitched so far: {done} of {total}.',
      '«Кесте» — деректер кестесі де, ою-өрнек кестесі де. Бір сабақ өтсеңіз, бір өрнек тігіледі. Тігілгені: {done} / {total}.',
      '«Кесте» по-казахски — и таблица, и вышивка. Прошёл урок — вышился один узор. Готово: {done} из {total}.'),
    'home.lessons': T('All lessons', 'Барлық сабақ', 'Все уроки'),
    'home.next': T('you are here', 'сіз осындасыз', 'ты здесь'),
    'home.reset': T('Start over', 'Басынан бастау', 'Начать всё сначала'),
    'home.resetConfirm': T('Delete all your progress and start over?', 'Бүкіл үлгерімді өшіріп, басынан бастайсыз ба?', 'Стереть все успехи и начать сначала?'),
    'home.toCert': T('Get the certificate', 'Сертификат алу', 'Забрать сертификат'),

    'learn.module': T('Part {n}', '{n}-бөлім', 'Часть {n}'),
    'learn.plain': T('The idea', 'Мәні', 'Суть'),
    'learn.visual': T('What happens to the table', 'Кестемен не болады', 'Что происходит с таблицей'),
    'learn.replay': T('Show again', 'Қайта көрсету', 'Показать ещё раз'),
    'learn.theory': T('How to write it', 'Қалай жазылады', 'Как это написать'),
    'learn.mistake': T('A common mistake', 'Жиі болатын қате', 'Частая ошибка'),
    'learn.hint': T('Give me a hint', 'Кеңес беру', 'Дай подсказку'),
    'learn.solution': T('Show the answer', 'Жауабын көрсету', 'Покажи ответ'),
    'learn.hideSolution': T('Hide the answer', 'Жауабын жасыру', 'Спрятать ответ'),
    'learn.useSolution': T('Put it into my query', 'Сұранысыма қою', 'Вставить в мой запрос'),
    'learn.data': T('What is in the tables', 'Кестелерде не бар', 'Что лежит в таблицах'),
    'learn.showTable': T('Open the table', 'Кестені ашу', 'Открыть таблицу'),
    'learn.bonus': T('Solve it without hints and get 10 extra points.', 'Кеңессіз орындасаңыз, қосымша 10 ұпай аласыз.', 'Реши без подсказок и получи ещё 10 очков.'),
    'learn.step.quiz': T('Quick question', 'Қысқа сұрақ', 'Короткий вопрос'),
    'learn.help': T('How do lessons work?', 'Сабақ қалай өтеді?', 'Как устроен урок?'),
    'learn.quizWrong': T('Not quite.', 'Дәл емес.', 'Не совсем.'),

    'les.step1': T('Look', 'Қараңыз', 'Посмотри'),
    'les.step2': T('Try', 'Жасаңыз', 'Попробуй'),
    'les.ofTotal': T('Lesson {n} of {total}', '{n}-сабақ, барлығы {total}', 'Урок {n} из {total}'),
    'les.step3': T('Answer', 'Сұрақ', 'Ответь'),
    'les.step4': T('Done', 'Дайын', 'Готово'),
    'les.toPractice': T('Got it, let me try', 'Түсінікті, өзім жасаймын', 'Понятно, хочу попробовать'),
    'les.toQuiz': T('Next: one question', 'Әрі қарай: бір сұрақ', 'Дальше: один вопрос'),
    'les.toSummary': T('Finish the lesson', 'Сабақты аяқтау', 'Закончить урок'),
    'les.examplesHint': T('Under every word is what it means.', 'Әр сөздің астында мағынасы жазылған.', 'Под каждым словом написано, что оно значит.'),
    'les.whatToDo': T('Your task', 'Тапсырма', 'Твоё задание'),
    'les.editorTitle': T('Write your query here', 'Сұранысты осы жерге жазыңыз', 'Пиши свой запрос здесь'),
    'les.bank': T('Type it or tap the words:', 'Өзіңіз теріңіз немесе сөздерді басыңыз:', 'Печатай сам или нажимай на слова:'),
    'les.undoWord': T('Remove last word', 'Соңғы сөзді өшіру', 'Убрать последнее слово'),
    'les.yourResult': T('Your answer', 'Сіздің жауабыңыз', 'Что получилось'),
    'les.expected': T('What it should be', 'Қандай болуы керек', 'Что должно быть'),
    'les.expectedSize': T('The answer should have {cols} and {rows}.', 'Жауапта {cols} және {rows} болуы керек.', 'В ответе должно быть {cols} и {rows}.'),
    'les.expectedState': T('To see how the table should look afterwards, open “What it should be”.', 'Кестенің соңында қандай болатынын «Қандай болуы керек» бөлімінен қараңыз.', 'Какой таблица должна стать, смотри во вкладке «Что должно быть».'),
    'les.needHelp': T('Stuck? That’s fine:', 'Қиын ба? Ештеңе етпейді:', 'Застрял? Ничего страшного:'),
    'les.tryAgain': T('Compare your answer with the right one and try again.', 'Жауабыңызды дұрысымен салыстырып, қайта көріңіз.', 'Сравни свой ответ с правильным и попробуй ещё раз.'),
    'les.correctNext': T('One short question is left.', 'Бір қысқа сұрақ қалды.', 'Остался один короткий вопрос.'),
    'les.solvedBefore': T('You have already solved this. You can move on.', 'Бұл тапсырма орындалған. Әрі қарай өтуге болады.', 'Это задание ты уже решил. Можно идти дальше.'),
    'les.done.title': T('Pattern stitched!', 'Өрнек тігілді!', 'Узор вышит!'),
    'les.done.partial': T('The pattern isn’t finished yet', 'Өрнек әлі бітпеді', 'Узор ещё не готов'),
    'les.done.partialText': T('Finish what is left and it will be stitched.', 'Қалғанын аяқтасаңыз, өрнек тігіледі.', 'Доделай то, что осталось, и он вышьется.'),
    'les.done.task': T('Task', 'Тапсырма', 'Задание'),
    'les.done.quiz': T('Question', 'Сұрақ', 'Вопрос'),
    'les.done.xp': T('points for this lesson', 'осы сабақ үшін ұпай', 'очков за этот урок'),
    'les.done.map': T('To all lessons', 'Барлық сабаққа', 'Ко всем урокам'),
    'les.done.last': T('That was the last lesson. You did it!', 'Бұл соңғы сабақ еді. Сіз үлгердіңіз!', 'Это был последний урок. У тебя получилось!'),
    'les.quizLead': T('No timer. If you get it wrong, we’ll explain why.', 'Уақыт шектелмеген. Қателессеңіз, себебін түсіндіреміз.', 'Без таймера. Если ошибёшься, объясним почему.'),

    'ed.run': T('Run', 'Іске қосу', 'Запустить'),
    'ed.check': T('Check the answer', 'Жауапты тексеру', 'Проверить ответ'),
    'ed.reset': T('Clear', 'Тазарту', 'Очистить'),
    'ed.resetDb': T('Restore the tables', 'Кестелерді қалпына келтіру', 'Вернуть таблицы как было'),
    'res.empty': T('The answer will appear here.', 'Жауап осы жерде шығады.', 'Здесь появится ответ.'),
    'res.nothing': T('There is no query yet. Write it above.', 'Сұраныс әлі жоқ. Жоғарыға жазыңыз.', 'Запроса пока нет. Напиши его выше.'),
    'res.noRows': T('Nothing was found.', 'Ештеңе табылмады.', 'Ничего не нашлось.'),
    'res.error': T('The query didn’t work', 'Сұраныс орындалмады', 'Запрос не сработал'),
    'res.raw': T('The database says', 'Дерекқордың жауабы', 'Так это пишет сама база'),
    'res.ok': T('Done. Rows changed: {n}.', 'Дайын. Өзгерген жолдар: {n}.', 'Готово. Изменено строк: {n}.'),

    'check.correct': T('Correct!', 'Дұрыс!', 'Верно!'),
    'check.cols': T('Wrong number of columns: {e} needed, you have {a}. Look at what is written after SELECT.', 'Баған саны дұрыс емес: {e} керек, сізде {a}. SELECT сөзінен кейін не жазылғанын қараңыз.', 'Не то число столбцов: нужно {e}, а у тебя {a}. Посмотри, что написано после SELECT.'),
    'check.rows': T('Wrong number of rows: {e} needed, you have {a}. Check the condition.', 'Жол саны дұрыс емес: {e} керек, сізде {a}. Шартты тексеріңіз.', 'Не то число строк: нужно {e}, а у тебя {a}. Проверь условие.'),
    'check.values': T('The size is right, but the contents are different. Check the columns and the condition.', 'Көлемі дұрыс, бірақ ішіндегісі басқа. Бағандар мен шартты тексеріңіз.', 'Размер правильный, а внутри другое. Проверь столбцы и условие.'),
    'check.order': T('The rows are right, but they are in the wrong order. Check ORDER BY.', 'Жолдары дұрыс, бірақ реті басқа. ORDER BY бөлігін тексеріңіз.', 'Строки правильные, но стоят не в том порядке. Проверь ORDER BY.'),
    'check.noResult': T('The query didn’t show a table. Start it with SELECT.', 'Сұраныс кесте көрсетпеді. Оны SELECT сөзінен бастаңыз.', 'Запрос не показал таблицу. Начни его со слова SELECT.'),
    'check.state': T('The table turned out different. Check which rows you changed.', 'Кесте басқаша болып шықты. Қай жолдарды өзгерткеніңізді тексеріңіз.', 'Таблица получилась другой. Проверь, какие строки ты изменил.'),
    'check.empty': T('Write a query first.', 'Алдымен сұраныс жазыңыз.', 'Сначала напиши запрос.'),
    'check.error': T('The query didn’t work. Below is what went wrong.', 'Сұраныс орындалмады. Не болғаны төменде жазылған.', 'Запрос не сработал. Ниже написано, в чём дело.'),

    'play.title': T('Playground', 'Еркін алаң', 'Песочница'),
    'play.lead': T('Ask anything you like. You can’t break it: the tables can always be restored.', 'Қалаған сұрағыңызды қойыңыз. Бұза алмайсыз: кестелерді әрқашан қалпына келтіруге болады.', 'Спрашивай что угодно. Сломать нельзя: таблицы всегда можно вернуть.'),
    'play.tablesHint': T('Open a table and tap a column to put it into the query.', 'Кестені ашып, бағанды бассаңыз, ол сұранысқа қосылады.', 'Открой таблицу и нажми на столбец — он вставится в запрос.'),
    'play.history': T('What you ran before', 'Бұрынғы сұраныстар', 'Что ты уже запускал'),
    'play.historyEmpty': T('Nothing yet.', 'Әзірге ештеңе жоқ.', 'Пока ничего.'),
    'play.resetDone': T('The tables are as they were.', 'Кестелер бастапқы күйіне келді.', 'Таблицы снова как в начале.'),
    'schema.title': T('The shop’s tables', 'Дүкен кестелері', 'Таблицы магазина'),
    'schema.lead': T('All lessons use one small online shop. This is what is stored in its tables.', 'Барлық сабақ бір шағын интернет-дүкенге негізделген. Оның кестелерінде мыналар сақталады.', 'Все уроки — про один маленький интернет-магазин. Вот что хранится в его таблицах.'),
    'schema.relations': T('Which numbers match', 'Қай нөмірлер сәйкес келеді', 'Какие номера совпадают'),
    'schema.open': T('Open the table', 'Кестені ашу', 'Открыть таблицу'),
    'schema.pk': T('row number', 'жол нөмірі', 'номер строки'),
    'cheat.lead': T('Every word from the course. Tap an example and it opens in the playground.', 'Курстағы барлық сөз. Мысалды бассаңыз, еркін алаңда ашылады.', 'Все слова из курса. Нажми на пример — он откроется в песочнице.'),
    'cheat.order': T('What goes after what', 'Не неден кейін', 'Что за чем идёт'),
    'cheat.write': T('You write', 'Сіз жазасыз', 'Ты пишешь'),
    'cheat.exec': T('The database does', 'Дерекқор орындайды', 'База выполняет'),
    'cheat.orderNote': T('The database picks rows first and shows columns almost last. So WHERE doesn’t know the names you gave with AS.', 'Дерекқор алдымен жолдарды таңдайды, бағандарды соңына таман көрсетеді. Сондықтан WHERE сіз AS арқылы берген атты білмейді.', 'База сначала выбирает строки, а столбцы показывает почти в конце. Поэтому WHERE не знает имён, которые ты дал через AS.'),
    'profile.title': T('My progress', 'Үлгерімім', 'Мои успехи'),
    'profile.lead': T('Saved only in this browser.', 'Тек осы браузерде сақталады.', 'Хранятся только в этом браузере.'),
    'profile.lessons': T('lessons done', 'сабақ өтілді', 'уроков пройдено'),
    'profile.quiz': T('right answers', 'дұрыс жауап', 'верных ответов'),
    'profile.runs': T('queries run', 'сұраныс орындалды', 'запросов запущено'),
    'profile.locked': T('The certificate opens after all {total} lessons. Lessons left: {left}.', 'Сертификат {total} сабақтың бәрінен кейін ашылады. Қалғаны: {left}.', 'Сертификат откроется, когда пройдёшь все {total} уроков. Осталось: {left}.'),
    'profile.name': T('Your full name', 'Аты-жөніңіз', 'Твои имя и фамилия'),
    'cert.noName': T('Full name', 'Аты-жөні', 'Имя и фамилия'),
    'cert.text': T(
      'has completed the course “SQL from scratch” on the Keste website: {lessons} lessons, {xp} points.',
      'Keste сайтындағы «SQL нөлден» курсын толық аяқтады: {lessons} сабақ, {xp} ұпай.',
      'Курс «SQL с нуля» на сайте Keste пройден полностью: {lessons} уроков, {xp} очков.'),
    'level.next': T('{n} points to the next level', 'Келесі деңгейге {n} ұпай қалды', 'До следующего уровня — {n} очков'),
    'xp.gain': T('+{n} points', '+{n} ұпай', '+{n} очков'),
    'xp.points': T('{n} points', '{n} ұпай', '{n} очков'),
    'load.engine': T('Opening the tables…', 'Кестелер ашылуда…', 'Открываем таблицы…'),
    'load.fail': T('The tables did not open. Refresh the page.', 'Кестелер ашылмады. Бетті жаңартыңыз.', 'Таблицы не открылись. Обнови страницу.'),
    'footer.note': T('Your progress is saved only on this device.', 'Үлгеріміңіз тек осы құрылғыда сақталады.', 'Твои успехи хранятся только на этом устройстве.'),

    'tour.title': T('How a lesson works', 'Сабақ қалай өтеді', 'Как устроен урок'),
    'tour.s1': T('<b>Look.</b> A short explanation, a picture and examples you can run.', '<b>Қараңыз.</b> Қысқа түсіндірме, сурет және іске қосуға болатын мысалдар.', '<b>Посмотри.</b> Короткое объяснение, картинка и примеры, которые можно запустить.'),
    'tour.s2': T('<b>Try.</b> Write a query yourself. “Run” just shows the answer, run it as many times as you like.', '<b>Жасаңыз.</b> Сұранысты өзіңіз жазыңыз. «Іске қосу» тек жауабын көрсетеді, қанша рет бассаңыз да болады.', '<b>Попробуй.</b> Напиши запрос сам. «Запустить» просто показывает ответ, жми сколько хочешь.'),
    'tour.s3': T('<b>Check.</b> Press “Check the answer” and find out whether it is right and what to fix.', '<b>Тексеріңіз.</b> «Жауапты тексеру» батырмасы дұрыс-бұрысын және нені түзету керегін айтады.', '<b>Проверь.</b> Кнопка «Проверить ответ» скажет, верно ли и что поправить.'),
    'tour.s4': T('<b>Answer</b> one question, and the lesson is done.', '<b>Жауап беріңіз.</b> Бір сұрақтан кейін сабақ аяқталады.', '<b>Ответь</b> на один вопрос, и урок пройден.'),
    'tour.ok': T('Got it', 'Түсінікті', 'Понятно')
  };
  Object.keys(S).forEach(function (key) {
    ['en', 'kk', 'ru'].forEach(function (lang) { K.STRINGS[lang][key] = S[key][lang]; });
  });

  /* The Russian version speaks to the learner informally. */
  const ACH_RU = {
    'first-run': 'Запусти первый запрос', 'first-solve': 'Реши первое задание',
    'fixer': 'Реши задание после ошибки', 'clean-5': 'Реши 5 заданий без подсказок',
    'quiz-10': 'Ответь с первого раза на 10 вопросов', 'explorer': 'Запусти 10 запросов в песочнице',
    'module-m1': 'Пройди часть 1', 'module-m2': 'Пройди часть 2', 'module-m3': 'Пройди часть 3',
    'module-m4': 'Пройди часть 4', 'module-m5': 'Пройди часть 5', 'finisher': 'Пройди весь курс'
  };
  K.ACHIEVEMENTS.forEach(function (a) {
    if (ACH_RU[a.id]) a.desc.ru = ACH_RU[a.id];
    a.desc.en = a.desc.en.replace('module', 'part');
    a.desc.kk = a.desc.kk.replace('-модульді', '-бөлімді');
  });
  K.CHEATSHEET.forEach(function (sec) {
    sec.items.forEach(function (it) { it.d.ru = it.d.ru.replace('не забывайте', 'не забудь'); });
  });
  K.TABLE_DOCS.order_items.ru = 'Что лежит в каждом заказе: какой товар и сколько штук.';
  K.TABLE_DOCS.orders.ru = 'Кто, когда и что заказал. Статус: delivered — доставлен, shipped — в пути, processing — собирается, cancelled — отменён.';
  K.TABLE_DOCS.customers.ru = 'Люди, которые покупают в магазине. Некоторые не оставили почту.';
  K.TABLE_DOCS.products.ru = 'Что продаёт магазин. Цена в тенге, stock — сколько штук на складе.';
})();
