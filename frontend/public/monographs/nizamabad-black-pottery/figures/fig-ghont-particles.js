BP.figure('fig-ghont-particles', function (fig, kit) {
  'use strict';
  var ctl = fig.querySelector('.gp-ctl');
  var input = ctl && ctl.querySelector('input');
  var stone = fig.querySelector('.gp-stone-g');
  var body = fig.querySelector('.gp-body');
  var surf = fig.querySelector('.gp-surf');
  var flakes = Array.prototype.slice.call(fig.querySelectorAll('.gp-flake'));
  if (!input || !stone || !body || !surf) return;
  var rough = body.getAttribute('data-rough').split(' ').map(function (p) { return p.split(',').map(Number); });
  function draw(sx) {
    var prof = rough.map(function (p) { return [p[0], p[0] < sx ? 140 : p[1]]; });
    surf.setAttribute('points', prof.map(function (p) { return p.join(','); }).join(' '));
    body.setAttribute('d', 'M20 136 ' + prof.map(function (p) { return 'L' + p[0] + ' ' + p[1]; }).join(' ') + ' L308 200 L20 200 Z');
    stone.setAttribute('transform', 'translate(' + sx + ' 0)');
    flakes.forEach(function (f) {
      var x = Number(f.getAttribute('data-x'));
      var y0 = Number(f.getAttribute('data-y'));
      var on = x < sx;
      var y = on ? y0 - 4 : y0;
      f.setAttribute('y', (y - 1.5).toFixed(1));
      f.setAttribute('transform', 'rotate(' + (on ? 0 : f.getAttribute('data-a')) + ' ' + x + ' ' + y.toFixed(1) + ')');
    });
  }
  input.addEventListener('input', function () {
    var v = Number(input.value);
    var sx = 20 + v * 24;
    draw(sx);
    kit.say(v === 0 ? 'The stone at the start: the whole surface rough.' : v === 12 ? 'Rubbed all the way: the surface smooth, the flakes drawn flat.' : 'The stone ' + Math.round(v / 12 * 100) + ' per cent of the way across: smooth behind it, rough ahead.');
  });
  draw(164);
  ctl.hidden = false;
});
