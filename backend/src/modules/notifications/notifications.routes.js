const express = require('express');
const { authenticate } = require('../../middlewares/auth.middleware');
const notificationsController = require('./notifications.controller');

const router = express.Router();

router.get('/', authenticate, notificationsController.getMyNotifications);
router.patch('/mark-all-read', authenticate, notificationsController.markAllAsRead);
router.patch('/:id/read', authenticate, notificationsController.markAsRead);
router.post('/admin/send', authenticate, notificationsController.sendAdminNotification);

module.exports = router;
