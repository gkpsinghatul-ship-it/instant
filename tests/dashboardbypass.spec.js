import { test, expect } from '@playwright/test';

test('Verify Dashboard Without Login', async ({ page }) => {

    await page.goto('https://infraqa.instant-transport.com/');

    await expect(page).toHaveURL(/analytics/);

});