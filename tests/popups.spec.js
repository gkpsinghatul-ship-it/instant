const { test, expect } = require('@playwright/test');

test('Handle alert popup', async ({ page }) => {

    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    // Step 1: Listen for alert
    page.once('dialog', async (dialog) => {

        console.log('Alert message:', dialog.message());

        // Step 3: Click OK
        await dialog.accept();

    });

    // Step 2: Click button
    await page.locator('#alertbtn').click();

});