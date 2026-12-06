import pg from 'pg';

const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  connectionTimeoutMillis: 10000
});

pool.connect()
  .then(client => {
    console.log('✅ PostgreSQL connected successfully!');
    client.release();
  })
  .catch(err => {
    console.error('❌ PostgreSQL connection failed:', err);
  });

export default pool;