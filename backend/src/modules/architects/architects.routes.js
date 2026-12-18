const express = require('express');
const architectsController = require('./architects.controller');
const { authenticate } = require('../../middlewares/auth.middleware');

const router = express.Router();

// ================= PUBLIC ROUTES =================
router.get('/', architectsController.getArchitects);
router.get('/:id', architectsController.getArchitectById);

// ================= USER FOLLOWING ROUTES =================
router.get('/following', authenticate, architectsController.getFollowedArchitects);
router.get('/:id/following', authenticate, architectsController.getFollowingStatus);
router.post('/:id/follow', authenticate, architectsController.followArchitect);
router.delete('/:id/follow', authenticate, architectsController.unfollowArchitect);

// ================= ADMIN ROUTES =================
router.get('/admin/list', authenticate, architectsController.getAllArchitectsAdmin);
router.post('/admin', authenticate, architectsController.createArchitectAdmin);
router.put('/admin/:id', authenticate, architectsController.updateArchitectAdmin);
router.put('/admin/:id/status', authenticate, architectsController.changeArchitectStatusAdmin);
router.delete('/admin/:id', authenticate, architectsController.deleteArchitectAdmin);

module.exports = router;
