const express = require('express');
const { authenticate } = require('../../middlewares/auth.middleware');
const supportController = require('./support.controller');

const router = express.Router();

router.get('/admin/list', authenticate, supportController.getAllTicketsAdmin);
router.put('/admin/:id/status', authenticate, supportController.changeTicketStatusAdmin);
router.post('/admin/:id/reply', authenticate, supportController.replyToTicket);

module.exports = router;
