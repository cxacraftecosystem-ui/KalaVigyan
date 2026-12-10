import { MIDDLE_LUMINANCE, contrastRatio, flattened, over, relativeLuminance, rgbText } from "./review-colour.mjs";
import { grouped, hundredths } from "./review-grouping.mjs";

function fillSamples(fill, svgs) {
  const base = flattened(svgs[fill.svg].backdrop);
  const grounds = fill.grounds.length > 0 ? fill.grounds : [null];
  return grounds.map((ground) => {
    const under = ground === null ? base : over(ground, base);
    const shown = over(fill.fill, under);
    const rim = fill.rim === null ? 0 : contrastRatio(over(fill.rim.stroke, under), under);
    return { shown, under, edge: Math.max(contrastRatio(shown, under), rim) };
  });
}

function meanOf(samples, key) {
  return [0, 1, 2].map((channel) => samples.reduce((sum, sample) => sum + sample[key][channel], 0) / samples.length);
}

function inverted(dark, light, minimum) {
  const [inDark, inLight] = [meanOf(dark, "shown"), meanOf(light, "shown")];
  const [shownDark, shownLight] = [relativeLuminance(inDark), relativeLuminance(inLight)];
  const crosses = (shownDark - MIDDLE_LUMINANCE) * (shownLight - MIDDLE_LUMINANCE) < 0;
  const turns = (shownDark - relativeLuminance(meanOf(dark, "under"))) * (shownLight - relativeLuminance(meanOf(light, "under"))) < 0;
  return crosses && turns && contrastRatio(inDark, inLight) >= minimum;
}

function fadingPoints(dark, light, minimum) {
  const lit = (at) => light[at] ?? light.at(-1);
  return [...dark.keys()].filter((at) => dark[at].edge < minimum && (light === null || lit(at).edge >= minimum));
}

function lowest(samples, points) {
  return Math.min(...points.map((at) => (samples[at] ?? samples.at(-1)).edge));
}

function judged(fill, twin, svgs, limits) {
  const dark = fillSamples(fill, svgs.dark);
  const light = twin === undefined ? null : fillSamples(twin, svgs.light);
  const shadow = fill.fill[3] < 1 && relativeLuminance(fill.fill) < limits.shadowBelow;
  const material = (fill.material || twin?.material === true) && !shadow;
  const every = [...dark.keys()];
  const shown = { shown: rgbText(meanOf(dark, "shown")), lightShown: light === null ? null : rgbText(meanOf(light, "shown")) };
  if (material && light !== null && inverted(dark, light, limits.minimum)) return { kind: "inverts", contrast: lowest(dark, every), light: lowest(light, every), ...shown };
  const fading = fadingPoints(dark, light, limits.minimum);
  if (fading.length === 0 || fading.length < limits.share * dark.length) return null;
  return { kind: "fades", contrast: lowest(dark, fading), light: light === null ? null : lowest(light, fading), ...shown };
}

export function fadingFills(dark, light, minimum, share, shadowBelow) {
  const keyOf = (fill) => `${fill.region}|${fill.key}`;
  const twins = new Map((light?.fills ?? []).map((fill) => [keyOf(fill), fill]));
  const svgs = { dark: dark.svgs, light: light?.svgs ?? [] };
  const found = dark.fills.map((fill) => ({ fill, found: judged(fill, twins.get(keyOf(fill)), svgs, { minimum, share, shadowBelow }) })).filter((entry) => entry.found !== null);
  const groups = grouped(
    found,
    ({ fill, found: one }) => `${fill.region}|${fill.element}|${rgbText(fill.fill)}|${one.kind}`,
    ({ fill, found: one }) => ({ region: fill.region, chapter: fill.chapter, element: fill.element, fill: rgbText(fill.fill), ...one, area: fill.area, elements: 1, x: fill.x, y: fill.y }),
    (group, { fill, found: one }) => ({ ...group, contrast: Math.min(group.contrast, one.contrast), light: group.light === null || one.light === null ? null : Math.min(group.light, one.light), area: Math.max(group.area, fill.area), elements: group.elements + 1 })
  );
  const findings = groups.map((group) => ({ ...group, contrast: hundredths(group.contrast), light: group.light === null ? null : hundredths(group.light) }));
  return findings.sort((a, b) => Number(b.kind === "inverts") - Number(a.kind === "inverts") || a.contrast - b.contrast);
}
