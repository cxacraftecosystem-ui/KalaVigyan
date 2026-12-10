BP.figure('fig-potters-year', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.fig-key[role="toolbar"]');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button[data-act]'));
  var words = {"dig": "Clay dug in March and April by one potter’s account, April and May by others.", "dung": "Dung cakes bought and stored in summer.", "halt": "Work almost halts in the rains and the winter.", "full": "The ponds full in the rains.", "": "All of the potters’ year shown."};
  function show(value, said) {
    if (value) fig.setAttribute('data-act', value); else fig.removeAttribute('data-act');
    buttons.forEach(function (button) {
      var on = button.getAttribute('data-act') === value;
      button.setAttribute('aria-pressed', String(on));
      button.tabIndex = on || (!value && button === buttons[0]) ? 0 : -1;
    });
    if (said) kit.say(words[value] || words[''] || '');
  }
  buttons.forEach(function (button, index) {
    button.addEventListener('click', function () {
      var value = button.getAttribute('data-act');
      show(fig.getAttribute('data-act') === value ? '' : value, true);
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
