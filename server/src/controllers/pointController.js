const { Point } = require('./../models');

module.exports.getPoints = async (req, res, next) => {
  try {
    const points = await Point.find();
    res.status(200).send({ data: points });
  } catch (error) {
    next(error);
  }
};
