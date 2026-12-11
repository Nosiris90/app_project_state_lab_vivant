import { createDatabase } from '../src/db/pool.js';
import { hashPassword } from '../src/auth.js';
const [email, name = 'Administration'] = process.argv.slice(2);
const password = process.env.ADMIN_PASSWORD;
if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !password || password.length < 12) {
 console.error('Usage : ADMIN_PASSWORD (12 caractères minimum) puis node --env-file-if-exists=.env scripts/create-admin.js adresse@email.fr "Nom"');
 process.exit(1);
}
const db = createDatabase();
try {
 await db.getPool().execute('INSERT INTO users(email,name,password_hash) VALUES(?,?,?)', [email.toLowerCase(),name,await hashPassword(password)]);
 console.log('Compte administrateur créé.');
} catch { console.error('Création impossible : vérifier la base et une éventuelle adresse déjà utilisée.'); process.exitCode = 1; }
finally { await db.close(); }
