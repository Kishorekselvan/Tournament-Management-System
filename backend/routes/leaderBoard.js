const express = require("express");
const router = express.Router();
const db = require("../db");

// GET leaderboard data
router.get("/leaderboard", async (req, res) => {
  const query = `
    SELECT 
      Team_ID,
      Team_Name,
      Get_Team_Wins(Team_ID) AS Matches_Won,
      Get_Team_Wins(Team_ID) * 2 AS Points
    FROM Teams
    ORDER BY Points DESC;
  `;

  try {
    const [rows] = await db.query(query);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
