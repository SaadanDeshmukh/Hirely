const express = require("express");
const router = express.Router();

const { getAdminStats,  getAllUsers } = require("../controllers/adminController");

const { protect, authorizeRoles } = require("../middleware/authMiddleware");

// Admin dashboard statistics
router.get("/stats", protect, authorizeRoles("admin"), getAdminStats);

// Get all users
router.get("/users", protect, authorizeRoles("admin"), getAllUsers);

module.exports = router;