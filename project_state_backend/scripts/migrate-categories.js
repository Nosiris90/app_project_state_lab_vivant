import {createDatabase} from '../src/db/pool.js';
import {migrateCategories} from '../src/categories.js';
const db=createDatabase();
try {await migrateCategories(db.getPool());console.log('Catégories : migration terminée, données existantes conservées.');}
catch(e){console.error('Migration impossible :',e.code||e.message);process.exitCode=1;}
finally{await db.close()}
