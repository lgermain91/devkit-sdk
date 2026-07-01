import { chromium } from 'playwright';

const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const page = await browser.newPage();

page.on('console', msg => console.log('[Console]', msg.text()));

await page.goto('file:///tmp/test.html');
await page.waitForTimeout(2000);

const root = await page.locator('#root').innerHTML();
console.log('Root HTML:', root);

await browser.close();
