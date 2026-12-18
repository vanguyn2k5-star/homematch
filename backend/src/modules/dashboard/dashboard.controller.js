const dashboardService = require('./dashboard.service');

const getDashboardStats = async (req, res, next) => {
  try {
    if (req.user.Role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const data = await dashboardService.getDashboardStats();
    res.status(200).json({ status: 'success', data });
  } catch (error) { next(error); }
};

const getAdvancedReports = async (req, res, next) => {
  try {
    if (req.user.Role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const data = await dashboardService.getAdvancedReports();
    res.status(200).json({ status: 'success', data });
  } catch (error) { next(error); }
};

module.exports = {
  getDashboardStats,
  getAdvancedReports
};

