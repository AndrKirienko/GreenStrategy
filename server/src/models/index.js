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
//db.Catalog = require('./Catalog');
// Подключи другие модели по аналогии
db.mongoose = mongoose;

module.exports = db;
