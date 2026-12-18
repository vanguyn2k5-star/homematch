const express = require('express');
const { authenticate } = require('../../middlewares/auth.middleware');
const { validate } = require('../../middlewares/validate.middleware');
const cartValidation = require('./cart.validation');
const cartController = require('./cart.controller');

const router = express.Router();

/**
 * @swagger
 * /cart:
 *   get:
 *     summary: Lấy giỏ hàng của tôi
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Thành công
 */
router.get('/', authenticate, cartController.getCart);

/**
 * @swagger
 * /cart/items:
 *   post:
 *     summary: Thêm sản phẩm vào giỏ hàng
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               productId:
 *                 type: integer
 *               productType:
 *                 type: string
 *                 example: Design
 *               quantity:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Đã thêm vào giỏ
 */
router.post('/items', authenticate, validate(cartValidation.addItemSchema), cartController.addItemToCart);

/**
 * @swagger
 * /cart/items/{itemId}:
 *   patch:
 *     summary: Cập nhật số lượng
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: itemId
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               quantity:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Đã cập nhật
 */
router.patch('/items/:itemId', authenticate, validate(cartValidation.updateItemSchema), cartController.updateItemQuantity);

/**
 * @swagger
 * /cart/items/{itemId}:
 *   delete:
 *     summary: Xóa sản phẩm khỏi giỏ
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: itemId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Đã xóa
 */
router.delete('/items/:itemId', authenticate, validate(cartValidation.removeItemSchema), cartController.removeItemFromCart);

module.exports = router;
