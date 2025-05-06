const { Router } = require('express');
const { pointController } = require('./../controllers');

const point = Router();

point.get('/', pointController.getPoints);

module.exports = point;
