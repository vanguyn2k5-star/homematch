const ordersService = require('./orders.service');

const createOrder = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { shippingAddress, paymentMethod, voucherCode, selectedItemIds, notes, items, fullName, phone, email } = req.body;
    
    // Backend strictly controls price, products, and verification
    const order = await ordersService.checkout(userId, { 
      shippingAddress, 
      paymentMethod,
      voucherCode,
      selectedItemIds,
      notes,
      items,
      fullName,
      phone,
      email
    });
    
    res.status(201).json({
      status: 'success',
      message: 'Khởi tạo đơn hàng thành công',
      data: order,
    });
  } catch (error) {
    next(error);
  }
};

const getMyOrders = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const orders = await ordersService.getOrdersByUser(userId);
    
    res.status(200).json({
      status: 'success',
      data: orders,
    });
  } catch (error) {
    next(error);
  }
};

const getOrderById = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const userRole = req.user.Role || 'User';
    const orderId = req.params.id;
    const order = await ordersService.getOrderById(userId, orderId, userRole);

    res.status(200).json({
      status: 'success',
      data: order,
    });
  } catch(error) {
    next(error);
  }
};

const payOrder = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const orderId = req.params.id;
    const order = await ordersService.payOrder(userId, orderId);

    res.status(200).json({
      status: 'success',
      message: 'Thanh toán thành công',
      data: order,
    });
  } catch(error) {
    next(error);
  }
};

const cancelOrder = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const orderId = req.params.id;
    const { reason } = req.body;
    const order = await ordersService.cancelOrder(userId, orderId, reason);

    res.status(200).json({
      status: 'success',
      message: 'Hủy đơn hàng thành công',
      data: order,
    });
  } catch(error) {
    next(error);
  }
};

const verifyPayment = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const userRole = req.user.Role || 'User';
    const orderId = req.params.id;
    const verification = await ordersService.verifyPayment(userId, orderId, userRole);

    res.status(200).json({
      status: 'success',
      data: verification,
    });
  } catch(error) {
    next(error);
  }
};

const validateVoucher = async (req, res, next) => {
  try {
    const code = req.body.code || req.body.voucherCode;
    const totalAmount = req.body.totalAmount;
    const result = ordersService.validateVoucher(code, totalAmount);
    if (!result.valid) {
      return res.status(400).json({
        status: 'error',
        message: result.message
      });
    }
    res.status(200).json({
      status: 'success',
      data: result
    });
  } catch(error) {
    next(error);
  }
};

const getOrderStats = async (req, res, next) => {
  try {
    if (req.user.Role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const stats = await ordersService.getOrderStats();
    res.status(200).json({ status: 'success', data: stats });
  } catch (error) { next(error); }
};

const getAllOrdersAdmin = async (req, res, next) => {
  try {
    if (req.user.Role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { search, status, page = 1, limit = 20 } = req.query;
    const result = await ordersService.getAllOrdersAdmin(search, status, parseInt(page), parseInt(limit));
    res.status(200).json({ status: 'success', data: result.orders, pagination: result.pagination });
  } catch (error) { next(error); }
};

const getOrderByIdAdmin = async (req, res, next) => {
  try {
    if (req.user.Role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { id } = req.params;
    const order = await ordersService.getOrderByIdAdmin(id);
    res.status(200).json({ status: 'success', data: order });
  } catch (error) { next(error); }
};

const changeOrderStatusAdmin = async (req, res, next) => {
  try {
    if (req.user.Role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { id } = req.params;
    const { status, notes } = req.body;
    await ordersService.changeOrderStatusAdmin(id, status, notes);
    res.status(200).json({ status: 'success', message: 'Cập nhật trạng thái thành công' });
  } catch (error) { next(error); }
};

const addOrderNote = async (req, res, next) => {
  try {
    if (req.user.Role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { id } = req.params;
    const { notes } = req.body;
    await ordersService.addOrderNote(id, notes);
    res.status(200).json({ status: 'success', message: 'Thêm ghi chú thành công' });
  } catch (error) { next(error); }
};

const deleteOrderAdmin = async (req, res, next) => {
  try {
    if (req.user.Role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { id } = req.params;
    await ordersService.deleteOrderAdmin(id);
    res.status(200).json({ status: 'success', message: 'Xóa đơn hàng thành công' });
  } catch (error) { next(error); }
};

module.exports = {
  createOrder,
  getMyOrders,
  getOrderById,
  payOrder,
  cancelOrder,
  verifyPayment,
  validateVoucher,
  getOrderStats,
  getAllOrdersAdmin,
  getOrderByIdAdmin,
  changeOrderStatusAdmin,
  addOrderNote,
  deleteOrderAdmin
};
