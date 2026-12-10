const TOUCHING_PX = 1;

export function tenths(value) {
  return Math.round(value * 10) / 10;
}

export function hundredths(value) {
  return Math.round(value * 100) / 100;
}

export function grouped(items, keyOf, start, add) {
  const groups = new Map();
  for (const item of items) {
    const key = keyOf(item);
    groups.set(key, groups.has(key) ? add(groups.get(key), item) : start(item));
  }
  return [...groups.values()];
}

export function stacked(items, startOf, endOf) {
  const runs = [];
  for (const item of [...items].sort((a, b) => startOf(a) - startOf(b))) {
    const run = runs.at(-1);
    if (run && startOf(item) < run.end - TOUCHING_PX) {
      run.items.push(item);
      run.end = Math.max(run.end, endOf(item));
    } else runs.push({ start: startOf(item), end: endOf(item), items: [item] });
  }
  return runs;
}
