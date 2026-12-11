import { describe, expect, it } from 'vitest'
import { demoProjects } from './projects'
import { loadProjects, projectsReducer, selectCategory, selectVisibleProjects } from './projectsSlice'

describe('Redux — catégories et concurrence', () => {
  it('initial → chargement → succès, filtre et tri', () => {
    const initial = projectsReducer(undefined, { type: 'init' })
    expect(initial.selected).toBe('en_cours')
    const loading = projectsReducer(initial, loadProjects.pending('request', 'en_cours'))
    expect(loading.categories.en_cours.status).toBe('loading')
    const success = projectsReducer(loading, loadProjects.fulfilled([...demoProjects].reverse(), 'request', 'en_cours'))
    expect(selectVisibleProjects({ projects: success }).map(p => p.id)).toEqual([1, 2])
  })
  it('échec puis reprise efface l’erreur de la catégorie', () => {
    const loading = projectsReducer(undefined, loadProjects.pending('request', 'termine'))
    const failure = projectsReducer(loading, loadProjects.rejected(new Error('Indisponible'), 'request', 'termine'))
    expect(failure.categories.termine.error).toBe('Indisponible')
    expect(projectsReducer(failure, loadProjects.pending('retry', 'termine')).categories.termine.error).toBeNull()
    expect(failure.categories.en_cours.status).toBe('idle')
  })
  it('ignore succès et erreur anciens pour la même catégorie', () => {
    let state = projectsReducer(undefined, loadProjects.pending('old', 'en_cours'))
    state = projectsReducer(state, loadProjects.pending('new', 'en_cours'))
    state = projectsReducer(state, loadProjects.fulfilled([], 'new', 'en_cours'))
    state = projectsReducer(state, loadProjects.fulfilled(demoProjects, 'old', 'en_cours'))
    state = projectsReducer(state, loadProjects.rejected(new Error('Ancienne panne'), 'old', 'en_cours'))
    expect(state.categories.en_cours.items).toEqual([])
    expect(state.categories.en_cours.status).toBe('succeeded')
  })
  it('une réponse de l’autre catégorie ne change pas la sélection', () => {
    let state = projectsReducer(undefined, loadProjects.pending('active', 'en_cours'))
    state = projectsReducer(state, selectCategory('termine'))
    state = projectsReducer(state, loadProjects.fulfilled(demoProjects, 'active', 'en_cours'))
    expect(state.selected).toBe('termine')
    expect(selectVisibleProjects({ projects: state })).toEqual([])
  })
})
