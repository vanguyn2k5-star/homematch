const designsService = require('./designs.service');

const isAdmin = (user) => {
  const role = user && (user.role || user.Role);
  return typeof role === 'string' && role.trim().toLowerCase() === 'admin';
};

const getDesigns = async (req, res, next) => {
  try {
    const filter = {
      style: req.query.style || '',
      category: req.query.category || '',
      search: req.query.search || req.query.q || '',
      limit: req.query.limit || null
    };
    
    const result = await designsService.queryDesigns(filter);
    
    res.status(200).json({
      status: 'success',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getDesignById = async (req, res, next) => {
  try {
    const designId = parseInt(req.params.id, 10);
    const design = await designsService.getDesignById(designId);
    
    if (!design) {
      return res.status(404).json({ status: 'error', message: 'Không tìm thấy mẫu thiết kế' });
    }

    res.status(200).json({
      status: 'success',
      data: design,
    });
  } catch (error) {
    next(error);
  }
};

const getAllDesignsAdmin = async (req, res, next) => {
  try {
    if (!isAdmin(req.user)) return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { search, style, approvalStatus, category } = req.query;
    const items = await designsService.getAllDesignsAdmin(search, style, approvalStatus, category);
    res.status(200).json({ status: 'success', data: items });
  } catch (error) { next(error); }
};

const createDesignAdmin = async (req, res, next) => {
  try {
    if (!isAdmin(req.user)) return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const designData = req.body;
    
    // Assign architect ID: prioritize provided architectId, fallback to current logged in admin
    const currentUserId = req.user.id || req.user.Id || req.user.UserId;
    if (!designData.architectId) {
      designData.architectId = currentUserId;
    }
    
    const newDesign = await designsService.createDesign(designData);
    res.status(201).json({ status: 'success', data: newDesign });
  } catch (error) { next(error); }
};

const updateDesignAdmin = async (req, res, next) => {
  try {
    if (!isAdmin(req.user)) return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { id } = req.params;
    const updated = await designsService.updateDesign(id, req.body);
    res.status(200).json({ status: 'success', data: updated, message: 'Cập nhật thiết kế thành công' });
  } catch (error) { next(error); }
};

const changeDesignStatusAdmin = async (req, res, next) => {
  try {
    if (!isAdmin(req.user)) return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { id } = req.params;
    const { status } = req.body;
    await designsService.changeDesignStatusAdmin(id, status);
    res.status(200).json({ status: 'success', message: 'Updated status successfully' });
  } catch (error) { next(error); }
};

const deleteDesignAdmin = async (req, res, next) => {
  try {
    if (!isAdmin(req.user)) return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { id } = req.params;
    await designsService.deleteDesignAdmin(id);
    res.status(200).json({ status: 'success', message: 'Deleted successfully' });
  } catch (error) { next(error); }
};

module.exports = {
  getDesigns,
  getDesignById,
  getAllDesignsAdmin,
  createDesignAdmin,
  updateDesignAdmin,
  changeDesignStatusAdmin,
  deleteDesignAdmin
};
