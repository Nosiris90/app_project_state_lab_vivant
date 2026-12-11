import express from 'express';
import { installCategoryRoutes } from './categories.js';
import { installAccountRoutes, imagePath } from './accounts.js';
import { randomBytes } from 'node:crypto';
import { digest, verifyPassword } from './auth.js';
const statuses = ['a_venir','en_cours','termine'];
const fields = ['title','summary','description','objectives','results','status','category','client','team','location','start_date','end_date','budget','budget_public','progress','image_url','published'];
function invalid(message) { const e = new Error(message); e.status = 400; throw e; }
export function validateProject(body) {
 if (!body || typeof body !== 'object') invalid('Projet invalide.');
 const p = {};
 for (const [key,max] of Object.entries({title:255,summary:600,description:20000,objectives:10000,results:10000,category:100,client:200,team:10000,location:200,image_url:2000})) {
  p[key] = body[key] ?? '';
  if(typeof p[key] !== 'string' || p[key].length > max) invalid(`Champ ${key} invalide (maximum ${max} caractères).`);
  p[key] = p[key].trim();
 }
 if (!p.title || !p.summary) invalid('Le titre et le résumé sont obligatoires.');
 if (!statuses.includes(body.status)) invalid('Statut invalide.');
 p.status = body.status;
 for(const key of ['published','budget_public']) { if(typeof body[key] !== 'boolean') invalid(`Champ ${key} invalide.`); p[key] = body[key]; }
 p.progress = body.progress;
 if(!Number.isInteger(p.progress) || p.progress < 0 || p.progress > 100) invalid('Avancement attendu entre 0 et 100.');
 if(p.status === 'termine') p.progress = 100;
 p.budget = body.budget === null || body.budget === '' || body.budget === undefined ? null : Number(body.budget);
 if(p.budget !== null && (!Number.isFinite(p.budget) || p.budget < 0 || p.budget > 9999999999.99)) invalid('Budget invalide.');
 for(const key of ['start_date','end_date']) {
  p[key] = body[key] || null;
  if(p[key] && (typeof p[key] !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(p[key]) || !Number.isFinite(Date.parse(p[key])) || new Date(p[key]).toISOString().slice(0,10) !== p[key])) invalid('Date invalide.');
 }
 if(p.start_date && p.end_date && p.end_date < p.start_date) invalid('La fin doit suivre le début.');
 if(p.image_url && !imagePath.test(p.image_url)) { try { const u = new URL(p.image_url); if(u.protocol !== 'https:') invalid('L’image doit utiliser HTTPS.'); } catch { invalid('URL d’image HTTPS invalide.'); } }
 return p;
}
export function createManagementApp(getPool, options = {}) {
 const app = express();
 const attempts = new Map();
 app.disable('x-powered-by'); app.disable('etag');
 app.use(express.json({limit:'100kb'}));
 app.use('/api', (req,res,next) => {
  res.set({'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
  if(!['GET','HEAD','OPTIONS'].includes(req.method) && req.get('X-Lab-Request') !== '1') return res.status(403).json({error:{message:'Requête non autorisée.'}});
  next();
 });
 const query = async (sql,params=[]) => (await getPool().execute(sql,params))[0];
 const token = req => /(?:^|;\s*)lab_session=([a-f0-9]{64})(?:;|$)/.exec(req.headers.cookie || '')?.[1];
 const session = async req => {
  const t = token(req); if(!t) return null;
  return (await query('SELECT u.id,u.email,u.name FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at>UTC_TIMESTAMP()', [digest(t)]))[0] || null;
 };
 const guard = async (req,res,next) => { req.user = await session(req); if(!req.user) return res.status(401).json({error:{message:'Veuillez vous connecter.'}}); next(); };
 const cookie = (value,age) => `lab_session=${value}; HttpOnly; SameSite=Strict; Path=/api; Max-Age=${age}${process.env.NODE_ENV === 'production' ? '; Secure' : ''}`;
 app.get('/api/auth/me', async(req,res) => res.json({user:await session(req)}));
 app.post('/api/auth/login', async(req,res) => {
  const now=Date.now(); for(const [key,value] of attempts) if(value.until < now) attempts.delete(key);
  const key=req.ip; const entry=attempts.get(key) || {count:0,until:now+900000};
  if(entry.count>=10) return res.status(429).json({error:{message:'Trop de tentatives. Réessayez dans 15 minutes.'}});
  entry.count++; attempts.set(key,entry);
  const {email,password}=req.body || {};
  if(typeof email !== 'string' || typeof password !== 'string' || password.length>256) invalid('Identifiants invalides.');
  const users=await query('SELECT * FROM users WHERE email=?',[email.trim().toLowerCase()]);
  if(!users[0] || !await verifyPassword(password,users[0].password_hash)) return res.status(401).json({error:{message:'Adresse ou mot de passe incorrect.'}});
  const t=randomBytes(32).toString('hex');
  await query('DELETE FROM sessions WHERE expires_at <= UTC_TIMESTAMP()');
  await query('INSERT INTO sessions(token_hash,user_id,expires_at) VALUES(?,?,DATE_ADD(UTC_TIMESTAMP(),INTERVAL 8 HOUR))',[digest(t),users[0].id]);
  attempts.delete(key); res.setHeader('Set-Cookie',cookie(t,28800)); res.json({user:{id:users[0].id,name:users[0].name,email:users[0].email}});
 });
 app.post('/api/auth/logout',async(req,res) => { if(token(req)) await query('DELETE FROM sessions WHERE token_hash=?',[digest(token(req))]); res.setHeader('Set-Cookie',cookie('',0)); res.json({ok:true}); });
 function serialize(row,admin=false) {
  const p={...row}; for(const key of ['start_date','end_date']) if(p[key] instanceof Date) p[key]=`${p[key].getFullYear()}-${String(p[key].getMonth()+1).padStart(2,'0')}-${String(p[key].getDate()).padStart(2,'0')}`;
  p.published=Boolean(p.published); p.budget_public=Boolean(p.budget_public);
  if(!admin && !p.budget_public) p.budget=null;
  delete p.created_by; return p;
 }
 app.get('/api/projects',async(req,res) => {
  const status=req.query.status;
  if(status && !statuses.includes(status)) invalid('Statut invalide.');
  const rows=await query('SELECT * FROM projects WHERE published=1'+(status?' AND status=?':'')+' ORDER BY updated_at DESC,id DESC',status?[status]:[]);
  res.json({projects:rows.map(p=>serialize(p))});
 });
 app.get('/api/projects/:id',async(req,res) => {
  const rows=await query('SELECT * FROM projects WHERE id=? AND published=1',[req.params.id]);
  if(!rows[0]) return res.status(404).json({error:{message:'Projet introuvable.'}});
  res.json({project:serialize(rows[0]),milestones:await query('SELECT * FROM milestones WHERE project_id=? ORDER BY due_date,id',[req.params.id])});
 });
 app.use('/api/admin',guard);
 installCategoryRoutes(app,query);
 installAccountRoutes(app,query,session,options);
 app.get('/api/admin/projects',async(_req,res)=>res.json({projects:(await query('SELECT * FROM projects ORDER BY updated_at DESC,id DESC')).map(p=>serialize(p,true))}));
 app.post('/api/admin/projects',async(req,res)=>{
  const p=validateProject(req.body);
  const result=await query(`INSERT INTO projects (${fields.join(',')},created_by) VALUES (${fields.map(()=>'?').join(',')},?)`,[...fields.map(k=>p[k]),req.user.id]);
  res.status(201).json({id:result.insertId});
 });
 app.put('/api/admin/projects/:id',async(req,res)=>{
  const p=validateProject(req.body);
  const r=await query(`UPDATE projects SET ${fields.map(k=>`${k}=?`).join(',')} WHERE id=?`,[...fields.map(k=>p[k]),req.params.id]);
  if(!r.affectedRows) return res.status(404).json({error:{message:'Projet introuvable.'}});
  res.json({ok:true});
 });
 app.delete('/api/admin/projects/:id',async(req,res)=>{ const r=await query('DELETE FROM projects WHERE id=?',[req.params.id]); res.status(r.affectedRows?200:404).json(r.affectedRows?{ok:true}:{error:{message:'Projet introuvable.'}}); });
 app.get('/api/admin/projects/:id/milestones',async(req,res)=>res.json({milestones:await query('SELECT * FROM milestones WHERE project_id=? ORDER BY due_date,id',[req.params.id])}));
 app.post('/api/admin/projects/:id/milestones',async(req,res)=>{
  const {title,due_date,completed}=req.body || {};
  if(typeof title !== 'string' || !title.trim() || title.length>255 || typeof completed !== 'boolean') invalid('Étape invalide.');
  if(due_date && (!/^\d{4}-\d{2}-\d{2}$/.test(due_date) || !Number.isFinite(Date.parse(due_date)) || new Date(due_date).toISOString().slice(0,10)!==due_date)) invalid('Date invalide.');
  const r=await query('INSERT INTO milestones(project_id,title,due_date,completed) VALUES(?,?,?,?)',[req.params.id,title.trim(),due_date||null,completed]); res.status(201).json({id:r.insertId});
 });
 app.patch('/api/admin/milestones/:id',async(req,res)=>{ if(typeof req.body?.completed !== 'boolean') invalid('État invalide.'); await query('UPDATE milestones SET completed=? WHERE id=?',[req.body.completed,req.params.id]); res.json({ok:true}); });
 app.delete('/api/admin/milestones/:id',async(req,res)=>{await query('DELETE FROM milestones WHERE id=?',[req.params.id]); res.json({ok:true});});
 app.use((_req,res)=>res.status(404).json({error:{message:'Ressource introuvable.'}}));
 app.use((err,_req,res,next)=>{if(err.code==='ER_NO_REFERENCED_ROW_2')return res.status(400).json({error:{message:'La catégorie a changé ou a été supprimée. Actualisez la liste des catégories.'}});next(err)});
 app.use((err,_req,res,_next)=>res.status(err.status || 503).json({error:{message:err.status===400?err.message:err.status===413?'Contenu trop volumineux.':'Service indisponible. Vérifiez la configuration de la base de données.'}}));
 return app;
}


