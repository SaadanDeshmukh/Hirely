
const express = require("express");
const router = express.Router();

const {
  getAdminStats,
  getAllUsers,
  updateUserStatus,
  getAllJobs,
  updateJobStatus,
  getAdminActivities
} = require("../controllers/adminController");

const {
  protect,
  authorizeRoles,
} = require("../middleware/authMiddleware");

// Admin dashboard statistics
router.get("/stats", protect, authorizeRoles("admin"), getAdminStats);

// Get all registered users
router.get("/users", protect, authorizeRoles("admin"), getAllUsers);

router.get("/jobs", protect, authorizeRoles("admin"), getAllJobs);

// Block or unblock a user
router.patch(
  "/users/:userId/status",
  protect,
  authorizeRoles("admin"),
  updateUserStatus
);

router.patch(
  "/jobs/:jobId/status",
  protect,
  authorizeRoles("admin"),
  updateJobStatus
);

// Get recent admin activities
router.get(
  "/activities",
  protect,
  authorizeRoles("admin"),
  getAdminActivities
);

module.exports = router;
