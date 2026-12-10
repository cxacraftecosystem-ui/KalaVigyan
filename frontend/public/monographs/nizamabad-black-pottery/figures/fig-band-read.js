BP.figure('fig-band-read', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.br-keys');
  var keys = bar ? Array.prototype.slice.call(bar.querySelectorAll('button')) : [];
  if (!keys.length) return;
  var words = {
    border: 'Borders: the zigzag line above the band and the one below it.',
    flower: 'Rosettes: the one of rounded petals at the front, and the one seen almost edge-on at the left.',
    leaf: 'Leaves and bud: a ladder-ribbed leaf, a leaf netted with veins, and a curved bud on its stem.',
    black: 'Bare black: the fired body below the motifs, with no inlay.'
  };
  var current = '';
  function show(v) {
    current = current === v ? '' : v;
    keys.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-part') === current)); });
    if (current) fig.setAttribute('data-part', current);
    else fig.removeAttribute('data-part');
    kit.say(current ? words[current] : 'All four parts outlined.');
  }
  function roving(target) { keys.forEach(function (b) { b.tabIndex = b === target ? 0 : -1; }); }
  keys.forEach(function (b) { b.addEventListener('click', function () { show(b.getAttribute('data-part')); roving(b); }); });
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
