import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { Project, ProjectStatus } from './projects'
import { loadProjects, selectCategory, selectCurrentCategory, selectVisibleProjects } from './projectsSlice'
import { projectsService, type Mode } from './projectsService'
import type { AppDispatch, RootState } from './store'
import './App.css'

export function ProjectCard({ project }: { project: Project }) {
  return <li className="card"><span className={`status ${project.status}`}>{project.status === 'en_cours' ? 'En cours' : 'Terminé'}</span><h3>{project.title}</h3><p>{project.summary}</p></li>
}
export function ProjectList({ projects }: { projects: Project[] }) {
  return <ul className="projects">{projects.map(project => <ProjectCard key={project.id} project={project} />)}</ul>
}
export default function ProjectsPage({ mode = projectsService.mode }: { mode?: Mode }) {
  const dispatch = useDispatch<AppDispatch>()
  const selected = useSelector((state: RootState) => state.projects.selected)
  const { status, error } = useSelector(selectCurrentCategory)
  const projects = useSelector(selectVisibleProjects)
  useEffect(() => {
    const request = dispatch(loadProjects(selected))
    return () => request.abort()
  }, [dispatch, selected])
  const changeCategory = (category: ProjectStatus) => { dispatch(selectCategory(category)) }
  return <><a className="skip" href="#contenu">Aller aux projets</a><header><span className="brand">TVC22<span>LAB VIVANT</span></span><span className="header-note">Un espace pour faire ensemble</span></header>
    <main id="contenu" tabIndex={-1}><section className="intro"><p className="eyebrow">EXPLORER · PARTICIPER · PARTAGER</p><h1>Projets du <br />Lab vivant</h1><p className="lead">Découvrez les initiatives qui font vivre les idées et les liens dans notre communauté.</p></section>
      {mode === 'demo' ? <aside className="notice"><strong>Mode démonstration</strong> — Données fictives pour la présentation universitaire.</aside> : <aside className="notice"><strong>Projets du Lab vivant</strong> — Découvrez les initiatives en cours et les réalisations terminées.</aside>}
      <div className="categories" role="group" aria-label="Catégories de projets">
        <button type="button" aria-pressed={selected === 'en_cours'} aria-controls="catalogue" onClick={() => changeCategory('en_cours')}>En cours</button>
        <button type="button" aria-pressed={selected === 'termine'} aria-controls="catalogue" onClick={() => changeCategory('termine')}>Terminés</button>
      </div>
      <section id="catalogue" aria-labelledby="projects-title" aria-busy={status === 'loading'}>
        <div className="section-heading"><h2 id="projects-title">{selected === 'en_cours' ? 'Projets en cours' : 'Projets terminés'}</h2><button className="refresh" type="button" disabled={status === 'loading'} onClick={() => void dispatch(loadProjects(selected))}>Actualiser</button></div>
        <div aria-live="polite" aria-atomic="true" className="result-status">
          {(status === 'idle' || status === 'loading') && <p role="status">Chargement des projets…</p>}
          {status === 'succeeded' && <p role="status">{projects.length ? `${projects.length} projet${projects.length > 1 ? 's' : ''} ${selected === 'en_cours' ? 'en cours' : projects.length > 1 ? 'terminés' : 'terminé'}` : `Aucun projet ${selected === 'en_cours' ? 'en cours' : 'terminé'} n’est disponible pour le moment.`}</p>}
        </div>
        {status === 'failed' && <div className="error"><p role="alert">{error}</p><button onClick={() => void dispatch(loadProjects(selected))}>Réessayer</button></div>}
        {status === 'succeeded' && projects.length > 0 && <ProjectList projects={projects} />}
      </section><footer>Lab vivant TVC22 · Des idées et des projets pour notre communauté.</footer>
    </main></>
}
