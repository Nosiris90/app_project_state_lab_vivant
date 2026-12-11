import express from 'express';
import { randomUUID } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { hashPassword, verifyPassword } from './auth.js';
export const uploadsDirectory = fileURLToPath(new URL('../uploads/', import.meta.url));
export const imagePath = /^\/api\/images\/[a-f0-9-]{36}\.(png|jpg|webp)$/;
function fail(message) { const error=new Error(message); error.status=400; throw error; }
export function imageExtension(data) {
 if(!Buffer.isBuffer(data)) return null;
 if(data.length>24 && data.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))) return 'png';
 if(data.length>4 && data[0]===255 && data[1]===216 && data[2]===255 && data.at(-2)===255 && data.at(-1)===217) return 'jpg';
 if(data.length>16 && data.toString('ascii',0,4)==='RIFF' && data.toString('ascii',8,12)==='WEBP') return 'webp';
 return null;
}
export function installAccountRoutes(app,query,session,{uploadDir=uploadsDirectory}={}) {
 app.get('/api/images/:filename',async(req,res)=>{
  const url='/api/images/'+req.params.filename;
  if(!imagePath.test(url)) return res.sendStatus(404);
  const published=await query('SELECT id FROM projects WHERE image_url=? AND published=1 LIMIT 1',[url]);
  if(!published.length && !await session(req)) return res.sendStatus(404);
  res.sendFile(path.join(uploadDir,req.params.filename),error=>{if(error&&!res.headersSent)res.sendStatus(404)});
 });
 // These routes are installed after the /api/admin authentication middleware.
 app.post('/api/admin/images',express.raw({type:'application/octet-stream',limit:'5mb'}),async(req,res)=>{
  const extension=imageExtension(req.body);
  if(!extension) fail('Choisissez une image PNG, JPEG ou WebP valide (5 Mo maximum).');
  await mkdir(uploadDir,{recursive:true});
  const filename=`${randomUUID()}.${extension}`;
  await writeFile(path.join(uploadDir,filename),req.body,{flag:'wx'});
  res.status(201).json({url:'/api/images/'+filename});
 });
 app.get('/api/admin/accounts',async(_req,res)=>res.json({users:await query('SELECT id,name,email FROM users ORDER BY name,id')}));
 app.put('/api/admin/profile',async(req,res)=>{
  const {name,email,currentPassword}=req.body || {};
  if(typeof name!=='string'||!name.trim()||name.length>120)fail('Indiquez un nom (120 caractères maximum).');
  if(typeof email!=='string'||email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))fail('Adresse courriel invalide.');
  if(typeof currentPassword!=='string'||currentPassword.length>256)fail('Mot de passe actuel requis.');
  const [user]=await query('SELECT password_hash FROM users WHERE id=?',[req.user.id]);
  if(!user||!await verifyPassword(currentPassword,user.password_hash))fail('Le mot de passe actuel est incorrect.');
  try {
   await query('UPDATE users SET name=?,email=? WHERE id=?',[name.trim(),email.trim().toLowerCase(),req.user.id]);
   res.json({user:{id:req.user.id,name:name.trim(),email:email.trim().toLowerCase()}});
  }catch(e){if(e.code==='ER_DUP_ENTRY')fail('Cette adresse courriel possède déjà un compte.');throw e}
 });
 app.post('/api/admin/accounts',async(req,res)=>{
  const {name,email,password}=req.body || {};
  if(typeof name!=='string'||!name.trim()||name.length>120) fail('Indiquez un nom (120 caractères maximum).');
  if(typeof email!=='string'||email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) fail('Adresse courriel invalide.');
  if(typeof password!=='string'||password.length<12||password.length>256) fail('Le mot de passe doit contenir de 12 à 256 caractères.');
  try {
   const r=await query('INSERT INTO users(name,email,password_hash) VALUES(?,?,?)',[name.trim(),email.trim().toLowerCase(),await hashPassword(password)]);
   res.status(201).json({id:r.insertId});
  } catch(e) {if(e.code==='ER_DUP_ENTRY') fail('Cette adresse courriel possède déjà un compte.');throw e;}
 });
 app.put('/api/admin/password',async(req,res)=>{
  const {currentPassword,newPassword}=req.body || {};
  if(typeof currentPassword!=='string'||currentPassword.length>256) fail('Mot de passe actuel requis.');
  if(typeof newPassword!=='string'||newPassword.length<12||newPassword.length>256) fail('Le nouveau mot de passe doit contenir de 12 à 256 caractères.');
  const [user]=await query('SELECT password_hash FROM users WHERE id=?',[req.user.id]);
  if(!user||!await verifyPassword(currentPassword,user.password_hash)) fail('Le mot de passe actuel est incorrect.');
  if(currentPassword===newPassword) fail('Choisissez un mot de passe différent du précédent.');
  // Compare-and-swap prevents concurrent updates from overwriting a newer password.
  const r=await query('UPDATE users SET password_hash=? WHERE id=? AND password_hash=?',[await hashPassword(newPassword),req.user.id,user.password_hash]);
  if(!r.affectedRows) fail('Le mot de passe a déjà changé. Reconnectez-vous.');
  await query('DELETE FROM sessions WHERE user_id=?',[req.user.id]);
  res.setHeader('Set-Cookie',`lab_session=; HttpOnly; SameSite=Strict; Path=/api; Max-Age=0${process.env.NODE_ENV==='production'?'; Secure':''}`);
  res.json({ok:true});
 });
}
