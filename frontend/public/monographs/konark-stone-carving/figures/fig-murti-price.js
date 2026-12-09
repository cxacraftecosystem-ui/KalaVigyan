BP.figure('fig-murti-price', function (fig, kit) {
  'use strict';
  var keys = fig.querySelector('.ps-keys');
  var labour = fig.querySelector('[data-ps="labour"]');
  var margin = fig.querySelector('[data-ps="margin"]');
  if (!keys || !labour || !margin) return;
  var days = 8, rate = 1000;
  function y(v) { return 330 - v * 0.0175; }
  function draw(say) {
    var l = days * rate;
    labour.setAttribute('y', y(l).toFixed(1));
    labour.setAttribute('height', (y(0) - y(l)).toFixed(1));
    margin.setAttribute('y', y(l + 500).toFixed(1));
    margin.setAttribute('height', (y(l) - y(l + 500)).toFixed(1));
    if (say) kit.say(days + ' days at ' + rate.toLocaleString('en-IN') + ' rupees: labour ' + l.toLocaleString('en-IN') + ', with the margin ' + (l + 500).toLocaleString('en-IN') + ' rupees, computed.');
  }
  function group(attr, set) {
    var bs = Array.prototype.slice.call(keys.querySelectorAll('[' + attr + ']'));
    bs.forEach(function (b, i) {
      b.addEventListener('click', function () {
        bs.forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); o.tabIndex = o === b ? 0 : -1; });
        set(+b.getAttribute(attr));
        draw(true);
      });
      b.addEventListener('keydown', function (e) {
        var k = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!k) return;
        e.preventDefault();
        var n = bs[(i + k + bs.length) % bs.length];
        n.focus();
        n.click();
      });
      b.tabIndex = b.getAttribute('aria-pressed') === 'true' ? 0 : -1;
    });
  }
  group('data-d', function (v) { days = v; });
  group('data-r', function (v) { rate = v; });
  keys.hidden = false;
});
