const notificationsService = require('./notifications.service');

const getMyNotifications = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const notifications = await notificationsService.getMyNotifications(userId);
    res.status(200).json({ status: 'success', data: notifications });
  } catch (err) {
    next(err);
  }
};

const markAsRead = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const notificationId = req.params.id;
    await notificationsService.markAsRead(userId, notificationId);
    res.status(200).json({ status: 'success', message: 'Đã đánh dấu đọc' });
  } catch (err) {
    next(err);
  }
};

const markAllAsRead = async (req, res, next) => {
  try {
    const userId = req.user.id;
    await notificationsService.markAllAsRead(userId);
    res.status(200).json({ status: 'success', message: 'Đã đánh dấu đọc tất cả' });
  } catch (err) {
    next(err);
  }
};

const sendAdminNotification = async (req, res, next) => {
  try {
    if (req.user.Role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { title, message, targetType } = req.body;
    
    if (!title || !message) {
      return res.status(400).json({ status: 'error', message: 'Vui lòng nhập đầy đủ tiêu đề và nội dung' });
    }
    
    const count = await notificationsService.sendAdminNotification(title, message, targetType || 'All');
    res.status(200).json({ status: 'success', message: `Đã gửi thông báo thành công đến ${count} người dùng` });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getMyNotifications,
  markAsRead,
  markAllAsRead,
  sendAdminNotification
};
