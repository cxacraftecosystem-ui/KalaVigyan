BP.figure('fig-toolkit-grids', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.tk-keys');
  var keys = bar ? Array.prototype.slice.call(bar.querySelectorAll('button')) : [];
  var marked = Array.prototype.slice.call(fig.querySelectorAll('.tk-row[data-tool]'));
  if (!keys.length) return;
  var words = {
    blades: 'Blades: about 7.9 inches from blade to wooden end, measured on the Centre’s grid. No source gives their use.',
    cutting: 'Cutting tool: a wooden strip about 8.3 inches, its thread trailing to about 15. No source gives its use.',
    triangle: 'Triangular blade, filed as a scraper: about 6.7 inches. No source gives its use.',
    hooked: 'Hooked scraper: about 7.0 inches. No source gives its use.',
    kalaam: 'Kalaam: about 5.0 inches, the nakkashi’s needle.',
    whetstone: 'Whetstone: about 6.7 by 2.1 inches. No source gives its use.',
    sutuha: 'Sutuha: one ring about 2.1 inches across. A potter names the sutuwa among the tools that scrape and turn the pot.',
    stone: 'Soft stone: about 1.3 by 1.3 inches, a smooth pebble.'
  };
  var current = '';
  function show(tool) {
    current = current === tool ? '' : tool;
    keys.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-tool') === current)); });
    marked.forEach(function (el) { el.classList.toggle('tk-on', !!current && el.getAttribute('data-tool') === current); });
    kit.say(current ? words[current] : 'No tool picked.');
  }
  function roving(target) { keys.forEach(function (b) { b.tabIndex = b === target ? 0 : -1; }); }
  keys.forEach(function (b) {
    b.addEventListener('click', function () { show(b.getAttribute('data-tool')); roving(b); });
  });
  bar.addEventListener('keydown', function (e) {
    var i = keys.indexOf(document.activeElement);
    if (i < 0) return;
    var to = i;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') to = (i + 1) % keys.length;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') to = (i - 1 + keys.length) % keys.length;
    else if (e.key === 'Home') to = 0;
    else if (e.key === 'End') to = keys.length - 1;
    else return;
    e.preventDefault();
    roving(keys[to]);
    keys[to].focus();
  });
  roving(keys[0]);
  bar.hidden = false;
});
