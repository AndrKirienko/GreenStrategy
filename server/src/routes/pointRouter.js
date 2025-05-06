const { Router } = require('express');
const { pointController } = require('./../controllers');

const point = Router();

point.get('/', pointController.getPoints);
point.post('/', pointController.createPoint);
point.delete('/:id', pointController.deletePoint);

module.exports = point;
