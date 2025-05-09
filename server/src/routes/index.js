const { Router } = require('express');
const localMeteorologicalRouter = require('./localMeteorologicalRouter');
const openWeatherMapRouter = require('./openWeatherMapRouter');
const pointRouter = require('./pointRouter');

const router = Router();

router.use('/localMeteorological', localMeteorologicalRouter);
router.use('/openWeatherMap', openWeatherMapRouter);
router.use('/point', pointRouter);

module.exports = router;
