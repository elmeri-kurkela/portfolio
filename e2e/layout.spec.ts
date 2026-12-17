import { expect, test } from '@playwright/test'
import { gotoPage, scrollToBottom } from './helpers.js'

const widths = [320, 375, 768, 1024, 1440]

test.describe('horizontal overflow', () => {
  // Mobile emulation widens the layout viewport instead of overflowing,
  // so these widths are checked in the desktop browser only.
  test.skip(({ isMobile }) => isMobile, 'needs a resizable desktop viewport')

  for (const width of widths) {
    test(`none at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 })
      await gotoPage(page)
      await scrollToBottom(page)

      const { overflow, wide } = await page.evaluate(() => {
        const root = document.documentElement
        const wideElements = Array.from(document.body.querySelectorAll('*'))
          .filter(
            (element) =>
              element.getBoundingClientRect().right > root.clientWidth + 1,
          )
          .map((element) => `${element.tagName}.${element.className}`)
        return {
          overflow: root.scrollWidth - root.clientWidth,
          wide: wideElements,
        }
      })

      expect(overflow).toBeLessThanOrEqual(0)
      expect(wide).toEqual([])
    })
  }
})
