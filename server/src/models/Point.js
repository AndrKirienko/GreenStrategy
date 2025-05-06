const mongoose = require('mongoose');

const Schema = new mongoose.Schema({
  position: {
    lat: Number,
    lng: Number,
  },
  sensor: String,
  street: String,
});

const Point = mongoose.model('Point', Schema);
module.exports = Point;
