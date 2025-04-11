const { Router } = require('express');
const homeAssistantRouter = require('./homeAssistantRouter');
const openWeatherMapRouter = require('./openWeatherMapRouter');

const router = Router();

router.use('/homeAssistant', homeAssistantRouter);
router.use('/openWeatherMap', openWeatherMapRouter);

module.exports = router;
