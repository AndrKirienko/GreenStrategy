const { Router } = require('express');
const { localMeteorologicalController } = require('../controllers');

const localMeteorological = Router();

localMeteorological.get(
  '/',
  localMeteorologicalController.getLocalMeteorologicalData
);
localMeteorological.get(
  '/period/:period',
  localMeteorologicalController.getLocalMeteorologicalDataByPeriod
);

module.exports = localMeteorological;
