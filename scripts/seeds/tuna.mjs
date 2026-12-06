/** Tuna opens on the tuner; the kirar page (its instrument, qenet presets
 *  and songs) is the screen that shows what sets it apart. The instrument
 *  starts below the fold's middle, so the capture scrolls it to the centre. */
export const path = '/#/kirar';

/** @param {import('playwright').Page} page */
export async function act(page) {
  const kirar = page.locator('.kirar-svg');
  await kirar.waitFor({ state: 'visible' });
  await kirar.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
}
