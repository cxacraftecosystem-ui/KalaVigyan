BP.figure('fig-words', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.fig-key');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button[data-kind]'));
  var entries = Array.prototype.slice.call(fig.querySelectorAll('.gl-e'));

  function labelOf(button) {
    return button.firstChild && button.firstChild.nodeType === 3 ? button.firstChild.textContent.trim() : button.textContent.trim();
  }

  function show(kind, button) {
    var shown = 0;
    buttons.forEach(function (other) { other.setAttribute('aria-pressed', String(other === button)); });
    entries.forEach(function (entry) {
      var on = kind === 'all' || entry.getAttribute('data-kind') === kind;
      if (on) { entry.removeAttribute('hidden'); shown += 1; } else entry.setAttribute('hidden', '');
    });
    var noun = shown === 1 ? 'term' : 'terms';
    kit.say(kind === 'all' ? 'All ' + shown + ' ' + noun + ' shown.' : shown + ' ' + noun + ': ' + labelOf(button).toLowerCase() + '.');
  }

  function focusAt(index) {
    var next = buttons[(index + buttons.length) % buttons.length];
    buttons.forEach(function (button) { button.tabIndex = button === next ? 0 : -1; });
    next.focus();
  }

  buttons.forEach(function (button, index) {
    button.tabIndex = index === 0 ? 0 : -1;
    button.addEventListener('click', function () {
      buttons.forEach(function (other) { other.tabIndex = other === button ? 0 : -1; });
      show(button.getAttribute('data-kind'), button);
    });
    button.addEventListener('keydown', function (event) {
      var at = buttons.indexOf(button);
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') { event.preventDefault(); focusAt(at + 1); }
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') { event.preventDefault(); focusAt(at - 1); }
      else if (event.key === 'Home') { event.preventDefault(); focusAt(0); }
      else if (event.key === 'End') { event.preventDefault(); focusAt(buttons.length - 1); }
    });
  });
});
