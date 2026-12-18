const express = require('express');
const { authenticate, optionalAuthenticate } = require('../../middlewares/auth.middleware');
const ordersController = require('./orders.controller');

const router = express.Router();

// ================= ADMIN ROUTES =================
// Must be defined before /:id to prevent matching
router.get('/admin/stats', authenticate, ordersController.getOrderStats);
router.get('/admin/list', authenticate, ordersController.getAllOrdersAdmin);
router.get('/admin/:id', authenticate, ordersController.getOrderByIdAdmin);
router.put('/admin/:id/status', authenticate, ordersController.changeOrderStatusAdmin);
router.post('/admin/:id/notes', authenticate, ordersController.addOrderNote);
router.delete('/admin/:id', authenticate, ordersController.deleteOrderAdmin);

// ================= USER ROUTES =================
router.post('/checkout', authenticate, ordersController.createOrder);
router.post('/validate-voucher', optionalAuthenticate, ordersController.validateVoucher);
router.get('/my-orders', authenticate, ordersController.getMyOrders);
router.get('/:id/verify-payment', authenticate, ordersController.verifyPayment);
router.get('/:id', authenticate, ordersController.getOrderById);
router.post('/:id/pay', authenticate, ordersController.payOrder);
router.post('/:id/cancel', authenticate, ordersController.cancelOrder);

module.exports = router;
