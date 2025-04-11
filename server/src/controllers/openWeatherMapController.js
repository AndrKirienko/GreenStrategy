const CONSTANT = require('../constants');

const { OPENWEATHER_API_KEY } = CONSTANT;

module.exports.getOpenWeatherMapData = async (req, res, next) => {
  console.log('oooo');
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=Zaporizhzhia&units=metric&appid=${OPENWEATHER_API_KEY}`
    );
    const data = await response.json();

    if (response.ok) {
      res.send({ data: { data } });
    } else {
      res.status(response.status).json({ error: data.message });
    }
  } catch (err) {
    res.status(500).json({ error: 'OpenWeather API request error' });
  }
};
