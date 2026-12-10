export function pagePanels({ mark, panel, drawings, smallest }) {
  const range = document.createRange();
  const classesOf = (element) => (typeof element.className === "string" ? element.className : (element.className?.baseVal ?? "")).trim();
  const named = (element) => `${element.localName}${element.id ? `#${element.id}` : ""}${classesOf(element) ? `.${classesOf(element).split(/\s+/).slice(0, 2).join(".")}` : ""}`;
  const shown = (element) => element.checkVisibility({ visibilityProperty: true, opacityProperty: true });
  const tucked = (element, body) => {
    for (let at = element; at && at !== body; at = at.parentElement) if (getComputedStyle(at).overflow !== "visible" && (at.offsetWidth <= 1 || at.offsetHeight <= 1)) return true;
    return false;
  };
  const onPage = (left, right, box) => ({ left: Math.round(left + window.scrollX), right: Math.round(right + window.scrollX), top: Math.round(box.top + window.scrollY), bottom: Math.round(box.bottom + window.scrollY) });
  const boundsOf = (svg) => {
    try {
      return svg.getBBox();
    } catch {
      return null;
    }
  };
  const drawnSpan = (element, box) => {
    const matrix = element.localName === "svg" ? element.getScreenCTM() : null;
    const bounds = matrix ? boundsOf(element) : null;
    if (!bounds || bounds.width === 0 || bounds.height === 0) return [box.left, box.right];
    const xs = [bounds.x, bounds.x + bounds.width].flatMap((x) => [bounds.y, bounds.y + bounds.height].map((y) => matrix.a * x + matrix.c * y + matrix.e));
    return [Math.max(box.left, Math.min(...xs)), Math.min(box.right, Math.max(...xs))];
  };
  const keptSpan = (element, body, [left, right]) => {
    let span = [left, right];
    for (let at = element.parentElement; at && at !== body.parentElement; at = at.parentElement) {
      if (getComputedStyle(at).overflowX === "visible") continue;
      const box = at.getBoundingClientRect();
      span = [Math.max(span[0], box.left), Math.min(span[1], box.right)];
    }
    return span;
  };
  const drawingsIn = (body) => {
    const found = [];
    for (const element of body.querySelectorAll(drawings)) {
      if (element.parentElement.closest("svg") || !shown(element)) continue;
      const box = element.getBoundingClientRect();
      if (box.width < smallest || box.height < smallest) continue;
      const [left, right] = keptSpan(element, body, drawnSpan(element, box));
      if (right - left >= 1) found.push({ node: element, drawn: { element: named(element), ...onPage(left, right, box) } });
    }
    return found;
  };
  const textsIn = (body) => {
    const found = [];
    const walker = document.createTreeWalker(body, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node !== null; node = walker.nextNode()) {
      const element = node.parentElement;
      if (!element || !node.textContent.trim() || element.closest("svg") || !shown(element) || tucked(element, body)) continue;
      range.selectNodeContents(node);
      for (const box of range.getClientRects()) if (box.width >= 2 && box.height >= 2) found.push(onPage(box.left, box.right, box));
    }
    return found;
  };
  const laidInRows = (style) => style.display.includes("grid") || (style.display.includes("flex") && style.flexDirection.startsWith("row") && style.flexWrap !== "nowrap");
  const cellOf = (child, pictures) => {
    const box = child.getBoundingClientRect();
    return { ...onPage(box.left, box.right, box), pictured: pictures.some((picture) => child.contains(picture)) };
  };
  const gridsIn = (body, pictures) => {
    const found = [];
    for (const container of [body, ...body.querySelectorAll("*")]) {
      if (container instanceof SVGElement || !laidInRows(getComputedStyle(container)) || !shown(container)) continue;
      const children = [...container.children].filter((child) => getComputedStyle(child).position !== "absolute" && shown(child));
      const cells = children.map((child) => cellOf(child, pictures)).filter((cell) => cell.right > cell.left && cell.bottom > cell.top);
      const box = container.getBoundingClientRect();
      if (cells.length > 1) found.push({ container: named(container), ...onPage(box.left, box.right, box), cells });
    }
    return found;
  };
  const found = [];
  for (const region of document.querySelectorAll(`[${mark.kind}="figure"]`)) {
    const bodies = [...region.querySelectorAll(panel)].filter((body) => body.closest(`[${mark.region}]`) === region && shown(body));
    for (const body of bodies.length > 0 ? bodies : [region]) {
      const pictured = drawingsIn(body);
      if (pictured.length === 0) continue;
      const style = getComputedStyle(body);
      const box = body.getBoundingClientRect();
      const inner = onPage(box.left + parseFloat(style.borderLeftWidth) + parseFloat(style.paddingLeft), box.right - parseFloat(style.borderRightWidth) - parseFloat(style.paddingRight), box);
      const pictures = pictured.map((one) => one.node);
      found.push({ region: region.getAttribute(mark.region), chapter: region.getAttribute(mark.chapter), panel: inner, drawings: pictured.map((one) => one.drawn), texts: textsIn(body), grids: gridsIn(body, pictures) });
    }
  }
  return found;
}

