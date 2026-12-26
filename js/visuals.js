/*
 * Step-by-step pictures: small tables connected by arrows labelled with SQL.
 * Rows/columns/cells carry states (keep, drop, new, chg, focus, bad, g1…g4),
 * which CSS turns into colours and a short staged animation.
 */
window.Keste = window.Keste || {};

(function () {
  'use strict';
  const K = window.Keste;

  function cellHtml(v) {
    if (v === null || v === undefined) return '<span class="vz-null">NULL</span>';
    return K.escapeHtml(String(v));
  }

  function panelHtml(p, i, labelFor) {
    const row = p.row || [];
    const col = p.col || [];
    const cell = p.cell || {};
    let h = '<div class="vz-panel' + (p.result ? ' is-result' : '') + '" style="--i:' + i + '">';
    h += '<div class="vz-title">' + K.escapeHtml(labelFor(p.title)) + '</div>';
    h += '<table class="vz-table"><thead><tr>';
    p.cols.forEach(function (c, ci) {
      h += '<th class="' + (col[ci] ? 'c-' + col[ci] : '') + '">' + K.escapeHtml(c) + '</th>';
    });
    h += '</tr></thead><tbody>';
    p.rows.forEach(function (r, ri) {
      h += '<tr class="' + (row[ri] ? 'r-' + row[ri] : '') + '">';
      r.forEach(function (v, ci) {
        const cls = [];
        if (col[ci]) cls.push('c-' + col[ci]);
        if (cell[ri + ',' + ci]) cls.push('x-' + cell[ri + ',' + ci]);
        if (typeof v === 'number') cls.push('is-num');
        h += '<td' + (cls.length ? ' class="' + cls.join(' ') + '"' : '') + '>' + cellHtml(v) + '</td>';
      });
      h += '</tr>';
    });
    return h + '</tbody></table></div>';
  }

  K.renderVisual = function (spec, L, t) {
    const labelFor = function (title) { return title === 'result' ? t('learn.result') : title; };
    let i = 0;
    let h = '<div class="vz-flow">';
    spec.steps.forEach(function (s) {
      if (s.arrow) {
        h += '<div class="vz-arrow" style="--i:' + (i++) + '">' +
          '<code>' + K.escapeHtml(s.arrow) + '</code>' +
          '<svg viewBox="0 0 40 12" aria-hidden="true"><path d="M0 6h36M31 1l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '</div>';
      } else if (s.stack) {
        h += '<div class="vz-stack">' + s.stack.map(function (p) { return panelHtml(p, i++, labelFor); }).join('') + '</div>';
      } else {
        h += panelHtml(s, i++, labelFor);
      }
    });
    h += '</div>';
    if (spec.legend) {
      h += '<ul class="vz-legend">' + spec.legend.map(function (l) {
        return '<li><span class="vz-swatch s-' + l.state + '"></span>' + K.escapeHtml(L(l.text)) + '</li>';
      }).join('') + '</ul>';
    }
    return h;
  };
})();
