const express = require('express');
const router = express.Router();
const pool = require('../db');

// Get match details with scoreboard
router.get('/:matchId/details', async (req, res) => {
  const matchId = req.params.matchId;

  try {
    const matchQuery = `
      SELECT 
        m.Match_ID, 
        m.mdate, 
        m.Venue, 
        m.Match_Status, 
        m.Result,
        t1.Team_ID AS Team1_ID,
        t1.Team_Name AS Team1_Name, 
        t2.Team_ID AS Team2_ID,
        t2.Team_Name AS Team2_Name,
        s.Innings_Played,
        s.Total_Runs, 
        s.Total_Wickets, 
        s.Overs, 
        s.Extras, 
        s.Highest_Score,
        s.Winning_Team_ID
      FROM matches m
      JOIN Teams t1 ON m.Team1_ID = t1.Team_ID
      JOIN Teams t2 ON m.Team2_ID = t2.Team_ID
      LEFT JOIN scoreboard s ON m.Match_ID = s.Match_ID
      WHERE m.Match_ID = ?
    `;

    const [rows] = await pool.execute(matchQuery, [matchId]);

    if (rows.length > 0) {
      res.json(rows[0]);
    } else {
      res.status(404).json({ message: 'Match not found' });
    }
  } catch (error) {
    console.error('Error fetching match details:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;