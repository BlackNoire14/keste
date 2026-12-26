/*
 * SQL editor: a <textarea> layered over a highlighted <pre>.
 * Keeps native caret, selection, undo and IME behaviour while showing syntax colours.
 */
window.Keste = window.Keste || {};

(function () {
  'use strict';

  const KEYWORDS = new Set((
    'SELECT FROM WHERE AND OR NOT IN BETWEEN LIKE IS NULL AS ORDER BY GROUP HAVING LIMIT OFFSET ' +
    'DISTINCT JOIN INNER LEFT RIGHT OUTER FULL CROSS ON USING INSERT INTO VALUES UPDATE SET DELETE ' +
    'CREATE TABLE DROP ALTER ADD COLUMN PRIMARY KEY FOREIGN REFERENCES ASC DESC CASE WHEN THEN ELSE END ' +
    'UNION ALL EXCEPT INTERSECT EXISTS DEFAULT UNIQUE CHECK INDEX VIEW WITH IF REPLACE PRAGMA ' +
    'INTEGER TEXT REAL BLOB NUMERIC TRUE FALSE COLLATE NOCASE RENAME TO BEGIN COMMIT ROLLBACK TRANSACTION'
  ).split(' '));

  const FUNCTIONS = new Set((
    'COUNT SUM AVG MIN MAX ROUND ABS LENGTH UPPER LOWER SUBSTR SUBSTRING TRIM LTRIM RTRIM INSTR ' +
    'COALESCE IFNULL NULLIF DATE TIME DATETIME JULIANDAY STRFTIME CAST TYPEOF RANDOM PRINTF GROUP_CONCAT'
  ).split(' '));

  const TOKEN = /(--[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|('(?:[^']|'')*'?)|("(?:[^"]|"")*"?)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)|(<>|!=|<=|>=|\|\||[=<>*+\-/%(),;.])/g;

  function escapeHtml(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function highlight(src) {
    let out = '';
    let last = 0;
    TOKEN.lastIndex = 0;
    let m;
    while ((m = TOKEN.exec(src)) !== null) {
      if (m.index > last) out += escapeHtml(src.slice(last, m.index));
      const text = escapeHtml(m[0]);
      let cls = null;
      if (m[1]) cls = 'c';
      else if (m[2]) cls = 's';
      else if (m[3]) cls = 'i';
      else if (m[4]) cls = 'n';
      else if (m[5]) {
        const up = m[5].toUpperCase();
        if (up === '___') cls = 'gap';
        else if (KEYWORDS.has(up)) cls = 'k';
        else if (FUNCTIONS.has(up) && src.charAt(TOKEN.lastIndex) === '(') cls = 'f';
      } else if (m[6]) cls = 'p';
      out += cls ? '<span class="t-' + cls + '">' + text + '</span>' : text;
      last = TOKEN.lastIndex;
    }
    if (last < src.length) out += escapeHtml(src.slice(last));
    return out;
  }

  function insertText(ta, text) {
    ta.focus();
    // execCommand keeps the browser's undo history intact.
    const ok = document.execCommand && document.execCommand('insertText', false, text);
    if (!ok) {
      ta.setRangeText(text, ta.selectionStart, ta.selectionEnd, 'end');
      ta.dispatchEvent(new Event('input', { bubbles: true }));
    }
  }

  function createEditor(host, opts) {
    opts = opts || {};
    host.innerHTML =
      '<div class="editor">' +
        '<div class="editor-gutter" aria-hidden="true"></div>' +
        '<div class="editor-body">' +
          '<pre class="editor-highlight" aria-hidden="true"></pre>' +
          '<textarea class="editor-input" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off"></textarea>' +
        '</div>' +
      '</div>';

    const gutter = host.querySelector('.editor-gutter');
    const pre = host.querySelector('.editor-highlight');
    const ta = host.querySelector('.editor-input');
    if (opts.label) ta.setAttribute('aria-label', opts.label);
    let lineCount = 0;

    function render() {
      const v = ta.value;
      pre.innerHTML = highlight(v) + '\n';
      const n = v.split('\n').length;
      if (n !== lineCount) {
        lineCount = n;
        let g = '';
        for (let i = 1; i <= n; i++) g += '<span>' + i + '</span>';
        gutter.innerHTML = g;
      }
      syncScroll();
    }

    function syncScroll() {
      pre.scrollTop = ta.scrollTop;
      pre.scrollLeft = ta.scrollLeft;
      gutter.scrollTop = ta.scrollTop;
    }

    ta.addEventListener('input', function () {
      render();
      if (opts.onChange) opts.onChange(ta.value);
    });
    ta.addEventListener('scroll', syncScroll);

    ta.addEventListener('keydown', function (e) {
      const mod = e.ctrlKey || e.metaKey;
      if (mod && e.key === 'Enter') {
        e.preventDefault();
        if (e.shiftKey && opts.onCheck) opts.onCheck();
        else if (opts.onRun) opts.onRun();
        return;
      }
      if (e.key === 'Tab' && !mod && !e.altKey) {
        e.preventDefault();
        if (e.shiftKey) {
          // outdent current line
          const start = ta.value.lastIndexOf('\n', ta.selectionStart - 1) + 1;
          if (ta.value.substr(start, 2) === '  ') {
            const pos = ta.selectionStart;
            ta.setSelectionRange(start, start + 2);
            insertText(ta, '');
            ta.setSelectionRange(Math.max(start, pos - 2), Math.max(start, pos - 2));
          }
        } else {
          insertText(ta, '  ');
        }
        return;
      }
      if (e.key === 'Enter' && !mod && !e.shiftKey && !e.altKey) {
        // keep indentation of the current line
        const before = ta.value.slice(0, ta.selectionStart);
        const line = before.slice(before.lastIndexOf('\n') + 1);
        const indent = (line.match(/^\s*/) || [''])[0];
        if (indent) {
          e.preventDefault();
          insertText(ta, '\n' + indent);
        }
      }
    });

    ta.value = opts.value || '';
    render();

    return {
      el: ta,
      getValue: function () { return ta.value; },
      setValue: function (v) {
        ta.value = v;
        render();
        if (opts.onChange) opts.onChange(v);
      },
      focus: function () {
        ta.focus();
        const end = ta.value.length;
        ta.setSelectionRange(end, end);
      }
    };
  }

  Keste.highlight = highlight;
  Keste.escapeHtml = escapeHtml;
  Keste.createEditor = createEditor;
})();
