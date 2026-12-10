BP.figure('fig-fourteen-steps', function (fig, kit) {
  'use strict';
  var strip = fig.querySelector('.fs-strip');
  var steps = Array.prototype.slice.call(fig.querySelectorAll('.fs-strip > li'));
  var links = Array.prototype.slice.call(fig.querySelectorAll('.fs-track a'));
  var nav = fig.querySelector('.fs-nav');
  if (!strip || steps.length !== links.length || !nav) return;
  var at = 0;

  function go(i, announce) {
    at = (i + steps.length) % steps.length;
    steps.forEach(function (li, n) { li.classList.toggle('fs-on', n === at); });
    links.forEach(function (a, n) {
      if (n === at) a.setAttribute('aria-current', 'step');
      else a.removeAttribute('aria-current');
    });
    var li = steps[at];
    var scroller = strip.parentNode;
    if (scroller.scrollWidth > scroller.clientWidth + 4) {
      scroller.scrollTo({ left: li.offsetLeft - strip.offsetLeft, behavior: kit.reduced() ? 'auto' : 'smooth' });
    }
    if (announce) {
      var cap = li.querySelector('.cap');
      kit.say('Step ' + (at + 1) + ' of ' + steps.length + ': ' + (cap ? cap.textContent : ''));
    }
  }

  links.forEach(function (a, n) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      go(n, true);
    });
  });
  Array.prototype.slice.call(nav.querySelectorAll('button')).forEach(function (b) {
    b.addEventListener('click', function () { go(at + Number(b.getAttribute('data-go')), true); });
  });
  nav.hidden = false;
});
