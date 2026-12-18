const journeyService = require('./journey.service');

const getMyJourney = async (req, res, next) => {
  try {
    const page = Number.parseInt(req.query.page, 10) || 1;
    const pageSize = Number.parseInt(req.query.pageSize, 10) || 20;
    const type = typeof req.query.type === 'string' ? req.query.type : '';
    const result = await journeyService.getMyJourney(req.user.id, { page, pageSize, type });
    res.status(200).json({ status: 'success', data: result });
  } catch (error) {
    next(error);
  }
};

module.exports = { getMyJourney };