const { Router } = require('express');
const { localMeteorologicalController } = require('../controllers');

const localMeteorological = Router();

localMeteorological.get(
  '/',
  localMeteorologicalController.getLocalMeteorologicalData
);

localMeteorological.post(
  '/',
  localMeteorologicalController.addLocalMeteorologicalDataToBD
);

module.exports = localMeteorological;
