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
    const reason = req.failure()?.errorText;
    if (reason === 'net::ERR_ABORTED') return;
    if (url.includes('127.0.0.1') || url.includes('/my-portfolio/')) {
      failedLocalRequests.push(`${req.method()} ${url}: ${reason}`);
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

test.describe('Restored Portfolio V2.1 - Functional, Responsive & A11y Verification', () => {
  test('renders hero, Three.js canvas, updated identity, and clean assets with reduced motion', async ({
    page,
  }) => {
    const { errors, failedLocalRequests } = attachRuntimeMonitors(page);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('');

    await expect(page.locator('#page-loading-overlay')).toHaveClass(/preloader-loaded/, {
      timeout: 3000,
    });

    await expect(page).toHaveTitle('Shaik Balaji Mahammad Rafi (Rafi S.B.M.) | Founding AI Engineer');
    await expect(page.locator('h1')).toContainText('Building Today.');
    await expect(page.locator('h1')).toContainText('Researching Tomorrow.');
    await expect(page.locator('#top')).toContainText('Shaik Balaji Mahammad Rafi');
    await expect(page.locator('#top')).toContainText('Rafi S.B.M.');
    await expect(page.locator('#top')).toContainText('Founding AI Engineer at Jaithraya');

    const canonicalLinks = page.locator('link[rel="canonical"]');
    await expect(canonicalLinks).toHaveCount(1);
    const canonicalHref = await canonicalLinks.getAttribute('href');
    expect(canonicalHref).toMatch(/^https:\/\/rafisbm\.com\/?$/);
    const ogUrl = await page.locator('meta[property="og:url"]').getAttribute('content');
    expect(ogUrl).toMatch(/^https:\/\/rafisbm\.com\/?$/);
    const robotsContent = await page.locator('meta[name="robots"]').getAttribute('content');
    expect(robotsContent).not.toContain('noindex');

    const jsonLdRaw = await page.locator('head script[type="application/ld+json"]').first().textContent();
    const jsonLd = JSON.parse(jsonLdRaw || '{}');
    expect(jsonLd['@type']).toBe('Person');
    expect(jsonLd['@id']).toBe('https://rafisbm.com/#person');
    expect(jsonLd.name).toBe('Shaik Balaji Mahammad Rafi');
    expect(jsonLd.alternateName).toEqual(expect.arrayContaining(['Rafi S.B.M.', 'Rafi SBM', 'S.B.M. Rafi']));
    expect(jsonLd.sameAs).toEqual(
      expect.arrayContaining([
        'https://www.linkedin.com/in/rafi-s-b-m/',
        'https://in.linkedin.com/in/rafi-s-b-m',
        'https://www.youtube.com/@sbmtech2389',
        'https://github.com/Rafi-SBM',
      ])
    );

    const renderedHtml = await page.evaluate(() => document.documentElement.outerHTML);
    expect(renderedHtml).not.toContain('http://rafisbm.com');

    await expect(page.locator('#top .hero-focus-pillars')).toBeVisible();

    await expect(page.locator('#faq')).not.toContainText(
      'Clear answers covering background, distributed systems work at Jaithraya'
    );
    await expect(page.locator('#faq')).toContainText('What are you working on right now?');
    await expect(page.locator('#faq')).toContainText('Why digital immortality and connectomics?');
    await expect(page.locator('#faq')).toContainText('Which projects represent your engineering work best?');
    await expect(page.locator('#faq')).toContainText('What is your background and engineering mindset?');
    await expect(page.locator('#faq')).toContainText('Where can I reach you or look through your work?');
    await expect(page.locator('#faq')).toContainText('contact via below form');
    await expect(page.locator('#hackathons')).not.toContainText(
      'From breaking Guinness World Records with Google Cloud'
    );

    const faqFirstBtn = page.locator('#faq-q-1');
    const faqFifthBtn = page.locator('#faq-q-5');
    await expect(faqFirstBtn).toHaveAttribute('aria-expanded', 'true');
    await expect(faqFifthBtn).toHaveAttribute('aria-expanded', 'false');
    await faqFifthBtn.scrollIntoViewIfNeeded();
    await faqFifthBtn.click();
    await expect(faqFifthBtn).toHaveAttribute('aria-expanded', 'true');
    await expect(faqFirstBtn).toHaveAttribute('aria-expanded', 'false');

    await expect(page.locator('#faq a[href="mailto:s.b.m.rafi01@gmail.com"]')).toBeVisible();
    for (const url of [
      'https://www.linkedin.com/in/rafi-s-b-m/',
      'https://github.com/Rafi-SBM',
      'https://www.youtube.com/@sbmtech2389',
    ]) {
      const profileLink = page.locator(`#faq a[href="${url}"]`);
      await expect(profileLink).toBeVisible();
      await expect(profileLink).toHaveAttribute('target', '_blank');
      await expect(profileLink).toHaveAttribute('rel', /noopener/);
    }

    // Verify Light Mode toggle & persistence across reload cleanly
    const themeBtn = page.getByRole('button', { name: /Switch to light mode/i });
    await themeBtn.click();
    await expect(page.locator('html')).toHaveClass(/light/);
    await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#f8fafc');
    await page.reload({ waitUntil: 'networkidle' });
    await expect(page.locator('html')).toHaveClass(/light/);
    await page.getByRole('button', { name: /Switch to dark mode/i }).click();
    await expect(page.locator('html')).toHaveClass(/dark/);
    await dismissPreloaderIfVisible(page);

    const sectionOrderOk = await page.evaluate(() => {
      const faq = document.getElementById('faq');
      const contact = document.getElementById('contact');
      if (!faq || !contact) return false;
      return faq.compareDocumentPosition(contact) === Node.DOCUMENT_POSITION_FOLLOWING;
    });
    expect(sectionOrderOk).toBe(true);

    // Verify mission icons sit horizontally beside their titles
    const missionIconNextToTitle = await page.evaluate(() => {
      const row = document.querySelector('.mission-card-header-row');
      if (!row) return false;
      const icon = row.querySelector('.mission-card-icon')?.getBoundingClientRect();
      const title = row.querySelector('.mission-card-title')?.getBoundingClientRect();
      if (!icon || !title) return false;
      return icon.right <= title.left + 4 && Math.abs(icon.top - title.top) < 36;
    });
    expect(missionIconNextToTitle).toBe(true);

    // Verify Tier 01 & Tier 02 carousels: single horizontal row on >768px, 2 projects per column on <=768px
    const carouselLayoutOk = await page.evaluate(() => {
      const checkTwoPerColumnCarousel = (trackSel: string, itemSel: string) => {
        const track = document.querySelector(trackSel);
        const cards = Array.from(document.querySelectorAll(itemSel));
        if (!track || cards.length < 3) return false;
        const r0 = cards[0].getBoundingClientRect();
        const r1 = cards[1].getBoundingClientRect();
        const r2 = cards[2].getBoundingClientRect();
        return (
          track.scrollWidth > track.clientWidth &&
          r1.top >= r0.bottom - 2 &&
          Math.abs(r0.left - r1.left) < 4 &&
          r2.left >= r0.right - 2 &&
          Math.abs(r2.top - r0.top) < 8
        );
      };

      if (window.innerWidth <= 768) {
        return (
          checkTwoPerColumnCarousel('.flagship-carousel-track', '.flagship-carousel-item') &&
          checkTwoPerColumnCarousel('.tools-grid', '.tools-grid > .tool-card, .tools-grid > .holographic-card-wrapper')
        );
      }

      const cards = Array.from(document.querySelectorAll('.flagship-carousel-item'));
      if (cards.length < 2) return false;
      const r0 = cards[0].getBoundingClientRect();
      const r1 = cards[1].getBoundingClientRect();
      return Math.abs(r0.top - r1.top) < 8 && r1.left > r0.left;
    });
    expect(carouselLayoutOk).toBe(true);

    // Verify desktop FeaturedSystemsStack header clears the fixed header cleanly
    const isWide = await page.evaluate(() => window.innerWidth >= 1100);
    if (isWide) {
      await page.evaluate(() => document.getElementById('systems')?.scrollIntoView());
      await page.waitForTimeout(200);
      const headerClears = await page.evaluate(() => {
        const nav = document.querySelector('.edition-header')?.getBoundingClientRect();
        const sysHdr = document.querySelector('.launch-systems-header')?.getBoundingClientRect();
        if (!nav || !sysHdr) return false;
        return sysHdr.top >= nav.bottom - 2;
      });
      expect(headerClears).toBe(true);
    }

    for (const endpoint of ['llms.txt', 'robots.txt', 'sitemap.xml']) {
      const res = await page.request.get(endpoint);
      expect(res.status(), `${endpoint} returned non-200`).toBe(200);
      const body = await res.text();
      expect(body).not.toContain('http://rafisbm.com');
      expect(body).toContain('https://rafisbm.com');
    }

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

  test('preloader dismisses cleanly via Escape without showing Skip intro button', async ({ page }) => {
    await page.goto('');
    const overlay = page.locator('#page-loading-overlay');
    const skipBtn = page.getByRole('button', { name: 'Skip intro animation' });
    await expect(overlay).toHaveAttribute('data-ready', 'true', { timeout: 5000 });
    await expect(skipBtn).toHaveCount(0);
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
    await expect(page).toHaveURL(/\/projects\/jaithraya\/$/);

    // Navigate back home via command palette and test clipboard rejection handling
    await page.keyboard.press(process.platform === 'darwin' ? 'Meta+k' : 'Control+k');
    await expect(palette).toBeVisible();
    await palette.getByRole('combobox').fill('Professional Journey');
    await expect(palette.getByRole('option').first()).toContainText('Professional Journey');
    await page.keyboard.press('Enter');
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

    // Close modal & scan full Light Mode theme contrast/semantics
    await page.keyboard.press('Escape');
    await page.getByRole('button', { name: /Switch to light mode/i }).click();
    await expect(page.locator('html')).toHaveClass(/light/);
    await page.waitForTimeout(150);
    const lightResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(lightResults.violations, JSON.stringify(lightResults.violations, null, 2)).toEqual([]);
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
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      await page.goto('');
      await page.locator('#page-loading-overlay[data-ready="true"]').waitFor({ state: 'attached' });
      await page.keyboard.press('Escape');
      await dismissPreloaderIfVisible(page);

      const sysBoxCheck = await page.evaluate(() => {
        const cards = Array.from(document.querySelectorAll<HTMLElement>('#systems .launch-system-card'));
        const missionCards = Array.from(document.querySelectorAll<HTMLElement>('#mission .mission-card-wrap'));
        const capCards = Array.from(document.querySelectorAll<HTMLElement>('#capabilities .capability-col'));
        const journeyCards = Array.from(document.querySelectorAll<HTMLElement>('#journey .launch-lemonade-compact-row'));
        const checkStack = (els: HTMLElement[]) =>
          els.length >= 2 &&
          els.every((el, idx) => {
            const cs = getComputedStyle(el);
            return (
              cs.position === 'sticky' &&
              parseFloat(el.style.getPropertyValue('--stack-top')) > 0 &&
              Number(cs.zIndex) === idx + 1
            );
          });
        return {
          systems: checkStack(cards),
          mission: checkStack(missionCards),
          capabilities: checkStack(capCards),
          journey: checkStack(journeyCards),
        };
      });
      expect(sysBoxCheck.systems).toBe(true);
      expect(sysBoxCheck.mission).toBe(true);
      expect(sysBoxCheck.capabilities).toBe(true);
      expect(sysBoxCheck.journey).toBe(true);

      await systemsSection.getByRole('button', { name: /02/ }).click();
      await page.waitForTimeout(450);
      await expect(page.locator('#system-02')).toBeVisible();

      const swCheck = await page.evaluate(() => ({
        vw: window.innerWidth,
        sw: document.documentElement.scrollWidth,
      }));
      expect(swCheck.sw).toBeLessThanOrEqual(swCheck.vw);
    } else {
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      await page.setViewportSize({ width: 1280, height: 760 });
      await page.goto('');
      await page.locator('#page-loading-overlay[data-ready="true"]').waitFor({ state: 'attached' });
      await page.keyboard.press('Escape');
      await dismissPreloaderIfVisible(page);
      await page.evaluate(() => {
        const el = document.getElementById('systems');
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({ top: top + 200, behavior: 'instant' });
        }
      });
      await page.waitForTimeout(300);
      const buttonsUnclipped = await page.evaluate(() => {
        const cards = Array.from(document.querySelectorAll('#systems .launch-system-card'));
        return cards.every((card) => {
          const cr = card.getBoundingClientRect();
          const left = card.querySelector('.launch-card-left')?.getBoundingClientRect();
          const btn = card.querySelector('.launch-primary-btn')?.getBoundingClientRect();
          const pills = Array.from(card.querySelectorAll('.launch-tech-pill')).map((p) => p.getBoundingClientRect());
          if (!btn || !left || pills.length === 0) return false;
          const pillsFit = pills.every((pr) => pr.bottom <= cr.bottom - 2 && pr.bottom <= left.bottom + 2);
          return btn.bottom <= cr.bottom - 2 && pillsFit;
        });
      });
      expect(buttonsUnclipped).toBe(true);

      await page.evaluate(() => {
        const el = document.getElementById('journey');
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({ top: top + 120, behavior: 'instant' });
        }
      });
      await page.waitForTimeout(300);
      for (const trackName of ['Work Experience', 'Freelancing', 'Leadership', 'Learnings from Mentors']) {
        await page.locator('#journey').getByRole('tab', { name: new RegExp(trackName) }).click();
        await page.waitForTimeout(250);
        const journeyUnclipped = await page.evaluate(() => {
          const vh = window.innerHeight;
          const panel = Array.from(document.querySelectorAll('#journey [role="tabpanel"]')).find(
            (el) => !(el as HTMLElement).hidden,
          );
          if (!panel) return false;
          const details = panel.querySelector('.launch-details-card') as HTMLElement | null;
          const meta = panel.querySelector('.launch-meta-col') as HTMLElement | null;
          if (!details || !meta) return false;
          const dr = details.getBoundingClientRect();
          const mr = meta.getBoundingClientRect();
          return dr.bottom <= vh - 2 && mr.bottom <= vh - 2 && details.scrollHeight <= details.clientHeight + 2;
        });
        expect(journeyUnclipped, `${trackName} clipped at 1280x760`).toBe(true);
      }
    }
  });

  test('navigates curated 3-tier projects, case studies, Research Lab, and Journal cleanly', async ({
    page,
  }) => {
    const { errors, failedLocalRequests } = attachRuntimeMonitors(page);
    await page.emulateMedia({ reducedMotion: 'reduce' });

    // 1. Directory filtering & search
    await page.goto('projects/', { waitUntil: 'networkidle' });
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://rafisbm.com/projects/');
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', 'https://rafisbm.com/projects/');
    await expect(page.locator('meta[name="robots"]')).not.toHaveAttribute('content', /noindex/);
    await expect(page.locator('h1')).toContainText('Flagship Systems');
    await expect(page.locator('body')).not.toContainText('Fleet Management');

    await page.getByRole('tab', { name: /Engineering Gallery/i }).click();
    await page.getByRole('button', { name: 'Developer Tools' }).click();
    await expect(page.getByRole('heading', { name: 'PySan' })).toBeVisible();

    const searchInput = page.getByRole('searchbox', { name: 'Search curated projects' });
    await searchInput.fill('Memo');
    await expect(page.getByRole('heading', { name: 'Memo no Sekai' })).toBeVisible();

    // Verify mobile width overflow & axe on /projects/
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(100);
    const projOverflow = await page.evaluate(() => ({
      vw: window.innerWidth,
      sw: document.documentElement.scrollWidth,
    }));
    expect(projOverflow.sw).toBeLessThanOrEqual(projOverflow.vw);

    const projectsAxe = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(projectsAxe.violations, JSON.stringify(projectsAxe.violations, null, 2)).toEqual([]);

    // 2. Flagship Case Study (/projects/jaithraya/ & /projects/prakul/)
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('projects/jaithraya/', { waitUntil: 'networkidle' });
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://rafisbm.com/projects/jaithraya/');
    await expect(page.locator('h1')).toContainText('Jaithraya');
    await expect(page.locator('body')).toContainText('MY ROLE & CONTRIBUTIONS');
    await expect(page.locator('body')).toContainText('TECHNICAL ARCHITECTURE');
    const jImg = page.locator('.case-image-shell img').first();
    await jImg.scrollIntoViewIfNeeded();
    await expect(jImg).toBeVisible();
    expect(await jImg.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);

    await page.goto('projects/prakul/', { waitUntil: 'networkidle' });
    await expect(page.locator('h1')).toContainText('PraKul');
    await expect(page.locator('body')).toContainText('Sole Software Engineer');
    await expect(page.locator('body')).toContainText('Prasanna Kulkarni');
    const pImg = page.locator('.case-image-shell img').first();
    await pImg.scrollIntoViewIfNeeded();
    await expect(pImg).toBeVisible();
    expect(await pImg.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);

    // 3. Research Lab (/research/)
    await page.goto('research/', { waitUntil: 'networkidle' });
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://rafisbm.com/research/');
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', 'https://rafisbm.com/research/');
    await expect(page.locator('meta[name="robots"]')).not.toHaveAttribute('content', /noindex/);
    await expect(page.locator('h1')).toContainText('Versioned Connectomes');
    await expect(page.locator('body')).toContainText('FlyWire');
    await page.getByRole('button', { name: 'PROPOSED', exact: true }).click();

    // Measured result, its evidence links, and the citation
    const result = page.locator('#result');
    await expect(result).toContainText('68.8%');
    await expect(result.getByRole('img')).toHaveCount(2);
    await expect(result.getByRole('link', { name: 'Results file (JSON)' })).toHaveAttribute(
      'href',
      /flywire-agent\/releases\/download\/v[\d.]+\/version_drift_630_783\.json$/
    );
    await expect(page.locator('#cite')).toContainText('@software{rafi2026flywireagent');
    await page.getByRole('button', { name: 'COMPLETED', exact: true }).click();
    await expect(page.locator('.experiment-log-card')).toHaveCount(1);
    await expect(page.locator('.experiment-log-card')).toContainText('EXP-003');

    await page.setViewportSize({ width: 320, height: 700 });
    await page.waitForTimeout(100);
    const researchOverflow = await page.evaluate(() => ({
      vw: window.innerWidth,
      sw: document.documentElement.scrollWidth,
    }));
    expect(researchOverflow.sw).toBeLessThanOrEqual(researchOverflow.vw);

    const researchAxe = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(researchAxe.violations, JSON.stringify(researchAxe.violations, null, 2)).toEqual([]);

    // 4. Research Journal (/journal/ + article page + Charter v1.0)
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('journal/', { waitUntil: 'networkidle' });
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://rafisbm.com/journal/');
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', 'https://rafisbm.com/journal/');
    await expect(page.locator('meta[name="robots"]')).not.toHaveAttribute('content', /noindex/);
    await expect(page.locator('h1')).toContainText('Research Journal');
    await expect(page.locator('body')).toContainText('Nine Limitations');

    // Expand & collapse compact Topics bar
    const moreTopicsBtn = page.getByRole('button', { name: /\+\d+ topics/i });
    await expect(moreTopicsBtn).toBeVisible();
    await moreTopicsBtn.click();
    await expect(page.getByRole('button', { name: 'Fewer topics' })).toBeVisible();
    await page.getByRole('button', { name: 'Failure & Lessons' }).click();
    await expect(page.getByRole('heading', { name: /Failure Note/i })).toBeVisible();

    await page.goto('journal/digital-immortality-lifelong-mission-and-research-charter/', {
      waitUntil: 'networkidle',
    });
    await expect(page.locator('h1')).toContainText('Digital Immortality');
    await expect(page.locator('body')).toContainText('Limitation 9 - Long-Term Digital Survival and Governance');

    await page.goto('journal/old-neuron-ids-flywire-630-783/', { waitUntil: 'networkidle' });
    await expect(page.locator('h1')).toContainText('Old Neuron IDs');
    await expect(page.locator('.data-table').first()).toContainText('Mapped IDs');
    const noteAxe = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(noteAxe.violations, JSON.stringify(noteAxe.violations, null, 2)).toEqual([]);

    await page.goto('journal/why-versioned-connectomes-break-circuit-pipelines/', { waitUntil: 'networkidle' });
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://rafisbm.com/journal/why-versioned-connectomes-break-circuit-pipelines/'
    );
    await expect(page.locator('h1')).toContainText('Versioned Connectomes');
    const journalAxe = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(journalAxe.violations, JSON.stringify(journalAxe.violations, null, 2)).toEqual([]);

    expect(errors).toEqual([]);
    expect(failedLocalRequests).toEqual([]);
  });

  test('validates all 8 new curated projects, tiers, cross-links, images, and responsive layout', async ({
    page,
  }) => {
    test.setTimeout(90_000);
    const { errors, failedLocalRequests } = attachRuntimeMonitors(page);
    await page.emulateMedia({ reducedMotion: 'reduce' });

    await page.goto('projects/', { waitUntil: 'networkidle' });
    await expect(page.getByRole('tab', { name: /All \(29\)/i })).toBeVisible();
    await expect(page.getByRole('tab', { name: /Flagship Case Studies \(8\)/i })).toBeVisible();
    await expect(page.getByRole('tab', { name: /Engineering Gallery \(15\)/i })).toBeVisible();
    await expect(page.getByRole('tab', { name: /Archive \(6\)/i })).toBeVisible();

    const pageHtml = await page.content();
    expect(pageHtml).not.toContain('REpo-01');
    expect(pageHtml).not.toContain('REpo-02');
    expect(pageHtml).not.toContain('192.168.32.150');

    const newRoutes = [
      { slug: 'contextforge', heading: 'ContextForge', snippet: 'Public Research Project' },
      { slug: 'project-aether', heading: 'Project Aether', snippet: '73 #[test]' },
      { slug: 'loadforge-ai', heading: 'LoadForge AI', snippet: '45 pytest' },
      { slug: 'universal-browser-search-api', heading: 'Universal Search & Browser API', snippet: '47.94 RPS' },
      { slug: 'four-in-a-row', heading: '4-in-a-Row', snippet: 'Gorilla WebSocket' },
      { slug: 'aurascribe', heading: 'AuraScribe', snippet: 'Semaphore(2)' },
      { slug: 'project-raseed', heading: 'Project Raseed', snippet: 'Team Mugiwara no Ichimi' },
      { slug: 'dilsedaan', heading: 'DilSeDaan', snippet: 'chainId: 1337' },
    ];

    for (const item of newRoutes) {
      await page.setViewportSize({ width: 1280, height: 900 });
      await page.goto(`projects/${item.slug}/`, { waitUntil: 'networkidle' });
      await expect(page.locator('h1')).toContainText(item.heading);
      await expect(page.locator('body')).toContainText(item.snippet);

      const imgs = page.locator('.case-image-shell img');
      const count = await imgs.count();
      expect(count).toBeGreaterThan(0);
      for (let i = 0; i < count; i += 1) {
        const img = imgs.nth(i);
        await img.scrollIntoViewIfNeeded();
        await expect(img).toBeVisible();
        await expect
          .poll(async () =>
            img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)
          )
          .toBe(true);
      }

      if (item.slug === 'contextforge') {
        await expect(
          page.locator('main a.related-journal-card[href*="/projects/know-your-parents"]')
        ).toBeVisible();
        await expect(
          page.locator('main a.related-journal-card[href*="/research"]').first()
        ).toBeVisible();
        await expect(
          page.locator('main a.related-journal-card[href*="/#mission"]')
        ).toBeVisible();
      }

      for (const vp of [
        { width: 390, height: 844 },
        { width: 768, height: 1024 },
      ]) {
        await page.setViewportSize(vp);
        await page.waitForTimeout(60);
        const overflow = await page.evaluate(() => ({
          vw: window.innerWidth,
          sw: document.documentElement.scrollWidth,
        }));
        expect(overflow.sw, `${item.slug} overflow at ${vp.width}px`).toBeLessThanOrEqual(overflow.vw);
      }
    }

    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('projects/contextforge/', { waitUntil: 'networkidle' });
    const cfAxe = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(cfAxe.violations, JSON.stringify(cfAxe.violations, null, 2)).toEqual([]);

    expect(errors).toEqual([]);
    expect(failedLocalRequests).toEqual([]);
  });

  test('enforces Jaithraya confidentiality, accurate project claims, and private classifications', async ({
    page,
  }) => {
    const forbiddenJaithraya = [
      'RawJobCapture',
      'JobOccurrence',
      'JobDedupeGroup',
      'FreshJobPoolCurrent',
      'cq.jd-analysis',
      'cq.tailoring',
      'cq.quality-gate',
      'cq.render',
      'cq.submission',
      'Fact-Bank',
      'PROCESS_ROLE',
      'express-async-errors',
      'apps/user-ui',
      'apps/operator-ui',
      'cost-dashboard',
      'jobs-explorer',
      'packages/resume-renderer',
      'ADR-000',
      'Plane 1',
      'Plane 2',
      '12 ATS platforms',
      '80% faster',
      '52% QoQ',
    ];
    const forbiddenInaccurate = [
      'Socratic Critic',
      'Socratic verification loops',
      '5-agent LangGraph',
      '24,800-node',
      'Node.js AST',
      'Babel Parser',
      'multi-crate',
      'fileships',
    ];

    for (const route of [
      '',
      'projects/',
      'projects/jaithraya/',
      'projects/project-chimera/',
      'projects/project-phoenix/',
      'projects/project-aether/',
      'projects/know-your-parents/',
      'projects/aurascribe/',
    ]) {
      await page.goto(route, { waitUntil: 'networkidle' });
      const html = await page.content();
      for (const term of [...forbiddenJaithraya, ...forbiddenInaccurate]) {
        expect(html, `Forbidden term "${term}" leaked in ${route}`).not.toContain(term);
      }
    }

    await page.goto('projects/jaithraya/', { waitUntil: 'networkidle' });
    await expect(page.locator('.private-repo-pill')).toContainText(
      'Proprietary Production System - Founding AI Engineer'
    );
    await expect(page.locator('a[href="https://www.jaithraya.com/"]').first()).toBeVisible();

    await page.goto('projects/contextforge/', { waitUntil: 'networkidle' });
    await expect(page.locator('#contact')).toContainText('INITIATE COLLABORATION');
    await expect(page.locator('body')).not.toContainText('RETURN TO ORIGIN');

    await page.goto('projects/', { waitUntil: 'networkidle' });
    await expect(page.locator('#contact')).toContainText('INITIATE COLLABORATION');
    await expect(page.locator('body')).not.toContainText('Organized by depth and maturity rather than raw repository volume');
    await expect(page.locator('body')).not.toContainText('RETURN TO ORIGIN');

    await page.goto('research/', { waitUntil: 'networkidle' });
    await expect(page.locator('#contact')).toContainText('INITIATE COLLABORATION');
    await expect(page.locator('body')).not.toContainText('RETURN TO ORIGIN');

    await page.goto('journal/', { waitUntil: 'networkidle' });
    await expect(page.locator('#contact')).toContainText('INITIATE COLLABORATION');
    await expect(page.locator('body')).not.toContainText('Architectural notes, distributed systems lessons, failure postmortems');
    await expect(page.locator('body')).not.toContainText('RETURN TO ORIGIN');

    await page.goto('projects/project-chimera/', { waitUntil: 'networkidle' });
    await expect(page.locator('body')).toContainText('Orchestrator');
  });
});
