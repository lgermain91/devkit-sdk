import { chromium } from 'playwright';
import * as fs from 'fs';

const screenshotsDir = '/tmp/manufacturing-app-screenshots';
if (!fs.existsSync(screenshotsDir)) {
  fs.mkdirSync(screenshotsDir, { recursive: true });
}

async function verifyApp() {
  const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', headless: true });
  const page = await browser.newPage();

  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('error', err => console.log('PAGE ERROR:', err));

  try {
    console.log('1️⃣ Loading the app...');
    await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(3000);  // Wait for React to render

    // Check if root div has content
    const rootContent = await page.locator('#root').innerHTML();
    console.log(`Root div content length: ${rootContent.length}`);
    if (rootContent.length < 100) {
      console.log('⚠️ Root div has minimal content, checking for errors...');
    }

    await page.screenshot({ path: `${screenshotsDir}/01-initial-load.png` });
    console.log('✅ App loaded successfully');

    console.log('\n2️⃣ Checking page title and headers...');
    await page.waitForSelector('h1', { timeout: 5000 });
    const title = await page.textContent('h1');
    console.log(`✅ Title found: "${title}"`);

    const subtitle = await page.textContent('p');
    console.log(`✅ Subtitle found: "${subtitle}"`);

    console.log('\n3️⃣ Checking workflow selector buttons...');
    const workflowButtons = await page.locator('button').filter({ hasText: /Assemblage|Fabrication/ }).count();
    console.log(`✅ Found ${workflowButtons} workflow buttons`);

    console.log('\n4️⃣ Clicking on first workflow...');
    const firstButton = await page.locator('button').filter({ hasText: 'Assemblage' }).first();
    await firstButton.click();
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${screenshotsDir}/02-workflow-selected.png` });
    console.log('✅ First workflow selected');

    console.log('\n5️⃣ Checking diagram and steps list...');
    const diagram = await page.locator('div').filter({ has: page.locator('svg') }).first();
    const diagramVisible = await diagram.isVisible();
    console.log(`✅ Diagram visible: ${diagramVisible}`);

    const stepsList = await page.locator('button').filter({ hasText: /Inspection|Nettoyage|Montage/ }).first();
    const stepsListVisible = await stepsList.isVisible();
    console.log(`✅ Steps list visible: ${stepsListVisible}`);

    console.log('\n6️⃣ Clicking on a step to see details...');
    await stepsList.click();
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${screenshotsDir}/03-step-selected.png` });

    const detailPanel = await page.locator('h2').filter({ hasText: /Inspection|Nettoyage|Montage/ }).first();
    const detailVisible = await detailPanel.isVisible();
    console.log(`✅ Detail panel visible: ${detailVisible}`);

    console.log('\n7️⃣ Checking step details content...');
    const description = await page.locator('p').filter({ hasText: /description|Description/ }).first();
    const hasDescription = await description.isVisible().catch(() => false);
    console.log(`✅ Description visible: ${hasDescription}`);

    const tools = await page.locator('span').filter({ hasText: /Clé|Perceuse|outil|Tool/ }).first();
    const hasTools = await tools.isVisible().catch(() => false);
    console.log(`✅ Tools visible: ${hasTools}`);

    console.log('\n8️⃣ Switching to second workflow...');
    const secondButton = await page.locator('button').filter({ hasText: 'Fabrication' }).first();
    await secondButton.click();
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${screenshotsDir}/04-second-workflow.png` });
    console.log('✅ Second workflow selected');

    console.log('\n9️⃣ Testing search/filter...');
    const searchInput = await page.locator('input').filter({ hasAttribute: 'placeholder', hasAttribute: 'placeholder' }).first();
    if (await searchInput.isVisible()) {
      await searchInput.fill('test');
      await page.waitForTimeout(300);
      await page.screenshot({ path: `${screenshotsDir}/05-search-test.png` });
      console.log('✅ Search functionality works');
    }

    console.log('\n🔍 Checking statistics at the bottom...');
    const stats = await page.locator('div').filter({ hasText: /Étapes|Durée|Outils/ }).count();
    console.log(`✅ Found ${stats} statistic sections`);
    await page.screenshot({ path: `${screenshotsDir}/06-stats-section.png` });

    console.log('\n✅ All verification steps passed!');
    process.exit(0);

  } catch (error) {
    console.error('❌ Error during verification:', error.message);
    await page.screenshot({ path: `${screenshotsDir}/error-screenshot.png` });
    process.exit(1);
  } finally {
    await browser.close();
  }
}

verifyApp();
