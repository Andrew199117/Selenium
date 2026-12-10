import { Builder, Browser } from "selenium-webdriver";

async function main() {
  const driver = await new Builder().forBrowser(Browser.CHROME).build();
  try {
    await driver.manage().window().maximize();
    await driver.get("https://google.by");
    const title = await driver.getTitle();
    console.log(title);
  } finally {
    await driver.quit();
  }
}

main().catch(console.error);
