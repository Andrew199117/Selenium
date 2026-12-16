import { Builder, By, until, WebDriver } from 'selenium-webdriver';
import { jest, expect, test, beforeEach, afterEach } from '@jest/globals';

jest.setTimeout(30000);

let driver: WebDriver;

const baseUrl = 'https://the-internet.herokuapp.com';

beforeEach(async () => {
    driver = await new Builder()
        .forBrowser('chrome')
        .build();

    await driver.manage().setTimeouts({ implicit: 0 });
});

afterEach(async () => {
    if (driver) {
        await driver.quit();
    }
});

// 1. Successful login

test('successful login', async () => {
    await driver.get(`${baseUrl}/login`);

    await driver.findElement(By.id('username'))
        .sendKeys('tomsmith');

    await driver.findElement(By.id('password'))
        .sendKeys('SuperSecretPassword!');

    await driver.findElement(By.css('button[type="submit"]'))
        .click();

    const message = await driver.wait(
        until.elementLocated(By.id('flash')),
        10000
    );

    expect(await message.getText())
        .toContain('You logged into a secure area!');
});

// 2. Explicit wait

test('explicit wait', async () => {
    await driver.get(`${baseUrl}/dynamic_loading/1`);

    await driver.findElement(By.css('#start > button'))
        .click();

    const finish = await driver.wait(
        until.elementLocated(By.css('#finish h4')),
        10000
    );

    await driver.wait(
        until.elementIsVisible(finish),
        10000
    );

    expect(await finish.getText()).toBe('Hello World!');
});

// 3. Implicit wait

test('implicit test', async () => {
    await driver.manage().setTimeouts({
        implicit: 10000
    });

    try {
        await driver.get(`${baseUrl}/dynamic_loading/2`);

        await driver.findElement(By.css('#start > button'))
            .click();

        const finallyText = await driver
            .findElement(By.css('#finish h4'))
            .getText();

        expect(finallyText).toBe('Hello World!');

    } finally {
        await driver.manage().setTimeouts({
            implicit: 0
        });
    }
});

// 4. Cookies

test('get cookie', async () => {
    await driver.get('https://www.selenium.dev');

    await driver.manage().addCookie({
        name: 'username',
        value: 'student'
    });

    const cookie = await driver.manage()
        .getCookie('username');

    console.log(cookie);

    expect(cookie?.name).toBe('username');
    expect(cookie?.value).toBe('student');

    await driver.manage().deleteAllCookies();

    const cookies = await driver.manage().getCookies();

    console.log(cookies);

    expect(cookies).toHaveLength(0);
});

// 5. Drag and drop

test('drag&drop', async () => {
    await driver.get(`${baseUrl}/drag_and_drop`);

    const columnA = await driver.findElement(
        By.id('column-a')
    );

    const columnB = await driver.findElement(
        By.id('column-b')
    );

    await driver.executeScript(`
        const source = arguments[0];
        const target = arguments[1];
        const dataTransfer = new DataTransfer();

        source.dispatchEvent(new DragEvent('dragstart', {
            bubbles: true,
            cancelable: true,
            dataTransfer
        }));

        target.dispatchEvent(new DragEvent('dragenter', {
            bubbles: true,
            cancelable: true,
            dataTransfer
        }));

        target.dispatchEvent(new DragEvent('dragover', {
            bubbles: true,
            cancelable: true,
            dataTransfer
        }));

        target.dispatchEvent(new DragEvent('drop', {
            bubbles: true,
            cancelable: true,
            dataTransfer
        }));

        source.dispatchEvent(new DragEvent('dragend', {
            bubbles: true,
            cancelable: true,
            dataTransfer
        }));
    `, columnA, columnB);

    expect(await columnA.getText()).toBe('B');
    expect(await columnB.getText()).toBe('A');
});

// 6. Hover

test('hover', async () => {
    await driver.get(`${baseUrl}/hovers`);

    const figure = await driver.findElement(
        By.css('.figure')
    );

    await driver.actions()
        .move({ origin: figure })
        .perform();

    const caption = await figure.findElement(
        By.css('.figcaption')
    );

    await driver.wait(
        until.elementIsVisible(caption),
        10000
    );

    expect(await caption.isDisplayed()).toBe(true);

    expect(await caption.getText())
        .toContain('name: user1');
});

// 7. Frame

test.only('frame', async () => {
    await driver.get(`${baseUrl}/iframe`);

    const frame = await driver.wait(
        until.elementLocated(By.id('mce_0_ifr')),
        10000
    );

    await driver.switchTo().frame(frame);

    try {
        const editor = await driver.wait(
            until.elementLocated(By.id('tinymce')),
            10000
        );

        await driver.wait(
            until.elementIsVisible(editor),
            10000
        );

        await editor.clear();
        await editor.click();
        await editor.sendKeys('Test');

        await driver.wait(
            until.elementTextIs(editor, 'Test'),
            5000
        );

        const editorText = await editor.getText();

        expect(editorText).toBe('Test');

    } finally {
        await driver.switchTo().defaultContent();
    }

    const h3 = await driver.findElement(By.css('h3'));

    expect(await h3.isDisplayed()).toBe(true);
});




