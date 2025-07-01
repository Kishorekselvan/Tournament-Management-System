const Team = require('../models/teamModel');

const getAllTeams = (req, res) => {
  Team.getTeams()
    .then(teams => res.json(teams))
    .catch(err => res.status(500).json({ message: err.message }));
};

module.exports = { getAllTeams };