const CONSTANTS = require('../constants');
const { LocalMeteorological } = require('../models');

const {
  TOKEN,
  PERIOD: { SEVEN_DAYS, SEVEN_LATEST, THIRTY_DAYS },
} = CONSTANTS;

module.exports.getLocalMeteorologicalData = async (req, res, next) => {
  try {
    const response = await fetch('http://localMeteorological:8123/api/states', {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        Accept: 'application/json',
      },
    });
    const data = await response.json();

    const forecast = data.find(
      item => item.entity_id === 'weather.forecast_home_assistant'
    );

    if (!forecast) {
      return res.status(404).json({ error: 'Forecast data not found' });
    }

    const { state = null, last_updated = null, attributes = {} } = forecast;

    const {
      temperature = null,
      wind_speed = null,
      wind_bearing = null,
      cloud_coverage = null,
      uv_index = null,
      dew_point = null,
      pressure = null,
    } = attributes;

    res.send({
      data: {
        state,
        last_updated,
        attributes: {
          temperature,
          wind_speed,
          wind_bearing,
          cloud_coverage,
          uv_index,
          dew_point,
          pressure,
        },
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Local Meteorological request error' });
  }
};

module.exports.addLocalMeteorologicalDataToBD = async (req, res, next) => {
  try {
    const response = await fetch('http://localMeteorological:8123/api/states', {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        Accept: 'application/json',
      },
    });
    const data = await response.json();

    const forecast = data.find(
      item => item.entity_id === 'weather.forecast_home_assistant'
    );

    if (!forecast) {
      return res.status(404).json({ error: 'Forecast data not found' });
    }

    const { state = null, last_updated = null, attributes = {} } = forecast;

    const {
      temperature = null,
      wind_speed = null,
      wind_bearing = null,
      cloud_coverage = null,
      uv_index = null,
      dew_point = null,
      pressure = null,
    } = attributes;

    const formattedDate = new Date(last_updated.replace(/\.\d{6}/, ''));

    const entry = new LocalMeteorological({
      state,
      temperature,
      windSpeed: wind_speed,
      windBearing: wind_bearing,
      cloudCoverage: cloud_coverage,
      solarRadiation: +(uv_index * 25).toFixed(2),
      dewPoint: dew_point,
      pressure,
      lastUpdated: formattedDate,
    });

    await entry.save();

    res.status(200).json({ message: 'Local data saved successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Local Meteorological request error' });
  }
};

module.exports.getLocalMeteorologicalDataByPeriod = async (req, res, next) => {
  try {
    const { period } = req.params;

    let data;

    switch (period) {
      case SEVEN_LATEST:
        data = await LocalMeteorological.find()
          .sort({ lastUpdated: -1 })
          .limit(7);
        break;

      case SEVEN_DAYS:
      case THIRTY_DAYS: {
        const days = period === SEVEN_DAYS ? 7 : 30;
        const fromDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

        data = await LocalMeteorological.aggregate([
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
              solarRadiation: { $avg: '$solarRadiation' },
              dewPoint: { $avg: '$dewPoint' },
              pressure: { $avg: '$pressure' },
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

    res.status(200).send({ data: { data } });
  } catch (err) {
    console.error('Error fetching meteorological data:', err);
    res.status(500).json({ error: 'Server error' });
  }
};
