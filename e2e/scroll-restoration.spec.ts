import { expect, test } from '@playwright/test'
import { gotoPage } from './helpers.js'

const position = 600

test('reloading partway down returns to the same position at once', async ({
  page,
}) => {
  await gotoPage(page)
  await page.evaluate(
    (top) => window.scrollTo({ top, behavior: 'instant' }),
    position,
  )
  // The position is saved shortly after scrolling stops.
  await page.waitForTimeout(400)

  await page.reload()
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(position)
})

test('going back returns to the position before a link was followed', async ({
  page,
}) => {
  await gotoPage(page)
  const menu = page.getByRole('button', { name: 'Menu' })
  if (await menu.isVisible()) await menu.click()
  await page.getByRole('link', { name: 'Projects', exact: true }).click()
  await expect(page).toHaveURL(/#projects$/)
  // Let the smooth scroll finish before going back.
  await page.waitForTimeout(1500)

  await page.goBack()
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0)
})
