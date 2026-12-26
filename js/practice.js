/*
 * Practice step for beginners: every task is a query with gaps.
 *   FILL[id].sql   the solution; words in [brackets] become gaps
 *   FILL[id].more  wrong words mixed in with the right ones
 * The question for the current gap depends on the line the gap is in.
 */
(function () {
  'use strict';
  const K = window.Keste;
  const GAP = '___';
  function T(en, kk, ru) { return { en: en, kk: kk, ru: ru }; }

  const FILL = {
    'select-all': { sql: 'SELECT [*]\nFROM [customers];', more: ['products', 'orders'] },
    'select-columns': { sql: 'SELECT [first_name], [last_name], [city]\nFROM [customers];', more: ['email', 'products'] },
    'distinct': { sql: 'SELECT [DISTINCT] [city]\nFROM [customers];', more: ['first_name', 'orders'] },
    'order-limit': { sql: 'SELECT [name], [price]\nFROM [products]\nORDER BY [price] [DESC]\nLIMIT [3];', more: ['stock', 'ASC'] },
    'where': { sql: 'SELECT [name], [price]\nFROM [products]\nWHERE [price] [<] [10000];', more: ['>', 'stock', 'customers'] },
    'and-or': { sql: 'SELECT name, price, stock\nFROM [products]\nWHERE [category_id] = [1] [AND] [stock] > [10];', more: ['OR', 'price', 'customers'] },
    'in-between': { sql: "SELECT [*]\nFROM [orders]\nWHERE [status] [IN] (['shipped'], ['processing']);", more: ['BETWEEN', "'delivered'", 'order_date'] },
    'like': { sql: "SELECT first_name, last_name\nFROM [customers]\nWHERE [last_name] [LIKE] ['%ova'];", more: ["'ova%'", 'first_name', '='] },
    'null': { sql: 'SELECT first_name, last_name\nFROM [customers]\nWHERE [email] [IS NULL];', more: ['IS NOT NULL', 'city', 'orders'] },
    'aggregates': { sql: 'SELECT [SUM(stock)]\nFROM [products];', more: ['COUNT(*)', 'AVG(stock)', 'MAX(stock)', 'orders'] },
    'group-by': { sql: 'SELECT [city], [COUNT(*)]\nFROM [customers]\nGROUP BY [city];', more: ['first_name', 'orders'] },
    'having': { sql: 'SELECT [category_id], [COUNT(*)]\nFROM [products]\nGROUP BY [category_id]\nHAVING [COUNT(*)] [>=] [3];', more: ['<', 'price'] },
    'inner-join': { sql: 'SELECT o.id, o.order_date, [c.first_name]\nFROM [orders] AS o\nJOIN [customers] AS c ON [o.customer_id] = [c.id];', more: ['products', 'o.id'] },
    'left-join': { sql: 'SELECT c.first_name, c.last_name\nFROM customers AS c\n[LEFT JOIN] [orders] AS o ON [o.customer_id] = [c.id]\nWHERE [o.id] [IS NULL];', more: ['JOIN', 'IS NOT NULL'] },
    'join-aggregate': { sql: 'SELECT [c.name], [COUNT(*)]\nFROM [products] AS p\nJOIN [categories] AS c ON [p.category_id] = [c.id]\nGROUP BY [c.name];', more: ['p.price', 'p.id', 'orders'] },
    'subquery': { sql: 'SELECT name, price\nFROM products\nWHERE [price] [>] (SELECT [AVG(price)] FROM [products]);', more: ['<', 'MIN(price)', 'stock'] },
    'insert': { sql: "INSERT INTO [categories] ([id], [name])\nVALUES ([6], ['Toys']);", more: ['products', 'price'] },
    'update': { sql: 'UPDATE [products]\nSET [price] = [price] + [1000]\nWHERE [category_id] = [2];', more: ['1', 'stock', 'categories'] },
    'delete': { sql: "DELETE FROM [orders]\nWHERE [status] = ['cancelled'];", more: ["'delivered'", 'customers', 'id'] }
  };

  const ASK = [
    [/^SELECT/, T('What should be shown?', 'Нені көрсету керек?', 'Что показать?')],
    [/^FROM/, T('From which table?', 'Қай кестеден?', 'Из какой таблицы?')],
    [/^JOIN/, T('Which table to attach, and which numbers must match?', 'Қай кестені қосамыз және қай нөмірлер сәйкес келуі керек?', 'Какую таблицу приклеить и какие номера должны совпасть?')],
    [/^(LEFT|___ (\w+ )?___ AS|___ \w+ AS)/, T('How to attach the table so that nobody is lost, and which numbers must match?', 'Ешкімді жоғалтпай қай кестені қосамыз және қай нөмірлер сәйкес келуі керек?', 'Как приклеить таблицу, чтобы никого не потерять, и какие номера должны совпасть?')],
    [/^WHERE/, T('Which rows are needed?', 'Қай жолдар керек?', 'Какие строки нужны?')],
    [/^GROUP BY/, T('Which column makes the piles?', 'Қай баған бойынша топтаймыз?', 'По какому столбцу раскладывать на кучки?')],
    [/^HAVING/, T('Which piles should stay?', 'Қай топтар қалады?', 'Какие кучки оставить?')],
    [/^ORDER BY/, T('Which column gives the order, and what comes first?', 'Қай баған бойынша реттейміз және не бірінші тұрады?', 'По какому столбцу расставить и что будет первым?')],
    [/^LIMIT/, T('How many rows should stay?', 'Неше жол қалады?', 'Сколько строк оставить?')],
    [/^INSERT/, T('Into which table and which columns?', 'Қай кестеге және қай бағандарға?', 'В какую таблицу и в какие столбцы?')],
    [/^VALUES/, T('What to write into these columns? Keep the same order.', 'Бұл бағандарға не жазамыз? Реті сол қалпы сақталсын.', 'Что вписать в эти столбцы? Порядок такой же.')],
    [/^UPDATE/, T('Which table are we changing?', 'Қай кестені өзгертеміз?', 'Какую таблицу меняем?')],
    [/^SET/, T('What should the new value be?', 'Жаңа мән қандай болады?', 'Каким станет новое значение?')],
    [/^DELETE/, T('Which table do we delete from?', 'Қай кестеден жоямыз?', 'Из какой таблицы удаляем?')]
  ];

  const DEL = T('Which rows should be deleted?', 'Қай жолдарды жоямыз?', 'Какие строки удалить?');
  const UPD = T('Which rows should change?', 'Қай жолдар өзгереді?', 'Какие строки изменить?');

  K.LESSONS.forEach(function (l) {
    const f = FILL[l.id];
    if (!f) return;
    const right = [];
    l.solution = f.sql.replace(/\[([^\]]+)\]/g, function (_, w) { if (right.indexOf(w) < 0) right.push(w); return w; });
    l.starter = f.sql.replace(/\[[^\]]+\]/g, GAP);
    l.words = right.concat(f.more).sort();
    l.aliases = {};
    l.solution.replace(/(\w+) AS (\w+)/g, function (_, table, a) { l.aliases[a] = table; });
  });

  K.GAP = GAP;
  K.gapsLeft = function (sql) { return (sql.match(/___/g) || []).length; };
  K.gapQuestion = function (sql) {
    const at = sql.indexOf(GAP);
    if (at < 0) return null;
    const line = sql.slice(sql.lastIndexOf('\n', at) + 1).split('\n')[0];
    if (/^WHERE/.test(line) && /^\s*DELETE/.test(sql)) return DEL;
    if (/^WHERE/.test(line) && /^\s*UPDATE/.test(sql)) return UPD;
    const hit = ASK.find(function (a) { return a[0].test(line); });
    return hit ? hit[1] : null;
  };

  /* The first line that differs from the solution (word order inside a line does not matter). */
  K.wrongLine = function (sql, lesson) {
    function lines(s) { return s.trim().split(/\n+/).map(function (x) { return x.trim(); }); }
    function key(s) { return (s.replace(/;/g, '').match(/'[^']*'|[\w.]+|[^\s\w]+/g) || []).map(function (w) { return w.charAt(0) === "'" ? w : w.toLowerCase(); }).sort().join(' '); }
    const a = lines(sql), b = lines(lesson.solution);
    if (a.length !== b.length) return null;
    for (let i = 0; i < a.length; i++) if (key(a[i]) !== key(b[i])) return a[i];
    return null;
  };

  /* ───────── lessons whose task did not follow from the explanation ───────── */

  function lesson(id) { return K.LESSONS.find(function (l) { return l.id === id; }); }
  function add(id, text) { const l = lesson(id); ['en', 'kk', 'ru'].forEach(function (g) { l.theory[g] += text[g]; }); }

  add('having', T('<p><code>&gt;=</code> means “this many or more”.</p>', '<p><code>&gt;=</code> — «осынша немесе одан көп» деген сөз.</p>', '<p><code>&gt;=</code> значит «столько или больше».</p>'));

  const paired = '<pre data-sql>SELECT c.first_name, o.id\nFROM customers AS c\nLEFT JOIN orders AS o ON o.customer_id = c.id\nWHERE o.id IS NOT NULL;</pre>';
  add('left-join', T('<p>Here is the opposite: only those who <b>do</b> have an order. The number <code>o.id</code> is filled in for them:</p>' + paired, '<p>Мынау керісінше: тек тапсырысы <b>бар</b> адамдар. Оларда <code>o.id</code> нөмірі толтырылған:</p>' + paired, '<p>Вот наоборот: только те, у кого заказ <b>есть</b>. У них номер <code>o.id</code> заполнен:</p>' + paired));

  const ja = lesson('join-aggregate');
  const perCustomer = '<pre data-sql>SELECT c.city, COUNT(*)\nFROM orders AS o\nJOIN customers AS c ON o.customer_id = c.id\nGROUP BY c.city;</pre>';
  ja.theory = T(
    '<p>How many orders came from each city? The orders are in <code>orders</code>, the city is in <code>customers</code>. So we join the two tables, make piles by city and count:</p>' + perCustomer + '<p>Read it line by line: what to show, the first table, the second table, the piles.</p>',
    '<p>Әр қаладан неше тапсырыс түсті? Тапсырыстар <code>orders</code> кестесінде, қала <code>customers</code> кестесінде. Сондықтан екі кестені қосып, қала бойынша топтап, санаймыз:</p>' + perCustomer + '<p>Жол-жолымен оқыңыз: не көрсету, бірінші кесте, екінші кесте, топтау.</p>',
    '<p>Сколько заказов пришло из каждого города? Заказы лежат в <code>orders</code>, а город — в <code>customers</code>. Значит, склеиваем две таблицы, раскладываем по городам и считаем:</p>' + perCustomer + '<p>Читай по строкам: что показать, первая таблица, вторая таблица, по чему разложить.</p>');
  ja.task = T(
    'How many products are there in each category? Show the category <code>name</code> and the number of products.',
    'Әр санатта неше тауар бар? Санаттың атауын (<code>name</code>) және тауар санын көрсетіңіз.',
    'Сколько товаров в каждой категории? Покажи название категории (<code>name</code>) и количество товаров.');
  ja.hint = T(
    'The category number is in both tables: <code>p.category_id</code> and <code>c.id</code>. Make piles by <code>c.name</code>.',
    'Санат нөмірі екі кестеде де бар: <code>p.category_id</code> және <code>c.id</code>. <code>c.name</code> бойынша топтаңыз.',
    'Номер категории есть в обеих таблицах: <code>p.category_id</code> и <code>c.id</code>. Раскладывай по <code>c.name</code>.');
  ja.mistake = T(
    'Making piles by one column and showing another. Show the same column that is in <code>GROUP BY</code>.',
    'Бір баған бойынша топтап, басқасын көрсету. <code>GROUP BY</code> ішіндегі бағанның өзін көрсетіңіз.',
    'Разложить по одному столбцу, а показать другой. Показывай тот же столбец, что стоит в <code>GROUP BY</code>.');
  ja.tables = ['products', 'categories'];
  ja.ordered = false;
  ja.quiz = {
    q: T('The query ends with <code>GROUP BY c.city</code>. What is one row of the answer?', 'Сұраныс <code>GROUP BY c.city</code> деп аяқталады. Жауаптың бір жолы нені білдіреді?', 'Запрос заканчивается на <code>GROUP BY c.city</code>. Что такое одна строка ответа?'),
    options: [T('One order', 'Бір тапсырыс', 'Один заказ'), T('One city', 'Бір қала', 'Один город'), T('One customer', 'Бір сатып алушы', 'Один покупатель')],
    answer: 1,
    explain: T('The piles are made by city, so each city gives one row.', 'Қала бойынша топтадық, сондықтан әр қала бір жол береді.', 'Раскладывали по городам, поэтому каждый город даёт одну строку.')
  };
  ja.visual = { steps: [
    { title: 'JOIN', cols: ['p.name', 'c.name'], rows: [['Laptop', 'Electronics'], ['Clean Code', 'Books'], ['Cable', 'Electronics'], ['Dictionary', 'Books'], ['Earbuds', 'Electronics']], row: ['g1', 'g2', 'g1', 'g2', 'g1'] },
    { arrow: 'GROUP BY c.name' },
    { title: 'result', cols: ['c.name', 'COUNT(*)'], rows: [['Electronics', 3], ['Books', 2]], row: ['g1', 'g2'], result: true }
  ] };

  /* ───────── interface strings ───────── */

  const STR = {
    'les.editorTitle': T('Fill in the gaps', 'Бос орындарды толтырыңыз', 'Заполни пропуски'),
    'les.editorBlank': T('Write your query here', 'Сұранысты осы жерге жазыңыз', 'Пиши свой запрос здесь'),
    'les.bankHow': T('Tap a word and it goes into the highlighted gap. Some words are extra.', 'Сөзді басыңыз — ол белгіленген бос орынға түседі. Артық сөздер де бар.', 'Нажми на слово, и оно встанет в выделенный пропуск. Есть лишние слова.'),
    'les.bankFull': T('All gaps are filled. Press “Check the answer”.', 'Бәрі толтырылды. «Жауапты тексеру» түймесін басыңыз.', 'Всё заполнено. Нажми «Проверить ответ».'),
    'les.toBlank': T('Write it all myself', 'Бәрін өзім жазамын', 'Написать всё самому'),
    'les.toGaps': T('Back to the query with gaps', 'Бос орындары бар сұранысқа қайту', 'Вернуть запрос с пропусками'),
    'ed.again': T('Start again', 'Қайта бастау', 'Начать заново'),
    'check.gaps': T('Gaps left to fill: {n}.', 'Толтырылмаған орын: {n}.', 'Осталось заполнить пропусков: {n}.'),
    'check.line': T('Look at this line again:', 'Мына жолды қайта қараңыз:', 'Посмотри ещё раз на эту строку:')
  };
  Object.keys(STR).forEach(function (k) { ['en', 'kk', 'ru'].forEach(function (g) { K.STRINGS[g][k] = STR[k][g]; }); });
})();
