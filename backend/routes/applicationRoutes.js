
const express = require("express");
const router = express.Router();

const { applyForJob } = require("../controllers/applicationController");
const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// Candidate only: Apply for a job
router.post(
  "/:jobId",
  protect,
  authorizeRoles("candidate"),
  applyForJob
);

module.exports = router;
