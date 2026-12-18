const express = require('express');
const { authenticate } = require('../../middlewares/auth.middleware');
const dashboardController = require('./dashboard.controller');

const router = express.Router();

router.get('/admin/stats', authenticate, dashboardController.getDashboardStats);
router.get('/admin/reports', authenticate, dashboardController.getAdvancedReports);

module.exports = router;

