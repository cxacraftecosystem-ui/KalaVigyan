BP.figure('fig-four-tools', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.ft-keys');
  var keys = bar ? Array.prototype.slice.call(bar.querySelectorAll('button')) : [];
  if (!keys.length) return;
  var words = {
    needle: 'A fine iron needle: in one account the patterns are drawn with it. Drawn to no scale.',
    twig: 'A sharp twig: in another the designs are incised on the oiled surface with it. Drawn to no scale.',
    metal: 'Sharp metal tool tips: the Centre’s written process, and the fine metal point in its film. Drawn to no scale.',
    kalaam: 'The kalaam: a long, thin metal needle, about 4.9 inches on the Centre’s grid; its point traced from the photograph.'
  };
  var current = '';
  function show(t) {
    current = current === t ? '' : t;
    keys.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-tool') === current)); });
    if (current) fig.setAttribute('data-tool', current);
    else fig.removeAttribute('data-tool');
    kit.say(current ? words[current] : 'No tool picked.');
  }
  function roving(target) { keys.forEach(function (b) { b.tabIndex = b === target ? 0 : -1; }); }
  keys.forEach(function (b) { b.addEventListener('click', function () { show(b.getAttribute('data-tool')); roving(b); }); });
  bar.addEventListener('keydown', function (e) {
    var i = keys.indexOf(document.activeElement);
    if (i < 0) return;
    var to = i;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') to = (i + 1) % keys.length;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') to = (i - 1 + keys.length) % keys.length;
    else if (e.key === 'Home') to = 0;
    else if (e.key === 'End') to = keys.length - 1;
    else return;
    e.preventDefault();
    roving(keys[to]);
    keys[to].focus();
  });
  roving(keys[0]);
  bar.hidden = false;
});
