const express = require('express');
const router = express.Router();
const { userController } = require('../controllers/index');
const authenticateToken = require('../middlewares/auth.middleware');
/**
 * @swagger
 * tags:
 *   name: User
 *   description: User management endpoints
 */


/**
 * @swagger
 * /api/users/user:
 *   get:
 *     summary: Get current user (requires Bearer token)
 *     tags: [User]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Current user
 *       401:
 *         description: Unauthorized
 */
router.get('/user', authenticateToken, userController.getUsers);

module.exports = router;
