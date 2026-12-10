BP.figure('fig-fourteen-pieces', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.wp-keys');
  var keys = bar ? Array.prototype.slice.call(bar.querySelectorAll('button')) : [];
  var picks = Array.prototype.slice.call(fig.querySelectorAll('.wp-pick'));
  var shown = Array.prototype.slice.call(fig.querySelectorAll('.wp-drawer [data-pic]'));
  var cards = Array.prototype.slice.call(fig.querySelectorAll('.wp-row > li'));
  if (!bar || !keys.length || !picks.length) return;

  function roving(list, target) {
    list.forEach(function (b) { b.tabIndex = b === target ? 0 : -1; });
  }

  function filter(kind) {
    if (kind) fig.setAttribute('data-kind', kind);
    else fig.removeAttribute('data-kind');
    keys.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-kind') === kind)); });
    var n = cards.filter(function (li) { return !kind || (' ' + li.getAttribute('data-kind') + ' ').indexOf(' ' + kind + ' ') > -1; }).length;
    return n;
  }

  function pick(button) {
    var id = button.getAttribute('data-pic');
    picks.forEach(function (b) { b.setAttribute('aria-pressed', String(b === button)); });
    shown.forEach(function (el) { el.hidden = el.getAttribute('data-pic') !== id; });
    var name = button.querySelector('span') ? button.querySelector('span').firstChild.textContent : button.textContent;
    kit.say(name + ': its photograph is shown under the outlines.');
  }

  keys.forEach(function (b) {
    b.addEventListener('click', function () {
      var kind = b.getAttribute('data-kind');
      var n = filter(kind);
      roving(keys, b);
      kit.say(kind ? b.textContent + ': ' + n + ' of the ' + cards.length + ' pieces.' : 'All ' + cards.length + ' pieces.');
    });
  });

  bar.addEventListener('keydown', function (e) {
    var at = keys.indexOf(document.activeElement);
    if (at < 0) return;
    var to = at;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') to = (at + 1) % keys.length;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') to = (at - 1 + keys.length) % keys.length;
    else if (e.key === 'Home') to = 0;
    else if (e.key === 'End') to = keys.length - 1;
    else return;
    e.preventDefault();
    roving(keys, keys[to]);
    keys[to].focus();
  });

  picks.forEach(function (b) {
    b.addEventListener('click', function () { pick(b); });
  });

  roving(keys, keys[0]);
  bar.hidden = false;
});
