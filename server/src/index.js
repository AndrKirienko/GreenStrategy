const http = require('http');
require('dotenv').config();
const app = require('./app');
const createDBConnection = require('./db');
require('./models');
require('./utils/saveLocalMeteorologicalData');

const PORT = process.env.PORT || 3000;

const server = http.createServer(app);
server.listen(PORT, () =>
  console.log(`Example app listening on port ${PORT}!`)
);

// const sqlite3 = require('sqlite3').verbose();
// let db = new sqlite3.Database('/config/home-assistant_v2.db');
// console.log(db);

// db.all('SELECT * FROM states LIMIT 10', [], (err, rows) => {
//   console.log(rows);
// });
// (async () => {
//   try {
//     await createDBConnection();
//   } catch (error) {
//     console.error(error);
//   }
// })();
