const mysql = require('mysql2/promise');

const createDBConnection = async () => {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASS,
      database: process.env.DB_NAME,
    });
    console.log('MariaDB connection');
    return connection;
  } catch (err) {
    console.log(process.env);
    console.error('Error connect:', err);
    throw err;
  }
};

module.exports = createDBConnection;
