import { expect, test, type Page } from '@playwright/test'
import {
  gotoPage,
  scrollToBottom,
  scrollSectionIntoActiveZone,
  scrollToTop,
} from './helpers.js'

async function expectCurrent(page: Page, label: string) {
  const current = page.locator('#site-navigation a[aria-current]')
  await expect(current).toHaveCount(1)
  await expect(current).toHaveText(label)
  await expect(current).toHaveAttribute('aria-current', 'location')
}

test.describe('active link', () => {
  test('follows scrolling through every section, ending on Contact', async ({
    page,
  }) => {
    await gotoPage(page)
    await expectCurrent(page, 'Intro')

    for (const [id, label] of [
      ['projects', 'Projects'],
      ['about', 'About'],
    ]) {
      await scrollSectionIntoActiveZone(page, id)
      await expectCurrent(page, label)
    }

    await scrollToBottom(page)
    await expectCurrent(page, 'Contact')

    await scrollToTop(page)
    await expectCurrent(page, 'Intro')
  })

  test('Contact becomes current at the end of the page', async ({ page }) => {
    await gotoPage(page)
    await scrollToBottom(page)
    await expectCurrent(page, 'Contact')
  })
})

test.describe('skip link', () => {
  test('is the first tab stop, appears and moves focus to main', async ({
    page,
  }) => {
    await gotoPage(page)
    await page.keyboard.press('Tab')

    const skip = page.getByRole('link', { name: 'Skip to content' })
    await expect(skip).toBeFocused()
    await expect(skip).toBeInViewport()

    await page.keyboard.press('Enter')

    await expect(page).toHaveURL(/#main$/)
    await expect(page.locator('main')).toBeFocused()
  })
})

test.describe('mobile menu', () => {
  test.use({ viewport: { width: 600, height: 800 } })

  const menuButton = (page: Page) => page.getByRole('button', { name: 'Menu' })
  const nav = (page: Page) => page.locator('#site-navigation')

  test('is closed at first and toggles with the Menu button', async ({
    page,
  }) => {
    await gotoPage(page)
    await expect(menuButton(page)).toHaveAttribute('aria-expanded', 'false')
    await expect(nav(page)).toBeHidden()

    await menuButton(page).click()
    await expect(menuButton(page)).toHaveAttribute('aria-expanded', 'true')
    await expect(nav(page)).toBeVisible()

    await menuButton(page).click()
    await expect(menuButton(page)).toHaveAttribute('aria-expanded', 'false')
    await expect(nav(page)).toBeHidden()
  })

  test('closes with Escape and returns focus to the button', async ({
    page,
  }) => {
    await gotoPage(page)
    await menuButton(page).click()
    await nav(page).getByRole('link', { name: 'Projects' }).focus()

    await page.keyboard.press('Escape')

    await expect(nav(page)).toBeHidden()
    await expect(menuButton(page)).toBeFocused()
  })

  test('closes when a link is chosen and goes to the section', async ({
    page,
  }) => {
    await gotoPage(page)
    await menuButton(page).click()

    await nav(page).getByRole('link', { name: 'About' }).click()

    await expect(nav(page)).toBeHidden()
    await expect(page).toHaveURL(/#about$/)
    await expect(page.getByRole('heading', { name: 'About' })).toBeInViewport()
  })

  test('closes when focus leaves the menu', async ({ page }) => {
    await gotoPage(page)
    await menuButton(page).focus()
    await page.keyboard.press('Enter')
    await expect(nav(page)).toBeVisible()

    // Tab through the four links and out of the header.
    for (let i = 0; i < 5; i++) await page.keyboard.press('Tab')

    await expect(nav(page)).toBeHidden()
  })

  test('closes when the window grows to the desktop layout', async ({
    page,
  }) => {
    await gotoPage(page)
    await menuButton(page).click()
    await page.setViewportSize({ width: 1280, height: 800 })

    await expect(menuButton(page)).toBeHidden()
    await page.setViewportSize({ width: 600, height: 800 })
    await expect(nav(page)).toBeHidden()
  })
})
