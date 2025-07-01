const express = require('express');
const app = express();
const bodyParser = require('body-parser');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const adminRoutes=require('./routes/adminRoutes');
const teamRoutes = require("./routes/team");
const playersRoute=require("./routes/player")
const leaderboardRoute = require('./routes/leaderBoard');
const matchRoutes = require("./routes/matches");
const teamScoreboardRouter = require('./routes/teamScoreBoard');
const matchDetails=require("./routes/matchDetails");
const matches=require("./routes/matches");
const router = express.Router();
const db = require('./db'); 

app.use(bodyParser.json());
app.use(cors({
  origin: 'http://localhost:5173', 
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));

app.use(express.json());
app.use('/api/match', require('./routes/matchDetails'));

app.use('/api', teamScoreboardRouter);

app.use('/api/matches', matches);
app.use('/api/match', matchDetails);


app.use("/api", leaderboardRoute);
app.use("/api/teams", teamRoutes);

app.use('/api', playersRoute);
app.use('/api/auth', authRoutes);
app.use("/api/admin",adminRoutes);





module.exports = router;


app.listen(5000, () => {
  console.log('Server running on http://localhost:5000');
});
