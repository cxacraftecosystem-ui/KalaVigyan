BP.figure('fig-eight-recipes', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.ep-key');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button[data-el]'));
  var rows = Array.prototype.slice.call(fig.querySelectorAll('.ep-list > li'));
  var cells = Array.prototype.slice.call(fig.querySelectorAll('.pt-el'));

  function nameOf(button) {
    return button.firstChild && button.firstChild.nodeType === 3 ? button.firstChild.textContent.trim() : button.textContent.trim();
  }

  function show(el, button) {
    var shown = 0;
    buttons.forEach(function (other) { other.setAttribute('aria-pressed', String(other === button)); });
    rows.forEach(function (row) {
      var on = el === 'all' || (' ' + row.getAttribute('data-els') + ' ').indexOf(' ' + el + ' ') !== -1;
      if (on) { row.removeAttribute('hidden'); shown += 1; } else row.setAttribute('hidden', '');
    });
    cells.forEach(function (cell) {
      var mine = cell.getAttribute('data-el') === el;
      cell.classList.toggle('pt-hi', mine);
      cell.classList.toggle('pt-dim', el !== 'all' && !mine);
    });
    var noun = shown === 1 ? 'account' : 'accounts';
    kit.say(el === 'all' ? 'All ' + shown + ' accounts shown.' : shown + ' ' + noun + ' name ' + nameOf(button).toLowerCase() + '.');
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
      show(button.getAttribute('data-el'), button);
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
