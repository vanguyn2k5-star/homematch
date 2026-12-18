const express = require('express');
const areasController = require('./areas.controller');

const router = express.Router();

router.get('/', areasController.searchAreas);
router.get('/:slug', areasController.getAreaDetails);

module.exports = router;