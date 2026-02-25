const pool = require('../db');

async function migrateDonorsTable() {
  try {
    // Step 1: Add columns as nullable
    await pool.query('ALTER TABLE donors ADD COLUMN IF NOT EXISTS email TEXT');
    await pool.query('ALTER TABLE donors ADD COLUMN IF NOT EXISTS age INTEGER');

    // Step 2: Update existing rows with placeholder values
    await pool.query("UPDATE donors SET email = 'unknown@example.com' WHERE email IS NULL");
    await pool.query("UPDATE donors SET age = 0 WHERE age IS NULL");

    // Step 3: Alter columns to NOT NULL
    await pool.query('ALTER TABLE donors ALTER COLUMN email SET NOT NULL');
    await pool.query('ALTER TABLE donors ALTER COLUMN age SET NOT NULL');

    console.log('Donors table migration complete: email and age columns added and set to NOT NULL.');
  } catch (err) {
    console.error('Error migrating donors table:', err);
  } finally {
    await pool.end();
  }
}

migrateDonorsTable();
