const express = require("express");
const router = express.Router();
const db = require("../db");

// Get all teams
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT Team_ID, Team_Name FROM Teams");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get team details by ID
router.get("/:id", async (req, res) => {
    const teamId = req.params.id;
  
    const query = `
      SELECT 
        t.Team_Name, 
        tc.Captain_ID, 
        tc.Coach, 
        tc.Ranking,
        p.Player_ID,
        p.Name AS Player_Name, 
        p.Role, 
        ps.Matches_Played, 
        ps.Runs, 
        ps.Wickets, 
        ps.Total_Sixes, 
        ps.Total_Fours, 
        ps.Highest_Score,
        cap.Name AS Captain_Name
      FROM Teams t
      JOIN Team_Coach_Captain tc ON t.Team_ID = tc.Team_ID
      JOIN Players p ON t.Team_ID = p.Team_ID
      JOIN Player_Statistics ps ON p.Player_ID = ps.Player_ID
      LEFT JOIN Players cap ON tc.Captain_ID = cap.Player_ID
      WHERE t.Team_ID = ?
    `;
  
    try {
      const [rows] = await db.query(query, [teamId]);
  
      if (rows.length === 0) {
        return res.status(404).json({ msg: "Team not found" });
      }
  
      const teamInfo = {
        Team_Name: rows[0].Team_Name,
        Coach: rows[0].Coach,
        Captain: rows[0].Captain_Name, // This will now show the captain's actual name
        Ranking: rows[0].Ranking,
        Players: rows.map(row => ({
          Name: row.Player_Name,
          Role: row.Role,
          Matches: row.Matches_Played,
          Runs: row.Runs,
          Wickets: row.Wickets,
          Total_Sixes: row.Total_Sixes,
          Total_Fours: row.Total_Fours,
          HighScore: row.Highest_Score,
        }))
      };
  
      res.json(teamInfo);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: err.message });
    }
  });
module.exports = router;
