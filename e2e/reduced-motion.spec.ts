import { expect, test, type Locator } from '@playwright/test'
import {
  dockedStatus,
  gotoPage,
  heroStatus,
  scrollToSection,
  scrollToTop,
} from './helpers.js'

test.use({ reducedMotion: 'reduce' })

test('all plot lines are drawn from the first frame', async ({ page }) => {
  await gotoPage(page)

  expect(
    await page.evaluate(() => document.documentElement.dataset.plotLines),
  ).toBeUndefined()

  const hidden = await page.evaluate(
    () =>
      Array.from(document.querySelectorAll('[data-line]')).filter((element) =>
        ['::before', '::after'].some((pseudo) =>
          getComputedStyle(element, pseudo).clipPath.includes('100%'),
        ),
      ).length,
  )
  expect(hidden).toBe(0)
})

test('scrolling is not smooth', async ({ page }) => {
  await gotoPage(page)
  const behavior = await page.evaluate(
    () => getComputedStyle(document.documentElement).scrollBehavior,
  )
  expect(behavior).toBe('auto')
})

/** Transform and running animations of an element over the next frames. */
function sampleFrames(target: Locator): Promise<string[]> {
  return target.evaluate(
    (element: HTMLElement) =>
      new Promise<string[]>((resolve) => {
        const seen: string[] = []
        const sample = () => {
          seen.push(
            `${getComputedStyle(element).transform}|${element.getAnimations().length}`,
          )
          if (seen.length < 8) requestAnimationFrame(sample)
          else resolve(seen)
        }
        sample()
      }),
  )
}

test('the status changes place without animation', async ({ page }) => {
  await gotoPage(page)

  // Wheel input counts as visitor input, which would start the glide
  // if reduced motion were not respected.
  await page.mouse.move(100, 400)
  await page.mouse.wheel(0, 1)
  await scrollToSection(page, 'projects')
  await expect(dockedStatus(page)).toBeVisible()
  expect(new Set(await sampleFrames(dockedStatus(page)))).toEqual(
    new Set(['none|0']),
  )

  await page.mouse.wheel(0, -1)
  await scrollToTop(page)
  await expect(heroStatus(page)).toBeVisible()
  expect(new Set(await sampleFrames(heroStatus(page)))).toEqual(
    new Set(['none|0']),
  )
})
