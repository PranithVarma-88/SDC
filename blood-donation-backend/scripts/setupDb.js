const fs = require('fs');
const path = require('path');
const { Client } = require('pg');
require('dotenv').config({ path: path.resolve(__dirname, '..', '.env') });

const config = {
  user: process.env.PGUSER || 'postgres',
  host: process.env.PGHOST || 'localhost',
  port: process.env.PGPORT ? parseInt(process.env.PGPORT, 10) : 5432,
  password: process.env.PGPASSWORD || '',
};

const targetDb = process.env.PGDATABASE || 'blood_donation';

async function main() {
  // 1) Connect to default 'postgres' database to create the target database if needed
  const adminClient = new Client({ ...config, database: 'postgres' });
  await adminClient.connect();

  const existsRes = await adminClient.query('SELECT 1 FROM pg_database WHERE datname = $1', [targetDb]);
  if (existsRes.rowCount === 0) {
    console.log(`Creating database ${targetDb}...`);
    await adminClient.query(`CREATE DATABASE ${targetDb}`);
  } else {
    console.log(`Database ${targetDb} already exists`);
  }

  await adminClient.end();

  // 2) Connect to target DB and run schema.sql
  const schemaPath = path.resolve(__dirname, '..', 'schema.sql');
  const sql = fs.readFileSync(schemaPath, 'utf8');

  const client = new Client({ ...config, database: targetDb });
  await client.connect();
  console.log(`Applying schema to ${targetDb}...`);
  await client.query(sql);
  await client.end();

  console.log('Database setup complete.');
}

main().catch((err) => {
  console.error('Error setting up database:', err.message || err);
  process.exit(1);
});
