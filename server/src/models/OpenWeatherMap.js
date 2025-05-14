const mongoose = require('mongoose');

const Schema = new mongoose.Schema({
  state: String,
  temperature: Number,
  temperatureFeelsLike: String,
  windSpeed: Number,
  windBearing: Number,
  windGust: Number,
  pressure: Number,
  pressureAtGroundLevel: Number,
  pressureAtSeaLevel: Number,
  humidity: Number,
  cloudCoverage: Number,
  visibility: Number,
  lastUpdated: Date,
});

const OpenWeatherMap = mongoose.model('OpenWeatherMap', Schema);
module.exports = OpenWeatherMap;
