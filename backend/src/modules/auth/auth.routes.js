const express = require('express');
const authController = require('./auth.controller');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: Authentication management
 */

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Register a new user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *               - fullName
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *               fullName:
 *                 type: string
 *               role:
 *                 type: string
 *                 enum: [User, Admin, Architect, Seller]
 *     responses:
 *       "201":
 *         description: Created
 */
router.post('/register', authController.register);

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Login a user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       "200":
 *         description: OK
 */
router.post('/login', authController.login);

/**
 * @swagger
 * /auth/google:
 *   post:
 *     summary: Login via Google
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               token:
 *                 type: string
 *                 description: Google ID Token
 *     responses:
 *       "200":
 *         description: OK
 */
router.post('/google', authController.googleLogin);

/**
 * @swagger
 * /auth/facebook:
 *   post:
 *     summary: Login via Facebook
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               token:
 *                 type: string
 *                 description: Facebook Access Token
 *     responses:
 *       "200":
 *         description: OK
 */
router.post('/facebook', authController.facebookLogin);

// --- FACE ID / WEBAUTHN ROUTES ---
const webauthnController = require('./auth.webauthn.controller');
const { authenticate } = require('../../middlewares/auth.middleware');

/**
 * @swagger
 * /auth/faceid/register-options:
 *   get:
 *     summary: Request setup Face ID (Requires Auth)
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       "200":
 *         description: OK
 */
router.get('/faceid/register-options', authenticate, webauthnController.generateRegisterOptions);

/**
 * @swagger
 * /auth/faceid/register-verify:
 *   post:
 *     summary: Verify and save Face ID (Requires Auth)
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       "200":
 *         description: Face ID Setup Successful
 */
router.post('/faceid/register-verify', authenticate, webauthnController.verifyRegister);

/**
 * @swagger
 * /auth/faceid/login-options:
 *   get:
 *     summary: Request Login with Face ID (Username-less)
 *     tags: [Auth]
 *     responses:
 *       "200":
 *         description: OK
 */
router.get('/faceid/login-options', webauthnController.generateLoginOptions);

/**
 * @swagger
 * /auth/faceid/login-verify:
 *   post:
 *     summary: Verify Face ID and Login
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               body:
 *                 type: object
 *               originalChallenge:
 *                 type: string
 *     responses:
 *       "200":
 *         description: Login successful
 */
router.post('/faceid/login-verify', webauthnController.verifyLogin);

/**
 * @swagger
 * /auth/passkeys:
 *   get:
 *     summary: Get all passkeys for the user
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       "200":
 *         description: OK
 */
router.get('/passkeys', authenticate, webauthnController.getPasskeys);

/**
 * @swagger
 * /auth/passkeys/{id}:
 *   delete:
 *     summary: Delete a passkey
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       "200":
 *         description: OK
 */
router.delete('/passkeys/:id', authenticate, webauthnController.deletePasskey);

module.exports = router;
