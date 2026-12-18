const express = require('express');
const { authenticate } = require('../../middlewares/auth.middleware');
const projectsController = require('./projects.controller');

const router = express.Router();

router.get('/', authenticate, projectsController.getMyProjects);
router.post('/', authenticate, projectsController.createProject);
router.get('/:id', authenticate, projectsController.getProjectById);

// ================= ADMIN ROUTES =================
router.get('/admin/list', authenticate, projectsController.getAllProjectsAdmin);
router.put('/admin/:id/status', authenticate, projectsController.changeProjectStatusAdmin);
router.delete('/admin/:id', authenticate, projectsController.deleteProjectAdmin);

module.exports = router;
