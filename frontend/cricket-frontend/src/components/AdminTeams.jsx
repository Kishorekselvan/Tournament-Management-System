import React, { useEffect, useState } from 'react';
import axios from 'axios';
import "../styles/Teams.css";

const AdminTeams = () => {
  const [teams, setTeams] = useState([]);
  const [selectedTeam, setSelectedTeam] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5000/api/teams")
      .then((res) => setTeams(res.data))
      .catch((err) => console.error("Error fetching teams:", err));
  }, []);

  const handleTeamClick = async (teamId) => {
    try {
      const res = await axios.get(`http://localhost:5000/api/teams/${teamId}`);
      setSelectedTeam(res.data);
    } catch (err) {
      console.error("Error fetching team details:", err);
    }
  };

  const handleBackClick = () => {
    setSelectedTeam(null);
  };

  return (
    <div className="teams-fullscreen">
      <div className="teams-content">
        {selectedTeam ? (
          <div className="team-details-overlay">
            <div className="team-details-container">
              <div className="team-details-header">
                <h2 className="team-details-title">{selectedTeam.Team_Name}</h2>
                <div className="team-details-meta">
                  <div className="team-meta-item">
                    <strong>Coach</strong>
                    <span>{selectedTeam.Coach}</span>
                  </div>
                  <div className="team-meta-item">
                    <strong>Captain</strong>
                    <span>{selectedTeam.Captain}</span>
                  </div>
                  <div className="team-meta-item">
                    <strong>Ranking</strong>
                    <span>{selectedTeam.Ranking}</span>
                  </div>
                </div>
              </div>

              <div className="players-table-container">
                <h3 className="players-table-title">Team Players</h3>
                <table className="players-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Role</th>
                      <th>Matches</th>
                      <th>Runs</th>
                      <th>Wickets</th>
                      <th>Fours</th>
                      <th>Sixes</th>
                      <th>High Score</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedTeam.Players.map((player, index) => (
                      <tr key={index}>
                        <td>{player.Name}</td>
                        <td>{player.Role}</td>
                        <td>{player.Matches}</td>
                        <td>{player.Runs}</td>
                        <td>{player.Wickets}</td>
                        <td>{player.Total_Fours}</td>
                        <td>{player.Total_Sixes}</td>
                        <td>{player.HighScore}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <button className="back-button" onClick={handleBackClick}>
                Back to All Teams
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="teams-header">
              <h1 className="teams-title">IPL Teams</h1>
            </div>
            <div className="teams-grid">
              {teams.map((team) => (
                <div
                  key={team.Team_ID}
                  className="team-card"
                  onClick={() => handleTeamClick(team.Team_ID)}
                >
                  <h3>{team.Team_Name}</h3>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AdminTeams;