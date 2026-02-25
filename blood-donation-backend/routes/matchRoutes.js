const express = require("express");
const router = express.Router();
const pool = require("../db");

// Match donors by blood group and location
router.get("/", async (req, res) => {
  const { blood_group, location } = req.query;

  try {
    const result = await pool.query(
      "SELECT * FROM donors WHERE blood_group = $1 AND location = $2",
      [blood_group, location]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
