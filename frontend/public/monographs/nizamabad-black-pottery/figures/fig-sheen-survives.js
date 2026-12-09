BP.figure('fig-sheen-survives', function (fig, kit) {
  'use strict';
  var ctl = fig.querySelector('.ss-ctl');
  var input = ctl && ctl.querySelector('input');
  if (!input) return;
  var words = [
    'Rubbed and oiled, before the fire: the brown slip carries its gloss.',
    'Out of the sealed fire: black, the gloss still on it.',
    'Oiled and baked again after the smoke firing: black and glossy.',
    'Hotter: no source measures where the sheen is lost.'
  ];
  input.addEventListener('input', function () {
    var at = String(input.value);
    fig.setAttribute('data-at', at);
    kit.say(words[Number(at)]);
  });
  ctl.hidden = false;
});
