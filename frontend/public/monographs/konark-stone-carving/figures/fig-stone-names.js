BP.figure('fig-stone-names', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('[role="toolbar"]');
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  function show(which) {
    if (which === 'fork') fig.setAttribute('data-show', 'fork'); else fig.removeAttribute('data-show');
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-show') === which)); });
    var rows = fig.querySelectorAll('.sn-fork').length;
    kit.say(which === 'fork' ? rows + ' names on which the sources differ: khadi, sahana and muguni.' : 'All nine names.');
  }
  buttons.forEach(function (b, i) {
    b.tabIndex = i === 0 ? 0 : -1;
    b.addEventListener('click', function () { show(b.getAttribute('data-show')); });
  });
  bar.addEventListener('keydown', function (event) {
    var at = buttons.indexOf(document.activeElement);
    if (at < 0) return;
    var next = at;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (at + 1) % buttons.length;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (at - 1 + buttons.length) % buttons.length;
    else return;
    event.preventDefault();
    buttons[at].tabIndex = -1;
    buttons[next].tabIndex = 0;
    buttons[next].focus();
  });
});
