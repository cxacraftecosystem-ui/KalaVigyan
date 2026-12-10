BP.figure('fig-wet-test', function (fig, kit) {
  'use strict';
  var range = fig.querySelector('input[type="range"]');
  var haze = fig.querySelector('[data-wet-haze]');
  var wipe = fig.querySelector('.wt-wipe');
  if (!range || !haze) return;
  var x0 = Number(haze.getAttribute('data-x0'));
  var w0 = Number(haze.getAttribute('data-w'));
  function wet() {
    var share = Number(range.value) / 100;
    var x = x0 + w0 * share;
    haze.setAttribute('x', x.toFixed(1));
    haze.setAttribute('width', (w0 * (1 - share)).toFixed(1));
    if (wipe) wipe.setAttribute('d', 'M' + x.toFixed(1) + ' 26 V214');
    var words = share === 0 ? 'dry' : share === 1 ? 'all wet' : Math.round(share * 100) + ' per cent wet';
    range.setAttribute('aria-valuetext', words);
    kit.say(share === 0 ? 'Dry all over: solid grey.' : share === 1 ? 'Wet all over: the green shows through.' : 'Wet from the left: the green shows where the water has gone.');
  }
  range.addEventListener('input', wet);
});
