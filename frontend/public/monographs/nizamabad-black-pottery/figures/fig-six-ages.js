BP.figure('fig-six-ages', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.fig-key');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var said = {
    "potters": "The potters' own words: about 700, over 600, about 500 and over 300 years.",
    "written": "The written record: from more than 500 years to a hundred, and the 30 years before 1883."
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
