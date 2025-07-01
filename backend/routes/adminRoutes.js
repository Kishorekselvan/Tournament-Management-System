const express = require('express');
const router = express.Router();
const db = require('../db'); // your mysql2 or mysql connection
const moment = require("moment")

router.post('/register-match', async (req, res) => {
  const { date: mdate, venue, team1, team2, time = "19:30:00", weather} = req.body;
  const matchDateTime = `${mdate} ${time}`
  console.log(typeof mdate);
  console.log(typeof matchDateTime);
  console.log(req.body);
  console.log(matchDateTime);
  const formattedMDate = moment(mdate).format('YYYY-MM-DD');
  const formattedMatchDateTime = moment(matchDateTime).format('YYYY-MM-DD HH:mm:ss');

  try {
    const query=` select max(match_id) from matches`
    let count = await db.execute(query);
    let scheduled='scheduled';
    count+=1;
    console.log("dbvalues", {
      formattedMDate,
      venue,
      team1,
      team2,
      matchDateTime,
      weather
    })
    await db.query(
      'CALL Register_New_Match(?, ?, ?, ?, ?, ?)',
      [formattedMDate, venue, Number(team1), Number(team2), formattedMatchDateTime, weather]
    );
    res.status(200).json({ message: 'Match registered successfully' });
  } catch (error) {
    console.error('Error registering match:', error);
    res.status(500).json({ message: 'Error registering match' });
  }
});

router.get('/match/:id', async (req, res) => {
    const { id } = req.params;
    try {
      const [rows] = await db.query(`
        SELECT 
          m.Match_ID, m.mdate, 
          t1.Team_ID AS team1Id, t1.Team_Name AS team1Name,
          t2.Team_ID AS team2Id, t2.Team_Name AS team2Name
        FROM Matches m
        JOIN Teams t1 ON m.Team1_ID = t1.Team_ID
        JOIN Teams t2 ON m.Team2_ID = t2.Team_ID
        WHERE m.Match_ID = ?
      `, [id]);
  
      if (rows.length === 0) {
        return res.status(404).send('Match not found');
      }
  
      const match = rows[0];
      res.json({
        team1: { id: match.team1Id, name: match.team1Name },
        team2: { id: match.team2Id, name: match.team2Name },
        date: match.mdate,
      });
    } catch (error) {
      console.error('Error fetching match details:', error);
      res.status(500).send('Internal Server Error');
    }
  });
  router.delete('/players/:id', async (req, res) => {
    const playerId = req.params.id;
  
    try {
      // First, you might want to check if player exists (optional safety)
      const [player] = await db.query('SELECT * FROM players WHERE Player_ID = ?', [playerId]);
      if (player.length === 0) {
        return res.status(404).json({ error: 'Player not found' });
      }
  
      // Delete the player
      await db.query('DELETE FROM players WHERE Player_ID = ?', [playerId]);
  
      res.status(200).json({ message: 'Player deleted successfully' });
    } catch (error) {
      console.error('Error deleting player:', error);
      res.status(500).json({ error: 'Failed to delete player' });
    }
  });

  router.put('/players/:id', async (req, res) => {
    const playerId = req.params.id;
    const {
      Name,
      
      Role,
      Matches_Played,
      Runs,
      Wickets,
      Total_Sixes,
      Total_Fours,
      Highest_Score,
      Batting_Average,
      Bowling_Average,
      Rating
    } = req.body;
  
    try {
      // Optional: You can validate if the player exists first
      const [existingPlayer] = await db.query('SELECT * FROM players WHERE Player_ID = ?', [playerId]);
      if (existingPlayer.length === 0) {
        return res.status(404).json({ error: 'Player not found' });
      }
  
      // Update the player record
      await db.query(
        `UPDATE player_statistics
         SET Matches_Played = ?, Runs = ?, Wickets = ?, 
             Total_Sixes = ?, Total_Fours = ?, Highest_Score = ?, Batting_Average = ?, Bowling_Average = ?
         WHERE Player_ID = ?`,
        [
          Matches_Played,
          Runs,
          Wickets,
          Total_Sixes,
          Total_Fours,
          Highest_Score,
          Batting_Average,
          Bowling_Average,
          Number(playerId)
        ]
      );
  
      res.status(200).json({ message: 'Player updated successfully' });
    } catch (error) {
      console.error('Error updating player:', error);
      res.status(500).json({ error: 'Failed to update player' });
    }
  });
  

  

// Insert Scoreboard API
router.post('/insertScoreBoard', async (req, res) => {
  const { matchId, inningsPlayed, totalRuns, totalWickets, overs, extras, highestScore, winningTeamId } = req.body;

  try {
    const [result] = await db.query(
      `CALL InsertIntoScoreboardSafe(?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        matchId,
        inningsPlayed,
        totalRuns,
        totalWickets,
        overs,
        extras,
        highestScore,
        winningTeamId,
      ]
    );

    res.status(200).json({ message: 'Scoreboard inserted successfully.' });
  } catch (error) {
    console.error('Error inserting scoreboard:', error);

    if (error.code === '45000') {
      return res.status(400).json({ message: 'Match_ID already exists in scoreboard!' });
    }

    res.status(500).json({ message: 'Internal Server Error' });
  }
});



const Umpire = require('../models/Umpire'); // Import Umpire model

// Get all umpires with all attributes
router.get('/umpires', async (req, res) => {
  try {
    const umpires = await Umpire.getAll();
    res.json(umpires);
  } catch (err) {
    console.error('Error fetching umpires:', err);
    res.status(500).json({ error: 'Failed to fetch umpires' });
  }
});

// Add a new umpire with all attributes
// Add a new umpire with all attributes
router.post('/umpires', async (req, res) => {
  const { Name, Country, Experience, DateOfBirth } = req.body;

  if (!Name || !Country || !Experience || !DateOfBirth) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  try {
    // Fetch max ID properly
    const [rows] = await db.query('SELECT MAX(Umpire_ID) AS maxId FROM Umpires');
    const newId = (rows[0].maxId || 0) + 1; // if no umpire exists, start from 1

    await Umpire.add(newId, Name, Country, Experience, DateOfBirth);
    res.status(201).json({ message: 'Umpire added successfully' });
  } catch (err) {
    console.error('Error adding umpire:', err);
    res.status(500).json({ error: 'Failed to add umpire' });
  }
});

// Delete an umpire by ID
router.delete('/umpires/:id', async (req, res) => {
  const { id } = req.params;

  try {
    await Umpire.delete(id);
    res.json({ message: 'Umpire deleted successfully' });
  } catch (err) {
    console.error('Error deleting umpire:', err);
    res.status(500).json({ error: 'Failed to delete umpire' });
  }
});

router.get('/get-teams', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT Team_ID, Team_Name FROM Teams');
    res.json(rows);
  } catch (error) {
    console.error('Error fetching teams:', error);
    res.status(500).json({ error: 'Failed to fetch teams' });
  }
});
module.exports = router;



