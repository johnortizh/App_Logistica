// db.js
import pg from 'pg';
import 'dotenv/config';

const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://techlog_user:techlog_pass@localhost:5432/techlog_db',
});

// 👀 Útil para depuración: muestra a qué DB intenta conectar
console.log('Conectando a:', process.env.DATABASE_URL || 'postgresql://techlog_user:techlog_pass@localhost:5432/techlog_db');

export default pool;
