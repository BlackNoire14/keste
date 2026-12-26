/*
 * Training database: a small online store.
 * The same seed is used by every lesson, so expected answers are stable.
 */
window.Keste = window.Keste || {};

Keste.SEED_SQL = `
CREATE TABLE categories (
  id   INTEGER PRIMARY KEY,
  name TEXT NOT NULL
);

CREATE TABLE products (
  id          INTEGER PRIMARY KEY,
  name        TEXT    NOT NULL,
  category_id INTEGER NOT NULL REFERENCES categories(id),
  price       INTEGER NOT NULL,
  stock       INTEGER NOT NULL
);

CREATE TABLE customers (
  id            INTEGER PRIMARY KEY,
  first_name    TEXT NOT NULL,
  last_name     TEXT NOT NULL,
  city          TEXT NOT NULL,
  email         TEXT,
  registered_at TEXT NOT NULL
);

CREATE TABLE orders (
  id          INTEGER PRIMARY KEY,
  customer_id INTEGER NOT NULL REFERENCES customers(id),
  order_date  TEXT    NOT NULL,
  status      TEXT    NOT NULL
);

CREATE TABLE order_items (
  id         INTEGER PRIMARY KEY,
  order_id   INTEGER NOT NULL REFERENCES orders(id),
  product_id INTEGER NOT NULL REFERENCES products(id),
  quantity   INTEGER NOT NULL
);

INSERT INTO categories (id, name) VALUES
  (1, 'Electronics'),
  (2, 'Books'),
  (3, 'Clothing'),
  (4, 'Home'),
  (5, 'Sports');

INSERT INTO products (id, name, category_id, price, stock) VALUES
  (1,  'Smartphone Galaxy A55',     1, 189990,  14),
  (2,  'Laptop ThinkPad E14',       1, 429990,   6),
  (3,  'Wireless Earbuds',          1,  24990,  35),
  (4,  'USB-C Cable 2m',            1,   3490, 120),
  (5,  'Smart Watch Fit 3',         1,  59990,   8),
  (6,  'The Path of Abai',          2,   7990,  22),
  (7,  'Clean Code',                2,  12490,   9),
  (8,  'SQL for Beginners',         2,   8990,  17),
  (9,  'Kazakh-English Dictionary', 2,   5990,   4),
  (10, 'Winter Jacket',             3,  54990,  11),
  (11, 'Cotton T-Shirt',            3,   6490,  60),
  (12, 'Running Shoes',             5,  39990,  15),
  (13, 'Yoga Mat',                  5,   9990,  25),
  (14, 'Electric Kettle',           4,  14990,  18),
  (15, 'Desk Lamp',                 4,  11990,   0),
  (16, 'Dumbbell Set 10kg',         5,  27990,   7);

INSERT INTO customers (id, first_name, last_name, city, email, registered_at) VALUES
  (1,  'Aigerim', 'Nurlanova',   'Almaty',    'aigerim.n@mail.kz',   '2024-01-15'),
  (2,  'Daniyar', 'Seitkali',    'Astana',    'daniyar.s@gmail.com', '2024-02-03'),
  (3,  'Madina',  'Akhmetova',   'Almaty',    NULL,                  '2024-02-20'),
  (4,  'Arman',   'Zhaksylykov', 'Shymkent',  'arman.zh@mail.kz',    '2024-03-11'),
  (5,  'Elena',   'Petrova',     'Karaganda', 'elena.p@yandex.kz',   '2024-03-28'),
  (6,  'Timur',   'Bekov',       'Astana',    'timur.b@gmail.com',   '2024-04-09'),
  (7,  'Dana',    'Omarova',     'Almaty',    'dana.o@mail.kz',      '2024-05-17'),
  (8,  'Yerlan',  'Kassymov',    'Aktobe',    NULL,                  '2024-06-02'),
  (9,  'Aliya',   'Sultanova',   'Astana',    'aliya.s@gmail.com',   '2024-06-25'),
  (10, 'Nurlan',  'Abenov',      'Almaty',    'nurlan.a@mail.kz',    '2024-07-30'),
  (11, 'Sofia',   'Kim',         'Shymkent',  'sofia.kim@gmail.com', '2024-08-14'),
  (12, 'Ruslan',  'Tulegenov',   'Karaganda', NULL,                  '2024-09-05');

INSERT INTO orders (id, customer_id, order_date, status) VALUES
  (1,  1,  '2024-03-02', 'delivered'),
  (2,  2,  '2024-03-15', 'delivered'),
  (3,  1,  '2024-04-01', 'delivered'),
  (4,  4,  '2024-04-18', 'cancelled'),
  (5,  5,  '2024-05-06', 'delivered'),
  (6,  6,  '2024-05-21', 'delivered'),
  (7,  7,  '2024-06-10', 'shipped'),
  (8,  2,  '2024-06-30', 'delivered'),
  (9,  9,  '2024-07-14', 'cancelled'),
  (10, 10, '2024-08-03', 'delivered'),
  (11, 1,  '2024-09-12', 'shipped'),
  (12, 6,  '2024-10-01', 'processing'),
  (13, 11, '2024-10-19', 'processing'),
  (14, 7,  '2024-11-05', 'delivered');

INSERT INTO order_items (id, order_id, product_id, quantity) VALUES
  (1,  1,  1,  1),
  (2,  1,  4,  2),
  (3,  2,  7,  1),
  (4,  2,  8,  1),
  (5,  3,  3,  1),
  (6,  4,  10, 1),
  (7,  5,  14, 1),
  (8,  5,  15, 1),
  (9,  6,  12, 1),
  (10, 6,  13, 2),
  (11, 7,  2,  1),
  (12, 8,  6,  2),
  (13, 9,  11, 3),
  (14, 10, 5,  1),
  (15, 10, 4,  1),
  (16, 11, 9,  1),
  (17, 12, 16, 1),
  (18, 13, 11, 1),
  (19, 14, 8,  1),
  (20, 14, 4,  3);
`;

Keste.TABLE_ORDER = ['customers', 'orders', 'order_items', 'products', 'categories'];

Keste.TABLE_DOCS = {
  customers: {
    en: 'Registered store customers. Some of them have not left an email.',
    kk: 'Дүкенде тіркелген сатып алушылар. Кейбіреулері email қалдырмаған.',
    ru: 'Зарегистрированные покупатели магазина. Некоторые не указали email.'
  },
  orders: {
    en: 'Orders placed by customers. Status: delivered, shipped, processing or cancelled.',
    kk: 'Сатып алушылардың тапсырыстары. Мәртебесі: delivered, shipped, processing немесе cancelled.',
    ru: 'Заказы покупателей. Статус: delivered, shipped, processing или cancelled.'
  },
  order_items: {
    en: 'Order lines: which product and how many units are in each order.',
    kk: 'Тапсырыс жолдары: әр тапсырыста қай тауар және қанша дана бар.',
    ru: 'Позиции заказов: какой товар и в каком количестве входит в заказ.'
  },
  products: {
    en: 'Store catalogue. Prices are in tenge, stock is the number of units in the warehouse.',
    kk: 'Дүкен каталогы. Бағасы теңгемен, stock — қоймадағы дана саны.',
    ru: 'Каталог магазина. Цена в тенге, stock — количество единиц на складе.'
  },
  categories: {
    en: 'Product categories.',
    kk: 'Тауар санаттары.',
    ru: 'Категории товаров.'
  }
};
