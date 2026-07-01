import { chromium } from 'playwright';

const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const page = await browser.newPage();

page.on('console', msg => console.log('[Console]', msg.text()));

await page.goto('file:///tmp/test-simple.html');

const h1 = await page.locator('h1').textContent();
const root = await page.locator('#root').innerHTML();

console.log('H1:', h1);
console.log('Root:', root);

await browser.close();
