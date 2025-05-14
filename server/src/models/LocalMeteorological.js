const mongoose = require('mongoose');

const Schema = new mongoose.Schema({
  state: String,
  temperature: Number,
  windSpeed: Number,
  windBearing: Number,
  cloudCoverage: Number,
  solarRadiation: Number,
  dewPoint: Number,
  pressure: Number,
  lastUpdated: Date,
});

const LocalMeteorological = mongoose.model('LocalMeteorological', Schema);
module.exports = LocalMeteorological;
