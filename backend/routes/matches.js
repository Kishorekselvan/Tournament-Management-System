const express = require('express');
const router = express.Router();
const pool = require('../db');

// Get all matches
router.get('/', async (req, res) => {
  try {
    const query = `
      SELECT 
        m.Match_ID, 
        m.mdate, 
        m.Venue, 
        m.Match_Status, 
        m.Result,
        t1.Team_Name AS Team1, 
        t2.Team_Name AS Team2
      FROM matches m
      JOIN Teams t1 ON m.Team1_ID = t1.Team_ID
      JOIN Teams t2 ON m.Team2_ID = t2.Team_ID
      ORDER BY m.mdate 
    `;
    
    const [matches] = await pool.execute(query);
    res.json(matches);
  } catch (error) {
    console.error('Error fetching matches:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;