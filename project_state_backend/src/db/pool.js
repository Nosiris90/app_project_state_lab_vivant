import mysql from 'mysql2/promise';

// Création paresseuse : démarrer HTTP ne contacte pas MySQL.
export function createDatabase(env = process.env) {
  let pool;
  return {
    getPool() {
      if (!env.DB_NAME?.trim()) throw new Error('DB_NAME non configuré');
      const port = Number(env.DB_PORT || 3306);
      if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('DB_PORT invalide');
      pool ??= mysql.createPool({
        host: env.DB_HOST || '127.0.0.1',
        port,
        database: env.DB_NAME,
        user: env.DB_USER || 'root',
        password: env.DB_PASSWORD || '',
        waitForConnections: true,
        connectionLimit: 5,
        queueLimit: 10,
        connectTimeout: 3000,
        charset: 'utf8mb4',
        dateStrings: true,
        multipleStatements: false,
      });
      return pool;
    },
    async close() { if (pool) await pool.end(); },
  };
}
