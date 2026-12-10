const LINEAR_KNEE = 0.04045;
const FLARE = 0.05;
const RED_WEIGHT = 0.2126;
const GREEN_WEIGHT = 0.7152;
const BLUE_WEIGHT = 0.0722;
export const MIDDLE_LUMINANCE = Math.sqrt((1 + FLARE) * FLARE) - FLARE;

function channelLuminance(value) {
  const unit = value / 255;
  return unit <= LINEAR_KNEE ? unit / 12.92 : ((unit + 0.055) / 1.055) ** 2.4;
}

export function relativeLuminance([red, green, blue]) {
  return RED_WEIGHT * channelLuminance(red) + GREEN_WEIGHT * channelLuminance(green) + BLUE_WEIGHT * channelLuminance(blue);
}

export function contrastRatio(first, second) {
  const [lighter, darker] = [relativeLuminance(first), relativeLuminance(second)].sort((a, b) => b - a);
  return (lighter + FLARE) / (darker + FLARE);
}

export function over([red, green, blue, alpha = 1], [baseRed, baseGreen, baseBlue]) {
  return [red * alpha + baseRed * (1 - alpha), green * alpha + baseGreen * (1 - alpha), blue * alpha + baseBlue * (1 - alpha)];
}

export function flattened(layers) {
  if (layers.length === 0) throw new Error("a backdrop needs at least one colour layer");
  return layers.slice(0, -1).reduceRight((base, layer) => over(layer, base), over(layers.at(-1), [255, 255, 255]));
}

export function rgbText(colour) {
  return `rgb(${colour.slice(0, 3).map((channel) => Math.round(channel)).join(", ")})`;
}
