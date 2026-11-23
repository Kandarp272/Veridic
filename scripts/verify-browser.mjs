import { chromium } from 'playwright';
import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';

const PORT = 3456;
const BASE_URL = `http://localhost:${PORT}`;
const SCREENSHOT_DIR = path.resolve('scripts/screenshots');

if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function waitForServer(url, timeoutMs = 60000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(2000) });
      if (res.ok || res.status === 200 || res.status === 404) {
        return true;
      }
    } catch {
      // ignore connection refused
    }
    await sleep(500);
  }
  throw new Error(`Server failed to start at ${url} within ${timeoutMs}ms`);
}

async function runTests() {
  console.log('--- Starting Next.js Production Server on port', PORT, '---');
  const server = spawn('npx', ['next', 'start', '-p', String(PORT)], {
    stdio: 'pipe',
    shell: true,
  });

  server.stdout.on('data', (d) => process.stdout.write(`[server] ${d}`));
  server.stderr.on('data', (d) => process.stderr.write(`[server-err] ${d}`));

  try {
    await waitForServer(BASE_URL);
    console.log('--- Server is live at', BASE_URL, '---');

    const browser = await chromium.launch({ headless: true });
    const results = {
      measurements: [],
      tabletHeaderFit: null,
      anchors: [],
      keyboardNav: null,
      mobileMenu: null,
      audioSpecimen: null,
    };

    const routes = ['/', '/research', '/privacy'];
    const viewports = [
      { name: 'mobile', width: 375, height: 667 },
      { name: 'tablet', width: 768, height: 1024 },
      { name: 'desktop', width: 1440, height: 900 },
    ];

    // 1. Matrix: routes x viewports x scrollY (0 and 600)
    for (const vp of viewports) {
      for (const route of routes) {
        const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
        await page.goto(`${BASE_URL}${route}`, { waitUntil: 'networkidle' });

        // Scroll 0 measurements
        const scroll0Data = await page.evaluate(() => {
          const header = document.querySelector('header');
          const h1 = document.querySelector('h1');
          const headerRect = header ? header.getBoundingClientRect() : null;
          const h1Rect = h1 ? h1.getBoundingClientRect() : null;
          const overflow = document.documentElement.scrollWidth > window.innerWidth;

          return {
            headerHeight: headerRect ? headerRect.height : null,
            headerBottom: headerRect ? headerRect.bottom : null,
            h1Top: h1Rect ? h1Rect.top : null,
            gapHeaderToH1: (h1Rect && headerRect) ? (h1Rect.top - headerRect.bottom) : null,
            hasHorizontalOverflow: overflow,
            scrollWidth: document.documentElement.scrollWidth,
            innerWidth: window.innerWidth,
          };
        });

        const shot0Path = path.join(SCREENSHOT_DIR, `${vp.name}_${route.replace(/\//g, '_') || 'home'}_scroll0.png`);
        await page.screenshot({ path: shot0Path });

        // Setup CLS listener
        await page.evaluate(() => {
          window.__clsScore = 0;
          try {
            const observer = new PerformanceObserver((entryList) => {
              for (const entry of entryList.getEntries()) {
                if (!entry.hadRecentInput) {
                  window.__clsScore += entry.value;
                }
              }
            });
            observer.observe({ type: 'layout-shift', buffered: true });
          } catch {
            // CLS observer fallback
          }
        });

        // Scroll to 600
        await page.evaluate(() => window.scrollTo({ top: 600, behavior: 'instant' }));
        await sleep(300);

        const scroll600Data = await page.evaluate(() => {
          const header = document.querySelector('header');
          const headerRect = header ? header.getBoundingClientRect() : null;
          const overflow = document.documentElement.scrollWidth > window.innerWidth;
          return {
            headerHeight: headerRect ? headerRect.height : null,
            cls: window.__clsScore || 0,
            hasHorizontalOverflow: overflow,
            scrollWidth: document.documentElement.scrollWidth,
            innerWidth: window.innerWidth,
          };
        });

        const shot600Path = path.join(SCREENSHOT_DIR, `${vp.name}_${route.replace(/\//g, '_') || 'home'}_scroll600.png`);
        await page.screenshot({ path: shot600Path });

        results.measurements.push({
          viewport: vp.name,
          width: vp.width,
          route,
          scroll0: {
            ...scroll0Data,
            screenshot: shot0Path,
          },
          scroll600: {
            ...scroll600Data,
            screenshot: shot600Path,
          },
        });

        await page.close();
      }
    }

    // 2. Item 2: Tablet Header Fit at 768px
    {
      console.log('--- Testing Tablet Header Fit at 768px ---');
      const page = await browser.newPage({ viewport: { width: 768, height: 1024 } });
      await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });

      const fitData = await page.evaluate(() => {
        const header = document.querySelector('header');
        const headerInner = header ? header.querySelector('.mx-auto') : null;
        const logo = header ? header.querySelector('a[href="/"]') : null;
        const nav = header ? header.querySelector('nav') : null;
        const cta = header ? header.querySelector('div.hidden.md\\:block a') : null;
        const details = header ? header.querySelector('details') : null;

        const headerInnerRect = headerInner?.getBoundingClientRect();
        const logoRect = logo?.getBoundingClientRect();
        const navRect = nav?.getBoundingClientRect();
        const ctaRect = cta?.getBoundingClientRect();

        const detailsDisplay = details ? window.getComputedStyle(details).display : 'none';
        const mobileTriggerVisible = detailsDisplay !== 'none' && (details?.getBoundingClientRect().width ?? 0) > 0;
        const ctaDisplay = cta ? window.getComputedStyle(cta).display : 'none';

        const logoNavGap = navRect && logoRect ? (navRect.left - logoRect.right) : null;
        const navCtaGap = ctaRect && navRect ? (ctaRect.left - navRect.right) : null;
        const overlap = (logoNavGap !== null && logoNavGap < 0) || (navCtaGap !== null && navCtaGap < 0);

        return {
          containerWidth: headerInnerRect?.width,
          logoWidth: logoRect?.width,
          navWidth: navRect?.width,
          ctaWidth: ctaRect?.width,
          logoNavGap,
          navCtaGap,
          ctaVisible: ctaDisplay !== 'none',
          mobileTriggerVisible,
          overlap,
          totalContentWidth: (logoRect?.width || 0) + (navRect?.width || 0) + (ctaRect?.width || 0),
        };
      });

      // Also check at 767px (just below md)
      await page.setViewportSize({ width: 767, height: 1024 });
      const belowMdData = await page.evaluate(() => {
        const mobileTrigger = document.querySelector('summary');
        const mobileMenu = document.querySelector('details');
        const mobileTriggerDisplay = mobileTrigger ? window.getComputedStyle(mobileTrigger).display : 'none';
        // Open mobile menu
        if (mobileMenu) mobileMenu.setAttribute('open', '');
        const ctaInMenu = document.querySelector('details a[href="/contact"]');
        return {
          mobileTriggerVisible: mobileTriggerDisplay !== 'none',
          ctaInMobileMenu: Boolean(ctaInMenu),
        };
      });

      results.tabletHeaderFit = {
        at768px: fitData,
        at767px: belowMdData,
      };
      await page.close();
    }

    // 3. Item 3: Anchor Scrolling (/#research and /#principles)
    {
      console.log('--- Testing Anchor Scrolling ---');
      const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

      for (const hash of ['#research', '#principles']) {
        await page.goto(`${BASE_URL}/${hash}`, { waitUntil: 'networkidle' });
        await sleep(500); // allow scroll adjustment

        const anchorData = await page.evaluate((targetHash) => {
          const header = document.querySelector('header');
          const headerRect = header ? header.getBoundingClientRect() : null;
          const target = document.querySelector(targetHash);
          const targetRect = target ? target.getBoundingClientRect() : null;

          return {
            hash: targetHash,
            headerBottom: headerRect ? headerRect.bottom : null,
            targetTop: targetRect ? targetRect.top : null,
            clearanceUnderBar: (targetRect && headerRect) ? (targetRect.top - headerRect.bottom) : null,
          };
        }, hash);

        results.anchors.push(anchorData);
      }
      await page.close();
    }

    // 4. Keyboard Navigation: Tab through nav links
    {
      console.log('--- Testing Keyboard Navigation ---');
      const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
      await page.goto(`${BASE_URL}/research`, { waitUntil: 'networkidle' });

      // Focus first element on page and press Tab until inside nav
      const navLinksInfo = [];
      const navLinksCount = await page.locator('header nav[aria-label="Primary"] a').count();

      for (let i = 0; i < navLinksCount; i++) {
        const link = page.locator('header nav[aria-label="Primary"] a').nth(i);
        await link.focus();
        const info = await page.evaluate(() => {
          const el = document.activeElement;
          const computed = window.getComputedStyle(el);
          return {
            text: el?.textContent?.trim(),
            href: el?.getAttribute('href'),
            ariaCurrent: el?.getAttribute('aria-current'),
            outlineStyle: computed.outlineStyle,
            outlineWidth: computed.outlineWidth,
            outlineColor: computed.outlineColor,
            focusRingVisible: computed.outlineStyle !== 'none' || computed.boxShadow !== 'none',
          };
        });
        navLinksInfo.push(info);
      }

      results.keyboardNav = {
        linksTested: navLinksInfo,
      };
      await page.close();
    }

    // 5. Mobile Menu: Escape closes it and focus returns to trigger
    {
      console.log('--- Testing Mobile Menu Escape Key ---');
      const page = await browser.newPage({ viewport: { width: 375, height: 667 } });
      await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });

      // Click summary to open
      await page.locator('header summary').click();
      await sleep(100);

      const isOpenBefore = await page.evaluate(() => {
        const details = document.querySelector('header details');
        return details ? details.hasAttribute('open') : false;
      });

      // Press Escape
      await page.keyboard.press('Escape');
      await sleep(300); // allow CLOSE_MS (180ms) finishClose animation to complete

      const afterEscape = await page.evaluate(() => {
        const details = document.querySelector('header details');
        const summary = document.querySelector('header summary');
        return {
          isOpen: details ? details.hasAttribute('open') : true,
          focusedTag: document.activeElement?.tagName,
          isFocusOnSummary: document.activeElement === summary,
        };
      });

      results.mobileMenu = {
        isOpenBefore,
        isOpenAfterEscape: afterEscape.isOpen,
        focusReturnedToTrigger: afterEscape.isFocusOnSummary,
      };
      await page.close();
    }

    // 6. Audio Specimen: Visibilitychange suspension/stop
    {
      console.log('--- Testing Audio Specimen Visibilitychange ---');
      const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
      await page.goto(`${BASE_URL}/research`, { waitUntil: 'networkidle' });

      const audioBtn = page.locator('button[aria-label="Classroom audio specimen"]');
      const btnExists = await audioBtn.count() > 0;

      if (btnExists) {
        // Click to play
        await audioBtn.click();
        await sleep(200);

        const playingState = await page.evaluate(() => {
          const btn = document.querySelector('button[aria-label="Classroom audio specimen"]');
          return {
            ariaPressed: btn?.getAttribute('aria-pressed'),
            audioContextState: window.__veridicAudioCtx ? window.__veridicAudioCtx.state : 'untracked',
          };
        });

        // Trigger document.visibilitychange to hidden
        await page.evaluate(() => {
          Object.defineProperty(document, 'hidden', { value: true, configurable: true });
          document.dispatchEvent(new Event('visibilitychange'));
        });
        await sleep(200);

        const stoppedState = await page.evaluate(() => {
          const btn = document.querySelector('button[aria-label="Classroom audio specimen"]');
          return {
            ariaPressed: btn?.getAttribute('aria-pressed'),
            audioContextState: window.__veridicAudioCtx ? window.__veridicAudioCtx.state : 'untracked',
          };
        });

        results.audioSpecimen = {
          buttonFound: true,
          playingState,
          stoppedAfterVisibilityChange: stoppedState,
        };
      } else {
        results.audioSpecimen = { buttonFound: false };
      }
      await page.close();
    }

    await browser.close();

    fs.writeFileSync('scripts/browser-verification-results.json', JSON.stringify(results, null, 2));
    console.log('--- ALL TESTS COMPLETE. Results written to scripts/browser-verification-results.json ---');
  } finally {
    console.log('--- Killing Next.js server ---');
    try {
      const { execSync } = await import('child_process');
      execSync(`taskkill /pid ${server.pid} /f /t`, { stdio: 'ignore' });
    } catch {}
    try {
      server.kill();
    } catch {}
  }
}

runTests().catch((err) => {
  console.error('Test execution failed:', err);
  process.exit(1);
});
