const consultationsService = require('./consultations.service');

const createConsultation = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { propertyId, designId, notes } = req.body;
    
    const requestData = {
      userId,
      propertyId,
      designId,
      notes,
    };
    
    const result = await consultationsService.createConsultation(requestData);
    
    res.status(201).json({
      status: 'success',
      message: 'Đã tạo yêu cầu tư vấn thành công',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getMyConsultations = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const result = await consultationsService.getConsultationsByUser(userId);
    
    res.status(200).json({
      status: 'success',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getAllConsultationsAdmin = async (req, res, next) => {
  try {
    if (req.user.Role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { search, status } = req.query;
    const items = await consultationsService.getAllConsultationsAdmin(search, status);
    res.status(200).json({ status: 'success', data: items });
  } catch (error) { next(error); }
};

const changeConsultationStatusAdmin = async (req, res, next) => {
  try {
    if (req.user.Role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { id } = req.params;
    const { status } = req.body;
    await consultationsService.changeConsultationStatusAdmin(id, status);
    res.status(200).json({ status: 'success', message: 'Updated successfully' });
  } catch (error) { next(error); }
};

const deleteConsultationAdmin = async (req, res, next) => {
  try {
    if (req.user.Role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { id } = req.params;
    await consultationsService.deleteConsultationAdmin(id);
    res.status(200).json({ status: 'success', message: 'Deleted successfully' });
  } catch (error) { next(error); }
};

module.exports = {
  createConsultation,
  getMyConsultations,
  getAllConsultationsAdmin,
  changeConsultationStatusAdmin,
  deleteConsultationAdmin
};
