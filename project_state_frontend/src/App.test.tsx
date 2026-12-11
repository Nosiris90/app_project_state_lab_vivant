import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Provider } from 'react-redux'
import { expect, it, vi } from 'vitest'
import ProjectsPage from './App'
import { createStore } from './store'
import { createProjectsService, type Mode } from './projectsService'
import { demoProjects } from './projects'
function renderPage(mode: Mode) {
  const store = createStore(createProjectsService(mode))
  render(<Provider store={store}><ProjectsPage mode={mode} /></Provider>)
  return store
}
it('TR01 : rendu démo avec Provider, catégories et uniquement les actifs, sans réseau', async () => {
  const network = vi.fn()
  vi.stubGlobal('fetch', network)
  renderPage('demo')
  expect(screen.getByRole('heading', { name: 'Projets du Lab vivant', level: 1 })).toBeVisible()
  expect(screen.getByText('Terminés')).toBeVisible()
  expect(screen.getByRole('button', { name: 'En cours' })).toHaveAttribute('aria-pressed', 'true')
  expect(screen.getByText(/Données fictives/)).toBeVisible()
  for (const p of demoProjects.slice(0, 2)) expect(await screen.findByRole('heading', { name: p.title })).toBeVisible()
  expect(screen.queryByText(demoProjects[2].title)).not.toBeInTheDocument()
  expect(screen.getAllByText('En cours').length).toBe(3)
  expect(network).not.toHaveBeenCalled()
})
it('TI01 : chargement puis réponse HTTP 200 via Redux et service réel', async () => {
  let respond!: (response: Response) => void
  const network = vi.fn(() => new Promise<Response>(resolve => { respond = resolve }))
  vi.stubGlobal('fetch', network)
  renderPage('api')
  expect(screen.getByRole('status')).toHaveTextContent('Chargement')
  respond(Response.json({ projects: [{ id: 10, title: 'Projet reçu du réseau simulé', summary: 'Résumé simulé', status: 'en_cours' }] }))
  expect(await screen.findByRole('heading', { name: 'Projet reçu du réseau simulé' })).toBeVisible()
  expect(network).toHaveBeenCalledWith('/api/projects?status=en_cours', expect.objectContaining({ signal: expect.any(AbortSignal) }))
})
it('TI02 : liste vide distincte de l’erreur', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(Response.json({ projects: [] })))
  renderPage('api')
  expect(await screen.findByText('Aucun projet en cours n’est disponible pour le moment.')).toBeVisible()
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
})
it('TI03 : HTTP 503 sans repli fictif puis réessai réussi', async () => {
  const network = vi.fn().mockResolvedValueOnce(Response.json({ error: { message: 'Stockage indisponible' } }, { status: 503 }))
    .mockResolvedValueOnce(Response.json({ projects: [{ id: 20, title: 'Projet après reprise', summary: 'Reprise simulée', status: 'en_cours' }] }))
  vi.stubGlobal('fetch', network)
  renderPage('api')
  expect(await screen.findByRole('alert')).toHaveTextContent('Impossible de charger')
  expect(screen.queryByText(demoProjects[0].title)).not.toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: 'Réessayer' }))
  expect(await screen.findByText('Projet après reprise')).toBeVisible()
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
})
it.each(['network', 'invalid-json'])('erreur %s rendue sans données fictives', async kind => {
  vi.stubGlobal('fetch', kind === 'network' ? vi.fn().mockRejectedValue(new TypeError('Failed to fetch')) : vi.fn().mockResolvedValue(Response.json({ projects: [{ id: 'incorrect' }] })))
  renderPage('api')
  expect(await screen.findByRole('alert')).toBeVisible()
  expect(screen.queryByText(demoProjects[0].title)).not.toBeInTheDocument()
})

it('navigation au clavier vers les terminés puis retour aux actifs', async () => {
  const user = userEvent.setup()
  renderPage('demo')
  await screen.findByText(demoProjects[0].title)
  screen.getByRole('button', { name: 'En cours' }).focus()
  await user.tab()
  expect(screen.getByRole('button', { name: 'Terminés' })).toHaveFocus()
  await user.keyboard('{Enter}')
  expect(await screen.findByText(demoProjects[2].title)).toBeVisible()
  expect(screen.queryByText(demoProjects[0].title)).not.toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Terminés' })).toHaveAttribute('aria-pressed', 'true')
  expect(screen.getByText('Terminé', { exact: true })).toBeVisible()
  await user.click(screen.getByRole('button', { name: 'En cours' }))
  expect(await screen.findByText(demoProjects[0].title)).toBeVisible()
})
it('catégorie terminée vide et actualisation conservent le focus', async () => {
  const user = userEvent.setup()
  vi.stubGlobal('fetch', vi.fn().mockImplementation(() => Promise.resolve(Response.json({ projects: [] }))))
  renderPage('api')
  await screen.findByText(/Aucun projet en cours/)
  await user.click(screen.getByRole('button', { name: 'Terminés' }))
  expect(await screen.findByText(/Aucun projet terminé/)).toBeVisible()
  await user.click(screen.getByRole('button', { name: 'Actualiser' }))
  await screen.findByText(/Aucun projet terminé/)
  expect(screen.getByRole('button', { name: 'Actualiser' })).toHaveFocus()
})
it('deux bascules rapides ignorent les réponses tardives', async () => {
  const replies: ((value: Response) => void)[] = []
  vi.stubGlobal('fetch', vi.fn(() => new Promise<Response>(resolve => replies.push(resolve))))
  renderPage('api')
  await userEvent.click(screen.getByRole('button', { name: 'Terminés' }))
  await userEvent.click(screen.getByRole('button', { name: 'En cours' }))
  await act(async () => { replies[2](Response.json({ projects: [{ ...demoProjects[0], title: 'Réponse récente' }] })) })
  expect(await screen.findByText('Réponse récente')).toBeVisible()
  await act(async () => {
    replies[1](Response.json({ projects: [demoProjects[2]] }))
    replies[0](Response.json({ projects: [demoProjects[0]] }))
  })
  expect(screen.getByText('Réponse récente')).toBeVisible()
  expect(screen.queryByText(demoProjects[0].title)).not.toBeInTheDocument()
  expect(screen.queryByText(demoProjects[2].title)).not.toBeInTheDocument()
})
it.each(['mauvais statut', 'identifiant dupliqué'])('refuse le contrat incohérent : %s', async kind => {
  const projects = kind === 'mauvais statut' ? [demoProjects[2]] : [demoProjects[0], demoProjects[0]]
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(Response.json({ projects })))
  renderPage('api')
  expect(await screen.findByRole('alert')).toBeVisible()
})
