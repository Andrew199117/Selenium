import { Builder, Browser, By, until, WebDriver } from "selenium-webdriver";
import { beforeEach, afterEach, test, expect } from "@jest/globals";

let driver: WebDriver;

beforeEach(async () => {
    driver = await new Builder()
        .forBrowser(Browser.CHROME)
        .build();

    await driver.get('https://www.saucedemo.com/');
}, 30000);

afterEach(async () => {
    await driver.quit();
}, 30000);


// Test 1: Successful login

test('successful login', async () => {

    const username = await driver.wait(
        until.elementLocated(By.id('user-name')), 5000
    );

    await username.sendKeys('standard_user');

    await driver.findElement(By.name('password'))
        .sendKeys('secret_sauce');

    await driver.findElement(By.id('login-button')).click();

    const title = await driver.wait(
        until.elementLocated(By.css('[data-test="title"]')), 5000
    );

    await driver.wait(until.elementIsVisible(title), 5000);

    expect(await title.getText()).toBe('Products');

    expect(await driver.getCurrentUrl())
        .toContain('/inventory.html');

}, 30000);


// Test 2: Unsuccessful login

test('unsuccessful login', async () => {

    await driver.findElement(By.id('user-name'))
        .sendKeys('standard_user');

    await driver.findElement(By.name('password'))
        .sendKeys('wrong_password');

    await driver.findElement(By.id('login-button')).click();

    const error = await driver.wait(
        until.elementLocated(By.css('[data-test="error"]')), 5000
    );

    await driver.wait(until.elementIsVisible(error), 5000);

    expect(await error.isDisplayed()).toBe(true);

    expect(await error.getText()).toContain(
        'Username and password do not match any user in this service'
    );

}, 30000);


// Test 3: Add product to cart

test('add product to cart', async () => {

    await driver.findElement(By.id('user-name'))
        .sendKeys('standard_user');

    await driver.findElement(By.name('password'))
        .sendKeys('secret_sauce');

    await driver.findElement(By.id('login-button')).click();

    const addButton = await driver.wait(
        until.elementLocated(
            By.xpath('//button[@id="add-to-cart-sauce-labs-backpack"]')
        ), 5000
    );

    await driver.wait(until.elementIsVisible(addButton), 5000);

    await addButton.click();

    const cartBadge = await driver.wait(
        until.elementLocated(By.className('shopping_cart_badge')), 5000
    );

    await driver.wait(until.elementIsVisible(cartBadge), 5000);

    expect(await cartBadge.getText()).toBe('1');

    await driver.findElement(
        By.className('shopping_cart_link')
    ).click();

    const product = await driver.wait(
        until.elementLocated(By.className('inventory_item_name')), 5000
    );

    await driver.wait(until.elementIsVisible(product), 5000);

    expect(await product.getText()).toBe('Sauce Labs Backpack');

}, 30000);