import { migrateCategories } from './categories.js';
import { createManagementApp } from './management.js';
import { createDatabase } from './db/pool.js';

const database = createDatabase();
if(process.env.DB_NAME?.trim()) {
 try { await migrateCategories(database.getPool()); }
 catch { console.error('Initialisation des catégories impossible. Vérifiez MySQL puis relancez le backend.'); }
}
const app = createManagementApp(() => database.getPool());
const port = Number(process.env.PORT || 3001);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('PORT invalide');
const host = process.env.HOST || '127.0.0.1';
const server = app.listen(port, host, () => console.log(`API TVC22 : http://${host}:${port}`));
server.on('error', () => { console.error('Impossible de démarrer HTTP. Vérifiez le port et l’adresse.'); process.exitCode = 1; });
let closing = false;
function shutdown() {
  if (closing) return;
  closing = true;
  server.close(async () => { await database.close(); });
}
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

