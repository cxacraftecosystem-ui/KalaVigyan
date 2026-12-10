export function pagePaint({ mark, thinner, samples, shapes, unpainted, filled, largest, grid, rim, material }) {
  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  const colours = new Map();
  const plain = /^rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)$/;
  const drawnColour = (text) => {
    context.clearRect(0, 0, 1, 1);
    context.fillStyle = "#000";
    context.fillStyle = text;
    context.fillRect(0, 0, 1, 1);
    const [red, green, blue, alpha] = context.getImageData(0, 0, 1, 1).data;
    return [red, green, blue, alpha / 255];
  };
  const colourOf = (text) => {
    if (!colours.has(text)) {
      const parts = plain.exec(text);
      colours.set(text, parts ? [Number(parts[1]), Number(parts[2]), Number(parts[3]), parts[4] === undefined ? 1 : Number(parts[4])] : drawnColour(text));
    }
    return colours.get(text);
  };
  const rgbKey = (colour) => colour.slice(0, 3).map(Math.round).join(",");
  const tokenNames = new Set();
  const gather = (rules) => {
    for (const rule of rules) {
      for (let at = 0; at < (rule.style?.length ?? 0); at += 1) {
        const name = rule.style.item(at);
        if (name.startsWith(material.prefix) && !name.endsWith(material.except)) tokenNames.add(name);
      }
      if (rule.cssRules) gather(rule.cssRules);
    }
  };
  for (const sheet of document.styleSheets) {
    let rules = null;
    try {
      rules = sheet.cssRules;
    } catch {
      rules = null;
    }
    if (rules) gather(rules);
  }
  const rootStyle = getComputedStyle(document.documentElement);
  const tokenValues = [...tokenNames].map((name) => rootStyle.getPropertyValue(name).trim()).filter((value) => value && CSS.supports("color", value));
  const materials = new Set(tokenValues.map((value) => rgbKey(colourOf(value))));
  const named = (element) => `${element.localName}${typeof element.className?.baseVal === "string" && element.className.baseVal.trim() ? `.${element.className.baseVal.trim().split(/\s+/).slice(0, 2).join(".")}` : ""}`;
  const scaleOf = (matrix) => (matrix ? Math.sqrt(Math.abs(matrix.a * matrix.d - matrix.b * matrix.c)) : 1);
  const opacityWithin = (element, root) => {
    let product = 1;
    for (let at = element; at; at = at === root ? null : at.parentElement) product *= Number(getComputedStyle(at).opacity);
    return product;
  };
  const painted = (element, style, property, root) => {
    const value = style[property];
    if (!value || value === "none" || value.startsWith("url(")) return null;
    const [red, green, blue, alpha] = colourOf(value);
    const opacity = alpha * Number(style[`${property}Opacity`]) * opacityWithin(element, root);
    return opacity > 0 ? [red, green, blue, Math.round(opacity * 1000) / 1000] : null;
  };
  const canvasColour = () => (matchMedia("(prefers-color-scheme: dark)").matches && /dark/.test(getComputedStyle(document.documentElement).colorScheme) ? [18, 18, 18, 1] : [255, 255, 255, 1]);
  const backdropOf = (svg) => {
    const layers = [];
    for (let at = svg.parentElement; at; at = at.parentElement) {
      const colour = colourOf(getComputedStyle(at).backgroundColor);
      if (colour[3] > 0) layers.push(colour);
      if (colour[3] >= 1) return layers;
    }
    return [...layers, canvasColour()];
  };
  const pointsOf = (element) => {
    try {
      const matrix = element.getScreenCTM();
      const length = element.getTotalLength();
      return Array.from({ length: samples }, (_, at) => element.getPointAtLength((length * (at + 0.5)) / samples).matrixTransform(matrix));
    } catch {
      return [];
    }
  };
  const fillAt = (point, fills, before) => {
    for (let at = before - 1; at >= 0; at -= 1) {
      const fill = fills[at];
      if (fill === null || point.x < fill.box.left || point.x > fill.box.right || point.y < fill.box.top || point.y > fill.box.bottom) continue;
      fill.inverse ??= fill.element.getScreenCTM()?.inverse() ?? false;
      if (fill.inverse && fill.element.isPointInFill(point.matrixTransform(fill.inverse))) return fill.colour;
    }
    return null;
  };
  const fillOf = (element, svg) => {
    if (element.localName === "line") return null;
    const style = getComputedStyle(element);
    const colour = element.checkVisibility({ visibilityProperty: true, opacityProperty: true }) ? painted(element, style, "fill", svg) : null;
    const box = element.getBoundingClientRect();
    return colour === null || box.width === 0 || box.height === 0 ? null : { element, colour, box, inverse: null };
  };
  const paintedArea = (element, box) => {
    let bounds = null;
    try {
      bounds = element.getBBox();
    } catch {
      bounds = null;
    }
    if (!bounds || bounds.width === 0 || bounds.height === 0) return 0;
    let inside = 0;
    for (let row = 0; row < grid; row += 1) {
      for (let column = 0; column < grid; column += 1) if (element.isPointInFill(new DOMPoint(bounds.x + (bounds.width * (column + 0.5)) / grid, bounds.y + (bounds.height * (row + 0.5)) / grid))) inside += 1;
    }
    return Math.round((box.width * box.height * inside) / (grid * grid));
  };
  const strokeOf = (element, svg) => {
    const style = getComputedStyle(element);
    const stroke = painted(element, style, "stroke", svg);
    const declared = parseFloat(style.strokeWidth);
    if (stroke === null || !(declared > 0) || !element.checkVisibility({ visibilityProperty: true, opacityProperty: true })) return null;
    const width = style.vectorEffect === "non-scaling-stroke" ? declared : declared * scaleOf(element.getScreenCTM());
    return { stroke, width: Math.round(width * 100) / 100 };
  };
  const svgs = [];
  const strokes = [];
  const fills = [];
  for (const region of document.querySelectorAll(`[${mark.kind}="figure"]`)) {
    const drawings = [...region.querySelectorAll("svg")].filter((svg) => !svg.parentElement.closest("svg") && svg.closest(`[${mark.region}]`) === region);
    for (const [svgAt, svg] of drawings.entries()) {
      const elements = [...svg.querySelectorAll(shapes)].filter((element) => !element.closest(unpainted));
      const layers = elements.map((element) => fillOf(element, svg));
      const svgIndex = svgs.push({ backdrop: backdropOf(svg) }) - 1;
      for (const [shapeAt, element] of elements.entries()) {
        const drawn = strokeOf(element, svg);
        const layer = layers[shapeAt];
        const thin = drawn !== null && drawn.width < thinner;
        const area = layer !== null && element.matches(filled) && layer.box.width * layer.box.height >= largest ? paintedArea(element, layer.box) : 0;
        const large = area >= largest;
        if (!thin && !large) continue;
        const points = pointsOf(element);
        const box = element.getBoundingClientRect();
        const place = { region: region.getAttribute(mark.region), chapter: region.getAttribute(mark.chapter), key: `${svgAt}:${shapeAt}`, svg: svgIndex, element: named(element) };
        const sampled = { grounds: points.map((point) => fillAt(point, layers, shapeAt)), sampled: points.length > 0, x: Math.round(box.left + window.scrollX), y: Math.round(box.top + window.scrollY) };
        if (thin) strokes.push({ ...place, ...drawn, fill: layer?.colour ?? null, ...sampled });
        if (large) fills.push({ ...place, fill: layer.colour, area, rim: drawn !== null && drawn.width >= rim ? drawn : null, material: materials.has(rgbKey(layer.colour)), ...sampled });
      }
    }
  }
  return { svgs, strokes, fills };
}
