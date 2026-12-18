const express = require('express');
const { authenticate } = require('../../middlewares/auth.middleware');
const settingsController = require('./settings.controller');

const router = express.Router();

router.get('/', authenticate, settingsController.getSettings);
router.put('/', authenticate, settingsController.updateSettings);

module.exports = router;
