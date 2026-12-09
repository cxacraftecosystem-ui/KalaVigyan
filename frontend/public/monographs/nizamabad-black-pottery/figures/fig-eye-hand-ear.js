BP.figure('fig-eye-hand-ear', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.eh-keys');
  var keys = bar ? Array.prototype.slice.call(bar.querySelectorAll('button')) : [];
  var groups = Array.prototype.slice.call(fig.querySelectorAll('.eh-c'));
  if (!keys.length) return;
  var words = {
    '1': 'Hand: the clay for a piece is judged in the hand, where many potters weigh it first.',
    '2': 'Touch: a small hole in the surface is filled with clay and rubbed with a cloth.',
    '3': 'Eye: a dried pot turns completely white, which shows it is dry without any machine.',
    '4': 'Ear: a fired pot is struck and listened to for cracks.',
    '5': 'Fire: the potters have no way to measure the bhatti’s heat.'
  };
  var current = '';
  function show(c) {
    current = current === c ? '' : c;
    keys.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-check') === current)); });
    groups.forEach(function (g) { g.classList.toggle('eh-on', g.getAttribute('data-check') === current); });
    kit.say(current ? words[current] : 'No check picked.');
  }
  function roving(target) { keys.forEach(function (b) { b.tabIndex = b === target ? 0 : -1; }); }
  keys.forEach(function (b) { b.addEventListener('click', function () { show(b.getAttribute('data-check')); roving(b); }); });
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
