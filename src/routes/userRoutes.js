const express = require("express");
const router = express.Router();
const { getUsers } = require("../controllers/userController");
const { protect, authorize } = require("../middleware/auth");

/**
 * @swagger
 * /api/v1/users:
 *   get:
 *     summary: Get all users (admin only)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of all users
 *       401:
 *         description: Not authorized
 *       403:
 *         description: Admin access required
 */
// admin only route
router.get("/", protect, authorize("admin"), getUsers);

module.exports = router;
