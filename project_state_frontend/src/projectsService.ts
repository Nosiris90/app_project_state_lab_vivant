import { demoProjects, type Project, type ProjectStatus } from './projects'
export type Mode = 'demo' | 'api'
export type ProjectsService = { mode: Mode; read: (status: ProjectStatus, signal?: AbortSignal) => Promise<Project[]> }
export function createProjectsService(mode: Mode, baseUrl = ''): ProjectsService {
  return { mode, async read(status, signal) {
    if (mode === 'demo') return demoProjects.filter(project => project.status === status).map(project => ({ ...project }))
    try {
      const timeout = AbortSignal.timeout(8000)
      const response = await fetch(`${baseUrl.replace(/\/$/, '')}/api/projects?status=${status}`, { cache: 'no-store', signal: signal ? AbortSignal.any([signal, timeout]) : timeout })
      if (!response.ok) throw new Error('http')
      const data: unknown = await response.json()
      if (!data || typeof data !== 'object' || !('projects' in data) || !Array.isArray(data.projects) || !data.projects.every(isProject)) throw new Error('contract')
      if (data.projects.some(project => project.status !== status) || new Set(data.projects.map(project => project.id)).size !== data.projects.length) throw new Error('contract')
      return data.projects.sort((a, b) => a.id - b.id)
    } catch {
      throw new Error('Impossible de charger les projets. Vérifiez que le service est disponible, puis réessayez.')
    }
  } }
}
function isProject(value: unknown): value is Project {
  if (!value || typeof value !== 'object') return false
  const p = value as Partial<Project>
  return Number.isSafeInteger(p.id) && typeof p.title === 'string' && typeof p.summary === 'string' && (p.status === 'en_cours' || p.status === 'termine')
}
const configuredMode = import.meta.env.VITE_DATA_MODE ?? 'demo'
if (configuredMode !== 'demo' && configuredMode !== 'api') throw new Error('VITE_DATA_MODE doit être demo ou api')
export const projectsService = createProjectsService(configuredMode, import.meta.env.VITE_API_BASE_URL ?? '')
