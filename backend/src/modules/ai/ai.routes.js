const express = require('express');
const aiController = require('./ai.controller');
const { optionalAuthenticate, authenticate } = require('../../middlewares/auth.middleware');

const router = express.Router();

// Admin endpoints
router.get('/admin/stats', authenticate, aiController.getAiAdminStats);
router.get('/admin/predictions', authenticate, aiController.getAiPredictionsAdmin);

/**
 * @swagger
 * /ai/status:
 *   get:
 *     summary: Kiểm tra trạng thái AI và Ollama
 *     tags: [AI]
 */
router.get('/status', aiController.getAiStatus);

/**
 * @swagger
 * /ai/stream:
 *   post:
 *     summary: Chat stream với HomeMatch AI (SSE) — Box chat widget
 *     tags: [AI Chat Widget]
 */
router.post('/stream', optionalAuthenticate, aiController.streamChat);

/**
 * @swagger
 * /ai/advisor/stream:
 *   post:
 *     summary: AI Home Advisor stream — Trang tư vấn nhà ở chuyên sâu (SSE)
 *     tags: [AI Home Advisor]
 */
router.post('/advisor/stream', optionalAuthenticate, aiController.streamAdvisor);

/**
 * @swagger
 * /ai/advisor/estimate:
 *   post:
 *     summary: Tính toán dự toán chi phí xây dựng
 *     tags: [AI Home Advisor]
 */
router.post('/advisor/estimate', aiController.estimateCost);

/**
 * @swagger
 * /ai/advisor/proposals:
 *   get:
 *     summary: Lấy danh sách phương án nhà đã lưu (cần đăng nhập)
 *     tags: [AI Home Advisor]
 */
router.get('/advisor/proposals', optionalAuthenticate, aiController.getMyProposals);

/**
 * @swagger
 * /ai/advisor/proposals:
 *   post:
 *     summary: Lưu phương án nhà (cần đăng nhập)
 *     tags: [AI Home Advisor]
 */
router.post('/advisor/proposals', optionalAuthenticate, aiController.createProposal);

module.exports = router;
