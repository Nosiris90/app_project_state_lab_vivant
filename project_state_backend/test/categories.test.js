import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import {createManagementApp} from '../src/management.js';
import {hashPassword} from '../src/auth.js';
const cookie=`lab_session=${'a'.repeat(64)}`;
const appWith=handler=>createManagementApp(()=>({execute:async(sql,args)=>[sql.startsWith('SELECT u.')?[{id:7,name:'Moi',email:'moi@example.test'}]:await handler(sql,args)]}));
test('catégories : accès anonyme refusé',async()=>{const app=createManagementApp(()=>{throw new Error('No DB')});assert.equal((await request(app).get('/api/admin/categories')).status,401)});
test('création et renommage paramétrés, libellé vide refusé',async()=>{
 const calls=[];const app=appWith(async(sql,args)=>{calls.push([sql,args]);return {insertId:9,affectedRows:1}});
 assert.equal((await request(app).post('/api/admin/categories').set('Cookie',cookie).set('X-Lab-Request','1').send({name:'  '})).status,400);
 const r=await request(app).post('/api/admin/categories').set('Cookie',cookie).set('X-Lab-Request','1').send({name:' Agriculture '});assert.equal(r.status,201);assert.equal(calls[0][1][0],'Agriculture');
 assert.equal((await request(app).put('/api/admin/categories/9').set('Cookie',cookie).set('X-Lab-Request','1').send({name:'Médias'})).status,200);assert.match(calls[1][0],/WHERE id=\?/);
});
test('doublon et catégorie utilisée : refus explicite',async()=>{
 const duplicate=appWith(async()=>{throw Object.assign(new Error(),{code:'ER_DUP_ENTRY'})});assert.equal((await request(duplicate).post('/api/admin/categories').set('Cookie',cookie).set('X-Lab-Request','1').send({name:'Médias'})).status,409);
 const used=appWith(async()=>{throw Object.assign(new Error(),{code:'ER_ROW_IS_REFERENCED_2'})});const r=await request(used).delete('/api/admin/categories/3').set('Cookie',cookie).set('X-Lab-Request','1');assert.equal(r.status,409);assert.match(r.body.error.message,/utilisée/);
});
test('profil : mot de passe requis, modification limitée au compte connecté',async()=>{
 const hash=await hashPassword('Mot-de-passe-test');let update;
 const app=appWith(async(sql,args)=>{if(sql.startsWith('SELECT password'))return [{password_hash:hash}];update=args;return {affectedRows:1}});
 const send=body=>request(app).put('/api/admin/profile').set('Cookie',cookie).set('X-Lab-Request','1').send(body);
 assert.equal((await send({name:'M',email:'m@example.test',currentPassword:'incorrect'})).status,400);assert.equal(update,undefined);
 const r=await send({id:999,name:' Manel ',email:'MANEL@example.test',currentPassword:'Mot-de-passe-test'});assert.equal(r.status,200);assert.deepEqual(update,['Manel','manel@example.test',7]);assert.equal(r.body.user.id,7);
});
