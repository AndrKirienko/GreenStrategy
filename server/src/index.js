const http = require('http');
require('dotenv').config();
const app = require('./app');
const createDBConnection = require('./db');
require('./models');

const PORT = process.env.PORT || 3000;

const server = http.createServer(app);
server.listen(PORT, () =>
  console.log(`Example app listening on port ${PORT}!`)
);

// (async () => {
//   try {
//     await createDBConnection();
//   } catch (error) {
//     console.error(error);
//   }
// })();
