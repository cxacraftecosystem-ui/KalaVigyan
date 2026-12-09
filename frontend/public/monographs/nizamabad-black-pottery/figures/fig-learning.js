BP.figure('fig-learning', function (fig, kit) {
  'use strict';
  var box = fig.querySelector('.lr-slide');
  var input = fig.querySelector('input[type="range"]');
  var cursor = fig.querySelector('.lr-cursor');
  if (!box || !input || !cursor) return;
  box.hidden = false;
  var lo = 0, hi = 2.863322860120456;
  function day(v) { return Math.pow(10, lo + (hi - lo) * v / 100); }
  function stage(d) {
    if (d < 2) return 'Day 1: the learner sits in front of a potter and watches the hand movements.';
    if (d < 10) return 'The first days: watching the hands.';
    if (d <= 21) return '10 to 20 days: the rest of the work, picked up by watching.';
    if (d < 55) return 'The first weeks: the basic work of the clay.';
    if (d <= 95) return 'Two or three months: some learn bits of the work.';
    if (d < 340) return 'The first year: giving shape comes first.';
    return 'One to two years: with purpose, the craft is learned.';
  }
  input.addEventListener('input', function () {
    var d = day(Number(input.value));
    var x = (20 + Number(input.value) / 100 * 288).toFixed(1);
    cursor.setAttribute('x1', x); cursor.setAttribute('x2', x);
    fig.setAttribute('data-live', '');
    kit.say(stage(d));
  });
});
