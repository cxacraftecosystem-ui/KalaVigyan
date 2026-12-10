BP.figure('fig-one-blow', function (fig, kit) {
  'use strict';
  var picks = Array.prototype.slice.call(fig.querySelectorAll('[data-pick]'));
  var strike = fig.querySelector('[data-strike]');
  var bar = fig.querySelector('[role="toolbar"]');
  var controls = picks.concat([strike]);
  var words = {
    khadi: 'Khadi, soft: struck through the chisel with a wooden mallet, it is scraped, and a curl of powder lifts from the groove.',
    kochila: 'Kochila, soft: struck with a wooden mallet, it is scraped, and a flake shaves off.',
    sahana: 'Sahana, semi-hard: struck with an iron hammer, it is chiselled out, and a chip lifts from its edge.',
    muguni: 'Muguni, hard: struck with an iron hammer, it is chiselled out; the edge crushes a crater and a chunk flies.'
  };
  var chosen = 'khadi';
  var timer = 0;

  function cells(stone) {
    return Array.prototype.slice.call(fig.querySelectorAll('.ob-cell[data-stone="' + stone + '"]'));
  }

  function pick(stone) {
    chosen = stone;
    picks.forEach(function (button) { button.setAttribute('aria-pressed', String(button.getAttribute('data-pick') === stone)); });
    Array.prototype.forEach.call(fig.querySelectorAll('.ob-cell'), function (cell) {
      cell.classList.toggle('is-on', cell.getAttribute('data-stone') === stone);
    });
  }

  function rest(group) {
    group.removeAttribute('transform');
    group.style.opacity = '';
  }

  function play(cell) {
    var fly = cell.querySelector('.ob-fly');
    var striker = cell.querySelector('.ob-striker');
    if (!fly || !striker) return;
    var fx = Number(fly.getAttribute('data-fx'));
    var fy = Number(fly.getAttribute('data-fy'));
    var start = 0;
    function frame(now) {
      if (!start) start = now;
      var t = Math.min(1, (now - start) / 700);
      var lift = t < 0.3 ? -10 + (t / 0.3) * 12 : 2 - Math.min(2, (t - 0.3) * 10);
      striker.setAttribute('transform', 'translate(0 ' + lift.toFixed(2) + ')');
      var u = Math.max(0, (t - 0.3) / 0.7);
      var e = 1 - Math.pow(1 - u, 3);
      var s = 0.2 + 0.8 * e;
      fly.setAttribute('transform', 'translate(' + (fx * (1 - s)).toFixed(2) + ' ' + (fy * (1 - s)).toFixed(2) + ') scale(' + s.toFixed(3) + ')');
      fly.style.opacity = String(u === 0 ? 0 : Math.min(1, 0.2 + e));
      if (t < 1) timer = requestAnimationFrame(frame);
      else { rest(fly); striker.removeAttribute('transform'); }
    }
    cancelAnimationFrame(timer);
    timer = requestAnimationFrame(frame);
  }

  function hit() {
    kit.say(words[chosen]);
    if (kit.reduced()) return;
    cells(chosen).forEach(play);
  }

  picks.forEach(function (button) {
    button.addEventListener('click', function () { pick(button.getAttribute('data-pick')); kit.say(words[chosen]); });
  });
  strike.addEventListener('click', hit);

  controls.forEach(function (control, index) { control.tabIndex = index === 0 ? 0 : -1; });
  bar.addEventListener('keydown', function (event) {
    var at = controls.indexOf(document.activeElement);
    if (at < 0) return;
    var next = at;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (at + 1) % controls.length;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (at - 1 + controls.length) % controls.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = controls.length - 1;
    else return;
    event.preventDefault();
    controls[at].tabIndex = -1;
    controls[next].tabIndex = 0;
    controls[next].focus();
  });

  kit.onMotion(function () {
    cancelAnimationFrame(timer);
    Array.prototype.forEach.call(fig.querySelectorAll('.ob-fly'), rest);
    Array.prototype.forEach.call(fig.querySelectorAll('.ob-striker'), function (g) { g.removeAttribute('transform'); });
  });

  pick('khadi');
});
