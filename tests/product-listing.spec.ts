import { test, expect } from '../support/fixtures';
import testData from '../testdata/test-data.json';

test('User logs in with valid credentials and is redirected to Inventory page', { tag: ["@functional","@regression","@P0","@login-success-redirect-inventory"] }, async ({ page, loginPage, inventoryPage }) => {
  await test.step('Open — Navigate to login page', async () => {
    await page.goto('/');
  });
  await test.step('Fill — Enter username', async () => {
    await loginPage.fillUserName(testData.userLogsInWithValidCredentialsAndIsRedirectedToInventoryPage.enterUsername);
  });
  await test.step('Fill — Enter password', async () => {
    await loginPage.fillPassword(testData.userLogsInWithValidCredentialsAndIsRedirectedToInventoryPage.enterPassword);
  });
  await test.step('Click — Click login button', async () => {
    await loginPage.clickLoginButton();
  });
  await test.step('Assert visible — Verify Inventory page is displayed', async () => {
    await inventoryPage.expectProductsVisible();
  });
});


test('User views all products with name, price, description, and image', { tag: ["@functional","@regression","@P0","@view-product-list-details"] }, async ({ page, loginPage, inventoryPage }) => {
  await test.step('Open — Navigate to login page', async () => {
    await page.goto('/');
    await expect(page).not.toHaveTitle(/404|Error|Not Found/i);
  });
  await test.step('Fill — Enter username', async () => {
    await loginPage.fillUserName(testData.userViewsAllProductsWithNamePriceDescriptionAndImage.enterUsername);
  });
  await test.step('Fill — Enter password', async () => {
    await loginPage.fillPassword(testData.userViewsAllProductsWithNamePriceDescriptionAndImage.enterPassword);
  });
  await test.step('Click — Click login button', async () => {
    await loginPage.clickLoginButton();
  });
  await test.step('Assert visible — Verify product name is visible', async () => {
    await inventoryPage.expectSauceLabsBackpackVisible();
    await inventoryPage.expectSauceLabsBikeLightVisible();
    await inventoryPage.expectSauceLabsBoltTShirtVisible();
    await inventoryPage.expectSauceLabsFleeceJacketVisible();
    await inventoryPage.expectSauceLabsOnesieVisible();
    await inventoryPage.expectTestAllTheThingsTShirtRedVisible();
  });
  await test.step('Assert visible — Verify product price is visible', async () => {

    await inventoryPage.expectAVisible('.inventory_item_price');
  });
  await test.step('Assert visible — Verify product description is visible', async () => {

    await inventoryPage.expectAVisible('.inventory_item_desc');
  });
  await test.step('Assert visible — Verify product image is visible', async () => {
    await inventoryPage.expectItem4ImgVisible();
    await inventoryPage.expectItem0ImgVisible();
    await inventoryPage.expectItem1ImgVisible();
    await inventoryPage.expectItem5ImgVisible();
    await inventoryPage.expectItem2ImgVisible();
    await inventoryPage.expectItem3ImgVisible();
  });
});


test('User adds product to cart and cart icon updates', { tag: ["@functional","@regression","@P0","@add-to-cart-updates-cart-icon"] }, async ({ page, loginPage, inventoryPage }) => {
  await test.step('Open — Navigate to login page', async () => {
    await page.goto('/');
    await expect(page).not.toHaveTitle(/404|Error|Not Found/i);
  });
  await test.step('Fill — Enter username', async () => {
    await loginPage.fillUserName(testData.userAddsProductToCartAndCartIconUpdates.enterUsername);
  });
  await test.step('Fill — Enter password', async () => {
    await loginPage.fillPassword(testData.userAddsProductToCartAndCartIconUpdates.enterPassword);
  });
  await test.step('Click — Click login button', async () => {
    await loginPage.clickLoginButton();
  });
  await test.step('Click — Click Add to Cart for Sauce Labs Backpack', async () => {
    await inventoryPage.clickAddToCartSauceLabsBackpack();
  });
  await test.step('Assert text — Verify cart icon shows 1 item', async () => {
    await inventoryPage.expectProductsText('1');
  });
  await test.step('Assert text — Verify Add to Cart button changed to Remove', async () => {
    await inventoryPage.expectRemoveSauceLabsBackpackText('Remove');
  });
});


test('User removes product from cart and cart icon updates', { tag: ["@functional","@regression","@P0","@remove-from-cart-updates-cart-icon"] }, async ({ page, loginPage, inventoryPage }) => {
  await test.step('Open — Navigate to login page', async () => {
    await page.goto('/');
    await expect(page).not.toHaveTitle(/404|Error|Not Found/i);
  });
  await test.step('Fill — Enter username', async () => {
    await loginPage.fillUserName(testData.userRemovesProductFromCartAndCartIconUpdates.enterUsername);
  });
  await test.step('Fill — Enter password', async () => {
    await loginPage.fillPassword(testData.userRemovesProductFromCartAndCartIconUpdates.enterPassword);
  });
  await test.step('Click — Click login button', async () => {
    await loginPage.clickLoginButton();
  });
  await test.step('Click — Click Add to Cart for Sauce Labs Backpack', async () => {
    await inventoryPage.clickAddToCartSauceLabsBackpack();
  });
  await test.step('Click — Click Remove for Sauce Labs Backpack', async () => {
    await inventoryPage.clickRemoveSauceLabsBackpack();
  });
  await test.step('Assert hidden — Verify cart icon badge is hidden', async () => {
    await inventoryPage.expectRemoveSauceLabsBackpackVisible();
    await inventoryPage.expectAddToCartSauceLabsBackpackVisible();
    await inventoryPage.expectAddToCartSauceLabsBackpackEnabled();
    await inventoryPage.expectAddToCartSauceLabsBackpackText('Add to cart');
    await inventoryPage.expectAddToCartSauceLabsBackpackContainsText('Add to cart');
    await inventoryPage.expectAddToCartSauceLabsBackpackVisible();

    await inventoryPage.expectAHidden();
  });
});


test('E2E: User logs in, adds product to cart, and verifies cart count', { tag: ["@e2e","@regression","@P0","@e2e-login-add-to-cart-checkout"] }, async ({ page, loginPage, inventoryPage, cartPage }) => {
  await test.step('Open — Navigate to login page', async () => {
    await page.goto('/');
  });
  await test.step('Fill — Enter username', async () => {
    await loginPage.fillUserName(testData.e2eUserLogsInAddsProductToCartAndVerifiesCartCount.enterUsername);
  });
  await test.step('Fill — Enter password', async () => {
    await loginPage.fillPassword(testData.e2eUserLogsInAddsProductToCartAndVerifiesCartCount.enterPassword);
  });
  await test.step('Click — Click login button', async () => {
    await loginPage.clickLoginButton();
  });
  await test.step('Click — Click Add to Cart for Sauce Labs Backpack', async () => {
    await inventoryPage.clickAddToCartSauceLabsBackpack();
  });
  await test.step('Click — Click cart icon', async () => {
    await inventoryPage.clickA();
  });
  await test.step('Assert visible — Verify Sauce Labs Backpack is in the cart', async () => {
    await cartPage.expectSauceLabsBackpackVisible();
  });
});
