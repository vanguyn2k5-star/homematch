const express = require('express');
const { authenticate } = require('../../middlewares/auth.middleware');
const reviewsController = require('./reviews.controller');

const router = express.Router();

router.get('/admin/list', authenticate, reviewsController.getAllReviewsAdmin);
router.delete('/admin/:id', authenticate, reviewsController.deleteReviewAdmin);

module.exports = router;
