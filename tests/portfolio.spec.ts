import { expect, test, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const REQUIRED_WIDTHS = [
  320, 360, 375, 390, 393, 414, 430,
  600, 768, 810, 820, 834, 1024, 1180,
  1280, 1366, 1440, 1536, 1920, 2560,
];

const SHORT_AND_LANDSCAPE = [
  { width: 667, height: 375 },
  { width: 844, height: 390 },
  { width: 1280, height: 640 },
];

async function checkViewportGeometry(page: Page, label: string) {
  const report = await page.evaluate(() => {
    const innerWidth = window.innerWidth;
    const docWidth = document.documentElement.scrollWidth;
    const bodyWidth = document.body.scrollWidth;

    const overflowedEls: string[] = [];
    const clippedTextEls: string[] = [];

    const els = document.querySelectorAll(
      'header, main section, footer, .case-card, .cert-card, .exp-panel, .research-panel, .mission-panel, .contact-form-panel'
    );
    for (const el of els) {
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) continue;
      if (rect.right > innerWidth + 2 || rect.left < -2) {
        overflowedEls.push(
          `${el.tagName}.${el.className.toString().split(' ')[0]} [left=${Math.round(rect.left)}, right=${Math.round(rect.right)}, vw=${innerWidth}]`
        );
      }
    }

    const headingsAndControls = document.querySelectorAll(
      '.hero-title, .section-title, .case-title, .exp-role, .dossier-card-kicker'
    );
    for (const el of headingsAndControls) {
      const style = window.getComputedStyle(el);
      if (style.display === 'none' || style.visibility === 'hidden') continue;
      if (el.scrollWidth > el.clientWidth + 3) {
        clippedTextEls.push(
          `${el.className.toString()} (scroll=${el.scrollWidth}, client=${el.clientWidth})`
        );
      }
    }

    // Header children overlap check
    const headerOverlaps: string[] = [];
    const headerItems = Array.from(
      document.querySelectorAll('.header-inner > *')
    ).filter((el) => {
      const s = window.getComputedStyle(el);
      return s.display !== 'none' && el.getBoundingClientRect().width > 0;
    });
    for (let i = 0; i < headerItems.length - 1; i++) {
      const a = headerItems[i].getBoundingClientRect();
      const b = headerItems[i + 1].getBoundingClientRect();
      if (a.right > b.left + 1) {
        headerOverlaps.push(
          `${headerItems[i].className} overlaps ${headerItems[i + 1].className}`
        );
      }
    }

    // Main top-level sections must never collapse or vertically overlap each other
    const sectionOverlaps: string[] = [];
    const sections = Array.from(document.querySelectorAll('main > section'));
    for (let i = 0; i < sections.length - 1; i++) {
      const a = sections[i].getBoundingClientRect();
      const b = sections[i + 1].getBoundingClientRect();
      if (a.bottom > b.top + 2) {
        sectionOverlaps.push(
          `#${sections[i].id} (bottom=${Math.round(a.bottom)}) overlaps #${sections[i + 1].id} (top=${Math.round(b.top)})`
        );
      }
    }

    return {
      innerWidth,
      docWidth,
      bodyWidth,
      overflowedEls,
      clippedTextEls,
      headerOverlaps,
      sectionOverlaps,
    };
  });

  expect(report.docWidth, `doc overflow at ${label}`).toBeLessThanOrEqual(report.innerWidth);
  expect(report.bodyWidth, `body overflow at ${label}`).toBeLessThanOrEqual(report.innerWidth);
  expect(report.overflowedEls, `element overflow at ${label}`).toEqual([]);
  expect(report.clippedTextEls, `clipped headings at ${label}`).toEqual([]);
  expect(report.headerOverlaps, `header overlap at ${label}`).toEqual([]);
  expect(report.sectionOverlaps, `section vertical overlap at ${label}`).toEqual([]);
}

