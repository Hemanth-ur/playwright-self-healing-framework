const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/loginPage');
const { getElement } = require('../utils/elementHelper');
const { updateStatus } = require('../framework/reporting/reportManager');

const baseURL = 'https://the-internet.herokuapp.com/login';

test.describe('🔐 Login Feature - POM', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto(baseURL);
  });

  async function runTest(testName, testFn) {
    const loginPage = new LoginPage(page, getElement);

    try {
      await testFn(loginPage);
      updateStatus('passed');
    } catch (err) {
      updateStatus('failed');
      throw err;
    }
  }



  test('✅ Valid Login', async ({ page }) => {
    const loginPage = new LoginPage(page, getElement);

    try {
      await loginPage.enterUsername('tomsmith');
      await loginPage.enterPassword('SuperSecretPassword!');
      await loginPage.clickLogin();

      expect(await loginPage.isLoginSuccess()).toBeTruthy();

      updateStatus('passed');
    } catch (err) {
      updateStatus('failed');
      throw err;
    }
  });


  test('❌ Invalid Login', async ({ page }) => {
    const loginPage = new LoginPage(page, getElement);

    try {
      await loginPage.enterUsername('wrongUser');
      await loginPage.enterPassword('wrongPass');
      await loginPage.clickLogin();

      expect(await loginPage.isErrorVisible()).toBeTruthy();

      updateStatus('passed');
    } catch (err) {
      updateStatus('failed');
      throw err;
    }
  });




  const testData = [
    { user: 'tomsmith', pass: 'WrongPassword!' },
    { user: 'wrongUser', pass: 'SuperSecretPassword!' },
    { user: '@@@###', pass: '123456' },
    { user: '', pass: '' }
  ];

  test.describe('🔁 Data Driven - POM', () => {

    testData.forEach(({ user, pass }) => {

      test(`❌ Invalid Login for ${user}`, async ({ page }) => {
        const loginPage = new LoginPage(page, getElement);

        try {

          await loginPage.enterUsername(user);
          await loginPage.enterPassword(pass);
          await loginPage.clickLogin();

          expect(await loginPage.isErrorVisible()).toBeTruthy();

          updateStatus('passed');
        } catch (err) {
          updateStatus('failed');
          throw err;
        }
      });

    });

  });
});