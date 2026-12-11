export function createProjectsController(projectModel) {
  return async function listProjects(req, res) {
    const { status } = req.query;
    if (typeof status !== 'string' || !['en_cours', 'termine'].includes(status)) {
      return res.status(400).json({ error: { message: 'Indiquez un seul statut valide : en_cours ou termine.' } });
    }
    try {
      const projects = await projectModel.findByStatus(status);
      return res.status(200).json({ projects });
    } catch {
      // Aucune information SQL, configuration ou donnée de connexion en réponse.
      return res.status(503).json({ error: { message: 'Les projets sont temporairement indisponibles. Veuillez réessayer plus tard.' } });
    }
  };
}
