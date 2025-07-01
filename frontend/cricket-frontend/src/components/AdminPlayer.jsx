import React, { useEffect, useState } from 'react';
import axios from 'axios';
//  import "../styles/Players.css"

const AdminPlayers = () => {
  const [players, setPlayers] = useState([]);
  const [teams, setTeams] = useState([]);
  const [selectedTeam, setSelectedTeam] = useState('');
  const [selectedRole, setSelectedRole] = useState('');
  const [roles] = useState(['Batsman', 'Bowler', 'Wicketkeeper-Batsman', 'All-rounder']);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [updateData, setUpdateData] = useState({}); // Player to update

  useEffect(() => {
    axios.get('http://localhost:5000/api/teams')
      .then((res) => setTeams(res.data))
      .catch((err) => console.error('Error fetching teams:', err));
  }, []);

  const fetchPlayers = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/players', {
        params: {
          team: selectedTeam || null,
          role: selectedRole || null,
        },
      });
      setPlayers(res.data);
    } catch (err) {
      console.error('Error fetching players:', err);
    }
  };

  useEffect(() => {
    fetchPlayers();
  }, [selectedTeam, selectedRole]);

  // Handle Delete
  const handleDelete = async (playerId) => {
    if (window.confirm('Are you sure you want to delete this player?')) {
      try {
        await axios.delete(`http://localhost:5000/api/admin/players/${playerId}`);
        
        // Refresh the players list after successful deletion
        fetchPlayers();
      } catch (err) {
        console.error('Error deleting player:', err);
      }
    }
  };

  // Handle Open Update Modal
  const handleUpdate = (player) => {
    setUpdateData(player);
    setShowUpdateModal(true);
  };

  // Handle Update Form Submit
  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log(updateData.Player_ID);
      console.log(updateData);
      await axios.put(`http://localhost:5000/api/admin/players/${updateData.Player_ID}`, updateData);
      setShowUpdateModal(false);
      fetchPlayers();
    } catch (err) {
      console.error('Error updating player:', err);
    }
  };

  return (
    <div className="players-container">
      <h2>Players List</h2>

      {/* Filters */}
      <div className="filters">
        <select onChange={(e) => setSelectedTeam(e.target.value)} value={selectedTeam}>
          <option value="">All Teams</option>
          {teams.map((team) => (
            <option key={team.Team_ID} value={team.Team_Name}>{team.Team_Name}</option>
          ))}
        </select>

        <select onChange={(e) => setSelectedRole(e.target.value)} value={selectedRole}>
          <option value="">All Roles</option>
          {roles.map((role) => (
            <option key={role} value={role}>{role}</option>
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
      <th>Rating</th>
      <th>Actions</th>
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
        <td>{player.Rating}</td>
        <td>
          <button onClick={() => handleUpdate(player)}>Update</button>
          <button onClick={() => handleDelete(player.Player_ID)}>Delete</button>
        </td>
      </tr>
    ))}
  </tbody>
</table>


  {showUpdateModal && (
  <div className="modal">
    <div className="modal-content">
      <h3>Update Player</h3>
      <form onSubmit={handleUpdateSubmit}>

        <label>Name</label>
        <input
          type="text"
          value={updateData.Name}
          onChange={(e) => setUpdateData({ ...updateData, Name: e.target.value })}
        />

        <label>Role</label>
        <select
          value={updateData.Role}
          onChange={(e) => setUpdateData({ ...updateData, Role: e.target.value })}
        >
          {roles.map((role) => (
            <option key={role} value={role}>{role}</option>
          ))}
        </select>

        <label>Matches Played</label>
        <input
          type="number"
          value={updateData.Matches_Played}
          onChange={(e) => setUpdateData({ ...updateData, Matches_Played: e.target.value })}
        />

        <label>Runs</label>
        <input
          type="number"
          value={updateData.Runs}
          onChange={(e) => setUpdateData({ ...updateData, Runs: e.target.value })}
        />

        <label>Wickets</label>
        <input
          type="number"
          value={updateData.Wickets}
          onChange={(e) => setUpdateData({ ...updateData, Wickets: e.target.value })}
        />

        <label>Total Sixes</label>
        <input
          type="number"
          value={updateData.Total_Sixes}
          onChange={(e) => setUpdateData({ ...updateData, Total_Sixes: e.target.value })}
        />

        <label>Total Fours</label>
        <input
          type="number"
          value={updateData.Total_Fours}
          onChange={(e) => setUpdateData({ ...updateData, Total_Fours: e.target.value })}
        />

        <label>Highest Score</label>
        <input
          type="number"
          value={updateData.Highest_Score}
          onChange={(e) => setUpdateData({ ...updateData, Highest_Score: e.target.value })}
        />

        <label>Batting Average</label>
        <input
          type="number"
          value={updateData.Batting_Average}
          onChange={(e) => setUpdateData({ ...updateData, Batting_Average: e.target.value })}
        />

        <label>Bowling Average</label>
        <input
          type="number"
          value={updateData.Bowling_Average}
          onChange={(e) => setUpdateData({ ...updateData, Bowling_Average: e.target.value })}
        />



        <label>Rating</label>
        <input
          type="number"
          value={updateData.Rating}
          onChange={(e) => setUpdateData({ ...updateData, Rating: e.target.value })}
        />

        <div className="modal-buttons">
          <button type="submit">Save Changes</button>
          <button type="button" onClick={() => setShowUpdateModal(false)}>Cancel</button>
        </div>
      </form>
    </div>
  </div>
)}


  </div>
  );
};

export default AdminPlayers;
