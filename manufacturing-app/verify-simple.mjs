import { chromium } from 'playwright';

async function test() {
  const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
  const page = await browser.newPage();

  page.on('console', msg => {
    if (msg.type() !== 'log') {
      console.log(`[${msg.type().toUpperCase()}] ${msg.text()}`);
    }
  });

  page.on('response', res => {
    if (!res.ok() && !res.url().includes('sourcemap')) {
      console.log(`[${res.status()}] ${res.url()}`);
    }
  });

  await page.goto('http://localhost:5173/', { waitUntil: 'domcontentloaded' });
  
  // Wait longer for React
  await page.waitForTimeout(3000);
  
  // Try to find ANY content
  const body = await page.locator('body').innerHTML();
  console.log('Body length:', body.length);
  console.log('Root div:', await page.locator('#root').innerHTML());
  
  // Check for errors in React
  const errors = await page.evaluate(() => window.__REACT_ERROR);
  if (errors) console.log('React errors:', errors);
  
  await page.screenshot({ path: '/tmp/screenshot.png' });
  await browser.close();
}

test().catch(e => {
  console.error('Test failed:', e.message);
  process.exit(1);
});
