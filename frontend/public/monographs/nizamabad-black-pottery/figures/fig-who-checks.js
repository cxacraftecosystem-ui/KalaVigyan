BP.figure('fig-who-checks', function (fig, kit) {
  'use strict';
  var list = fig.querySelector('.wc-list');
  if (!list) return;
  list.hidden = false;
  var boxes = Array.prototype.slice.call(list.querySelectorAll('input'));
  function count() {
    var n = 0;
    boxes.forEach(function (b) {
      var on = b.checked;
      fig.classList.toggle('t' + b.getAttribute('data-n'), on);
      if (on) n += 1;
    });
    kit.say(n === 0 ? '' : n + ' of 6 ticked');
  }
  boxes.forEach(function (b) { b.addEventListener('change', count); });
});
