BP.figure('fig-what-if', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.wi-ctl .fig-key');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button[data-k]'));

  function names() {
    return buttons.filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; }).map(function (b) { return b.textContent.trim().toLowerCase(); });
  }

  function focusAt(index) {
    var next = buttons[(index + buttons.length) % buttons.length];
    buttons.forEach(function (button) { button.tabIndex = button === next ? 0 : -1; });
    next.focus();
  }

  buttons.forEach(function (button, index) {
    button.tabIndex = index === 0 ? 0 : -1;
    button.addEventListener('click', function () {
      var on = button.getAttribute('aria-pressed') !== 'true';
      button.setAttribute('aria-pressed', String(on));
      fig.classList.toggle('on-' + button.getAttribute('data-k'), on);
      buttons.forEach(function (other) { other.tabIndex = other === button ? 0 : -1; });
      var now = names();
      kit.say(now.length ? 'Changes on the vase: ' + now.join('; ') + '.' : 'The vase as made: black, with its silver band.');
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
