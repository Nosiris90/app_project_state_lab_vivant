import {createDatabase} from '../src/db/pool.js';
import {migrateCategories} from '../src/categories.js';
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
const db=createDatabase();let connection;
try{
 await migrateCategories(db.getPool());
 connection=await db.getPool().getConnection();await connection.beginTransaction();
 const name='Verification '+randomUUID();
 const [cat]=await connection.execute('INSERT INTO categories(name) VALUES(?)',[name]);
 const [p]=await connection.execute("INSERT INTO projects(title,summary,description,objectives,results,team,category) VALUES('Vérification transactionnelle','Test temporaire','','','','',?)",[name]);
 await connection.execute('UPDATE categories SET name=? WHERE id=?',[name+' renommée',cat.insertId]);
 const [rows]=await connection.execute('SELECT category FROM projects WHERE id=?',[p.insertId]);assert.equal(rows[0].category,name+' renommée');
 await assert.rejects(connection.execute('DELETE FROM categories WHERE id=?',[cat.insertId]),e=>e.code==='ER_ROW_IS_REFERENCED_2');
 await connection.execute('UPDATE projects SET category=? WHERE id=?',['',p.insertId]);
 await connection.execute('DELETE FROM categories WHERE id=?',[cat.insertId]);
 console.log('PASS MySQL réel : renommage en cascade, refus de suppression utilisée, suppression après réaffectation. Données de test annulées par ROLLBACK.');
}finally{if(connection){await connection.rollback();connection.release()}await db.close()}
