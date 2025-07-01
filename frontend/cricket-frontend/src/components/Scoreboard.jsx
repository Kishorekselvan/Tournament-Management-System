// Scoreboard.js
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useEffect, useState } from 'react';

const Scoreboard = () => {
  const { matchId } = useParams();
  const navigate = useNavigate();
  const [match, setMatch] = useState(null);
  const [scoreboard, setScoreboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMatchDetails = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`http://localhost:5000/api/match/${matchId}/details`);
        setMatch(response.data.match);
        setScoreboard(response.data.scoreboard);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch match details');
      } finally {
        setLoading(false);
      }
    };

    fetchMatchDetails();
  }, [matchId]);

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  if (loading) {
    return (
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'rgba(255,255,255,0.8)',
        zIndex: 1000
      }}>
        <div style={{
          textAlign: 'center',
          padding: '40px',
          background: 'white',
          borderRadius: '10px',
          boxShadow: '0 10px 30px rgba(52, 152, 219, 0.2)'
        }}>
          <div style={{
            border: '6px solid #e6f2ff',
            borderTop: '6px solid #3498db',
            borderRadius: '50%',
            width: '60px',
            height: '60px',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 20px'
          }}></div>
          <h3 style={{ color: '#1a5276', marginBottom: '10px' }}>Loading Match Details</h3>
          <p style={{ color: '#7f8c8d' }}>Please wait while we fetch the match information</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        flexDirection: 'column'
      }}>
        <div style={{
          background: '#ffecec',
          color: '#c0392b',
          padding: '30px',
          borderRadius: '10px',
          maxWidth: '500px',
          textAlign: 'center'
        }}>
          <h2>Error Loading Match</h2>
          <p>{error}</p>
          <button 
            onClick={() => navigate('/matches')}
            style={{
              padding: '10px 20px',
              background: '#3498db',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              marginTop: '20px',
              cursor: 'pointer'
            }}
          >
            Back to Matches
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      overflow: 'auto',
      background: 'linear-gradient(135deg, #f5f9ff 0%, #e6f1ff 100%)',
      fontFamily: '"Segoe UI", Roboto, "Helvetica Neue", sans-serif',
      padding: '20px',
      boxSizing: 'border-box'
    }}>
      {/* Main Container */}
      <div style={{
        maxWidth: '1600px',
        margin: '0 auto',
        minHeight: 'calc(100vh - 40px)',
        display: 'flex',
        flexDirection: 'column'
      }}>
        {/* Header */}
        <header style={{
          background: 'white',
          padding: '25px 40px',
          borderRadius: '10px',
          boxShadow: '0 5px 20px rgba(52, 152, 219, 0.15)',
          marginBottom: '30px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h1 style={{
            color: '#1a5276',
            margin: 0,
            fontSize: '32px',
            fontWeight: '700',
            letterSpacing: '0.5px'
          }}>
            <span style={{
              display: 'inline-block',
              width: '40px',
              height: '40px',
              background: '#3498db',
              borderRadius: '50%',
              color: 'white',
              textAlign: 'center',
              lineHeight: '40px',
              marginRight: '15px'
            }}>🏏</span>
            Match Details
          </h1>
          <button 
            onClick={() => navigate('/matches')}
            style={{
              padding: '12px 25px',
              background: '#3498db',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              ':hover': {
                background: '#2980b9'
              }
            }}
          >
            <span style={{ marginRight: '8px' }}>←</span> Back to Matches
          </button>
        </header>

        {/* Content Area */}
        <div style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          background: 'white',
          borderRadius: '10px',
          boxShadow: '0 5px 20px rgba(52, 152, 219, 0.1)',
          overflow: 'hidden'
        }}>
          {/* Match Details View - Full Screen */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            height: '100%'
          }}>
            {/* Match Header */}
            <div style={{
              padding: '25px 30px',
              borderBottom: '1px solid #e6f2ff',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center'
              }}>
                <h2 style={{
                  color: '#1a5276',
                  fontSize: '28px',
                  margin: 0,
                  textAlign: 'right'
                }}>
                  {match.Team1} <span style={{ 
                    color: '#3498db',
                    padding: '0 15px'
                  }}>vs</span> {match.Team2}
                </h2>
              </div>
            </div>

            {/* Main Content Area */}
            <div style={{
              display: 'flex',
              flex: 1,
              overflow: 'hidden'
            }}>
              {/* Left Sidebar - Match Info */}
              <div style={{
                width: '300px',
                padding: '30px',
                borderRight: '1px solid #e6f2ff',
                background: '#f9fcff'
              }}>
                <div style={{
                  background: 'white',
                  borderRadius: '8px',
                  padding: '20px',
                  boxShadow: '0 2px 10px rgba(52, 152, 219, 0.1)',
                  marginBottom: '30px'
                }}>
                  <h3 style={{
                    color: '#3498db',
                    marginTop: 0,
                    marginBottom: '20px',
                    fontSize: '18px',
                    paddingBottom: '10px',
                    borderBottom: '1px solid #e6f2ff'
                  }}>Match Information</h3>
                  
                  <div style={{ marginBottom: '15px' }}>
                    <p style={{ 
                      margin: '0 0 5px 0',
                      color: '#7f8c8d',
                      fontSize: '14px'
                    }}>Date</p>
                    <p style={{ 
                      margin: 0,
                      color: '#2c3e50',
                      fontWeight: '500'
                    }}>{formatDate(match.Date)}</p>
                  </div>
                  
                  <div style={{ marginBottom: '15px' }}>
                    <p style={{ 
                      margin: '0 0 5px 0',
                      color: '#7f8c8d',
                      fontSize: '14px'
                    }}>Venue</p>
                    <p style={{ 
                      margin: 0,
                      color: '#2c3e50',
                      fontWeight: '500'
                    }}>{match.Venue}</p>
                  </div>
                  
                  <div>
                    <p style={{ 
                      margin: '0 0 5px 0',
                      color: '#7f8c8d',
                      fontSize: '14px'
                    }}>Status</p>
                    <p style={{ 
                      margin: 0,
                      color: match.Match_Status === 'Completed' ? '#27ae60' : 
                            match.Match_Status === 'Live' ? '#e74c3c' : '#f39c12',
                      fontWeight: '600'
                    }}>{match.Match_Status}</p>
                  </div>
                </div>
                
                {match.Result && (
                  <div style={{
                    background: 'white',
                    borderRadius: '8px',
                    padding: '20px',
                    boxShadow: '0 2px 10px rgba(52, 152, 219, 0.1)'
                  }}>
                    <h3 style={{
                      color: '#3498db',
                      marginTop: 0,
                      marginBottom: '20px',
                      fontSize: '18px',
                      paddingBottom: '10px',
                      borderBottom: '1px solid #e6f2ff'
                    }}>Match Result</h3>
                    
                    <p style={{ 
                      margin: '0 0 15px 0',
                      color: '#2c3e50',
                      fontSize: '16px'
                    }}>
                      {match.Result}
                    </p>
                    
                    {scoreboard?.Winning_Team_ID && (
                      <div style={{
                        background: '#e6f7ff',
                        padding: '15px',
                        borderRadius: '6px',
                        textAlign: 'center'
                      }}>
                        <p style={{ 
                          margin: '0',
                          color: '#1a5276',
                          fontWeight: '700',
                          fontSize: '18px'
                        }}>
                          🏆 Winner: {scoreboard.Winning_Team_ID === scoreboard.Team1_ID ? 
                          scoreboard.Team1_Name : scoreboard.Team2_Name}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Main Content - Scoreboard or Schedule Info */}
              <div style={{
                flex: 1,
                padding: '30px',
                overflow: 'auto'
              }}>
                {match.Match_Status === 'Scheduled' ? (
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: '100%',
                    textAlign: 'center'
                  }}>
                    <div style={{
                      fontSize: '80px',
                      color: '#d4e6f7',
                      marginBottom: '30px'
                    }}>⏱️</div>
                    <h3 style={{
                      color: '#1a5276',
                      fontSize: '28px',
                      marginBottom: '15px'
                    }}>Match Scheduled</h3>
                    <p style={{
                      color: '#7f8c8d',
                      fontSize: '18px',
                      maxWidth: '500px',
                      lineHeight: '1.6',
                      marginBottom: '30px'
                    }}>
                      This match is scheduled to begin on {formatDate(match.Date)} at {match.Venue}.
                    </p>
                    <div style={{
                      display: 'flex',
                      gap: '20px',
                      marginTop: '20px'
                    }}>
                      <div style={{
                        background: '#e6f7ff',
                        borderRadius: '8px',
                        padding: '20px',
                        minWidth: '200px'
                      }}>
                        <p style={{ 
                          margin: '0 0 10px 0',
                          color: '#7f8c8d',
                          fontSize: '14px'
                        }}>Team 1</p>
                        <p style={{ 
                          margin: 0,
                          color: '#1a5276',
                          fontSize: '24px',
                          fontWeight: '600'
                        }}>{match.Team1}</p>
                      </div>
                      <div style={{
                        background: '#e6f7ff',
                        borderRadius: '8px',
                        padding: '20px',
                        minWidth: '200px'
                      }}>
                        <p style={{ 
                          margin: '0 0 10px 0',
                          color: '#7f8c8d',
                          fontSize: '14px'
                        }}>Team 2</p>
                        <p style={{ 
                          margin: 0,
                          color: '#1a5276',
                          fontSize: '24px',
                          fontWeight: '600'
                        }}>{match.Team2}</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    <h3 style={{
                      color: '#1a5276',
                      fontSize: '24px',
                      marginTop: 0,
                      marginBottom: '25px',
                      paddingBottom: '10px',
                      borderBottom: '2px solid #e6f2ff'
                    }}>Scoreboard</h3>
                    
                    {/* Scoreboard Grid */}
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
                      gap: '30px',
                      marginBottom: '40px'
                    }}>
                      {/* Batting Stats */}
                      <div style={{
                        background: '#f5f9ff',
                        borderRadius: '10px',
                        padding: '25px',
                        boxShadow: '0 3px 15px rgba(52, 152, 219, 0.1)'
                      }}>
                        <h4 style={{
                          color: '#3498db',
                          marginTop: 0,
                          marginBottom: '20px',
                          fontSize: '20px',
                          textAlign: 'center'
                        }}>Batting Statistics</h4>
                        
                        <div style={{
                          display: 'grid',
                          gridTemplateColumns: '1fr 1fr',
                          gap: '20px'
                        }}>
                          <div>
                            <p style={{ 
                              margin: '0 0 5px 0',
                              color: '#7f8c8d',
                              fontSize: '14px'
                            }}>Total Runs</p>
                            <p style={{ 
                              margin: 0,
                              color: '#1a5276',
                              fontSize: '32px',
                              fontWeight: '700'
                            }}>{scoreboard.Total_Runs}</p>
                          </div>
                          
                          <div>
                            <p style={{ 
                              margin: '0 0 5px 0',
                              color: '#7f8c8d',
                              fontSize: '14px'
                            }}>Highest Score</p>
                            <p style={{ 
                              margin: 0,
                              color: '#1a5276',
                              fontSize: '32px',
                              fontWeight: '700'
                            }}>{scoreboard.Highest_Score}</p>
                          </div>
                        </div>
                      </div>
                      
                      {/* Bowling Stats */}
                      <div style={{
                        background: '#f5f9ff',
                        borderRadius: '10px',
                        padding: '25px',
                        boxShadow: '0 3px 15px rgba(52, 152, 219, 0.1)'
                      }}>
                        <h4 style={{
                          color: '#3498db',
                          marginTop: 0,
                          marginBottom: '20px',
                          fontSize: '20px',
                          textAlign: 'center'
                        }}>Bowling Statistics</h4>
                        
                        <div style={{
                          display: 'grid',
                          gridTemplateColumns: '1fr 1fr',
                          gap: '20px'
                        }}>
                          <div>
                            <p style={{ 
                              margin: '0 0 5px 0',
                              color: '#7f8c8d',
                              fontSize: '14px'
                            }}>Total Wickets</p>
                            <p style={{ 
                              margin: 0,
                              color: '#1a5276',
                              fontSize: '32px',
                              fontWeight: '700'
                            }}>{scoreboard.Total_Wickets}</p>
                          </div>
                          
                          <div>
                            <p style={{ 
                              margin: '0 0 5px 0',
                              color: '#7f8c8d',
                              fontSize: '14px'
                            }}>Overs Bowled</p>
                            <p style={{ 
                              margin: 0,
                              color: '#1a5276',
                              fontSize: '32px',
                              fontWeight: '700'
                            }}>{scoreboard.Overs}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Additional Stats */}
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                      gap: '20px'
                    }}>
                      <div style={{
                        background: '#e6f7ff',
                        borderRadius: '8px',
                        padding: '20px',
                        textAlign: 'center'
                      }}>
                        <p style={{ 
                          margin: '0 0 10px 0',
                          color: '#7f8c8d',
                          fontSize: '14px'
                        }}>Innings Played</p>
                        <p style={{ 
                          margin: 0,
                          color: '#1a5276',
                          fontSize: '36px',
                          fontWeight: '700'
                        }}>{scoreboard.Innings_Played}</p>
                      </div>
                      
                      <div style={{
                        background: '#e6f7ff',
                        borderRadius: '8px',
                        padding: '20px',
                        textAlign: 'center'
                      }}>
                        <p style={{ 
                          margin: '0 0 10px 0',
                          color: '#7f8c8d',
                          fontSize: '14px'
                        }}>Extras Conceded</p>
                        <p style={{ 
                          margin: 0,
                          color: '#1a5276',
                          fontSize: '36px',
                          fontWeight: '700'
                        }}>{scoreboard.Extras}</p>
                      </div>
                      
                      <div style={{
                        background: '#e6f7ff',
                        borderRadius: '8px',
                        padding: '20px',
                        textAlign: 'center'
                      }}>
                        <p style={{ 
                          margin: '0 0 10px 0',
                          color: '#7f8c8d',
                          fontSize: '14px'
                        }}>Run Rate</p>
                        <p style={{ 
                          margin: 0,
                          color: '#1a5276',
                          fontSize: '36px',
                          fontWeight: '700'
                        }}>
                          {(scoreboard.Total_Runs / scoreboard.Overs).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Scoreboard;