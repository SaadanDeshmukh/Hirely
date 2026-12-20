
const express = require("express");
const router = express.Router();

const {
  createJob,
  getAllJobs,
  getJobById,
  getMyJobs,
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

module.exports = router;
