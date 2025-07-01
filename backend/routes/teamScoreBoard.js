const express = require('express');
const router = express.Router();
const pool = require('../db'); // Assuming you're using a database connection pool

// Endpoint to get detailed match information including scoreboard
router.get('/match/:matchId/details', async (req, res) => {
  const matchId = req.params.matchId;

  try {
    // Query to get the match details along with scoreboard data
    const matchQuery = `
      SELECT 
        m.Match_ID, 
        m.mdate, 
        m.Venue, 
        m.Team1_ID, 
        m.Team2_ID, 
        m.Match_Status, 
        m.Result, 
        t1.Team_Name AS Team1_Name, 
        t2.Team_Name AS Team2_Name,
        s.Total_Runs, 
        s.Total_Wickets, 
        s.Overs, 
        s.Extras, 
        s.Highest_Score,
        s.Winning_Team_ID
      FROM matches m
      JOIN scoreboard s ON m.Match_ID = s.Match_ID
      JOIN Teams t1 ON m.Team1_ID = t1.Team_ID
      JOIN Teams t2 ON m.Team2_ID = t2.Team_ID
      WHERE m.Match_ID = ?
    `;

    // Execute the query with the matchId
    const [rows] = await pool.execute(matchQuery, [matchId]);

    if (rows.length > 0) {
      res.status(200).json(rows[0]); // Return first match (should be only one result)
    } else {
      res.status(404).json({ message: 'Match details not found.' });
    }
  } catch (error) {
    console.error('Error fetching match details:', error);
    res.status(500).json({ message: 'Server error, please try again later.' });
  }
});


module.exports = router;
