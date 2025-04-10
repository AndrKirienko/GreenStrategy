const { Router } = require('express');
const homeAssistantRouter = require('./homeAssistantRouter');

const router = Router();

router.use('/homeAssistant', homeAssistantRouter);

module.exports = router;
