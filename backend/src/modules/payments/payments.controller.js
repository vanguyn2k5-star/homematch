const paymentsService = require('./payments.service');

const getPaymentStats = async (req, res, next) => {
  try {
    if (req.user.Role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const stats = await paymentsService.getPaymentStats();
    res.status(200).json({ status: 'success', data: stats });
  } catch (error) { next(error); }
};

const getAllPaymentsAdmin = async (req, res, next) => {
  try {
    if (req.user.Role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { search, status, method, page = 1, limit = 20 } = req.query;
    const result = await paymentsService.getAllPaymentsAdmin(search, status, method, parseInt(page), parseInt(limit));
    res.status(200).json({ status: 'success', data: result.payments, pagination: result.pagination });
  } catch (error) { next(error); }
};

const getPaymentByIdAdmin = async (req, res, next) => {
  try {
    if (req.user.Role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { id } = req.params;
    const item = await paymentsService.getPaymentByIdAdmin(id);
    res.status(200).json({ status: 'success', data: item });
  } catch (error) { next(error); }
};

const changePaymentStatusAdmin = async (req, res, next) => {
  try {
    if (req.user.Role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { id } = req.params;
    const { status } = req.body;
    await paymentsService.changePaymentStatusAdmin(id, status);
    res.status(200).json({ status: 'success', message: 'Cập nhật trạng thái thành công' });
  } catch (error) { next(error); }
};

const refundPaymentAdmin = async (req, res, next) => {
  try {
    if (req.user.Role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { id } = req.params;
    const { reason } = req.body;
    await paymentsService.refundPaymentAdmin(id, reason);
    res.status(200).json({ status: 'success', message: 'Hoàn tiền giao dịch thành công' });
  } catch (error) { next(error); }
};

const exportPaymentsAdmin = async (req, res, next) => {
  try {
    if (req.user.Role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { search, status, method } = req.query;
    const items = await paymentsService.exportPaymentsAdmin(search, status, method);
    res.status(200).json({ status: 'success', data: items });
  } catch (error) { next(error); }
};

module.exports = {
  getPaymentStats,
  getAllPaymentsAdmin,
  getPaymentByIdAdmin,
  changePaymentStatusAdmin,
  refundPaymentAdmin,
  exportPaymentsAdmin
};
