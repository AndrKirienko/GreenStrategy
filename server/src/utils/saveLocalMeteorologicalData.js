const schedule = require('node-schedule');
const {
  addLocalMeteorologicalDataToBD,
} = require('./../controllers/localMeteorologicalController');

schedule.scheduleJob('0 * * * *', async () => {
  try {
    const res = {
      status: statusCode => ({
        json: message => console.log(`Status: ${statusCode}`, message),
      }),
    };

    const req = {};

    await addLocalMeteorologicalDataToBD(req, res);
  } catch (error) {
    console.error('Error while performing a scheduled task:', error);
  }
});
