import { expect, test } from '@playwright/test'
import { gotoPage } from './helpers.js'

test.describe('content', () => {
  test.beforeEach(async ({ page }) => {
    await gotoPage(page)
  })

  test('shows the name, introduction and page title', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Student software developer',
    )
    await expect(
      page.getByText('I build web applications from small, focused parts'),
    ).toBeVisible()
    await expect(page.locator('header p').first()).toHaveText('Elmeri Kurkela')
  })

  test('lists the facts with their labels', async ({ page }) => {
    const rows = page.locator('main dl > div')
    await expect(rows).toHaveCount(4)
    await expect(rows.locator('dt')).toHaveText([
      'Focus',
      'Based in',
      'Studying',
      'Status',
    ])
    await expect(rows.nth(0).locator('dd')).toHaveText(
      'Full-stack web development',
    )
    await expect(rows.nth(1).locator('dd')).toHaveText('Turku, Finland')
  })

  test('has one h1 and h2 sections in order without skipped levels', async ({
    page,
  }) => {
    const headings = await page
      .locator('main')
      .locator('h1, h2, h3')
      .evaluateAll((elements) =>
        elements.map((element) => ({
          level: Number(element.tagName.slice(1)),
          text: element.textContent?.trim(),
        })),
      )

    expect(headings.filter((heading) => heading.level === 1)).toHaveLength(1)
    expect(
      headings.filter((heading) => heading.level === 2).map((h) => h.text),
    ).toEqual(['Projects', 'About', 'Contact'])
    headings.forEach((heading, index) => {
      if (index === 0) return
      expect(heading.level - headings[index - 1].level).toBeLessThanOrEqual(1)
    })
  })

  test('renders every section as a labelled landmark region', async ({
    page,
  }) => {
    for (const name of [
      'Student software developer',
      'Projects',
      'About',
      'Contact',
    ]) {
      await expect(page.getByRole('region', { name })).toBeAttached()
    }
  })

  test('lists the projects and the about text', async ({ page }) => {
    await expect(page.locator('#projects li').first()).toBeVisible()
    await expect(page.locator('#about')).toContainText('Turku University')
  })

  test('each linked project panel is one https link named by its title', async ({
    page,
  }) => {
    const panels = page.locator('#projects li')
    const count = await panels.count()
    let linked = 0

    for (let i = 0; i < count; i++) {
      const panel = panels.nth(i)
      const links = panel.getByRole('link')
      if ((await links.count()) === 0) continue
      linked++

      await expect(links).toHaveCount(1)
      await expect(links).toHaveAttribute('href', /^https:\/\/\S+$/)
      const title = (await panel
        .getByRole('heading', { level: 3 })
        .textContent())!
      await expect(links).toHaveAccessibleName(
        new RegExp(title.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')),
      )
    }
    expect(linked).toBeGreaterThan(0)
  })
})

test('contact links to the GitHub and LinkedIn profiles', async ({ page }) => {
  await gotoPage(page)
  const contact = page.locator('#contact')
  await expect(
    contact.getByRole('link', { name: 'GitHub', exact: true }),
  ).toHaveAttribute('href', 'https://github.com/elmeri-kurkela')
  await expect(
    contact.getByRole('link', { name: 'LinkedIn', exact: true }),
  ).toHaveAttribute(
    'href',
    'https://www.linkedin.com/in/elmeri-kurkela-560a8334a/',
  )
})

test.describe('initial hash', () => {
  test('a malformed hash still renders the page', async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))

    await gotoPage(page, '/#%')

    await expect(page.locator('#contact')).toBeAttached()
    expect(errors).toEqual([])
  })

  test('a valid hash scrolls to its section', async ({ page }) => {
    await gotoPage(page, '/#about')

    await expect
      .poll(() =>
        page.evaluate(
          () => document.getElementById('about')!.getBoundingClientRect().top,
        ),
      )
      .toBeLessThan(200)
    expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(0)
  })

  test('an unknown hash leaves the page at the top', async ({ page }) => {
    await gotoPage(page, '/#nothing-here')
    expect(await page.evaluate(() => window.scrollY)).toBe(0)
  })
})
