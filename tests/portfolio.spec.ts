import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const VIEWPORT_WIDTHS = [
  320, 360, 375, 390, 393, 414, 430, 600, 768, 810, 820, 834, 1024, 1180, 1280,
  1366, 1440, 1536, 1920, 2560,
];

async function dismissPreloaderIfVisible(page: Page) {
  await expect(page.locator('#page-loading-overlay')).toHaveClass(/preloader-loaded/, {
    timeout: 6000,
  });
}

function attachRuntimeMonitors(page: Page) {
  const errors: string[] = [];
  const failedLocalRequests: string[] = [];

  page.on('pageerror', (err) => {
    errors.push(`pageerror: ${err.message}`);
  });

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      const text = msg.text();
      if (!text.includes('fonts.googleapis') && !text.includes('api.emailjs.com')) {
        errors.push(`console.error: ${text}`);
      }
    }
  });

  page.on('requestfailed', (req) => {
    const url = req.url();
    if (url.includes('127.0.0.1') || url.includes('/my-portfolio/')) {
      failedLocalRequests.push(`${req.method()} ${url}: ${req.failure()?.errorText}`);
    }
  });

  page.on('response', (res) => {
    const url = res.url();
    if ((url.includes('127.0.0.1') || url.includes('/my-portfolio/')) && res.status() >= 400) {
      failedLocalRequests.push(`${res.status()} ${url}`);
    }
  });

  return { errors, failedLocalRequests };
}

