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

const LocalMeteorologicalData = mongoose.model(
  'LocalMeteorologicalData',
  Schema
);
module.exports = LocalMeteorologicalData;
