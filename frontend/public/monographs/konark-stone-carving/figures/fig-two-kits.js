BP.figure('fig-two-kits', function (fig, kit) {
  'use strict';
  Array.prototype.forEach.call(fig.querySelectorAll('.tk-band'), function (band) {
    var tiles = Array.prototype.slice.call(band.querySelectorAll('.tk-t'));
    tiles.forEach(function (tile, i) {
      tile.tabIndex = i === 0 ? 0 : -1;
      tile.addEventListener('click', function () {
        var whole = tile.getAttribute('aria-pressed') !== 'true';
        tile.setAttribute('aria-pressed', String(whole));
        var name = tile.querySelector('.tk-l b').textContent;
        kit.say(whole ? name + ': the whole photograph on its one-inch grid, about ' + tile.getAttribute('data-len') + ' inches long.' : name + ': cut back to the tool.');
      });
    });
    band.addEventListener('keydown', function (event) {
      var at = tiles.indexOf(document.activeElement);
      if (at < 0) return;
      var next = at;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (at + 1) % tiles.length;
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (at - 1 + tiles.length) % tiles.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tiles.length - 1;
      else return;
      event.preventDefault();
      tiles[at].tabIndex = -1;
      tiles[next].tabIndex = 0;
      tiles[next].focus();
    });
  });
});
