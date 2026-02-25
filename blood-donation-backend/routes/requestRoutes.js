const express = require("express");
const router = express.Router();
const pool = require("../db");

// Create blood request
router.post("/create", async (req, res) => {
  const { hospital_name, blood_group, units_required, location } = req.body;

  try {
    const result = await pool.query(
      "INSERT INTO blood_requests (hospital_name, blood_group, units_required, location) VALUES ($1, $2, $3, $4) RETURNING *",
      [hospital_name, blood_group, units_required, location]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all requests
router.get("/", async (req, res) => {
  const result = await pool.query("SELECT * FROM blood_requests");
  res.json(result.rows);
});

module.exports = router;
