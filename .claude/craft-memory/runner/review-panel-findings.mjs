import { grouped, stacked } from "./review-grouping.mjs";

function beside(text, band) {
  const shared = Math.min(text.bottom, band.end) - Math.max(text.top, band.start);
  return shared > (text.bottom - text.top) / 2;
}

function narrowBands({ panel, drawings, texts }, widest) {
  const found = [];
  for (const band of stacked(drawings, (drawn) => drawn.top, (drawn) => drawn.bottom)) {
    const spans = [...band.items, ...texts.filter((text) => beside(text, band))];
    const left = Math.max(panel.left, Math.min(...spans.map((span) => span.left)));
    const right = Math.min(panel.right, Math.max(...spans.map((span) => span.right)));
    const [before, after] = [left - panel.left, panel.right - right];
    if (before >= widest && after >= widest) found.push({ kind: "narrow", element: band.items[0].element, drawings: band.items.length, panelWidth: panel.right - panel.left, contentWidth: right - left, before, after, top: band.start, bottom: band.end });
  }
  return found;
}

function emptyRows(grids, emptyShare, reported) {
  const found = [];
  for (const grid of grids) {
    const rows = stacked(grid.cells, (cell) => cell.top, (cell) => cell.bottom);
    const full = rows.reduce((widest, row) => (row.items.length > widest.items.length ? row : widest), rows[0]);
    const last = rows.at(-1);
    if (last === full || full.items.length < 2 || !full.items.every((cell) => cell.pictured)) continue;
    const used = Math.max(...last.items.map((cell) => cell.right)) - Math.min(...last.items.map((cell) => cell.left));
    const width = grid.right - grid.left;
    const covered = reported.some((band) => band.top < last.end && band.bottom > last.start);
    if (used <= (1 - emptyShare) * width && !covered) found.push({ kind: "row", element: grid.container, cells: last.items.length, columns: full.items.length, panelWidth: width, contentWidth: used, top: last.start, bottom: last.end });
  }
  return found;
}

export function panelBlanks(panels, widest, emptyShare) {
  const findings = [];
  for (const one of panels) {
    const narrow = narrowBands(one, widest);
    for (const blank of [...narrow, ...emptyRows(one.grids, emptyShare, narrow)]) findings.push({ region: one.region, chapter: one.chapter, ...blank });
  }
  return findings.sort((a, b) => a.contentWidth / a.panelWidth - b.contentWidth / b.panelWidth);
}

function pastEdges({ box, clip }, slack, lineShare) {
  const down = Math.max(slack, lineShare * (box.bottom - box.top));
  const sides = [
    ["left", clip.left === null ? null : clip.left - box.left, slack],
    ["right", clip.right === null ? null : box.right - clip.right, slack],
    ["top", clip.top === null ? null : clip.top - box.top, down],
    ["bottom", clip.bottom === null ? null : box.bottom - clip.bottom, down]
  ];
  return sides.filter(([, past, allowed]) => past !== null && past >= allowed).map(([side, past]) => ({ side, past: Math.round(past) })).sort((a, b) => b.past - a.past);
}

export function clippedLabels(labels, slack, lineShare) {
  const cut = labels.map((label) => ({ label, edge: pastEdges(label, slack, lineShare)[0] })).filter((entry) => entry.edge !== undefined);
  const groups = grouped(
    cut,
    ({ label, edge }) => `${label.region}|${label.element}|${edge.side}`,
    ({ label, edge }) => ({ region: label.region, chapter: label.chapter, element: label.element, side: edge.side, past: edge.past, texts: 1, sample: label.text, x: label.x, y: label.y }),
    (group, { label, edge }) => ({ ...group, past: Math.max(group.past, edge.past), sample: edge.past > group.past ? label.text : group.sample, texts: group.texts + 1 })
  );
  return groups.sort((a, b) => b.past - a.past);
}
