export type Status = 'a_venir' | 'en_cours' | 'termine'
export type Project = { id: number; title: string; summary: string; description: string; objectives: string; results: string; status: Status; category: string; client: string; team: string; location: string; start_date: string | null; end_date: string | null; budget: number | string | null; budget_public: boolean; progress: number; image_url: string; published: boolean }
export type Milestone = { id: number; title: string; due_date: string | null; completed: boolean }
export type User = { id: number; name: string; email: string }
export const labels: Record<Status,string> = { a_venir: 'À venir', en_cours: 'En cours', termine: 'Terminé' }
export const emptyProject: Project = { id: 0, title: '', summary: '', description: '', objectives: '', results: '', status: 'a_venir', category: '', client: '', team: '', location: '', start_date: null, end_date: null, budget: null, budget_public: false, progress: 0, image_url: '', published: false }
export async function api<T>(path: string, method = 'GET', body?: unknown): Promise<T> {
 const response = await fetch(`/api${path}`, { method, credentials: 'same-origin', headers: { 'Content-Type': 'application/json', 'X-Lab-Request': '1' }, ...(body === undefined ? {} : {body: JSON.stringify(body)}) })
 let data
 try { data = await response.json() } catch { throw new Error('Réponse du serveur illisible. Vérifiez que le backend est démarré.') }
 if (!response.ok) throw new Error(data.error?.message || 'Une erreur est survenue.')
 return data
}
export const demoProjects: Project[] = [
 { ...emptyProject, id: 1, title: 'Projet manioc', summary: 'Expérimenter ensemble et partager les savoir-faire autour du manioc.', description: 'Un exemple fictif pour découvrir comment le Lab vivant peut présenter une démarche collective, de la définition des besoins à la restitution des apprentissages.', objectives: 'Réunir les participants.\nDocumenter les expérimentations.\nPartager les apprentissages avec la communauté.', status: 'en_cours', category: 'Expérimentation', team: 'Équipe de démonstration', client: 'Client fictif', start_date: '2026-09-01', end_date: '2027-03-31', progress: 45, published: true },
 { ...emptyProject, id: 2, title: 'Projet patate', summary: 'De la première idée à une restitution collective : un exemple de projet achevé.', description: 'Cette réalisation est fictive et sert uniquement à présenter les fonctionnalités de l’application.', objectives: 'Organiser des ateliers participatifs et produire une restitution.', results: 'Trois ateliers et une restitution collective (résultats fictifs).', status: 'termine', category: 'Participation', team: 'Équipe de démonstration', start_date: '2026-04-01', end_date: '2026-08-31', progress: 100, published: true },
 { ...emptyProject, id: 3, title: 'Projet banane', summary: 'Une nouvelle initiative à imaginer avec les acteurs du territoire.', description: 'Un exemple fictif de projet en préparation.', objectives: 'Définir les besoins et construire le calendrier avec les participants.', category: 'Co-création', team: 'Équipe de démonstration', start_date: '2027-02-01', end_date: '2027-06-30', published: true },
]
