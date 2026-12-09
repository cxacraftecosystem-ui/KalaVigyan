BP.figure('fig-four-clocks', function (fig, kit) {
  'use strict';
  var buttons = Array.prototype.slice.call(fig.querySelectorAll('.fr-ctl button'));
  var said = {
    centre: 'The Centre’s written process: fired at noon, cooled over 6 hours to about 100–200 °C by about 8 pm.',
    ct: 'Ceramics Technical: baked at 750 °C for six to eight hours.',
    potter: 'A potter’s account: the oven cools after 10 to 12 hours, and then the pottery is taken out.',
    aawan: 'The aawan: about 15 days in one account, 15 to 16 days in another.'
  };
  function show(row) {
    var same = fig.getAttribute('data-row') === row;
    if (same) fig.removeAttribute('data-row'); else fig.setAttribute('data-row', row);
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(!same && b.getAttribute('data-row') === row)); });
    kit.say(same ? 'All four accounts shown.' : said[row]);
  }
  buttons.forEach(function (button, index) {
    button.tabIndex = index === 0 ? 0 : -1;
    button.addEventListener('click', function () { show(button.getAttribute('data-row')); });
    button.addEventListener('keydown', function (event) {
      var to = null;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') to = (index + 1) % buttons.length;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') to = (index + buttons.length - 1) % buttons.length;
      if (event.key === 'Home') to = 0;
      if (event.key === 'End') to = buttons.length - 1;
      if (to === null) return;
      event.preventDefault();
      buttons.forEach(function (b, i) { b.tabIndex = i === to ? 0 : -1; });
      buttons[to].focus();
    });
  });
});
