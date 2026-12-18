const propertiesService = require('./properties.service');

const isAdmin = (user) => {
  const role = user && (user.role || user.Role);
  return typeof role === 'string' && role.trim().toLowerCase() === 'admin';
};

const getProperties = async (req, res, next) => {
  try {
    const filter = {
      search: req.query.search || req.query.q || '',
      type: req.query.type || req.query.category || '',
      city: req.query.city || '',
      bedrooms: req.query.bedrooms ? parseInt(req.query.bedrooms, 10) : 0,
      bathrooms: req.query.bathrooms ? parseInt(req.query.bathrooms, 10) : 0,
      minPrice: req.query.minPrice ? parseFloat(req.query.minPrice) : null,
      maxPrice: req.query.maxPrice ? parseFloat(req.query.maxPrice) : null,
      minArea: req.query.minArea ? parseFloat(req.query.minArea) : null,
      maxArea: req.query.maxArea ? parseFloat(req.query.maxArea) : null,
    };
    
    const options = {
      page: parseInt(req.query.page, 10) || 1,
      limit: parseInt(req.query.limit, 10) || 20,
      sort: req.query.sort || 'relevance',
    };

    const result = await propertiesService.queryProperties(filter, options);
    
    res.status(200).json({
      status: 'success',
      data: result.data,
      meta: {
        page: options.page,
        limit: options.limit,
        totalItems: result.total,
        totalPages: Math.ceil(result.total / options.limit),
      }
    });
  } catch (error) {
    next(error);
  }
};

const getPropertyById = async (req, res, next) => {
  try {
    const propertyId = parseInt(req.params.id, 10);
    const property = await propertiesService.getPropertyById(propertyId);
    
    if (!property) {
      return res.status(404).json({ message: 'Không tìm thấy bất động sản' });
    }

    res.status(200).json({
      status: 'success',
      data: property,
    });
  } catch (error) {
    next(error);
  }
};

const getAllPropertiesAdmin = async (req, res, next) => {
  try {
    if (!isAdmin(req.user)) return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { search, type, approvalStatus } = req.query;
    const properties = await propertiesService.getAllPropertiesAdmin(search, type, approvalStatus);
    res.status(200).json({ status: 'success', data: properties });
  } catch (error) { next(error); }
};

const changePropertyStatusAdmin = async (req, res, next) => {
  try {
    if (!isAdmin(req.user)) return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { id } = req.params;
    const { status } = req.body;
    await propertiesService.changePropertyStatusAdmin(id, status);
    res.status(200).json({ status: 'success', message: 'Updated successfully' });
  } catch (error) { next(error); }
};

const deletePropertyAdmin = async (req, res, next) => {
  try {
    if (!isAdmin(req.user)) return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { id } = req.params;
    await propertiesService.deletePropertyAdmin(id);
    res.status(200).json({ status: 'success', message: 'Deleted successfully' });
  } catch (error) { next(error); }
};

const createPropertyAdmin = async (req, res, next) => {
  try {
    if (!isAdmin(req.user)) return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const propertyData = req.body;
    const sellerId = req.user.id || req.user.Id || req.user.UserId;
    if (!sellerId) {
      return res.status(401).json({ status: 'error', message: 'Không xác định được tài khoản người đăng' });
    }
    propertyData.sellerId = sellerId; // Assign to the admin creating it
    const newProperty = await propertiesService.createProperty(propertyData);
    res.status(201).json({ status: 'success', data: newProperty });
  } catch (error) { next(error); }
};

const updatePropertyAdmin = async (req, res, next) => {
  try {
    if (!isAdmin(req.user)) return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { id } = req.params;
    await propertiesService.updateProperty(id, req.body);
    res.status(200).json({ status: 'success', message: 'Updated successfully' });
  } catch (error) { next(error); }
};

module.exports = {
  getProperties,
  getPropertyById,
  getAllPropertiesAdmin,
  changePropertyStatusAdmin,
  deletePropertyAdmin,
  createPropertyAdmin,
  updatePropertyAdmin
};
