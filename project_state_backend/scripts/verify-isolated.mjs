import mysql from 'mysql2/promise';
import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createManagementApp } from '../src/management.js';
import { hashPassword } from '../src/auth.js';
// Only the isolated verification server; never loads .env.
const pool=mysql.createPool({host:'127.0.0.1',port:33316,user:'root',multipleStatements:true,dateStrings:true});
try {
 await pool.query(await readFile(new URL('../../database/01-schema.sql',import.meta.url),'utf8'));
 await pool.query(await readFile(new URL('../../database/02-demo.sql',import.meta.url),'utf8'));
 await pool.query('USE lab_vivant');
 await pool.execute('INSERT INTO users(email,name,password_hash) VALUES(?,?,?)',['verification@example.test','Équipe de vérification',await hashPassword('Verification-locale-2026!')]);
 const app=createManagementApp(()=>pool), agent=request.agent(app);
 let r=await agent.post('/api/auth/login').set('X-Lab-Request','1').send({email:'verification@example.test',password:'Verification-locale-2026!'});assert.equal(r.status,200);
 const p={title:'Parcours vérifié',summary:'Validation réelle MySQL',status:'en_cours',progress:40,published:false,budget_public:false,budget:1000,start_date:'2026-01-01',end_date:'2026-12-31'};
 r=await agent.post('/api/admin/projects').set('X-Lab-Request','1').send(p);assert.equal(r.status,201);const id=r.body.id;
 assert.equal((await request(app).get(`/api/projects/${id}`)).status,404);
 r=await agent.put(`/api/admin/projects/${id}`).set('X-Lab-Request','1').send({...p,published:true});assert.equal(r.status,200);
 r=await request(app).get(`/api/projects/${id}`);assert.equal(r.body.project.budget,null);assert.equal(r.body.project.start_date,'2026-01-01');
 r=await agent.post(`/api/admin/projects/${id}/milestones`).set('X-Lab-Request','1').send({title:'Livraison',due_date:'2026-12-31',completed:false});assert.equal(r.status,201);const step=r.body.id;
 await agent.patch(`/api/admin/milestones/${step}`).set('X-Lab-Request','1').send({completed:true});
 r=await request(app).get(`/api/projects/${id}`);assert.equal(r.body.milestones[0].completed,1);
 await agent.put(`/api/admin/projects/${id}`).set('X-Lab-Request','1').send({...p,published:true,budget_public:true,status:'termine'});
 r=await request(app).get(`/api/projects/${id}`);assert.equal(Number(r.body.project.budget),1000);assert.equal(r.body.project.progress,100);
 assert.equal((await agent.delete(`/api/admin/projects/${id}`).set('X-Lab-Request','1')).status,200);
 const [remaining]=await pool.execute('SELECT * FROM milestones WHERE project_id=?',[id]);assert.equal(remaining.length,0);
 await agent.post('/api/auth/logout').set('X-Lab-Request','1');assert.equal((await agent.get('/api/admin/projects')).status,401);
 console.log('PASS : SQL XAMPP, connexion, création, brouillon privé, publication, budget privé/public, étapes, modification, suppression en cascade, déconnexion.');
} finally {await pool.end()}
