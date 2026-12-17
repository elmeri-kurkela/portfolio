import { expect, test, type Page } from '@playwright/test'
import { email, gotoPage } from './helpers.js'

const address = `${email.user}@${email.domain}`

/** Records the URL of the next navigation without opening a mail app. */
async function recordNavigations(page: Page) {
  await page.addInitScript(() => {
    const urls: string[] = []
    ;(window as unknown as { __navigations: string[] }).__navigations = urls
    const navigation = (
      window as unknown as {
        navigation?: EventTarget
      }
    ).navigation
    navigation?.addEventListener('navigate', (event) => {
      const navigate = event as Event & {
        destination: { url: string }
        cancelable: boolean
      }
      urls.push(navigate.destination.url)
      if (navigate.cancelable) event.preventDefault()
    })
  })
}

test('shows the address with (at) instead of the at sign', async ({ page }) => {
  await gotoPage(page)

  const button = page.getByRole('button', { name: /Send an email/ })
  await expect(button).toHaveText(`${email.user} (at) ${email.domain}`)
  await expect(page.locator('main')).not.toContainText('@')
  await expect(page.locator('a[href^="mailto:"]')).toHaveCount(0)
})

test('neither the HTML nor any loaded script contains the address', async ({
  page,
}) => {
  const checked: string[] = []
  const leaks: string[] = []
  page.on('response', async (response) => {
    const type = response.request().resourceType()
    if (type !== 'document' && type !== 'script') return
    const body = await response.text().catch(() => '')
    checked.push(response.url())
    if (body.includes(address) || body.includes(`mailto:${email.user}`)) {
      leaks.push(response.url())
    }
  })

  await gotoPage(page)
  await page.waitForLoadState('networkidle')

  expect(checked.length).toBeGreaterThan(1)
  expect(leaks).toEqual([])
  expect(await page.content()).not.toContain(address)
})

test('clicking the button navigates to the right mailto URL', async ({
  page,
}) => {
  await recordNavigations(page)
  await gotoPage(page)

  await page.getByRole('button', { name: /Send an email/ }).click()

  await expect
    .poll(() =>
      page.evaluate(
        () => (window as unknown as { __navigations: string[] }).__navigations,
      ),
    )
    .toEqual([`mailto:${address}`])
})

test('the button works from the keyboard', async ({ page }) => {
  await recordNavigations(page)
  await gotoPage(page)

  await page.getByRole('button', { name: /Send an email/ }).focus()
  await page.keyboard.press('Enter')

  await expect
    .poll(() =>
      page.evaluate(
        () => (window as unknown as { __navigations: string[] }).__navigations,
      ),
    )
    .toEqual([`mailto:${address}`])
})
