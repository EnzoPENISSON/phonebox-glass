// A WebView without a GPU (a Mali-400 tablet: current WebViews draw it all on the CPU) is marked `no-gpu` by compat.js.
// There every frame is costly, so the panel leaves out the full-screen glow and moves the media bar once a second.
const { test, expect } = require('@playwright/test');

const glowShown = (page) => page.evaluate(() => getComputedStyle(document.body, '::before').display !== 'none');

test('the ambient glow is drawn with a GPU and left out without one', async ({ page }) => {
  await page.goto('/panel/');
  expect(await glowShown(page)).toBe(true);

  // the test browser has WebGL, so the mark is set the way compat.js would set it on such a device
  await page.addInitScript(() => document.documentElement.classList.add('no-gpu'));
  await page.reload();
  expect(await glowShown(page)).toBe(false);
});
