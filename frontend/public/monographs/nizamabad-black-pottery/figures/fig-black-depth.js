BP.figure('fig-black-depth', function (fig, kit) {
  'use strict';
  var button = fig.querySelector('[data-scrape]');
  button.addEventListener('click', function () {
    var on = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', String(on));
    fig.setAttribute('data-scraped', String(on));
    kit.say(on ? 'Scraped through the slip, with its 30.65% carbon and 0.38 to 1.42% iron, into the grey core: no carbon, 8.42% iron.' : 'The slip is whole again.');
  });
});
