const { Router } = require('express');
const { homeAssistantController } = require('./../controllers');

const homeAssistant = Router();

homeAssistant.get('/', homeAssistantController.getHomeAssistantData);

module.exports = homeAssistant;
