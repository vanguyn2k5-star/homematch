const express = require('express');
const aboutController = require('./about.controller');

const router = express.Router();

router.get('/stats', aboutController.getStats);

module.exports = router;
