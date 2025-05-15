const { Router } = require('express');
const { openWeatherMapController } = require('./../controllers');

const openWeatherMap = Router();

openWeatherMap.get('/', openWeatherMapController.getOpenWeatherMapData);
openWeatherMap.get(
  '/period/:period',
  openWeatherMapController.getOpenWeatherMapDataByPeriod
);

module.exports = openWeatherMap;
