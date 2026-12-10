BP.figure('fig-sack-recipe', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.fig-key[role="toolbar"]');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button[data-state]'));
  var words = {"makers": "The makers’ recipe for one sack: 3 kg of mango bark, 100 g each of bamboo and araus leaves, about 400 g of soda.", "paper": "A 2023 paper’s recipe: 30 kg of yellow clay, 5 kg of mango bark, 1 kg each of bamboo and Aarush leaves, 350 g of Khar soda."};
  function show(value, said) {
    fig.setAttribute('data-state', value);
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
      show(value, true);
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
  show(fig.getAttribute('data-state') || buttons[0].getAttribute('data-state'), false);
});
