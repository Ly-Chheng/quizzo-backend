const express = require('express');
const router = express.Router();
const { userController } = require('../controllers/index');
const { authenticateToken } = require('../middlewares/index');
/**
 * @swagger
 * tags:
 *   name: User
 *   description: User management endpoints
 */

/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Get all user (requires Bearer token)
 *     tags: [User]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: all user
 *       401:
 *         description: Unauthorized
 */
router.get('/', authenticateToken, userController.getUsers);

/**
 * @swagger
 * /api/users/{id}:
 *   get:
 *     summary: Get current user (requires Bearer token)
 *     tags: [User]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: The ID of the user to retrieve
 *         schema:
 *           type: string
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Current user
 *       401:
 *         description: Unauthorized
 */
router.get('/:id', authenticateToken, userController.getUserById);

module.exports = router;
