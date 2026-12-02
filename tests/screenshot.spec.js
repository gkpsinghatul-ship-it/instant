const { test } = require('@playwright/test');

test('Capture Screenshot', async ({ page }) => {

    await page.goto('https://google.com');

    await page.screenshot({
        path: 'screenshot.png',
        fullPage: true
    });

});