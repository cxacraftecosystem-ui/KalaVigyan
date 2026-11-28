import { expect, test, type Page } from "@playwright/test";

import { NEAR_MARGIN } from "../components/answer/nearBlock";

import { drawingScroll, drawingSettle } from "./parity/drawingChecks";

const PHONE = { width: 390, height: 844 };
const VIEWS = 30;
const MARKS = 150;
const WAIT_MS = 100;
const OLD_STEP = 0.9;

type Walked = { reached: number; stops: number };

async function walked(page: Page, rootMargin: string): Promise<Walked> {
  await page.setViewportSize(PHONE);
  const gap = Math.floor((VIEWS * PHONE.height) / MARKS);
  const marks = Array.from({ length: MARKS }, (_, at) => `<div class="mark" style="position:absolute;left:0;top:${at * gap}px;width:8px;height:1px"></div>`).join("");
  await page.setContent(`<style>body{margin:0}</style><div style="position:relative;height:${VIEWS * PHONE.height}px">${marks}</div>`);
  await page.evaluate((margin) => {
    const seen = new Set<number>();
    (globalThis as unknown as { kvStops: Set<number> }).kvStops = seen;
    addEventListener("scroll", () => seen.add(scrollY));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) (entry.target as HTMLElement).dataset.reached = "true";
      },
      { rootMargin: margin }
    );
    document.querySelectorAll(".mark").forEach((mark) => observer.observe(mark));
  }, rootMargin);
  await drawingSettle(page, WAIT_MS);
  return page.evaluate(() => ({
    reached: document.querySelectorAll(".mark[data-reached]").length,
    stops: (globalThis as unknown as { kvStops: Set<number> }).kvStops.size
  }));
}

test("the renderer's settle scroll reaches every block the page mounts near the screen, in fewer stops than a screen at a time", async ({ page }) => {
  const scroll = await drawingScroll(page);
  const found = await walked(page, NEAR_MARGIN);
  expect(found.reached).toBe(MARKS);
  expect(found.stops).toBeLessThanOrEqual(Math.ceil(VIEWS / scroll.views) + 1);
  expect(found.stops).toBeLessThan(Math.floor(VIEWS / OLD_STEP));
});

test("the settle scroll's stride rests on the near margin: blocks mounted only once on the screen are passed over", async ({ page }) => {
  const found = await walked(page, "0px");
  expect(found.reached).toBeGreaterThan(0);
  expect(found.reached).toBeLessThan(MARKS);
});
