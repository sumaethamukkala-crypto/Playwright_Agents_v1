// spec: test-plans/saucedemo-core-user-operations.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Product Details', () => {
  test('View a product and return to inventory',{tag:['@smoke','@regression']}, async ({ page }) => {
    // 1. Open Sauce Labs Backpack from inventory.
    await page.goto('https://www.saucedemo.com/');
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.getByRole('button', { name: 'View details for Sauce Labs Backpack' }).first().click();

    await expect(page).toHaveURL(/\/inventory-item\.html\?id=4$/);
    await expect(page.getByText('Sauce Labs Backpack', { exact: true })).toBeVisible();
    await expect(page.getByText(/carry\.allTheThings\(\)/)).toBeVisible();
    await expect(page.getByRole('img', { name: 'Sauce Labs Backpack' })).toBeVisible();
    await expect(page.getByText('$29.99', { exact: true })).toBeVisible();
    await expect(page.locator('[name="add-to-cart"]')).toBeVisible();

    // 2. Add the Backpack from details.
    await page.locator('[name="add-to-cart"]').click();
    await expect(page.getByRole('button', { name: 'Remove' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cart, 1 items' })).toContainText('1');

    // 3. Click Back to products.
    await page.getByRole('button', { name: 'Back to products' }).click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.getByRole('button', { name: 'Cart, 1 items' })).toContainText('1');

    // 4. Reopen Backpack and refresh the page.
    await page.getByRole('button', { name: 'View details for Sauce Labs Backpack' }).first().click();
    await page.reload();
    await expect(page.getByText('Sauce Labs Backpack', { exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Remove' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cart, 1 items' })).toContainText('1');
  });
});
