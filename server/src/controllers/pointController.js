const { Point } = require('./../models');

module.exports.getPoints = async (req, res, next) => {
  try {
    const points = await Point.find();
    res.status(200).send({ data: points });
  } catch (error) {
    next(error);
  }
};

module.exports.createPoint = async (req, res, next) => {
  try {
    await Point.create(req.body);
    res.status(201).end();
  } catch (error) {
    next(error);
  }
};

module.exports.deletePoint = async (req, res, next) => {
  try {
    const deletePoint = await Point.findByIdAndDelete(req.params.id);

    if (!deletePoint) {
      return res.status(404).send({ message: 'Point not found' });
    }

    res.status(200).end();
  } catch (error) {
    next(error);
  }
};
