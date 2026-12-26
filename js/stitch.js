/*
 * Cross-stitch patterns. "Keste" means both "table" and "embroidery" in Kazakh,
 * so every finished lesson stitches one pattern: one bitmap character = one cross.
 * r red, b blue, g green, y yellow. Each course part has its own pattern.
 */
(function () {
  'use strict';
  const K = window.Keste;

  function mirror(top) { return top.concat(top.slice(0, -1).reverse()); }

  const PATTERNS = {
    // ram's horns (қошқар мүйіз)
    m1: [
      '.rrr...rrr.',
      'r...r.r...r',
      'r.r.r.r.r.r',
      'r..rr.rr..r',
      '.r..r.r..r.',
      '..r..r..r..',
      '...r.r.r...',
      '....rrr....',
      '..y..r..y..',
      '.yyy.r.yyy.',
      '..y.rrr.y..'
    ],
    // star
    m2: mirror([
      '.....b.....',
      '....bbb....',
      '.bb.bbb.bb.',
      '.bbbbybbbb.',
      '..bbyyybb..',
      'bbbyyryybbb'
    ]),
    // diamond
    m3: mirror([
      '.....g.....',
      '....g.g....',
      '...g.y.g...',
      '..g.yyy.g..',
      '.g.yyryy.g.',
      'g.yyrrryy.g'
    ]),
    // tulip
    m4: [
      '.....r.....',
      '.r..rrr..r.',
      '.rr.rrr.rr.',
      '.rrrryrrrr.',
      '..rrryrrr..',
      '...rrrrr...',
      '.....g.....',
      '.gg..g..gg.',
      '..gg.g.gg..',
      '...ggggg...',
      '.....g.....'
    ],
    // crossed corners
    m5: mirror([
      'bb.......bb',
      'bbb..y..bbb',
      '.bbb.y.bbb.',
      '..bbb.bbb..',
      '...bb.bb...',
      '.yy..r..yy.'
    ])
  };
  const MARK = ['..r..', '.rrr.', 'rryrr', '.rrr.', '..r..'];

  function svg(rows, cls) {
    const paths = {};
    rows.forEach(function (row, y) {
      for (let x = 0; x < row.length; x++) {
        const c = row.charAt(x);
        if (c === '.') continue;
        paths[c] = (paths[c] || '') + 'M' + (x + 0.18) + ' ' + (y + 0.18) + 'l.64 .64m0-.64l-.64 .64';
      }
    });
    return '<svg class="stitch ' + (cls || '') + '" viewBox="0 0 ' + rows[0].length + ' ' + rows.length + '" aria-hidden="true">' +
      Object.keys(paths).map(function (c) { return '<path class="st-' + c + '" d="' + paths[c] + '"/>'; }).join('') + '</svg>';
  }

  K.stitch = function (moduleId, cls) { return svg(PATTERNS[moduleId], cls); };
  K.stitchMark = function () { return svg(MARK); };
})();
