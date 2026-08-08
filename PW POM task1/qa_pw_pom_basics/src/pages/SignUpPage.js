import { expect } from '@playwright/test';

export class SignUpPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.getByPlaceholder('Username');
    this.emailInput = page.getByPlaceholder('Email');
    this.passwordInput = page.getByPlaceholder('Password');
    this.signUpButton = page.getByRole('button', { name: 'Sign up' });
    this.errorMessageList = page.getByRole('list').nth(1);
  }

  async navigate() {
    await this.page.goto('https://conduit.mate.academy/user/register');
  }

  async signUp(username, email, password) {
    if (username) await this.usernameInput.fill(username);
    if (email) await this.emailInput.fill(email);
    if (password) await this.passwordInput.fill(password);
    await this.signUpButton.click();
  }

  async assertErrorMessage(expectedText) {
    await expect(this.errorMessageList).toContainText(expectedText);
  }
}