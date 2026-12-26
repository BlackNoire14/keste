/*
 * Course content.
 *
 * Each lesson:
 *   solution — reference query; the learner's result is compared with its result
 *   ordered  — row order matters (the task asks for sorting)
 *   check    — for data-changing tasks: query run after the learner's statement;
 *              its result is compared with the same query run after the solution
 *
 * Inside theory, <pre data-sql> blocks are syntax-highlighted and get a "Run" button.
 */
window.Keste = window.Keste || {};

Keste.LESSONS = [
  /* ───────────── Module 1 · Fundamentals ───────────── */
  {
    id: 'select-all',
    module: 'm1',
    title: {
      en: 'Your first query: SELECT',
      kk: 'Алғашқы сұраныс: SELECT',
      ru: 'Первый запрос: SELECT'
    },
    theory: {
      en: `<p>A relational database keeps data in <b>tables</b>. Each table has named <b>columns</b> and any number of <b>rows</b>. To read data you write a query, and almost every query starts with <code>SELECT</code>.</p>
<p>The asterisk <code>*</code> means “all columns”. After <code>FROM</code> you name the table to read:</p>
<pre data-sql>SELECT * FROM products;</pre>
<p>SQL keywords are case-insensitive: <code>select</code> works just as well as <code>SELECT</code>. Capitals are simply a convention that keeps keywords apart from table and column names. A semicolon at the end of a single query is optional.</p>`,
      kk: `<p>Реляциялық дерекқор деректерді <b>кестелерде</b> сақтайды. Әр кестенің аталған <b>бағандары</b> және кез келген санды <b>жолдары</b> болады. Деректерді оқу үшін сұраныс жазылады, ал сұраныстардың басым бөлігі <code>SELECT</code> сөзінен басталады.</p>
<p>Жұлдызша <code>*</code> «барлық бағандар» дегенді білдіреді. <code>FROM</code> сөзінен кейін оқылатын кестенің атын жазамыз:</p>
<pre data-sql>SELECT * FROM products;</pre>
<p>SQL кілт сөздері регистрді ажыратпайды: <code>select</code> да, <code>SELECT</code> да бірдей жұмыс істейді. Бас әріптер — кілт сөздерді кесте мен баған атауларынан ажырату үшін қабылданған әдет. Жалғыз сұраныстың соңындағы нүктелі үтір міндетті емес.</p>`,
      ru: `<p>Реляционная база данных хранит информацию в <b>таблицах</b>. У каждой таблицы есть именованные <b>столбцы</b> и любое количество <b>строк</b>. Чтобы прочитать данные, пишут запрос, и почти любой запрос начинается со слова <code>SELECT</code>.</p>
<p>Звёздочка <code>*</code> означает «все столбцы». После <code>FROM</code> указывают таблицу, из которой читаем:</p>
<pre data-sql>SELECT * FROM products;</pre>
<p>Ключевые слова SQL не чувствительны к регистру: <code>select</code> работает так же, как <code>SELECT</code>. Заглавные буквы — просто соглашение, которое помогает отличать ключевые слова от имён таблиц и столбцов. Точка с запятой в конце одиночного запроса необязательна.</p>`
    },
    task: {
      en: 'Show all columns and all rows of the <code>customers</code> table.',
      kk: '<code>customers</code> кестесінің барлық бағандары мен барлық жолдарын шығарыңыз.',
      ru: 'Выведите все столбцы и все строки таблицы <code>customers</code>.'
    },
    hint: {
      en: 'Take the example above and replace the table name with <code>customers</code>.',
      kk: 'Жоғарыдағы мысалды алып, кесте атын <code>customers</code> деп ауыстырыңыз.',
      ru: 'Возьмите пример выше и замените имя таблицы на <code>customers</code>.'
    },
    starter: 'SELECT ',
    solution: 'SELECT * FROM customers;'
  },

  {
    id: 'select-columns',
    module: 'm1',
    title: {
      en: 'Choosing columns',
      kk: 'Бағандарды таңдау',
      ru: 'Выбор столбцов'
    },
    theory: {
      en: `<p>In practice you rarely need every column. List the ones you want, separated by commas. The result keeps the order in which you list them:</p>
<pre data-sql>SELECT name, price FROM products;</pre>
<p>A column in the result can be given a different name with <code>AS</code>. This is called an <b>alias</b>; it changes only the heading of the result, not the table itself:</p>
<pre data-sql>SELECT name AS product, price AS price_kzt FROM products;</pre>`,
      kk: `<p>Іс жүзінде барлық бағандар сирек керек болады. Қажеттілерін үтір арқылы тізіп жазыңыз. Нәтижеде бағандар сіз жазған ретпен шығады:</p>
<pre data-sql>SELECT name, price FROM products;</pre>
<p>Нәтижедегі бағанға <code>AS</code> арқылы басқа ат беруге болады. Бұл <b>бүркеншік ат</b> (alias) деп аталады: ол кестенің өзін емес, тек нәтиженің тақырыбын өзгертеді:</p>
<pre data-sql>SELECT name AS product, price AS price_kzt FROM products;</pre>`,
      ru: `<p>На практике все столбцы нужны редко. Перечислите нужные через запятую — в результате они будут идти в том же порядке:</p>
<pre data-sql>SELECT name, price FROM products;</pre>
<p>Столбцу в результате можно дать другое имя с помощью <code>AS</code>. Это называется <b>псевдоним</b> (alias): он меняет только заголовок результата, а не саму таблицу:</p>
<pre data-sql>SELECT name AS product, price AS price_kzt FROM products;</pre>`
    },
    task: {
      en: 'Show the <code>first_name</code>, <code>last_name</code> and <code>city</code> of every customer.',
      kk: 'Әр сатып алушының <code>first_name</code>, <code>last_name</code> және <code>city</code> бағандарын шығарыңыз.',
      ru: 'Выведите <code>first_name</code>, <code>last_name</code> и <code>city</code> всех покупателей.'
    },
    hint: {
      en: 'Three column names after <code>SELECT</code>, separated by commas, then <code>FROM customers</code>.',
      kk: '<code>SELECT</code> сөзінен кейін үтір арқылы үш баған аты, содан соң <code>FROM customers</code>.',
      ru: 'Три имени столбцов через запятую после <code>SELECT</code>, затем <code>FROM customers</code>.'
    },
    starter: '',
    solution: 'SELECT first_name, last_name, city FROM customers;'
  },

  {
    id: 'distinct',
    module: 'm1',
    title: {
      en: 'Unique values: DISTINCT',
      kk: 'Бірегей мәндер: DISTINCT',
      ru: 'Уникальные значения: DISTINCT'
    },
    theory: {
      en: `<p>Many rows can hold the same value: several orders share a status, several customers live in one city. <code>DISTINCT</code> removes repeated rows from the result:</p>
<pre data-sql>SELECT DISTINCT status FROM orders;</pre>
<p>If you list several columns, a row is removed only when the <em>whole combination</em> of values repeats.</p>`,
      kk: `<p>Көп жолда бірдей мән болуы мүмкін: бірнеше тапсырыстың мәртебесі бірдей, бірнеше сатып алушы бір қалада тұрады. <code>DISTINCT</code> нәтижеден қайталанатын жолдарды алып тастайды:</p>
<pre data-sql>SELECT DISTINCT status FROM orders;</pre>
<p>Бірнеше баған көрсетілсе, жол мәндердің <em>бүкіл тіркесімі</em> қайталанғанда ғана алынып тасталады.</p>`,
      ru: `<p>Одно и то же значение может встречаться во многих строках: у нескольких заказов одинаковый статус, несколько покупателей живут в одном городе. <code>DISTINCT</code> убирает из результата повторяющиеся строки:</p>
<pre data-sql>SELECT DISTINCT status FROM orders;</pre>
<p>Если указано несколько столбцов, строка считается повтором, только если совпадает <em>вся комбинация</em> значений.</p>`
    },
    task: {
      en: 'List the cities our customers live in. Each city should appear once.',
      kk: 'Сатып алушыларымыз тұратын қалалардың тізімін шығарыңыз. Әр қала бір рет қана көрсетілуі керек.',
      ru: 'Выведите список городов, в которых живут наши покупатели. Каждый город — один раз.'
    },
    hint: {
      en: 'Put <code>DISTINCT</code> right after <code>SELECT</code> and select the <code>city</code> column.',
      kk: '<code>SELECT</code> сөзінен кейін бірден <code>DISTINCT</code> жазып, <code>city</code> бағанын таңдаңыз.',
      ru: 'Поставьте <code>DISTINCT</code> сразу после <code>SELECT</code> и выберите столбец <code>city</code>.'
    },
    starter: '',
    solution: 'SELECT DISTINCT city FROM customers;'
  },

  {
    id: 'order-limit',
    module: 'm1',
    title: {
      en: 'Sorting and limiting: ORDER BY, LIMIT',
      kk: 'Сұрыптау және шектеу: ORDER BY, LIMIT',
      ru: 'Сортировка и ограничение: ORDER BY, LIMIT'
    },
    theory: {
      en: `<p>A table has no guaranteed row order. If order matters, ask for it with <code>ORDER BY</code>. <code>ASC</code> sorts ascending (the default), <code>DESC</code> sorts descending.</p>
<p><code>LIMIT n</code> keeps only the first <i>n</i> rows of the result. Together they answer questions like “top five”:</p>
<pre data-sql>SELECT name, stock
FROM products
ORDER BY stock DESC
LIMIT 5;</pre>
<p>You can sort by several columns: <code>ORDER BY city, last_name</code> sorts by city first, and by last name within each city.</p>`,
      kk: `<p>Кестедегі жолдардың реті кепілдендірілмеген. Рет маңызды болса, оны <code>ORDER BY</code> арқылы сұраңыз. <code>ASC</code> өсу ретімен (әдепкі), <code>DESC</code> кему ретімен сұрыптайды.</p>
<p><code>LIMIT n</code> нәтиженің алғашқы <i>n</i> жолын ғана қалдырады. Екеуі бірге «үздік бестік» сияқты сұрақтарға жауап береді:</p>
<pre data-sql>SELECT name, stock
FROM products
ORDER BY stock DESC
LIMIT 5;</pre>
<p>Бірнеше баған бойынша сұрыптауға болады: <code>ORDER BY city, last_name</code> алдымен қала бойынша, ал әр қаланың ішінде тегі бойынша сұрыптайды.</p>`,
      ru: `<p>Порядок строк в таблице не гарантирован. Если он важен, его нужно явно задать через <code>ORDER BY</code>. <code>ASC</code> — по возрастанию (по умолчанию), <code>DESC</code> — по убыванию.</p>
<p><code>LIMIT n</code> оставляет только первые <i>n</i> строк результата. Вместе они отвечают на вопросы вроде «пятёрка лучших»:</p>
<pre data-sql>SELECT name, stock
FROM products
ORDER BY stock DESC
LIMIT 5;</pre>
<p>Сортировать можно по нескольким столбцам: <code>ORDER BY city, last_name</code> сначала упорядочит по городу, а внутри города — по фамилии.</p>`
    },
    task: {
      en: 'Show the <code>name</code> and <code>price</code> of the three most expensive products, starting with the most expensive.',
      kk: 'Ең қымбат үш тауардың <code>name</code> және <code>price</code> бағандарын ең қымбатынан бастап шығарыңыз.',
      ru: 'Выведите <code>name</code> и <code>price</code> трёх самых дорогих товаров, начиная с самого дорогого.'
    },
    hint: {
      en: 'Sort by <code>price DESC</code> and add <code>LIMIT 3</code> at the end.',
      kk: '<code>price DESC</code> бойынша сұрыптап, соңына <code>LIMIT 3</code> қосыңыз.',
      ru: 'Отсортируйте по <code>price DESC</code> и добавьте в конце <code>LIMIT 3</code>.'
    },
    starter: '',
    solution: 'SELECT name, price FROM products ORDER BY price DESC LIMIT 3;',
    ordered: true
  },

  /* ───────────── Module 2 · Filtering ───────────── */
  {
    id: 'where',
    module: 'm2',
    title: {
      en: 'Filtering rows: WHERE',
      kk: 'Жолдарды сүзу: WHERE',
      ru: 'Отбор строк: WHERE'
    },
    theory: {
      en: `<p><code>WHERE</code> keeps only the rows that satisfy a condition. Conditions use comparison operators: <code>=</code>, <code>&lt;&gt;</code> (not equal), <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code>, <code>&gt;=</code>.</p>
<pre data-sql>SELECT name, price
FROM products
WHERE category_id = 2;</pre>
<p>Text values are written in <b>single</b> quotes. Unlike keywords, the text itself is compared exactly as written:</p>
<pre data-sql>SELECT first_name, last_name
FROM customers
WHERE city = 'Almaty';</pre>`,
      kk: `<p><code>WHERE</code> шартты қанағаттандыратын жолдарды ғана қалдырады. Шарттарда салыстыру операторлары қолданылады: <code>=</code>, <code>&lt;&gt;</code> (тең емес), <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code>, <code>&gt;=</code>.</p>
<pre data-sql>SELECT name, price
FROM products
WHERE category_id = 2;</pre>
<p>Мәтіндік мәндер <b>жалқы</b> тырнақшамен жазылады. Кілт сөздерден айырмашылығы, мәтіннің өзі дәл жазылғандай салыстырылады:</p>
<pre data-sql>SELECT first_name, last_name
FROM customers
WHERE city = 'Almaty';</pre>`,
      ru: `<p><code>WHERE</code> оставляет только строки, удовлетворяющие условию. В условиях используются операторы сравнения: <code>=</code>, <code>&lt;&gt;</code> (не равно), <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code>, <code>&gt;=</code>.</p>
<pre data-sql>SELECT name, price
FROM products
WHERE category_id = 2;</pre>
<p>Текстовые значения пишут в <b>одинарных</b> кавычках. В отличие от ключевых слов, сам текст сравнивается точно так, как написан:</p>
<pre data-sql>SELECT first_name, last_name
FROM customers
WHERE city = 'Almaty';</pre>`
    },
    task: {
      en: 'Show the <code>name</code> and <code>price</code> of products that cost less than 10 000 tenge.',
      kk: 'Бағасы 10 000 теңгеден төмен тауарлардың <code>name</code> және <code>price</code> бағандарын шығарыңыз.',
      ru: 'Выведите <code>name</code> и <code>price</code> товаров дешевле 10 000 тенге.'
    },
    hint: {
      en: 'The condition is <code>price &lt; 10000</code>. Numbers are written without spaces or quotes.',
      kk: 'Шарт: <code>price &lt; 10000</code>. Сандар бос орынсыз және тырнақшасыз жазылады.',
      ru: 'Условие: <code>price &lt; 10000</code>. Числа пишутся без пробелов и кавычек.'
    },
    starter: '',
    solution: 'SELECT name, price FROM products WHERE price < 10000;'
  },

  {
    id: 'and-or',
    module: 'm2',
    title: {
      en: 'Combining conditions: AND, OR, NOT',
      kk: 'Шарттарды біріктіру: AND, OR, NOT',
      ru: 'Несколько условий: AND, OR, NOT'
    },
    theory: {
      en: `<p>Conditions can be combined. <code>AND</code> requires both to be true, <code>OR</code> requires at least one, and <code>NOT</code> inverts a condition.</p>
<p><code>AND</code> binds more tightly than <code>OR</code>, much like multiplication and addition. When you mix them, use parentheses so the query means what you intend:</p>
<pre data-sql>SELECT name, price, stock
FROM products
WHERE category_id = 1
  AND (price &lt; 30000 OR stock &gt; 50);</pre>`,
      kk: `<p>Шарттарды біріктіруге болады. <code>AND</code> екі шарттың да ақиқат болуын, <code>OR</code> кемінде біреуінің ақиқат болуын талап етеді, ал <code>NOT</code> шартты терістейді.</p>
<p><code>AND</code> операторы <code>OR</code>-дан бұрын орындалады — көбейту мен қосу сияқты. Оларды араластырғанда сұраныс ойлағаныңызды білдіруі үшін жақша қойыңыз:</p>
<pre data-sql>SELECT name, price, stock
FROM products
WHERE category_id = 1
  AND (price &lt; 30000 OR stock &gt; 50);</pre>`,
      ru: `<p>Условия можно комбинировать. <code>AND</code> требует, чтобы выполнялись оба, <code>OR</code> — хотя бы одно, а <code>NOT</code> инвертирует условие.</p>
<p><code>AND</code> связывает сильнее, чем <code>OR</code>, — как умножение и сложение. Если вы их смешиваете, расставьте скобки, чтобы запрос делал именно то, что задумано:</p>
<pre data-sql>SELECT name, price, stock
FROM products
WHERE category_id = 1
  AND (price &lt; 30000 OR stock &gt; 50);</pre>`
    },
    task: {
      en: 'Show the <code>name</code>, <code>price</code> and <code>stock</code> of electronics (<code>category_id = 1</code>) with more than 10 units in stock.',
      kk: 'Қоймада 10 данадан көп қалған электроника тауарларының (<code>category_id = 1</code>) <code>name</code>, <code>price</code> және <code>stock</code> бағандарын шығарыңыз.',
      ru: 'Выведите <code>name</code>, <code>price</code> и <code>stock</code> товаров электроники (<code>category_id = 1</code>), которых на складе больше 10 штук.'
    },
    hint: {
      en: 'Two conditions joined by <code>AND</code>: one on <code>category_id</code>, one on <code>stock</code>.',
      kk: '<code>AND</code> арқылы біріктірілген екі шарт: біреуі <code>category_id</code> бойынша, екіншісі <code>stock</code> бойынша.',
      ru: 'Два условия через <code>AND</code>: одно на <code>category_id</code>, другое на <code>stock</code>.'
    },
    starter: '',
    solution: 'SELECT name, price, stock FROM products WHERE category_id = 1 AND stock > 10;'
  },

  {
    id: 'in-between',
    module: 'm2',
    title: {
      en: 'Lists and ranges: IN, BETWEEN',
      kk: 'Тізімдер мен аралықтар: IN, BETWEEN',
      ru: 'Списки и диапазоны: IN, BETWEEN'
    },
    theory: {
      en: `<p><code>IN</code> checks whether a value belongs to a list. It is a shorter way to write several <code>OR</code> conditions on the same column:</p>
<pre data-sql>SELECT first_name, city
FROM customers
WHERE city IN ('Astana', 'Shymkent');</pre>
<p><code>BETWEEN a AND b</code> checks a range. Both ends are <b>included</b>:</p>
<pre data-sql>SELECT name, price
FROM products
WHERE price BETWEEN 10000 AND 30000;</pre>
<p>Both can be negated: <code>NOT IN</code>, <code>NOT BETWEEN</code>.</p>`,
      kk: `<p><code>IN</code> мәннің тізімге кіретінін тексереді. Бұл бір бағанға қойылған бірнеше <code>OR</code> шартын қысқаша жазу тәсілі:</p>
<pre data-sql>SELECT first_name, city
FROM customers
WHERE city IN ('Astana', 'Shymkent');</pre>
<p><code>BETWEEN a AND b</code> аралықты тексереді. Екі шеті де аралыққа <b>кіреді</b>:</p>
<pre data-sql>SELECT name, price
FROM products
WHERE price BETWEEN 10000 AND 30000;</pre>
<p>Екеуін де терістеуге болады: <code>NOT IN</code>, <code>NOT BETWEEN</code>.</p>`,
      ru: `<p><code>IN</code> проверяет, входит ли значение в список. Это короткая запись нескольких условий <code>OR</code> для одного столбца:</p>
<pre data-sql>SELECT first_name, city
FROM customers
WHERE city IN ('Astana', 'Shymkent');</pre>
<p><code>BETWEEN a AND b</code> проверяет диапазон. Обе границы <b>включаются</b>:</p>
<pre data-sql>SELECT name, price
FROM products
WHERE price BETWEEN 10000 AND 30000;</pre>
<p>Оба оператора можно отрицать: <code>NOT IN</code>, <code>NOT BETWEEN</code>.</p>`
    },
    task: {
      en: 'Show all columns of the orders whose <code>status</code> is either <code>shipped</code> or <code>processing</code>.',
      kk: '<code>status</code> мәні <code>shipped</code> немесе <code>processing</code> болатын тапсырыстардың барлық бағандарын шығарыңыз.',
      ru: 'Выведите все столбцы заказов, у которых <code>status</code> равен <code>shipped</code> или <code>processing</code>.'
    },
    hint: {
      en: '<code>WHERE status IN (…)</code> with two quoted values inside the brackets.',
      kk: 'Жақшаның ішінде тырнақшадағы екі мәні бар <code>WHERE status IN (…)</code>.',
      ru: '<code>WHERE status IN (…)</code> с двумя значениями в кавычках внутри скобок.'
    },
    starter: '',
    solution: "SELECT * FROM orders WHERE status IN ('shipped', 'processing');"
  },

  {
    id: 'like',
    module: 'm2',
    title: {
      en: 'Text patterns: LIKE',
      kk: 'Мәтін үлгілері: LIKE',
      ru: 'Поиск по шаблону: LIKE'
    },
    theory: {
      en: `<p><code>LIKE</code> compares text with a pattern. Two wildcards are available:</p>
<ul><li><code>%</code> — any sequence of characters, including none;</li><li><code>_</code> — exactly one character.</li></ul>
<pre data-sql>SELECT name FROM products WHERE name LIKE '%Smart%';</pre>
<p>So <code>'A%'</code> means “starts with A”, <code>'%a'</code> — “ends with a”, and <code>'_____'</code> — “exactly five characters”. In SQLite, <code>LIKE</code> ignores the case of Latin letters.</p>`,
      kk: `<p><code>LIKE</code> мәтінді үлгімен салыстырады. Екі арнайы таңба бар:</p>
<ul><li><code>%</code> — кез келген таңбалар тізбегі, бос болуы да мүмкін;</li><li><code>_</code> — дәл бір таңба.</li></ul>
<pre data-sql>SELECT name FROM products WHERE name LIKE '%Smart%';</pre>
<p>Яғни <code>'A%'</code> — «A әрпінен басталады», <code>'%a'</code> — «a әрпімен аяқталады», ал <code>'_____'</code> — «дәл бес таңба». SQLite-та <code>LIKE</code> латын әріптерінің регистрін ескермейді.</p>`,
      ru: `<p><code>LIKE</code> сравнивает текст с шаблоном. В шаблоне есть два специальных символа:</p>
<ul><li><code>%</code> — любая последовательность символов, в том числе пустая;</li><li><code>_</code> — ровно один символ.</li></ul>
<pre data-sql>SELECT name FROM products WHERE name LIKE '%Smart%';</pre>
<p>То есть <code>'A%'</code> — «начинается с A», <code>'%a'</code> — «заканчивается на a», а <code>'_____'</code> — «ровно пять символов». В SQLite <code>LIKE</code> не различает регистр латинских букв.</p>`
    },
    task: {
      en: 'Find the customers whose last name ends in <code>ova</code>. Show <code>first_name</code> and <code>last_name</code>.',
      kk: 'Тегі <code>ova</code> әріптерімен аяқталатын сатып алушыларды табыңыз. <code>first_name</code> және <code>last_name</code> бағандарын шығарыңыз.',
      ru: 'Найдите покупателей, чья фамилия заканчивается на <code>ova</code>. Выведите <code>first_name</code> и <code>last_name</code>.'
    },
    hint: {
      en: 'The pattern for “ends with” puts <code>%</code> at the start: <code>\'%ova\'</code>.',
      kk: '«…мен аяқталады» үлгісінде <code>%</code> басында тұрады: <code>\'%ova\'</code>.',
      ru: 'В шаблоне «заканчивается на» знак <code>%</code> стоит в начале: <code>\'%ova\'</code>.'
    },
    starter: '',
    solution: "SELECT first_name, last_name FROM customers WHERE last_name LIKE '%ova';"
  },

  {
    id: 'null',
    module: 'm2',
    title: {
      en: 'Missing values: NULL',
      kk: 'Бос мәндер: NULL',
      ru: 'Отсутствующие значения: NULL'
    },
    theory: {
      en: `<p><code>NULL</code> marks a value that is unknown or absent. It is not zero and not an empty string. <code>NULL</code> is not equal to anything — not even to another <code>NULL</code> — so <code>email = NULL</code> never matches a single row.</p>
<p>Use the special operators <code>IS NULL</code> and <code>IS NOT NULL</code> instead:</p>
<pre data-sql>SELECT first_name, email
FROM customers
WHERE email IS NOT NULL;</pre>`,
      kk: `<p><code>NULL</code> белгісіз немесе жоқ мәнді білдіреді. Бұл нөл де емес, бос жол да емес. <code>NULL</code> ешнәрсеге тең емес — тіпті басқа <code>NULL</code>-ға да, сондықтан <code>email = NULL</code> шарты бірде-бір жолға сәйкес келмейді.</p>
<p>Оның орнына арнайы <code>IS NULL</code> және <code>IS NOT NULL</code> операторларын қолданыңыз:</p>
<pre data-sql>SELECT first_name, email
FROM customers
WHERE email IS NOT NULL;</pre>`,
      ru: `<p><code>NULL</code> обозначает неизвестное или отсутствующее значение. Это не ноль и не пустая строка. <code>NULL</code> не равен ничему — даже другому <code>NULL</code>, поэтому условие <code>email = NULL</code> не найдёт ни одной строки.</p>
<p>Вместо него используют специальные операторы <code>IS NULL</code> и <code>IS NOT NULL</code>:</p>
<pre data-sql>SELECT first_name, email
FROM customers
WHERE email IS NOT NULL;</pre>`
    },
    task: {
      en: 'Find the customers who did not provide an email. Show <code>first_name</code> and <code>last_name</code>.',
      kk: 'Email көрсетпеген сатып алушыларды табыңыз. <code>first_name</code> және <code>last_name</code> бағандарын шығарыңыз.',
      ru: 'Найдите покупателей, которые не указали email. Выведите <code>first_name</code> и <code>last_name</code>.'
    },
    hint: {
      en: 'The condition is <code>email IS NULL</code>, not <code>email = NULL</code>.',
      kk: 'Шарт: <code>email IS NULL</code>, <code>email = NULL</code> емес.',
      ru: 'Условие — <code>email IS NULL</code>, а не <code>email = NULL</code>.'
    },
    starter: '',
    solution: 'SELECT first_name, last_name FROM customers WHERE email IS NULL;'
  },

  /* ───────────── Module 3 · Aggregation ───────────── */
  {
    id: 'aggregates',
    module: 'm3',
    title: {
      en: 'Aggregate functions',
      kk: 'Агрегаттық функциялар',
      ru: 'Агрегатные функции'
    },
    theory: {
      en: `<p>Aggregate functions turn many rows into one value:</p>
<ul><li><code>COUNT</code> — number of rows,</li><li><code>SUM</code> — total,</li><li><code>AVG</code> — average,</li><li><code>MIN</code> and <code>MAX</code> — smallest and largest value.</li></ul>
<pre data-sql>SELECT COUNT(*)   AS products,
       MIN(price) AS cheapest,
       MAX(price) AS most_expensive,
       AVG(price) AS average
FROM products;</pre>
<p><code>COUNT(*)</code> counts rows, while <code>COUNT(email)</code> counts only rows where <code>email</code> is not <code>NULL</code>.</p>`,
      kk: `<p>Агрегаттық функциялар көп жолды бір мәнге айналдырады:</p>
<ul><li><code>COUNT</code> — жолдар саны,</li><li><code>SUM</code> — қосынды,</li><li><code>AVG</code> — орташа мән,</li><li><code>MIN</code> және <code>MAX</code> — ең кіші және ең үлкен мән.</li></ul>
<pre data-sql>SELECT COUNT(*)   AS products,
       MIN(price) AS cheapest,
       MAX(price) AS most_expensive,
       AVG(price) AS average
FROM products;</pre>
<p><code>COUNT(*)</code> жолдарды санайды, ал <code>COUNT(email)</code> тек <code>email</code> мәні <code>NULL</code> емес жолдарды санайды.</p>`,
      ru: `<p>Агрегатные функции превращают много строк в одно значение:</p>
<ul><li><code>COUNT</code> — количество строк,</li><li><code>SUM</code> — сумма,</li><li><code>AVG</code> — среднее,</li><li><code>MIN</code> и <code>MAX</code> — наименьшее и наибольшее значение.</li></ul>
<pre data-sql>SELECT COUNT(*)   AS products,
       MIN(price) AS cheapest,
       MAX(price) AS most_expensive,
       AVG(price) AS average
FROM products;</pre>
<p><code>COUNT(*)</code> считает строки, а <code>COUNT(email)</code> — только строки, где <code>email</code> не <code>NULL</code>.</p>`
    },
    task: {
      en: 'How many units of goods are there in the warehouse in total? Return a single number: the sum of the <code>stock</code> column.',
      kk: 'Қоймада барлығы қанша дана тауар бар? Бір ғана сан қайтарыңыз: <code>stock</code> бағанының қосындысы.',
      ru: 'Сколько всего единиц товара лежит на складе? Верните одно число — сумму по столбцу <code>stock</code>.'
    },
    hint: {
      en: '<code>SUM(stock)</code> from the <code>products</code> table.',
      kk: '<code>products</code> кестесінен <code>SUM(stock)</code>.',
      ru: '<code>SUM(stock)</code> из таблицы <code>products</code>.'
    },
    starter: '',
    solution: 'SELECT SUM(stock) FROM products;'
  },

  {
    id: 'group-by',
    module: 'm3',
    title: {
      en: 'Grouping: GROUP BY',
      kk: 'Топтау: GROUP BY',
      ru: 'Группировка: GROUP BY'
    },
    theory: {
      en: `<p><code>GROUP BY</code> splits rows into groups that share a value and computes the aggregate for each group separately:</p>
<pre data-sql>SELECT status, COUNT(*) AS orders
FROM orders
GROUP BY status;</pre>
<p>The rule to remember: every column in <code>SELECT</code> must either be listed in <code>GROUP BY</code> or be wrapped in an aggregate function. Otherwise it is unclear which of the group's values to show.</p>`,
      kk: `<p><code>GROUP BY</code> жолдарды ортақ мәні бар топтарға бөліп, агрегатты әр топ үшін жеке есептейді:</p>
<pre data-sql>SELECT status, COUNT(*) AS orders
FROM orders
GROUP BY status;</pre>
<p>Есте сақтайтын ереже: <code>SELECT</code> ішіндегі әр баған не <code>GROUP BY</code> бөлігінде көрсетілуі, не агрегаттық функцияның ішінде тұруы керек. Әйтпесе топтың қай мәнін шығару керегі түсініксіз болады.</p>`,
      ru: `<p><code>GROUP BY</code> разбивает строки на группы с одинаковым значением и считает агрегат для каждой группы отдельно:</p>
<pre data-sql>SELECT status, COUNT(*) AS orders
FROM orders
GROUP BY status;</pre>
<p>Главное правило: каждый столбец в <code>SELECT</code> должен либо стоять в <code>GROUP BY</code>, либо находиться внутри агрегатной функции. Иначе непонятно, какое из значений группы показывать.</p>`
    },
    task: {
      en: 'For each city, show the number of customers. Two columns: the city and the count.',
      kk: 'Әр қала үшін сатып алушылар санын шығарыңыз. Екі баған: қала және саны.',
      ru: 'Для каждого города выведите количество покупателей. Два столбца: город и количество.'
    },
    hint: {
      en: '<code>SELECT city, COUNT(*) … GROUP BY city</code>.',
      kk: '<code>SELECT city, COUNT(*) … GROUP BY city</code>.',
      ru: '<code>SELECT city, COUNT(*) … GROUP BY city</code>.'
    },
    starter: '',
    solution: 'SELECT city, COUNT(*) FROM customers GROUP BY city;'
  },

  {
    id: 'having',
    module: 'm3',
    title: {
      en: 'Filtering groups: HAVING',
      kk: 'Топтарды сүзу: HAVING',
      ru: 'Фильтрация групп: HAVING'
    },
    theory: {
      en: `<p><code>WHERE</code> filters rows <em>before</em> grouping, so it cannot use aggregates. To filter the groups themselves, use <code>HAVING</code>, which runs <em>after</em> the aggregates are computed:</p>
<pre data-sql>SELECT city, COUNT(*) AS customers
FROM customers
GROUP BY city
HAVING COUNT(*) &gt;= 3;</pre>
<p>The clauses of a query always come in this order:<br><code>SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT</code>.</p>`,
      kk: `<p><code>WHERE</code> жолдарды топтауға <em>дейін</em> сүзеді, сондықтан агрегаттарды қолдана алмайды. Топтардың өзін сүзу үшін агрегаттар есептелгеннен <em>кейін</em> орындалатын <code>HAVING</code> қолданылады:</p>
<pre data-sql>SELECT city, COUNT(*) AS customers
FROM customers
GROUP BY city
HAVING COUNT(*) &gt;= 3;</pre>
<p>Сұраныс бөліктері әрқашан осы ретпен жазылады:<br><code>SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT</code>.</p>`,
      ru: `<p><code>WHERE</code> отбирает строки <em>до</em> группировки, поэтому не может использовать агрегаты. Чтобы отфильтровать сами группы, используют <code>HAVING</code> — он срабатывает <em>после</em> вычисления агрегатов:</p>
<pre data-sql>SELECT city, COUNT(*) AS customers
FROM customers
GROUP BY city
HAVING COUNT(*) &gt;= 3;</pre>
<p>Части запроса всегда идут в таком порядке:<br><code>SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT</code>.</p>`
    },
    task: {
      en: 'Show the categories (<code>category_id</code>) that have at least three products, along with the number of products in each.',
      kk: 'Кемінде үш тауары бар санаттарды (<code>category_id</code>) әрқайсысындағы тауар санымен бірге шығарыңыз.',
      ru: 'Выведите категории (<code>category_id</code>), в которых не меньше трёх товаров, вместе с количеством товаров в каждой.'
    },
    hint: {
      en: 'Group <code>products</code> by <code>category_id</code> and add <code>HAVING COUNT(*) &gt;= 3</code>.',
      kk: '<code>products</code> кестесін <code>category_id</code> бойынша топтап, <code>HAVING COUNT(*) &gt;= 3</code> қосыңыз.',
      ru: 'Сгруппируйте <code>products</code> по <code>category_id</code> и добавьте <code>HAVING COUNT(*) &gt;= 3</code>.'
    },
    starter: '',
    solution: 'SELECT category_id, COUNT(*) FROM products GROUP BY category_id HAVING COUNT(*) >= 3;'
  },

  /* ───────────── Module 4 · Joins ───────────── */
  {
    id: 'inner-join',
    module: 'm4',
    title: {
      en: 'Joining tables: JOIN',
      kk: 'Кестелерді біріктіру: JOIN',
      ru: 'Соединение таблиц: JOIN'
    },
    theory: {
      en: `<p>Data is split across tables and connected by keys. The column <code>orders.customer_id</code> stores the <code>id</code> of a row in <code>customers</code>. Such a column is called a <b>foreign key</b>.</p>
<p><code>JOIN … ON</code> combines rows of two tables wherever the condition holds. When tables share column names, write <code>table.column</code>; short aliases keep it readable:</p>
<pre data-sql>SELECT p.name, c.name AS category
FROM products AS p
JOIN categories AS c ON p.category_id = c.id;</pre>
<p>A plain <code>JOIN</code> is an <b>inner</b> join: rows that have no match in the other table are left out.</p>`,
      kk: `<p>Деректер бірнеше кестеге бөлінген және кілттер арқылы байланысқан. <code>orders.customer_id</code> бағанында <code>customers</code> кестесіндегі жолдың <code>id</code> мәні сақталады. Мұндай баған <b>сыртқы кілт</b> (foreign key) деп аталады.</p>
<p><code>JOIN … ON</code> екі кестенің шарт орындалатын жолдарын біріктіреді. Кестелерде аттас бағандар болса, <code>кесте.баған</code> түрінде жазыңыз; қысқа бүркеншік аттар оқуды жеңілдетеді:</p>
<pre data-sql>SELECT p.name, c.name AS category
FROM products AS p
JOIN categories AS c ON p.category_id = c.id;</pre>
<p>Жай <code>JOIN</code> — бұл <b>ішкі</b> біріктіру: басқа кестеде жұбы жоқ жолдар нәтижеге кірмейді.</p>`,
      ru: `<p>Данные разложены по разным таблицам и связаны ключами. Столбец <code>orders.customer_id</code> хранит <code>id</code> строки из <code>customers</code>. Такой столбец называется <b>внешним ключом</b> (foreign key).</p>
<p><code>JOIN … ON</code> объединяет строки двух таблиц там, где выполняется условие. Если в таблицах есть одноимённые столбцы, пишите <code>таблица.столбец</code>; короткие псевдонимы делают запрос читаемым:</p>
<pre data-sql>SELECT p.name, c.name AS category
FROM products AS p
JOIN categories AS c ON p.category_id = c.id;</pre>
<p>Обычный <code>JOIN</code> — это <b>внутреннее</b> соединение: строки без пары в другой таблице в результат не попадают.</p>`
    },
    task: {
      en: 'For every order, show its <code>id</code>, <code>order_date</code> and the <code>first_name</code> of the customer who placed it.',
      kk: 'Әр тапсырыс үшін оның <code>id</code>, <code>order_date</code> мәндерін және тапсырыс берген сатып алушының <code>first_name</code> мәнін шығарыңыз.',
      ru: 'Для каждого заказа выведите его <code>id</code>, <code>order_date</code> и <code>first_name</code> покупателя, который его оформил.'
    },
    hint: {
      en: '<code>FROM orders o JOIN customers c ON o.customer_id = c.id</code>, then select <code>o.id, o.order_date, c.first_name</code>.',
      kk: '<code>FROM orders o JOIN customers c ON o.customer_id = c.id</code>, содан соң <code>o.id, o.order_date, c.first_name</code> таңдаңыз.',
      ru: '<code>FROM orders o JOIN customers c ON o.customer_id = c.id</code>, затем выберите <code>o.id, o.order_date, c.first_name</code>.'
    },
    starter: '',
    solution: 'SELECT o.id, o.order_date, c.first_name FROM orders AS o JOIN customers AS c ON o.customer_id = c.id;'
  },

  {
    id: 'left-join',
    module: 'm4',
    title: {
      en: 'Keeping unmatched rows: LEFT JOIN',
      kk: 'Жұбы жоқ жолдарды сақтау: LEFT JOIN',
      ru: 'Строки без пары: LEFT JOIN'
    },
    theory: {
      en: `<p>An inner join drops rows that have no match. <code>LEFT JOIN</code> keeps <em>every</em> row of the left table; where there is no match, the columns of the right table are filled with <code>NULL</code>:</p>
<pre data-sql>SELECT c.first_name, o.id AS order_id
FROM customers AS c
LEFT JOIN orders AS o ON o.customer_id = c.id;</pre>
<p>This gives a classic technique for finding rows <em>without</em> a pair: join with <code>LEFT JOIN</code>, then keep only the rows where the right side is <code>NULL</code>.</p>`,
      kk: `<p>Ішкі біріктіру жұбы жоқ жолдарды алып тастайды. <code>LEFT JOIN</code> сол жақ кестенің <em>барлық</em> жолдарын сақтайды; жұбы болмаса, оң жақ кестенің бағандары <code>NULL</code> мәнімен толтырылады:</p>
<pre data-sql>SELECT c.first_name, o.id AS order_id
FROM customers AS c
LEFT JOIN orders AS o ON o.customer_id = c.id;</pre>
<p>Осыдан жұбы <em>жоқ</em> жолдарды табудың классикалық тәсілі шығады: <code>LEFT JOIN</code> арқылы біріктіріп, оң жағы <code>NULL</code> болатын жолдарды ғана қалдыру.</p>`,
      ru: `<p>Внутреннее соединение отбрасывает строки без пары. <code>LEFT JOIN</code> сохраняет <em>все</em> строки левой таблицы; если пары нет, столбцы правой таблицы заполняются <code>NULL</code>:</p>
<pre data-sql>SELECT c.first_name, o.id AS order_id
FROM customers AS c
LEFT JOIN orders AS o ON o.customer_id = c.id;</pre>
<p>Отсюда классический приём поиска строк <em>без</em> пары: соединить через <code>LEFT JOIN</code> и оставить только строки, где правая часть равна <code>NULL</code>.</p>`
    },
    task: {
      en: 'Find the customers who have never placed an order. Show <code>first_name</code> and <code>last_name</code>.',
      kk: 'Бірде-бір тапсырыс бермеген сатып алушыларды табыңыз. <code>first_name</code> және <code>last_name</code> бағандарын шығарыңыз.',
      ru: 'Найдите покупателей, которые ни разу не делали заказ. Выведите <code>first_name</code> и <code>last_name</code>.'
    },
    hint: {
      en: 'Start from the example above and add <code>WHERE o.id IS NULL</code>.',
      kk: 'Жоғарыдағы мысалдан бастап, <code>WHERE o.id IS NULL</code> қосыңыз.',
      ru: 'Возьмите пример выше и добавьте <code>WHERE o.id IS NULL</code>.'
    },
    starter: '',
    solution: 'SELECT c.first_name, c.last_name FROM customers AS c LEFT JOIN orders AS o ON o.customer_id = c.id WHERE o.id IS NULL;'
  },

  {
    id: 'join-aggregate',
    module: 'm4',
    title: {
      en: 'Joins with grouping',
      kk: 'Біріктіру және топтау',
      ru: 'Соединения и группировка'
    },
    theory: {
      en: `<p>Joins and <code>GROUP BY</code> work well together. You can join as many tables as you need — each <code>JOIN</code> adds one more. Here is the total value of each order:</p>
<pre data-sql>SELECT oi.order_id,
       SUM(oi.quantity * p.price) AS total
FROM order_items AS oi
JOIN products AS p ON p.id = oi.product_id
GROUP BY oi.order_id
ORDER BY total DESC;</pre>
<p>Notice that <code>ORDER BY</code> can refer to an alias defined in <code>SELECT</code>.</p>`,
      kk: `<p>Біріктіру мен <code>GROUP BY</code> бірге жақсы жұмыс істейді. Қанша кесте керек болса, сонша біріктіруге болады — әр <code>JOIN</code> тағы бір кесте қосады. Мысалы, әр тапсырыстың жалпы құны:</p>
<pre data-sql>SELECT oi.order_id,
       SUM(oi.quantity * p.price) AS total
FROM order_items AS oi
JOIN products AS p ON p.id = oi.product_id
GROUP BY oi.order_id
ORDER BY total DESC;</pre>
<p><code>ORDER BY</code> бөлігі <code>SELECT</code> ішінде берілген бүркеншік атқа сілтей алатынына назар аударыңыз.</p>`,
      ru: `<p>Соединения и <code>GROUP BY</code> хорошо работают вместе. Соединять можно сколько угодно таблиц — каждый <code>JOIN</code> добавляет ещё одну. Вот общая стоимость каждого заказа:</p>
<pre data-sql>SELECT oi.order_id,
       SUM(oi.quantity * p.price) AS total
FROM order_items AS oi
JOIN products AS p ON p.id = oi.product_id
GROUP BY oi.order_id
ORDER BY total DESC;</pre>
<p>Обратите внимание: в <code>ORDER BY</code> можно ссылаться на псевдоним из <code>SELECT</code>.</p>`
    },
    task: {
      en: 'For each category that has sales, show its <code>name</code> and the number of units sold (the sum of <code>quantity</code> in <code>order_items</code>). Sort from the best-selling category down.',
      kk: 'Сатылымы бар әр санат үшін оның <code>name</code> мәнін және сатылған дана санын (<code>order_items</code> ішіндегі <code>quantity</code> қосындысы) шығарыңыз. Ең көп сатылған санаттан бастап сұрыптаңыз.',
      ru: 'Для каждой категории, в которой были продажи, выведите её <code>name</code> и количество проданных единиц (сумму <code>quantity</code> из <code>order_items</code>). Отсортируйте от самой продаваемой категории.'
    },
    hint: {
      en: 'Chain three tables: <code>order_items → products → categories</code>. Group by the category name and sort by <code>SUM(oi.quantity) DESC</code>.',
      kk: 'Үш кестені тізбектеңіз: <code>order_items → products → categories</code>. Санат аты бойынша топтап, <code>SUM(oi.quantity) DESC</code> бойынша сұрыптаңыз.',
      ru: 'Соедините три таблицы: <code>order_items → products → categories</code>. Сгруппируйте по имени категории и отсортируйте по <code>SUM(oi.quantity) DESC</code>.'
    },
    starter: '',
    solution: 'SELECT c.name, SUM(oi.quantity) AS sold FROM order_items AS oi JOIN products AS p ON p.id = oi.product_id JOIN categories AS c ON c.id = p.category_id GROUP BY c.name ORDER BY sold DESC;',
    ordered: true
  },

  /* ───────────── Module 5 · Subqueries and changing data ───────────── */
  {
    id: 'subquery',
    module: 'm5',
    title: {
      en: 'Subqueries',
      kk: 'Ішкі сұраныстар',
      ru: 'Подзапросы'
    },
    theory: {
      en: `<p>A subquery is a query in parentheses inside another query. If it returns a single value, it can be used anywhere a number or a string would fit:</p>
<pre data-sql>SELECT name, price
FROM products
WHERE price = (SELECT MIN(price) FROM products);</pre>
<p>A subquery that returns a column works with <code>IN</code>. For example, the customers who have at least one cancelled order:</p>
<pre data-sql>SELECT first_name, last_name
FROM customers
WHERE id IN (SELECT customer_id FROM orders WHERE status = 'cancelled');</pre>`,
      kk: `<p>Ішкі сұраныс — басқа сұраныстың ішінде жақшаға алынған сұраныс. Ол бір ғана мән қайтарса, оны сан немесе мәтін тұруы мүмкін кез келген жерде қолдануға болады:</p>
<pre data-sql>SELECT name, price
FROM products
WHERE price = (SELECT MIN(price) FROM products);</pre>
<p>Баған қайтаратын ішкі сұраныс <code>IN</code> операторымен жұмыс істейді. Мысалы, кемінде бір тапсырысы жойылған сатып алушылар:</p>
<pre data-sql>SELECT first_name, last_name
FROM customers
WHERE id IN (SELECT customer_id FROM orders WHERE status = 'cancelled');</pre>`,
      ru: `<p>Подзапрос — это запрос в скобках внутри другого запроса. Если он возвращает одно значение, его можно поставить везде, где уместно число или строка:</p>
<pre data-sql>SELECT name, price
FROM products
WHERE price = (SELECT MIN(price) FROM products);</pre>
<p>Подзапрос, возвращающий столбец, работает с <code>IN</code>. Например, покупатели, у которых есть хотя бы один отменённый заказ:</p>
<pre data-sql>SELECT first_name, last_name
FROM customers
WHERE id IN (SELECT customer_id FROM orders WHERE status = 'cancelled');</pre>`
    },
    task: {
      en: 'Show the <code>name</code> and <code>price</code> of the products that cost more than the average price of all products.',
      kk: 'Бағасы барлық тауарлардың орташа бағасынан жоғары тауарлардың <code>name</code> және <code>price</code> бағандарын шығарыңыз.',
      ru: 'Выведите <code>name</code> и <code>price</code> товаров, которые дороже средней цены всех товаров.'
    },
    hint: {
      en: 'Compare <code>price</code> with <code>(SELECT AVG(price) FROM products)</code>.',
      kk: '<code>price</code> мәнін <code>(SELECT AVG(price) FROM products)</code> мәнімен салыстырыңыз.',
      ru: 'Сравните <code>price</code> с <code>(SELECT AVG(price) FROM products)</code>.'
    },
    starter: '',
    solution: 'SELECT name, price FROM products WHERE price > (SELECT AVG(price) FROM products);'
  },

  {
    id: 'insert',
    module: 'm5',
    title: {
      en: 'Adding rows: INSERT',
      kk: 'Жол қосу: INSERT',
      ru: 'Добавление строк: INSERT'
    },
    theory: {
      en: `<p><code>INSERT INTO</code> adds new rows. List the columns in brackets, then the values in the same order after <code>VALUES</code>:</p>
<pre data-sql>INSERT INTO customers (id, first_name, last_name, city, registered_at)
VALUES (13, 'Asel', 'Mukanova', 'Pavlodar', '2024-12-01');

SELECT * FROM customers WHERE id = 13;</pre>
<p>Columns you leave out receive their default value, usually <code>NULL</code>. Several rows can be inserted at once by listing several groups of values separated by commas.</p>
<p>Don't worry about breaking anything: in lessons every run starts from a fresh copy of the database.</p>`,
      kk: `<p><code>INSERT INTO</code> жаңа жолдар қосады. Жақшада бағандарды, ал <code>VALUES</code> сөзінен кейін мәндерді сол ретпен жазыңыз:</p>
<pre data-sql>INSERT INTO customers (id, first_name, last_name, city, registered_at)
VALUES (13, 'Asel', 'Mukanova', 'Pavlodar', '2024-12-01');

SELECT * FROM customers WHERE id = 13;</pre>
<p>Көрсетілмеген бағандар әдепкі мәнді алады, әдетте <code>NULL</code>. Мәндердің бірнеше тобын үтір арқылы жазып, бірден бірнеше жол қосуға болады.</p>
<p>Бір нәрсені бұзып аламын деп қорықпаңыз: сабақтарда әр іске қосу дерекқордың таза көшірмесінен басталады.</p>`,
      ru: `<p><code>INSERT INTO</code> добавляет новые строки. В скобках перечисляют столбцы, а после <code>VALUES</code> — значения в том же порядке:</p>
<pre data-sql>INSERT INTO customers (id, first_name, last_name, city, registered_at)
VALUES (13, 'Asel', 'Mukanova', 'Pavlodar', '2024-12-01');

SELECT * FROM customers WHERE id = 13;</pre>
<p>Неуказанные столбцы получают значение по умолчанию, обычно <code>NULL</code>. Можно вставить сразу несколько строк, перечислив несколько групп значений через запятую.</p>
<p>Не бойтесь что-нибудь сломать: в уроках каждый запуск начинается с чистой копии базы.</p>`
    },
    task: {
      en: 'Add a new category with <code>id</code> 6 and the name <code>Toys</code>.',
      kk: '<code>id</code> мәні 6, атауы <code>Toys</code> болатын жаңа санат қосыңыз.',
      ru: 'Добавьте новую категорию с <code>id</code> 6 и названием <code>Toys</code>.'
    },
    hint: {
      en: "<code>INSERT INTO categories (id, name) VALUES (…, '…');</code>",
      kk: "<code>INSERT INTO categories (id, name) VALUES (…, '…');</code>",
      ru: "<code>INSERT INTO categories (id, name) VALUES (…, '…');</code>"
    },
    starter: '',
    solution: "INSERT INTO categories (id, name) VALUES (6, 'Toys');",
    check: 'SELECT id, name FROM categories ORDER BY id;'
  },

  {
    id: 'update',
    module: 'm5',
    title: {
      en: 'Changing rows: UPDATE',
      kk: 'Жолдарды өзгерту: UPDATE',
      ru: 'Изменение строк: UPDATE'
    },
    theory: {
      en: `<p><code>UPDATE</code> changes existing rows. <code>SET</code> says what to change, <code>WHERE</code> says which rows:</p>
<pre data-sql>UPDATE products
SET stock = 50
WHERE id = 15;

SELECT id, name, stock FROM products WHERE id = 15;</pre>
<p>A new value can be calculated from the old one, for example <code>SET price = price * 0.9</code> gives a 10% discount.</p>
<p><b>Be careful:</b> an <code>UPDATE</code> without <code>WHERE</code> changes every row of the table.</p>`,
      kk: `<p><code>UPDATE</code> бар жолдарды өзгертеді. <code>SET</code> не өзгеретінін, ал <code>WHERE</code> қай жолдар өзгеретінін көрсетеді:</p>
<pre data-sql>UPDATE products
SET stock = 50
WHERE id = 15;

SELECT id, name, stock FROM products WHERE id = 15;</pre>
<p>Жаңа мәнді ескі мәннен есептеуге болады: мысалы, <code>SET price = price * 0.9</code> 10% жеңілдік береді.</p>
<p><b>Абай болыңыз:</b> <code>WHERE</code> жоқ <code>UPDATE</code> кестенің барлық жолын өзгертеді.</p>`,
      ru: `<p><code>UPDATE</code> изменяет существующие строки. <code>SET</code> говорит, что поменять, а <code>WHERE</code> — в каких строках:</p>
<pre data-sql>UPDATE products
SET stock = 50
WHERE id = 15;

SELECT id, name, stock FROM products WHERE id = 15;</pre>
<p>Новое значение можно вычислить из старого: например, <code>SET price = price * 0.9</code> даёт скидку 10%.</p>
<p><b>Осторожно:</b> <code>UPDATE</code> без <code>WHERE</code> изменит все строки таблицы.</p>`
    },
    task: {
      en: 'The store raises the price of every book (<code>category_id = 2</code>) by 1 000 tenge. Write the <code>UPDATE</code>.',
      kk: 'Дүкен барлық кітаптың (<code>category_id = 2</code>) бағасын 1 000 теңгеге көтереді. Осыған <code>UPDATE</code> жазыңыз.',
      ru: 'Магазин поднимает цену всех книг (<code>category_id = 2</code>) на 1 000 тенге. Напишите <code>UPDATE</code>.'
    },
    hint: {
      en: '<code>SET price = price + 1000</code> and a condition on <code>category_id</code>.',
      kk: '<code>SET price = price + 1000</code> және <code>category_id</code> бойынша шарт.',
      ru: '<code>SET price = price + 1000</code> и условие на <code>category_id</code>.'
    },
    starter: '',
    solution: 'UPDATE products SET price = price + 1000 WHERE category_id = 2;',
    check: 'SELECT id, price FROM products ORDER BY id;'
  },

  {
    id: 'delete',
    module: 'm5',
    title: {
      en: 'Removing rows: DELETE',
      kk: 'Жолдарды жою: DELETE',
      ru: 'Удаление строк: DELETE'
    },
    theory: {
      en: `<p><code>DELETE FROM</code> removes the rows that match the <code>WHERE</code> condition:</p>
<pre data-sql>DELETE FROM order_items
WHERE quantity &gt; 2;</pre>
<p>Without <code>WHERE</code>, every row is deleted. A good habit before any <code>DELETE</code> or <code>UPDATE</code> is to run a <code>SELECT</code> with the same condition and look at exactly which rows will be affected.</p>`,
      kk: `<p><code>DELETE FROM</code> <code>WHERE</code> шартына сәйкес келетін жолдарды жояды:</p>
<pre data-sql>DELETE FROM order_items
WHERE quantity &gt; 2;</pre>
<p><code>WHERE</code> болмаса, барлық жол жойылады. Кез келген <code>DELETE</code> немесе <code>UPDATE</code> алдында дәл сол шартпен <code>SELECT</code> орындап, қай жолдар өзгеретінін көріп алу — жақсы әдет.</p>`,
      ru: `<p><code>DELETE FROM</code> удаляет строки, подходящие под условие <code>WHERE</code>:</p>
<pre data-sql>DELETE FROM order_items
WHERE quantity &gt; 2;</pre>
<p>Без <code>WHERE</code> будут удалены все строки. Хорошая привычка перед любым <code>DELETE</code> или <code>UPDATE</code> — выполнить <code>SELECT</code> с тем же условием и посмотреть, какие именно строки будут затронуты.</p>`
    },
    task: {
      en: 'Delete all orders with the status <code>cancelled</code>.',
      kk: 'Мәртебесі <code>cancelled</code> болатын барлық тапсырысты жойыңыз.',
      ru: 'Удалите все заказы со статусом <code>cancelled</code>.'
    },
    hint: {
      en: "<code>DELETE FROM orders WHERE status = '…';</code>",
      kk: "<code>DELETE FROM orders WHERE status = '…';</code>",
      ru: "<code>DELETE FROM orders WHERE status = '…';</code>"
    },
    starter: '',
    solution: "DELETE FROM orders WHERE status = 'cancelled';",
    check: 'SELECT id FROM orders ORDER BY id;'
  }
];
