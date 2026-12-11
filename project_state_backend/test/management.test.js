import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createManagementApp, validateProject } from '../src/management.js';
import { hashPassword, verifyPassword } from '../src/auth.js';
const valid={title:'Projet test',summary:'Résumé',status:'en_cours',progress:20,published:false,budget_public:false};
test('validation des dates, statuts, budgets et URL',()=>{
 assert.equal(validateProject(valid).title,'Projet test');
 for(const patch of [{title:''},{status:'inconnu'},{progress:101},{budget:-1},{published:'false'},{image_url:'javascript:alert(1)'},{start_date:'2026-02-30'},{start_date:'2026-12-01',end_date:'2026-01-01'}]) assert.throws(()=>validateProject({...valid,...patch}));
 assert.equal(validateProject({...valid,status:'termine'}).progress,100);
});
test('hachage salé',async()=>{const hash=await hashPassword('Une phrase de test');assert.ok(await verifyPassword('Une phrase de test',hash));assert.equal(await verifyPassword('incorrect',hash),false)});
test('écriture anonyme et requêtes sans en-tête interdites',async()=>{
 const app=createManagementApp(()=>{throw new Error('DB must not be called')});
 assert.equal((await request(app).post('/api/admin/projects').send(valid)).status,403);
 assert.equal((await request(app).post('/api/admin/projects').set('X-Lab-Request','1').send(valid)).status,401);
});
test('budget privé masqué et filtre de publication SQL',async()=>{
 const app=createManagementApp(()=>({execute:async(sql)=>{assert.match(sql,/published=1/);return [[{...valid,id:1,budget:'500',published:1,created_by:7}]]}}));
 const r=await request(app).get('/api/projects');assert.equal(r.status,200);assert.equal(r.body.projects[0].budget,null);assert.equal(r.body.projects[0].created_by,undefined);
});
test('panne DB sans fuite de détails',async()=>{const app=createManagementApp(()=>{throw new Error('secret SQL password')});const r=await request(app).get('/api/projects');assert.equal(r.status,503);assert.doesNotMatch(JSON.stringify(r.body),/secret/)});
test('création authentifiée paramétrée',async()=>{
 const calls=[];const app=createManagementApp(()=>({execute:async(sql,args)=>{calls.push([sql,args]);return sql.startsWith('SELECT u.')?[[{id:1,name:'Admin'}]]:[{insertId:42}]}}));
 const r=await request(app).post('/api/admin/projects').set('X-Lab-Request','1').set('Cookie',`lab_session=${'a'.repeat(64)}`).send({...valid,title:"Un projet ' sûr"});
 assert.equal(r.status,201);assert.equal(r.body.id,42);assert.match(calls[1][0],/VALUES \(\?/);assert.equal(calls[1][1][0],"Un projet ' sûr");
});
