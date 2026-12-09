BP.figure('fig-build-matka', function (fig, kit) {
  'use strict';
  var layers = Array.prototype.slice.call(fig.querySelectorAll('.ly'));
  var steps = Array.prototype.slice.call(fig.querySelectorAll('.fr-steps button'));
  var packs = Array.prototype.slice.call(fig.querySelectorAll('.fr-ctl button[data-pack]'));
  var said = {
    1: 'Step 1: a pit is dug in the yard.',
    2: 'Step 2: the matka is set in the pit, with dung cakes beneath and around it.',
    3: 'Step 3: the slipped, engraved pots are loaded inside.',
    4: 'Step 4: the gaps are packed with dung.',
    5: 'Step 5: the mouth is covered with a lid and sealed with clay, and the smoke stays inside.',
    6: 'Step 6: a ceramic blanket is laid over all to hold in the heat.',
    7: 'Step 7: in the firing, more siai is put in and the lid closed again.'
  };
  function roving(list, index) {
    list.forEach(function (b, i) { b.tabIndex = i === index ? 0 : -1; });
  }
  function keys(list) {
    list.forEach(function (button, index) {
      button.addEventListener('keydown', function (event) {
        var to = null;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') to = (index + 1) % list.length;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') to = (index + list.length - 1) % list.length;
        if (event.key === 'Home') to = 0;
        if (event.key === 'End') to = list.length - 1;
        if (to === null) return;
        event.preventDefault();
        roving(list, to);
        list[to].focus();
      });
    });
  }
  function step(n, announce) {
    fig.setAttribute('data-step', String(n));
    layers.forEach(function (layer) { layer.classList.toggle('is-off', Number(layer.getAttribute('data-l')) > n); });
    steps.forEach(function (b) { b.setAttribute('aria-pressed', String(Number(b.getAttribute('data-step')) === n)); });
    if (announce) kit.say(said[n]);
  }
  function pack(kind, announce) {
    fig.setAttribute('data-pack', kind);
    packs.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-pack') === kind)); });
    if (announce) kit.say(kind === 'goat' ? 'Goat dung, small enough, reaches all the way down around the pots.' : 'Cow-dung cakes are too large: they lodge above the small pots and cannot reach down.');
  }
  steps.forEach(function (b, i) { b.addEventListener('click', function () { roving(steps, i); step(Number(b.getAttribute('data-step')), true); }); });
  packs.forEach(function (b, i) { b.addEventListener('click', function () { roving(packs, i); pack(b.getAttribute('data-pack'), true); }); });
  roving(steps, steps.length - 1);
  roving(packs, 0);
  keys(steps);
  keys(packs);
});
