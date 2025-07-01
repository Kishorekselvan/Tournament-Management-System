// models/Umpire.js
const db = require('../db');

const Umpire = {
  getAll: () => {
    return db.query('SELECT * FROM umpires');
  },
  add: (id,name, country, experience, dateOfBirth) => {
    return db.query(
      'INSERT INTO umpires (Umpire_id,Name, Country, Experience, Date_of_Birth) VALUES (?,?, ?, ?, ?)',
      [id,name, country, experience, dateOfBirth]
    );
  },
  delete: (id) => {
    return db.query('DELETE FROM umpires WHERE Umpire_ID = ?', [id]);
  }
};

module.exports = Umpire;
