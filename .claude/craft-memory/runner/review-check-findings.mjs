import { contrastRatio, flattened, over, rgbText } from "./review-colour.mjs";
import { grouped, hundredths, stacked, tenths } from "./review-grouping.mjs";

function inkedColumns(band) {
  return stacked(band, (cell) => cell.left, (cell) => cell.right)
    .map((column) => ({ left: column.start, right: column.end, inked: column.items.filter((cell) => cell.inkTop !== null) }))
    .filter((column) => column.inked.length > 0)
    .map((column) => ({ ...column, inkTop: Math.min(...column.inked.map((cell) => cell.inkTop)), inkBottom: Math.max(...column.inked.map((cell) => cell.inkBottom)) }));
}

function bandGaps(columns, minimumRun, narrowest) {
  const top = Math.min(...columns.map((column) => column.inkTop));
  const bottom = Math.max(...columns.map((column) => column.inkBottom));
  const gaps = [];
  for (const [at, column] of columns.entries()) {
    if (column.right - column.left < narrowest) continue;
    const place = { column: at + 1, columns: columns.length, left: Math.round(column.left), right: Math.round(column.right) };
    if (bottom - column.inkBottom >= minimumRun) gaps.push({ ...place, edge: "end", top: Math.round(column.inkBottom), bottom: Math.round(bottom), run: Math.round(bottom - column.inkBottom) });
    if (column.inkTop - top >= minimumRun) gaps.push({ ...place, edge: "start", top: Math.round(top), bottom: Math.round(column.inkTop), run: Math.round(column.inkTop - top) });
  }
  return gaps;
}

export function blankColumns(containers, minimumRun, narrowest) {
  const findings = [];
  for (const { region, chapter, container, cells } of containers) {
    for (const band of stacked(cells, (cell) => cell.top, (cell) => cell.bottom)) {
      const columns = inkedColumns(band.items);
      if (columns.length < 2) continue;
      for (const gap of bandGaps(columns, minimumRun, narrowest)) findings.push({ region, chapter, container, ...gap });
    }
  }
  return findings.sort((a, b) => b.run - a.run);
}

export function smallLabels(labels, minimum) {
  const small = labels.filter((label) => tenths(label.size) < minimum);
  const groups = grouped(
    small,
    (label) => `${label.region}|${label.element}|${tenths(label.size)}`,
    (label) => ({ region: label.region, chapter: label.chapter, element: label.element, svg: label.svg, size: tenths(label.size), texts: 1, sample: label.text, x: label.x, y: label.y }),
    (group) => ({ ...group, texts: group.texts + 1 })
  );
  return groups.sort((a, b) => a.size - b.size);
}

function smaller(first, second) {
  return first === null || second === null ? null : { width: Math.min(first.width, second.width), height: Math.min(first.height, second.height) };
}

export function smallTargets(targets, minimum, touched = null) {
  const onTouch = new Map((touched ?? []).map((target) => [target.key, { width: tenths(target.width), height: tenths(target.height) }]));
  const small = targets.filter((target) => tenths(target.width) < minimum || tenths(target.height) < minimum);
  const groups = grouped(
    small,
    (target) => `${target.region}|${target.element}|${target.role}`,
    (target) => ({ region: target.region, chapter: target.chapter, element: target.element, role: target.role, controls: 1, width: tenths(target.width), height: tenths(target.height), touch: onTouch.get(target.key) ?? null, label: target.label, x: target.x, y: target.y }),
    (group, target) => ({ ...group, controls: group.controls + 1, width: Math.min(group.width, tenths(target.width)), height: Math.min(group.height, tenths(target.height)), touch: smaller(group.touch, onTouch.get(target.key) ?? null) })
  );
  return groups.sort((a, b) => Math.min(a.width, a.height) - Math.min(b.width, b.height));
}

export function smallOnTouch(findings, minimum) {
  return findings.filter((finding) => finding.touch === null || finding.touch.width < minimum || finding.touch.height < minimum).length;
}

