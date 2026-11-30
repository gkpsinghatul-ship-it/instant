const { expect } = require('@playwright/test');
const { DashboardPageLocators } = require('./locators/DashboardPageLocators');

class DashboardPage {
    constructor(page) {
        this.page = page;
        this.profileMenu = page.locator(DashboardPageLocators.profileMenu);
        this.logoutLink = page.getByText(DashboardPageLocators.logoutLink, { exact: true });
    }

    async verifyOpened() {
        await expect(this.page).toHaveURL(/analytics/);
    }

    async logout() {
        await this.profileMenu.click();
        await expect(this.logoutLink).toBeVisible();
        await this.logoutLink.click();
    }
}

module.exports = { DashboardPage };
