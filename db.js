const mysql = require('mysql2');

const db = mysql.createPool({
  host: 'localhost',
  user: 'dev_user',
  password: 'dev_password123',
  database: 'transactions_db'
});

module.exports = db.promise();