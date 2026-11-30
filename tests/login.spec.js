const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { DashboardPage } = require('../pages/DashboardPage');

test('Login and logout Test', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginPage.open();
    await loginPage.login(
        'atul.singh@instanttransport.in',
        'Admin@1234'
    );

    await dashboardPage.verifyOpened();
    await dashboardPage.logout();
});