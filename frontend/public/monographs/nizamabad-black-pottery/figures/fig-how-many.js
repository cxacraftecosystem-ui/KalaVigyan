BP.figure('fig-how-many', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.fig-key');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var said = {
    "fam": "Families: 30 in 1961; 45 in the colony and 60 gone by 2014; about 250 in 2020; 200 to 300 around one area in 2026.",
    "home": "Homes: around 80 in 2014, 8 to 10 doing fancy work, 3 making naqqashi.",
    "ppl": "People: 3 men in 1883; 800 employed in 2012; about 200 artisans; around 500 registered artists; 300 to 350 who know the clay; 18 women awardees.",
    "unit": "Units: 350 functional units in 2012.",
    "dist": "The district: 27,512 Kumhars in 1911; 7,642 potters and clay formers in 1961; 10,000 to 15,000 artisans in two districts' clusters."
  };
  bar.hidden = false;
  function rove(active) {
    buttons.forEach(function (b) { b.tabIndex = b === active ? 0 : -1; });
  }
  function choose(button) {
    var v = button.getAttribute('data-v');
    var on = button.getAttribute('aria-pressed') !== 'true';
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(on && b === button)); });
    if (on) { fig.setAttribute('data-on', v); kit.say(said[v] || ''); }
    else { fig.removeAttribute('data-on'); kit.say(''); }
  }
  rove(buttons[0]);
  buttons.forEach(function (b, i) {
    b.addEventListener('click', function () { rove(b); choose(b); });
    b.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = buttons[(i + 1) % buttons.length];
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = buttons[(i - 1 + buttons.length) % buttons.length];
      else if (e.key === 'Home') next = buttons[0];
      else if (e.key === 'End') next = buttons[buttons.length - 1];
      if (next) { e.preventDefault(); rove(next); next.focus(); }
    });
  });
});
