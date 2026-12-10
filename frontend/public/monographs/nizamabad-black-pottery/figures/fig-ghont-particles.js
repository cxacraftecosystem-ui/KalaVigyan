BP.figure('fig-ghont-particles', function (fig, kit) {
  'use strict';
  var ctl = fig.querySelector('.gp-ctl');
  var input = ctl && ctl.querySelector('input');
  var stone = fig.querySelector('.gp-stone-g');
  var body = fig.querySelector('.gp-body');
  var sheen = fig.querySelector('.gp-sheen');
  if (!input || !stone || !body || !sheen) return;
  var rough = body.getAttribute('data-rough').split(' ').map(function (p) { return p.split(',').map(Number); });
  function draw(sx) {
    var prof = rough.map(function (p) { return [p[0], p[0] < sx ? 131 : p[1]]; });
    body.setAttribute('d', 'M20 131 ' + prof.map(function (p) { return 'L' + p[0] + ' ' + p[1]; }).join(' ') + ' L308 200 L20 200 Z');
    sheen.setAttribute('d', sx > 22 ? 'M20 134 H' + sx : 'M20 134 H20');
    stone.setAttribute('transform', 'translate(' + sx + ' 0)');
  }
  input.addEventListener('input', function () {
    var v = Number(input.value);
    var sx = 20 + v * 24;
    draw(sx);
    kit.say(v === 0 ? 'The stone at the start: the whole surface rough.' : v === 12 ? 'Rubbed all the way: the surface smooth and shining.' : 'The stone ' + Math.round(v / 12 * 100) + ' per cent of the way across: smooth and shining behind it, rough ahead.');
  });
  draw(164);
  ctl.hidden = false;
});
