import assert from 'node:assert/strict';
const base = process.env.API_URL || 'http://127.0.0.1:3001';
const id = process.argv[2] === undefined ? undefined : Number(process.argv[2]);
if (id !== undefined) assert.ok(Number.isSafeInteger(id), 'Fournir un id entier');
const groups = {};
for (const status of ['en_cours', 'termine']) {
  const response = await fetch(`${base}/api/projects?status=${status}`, { cache: 'no-store', signal: AbortSignal.timeout(8000) });
  assert.equal(response.status, 200, `Lecture ${status} indisponible (HTTP ${response.status})`);
  const { projects } = await response.json();
  assert.ok(Array.isArray(projects));
  assert.ok(projects.every(p => Number.isSafeInteger(p.id) && typeof p.title === 'string' && typeof p.summary === 'string' && p.status === status));
  assert.ok(projects.every((p, index) => index === 0 || projects[index - 1].id < p.id));
  groups[status] = projects.map(p => p.id);
}
assert.equal(groups.en_cours.some(value => groups.termine.includes(value)), false, 'Un id apparaît dans les deux catégories');
console.log(JSON.stringify({ date: new Date().toISOString(), api: base, counts: Object.fromEntries(Object.entries(groups).map(([key, ids]) => [key, ids.length])), ...(id === undefined ? {} : { projectId: id, categories: Object.keys(groups).filter(key => groups[key].includes(id)) }) }, null, 2));
