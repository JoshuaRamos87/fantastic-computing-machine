const { test, expect, setupMockNetwork, gotoApp } = require('./helpers/test-utils');
const { fxMultiVideo, fxPhotoGallery, fxQuotedVideo, fxV2TextOnly, fxV2ThreadFromRoot } = require('./fixtures/api-fixtures');

test.describe('Mobile viewport resilience', () => {
  test('toggles mobile navigation drawer, opens modals, and closes on Escape', async ({ appPage }) => {
    await setupMockNetwork(appPage);
    await gotoApp(appPage);

    const menuBtn = appPage.locator('#menuBtn');
    const drawer = appPage.locator('#drawerMenu');

    await expect(menuBtn).toBeVisible();
    await expect(menuBtn).toHaveAttribute('aria-expanded', 'false');
    await expect(drawer).toBeHidden();

    // Open mobile drawer
    await menuBtn.click();
    await expect(drawer).toBeVisible();
    await expect(menuBtn).toHaveAttribute('aria-expanded', 'true');

    // Escape closes mobile drawer
    await appPage.keyboard.press('Escape');
    await expect(drawer).toBeHidden();
    await expect(menuBtn).toHaveAttribute('aria-expanded', 'false');

    // Open Settings via mobile drawer
    await menuBtn.click();
    await drawer.getByRole('button', { name: /Settings/i }).click();
    await expect(appPage.locator('#settingsModal')).toBeVisible();
    await expect(drawer).toBeHidden();

    await appPage.keyboard.press('Escape');
    await expect(appPage.locator('#settingsModal')).toBeHidden();
  });

  test('renders multi-video, photo, text-only, quoted, and thread results with zero horizontal overflow on mobile', async ({ appPage }) => {
    const videoId = '1890000000000000003';
    const photoId = '1890000000000000007';
    const quotedId = '1890000000000000004';
    const textId = '1990000000000000001';
    const threadId = '1990000000000000011';

    await setupMockNetwork(appPage, {
      fxHandler: (route) => {
        const url = route.request().url();
        let payload = fxMultiVideo(videoId);
        if (url.includes(photoId)) payload = fxPhotoGallery(photoId);
        else if (url.includes(quotedId)) payload = fxQuotedVideo(quotedId);
        else if (url.includes(textId)) payload = fxV2TextOnly(textId);
        else if (url.includes(threadId)) payload = fxV2ThreadFromRoot(threadId);
        return route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify(payload),
        });
      },
    });
    await gotoApp(appPage);

    const assertNoHorizontalOverflow = async () => {
      const metrics = await appPage.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.innerWidth + 1);
    };

    // Input view
    await assertNoHorizontalOverflow();

    // Multi-video results view
    await appPage.fill('#urlInput', videoId);
    await appPage.click('#fetchBtn');
    await expect(appPage.locator('#resultSection')).toBeVisible();
    await expect(appPage.locator('#multiVideoBar')).toBeVisible();
    await assertNoHorizontalOverflow();

    // Return to input and load photo gallery view
    await appPage.keyboard.press('Escape');
    await expect(appPage.locator('#inputSection')).toBeVisible();
    await appPage.fill('#urlInput', photoId);
    await appPage.click('#fetchBtn');
    await expect(appPage.locator('#photoGalleryContainer')).toBeVisible();
    await assertNoHorizontalOverflow();

    // Quoted post view — verify card padding and all icon masks render properly
    await appPage.keyboard.press('Escape');
    await appPage.fill('#urlInput', quotedId);
    await appPage.click('#fetchBtn');
    const quoteCard = appPage.locator('[data-quoted-post-id]').first();
    await expect(quoteCard).toBeVisible();
    const quoteMetrics = await appPage.evaluate(() => {
      const card = document.querySelector('[data-quoted-post-id]');
      const st = card ? getComputedStyle(card) : null;
      const missingMasks = [...document.querySelectorAll('#resultSection i.fa-solid, #resultSection i.fa-regular, #resultSection i.fa-brands')]
        .filter((el) => {
          const icSt = getComputedStyle(el);
          return !(icSt.maskImage || icSt.webkitMaskImage || '').includes('data:image/svg+xml');
        })
        .map((el) => el.className);
      return {
        paddingLeft: st ? parseFloat(st.paddingLeft) : 0,
        paddingRight: st ? parseFloat(st.paddingRight) : 0,
        paddingTop: st ? parseFloat(st.paddingTop) : 0,
        missingMasks,
      };
    });
    expect(quoteMetrics.paddingLeft).toBeGreaterThanOrEqual(16);
    expect(quoteMetrics.paddingRight).toBeGreaterThanOrEqual(16);
    expect(quoteMetrics.paddingTop).toBeGreaterThanOrEqual(16);
    expect(quoteMetrics.missingMasks).toEqual([]);
    await assertNoHorizontalOverflow();

    // Text-only post view
    await appPage.keyboard.press('Escape');
    await appPage.fill('#urlInput', textId);
    await appPage.click('#fetchBtn');
    await expect(appPage.locator('#threadTimeline')).toContainText('First paragraph');
    await assertNoHorizontalOverflow();

    // Multi-post thread chain view (text + photo + video) — verify all metric icons have SVG masks
    await appPage.keyboard.press('Escape');
    await appPage.fill('#urlInput', threadId);
    await appPage.click('#fetchBtn');
    await expect(appPage.locator('#threadBadge')).toBeVisible();
    await expect(appPage.locator('#threadTimeline article')).toHaveCount(3);
    const threadMissingMasks = await appPage.evaluate(() =>
      [...document.querySelectorAll('#threadTimeline i.fa-solid, #threadTimeline i.fa-regular, #threadTimeline i.fa-brands')]
        .filter((el) => {
          const icSt = getComputedStyle(el);
          return !(icSt.maskImage || icSt.webkitMaskImage || '').includes('data:image/svg+xml');
        })
        .map((el) => el.className)
    );
    expect(threadMissingMasks).toEqual([]);
    await assertNoHorizontalOverflow();
  });
});
