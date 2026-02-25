const pool = require('../db');

async function updateDonorsTable() {
  try {
    // Add email column if not exists
    await pool.query(`ALTER TABLE donors ADD COLUMN IF NOT EXISTS email TEXT NOT NULL`);
    // Add age column if not exists
    await pool.query(`ALTER TABLE donors ADD COLUMN IF NOT EXISTS age INTEGER NOT NULL`);
    console.log('Donors table updated: email and age columns added.');
  } catch (err) {
    console.error('Error updating donors table:', err);
  } finally {
    await pool.end();
  }
}

updateDonorsTable();
