const express = require('express');
const propertiesController = require('./properties.controller');

const router = express.Router();

/**
 * @swagger
 * /properties:
 *   get:
 *     summary: Lấy danh sách bất động sản
 *     description: Hỗ trợ tìm kiếm, lọc và phân trang.
 *     tags: [Properties]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         description: Số trang
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: Số lượng kết quả mỗi trang
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Từ khóa tìm kiếm (tiêu đề, địa chỉ)
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *         description: Loại bất động sản (House, Villa...)
 *       - in: query
 *         name: minPrice
 *         schema:
 *           type: number
 *         description: Mức giá tối thiểu
 *       - in: query
 *         name: maxPrice
 *         schema:
 *           type: number
 *         description: Mức giá tối đa
 *     responses:
 *       200:
 *         description: Thành công
 */
router.get('/', propertiesController.getProperties);

/**
 * @swagger
 * /properties/{id}:
 *   get:
 *     summary: Lấy chi tiết bất động sản
 *     tags: [Properties]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Thành công
 *       404:
 *         description: Không tìm thấy
 */
router.get('/:id', propertiesController.getPropertyById);

// ================= ADMIN ROUTES =================
const { authenticate } = require('../../middlewares/auth.middleware');

router.get('/admin/list', authenticate, propertiesController.getAllPropertiesAdmin);
router.post('/admin', authenticate, propertiesController.createPropertyAdmin);
router.put('/admin/:id', authenticate, propertiesController.updatePropertyAdmin);
router.put('/admin/:id/status', authenticate, propertiesController.changePropertyStatusAdmin);
router.delete('/admin/:id', authenticate, propertiesController.deletePropertyAdmin);

module.exports = router;
