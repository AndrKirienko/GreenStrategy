const { Router } = require('express');
const homeAssistantRouter = require('./homeAssistantRouter');
const openWeatherMapRouter = require('./openWeatherMapRouter');
const pointRouter = require('./pointRouter');

const router = Router();

router.use('/homeAssistant', homeAssistantRouter);
router.use('/openWeatherMap', openWeatherMapRouter);
router.use('/point', pointRouter);

module.exports = router;
