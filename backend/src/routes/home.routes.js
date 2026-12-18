const express = require('express');

const homeController = require('../controllers/home.controller');

const router = express.Router();

/**
 * @swagger
 * /home:
 *   get:
 *     summary: Health check endpoint
 *     description: Returns the status of the API
 *     tags: [Home]
 *     responses:
 *       200:
 *         description: Successful response
 */
router.get('/', homeController.getHomeInfo);

module.exports = router;
