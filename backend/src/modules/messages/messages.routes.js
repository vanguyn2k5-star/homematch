const express = require('express');
const { authenticate } = require('../../middlewares/auth.middleware');
const messagesController = require('./messages.controller');

const router = express.Router();

router.get('/conversations', authenticate, messagesController.getConversations);
router.get('/:partnerId', authenticate, messagesController.getMessagesWithUser);
router.post('/', authenticate, messagesController.sendMessage);

module.exports = router;
