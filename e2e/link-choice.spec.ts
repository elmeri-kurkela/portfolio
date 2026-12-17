import { expect, test } from '@playwright/test'
import { gotoPage } from './helpers.js'

test.use({ viewport: { width: 1280, height: 720 } })

test('a followed link keeps its section current until the visitor scrolls', async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, 'The rail links are in the menu on mobile')
  await gotoPage(page)
  const current = page.locator('#site-navigation a[aria-current]')

  // The page ends before About can reach the top, so the end-of-page rule
  // would otherwise make Contact current once the smooth scroll finishes.
  await page.getByRole('link', { name: 'About', exact: true }).click()
  await page.waitForTimeout(1500)
  await expect(current).toHaveText('About')

  await page.mouse.move(700, 400)
  // Scrolling by hand ends the choice, and the normal rules apply again.
  await page.mouse.wheel(0, -300)
  await expect(current).toHaveText('About')
  await page.mouse.wheel(0, 3000)
  await expect(current).toHaveText('Contact')
})
