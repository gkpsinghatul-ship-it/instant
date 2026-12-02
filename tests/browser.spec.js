const { chromium } = require('playwright');
(async ()=>{



    const browser=await chromium.launch({        headless: false
})

const context= await browser.newContext();
    const page = await context.newPage();
await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
console.log(await page.title());

 await page.close();

    // 8. Close context
    await context.close();

    // 9. Close browser
    await browser.close();
})