require('dotenv').config();
const express = require("express");
const cors = require("cors");
const pool = require('./db');

const donorRoutes = require("./routes/donorRoutes");
const requestRoutes = require("./routes/requestRoutes");
const matchRoutes = require("./routes/matchRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/donors", donorRoutes);
app.use("/api/requests", requestRoutes);
app.use("/api/match", matchRoutes);
app.use(express.json());

// mount auth routes
const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);

// Ensure `users` table exists
const ensureUsersTable = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        role VARCHAR(20) NOT NULL,
        email TEXT UNIQUE NOT NULL,
        name TEXT NOT NULL,
        age INTEGER,
        blood_group VARCHAR(5),
        city TEXT,
        created_at TIMESTAMP DEFAULT now()
      );
    `);
    console.log('Ensured users table exists');
  } catch (err) {
    console.error('Error ensuring users table:', err.message || err);
  }
};

ensureUsersTable();

app.get("/", (req, res) => {
  res.send("Online Blood Donation API is running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
