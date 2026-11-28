import { expect, test } from "@playwright/test";

import { KIT_JS, playersDocument, playersHtml } from "./playersFixture";

test("probe the stage player's place on the players page", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setContent(playersHtml("allowed", playersDocument()), { waitUntil: "domcontentloaded" });
  await page.addScriptTag({ content: KIT_JS });
  const sizes = () =>
    page.evaluate(() =>
      Object.fromEntries(
        [...document.querySelectorAll("[data-component], [data-comp], .bx, section, figure")]
          .map((node, at) => [`${at}:${node.tagName}.${node.className.toString().slice(0, 24)}#${node.getAttribute("data-component") ?? node.getAttribute("data-comp") ?? node.id}`, [Math.round(node.getBoundingClientRect().top + scrollY), Math.round(node.getBoundingClientRect().height)]])
      )
    );
  const before = await sizes();
  const box = page.locator('[data-comp="cloth"] .lc-stagebox');
  const at = await box.evaluate((node) => {
    node.scrollIntoView({ block: "center" });
    return Math.round(node.getBoundingClientRect().top + scrollY);
  });
  await page.mouse.move(1, 1);
  await page.waitForTimeout(1500);
  const after = await sizes();
  const later = await box.evaluate((node) => Math.round(node.getBoundingClientRect().top + scrollY));
  const changed = Object.entries(after)
    .filter(([key, value]) => JSON.stringify(before[key]) !== JSON.stringify(value))
    .map(([key, value]) => `${key} ${JSON.stringify(before[key])}->${JSON.stringify(value)}`)
    .slice(0, 30);
  expect({ at, later, changed }).toEqual({});
});
