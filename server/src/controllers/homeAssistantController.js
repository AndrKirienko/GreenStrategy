const CONSTANTS = require('../constants');

const { TOKEN } = CONSTANTS;

module.exports.getHomeAssistantData = async (req, res, next) => {
  try {
    const response = await fetch('http://homeassistant:8123/api/states', {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        Accept: 'application/json',
      },
    });
    const data = await response.json();

    const forecast = data.find(
      item => item.entity_id === 'weather.forecast_home_assistant'
    );

    res.send({ data: forecast });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Home Assistant request error' });
  }
};
