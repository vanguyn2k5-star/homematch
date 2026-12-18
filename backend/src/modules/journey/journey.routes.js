const express = require('express');
const { authenticate } = require('../../middlewares/auth.middleware');
const journeyController = require('./journey.controller');

const router = express.Router();

router.get('/', authenticate, journeyController.getMyJourney);

module.exports = router;