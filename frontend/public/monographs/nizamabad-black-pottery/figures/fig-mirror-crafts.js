BP.figure('fig-mirror-crafts', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.mr-ctl');
  var box = fig.querySelector('.mr-halves');
  if (!bar || !box) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button[data-front]'));
  var halves = Array.prototype.slice.call(box.querySelectorAll('.mr-half'));

  function front(which, button) {
    buttons.forEach(function (other) { other.setAttribute('aria-pressed', String(other === button)); });
    halves.forEach(function (half) {
      var mine = half.getAttribute('data-half') === which;
      half.setAttribute('data-front', String(mine));
      if (mine) box.insertBefore(half, box.firstChild);
    });
    kit.say(which === 'nbp' ? 'Nizamabad in front: black clay, a silver of other metals.' : 'Bidri in front: black metal, real silver.');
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
      front(button.getAttribute('data-front'), button);
    });
    button.addEventListener('keydown', function (event) {
      var at = buttons.indexOf(button);
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') { event.preventDefault(); focusAt(at + 1); }
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') { event.preventDefault(); focusAt(at - 1); }
    });
  });
});
