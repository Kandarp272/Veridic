import { chromium } from 'playwright';

async function measure() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 768, height: 1024 } });
  await page.goto('http://localhost:3456/', { waitUntil: 'networkidle' });
  const data = await page.evaluate(() => {
    const header = document.querySelector('header');
    const inner = header.querySelector('.mx-auto');
    const logo = header.querySelector('a[href="/"]');
    const nav = header.querySelector('nav');
    const cta = header.querySelector('div.hidden.md\\:block a');
    const details = header.querySelector('details');
    return {
      innerWidth: inner.getBoundingClientRect().width,
      innerLeft: inner.getBoundingClientRect().left,
      innerRight: inner.getBoundingClientRect().right,
      logo: logo.getBoundingClientRect(),
      nav: nav.getBoundingClientRect(),
      cta: cta ? cta.getBoundingClientRect() : null,
      detailsDisplay: window.getComputedStyle(details).display,
      detailsRect: details.getBoundingClientRect(),
    };
  });
  console.log(JSON.stringify(data, null, 2));
  await browser.close();
}

measure();
