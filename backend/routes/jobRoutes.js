
const express = require("express");
const router = express.Router();

const {
  createJob,
  getAllJobs,
  getJobById,
  getMyJobs,
  updateJob,
  deleteJob,
} = require("../controllers/jobController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// Get all open jobs
router.get("/", getAllJobs);

// Recruiter: Get jobs posted by the logged-in recruiter

router.get(
  "/my-jobs",
  protect,
  authorizeRoles("recruiter"),
  getMyJobs
);
router.get("/:id", getJobById);

router.post(
  "/",
  protect,
  authorizeRoles("recruiter"),
  createJob
);

// Recruiter: Update their own job
router.patch(
  "/:id",
  protect,
  authorizeRoles("recruiter"),
  updateJob
);

// Recruiter: Delete their own job
router.delete(
  "/:id",
  protect,
  authorizeRoles("recruiter"),
  deleteJob
);

module.exports = router;
