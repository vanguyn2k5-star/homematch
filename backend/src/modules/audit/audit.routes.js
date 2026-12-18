const express = require('express');
const { authenticate } = require('../../middlewares/auth.middleware');
const auditController = require('./audit.controller');

const router = express.Router();

router.get('/', authenticate, auditController.getAuditLogs);

module.exports = router;
