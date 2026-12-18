const express = require('express');
const designsController = require('./designs.controller');
const { authenticate } = require('../../middlewares/auth.middleware');

const router = express.Router();

// ================= PUBLIC ROUTES =================
router.get('/', designsController.getDesigns);
router.get('/:id', designsController.getDesignById);

// ================= ADMIN ROUTES =================
router.get('/admin/list', authenticate, designsController.getAllDesignsAdmin);
router.post('/admin', authenticate, designsController.createDesignAdmin);
router.put('/admin/:id', authenticate, designsController.updateDesignAdmin);
router.put('/admin/:id/status', authenticate, designsController.changeDesignStatusAdmin);
router.delete('/admin/:id', authenticate, designsController.deleteDesignAdmin);

module.exports = router;
