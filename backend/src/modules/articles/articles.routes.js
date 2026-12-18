const express = require('express');
const { authenticate } = require('../../middlewares/auth.middleware');
const articlesController = require('./articles.controller');

const router = express.Router();

// Admin routes (must be defined before /:id)
router.get('/admin/list', authenticate, articlesController.getAllArticlesAdmin);
router.post('/admin', authenticate, articlesController.createArticleAdmin);
router.put('/admin/:id/status', authenticate, articlesController.changeArticleStatusAdmin);
router.put('/admin/:id', authenticate, articlesController.updateArticleAdmin);
router.delete('/admin/:id', authenticate, articlesController.deleteArticleAdmin);

// Public routes
router.get('/', articlesController.getAllArticles);
router.get('/:id', articlesController.getArticleById);

module.exports = router;
