const express = require('express');
const { authenticate } = require('../../middlewares/auth.middleware');
const consultationsController = require('./consultations.controller');

const router = express.Router();

/**
 * @swagger
 * /consultations:
 *   post:
 *     summary: Tạo yêu cầu tư vấn
 *     tags: [Consultations]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               propertyId:
 *                 type: integer
 *               designId:
 *                 type: integer
 *               notes:
 *                 type: string
 *     responses:
 *       201:
 *         description: Đã tạo yêu cầu tư vấn
 */
router.post('/', authenticate, consultationsController.createConsultation);

/**
 * @swagger
 * /consultations/my-requests:
 *   get:
 *     summary: Lấy danh sách yêu cầu tư vấn của tôi
 *     tags: [Consultations]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Thành công
 */
router.get('/my-requests', authenticate, consultationsController.getMyConsultations);

// ================= ADMIN ROUTES =================
router.get('/admin/list', authenticate, consultationsController.getAllConsultationsAdmin);
router.put('/admin/:id/status', authenticate, consultationsController.changeConsultationStatusAdmin);
router.delete('/admin/:id', authenticate, consultationsController.deleteConsultationAdmin);

module.exports = router;
