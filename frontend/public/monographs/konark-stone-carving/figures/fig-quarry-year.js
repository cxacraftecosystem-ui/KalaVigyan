BP.figure('fig-quarry-year', function (fig, kit) {
  'use strict';
  var says = {"m1":"January: 15 mm of rain in Keonjhar on average; the quarry is open, by both accounts.","m2":"February: 32 mm of rain in Keonjhar on average; the quarry is open, by both accounts.","m3":"March: 24 mm of rain in Keonjhar on average; the quarry is open, by both accounts.","m4":"April: 40 mm of rain in Keonjhar on average; the quarry is open, by both accounts.","m5":"May: 100 mm of rain in Keonjhar on average; the quarry is open, by both accounts.","m6":"June: 241 mm of rain in Keonjhar on average; the quarry is under water by one carver's account only.","m7":"July: 370 mm of rain in Keonjhar on average; the quarry is under water by both carvers' accounts.","m8":"August: 364 mm of rain in Keonjhar on average; the quarry is under water by both carvers' accounts.","m9":"September: 255 mm of rain in Keonjhar on average; the quarry is under water by both carvers' accounts.","m10":"October: 114 mm of rain in Keonjhar on average; the quarry is under water by one carver's account only.","m11":"November: 25 mm of rain in Keonjhar on average; the quarry is under water by one carver's account only.","m12":"December: 8 mm of rain in Keonjhar on average; the quarry is open, by both accounts."};
  var bar = fig.querySelector('.fig-key[role="toolbar"]');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  bar.hidden = false;
  buttons.forEach(function (button, index) { button.tabIndex = index === 0 ? 0 : -1; });
  function choose(button) {
    var key = button.getAttribute('data-c');
    var on = button.getAttribute('aria-pressed') !== 'true';
    buttons.forEach(function (other) {
      other.setAttribute('aria-pressed', String(on && other === button));
      other.tabIndex = other === button ? 0 : -1;
    });
    if (on) fig.setAttribute('data-state', key); else fig.removeAttribute('data-state');
    kit.say(on ? says[key] : "August shown: under water by both carvers' accounts.");
  }
  buttons.forEach(function (button, index) {
    button.addEventListener('click', function () { choose(button); });
    button.addEventListener('keydown', function (event) {
      var next = null;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = buttons[(index + 1) % buttons.length];
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = buttons[(index + buttons.length - 1) % buttons.length];
      else if (event.key === 'Home') next = buttons[0];
      else if (event.key === 'End') next = buttons[buttons.length - 1];
      if (!next) return;
      event.preventDefault();
      buttons.forEach(function (other) { other.tabIndex = other === next ? 0 : -1; });
      next.focus();
    });
  });
});
