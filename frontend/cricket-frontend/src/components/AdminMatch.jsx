import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/Matches.css';

const AdminMatches = () => {
  const [matches, setMatches] = useState([]);
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [scoreboard, setScoreboard] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        setLoading(true);
        const response = await axios.get('http://localhost:5000/api/matches');
        setMatches(response.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch matches');
      } finally {
        setLoading(false);
      }
    };

    fetchMatches();
  }, []);

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const handleMatchClick = async (match) => {
    try {
      setLoading(true);
      const response = await axios.get(`http://localhost:5000/api/match/${match.Match_ID}/details`);
      setSelectedMatch(match);
      setScoreboard(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch match details');
    } finally {
      setLoading(false);
    }
  };

  const handleBackClick = () => {
    setSelectedMatch(null);
    setScoreboard(null);
    setError(null);
  };

  const handleManageSchedule = (matchId) => {
    navigate(`/admin/schedule/${matchId}`);
  };

  return (
    <div className="admin-matches-container"style={{ marginTop: '70px', height: 'calc(100vh - 70px)' }}>
      {loading && (
        <div className="admin-matches-loading">
          <div className="admin-matches-spinner"></div>
          <h3>Loading Matches</h3>
          <p>Please wait while we fetch the latest matches</p>
        </div>
      )}

      {error && (
        <div className="admin-matches-error">
          <span className="admin-matches-error-icon">⚠️</span>
          <div>
            <h3>Error Loading Data</h3>
            <p>{error}</p>
          </div>
        </div>
      )}

      <div className="admin-matches-wrapper">
        <header className="admin-matches-header">
          <h1 className="admin-matches-title">
            <span className="admin-matches-title-icon">🏏</span>
            Cricket Matches Dashboard
          </h1>
          <button 
            className="admin-matches-register-button" 
            onClick={() => navigate('/admin/register-match')}
          >
            Register New Match
          </button>
          <div className="admin-matches-count">{matches.length} Matches</div>
        </header>

        <div className="admin-matches-content">
          {selectedMatch && scoreboard ? (
            <div className="admin-matches-details">
              <div className="admin-matches-details-header">
                <button onClick={handleBackClick} className="admin-matches-back-button">
                  ← Back to All Matches
                </button>
                <h2 className="admin-matches-details-title">
                  {scoreboard.Team1_Name} <span className="admin-matches-vs">vs</span> {scoreboard.Team2_Name}
                </h2>
              </div>

              <div className="admin-matches-details-content">
                <div className="admin-matches-sidebar">
                  <div className="admin-matches-info-card">
                    <h3>Match Information</h3>
                    <div className="admin-matches-info-item">
                      <p className="admin-matches-info-label">Date</p>
                      <p className="admin-matches-info-value">{formatDate(selectedMatch.mdate)}</p>
                    </div>
                    <div className="admin-matches-info-item">
                      <p className="admin-matches-info-label">Venue</p>
                      <p className="admin-matches-info-value">{selectedMatch.Venue}</p>
                    </div>
                    <div className="admin-matches-info-item">
                      <p className="admin-matches-info-label">Status</p>
                      <p className={`admin-matches-info-value ${selectedMatch.Match_Status === 'Completed' ? 'completed' : 'live'}`}>
                        {selectedMatch.Match_Status}
                      </p>
                    </div>
                  </div>

                  {selectedMatch.Result && (
                    <div className="admin-matches-info-card">
                      <h3>Match Result</h3>
                      <p className="admin-matches-info-value">{selectedMatch.Result}</p>
                      {scoreboard.Winning_Team_ID && (
                        <div className="admin-matches-winner">
                          <p>🏆 Winner: {scoreboard.Winning_Team_ID === scoreboard.Team1_ID ? scoreboard.Team1_Name : scoreboard.Team2_Name}</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="admin-matches-scoreboard">
                  <h3>Scoreboard</h3>
                  <div className="admin-matches-stats-grid">
                    <div className="admin-matches-stats-card">
                      <h4>Batting Statistics</h4>
                      <div className="admin-matches-stats-row">
                        <div className="admin-matches-stat">
                          <p className="admin-matches-stat-label">Total Runs</p>
                          <p className="admin-matches-stat-value">{scoreboard.Total_Runs}</p>
                        </div>
                        <div className="admin-matches-stat">
                          <p className="admin-matches-stat-label">Highest Score</p>
                          <p className="admin-matches-stat-value">{scoreboard.Highest_Score}</p>
                        </div>
                      </div>
                    </div>
                    <div className="admin-matches-stats-card">
                      <h4>Bowling Statistics</h4>
                      <div className="admin-matches-stats-row">
                        <div className="admin-matches-stat">
                          <p className="admin-matches-stat-label">Total Wickets</p>
                          <p className="admin-matches-stat-value">{scoreboard.Total_Wickets}</p>
                        </div>
                        <div className="admin-matches-stat">
                          <p className="admin-matches-stat-label">Overs Bowled</p>
                          <p className="admin-matches-stat-value">{scoreboard.Overs}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="admin-matches-additional-stats">
                    <div className="admin-matches-additional-stat">
                      <p className="admin-matches-stat-label">Innings Played</p>
                      <p className="admin-matches-stat-value">{scoreboard.Innings_Played}</p>
                    </div>
                    <div className="admin-matches-additional-stat">
                      <p className="admin-matches-stat-label">Extras Conceded</p>
                      <p className="admin-matches-stat-value">{scoreboard.Extras}</p>
                    </div>
                    <div className="admin-matches-additional-stat">
                      <p className="admin-matches-stat-label">Run Rate</p>
                      <p className="admin-matches-stat-value">
                        {(scoreboard.Total_Runs / scoreboard.Overs).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="admin-matches-list">
              {matches.length === 0 ? (
                <div className="admin-matches-empty">
                  <div className="admin-matches-empty-icon">🏏</div>
                  <h3>No Matches Available</h3>
                  <p>There are currently no matches scheduled.</p>
                </div>
              ) : (
                <div className="admin-matches-grid">
                  {matches.map((match) => (
                    <div
                      key={match.Match_ID}
                      onClick={() => match.Match_Status === 'Completed' && handleMatchClick(match)}
                      className={`admin-matches-card ${match.Match_Status !== 'Completed' ? 'disabled' : ''}`}
                    >
                      <div className="admin-matches-card-header">
                        <span className={`admin-matches-status ${match.Match_Status.toLowerCase()}`}>
                          {match.Match_Status}
                        </span>
                        <span className="admin-matches-date">{formatDate(match.mdate)}</span>
                      </div>

                      <h3 className="admin-matches-teams">
                        <span>{match.Team1}</span>
                        <span className="admin-matches-vs">vs</span>
                        <span>{match.Team2}</span>
                      </h3>

                      <div className="admin-matches-venue">
                        <span>📍</span>
                        <p>{match.Venue}</p>
                      </div>

                      {match.Match_Status === 'Scheduled' && (
                        <div className="admin-matches-actions">
                          <button
                            className="admin-matches-schedule-button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleManageSchedule(match.Match_ID);
                            }}
                          >
                            Insert into scoreboard
                          </button>
                        </div>
                      )}

                      {match.Match_Status === 'Completed' && (
                        <div className="admin-matches-actions">
                          <div className="admin-matches-details-button">View Full Match Details</div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminMatches;