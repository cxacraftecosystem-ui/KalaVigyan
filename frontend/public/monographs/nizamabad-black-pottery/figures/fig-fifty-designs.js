BP.figure('fig-fifty-designs', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.fd-keys');
  var keys = bar ? Array.prototype.slice.call(bar.querySelectorAll('button')) : [];
  if (!keys.length) return;
  var words = {
    leaf: 'Plants and foliage: the leaves, the bud and the rosettes between the borders.',
    border: 'Wavy lines: the zigzag line above the band and the one below it.',
    circle: 'Circles: the ring at the heart of the rosette.'
  };
  var current = '';
  function show(v) {
    current = current === v ? '' : v;
    keys.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lit') === current)); });
    if (current && current.indexOf('none-') !== 0) fig.setAttribute('data-lit', current);
    else fig.removeAttribute('data-lit');
    if (!current) kit.say('Nothing lit.');
    else if (current.indexOf('none-') === 0) {
      var b = keys.filter(function (k) { return k.getAttribute('data-lit') === current; })[0];
      kit.say((b ? b.textContent : 'That pattern') + ': in the record’s list, but not on this band.');
    } else kit.say(words[current]);
  }
  function roving(target) { keys.forEach(function (b) { b.tabIndex = b === target ? 0 : -1; }); }
  keys.forEach(function (b) { b.addEventListener('click', function () { show(b.getAttribute('data-lit')); roving(b); }); });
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
