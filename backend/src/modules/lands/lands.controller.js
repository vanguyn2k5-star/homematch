const landsService = require('./lands.service');

const getAllLands = async (req, res, next) => {
  try {
    const filter = {
      search: req.query.search || req.query.q || '',
      zoningType: req.query.zoningType || req.query.type || req.query.category || '',
      city: req.query.city || '',
      minPrice: req.query.minPrice ? parseFloat(req.query.minPrice) : null,
      maxPrice: req.query.maxPrice ? parseFloat(req.query.maxPrice) : null,
      minArea: req.query.minArea ? parseFloat(req.query.minArea) : null,
      maxArea: req.query.maxArea ? parseFloat(req.query.maxArea) : null,
    };
    const options = {
      sort: req.query.sort || 'relevance',
      limit: parseInt(req.query.limit, 10) || 50,
      page: parseInt(req.query.page, 10) || 1,
    };
    const lands = await landsService.getAllLands(filter, options);
    res.status(200).json({ status: 'success', data: lands, total: lands.length });
  } catch (err) {
    next(err);
  }
};

const getLandById = async (req, res, next) => {
  try {
    const landId = req.params.id;
    const land = await landsService.getLandById(landId);
    res.status(200).json({ status: 'success', data: land });
  } catch (err) {
    next(err);
  }
};

const getAllLandsAdmin = async (req, res, next) => {
  try {
    if (req.user.Role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { search, type, approvalStatus } = req.query;
    const lands = await landsService.getAllLandsAdmin(search, type, approvalStatus);
    res.status(200).json({ status: 'success', data: lands });
  } catch (error) { next(error); }
};

const createLandAdmin = async (req, res, next) => {
  try {
    if (req.user.Role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const sellerId = req.user.id || req.user.Id || req.user.UserId;
    if (!sellerId) return res.status(401).json({ status: 'error', message: 'Không xác định được tài khoản người đăng' });

    const data = req.body;
    if (!data.title || data.price === undefined || data.area === undefined) {
      return res.status(400).json({ status: 'error', message: 'Vui lòng nhập đủ tiêu đề, giá và diện tích' });
    }

    const land = await landsService.createLand({ ...data, sellerId });
    res.status(201).json({ status: 'success', data: land });
  } catch (error) { next(error); }
};

const updateLandAdmin = async (req, res, next) => {
  try {
    if (req.user.Role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { id } = req.params;
    await landsService.updateLand(id, req.body);
    res.status(200).json({ status: 'success', message: 'Updated successfully' });
  } catch (error) { next(error); }
};

const changeLandStatusAdmin = async (req, res, next) => {
  try {
    if (req.user.Role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { id } = req.params;
    const { status } = req.body;
    await landsService.changeLandStatusAdmin(id, status);
    res.status(200).json({ status: 'success', message: 'Updated successfully' });
  } catch (error) { next(error); }
};

const deleteLandAdmin = async (req, res, next) => {
  try {
    if (req.user.Role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { id } = req.params;
    await landsService.deleteLandAdmin(id);
    res.status(200).json({ status: 'success', message: 'Deleted successfully' });
  } catch (error) { next(error); }
};

module.exports = {
  getAllLands,
  getLandById,
  getAllLandsAdmin,
  createLandAdmin,
  updateLandAdmin,
  changeLandStatusAdmin,
  deleteLandAdmin
};