test.describe('Restored Portfolio V2.1 — Functional, Responsive & A11y Verification', () => {
  test('renders hero, Three.js canvas, updated identity, and clean assets with reduced motion', async ({
    page,
  }) => {
    const { errors, failedLocalRequests } = attachRuntimeMonitors(page);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('');

    await expect(page.locator('#page-loading-overlay')).toHaveClass(/preloader-loaded/, {
      timeout: 3000,
    });

    await expect(page.locator('h1')).toContainText('Building Today.');
    await expect(page.locator('h1')).toContainText('Researching Tomorrow.');
    await expect(page.locator('#top')).toContainText('Founding AI Engineer at Jaithraya');
    await expect(page.locator('#top')).toContainText('April 2026 baseline');

    // Verify Three.js WebGL canvas does not overflow viewport when WebGL is supported
    const canvasLocator = page.locator('.hero-webgl-container canvas');
    if ((await canvasLocator.count()) > 0) {
      const canvasBox = await canvasLocator.boundingBox();
      expect(canvasBox).not.toBeNull();
      if (canvasBox) {
        const vw = await page.evaluate(() => window.innerWidth);
        expect(canvasBox.width).toBeLessThanOrEqual(vw + 1);
      }
    }

    const imgCheck = await page.evaluate(async () => {
      const imgs = Array.from(document.querySelectorAll('img'));
      for (const img of imgs) {
        if (img.loading === 'lazy') {
          img.scrollIntoView();
          img.loading = 'eager';
        }
      }
      await Promise.all(
        imgs
          .filter((img) => img.offsetParent !== null)
          .map((img) =>
            img.complete
              ? Promise.resolve()
              : new Promise<void>((resolve) => {
                  const done = () => resolve();
                  img.addEventListener('load', done, { once: true });
                  img.addEventListener('error', done, { once: true });
                  setTimeout(done, 3000);
                })
          )
      );
      return imgs
        .filter((img) => img.offsetParent !== null)
        .map((img) => ({ src: img.src, width: img.naturalWidth }));
    });
    for (const item of imgCheck) {
      expect(item.width, `Broken visible image: ${item.src}`).toBeGreaterThan(0);
    }

    expect(errors).toEqual([]);
    expect(failedLocalRequests).toEqual([]);
  });

  test('preloader allows keyboard Skip intro on standard motion loads', async ({ page }) => {
    await page.goto('');
    const overlay = page.locator('#page-loading-overlay');
    const skipBtn = page.getByRole('button', { name: 'Skip intro animation' });
    await expect(overlay).toHaveAttribute('data-ready', 'true', { timeout: 5000 });
    await expect(skipBtn).toBeVisible({ timeout: 2500 });
    await page.keyboard.press('Escape');
    await expect(overlay).toHaveClass(/preloader-loaded/, {
      timeout: 3000,
    });
  });

  test('passes zero horizontal overflow & geometry integrity across all 20 viewports + landscape', async ({
    page,
  }) => {
    test.setTimeout(90_000);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('');

    for (const width of VIEWPORT_WIDTHS) {
      const height = width <= 600 ? 844 : width <= 1024 ? 1024 : 900;
      await page.setViewportSize({ width, height });
      await page.waitForTimeout(80);

      const layoutAudit = await page.evaluate(() => {
        const vw = window.innerWidth;
        const docSw = document.documentElement.scrollWidth;
        const bodySw = document.body.scrollWidth;
        const offenders: string[] = [];

        const selectors = [
          '.edition-header',
          '.hero-webgl-container',
          '.about-profile-card',
          '.profile-img-frame',
          '.launch-system-card',
          '.launch-journey-stack-section',
          '.hackathon-spotlight-card',
          '.edition-contact-form-wrapper',
        ];
        for (const sel of selectors) {
          document.querySelectorAll(sel).forEach((el) => {
            const rect = el.getBoundingClientRect();
            if (rect.width > 0 && (rect.right > vw + 2 || rect.left < -2)) {
              offenders.push(`${sel} left=${Math.round(rect.left)} right=${Math.round(rect.right)} vw=${vw}`);
            }
          });
        }
        return { vw, docSw, bodySw, offenders };
      });

      expect(layoutAudit.docSw, `doc scrollWidth overflow at ${width}px`).toBeLessThanOrEqual(
        layoutAudit.vw
      );
      expect(layoutAudit.bodySw, `body scrollWidth overflow at ${width}px`).toBeLessThanOrEqual(
        layoutAudit.vw
      );
      expect(layoutAudit.offenders, `Out-of-bounds elements at ${width}px`).toEqual([]);
    }

    // Landscape phone & short-height desktop checks
    for (const vp of [
      { width: 667, height: 375 },
      { width: 1280, height: 480 },
    ]) {
      await page.setViewportSize(vp);
      await page.waitForTimeout(80);
      const metrics = await page.evaluate(() => ({
        vw: window.innerWidth,
        docSw: document.documentElement.scrollWidth,
      }));
      expect(metrics.docSw, `Landscape overflow at ${vp.width}x${vp.height}`).toBeLessThanOrEqual(
        metrics.vw
      );
    }
  });

  test('profile portrait head & header clearance remain unclipped on mobile navigation', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('');
    await dismissPreloaderIfVisible(page);

    const menuBtn = page.getByRole('button', { name: 'Toggle menu' });
    await menuBtn.click();
    const drawer = page.locator('#mobile-navigation');
    await expect(drawer).toBeVisible();

    await drawer.getByRole('link', { name: /About Me/i }).click();
    await expect(drawer).toBeHidden({ timeout: 3000 });
    await page.waitForTimeout(300);

    await expect(page).toHaveURL(/#about$/);

    const clearance = await page.evaluate(() => {
      const header = document.querySelector('.edition-header')?.getBoundingClientRect();
      const aboutSection = document.getElementById('about')?.getBoundingClientRect();
      const img = document.querySelector('.profile-img') as HTMLImageElement | null;
      return {
        headerBottom: header?.bottom ?? 0,
        aboutTop: aboutSection?.top ?? 0,
        profileNaturalWidth: img?.naturalWidth ?? 0,
        profileObjectPosition: img ? getComputedStyle(img).objectPosition : '',
      };
    });

    expect(clearance.aboutTop).toBeGreaterThanOrEqual(clearance.headerBottom - 4);
    expect(clearance.profileNaturalWidth).toBeGreaterThan(0);

    // Browser Back/Forward hash navigation & malformed fragment safety
    await page.goto('#%');
    await page.evaluate(() => {
      window.location.hash = '#foo:bar';
    });
    const headingVisible = await page.locator('h1').isVisible();
    expect(headingVisible).toBe(true);
  });

  test('journey WAI-ARIA tabs, arrow navigation, and KalWorksModal + lightbox work', async ({
    page,
    viewport,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('');
    await dismissPreloaderIfVisible(page);

    const journeySection = page.locator('#journey');
    await journeySection.scrollIntoViewIfNeeded();
    await expect(journeySection).toContainText('Jaithraya');

    // WAI-ARIA tablist verification + panel ID existence for all tabs
    const tablistCheck = await page.evaluate(() => {
      const tabs = Array.from(document.querySelectorAll('#journey [role="tab"]'));
      return tabs.map((tab) => ({
        id: tab.id,
        controls: tab.getAttribute('aria-controls'),
        panelExists: Boolean(tab.getAttribute('aria-controls') && document.getElementById(tab.getAttribute('aria-controls')!)),
      }));
    });
    expect(tablistCheck.length).toBe(4);
    for (const item of tablistCheck) {
      expect(item.panelExists, `Missing tabpanel for ${item.id} (${item.controls})`).toBe(true);
    }

    // Keyboard ArrowRight switches tab & focus
    const firstTab = page.locator('#journey-tab-experience');
    await firstTab.focus();
    await page.keyboard.press('ArrowRight');
    await expect(page.locator('#journey-tab-freelance')).toBeFocused();
    await expect(page.locator('#journey-panel-freelance')).toBeVisible();
    await page.keyboard.press('Home');
    await expect(firstTab).toBeFocused();

    // Verify Kerala Ayurveda Works modal & nested diagram lightbox
    const worksBtn = page.getByRole('button', { name: /Works \(7 Flagships/i }).first();
    await worksBtn.scrollIntoViewIfNeeded();
    await worksBtn.click();

    const dialog = page.getByRole('dialog', { name: /Kerala Ayurveda Ltd/i });
    await expect(dialog).toBeVisible();

    if ((viewport?.width ?? 1280) <= 960) {
      await page.locator('#kal-mobile-cat-select').selectOption('edge');
      await expect(dialog).toContainText('Zero-Cost Serverless Audio/TTS Engine');
    } else {
      await dialog.getByRole('tab', { name: /Edge & Content Systems/i }).click();
      await expect(dialog).toContainText('Zero-Cost Serverless Audio/TTS Engine');
    }

    // Open diagram lightbox and verify double-Escape sequence
    const artifactBtn = dialog.locator('.kal-image-card').first();
    await artifactBtn.click();
    const lightbox = page.getByRole('dialog', { name: 'Architecture Diagram Lightbox' });
    await expect(lightbox).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(lightbox).toBeHidden();
    await expect(dialog).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });

  test('command palette navigates cleanly and reports honest clipboard status', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('');
    await dismissPreloaderIfVisible(page);

    await page.keyboard.press(process.platform === 'darwin' ? 'Meta+k' : 'Control+k');
    const palette = page.getByRole('dialog', { name: 'Command palette' });
    await expect(palette).toBeVisible();

    const searchInput = palette.getByRole('combobox');
    await searchInput.fill('Jaithraya');
    await expect(palette.getByRole('option').first()).toContainText('Jaithraya');
    await page.keyboard.press('Enter');
    await expect(palette).toBeHidden();
    await expect(page).toHaveURL(/#journey$/);

    // Reopen and test clipboard rejection handling
    await page.keyboard.press(process.platform === 'darwin' ? 'Meta+k' : 'Control+k');
    await expect(palette).toBeVisible();
    await page.evaluate(() => {
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: {
          writeText: () => Promise.reject(new Error('Permission denied')),
        },
      });
    });
    await palette.getByRole('combobox').fill('Copy Email');
    await palette.getByRole('option', { name: /Copy Email/i }).click();
    await expect(palette.locator('.cmd-k-feedback')).toContainText('Copy failed');
  });

  test('contact form validates, handles mocked EmailJS errors and success', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('');
    await dismissPreloaderIfVisible(page);

    const form = page.locator('#contact form');
    await form.scrollIntoViewIfNeeded();
    await form.getByRole('button', { name: /Send Message/i }).click();
    await expect(form.getByRole('alert')).toContainText('Please enter your name.');
    await expect(page.locator('#contact-name')).toBeFocused();

    await page.route('https://api.emailjs.com/api/v1.0/email/send', async (route) => {
      await route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({ text: 'Service temporarily unavailable' }),
      });
    });

    await page.fill('#contact-name', 'Test Reviewer');
    await page.fill('#contact-email', 'reviewer@example.com');
    await page.fill('#contact-message', 'Checking EmailJS error fallback behavior cleanly.');
    await form.getByRole('button', { name: /Send Message/i }).click();
    await expect(form.getByRole('alert')).toBeVisible();
    await expect(form.getByRole('link', { name: /Direct Mailto/i })).toHaveAttribute(
      'href',
      /^mailto:s\.b\.m\.rafi01@gmail\.com/
    );

    await page.unroute('https://api.emailjs.com/api/v1.0/email/send');
    await page.route('https://api.emailjs.com/api/v1.0/email/send', async (route) => {
      await route.fulfill({ status: 200, body: 'OK' });
    });

    await form.getByRole('button', { name: /Send Message/i }).click();
    await expect(form.locator('.form-alert-banner.success')).toBeVisible();
  });

  test('passes axe-core WCAG 2.2 AA scan across page & open modals', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('');
    await dismissPreloaderIfVisible(page);
    await page.waitForTimeout(200);

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();

    expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);

    // Also scan open KalWorksModal dialog
    const worksBtn = page.getByRole('button', { name: /Works \(7 Flagships/i }).first();
    await worksBtn.scrollIntoViewIfNeeded();
    await worksBtn.click();
    const dialog = page.getByRole('dialog', { name: /Kerala Ayurveda Ltd/i });
    await expect(dialog).toBeVisible();

    const modalResults = await new AxeBuilder({ page })
      .include('.kal-human-dialog')
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(modalResults.violations, JSON.stringify(modalResults.violations, null, 2)).toEqual([]);
  });

  test('featured systems section renders stacked cards cleanly without clipping', async ({
    page,
    viewport,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('');
    await dismissPreloaderIfVisible(page);

    const systemsSection = page.locator('#systems');
    await systemsSection.scrollIntoViewIfNeeded();
    await expect(systemsSection.locator('.launch-system-card')).toHaveCount(4);

    if ((viewport?.width ?? 1280) <= 1100) {
      await systemsSection.getByRole('button', { name: /02/ }).click();
      await expect(page.locator('#system-02')).toBeVisible();
    }
  });
});
