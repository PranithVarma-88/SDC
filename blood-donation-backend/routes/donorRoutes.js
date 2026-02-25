const express = require("express");
const router = express.Router();
const pool = require("../db");

/**
 * @route   POST /api/donors/register
 * @desc    Register a new blood donor
 * @access  Public
 */
router.post("/register", async (req, res) => {
  try {
    const { name, email, age, blood_group, location, last_donation } = req.body;

    // ✅ Basic validation
    if (!name || !email || !age || !blood_group || !location) {
      return res.status(400).json({
        error: "Name, email, age, blood group, and location are required"
      });
    }

    // ✅ Insert donor into database
    const query = `
      INSERT INTO donors (name, email, age, blood_group, location, last_donation)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
    `;

    const values = [name, email, age, blood_group, location, last_donation || null];

    const result = await pool.query(query, values);

    // ✅ Success response
    res.status(201).json({
      message: "Donor registered successfully",
      donor: result.rows[0]
    });

  } catch (err) {
    console.error("❌ Error in donor registration:", err);

    res.status(500).json({
      error: "Internal Server Error",
      details: err.message
    });
  }
});

/**
 * @route   GET /api/donors
 * @desc    Get all registered donors
 * @access  Public
 */
router.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM donors ORDER BY id DESC");
    res.status(200).json(result.rows);
  } catch (err) {
    console.error("❌ Error fetching donors:", err);
    res.status(500).json({
      error: "Internal Server Error",
      details: err.message
    });
  }
});

module.exports = router;
