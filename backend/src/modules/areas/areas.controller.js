const areasService = require('./areas.service');

const searchAreas = async (req, res, next) => {
  try {
    const result = await areasService.searchAreas(req.query.q || '');
    res.status(200).json({ status: 'success', data: result });
  } catch (error) {
    next(error);
  }
};

const getAreaDetails = async (req, res, next) => {
  try {
    const result = await areasService.getAreaDetails(req.params.slug, req.query);
    if (!result) return res.status(404).json({ status: 'error', message: 'Không tìm thấy khu vực' });
    res.status(200).json({ status: 'success', data: result });
  } catch (error) {
    next(error);
  }
};

module.exports = { searchAreas, getAreaDetails };