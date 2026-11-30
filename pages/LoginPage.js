const { expect } = require('@playwright/test');
const { LoginPageLocators } = require('./locators/LoginPageLocators');

class LoginPage {
    constructor(page) {
        this.page = page;
        this.usernameInput = page.locator(LoginPageLocators.usernameInput);
        this.passwordInput = page.locator(LoginPageLocators.passwordInput);
        this.submitButton = page.locator(LoginPageLocators.submitButton);
    }

    async open() {
        await this.page.goto('https://infraqa.instant-transport.com/auth/login');
    }

    async login(username, password) {
        await expect(this.usernameInput).toBeVisible();
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.submitButton.click();
    }
}

module.exports = { LoginPage };
