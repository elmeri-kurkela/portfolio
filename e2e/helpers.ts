import { expect, type Locator, type Page } from '@playwright/test'

export const email = { user: 'elmeri18.kurkela', domain: 'gmail.com' }

/** Jumps without smooth scrolling, so tests do not wait for an animation. */
export async function scrollToSection(page: Page, id: string) {
  await page.evaluate((sectionId) => {
    document
      .getElementById(sectionId)
      ?.scrollIntoView({ behavior: 'instant', block: 'start' })
  }, id)
}

/**
 * Puts the section's top at 20% of the viewport, so it is the active one
 * without needing to reach the end of the page.
 */
export async function scrollSectionIntoActiveZone(page: Page, id: string) {
  await page.evaluate((sectionId) => {
    const section = document.getElementById(sectionId)
    if (!section) return
    const top = section.getBoundingClientRect().top + window.scrollY
    window.scrollTo({
      top: top - window.innerHeight * 0.2,
      behavior: 'instant',
    })
  }, id)
}

export async function scrollToTop(page: Page) {
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
}

export async function scrollToBottom(page: Page) {
  await page.evaluate(() =>
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: 'instant',
    }),
  )
}

/** The open status in the fact list. */
export function heroStatus(page: Page): Locator {
  return page
    .locator('main dd > span')
    .filter({ hasText: 'Open to internships' })
}

/** The open status link in the rail or top bar. */
export function dockedStatus(page: Page): Locator {
  return page.locator('header a[data-docked]')
}

export async function gotoPage(page: Page, path = '/') {
  await page.goto(path)
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
}
