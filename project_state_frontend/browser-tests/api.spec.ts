import { expect, test } from '@playwright/test'
for (const width of [375, 1440]) {
  test(`API simulée : vide, panne, reprise et reclassement à ${width}px`, async ({ page }) => {
    let failed = false
    let finished = false
    await page.route('**/api/projects?*', async route => {
      const status = new URL(route.request().url()).searchParams.get('status')
      if (failed) return route.fulfill({ status: 503, json: { error: { message: 'Panne simulée' } } })
      const projects = (finished ? status === 'termine' : status === 'en_cours')
        ? [{ id: 40, title: 'Projet du réseau simulé', summary: 'Fixture navigateur', status }] : []
      await route.fulfill({ json: { projects } })
    })
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    await expect(page.getByText('Projet du réseau simulé')).toBeVisible()
    await page.getByRole('button', { name: 'Terminés', exact: true }).click()
    await expect(page.getByText(/Aucun projet terminé/)).toBeVisible()
    failed = true
    await page.getByRole('button', { name: 'Actualiser' }).click()
    await expect(page.getByRole('alert')).toBeVisible()
    await page.screenshot({ path: `../rapports/preuves/S2-FE-erreur-${width}.png`, fullPage: true })
    failed = false
    finished = true
    await page.getByRole('button', { name: 'Réessayer' }).click()
    await expect(page.getByText('Projet du réseau simulé')).toBeVisible()
    await expect(page.getByRole('alert')).toHaveCount(0)
    await page.getByRole('button', { name: 'En cours', exact: true }).click()
    await expect(page.getByText(/Aucun projet en cours/)).toBeVisible()
    await expect(page.locator('.card')).toHaveCount(0)
    await page.screenshot({ path: `../rapports/preuves/S2-FE-vide-${width}.png`, fullPage: true })
  })
}
