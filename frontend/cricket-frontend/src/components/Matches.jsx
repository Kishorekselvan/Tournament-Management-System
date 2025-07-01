import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../styles/Matches.css'
const Matches = () => {
  const [matches, setMatches] = useState([]);
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [scoreboard, setScoreboard] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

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
      {/* Loading State */}
      {loading && (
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
            <h3 style={{ color: '#1a5276', marginBottom: '10px' }}>Loading Matches</h3>
            <p style={{ color: '#7f8c8d' }}>Please wait while we fetch the latest matches</p>
          </div>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div style={{
          position: 'fixed',
          top: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          padding: '20px 30px',
          background: '#ffecec',
          color: '#c0392b',
          borderLeft: '5px solid #e74c3c',
          borderRadius: '5px',
          boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
          zIndex: 100,
          maxWidth: '80%',
          display: 'flex',
          alignItems: 'center'
        }}>
          <span style={{ 
            fontSize: '24px',
            marginRight: '15px'
          }}>⚠️</span>
          <div>
            <h3 style={{ margin: '0 0 5px 0' }}>Error Loading Data</h3>
            <p style={{ margin: 0 }}>{error}</p>
          </div>
        </div>
      )}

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
            Cricket Matches Dashboard
          </h1>
          <div style={{
            background: '#e6f2ff',
            padding: '8px 15px',
            borderRadius: '20px',
            color: '#3498db',
            fontWeight: '600',
            fontSize: '14px'
          }}>
            {matches.length} Matches
          </div>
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
          {selectedMatch && scoreboard ? (
            /* Match Details View - Full Screen */
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              height: '100%'
            }}>
              {/* Back Button and Match Header */}
              <div style={{
                padding: '25px 30px',
                borderBottom: '1px solid #e6f2ff',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <button 
                  onClick={handleBackClick}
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
                      background: '#2980b9',
                      transform: 'translateX(-3px)'
                    }
                  }}
                >
                  <span style={{ marginRight: '8px' }}>←</span> Back to All Matches
                </button>
                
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
                    {scoreboard.Team1_Name} <span style={{ 
                      color: '#3498db',
                      padding: '0 15px'
                    }}>vs</span> {scoreboard.Team2_Name}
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
                      }}>{formatDate(selectedMatch.mdate)}</p>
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
                      }}>{selectedMatch.Venue}</p>
                    </div>
                    
                    <div>
                      <p style={{ 
                        margin: '0 0 5px 0',
                        color: '#7f8c8d',
                        fontSize: '14px'
                      }}>Status</p>
                      <p style={{ 
                        margin: 0,
                        color: selectedMatch.Match_Status === 'Completed' ? '#27ae60' : '#e74c3c',
                        fontWeight: '600'
                      }}>{selectedMatch.Match_Status}</p>
                    </div>
                  </div>
                  
                  {selectedMatch.Result && (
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
                        {selectedMatch.Result}
                      </p>
                      
                      {scoreboard.Winning_Team_ID && (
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

                {/* Main Content - Scoreboard */}
                <div style={{
                  flex: 1,
                  padding: '30px',
                  overflow: 'auto'
                }}>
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
                </div>
              </div>
            </div>
          ) : (
            /* Match List View - Full Screen */
            <div style={{
              padding: '30px',
              overflow: 'auto'
            }}>
              {matches.length === 0 ? (
                <div style={{
                  height: 'calc(100vh - 200px)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  textAlign: 'center'
                }}>
                  <div style={{
                    fontSize: '80px',
                    color: '#d4e6f7',
                    marginBottom: '30px'
                  }}>🏏</div>
                  <h3 style={{
                    color: '#7f8c8d',
                    fontSize: '28px',
                    marginBottom: '15px'
                  }}>No Matches Available</h3>
                  <p style={{
                    color: '#95a5a6',
                    fontSize: '18px',
                    maxWidth: '500px',
                    lineHeight: '1.6'
                  }}>
                    There are currently no matches scheduled. Please check back later for updates on upcoming cricket matches.
                  </p>
                </div>
              ) : (
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))',
                  gap: '30px'
                }}>
                  {matches.map((match) => (
                    <div
                      key={match.Match_ID}
                      onClick={() => match.Match_Status === 'Completed' && handleMatchClick(match)}
                      style={{
                        background: 'white',
                        border: '1px solid #e6f2ff',
                        borderRadius: '10px',
                        padding: '25px',
                        cursor: match.Match_Status === 'Completed' ? 'pointer' : 'default',
                        transition: 'all 0.3s ease',
                        boxShadow: '0 5px 15px rgba(52, 152, 219, 0.05)',
                        ':hover': match.Match_Status === 'Completed' ? {
                          transform: 'translateY(-5px)',
                          boxShadow: '0 10px 25px rgba(52, 152, 219, 0.15)',
                          borderColor: '#3498db'
                        } : {},
                        opacity: match.Match_Status === 'Completed' ? 1 : 0.85
                      }}
                    >
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '20px'
                      }}>
                        <span style={{
                          background: match.Match_Status === 'Completed' ? '#27ae60' : 
                                    match.Match_Status === 'Live' ? '#e74c3c' : '#7f8c8d',
                          color: 'white',
                          padding: '6px 15px',
                          borderRadius: '20px',
                          fontSize: '13px',
                          fontWeight: '600',
                          textTransform: 'uppercase'
                        }}>
                          {match.Match_Status}
                        </span>
                        
                        <span style={{
                          color: '#95a5a6',
                          fontSize: '14px'
                        }}>
                          {formatDate(match.mdate)}
                        </span>
                      </div>
                      
                      <h3 style={{
                        color: '#1a5276',
                        fontSize: '22px',
                        margin: '0 0 20px 0',
                        textAlign: 'center',
                        minHeight: '60px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center'
                      }}>
                        <span>{match.Team1}</span>
                        <span style={{ 
                          color: '#3498db',
                          margin: '8px 0',
                          fontSize: '16px'
                        }}>vs</span>
                        <span>{match.Team2}</span>
                      </h3>
                      
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        margin: '15px 0',
                        padding: '15px 0',
                        borderTop: '1px solid #e6f2ff',
                        borderBottom: '1px solid #e6f2ff'
                      }}>
                        <span style={{
                          display: 'inline-block',
                          width: '30px',
                          height: '30px',
                          background: '#e6f2ff',
                          borderRadius: '50%',
                          color: '#3498db',
                          textAlign: 'center',
                          lineHeight: '30px',
                          marginRight: '15px'
                        }}>📍</span>
                        <p style={{ 
                          margin: 0,
                          color: '#2c3e50',
                          fontSize: '15px'
                        }}>
                          {match.Venue}
                        </p>
                      </div>
                      
                      {match.Match_Status === 'Completed' && (
                        <div style={{
                          marginTop: '20px',
                          textAlign: 'center'
                        }}>
                          <div style={{
                            display: 'inline-block',
                            padding: '10px 25px',
                            background: '#3498db',
                            color: 'white',
                            borderRadius: '30px',
                            fontSize: '15px',
                            fontWeight: '600',
                            transition: 'all 0.3s ease'
                          }}>
                            View Full Match Details
                          </div>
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

      {/* Global Styles */}
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        body {
          margin: 0;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};
export default Matches;
