const express = require('express');
const virtualTourController = require('./virtualTour.controller');

const router = express.Router();

router.get('/default', virtualTourController.getDefaultTour);
router.get('/properties/:propertyId', virtualTourController.getTourByProperty);
router.get('/designs/:designId', virtualTourController.getTourByDesign);

module.exports = router;
