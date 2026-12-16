import { test, expect } from '@playwright/test';

test.describe('Home Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/pt');
  });

  test('should load successfully', async ({ page }) => {
    await expect(page).toHaveTitle(/Heberth Silva/);
  });

  test('should have hero section with name', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Heberth Silva');
  });

  test('should have navigation links', async ({ page }) => {
    await expect(page.locator('nav a[href="/pt"]')).toBeVisible();
    await expect(page.locator('nav a[href="/pt/about"]')).toBeVisible();
    await expect(page.locator('nav a[href="/pt/projects"]')).toBeVisible();
    await expect(page.locator('nav a[href="/pt/skills"]')).toBeVisible();
    await expect(page.locator('nav a[href="/pt/experience"]')).toBeVisible();
    await expect(page.locator('nav a[href="/pt/contact"]')).toBeVisible();
    await expect(page.locator('nav a[href="/pt/resume"]')).toBeVisible();
  });

  test('should have stats section', async ({ page }) => {
    await expect(page.locator('text=Anos de Experiência')).toBeVisible();
    await expect(page.locator('text=Projetos Entregues')).toBeVisible();
  });

  test('should have featured projects', async ({ page }) => {
    await expect(page.locator('text=Projetos em Destaque')).toBeVisible();
    await expect(page.locator('text=CRUD CEP C#')).toBeVisible();
    await expect(page.locator('text=SPTRANS Service')).toBeVisible();
  });

  test('should have skills highlight', async ({ page }) => {
    await expect(page.locator('text=Principais Tecnologias')).toBeVisible();
    await expect(page.locator('text=Backend')).toBeVisible();
    await expect(page.locator('text=Frontend')).toBeVisible();
    await expect(page.locator('text=Cloud & DevOps')).toBeVisible();
  });

  test('should have CTA section', async ({ page }) => {
    await expect(page.locator('text=Vamos construir algo incrível juntos')).toBeVisible();
    await expect(page.locator('a[href="/pt/contact"]')).toBeVisible();
    await expect(page.locator('a[href="/pt/resume"]')).toBeVisible();
  });

  test('should switch language to English', async ({ page }) => {
    await page.click('button:has-text("Português")');
    await page.click('text=English');
    await expect(page).toHaveURL('/en');
    await expect(page.locator('h1')).toContainText('Heberth Silva');
    await expect(page.locator('text=FullStack Developer')).toBeVisible();
  });

  test('should toggle theme', async ({ page }) => {
    // Check initial theme (should be dark by default)
    await expect(page.locator('html')).toHaveClass(/dark/);

    // Click theme toggle
    await page.click('button[aria-label="Change theme"]');
    await page.click('text=Light');

    // Check light theme applied
    await expect(page.locator('html')).toHaveClass(/light/);
  });
});

test.describe('Responsive Design', () => {
  test('should work on mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/pt');

    await expect(page.locator('h1')).toBeVisible();

    // Mobile menu should be accessible
    await page.click('button[aria-label="Open menu"]');
    await expect(page.locator('nav a[href="/pt/about"]')).toBeVisible();
  });

  test('should work on tablet viewport', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('/pt');

    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('nav')).toBeVisible();
  });
});
