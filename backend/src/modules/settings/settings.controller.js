const settingsService = require('./settings.service');

const getSettings = async (req, res, next) => {
  try {
    if (req.user.Role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const data = await settingsService.getSettings();
    res.status(200).json({ status: 'success', data });
  } catch (error) { next(error); }
};

const updateSettings = async (req, res, next) => {
  try {
    if (req.user.Role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
    await settingsService.updateSettings(req.body);
    res.status(200).json({ status: 'success', message: 'Đã lưu cấu hình hệ thống' });
  } catch (error) { next(error); }
};

module.exports = {
  getSettings,
  updateSettings
};
