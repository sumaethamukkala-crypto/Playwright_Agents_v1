// spec: test-plans/saucedemo-core-user-operations.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Cart Management', () => {
  test('Add, review, update, and remove cart items',{tag:['@e2e','@sanity','@regression']}, async ({ page }) => {
    // 1. Log in and add Sauce Labs Backpack.
    await page.goto('https://www.saucedemo.com/');
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.getByRole('button', { name: 'Add to cart' }).first().click();

    await expect(page.getByRole('button', { name: 'Cart, 1 items' })).toContainText('1');
    await expect(page.getByRole('button', { name: 'Remove' }).first()).toBeVisible();

    // 2. Open the cart.
    await page.getByRole('button', { name: 'Cart, 1 items' }).click();
    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(page.getByText('Sauce Labs Backpack', { exact: true })).toBeVisible();
    await expect(page.getByText('$29.99', { exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Continue Shopping' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Checkout' })).toBeVisible();

    // 3. Add a second product, return to cart, and remove Backpack.
    await page.getByRole('button', { name: 'Continue Shopping' }).click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    await page.getByRole('button', { name: 'Cart, 2 items' }).click();

    await expect(page.getByText('Sauce Labs Bike Light', { exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'Remove' }).first().click();
    await expect(page.getByText('Sauce Labs Backpack', { exact: true })).not.toBeVisible();
    await expect(page.getByText('Sauce Labs Bike Light', { exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cart, 1 items' })).toContainText('1');

    // 4. Click Continue Shopping.
    await page.getByRole('button', { name: 'Continue Shopping' }).click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.getByRole('button', { name: 'Add to cart' }).first()).toBeVisible();
    await expect(page.getByRole('button', { name: 'Remove' })).toBeVisible();
  });
});
