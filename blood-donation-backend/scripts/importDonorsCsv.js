const fs = require('fs');
const path = require('path');
const { Pool } = require('pg');
require('dotenv').config({ path: path.resolve(__dirname, '..', '.env') });

const pool = new Pool({
  user: process.env.PGUSER,
  host: process.env.PGHOST,
  database: process.env.PGDATABASE,
  password: process.env.PGPASSWORD,
  port: process.env.PGPORT ? parseInt(process.env.PGPORT, 10) : 5432,
});

function parseCSVLine(line) {
  const fields = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        // escaped quote
        cur += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      fields.push(cur);
      cur = '';
    } else {
      cur += ch;
    }
  }
  fields.push(cur);
  return fields;
}

async function importCsv() {
  const csvPath = path.resolve(__dirname, '..', 'exports', 'donors.csv');
  if (!fs.existsSync(csvPath)) {
    console.error('CSV file not found:', csvPath);
    process.exit(1);
  }

  const content = fs.readFileSync(csvPath, 'utf8').trim();
  if (!content) {
    console.error('CSV is empty');
    process.exit(1);
  }

  const lines = content.split(/\r?\n/);
  const header = parseCSVLine(lines.shift());
  const idx = {
    name: header.indexOf('name'),
    blood_group: header.indexOf('blood_group'),
    location: header.indexOf('location'),
    last_donation: header.indexOf('last_donation'),
  };

  let inserted = 0;
  try {
    for (const line of lines) {
      if (!line.trim()) continue;
      const cols = parseCSVLine(line);
      const name = cols[idx.name] || null;
      const blood_group = cols[idx.blood_group] || null;
      const location = cols[idx.location] || null;
      const last_donation_raw = cols[idx.last_donation] || null;
      const last_donation = last_donation_raw ? new Date(last_donation_raw) : null;

      if (!name || !blood_group) continue;

      await pool.query(
        'INSERT INTO donors(name, blood_group, location, last_donation) VALUES($1,$2,$3,$4) ON CONFLICT DO NOTHING',
        [name, blood_group, location || null, last_donation]
      );
      inserted++;
    }

    console.log(`Inserted ${inserted} rows into donors`);
    const res = await pool.query('SELECT id, name, blood_group, location, last_donation FROM donors ORDER BY id DESC LIMIT 10');
    console.table(res.rows);
  } catch (err) {
    console.error('Import error:', err.message || err);
  } finally {
    await pool.end();
  }
}

importCsv();
