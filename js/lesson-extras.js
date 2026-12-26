/*
 * Learning aids for every lesson:
 *   plain   — the idea in everyday words (an analogy)
 *   mistake — the most common beginner mistake
 *   tables  — tables used in the lesson (quick data preview)
 *   quiz    — one multiple-choice question; options are either {en,kk,ru} or plain SQL strings
 *   visual  — step-by-step picture of what the query does (rendered by visuals.js)
 *
 * Visual panels:  { title, cols, rows, row: [state…], col: [state…], cell: { 'r,c': state } }
 * Row/col states: keep · drop · new · chg · focus · g1…g4 (group colours)
 */
window.Keste = window.Keste || {};

Keste.LESSON_EXTRAS = {

  'select-all': {
    plain: {
      en: 'Think of a table as a spreadsheet: columns are the headers, rows are the lines. <code>SELECT *</code> simply says “show me the whole sheet”.',
      kk: 'Кестені Excel парағы деп елестетіңіз: бағандар — тақырыптар, жолдар — жазбалар. <code>SELECT *</code> жай ғана «маған бүкіл парақты көрсет» дейді.',
      ru: 'Представьте таблицу как лист Excel: столбцы — это заголовки, строки — записи. <code>SELECT *</code> просто говорит: «покажи мне весь лист».'
    },
    mistake: {
      en: 'Forgetting <code>FROM</code>. A query always has to know which table to read.',
      kk: '<code>FROM</code> сөзін ұмыту. Сұраныс әрқашан қай кестені оқу керегін білуі тиіс.',
      ru: 'Забыть <code>FROM</code>. Запрос всегда должен знать, из какой таблицы читать.'
    },
    tables: ['customers', 'products'],
    quiz: {
      q: { en: 'What does <code>*</code> mean in <code>SELECT *</code>?', kk: '<code>SELECT *</code> ішіндегі <code>*</code> нені білдіреді?', ru: 'Что означает <code>*</code> в <code>SELECT *</code>?' },
      options: [
        { en: 'All columns', kk: 'Барлық бағандар', ru: 'Все столбцы' },
        { en: 'All tables', kk: 'Барлық кестелер', ru: 'Все таблицы' },
        { en: 'Only the first row', kk: 'Тек бірінші жол', ru: 'Только первую строку' }
      ],
      answer: 0,
      explain: { en: 'The asterisk selects every column; the rows are limited only by WHERE or LIMIT.', kk: 'Жұлдызша барлық бағандарды таңдайды; жолдарды тек WHERE немесе LIMIT шектейді.', ru: 'Звёздочка выбирает все столбцы, а строки ограничивают только WHERE или LIMIT.' }
    },
    visual: {
      steps: [
        { title: 'products', cols: ['id', 'name', 'price'], rows: [[1, 'Smartphone', 189990], [2, 'Laptop', 429990], [3, 'Earbuds', 24990]], col: ['', 'focus', ''], row: ['', 'g2', ''] }
      ],
      legend: [
        { state: 'focus', text: { en: 'a column — one kind of data (name)', kk: 'баған — деректің бір түрі (атауы)', ru: 'столбец — один вид данных (название)' } },
        { state: 'g2', text: { en: 'a row — one object (one product)', kk: 'жол — бір нысан (бір тауар)', ru: 'строка — один объект (один товар)' } }
      ]
    }
  },

  'select-columns': {
    plain: {
      en: 'Like hiding unneeded columns in a spreadsheet: you keep only what you need for the answer.',
      kk: 'Excel-де керек емес бағандарды жасырғандай: жауапқа қажеттісін ғана қалдырасыз.',
      ru: 'Как скрыть лишние столбцы в Excel: оставляете только то, что нужно для ответа.'
    },
    mistake: {
      en: 'A missing comma: <code>SELECT first_name last_name</code> does not return two columns — SQL reads <code>last_name</code> as a new name (alias) for the first one.',
      kk: 'Үтірдің болмауы: <code>SELECT first_name last_name</code> екі баған қайтармайды — SQL <code>last_name</code> сөзін біріншісінің жаңа аты (alias) деп түсінеді.',
      ru: 'Пропущенная запятая: <code>SELECT first_name last_name</code> не вернёт два столбца — SQL примет <code>last_name</code> за новое имя (псевдоним) первого.'
    },
    tables: ['customers'],
    quiz: {
      q: { en: 'Which query shows only the names and prices of products?', kk: 'Қай сұраныс тек тауарлардың атауы мен бағасын көрсетеді?', ru: 'Какой запрос покажет только названия и цены товаров?' },
      options: ['SELECT * FROM products;', 'SELECT name, price FROM products;', 'SELECT products FROM name, price;'],
      answer: 1,
      explain: { en: 'Columns go after SELECT, the table goes after FROM.', kk: 'Бағандар SELECT сөзінен кейін, кесте FROM сөзінен кейін жазылады.', ru: 'Столбцы пишутся после SELECT, таблица — после FROM.' }
    },
    visual: {
      steps: [
        { title: 'customers', cols: ['id', 'first_name', 'last_name', 'city'], rows: [[1, 'Aigerim', 'Nurlanova', 'Almaty'], [2, 'Daniyar', 'Seitkali', 'Astana'], [3, 'Madina', 'Akhmetova', 'Almaty']], col: ['drop', 'keep', 'drop', 'keep'] },
        { arrow: 'SELECT first_name, city' },
        { title: 'result', cols: ['first_name', 'city'], rows: [['Aigerim', 'Almaty'], ['Daniyar', 'Astana'], ['Madina', 'Almaty']], result: true }
      ]
    }
  },

  'distinct': {
    plain: {
      en: 'Like writing a guest list from a pile of tickets: each name goes on the list once, no matter how many tickets it is on.',
      kk: 'Билеттер бумасынан қонақтар тізімін жасағандай: әр есім тізімге бір рет қана жазылады, қанша билетте кездессе де.',
      ru: 'Как составить список гостей из пачки билетов: каждое имя пишется один раз, сколько бы билетов с ним ни было.'
    },
    mistake: {
      en: 'Writing <code>DISTINCT</code> after the column (<code>SELECT city DISTINCT</code>). It must come right after <code>SELECT</code>.',
      kk: '<code>DISTINCT</code> сөзін бағаннан кейін жазу (<code>SELECT city DISTINCT</code>). Ол <code>SELECT</code> сөзінен кейін бірден тұруы керек.',
      ru: 'Писать <code>DISTINCT</code> после столбца (<code>SELECT city DISTINCT</code>). Он ставится сразу после <code>SELECT</code>.'
    },
    tables: ['customers'],
    quiz: {
      q: { en: 'Statuses: delivered, delivered, shipped, cancelled. How many rows will <code>SELECT DISTINCT status</code> return?', kk: 'Мәртебелер: delivered, delivered, shipped, cancelled. <code>SELECT DISTINCT status</code> неше жол қайтарады?', ru: 'Статусы: delivered, delivered, shipped, cancelled. Сколько строк вернёт <code>SELECT DISTINCT status</code>?' },
      options: ['4', '3', '1'],
      answer: 1,
      explain: { en: 'The two “delivered” values merge into one, leaving 3 unique values.', kk: 'Екі «delivered» мәні біреуге бірігеді, 3 бірегей мән қалады.', ru: 'Два значения «delivered» сливаются в одно — остаётся 3 уникальных.' }
    },
    visual: {
      steps: [
        { title: 'customers', cols: ['city'], rows: [['Almaty'], ['Astana'], ['Almaty'], ['Shymkent'], ['Astana']], row: ['g1', 'g2', 'drop', 'g3', 'drop'] },
        { arrow: 'SELECT DISTINCT city' },
        { title: 'result', cols: ['city'], rows: [['Almaty'], ['Astana'], ['Shymkent']], row: ['g1', 'g2', 'g3'], result: true }
      ]
    }
  },

  'order-limit': {
    plain: {
      en: 'Like sorting an online shop by “price: high to low” and looking only at the first three items on the screen.',
      kk: 'Интернет-дүкенде «бағасы: қымбаттан арзанға» деп сұрыптап, экрандағы алғашқы үш тауарды ғана қарағандай.',
      ru: 'Как отсортировать интернет-магазин «по цене: сначала дорогие» и посмотреть только первые три товара на экране.'
    },
    mistake: {
      en: 'Putting <code>LIMIT</code> before <code>ORDER BY</code>. The order is fixed: <code>ORDER BY</code> first, <code>LIMIT</code> at the very end.',
      kk: '<code>LIMIT</code> сөзін <code>ORDER BY</code> алдына қою. Реті тұрақты: алдымен <code>ORDER BY</code>, ең соңында <code>LIMIT</code>.',
      ru: 'Ставить <code>LIMIT</code> перед <code>ORDER BY</code>. Порядок жёсткий: сначала <code>ORDER BY</code>, в самом конце <code>LIMIT</code>.'
    },
    tables: ['products'],
    quiz: {
      q: { en: 'Which keyword sorts from largest to smallest?', kk: 'Қай кілт сөз үлкеннен кішіге қарай сұрыптайды?', ru: 'Какое слово сортирует от большего к меньшему?' },
      options: ['ASC', 'DESC', 'LIMIT'],
      answer: 1,
      explain: { en: 'DESC = descending. ASC (ascending) is the default.', kk: 'DESC — кему ретімен. ASC (өсу ретімен) әдепкі бойынша қолданылады.', ru: 'DESC — по убыванию. ASC (по возрастанию) используется по умолчанию.' }
    },
    visual: {
      steps: [
        { title: 'products', cols: ['name', 'price'], rows: [['Earbuds', 24990], ['Laptop', 429990], ['Cable', 3490], ['Smartphone', 189990], ['Watch', 59990]] },
        { arrow: 'ORDER BY price DESC' },
        { title: 'sorted', cols: ['name', 'price'], rows: [['Laptop', 429990], ['Smartphone', 189990], ['Watch', 59990], ['Earbuds', 24990], ['Cable', 3490]], row: ['keep', 'keep', 'keep', 'drop', 'drop'] },
        { arrow: 'LIMIT 3' },
        { title: 'result', cols: ['name', 'price'], rows: [['Laptop', 429990], ['Smartphone', 189990], ['Watch', 59990]], result: true }
      ]
    }
  },

  'where': {
    plain: {
      en: '<code>WHERE</code> is a sieve: rows that meet the condition pass through, the rest stay behind.',
      kk: '<code>WHERE</code> — елеуіш: шартқа сай жолдар өтеді, қалғандары қалып қояды.',
      ru: '<code>WHERE</code> — это сито: строки, подходящие под условие, проходят, остальные остаются за бортом.'
    },
    mistake: {
      en: 'Text without quotes: <code>WHERE city = Almaty</code> fails with “no such column”. Text needs quotes: <code>\'Almaty\'</code>.',
      kk: 'Тырнақшасыз мәтін: <code>WHERE city = Almaty</code> «no such column» қатесін береді. Мәтінге тырнақша керек: <code>\'Almaty\'</code>.',
      ru: 'Текст без кавычек: <code>WHERE city = Almaty</code> выдаст ошибку «no such column». Текст пишут в кавычках: <code>\'Almaty\'</code>.'
    },
    tables: ['products'],
    quiz: {
      q: { en: 'How do you write “not equal” in SQL?', kk: 'SQL-де «тең емес» қалай жазылады?', ru: 'Как в SQL записать «не равно»?' },
      options: ['<>', '=!', '><'],
      answer: 0,
      explain: { en: '<code>&lt;&gt;</code> is the standard form; SQLite also accepts <code>!=</code>.', kk: '<code>&lt;&gt;</code> — стандартты түрі; SQLite <code>!=</code> түрін де қабылдайды.', ru: '<code>&lt;&gt;</code> — стандартная запись; SQLite понимает и <code>!=</code>.' }
    },
    visual: {
      steps: [
        { title: 'products', cols: ['name', 'price'], rows: [['Cable', 3490], ['Clean Code', 12490], ['T-Shirt', 6490], ['Laptop', 429990], ['Yoga Mat', 9990]], row: ['keep', 'drop', 'keep', 'drop', 'keep'] },
        { arrow: 'WHERE price < 10000' },
        { title: 'result', cols: ['name', 'price'], rows: [['Cable', 3490], ['T-Shirt', 6490], ['Yoga Mat', 9990]], result: true }
      ]
    }
  },

  'and-or': {
    plain: {
      en: '<code>AND</code> is strict: “cheap <b>and</b> in stock” — both must be true. <code>OR</code> is generous: either one is enough.',
      kk: '<code>AND</code> қатал: «арзан <b>және</b> қоймада бар» — екеуі де орындалуы тиіс. <code>OR</code> жомарт: біреуі жеткілікті.',
      ru: '<code>AND</code> строгий: «дешёвый <b>и</b> есть на складе» — должно выполняться оба. <code>OR</code> щедрый: достаточно одного.'
    },
    mistake: {
      en: 'Mixing <code>AND</code> and <code>OR</code> without parentheses and getting rows you did not expect.',
      kk: '<code>AND</code> мен <code>OR</code> операторларын жақшасыз араластырып, күтпеген жолдарды алу.',
      ru: 'Смешивать <code>AND</code> и <code>OR</code> без скобок и получать неожиданные строки.'
    },
    tables: ['products'],
    quiz: {
      q: { en: 'A product costs 5 000 and has 0 units in stock. Does it pass <code>WHERE price &lt; 10000 AND stock &gt; 0</code>?', kk: 'Тауардың бағасы 5 000, қоймада 0 дана. Ол <code>WHERE price &lt; 10000 AND stock &gt; 0</code> шартынан өте ме?', ru: 'Товар стоит 5 000, на складе 0 штук. Пройдёт ли он условие <code>WHERE price &lt; 10000 AND stock &gt; 0</code>?' },
      options: [{ en: 'Yes', kk: 'Иә', ru: 'Да' }, { en: 'No', kk: 'Жоқ', ru: 'Нет' }],
      answer: 1,
      explain: { en: 'AND needs both parts to be true, and <code>stock &gt; 0</code> is false.', kk: 'AND екі бөліктің де ақиқат болуын талап етеді, ал <code>stock &gt; 0</code> жалған.', ru: 'AND требует, чтобы были верны обе части, а <code>stock &gt; 0</code> ложно.' }
    },
    visual: {
      steps: [
        { title: 'products', cols: ['name', 'category_id', 'stock'], rows: [['Smartphone', 1, 14], ['Laptop', 1, 6], ['Earbuds', 1, 35], ['T-Shirt', 3, 60]], row: ['keep', 'drop', 'keep', 'drop'], cell: { '1,2': 'bad', '3,1': 'bad' } },
        { arrow: 'category_id = 1 AND stock > 10' },
        { title: 'result', cols: ['name', 'category_id', 'stock'], rows: [['Smartphone', 1, 14], ['Earbuds', 1, 35]], result: true }
      ]
    }
  },

  'in-between': {
    plain: {
      en: '<code>IN</code> is a guest list at the door. <code>BETWEEN</code> is an age limit “from 18 to 30” — both ends are included.',
      kk: '<code>IN</code> — есік алдындағы қонақтар тізімі. <code>BETWEEN</code> — «18-ден 30-ға дейін» сияқты жас шегі, екі шеті де кіреді.',
      ru: '<code>IN</code> — это список гостей на входе. <code>BETWEEN</code> — возрастное ограничение «от 18 до 30», обе границы включены.'
    },
    mistake: {
      en: 'Forgetting that <code>BETWEEN</code> includes the boundaries: <code>BETWEEN 10 AND 20</code> also returns 10 and 20.',
      kk: '<code>BETWEEN</code> шекараларды қамтитынын ұмыту: <code>BETWEEN 10 AND 20</code> 10 мен 20-ны да қайтарады.',
      ru: 'Забывать, что <code>BETWEEN</code> включает границы: <code>BETWEEN 10 AND 20</code> вернёт и 10, и 20.'
    },
    tables: ['orders'],
    quiz: {
      q: { en: 'Will <code>price BETWEEN 10000 AND 20000</code> include a product that costs exactly 20 000?', kk: '<code>price BETWEEN 10000 AND 20000</code> бағасы дәл 20 000 болатын тауарды қамти ма?', ru: 'Попадёт ли в <code>price BETWEEN 10000 AND 20000</code> товар ценой ровно 20 000?' },
      options: [{ en: 'Yes', kk: 'Иә', ru: 'Да' }, { en: 'No', kk: 'Жоқ', ru: 'Нет' }],
      answer: 0,
      explain: { en: 'BETWEEN includes both ends of the range.', kk: 'BETWEEN аралықтың екі шетін де қамтиды.', ru: 'BETWEEN включает обе границы диапазона.' }
    },
    visual: {
      steps: [
        { title: 'orders', cols: ['id', 'status'], rows: [[6, 'delivered'], [7, 'shipped'], [9, 'cancelled'], [11, 'shipped'], [12, 'processing']], row: ['drop', 'keep', 'drop', 'keep', 'keep'] },
        { arrow: "status IN ('shipped', 'processing')" },
        { title: 'result', cols: ['id', 'status'], rows: [[7, 'shipped'], [11, 'shipped'], [12, 'processing']], result: true }
      ]
    }
  },

  'like': {
    plain: {
      en: '<code>%</code> is a joker that stands for any piece of text. <code>\'%ova\'</code> means “anything at all, and <i>ova</i> at the end”.',
      kk: '<code>%</code> — кез келген мәтін бөлігінің орнын басатын джокер. <code>\'%ova\'</code> «кез келген мәтін, соңында <i>ova</i>» дегенді білдіреді.',
      ru: '<code>%</code> — это джокер, заменяющий любой кусок текста. <code>\'%ova\'</code> значит «что угодно, а в конце <i>ova</i>».'
    },
    mistake: {
      en: 'Using <code>=</code> instead of <code>LIKE</code>: <code>last_name = \'%ova\'</code> searches for the literal text “%ova”.',
      kk: '<code>LIKE</code> орнына <code>=</code> қолдану: <code>last_name = \'%ova\'</code> «%ova» мәтінін сөзбе-сөз іздейді.',
      ru: 'Писать <code>=</code> вместо <code>LIKE</code>: <code>last_name = \'%ova\'</code> ищет буквально текст «%ova».'
    },
    tables: ['customers'],
    quiz: {
      q: { en: 'Which pattern finds names that <b>start</b> with “A”?', kk: 'Қай үлгі «A» әрпінен <b>басталатын</b> есімдерді табады?', ru: 'Какой шаблон найдёт имена, которые <b>начинаются</b> на «A»?' },
      options: ["'%A'", "'A%'", "'_A'"],
      answer: 1,
      explain: { en: '“A” first, then anything: <code>\'A%\'</code>.', kk: 'Алдымен «A», содан кейін кез келген мәтін: <code>\'A%\'</code>.', ru: 'Сначала «A», потом что угодно: <code>\'A%\'</code>.' }
    },
    visual: {
      steps: [
        { title: 'customers', cols: ['last_name'], rows: [['Nurlanova'], ['Seitkali'], ['Petrova'], ['Bekov'], ['Omarova']], row: ['keep', 'drop', 'keep', 'drop', 'keep'] },
        { arrow: "LIKE '%ova'" },
        { title: 'result', cols: ['last_name'], rows: [['Nurlanova'], ['Petrova'], ['Omarova']], result: true }
      ]
    }
  },

  'null': {
    plain: {
      en: '<code>NULL</code> is an empty field on a form: not 0 and not a space — just “nobody filled it in”.',
      kk: '<code>NULL</code> — анкетадағы бос өріс: 0 де емес, бос орын да емес, жай ғана «ешкім толтырмаған».',
      ru: '<code>NULL</code> — пустое поле в анкете: не 0 и не пробел, а просто «никто не заполнил».'
    },
    mistake: {
      en: 'Writing <code>= NULL</code>. It always returns zero rows — use <code>IS NULL</code>.',
      kk: '<code>= NULL</code> деп жазу. Ол әрқашан нөл жол қайтарады — <code>IS NULL</code> қолданыңыз.',
      ru: 'Писать <code>= NULL</code>. Это всегда даёт ноль строк — используйте <code>IS NULL</code>.'
    },
    tables: ['customers'],
    quiz: {
      q: { en: 'Which condition finds customers without an email?', kk: 'Қай шарт email-і жоқ сатып алушыларды табады?', ru: 'Какое условие найдёт покупателей без email?' },
      options: ['email = NULL', 'email IS NULL', "email = ''"],
      answer: 1,
      explain: { en: 'NULL can only be checked with IS NULL / IS NOT NULL.', kk: 'NULL тек IS NULL / IS NOT NULL арқылы тексеріледі.', ru: 'NULL проверяется только через IS NULL / IS NOT NULL.' }
    },
    visual: {
      steps: [
        { title: 'customers', cols: ['first_name', 'email'], rows: [['Aigerim', 'aigerim.n@mail.kz'], ['Madina', null], ['Arman', 'arman.zh@mail.kz'], ['Yerlan', null]], row: ['drop', 'keep', 'drop', 'keep'] },
        { arrow: 'WHERE email IS NULL' },
        { title: 'result', cols: ['first_name', 'email'], rows: [['Madina', null], ['Yerlan', null]], result: true }
      ]
    }
  },

  'aggregates': {
    plain: {
      en: 'Like the total line on a receipt: many items, one final number.',
      kk: 'Чектің соңғы жолы сияқты: тауар көп, ал қорытынды сан біреу.',
      ru: 'Как итоговая строка в чеке: товаров много, а итог — одно число.'
    },
    mistake: {
      en: 'Mixing an ordinary column with an aggregate, like <code>SELECT name, MAX(price)</code>, without understanding which row you get. The next lesson shows the right way — <code>GROUP BY</code>.',
      kk: '<code>SELECT name, MAX(price)</code> сияқты қарапайым баған мен агрегатты араластыру. Дұрыс тәсіл — <code>GROUP BY</code>, оны келесі сабақта көресіз.',
      ru: 'Смешивать обычный столбец с агрегатом, вроде <code>SELECT name, MAX(price)</code>, не понимая, какая строка вернётся. Правильный способ — <code>GROUP BY</code> — в следующем уроке.'
    },
    tables: ['products'],
    quiz: {
      q: { en: 'Which function counts rows?', kk: 'Қай функция жолдарды санайды?', ru: 'Какая функция считает строки?' },
      options: ['SUM', 'COUNT', 'AVG'],
      answer: 1,
      explain: { en: 'COUNT counts, SUM adds up, AVG finds the average.', kk: 'COUNT санайды, SUM қосады, AVG орташа мәнді табады.', ru: 'COUNT считает, SUM складывает, AVG находит среднее.' }
    },
    visual: {
      steps: [
        { title: 'products', cols: ['name', 'stock'], rows: [['Smartphone', 14], ['Laptop', 6], ['Earbuds', 35], ['Cable', 120]], col: ['', 'focus'] },
        { arrow: 'SUM(stock), COUNT(*), MAX(stock)' },
        { title: 'result', cols: ['SUM', 'COUNT', 'MAX'], rows: [[175, 4, 120]], result: true }
      ]
    }
  },

  'group-by': {
    plain: {
      en: 'Like sorting students into piles by group number, then counting each pile.',
      kk: 'Студенттерді топ нөмірі бойынша үйінділерге бөліп, әр үйіндіні санағандай.',
      ru: 'Как разложить студентов по стопкам по номеру группы, а потом пересчитать каждую стопку.'
    },
    mistake: {
      en: 'Selecting a column that is neither in <code>GROUP BY</code> nor inside an aggregate function.',
      kk: '<code>GROUP BY</code> ішінде де, агрегаттық функцияның ішінде де жоқ бағанды таңдау.',
      ru: 'Выбирать столбец, которого нет ни в <code>GROUP BY</code>, ни внутри агрегатной функции.'
    },
    tables: ['customers'],
    quiz: {
      q: { en: '<code>SELECT city, COUNT(*) FROM customers GROUP BY city</code> returns one row for each…', kk: '<code>SELECT city, COUNT(*) FROM customers GROUP BY city</code> әр … үшін бір жол қайтарады.', ru: '<code>SELECT city, COUNT(*) FROM customers GROUP BY city</code> вернёт по одной строке на каждый…' },
      options: [{ en: 'customer', kk: 'сатып алушы', ru: 'покупателя' }, { en: 'city', kk: 'қала', ru: 'город' }, { en: 'table', kk: 'кесте', ru: 'таблицу' }],
      answer: 1,
      explain: { en: 'Each group (each city) collapses into one row.', kk: 'Әр топ (әр қала) бір жолға жиналады.', ru: 'Каждая группа (каждый город) сворачивается в одну строку.' }
    },
    visual: {
      steps: [
        { title: 'customers', cols: ['first_name', 'city'], rows: [['Aigerim', 'Almaty'], ['Daniyar', 'Astana'], ['Madina', 'Almaty'], ['Timur', 'Astana'], ['Dana', 'Almaty']], row: ['g1', 'g2', 'g1', 'g2', 'g1'] },
        { arrow: 'GROUP BY city' },
        { title: 'result', cols: ['city', 'COUNT(*)'], rows: [['Almaty', 3], ['Astana', 2]], row: ['g1', 'g2'], result: true }
      ]
    }
  },

  'having': {
    plain: {
      en: '<code>WHERE</code> decides which students go into the piles. <code>HAVING</code> throws away whole piles that are too small.',
      kk: '<code>WHERE</code> қай студенттер үйінділерге түсетінін шешеді. <code>HAVING</code> тым кішкентай үйінділерді толығымен алып тастайды.',
      ru: '<code>WHERE</code> решает, какие студенты попадут в стопки. <code>HAVING</code> выбрасывает целые стопки, если они слишком маленькие.'
    },
    mistake: {
      en: 'Putting an aggregate in <code>WHERE</code>: <code>WHERE COUNT(*) &gt; 2</code> is an error — it belongs in <code>HAVING</code>.',
      kk: 'Агрегатты <code>WHERE</code> ішіне жазу: <code>WHERE COUNT(*) &gt; 2</code> — қате, оның орны <code>HAVING</code> ішінде.',
      ru: 'Писать агрегат в <code>WHERE</code>: <code>WHERE COUNT(*) &gt; 2</code> — ошибка, его место в <code>HAVING</code>.'
    },
    tables: ['products'],
    quiz: {
      q: { en: 'Where can you write the condition <code>COUNT(*) &gt;= 3</code>?', kk: '<code>COUNT(*) &gt;= 3</code> шартын қай жерге жазуға болады?', ru: 'Куда можно записать условие <code>COUNT(*) &gt;= 3</code>?' },
      options: ['WHERE', 'HAVING', 'FROM'],
      answer: 1,
      explain: { en: 'Conditions on aggregates go in HAVING, after GROUP BY.', kk: 'Агрегаттарға қойылатын шарттар GROUP BY-дан кейін HAVING ішіне жазылады.', ru: 'Условия на агрегаты пишут в HAVING, после GROUP BY.' }
    },
    visual: {
      steps: [
        { title: 'GROUP BY city', cols: ['city', 'COUNT(*)'], rows: [['Almaty', 4], ['Astana', 3], ['Shymkent', 2], ['Karaganda', 2], ['Aktobe', 1]], row: ['keep', 'keep', 'drop', 'drop', 'drop'] },
        { arrow: 'HAVING COUNT(*) >= 3' },
        { title: 'result', cols: ['city', 'COUNT(*)'], rows: [['Almaty', 4], ['Astana', 3]], result: true }
      ]
    }
  },

  'inner-join': {
    plain: {
      en: 'Like matching a list of orders with the address book by customer number to find out <i>who</i> placed each order.',
      kk: 'Тапсырыстар тізімін сатып алушы нөмірі бойынша мекенжай кітапшасымен салыстырып, тапсырысты <i>кім</i> бергенін анықтағандай.',
      ru: 'Как сверить список заказов с адресной книгой по номеру клиента, чтобы узнать, <i>кто</i> сделал каждый заказ.'
    },
    mistake: {
      en: 'Joining on the wrong columns, e.g. <code>o.id = c.id</code> instead of <code>o.customer_id = c.id</code>.',
      kk: 'Қате бағандар бойынша біріктіру, мысалы <code>o.customer_id = c.id</code> орнына <code>o.id = c.id</code>.',
      ru: 'Соединять не по тем столбцам: например, <code>o.id = c.id</code> вместо <code>o.customer_id = c.id</code>.'
    },
    tables: ['orders', 'customers'],
    quiz: {
      q: { en: 'Which column of <code>orders</code> points to <code>customers</code>?', kk: '<code>orders</code> кестесінің қай бағаны <code>customers</code> кестесіне сілтейді?', ru: 'Какой столбец таблицы <code>orders</code> ссылается на <code>customers</code>?' },
      options: ['id', 'customer_id', 'status'],
      answer: 1,
      explain: { en: 'customer_id stores the id of the customer — this is the foreign key.', kk: 'customer_id сатып алушының id мәнін сақтайды — бұл сыртқы кілт.', ru: 'customer_id хранит id покупателя — это и есть внешний ключ.' }
    },
    visual: {
      steps: [
        { stack: [
          { title: 'orders', cols: ['id', 'customer_id'], rows: [[1, 1], [2, 2], [3, 1]], cell: { '0,1': 'g1', '1,1': 'g2', '2,1': 'g1' } },
          { title: 'customers', cols: ['id', 'first_name'], rows: [[1, 'Aigerim'], [2, 'Daniyar']], cell: { '0,0': 'g1', '1,0': 'g2' } }
        ] },
        { arrow: 'ON o.customer_id = c.id' },
        { title: 'result', cols: ['order', 'first_name'], rows: [[1, 'Aigerim'], [2, 'Daniyar'], [3, 'Aigerim']], row: ['g1', 'g2', 'g1'], result: true }
      ]
    }
  },

  'left-join': {
    plain: {
      en: 'The left table is the class register: everyone stays on it, even those with no marks yet — their marks are simply empty (<code>NULL</code>).',
      kk: 'Сол жақ кесте — сынып журналы: бағасы әлі жоқтар да тізімде қалады, олардың бағасы жай ғана бос (<code>NULL</code>).',
      ru: 'Левая таблица — это классный журнал: в нём остаются все, даже те, у кого ещё нет оценок — их оценки просто пустые (<code>NULL</code>).'
    },
    mistake: {
      en: 'Swapping the tables: <code>FROM orders LEFT JOIN customers</code> keeps all <i>orders</i>, not all customers.',
      kk: 'Кестелердің орнын ауыстыру: <code>FROM orders LEFT JOIN customers</code> барлық сатып алушыны емес, барлық <i>тапсырысты</i> сақтайды.',
      ru: 'Перепутать таблицы: <code>FROM orders LEFT JOIN customers</code> сохранит все <i>заказы</i>, а не всех покупателей.'
    },
    tables: ['customers', 'orders'],
    quiz: {
      q: { en: 'What appears in the right table\'s columns when there is no match?', kk: 'Жұбы табылмаса, оң жақ кестенің бағандарында не шығады?', ru: 'Что окажется в столбцах правой таблицы, если пары нет?' },
      options: ['0', 'NULL', { en: 'The row is removed', kk: 'Жол жойылады', ru: 'Строка удаляется' }],
      answer: 1,
      explain: { en: 'LEFT JOIN keeps the row and fills the missing side with NULL.', kk: 'LEFT JOIN жолды сақтап, жетіспейтін жағын NULL мәнімен толтырады.', ru: 'LEFT JOIN сохраняет строку и заполняет недостающую часть значением NULL.' }
    },
    visual: {
      steps: [
        { stack: [
          { title: 'customers', cols: ['id', 'first_name'], rows: [[1, 'Aigerim'], [3, 'Madina'], [6, 'Timur']], cell: { '0,0': 'g1', '2,0': 'g2' } },
          { title: 'orders', cols: ['id', 'customer_id'], rows: [[1, 1], [6, 6]], cell: { '0,1': 'g1', '1,1': 'g2' } }
        ] },
        { arrow: 'LEFT JOIN' },
        { title: 'result', cols: ['first_name', 'order_id'], rows: [['Aigerim', 1], ['Madina', null], ['Timur', 6]], row: ['', 'focus', ''] },
        { arrow: 'WHERE o.id IS NULL' },
        { title: 'result', cols: ['first_name', 'order_id'], rows: [['Madina', null]], result: true }
      ]
    }
  },

  'join-aggregate': {
    plain: {
      en: 'First gather all the pieces into one big table with <code>JOIN</code>, then sort it into piles with <code>GROUP BY</code> and count.',
      kk: 'Алдымен <code>JOIN</code> арқылы барлық бөліктерді бір үлкен кестеге жинаңыз, содан кейін <code>GROUP BY</code> арқылы топтап, санаңыз.',
      ru: 'Сначала соберите все кусочки в одну большую таблицу через <code>JOIN</code>, потом разложите по стопкам через <code>GROUP BY</code> и посчитайте.'
    },
    mistake: {
      en: 'Missing one link in the chain of tables: <code>order_items</code> knows nothing about categories without <code>products</code>.',
      kk: 'Кестелер тізбегінде бір буынды өткізіп алу: <code>products</code> кестесінсіз <code>order_items</code> санаттар туралы ештеңе білмейді.',
      ru: 'Пропустить звено в цепочке таблиц: без <code>products</code> таблица <code>order_items</code> ничего не знает о категориях.'
    },
    tables: ['order_items', 'products', 'categories'],
    quiz: {
      q: { en: 'How many JOINs are needed to link three tables in a chain?', kk: 'Үш кестені тізбекпен байланыстыру үшін неше JOIN керек?', ru: 'Сколько JOIN нужно, чтобы связать цепочкой три таблицы?' },
      options: ['1', '2', '3'],
      answer: 1,
      explain: { en: 'Each JOIN adds one more table: 1 table + 2 JOINs = 3 tables.', kk: 'Әр JOIN тағы бір кесте қосады: 1 кесте + 2 JOIN = 3 кесте.', ru: 'Каждый JOIN добавляет одну таблицу: 1 таблица + 2 JOIN = 3 таблицы.' }
    },
    visual: {
      steps: [
        { title: 'JOIN', cols: ['category', 'quantity'], rows: [['Electronics', 1], ['Books', 1], ['Electronics', 2], ['Books', 2], ['Electronics', 3]], row: ['g1', 'g2', 'g1', 'g2', 'g1'] },
        { arrow: 'GROUP BY + SUM(quantity)' },
        { title: 'result', cols: ['category', 'sold'], rows: [['Electronics', 6], ['Books', 3]], row: ['g1', 'g2'], result: true }
      ]
    }
  },

  'subquery': {
    plain: {
      en: 'A question inside a question: first find the average price, then compare every product with it.',
      kk: 'Сұрақ ішіндегі сұрақ: алдымен орташа бағаны табыңыз, содан кейін әр тауарды онымен салыстырыңыз.',
      ru: 'Вопрос внутри вопроса: сначала узнаём среднюю цену, потом сравниваем с ней каждый товар.'
    },
    mistake: {
      en: 'Forgetting the parentheses around the subquery.',
      kk: 'Ішкі сұраныстың айналасына жақша қоюды ұмыту.',
      ru: 'Забыть скобки вокруг подзапроса.'
    },
    tables: ['products'],
    quiz: {
      q: { en: 'What does the inner query <code>(SELECT AVG(price) FROM products)</code> return?', kk: '<code>(SELECT AVG(price) FROM products)</code> ішкі сұранысы не қайтарады?', ru: 'Что вернёт внутренний запрос <code>(SELECT AVG(price) FROM products)</code>?' },
      options: [{ en: 'One number', kk: 'Бір сан', ru: 'Одно число' }, { en: 'A list of products', kk: 'Тауарлар тізімі', ru: 'Список товаров' }, { en: 'Nothing', kk: 'Ештеңе', ru: 'Ничего' }],
      answer: 0,
      explain: { en: 'AVG turns all prices into one value, which the outer query then uses.', kk: 'AVG барлық бағаны бір мәнге айналдырады, оны сыртқы сұраныс пайдаланады.', ru: 'AVG превращает все цены в одно значение, которое потом использует внешний запрос.' }
    },
    visual: {
      steps: [
        { title: '(SELECT AVG(price))', cols: ['AVG(price)'], rows: [[56896.25]], col: ['focus'] },
        { arrow: 'price > 56896.25' },
        { title: 'products', cols: ['name', 'price'], rows: [['Laptop', 429990], ['Smartphone', 189990], ['Watch', 59990], ['Jacket', 54990], ['Cable', 3490]], row: ['keep', 'keep', 'keep', 'drop', 'drop'], result: true }
      ]
    }
  },

  'insert': {
    plain: {
      en: 'Like adding a new line at the bottom of a spreadsheet.',
      kk: 'Excel парағының соңына жаңа жол қосқандай.',
      ru: 'Как дописать новую строку в конец таблицы Excel.'
    },
    mistake: {
      en: 'The number of values does not match the number of columns in the brackets.',
      kk: 'Мәндер саны жақшадағы бағандар санына сәйкес келмейді.',
      ru: 'Количество значений не совпадает с количеством столбцов в скобках.'
    },
    tables: ['categories'],
    quiz: {
      q: { en: 'Which keyword comes right before the list of new values?', kk: 'Жаңа мәндер тізімінің алдында қай кілт сөз тұрады?', ru: 'Какое слово стоит прямо перед списком новых значений?' },
      options: ['VALUES', 'SET', 'WHERE'],
      answer: 0,
      explain: { en: 'INSERT INTO table (columns) VALUES (values).', kk: 'INSERT INTO кесте (бағандар) VALUES (мәндер).', ru: 'INSERT INTO таблица (столбцы) VALUES (значения).' }
    },
    visual: {
      steps: [
        { title: 'categories', cols: ['id', 'name'], rows: [[4, 'Home'], [5, 'Sports']] },
        { arrow: "INSERT … VALUES (6, 'Toys')" },
        { title: 'categories', cols: ['id', 'name'], rows: [[4, 'Home'], [5, 'Sports'], [6, 'Toys']], row: ['', '', 'new'], result: true }
      ]
    }
  },

  'update': {
    plain: {
      en: 'Like “find and replace”, but only in the rows you picked with <code>WHERE</code>.',
      kk: '«Табу және ауыстыру» сияқты, бірақ тек <code>WHERE</code> арқылы таңдалған жолдарда.',
      ru: 'Как «найти и заменить», но только в строках, которые вы выбрали через <code>WHERE</code>.'
    },
    mistake: {
      en: 'Forgetting <code>WHERE</code>: every row of the table changes.',
      kk: '<code>WHERE</code> сөзін ұмыту: кестенің барлық жолы өзгереді.',
      ru: 'Забыть <code>WHERE</code>: изменятся все строки таблицы.'
    },
    tables: ['products'],
    quiz: {
      q: { en: 'What happens after <code>UPDATE products SET price = 0;</code>?', kk: '<code>UPDATE products SET price = 0;</code> орындалғаннан кейін не болады?', ru: 'Что произойдёт после <code>UPDATE products SET price = 0;</code>?' },
      options: [{ en: 'Only the first product changes', kk: 'Тек бірінші тауар өзгереді', ru: 'Изменится только первый товар' }, { en: 'Every product becomes free', kk: 'Барлық тауар тегін болады', ru: 'Все товары станут бесплатными' }, { en: 'Nothing', kk: 'Ештеңе', ru: 'Ничего' }],
      answer: 1,
      explain: { en: 'Without WHERE, UPDATE applies to every row.', kk: 'WHERE болмаса, UPDATE барлық жолға қолданылады.', ru: 'Без WHERE UPDATE применяется ко всем строкам.' }
    },
    visual: {
      steps: [
        { title: 'products', cols: ['name', 'category_id', 'price'], rows: [['The Path of Abai', 2, 7990], ['Clean Code', 2, 12490], ['Yoga Mat', 5, 9990]], row: ['focus', 'focus', ''] },
        { arrow: 'SET price = price + 1000 WHERE category_id = 2' },
        { title: 'products', cols: ['name', 'category_id', 'price'], rows: [['The Path of Abai', 2, 8990], ['Clean Code', 2, 13490], ['Yoga Mat', 5, 9990]], cell: { '0,2': 'chg', '1,2': 'chg' }, result: true }
      ]
    }
  },

  'delete': {
    plain: {
      en: 'Like crossing lines out of a list — except a real database has no “undo” button.',
      kk: 'Тізімнен жолдарды сызып тастағандай, бірақ нағыз дерекқорда «болдырмау» батырмасы жоқ.',
      ru: 'Как вычеркнуть строки из списка — только в настоящей базе нет кнопки «отменить».'
    },
    mistake: {
      en: 'Running <code>DELETE</code> without <code>WHERE</code> and emptying the whole table.',
      kk: '<code>WHERE</code> жоқ <code>DELETE</code> орындап, бүкіл кестені босатып алу.',
      ru: 'Выполнить <code>DELETE</code> без <code>WHERE</code> и очистить всю таблицу.'
    },
    tables: ['orders'],
    quiz: {
      q: { en: 'What is the safest thing to run before a <code>DELETE</code>?', kk: '<code>DELETE</code> алдында не орындаған ең қауіпсіз?', ru: 'Что безопаснее всего выполнить перед <code>DELETE</code>?' },
      options: [{ en: 'A SELECT with the same WHERE', kk: 'Дәл сол WHERE бар SELECT', ru: 'SELECT с тем же WHERE' }, 'DROP TABLE', 'UPDATE'],
      answer: 0,
      explain: { en: 'SELECT shows exactly which rows the DELETE would remove.', kk: 'SELECT DELETE қай жолдарды жоятынын дәл көрсетеді.', ru: 'SELECT покажет, какие именно строки удалит DELETE.' }
    },
    visual: {
      steps: [
        { title: 'orders', cols: ['id', 'status'], rows: [[3, 'delivered'], [4, 'cancelled'], [5, 'delivered'], [9, 'cancelled']], row: ['', 'drop', '', 'drop'] },
        { arrow: "DELETE … WHERE status = 'cancelled'" },
        { title: 'orders', cols: ['id', 'status'], rows: [[3, 'delivered'], [5, 'delivered']], result: true }
      ]
    }
  }
};

/* Attach extras to the lessons so the rest of the app sees one object. */
Keste.LESSONS.forEach(function (l) {
  const x = Keste.LESSON_EXTRAS[l.id];
  if (x) Object.keys(x).forEach(function (k) { l[k] = x[k]; });
});
