export const SELECT_PROJECTS = 'SELECT id, title, summary, status FROM projects WHERE status = ? ORDER BY id ASC';

export function createProjectModel(getPool) {
  return {
    async findByStatus(status) {
      const [rows] = await getPool().execute({ sql: SELECT_PROJECTS, timeout: 5000 }, [status]);
      // Projection explicite : aucun champ interne ne traverse le contrat HTTP.
      return rows.map(row => {
        const id = Number(row.id);
        if (!Number.isSafeInteger(id) || typeof row.title !== 'string' || typeof row.summary !== 'string'
          || !['en_cours', 'termine'].includes(row.status)) throw new Error('Données incompatibles avec le contrat');
        return { id, title: row.title, summary: row.summary, status: row.status };
      });
    },
  };
}
