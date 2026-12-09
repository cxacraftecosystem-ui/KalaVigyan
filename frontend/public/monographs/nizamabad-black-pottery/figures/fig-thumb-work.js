BP.figure('fig-thumb-work', function (fig, kit) {
  'use strict';
  var mover = fig.querySelector('.th-move');
  var groove = fig.querySelector('.groove-full');
  var replay = fig.querySelector('[data-replay]');
  if (!mover || !groove || !replay) return;
  var timer = null;
  var length = groove.getTotalLength ? groove.getTotalLength() : 0;

  function settle() {
    mover.style.transform = '';
    groove.style.transition = '';
    groove.style.strokeDasharray = '';
    groove.style.strokeDashoffset = '';
  }

  function play() {
    if (timer) window.clearTimeout(timer);
    if (kit.reduced() || !length) {
      settle();
      kit.say('The stroke is drawn finished: the groove is filled behind the thumb.');
      return;
    }
    mover.style.transition = 'none';
    groove.style.transition = 'none';
    mover.style.transform = 'translateX(-190px)';
    groove.style.strokeDasharray = length + ' ' + length;
    groove.style.strokeDashoffset = String(length);
    void mover.getBoundingClientRect();
    mover.style.transition = '';
    groove.style.transition = 'stroke-dashoffset 1.6s ease-in-out';
    timer = window.setTimeout(function () {
      mover.style.transform = '';
      groove.style.strokeDashoffset = '0';
      kit.say('The thumb presses the paste along the groove, and the groove fills behind it.');
      timer = window.setTimeout(settle, 1800);
    }, 40);
  }

  replay.addEventListener('click', play);
  kit.onMotion(function () { if (kit.reduced()) settle(); });
});
