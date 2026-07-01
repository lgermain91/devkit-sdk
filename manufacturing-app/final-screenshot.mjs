import { chromium } from 'playwright';

const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const page = await browser.newPage();

await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
await page.waitForTimeout(1000);
await page.screenshot({ path: '/tmp/manufacturing-app-final.png', fullPage: true });

console.log('Screenshot saved to /tmp/manufacturing-app-final.png');
await browser.close();
