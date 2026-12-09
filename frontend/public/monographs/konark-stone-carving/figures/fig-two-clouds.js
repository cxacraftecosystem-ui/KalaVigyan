BP.figure('fig-two-clouds', function (fig, kit) {
  'use strict';
  var buttons = Array.prototype.slice.call(fig.querySelectorAll('.du-ctl button'));
  var modeButtons = buttons.filter(function (b) { return b.hasAttribute('data-c'); });
  var remedyButtons = buttons.filter(function (b) { return b.hasAttribute('data-r'); });
  var mode = 'machine';
  var on = {};
  var SAID = {
    hand: 'By hand: the carvers breathe in less dust.',
    machine: 'By machine: the faster the work comes out, the more dust the young workers breathe in.',
    cloth: 'Cloth hung on all four sides of big hard stone worked by machine, with water.',
    water: 'Water flowing with the cutter would help, a carver said.',
    syringe: 'A syringe of water settles the dust.',
    fan: 'A fan blows the dust away, which then makes a problem.'
  };
  function set(node, shown) { node.setAttribute('data-on', shown ? 'true' : 'false'); }
  function draw() {
    modeButtons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-c') === mode)); });
    remedyButtons.forEach(function (b) { b.setAttribute('aria-pressed', String(!!on[b.getAttribute('data-r')])); });
    Array.prototype.forEach.call(fig.querySelectorAll('g[data-c="hand"]'), function (g) { set(g, mode === 'hand'); });
    var cloud = fig.querySelector('g[data-x="cloud"]');
    if (cloud) {
      set(cloud, mode === 'machine' && !on.fan);
      cloud.classList.toggle('du-dim', mode === 'machine' && (on.syringe || on.water));
    }
    Array.prototype.forEach.call(fig.querySelectorAll('[data-r]'), function (node) {
      if (node.tagName.toLowerCase() === 'button') return;
      set(node, mode === 'machine' && !!on[node.getAttribute('data-r')]);
    });
  }
  buttons.forEach(function (button, index) {
    button.tabIndex = index === 1 ? 0 : -1;
    button.addEventListener('click', function () {
      buttons.forEach(function (o) { o.tabIndex = o === button ? 0 : -1; });
      if (button.hasAttribute('data-c')) {
        mode = button.getAttribute('data-c');
        if (mode === 'hand') on = {};
        kit.say(SAID[mode]);
      } else {
        var r = button.getAttribute('data-r');
        mode = 'machine';
        on[r] = !on[r];
        kit.say(on[r] ? SAID[r] : 'Removed: ' + button.textContent + '.');
      }
      draw();
    });
    button.addEventListener('keydown', function (event) {
      var at = buttons.indexOf(button), next = null;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = at + 1;
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = at - 1;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = buttons.length - 1;
      if (next === null) return;
      event.preventDefault();
      var to = buttons[(next + buttons.length) % buttons.length];
      buttons.forEach(function (o) { o.tabIndex = o === to ? 0 : -1; });
      to.focus();
    });
  });
});
