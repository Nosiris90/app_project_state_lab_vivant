import { test } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createDatabase } from '../../src/db/pool.js';
import { createProjectModel } from '../../src/models/Project.js';
import { createApp } from '../../src/app.js';

// Opt-in : aucun CREATE, INSERT, UPDATE, DELETE, migration ni fixture automatique.
test('HTTP → modèle → MySQL réel : deux statuts et ordre', {
  skip: process.env.RUN_MYSQL_INTEGRATION !== '1' ? 'Nike doit préparer sa base puis définir RUN_MYSQL_INTEGRATION=1' : false,
  timeout: 20000,
}, async () => {
  assert.ok(process.env.DB_NAME?.trim(), 'Renseigner DB_NAME dans .env');
  const database = createDatabase();
  try {
    const pool = database.getPool();
    const [reference] = await pool.execute('SELECT id, title, summary, status FROM projects ORDER BY id ASC');
    assert.ok(reference.some(p => p.status === 'en_cours'), 'Préparer manuellement au moins un projet en_cours');
    assert.ok(reference.some(p => p.status === 'termine'), 'Préparer manuellement au moins un projet termine');
    const app = createApp(createProjectModel(() => pool));
    for (const status of ['en_cours', 'termine']) {
      const response = await request(app).get(`/api/projects?status=${status}`).expect(200);
      const expected = reference.filter(p => p.status === status).map(p => ({ id: Number(p.id), title: p.title, summary: p.summary, status: p.status }));
      assert.deepEqual(response.body, { projects: expected });
      assert.ok(response.body.projects.every(p => Number.isSafeInteger(p.id)));
    }
  } finally {
    await database.close();
  }
});
