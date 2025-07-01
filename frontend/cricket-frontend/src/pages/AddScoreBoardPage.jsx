// import { useState, useEffect } from 'react';
// import { useParams } from 'react-router-dom';
// import axios from 'axios';
// import '../styles/ScoreBoard.css';
// const AddScoreBoardPage = () => {
//   const { matchId } = useParams(); // get matchId from URL
//   const [matchDetails, setMatchDetails] = useState(null);
//   const [formData, setFormData] = useState({
//     inningsPlayed: '',
//     totalRuns: '',
//     totalWickets: '',
//     overs: '',
//     extras: '',
//     highestScore: '',
//     winningTeamId: '',
//   });

//   useEffect(() => {
//     const fetchMatchDetails = async () => {
//       try {
//         const res = await axios.get(`http://localhost:5000/api/admin/match/${matchId}`);
//         console.log('res data', res.data)
//         setMatchDetails(res.data); // { team1: { id, name }, team2: { id, name }, ... }
//       } catch (err) {
//         console.error('Error fetching match details:', err);
//       }
//     };

//     fetchMatchDetails();
//   }, [matchId]);

//   const handleChange = (e) => {
//     setFormData(prev => ({
//       ...prev,
//       [e.target.name]: e.target.value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       console.log('formData', formData)
//       await axios.post('http://localhost:5000/api/admin/insertScoreBoard', {
//         matchId,
//         ...formData,
//       });
//       alert('Scoreboard updated successfully!');
//     } catch (error) {
//       console.error('Error inserting into scoreboard:', error);
//       alert('Failed to insert into scoreboard.');
//     }
//   };

//   if (!matchDetails) {
//     return <div>Loading match details...</div>;
//   }

//   return (
//     <form onSubmit={handleSubmit}>
//       <input
//         type="number"
//         name="inningsPlayed"
//         placeholder="Innings Played"
//         value={formData.inningsPlayed}
//         onChange={handleChange}
//         required
//       />
//       <input
//         type="number"
//         name="totalRuns"
//         placeholder="Total Runs"
//         value={formData.totalRuns}
//         onChange={handleChange}
//         required
//       />
//       <input
//         type="number"
//         name="totalWickets"
//         placeholder="Total Wickets"
//         value={formData.totalWickets}
//         onChange={handleChange}
//         required
//       />
//       <input
//         type="number"
//         name="overs"
//         step="0.1"
//         placeholder="Overs"
//         value={formData.overs}
//         onChange={handleChange}
//         required
//       />
//       <input
//         type="number"
//         name="extras"
//         placeholder="Extras"
//         value={formData.extras}
//         onChange={handleChange}
//         required
//       />
//       <input
//         type="number"
//         name="highestScore"
//         placeholder="Highest Score"
//         value={formData.highestScore}
//         onChange={handleChange}
//         required
//       />

//       <select
//         name="winningTeamId"
//         value={formData.winningTeamId}
//         onChange={handleChange}
//         required
//       >
//         <option value="">Select Winning Team</option>
//         <option value={matchDetails.team1.id}>{matchDetails.team1.name}</option>
//         <option value={matchDetails.team2.id}>{matchDetails.team2.name}</option>
//       </select>

//       <button type="submit">Insert Scoreboard</button>
//     </form>
//   );
// };

// export default AddScoreBoardPage;
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import '../styles/ScoreBoard.css';

const AddScoreBoardPage = () => {
  const { matchId } = useParams();
  const [matchDetails, setMatchDetails] = useState(null);
  const [formData, setFormData] = useState({
    inningsPlayed: '',
    totalRuns: '',
    totalWickets: '',
    overs: '',
    extras: '',
    highestScore: '',
    winningTeamId: '',
  });

  useEffect(() => {
    const fetchMatchDetails = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/admin/match/${matchId}`);
        setMatchDetails(res.data);
      } catch (err) {
        console.error('Error fetching match details:', err);
      }
    };

    fetchMatchDetails();
  }, [matchId]);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/admin/insertScoreBoard', {
        matchId,
        ...formData,
      });
      alert('Scoreboard updated successfully!');
    } catch (error) {
      console.error('Error inserting into scoreboard:', error);
      alert('Failed to insert into scoreboard.');
    }
  };

  if (!matchDetails) {
    return <div className="loading">Loading match details...</div>;
  }

  return (
    <div className="container">
      <form onSubmit={handleSubmit} className="form">
        <h1 className="title">Add Scoreboard Details</h1>
        <br></br>
        <div className="inputGroup">
          <label className="inputLabel">Innings Played</label>
          <input
            type="number"
            name="inningsPlayed"
            className="inputField"
            placeholder="Innings Played"
            value={formData.inningsPlayed}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="inputGroup">
          <label className="inputLabel">Total Runs</label>
          <input
            type="number"
            name="totalRuns"
            className="inputField"
            placeholder="Total Runs"
            value={formData.totalRuns}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="inputGroup">
          <label className="inputLabel">Total Wickets</label>
          <input
            type="number"
            name="totalWickets"
            className="inputField"
            placeholder="Total Wickets"
            value={formData.totalWickets}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="inputGroup">
          <label className="inputLabel">Overs</label>
          <input
            type="number"
            name="overs"
            step="0.1"
            className="inputField"
            placeholder="Overs"
            value={formData.overs}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="inputGroup">
          <label className="inputLabel">Extras</label>
          <input
            type="number"
            name="extras"
            className="inputField"
            placeholder="Extras"
            value={formData.extras}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="inputGroup">
          <label className="inputLabel">Highest Score</label>
          <input
            type="number"
            name="highestScore"
            className="inputField"
            placeholder="Highest Score"
            value={formData.highestScore}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="inputGroup">
          <label className="inputLabel">Winning Team</label>
          <select
            name="winningTeamId"
            className="selectField"
            value={formData.winningTeamId}
            onChange={handleChange}
            required
          >
            <option value="">Select Winning Team</option>
            <option value={matchDetails.team1.id}>{matchDetails.team1.name}</option>
            <option value={matchDetails.team2.id}>{matchDetails.team2.name}</option>
          </select>
        </div>

        <button type="submit" className="submitButton">Insert Scoreboard</button>
      </form>
    </div>
  );
};

export default AddScoreBoardPage;
