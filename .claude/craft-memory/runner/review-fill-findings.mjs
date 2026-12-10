import { MIDDLE_LUMINANCE, contrastRatio, flattened, over, relativeLuminance, rgbText } from "./review-colour.mjs";
import { grouped, hundredths } from "./review-grouping.mjs";

function fillSamples(fill, svgs) {
  const base = flattened(svgs[fill.svg].backdrop);
  const grounds = fill.grounds.length > 0 ? fill.grounds : [null];
  return grounds.map((ground) => {
    const under = ground === null ? base : over(ground, base);
    const shown = over(fill.fill, under);
    const rim = fill.rim === null ? 0 : contrastRatio(over(fill.rim.stroke, under), under);
    return { shown, edge: Math.max(contrastRatio(shown, under), rim) };
  });
}

function faded(samples, minimum, share) {
  const low = samples.filter((sample) => sample.edge < minimum);
  return low.length > 0 && low.length >= share * samples.length;
}

function meanShown(samples) {
  return [0, 1, 2].map((channel) => samples.reduce((sum, sample) => sum + sample.shown[channel], 0) / samples.length);
}

function inverted(dark, light, minimum) {
  const [inDark, inLight] = [meanShown(dark), meanShown(light)];
  const sides = (relativeLuminance(inDark) - MIDDLE_LUMINANCE) * (relativeLuminance(inLight) - MIDDLE_LUMINANCE);
  return sides < 0 && contrastRatio(inDark, inLight) >= minimum;
}

function kindOf(dark, light, material, { minimum, share }) {
  if (material && light !== null && inverted(dark, light, minimum)) return "inverts";
  if (faded(dark, minimum, share) && (light === null || !faded(light, minimum, share))) return "fades";
  return null;
}

function judged(fill, twin, svgs, limits) {
  const dark = fillSamples(fill, svgs.dark);
  const light = twin === undefined ? null : fillSamples(twin, svgs.light);
  const kind = kindOf(dark, light, fill.material || twin?.material === true, limits);
  if (kind === null) return null;
  const lowest = (samples) => Math.min(...samples.map((sample) => sample.edge));
  return { kind, contrast: lowest(dark), light: light === null ? null : lowest(light), shown: rgbText(meanShown(dark)), lightShown: light === null ? null : rgbText(meanShown(light)) };
}

export function fadingFills(dark, light, minimum, share) {
  const keyOf = (fill) => `${fill.region}|${fill.key}`;
  const twins = new Map((light?.fills ?? []).map((fill) => [keyOf(fill), fill]));
  const svgs = { dark: dark.svgs, light: light?.svgs ?? [] };
  const found = dark.fills.map((fill) => ({ fill, found: judged(fill, twins.get(keyOf(fill)), svgs, { minimum, share }) })).filter((entry) => entry.found !== null);
  const groups = grouped(
    found,
    ({ fill, found: one }) => `${fill.region}|${fill.element}|${rgbText(fill.fill)}|${one.kind}`,
    ({ fill, found: one }) => ({ region: fill.region, chapter: fill.chapter, element: fill.element, fill: rgbText(fill.fill), ...one, area: fill.area, elements: 1, x: fill.x, y: fill.y }),
    (group, { fill, found: one }) => ({ ...group, contrast: Math.min(group.contrast, one.contrast), light: group.light === null || one.light === null ? null : Math.min(group.light, one.light), area: Math.max(group.area, fill.area), elements: group.elements + 1 })
  );
  const findings = groups.map((group) => ({ ...group, contrast: hundredths(group.contrast), light: group.light === null ? null : hundredths(group.light) }));
  return findings.sort((a, b) => Number(b.kind === "inverts") - Number(a.kind === "inverts") || a.contrast - b.contrast);
}
