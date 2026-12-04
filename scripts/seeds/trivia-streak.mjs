/**
 * Trivia Streak opens on a welcome screen; the product is a round. The capture
 * signs up as a guest, starts today's five, answers the first question and
 * stops on the second, mid-round.
 *
 * The live config.js points at the production API, and signing up there would
 * put a throwaway player in the real league. So the capture is served an empty
 * apiUrl, which is the app's own offline mode (README, "Run it"): the same
 * screens and questions, with progress kept in the capture's browser only.
 *
 * Selectors are read from the trivia-streak repo (web/index.html).
 */
export const path = '/';

const OFFLINE = 'self.TRIVIA_CONFIG = { apiUrl: "" };\n';

/** @param {import('playwright').Page} page @param {{ demo: string }} project */
export async function prepare(page, project) {
  await page.route(new URL('/config.js', project.demo).toString(), (route) =>
    route.fulfill({ contentType: 'text/javascript', body: OFFLINE }),
  );
}

/** Runs after the first load, before the first capture. @param {import('playwright').Page} page */
export async function act(page) {
  await page.locator('[data-welcome-start]').click();
  await page.locator('#name-input').fill('Abeba');
  await page.locator('#name-input').press('Enter');
  await page.locator('[data-start="daily"]').click();
  const round = page.locator('[data-view="round"]');
  await round.waitFor({ state: 'visible' });
  await round.locator('[data-opts] button').first().click();
  await page.locator('[data-next]').click();
  await page.locator('[data-bind="qIndex"]', { hasText: '2' }).waitFor();
}
