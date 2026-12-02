const { test, expect } = require('@playwright/test');

test('Dropdown Testing', async ({ page }) => {

    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    const dropdown = page.locator('#dropdown-class-example');

    // Select by visible text
    await dropdown.selectOption({ label: 'Option1' });

    // Select by value
    
    await dropdown.selectOption('Option2');

    // Verify selected value
    await expect(dropdown).toHaveValue('option2');

});