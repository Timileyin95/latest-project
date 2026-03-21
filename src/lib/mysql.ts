import mysql from 'mysql2/promise';

// Secure connection setup using a connection pool.
// We use environment variables to store credentials securely.
// DO NOT hardcode passwords here.

const pool = mysql.createPool({
  host: process.env.MYSQL_HOST || 'localhost',
  user: process.env.MYSQL_USER || 'root',
  password: process.env.MYSQL_PASSWORD || '',
  database: process.env.MYSQL_DATABASE || 'exceltutors',
  waitForConnections: true,
  connectionLimit: 10,
  maxIdle: 10, // max idle connections, the default value is the same as `connectionLimit`
  idleTimeout: 60000, // idle connections timeout, in milliseconds, the default value 60000
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0
});

/**
 * Executes a secure SQL query using prepared statements.
 * Using `execute` instead of `query` ensures that parameters are escaped,
 * protecting the database from SQL injection attacks.
 * 
 * @param sql The SQL query string with placeholders (?)
 * @param params The parameters to substitute into the placeholders
 * @returns The result of the query
 */
export async function safeQuery(sql: string, params: any[] = []) {
  try {
    const [results] = await pool.execute(sql, params);
    return results;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('A database error occurred.');
  }
}

export default pool;