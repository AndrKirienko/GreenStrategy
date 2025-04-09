const mysql = require('mysql2/promise')

const createDBConnection = async () => {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASS,
      database: process.env.DB_NAME,
    })
    console.log('MariaDB connection')
    return connection
  } catch (err) {
    console.error('Error connect:', err.message)
    throw err
  }
}

module.exports = createDBConnection