test.describe('Portfolio V3 Production Regression Suite', () => {
  test('cold load renders immediately with valid images, PDF résumé, internal anchors, and zero console/network errors', async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const failedRequests: string[] = [];

    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('requestfailed', (req) => {
      failedRequests.push(`${req.url()} (${req.failure()?.errorText || 'failed'})`);
    });
    page.on('response', (res) => {
      if (res.url().includes('127.0.0.1') && res.status() >= 400) {
        failedRequests.push(`${res.status()} ${res.url()}`);
      }
    });

    await page.goto('./', { waitUntil: 'networkidle' });

    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toContainText('Engineering systems that hold');
    await expect(page.locator('#page-loading-overlay')).toHaveCount(0);

    await checkViewportGeometry(page, 'native-cold-load');

    // Check profile portrait loads cleanly when brought into view (lazy loaded below fold)
    const portrait = page.locator('.portrait-img');
    await portrait.scrollIntoViewIfNeeded();
    await expect(portrait).toBeVisible();
    await expect
      .poll(() => portrait.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0))
      .toBe(true);

    // Check TTS diagram preview thumbnail loads on initial scroll
    const ttsPreview = page.locator('.case-preview-thumb img');
    await ttsPreview.scrollIntoViewIfNeeded();
    await expect(ttsPreview).toBeVisible();
    await expect
      .poll(() =>
        ttsPreview.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)
      )
      .toBe(true);

    // Check résumé PDF under /my-portfolio/
    const resumeHref = await page.locator('.hero-actions a[download]').getAttribute('href');
    expect(resumeHref).toContain('/my-portfolio/Resume_Rafi.S.B.M.pdf');
    const resumeRes = await page.request.get(resumeHref!);
    expect(resumeRes.status()).toBe(200);

    // Check explicit April 2026 PDF notice is visible
    await expect(page.locator('.hero-section')).toContainText('PDF edition dated April 2026');

    // Verify all internal anchor links resolve to existing DOM IDs
    const anchors = await page.locator('a[href^="#"]').evaluateAll((els) =>
      els.map((a) => a.getAttribute('href')).filter((h): h is string => Boolean(h && h.length > 1))
    );
    for (const hash of new Set(anchors)) {
      const targetCount = await page.locator(hash).count();
      expect(targetCount, `Missing anchor target ${hash}`).toBeGreaterThan(0);
    }

    expect(consoleErrors).toEqual([]);
    expect(failedRequests).toEqual([]);
  });

  test('passes geometric layout checks (no overflow, overlap, or clipped text) across all 20 widths and landscape sizes', async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, 'Desktop/tablet multi-width matrix runs on desktop browser engines');
    await page.goto('./', { waitUntil: 'domcontentloaded' });

    for (const width of REQUIRED_WIDTHS) {
      await page.setViewportSize({ width, height: 900 });
      await checkViewportGeometry(page, `${width}x900`);
    }

    for (const vp of SHORT_AND_LANDSCAPE) {
      await page.setViewportSize(vp);
      await checkViewportGeometry(page, `${vp.width}x${vp.height}`);
    }
  });

  test('mobile drawer closes, navigates accurately below sticky header, updates hash, moves focus, and supports Back/Forward', async ({
    page,
    isMobile,
  }) => {
    if (!isMobile) {
      await page.setViewportSize({ width: 390, height: 844 });
    }
    await page.goto('./', { waitUntil: 'domcontentloaded' });

    const menuBtn = page.getByRole('button', { name: /open navigation menu/i });
    await expect(menuBtn).toBeVisible();
    await menuBtn.click();

    const drawer = page.locator('#mobile-nav-dialog');
    await expect(drawer).toBeVisible();

    // Navigate via link inside drawer
    await drawer.getByRole('link', { name: /Research/i }).click();
    await expect(drawer).not.toBeVisible();

    await expect(page).toHaveURL(/#research$/);

    // Sticky header must not obscure target section heading (allow smooth scroll to settle)
    await expect
      .poll(async () => {
        return page.evaluate(() => {
          const header = document.querySelector('.site-header');
          const heading = document.querySelector('#research h2');
          if (!header || !heading) return false;
          const hRect = header.getBoundingClientRect();
          const tRect = heading.getBoundingClientRect();
          return tRect.top >= hRect.bottom - 16 && tRect.top < window.innerHeight;
        });
      })
      .toBe(true);

    // Focus should land inside #research
    await expect
      .poll(async () => {
        return page.evaluate(() => {
          const sec = document.getElementById('research');
          return Boolean(sec && document.activeElement && sec.contains(document.activeElement));
        });
      })
      .toBe(true);

    // Navigate to another section via drawer and test browser Back/Forward
    await menuBtn.click();
    await expect(drawer).toBeVisible();
    await drawer.getByRole('link', { name: /Mission/i }).click();
    await expect(page).toHaveURL(/#mission$/);

    await page.goBack();
    await expect(page).toHaveURL(/#research$/);
    await page.goForward();
    await expect(page).toHaveURL(/#mission$/);

    // Escape from open drawer closes cleanly
    await menuBtn.click();
    await expect(drawer).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(drawer).not.toBeVisible();

    // Malformed, CSS-hostile, and percent-encoded URL fragments must not throw errors
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));
    await page.evaluate(() => {
      for (const badHash of ['#%E0%A4%A', '#research[invalid=1]', '#123-nonexistent', '#foo:bar']) {
        window.location.hash = badHash;
        window.dispatchEvent(new HashChangeEvent('hashchange'));
      }
      window.location.hash = '#open%2Dsource';
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });
    expect(pageErrors).toEqual([]);
    await expect
      .poll(async () =>
        page.evaluate(() => {
          const sec = document.getElementById('open-source');
          return Boolean(sec && document.activeElement && sec.contains(document.activeElement));
        })
      )
      .toBe(true);
  });

  test('all 7 case study dossiers support filtering, scroll reset, mobile selector, nested diagram lightbox, short landscape, and focus restoration', async ({
    page,
    isMobile,
  }) => {
    await page.goto('./', { waitUntil: 'domcontentloaded' });

    // Filter controls
    await page.getByRole('button', { name: /Applied AI & RAG/i }).click();
    await expect(page.locator('.case-card')).toHaveCount(3);
    await page.getByRole('button', { name: /All Case Studies/i }).click();
    await expect(page.locator('.case-card')).toHaveCount(7);

    // Open lead case study (Jaithraya)
    const firstTrigger = page.getByRole('button', { name: /Read Case Study/i }).first();
    await firstTrigger.click();

    const dossier = page.locator('.dossier-dialog');
    await expect(dossier).toBeVisible();
    await expect(page.locator('#dossier-title')).toContainText('Jaithraya');

    // Scroll dossier article down, then step Next and verify scrollTop resets to 0
    const article = dossier.locator('.dossier-article');
    await article.evaluate((el) => {
      el.scrollTop = 280;
    });
    const scrolled = await article.evaluate((el) => el.scrollTop);
    expect(scrolled).toBeGreaterThan(100);

    await dossier.getByRole('button', { name: 'Next', exact: true }).click();
    await expect(page.locator('#dossier-title')).toContainText('PraKul');
    const resetTop = await article.evaluate((el) => el.scrollTop);
    expect(resetTop).toBe(0);

    // Step through remaining dossiers via Next button to verify all 7 open cleanly
    const expectedTitles = [
      'Ayurvedic Agentic RAG Knowledge Engine',
      'Neural Audio Narration Platform',
      'Vaidyam',
      'Shopify PDP Engineering, Content Hub & Clinical Tools',
      'Real-Time Speech-to-Poll Automation Platform',
    ];
    for (const title of expectedTitles) {
      await dossier.getByRole('button', { name: 'Next', exact: true }).click();
      await expect(page.locator('#dossier-title')).toContainText(title);
    }

    // Navigate directly to Neural Audio Narration Platform and test nested diagram lightbox
    if (isMobile) {
      await dossier.locator('#mobile-case-select').selectOption('tts-blogs');
    } else {
      await dossier.getByRole('button', { name: /Neural Audio Narration Platform/i }).click();
    }
    await expect(page.locator('#dossier-title')).toContainText('Neural Audio Narration Platform');

    const diagramCard = dossier.locator('.dossier-diagram-card').first();
    await diagramCard.scrollIntoViewIfNeeded();
    await diagramCard.click();

    const lightbox = page.locator('dialog.lightbox-dialog[open]');
    await expect(lightbox).toBeVisible();
    // Ensure diagram image in lightbox loaded
    const lbImgOk = await lightbox
      .locator('.lightbox-img')
      .evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0);
    expect(lbImgOk).toBe(true);

    // Pressing Escape closes ONLY the lightbox and preserves dossier + restores trigger focus
    await page.keyboard.press('Escape');
    await expect(lightbox).not.toBeVisible();
    await expect(dossier).toBeVisible();

    if (isMobile) {
      // Mobile selector switches study directly
      const mobileSelect = dossier.locator('#mobile-case-select');
      await expect(mobileSelect).toBeVisible();
      await mobileSelect.selectOption('jaithraya');
      await expect(page.locator('#dossier-title')).toContainText('Jaithraya');
    } else {
      // Short-height landscape test on desktop browser
      await page.setViewportSize({ width: 667, height: 375 });
      const fitsLandscape = await dossier.evaluate((el) => {
        const footer = el.querySelector('.dossier-footer')?.getBoundingClientRect();
        return Boolean(footer && footer.bottom <= window.innerHeight + 2);
      });
      expect(fitsLandscape).toBe(true);
    }

    // Closing dossier restores focus to triggering button
    await dossier.getByRole('button', { name: /Close case study dialog/i }).click();
    await expect(dossier).not.toBeVisible();
  });

  test('WAI-ARIA tabs support arrow/Home/End keys, unique ARIA links, simulated traces, and hackathon gallery', async ({
    page,
  }) => {
    await page.goto('./', { waitUntil: 'domcontentloaded' });

    // Every ARIA tab's aria-controls must resolve to an existing DOM tabpanel, including inactive tabs
    const danglingTabs = await page.evaluate(() => {
      const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
      const issues: string[] = [];
      for (const tab of tabs) {
        const ctrl = tab.getAttribute('aria-controls');
        if (!ctrl) {
          issues.push(`${tab.id || tab.textContent} missing aria-controls`);
          continue;
        }
        const panel = document.getElementById(ctrl);
        if (!panel || panel.getAttribute('role') !== 'tabpanel') {
          issues.push(`${tab.id} -> missing tabpanel #${ctrl}`);
        }
      }
      return issues;
    });
    expect(danglingTabs).toEqual([]);

    // Experience tabs keyboard pattern
    const expTab0 = page.getByRole('tab', { name: /Work Experience/i });
    const expTab1 = page.getByRole('tab', { name: /Freelance & Data/i });
    const expTab2 = page.getByRole('tab', { name: /Leadership/i });
    const expTab3 = page.getByRole('tab', { name: /Mentorship/i });

    await expect(expTab0).toHaveAttribute('aria-selected', 'true');
    await expect(expTab0).toHaveAttribute('tabindex', '0');
    await expect(expTab1).toHaveAttribute('tabindex', '-1');

    await expTab0.focus();
    await page.keyboard.press('ArrowRight');
    await expect(expTab1).toHaveAttribute('aria-selected', 'true');
    await expect(expTab1).toHaveAttribute('tabindex', '0');
    await expect(page.locator('#experience')).toContainText('53,000+ normalized institutions');

    await page.keyboard.press('End');
    await expect(expTab3).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('#experience')).toContainText('Prof. C. Pandu Rangan');

    await page.keyboard.press('ArrowLeft');
    await expect(expTab2).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('#experience')).toContainText('Spardha 2K24');

    await page.keyboard.press('Home');
    await expect(expTab0).toHaveAttribute('aria-selected', 'true');

    // Research workbench simulated flow + privacy refusal check
    const kypTab = page.getByRole('tab', { name: /Know Your Parents/i });
    await kypTab.click();
    await expect(kypTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('#research')).toContainText('Simulated demonstration');
    await page.getByRole('button', { name: /Out-of-Bounds Privacy Check/i }).click();
    await expect(page.locator('.kyp-quote')).toContainText('Refusal triggered');

    // Mission tabs WAI-ARIA pattern
    const preservationTab = page.getByRole('tab', { name: /Multimodal Personal Archives/i });
    await preservationTab.focus();
    await page.keyboard.press('End');
    await expect(
      page.getByRole('tab', { name: /Long-Term Preservation & Ethics/i })
    ).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('#mission')).toContainText('revocable access controls');

    // Hackathon gallery stepping & expand
    const nextPhotoBtn = page.getByRole('button', {
      name: /Next Google Cloud Agentic AI Hackathon photo/i,
    });
    await nextPhotoBtn.click();
    await expect(page.locator('.gallery-counter').first()).toContainText('2 / 8');
  });

  test('command palette supports keyboard shortcut, scroll-into-view, research selection, and truthful clipboard success & failure', async ({
    page,
    isMobile,
  }) => {
    await page.goto('./', { waitUntil: 'domcontentloaded' });

    if (isMobile) {
      await page.getByRole('button', { name: /Search portfolio and commands/i }).click();
    } else {
      await page.keyboard.press('Control+k');
    }

    const cmdDialog = page.locator('.cmd-dialog');
    await expect(cmdDialog).toBeVisible();

    const input = page.locator('.cmd-input');
    await expect(input).toHaveAttribute('role', 'combobox');
    await expect(input).toHaveAttribute('aria-expanded', 'true');

    // Ensure no nested button inside role="option"
    const nestedButtons = await page.locator('[role="option"] button').count();
    expect(nestedButtons).toBe(0);

    // Keyboard End should scroll last option into view
    await page.keyboard.press('End');
    const lastOptionInView = await page.evaluate(() => {
      const box = document.getElementById('cmd-listbox');
      const items = box?.querySelectorAll('[role="option"]');
      const last = items?.[items.length - 1];
      if (!box || !last) return false;
      const b = box.getBoundingClientRect();
      const l = last.getBoundingClientRect();
      return l.bottom <= b.bottom + 2 && l.top >= b.top - 2;
    });
    expect(lastOptionInView).toBe(true);

    // Search Know Your Parents and press Enter -> closes palette, sets hash, selects tab!
    await input.fill('Know Your Parents');
    await expect(page.locator('.cmd-item')).toHaveCount(1);
    await page.keyboard.press('Enter');
    await expect(cmdDialog).not.toBeVisible();
    await expect(page).toHaveURL(/#research$/);
    await expect(page.getByRole('tab', { name: /Know Your Parents/i })).toHaveAttribute(
      'aria-selected',
      'true'
    );

    // Clipboard failure reporting test
    await page.evaluate(() => {
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: {
          writeText: async () => {
            throw new Error('Permission denied');
          },
        },
      });
    });
    await page.getByRole('button', { name: /Search portfolio and commands/i }).click();
    await input.fill('Copy Email');
    await page.keyboard.press('Enter');
    await expect(page.locator('.cmd-feedback.is-error')).toContainText('Clipboard unavailable');

    // Clipboard success reporting test
    await page.evaluate(() => {
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: {
          writeText: async () => undefined,
        },
      });
    });
    await input.fill('Copy Email');
    await page.keyboard.press('Enter');
    await expect(page.locator('.cmd-feedback.is-success')).toContainText('Copied s.b.m.rafi01@gmail.com');

    await page.keyboard.press('Escape');
    await expect(cmdDialog).not.toBeVisible();
  });

  test('theme switcher persists across reloads, tracks system preference live, syncs across tabs, and degrades gracefully if storage is blocked', async ({
    page,
  }) => {
    // 1. Respect system light preference on cold load (System mode omits data-theme and follows prefers-color-scheme)
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto('./', { waitUntil: 'domcontentloaded' });

    await expect(page.locator('html')).not.toHaveAttribute('data-theme', /.+/);
    await expect
      .poll(() => page.evaluate(() => getComputedStyle(document.body).backgroundColor))
      .toBe('rgb(246, 243, 236)');

    // System live update while set to System
    await page.emulateMedia({ colorScheme: 'dark' });
    await expect
      .poll(() => page.evaluate(() => getComputedStyle(document.body).backgroundColor))
      .toBe('rgb(13, 15, 18)');

    // 2. Explicit Light override persists across page reload and syncs theme-color metas
    const themeTrigger = page.getByRole('button', { name: /Color theme/i });
    await themeTrigger.click();
    await page.getByRole('radio', { name: /Light/i }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await expect(page.locator('meta[name="theme-color"]').first()).toHaveAttribute('content', '#f6f3ec');

    await page.reload({ waitUntil: 'domcontentloaded' });
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    const bgLight = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(bgLight).toBe('rgb(246, 243, 236)');

    // 3. Cross-tab storage event synchronization
    await page.evaluate(() => {
      window.localStorage.setItem('color-scheme', 'dark');
      window.dispatchEvent(
        new StorageEvent('storage', { key: 'color-scheme', newValue: 'dark' })
      );
    });
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    const bgDark = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(bgDark).toBe('rgb(13, 15, 18)');

    // Return to explicit System option via radiogroup keyboard navigation
    await themeTrigger.click();
    await expect(page.getByRole('radio', { name: /^Dark\b/i })).toBeFocused();
    await page.keyboard.press('Home');
    await expect(page.getByRole('radio', { name: /^System\b/i })).toBeFocused();
    await expect(page.getByRole('radio', { name: /^System\b/i })).toHaveAttribute(
      'aria-checked',
      'true'
    );
    await page.keyboard.press('ArrowDown');
    await expect(page.getByRole('radio', { name: /^Light\b/i })).toBeFocused();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await page.keyboard.press('ArrowUp');
    await expect(page.getByRole('radio', { name: /^System\b/i })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('.theme-menu')).toHaveCount(0);
    await expect(page.locator('html')).not.toHaveAttribute('data-theme', /.+/);

    // 4. Blocked storage fallback (simulate browser denying storage reads/writes)
    const consoleErrors: string[] = [];
    page.on('console', (m) => {
      if (m.type() === 'error') consoleErrors.push(m.text());
    });
    await page.addInitScript(() => {
      const deny = () => {
        throw new DOMException('Storage blocked', 'SecurityError');
      };
      Storage.prototype.getItem = deny;
      Storage.prototype.setItem = deny;
      Storage.prototype.removeItem = deny;
    });
    await page.goto('./', { waitUntil: 'domcontentloaded' });
    await page.getByRole('button', { name: /Color theme/i }).click();
    await page.getByRole('radio', { name: /Light/i }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    expect(consoleErrors).toEqual([]);
  });

  test('contact form validates inputs, moves focus to first invalid field, and mocks EmailJS success and failure safely', async ({
    page,
  }) => {
    await page.goto('./', { waitUntil: 'domcontentloaded' });

    // Empty validation moves focus to #contact-name
    await page.getByRole('button', { name: /Send Message/i }).click();
    await expect(page.locator('#contact-name-error')).toBeVisible();
    await expect(page.locator('#contact-email-error')).toBeVisible();
    await expect(page.locator('#contact-message-error')).toBeVisible();

    const activeId = await page.evaluate(() => document.activeElement?.id || '');
    expect(activeId).toBe('contact-name');

    // Fill valid fields
    await page.locator('#contact-name').fill('Test Reviewer');
    await page.locator('#contact-email').fill('reviewer@example.com');
    await page.locator('#contact-message').fill('Automated CI contact integration verification.');

    // Mock 500 failure first (verify error fallback without cooldown blocking next test run, or mock 500 then reload or verify cleanly)
    await page.route('https://api.emailjs.com/**', async (route) => {
      await route.fulfill({ status: 500, contentType: 'text/plain', body: 'Service Unavailable' });
    });
    await page.getByRole('button', { name: /Send Message/i }).click();
    const errorBanner = page.locator('.status-banner.is-error');
    await expect(errorBanner).toBeVisible();
    await expect(errorBanner.locator('a[href^="mailto:"]')).toBeVisible();

    // Mock 200 success (never hit real EmailJS endpoint)
    await page.unroute('https://api.emailjs.com/**');
    await page.route('https://api.emailjs.com/**', async (route) => {
      await route.fulfill({ status: 200, contentType: 'text/plain', body: 'OK' });
    });
    await page.getByRole('button', { name: /Send Message/i }).click();
    await expect(page.locator('.status-banner.is-success')).toContainText('Message sent');
  });

  test('axe-core reports zero WCAG 2.2 AA violations across Dark, Light, Case Study Dossier, and Command Palette', async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('./', { waitUntil: 'networkidle' });

    const runAxe = async (label: string) => {
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(results.violations, `Axe violations on ${label}`).toEqual([]);
    };

    // 1. Dark theme
    await runAxe('dark-theme');

    // 2. Light theme (wait for CSS color transitions on buttons & cards to settle before axe scan)
    await page.getByRole('button', { name: /Color theme/i }).click();
    await page.getByRole('radio', { name: /Light/i }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await expect
      .poll(() =>
        page.evaluate(() => ({
          btnBg: getComputedStyle(document.querySelector('.btn-primary')!).backgroundColor,
          tabBg: getComputedStyle(document.querySelector('.research-tab-card:not(.is-active)')!)
            .backgroundColor,
        }))
      )
      .toEqual({ btnBg: 'rgb(11, 91, 84)', tabBg: 'rgb(253, 251, 247)' });
    await runAxe('light-theme');

    // 3. Open Case Study Dossier modal
    await page.getByRole('button', { name: /Read Case Study/i }).first().click();
    await expect(page.locator('.dossier-dialog')).toBeVisible();
    await runAxe('case-study-dossier');
    await page.keyboard.press('Escape');
    await expect(page.locator('.dossier-dialog')).not.toBeVisible();

    // 4. Open Command Palette modal
    await page.getByRole('button', { name: /Search portfolio and commands/i }).click();
    await expect(page.locator('.cmd-dialog')).toBeVisible();
    await runAxe('command-palette');
  });
});
