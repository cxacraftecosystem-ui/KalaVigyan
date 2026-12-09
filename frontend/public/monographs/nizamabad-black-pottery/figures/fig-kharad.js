BP.figure('fig-kharad', function (fig, kit) {
  'use strict';
  var ctl = fig.querySelector('.kh-ctl');
  var input = ctl && ctl.querySelector('input');
  var left = fig.querySelector('.kh-left');
  var right = fig.querySelector('.kh-right');
  var gone = fig.querySelector('.kh-gone');
  var tool = fig.querySelector('.kh-tool-g');
  var curl = fig.querySelector('.kh-curl');
  if (!input || !left || !right || !gone || !tool || !curl) return;
  var thick = [98, 88, 92, 118, 124];
  var thin = [110, 100, 104, 128, 134];
  function draw(t) {
    var x = thick.map(function (v, i) { return v + (thin[i] - v) * t; });
    var m = x.map(function (v) { return 328 - v; });
    left.setAttribute('d', 'M' + x[0] + ' 166 C' + x[1] + ' 132 ' + x[2] + ' 92 ' + x[3] + ' 64 L' + x[4] + ' 40 L144 40 L138 64 C116 92 112 132 122 166 Z');
    right.setAttribute('d', 'M164 166 H' + m[0] + ' C' + m[1] + ' 132 ' + m[2] + ' 92 ' + m[3] + ' 64 L' + m[4] + ' 40 H164 Z');
    gone.setAttribute('d', 'M98 166 C88 132 92 92 118 64 L124 40 L' + x[4] + ' 40 L' + x[3] + ' 64 C' + x[2] + ' 92 ' + x[1] + ' 132 ' + x[0] + ' 166 Z');
    tool.setAttribute('transform', 'translate(' + ((1 - t) * 12).toFixed(1) + ' 0)');
    curl.style.opacity = t > 0 ? '1' : '0';
  }
  input.addEventListener('input', function () {
    var t = Number(input.value) / 10;
    draw(t);
    kit.say(t === 0 ? 'Just thrown: nothing shaved yet.' : t === 1 ? 'Shaved: the hatched layer is gone and the wall is thinner. Drawn to no scale.' : 'Shaving: ' + input.value + ' of 10 passes drawn. No source gives the thickness.');
  });
  draw(1);
  ctl.hidden = false;
});
