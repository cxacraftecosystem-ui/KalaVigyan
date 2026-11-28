import { expect, test } from "@playwright/test";

import { KIT_JS, playersDocument, playersHtml } from "./playersFixture";

const NEW_LABEL = '<div class="label-card kv-open-label"><p class="lc-k">';
const OLD_LABEL = '<div class="label-card mast-label on-photo kv-open-label" data-size="title"><p class="lc-k">';

function mainLike(html: string): string {
  const swapped = html.replace("plate kv-open-photo kv-open-paper", "plate kv-open-photo").replace(NEW_LABEL, OLD_LABEL);
  const at = swapped.indexOf(OLD_LABEL);
  const end = swapped.indexOf("</p>", at) + 4;
  return `${swapped.slice(0, end)}<p class="lc-title" aria-hidden="true">Bagh Print</p>${swapped.slice(end)}`;
}

test("probe the stage player's place on the players page", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const variants: Record<string, string> = {};
  const base = playersHtml("allowed", playersDocument());
  const built: Record<string, string> = { now: base, main: mainLike(base), nopaper: base.replace("plate kv-open-photo kv-open-paper", "plate kv-open-photo") };
  for (const [name, html] of Object.entries(built)) {
    await page.setContent(html, { waitUntil: "domcontentloaded" });
    await page.addScriptTag({ content: KIT_JS });
    await page.evaluate(() => {
      const w = window as unknown as { kvLog: string[] };
      w.kvLog = [];
      const t0 = performance.now();
      addEventListener("scroll", () => w.kvLog.push(`${Math.round(performance.now() - t0)}:${Math.round(scrollY)}:${(document.activeElement?.className ?? "").toString().slice(0, 30)}`));
    });
    const box = page.locator('[data-comp="cloth"] .lc-stagebox');
    const first = await box.evaluate((node) => {
      node.scrollIntoView({ block: "center" });
      return [Math.round(node.getBoundingClientRect().top), Math.round(scrollY)];
    });
    await page.mouse.move(1, 1);
    await page.waitForTimeout(1500);
    variants[name] = JSON.stringify(
      await box.evaluate((node, at) => {
        const r = node.getBoundingClientRect();
        const play = document.querySelector('[data-comp="cloth"] [data-play]');
        return {
          first: at,
          top: Math.round(r.top),
          scrollY: Math.round(scrollY),
          scrollH: document.documentElement.scrollHeight,
          pressed: play?.getAttribute("aria-pressed"),
          log: (window as unknown as { kvLog: string[] }).kvLog.slice(0, 12),
          anchor: getComputedStyle(document.documentElement).overflowAnchor
        };
      }, first)
    );
  }
  expect(variants).toEqual({});
});
