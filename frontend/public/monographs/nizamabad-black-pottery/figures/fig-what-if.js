BP.figure('fig-what-if', function (fig, kit) {
  'use strict';
  var top = fig.querySelector('[data-top]');
  var groups = Array.prototype.slice.call(fig.querySelectorAll('.wi-g[data-g]'));
  var reset = fig.querySelector('[data-reset]');
  if (!top || !groups.length) return;
  var SAID = {
    made: 'As made.',
    fish: 'From a pond kept for fish: no clay for one to three years.',
    dirt: 'Pebbles and polythene in the clay: the pieces are damaged and the clay spoilt.',
    thin: 'A thin kavish: the pot comes out light.',
    wet: 'The kavish on a wet pot: it peels in the bhatti.',
    undried: 'Fired before it is dry: it cracks in the bhatti.',
    nooil: 'No mustard oil: no source shows the unoiled pot.',
    open: 'The lid left open: it fires red, as the potters say.',
    'open-kiln': 'An open kiln: one account fires it so; crockery goes through an open kiln, then a closed one.',
    electric: 'An electric bhatti: no source gives the colour it comes out.',
    hot: 'Too hot: it loses its shape, melts and bubbles.',
    'cow-dung': 'Big cow-dung cakes: the dung does not reach down round small pots.',
    'low-fired': 'Fired low: a tumbler develops a problem after some time.'
  };

  function buttonsOf(group) {
    return Array.prototype.slice.call(group.querySelectorAll('button[data-k]'));
  }

  function changed() {
    var on = [];
    groups.forEach(function (group) {
      var pressed = group.querySelector('button[aria-pressed="true"]');
      var key = pressed ? pressed.getAttribute('data-k') : 'made';
      if (key !== 'made') on.push(key);
    });
    return on;
  }

  function draw() {
    var on = changed();
    top.setAttribute('data-on', on.join(' '));
    return on;
  }

  function choose(group, button) {
    buttonsOf(group).forEach(function (other) {
      other.setAttribute('aria-pressed', String(other === button));
      other.tabIndex = other === button ? 0 : -1;
    });
  }

  groups.forEach(function (group) {
    var buttons = buttonsOf(group);
    buttons.forEach(function (button) {
      button.tabIndex = button.getAttribute('aria-pressed') === 'true' ? 0 : -1;
      button.addEventListener('click', function () {
        choose(group, button);
        var on = draw();
        var n = on.length;
        kit.say((SAID[button.getAttribute('data-k')] || '') + (n === 0 ? ' The vase as made.' : n === 1 ? ' One change drawn.' : ' ' + n + ' changes drawn.'));
      });
      button.addEventListener('keydown', function (event) {
        var at = buttons.indexOf(button);
        var last = buttons.length - 1;
        var next = { ArrowRight: at === last ? 0 : at + 1, ArrowDown: at === last ? 0 : at + 1, ArrowLeft: at === 0 ? last : at - 1, ArrowUp: at === 0 ? last : at - 1, Home: 0, End: last }[event.key];
        if (next === undefined) return;
        event.preventDefault();
        buttons.forEach(function (each, index) { each.tabIndex = index === next ? 0 : -1; });
        buttons[next].focus();
      });
    });
  });

  if (reset) reset.addEventListener('click', function () {
    groups.forEach(function (group) {
      var made = group.querySelector('button[data-k="made"]');
      if (made) choose(group, made);
    });
    draw();
    kit.say('The vase as made: pond clay filtered, a kavish of the right body on a dry pot, oiled, and fired in a sealed matka on goat dung.');
  });
});
