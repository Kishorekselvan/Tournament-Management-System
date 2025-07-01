import React, { useEffect, useState } from 'react';
import axios from 'axios';
 import "../styles/Players.css"
const Players = () => {
  const [players, setPlayers] = useState([]);
  const [teams, setTeams] = useState([]);  // For filter by team
  const [selectedTeam, setSelectedTeam] = useState('');
  const [selectedRole, setSelectedRole] = useState('');
  const [roles] = useState(['Batsman', 'Bowler','Wicketkeeper-Batsman','All-rounder']); // Static role filter options

  useEffect(() => {
    // Fetch all teams for filter dropdown
    axios.get('http://localhost:5000/api/teams')
      .then((res) => {
        console.log(res.data);
        setTeams(res.data);  // Assuming this gives an array of team names
      })
      .catch((err) => console.error('Error fetching teams:', err));
  }, []);

  useEffect(() => {
    // Fetch players with filters
    const fetchPlayers = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/players', {
          params: {
            team: selectedTeam || null,
            role: selectedRole || null,
          },
        });
        console.log(res.data);
        setPlayers(res.data);
        console.log("Use state:",players);
            } catch (err) {
        console.error('Error fetching players in new:', err);
      }
    };

    fetchPlayers();
  }, [selectedTeam, selectedRole]);

  return (
    <div className="players-container">
      <h2>Players List</h2>

      {/* Filters */}
      <div className="filters">
        <select
          onChange={(e) => setSelectedTeam(e.target.value)}
          value={selectedTeam}
        >
          <option value="">All Teams</option>
          {teams.map((team) => (
            <option key={team.Team_ID} value={team.Team_Name}>
              {team.Team_Name}
            </option>
          ))}
        </select>

        <select
          onChange={(e) => setSelectedRole(e.target.value)}
          value={selectedRole}
        >
          <option value="">All Roles</option>
          {roles.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>
      </div>

      {/* Players Table */}
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Team</th>
            <th>Role</th>
            <th>Matches Played</th>
            <th>Runs</th>
            <th>Wickets</th>
            <th>Total Sixes</th>
            <th>Total Fours</th>
            <th>Highest Score</th>
            <th>Batting Average</th>
            <th>Bowling Average</th>
            <th>Rating</th>
          </tr>
        </thead>
        <tbody>
          {players.map((player) => (
            <tr key={player.Player_ID}>
              <td>{player.Name}</td>
              <td>{player.Team_Name}</td>
              <td>{player.Role}</td>
              <td>{player.Matches_Played}</td>
              <td>{player.Runs}</td>
              <td>{player.Wickets}</td>
              <td>{player.Total_Sixes}</td>
              <td>{player.Total_Fours}</td>
              <td>{player.Highest_Score}</td>
              <td>{player.Batting_Average}</td>
              <td>{player.Bowling_Average ? player.Bowling_Average : 'NA'}</td>
              <td>{player.Rating}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Players;
