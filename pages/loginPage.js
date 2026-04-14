class LoginPage {
  constructor(page, getElement) {
    this.page = page;
    this.getElement = getElement;
  }

  // 🔹 Actions
  async enterUsername(username) {
    await this.page.getByLabel('Username').fill(username);
  }

  async enterPassword(password) {
    await this.page.getByLabel('Password').fill(password);
  }

  async clickLogin() {
    const loginBtn = await this.getElement(this.page, 'login', '#login-btn');
    await loginBtn.click();
  }

  // 🔹 Validations
  async isLoginSuccess() {
    return this.page.url().includes('/secure');
  }

  async isErrorVisible() {
    return await this.page.locator('#flash').isVisible();
  }
}

module.exports = { LoginPage };