import { test, expect } from '@playwright/test';

async function navigateToLiveMap(page: any) {
  const hamburger = page.locator('header button[aria-label="Open Navigation Menu"]').first();
  if (await hamburger.isVisible()) {
    await hamburger.click();
    const liveMapBtn = page.locator('nav button').filter({ hasText: /Live Radar|Radar ao Vivo|Radar/i }).first();
    await expect(liveMapBtn).toBeVisible();
    await liveMapBtn.click();
  } else {
    const sidebarBtn = page.locator('aside button').filter({ hasText: /Live Radar|Radar ao Vivo|Radar/i }).first();
    await expect(sidebarBtn).toBeVisible();
    await sidebarBtn.click();
  }
  await expect(page.getByRole('heading', { name: /Starlet Island Live Radar Map/i })).toBeVisible();
}

test.describe('Live Map Real-Time Entity Tracking Feature Suite', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
  });

  test('should navigate to Live Map tab and display telemetry header', async ({ page }) => {
    await navigateToLiveMap(page);

    await expect(page.getByRole('heading', { name: /Starlet Island Live Radar Map/i })).toBeVisible();
    await expect(page.getByText(/Live Telemetry|Simulated GPS/i).first()).toBeVisible();
    await expect(page.getByText(/Townies Active/i)).toBeVisible();
  });

  test('should display player and NPC markers on the live map canvas', async ({ page }) => {
    await navigateToLiveMap(page);

    // Player marker should be rendered with "(You)"
    await expect(page.getByText(/Farmer.*\(You\)/i).first()).toBeVisible();

    // Key townies should be visible in the sidebar & map
    await expect(page.getByText('Walter').first()).toBeVisible();
    await expect(page.getByText('Scott').first()).toBeVisible();
  });

  test('should filter NPCs using the entity sidebar search', async ({ page }) => {
    await navigateToLiveMap(page);

    const searchInput = page.getByPlaceholder(/Search NPC or zone/i);
    const sidebar = page.locator('[data-testid="live-map-entity-sidebar"]');

    await searchInput.fill('Walter');

    await expect(sidebar.getByText('Walter').first()).toBeVisible();
    // Scott should be filtered out from the sidebar list
    await expect(sidebar.getByText('Scott')).not.toBeVisible();

    // Clear search
    await searchInput.fill('');
    await expect(sidebar.getByText('Scott').first()).toBeVisible();
  });

  test('should interact with zoom controls and toggle center on me lock', async ({ page }) => {
    await navigateToLiveMap(page);

    // Click Zoom In
    const zoomInBtn = page.locator('button[title="Zoom In"]');
    await expect(zoomInBtn).toBeVisible();
    await zoomInBtn.click();

    // Toggle Center on Me button
    const centerBtn = page.getByRole('button', { name: /Locked on Me|Center on Me/i });
    await expect(centerBtn).toBeVisible();
    await centerBtn.click();
    await expect(centerBtn).toBeVisible();
  });

  test('should focus on entity when clicked in the sidebar list', async ({ page }) => {
    await navigateToLiveMap(page);

    // Click on Scott in the entity sidebar
    const scottEntry = page.locator('.glass-panel').getByText('Scott').first();
    await scottEntry.click();

    // Verify map remains interactive and rendered
    await expect(page.getByRole('heading', { name: /Starlet Island Live Radar Map/i })).toBeVisible();
  });
});
