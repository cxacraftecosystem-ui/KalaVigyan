BP.figure('fig-before-or-after', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.ba-keys');
  var buttons = bar ? Array.prototype.slice.call(bar.querySelectorAll('button')) : [];
  if (!buttons.length) return;
  var words = {
    before: 'Cut before the fire: the groove goes through the brown slip, and the sealed fire then blackens its walls with the rest of the skin. The film, a Nizamabad potter’s account and the Notes give this order.',
    after: 'Cut after the fire: the groove goes through the black skin, and no source says what colour its walls show. The GI journal, Kamaladevi Chattopadhyay and a Hindi report give this order.'
  };
  var current = '';
  function show(v, focus) {
    current = current === v ? '' : v;
    if (current) fig.setAttribute('data-order', current);
    else fig.removeAttribute('data-order');
    buttons.forEach(function (b) {
      var on = b.getAttribute('data-order') === current;
      b.setAttribute('aria-pressed', String(on));
      if (focus && b.getAttribute('data-order') === v) b.focus();
    });
    kit.say(current ? words[current] : 'Both orders shown.');
  }
  buttons.forEach(function (b, i) {
    b.addEventListener('click', function () { show(b.getAttribute('data-order'), false); });
    b.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = buttons[(i + 1) % buttons.length];
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = buttons[(i + buttons.length - 1) % buttons.length];
      if (!next) return;
      e.preventDefault();
      buttons.forEach(function (x) { x.tabIndex = x === next ? 0 : -1; });
      next.focus();
    });
  });
  buttons.forEach(function (x, i) { x.tabIndex = i === 0 ? 0 : -1; });
  bar.hidden = false;
});
