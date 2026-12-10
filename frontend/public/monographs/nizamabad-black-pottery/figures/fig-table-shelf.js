BP.figure('fig-table-shelf', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.fig-key');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var said = {
    "cup": "Cup: black-fired without the metal work, for the table.",
    "plate": "Plate: black-fired without the metal work, for the table.",
    "glass": "Glass: black-fired without the metal work, for the table.",
    "pot": "Large cooking pot: black-fired without the metal work.",
    "vase": "Display vase: the metal paste goes only on decorative pieces for display."
  };
  bar.hidden = false;
  function rove(active) {
    buttons.forEach(function (b) { b.tabIndex = b === active ? 0 : -1; });
  }
  function choose(button) {
    var v = button.getAttribute('data-v');
    var on = button.getAttribute('aria-pressed') !== 'true';
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(on && b === button)); });
    if (on) { fig.setAttribute('data-on', v); kit.say(said[v] || ''); }
    else { fig.removeAttribute('data-on'); kit.say(''); }
  }
  rove(buttons[0]);
  buttons.forEach(function (b, i) {
    b.addEventListener('click', function () { rove(b); choose(b); });
    b.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = buttons[(i + 1) % buttons.length];
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = buttons[(i - 1 + buttons.length) % buttons.length];
      else if (e.key === 'Home') next = buttons[0];
      else if (e.key === 'End') next = buttons[buttons.length - 1];
      if (next) { e.preventDefault(); rove(next); next.focus(); }
    });
  });
});
