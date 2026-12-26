/*
 * Plain-language version of the course for complete beginners.
 * Overrides titles, theory, tasks and hints from lessons.js / lesson-extras.js.
 * Solutions and answer checking stay in lessons.js.
 */
(function () {
  'use strict';
  const K = window.Keste;

  function T(en, kk, ru) { return { en: en, kk: kk, ru: ru }; }
  function ex(sql) {
    return '<pre data-sql>' + sql.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') + '</pre>';
  }

  const MODULES = {
    m1: T('Show a table', 'Кестені көрсету', 'Показать таблицу'),
    m2: T('Pick the rows you need', 'Керек жолдарды таңдау', 'Выбрать нужное'),
    m3: T('Count things', 'Санау', 'Посчитать'),
    m4: T('Put tables together', 'Кестелерді қосу', 'Склеить таблицы'),
    m5: T('Tricky questions and changes', 'Күрделі сұрақ және өзгерту', 'Вопрос в вопросе и правка данных')
  };
  K.MODULES.forEach(function (m) { m.title = MODULES[m.id]; });

  const E = {
    all: ex('SELECT * FROM products;'),
    cols: ex('SELECT name, price FROM products;'),
    alias: ex('SELECT name AS product FROM products;'),
    distinct: ex('SELECT DISTINCT status FROM orders;'),
    sort: ex('SELECT name, stock\nFROM products\nORDER BY stock DESC;'),
    limit: ex('SELECT name, stock\nFROM products\nORDER BY stock DESC\nLIMIT 5;'),
    whereN: ex('SELECT name, price\nFROM products\nWHERE price > 50000;'),
    whereT: ex("SELECT first_name, city\nFROM customers\nWHERE city = 'Almaty';"),
    and: ex('SELECT name, price, stock\nFROM products\nWHERE price < 10000 AND stock > 20;'),
    or: ex("SELECT first_name, city\nFROM customers\nWHERE city = 'Astana' OR city = 'Aktobe';"),
    in: ex("SELECT first_name, city\nFROM customers\nWHERE city IN ('Astana', 'Shymkent');"),
    between: ex('SELECT name, price\nFROM products\nWHERE price BETWEEN 10000 AND 30000;'),
    like: ex("SELECT name\nFROM products\nWHERE name LIKE '%Smart%';"),
    likeA: ex("SELECT first_name\nFROM customers\nWHERE first_name LIKE 'A%';"),
    notnull: ex('SELECT first_name, email\nFROM customers\nWHERE email IS NOT NULL;'),
    count: ex('SELECT COUNT(*) FROM products;'),
    aggr: ex('SELECT MIN(price), MAX(price), AVG(price)\nFROM products;'),
    group: ex('SELECT status, COUNT(*)\nFROM orders\nGROUP BY status;'),
    having: ex('SELECT city, COUNT(*)\nFROM customers\nGROUP BY city\nHAVING COUNT(*) >= 3;'),
    join: ex('SELECT products.name, categories.name\nFROM products\nJOIN categories ON products.category_id = categories.id;'),
    joinS: ex('SELECT p.name, c.name\nFROM products AS p\nJOIN categories AS c ON p.category_id = c.id;'),
    left: ex('SELECT c.first_name, o.id\nFROM customers AS c\nLEFT JOIN orders AS o ON o.customer_id = c.id;'),
    joinSum: ex('SELECT p.name, SUM(oi.quantity)\nFROM order_items AS oi\nJOIN products AS p ON p.id = oi.product_id\nGROUP BY p.name;'),
    sub1: ex('SELECT MIN(price) FROM products;'),
    sub2: ex('SELECT name, price\nFROM products\nWHERE price = (SELECT MIN(price) FROM products);'),
    ins: ex("INSERT INTO products (id, name, category_id, price, stock)\nVALUES (17, 'Backpack', 3, 15000, 10);\n\nSELECT * FROM products WHERE id = 17;"),
    upd: ex('UPDATE products\nSET stock = 50\nWHERE id = 15;\n\nSELECT name, stock FROM products WHERE id = 15;'),
    del: ex('DELETE FROM products\nWHERE stock = 0;\n\nSELECT name, stock FROM products;')
  };

  const S = {
    'select-all': {
      title: T('Show the whole table: SELECT', 'Бүкіл кестені көрсету: SELECT', 'Показать всю таблицу: SELECT'),
      plain: T(
        'A database is a set of tables, like sheets in Excel. SQL is the language you use to ask them questions. The simplest question is “show me everything”.',
        'Дерекқор — Excel парақтары сияқты кестелер жиыны. SQL — сол кестелерге сұрақ қоятын тіл. Ең оңай сұрақ: «бәрін көрсет».',
        'База данных — это набор таблиц, как листы в Excel. SQL — язык, на котором таблицам задают вопросы. Самый простой вопрос: «покажи всё».'),
      theory: T(
        `<p>A question written in SQL is called a <b>query</b>. Read this one word by word, then press the button:</p>${E.all}<p>The star <code>*</code> means “every column”. After <code>FROM</code> you write the name of the table.</p><p>Capital or small letters don’t matter: <code>select</code> works too.</p>`,
        `<p>SQL тілінде жазылған сұрақ <b>сұраныс</b> деп аталады. Мынаны сөзбе-сөз оқып, батырманы басыңыз:</p>${E.all}<p>Жұлдызша <code>*</code> — «барлық баған». <code>FROM</code> сөзінен кейін кестенің атын жазамыз.</p><p>Бас әріп пен кіші әріптің айырмасы жоқ: <code>select</code> деп жазса да болады.</p>`,
        `<p>Вопрос на языке SQL называется <b>запрос</b>. Прочитай его по словам и нажми кнопку:</p>${E.all}<p>Звёздочка <code>*</code> значит «все столбцы». После <code>FROM</code> пишем имя таблицы.</p><p>Большие или маленькие буквы — неважно: <code>select</code> тоже сработает.</p>`),
      task: T('Show the whole <code>customers</code> table.', '<code>customers</code> кестесін толық көрсетіңіз.', 'Покажи всю таблицу <code>customers</code> (покупатели).'),
      hint: T('It is the same query as in the example, only the table is different: <code>customers</code> instead of <code>products</code>.', 'Мысалдағы сұраныстың дәл өзі, тек кестесі басқа: <code>products</code> орнына <code>customers</code>.', 'Это тот же запрос, что в примере, только таблица другая: <code>customers</code> вместо <code>products</code>.'),
      mistake: T('Forgetting <code>FROM</code>. Then the database doesn’t know which table you mean.', '<code>FROM</code> сөзін ұмыту. Онда дерекқор қай кесте екенін білмейді.', 'Забыть <code>FROM</code>. Тогда база не знает, о какой таблице речь.')
    },
    'select-columns': {
      title: T('Show only some columns', 'Керек бағандарды ғана көрсету', 'Показать только нужные столбцы'),
      plain: T('You don’t need the whole table to find out prices. Names and prices are enough, so ask only for them.', 'Бағаны білу үшін бүкіл кесте керек емес. Атауы мен бағасы жетеді, соларды ғана сұраймыз.', 'Чтобы узнать цены, вся таблица не нужна. Хватит названия и цены — их и попросим.'),
      theory: T(
        `<p>Instead of the star, write the names of the columns. Put a comma between them:</p>${E.cols}<p>Columns appear in the order you write them.</p><p>You can rename a column in the answer with <code>AS</code>. The table itself does not change:</p>${E.alias}`,
        `<p>Жұлдызшаның орнына бағандардың атын жазыңыз. Арасына үтір қойыңыз:</p>${E.cols}<p>Бағандар сіз жазған ретпен шығады.</p><p><code>AS</code> арқылы жауаптағы бағанға басқа ат беруге болады. Кестенің өзі өзгермейді:</p>${E.alias}`,
        `<p>Вместо звёздочки напиши имена столбцов. Между ними ставь запятую:</p>${E.cols}<p>Столбцы появятся в том порядке, в каком ты их написал.</p><p>Столбец в ответе можно переименовать словом <code>AS</code>. Сама таблица не изменится:</p>${E.alias}`),
      task: T('Show three columns from <code>customers</code>: first name (<code>first_name</code>), last name (<code>last_name</code>) and city (<code>city</code>).', '<code>customers</code> кестесінен үш баған көрсетіңіз: аты (<code>first_name</code>), тегі (<code>last_name</code>) және қаласы (<code>city</code>).', 'Покажи три столбца из <code>customers</code>: имя (<code>first_name</code>), фамилию (<code>last_name</code>) и город (<code>city</code>).'),
      hint: T('<code>SELECT</code>, then three names with commas, then <code>FROM customers</code>. No comma after the last name.', '<code>SELECT</code>, үтірмен үш баған аты, содан кейін <code>FROM customers</code>. Соңғы аттан кейін үтір қойылмайды.', '<code>SELECT</code>, потом три имени через запятую, потом <code>FROM customers</code>. После последнего имени запятая не нужна.'),
      mistake: T('A missing comma. <code>first_name last_name</code> gives one column instead of two.', 'Үтірді ұмыту. <code>first_name last_name</code> екі емес, бір баған береді.', 'Пропустить запятую. <code>first_name last_name</code> даст один столбец вместо двух.')
    },
    'distinct': {
      title: T('Remove repeats: DISTINCT', 'Қайталанғанын алып тастау: DISTINCT', 'Убрать повторы: DISTINCT'),
      plain: T('Ask everyone in class what city they were born in: “Almaty, Almaty, Astana, Almaty…”. In a list of cities each one is needed only once.', 'Сыныптағы бәрінен қай қалада туғанын сұраңыз: «Алматы, Алматы, Астана, Алматы…». Қалалар тізімінде әрқайсысы бір рет керек.', 'Спроси у всего класса, кто в каком городе родился: «Алматы, Алматы, Астана, Алматы…». В списке городов каждый нужен только один раз.'),
      theory: T(
        `<p>Write <code>DISTINCT</code> right after <code>SELECT</code>, and repeated rows disappear:</p>${E.distinct}<p>There are 14 orders in the table but only four different statuses.</p>`,
        `<p><code>SELECT</code> сөзінен кейін бірден <code>DISTINCT</code> жазыңыз, сонда қайталанған жолдар жоғалады:</p>${E.distinct}<p>Кестеде 14 тапсырыс бар, ал әртүрлі мәртебе төртеу ғана.</p>`,
        `<p>Напиши <code>DISTINCT</code> сразу после <code>SELECT</code>, и повторы исчезнут:</p>${E.distinct}<p>Заказов в таблице 14, а разных статусов всего четыре.</p>`),
      task: T('What cities do the customers live in? Show each <code>city</code> once.', 'Сатып алушылар қай қалаларда тұрады? Әр қаланы (<code>city</code>) бір рет көрсетіңіз.', 'В каких городах живут покупатели? Покажи каждый город (<code>city</code>) один раз.'),
      hint: T('<code>SELECT DISTINCT</code>, then the column <code>city</code>, then the table <code>customers</code>.', '<code>SELECT DISTINCT</code>, содан кейін <code>city</code> бағаны, содан кейін <code>customers</code> кестесі.', '<code>SELECT DISTINCT</code>, потом столбец <code>city</code>, потом таблица <code>customers</code>.')
    },
    'order-limit': {
      title: T('Sort and take the first ones: ORDER BY, LIMIT', 'Реттеп, алғашқыларын алу: ORDER BY, LIMIT', 'Расставить по порядку: ORDER BY, LIMIT'),
      plain: T('In an online shop you press “most expensive first” and look only at the top of the list. Here it is the same.', 'Интернет-дүкенде «алдымен қымбаты» дегенді басып, тізімнің басын ғана қарайсыз. Мұнда да солай.', 'В интернет-магазине ты нажимаешь «сначала дорогие» и смотришь только верх списка. Здесь то же самое.'),
      theory: T(
        `<p><code>ORDER BY</code> puts rows in order. <code>DESC</code> means “big numbers first”:</p>${E.sort}<p>Without <code>DESC</code> small numbers go first.</p><p><code>LIMIT 5</code> keeps only the first five rows. It is always written last:</p>${E.limit}`,
        `<p><code>ORDER BY</code> жолдарды ретке қояды. <code>DESC</code> — «алдымен үлкені»:</p>${E.sort}<p><code>DESC</code> жазылмаса, алдымен кіші сандар шығады.</p><p><code>LIMIT 5</code> алғашқы бес жолды ғана қалдырады. Ол әрқашан ең соңында жазылады:</p>${E.limit}`,
        `<p><code>ORDER BY</code> расставляет строки по порядку. <code>DESC</code> значит «сначала большие»:</p>${E.sort}<p>Без <code>DESC</code> первыми идут маленькие числа.</p><p><code>LIMIT 5</code> оставляет только первые пять строк. Его всегда пишут в самом конце:</p>${E.limit}`),
      task: T('Find the three most expensive products. Show <code>name</code> and <code>price</code>, the most expensive first.', 'Ең қымбат үш тауарды табыңыз. <code>name</code> мен <code>price</code> бағандарын көрсетіңіз, ең қымбаты бірінші тұрсын.', 'Найди три самых дорогих товара. Покажи название (<code>name</code>) и цену (<code>price</code>), самый дорогой — первым.'),
      hint: T('Sort by price: <code>ORDER BY price DESC</code>. Then <code>LIMIT 3</code>.', 'Баға бойынша реттеңіз: <code>ORDER BY price DESC</code>. Содан кейін <code>LIMIT 3</code>.', 'Расставь по цене: <code>ORDER BY price DESC</code>. Потом <code>LIMIT 3</code>.'),
      mistake: T('Writing <code>LIMIT</code> before <code>ORDER BY</code>. First sort, then cut.', '<code>LIMIT</code> сөзін <code>ORDER BY</code> алдында жазу. Алдымен реттейміз, сосын кесеміз.', 'Написать <code>LIMIT</code> раньше <code>ORDER BY</code>. Сначала расставляем, потом отрезаем.')
    },
    'where': {
      title: T('Only the rows you need: WHERE', 'Тек керек жолдар: WHERE', 'Только нужные строки: WHERE'),
      theory: T(
        `<p>After <code>WHERE</code> you write a condition. Rows that fit stay, the others are hidden:</p>${E.whereN}<p>You can compare with <code>=</code> (equal), <code>&lt;</code> (less), <code>&gt;</code> (greater) and <code>&lt;&gt;</code> (not equal).</p><p>Numbers are written as they are. Words go in single quotes:</p>${E.whereT}`,
        `<p><code>WHERE</code> сөзінен кейін шарт жазылады. Шартқа сай жолдар қалады, басқалары көрсетілмейді:</p>${E.whereN}<p>Салыстыру белгілері: <code>=</code> (тең), <code>&lt;</code> (кіші), <code>&gt;</code> (үлкен), <code>&lt;&gt;</code> (тең емес).</p><p>Сандар сол күйінде жазылады. Сөздер бір тырнақшаға алынады:</p>${E.whereT}`,
        `<p>После <code>WHERE</code> пишем условие. Подходящие строки остаются, остальные не показываются:</p>${E.whereN}<p>Сравнивать можно так: <code>=</code> (равно), <code>&lt;</code> (меньше), <code>&gt;</code> (больше), <code>&lt;&gt;</code> (не равно).</p><p>Числа пишем как есть. Слова берём в одинарные кавычки:</p>${E.whereT}`),
      plain: T('<code>WHERE</code> is a sieve. Rows that fit the condition go through, the rest stay behind.', '<code>WHERE</code> — елеуіш. Шартқа сай жолдар өтеді, қалғаны елеуіште қалады.', '<code>WHERE</code> — это сито. Подходящие строки проходят, остальные застревают.'),
      task: T('Find products cheaper than 10,000 tenge. Show <code>name</code> and <code>price</code>.', '10 000 теңгеден арзан тауарларды табыңыз. <code>name</code> мен <code>price</code> бағандарын көрсетіңіз.', 'Найди товары дешевле 10 000 тенге. Покажи название (<code>name</code>) и цену (<code>price</code>).'),
      hint: T('The condition is <code>price &lt; 10000</code>. Write the number without spaces.', 'Шарты: <code>price &lt; 10000</code>. Санды бос орынсыз жазыңыз.', 'Условие такое: <code>price &lt; 10000</code>. Число пиши без пробелов.'),
      mistake: T('A word without quotes: <code>city = Almaty</code>. Correct: <code>city = \'Almaty\'</code>.', 'Сөзді тырнақшасыз жазу: <code>city = Almaty</code>. Дұрысы: <code>city = \'Almaty\'</code>.', 'Слово без кавычек: <code>city = Almaty</code>. Правильно: <code>city = \'Almaty\'</code>.')
    },
    'and-or': {
      title: T('Two conditions: AND, OR', 'Екі шарт: AND, OR', 'Сразу два условия: AND, OR'),
      plain: T('“I want it cheap <b>and</b> in stock”: both must be true. “Tea <b>or</b> juice”: one is enough.', '«Арзан <b>әрі</b> қоймада болсын» — екеуі де орындалуы керек. «Шай <b>не</b> шырын» — біреуі жетеді.', '«Хочу дешёвое <b>и</b> чтобы было на складе» — нужны оба условия. «Чай <b>или</b> сок» — хватит одного.'),
      theory: T(
        `<p><code>AND</code>: both conditions must be true.</p>${E.and}<p><code>OR</code>: one true condition is enough.</p>${E.or}<p>If you use both in one query, add brackets, as in maths. The part in brackets is checked first.</p>`,
        `<p><code>AND</code> — екі шарт та орындалуы керек.</p>${E.and}<p><code>OR</code> — бір шарт орындалса жетеді.</p>${E.or}<p>Екеуі бір сұраныста кездессе, математикадағыдай жақша қойыңыз. Алдымен жақшаның іші тексеріледі.</p>`,
        `<p><code>AND</code> — «и»: должны выполниться оба условия.</p>${E.and}<p><code>OR</code> — «или»: хватит одного.</p>${E.or}<p>Если в запросе есть и то и другое, ставь скобки, как в математике. Сначала проверяется то, что в скобках.</p>`),
      task: T('Electronics is category number 1. Find electronics with more than 10 pieces in stock. Show <code>name</code>, <code>price</code> and <code>stock</code>.', 'Электроника — 1-санат. Қоймада 10 данадан көп электрониканы табыңыз. <code>name</code>, <code>price</code>, <code>stock</code> бағандарын көрсетіңіз.', 'Электроника — это категория номер 1. Найди электронику, которой на складе больше 10 штук. Покажи <code>name</code>, <code>price</code> и <code>stock</code>.'),
      hint: T('Two conditions: <code>category_id = 1</code> and <code>stock &gt; 10</code>. Put <code>AND</code> between them.', 'Екі шарт: <code>category_id = 1</code> және <code>stock &gt; 10</code>. Арасына <code>AND</code> қойыңыз.', 'Условий два: <code>category_id = 1</code> и <code>stock &gt; 10</code>. Поставь между ними <code>AND</code>.')
    },
    'in-between': {
      title: T('From a list or a range: IN, BETWEEN', 'Тізімнен немесе аралықтан: IN, BETWEEN', 'Из списка или от и до: IN, BETWEEN'),
      theory: T(
        `<p><code>IN</code> checks whether the value is in your list. It is shorter than writing <code>OR</code> many times:</p>${E.in}<p><code>BETWEEN … AND …</code> means “from … to …”. Both ends count:</p>${E.between}`,
        `<p><code>IN</code> мән сіздің тізіміңізде бар-жоғын тексереді. Бұл <code>OR</code> сөзін бірнеше рет жазғаннан қысқа:</p>${E.in}<p><code>BETWEEN … AND …</code> — «…-дан …-ға дейін». Екі шеті де кіреді:</p>${E.between}`,
        `<p><code>IN</code> проверяет, есть ли значение в твоём списке. Это короче, чем много раз писать <code>OR</code>:</p>${E.in}<p><code>BETWEEN … AND …</code> значит «от … до …». Оба края тоже подходят:</p>${E.between}`),
      task: T('Show all columns of orders that are on the way (<code>shipped</code>) or being packed (<code>processing</code>). Look at the <code>status</code> column.', 'Жолдағы (<code>shipped</code>) немесе жиналып жатқан (<code>processing</code>) тапсырыстардың барлық бағанын көрсетіңіз. <code>status</code> бағанына қараңыз.', 'Покажи все столбцы заказов, которые в пути (<code>shipped</code>) или собираются (<code>processing</code>). Смотри на столбец <code>status</code>.'),
      hint: T('<code>WHERE status IN (…)</code>. Inside the brackets write both words in quotes, with a comma between them.', '<code>WHERE status IN (…)</code>. Жақшаның ішіне екі сөзді тырнақшамен, арасына үтір қойып жазыңыз.', '<code>WHERE status IN (…)</code>. В скобках — оба слова в кавычках через запятую.')
    },
    'like': {
      title: T('Search by part of a word: LIKE', 'Сөздің бөлігі бойынша іздеу: LIKE', 'Искать по кусочку слова: LIKE'),
      plain: T('You remember only the end of a surname: “…ova”. <code>LIKE</code> finds everyone who fits.', 'Тегінің соңы ғана есіңізде: «…ova». <code>LIKE</code> сәйкес келгеннің бәрін табады.', 'Ты помнишь только конец фамилии: «…ova». <code>LIKE</code> найдёт всех, кто подходит.'),
      theory: T(
        `<p>The percent sign <code>%</code> means “anything can be here”. <code>'%Smart%'</code> finds the word Smart anywhere in the name:</p>${E.like}<p><code>'A%'</code> means “starts with A”:</p>${E.likeA}<p>There is also <code>_</code>: exactly one letter, any letter.</p>`,
        `<p>Пайыз белгісі <code>%</code> — «мұнда кез келген нәрсе бола алады». <code>'%Smart%'</code> атаудың кез келген жерінен Smart сөзін табады:</p>${E.like}<p><code>'A%'</code> — «A әрпінен басталады»:</p>${E.likeA}<p><code>_</code> белгісі де бар: дәл бір әріп, кез келгені.</p>`,
        `<p>Знак процента <code>%</code> значит «тут может быть что угодно». <code>'%Smart%'</code> найдёт слово Smart в любом месте названия:</p>${E.like}<p><code>'A%'</code> значит «начинается на A»:</p>${E.likeA}<p>Ещё есть знак <code>_</code>: ровно одна буква, любая.</p>`),
      task: T('Find customers whose last name ends in <code>ova</code>. Show <code>first_name</code> and <code>last_name</code>.', 'Тегі <code>ova</code> деп аяқталатын сатып алушыларды табыңыз. <code>first_name</code> мен <code>last_name</code> бағандарын көрсетіңіз.', 'Найди покупателей, у которых фамилия заканчивается на <code>ova</code>. Покажи <code>first_name</code> и <code>last_name</code>.'),
      hint: T('First anything, then ova: <code>\'%ova\'</code>.', 'Алдымен кез келген нәрсе, сосын ova: <code>\'%ova\'</code>.', 'Сначала что угодно, потом ova: <code>\'%ova\'</code>.')
    },
    'null': {
      title: T('Empty cells: NULL', 'Бос ұяшықтар: NULL', 'Пустые клетки: NULL'),
      plain: T('<code>NULL</code> is an empty line in a form. Not zero and not a space: nobody filled it in.', '<code>NULL</code> — сауалнамадағы толтырылмаған жол. Нөл де, бос орын да емес: оны ешкім толтырмаған.', '<code>NULL</code> — это пустая строка в анкете. Не ноль и не пробел: её просто никто не заполнил.'),
      theory: T(
        `<p>You can’t check an empty cell with <code>=</code>. There are special words for it:</p><ul><li><code>IS NULL</code> — the cell is empty;</li><li><code>IS NOT NULL</code> — something is written there.</li></ul>${E.notnull}`,
        `<p>Бос ұяшықты <code>=</code> белгісімен тексеруге болмайды. Ол үшін арнайы сөздер бар:</p><ul><li><code>IS NULL</code> — ұяшық бос;</li><li><code>IS NOT NULL</code> — бірдеңе жазылған.</li></ul>${E.notnull}`,
        `<p>Пустую клетку нельзя проверить знаком <code>=</code>. Для неё есть особые слова:</p><ul><li><code>IS NULL</code> — клетка пустая;</li><li><code>IS NOT NULL</code> — в клетке что-то есть.</li></ul>${E.notnull}`),
      task: T('Who did not leave an <code>email</code>? Show <code>first_name</code> and <code>last_name</code>.', 'Кім <code>email</code> қалдырмаған? <code>first_name</code> мен <code>last_name</code> бағандарын көрсетіңіз.', 'Кто не оставил <code>email</code>? Покажи имя (<code>first_name</code>) и фамилию (<code>last_name</code>).'),
      hint: T('The condition is <code>email IS NULL</code>.', 'Шарты: <code>email IS NULL</code>.', 'Условие такое: <code>email IS NULL</code>.'),
      mistake: T('Writing <code>email = NULL</code>. There will be no error, but the answer will be empty.', '<code>email = NULL</code> деп жазу. Қате шықпайды, бірақ жауап бос болады.', 'Написать <code>email = NULL</code>. Ошибки не будет, но и ответ окажется пустым.')
    },
    'aggregates': {
      title: T('Count, add up, find the biggest', 'Санау, қосу, ең үлкенін табу', 'Посчитать, сложить, найти самое большое'),
      plain: T('A receipt has many products but one total at the bottom. These words turn many rows into one number.', 'Чекте тауар көп, ал төменде бір ғана қорытынды сан тұрады. Бұл сөздер көп жолды бір санға айналдырады.', 'В чеке много товаров, а внизу одно число — итог. Эти слова превращают много строк в одно число.'),
      theory: T(
        `<p>How many products does the shop have?</p>${E.count}<p>There are five of these words:</p><ul><li><code>COUNT</code> — how many rows,</li><li><code>SUM</code> — add everything up,</li><li><code>MIN</code> — the smallest,</li><li><code>MAX</code> — the biggest,</li><li><code>AVG</code> — the average.</li></ul><p>Write the column in brackets:</p>${E.aggr}`,
        `<p>Дүкенде неше тауар бар?</p>${E.count}<p>Мұндай сөз бесеу:</p><ul><li><code>COUNT</code> — неше жол,</li><li><code>SUM</code> — бәрін қосу,</li><li><code>MIN</code> — ең кішісі,</li><li><code>MAX</code> — ең үлкені,</li><li><code>AVG</code> — орташасы.</li></ul><p>Баған аты жақшаның ішіне жазылады:</p>${E.aggr}`,
        `<p>Сколько товаров в магазине?</p>${E.count}<p>Таких слов пять:</p><ul><li><code>COUNT</code> — сколько строк,</li><li><code>SUM</code> — сложить всё,</li><li><code>MIN</code> — самое маленькое,</li><li><code>MAX</code> — самое большое,</li><li><code>AVG</code> — среднее.</li></ul><p>Столбец пишем в скобках:</p>${E.aggr}`),
      task: T('The <code>stock</code> column shows how many pieces of each product there are. How many pieces are there in total? The answer is one number.', '<code>stock</code> бағанында әр тауардың қоймадағы саны тұр. Барлығы неше дана? Жауабы — бір сан.', 'В столбце <code>stock</code> записано, сколько штук каждого товара на складе. Сколько штук всего? Ответ — одно число.'),
      hint: T('Add the column up: <code>SUM(stock)</code>. The table is <code>products</code>.', 'Бағанды қосыңыз: <code>SUM(stock)</code>. Кестесі — <code>products</code>.', 'Сложи столбец: <code>SUM(stock)</code>. Таблица — <code>products</code>.'),
      mistake: T('Mixing up <code>COUNT</code> and <code>SUM</code>. <code>COUNT</code> counts rows, <code>SUM</code> adds up the numbers in them.', '<code>COUNT</code> пен <code>SUM</code> сөздерін шатастыру. <code>COUNT</code> жолдарды санайды, <code>SUM</code> ішіндегі сандарды қосады.', 'Перепутать <code>COUNT</code> и <code>SUM</code>. <code>COUNT</code> считает строки, а <code>SUM</code> складывает числа в них.')
    },
    'group-by': {
      title: T('Count in piles: GROUP BY', 'Үйіп санау: GROUP BY', 'Посчитать по кучкам: GROUP BY'),
      plain: T('The teacher sorts exercise books into piles by class and counts each pile. <code>GROUP BY</code> does exactly that.', 'Мұғалім дәптерлерді сыныптарға бөліп үйеді де, әр үйіндіні санайды. <code>GROUP BY</code> дәл соны істейді.', 'Учитель раскладывает тетради в стопки по классам и считает каждую стопку. <code>GROUP BY</code> делает ровно это.'),
      theory: T(
        `<p>After <code>GROUP BY</code> write the column to make piles by. How many orders are there with each status?</p>${E.group}<p>One pile gives one row in the answer.</p><p>A simple rule: the column you wrote after <code>GROUP BY</code> also goes after <code>SELECT</code>. Next to it you put what to count.</p>`,
        `<p><code>GROUP BY</code> сөзінен кейін қай баған бойынша бөлетінімізді жазамыз. Әр мәртебеде неше тапсырыс бар?</p>${E.group}<p>Бір үйінді — жауаптағы бір жол.</p><p>Оңай ереже: <code>GROUP BY</code> сөзінен кейін жазған бағанды <code>SELECT</code> сөзінен кейін де жазыңыз. Қасына не санайтыныңызды қосыңыз.</p>`,
        `<p>После <code>GROUP BY</code> пишем, по какому столбцу раскладывать. Сколько заказов с каждым статусом?</p>${E.group}<p>Одна кучка — одна строка в ответе.</p><p>Простое правило: столбец из <code>GROUP BY</code> напиши и после <code>SELECT</code>. А рядом — что посчитать.</p>`),
      task: T('How many customers are there in each city? Show two columns: <code>city</code> and the number of customers.', 'Әр қалада неше сатып алушы бар? Екі баған көрсетіңіз: <code>city</code> және сатып алушылар саны.', 'Сколько покупателей в каждом городе? Покажи два столбца: город (<code>city</code>) и сколько там покупателей.'),
      hint: T('Make piles by <code>city</code> and count rows with <code>COUNT(*)</code>.', '<code>city</code> бойынша бөліп, жолдарды <code>COUNT(*)</code> арқылы санаңыз.', 'Разложи по <code>city</code>, а строки посчитай через <code>COUNT(*)</code>.'),
      mistake: T('Forgetting <code>GROUP BY</code>. Then everything goes into one pile and you get one row.', '<code>GROUP BY</code> сөзін ұмыту. Онда бәрі бір үйіндіге түсіп, бір ғана жол шығады.', 'Забыть <code>GROUP BY</code>. Тогда всё попадёт в одну кучку и получится одна строка.')
    },
    'having': {
      title: T('Keep only the big piles: HAVING', 'Тек үлкен үйінділер: HAVING', 'Оставить только большие кучки: HAVING'),
      plain: T('You have already sorted the exercise books into piles. Now you put away the piles that are too small.', 'Дәптерлерді үйіп қойдыңыз. Енді тым кішкентай үйінділерді алып тастайсыз.', 'Тетради уже разложены по стопкам. Теперь убираем стопки, которые слишком маленькие.'),
      theory: T(
        `<p><code>WHERE</code> picks rows <b>before</b> they are sorted into piles. <code>HAVING</code> picks piles <b>after</b> counting:</p>${E.having}<p>Only cities with three or more customers are left.</p><p>The words in a query always go in this order:<br><code>SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT</code></p>`,
        `<p><code>WHERE</code> жолдарды бөлуге <b>дейін</b> таңдайды. <code>HAVING</code> үйінділерді санағаннан <b>кейін</b> таңдайды:</p>${E.having}<p>Үш не одан көп сатып алушысы бар қалалар ғана қалды.</p><p>Сұраныстағы сөздердің реті әрқашан осындай:<br><code>SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT</code></p>`,
        `<p><code>WHERE</code> отбирает строки <b>до</b> раскладки. <code>HAVING</code> отбирает кучки <b>после</b> подсчёта:</p>${E.having}<p>Остались только города, где покупателей три или больше.</p><p>Слова в запросе всегда идут в таком порядке:<br><code>SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT</code></p>`),
      task: T('Which categories have three or more products? Show <code>category_id</code> and the number of products in it.', 'Қай санаттарда үш не одан көп тауар бар? <code>category_id</code> мен ондағы тауар санын көрсетіңіз.', 'В каких категориях три товара или больше? Покажи номер категории (<code>category_id</code>) и сколько в ней товаров.'),
      hint: T('Make piles of <code>products</code> by <code>category_id</code>, then add <code>HAVING COUNT(*) &gt;= 3</code>.', '<code>products</code> кестесін <code>category_id</code> бойынша бөліп, <code>HAVING COUNT(*) &gt;= 3</code> қосыңыз.', 'Разложи <code>products</code> по <code>category_id</code>, потом добавь <code>HAVING COUNT(*) &gt;= 3</code>.'),
      mistake: T('Writing <code>WHERE COUNT(*) &gt; 2</code>. The piles haven’t been counted yet at that point, so use <code>HAVING</code>.', '<code>WHERE COUNT(*) &gt; 2</code> деп жазу. Ол кезде үйінділер әлі саналмаған, сондықтан <code>HAVING</code> керек.', 'Написать <code>WHERE COUNT(*) &gt; 2</code>. В этот момент кучки ещё не посчитаны, поэтому нужен <code>HAVING</code>.')
    },
    'inner-join': {
      title: T('Join two tables: JOIN', 'Екі кестені қосу: JOIN', 'Склеить две таблицы: JOIN'),
      plain: T('An order says only “customer number 1”. To find out the name, you look up number 1 in the list of customers.', 'Тапсырыста тек «№1 сатып алушы» деп жазылған. Атын білу үшін сатып алушылар тізімінен 1 нөмірін іздейсіз.', 'В заказе написано только «покупатель номер 1». Чтобы узнать имя, ты ищешь номер 1 в списке покупателей.'),
      theory: T(
        `<p><code>JOIN</code> attaches a second table. After <code>ON</code> you say which numbers must match:</p>${E.join}<p>Both tables have a column <code>name</code>. So that the database doesn’t mix them up, write the table first, then a dot, then the column.</p><p>To write less, give the tables short names with <code>AS</code>. This is the same query:</p>${E.joinS}`,
        `<p><code>JOIN</code> екінші кестені қосады. <code>ON</code> сөзінен кейін қай нөмірлер сәйкес келуі керегін айтамыз:</p>${E.join}<p>Екі кестеде де <code>name</code> бағаны бар. Дерекқор шатаспауы үшін алдымен кестені, сосын нүкте, сосын бағанды жазамыз.</p><p>Аз жазу үшін <code>AS</code> арқылы кестелерге қысқа ат беріңіз. Бұл — дәл сол сұраныс:</p>${E.joinS}`,
        `<p><code>JOIN</code> приклеивает вторую таблицу. После <code>ON</code> говорим, какие номера должны совпасть:</p>${E.join}<p>Столбец <code>name</code> есть в обеих таблицах. Чтобы база не запуталась, пишем таблицу, точку и столбец.</p><p>Чтобы писать меньше, дай таблицам короткие имена через <code>AS</code>. Это тот же самый запрос:</p>${E.joinS}`),
      task: T('Who made each order? Show the order number (<code>id</code>), its date (<code>order_date</code>) and the customer’s <code>first_name</code>.', 'Әр тапсырысты кім жасады? Тапсырыс нөмірін (<code>id</code>), күнін (<code>order_date</code>) және сатып алушының атын (<code>first_name</code>) көрсетіңіз.', 'Кто сделал каждый заказ? Покажи номер заказа (<code>id</code>), дату (<code>order_date</code>) и имя покупателя (<code>first_name</code>).'),
      hint: T('<code>FROM orders AS o JOIN customers AS c ON o.customer_id = c.id</code>. After <code>SELECT</code> write <code>o.id, o.order_date, c.first_name</code>.', '<code>FROM orders AS o JOIN customers AS c ON o.customer_id = c.id</code>. <code>SELECT</code> сөзінен кейін <code>o.id, o.order_date, c.first_name</code> жазыңыз.', '<code>FROM orders AS o JOIN customers AS c ON o.customer_id = c.id</code>. А после <code>SELECT</code> — <code>o.id, o.order_date, c.first_name</code>.'),
      explain: T('<code>customer_id</code> is the customer’s number. It is the same number as <code>id</code> in <code>customers</code>.', '<code>customer_id</code> — сатып алушының нөмірі. Ол <code>customers</code> кестесіндегі <code>id</code> нөмірімен бірдей.', '<code>customer_id</code> — это номер покупателя. Он совпадает с <code>id</code> в таблице <code>customers</code>.')
    },
    'left-join': {
      title: T('Don’t lose anyone: LEFT JOIN', 'Ешкімді жоғалтпау: LEFT JOIN', 'Никого не потерять: LEFT JOIN'),
      plain: T('The class register lists everyone, even those who have no marks yet. Their mark cell is simply empty (<code>NULL</code>).', 'Сынып журналында бәрі бар, тіпті әлі баға алмағандар да. Олардың баға ұяшығы бос (<code>NULL</code>).', 'В классном журнале записаны все, даже те, у кого ещё нет оценок. Просто клетка с оценкой пустая (<code>NULL</code>).'),
      theory: T(
        `<p>Ordinary <code>JOIN</code> throws out rows that have no pair. <code>LEFT JOIN</code> keeps <b>all</b> rows of the first table:</p>${E.left}<p>Find <code>NULL</code> in the answer: these people have no orders.</p><p>That gives a handy trick. To find those without a pair, keep only the rows with <code>NULL</code>.</p>`,
        `<p>Кәдімгі <code>JOIN</code> жұбы жоқ жолдарды алып тастайды. <code>LEFT JOIN</code> бірінші кестенің <b>барлық</b> жолын қалдырады:</p>${E.left}<p>Жауаптан <code>NULL</code> табыңыз: бұл адамдарда тапсырыс жоқ.</p><p>Осыдан ыңғайлы тәсіл шығады: жұбы жоқтарды табу үшін <code>NULL</code> бар жолдарды ғана қалдырамыз.</p>`,
        `<p>Обычный <code>JOIN</code> выбрасывает строки без пары. <code>LEFT JOIN</code> оставляет <b>все</b> строки первой таблицы:</p>${E.left}<p>Найди в ответе <code>NULL</code>: у этих людей заказов нет.</p><p>Отсюда удобный приём: чтобы найти тех, у кого нет пары, оставь только строки с <code>NULL</code>.</p>`),
      task: T('Who has never ordered anything? Show <code>first_name</code> and <code>last_name</code>.', 'Кім ешқашан тапсырыс бермеген? <code>first_name</code> мен <code>last_name</code> бағандарын көрсетіңіз.', 'Кто ни разу ничего не заказал? Покажи имя (<code>first_name</code>) и фамилию (<code>last_name</code>).'),
      hint: T('Take the query from the example and add <code>WHERE o.id IS NULL</code> at the end. Don’t forget to change the columns.', 'Мысалдағы сұранысты алып, соңына <code>WHERE o.id IS NULL</code> қосыңыз. Бағандарды өзгертуді ұмытпаңыз.', 'Возьми запрос из примера и добавь в конец <code>WHERE o.id IS NULL</code>. Не забудь поменять столбцы.')
    },
    'join-aggregate': {
      title: T('Join, then count', 'Қосып, сосын санау', 'Склеить, а потом посчитать'),
      plain: T('First collect all the pieces into one table with <code>JOIN</code>. Then sort into piles with <code>GROUP BY</code> and count.', 'Алдымен <code>JOIN</code> арқылы бөліктерді бір кестеге жинаймыз. Сосын <code>GROUP BY</code> арқылы бөліп, санаймыз.', 'Сначала собираем все кусочки в одну таблицу через <code>JOIN</code>. Потом раскладываем по кучкам через <code>GROUP BY</code> и считаем.'),
      theory: T(
        `<p>How many pieces of each product were sold? The quantity is in <code>order_items</code>, the name is in <code>products</code>. So we join them and count:</p>${E.joinSum}<p>If you need a third table, add one more <code>JOIN … ON …</code> line right after the first.</p>`,
        `<p>Әр тауардан неше дана сатылды? Саны <code>order_items</code> кестесінде, атауы <code>products</code> кестесінде. Сондықтан қосып, санаймыз:</p>${E.joinSum}<p>Үшінші кесте керек болса, біріншісінен кейін тағы бір <code>JOIN … ON …</code> жолын қосыңыз.</p>`,
        `<p>Сколько штук каждого товара продали? Количество лежит в <code>order_items</code>, а название — в <code>products</code>. Значит, склеиваем и считаем:</p>${E.joinSum}<p>Нужна третья таблица — допиши ещё одну строку <code>JOIN … ON …</code> сразу после первой.</p>`),
      task: T('How many pieces were sold in each category? Show the category <code>name</code> and the sum of <code>quantity</code>. The best-selling category goes first.', 'Әр санатта неше дана сатылды? Санаттың атауын (<code>name</code>) және <code>quantity</code> қосындысын көрсетіңіз. Ең көп сатылғаны бірінші тұрсын.', 'Сколько штук продали в каждой категории? Покажи название категории (<code>name</code>) и сумму <code>quantity</code>. Первой — та, где продали больше всего.'),
      hint: T('Join in a chain: <code>order_items</code>, then <code>products</code>, then <code>categories</code>. Make piles by <code>c.name</code>. Sort by <code>SUM(oi.quantity) DESC</code>.', 'Тізбекпен қосыңыз: <code>order_items</code>, сосын <code>products</code>, сосын <code>categories</code>. <code>c.name</code> бойынша бөліңіз. <code>SUM(oi.quantity) DESC</code> бойынша реттеңіз.', 'Склеивай цепочкой: <code>order_items</code>, потом <code>products</code>, потом <code>categories</code>. Разложи по <code>c.name</code>. Расставь по <code>SUM(oi.quantity) DESC</code>.'),
      mistake: T('Skipping a table in the chain. Without <code>products</code> you can’t find out which category an item belongs to.', 'Тізбектен бір кестені қалдырып кету. <code>products</code> болмаса, тауардың қай санатта екенін біле алмайсыз.', 'Пропустить таблицу в цепочке. Без <code>products</code> не узнать, к какой категории относится товар.')
    },
    'subquery': {
      title: T('A question inside a question', 'Сұрақ ішіндегі сұрақ', 'Вопрос внутри вопроса'),
      plain: T('“Who is taller than average in our class?” First you find the average height, then compare everyone with it. SQL can do both steps in one query.', '«Сыныпта кімнің бойы орташадан ұзын?» Алдымен орташа бойды табасыз, сосын әркімді сонымен салыстырасыз. SQL екеуін бір сұраныста жасай алады.', '«Кто в классе выше среднего роста?» Сначала узнаёшь средний рост, потом сравниваешь с ним каждого. SQL умеет сделать это одним запросом.'),
      theory: T(
        `<p>This query finds the lowest price:</p>${E.sub1}<p>Now put it in brackets inside another one. The database first works out what is in the brackets, then uses the answer:</p>${E.sub2}`,
        `<p>Бұл сұраныс ең төмен бағаны табады:</p>${E.sub1}<p>Енді оны жақшаға алып, басқа сұраныстың ішіне қоямыз. Дерекқор алдымен жақшаның ішін есептеп, сосын жауабын қолданады:</p>${E.sub2}`,
        `<p>Этот запрос находит самую низкую цену:</p>${E.sub1}<p>А теперь берём его в скобки и ставим внутрь другого. База сначала посчитает то, что в скобках, и подставит ответ:</p>${E.sub2}`),
      task: T('Which products cost more than the average price? Show <code>name</code> and <code>price</code>.', 'Қай тауарлар орташа бағадан қымбат? <code>name</code> мен <code>price</code> бағандарын көрсетіңіз.', 'Какие товары дороже средней цены? Покажи название (<code>name</code>) и цену (<code>price</code>).'),
      hint: T('The average price is <code>(SELECT AVG(price) FROM products)</code>. Compare <code>price</code> with it using <code>&gt;</code>.', 'Орташа баға: <code>(SELECT AVG(price) FROM products)</code>. <code>price</code> бағанын онымен <code>&gt;</code> арқылы салыстырыңыз.', 'Средняя цена — это <code>(SELECT AVG(price) FROM products)</code>. Сравни с ней <code>price</code> знаком <code>&gt;</code>.'),
      mistake: T('Forgetting the brackets around the inner query.', 'Ішкі сұраныстың жақшасын ұмыту.', 'Забыть скобки вокруг внутреннего запроса.')
    },
    'insert': {
      title: T('Add a row: INSERT', 'Жол қосу: INSERT', 'Добавить строку: INSERT'),
      plain: T('A new pupil has joined the class, and a new line is written in the register.', 'Сыныпқа жаңа оқушы келді, журналға жаңа жол жазылады.', 'В класс пришёл новенький, и в журнал вписывают новую строку.'),
      theory: T(
        `<p>First say which table and which columns, then after <code>VALUES</code> what to write in them. The order must be the same:</p>${E.ins}<p>The second query here only shows that the row has appeared.</p><p>You can’t break anything: every run starts with a fresh copy of the database.</p>`,
        `<p>Алдымен қай кесте мен қай бағандар екенін айтамыз, <code>VALUES</code> сөзінен кейін оларға не жазылатынын жазамыз. Реті бірдей болуы керек:</p>${E.ins}<p>Екінші сұраныс жаңа жолдың пайда болғанын көрсетеді.</p><p>Ештеңені бұза алмайсыз: әр іске қосу дерекқордың жаңа көшірмесінен басталады.</p>`,
        `<p>Сначала говорим, в какую таблицу и в какие столбцы, а после <code>VALUES</code> — что туда вписать. Порядок должен совпадать:</p>${E.ins}<p>Второй запрос тут просто показывает, что строка появилась.</p><p>Сломать ничего нельзя: каждый запуск начинается с новой копии базы.</p>`),
      task: T('Add a new category to <code>categories</code>: <code>id</code> is 6, <code>name</code> is <code>Toys</code>.', '<code>categories</code> кестесіне жаңа санат қосыңыз: <code>id</code> — 6, <code>name</code> — <code>Toys</code>.', 'Добавь в <code>categories</code> новую категорию: номер (<code>id</code>) — 6, название (<code>name</code>) — <code>Toys</code>.'),
      hint: T("<code>INSERT INTO categories (id, name) VALUES (…, '…');</code> The word goes in quotes, the number doesn’t.", "<code>INSERT INTO categories (id, name) VALUES (…, '…');</code> Сөз тырнақшамен, сан тырнақшасыз жазылады.", "<code>INSERT INTO categories (id, name) VALUES (…, '…');</code> Слово — в кавычках, число — без."),
      mistake: T('Two columns but three values (or the other way round). There must be the same number of each.', 'Баған екеу, ал мән үшеу (немесе керісінше). Саны бірдей болуы керек.', 'Столбцов два, а значений три (или наоборот). Их должно быть поровну.')
    },
    'update': {
      title: T('Change a row: UPDATE', 'Жолды өзгерту: UPDATE', 'Изменить строку: UPDATE'),
      plain: T('The price has gone up, so the price tag has to be rewritten. The main thing is to say <b>which</b> products.', 'Баға өсті, баға қағазын қайта жазу керек. Ең бастысы — <b>қай</b> тауардікі екенін айту.', 'Цена выросла, и ценник надо переписать. Главное — сказать, у <b>каких</b> товаров.'),
      theory: T(
        `<p><code>SET</code> says what to change, and <code>WHERE</code> says in which rows:</p>${E.upd}<p>You can count from the old value: <code>SET stock = stock + 5</code> adds five.</p><p><b>Careful:</b> without <code>WHERE</code> every row in the table changes.</p>`,
        `<p><code>SET</code> нені өзгертуді, <code>WHERE</code> қай жолдарда екенін айтады:</p>${E.upd}<p>Ескі мәннен есептеуге болады: <code>SET stock = stock + 5</code> тағы бес дана қосады.</p><p><b>Абайлаңыз:</b> <code>WHERE</code> болмаса, кестедегі барлық жол өзгереді.</p>`,
        `<p><code>SET</code> говорит, что поменять, а <code>WHERE</code> — в каких строках:</p>${E.upd}<p>Можно считать от старого значения: <code>SET stock = stock + 5</code> прибавит пять.</p><p><b>Осторожно:</b> без <code>WHERE</code> изменятся все строки таблицы.</p>`),
      task: T('Books are category number 2. Make every book 1,000 tenge more expensive.', 'Кітаптар — 2-санат. Барлық кітапты 1 000 теңгеге қымбаттатыңыз.', 'Книги — это категория номер 2. Сделай все книги на 1 000 тенге дороже.'),
      hint: T('<code>SET price = price + 1000</code>, and the condition is <code>category_id = 2</code>.', '<code>SET price = price + 1000</code>, ал шарты — <code>category_id = 2</code>.', '<code>SET price = price + 1000</code>, а условие — <code>category_id = 2</code>.')
    },
    'delete': {
      title: T('Delete a row: DELETE', 'Жолды жою: DELETE', 'Удалить строку: DELETE'),
      plain: T('Like crossing a line out of a list. But a real database has no “undo” button.', 'Тізімнен бір жолды сызып тастағандай. Бірақ нағыз дерекқорда «қайтару» батырмасы жоқ.', 'Как вычеркнуть строку из списка. Только в настоящей базе нет кнопки «отменить».'),
      theory: T(
        `<p>After <code>WHERE</code> say which rows to delete:</p>${E.del}<p><b>Careful:</b> without <code>WHERE</code> everything is deleted.</p><p>Good advice: first run <code>SELECT</code> with the same condition and see which rows it finds. Those are the ones that will be deleted.</p>`,
        `<p><code>WHERE</code> сөзінен кейін қай жолдарды жоятынымызды айтамыз:</p>${E.del}<p><b>Абайлаңыз:</b> <code>WHERE</code> болмаса, бәрі жойылады.</p><p>Жақсы кеңес: алдымен дәл сол шартпен <code>SELECT</code> орындап, қай жолдар шығатынын көріңіз. Дәл солар жойылады.</p>`,
        `<p>После <code>WHERE</code> говорим, какие строки удалить:</p>${E.del}<p><b>Осторожно:</b> без <code>WHERE</code> удалится всё.</p><p>Хороший совет: сначала выполни <code>SELECT</code> с тем же условием и посмотри, какие строки он найдёт. Именно они и удалятся.</p>`),
      task: T('Delete all cancelled orders from <code>orders</code>. Their <code>status</code> is <code>cancelled</code>.', '<code>orders</code> кестесінен бас тартылған тапсырыстардың бәрін жойыңыз. Олардың <code>status</code> мәні — <code>cancelled</code>.', 'Удали из <code>orders</code> все отменённые заказы. У них <code>status</code> равен <code>cancelled</code>.'),
      hint: T("<code>DELETE FROM orders WHERE status = '…';</code>", "<code>DELETE FROM orders WHERE status = '…';</code>", "<code>DELETE FROM orders WHERE status = '…';</code>")
    }
  };

  K.LESSONS.forEach(function (l) {
    const s = S[l.id];
    if (!s) return;
    ['title', 'plain', 'theory', 'task', 'hint', 'mistake'].forEach(function (k) { if (s[k]) l[k] = s[k]; });
    if (s.explain && l.quiz) l.quiz.explain = s.explain;
  });

  /* Quiz explanations without jargon. */
  function quizExplain(id, text) {
    const l = K.LESSONS.find(function (x) { return x.id === id; });
    if (l && l.quiz) l.quiz.explain = text;
  }
  quizExplain('having', T('First we make piles and count them, and only then choose. That is what <code>HAVING</code> does.', 'Алдымен бөліп санаймыз, содан кейін ғана таңдаймыз. Мұны <code>HAVING</code> істейді.', 'Сначала раскладываем и считаем и только потом выбираем. Это делает <code>HAVING</code>.'));
  quizExplain('group-by', T('One pile is one city, and one pile gives one row.', 'Бір үйінді — бір қала, ал бір үйінді бір жол береді.', 'Одна кучка — это один город, а одна кучка даёт одну строку.'));
  quizExplain('and-or', T('<code>AND</code> needs both. The price fits, but there are 0 pieces in stock.', '<code>AND</code> екеуін де талап етеді. Бағасы сай, бірақ қоймада 0 дана.', '<code>AND</code> требует оба условия. Цена подходит, но на складе 0 штук.'));
  quizExplain('subquery', T('<code>AVG</code> gives one number: the average price. The outer query then compares prices with it.', '<code>AVG</code> бір сан береді: орташа баға. Сыртқы сұраныс бағаларды сонымен салыстырады.', '<code>AVG</code> даёт одно число — среднюю цену. С ним внешний запрос и сравнивает цены.'));
})();
