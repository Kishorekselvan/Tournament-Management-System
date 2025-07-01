const express = require('express');
const router = express.Router();
const db = require('../db'); // Assuming db is set up for MySQL connection

router.get("/players", async (req, res) => {
  const { team, role } = req.query;  // Get query parameters for filtering
  const query = `
    SELECT 
      p.Player_ID, 
      p.Name, 
      p.Role, 
      ps.Matches_Played, 
      ps.Runs, 
      ps.Wickets, 
      ps.Total_Sixes AS Total_Sixes, 
      ps.Total_Fours AS Total_Fours, 
      ps.Highest_Score, 
      ps.Batting_Average, 
      ps.Bowling_Average,
      ps.Rating,
      t.Team_Name
    FROM Players p
    JOIN Player_Statistics ps ON p.Player_ID = ps.Player_ID
    JOIN Teams t ON p.Team_ID = t.Team_ID
    WHERE (t.Team_Name = ? OR ? IS NULL) 
      AND (p.Role = ? OR ? IS NULL)
    ORDER BY ps.Rating DESC;
  `;
  try {
    const [players] = await db.query(query, [team || null, team || null, role || null, role || null]);
    console.log(players);
    res.json(players);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;