import { expect, test, type Page } from '@playwright/test'
import {
  dockedStatus,
  gotoPage,
  heroStatus,
  scrollToSection,
  scrollToTop,
} from './helpers.js'

async function canFocus(page: Page, selector: string): Promise<boolean> {
  return page.evaluate((target) => {
    const element = document.querySelector<HTMLElement>(target)
    element?.focus()
    return document.activeElement === element
  }, selector)
}

async function expectOnlyHeroCopy(page: Page) {
  await expect(heroStatus(page)).toBeVisible()
  await expect(dockedStatus(page)).toBeHidden()
  expect(await canFocus(page, 'header a[data-docked]')).toBe(false)
}

async function expectOnlyDockedCopy(page: Page) {
  await expect(dockedStatus(page)).toBeVisible()
  await expect(heroStatus(page)).toBeHidden()
  expect(await canFocus(page, 'header a[data-docked]')).toBe(true)
}

const sizes = [
  { name: 'desktop rail', width: 1280, height: 800 },
  { name: 'top bar', width: 600, height: 800 },
]

for (const size of sizes) {
  test.describe(`open status, ${size.name}`, () => {
    test.use({ viewport: { width: size.width, height: size.height } })

    test('sits in the hero first, moves to the rail and returns', async ({
      page,
    }) => {
      await gotoPage(page)
      await expectOnlyHeroCopy(page)

      await scrollToSection(page, 'projects')
      await expectOnlyDockedCopy(page)
      await expect(dockedStatus(page)).toHaveAttribute('data-docked', 'true')

      await scrollToTop(page)
      await expectOnlyHeroCopy(page)
    })

    test('the docked link goes to the Contact section', async ({ page }) => {
      await gotoPage(page)
      await scrollToSection(page, 'projects')
      await expectOnlyDockedCopy(page)

      // A real pointer click at the link's centre. locator.click() scrolls
      // the sticky link into view first, which with smooth scrolling can
      // carry the page back up and undock it before the click lands.
      const box = (await dockedStatus(page).boundingBox())!
      await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)

      await expect(page).toHaveURL(/#contact$/)
      await expect(
        page.getByRole('heading', { name: 'Contact' }),
      ).toBeInViewport()
    })
  })
}

test.describe('docked label', () => {
  test('is Available below 375px', async ({ page }) => {
    await page.setViewportSize({ width: 374, height: 800 })
    await gotoPage(page)
    await scrollToSection(page, 'projects')

    await expect(dockedStatus(page)).toBeVisible()
    await expect(dockedStatus(page)).toHaveAccessibleName('Available')
  })

  test('is the full label from 375px', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 })
    await gotoPage(page)
    await scrollToSection(page, 'projects')

    await expect(dockedStatus(page)).toHaveAccessibleName('Open to internships')
  })
})
