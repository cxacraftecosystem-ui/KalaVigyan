BP.figure('fig-murti-price', function (fig, kit) {
  'use strict';
  var keys = fig.querySelector('.ps-keys');
  var fill = fig.querySelector('.ps-fill');
  if (!keys || !fill) return;
  var NS = 'http://www.w3.org/2000/svg';
  var first = fill.querySelector('.ps-day');
  var base = parseFloat(first.getAttribute('y')) + parseFloat(first.getAttribute('height'));
  var k = parseFloat(first.getAttribute('height')) / 1000;
  var left = first.getAttribute('x'), wide = first.getAttribute('width');
  var days = 8, rate = 1000;
  function rect(cls, y0, y1) {
    var r = document.createElementNS(NS, 'rect');
    r.setAttribute('class', cls);
    r.setAttribute('x', left);
    r.setAttribute('y', y0.toFixed(2));
    r.setAttribute('width', wide);
    r.setAttribute('height', (y1 - y0).toFixed(2));
    return r;
  }
  function draw(say) {
    while (fill.firstChild) fill.removeChild(fill.firstChild);
    for (var d = 0; d < days; d += 1) fill.appendChild(rect('ps-day' + (d % 2 ? ' alt' : ''), base - (d + 1) * rate * k, base - d * rate * k));
    var l = days * rate;
    fill.appendChild(rect('ps-margin', base - (l + 500) * k, base - l * k));
    if (say) kit.say(days + ' days at ' + rate.toLocaleString('en-IN') + ' rupees a day: ' + l.toLocaleString('en-IN') + ' rupees of labour, ' + (l + 500).toLocaleString('en-IN') + ' with the margin, computed.');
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
        var step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!step) return;
        e.preventDefault();
        var n = bs[(i + step + bs.length) % bs.length];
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
