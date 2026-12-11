// Additive, repeatable migration. Existing project categories are preserved.
export async function migrateCategories(pool) {
 await pool.query(`CREATE TABLE IF NOT EXISTS app_migrations (name VARCHAR(100) PRIMARY KEY, applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP) ENGINE=InnoDB`);
 const [done]=await pool.execute('SELECT name FROM app_migrations WHERE name=?',['categories_v1']);
 if(done.length)return;
 const [columns]=await pool.query("SHOW FULL COLUMNS FROM projects LIKE 'category'");
 const collation=columns[0]?.Collation;
 if(!collation || !/^[a-zA-Z0-9_]+$/.test(collation))throw new Error('Colonne category incompatible');
 const charset=collation.split('_')[0];
 await pool.query(`CREATE TABLE IF NOT EXISTS categories (id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, name VARCHAR(100) CHARACTER SET ${charset} COLLATE ${collation} NOT NULL UNIQUE) ENGINE=InnoDB`);
 await pool.query("INSERT IGNORE INTO categories(name) VALUES (''), ('Expérimentation'), ('Participation'), ('Co-création')");
 await pool.query('INSERT IGNORE INTO categories(name) SELECT DISTINCT category FROM projects');
 const [keys]=await pool.execute("SELECT CONSTRAINT_NAME FROM information_schema.KEY_COLUMN_USAGE WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='projects' AND COLUMN_NAME='category' AND REFERENCED_TABLE_NAME='categories'");
 if(!keys.length)await pool.query('ALTER TABLE projects ADD CONSTRAINT fk_projects_category FOREIGN KEY(category) REFERENCES categories(name) ON UPDATE CASCADE ON DELETE RESTRICT');
 await pool.execute('INSERT IGNORE INTO app_migrations(name) VALUES(?)',['categories_v1']);
}
export function installCategoryRoutes(app,query) {
 const validName=body=>{
  if(typeof body?.name!=='string'||!body.name.trim()||body.name.trim().length>100){const e=new Error('Indiquez une catégorie de 1 à 100 caractères.');e.status=400;throw e}
  return body.name.trim();
 };
 app.get('/api/admin/categories',async(_req,res)=>{
  const categories=await query("SELECT c.id,c.name,COUNT(p.id) AS project_count FROM categories c LEFT JOIN projects p ON p.category=c.name WHERE c.name<>'' GROUP BY c.id,c.name ORDER BY c.name");
  res.json({categories});
 });
 app.post('/api/admin/categories',async(req,res)=>{
  const name=validName(req.body);
  try{const r=await query('INSERT INTO categories(name) VALUES(?)',[name]);res.status(201).json({id:r.insertId,name})}
  catch(e){if(e.code==='ER_DUP_ENTRY')return res.status(409).json({error:{message:'Cette catégorie existe déjà.'}});throw e}
 });
 app.put('/api/admin/categories/:id',async(req,res)=>{
  const name=validName(req.body);
  try{
   const r=await query("UPDATE categories SET name=? WHERE id=? AND name<>''",[name,req.params.id]);
   if(!r.affectedRows)return res.status(404).json({error:{message:'Catégorie introuvable.'}});
   res.json({ok:true});
  }catch(e){if(e.code==='ER_DUP_ENTRY')return res.status(409).json({error:{message:'Cette catégorie existe déjà.'}});throw e}
 });
 app.delete('/api/admin/categories/:id',async(req,res)=>{
  try{
   const r=await query("DELETE FROM categories WHERE id=? AND name<>''",[req.params.id]);
   if(!r.affectedRows)return res.status(404).json({error:{message:'Catégorie introuvable.'}});
   res.json({ok:true});
  }catch(e){if(e.code==='ER_ROW_IS_REFERENCED_2')return res.status(409).json({error:{message:'Cette catégorie est utilisée par des projets. Modifiez leur catégorie avant de la supprimer.'}});throw e}
 });
}
