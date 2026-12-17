# SauceDemo Core User Operations Test Plan

## Application Overview

Test plan based on live exploration of https://www.saucedemo.com, covering login, inventory discovery, product details, cart management, checkout, and logout.

## Test Scenarios

### 1. Authentication

**Seed:** `tests/seed.spec.ts`

#### 1.1. Login, logout, and invalid login

**File:** `tests/saucedemo/authentication.spec.ts`

**Steps:**
  1. Navigate fresh to https://www.saucedemo.com/.
    - expect: The Swag Labs login page is displayed.
    - expect: Username, Password, and Login controls are visible.
  2. Enter standard_user and secret_sauce, then click Login.
    - expect: The app opens /inventory.html.
    - expect: The Products heading and inventory items are visible.
  3. Open the menu and click Logout.
    - expect: The app returns to the login page.
    - expect: A browser Back action does not expose an authenticated inventory session.
  4. Try locked_out_user with secret_sauce.
    - expect: A locked-out-user error is displayed.
    - expect: Inventory is not displayed.
  5. Submit with empty fields and with only one field populated.
    - expect: Required-field or missing-credential validation is displayed.
    - expect: The app stays on the login page.

### 2. Product Discovery

**Seed:** `tests/seed.spec.ts`

#### 2.1. Browse and sort the inventory

**File:** `tests/saucedemo/product-discovery.spec.ts`

**Steps:**
  1. Log in as standard_user and wait for inventory.
    - expect: Six products are listed.
    - expect: Name (A to Z) is the default sort.
    - expect: Each product shows name, description, price, and cart control.
  2. Choose Name (Z to A), Price (low to high), and Price (high to low).
    - expect: The list updates to each corresponding sort order.
    - expect: The inventory remains complete and usable.
  3. Reset to Name (A to Z).
    - expect: Products return to ascending alphabetical order.

### 3. Product Details

**Seed:** `tests/seed.spec.ts`

#### 3.1. View a product and return to inventory

**File:** `tests/saucedemo/product-details.spec.ts`

**Steps:**
  1. Open Sauce Labs Backpack from inventory.
    - expect: The app opens /inventory-item.html?id=4.
    - expect: Name, description, image, $29.99 price, and Add to cart are shown.
  2. Add the Backpack from details.
    - expect: Cart badge becomes 1.
    - expect: The control changes to Remove.
  3. Click Back to products.
    - expect: The app returns to /inventory.html.
    - expect: Backpack remains in cart state.
  4. Reopen Backpack and refresh the page.
    - expect: The same details remain visible.
    - expect: Cart state remains 1.

### 4. Cart Management

**Seed:** `tests/seed.spec.ts`

#### 4.1. Add, review, update, and remove cart items

**File:** `tests/saucedemo/cart-management.spec.ts`

**Steps:**
  1. Log in and add Sauce Labs Backpack.
    - expect: Cart badge becomes 1.
    - expect: Backpack changes to Remove.
  2. Open the cart.
    - expect: /cart.html is displayed.
    - expect: Backpack appears once with quantity 1 and $29.99.
    - expect: Continue Shopping and Checkout are visible.
  3. Add a second product, return to cart, and remove Backpack.
    - expect: The second product remains in the cart.
    - expect: Backpack is removed.
    - expect: The badge reflects 1 item.
  4. Click Continue Shopping.
    - expect: Inventory is restored.
    - expect: Removed Backpack has Add to cart.
    - expect: The remaining item stays in cart state.

### 5. Checkout

**Seed:** `tests/seed.spec.ts`

#### 5.1. Complete checkout and validate required fields

**File:** `tests/saucedemo/checkout.spec.ts`

**Steps:**
  1. Add Sauce Labs Backpack, open the cart, and click Checkout.
    - expect: /checkout-step-one.html opens.
    - expect: First Name, Last Name, Zip/Postal Code, Cancel, and Continue are visible.
  2. Click Continue with empty fields.
    - expect: Required First Name validation is displayed.
    - expect: The app stays on the information step.
  3. Enter Alex, Tester, and 10001, then Continue.
    - expect: /checkout-step-two.html opens.
    - expect: Overview shows item total $29.99, tax $2.40, and total $32.39.
    - expect: Payment is SauceCard #31337 and shipping is Free Pony Express Delivery.
  4. Click Finish.
    - expect: Thank you for your order! is displayed.
    - expect: Back Home is available.
  5. Click Back Home.
    - expect: /inventory.html opens.
    - expect: The cart is empty.
  6. Repeat checkout and click Cancel on the information or overview page.
    - expect: The app leaves checkout without submitting.
    - expect: Cart state remains as it was before cancellation.
