const CONSTANT = require('../constants');
const { OpenWeatherMap } = require('../models');

const {
  OPENWEATHER_API_KEY,
  PERIOD: { SEVEN_DAYS, SEVEN_LATEST, THIRTY_DAYS },
} = CONSTANT;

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

module.exports.getOpenWeatherMapDataByPeriod = async (req, res, next) => {
  try {
    const { period } = req.params;

    let data;

    switch (period) {
      case SEVEN_LATEST:
        data = await OpenWeatherMap.find().sort({ lastUpdated: -1 }).limit(7);
        break;

      case SEVEN_DAYS:
      case THIRTY_DAYS: {
        const days = period === SEVEN_DAYS ? 7 : 30;
        const fromDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

        data = await OpenWeatherMap.aggregate([
          { $match: { lastUpdated: { $gte: fromDate } } },
          {
            $group: {
              _id: {
                month: { $month: '$lastUpdated' },
                day: { $dayOfMonth: '$lastUpdated' },
              },
              temperature: { $avg: '$temperature' },
              windSpeed: { $avg: '$windSpeed' },
              windBearing: { $avg: '$windBearing' },
              cloudCoverage: { $avg: '$cloudCoverage' },
              pressure: { $avg: '$pressure' },
              pressureAtGroundLevel: { $avg: '$pressureAtGroundLevel' },
              pressureAtSeaLevel: { $avg: '$pressureAtSeaLevel' },
              humidity: { $avg: '$humidity' },
              visibility: { $avg: '$visibility' },
            },
          },
          { $sort: { '_id.month': -1, '_id.day': -1 } },
          { $limit: days },
          { $sort: { '_id.month': 1, '_id.day': 1 } },
        ]);
        break;
      }

      default:
        return res.status(400).json({ error: 'Invalid period parameter' });
    }

    res.status(200).send({ data: data });
  } catch (err) {
    console.error('Error fetching OpenWeatherMap data:', err);
    res.status(500).json({ error: 'Server error' });
  }
};
