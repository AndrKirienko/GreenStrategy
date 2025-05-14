const mongoose = require('mongoose');
const path = require('path');
const configPath = path.join(__dirname, '..', 'config/mongoConfig.json');

const config = require(configPath);

mongoose
  .connect(`mongodb://${config.host}:${config.port}/${config.database}`)
  .then(() =>
    console.log(
      `Connected to MongoDB >>> ${config.host}:${config.port}/${config.database}`
    )
  )
  .catch(err => console.error('MongoDB connection error:', err));

const db = {};
db.Point = require('./Point');
db.LocalMeteorological = require('./LocalMeteorological');
db.OpenWeatherMap = require('./OpenWeatherMap');
db.mongoose = mongoose;

module.exports = db;
