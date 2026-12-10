BP.figure('fig-price-ruler', function (fig, kit) {
  'use strict';
  var box = fig.querySelector('.pr-slide');
  var input = fig.querySelector('input[type="range"]');
  var cursor = fig.querySelector('.pr-cursor');
  if (!box || !input || !cursor) return;
  box.hidden = false;
  var lo = 1.6020599913279625, hi = 3.4771212547196626;
  var claims = [[80,80,"a well-finished piece, 80"],[100,150,"a 7-inch pot, 100 to 150"],[300,300,"to a local trader, or a carved 7-inch pot, 300"],[500,2000,"most sales, 500 to 2,000"]];
  function price(v) { return Math.pow(10, lo + (hi - lo) * v / 100); }
  function update(say) {
    var p = price(Number(input.value));
    var x = 16 + Number(input.value) / 100 * 296;
    cursor.setAttribute('x1', x.toFixed(1));
    cursor.setAttribute('x2', x.toFixed(1));
    fig.setAttribute('data-live', '');
    var shown = Math.round(p / (p < 200 ? 5 : 50)) * (p < 200 ? 5 : 50);
    var near = claims.filter(function (c) { return p >= c[0] * 0.85 && p <= c[1] * 1.15; }).map(function (c) { return c[2]; });
    if (say) kit.say('About ' + shown + ' rupees: ' + (near.length ? near.join('; ') : 'no price stated here'));
  }
  input.addEventListener('input', function () { update(true); });
});
