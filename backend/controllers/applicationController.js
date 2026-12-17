
const mongoose = require("mongoose");
const Application = require("../models/Application");
const Job = require("../models/Job");

// Apply for a job
// POST /api/applications/:jobId
// Candidate only

const applyForJob = async (req, res) => {
  try {
    const { jobId } = req.params;
    const { coverLetter } = req.body;

    // Validate job ID
    if (!mongoose.Types.ObjectId.isValid(jobId)) {
      return res.status(400).json({
        message: "Invalid job ID",
      });
    }

    // Check whether job exists
    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    // Check whether job is open
    if (job.status !== "open") {
      return res.status(400).json({
        message: "This job is no longer accepting applications",
      });
    }

    // Prevent duplicate applications
    const existingApplication = await Application.findOne({
      job: jobId,
      applicant: req.user._id,
    });

    if (existingApplication) {
      return res.status(409).json({
        message: "You have already applied for this job",
      });
    }

    // Create application
    const application = await Application.create({
      job: jobId,
      applicant: req.user._id,
      coverLetter,
    });

    res.status(201).json({
      message: "Application submitted successfully",
      application,
    });

  } catch (error) {
    // Handle duplicate application index error
    if (error.code === 11000) {
      return res.status(409).json({
        message: "You have already applied for this job",
      });
    }

    res.status(500).json({
      message: "Failed to submit application",
      error: error.message,
    });
  }
};


// Get applications submitted by logged-in candidate
// GET /api/applications/my-applications
// Candidate only

const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      applicant: req.user._id,
    })
      .populate("job")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Applications fetched successfully",
      totalApplications: applications.length,
      applications,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch applications",
      error: error.message,
    });
  }
};


// Get applicants for a job posted by the logged-in recruiter
const getJobApplicants = async (req, res) => {
  try {
    const { jobId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(jobId)) {
      return res.status(400).json({
        message: "Invalid job ID",
      });
    }

    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    
    if (job.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not authorized to view these applicants",
      });
    }

    const applications = await Application.find({ job: jobId })
      .populate("applicant", "name email")
      .populate("job", "title company")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Job applicants fetched successfully",
      totalApplicants: applications.length,
      applications,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch job applicants",
      error: error.message,
    });
  }
};



const updateApplicationStatus = async (req, res) => {
  try {
    const { applicationId } = req.params;
    const { status } = req.body;

    const allowedStatuses = [
      "Reviewed",
      "Shortlisted",
      "Rejected",
      "Accepted",
    ];

    if (!mongoose.Types.ObjectId.isValid(applicationId)) {
      return res.status(400).json({
        message: "Invalid application ID",
      });
    }

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid application status",
      });
    }

    const application = await Application.findById(applicationId)
      .populate("job");

    if (!application) {
      return res.status(404).json({
        message: "Application not found",
      });
    }

    
    if (
      application.job.postedBy.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        message: "You are not authorized to update this application",
      });
    }

    application.status = status;
    await application.save();

    res.status(200).json({
      message: "Application status updated successfully",
      application,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update application status",
      error: error.message,
    });
  }
};



module.exports = {
  applyForJob,
  getMyApplications,
  getJobApplicants,
  updateApplicationStatus,
  };
