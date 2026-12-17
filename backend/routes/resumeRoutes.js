
const express = require("express");
const router = express.Router();

const {
  uploadResume,
  getMyResume,
  deleteMyResume,
} = require("../controllers/resumeController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");
const upload = require("../middleware/uploadMiddleware");

// Upload resume
router.post(
  "/upload",
  protect,
  authorizeRoles("candidate"),
  upload.single("resume"),
  uploadResume
);

// Get my resume
router.get(
  "/my-resume",
  protect,
  authorizeRoles("candidate"),
  getMyResume
);

// Delete my resume
router.delete(
  "/my-resume",
  protect,
  authorizeRoles("candidate"),
  deleteMyResume
);

module.exports = router;
