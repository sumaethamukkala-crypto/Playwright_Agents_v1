// spec: test-plans/saucedemo-core-user-operations.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Product Discovery', () => {
  test('Browse and sort the inventory', async ({ page }) => {
    // 1. Log in as standard_user and wait for inventory.
    await page.goto('https://www.saucedemo.com/');
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.locator('.inventory_item')).toHaveCount(6);
    await expect(page.getByRole('combobox', { name: 'Sort products' })).toHaveValue('az');
    await expect(page.locator('.inventory_item_name')).toContainText([
      'Sauce Labs Backpack',
      'Sauce Labs Bike Light',
      'Sauce Labs Bolt T-Shirt',
      'Sauce Labs Fleece Jacket',
      'Sauce Labs Onesie',
      'Test.allTheThings() T-Shirt (Red)',
    ]);

    // 2. Choose Name (Z to A), Price (low to high), and Price (high to low).
    const sort = page.getByRole('combobox', { name: 'Sort products' });
    await sort.selectOption('za');
    await expect(page.locator('.inventory_item_name').first()).toHaveText('Test.allTheThings() T-Shirt (Red)');

    await sort.selectOption('lohi');
    await expect(page.locator('.inventory_item_price').first()).toHaveText('$7.99');

    await sort.selectOption('hilo');
    await expect(page.locator('.inventory_item_price').first()).toHaveText('$49.99');

    // 3. Reset to Name (A to Z).
    await sort.selectOption('az');
    await expect(page.locator('.inventory_item_name').first()).toHaveText('Sauce Labs Backpack');
  });
});
