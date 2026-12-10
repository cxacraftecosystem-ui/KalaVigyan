BP.figure('fig-clay-events', function (fig, kit) {
  'use strict';
  var range = fig.querySelector('.fr-range');
  var out = fig.querySelector('output');
  var bar = fig.querySelector('[data-heat]');
  var glow = fig.querySelector('[data-glow]');
  var marker = fig.querySelector('[data-marker]');
  var marks = Array.prototype.slice.call(fig.querySelectorAll('.ev'));
  var top = 56;
  var foot = 446;
  var per = (foot - top) / 1000;
  var restY = foot - 800 * per;
  function show(value, announce) {
    var y = foot - value * per;
    bar.setAttribute('y', y.toFixed(1));
    bar.setAttribute('height', (foot - y).toFixed(1));
    glow.setAttribute('opacity', (value / 1000 * 0.85).toFixed(2));
    marker.setAttribute('transform', 'translate(0 ' + (y - restY).toFixed(1) + ')');
    out.textContent = String(value);
    var passed = [];
    marks.forEach(function (mark) {
      var past = Number(mark.getAttribute('data-t')) <= value;
      mark.classList.toggle('is-past', past);
      if (past) passed.push(mark.textContent + ' ' + (mark.nextElementSibling ? mark.nextElementSibling.textContent : ''));
    });
    if (announce) kit.say(passed.length ? 'At ' + value + ' °C the scale has passed: ' + passed.reverse().join('; ') + '.' : 'At ' + value + ' °C no heat in the record is reached yet.');
  }
  range.addEventListener('input', function () { show(Number(range.value), false); });
  range.addEventListener('change', function () { show(Number(range.value), true); });
  show(Number(range.value), false);
});
