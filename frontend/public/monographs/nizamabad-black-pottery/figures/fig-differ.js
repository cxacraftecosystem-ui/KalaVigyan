BP.figure('fig-differ', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.fig-key');
  var board = fig.querySelector('.dr-board');
  if (!bar || !board) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button[data-group]'));
  var cards = Array.prototype.slice.call(fig.querySelectorAll('.dr-card'));
  var folds = Array.prototype.slice.call(fig.querySelectorAll('.dr-more'));
  var wide = window.matchMedia ? window.matchMedia('(min-width: 1024px)') : null;
  var pending = 0;

  function isWide() { return !!(wide && wide.matches); }

  function unstack() {
    board.classList.remove('dr-mason');
    cards.forEach(function (card) { card.style.gridColumn = ''; card.style.gridRow = ''; });
  }

  function greedy(spans, order) {
    var heights = [0, 0];
    var cols = [];
    order.forEach(function (i) {
      var col = heights[0] <= heights[1] ? 0 : 1;
      cols[i] = col;
      heights[col] += spans[i];
    });
    return { cols: cols, diff: Math.abs(heights[0] - heights[1]) };
  }

  function balanced(spans, order) {
    var total = 0;
    order.forEach(function (i) { total += spans[i]; });
    var half = Math.floor(total / 2);
    var reach = new Uint8Array(half + 1);
    var from = new Int16Array(half + 1);
    reach[0] = 1;
    order.forEach(function (i) {
      var w = spans[i];
      for (var s = half; s >= w; s -= 1) {
        if (!reach[s] && reach[s - w]) { reach[s] = 1; from[s] = i; }
      }
    });
    var best = half;
    while (best > 0 && !reach[best]) best -= 1;
    var picked = {};
    for (var s = best; s > 0; s -= spans[from[s]]) picked[from[s]] = true;
    var leftPicked = !!picked[order[0]];
    var cols = [];
    order.forEach(function (i) { cols[i] = !!picked[i] === leftPicked ? 0 : 1; });
    return { cols: cols, diff: total - 2 * best };
  }

  function stack() {
    if (!isWide()) { unstack(); return; }
    board.classList.add('dr-mason');
    cards.forEach(function (card) { card.style.gridColumn = ''; card.style.gridRow = ''; });
    var gap = parseFloat(getComputedStyle(board).columnGap) || 24;
    var spans = cards.map(function (card) {
      return card.hasAttribute('hidden') ? 0 : Math.ceil(card.getBoundingClientRect().height + gap);
    });
    var order = [];
    spans.forEach(function (span, index) { if (span) order.push(index); });
    if (!order.length) return;
    var plan = greedy(spans, order);
    if (plan.diff > gap * 2) {
      var even = balanced(spans, order);
      if (even.diff < plan.diff) plan = even;
    }
    var heights = [0, 0];
    order.forEach(function (index) {
      var col = plan.cols[index];
      cards[index].style.gridColumn = String(col + 1);
      cards[index].style.gridRow = (heights[col] + 1) + ' / span ' + spans[index];
      heights[col] += spans[index];
    });
  }

  function later() {
    if (pending) return;
    pending = window.requestAnimationFrame(function () { pending = 0; stack(); });
  }

  function openFolds() {
    if (isWide()) folds.forEach(function (fold) { fold.open = true; });
  }

  function labelOf(button) {
    return button.firstChild && button.firstChild.nodeType === 3 ? button.firstChild.textContent.trim() : button.textContent.trim();
  }

  function show(group, button) {
    var shown = 0;
    buttons.forEach(function (other) { other.setAttribute('aria-pressed', String(other === button)); });
    cards.forEach(function (card) {
      var on = group === 'all' || card.getAttribute('data-group') === group;
      if (on) { card.removeAttribute('hidden'); shown += 1; } else card.setAttribute('hidden', '');
    });
    stack();
    var noun = shown === 1 ? 'disagreement' : 'disagreements';
    kit.say(group === 'all' ? 'All ' + shown + ' ' + noun + ' shown.' : shown + ' ' + noun + ' on ' + labelOf(button).toLowerCase() + '.');
  }

  function focusAt(index) {
    var next = buttons[(index + buttons.length) % buttons.length];
    buttons.forEach(function (button) { button.tabIndex = button === next ? 0 : -1; });
    next.focus();
  }

  buttons.forEach(function (button, index) {
    button.tabIndex = index === 0 ? 0 : -1;
    button.addEventListener('click', function () {
      buttons.forEach(function (other) { other.tabIndex = other === button ? 0 : -1; });
      show(button.getAttribute('data-group'), button);
    });
    button.addEventListener('keydown', function (event) {
      var at = buttons.indexOf(button);
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') { event.preventDefault(); focusAt(at + 1); }
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') { event.preventDefault(); focusAt(at - 1); }
      else if (event.key === 'Home') { event.preventDefault(); focusAt(0); }
      else if (event.key === 'End') { event.preventDefault(); focusAt(buttons.length - 1); }
    });
  });

  folds.forEach(function (fold) { fold.addEventListener('toggle', later); });
  if (wide) {
    var onChange = function () { openFolds(); stack(); };
    if (wide.addEventListener) wide.addEventListener('change', onChange); else if (wide.addListener) wide.addListener(onChange);
  }
  if ('ResizeObserver' in window) {
    var lastWidth = 0;
    new ResizeObserver(function (entries) {
      var width = Math.round(entries[0].contentRect.width);
      if (width !== lastWidth) { lastWidth = width; later(); }
    }).observe(board);
    var tall = new Map();
    var watch = new ResizeObserver(function (entries) {
      var moved = false;
      entries.forEach(function (entry) {
        var height = Math.round(entry.contentRect.height);
        if (tall.get(entry.target) !== height) { tall.set(entry.target, height); moved = true; }
      });
      if (moved) later();
    });
    cards.forEach(function (card) { watch.observe(card); });
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(later);
  window.addEventListener('beforeprint', unstack);
  window.addEventListener('afterprint', stack);
  openFolds();
  stack();
});
