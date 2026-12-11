import { expect, test } from '@playwright/test'
for (const width of [375, 1440]) {
  test(`lecture réelle API et MySQL à ${width}px sans mutation`, async ({ page, request }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    for (const [status, label] of [['en_cours', 'En cours'], ['termine', 'Terminés']]) {
      const response = await request.get(`/api/projects?status=${status}`)
      expect(response.status()).toBe(200)
      const { projects } = await response.json()
      await page.getByRole('button', { name: label, exact: true }).click()
      await expect(page.locator('.card')).toHaveCount(projects.length)
      for (const [index, project] of projects.entries()) {
        const card = page.locator('.card').nth(index)
        await expect(card.getByRole('heading')).toHaveText(project.title)
        await expect(card.locator('p')).toHaveText(project.summary)
        await expect(card.locator('.status')).toHaveText(status === 'en_cours' ? 'En cours' : 'Terminé')
      }
      await expect(page.getByRole('alert')).toHaveCount(0)
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
    }
  })
}
