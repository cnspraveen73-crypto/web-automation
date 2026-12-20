const { test, expect } = require('@playwright/test');

test.describe('OrangeHRM My Info', () => {
  test('updates the employee first name and nationality', async ({ page }) => {
    await page.goto(
      'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
    );

    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/\/web\/index\.php\/dashboard\/index$/);

    await page.getByRole('link', { name: 'My Info' }).click();
    await expect(page).toHaveURL(/\/web\/index\.php\/pim\/viewPersonalDetails\/empNumber\/\d+$/);

    const personalDetailsForm = page
      .locator('form')
      .filter({ has: page.locator('input[name="firstName"]') });

    const firstNameField = personalDetailsForm.locator(
      'input[name="firstName"]',
    );

    await firstNameField.click();
    await firstNameField.press('ControlOrMeta+A');
    await firstNameField.pressSequentially('Swamy');
    await firstNameField.press('Tab');

    const nationalityField = personalDetailsForm
      .locator('.oxd-input-group')
      .filter({ hasText: 'Nationality' });

    const nationalitySelect = nationalityField.locator('.oxd-select-text');

    await nationalitySelect.click();
    await page.getByRole('option', { name: 'Indian', exact: true }).click();

    await personalDetailsForm
      .getByRole('button', { name: 'Save', exact: true })
      .click();

    await expect(firstNameField).toHaveValue('Swamy');
    await expect(nationalitySelect).toContainText('Indian');
  });
});
