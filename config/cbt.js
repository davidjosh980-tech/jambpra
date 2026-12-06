
import pg from 'pg';

const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  connectionTimeoutMillis: 10000
});

console.log(
  'DATABASE_URL exists:',
  !!process.env.DATABASE_URL
);

pool.on('error', (err) => {
  console.error('POSTGRES POOL ERROR:', err.message);
});

pool.connect()
  .then(client => {
    console.log('DATABASE CONNECTED SUCCESSFULLY');
    client.release();
  })
  .catch(err => {
    console.error('DATABASE CONNECTION DETAILS:', {
      message: err.message,
      code: err.code,
      errors: err.errors?.map(e => ({
        message: e.message,
        code: e.code,
        address: e.address,
        port: e.port
      }))
    });
  });

export default pool;
