BP.figure('fig-clay-events', function (fig, kit) {
  'use strict';
  var range = fig.querySelector('.fr-range');
  var out = fig.querySelector('output');
  var heat = fig.querySelector('[data-heat]');
  var marks = Array.prototype.slice.call(fig.querySelectorAll('.ev'));
  var top = 30;
  var foot = 410;
  var per = (foot - top) / 1000;
  function show(value, announce) {
    var y = foot - value * per;
    heat.setAttribute('y', y.toFixed(1));
    heat.setAttribute('height', (foot - y).toFixed(1));
    out.textContent = String(value);
    var passed = [];
    marks.forEach(function (mark) {
      var past = Number(mark.getAttribute('data-t')) <= value;
      mark.classList.toggle('is-past', past);
      if (past) passed.push(mark.textContent);
    });
    if (announce) kit.say(passed.length ? 'At ' + value + ' °C the column has reached: ' + passed.reverse().join('; ') + '.' : 'At ' + value + ' °C nothing on the column is reached yet.');
  }
  range.addEventListener('input', function () { show(Number(range.value), false); });
  range.addEventListener('change', function () { show(Number(range.value), true); });
  show(Number(range.value), false);
});
