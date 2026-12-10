BP.figure('fig-water-ladder', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.fig-key[role="toolbar"]');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button[data-state]'));
  var words = {"wet": "Just thrown: wet and dark.", "leather": "Leather-hard: neither very hard nor very wet, when a thrown pot is beaten.", "damp": "Looks and feels dry, but can still hold plenty of water.", "dry": "Completely white: the potters’ sign that the pot is dry.", "": "All four rungs shown."};
  function show(value, said) {
    if (value) fig.setAttribute('data-state', value); else fig.removeAttribute('data-state');
    buttons.forEach(function (button) {
      var on = button.getAttribute('data-state') === value;
      button.setAttribute('aria-pressed', String(on));
      button.tabIndex = on || (!value && button === buttons[0]) ? 0 : -1;
    });
    if (said) kit.say(words[value] || words[''] || '');
  }
  buttons.forEach(function (button, index) {
    button.addEventListener('click', function () {
      var value = button.getAttribute('data-state');
      show(fig.getAttribute('data-state') === value ? '' : value, true);
    });
    button.addEventListener('keydown', function (event) {
      var step = 0;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') step = 1;
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') step = -1;
      else if (event.key === 'Home') step = -index;
      else if (event.key === 'End') step = buttons.length - 1 - index;
      if (!step) return;
      event.preventDefault();
      buttons[(index + step + buttons.length) % buttons.length].focus();
    });
  });
  bar.hidden = false;
  show('', false);
});
