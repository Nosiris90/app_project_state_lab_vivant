import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import {mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {createManagementApp,validateProject} from '../src/management.js';
import {hashPassword,verifyPassword} from '../src/auth.js';
const cookie=`lab_session=${'a'.repeat(64)}`;
const authenticated=(handler)=>createManagementApp(()=>({execute:async(sql,args)=>[sql.startsWith('SELECT u.')?[{id:1,name:'Admin'}]:await handler(sql,args)]}));
test('comptes et images interdits sans connexion',async()=>{
 const app=createManagementApp(()=>{throw new Error('Unexpected DB')});
 for(const route of ['/api/admin/accounts','/api/admin/images'])assert.equal((await request(app).post(route).set('X-Lab-Request','1').send({})).status,401);
 assert.equal((await request(app).put('/api/admin/password').set('X-Lab-Request','1').send({})).status,401);
});
test('création de compte : mot de passe haché, normalisation, doublon et validation',async()=>{
 let saved;const app=authenticated(async(sql,args)=>{saved=args;return {insertId:2}});
 const r=await request(app).post('/api/admin/accounts').set('Cookie',cookie).set('X-Lab-Request','1').send({name:' Manel ',email:'MANEL@example.test',password:'Un-mot-de-passe-long'});
 assert.equal(r.status,201);assert.equal(saved[0],'Manel');assert.equal(saved[1],'manel@example.test');assert.ok(await verifyPassword('Un-mot-de-passe-long',saved[2]));
 assert.equal((await request(app).post('/api/admin/accounts').set('Cookie',cookie).set('X-Lab-Request','1').send({name:'M',email:'bad',password:'court'})).status,400);
 const duplicate=authenticated(async()=>{throw Object.assign(new Error(),{code:'ER_DUP_ENTRY'})});
 assert.equal((await request(duplicate).post('/api/admin/accounts').set('Cookie',cookie).set('X-Lab-Request','1').send({name:'M',email:'m@example.test',password:'Un-mot-de-passe-long'})).status,400);
});
test('changement : ancien mot de passe vérifié, nouvelles sessions invalidées',async()=>{
 const hash=await hashPassword('Ancien-mot-de-passe');let newHash;let deleted=false;
 const app=authenticated(async(sql,args)=>{if(sql.startsWith('SELECT password'))return [{password_hash:hash}];if(sql.startsWith('UPDATE')){newHash=args[0];return {affectedRows:1}}if(sql.startsWith('DELETE'))deleted=true;return {affectedRows:1}});
 assert.equal((await request(app).put('/api/admin/password').set('Cookie',cookie).set('X-Lab-Request','1').send({currentPassword:'incorrect',newPassword:'Nouveau-mot-de-passe'})).status,400);assert.equal(deleted,false);
 const r=await request(app).put('/api/admin/password').set('Cookie',cookie).set('X-Lab-Request','1').send({currentPassword:'Ancien-mot-de-passe',newPassword:'Nouveau-mot-de-passe'});
 assert.equal(r.status,200);assert.ok(deleted);assert.ok(await verifyPassword('Nouveau-mot-de-passe',newHash));assert.match(r.headers['set-cookie'][0],/Max-Age=0/);
});
test('image : stockage, lecture protégée, refus SVG et limite 5 Mo',async()=>{
 const dir=await mkdtemp(path.join(tmpdir(),'lab-images-'));
 try {
 const app=createManagementApp(()=>({execute:async(sql)=>[sql.startsWith('SELECT u.')?[{id:1}]:[]]}),{uploadDir:dir});
 const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9Wl2nGQAAAAASUVORK5CYII=','base64');
 const upload=data=>request(app).post('/api/admin/images').set('Cookie',cookie).set('X-Lab-Request','1').set('Content-Type','application/octet-stream').send(data);
 const r=await upload(png);assert.equal(r.status,201);assert.match(r.body.url,/\.png$/);
 assert.equal((await request(app).get(r.body.url)).status,404);
 assert.equal((await request(app).get(r.body.url).set('Cookie',cookie)).status,200);
 assert.equal((await upload(Buffer.from('<svg/>'))).status,400);
 assert.equal((await upload(Buffer.alloc(5*1024*1024+1))).status,413);
 const p={title:'T',summary:'S',status:'a_venir',published:false,budget_public:false,progress:0,image_url:r.body.url};assert.equal(validateProject(p).image_url,r.body.url);
 assert.throws(()=>validateProject({...p,image_url:'/api/images/../../secret'}));
 } finally {await rm(dir,{recursive:true,force:true})}
});
