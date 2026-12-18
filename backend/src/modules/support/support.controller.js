const supportService = require('./support.service');

const getAllTicketsAdmin = async (req, res, next) => {
  try {
    if (req.user.Role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { search, status } = req.query;
    const items = await supportService.getAllTicketsAdmin(search, status);
    res.status(200).json({ status: 'success', data: items });
  } catch (error) { next(error); }
};

const changeTicketStatusAdmin = async (req, res, next) => {
  try {
    if (req.user.Role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { id } = req.params;
    const { status } = req.body;
    await supportService.changeTicketStatusAdmin(id, status);
    res.status(200).json({ status: 'success', message: 'Cập nhật trạng thái thành công' });
  } catch (error) { next(error); }
};

const replyToTicket = async (req, res, next) => {
  try {
    if (req.user.Role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { id } = req.params;
    const { replyContent } = req.body;
    await supportService.replyToTicket(id, replyContent);
    res.status(200).json({ status: 'success', message: 'Đã phản hồi khách hàng' });
  } catch (error) { next(error); }
};

module.exports = {
  getAllTicketsAdmin,
  changeTicketStatusAdmin,
  replyToTicket
};
