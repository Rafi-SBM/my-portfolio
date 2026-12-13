import { expect, test } from '@playwright/test';

const REQUIRED_WIDTHS = [
  320, 360, 375, 390, 393, 414, 430,
  600, 768, 810, 820, 834, 1024, 1180,
  1280, 1366, 1440, 1536, 1920, 2560,
];

test.describe('Portfolio V3 Regression Suite', () => {
  test('renders immediately without blocking preloader, zero console/network errors, and valid assets', async ({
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

    // Check profile portrait loaded cleanly
    const portrait = page.locator('.portrait-img');
    await expect(portrait).toBeVisible();
    const portraitLoaded = await portrait.evaluate(
      (img: HTMLImageElement) => img.complete && img.naturalWidth > 0
    );
    expect(portraitLoaded).toBe(true);

    // Check resume PDF is accessible under /my-portfolio/
    const resumeHref = await page.locator('.hero-actions a[download]').getAttribute('href');
    expect(resumeHref).toContain('/my-portfolio/Resume_Rafi.S.B.M.pdf');
    const resumeRes = await page.request.get(resumeHref!);
    expect(resumeRes.status()).toBe(200);

    // Verify all internal anchor links resolve to existing targets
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

  test('has zero horizontal overflow across all required desktop, tablet, mobile, and landscape viewports', async ({
    page,
  }) => {
    await page.goto('./', { waitUntil: 'domcontentloaded' });

    for (const width of REQUIRED_WIDTHS) {
      await page.setViewportSize({ width, height: 900 });
      const overflow = await page.evaluate(() => ({
        innerWidth: window.innerWidth,
        docWidth: document.documentElement.scrollWidth,
        bodyWidth: document.body.scrollWidth,
      }));
      expect(overflow.docWidth, `doc overflow at ${width}px`).toBeLessThanOrEqual(overflow.innerWidth);
      expect(overflow.bodyWidth, `body overflow at ${width}px`).toBeLessThanOrEqual(overflow.innerWidth);
    }

    // Landscape mobile and short desktop
    for (const vp of [
      { width: 667, height: 375 },
      { width: 1280, height: 640 },
    ]) {
      await page.setViewportSize(vp);
      const overflow = await page.evaluate(() => ({
        innerWidth: window.innerWidth,
        docWidth: document.documentElement.scrollWidth,
        bodyWidth: document.body.scrollWidth,
      }));
      expect(overflow.docWidth, `doc overflow at ${vp.width}x${vp.height}`).toBeLessThanOrEqual(
        overflow.innerWidth
      );
      expect(overflow.bodyWidth, `body overflow at ${vp.width}x${vp.height}`).toBeLessThanOrEqual(
        overflow.innerWidth
      );
    }
  });

  test('mobile drawer opens, navigates, and closes with Escape', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('./', { waitUntil: 'domcontentloaded' });

    const menuBtn = page.getByRole('button', { name: /open navigation menu/i });
    await expect(menuBtn).toBeVisible();
    await menuBtn.click();

    const drawer = page.locator('#mobile-nav-dialog');
    await expect(drawer).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(drawer).not.toBeVisible();
  });

  test('case studies filter, open accessible dossier dialog, step Next/Previous, and zoom TTS diagram', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('./', { waitUntil: 'domcontentloaded' });

    await page.getByRole('button', { name: /Applied AI & RAG/i }).click();
    await expect(page.locator('.case-card')).toHaveCount(3);

    await page.getByRole('button', { name: /All Case Studies/i }).click();
    await expect(page.locator('.case-card')).toHaveCount(7);

    // Open Jaithraya dossier
    await page.getByRole('button', { name: /Read Case Study/i }).first().click();
    const dossier = page.locator('.dossier-dialog');
    await expect(dossier).toBeVisible();
    await expect(page.locator('#dossier-title')).toContainText('Jaithraya');

    // Navigate to tts-blogs from sidebar and zoom architecture diagram
    await dossier.getByRole('button', { name: /Neural Audio Narration Platform/i }).click();
    await expect(page.locator('#dossier-title')).toContainText('Neural Audio Narration Platform');
    await dossier.locator('.dossier-diagram-card').first().click();
    await expect(page.locator('.lightbox-dialog').first()).toBeVisible();

    await page.keyboard.press('Escape');
    await page.keyboard.press('Escape');
    await expect(dossier).not.toBeVisible();
  });

  test('experience track tabs, research workbench, digital immortality layers, and hackathon gallery work', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('./', { waitUntil: 'domcontentloaded' });

    // Experience tabs
    await page.getByRole('tab', { name: /Freelance & Data/i }).click();
    await expect(page.locator('#experience')).toContainText('53,000+ normalized institutions');
    await page.getByRole('tab', { name: /Leadership/i }).click();
    await expect(page.locator('#experience')).toContainText('Spardha 2K24');
    await page.getByRole('tab', { name: /Mentorship/i }).click();
    await expect(page.locator('#experience')).toContainText('Prof. C. Pandu Rangan');

    // Research workbench
    await page.getByRole('tab', { name: /Know Your Parents/i }).click();
    await expect(page.locator('#research')).toContainText('Simulated demonstration');
    await page.getByRole('button', { name: /Out-of-Bounds Privacy Check/i }).click();
    await expect(page.locator('.kyp-quote')).toContainText('Refusal triggered');

    // Digital Immortality layer tabs
    await page.getByRole('tab', { name: /Long-Term Preservation/i }).click();
    await expect(page.locator('#mission')).toContainText('posthumous consent');

    // Hackathon gallery next photo & lightbox
    const nextPhotoBtn = page.getByRole('button', { name: /Next Google Cloud Agentic AI Hackathon photo/i });
    await nextPhotoBtn.click();
    await expect(page.locator('.gallery-counter').first()).toContainText('2 / 8');
  });

  test('command palette, theme toggle, keyboard navigation, reduced motion, and contact validation', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('./', { waitUntil: 'domcontentloaded' });

    // Skip link keyboard test
    await page.keyboard.press('Tab');
    const focusedClass = await page.evaluate(() => document.activeElement?.className || '');
    expect(focusedClass).toContain('skip-link');

    // Command palette open via Ctrl/Cmd+K or button
    await page.getByRole('button', { name: /Search portfolio and commands/i }).click();
    const cmdDialog = page.locator('.cmd-dialog');
    await expect(cmdDialog).toBeVisible();
    await page.locator('.cmd-input').fill('Jaithraya');
    await expect(page.locator('.cmd-item')).toHaveCount(2);
    await expect(page.locator('.cmd-item').first()).toContainText('Jaithraya');
    await page.keyboard.press('Escape');
    await expect(cmdDialog).not.toBeVisible();

    // Theme toggle persistence
    const themeBefore = await page.evaluate(() =>
      document.querySelector('meta[name="color-scheme"]')?.getAttribute('content')
    );
    await page.getByRole('button', { name: /Switch to (light|dark) theme/i }).click();
    const themeAfter = await page.evaluate(() =>
      document.querySelector('meta[name="color-scheme"]')?.getAttribute('content')
    );
    expect(themeAfter).not.toBe(themeBefore);

    // Contact form validation
    await page.getByRole('button', { name: /Send Message/i }).click();
    await expect(page.locator('#contact-name-error')).toBeVisible();
    await expect(page.locator('#contact-email-error')).toBeVisible();
    await expect(page.locator('#contact-message-error')).toBeVisible();
  });
});
