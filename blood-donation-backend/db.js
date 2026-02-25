const { Pool } = require("pg");

// Read DB connection details from environment with sensible defaults for local dev
const pool = new Pool({
  user: process.env.PGUSER || "postgres",
  host: process.env.PGHOST || "localhost",
  database: process.env.PGDATABASE || "blood_donation",
  password: process.env.PGPASSWORD || "8868",
  port: process.env.PGPORT ? parseInt(process.env.PGPORT, 10) : 5434,
});

module.exports = pool;
