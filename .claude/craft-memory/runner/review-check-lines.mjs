const SHOWN_PER_CHECK = 3;

function percent(share) {
  return Math.round(share * 100);
}

function panelBlank(found) {
  if (found.kind === "row") return `${found.region}: the last row of ${found.element} holds ${found.cells} of ${found.columns} cells, ${found.contentWidth} of ${found.panelWidth} px`;
  return `${found.region}: ${found.element} ${found.contentWidth} px wide in a ${found.panelWidth} px panel, ${found.before} px blank before and ${found.after} px after`;
}

function darkFill(found) {
  if (found.kind === "inverts") return `${found.region}: ${found.element} ${found.fill} shows ${found.lightShown} in light and ${found.shown} in dark (${found.elements})`;
  return `${found.region}: ${found.element} ${found.fill} at ${found.contrast}:1${found.light === null ? "" : `, ${found.light}:1 in light`} (${found.elements})`;
}

const DESCRIBED = {
  blankColumns: [(one) => `one-sided blanks of ${one.runPx} px or more at 1440`, (found) => `${found.region}: column ${found.column} of ${found.columns} ${found.edge === "end" ? "ends" : "starts"} ${found.run} px ${found.edge === "end" ? "early" : "late"}`],
  panelBlanks: [(one) => `drawings with ${one.blankPx} px or more of their panel blank on both sides at 1440, or a grid row ${percent(one.rowEmptyShare)} per cent empty`, panelBlank],
  smallLabels: [(one) => `labels under ${one.minimumPx} px at 360`, (found) => `${found.region}: ${found.size} px "${found.sample}" (${found.texts})`],
  clippedLabels: [(one) => `labels cut ${one.cutPx} px or more by their own drawing's edge at 360`, (found) => `${found.region}: ${found.element} "${found.sample}" cut ${found.past} px at the ${found.side} (${found.texts})`],
  smallTargets: [(one) => `tap targets under ${one.minimumPx} px at 360`, (found) => `${found.region}: ${found.element} ${found.width} x ${found.height} px${found.touch === null ? "" : `, ${found.touch.width} x ${found.touch.height} on touch`} (${found.controls})`],
  darkStrokes: [(one) => `strokes under ${one.thinnerThanPx} px and ${one.minimumContrast}:1 in 360 dark`, (found) => `${found.region}: ${found.element} at ${found.contrast}:1${found.light === null ? "" : `, ${found.light}:1 in light`} (${found.elements})`],
  darkFills: [(one) => `fills of ${one.minimumAreaPx} square px or more under ${one.minimumContrast}:1 in 360 dark with no ${one.rimPx} px rim, or a material that inverts`, darkFill],
  toldTwice: [() => "facts told in more than one chapter", (found) => `${found.fact} in ${found.chapters.join(", ")}`]
};
const EXTRA = {
  panelBlanks: (one) => `, ${one.rows} of them grid rows`,
  smallTargets: (one) => `, ${one.smallOnTouch} of them still small on touch`,
  darkStrokes: (one) => `, ${one.fadesInDark} of them only in dark`,
  darkFills: (one) => `, ${one.inverts} of them inverted between themes`
};

function where(found) {
  const place = found.places?.[0] ?? found;
  return place.shot ? ` [${place.shot} y ${place.shotY}]` : "";
}

export function checkLines(checks) {
  const head = `Checks (${checks.advisory ? "advisory; --strict-checks makes them gates" : "strict"}): ${checks.passed ? "none found" : "see below"}`;
  const lines = Object.entries(DESCRIBED).flatMap(([name, [title, describe]]) => {
    const one = checks[name];
    if (!one.measured) return [`  ${title(one)}: not measured, ${one.reason}`];
    const extra = EXTRA[name]?.(one) ?? "";
    return [`  ${title(one)}: ${one.count}${extra}`, ...one.findings.slice(0, SHOWN_PER_CHECK).map((found) => `    ${describe(found)}${where(found)}`)];
  });
  return [head, ...lines];
}
