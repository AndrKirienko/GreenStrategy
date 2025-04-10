const CONSTANTS = require('../constants');

const { TOKEN } = CONSTANTS;

module.exports.getHomeAssistantData = async (req, res, next) => {
  console.log('oooo');
  try {
    const response = await fetch('http://homeassistant:8123/api/states', {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        Accept: 'application/json',
      },
    });
    const data = await response.json();

    res.send({ data: data });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Ошибка получения данных' });
  }
};
