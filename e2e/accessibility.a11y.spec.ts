import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test.describe('Accessibility', () => {
  test('home page should have no accessibility violations', async ({ page }) => {
    await page.goto('/pt')
    await page.waitForLoadState('networkidle')
    
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'])
      .analyze()
    
    expect(accessibilityScanResults.violations).toEqual([])
  })

  test('about page should have no accessibility violations', async ({ page }) => {
    await page.goto('/pt/about')
    await page.waitForLoadState('networkidle')
    
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'])
      .analyze()
    
    expect(accessibilityScanResults.violations).toEqual([])
  })

  test('projects page should have no accessibility violations', async ({ page }) => {
    await page.goto('/pt/projects')
    await page.waitForLoadState('networkidle')
    
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'])
      .analyze()
    
    expect(accessibilityScanResults.violations).toEqual([])
  })

  test('skills page should have no accessibility violations', async ({ page }) => {
    await page.goto('/pt/skills')
    await page.waitForLoadState('networkidle')
    
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'])
      .analyze()
    
    expect(accessibilityScanResults.violations).toEqual([])
  })

  test('experience page should have no accessibility violations', async ({ page }) => {
    await page.goto('/pt/experience')
    await page.waitForLoadState('networkidle')
    
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'])
      .analyze()
    
    expect(accessibilityScanResults.violations).toEqual([])
  })

  test('contact page should have no accessibility violations', async ({ page }) => {
    await page.goto('/pt/contact')
    await page.waitForLoadState('networkidle')
    
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'])
      .analyze()
    
    expect(accessibilityScanResults.violations).toEqual([])
  })

  test('resume page should have no accessibility violations', async ({ page }) => {
    await page.goto('/pt/resume')
    await page.waitForLoadState('networkidle')
    
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'])
      .analyze()
    
    expect(accessibilityScanResults.violations).toEqual([])
  })

  test('should have proper heading hierarchy', async ({ page }) => {
    await page.goto('/pt')
    
    const headings = await page.locator('h1, h2, h3, h4, h5, h6').all()
    let lastLevel = 0
    
    for (const heading of headings) {
      const tagName = await heading.evaluate(el => el.tagName.toLowerCase())
      const level = parseInt(tagName.charAt(1))
      
      if (lastLevel > 0) {
        expect(level).toBeLessThanOrEqual(lastLevel + 1)
      }
      lastLevel = level
    }
  })

  test('should have proper landmark regions', async ({ page }) => {
    await page.goto('/pt')
    
    // Check for main landmarks
    await expect(page.locator('main')).toBeVisible()
    await expect(page.locator('header')).toBeVisible()
    await expect(page.locator('footer')).toBeVisible()
    await expect(page.locator('nav')).toBeVisible()
  })

  test('should have proper focus management', async ({ page }) => {
    await page.goto('/pt')
    
    // Tab through focusable elements
    await page.keyboard.press('Tab')
    const firstFocused = await page.evaluate(() => document.activeElement?.tagName)
    expect(firstFocused).toBeTruthy()
    
    // Check focus styles are visible
    const focusedElement = await page.locator(':focus')
    await expect(focusedElement).toBeVisible()
  })

  test('should support reduced motion', async ({ page }) => {
    // Set reduced motion preference
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/pt')
    
    // Animations should be disabled or very fast
    const animatedElements = await page.locator('[style*="animation"], [class*="animate"]').all()
    
    for (const element of animatedElements) {
      const animationDuration = await element.evaluate(el => 
        window.getComputedStyle(el).animationDuration
      )
      // Should be 0.01ms or instant
      expect(animationDuration).toMatch(/0\.01ms|0s/)
    }
  })

  test('should have sufficient color contrast', async ({ page }) => {
    await page.goto('/pt')
    
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['cat.color'])
      .analyze()
    
    const colorViolations = accessibilityScanResults.violations.filter(v => 
      v.id.includes('color') || v.id.includes('contrast')
    )
    
    expect(colorViolations).toEqual([])
  })

  test('should have alt text for all images', async ({ page }) => {
    await page.goto('/pt')
    
    const images = await page.locator('img').all()
    
    for (const img of images) {
      const alt = await img.getAttribute('alt')
      // Either has alt text or is decorative (alt="")
      expect(alt).not.toBeNull()
    }
  })

  test('should have proper form labels', async ({ page }) => {
    await page.goto('/pt/contact')
    
    const inputs = await page.locator('input, textarea, select').all()
    
    for (const input of inputs) {
      const id = await input.getAttribute('id')
      const label = await page.locator(`label[for="${id}"]`).count()
      const ariaLabel = await input.getAttribute('aria-label')
      const ariaLabelledby = await input.getAttribute('aria-labelledby')
      
      // Each input should have an associated label
      expect(label > 0 || ariaLabel || ariaLabelledby).toBeTruthy()
    }
  })
})