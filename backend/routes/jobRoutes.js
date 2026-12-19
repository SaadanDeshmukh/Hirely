
const express = require("express");
const router = express.Router();

const { createJob, getAllJobs,  getJobById } = require("../controllers/jobController");
const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// Get all open jobs
router.get("/", getAllJobs);

// Get job by ID
router.get("/:id", getJobById);

// Create job (recruiter only)
router.post("/", protect, authorizeRoles("recruiter"), createJob);

module.exports = router;
