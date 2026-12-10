import { Builder, Browser, By, until, WebDriver } from "selenium-webdriver";
import { beforeAll, afterAll, test, expect } from "@jest/globals";

let driver: WebDriver;

beforeAll(async () => {
  driver = await new Builder().forBrowser(Browser.CHROME).build();
}, 30000);

afterAll(async () => {
  await driver.quit();
});

test("successful login", async () => {
  await driver.get("https://www.saucedemo.com/");

  await driver.findElement(By.id("user-name")).sendKeys("standard_user");

  await driver.findElement(By.id("password")).sendKeys("secret_sauce");

  await driver.findElement(By.id("login-button")).click();

  await driver.wait(until.urlContains("/inventory.html"), 5000);

  const currentURL = await driver.getCurrentUrl();
  expect(currentURL).toContain("/inventory.html");

  const title = await driver
    .findElement(By.css('[data-test="title"]'))
    .getText();

  expect(title).toBe("Products");
}, 15000);

test("explicit wait", async () => {
  await driver.get("https://the-internet.herokuapp.com/dynamic_loading/1");

  await driver.findElement(By.css("#start > button")).click();

  const loader = await driver.findElement(By.id("loading"));

  await driver.wait(until.elementIsNotVisible(loader), 10000);

  const finish = await driver.findElement(By.id("finish"));

  await driver.wait(until.elementIsVisible(finish), 5000);

  const finallyText = await finish.getText();

  expect(finallyText).toBe("Hello World!");
}, 30000);
