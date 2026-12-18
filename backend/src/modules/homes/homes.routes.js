const express = require('express');
const { authenticate } = require('../../middlewares/auth.middleware');
const homesController = require('./homes.controller');

const router = express.Router();

router.get('/', authenticate, homesController.getMyHomes);
router.post('/', authenticate, homesController.createHome);
router.get('/:id', authenticate, homesController.getHomeById);

module.exports = router;
