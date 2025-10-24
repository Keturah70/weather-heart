const { test, expect } = require('@playwright/test');

test('page loads and main elements exist', async ({ page }) => {
  await page.goto('/index.html');

  await expect(page.locator('#heartContainer')).toHaveCount(1);
  await expect(page.locator('#heart')).toHaveCount(1);
  await expect(page.locator('#weatherCursor')).toHaveCount(1);
  await expect(page.locator('.weather-btn')).toHaveCount(1);
});

test('setWeather updates body class', async ({ page }) => {
  await page.goto('/index.html');

  // Ensure setWeather is available and callable
  const hasFn = await page.evaluate(() => typeof window.setWeather === 'function');
  expect(hasFn).toBeTruthy();

  await page.evaluate(() => window.setWeather('rainy'));
  const bodyClass = await page.evaluate(() => document.body.className);
  expect(bodyClass).toBe('rainy');
});
