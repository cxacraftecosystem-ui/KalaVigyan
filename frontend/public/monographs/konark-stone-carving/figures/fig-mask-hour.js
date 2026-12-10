BP.figure('fig-mask-hour', function (fig, kit) {
  'use strict';
  var buttons = Array.prototype.slice.call(fig.querySelectorAll('.du-ctl button'));
  var minutes = '30';
  var cloth = false;
  function draw() {
    buttons.forEach(function (b) {
      if (b.hasAttribute('data-m')) b.setAttribute('aria-pressed', String(b.getAttribute('data-m') === minutes));
      else b.setAttribute('aria-pressed', String(cloth));
    });
    Array.prototype.forEach.call(fig.querySelectorAll('svg [data-m]'), function (n) { n.setAttribute('data-on', n.getAttribute('data-m') === minutes ? 'true' : 'false'); });
    Array.prototype.forEach.call(fig.querySelectorAll('svg [data-cloth]'), function (n) { n.setAttribute('data-on', cloth ? 'true' : 'false'); });
  }
  buttons.forEach(function (button, index) {
    button.tabIndex = index === 0 ? 0 : -1;
    button.addEventListener('click', function () {
      buttons.forEach(function (o) { o.tabIndex = o === button ? 0 : -1; });
      if (button.hasAttribute('data-m')) {
        minutes = button.getAttribute('data-m');
        kit.say(minutes === '30' ? 'The mask stays on half an hour, then comes off.' : 'The mask stays on an hour, then comes off.');
      } else {
        cloth = !cloth;
        kit.say(cloth ? 'Cloth wrapped over the mask, for the day shift.' : 'The mask alone.');
      }
      draw();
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
