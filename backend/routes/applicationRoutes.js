
const express = require("express");
const router = express.Router();

const {
  applyForJob,
  getMyApplications,
  getJobApplicants,
  updateApplicationStatus,
} = require("../controllers/applicationController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// Candidate: View own applications
router.get(
  "/my-applications",
  protect,
  authorizeRoles("candidate"),
  getMyApplications
);

// Recruiter: View applicants for their job
router.get(
  "/job/:jobId/applicants",
  protect,
  authorizeRoles("recruiter"),
  getJobApplicants
);

// Recruiter: Update application status
router.patch(
  "/:applicationId/status",
  protect,
  authorizeRoles("recruiter"),
  updateApplicationStatus
);

// Candidate: Apply for a job
router.post(
  "/:jobId",
  protect,
  authorizeRoles("candidate"),
  applyForJob
);

module.exports = router;
