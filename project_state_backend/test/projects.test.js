import { test } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { createProjectModel, SELECT_PROJECTS } from '../src/models/Project.js';
import { createDatabase } from '../src/db/pool.js';

const fixtures = [
  { id: 3, title: 'Fictif terminé', summary: 'Test uniquement', status: 'termine' },
  { id: 2, title: 'Fictif actif B', summary: 'Test uniquement', status: 'en_cours' },
  { id: 1, title: 'Fictif actif A', summary: 'Test uniquement', status: 'en_cours' },
];
for (const status of ['en_cours', 'termine']) {
  test(`HTTP 200 ${status} — modèle simulé, filtre et ordre`, async () => {
    const calls = [];
    const model = { async findByStatus(value) {
      calls.push(value);
      return fixtures.filter(p => p.status === value).sort((a, b) => a.id - b.id);
    } };
    const response = await request(createApp(model)).get(`/api/projects?status=${status}`).expect(200).expect('Content-Type', /json/);
    assert.deepEqual(calls, [status]);
    assert.deepEqual(response.body.projects.map(p => p.id), status === 'en_cours' ? [1, 2] : [3]);
    assert.ok(response.body.projects.every(p => p.status === status));
    assert.deepEqual(Object.keys(response.body.projects[0]), ['id', 'title', 'summary', 'status']);
  });
}
test('HTTP 200 vide', async () => {
  const response = await request(createApp({ findByStatus: async () => [] })).get('/api/projects?status=en_cours').expect(200);
  assert.deepEqual(response.body, { projects: [] });
});
for (const query of ['', '?status=', '?status=inconnu', '?status=en_cours&status=en_cours', '?status=en_cours&status=termine', '?status[]=en_cours', '?status=EN_COURS', '?status=%27%20OR%201=1']) {
  test(`HTTP 400 sans appel au modèle : ${query || 'absent'}`, async () => {
    let calls = 0;
    const response = await request(createApp({ findByStatus: async () => { calls++; return []; } }))
      .get(`/api/projects${query}`).expect(400);
    assert.equal(calls, 0);
    assert.equal(typeof response.body.error.message, 'string');
  });
}
test('HTTP 503 — panne simulée sans fuite technique', async () => {
  const app = createApp({ findByStatus: async () => { throw new Error('ECONNREFUSED secret SQL DB_PASSWORD'); } });
  const response = await request(app).get('/api/projects?status=en_cours').expect(503);
  assert.deepEqual(response.body, { error: { message: 'Les projets sont temporairement indisponibles. Veuillez réessayer plus tard.' } });
});
test('HTTP 503 — configuration sans nom de base, aucune connexion', async () => {
  const db = createDatabase({ DB_NAME: '' });
  const app = createApp(createProjectModel(() => db.getPool()));
  await request(app).get('/api/projects?status=en_cours').expect(503);
  await db.close();
});
test('modèle : SELECT paramétré, quatre champs, tri SQL, id numérique', async () => {
  const calls = [];
  const model = createProjectModel(() => ({ execute: async (...args) => {
    calls.push(args);
    return [[{ id: '1', title: 'Fictif', summary: 'Résumé', status: 'en_cours', internal: 'ne pas exposer' }]];
  } }));
  assert.deepEqual(await model.findByStatus('en_cours'), [{ id: 1, title: 'Fictif', summary: 'Résumé', status: 'en_cours' }]);
  assert.equal(SELECT_PROJECTS, 'SELECT id, title, summary, status FROM projects WHERE status = ? ORDER BY id ASC');
  assert.deepEqual(calls, [[{ sql: SELECT_PROJECTS, timeout: 5000 }, ['en_cours']]]);
});
test('modèle : refuse un identifiant incompatible avec JavaScript', async () => {
  const model = createProjectModel(() => ({ execute: async () => [[{ id: '9007199254740993', title: 'Fictif', summary: 'Résumé', status: 'en_cours' }]] }));
  await assert.rejects(model.findByStatus('en_cours'));
});
test('aucune route d’écriture', async () => {
  await request(createApp({})).post('/api/projects').send({ title: 'Ne pas écrire' }).expect(404);
});

test('reclassement, vide et reprise — modèle mutable simulé, sans MySQL', async () => {
  let status = 'en_cours';
  let unavailable = false;
  const app = createApp({ async findByStatus(filter) {
    if (unavailable) throw new Error('secret SQL');
    return filter === status ? [{ id: 7, title: 'Fictif', summary: 'Simulation', status }] : [];
  } });
  const before = await request(app).get('/api/projects?status=en_cours').expect(200).expect('Cache-Control', 'no-store');
  assert.equal(before.body.projects[0].id, 7);
  assert.equal(before.headers.etag, undefined);
  status = 'termine';
  const active = await request(app).get('/api/projects?status=en_cours').expect(200);
  assert.deepEqual(active.body.projects, []);
  const done = await request(app).get('/api/projects?status=termine').expect(200);
  assert.equal(done.body.projects[0].id, 7);
  unavailable = true;
  const failure = await request(app).get('/api/projects?status=termine').expect(503);
  assert.ok(!JSON.stringify(failure.body).includes('SQL'));
  unavailable = false;
  await request(app).get('/api/projects?status=termine').expect(200);
});
