const CONSTANTS = require('../constants');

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

fetch('http://localhost:8123/api/states', {
  method: 'GET',
  headers: {
    Authorization:
      'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJhYTc5Y2MyZTk2Yjc0YmI5ODUwNmM2MDlhODc4ZDUxNiIsImlhdCI6MTc0NjYwODkwNSwiZXhwIjoyMDYxOTY4OTA1fQ.cACkGaaD7xnbufZxm14TI5d3Fd4nlHv4Od2VZBuFxD0',
    Accept: 'application/json',
  },
})
  .then(resource => resource.json())
  .then(data => console.log('data -> ', data))
  .catch(error => console.error('Error: ', error));
