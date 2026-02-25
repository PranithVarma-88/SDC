const { Pool } = require('pg');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '..', '.env') });

const pool = new Pool({
  user: process.env.PGUSER,
  host: process.env.PGHOST,
  database: process.env.PGDATABASE,
  password: process.env.PGPASSWORD,
  port: process.env.PGPORT ? parseInt(process.env.PGPORT, 10) : 5432,
});

async function seed() {
  try {
    await pool.query("INSERT INTO donors (name, blood_group, location) VALUES ($1,$2,$3)", ['Alice', 'O+', 'City']);
    await pool.query("INSERT INTO donors (name, blood_group, location) VALUES ($1,$2,$3)", ['Bob', 'A-', 'Town']);
    await pool.query("INSERT INTO blood_requests (hospital_name, blood_group, units_required, location) VALUES ($1,$2,$3,$4)", ['City Hospital', 'O+', 2, 'City']);
    console.log('Seed data inserted');
  } catch (err) {
    console.error('Seeding error:', err.message || err);
  } finally {
    await pool.end();
  }
}

seed();
