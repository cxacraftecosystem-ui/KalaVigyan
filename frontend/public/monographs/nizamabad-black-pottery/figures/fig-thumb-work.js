BP.figure('fig-thumb-work', function (fig, kit) {
  'use strict';
  var mover = fig.querySelector('.th-move');
  var groove = fig.querySelector('.groove-full');
  var replay = fig.querySelector('[data-replay]');
  if (!mover || !groove || !replay) return;
  var timer = null;

  function settle() {
    mover.style.transform = '';
    groove.style.strokeDashoffset = '0';
  }

  function play() {
    if (timer) window.clearTimeout(timer);
    if (kit.reduced()) {
      settle();
      kit.say('The stroke is drawn finished: the groove is filled behind the thumb.');
      return;
    }
    mover.style.transition = 'none';
    groove.style.transition = 'none';
    mover.style.transform = 'translateX(-190px)';
    groove.style.strokeDashoffset = '100';
    void mover.getBoundingClientRect();
    mover.style.transition = '';
    groove.style.transition = '';
    timer = window.setTimeout(function () {
      settle();
      kit.say('The thumb presses the paste along the groove, and the groove fills behind it.');
    }, 40);
  }

  replay.addEventListener('click', play);
  kit.onMotion(function () { if (kit.reduced()) settle(); });
});
