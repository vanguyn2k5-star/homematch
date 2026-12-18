const cartService = require('./cart.service');

const getCart = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const cart = await cartService.getCartByUser(userId);
    
    res.status(200).json({
      status: 'success',
      data: cart,
    });
  } catch (error) {
    next(error);
  }
};

const addItemToCart = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { productId, productType, quantity, price, name, image, type } = req.body;
    
    const cart = await cartService.addItem(userId, { 
      productId, 
      productType: productType || (type === 'design' ? 'Design' : 'Service'), 
      quantity,
      price,
      name,
      image,
      type
    });
    
    res.status(200).json({
      status: 'success',
      message: 'Đã thêm sản phẩm vào giỏ',
      data: cart,
    });
  } catch (error) {
    next(error);
  }
};

const updateItemQuantity = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { itemId } = req.params;
    const { quantity } = req.body;
    
    const cart = await cartService.updateItemQuantity(userId, itemId, quantity);
    
    res.status(200).json({
      status: 'success',
      message: 'Đã cập nhật số lượng',
      data: cart,
    });
  } catch (error) {
    next(error);
  }
};

const removeItemFromCart = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { itemId } = req.params;
    
    const cart = await cartService.removeItem(userId, itemId);
    
    res.status(200).json({
      status: 'success',
      message: 'Đã xóa sản phẩm khỏi giỏ',
      data: cart,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCart,
  addItemToCart,
  updateItemQuantity,
  removeItemFromCart,
};
