BP.figure('fig-what-if', function (fig, kit) {
  'use strict';
  var buttons = Array.prototype.slice.call(fig.querySelectorAll('.wi-ctl button[data-w]'));
  var svg = fig.querySelector('.fig-drawing svg');
  var on = { mug: true };
  function draw() {
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(!!on[b.getAttribute('data-w')])); });
    Array.prototype.forEach.call(fig.querySelectorAll('svg g[data-w]'), function (g) { g.setAttribute('data-on', on[g.getAttribute('data-w')] ? 'true' : 'false'); });
    Array.prototype.forEach.call(fig.querySelectorAll('.wi-now li[data-w]'), function (li) { li.setAttribute('data-on', on[li.getAttribute('data-w')] ? 'true' : 'false'); });
    if (svg) {
      svg.classList.toggle('wi-mug', !!on.mug);
      svg.classList.toggle('wi-ghost', !!on.july);
    }
  }
  function said(button) {
    var k = button.getAttribute('data-w');
    var li = fig.querySelector('.wi-now li[data-w="' + k + '"]');
    var count = Object.keys(on).filter(function (key) { return on[key]; }).length;
    var text = on[k] ? (li ? li.textContent : '') : 'Removed: ' + button.textContent.replace(/^\d+/, '') + '.';
    return text + ' ' + count + (count === 1 ? ' change' : ' changes') + ' on.';
  }
  buttons.forEach(function (button, index) {
    button.tabIndex = index === 0 ? 0 : -1;
    button.addEventListener('click', function () {
      var k = button.getAttribute('data-w');
      on[k] = !on[k];
      buttons.forEach(function (o) { o.tabIndex = o === button ? 0 : -1; });
      draw();
      kit.say(said(button));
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
