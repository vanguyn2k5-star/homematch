const auditService = require('./audit.service');

const getAuditLogs = async (req, res, next) => {
  try {
    if (req.user.Role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const data = await auditService.getAuditLogs();
    res.status(200).json({ status: 'success', data });
  } catch (error) { next(error); }
};

module.exports = {
  getAuditLogs
};
