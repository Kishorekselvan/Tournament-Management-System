const mysql = require('mysql2');
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'kalpana75',
  database: 'cricket'
});
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'kalpana75',
  database: 'cricket'
});
connection.connect((err) => {
  if (err) throw err;
  console.log('Connected to MySQL!');
});

module.exports = connection;
module.exports=pool.promise();