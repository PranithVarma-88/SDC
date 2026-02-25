const fs = require('fs');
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

function toCsv(rows) {
  if (!rows || rows.length === 0) return '';
  const keys = Object.keys(rows[0]);
  const header = keys.join(',');
  const lines = rows.map(r => keys.map(k => {
    const v = r[k];
    if (v === null || v === undefined) return '';
    const s = String(v).replace(/"/g, '""');
    // wrap fields that contain commas or quotes
    return s.includes(',') || s.includes('"') || s.includes('\n') ? `"${s}"` : s;
  }).join(','));
  return [header, ...lines].join('\n');
}

async function exportTable(query, jsonPath, csvPath) {
  const res = await client.query(query);
  const rows = res.rows;
  fs.writeFileSync(jsonPath, JSON.stringify(rows, null, 2), 'utf8');
  fs.writeFileSync(csvPath, toCsv(rows), 'utf8');
  console.log(`Wrote ${rows.length} rows to ${jsonPath} and ${csvPath}`);
}

async function main() {
  const outDir = path.resolve(__dirname, '..', 'exports');
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir);

  await client.connect();

  await exportTable('SELECT * FROM donors ORDER BY id DESC', path.join(outDir, 'donors.json'), path.join(outDir, 'donors.csv'));
  await exportTable('SELECT * FROM blood_requests ORDER BY id DESC', path.join(outDir, 'blood_requests.json'), path.join(outDir, 'blood_requests.csv'));

  await client.end();
  console.log('Export complete.');
}

main().catch(err => {
  console.error('Export failed:', err.message || err);
  process.exit(1);
});
