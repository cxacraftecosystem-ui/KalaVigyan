import { expect, test } from "@playwright/test";

import { KIT_JS, playersDocument, playersHtml } from "./playersFixture";

test("probe the stage player's place on the players page", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const variants: Record<string, string> = {};
  for (const [name, paper] of [["now", true], ["old", false]] as const) {
    let html = playersHtml("allowed", playersDocument());
    if (!paper) html = html.replace("plate kv-open-photo kv-open-paper", "plate kv-open-photo");
    await page.setContent(html, { waitUntil: "domcontentloaded" });
    await page.addScriptTag({ content: KIT_JS });
    const box = page.locator('[data-comp="cloth"] .lc-stagebox');
    await box.evaluate((node) => node.scrollIntoView({ block: "center" }));
    await page.mouse.move(1, 1);
    await page.waitForTimeout(1500);
    variants[name] = JSON.stringify(
      await box.evaluate((node) => {
        const r = node.getBoundingClientRect();
        const play = document.querySelector('[data-comp="cloth"] [data-play]');
        const fig = document.querySelector(".kv-open-photo");
        const f = fig ? fig.getBoundingClientRect() : null;
        return {
          top: Math.round(r.top),
          height: Math.round(r.height),
          scrollY: Math.round(scrollY),
          scrollH: document.documentElement.scrollHeight,
          scrollW: document.documentElement.scrollWidth,
          innerW: innerWidth,
          pressed: play?.getAttribute("aria-pressed"),
          fig: f ? [Math.round(f.top + scrollY), Math.round(f.height), Math.round(f.width)] : null,
          at11: document.elementFromPoint(1, 1)?.className.toString().slice(0, 80)
        };
      })
    );
  }
  expect(variants).toEqual({});
});
