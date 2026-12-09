BP.figure('fig-wet-test', function (fig, kit) {
  'use strict';
  var range = fig.querySelector('input[type="range"]');
  var haze = fig.querySelector('[data-wet-haze]');
  if (!range || !haze) return;
  var x0 = Number(haze.getAttribute('x'));
  var w0 = Number(haze.getAttribute('width'));
  function wet() {
    var share = Number(range.value) / 100;
    var w = w0 * (1 - share);
    haze.setAttribute('x', String(x0 + w0 - w));
    haze.setAttribute('width', String(w));
    var words = share === 0 ? 'dry' : share === 1 ? 'all wet' : Math.round(share * 100) + ' per cent wet';
    range.setAttribute('aria-valuetext', words);
    kit.say(share === 0 ? 'Dry: solid grey.' : share === 1 ? 'Wet all over: the green shows through.' : 'Wet from the left: the green shows where the water has gone.');
  }
  range.addEventListener('input', wet);
});
