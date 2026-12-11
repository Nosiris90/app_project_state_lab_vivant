export type ProjectStatus = 'en_cours' | 'termine'
export type Project = { id: number; title: string; summary: string; status: ProjectStatus }
export const demoProjects: Project[] = [
  { id: 1, title: 'Atelier média de démonstration', summary: 'Projet fictif : des résidents explorent la création de récits audio pour partager la vie de leur quartier.', status: 'en_cours' },
  { id: 2, title: 'Jardin collectif de démonstration', summary: 'Projet fictif : un espace de rencontre pour imaginer ensemble des pratiques de jardinage et de partage.', status: 'en_cours' },
  { id: 3, title: 'Exposition de démonstration', summary: 'Projet fictif : une exposition collective a réuni les récits et les créations des résidents.', status: 'termine' },
]
