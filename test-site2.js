const { chromium } = require('playwright');

async function testSite() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  page.on('console', (msg) => {
    console.log(`CONSOLE [${msg.type()}]: ${msg.text()}`);
  });

  page.on('pageerror', (error) => {
    console.log(`PAGE ERROR: ${error.message}`);
  });

  page.on('requestfailed', (request) => {
    console.log(`REQUEST FAILED: ${request.url()} - ${request.failure()?.errorText}`);
  });

  page.on('response', (response) => {
    if (response.status() >= 400) {
      console.log(`RESPONSE ${response.status()}: ${response.url()}`);
    }
  });

  try {
    console.log('Navigating to http://localhost:3028/pt/...');
    const response = await page.goto('http://localhost:3028/pt/', {
      waitUntil: 'domcontentloaded',
      timeout: 180000,
    });
    console.log(`Response status: ${response?.status()}`);
    console.log(`Page title: ${await page.title()}`);
    const content = await page.content();
    console.log(`Page content length: ${content.length}`);
    if (content.length < 10000) {
      console.log('Page content:', content.substring(0, 3000));
    }
  } catch (error) {
    console.error('Error:', error.message);
  }

  await browser.close();
}

testSite();
