BP.figure('fig-surahi', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.sr-keys');
  var buttons = bar ? Array.prototype.slice.call(bar.querySelectorAll('button')) : [];
  if (!buttons.length) return;
  var words = {
    gi: 'The GI journal’s wall: a thick slip raised into a light relief.',
    form: 'The 2013 form’s wall: a plain surface under a green-blue glaze, on red clay.'
  };
  function show(view, focus) {
    fig.setAttribute('data-view', view);
    buttons.forEach(function (b) {
      var on = b.getAttribute('data-view') === view;
      b.setAttribute('aria-pressed', String(on));
      b.tabIndex = on ? 0 : -1;
      if (on && focus) b.focus();
    });
  }
  buttons.forEach(function (b, i) {
    b.addEventListener('click', function () { show(b.getAttribute('data-view'), false); kit.say(words[b.getAttribute('data-view')]); });
    b.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = buttons[(i + 1) % buttons.length];
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = buttons[(i + buttons.length - 1) % buttons.length];
      else if (e.key === 'Home') next = buttons[0];
      else if (e.key === 'End') next = buttons[buttons.length - 1];
      if (!next) return;
      e.preventDefault();
      show(next.getAttribute('data-view'), true);
      kit.say(words[next.getAttribute('data-view')]);
    });
  });
  show('gi', false);
  bar.hidden = false;
});
