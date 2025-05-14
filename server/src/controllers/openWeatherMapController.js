const CONSTANT = require('../constants');
const { OpenWeatherMap } = require('../models');

const { OPENWEATHER_API_KEY } = CONSTANT;

module.exports.getOpenWeatherMapData = async (req, res, next) => {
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

module.exports.addOpenWeatherMapDataToDB = async (req, res, next) => {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=Zaporizhzhia&units=metric&appid=${OPENWEATHER_API_KEY}`
    );
    const data = await response.json();
    const {
      visibility,
      dt,
      clouds: { all: clouds },
      wind: { deg, gust, speed },
      weather: {
        0: { main: state },
      },
      main: { temp, feels_like, grnd_level, humidity, pressure, sea_level },
    } = data;

    if (response.ok) {
      const entry = new OpenWeatherMap({
        state,
        temperature: temp,
        temperatureFeelsLike: feels_like,
        windSpeed: speed,
        windBearing: deg,
        windGust: gust,
        pressure,
        pressureAtGroundLevel: grnd_level,
        pressureAtSeaLevel: sea_level,
        humidity,
        cloudCoverage: clouds,
        visibility,
        lastUpdated: new Date(dt * 1000),
      });

      await entry.save();

      res
        .status(200)
        .json({ message: 'OpenWeatherMap data saved successfully' });
    } else {
      res.status(response.status).json({ error: data.message });
    }
  } catch (err) {
    res
      .status(500)
      .json({ error: 'OpenWeather API request error', details: err.message });
  }
};
