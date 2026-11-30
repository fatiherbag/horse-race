import { test, expect, type Page } from '@playwright/test'

const panel = (page: Page, title: string) =>
  page.locator('section.panel', { has: page.getByRole('heading', { name: title, level: 2 }) })

test.describe('Horse race', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('shows 20 horses and only allows Generate before a program exists', async ({ page }) => {
    await expect(panel(page, 'Horse List (1- 20)').locator('tbody tr')).toHaveCount(20)
    await expect(page.getByRole('button', { name: 'Generate Program' })).toBeEnabled()
    await expect(page.getByRole('button', { name: 'START' })).toBeDisabled()
    await expect(panel(page, 'Program')).toContainText('No program yet.')
  })

  test('generates a 6-round program with 10 horses per round', async ({ page }) => {
    await page.getByRole('button', { name: 'Generate Program' }).click()

    const rounds = panel(page, 'Program').locator('.round-table')
    await expect(rounds).toHaveCount(6)
    await expect(rounds.locator('h3')).toHaveText([
      'Round 1 - 1200m',
      'Round 2 - 1400m',
      'Round 3 - 1600m',
      'Round 4 - 1800m',
      'Round 5 - 2000m',
      'Round 6 - 2200m',
    ])
    for (const round of await rounds.all()) {
      await expect(round.locator('tbody tr')).toHaveCount(10)
    }
    await expect(page.getByRole('button', { name: 'START' })).toBeEnabled()
  })

  test('pauses and resumes the race', async ({ page }) => {
    await page.getByRole('button', { name: 'Generate Program' }).click()
    await page.getByRole('button', { name: 'START' }).click()

    await expect(page.getByRole('button', { name: 'PAUSE' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Generate Program' })).toBeDisabled()

    await page.getByRole('button', { name: 'PAUSE' }).click()
    await expect(page.getByRole('button', { name: 'START' })).toBeEnabled()
    await expect(page.getByRole('button', { name: 'Generate Program' })).toBeEnabled()
  })

  test('runs all 6 rounds and shows the results in order', async ({ page }) => {
    test.setTimeout(120_000)

    await page.getByRole('button', { name: 'Generate Program' }).click()
    await page.getByRole('button', { name: 'START' }).click()

    const results = panel(page, 'Results').locator('.round-table')
    await expect(results.first().locator('h3')).toHaveText('Round 1 - 1200m', { timeout: 30_000 })
    await expect(results).toHaveCount(6, { timeout: 100_000 })
    await expect(results.last().locator('h3')).toHaveText('Round 6 - 2200m')
    for (const result of await results.all()) {
      await expect(result.locator('tbody tr')).toHaveCount(10)
    }

    await expect(page.getByRole('button', { name: 'START' })).toBeDisabled()
    await expect(page.getByRole('button', { name: 'Generate Program' })).toBeEnabled()
  })
})
