/*
 * Application shell: SQL engine, answer checking, routing and every screen.
 *
 * Routes:
 *   #/                         home page
 *   #/learn/<lesson>/<step>    lesson; step = learn | practice | quiz | done
 *   #/playground  #/schema  #/cheatsheet  #/profile
 */
(function () {
  'use strict';

  const K = window.Keste;
  const G = K.Game;
  const SQLJS_CDN = 'vendor/sqljs/'; // sql.js 1.8.0 is bundled with the app (works offline)
  const MAX_ROWS = 500;
  const STEPS = ['learn', 'practice', 'quiz', 'done'];

  function esc(s) {
    return String(s === null || s === undefined ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ───────────── persistence ───────────── */

  const store = {
    get: function (key, fallback) {
      try {
        const v = localStorage.getItem('keste.' + key);
        return v === null ? fallback : JSON.parse(v);
      } catch (e) { return fallback; }
    },
    set: function (key, value) {
      try { localStorage.setItem('keste.' + key, JSON.stringify(value)); } catch (e) { /* storage full or disabled */ }
    },
    remove: function (key) {
      try { localStorage.removeItem('keste.' + key); } catch (e) { /* ignore */ }
    }
  };

  function detectLang() {
    const nav = (navigator.language || 'ru').toLowerCase();
    if (nav.indexOf('kk') === 0) return 'kk';
    if (nav.indexOf('en') === 0) return 'en';
    return 'ru';
  }

  const state = {
    lang: store.get('lang', detectLang()),
    done: new Set(store.get('done', [])),
    code: store.get('code', {}),
    playCode: store.get('playCode', 'SELECT *\nFROM customers\nLIMIT 10;'),
    history: store.get('history', []),
    lessonXp: store.get('lessonXp', {}),
    SQL: null,
    base: null,
    play: null,
    engineFailed: false,
    renderId: 0,
    lastOutcome: null,
    playOutcome: null
  };
  if (!K.STRINGS[state.lang]) state.lang = 'ru';
  G.attach(state.done);

  /* ───────────── i18n ───────────── */

  function t(key, params) {
    let s = (K.STRINGS[state.lang] && K.STRINGS[state.lang][key]) || K.STRINGS.en[key] || key;
    if (params) {
      Object.keys(params).forEach(function (p) {
        s = s.split('{' + p + '}').join(String(params[p]));
      });
    }
    return s;
  }

  function L(obj) {
    if (obj === null || obj === undefined) return '';
    if (typeof obj === 'string') return obj;
    return obj[state.lang] || obj.en;
  }

  function rows(n) { return n + ' ' + K.rowsWord(state.lang, n); }
  function cols(n) { return n + ' ' + K.colsWord(state.lang, n); }
  function pad(n) { return n < 10 ? '0' + n : String(n); }
  function locale() { return state.lang === 'kk' ? 'kk-KZ' : state.lang === 'ru' ? 'ru-RU' : 'en-GB'; }

  K.t = t;
  K.L = L;

  /* ───────────── icons ───────────── */

  function svg(body, vb) {
    return '<svg viewBox="' + (vb || '0 0 24 24') + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + '</svg>';
  }

  const ICON = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/></svg>',
    check: svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
    cross: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
    reset: svg('<path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5"/>'),
    right: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    left: svg('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
    bulb: svg('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.8V16h5v-.3c0-.7.4-1.4 1-1.8A6 6 0 0 0 12 3z"/>'),
    eye: svg('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
    list: svg('<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>'),
    key: svg('<circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v3"/>'),
    table: svg('<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M9.5 9.5V20"/>'),
    chat: svg('<path d="M4 5h16v11H10l-4.5 3.5V16H4z"/>'),
    warn: svg('<path d="M12 3.5l9.5 16.5h-19z"/><path d="M12 10v4M12 17h.01"/>'),
    help: svg('<circle cx="12" cy="12" r="9.5"/><path d="M9.3 9.3a2.8 2.8 0 1 1 3.9 2.5c-.8.4-1.2.9-1.2 1.7v.5M12 17h.01"/>'),
    replay: svg('<path d="M20 12a8 8 0 1 1-2.4-5.7M20 4v4.5h-4.5"/>'),
    lock: svg('<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>'),
    print: svg('<path d="M7 9V3.5h10V9M7 17H4V9h16v8h-3M7 14h10v7H7z"/>'),
    sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
    moon: svg('<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>'),
    book: svg('<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>'),
    code: svg('<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16"/>'),
    flag: svg('<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'),
    trophy: svg('<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>'),
    database: svg('<ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>'),
    sheet: svg('<path d="M14 3H6.5A2.5 2.5 0 0 0 4 5.5v13A2.5 2.5 0 0 0 6.5 21h11a2.5 2.5 0 0 0 2.5-2.5V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>'),
    terminal: svg('<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M7 9l3 3-3 3M12.5 15H17"/>'),
    home: svg('<path d="M3 11l9-7 9 7M5.5 9.5V20h13V9.5"/>'),
    spark: svg('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>'),
    star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z" fill="currentColor"/></svg>'
  };

  /* ───────────── SQL engine ───────────── */

  const ready = new Promise(function (resolve, reject) {
    if (typeof window.initSqlJs !== 'function') {
      reject(new Error('sql.js is not available'));
      return;
    }
    window.initSqlJs({ locateFile: function (file) { return SQLJS_CDN + file; } })
      .then(function (SQL) {
        const db = new SQL.Database();
        db.run(K.SEED_SQL);
        state.SQL = SQL;
        state.base = db.export();
        db.close();
        state.play = freshDb();
        resolve();
      })
      .catch(reject);
  });
  ready.catch(function () {
    state.engineFailed = true;
    render(true);
  });

  function freshDb() {
    return new state.SQL.Database(state.base);
  }

  function cleanError(msg) {
    return String(msg || '').replace(/^Error:\s*/, '');
  }

  /* Runs every statement; reports the last result set, or the number of changed rows. */
  function execute(db, sql) {
    if (!sql || !sql.trim()) return { type: 'empty' };
    const t0 = performance.now();
    let last = null;
    let changes = 0;
    let statements = 0;
    try {
      const it = db.iterateStatements(sql);
      for (let stmt = it.next(); !stmt.done; stmt = it.next()) {
        const s = stmt.value;
        statements++;
        const columns = s.getColumnNames();
        if (columns.length) {
          const values = [];
          while (s.step()) values.push(s.get());
          last = { columns: columns, values: values };
        } else {
          s.step();
          changes += db.getRowsModified();
        }
        s.free();
      }
    } catch (e) {
      return { type: 'error', message: cleanError(e && e.message) };
    }
    const ms = performance.now() - t0;
    if (!statements) return { type: 'empty' };
    if (last) return { type: 'rows', columns: last.columns, values: last.values, ms: ms };
    return { type: 'ok', changes: changes, ms: ms };
  }

  function runFresh(sql) {
    const db = freshDb();
    const out = execute(db, sql);
    db.close();
    return out;
  }

  /* ───────────── answer checking ───────────── */

  function norm(v) {
    if (v === null || v === undefined) return null;
    if (typeof v === 'number') return Math.round(v * 100) / 100;
    if (v instanceof Uint8Array) return '[blob]';
    return String(v);
  }

  function keyOf(row) {
    return JSON.stringify(row.map(norm));
  }

  function compare(actual, expected, ordered) {
    if (!actual || actual.type !== 'rows') return { ok: false, reason: 'noResult' };
    if (actual.columns.length !== expected.columns.length) {
      return { ok: false, reason: 'cols', e: expected.columns.length, a: actual.columns.length };
    }
    if (actual.values.length !== expected.values.length) {
      return { ok: false, reason: 'rows', e: expected.values.length, a: actual.values.length };
    }
    const a = actual.values.map(keyOf);
    const e = expected.values.map(keyOf);
    if (ordered && a.join('\n') === e.join('\n')) return { ok: true };
    const as = a.slice().sort().join('\n');
    const es = e.slice().sort().join('\n');
    if (as !== es) return { ok: false, reason: 'values' };
    return ordered ? { ok: false, reason: 'order' } : { ok: true };
  }

  function expectedOf(lesson) {
    const db = freshDb();
    let out = execute(db, lesson.solution);
    if (lesson.check) out = execute(db, lesson.check);
    db.close();
    return out;
  }

  function checkLesson(lesson, code) {
    if (!code.trim()) return { ok: false, key: 'check.empty' };

    const db = freshDb();
    const shown = execute(db, code);
    if (shown.type === 'error') {
      db.close();
      return { ok: false, key: 'check.error', detail: shown.message, outcome: shown };
    }
    const actual = lesson.check ? execute(db, lesson.check) : shown;
    db.close();

    const r = compare(actual, expectedOf(lesson), !!(lesson.ordered || lesson.check));
    if (r.ok) return { ok: true, key: 'check.correct', outcome: lesson.check ? actual : shown };
    if (lesson.check) return { ok: false, key: 'check.state', outcome: actual };
    return { ok: false, key: 'check.' + r.reason, params: { e: r.e, a: r.a }, outcome: shown };
  }

  /* ───────────── progress & rewards ───────────── */

  function markDone(id) {
    if (state.done.has(id)) return false;
    state.done.add(id);
    store.set('done', Array.from(state.done));
    if (K.LESSONS.every(function (l) { return state.done.has(l.id); }) && !store.get('finishedAt', null)) {
      store.set('finishedAt', Date.now());
    }
    return true;
  }

  function addLessonXp(id, n) {
    if (!n) return;
    state.lessonXp[id] = (state.lessonXp[id] || 0) + n;
    store.set('lessonXp', state.lessonXp);
  }

  function nextLessonToStudy() {
    return K.LESSONS.find(function (l) { return !state.done.has(l.id); }) || K.LESSONS[0];
  }

  function levelName(i) { return t('level.' + i); }

  function updateProgress() {
    const el = document.getElementById('progress');
    if (!el) return;
    const lv = G.level();
    el.querySelector('.level-badge').textContent = lv.index + 1;
    el.querySelector('.level-name').textContent = levelName(lv.index);
    el.querySelector('.level-xp').textContent = lv.xp + ' XP';
    el.querySelector('.level-fill').style.width = (lv.pct * 100).toFixed(1) + '%';
    el.setAttribute('aria-label', t('level.label', { n: lv.index + 1 }) + ' — ' + levelName(lv.index) + ', ' + lv.xp + ' XP');
    el.setAttribute('title', lv.to ? t('level.next', { n: lv.toNext }) : t('level.max'));
  }

  function announce(unlocked) {
    (unlocked || []).forEach(function (a, i) {
      setTimeout(function () {
        K.toast({
          kind: 'ach',
          icon: K.achIcon(a.icon),
          title: esc(t('ach.unlocked')) + ': ' + esc(L(a.title)),
          text: esc(L(a.desc)),
          ms: 4800
        });
      }, 500 + i * 700);
    });
  }

  function rewardXp(gain, reasonKey) {
    if (!gain) return;
    const before = G.level().index;
    K.toast({ kind: 'xp', icon: ICON.star, title: esc(t('xp.gain', { n: gain })), text: esc(t(reasonKey)) });
    updateProgress();
    const after = G.level();
    if (after.index > before) {
      setTimeout(function () {
        K.toast({ kind: 'level', icon: '<b>' + (after.index + 1) + '</b>', title: esc(t('level.label', { n: after.index + 1 })), text: esc(levelName(after.index)), ms: 5000 });
      }, 350);
    }
  }

  function countRun(where) {
    announce(G.run(where));
  }

  let saveTimer = null;
  function saveCodeSoon() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      store.set('code', state.code);
      store.set('playCode', state.playCode);
    }, 250);
  }

  /* ───────────── result rendering ───────────── */

  function formatCell(v) {
    if (v === null || v === undefined) return '<td class="is-null">NULL</td>';
    if (typeof v === 'number') {
      const s = Number.isInteger(v) ? String(v) : String(Math.round(v * 10000) / 10000);
      return '<td class="is-num">' + s + '</td>';
    }
    if (v instanceof Uint8Array) return '<td class="is-null">BLOB</td>';
    return '<td>' + esc(String(v)) + '</td>';
  }

  function tableHtml(columns, values, extraClass) {
    let h = '<table class="data-table ' + (extraClass || '') + '"><thead><tr>';
    columns.forEach(function (c) { h += '<th scope="col">' + esc(c) + '</th>'; });
    h += '</tr></thead><tbody>';
    values.slice(0, MAX_ROWS).forEach(function (row) {
      h += '<tr>';
      row.forEach(function (v) { h += formatCell(v); });
      h += '</tr>';
    });
    return h + '</tbody></table>';
  }

  function msText(ms) { return (ms < 1 ? '<1' : Math.round(ms)) + ' ms'; }

  /* Returns { meta, html } for any outcome of execute(). */
  function outcomeView(outcome) {
    if (!outcome) {
      return { meta: '', html: '<div class="empty-state">' + ICON.play + '<p>' + esc(t('res.empty')) + '</p></div>' };
    }
    if (outcome.type === 'empty') {
      return { meta: '', html: '<div class="empty-state"><p>' + esc(t('res.nothing')) + '</p></div>' };
    }
    if (outcome.type === 'error') {
      return {
        meta: '',
        html: '<div class="sql-error"><p class="sql-error-label">' + ICON.warn + esc(t('res.error')) + '</p><pre>' + esc(outcome.message) + '</pre></div>'
      };
    }
    if (outcome.type === 'ok') {
      return { meta: msText(outcome.ms), html: '<div class="empty-state is-ok">' + ICON.check + '<p>' + esc(t('res.ok', { n: outcome.changes })) + '</p></div>' };
    }
    let h = '<div class="table-scroll">' + tableHtml(outcome.columns, outcome.values) + '</div>';
    if (!outcome.values.length) h += '<p class="table-note">' + esc(t('res.noRows')) + '</p>';
    if (outcome.values.length > MAX_ROWS) h += '<p class="table-note">' + esc(t('res.truncated', { n: MAX_ROWS })) + '</p>';
    return { meta: rows(outcome.values.length) + ' · ' + msText(outcome.ms), html: h };
  }

  /* Highlights <pre data-sql> blocks and gives each a Run button with its result shown underneath. */
  function enhanceCodeBlocks(root, onRun) {
    root.querySelectorAll('pre[data-sql]').forEach(function (pre) {
      const src = pre.textContent.trim();
      const wrap = document.createElement('div');
      wrap.className = 'example';
      wrap.innerHTML =
        '<div class="example-code">' +
          '<pre class="code">' + K.highlight(src) + '</pre>' +
          '<button type="button" class="btn btn-run btn-sm">' + ICON.play + esc(t('ed.run')) + '</button>' +
        '</div>' +
        '<div class="example-result" hidden></div>';
      pre.replaceWith(wrap);
      const out = wrap.querySelector('.example-result');
      wrap.querySelector('.btn-run').addEventListener('click', function () {
        const outcome = runFresh(src);
        const v = outcomeView(outcome);
        out.hidden = false;
        out.innerHTML = (v.meta ? '<p class="example-meta">' + esc(t('res.title')) + ' · ' + esc(v.meta) + '</p>' : '') + v.html;
        if (onRun) onRun();
      });
    });
  }

  /* ───────────── modal ───────────── */

  function openModal(html, opts) {
    opts = opts || {};
    const back = document.createElement('div');
    back.className = 'modal-backdrop';
    back.innerHTML = '<div class="modal' + (opts.wide ? ' is-wide' : '') + '" role="dialog" aria-modal="true">' +
      '<button type="button" class="modal-x" data-close aria-label="' + esc(t('common.close')) + '">' + ICON.cross + '</button>' +
      html + '</div>';
    document.body.appendChild(back);
    document.body.classList.add('no-scroll');
    requestAnimationFrame(function () { back.classList.add('is-open'); });
    function close() {
      back.classList.remove('is-open');
      document.body.classList.remove('no-scroll');
      document.removeEventListener('keydown', onKey);
      setTimeout(function () { back.remove(); }, 200);
      if (opts.onClose) opts.onClose();
    }
    function onKey(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', onKey);
    back.addEventListener('click', function (e) {
      if (e.target === back || e.target.closest('[data-close]')) close();
    });
    const focusEl = back.querySelector('.btn[data-close]') || back.querySelector('[data-close]');
    if (focusEl) focusEl.focus();
    return close;
  }

  function showTour() {
    const steps = [
      { icon: ICON.book, text: t('tour.s1') },
      { icon: ICON.code, text: t('tour.s2') },
      { icon: ICON.check, text: t('tour.s3') },
      { icon: ICON.flag, text: t('tour.s4') }
    ];
    openModal(
      '<h2 class="modal-title">' + esc(t('tour.title')) + '</h2>' +
      '<ol class="tour">' + steps.map(function (s, i) {
        return '<li class="tour-' + (i + 1) + '"><span class="tour-icon">' + s.icon + '</span><p>' + s.text + '</p></li>';
      }).join('') + '</ol>' +
      '<p class="tour-bonus">' + ICON.star + esc(t('learn.bonus')) + '</p>' +
      '<div class="modal-actions"><button type="button" class="btn btn-primary btn-lg" data-close>' + esc(t('tour.ok')) + ICON.right + '</button></div>',
      { onClose: function () { store.set('tour', true); } }
    );
  }

  function showTablePreview(name) {
    const out = runFresh('SELECT * FROM ' + name + ';');
    const v = outcomeView(out);
    openModal(
      '<h2 class="modal-title">' + ICON.table + esc(t('les.preview', { name: name })) + '</h2>' +
      (K.TABLE_DOCS[name] ? '<p class="modal-lead">' + esc(L(K.TABLE_DOCS[name])) + '</p>' : '') +
      '<p class="modal-meta">' + esc(v.meta) + '</p>' +
      '<div class="modal-table">' + v.html + '</div>',
      { wide: true }
    );
  }

  /* ───────────── chrome: header, language, theme ───────────── */

  function applyStatic() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-title]').forEach(function (el) {
      const v = t(el.getAttribute('data-i18n-title'));
      el.setAttribute('title', v);
      el.setAttribute('aria-label', v);
    });
    const langBox = document.getElementById('lang-switch');
    langBox.setAttribute('aria-label', t('lang.label'));
    langBox.querySelectorAll('button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === state.lang));
    });
    updateProgress();
  }

  function buildNavIcons() {
    const map = { learn: ICON.book, playground: ICON.terminal, cheatsheet: ICON.sheet, schema: ICON.database, profile: ICON.trophy };
    document.querySelectorAll('.nav a[data-route]').forEach(function (a) {
      const ic = document.createElement('span');
      ic.className = 'nav-icon';
      ic.innerHTML = map[a.dataset.route] || '';
      a.prepend(ic);
    });
  }

  function buildLangSwitch() {
    const box = document.getElementById('lang-switch');
    box.innerHTML = K.LANGS.map(function (l) {
      return '<button type="button" data-lang="' + l.code + '" lang="' + l.code + '" title="' + l.name + '">' + l.label + '</button>';
    }).join('');
    box.addEventListener('click', function (e) {
      const b = e.target.closest('button[data-lang]');
      if (!b || b.dataset.lang === state.lang) return;
      state.lang = b.dataset.lang;
      store.set('lang', state.lang);
      applyStatic();
      render(true);
    });
  }

  function currentTheme() {
    const set = document.documentElement.getAttribute('data-theme');
    if (set) return set;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function paintThemeButton() {
    document.getElementById('theme-toggle').innerHTML = currentTheme() === 'dark' ? ICON.sun : ICON.moon;
  }

  function initTheme() {
    const saved = store.get('theme', null);
    if (saved) document.documentElement.setAttribute('data-theme', saved);
    paintThemeButton();
    document.getElementById('theme-toggle').addEventListener('click', function () {
      const next = currentTheme() === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      store.set('theme', next);
      paintThemeButton();
    });
  }

  /* ───────────── routing ───────────── */

  function parseRoute() {
    const parts = location.hash.replace(/^#\/?/, '').split('/');
    return { name: parts[0] || 'home', arg: decodeURIComponent(parts[1] || ''), sub: decodeURIComponent(parts[2] || '') };
  }

  const view = function () { return document.getElementById('view'); };

  function render(keepScroll) {
    const r = parseRoute();
    const id = ++state.renderId;
    const y = window.scrollY;

    document.querySelectorAll('[data-route]').forEach(function (a) {
      if (a.dataset.route === r.name) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    document.body.dataset.route = r.name;

    const needsEngine = r.name !== 'home' && r.name !== 'cheatsheet' && r.name !== 'profile';
    if (needsEngine && !state.SQL) {
      if (state.engineFailed) {
        view().innerHTML = '<div class="wrap state-msg is-error">' + ICON.warn + '<p>' + esc(t('load.fail')) + '</p></div>';
        return;
      }
      view().innerHTML = '<div class="wrap state-msg"><span class="spinner" aria-hidden="true"></span><p>' + esc(t('load.engine')) + '</p></div>';
      ready.then(function () { if (id === state.renderId) render(keepScroll); });
      return;
    }

    if (r.name === 'learn') renderLearn(r.arg, r.sub);
    else if (r.name === 'playground') renderPlayground();
    else if (r.name === 'schema') renderSchema();
    else if (r.name === 'cheatsheet') renderCheatsheet();
    else if (r.name === 'profile') renderProfile();
    else renderHome();

    window.scrollTo(0, keepScroll ? y : 0);
  }

  function setTitle(part) {
    document.title = part ? part + ' — Keste' : 'Keste — ' + t('home.eyebrow');
  }

  function pageHead(icon, title, lead) {
    return '<header class="page-head">' +
      '<span class="page-icon">' + icon + '</span>' +
      '<div><h1 class="page-title">' + esc(title) + '</h1>' +
      (lead ? '<p class="page-lead">' + esc(lead) + '</p>' : '') + '</div>' +
    '</header>';
  }

  function moduleIndex(mid) { return K.MODULES.findIndex(function (m) { return m.id === mid; }); }

  /* ───────────── view: home ───────────── */

  const HERO_SQL = 'SELECT city, COUNT(*) AS customers\nFROM customers\nGROUP BY city\nORDER BY customers DESC;';

  function ring(pct, label) {
    const r = 26, c = 2 * Math.PI * r;
    return '<div class="ring"><svg viewBox="0 0 64 64" aria-hidden="true">' +
      '<circle cx="32" cy="32" r="' + r + '" class="ring-track"/>' +
      '<circle cx="32" cy="32" r="' + r + '" class="ring-fill" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + (c * (1 - pct)).toFixed(1) + '"/>' +
      '</svg><span>' + label + '</span></div>';
  }

  function renderHome() {
    setTitle(null);
    const total = K.LESSONS.length;
    const doneCount = K.LESSONS.filter(function (l) { return state.done.has(l.id); }).length;
    const next = nextLessonToStudy();
    const nextIdx = K.LESSONS.indexOf(next);
    const started = doneCount > 0;
    const finished = doneCount === total;
    const lv = G.level();

    let modules = '';
    K.MODULES.forEach(function (m, mi) {
      const lessons = K.LESSONS.filter(function (l) { return l.module === m.id; });
      const md = lessons.filter(function (l) { return state.done.has(l.id); }).length;
      modules += '<article class="module" data-m="' + (mi + 1) + '">' +
        '<header class="module-head">' +
          '<span class="module-n">' + (mi + 1) + '</span>' +
          '<div class="module-titles"><p class="module-kicker">' + esc(t('learn.module', { n: mi + 1 })) + '</p><h3>' + esc(L(m.title)) + '</h3></div>' +
          '<span class="module-count">' + md + '/' + lessons.length + '</span>' +
        '</header>' +
        '<div class="bar"><span style="width:' + (md / lessons.length * 100) + '%"></span></div>' +
        '<ol class="module-lessons">';
      lessons.forEach(function (l) {
        const n = K.LESSONS.indexOf(l) + 1;
        const done = state.done.has(l.id);
        const cur = !finished && l.id === next.id;
        modules += '<li><a href="#/learn/' + l.id + '" class="' + (done ? 'is-done' : '') + (cur ? ' is-next' : '') + '">' +
          '<span class="lesson-dot">' + (done ? ICON.check : n) + '</span>' +
          '<span class="lesson-t">' + esc(L(l.title)) + '</span>' +
          (cur ? '<span class="lesson-go">' + ICON.right + '</span>' : '') + '</a></li>';
      });
      modules += '</ol></article>';
    });

    const continueCard = started
      ? '<section class="wrap"><div class="continue">' +
          ring(doneCount / total, Math.round(doneCount / total * 100) + '%') +
          '<div class="continue-text">' +
            (finished
              ? '<p class="kicker">' + ICON.trophy + esc(t('home.allDone')) + '</p><h2>' + esc(t('cert.title')) + '</h2>'
              : '<p class="kicker">' + esc(t('home.next')) + ' · ' + esc(t('les.ofTotal', { n: nextIdx + 1, total: total })) + '</p><h2>' + esc(L(next.title)) + '</h2>') +
            '<p class="muted">' + esc(t('home.progressOf', { done: doneCount, total: total })) + ' · ' + esc(levelName(lv.index)) + ', ' + lv.xp + ' XP</p>' +
          '</div>' +
          (finished
            ? '<a class="btn btn-primary btn-lg" href="#/profile">' + esc(t('home.toCert')) + ICON.right + '</a>'
            : '<a class="btn btn-primary btn-lg" href="#/learn/' + next.id + '">' + esc(t('home.continue')) + ICON.right + '</a>') +
        '</div></section>'
      : '';

    view().innerHTML =
      '<section class="hero">' +
        '<div class="wrap hero-grid">' +
          '<div class="hero-text">' +
            '<p class="pill">' + ICON.spark + esc(t('home.badge')) + '</p>' +
            '<h1 class="display">' + esc(t('home.title')) + '</h1>' +
            '<p class="lead">' + esc(t('home.lead', { lessons: total })) + '</p>' +
            '<div class="hero-actions">' +
              '<a class="btn btn-primary btn-xl" href="#/learn/' + next.id + '">' + esc(started ? t('home.continue') : t('home.start')) + ICON.right + '</a>' +
              '<a class="btn btn-ghost btn-xl" href="#/playground">' + ICON.terminal + esc(t('nav.playground')) + '</a>' +
            '</div>' +
            '<ul class="why">' +
              '<li>' + ICON.check + esc(t('home.why1')) + '</li>' +
              '<li>' + ICON.check + esc(t('home.why2')) + '</li>' +
              '<li>' + ICON.check + esc(t('home.why3')) + '</li>' +
            '</ul>' +
          '</div>' +
          '<figure class="demo">' +
            '<div class="demo-head"><span class="dots"><i></i><i></i><i></i></span><b>' + esc(t('home.demo.title')) + '</b></div>' +
            '<div class="editor-host is-demo" id="hero-editor"></div>' +
            '<div class="demo-bar"><span>' + esc(t('home.demo.note', { run: t('ed.run') })) + '</span>' +
              '<button type="button" class="btn btn-run" id="hero-run">' + ICON.play + esc(t('ed.run')) + '</button></div>' +
            '<div class="demo-result" id="hero-result"></div>' +
          '</figure>' +
        '</div>' +
      '</section>' +

      continueCard +

      '<section class="wrap section">' +
        '<h2 class="section-title">' + esc(t('home.lessonFlow')) + '</h2>' +
        '<ol class="flow">' +
          [{ i: ICON.book }, { i: ICON.code }, { i: ICON.check }, { i: ICON.trophy }].map(function (s, i) {
            return '<li class="flow-' + (i + 1) + '"><span class="flow-icon">' + s.i + '</span>' +
              '<span class="flow-n">' + (i + 1) + '</span>' +
              '<h3>' + esc(t('home.f' + (i + 1) + '.t')) + '</h3><p>' + esc(t('home.f' + (i + 1) + '.d')) + '</p></li>';
          }).join('') +
        '</ol>' +
      '</section>' +

      '<section class="wrap section" id="map">' +
        '<div class="section-head"><div><h2 class="section-title">' + esc(t('home.map')) + '</h2>' +
          '<p class="section-lead">' + esc(t('home.mapLead')) + '</p></div>' +
          (started ? '<button type="button" class="link-btn" id="reset-progress">' + ICON.reset + esc(t('home.reset')) + '</button>' : '') +
        '</div>' +
        '<div class="modules">' + modules + '</div>' +
      '</section>';

    const heroResult = document.getElementById('hero-result');
    const heroEditor = K.createEditor(document.getElementById('hero-editor'), {
      value: store.get('heroCode', HERO_SQL),
      label: 'SQL',
      onChange: function (v) { store.set('heroCode', v); },
      onRun: heroRun
    });

    function heroRun(silent) {
      if (!state.SQL) {
        heroResult.innerHTML = '<p class="demo-meta"><span class="spinner is-small"></span> ' + esc(t('load.engine')) + '</p>';
        ready.then(function () { heroRun(silent); });
        return;
      }
      const v = outcomeView(runFresh(heroEditor.getValue()));
      heroResult.innerHTML = (v.meta ? '<p class="demo-meta">' + esc(t('res.title')) + ' · ' + esc(v.meta) + '</p>' : '') + v.html;
      if (silent !== true) countRun('home');
    }
    document.getElementById('hero-run').addEventListener('click', heroRun);
    heroRun(true);

    const reset = document.getElementById('reset-progress');
    if (reset) {
      reset.addEventListener('click', function () {
        if (!window.confirm(t('home.resetConfirm'))) return;
        state.done.clear();
        state.code = {};
        state.lessonXp = {};
        state.lastOutcome = null;
        ['done', 'code', 'finishedAt', 'last', 'lessonXp'].forEach(store.remove);
        G.reset();
        G.attach(state.done);
        updateProgress();
        render(true);
      });
    }
  }

  /* ───────────── view: lesson ───────────── */

  function lessonDrawerHtml(current) {
    let h = '';
    K.MODULES.forEach(function (m, mi) {
      h += '<div class="drawer-group" data-m="' + (mi + 1) + '"><p class="drawer-title"><span>' + (mi + 1) + '</span>' + esc(L(m.title)) + '</p><ol>';
      K.LESSONS.forEach(function (l, li) {
        if (l.module !== m.id) return;
        const done = state.done.has(l.id);
        const cls = [l.id === current.id ? 'is-current' : '', done ? 'is-done' : ''].join(' ').trim();
        h += '<li><a href="#/learn/' + l.id + '"' + (cls ? ' class="' + cls + '"' : '') + (l.id === current.id ? ' aria-current="step"' : '') + '>' +
          '<span class="lesson-dot">' + (done ? ICON.check : li + 1) + '</span><span>' + esc(L(l.title)) + '</span></a></li>';
      });
      h += '</ol></div>';
    });
    return h;
  }

  function openLessonDrawer(current) {
    const back = document.createElement('div');
    back.className = 'drawer-backdrop';
    back.innerHTML = '<aside class="drawer" role="dialog" aria-modal="true" aria-label="' + esc(t('learn.allLessons')) + '">' +
      '<header class="drawer-head"><h2>' + esc(t('learn.allLessons')) + '</h2>' +
      '<button type="button" class="icon-btn" data-close aria-label="' + esc(t('common.close')) + '">' + ICON.cross + '</button></header>' +
      '<nav class="drawer-body">' + lessonDrawerHtml(current) + '</nav></aside>';
    document.body.appendChild(back);
    document.body.classList.add('no-scroll');
    requestAnimationFrame(function () { back.classList.add('is-open'); });
    function close() {
      back.classList.remove('is-open');
      document.body.classList.remove('no-scroll');
      document.removeEventListener('keydown', onKey);
      setTimeout(function () { back.remove(); }, 250);
    }
    function onKey(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', onKey);
    back.addEventListener('click', function (e) {
      if (e.target === back || e.target.closest('[data-close]') || e.target.closest('a')) close();
    });
    const cur = back.querySelector('.is-current');
    if (cur) cur.scrollIntoView({ block: 'center' });
  }

  function renderLearn(id, step) {
    if (!id) {
      const lastId = store.get('last', null);
      const target = K.LESSONS.some(function (l) { return l.id === lastId; }) ? lastId : nextLessonToStudy().id;
      location.replace('#/learn/' + target);
      return;
    }
    const idx = Math.max(0, K.LESSONS.findIndex(function (l) { return l.id === id; }));
    const lesson = K.LESSONS[idx];
    if (lesson.id !== id) { location.replace('#/learn/' + lesson.id); return; }
    let stepIdx = STEPS.indexOf(step);
    if (stepIdx < 0) stepIdx = 0;
    if (!lesson.quiz && stepIdx === 2) stepIdx = 3;

    const mi = moduleIndex(lesson.module);
    setTitle(L(lesson.title));
    store.set('last', lesson.id);

    const base = '#/learn/' + lesson.id + '/';
    const solved = state.done.has(lesson.id);
    const answered = G.quizChoice(lesson.id) !== null;
    const stepDone = [stepIdx > 0 || solved, solved, answered, solved && (answered || !lesson.quiz)];
    const labels = [t('les.step1'), t('les.step2'), t('les.step3'), t('les.step4')];

    const stepper = '<ol class="stepper">' + STEPS.map(function (s, i) {
      if (i === 2 && !lesson.quiz) return '';
      const cls = (i === stepIdx ? 'is-active' : '') + (stepDone[i] && i !== stepIdx ? ' is-done' : '');
      return '<li><a href="' + base + s + '" class="' + cls.trim() + '"' + (i === stepIdx ? ' aria-current="step"' : '') + '>' +
        '<span class="stepper-n">' + (stepDone[i] && i !== stepIdx ? ICON.check : i + 1) + '</span>' +
        '<span class="stepper-t">' + esc(labels[i]) + '</span></a></li>';
    }).join('') + '</ol>';

    view().innerHTML =
      '<div class="lesson" data-m="' + (mi + 1) + '">' +
        '<header class="lesson-head">' +
          '<div class="wrap">' +
            '<div class="lesson-top">' +
              '<button type="button" class="btn btn-soft btn-sm" id="open-drawer">' + ICON.list + esc(t('learn.allLessons')) + '</button>' +
              '<p class="lesson-crumb"><span class="module-tag">' + esc(t('learn.module', { n: mi + 1 })) + ' · ' + esc(L(K.MODULES[mi].title)) + '</span>' +
                '<span>' + esc(t('les.ofTotal', { n: idx + 1, total: K.LESSONS.length })) + '</span></p>' +
              '<button type="button" class="icon-btn" id="help-btn" title="' + esc(t('learn.help')) + '" aria-label="' + esc(t('learn.help')) + '">' + ICON.help + '</button>' +
            '</div>' +
            '<h1 class="lesson-title">' + esc(L(lesson.title)) + (solved ? ' <span class="badge-done">' + ICON.check + esc(t('learn.done')) + '</span>' : '') + '</h1>' +
            stepper +
          '</div>' +
        '</header>' +
        '<div class="lesson-body" id="lesson-body"></div>' +
      '</div>';

    document.getElementById('open-drawer').addEventListener('click', function () { openLessonDrawer(lesson); });
    document.getElementById('help-btn').addEventListener('click', showTour);

    const body = document.getElementById('lesson-body');
    const ctx = { lesson: lesson, idx: idx, base: base, body: body };
    if (stepIdx === 0) stepLearn(ctx);
    else if (stepIdx === 1) stepPractice(ctx);
    else if (stepIdx === 2) stepQuiz(ctx);
    else stepDoneView(ctx);

    if (!store.get('tour', false)) setTimeout(showTour, 300);
  }

  /* step 1 — explanation */
  function stepLearn(ctx) {
    const lesson = ctx.lesson;
    ctx.body.innerHTML =
      '<div class="wrap read">' +
        (lesson.plain ? '<aside class="card plain"><span class="plain-icon">' + ICON.chat + '</span><div><p class="card-label">' + esc(t('learn.plain')) + '</p><p class="plain-text">' + L(lesson.plain) + '</p></div></aside>' : '') +
        '<section class="card theory">' +
          '<p class="hint-line">' + ICON.play + esc(t('les.examplesHint', { run: t('ed.run') })) + '</p>' +
          '<div class="prose" id="theory">' + L(lesson.theory) + '</div>' +
        '</section>' +
        (lesson.visual ? '<figure class="card visual" id="visual">' +
          '<figcaption><p class="card-label">' + ICON.eye + esc(t('learn.visual')) + '</p>' +
          '<button type="button" class="btn btn-soft btn-sm" id="replay">' + ICON.replay + esc(t('learn.replay')) + '</button></figcaption>' +
          '<div class="visual-body">' + K.renderVisual(lesson.visual, L, t) + '</div></figure>' : '') +
        (lesson.mistake ? '<aside class="card mistake"><span class="mistake-icon">' + ICON.warn + '</span><div><p class="card-label">' + esc(t('learn.mistake')) + '</p><p>' + L(lesson.mistake) + '</p></div></aside>' : '') +
        '<div class="step-actions">' +
          (ctx.idx > 0 ? '<a class="btn btn-ghost btn-lg" href="#/learn/' + K.LESSONS[ctx.idx - 1].id + '">' + ICON.left + esc(t('learn.prev')) + '</a>' : '<span></span>') +
          '<a class="btn btn-primary btn-lg" href="' + ctx.base + 'practice">' + esc(t('les.toPractice')) + ICON.right + '</a>' +
        '</div>' +
      '</div>';

    enhanceCodeBlocks(document.getElementById('theory'), function () { countRun('lesson'); });

    const visual = document.getElementById('visual');
    if (visual) {
      const vb = visual.querySelector('.visual-body');
      const play = function () {
        vb.classList.remove('is-playing');
        void vb.offsetWidth;
        vb.classList.add('is-playing');
      };
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(function (entries) {
          if (entries[0].isIntersecting) { play(); io.disconnect(); }
        }, { threshold: 0.35 });
        io.observe(visual);
      } else {
        play();
      }
      document.getElementById('replay').addEventListener('click', play);
    }
  }

  /* step 2 — practice */
  function stepPractice(ctx) {
    const lesson = ctx.lesson;
    const expected = expectedOf(lesson);
    const expCols = expected.type === 'rows' ? expected.columns.length : 0;
    const expRows = expected.type === 'rows' ? expected.values.length : 0;
    const solved = state.done.has(lesson.id);
    const nextHref = lesson.quiz ? ctx.base + 'quiz' : ctx.base + 'done';

    ctx.body.innerHTML =
      '<div class="wrap-wide practice">' +
        '<section class="card task">' +
          '<p class="card-label">' + ICON.flag + esc(t('les.whatToDo')) + '<span class="xp-tag">+20 XP</span></p>' +
          '<p class="task-text">' + L(lesson.task) + '</p>' +
          '<div class="expect">' + ICON.table +
            '<span>' + esc(lesson.check ? t('les.expectedState') : t('les.expectedSize', { cols: cols(expCols), rows: rows(expRows) })) + '</span>' +
          '</div>' +
          (lesson.tables ? '<div class="data-chips"><span>' + esc(t('learn.data')) + '</span>' + lesson.tables.map(function (tb) {
            return '<button type="button" class="chip" data-table="' + esc(tb) + '">' + ICON.table + esc(tb) + '</button>';
          }).join('') + '</div>' : '') +
          '<div class="help">' +
            '<p class="help-title">' + esc(t('les.needHelp')) + '</p>' +
            '<div class="help-btns">' +
              '<button type="button" class="btn btn-soft btn-sm" id="btn-hint" aria-expanded="false">' + ICON.bulb + esc(t('learn.hint')) + '</button>' +
              '<button type="button" class="btn btn-soft btn-sm" id="btn-solution" aria-expanded="false">' + ICON.eye + '<span>' + esc(t('learn.solution')) + '</span></button>' +
            '</div>' +
            '<div class="reveal" id="hint" hidden><p>' + L(lesson.hint) + '</p></div>' +
            '<div class="reveal" id="solution" hidden>' +
              '<pre class="code">' + K.highlight(lesson.solution) + '</pre>' +
              '<button type="button" class="link-btn" id="use-solution">' + esc(t('learn.useSolution')) + ICON.right + '</button>' +
            '</div>' +
            (!solved && !G.isHelped(lesson.id) ? '<p class="bonus-note" id="bonus-note">' + ICON.star + esc(t('learn.bonus')) + '</p>' : '') +
          '</div>' +
        '</section>' +

        '<div class="work">' +
          '<section class="ide">' +
            '<div class="ide-bar">' +
              '<span class="ide-title"><span class="dots"><i></i><i></i><i></i></span>' + esc(t('les.editorTitle')) + '</span>' +
              '<button type="button" class="ide-reset" id="btn-reset" title="' + esc(t('ed.reset')) + '">' + ICON.reset + '<span>' + esc(t('ed.reset')) + '</span></button>' +
            '</div>' +
            '<div class="editor-host" id="editor"></div>' +
            '<div class="ide-actions">' +
              '<span class="ide-keys">' + esc(t('les.keys', { run: t('ed.run'), check: t('ed.check') })) + '</span>' +
              '<button type="button" class="btn btn-ghost-dark" id="btn-run">' + ICON.play + esc(t('ed.run')) + '</button>' +
              '<button type="button" class="btn btn-success" id="btn-check">' + ICON.check + esc(t('ed.check')) + '</button>' +
            '</div>' +
          '</section>' +
          '<div class="feedback" id="feedback" hidden></div>' +
          '<section class="card result">' +
            '<div class="tabs" role="tablist">' +
              '<button type="button" role="tab" class="tab" data-tab="mine" aria-selected="true">' + esc(t('les.yourResult')) + '</button>' +
              '<button type="button" role="tab" class="tab" data-tab="expected" aria-selected="false">' + esc(t('les.expected')) + '</button>' +
              '<span class="result-meta" id="result-meta"></span>' +
            '</div>' +
            '<div class="result-body" id="result-body"></div>' +
          '</section>' +
        '</div>' +
      '</div>' +
      '<div class="wrap-wide step-actions">' +
        '<a class="btn btn-ghost btn-lg" href="' + ctx.base + 'learn">' + ICON.left + esc(t('les.back')) + '</a>' +
        '<a class="btn btn-primary btn-lg' + (solved ? '' : ' is-muted') + '" id="to-next" href="' + nextHref + '">' + esc(lesson.quiz ? t('les.toQuiz') : t('les.toSummary')) + ICON.right + '</a>' +
      '</div>';

    const feedback = document.getElementById('feedback');
    const resBody = document.getElementById('result-body');
    const resMeta = document.getElementById('result-meta');
    let tab = 'mine';
    let mine = state.lastOutcome && state.lastOutcome.lesson === lesson.id ? state.lastOutcome.outcome : null;
    let hadError = false;

    function paintResult() {
      const v = tab === 'mine' ? outcomeView(mine) : outcomeView(expected);
      resMeta.textContent = tab === 'mine' ? v.meta : (expected.type === 'rows' ? rows(expected.values.length) : '');
      resBody.innerHTML = v.html;
      resBody.classList.toggle('is-expected', tab === 'expected');
      document.querySelectorAll('.tab').forEach(function (b) {
        b.setAttribute('aria-selected', String(b.dataset.tab === tab));
      });
    }
    function setTab(name) { tab = name; paintResult(); }
    document.querySelector('.tabs').addEventListener('click', function (e) {
      const b = e.target.closest('[data-tab]');
      if (b) setTab(b.dataset.tab);
    });

    const editor = K.createEditor(document.getElementById('editor'), {
      value: state.code[lesson.id] !== undefined ? state.code[lesson.id] : lesson.starter,
      label: 'SQL',
      onChange: function (v) { state.code[lesson.id] = v; saveCodeSoon(); },
      onRun: run,
      onCheck: check
    });

    if (state.lastOutcome && state.lastOutcome.lesson === lesson.id && state.lastOutcome.feedback) {
      showFeedback(state.lastOutcome.feedback);
    } else if (solved) {
      showFeedback({ ok: true, info: true, key: 'les.solvedBefore' });
    }
    paintResult();

    function remember(outcome, fb) {
      state.lastOutcome = { lesson: lesson.id, outcome: outcome, feedback: fb || null };
    }

    function reveal() {
      if (window.innerWidth < 1000) document.querySelector('.result').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function run() {
      mine = runFresh(editor.getValue());
      if (mine.type === 'error') hadError = true;
      feedback.hidden = true;
      remember(mine);
      setTab('mine');
      countRun('lesson');
      reveal();
    }

    function check() {
      const res = checkLesson(lesson, editor.getValue());
      if (res.outcome) {
        mine = res.outcome;
        if (mine.type === 'error') hadError = true;
        countRun('lesson');
      }
      const fb = { ok: res.ok, key: res.key, params: res.params, detail: res.detail };

      if (res.ok && markDone(lesson.id)) {
        const r = G.solved(lesson.id, hadError);
        fb.gain = r.gain;
        addLessonXp(lesson.id, r.gain);
        rewardXp(r.gain, r.clean ? 'xp.clean' : 'xp.lesson');
        K.confetti(document.getElementById('btn-check'));
        announce(r.unlocked);
        const note = document.getElementById('bonus-note');
        if (note) note.remove();
        document.getElementById('to-next').classList.remove('is-muted');
        const st = document.querySelectorAll('.stepper a')[1];
        if (st) st.classList.add('is-solved');
      }
      showFeedback(fb);
      remember(res.outcome || null, fb);
      setTab('mine');
      reveal();
    }

    function showFeedback(fb) {
      feedback.hidden = false;
      feedback.className = 'feedback ' + (fb.ok ? 'is-ok' : 'is-bad');
      let text = '<p class="feedback-title">' + esc(t(fb.key, fb.params)) + (fb.gain ? ' <span class="xp-tag is-solid">+' + fb.gain + ' XP</span>' : '') + '</p>';
      if (fb.detail) text += '<code class="feedback-detail">' + esc(fb.detail) + '</code>';
      if (fb.ok && !fb.info) text += '<p>' + esc(t('les.correctNext')) + '</p>';
      if (!fb.ok && fb.key !== 'check.empty') {
        text += '<p>' + esc(t('les.tryAgain')) + ' <button type="button" class="link-btn" id="fb-compare">' + esc(t('les.expected')) + ICON.right + '</button></p>';
      }
      feedback.innerHTML = '<span class="feedback-icon">' + (fb.ok ? ICON.check : ICON.cross) + '</span>' +
        '<div class="feedback-text">' + text + '</div>' +
        (fb.ok ? '<a class="btn btn-primary" href="' + nextHref + '">' + esc(lesson.quiz ? t('les.toQuiz') : t('les.toSummary')) + ICON.right + '</a>' : '');
      const cmp = document.getElementById('fb-compare');
      if (cmp) cmp.addEventListener('click', function () { setTab('expected'); });
    }

    document.getElementById('btn-run').addEventListener('click', run);
    document.getElementById('btn-check').addEventListener('click', check);
    document.getElementById('btn-reset').addEventListener('click', function () {
      editor.setValue(lesson.starter);
      feedback.hidden = true;
      mine = null;
      state.lastOutcome = null;
      setTab('mine');
      editor.focus();
    });

    function toggle(btnId, panelId, labels) {
      const btn = document.getElementById(btnId);
      const panel = document.getElementById(panelId);
      btn.addEventListener('click', function () {
        const open = panel.hidden;
        panel.hidden = !open;
        btn.setAttribute('aria-expanded', String(open));
        btn.classList.toggle('is-on', open);
        if (labels) btn.querySelector('span').textContent = open ? labels[1] : labels[0];
        if (open) {
          G.markHelped(lesson.id);
          const note = document.getElementById('bonus-note');
          if (note) note.remove();
        }
      });
    }
    toggle('btn-hint', 'hint');
    toggle('btn-solution', 'solution', [t('learn.solution'), t('learn.hideSolution')]);
    document.getElementById('use-solution').addEventListener('click', function () {
      editor.setValue(lesson.solution);
      editor.focus();
    });

    ctx.body.querySelectorAll('[data-table]').forEach(function (b) {
      b.addEventListener('click', function () { showTablePreview(b.dataset.table); });
    });
  }

  /* step 3 — quiz */
  function stepQuiz(ctx) {
    const lesson = ctx.lesson;
    const quiz = lesson.quiz;
    ctx.body.innerHTML =
      '<div class="wrap read">' +
        '<section class="card quiz" id="quiz">' +
          '<p class="card-label">' + ICON.help + esc(t('learn.step.quiz')) + '<span class="xp-tag">+10 XP</span></p>' +
          '<p class="muted">' + esc(t('les.quizLead')) + '</p>' +
          '<p class="quiz-q">' + L(quiz.q) + '</p>' +
          '<div class="quiz-options">' + quiz.options.map(function (o, i) {
            const label = typeof o === 'string' ? '<code>' + esc(o) + '</code>' : esc(L(o));
            return '<button type="button" class="quiz-opt" data-i="' + i + '"><span class="quiz-letter">' + 'ABCD'.charAt(i) + '</span><span class="quiz-label">' + label + '</span><span class="quiz-mark"></span></button>';
          }).join('') + '</div>' +
          '<div class="quiz-explain" id="quiz-explain" hidden></div>' +
        '</section>' +
        '<div class="step-actions">' +
          '<a class="btn btn-ghost btn-lg" href="' + ctx.base + 'practice">' + ICON.left + esc(t('les.back')) + '</a>' +
          '<a class="btn btn-primary btn-lg is-muted" id="to-done" href="' + ctx.base + 'done">' + esc(t('les.toSummary')) + ICON.right + '</a>' +
        '</div>' +
      '</div>';

    const box = document.getElementById('quiz');
    const explain = document.getElementById('quiz-explain');
    function paint(choice) {
      box.querySelectorAll('.quiz-opt').forEach(function (b) {
        const i = +b.dataset.i;
        b.disabled = true;
        if (i === quiz.answer) { b.classList.add('is-right'); b.querySelector('.quiz-mark').innerHTML = ICON.check; }
        else if (i === choice) { b.classList.add('is-wrong'); b.querySelector('.quiz-mark').innerHTML = ICON.cross; }
      });
      const right = choice === quiz.answer;
      explain.hidden = false;
      explain.className = 'quiz-explain ' + (right ? 'is-right' : 'is-wrong');
      explain.innerHTML = '<p class="feedback-title">' + esc(right ? t('learn.quizRight') : t('learn.quizWrong')) + '</p><p>' + L(quiz.explain) + '</p>';
      document.getElementById('to-done').classList.remove('is-muted');
    }
    const prev = G.quizChoice(lesson.id);
    if (prev !== null) paint(prev);
    box.addEventListener('click', function (e) {
      const b = e.target.closest('.quiz-opt');
      if (!b || b.disabled) return;
      const choice = +b.dataset.i;
      const correct = choice === quiz.answer;
      const r = G.answerQuiz(lesson.id, choice, correct);
      paint(choice);
      if (correct) K.confetti(b);
      addLessonXp(lesson.id, r.gain);
      rewardXp(r.gain, 'xp.quiz');
      announce(r.unlocked);
      const st = document.querySelectorAll('.stepper a')[2];
      if (st) st.classList.add('is-solved');
    });
  }

  /* step 4 — summary */
  function stepDoneView(ctx) {
    const lesson = ctx.lesson;
    const solved = state.done.has(lesson.id);
    const answered = !lesson.quiz || G.quizChoice(lesson.id) !== null;
    const complete = solved && answered;
    const next = K.LESSONS[ctx.idx + 1];
    const xp = state.lessonXp[lesson.id] || 0;

    function row(ok, label, href, hrefLabel) {
      return '<li class="' + (ok ? 'is-ok' : '') + '"><span class="sum-icon">' + (ok ? ICON.check : ICON.cross) + '</span>' +
        '<span class="sum-label">' + esc(label) + '</span>' +
        (ok ? '<span class="sum-state">' + esc(t('les.done.ok')) + '</span>'
            : '<a class="link-btn" href="' + href + '">' + esc(hrefLabel) + ICON.right + '</a>') + '</li>';
    }

    ctx.body.innerHTML =
      '<div class="wrap read">' +
        '<section class="card summary' + (complete ? ' is-complete' : '') + '">' +
          '<div class="summary-badge">' + (complete ? ICON.trophy : ICON.flag) + '</div>' +
          '<h2>' + esc(complete ? t('les.done.title') : t('les.done.partial')) + '</h2>' +
          '<p class="muted">' + esc(complete ? L(lesson.title) : t('les.done.partialText')) + '</p>' +
          (xp ? '<p class="summary-xp">' + ICON.star + '+' + xp + ' XP <small>' + esc(t('les.done.xp')) + '</small></p>' : '') +
          '<ul class="summary-list">' +
            row(solved, t('les.done.task'), ctx.base + 'practice', t('les.done.goTask')) +
            (lesson.quiz ? row(answered, t('les.done.quiz'), ctx.base + 'quiz', t('les.done.goQuiz')) : '') +
          '</ul>' +
          (!next && complete ? '<p class="summary-last">' + esc(t('les.done.last')) + '</p>' : '') +
          '<div class="summary-actions">' +
            '<a class="btn btn-ghost btn-lg" href="#/#map">' + ICON.home + esc(t('les.done.map')) + '</a>' +
            (next
              ? '<a class="btn btn-primary btn-lg" href="#/learn/' + next.id + '">' + esc(t('learn.next')) + ': ' + esc(L(next.title)) + ICON.right + '</a>'
              : '<a class="btn btn-primary btn-lg" href="#/profile">' + esc(t('home.toCert')) + ICON.right + '</a>') +
          '</div>' +
        '</section>' +
      '</div>';
    if (complete) setTimeout(function () { K.confetti(ctx.body.querySelector('.summary-badge')); }, 250);
  }

  /* ───────────── view: playground ───────────── */

  function tableNames(db) {
    const r = execute(db, "SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name;");
    const names = r.type === 'rows' ? r.values.map(function (v) { return v[0]; }) : [];
    return names.sort(function (a, b) {
      const ia = K.TABLE_ORDER.indexOf(a), ib = K.TABLE_ORDER.indexOf(b);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || a.localeCompare(b);
    });
  }

  function tableInfo(db, name) {
    const q = '"' + name.replace(/"/g, '""') + '"';
    const colsR = execute(db, 'PRAGMA table_info(' + q + ');');
    const fks = execute(db, 'PRAGMA foreign_key_list(' + q + ');');
    const cnt = execute(db, 'SELECT COUNT(*) FROM ' + q + ';');
    const fkMap = {};
    if (fks.type === 'rows') {
      const ci = fks.columns;
      fks.values.forEach(function (row) {
        fkMap[row[ci.indexOf('from')]] = { table: row[ci.indexOf('table')], column: row[ci.indexOf('to')] || 'id' };
      });
    }
    const columns = colsR.type === 'rows' ? colsR.values.map(function (row) {
      const c = colsR.columns;
      return {
        name: row[c.indexOf('name')],
        type: row[c.indexOf('type')] || '',
        pk: row[c.indexOf('pk')] > 0,
        notnull: row[c.indexOf('notnull')] === 1,
        fk: fkMap[row[c.indexOf('name')]] || null
      };
    }) : [];
    return { name: name, columns: columns, count: cnt.type === 'rows' ? cnt.values[0][0] : 0 };
  }

  function renderPlayground() {
    setTitle(t('play.title'));
    view().innerHTML =
      '<div class="wrap-wide page">' +
        pageHead(ICON.terminal, t('play.title'), t('play.lead')) +
        '<div class="play-grid">' +
          '<aside class="card play-side">' +
            '<p class="card-label">' + ICON.database + esc(t('play.tables')) + '</p>' +
            '<p class="side-hint">' + esc(t('play.tablesHint')) + '</p>' +
            '<div class="tables" id="tables"></div>' +
            '<p class="card-label is-spaced">' + ICON.replay + esc(t('play.history')) + '</p>' +
            '<ol class="history" id="history"></ol>' +
          '</aside>' +
          '<div class="work">' +
            '<section class="ide">' +
              '<div class="ide-bar">' +
                '<span class="ide-title"><span class="dots"><i></i><i></i><i></i></span>playground.sql</span>' +
                '<button type="button" class="ide-reset" id="btn-resetdb">' + ICON.reset + '<span>' + esc(t('ed.resetDb')) + '</span></button>' +
              '</div>' +
              '<div class="editor-host is-tall" id="editor"></div>' +
              '<div class="ide-actions">' +
                '<span class="ide-keys">' + esc(t('ed.run')) + ': Ctrl + Enter</span>' +
                '<button type="button" class="btn btn-success" id="btn-run">' + ICON.play + esc(t('ed.run')) + '</button>' +
              '</div>' +
            '</section>' +
            '<div class="feedback is-info" id="feedback" hidden></div>' +
            '<section class="card result">' +
              '<div class="tabs"><span class="tab is-static">' + esc(t('res.title')) + '</span><span class="result-meta" id="result-meta"></span></div>' +
              '<div class="result-body" id="result-body"></div>' +
            '</section>' +
          '</div>' +
        '</div>' +
      '</div>';

    const feedback = document.getElementById('feedback');
    const resBody = document.getElementById('result-body');
    const resMeta = document.getElementById('result-meta');

    function paint(outcome) {
      const v = outcomeView(outcome);
      resMeta.textContent = v.meta;
      resBody.innerHTML = v.html;
    }

    const editor = K.createEditor(document.getElementById('editor'), {
      value: state.playCode,
      label: 'SQL',
      onChange: function (v) { state.playCode = v; saveCodeSoon(); },
      onRun: run
    });

    paint(state.playOutcome || null);

    function run() {
      const sql = editor.getValue();
      const outcome = execute(state.play, sql);
      feedback.hidden = true;
      paint(outcome);
      state.playOutcome = outcome;
      if (outcome.type !== 'empty') {
        const trimmed = sql.trim();
        state.history = [trimmed].concat(state.history.filter(function (h) { return h !== trimmed; })).slice(0, 25);
        store.set('history', state.history);
        paintHistory();
        countRun('play');
      }
      if (outcome.type === 'ok' || outcome.type === 'rows') paintTables();
    }

    function paintTables() {
      const open = {};
      document.querySelectorAll('#tables details[open]').forEach(function (d) { open[d.dataset.table] = true; });
      document.getElementById('tables').innerHTML = tableNames(state.play).map(function (name) {
        const info = tableInfo(state.play, name);
        return '<details data-table="' + esc(name) + '"' + (open[name] ? ' open' : '') + '>' +
          '<summary>' + ICON.table + '<span class="tbl-name">' + esc(name) + '</span><span class="tbl-count">' + info.count + '</span></summary>' +
          '<ul class="cols">' + info.columns.map(function (c) {
            return '<li><button type="button" class="col-btn" data-insert="' + esc(c.name) + '">' +
              '<span class="col-name">' + (c.pk ? '<span class="col-key" title="PRIMARY KEY">' + ICON.key + '</span>' : '') + esc(c.name) + '</span>' +
              '<span class="col-type">' + esc(c.type.toLowerCase()) + '</span></button></li>';
          }).join('') +
          '</ul>' +
          '<button type="button" class="btn btn-soft btn-sm tbl-preview" data-preview="' + esc(name) + '">' + ICON.play + 'SELECT * FROM ' + esc(name) + '</button>' +
        '</details>';
      }).join('');
    }

    function paintHistory() {
      const box = document.getElementById('history');
      if (!state.history.length) {
        box.innerHTML = '<li class="history-empty">' + esc(t('play.historyEmpty')) + '</li>';
        return;
      }
      box.innerHTML = state.history.map(function (h, i) {
        return '<li><button type="button" data-h="' + i + '"><code>' + esc(h.replace(/\s+/g, ' ')) + '</code></button></li>';
      }).join('');
    }

    document.getElementById('tables').addEventListener('click', function (e) {
      const ins = e.target.closest('[data-insert]');
      if (ins) {
        const ta = editor.el;
        ta.focus();
        if (!document.execCommand('insertText', false, ins.dataset.insert)) {
          ta.setRangeText(ins.dataset.insert, ta.selectionStart, ta.selectionEnd, 'end');
          ta.dispatchEvent(new Event('input'));
        }
        return;
      }
      const pv = e.target.closest('[data-preview]');
      if (pv) {
        editor.setValue('SELECT *\nFROM ' + pv.dataset.preview + '\nLIMIT 50;');
        run();
      }
    });

    document.getElementById('history').addEventListener('click', function (e) {
      const b = e.target.closest('[data-h]');
      if (!b) return;
      editor.setValue(state.history[+b.dataset.h]);
      editor.focus();
    });

    document.getElementById('btn-run').addEventListener('click', run);
    document.getElementById('btn-resetdb').addEventListener('click', function () {
      state.play.close();
      state.play = freshDb();
      state.playOutcome = null;
      paint(null);
      paintTables();
      feedback.hidden = false;
      feedback.innerHTML = '<span class="feedback-icon">' + ICON.reset + '</span><div class="feedback-text"><p class="feedback-title">' + esc(t('play.resetDone')) + '</p></div>';
    });

    paintTables();
    paintHistory();
  }

  function openInPlayground(sql) {
    state.playCode = sql;
    store.set('playCode', sql);
    state.playOutcome = null;
    location.hash = '#/playground';
    ready.then(function () {
      state.playOutcome = execute(state.play, sql);
      if (parseRoute().name === 'playground') render(false);
    });
  }

  /* ───────────── view: schema ───────────── */

  function renderSchema() {
    setTitle(t('schema.title'));
    const db = freshDb();
    const tables = tableNames(db).map(function (n) { return tableInfo(db, n); });
    db.close();

    const relations = [];
    const cards = tables.map(function (tb, ti) {
      const doc = K.TABLE_DOCS[tb.name];
      return '<article class="card schema-card" id="tbl-' + esc(tb.name) + '" data-m="' + (ti % 5 + 1) + '">' +
        '<header><span class="schema-icon">' + ICON.table + '</span><h2>' + esc(tb.name) + '</h2><span class="tbl-count">' + esc(rows(tb.count)) + '</span></header>' +
        (doc ? '<p class="schema-doc">' + esc(L(doc)) + '</p>' : '') +
        '<ul class="schema-cols">' +
        tb.columns.map(function (c) {
          let tag = '';
          if (c.pk) tag = '<span class="tag tag-pk">' + ICON.key + 'PK</span>';
          if (c.fk) {
            relations.push({ from: tb.name + '.' + c.name, to: c.fk.table + '.' + c.fk.column });
            tag = '<a class="tag tag-fk" href="#/schema" data-jump="' + esc(c.fk.table) + '">→ ' + esc(c.fk.table) + '</a>';
          }
          return '<li><span class="col-name">' + esc(c.name) + '</span><span class="col-type">' + esc(c.type) + (c.notnull || c.pk ? '' : ' · NULL') + '</span>' + tag + '</li>';
        }).join('') +
        '</ul>' +
        '<footer><button type="button" class="btn btn-soft btn-sm" data-open="' + esc(tb.name) + '">' + ICON.play + esc(t('schema.open')) + '</button></footer>' +
      '</article>';
    }).join('');

    view().innerHTML =
      '<div class="wrap page">' +
        pageHead(ICON.database, t('schema.title'), t('schema.lead')) +
        '<div class="schema-grid">' + cards + '</div>' +
        '<section class="card relations">' +
          '<p class="card-label">' + ICON.key + esc(t('schema.relations')) + '</p>' +
          '<ul>' + relations.map(function (r) {
            return '<li><code>' + esc(r.from) + '</code><span class="rel-arrow">' + ICON.right + '</span><code>' + esc(r.to) + '</code></li>';
          }).join('') + '</ul>' +
        '</section>' +
      '</div>';

    view().firstElementChild.addEventListener('click', function (e) {
      const jump = e.target.closest('[data-jump]');
      if (jump) {
        e.preventDefault();
        const card = document.getElementById('tbl-' + jump.dataset.jump);
        if (card) {
          card.scrollIntoView({ behavior: 'smooth', block: 'center' });
          card.classList.remove('is-flash');
          void card.offsetWidth;
          card.classList.add('is-flash');
        }
        return;
      }
      const open = e.target.closest('[data-open]');
      if (open) openInPlayground('SELECT *\nFROM ' + open.dataset.open + '\nLIMIT 50;');
    });
  }

  /* ───────────── view: cheat sheet ───────────── */

  function renderCheatsheet() {
    setTitle(t('cheat.title'));
    const write = ['SELECT', 'FROM', 'WHERE', 'GROUP BY', 'HAVING', 'ORDER BY', 'LIMIT'];
    const exec = ['FROM', 'WHERE', 'GROUP BY', 'HAVING', 'SELECT', 'ORDER BY', 'LIMIT'];
    const chain = function (list) {
      return '<ol class="order-chain">' + list.map(function (w, i) {
        return '<li data-w="' + w.replace(' ', '') + '"><span class="order-n">' + (i + 1) + '</span><code>' + w + '</code></li>';
      }).join('') + '</ol>';
    };

    let sections = '';
    K.CHEATSHEET.forEach(function (sec) {
      const mi = moduleIndex(sec.module);
      sections += '<section class="cheat-section" data-m="' + (mi + 1) + '"><h2 class="cheat-head"><span class="module-n">' + (mi + 1) + '</span>' + esc(L(K.MODULES[mi].title)) + '</h2><div class="cheat-grid">';
      sec.items.forEach(function (it, ii) {
        const li = K.LESSONS.findIndex(function (l) { return l.id === it.lesson; });
        sections += '<article class="card cheat-card">' +
          '<p class="cheat-desc">' + esc(L(it.d)) + '</p>' +
          '<button type="button" class="cheat-code" data-sql="' + mi + ':' + ii + '" title="' + esc(t('schema.open')) + '"><pre class="code">' + K.highlight(it.sql) + '</pre><span class="cheat-run">' + ICON.play + '</span></button>' +
          '<footer><a href="#/learn/' + it.lesson + '" class="link-btn">' + ICON.book + esc(t('cheat.lesson')) + ' ' + (li + 1) + ' · ' + esc(L(K.LESSONS[li].title)) + '</a></footer>' +
        '</article>';
      });
      sections += '</div></section>';
    });

    view().innerHTML =
      '<div class="wrap page">' +
        pageHead(ICON.sheet, t('cheat.title'), t('cheat.lead')) +
        '<section class="card order-box">' +
          '<p class="card-label">' + ICON.list + esc(t('cheat.order')) + '</p>' +
          '<div class="order-rows">' +
            '<div><p class="order-label">' + esc(t('cheat.write')) + '</p>' + chain(write) + '</div>' +
            '<div><p class="order-label">' + esc(t('cheat.exec')) + '</p>' + chain(exec) + '</div>' +
          '</div>' +
          '<p class="order-note">' + ICON.bulb + esc(t('cheat.orderNote')) + '</p>' +
        '</section>' +
        sections +
      '</div>';

    view().firstElementChild.addEventListener('click', function (e) {
      const b = e.target.closest('[data-sql]');
      if (!b) return;
      const parts = b.dataset.sql.split(':');
      const sec = K.CHEATSHEET.find(function (s) { return s.module === K.MODULES[+parts[0]].id; });
      openInPlayground(sec.items[+parts[1]].sql);
    });
  }

  /* ───────────── view: profile & certificate ───────────── */

  // Browsers ship no Kazakh month names in Intl ("2026 M12 9"), so Kazakh dates are spelled out here.
  const KK_MONTHS = ['қаңтар', 'ақпан', 'наурыз', 'сәуір', 'мамыр', 'маусым',
    'шілде', 'тамыз', 'қыркүйек', 'қазан', 'қараша', 'желтоқсан'];
  function formatDate(d) {
    if (state.lang === 'kk') return d.getFullYear() + ' жылғы ' + d.getDate() + ' ' + KK_MONTHS[d.getMonth()];
    return d.toLocaleDateString(locale(), { year: 'numeric', month: 'long', day: 'numeric' });
  }

  function certificateHtml(name, lv) {
    const finished = store.get('finishedAt', null);
    const date = formatDate(new Date(finished || Date.now()));
    return '<div class="certificate" id="certificate">' +
      '<div class="cert-inner">' +
        '<div class="cert-brand"><span class="brand-mark">' + brandMark() + '</span><span>Keste</span></div>' +
        '<p class="cert-title">' + esc(t('cert.title')) + '</p>' +
        '<p class="cert-of">' + esc(t('cert.of')) + '</p>' +
        '<p class="cert-name' + (name ? '' : ' is-empty') + '" id="cert-name">' + esc(name || t('cert.noName')) + '</p>' +
        '<p class="cert-text">' + esc(t('cert.text', { lessons: K.LESSONS.length, modules: K.MODULES.length, xp: lv.xp })) + '</p>' +
        '<div class="cert-foot">' +
          '<div><span>' + esc(t('cert.level')) + '</span><b>' + esc(levelName(lv.index)) + '</b></div>' +
          '<div class="cert-seal" aria-hidden="true">SQL</div>' +
          '<div><span>' + esc(t('cert.date')) + '</span><b>' + esc(date) + '</b></div>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function brandMark() {
    return '<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="9" class="bm-bg"/>' +
      '<rect x="7" y="8" width="18" height="4" rx="2" class="bm-a"/><rect x="7" y="14" width="18" height="4" rx="2" class="bm-b"/><rect x="7" y="20" width="11" height="4" rx="2" class="bm-c"/></svg>';
  }

  function renderProfile() {
    setTitle(t('profile.title'));
    const lv = G.level();
    const st = G.stats();
    const total = K.LESSONS.length;
    const complete = st.done >= total;
    const name = store.get('name', '');

    const achievements = K.ACHIEVEMENTS.map(function (a) {
      const on = G.isUnlocked(a.id);
      return '<li class="ach' + (on ? ' is-on' : '') + '">' +
        '<span class="ach-medal">' + (on ? K.achIcon(a.icon) : ICON.lock) + '</span>' +
        '<div><p class="ach-title">' + esc(L(a.title)) + '</p><p class="ach-desc">' + esc(L(a.desc)) + '</p></div></li>';
    }).join('');
    const unlockedCount = K.ACHIEVEMENTS.filter(function (a) { return G.isUnlocked(a.id); }).length;

    view().innerHTML =
      '<div class="wrap page">' +
        pageHead(ICON.trophy, t('profile.title'), t('profile.lead')) +

        '<section class="level-card">' +
          '<div class="level-big"><span class="level-badge is-big">' + (lv.index + 1) + '</span>' +
            '<div><p class="level-kicker">' + esc(t('level.label', { n: lv.index + 1 })) + '</p><p class="level-title">' + esc(levelName(lv.index)) + '</p></div></div>' +
          '<div class="level-meter">' +
            '<div class="level-meter-top"><b>' + lv.xp + ' XP</b><span>' + esc(lv.to ? t('level.next', { n: lv.toNext }) : t('level.max')) + '</span></div>' +
            '<div class="bar is-big"><span style="width:' + (lv.pct * 100).toFixed(1) + '%"></span></div>' +
            '<ol class="level-steps">' + [0, 1, 2, 3, 4].map(function (i) {
              return '<li class="' + (i <= lv.index ? 'is-reached' : '') + '"><span>' + (i + 1) + '</span>' + esc(levelName(i)) + '</li>';
            }).join('') + '</ol>' +
          '</div>' +
        '</section>' +

        '<dl class="stat-grid">' +
          '<div class="stat s1"><dt>' + st.done + '<small>/' + total + '</small></dt><dd>' + esc(t('profile.lessons')) + '</dd></div>' +
          '<div class="stat s2"><dt>' + st.clean + '</dt><dd>' + esc(t('profile.clean')) + '</dd></div>' +
          '<div class="stat s3"><dt>' + st.quiz + '</dt><dd>' + esc(t('profile.quiz')) + '</dd></div>' +
          '<div class="stat s4"><dt>' + st.runs + '</dt><dd>' + esc(t('profile.runs')) + '</dd></div>' +
        '</dl>' +

        '<section class="section-block">' +
          '<div class="section-head"><h2 class="section-title">' + esc(t('profile.achievements')) + '</h2><span class="count-pill">' + unlockedCount + ' / ' + K.ACHIEVEMENTS.length + '</span></div>' +
          '<ul class="ach-grid">' + achievements + '</ul>' +
        '</section>' +

        '<section class="section-block">' +
          '<h2 class="section-title">' + esc(t('profile.certificate')) + '</h2>' +
          (complete
            ? '<div class="card cert-form"><label for="cert-input">' + esc(t('profile.name')) + '</label>' +
                '<input id="cert-input" type="text" maxlength="60" autocomplete="name" placeholder="' + esc(t('profile.namePh')) + '" value="' + esc(name) + '">' +
                '<button type="button" class="btn btn-primary" id="cert-print">' + ICON.print + esc(t('profile.print')) + '</button></div>'
            : '<p class="card cert-locked">' + ICON.lock + esc(t('profile.locked', { total: total, left: total - st.done })) + '</p>') +
          '<div class="cert-wrap' + (complete ? '' : ' is-locked') + '">' + certificateHtml(complete ? name : '', lv) + '</div>' +
        '</section>' +
      '</div>';

    if (complete) {
      const input = document.getElementById('cert-input');
      const out = document.getElementById('cert-name');
      input.addEventListener('input', function () {
        const v = input.value.trim();
        store.set('name', v);
        out.textContent = v || t('cert.noName');
        out.classList.toggle('is-empty', !v);
      });
      document.getElementById('cert-print').addEventListener('click', function () { window.print(); });
    }
  }

  /* ───────────── boot ───────────── */

  document.querySelectorAll('.brand-mark').forEach(function (el) { el.innerHTML = brandMark(); });
  buildNavIcons();
  buildLangSwitch();
  initTheme();
  applyStatic();
  window.addEventListener('hashchange', function () {
    document.body.classList.remove('no-scroll');
    document.querySelectorAll('.modal-backdrop, .drawer-backdrop').forEach(function (m) { m.remove(); });
    // "#/#map" = home page scrolled to the course map
    if (location.hash === '#/#map') {
      history.replaceState(null, '', '#/');
      render(false);
      const m = document.getElementById('map');
      if (m) m.scrollIntoView();
      return;
    }
    render(false);
  });
  render(false);
})();
