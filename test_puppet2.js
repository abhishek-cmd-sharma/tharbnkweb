const puppeteer = require('puppeteer');
(async () => {
    try {
        const browser = await puppeteer.launch();
        const page = await browser.newPage();
        page.on('console', msg => console.log('PAGE LOG:', msg.text()));
        page.on('pageerror', err => console.log('PAGE ERROR:', err.message));
        await page.goto('http://localhost:3002', {waitUntil: 'networkidle2'});
        const bodyText = await page.evaluate(() => document.body.innerText);
        console.log("BODY TEXT:\n", bodyText);
        await browser.close();
    } catch (e) {
        console.error(e);
    }
})();
