const express = require('express');
const { authenticate } = require('../../middlewares/auth.middleware');
const paymentsController = require('./payments.controller');

const router = express.Router();

router.get('/admin/stats', authenticate, paymentsController.getPaymentStats);
router.get('/admin/export', authenticate, paymentsController.exportPaymentsAdmin);
router.get('/admin/list', authenticate, paymentsController.getAllPaymentsAdmin);
router.get('/admin/:id', authenticate, paymentsController.getPaymentByIdAdmin);
router.put('/admin/:id/status', authenticate, paymentsController.changePaymentStatusAdmin);
router.post('/admin/:id/refund', authenticate, paymentsController.refundPaymentAdmin);

module.exports = router;
