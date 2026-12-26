/*
 * Motivation layer: XP, levels, achievements, toasts and a small confetti burst.
 *
 * XP is always recomputed from what the learner has actually done, so it can
 * never drift: 20 XP per solved task, +10 if solved without hint/solution,
 * +10 per quiz answered correctly on the first try.
 */
window.Keste = window.Keste || {};

(function () {
  'use strict';
  const K = window.Keste;
  const KEY = 'keste.game';
  const LEVELS = [0, 100, 250, 450, 650];
  const XP_TASK = 20, XP_CLEAN = 10, XP_QUIZ = 10;

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  }

  let raw, helped, clean, quiz, quizChoice, unlocked, done = new Set();

  function hydrate() {
    raw = Object.assign({ helped: [], clean: [], quiz: [], quizChoice: {}, runs: 0, playRuns: 0, fixer: false, unlocked: [] }, load());
    helped = new Set(raw.helped);
    clean = new Set(raw.clean);
    quiz = new Set(raw.quiz);
    quizChoice = raw.quizChoice || {};
    unlocked = new Set(raw.unlocked);
  }

  function save() {
    raw.helped = Array.from(helped);
    raw.clean = Array.from(clean);
    raw.quiz = Array.from(quiz);
    raw.quizChoice = quizChoice;
    raw.unlocked = Array.from(unlocked);
    try { localStorage.setItem(KEY, JSON.stringify(raw)); } catch (e) { /* ignore */ }
  }

  function moduleDone(mid) {
    const ls = K.LESSONS.filter(function (l) { return l.module === mid; });
    return ls.every(function (l) { return done.has(l.id); });
  }

  function achieved(a) {
    switch (a.id) {
      case 'first-run': return raw.runs >= 1;
      case 'first-solve': return done.size >= 1;
      case 'fixer': return !!raw.fixer;
      case 'clean-5': return clean.size >= 5;
      case 'quiz-10': return quiz.size >= 10;
      case 'explorer': return raw.playRuns >= 10;
      case 'finisher': return K.LESSONS.every(function (l) { return done.has(l.id); });
      default: return a.module ? moduleDone(a.module) : false;
    }
  }

  function evaluate() {
    const fresh = [];
    K.ACHIEVEMENTS.forEach(function (a) {
      if (!unlocked.has(a.id) && achieved(a)) {
        unlocked.add(a.id);
        fresh.push(a);
      }
    });
    if (fresh.length) save();
    return fresh;
  }

  hydrate();

  K.Game = {
    attach: function (doneSet) {
      done = doneSet;
      evaluate(); // silently catch up with existing progress
    },

    xp: function () {
      return done.size * XP_TASK + clean.size * XP_CLEAN + quiz.size * XP_QUIZ;
    },

    maxXp: function () {
      return K.LESSONS.length * (XP_TASK + XP_CLEAN + XP_QUIZ);
    },

    level: function () {
      const xp = this.xp();
      let idx = 0;
      LEVELS.forEach(function (v, i) { if (xp >= v) idx = i; });
      const from = LEVELS[idx];
      const to = LEVELS[idx + 1];
      return {
        index: idx, xp: xp, from: from, to: to,
        pct: to ? (xp - from) / (to - from) : 1,
        toNext: to ? to - xp : 0
      };
    },

    isHelped: function (id) { return helped.has(id); },

    markHelped: function (id) {
      if (done.has(id) || helped.has(id)) return;
      helped.add(id);
      save();
    },

    /* Call once, right after a lesson is solved for the first time. */
    solved: function (id, hadError) {
      let gain = XP_TASK;
      const isClean = !helped.has(id);
      if (isClean) { clean.add(id); gain += XP_CLEAN; }
      if (hadError) raw.fixer = true;
      save();
      return { gain: gain, clean: isClean, unlocked: evaluate() };
    },

    quizChoice: function (id) {
      return Object.prototype.hasOwnProperty.call(quizChoice, id) ? quizChoice[id] : null;
    },

    answerQuiz: function (id, choice, correct) {
      if (this.quizChoice(id) !== null) return { gain: 0, unlocked: [] };
      quizChoice[id] = choice;
      let gain = 0;
      if (correct) { quiz.add(id); gain = XP_QUIZ; }
      save();
      return { gain: gain, unlocked: evaluate() };
    },

    run: function (where) {
      raw.runs++;
      if (where === 'play') raw.playRuns++;
      save();
      return evaluate();
    },

    isUnlocked: function (id) { return unlocked.has(id); },

    stats: function () {
      return { done: done.size, clean: clean.size, quiz: quiz.size, runs: raw.runs };
    },

    reset: function () {
      try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
      hydrate();
    }
  };

  /* ───────── icons for achievements ───────── */

  const GLYPH = {
    play: '<path d="M10 7.5v17L24 16z" fill="currentColor"/>',
    check: '<path d="M8 16.5l5 5L24 10" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
    wrench: '<path d="M20.5 6.5a5.5 5.5 0 0 0-6.8 7l-7 7 3 3 7-7a5.5 5.5 0 0 0 7-6.8l-3.2 3.2-3-1-1-3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
    star: '<path d="M16 5.5l3.2 6.6 7.2 1-5.2 5 1.3 7.2L16 21.9l-6.5 3.4 1.3-7.2-5.2-5 7.2-1z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
    bulb: '<path d="M12.5 24h7M13.5 27h5M16 5a7 7 0 0 0-4 12.7c.7.6 1 1.3 1 2.1V21h6v-1.2c0-.8.3-1.5 1-2.1A7 7 0 0 0 16 5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
    compass: '<circle cx="16" cy="16" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 12l-2.5 5.5L12 20l2.5-5.5z" fill="currentColor"/>',
    flag: '<path d="M9 27V6M9 7h13l-3 4.5 3 4.5H9" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'
  };

  K.achIcon = function (key) {
    if (/^m\d$/.test(key)) {
      return '<svg viewBox="0 0 32 32" aria-hidden="true"><text x="16" y="21.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="14" font-weight="600" fill="currentColor">M' + key.slice(1) + '</text></svg>';
    }
    return '<svg viewBox="0 0 32 32" aria-hidden="true">' + (GLYPH[key] || GLYPH.star) + '</svg>';
  };

  /* ───────── toasts ───────── */

  K.toast = function (opts) {
    let box = document.getElementById('toasts');
    if (!box) {
      box = document.createElement('div');
      box.id = 'toasts';
      box.className = 'toasts';
      box.setAttribute('aria-live', 'polite');
      document.body.appendChild(box);
    }
    const el = document.createElement('div');
    el.className = 'toast' + (opts.kind ? ' toast-' + opts.kind : '');
    el.innerHTML = (opts.icon ? '<span class="toast-icon">' + opts.icon + '</span>' : '') +
      '<div class="toast-body"><p class="toast-title">' + opts.title + '</p>' + (opts.text ? '<p class="toast-text">' + opts.text + '</p>' : '') + '</div>';
    box.appendChild(el);
    setTimeout(function () { el.classList.add('is-leaving'); }, opts.ms || 3800);
    setTimeout(function () { el.remove(); }, (opts.ms || 3800) + 400);
  };

  /* ───────── confetti ───────── */

  K.confetti = function (origin) {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = document.createElement('canvas');
    canvas.className = 'confetti';
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);

    const r = origin ? origin.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
    const ox = r.left + r.width / 2;
    const oy = r.top + r.height / 2;
    const colors = ['#5b4cf0', '#ffd166', '#12a165', '#2e8cf0', '#e2408e', '#f2741c'];
    const parts = [];
    for (let i = 0; i < 90; i++) {
      const a = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 0.9;
      const v = 6 + Math.random() * 8;
      parts.push({
        x: ox, y: oy, vx: Math.cos(a) * v, vy: Math.sin(a) * v,
        w: 5 + Math.random() * 5, h: 3 + Math.random() * 4,
        rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.3,
        c: colors[i % colors.length]
      });
    }
    const start = performance.now();
    (function frame(now) {
      const tt = now - start;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      parts.forEach(function (p) {
        p.vy += 0.32; p.vx *= 0.985; p.x += p.vx; p.y += p.vy; p.rot += p.vr;
        ctx.save();
        ctx.globalAlpha = Math.max(0, 1 - tt / 1600);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.c;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      if (tt < 1600) requestAnimationFrame(frame);
      else canvas.remove();
    })(start);
  };
})();
