BP.figure('fig-temple-stones', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('[role="toolbar"]');
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var said = {
    '': 'All three stones.',
    khondalite: 'Khondalite: every visible face, and layers of the foundation.',
    laterite: 'Laterite: the platform’s hidden core and layers of the foundation.',
    chlorite: 'Chlorite: the doorframe.'
  };
  function show(stone) {
    if (stone) fig.setAttribute('data-on', stone); else fig.removeAttribute('data-on');
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-on') === stone)); });
    kit.say(said[stone]);
  }
  buttons.forEach(function (b, i) {
    b.tabIndex = i === 0 ? 0 : -1;
    b.addEventListener('click', function () { show(b.getAttribute('data-on')); });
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
