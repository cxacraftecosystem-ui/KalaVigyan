BP.figure('fig-breakage-box', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.fig-key');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var said = {
    "straw": "Paddy straw: had only at the harvest, stored before the rains rot it.",
    "bubble": "Bubble paper and paper cuttings: used when straw is not to be had, at greater cost."
  };
  bar.hidden = false;
  function rove(active) {
    buttons.forEach(function (b) { b.tabIndex = b === active ? 0 : -1; });
  }
  function show(button) {
    var v = button.getAttribute('data-v');
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b === button)); });
    fig.setAttribute('data-state', v);
    kit.say(said[v] || '');
  }
  rove(buttons[0]);
  buttons.forEach(function (b, i) {
    b.addEventListener('click', function () { rove(b); show(b); });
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
