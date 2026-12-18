const express = require('express');
const { authenticate } = require('../../middlewares/auth.middleware');
const usersController = require('./users.controller');

const router = express.Router();

// Get the profile of the currently logged-in user
router.get('/profile', authenticate, usersController.getProfile);

// Update profile info
router.put('/profile', authenticate, usersController.updateProfile);

// Change password
router.put('/profile/password', authenticate, usersController.changePassword);

// Upload avatar
router.post('/profile/avatar', authenticate, usersController.uploadAvatar);

// Delete account
router.delete('/profile', authenticate, usersController.deleteAccount);

// ================= ADMIN ROUTES =================
// Get all users
router.get('/admin', authenticate, usersController.getAllUsersAdmin);

// Change user status (Lock/Unlock)
router.put('/admin/:id/status', authenticate, usersController.changeUserStatusAdmin);

// Delete user
router.delete('/admin/:id', authenticate, usersController.deleteUserAdmin);

module.exports = router;
