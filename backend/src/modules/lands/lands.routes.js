const express = require('express');
const landsController = require('./lands.controller');

const router = express.Router();

router.get('/', landsController.getAllLands);
router.get('/:id', landsController.getLandById);

// ================= ADMIN ROUTES =================
const { authenticate } = require('../../middlewares/auth.middleware');

router.get('/admin/list', authenticate, landsController.getAllLandsAdmin);
router.post('/admin', authenticate, landsController.createLandAdmin);
router.put('/admin/:id', authenticate, landsController.updateLandAdmin);
router.put('/admin/:id/status', authenticate, landsController.changeLandStatusAdmin);
router.delete('/admin/:id', authenticate, landsController.deleteLandAdmin);

module.exports = router;
