const path = require('path');
const { Client } = require('pg');
require('dotenv').config({ path: path.resolve(__dirname, '..', '.env') });

const client = new Client({
  user: process.env.PGUSER,
  host: process.env.PGHOST,
  database: process.env.PGDATABASE,
  password: process.env.PGPASSWORD,
  port: process.env.PGPORT ? parseInt(process.env.PGPORT, 10) : 5432,
});

async function show() {
  try {
    await client.connect();

    const tablesRes = await client.query("SELECT table_name FROM information_schema.tables WHERE table_schema='public' ORDER BY table_name;");
    const tables = tablesRes.rows.map(r => r.table_name);
    console.log('Tables in DB:', tables.join(', ') || '(none)');

    if (tables.includes('donors')) {
      const donors = await client.query('SELECT * FROM donors ORDER BY id DESC');
      console.log('\nDonors (rows=' + donors.rowCount + '):');
      console.table(donors.rows);
    } else {
      console.log('\nNo `donors` table found.');
    }

    if (tables.includes('blood_requests')) {
      const reqs = await client.query('SELECT * FROM blood_requests ORDER BY id DESC');
      console.log('\nBlood Requests (rows=' + reqs.rowCount + '):');
      console.table(reqs.rows);
    } else {
      console.log('\nNo `blood_requests` table found.');
    }

  } catch (err) {
    console.error('Error querying DB:', err.message || err);
  } finally {
    await client.end();
  }
}

show();
