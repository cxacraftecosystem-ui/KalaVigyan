BP.figure('fig-seven-hundred-grams', function (fig, kit) {
  'use strict';
  var buttons = Array.prototype.slice.call(fig.querySelectorAll('.du-ctl button[data-way]'));
  var groups = Array.prototype.slice.call(fig.querySelectorAll('g[data-way]'));
  var SAID = {
    all: 'All three roads shown.',
    chips: 'Chips: thrown away, or spread to level pits and potholes on unpaved roads.',
    slurry: 'Slurry: water and stone particles; the wet dust is dumped in a hole dug in the soil.',
    air: 'Dust in the air: the finest goes into the workplace, and grinding releases the most.'
  };
  function show(way) {
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-way') === way)); });
    groups.forEach(function (g) { g.classList.toggle('du-dim', way !== 'all' && g.getAttribute('data-way') !== way); });
    kit.say(SAID[way] || '');
  }
  buttons.forEach(function (button, index) {
    button.tabIndex = index === 0 ? 0 : -1;
    button.addEventListener('click', function () {
      buttons.forEach(function (o) { o.tabIndex = o === button ? 0 : -1; });
      show(button.getAttribute('data-way'));
    });
    button.addEventListener('keydown', function (event) {
      var at = buttons.indexOf(button), next = null;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = at + 1;
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = at - 1;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = buttons.length - 1;
      if (next === null) return;
      event.preventDefault();
      var to = buttons[(next + buttons.length) % buttons.length];
      buttons.forEach(function (o) { o.tabIndex = o === to ? 0 : -1; });
      to.focus();
    });
  });
});