export function pageLabelClips({ mark, unpainted }) {
  const named = (element) => `${element.localName}${typeof element.className?.baseVal === "string" && element.className.baseVal.trim() ? `.${element.className.baseVal.trim().split(/\s+/).slice(0, 2).join(".")}` : ""}`;
  const tenths = (value) => Math.round(value * 10) / 10;
  const nestedViewport = (svg) => {
    const matrix = typeof svg.parentElement?.getScreenCTM === "function" ? svg.parentElement.getScreenCTM() : null;
    if (!matrix) return null;
    const [x, y, width, height] = [svg.x, svg.y, svg.width, svg.height].map((length) => length.baseVal.value);
    const corners = [[x, y], [x + width, y], [x, y + height], [x + width, y + height]].map(([cx, cy]) => [matrix.a * cx + matrix.c * cy + matrix.e, matrix.b * cx + matrix.d * cy + matrix.f]);
    const xs = corners.map((corner) => corner[0]);
    const ys = corners.map((corner) => corner[1]);
    return { left: Math.min(...xs), right: Math.max(...xs), top: Math.min(...ys), bottom: Math.max(...ys) };
  };
  const cuts = (element, overflow) => (element.localName === "svg" ? overflow !== "visible" : overflow === "hidden" || overflow === "clip");
  const narrowed = (kept, value, inner) => (kept === null ? value : inner(kept, value));
  const clipOf = (text, region) => {
    const clip = { left: null, right: null, top: null, bottom: null };
    for (let at = text.parentElement; at && at !== region; at = at.parentElement) {
      const style = getComputedStyle(at);
      const [across, down] = [cuts(at, style.overflowX), cuts(at, style.overflowY)];
      const box = across || down ? (at.localName === "svg" && at.ownerSVGElement ? nestedViewport(at) : at.getBoundingClientRect()) : null;
      if (box === null) continue;
      if (across) [clip.left, clip.right] = [narrowed(clip.left, box.left, Math.max), narrowed(clip.right, box.right, Math.min)];
      if (down) [clip.top, clip.bottom] = [narrowed(clip.top, box.top, Math.max), narrowed(clip.bottom, box.bottom, Math.min)];
    }
    return clip;
  };
  const past = (box, clip) => (clip.left !== null && box.left < clip.left) || (clip.right !== null && box.right > clip.right) || (clip.top !== null && box.top < clip.top) || (clip.bottom !== null && box.bottom > clip.bottom);
  const edges = (rect) => Object.fromEntries(["left", "right", "top", "bottom"].map((side) => [side, rect[side] === null ? null : tenths(rect[side])]));
  const found = [];
  for (const region of document.querySelectorAll(`[${mark.kind}="figure"]`)) {
    for (const text of region.querySelectorAll("svg text")) {
      if (text.closest(`[${mark.region}]`) !== region || text.closest(unpainted) || !text.textContent.trim() || !text.checkVisibility({ visibilityProperty: true, opacityProperty: true })) continue;
      const box = text.getBoundingClientRect();
      if (box.width < 1 || box.height < 1) continue;
      const clip = clipOf(text, region);
      if (!past(box, clip)) continue;
      found.push({ region: region.getAttribute(mark.region), chapter: region.getAttribute(mark.chapter), element: named(text), text: text.textContent.trim().replace(/\s+/g, " ").slice(0, 40), box: edges(box), clip: edges(clip), x: Math.round(box.left + window.scrollX), y: Math.round(box.top + window.scrollY) });
    }
  }
  return found;
}