export function strokeContrasts(stroke, svgs) {
  const base = flattened(svgs[stroke.svg].backdrop);
  const grounds = stroke.grounds.length > 0 ? stroke.grounds : [null];
  return grounds.map((ground) => {
    const under = ground === null ? base : over(ground, base);
    const contrast = contrastRatio(over(stroke.stroke, under), under);
    const edge = stroke.fill === null ? contrast : Math.max(contrast, contrastRatio(over(stroke.fill, under), under));
    return { on: ground === null ? "background" : "fill", contrast, edge };
  });
}

function fading(stroke, svgs, minimum, share) {
  const samples = strokeContrasts(stroke, svgs);
  const low = [...samples.keys()].filter((at) => samples[at].edge < minimum);
  if (low.length === 0 || low.length < share * samples.length) return null;
  const onFill = low.filter((at) => samples[at].on === "fill").length;
  const on = !stroke.sampled ? "background, assumed" : onFill > low.length / 2 ? "fill" : "background";
  return { contrast: Math.min(...low.map((at) => samples[at].edge)), on, low };
}

function lightContrast(stroke, svgs, low) {
  if (stroke === undefined) return null;
  const samples = strokeContrasts(stroke, svgs);
  const same = low.every((at) => at < samples.length) ? low.map((at) => samples[at]) : samples;
  return Math.min(...same.map((sample) => sample.edge));
}

export function fadingStrokes(dark, light, minimum, share) {
  const keyOf = (stroke) => `${stroke.region}|${stroke.key}`;
  const lights = new Map((light?.strokes ?? []).map((stroke) => [keyOf(stroke), stroke]));
  const faded = dark.strokes
    .map((stroke) => ({ stroke, found: fading(stroke, dark.svgs, minimum, share) }))
    .filter((entry) => entry.found !== null)
    .map((entry) => ({ ...entry, light: lightContrast(lights.get(keyOf(entry.stroke)), light?.svgs, entry.found.low) }));
  const groups = grouped(
    faded,
    ({ stroke, found }) => `${stroke.region}|${stroke.element}|${rgbText(stroke.stroke)}|${found.on}`,
    ({ stroke, found, light: inLight }) => ({ region: stroke.region, chapter: stroke.chapter, element: stroke.element, stroke: rgbText(stroke.stroke), on: found.on, width: stroke.width, contrast: found.contrast, light: inLight, elements: 1, x: stroke.x, y: stroke.y }),
    (group, { stroke, found, light: inLight }) => ({ ...group, width: Math.min(group.width, stroke.width), contrast: Math.min(group.contrast, found.contrast), light: group.light === null || inLight === null ? null : Math.min(group.light, inLight), elements: group.elements + 1 })
  );
  const findings = groups.map((group) => ({ ...group, contrast: hundredths(group.contrast), light: group.light === null ? null : hundredths(group.light), fadesInDark: group.light !== null && group.light >= minimum }));
  return findings.sort((a, b) => Number(b.fadesInDark) - Number(a.fadesInDark) || a.contrast - b.contrast);
}

export function toldTwice(sentences, exempt) {
  const told = new Map();
  for (const sentence of sentences) {
    if (sentence.chapter === null || exempt.includes(sentence.chapter)) continue;
    for (const fact of sentence.facts) {
      const chapters = told.get(fact) ?? new Map();
      if (!chapters.has(sentence.chapter)) chapters.set(sentence.chapter, { chapter: sentence.chapter, region: sentence.region, text: sentence.text, y: sentence.y });
      told.set(fact, chapters);
    }
  }
  const findings = [...told].filter(([, chapters]) => chapters.size > 1).map(([fact, chapters]) => ({ fact, chapters: [...chapters.keys()], places: [...chapters.values()] }));
  return findings.sort((a, b) => b.chapters.length - a.chapters.length);
}
