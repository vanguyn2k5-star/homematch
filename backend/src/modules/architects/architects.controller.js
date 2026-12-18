const architectsService = require('./architects.service');

const isAdmin = (user) => {
  const role = user && (user.role || user.Role);
  return typeof role === 'string' && role.trim().toLowerCase() === 'admin';
};

const getArchitects = async (req, res, next) => {
  try {
    const result = await architectsService.queryArchitects(req.query);
    res.json({
      status: 'success',
      data: result.data,
      total: result.total
    });
  } catch (error) {
    next(error);
  }
};

const getArchitectById = async (req, res, next) => {
  try {
    const architect = await architectsService.getArchitectById(req.params.id);
    if (!architect) {
      return res.status(404).json({
        status: 'error',
        message: 'Không tìm thấy hồ sơ kiến trúc sư'
      });
    }
    res.json({
      status: 'success',
      data: architect
    });
  } catch (error) {
    next(error);
  }
};

const getFollowedArchitects = async (req, res, next) => {
  try {
    const userId = req.user.id || req.user.Id || req.user.UserId;
    const result = await architectsService.getFollowedArchitects(userId);
    res.json({ status: 'success', data: result.data, total: result.total });
  } catch (error) {
    next(error);
  }
};

const getFollowingStatus = async (req, res, next) => {
  try {
    const userId = req.user.id || req.user.Id || req.user.UserId;
    const isFollowing = await architectsService.isFollowingArchitect(userId, req.params.id);
    res.json({ status: 'success', data: { isFollowing } });
  } catch (error) {
    next(error);
  }
};

const followArchitect = async (req, res, next) => {
  try {
    const userId = req.user.id || req.user.Id || req.user.UserId;
    await architectsService.followArchitect(userId, req.params.id);
    res.status(201).json({ status: 'success', data: { isFollowing: true } });
  } catch (error) {
    next(error);
  }
};

const unfollowArchitect = async (req, res, next) => {
  try {
    const userId = req.user.id || req.user.Id || req.user.UserId;
    await architectsService.unfollowArchitect(userId, req.params.id);
    res.json({ status: 'success', data: { isFollowing: false } });
  } catch (error) {
    next(error);
  }
};

const getAllArchitectsAdmin = async (req, res, next) => {
  try {
    if (!isAdmin(req.user)) return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { search, status, specialty } = req.query;
    const items = await architectsService.getAllArchitectsAdmin(search, status, specialty);
    res.status(200).json({ status: 'success', data: items });
  } catch (error) { next(error); }
};

const createArchitectAdmin = async (req, res, next) => {
  try {
    if (!isAdmin(req.user)) return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const newArchitect = await architectsService.createArchitectAdmin(req.body);
    res.status(201).json({ status: 'success', data: newArchitect, message: 'Thêm kiến trúc sư thành công' });
  } catch (error) { next(error); }
};

const updateArchitectAdmin = async (req, res, next) => {
  try {
    if (!isAdmin(req.user)) return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const updated = await architectsService.updateArchitectAdmin(req.params.id, req.body);
    res.status(200).json({ status: 'success', data: updated, message: 'Cập nhật kiến trúc sư thành công' });
  } catch (error) { next(error); }
};

const changeArchitectStatusAdmin = async (req, res, next) => {
  try {
    if (!isAdmin(req.user)) return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { id } = req.params;
    const { status } = req.body;
    await architectsService.changeArchitectStatusAdmin(id, status);
    res.status(200).json({ status: 'success', message: 'Cập nhật trạng thái thành công' });
  } catch (error) { next(error); }
};

const deleteArchitectAdmin = async (req, res, next) => {
  try {
    if (!isAdmin(req.user)) return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { id } = req.params;
    await architectsService.deleteArchitectAdmin(id);
    res.status(200).json({ status: 'success', message: 'Khóa/Xóa kiến trúc sư thành công' });
  } catch (error) { next(error); }
};

module.exports = { 
  getArchitects,
  getArchitectById,
  getFollowedArchitects,
  getFollowingStatus,
  followArchitect,
  unfollowArchitect,
  getAllArchitectsAdmin,
  createArchitectAdmin,
  updateArchitectAdmin,
  changeArchitectStatusAdmin,
  deleteArchitectAdmin
};
