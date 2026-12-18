const messagesService = require('./messages.service');

const getConversations = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const conversations = await messagesService.getConversations(userId);
    res.status(200).json({ status: 'success', data: conversations });
  } catch (err) {
    next(err);
  }
};

const getMessagesWithUser = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const partnerId = req.params.partnerId;
    const messages = await messagesService.getMessagesWithUser(userId, partnerId);
    res.status(200).json({ status: 'success', data: messages });
  } catch (err) {
    next(err);
  }
};

const sendMessage = async (req, res, next) => {
  try {
    const senderId = req.user.id;
    const { receiverId, content } = req.body;
    const message = await messagesService.sendMessage(senderId, receiverId, content);
    res.status(201).json({ status: 'success', data: message, message: 'Đã gửi tin nhắn' });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getConversations,
  getMessagesWithUser,
  sendMessage
};
