import mysql from 'mysql2/promise';
import type { ResultSetHeader } from 'mysql2';
import dotenv from 'dotenv';

dotenv.config();

// Secure connection setup using a connection pool.
// We use environment variables to store credentials securely.
const pool = mysql.createPool({
  host: process.env.MYSQL_HOST,
  user: process.env.MYSQL_USER,
  password: process.env.MYSQL_PASSWORD,
  database: process.env.MYSQL_DATABASE,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0,
});

/**
 * Executes a secure SQL query using prepared statements to prevent SQL injection.
 * @param sql The SQL query string with placeholders (?).
 * @param params The parameters to substitute into the placeholders.
 * @returns The result of the query.
 */
export async function safeQuery<T = any>(sql: string, params: any[] = []): Promise<T> {
  try {
    const [results] = await pool.execute(sql, params);
    return results as T;
  } catch (error) {
    console.error('Database Query Error:', error);
    // In a real app, you might want more sophisticated error logging
    throw new Error('A database error occurred.');
  }
}

export type { ResultSetHeader };
export default pool;