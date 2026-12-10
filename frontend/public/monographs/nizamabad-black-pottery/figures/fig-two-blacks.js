BP.figure('fig-two-blacks', function (fig, kit) {
  'use strict';
  var bars = Array.prototype.slice.call(fig.querySelectorAll('.bk-ctl'));
  var states = Array.prototype.slice.call(bars[0].querySelectorAll('button'));
  var layers = Array.prototype.slice.call(bars[1].querySelectorAll('button'));
  function roving(list) {
    list.forEach(function (button, index) {
      button.tabIndex = index === 0 ? 0 : -1;
      button.addEventListener('keydown', function (event) {
        var to = null;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') to = (index + 1) % list.length;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') to = (index + list.length - 1) % list.length;
        if (event.key === 'Home') to = 0;
        if (event.key === 'End') to = list.length - 1;
        if (to === null) return;
        event.preventDefault();
        list.forEach(function (b, i) { b.tabIndex = i === to ? 0 : -1; });
        list[to].focus();
      });
    });
  }
  function words() {
    var state = fig.getAttribute('data-state');
    var sealed = state === 'sealed';
    var opened = state === 'opened';
    var iron = fig.getAttribute('data-iron') === 'on';
    var carbon = fig.getAttribute('data-carbon') === 'on';
    var parts = [opened ? 'Air at the outer face: as the record tells of Black-and-Red Ware, the part the air reached turns red, the part it did not stays black.' : sealed ? 'Fired sealed.' : 'Fired with air.'];
    if (iron) parts.push(opened ? 'Iron shown as Fe₂O₃, red, near the face, and as Fe₃O₄, black, deeper in.' : sealed ? 'Iron shown as Fe₃O₄, black.' : 'Iron shown as Fe₂O₃, red in the paper’s words.');
    if (carbon && !opened) parts.push(sealed ? 'Carbon shown at and under the outer surface.' : 'No carbon kept: the smoke leaves.');
    if (!iron && !carbon) parts.push('Both blacks hidden.');
    return parts.join(' ');
  }
  states.forEach(function (button) {
    button.addEventListener('click', function () {
      fig.setAttribute('data-state', button.getAttribute('data-state'));
      states.forEach(function (b) { b.setAttribute('aria-pressed', String(b === button)); });
      kit.say(words());
    });
  });
  layers.forEach(function (button) {
    button.addEventListener('click', function () {
      var name = button.getAttribute('data-layer');
      var on = button.getAttribute('aria-pressed') !== 'true';
      button.setAttribute('aria-pressed', String(on));
      fig.setAttribute('data-' + name, on ? 'on' : 'off');
      kit.say(words());
    });
  });
  roving(states);
  roving(layers);
});
