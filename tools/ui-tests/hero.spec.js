const { test, expect } = require('@playwright/test');

const HERO = {
  id: 'hero', type: 'hero', x: 0, y: 0, w: 12, h: 6,
  options: {
    gpuAdapter: '0',
    cpuFanSensor: '/demo/lpc/control/cpu-fan', cpuFanMode: 'control', cpuFanMaxRpm: 0,
    pumpSensor: '/demo/lpc/control/pump', pumpMode: 'control', pumpMaxRpm: 0,
    gpuFanMode: 'gpu', gpuFanSensor: '', gpuFanMaxRpm: 0,
  },
};

async function show(page, query = 'heroNormal') {
  await page.setViewportSize({ width: 1920, height: 1200 });
  await page.goto('/panel/style.css');
  await page.evaluate((HERO) => {
    localStorage.clear();
    localStorage.setItem('pb-demo-config', JSON.stringify({
      night: { enabled: false }, shortcuts: [], display: { idleReturnSec: 0 },
      pages: [{ id: 'hero', title: 'Hero', icon: '🏎️', enabled: true, widgets: [HERO] }],
    }));
  }, HERO);
  await page.goto('/panel/?' + query);
  await expect(page.locator('.w-hero svg')).toBeVisible();
}

test('the hero clusters show live demo readings', async ({ page }) => {
  await show(page);
  await expect(page.locator('.w-hero')).toContainText('42');
  await expect(page.locator('.w-hero')).toContainText('61');
  await expect(page.locator('.w-hero')).toContainText('38');
  await expect(page.locator('.w-hero')).toContainText('75');
  await expect(page.locator('.w-hero')).toContainText('78');
  await expect(page.locator('.w-hero')).toContainText('68');
  await expect(page.locator('.w-hero')).toContainText('52');
});

test('high load uses the hot demo readings', async ({ page }) => {
  await show(page, 'heroHot');
  await expect(page.locator('.w-hero')).toContainText('92');
  await expect(page.locator('.w-hero')).toContainText('84');
  await expect(page.locator('.w-hero')).toContainText('97');
  await expect(page.locator('.w-hero')).toContainText('82');
});

test('a missing fan or pump sensor shows a dash, not zero', async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1200 });
  await page.goto('/panel/style.css');
  await page.evaluate(() => {
    localStorage.clear();
    localStorage.setItem('pb-demo-config', JSON.stringify({
      night: { enabled: false }, shortcuts: [], display: { idleReturnSec: 0 },
      pages: [{ id: 'hero', title: 'Hero', enabled: true, widgets: [{
        id: 'hero', type: 'hero', x: 0, y: 0, w: 12, h: 6,
        options: { cpuFanSensor: '', pumpSensor: '', gpuFanMode: 'gpu' },
      }] }],
    }));
  });
  await page.goto('/panel/?heroNormal');
  const fan = page.locator('.w-hero svg text').filter({ hasText: '—' });
  await expect(fan.first()).toBeVisible();
  await expect(page.locator('.w-hero')).not.toContainText('0%');
});

test('the layout editor offers a searchable LibreHardwareMonitor picker', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/settings/');
  await page.evaluate((HERO) => {
    const cfg = JSON.parse(localStorage.getItem('pb-demo-config') || 'null') || {};
    cfg.pages = [{ id: 'hero', title: 'Hero', enabled: true, widgets: [HERO] }];
    localStorage.setItem('pb-demo-config', JSON.stringify(cfg));
  }, HERO);
  await page.reload();
  await page.goto('/settings/#pages');
  await expect(page.locator('#canvas .wb')).toHaveCount(1);
  await page.locator('#canvas .wb').first().click();
  await expect(page.locator('#inspector input[type="search"]').first()).toBeVisible();
  await expect(page.locator('#inspector select').filter({ hasText: 'Demo board › Nuvoton NCT6798D › CPU Fan' }).first()).toBeVisible();
  await page.locator('#inspector input[type="search"]').first().fill('Pump');
  await expect(page.locator('#inspector select').filter({ hasText: 'Pump Fan' }).first()).toBeVisible();
});

test('the hero picker lists the same sensors as the metric tile picker', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/settings/');
  const idsOf = async (widget) => {
    await page.evaluate((widget) => {
      const cfg = JSON.parse(localStorage.getItem('pb-demo-config') || 'null') || {};
      cfg.pages = [{ id: 'p', title: 'P', enabled: true, widgets: [widget] }];
      localStorage.setItem('pb-demo-config', JSON.stringify(cfg));
    }, widget);
    await page.reload();
    await page.goto('/settings/#pages');
    await page.locator('#canvas .wb').first().click();
    const pick = page.locator('#inspector select').filter({ has: page.locator('option[value^="/"]') }).first();
    await expect(pick).toBeVisible();
    return pick.locator('option').evaluateAll((opts) => opts.map((o) => o.value).filter(Boolean).sort());
  };
  const tile = await idsOf({ id: 'a', type: 'stat', x: 0, y: 0, w: 3, h: 2, options: { metric: 'sensor', sensor: '' } });
  const hero = await idsOf(HERO);
  expect(hero).toEqual(tile);
});

test('the hero picker says when LibreHardwareMonitor lists no fan sensors', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/settings/');
  await page.evaluate((HERO) => {
    const cfg = JSON.parse(localStorage.getItem('pb-demo-config') || 'null') || {};
    cfg.pages = [{ id: 'hero', title: 'Hero', enabled: true, widgets: [HERO] }];
    localStorage.setItem('pb-demo-config', JSON.stringify(cfg));
  }, HERO);
  await page.reload();
  await page.goto('/settings/#pages');
  await page.evaluate(() => {
    const demo = window.fetch;
    window.fetch = (url, o) => (String(url).endsWith('/api/sensors')
      ? Promise.resolve(new Response(JSON.stringify({ sensors: [{ id: '/t', name: 'CPU', hardware: 'CPU', value: 55, unit: '°C', type: 'Temperature' }] })))
      : demo(url, o));
  });
  await page.locator('#canvas .wb').first().click();
  await expect(page.getByText('LibreHardwareMonitor answered, but it listed no fan or control sensors.').first()).toBeVisible();
});
