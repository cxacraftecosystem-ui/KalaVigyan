BP.figure('fig-in-their-words', function (fig) {
  'use strict';
  var FAMILIES = [
    { family: 'Noto+Serif+Oriya:wght@400', test: /[଀-୿]/ },
    { family: 'Noto+Serif+Devanagari:wght@400', test: /[ऀ-ॿ]/ }
  ];
  var text = '';
  Array.prototype.forEach.call(fig.querySelectorAll('.vc-o'), function (node) { text += node.textContent; });
  FAMILIES.forEach(function (f) {
    var seen = {};
    Array.prototype.forEach.call(text, function (glyph) {
      if (f.test.test(glyph) || /[0-9‌‍।.,;:()\-– ]/.test(glyph)) seen[glyph] = true;
    });
    var glyphs = Object.keys(seen).join('');
    if (!f.test.test(glyphs)) return;
    var link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=' + f.family + '&display=swap&text=' + encodeURIComponent(glyphs);
    fig.appendChild(link);
  });
});
