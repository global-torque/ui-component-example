import { expect, test } from '@playwright/test';

test.describe('mock-only Tahoe UI data', () => {
  test('dashboard renders display-ready mock metrics, funds, and transactions', async ({
    page,
  }, testInfo) => {
    await page.goto('/dashboard');

    await expect(page.getByRole('heading', { name: 'Fund manager overview' })).toBeVisible();
    await expect(page.getByText('$42.8M')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Tahoe Growth Fund I' })).toBeVisible();
    await expect(page.getByText('78% subscribed')).toBeVisible();
    await expect(page.getByText('Aurora Capital Desk')).toBeVisible();
    await expect(page.getByText('$250,000')).toBeVisible();
    await expect(page.getByText('Jun 18, 2026')).toBeVisible();

    await page.screenshot({
      path: testInfo.outputPath(`dashboard-${testInfo.project.name}.png`),
      fullPage: true,
    });
  });

  test('investors route renders mock rows and filtered pipeline data', async ({ page }, testInfo) => {
    await page.goto('/dashboard/investors');

    await expect(page.getByRole('heading', { name: 'Investor pipeline' })).toBeVisible();
    await expect(page.getByText('Northstar Family Office')).toBeVisible();
    await expect(page.getByText('$1.2M')).toBeVisible();
    await expect(page.getByText('Subscription confirmed Jun 18, 2026')).toBeVisible();

    await page.getByLabel('Search investors').fill('Blue Harbor');
    await expect(page.getByText('Blue Harbor Trust')).toBeVisible();
    await expect(page.getByText('$420,000')).toBeVisible();
    await expect(page.getByText('Northstar Family Office')).not.toBeVisible();

    await page.getByRole('button', { name: 'Pipeline' }).click();
    await expect(page.getByRole('heading', { name: 'Pending documents' })).toBeVisible();
    await expect(page.getByText('Collect signed documents')).toBeVisible();

    await page.screenshot({
      path: testInfo.outputPath(`investors-${testInfo.project.name}.png`),
      fullPage: true,
    });
  });
});
