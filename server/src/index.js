const http = require('http');
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const createDBConnection = require('./db');

const PORT = process.env.PORT || 3000;
const app = express();

app.use(cors());
app.use(express.json());

const server = http.createServer(app);
server.listen(PORT, () =>
  console.log(`Example app listening on port ${PORT}!`)
);

const init = async () => {
  try {
    await createDBConnection();
  } catch (err) {
    console.error(err);
  }
};

init();
