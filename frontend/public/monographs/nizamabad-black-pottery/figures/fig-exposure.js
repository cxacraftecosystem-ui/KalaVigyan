BP.figure('fig-exposure', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.fig-key');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var said = {
    "breath": "Breath: mercury is highly toxic by inhalation; lead by its dust and fumes.",
    "skin": "Skin: mercury is highly toxic by skin absorption.",
    "clothes": "Clothes: in Bhutan's metal workshops, families were exposed through dust on clothing.",
    "food": "Food: IS 9806 limits the lead and cadmium a ceramic ware may release."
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
