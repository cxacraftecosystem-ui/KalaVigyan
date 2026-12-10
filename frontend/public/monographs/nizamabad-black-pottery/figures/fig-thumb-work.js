BP.figure('fig-thumb-work', function (fig, kit) {
  'use strict';
  var mover = fig.querySelector('.th-move');
  var cover = fig.querySelector('.th-cover');
  var replay = fig.querySelector('[data-replay]');
  if (!mover || !cover || !replay) return;
  var START = 60;
  var END = 328;
  var SPAN = 190;
  var frame = 0;

  function place(t) {
    var x = START + (END - START) * t;
    cover.setAttribute('x', String(x));
    cover.setAttribute('width', String(Math.max(0, END - x)));
    mover.setAttribute('transform', 'translate(' + (-SPAN * (1 - t)) + ' 0)');
  }

  function settle() {
    if (frame) window.cancelAnimationFrame(frame);
    frame = 0;
    cover.setAttribute('x', String(END));
    cover.setAttribute('width', '0');
    mover.setAttribute('transform', 'translate(0 0)');
  }

  function play() {
    if (kit.reduced()) {
      settle();
      kit.say('The stroke is drawn finished: the whole band is silver behind the thumb.');
      return;
    }
    if (frame) window.cancelAnimationFrame(frame);
    var began = null;
    function step(now) {
      if (began === null) began = now;
      var t = Math.min(1, (now - began) / 1800);
      place(t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
      if (t < 1) frame = window.requestAnimationFrame(step);
      else { frame = 0; kit.say('The thumb presses the paste along the band, and the silver comes up behind it.'); }
    }
    frame = window.requestAnimationFrame(step);
  }

  replay.addEventListener('click', play);
  kit.onMotion(function () { if (kit.reduced()) settle(); });
});
