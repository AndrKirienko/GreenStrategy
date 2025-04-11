const { Router } = require('express');
const { openWeatherMapController } = require('./../controllers');

const openWeatherMap = Router();

openWeatherMap.get('/', openWeatherMapController.getOpenWeatherMapData);

module.exports = openWeatherMap;
