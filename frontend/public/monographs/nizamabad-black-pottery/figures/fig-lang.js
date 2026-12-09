BP.figure('fig-lang', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.tl-bar');
  var buttons = Array.prototype.slice.call(fig.querySelectorAll('.tl-bar button[data-tl]'));
  var panels = Array.prototype.slice.call(fig.querySelectorAll('.tl-panel[data-tl]'));
  if (!bar || !buttons.length || !panels.length) return;

  var FAMILY = { hi: 'Noto+Serif+Devanagari:wght@400;600', ur: 'Noto+Naskh+Arabic:wght@400;600' };
  var SCRIPT = { hi: /[ऀ-ॿ]/, ur: /[؀-ۿ]/ };
  var SAID = {
    en: 'English, as the page is written.',
    hi: 'Hindi, machine-translated and not yet checked by a reader of Hindi; the numerals and quotes stay as they are.',
    ur: 'Urdu, machine-translated and not yet checked by a reader of Urdu; the numerals and quotes stay as they are.'
  };
  var asked = {};

  function panelFor(lang) {
    return panels.filter(function (panel) { return panel.getAttribute('data-tl') === lang; })[0];
  }

  function glyphsOf(panel, script) {
    var seen = {};
    var text = '';
    Array.prototype.forEach.call(panel.querySelectorAll('.tl-p, .tl-list, .tl-words, .tl-h, .tl-d, .tl-lang'), function (node) { text += node.textContent; });
    Array.prototype.forEach.call(text, function (glyph) {
      if (script.test(glyph) || /[0-9‌‍‘’।.,;:()\-– ]/.test(glyph)) seen[glyph] = true;
    });
    return Object.keys(seen).join('');
  }

  function fontFor(lang) {
    if (asked[lang] || !FAMILY[lang]) return;
    asked[lang] = true;
    var panel = panelFor(lang);
    if (!panel) return;
    var link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=' + FAMILY[lang] + '&display=swap&text=' + encodeURIComponent(glyphsOf(panel, SCRIPT[lang]));
    fig.appendChild(link);
  }

  function show(lang, speak) {
    panels.forEach(function (panel) { panel.hidden = panel.getAttribute('data-tl') !== lang; });
    buttons.forEach(function (button) { button.setAttribute('aria-pressed', String(button.getAttribute('data-tl') === lang)); });
    fontFor(lang);
    if (speak) kit.say(SAID[lang] || '');
  }

  function focusAt(index) {
    var next = buttons[(index + buttons.length) % buttons.length];
    buttons.forEach(function (button) { button.tabIndex = button === next ? 0 : -1; });
    next.focus();
  }

  buttons.forEach(function (button) {
    button.tabIndex = button.getAttribute('data-tl') === 'hi' ? 0 : -1;
    button.addEventListener('click', function () {
      buttons.forEach(function (other) { other.tabIndex = other === button ? 0 : -1; });
      show(button.getAttribute('data-tl'), true);
    });
    button.addEventListener('keydown', function (event) {
      var at = buttons.indexOf(button);
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') { event.preventDefault(); focusAt(at + 1); }
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') { event.preventDefault(); focusAt(at - 1); }
      else if (event.key === 'Home') { event.preventDefault(); focusAt(0); }
      else if (event.key === 'End') { event.preventDefault(); focusAt(buttons.length - 1); }
    });
  });

  fig.setAttribute('data-tl-on', '');
  bar.hidden = false;
  show('hi', false);
});
