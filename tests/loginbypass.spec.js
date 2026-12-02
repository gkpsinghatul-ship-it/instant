const { test, expect } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');

test('Verify Login', async ({ page }) => {

    await page.goto('https://infraqa.instant-transport.com/auth/login');

    // Enter email
    await page.locator("//input[@name='email']")
        .fill('atul.singh@instanttransport.in');

    // Enter password
    await page.locator("//input[@name='password']")
        .fill('Admin@1234');

    // Click on Login button
    await page.locator("//button[@type='submit']").click();

    // Verify dashboard URL
    await expect(page).toHaveURL(/analytics/);
    const authFile = path.resolve(__dirname, '../playwright/.auth/user.json');
    fs.mkdirSync(path.dirname(authFile), { recursive: true });

    await page.context().storageState({
        path: authFile,
    });

});

