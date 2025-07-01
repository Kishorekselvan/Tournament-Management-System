import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/RegisterMatch.css'
const stadiums = [
  { name: "Wankhede Stadium", location: "Mumbai" },
  { name: "Eden Gardens", location: "Kolkata" },
  { name: "M. Chinnaswamy Stadium", location: "Bengaluru" },
  { name: "Arun Jaitley Stadium", location: "Delhi" },
  { name: "MA Chidambaram Stadium", location: "Chennai" },
  { name: "Narendra Modi Stadium", location: "Ahmedabad" },
  { name: "PCA Stadium", location: "Mohali" },
  { name: "Rajiv Gandhi International Stadium", location: "Hyderabad" },
  { name: "Greenfield Stadium", location: "Thiruvananthapuram" },
  { name: "Holkar Stadium", location: "Indore" },
];

const weatherConditions = [
  "Cloudy", "Sunny", "Rainy", "Partly Cloudy", "Thunderstorms"
];

const RegisterMatchPage = () => {
  const navigate = useNavigate();
  const [teams, setTeams] = useState([]);
  const [formData, setFormData] = useState({
    team1: '',
    team2: '',
    date: '',
    venue: '',
    weather: '',
  });

  useEffect(() => {
    const fetchTeams = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/admin/get-teams');
        setTeams(res.data);
      } catch (error) {
        console.error('Failed to fetch teams:', error);
      }
    };

    fetchTeams();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(formData);
    const response = await axios.post('http://localhost:5000/api/admin/register-match', formData);
    alert('Match registered successfully!');
    navigate('/admin');
  };

  return (
    <div className="register-container">
      <h2 className="register-title"> Register a New Match</h2>
      <form onSubmit={handleSubmit} className="register-form">

        <div className="form-group">
          <label>Team 1</label>
          <select
            name="team1"
            value={formData.team1}
            onChange={handleChange}
            required
          >
            <option value="">Select Team 1</option>
            {teams.map((team) => (
              <option key={team.Team_ID} value={team.Team_ID}>
                {team.Team_Name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Team 2</label>
          <select
            name="team2"
            value={formData.team2}
            onChange={handleChange}
            required
          >
            <option value="">Select Team 2</option>
            {teams.map((team) => (
              <option key={team.Team_ID} value={team.Team_ID}>
                {team.Team_Name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Date</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Venue</label>
          <select
            name="venue"
            value={formData.venue}
            onChange={handleChange}
            required
          >
            <option value="">Select a Stadium</option>
            {stadiums.map((stadium, idx) => (
              <option key={idx} value={`${stadium.name}, ${stadium.location}`}>
                {stadium.name} - {stadium.location}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Weather Condition</label>
          <select
            name="weather"
            value={formData.weather}
            onChange={handleChange}
            required
          >
            <option value="">Select Weather</option>
            {weatherConditions.map((weather, idx) => (
              <option key={idx} value={weather}>
                {weather}
              </option>
            ))}
          </select>
        </div>

        <button type="submit" className="submit-button">
          Register Match
        </button>
      </form>
    </div>
  );
};

export default RegisterMatchPage;
