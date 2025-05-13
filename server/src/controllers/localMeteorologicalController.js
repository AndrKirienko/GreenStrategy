const CONSTANTS = require('../constants');
const { LocalMeteorologicalData } = require('../models');

const { TOKEN } = CONSTANTS;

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

    const entry = new LocalMeteorologicalData({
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
