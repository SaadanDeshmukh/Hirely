
const Job = require("../models/Job");
const AdminActivity = require("../models/AdminActivity");

// Create a new job
const createJob = async (req, res) => {
  try {
    const {
      title,
      company,
      location,
      description,
      salaryMin,
      salaryMax,
      jobType,
      experience,
      skills,
    } = req.body;

    if (
      !title ||
      !company ||
      !location ||
      !description ||
      !jobType ||
      !experience
    ) {
      return res.status(400).json({
        message: "Please provide all required fields",
      });
    }

    if (
      salaryMin !== undefined &&
      salaryMax !== undefined &&
      Number(salaryMin) > Number(salaryMax)
    ) {
      return res.status(400).json({
        message: "Minimum salary cannot exceed maximum salary",
      });
    }

    const job = await Job.create({
      title,
      company,
      location,
      description,
      salaryMin,
      salaryMax,
      jobType,
      experience,
      skills,
      postedBy: req.user._id,
    });

    return res.status(201).json({
      message: "Job created successfully",
      job,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to create job",
      error: error.message,
    });
  }
};

// Get all open jobs
const getAllJobs = async (req, res) => {
  try {
    const { keyword, location, jobType, skills } = req.query;

    const filter = { status: "open" };

    if (keyword) {
      filter.$or = [
        { title: { $regex: keyword, $options: "i" } },
        { company: { $regex: keyword, $options: "i" } },
      ];
    }

    if (location) {
      filter.location = {
        $regex: location,
        $options: "i",
      };
    }

    if (jobType) {
      filter.jobType = jobType;
    }

    if (skills) {
      const skillList = skills.split(",").map((skill) => skill.trim());

      filter.skills = {
        $in: skillList.map((skill) => new RegExp(skill, "i")),
      };
    }

    const jobs = await Job.find(filter)
      .populate("postedBy", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Jobs fetched successfully",
      totalJobs: jobs.length,
      jobs,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch jobs",
      error: error.message,
    });
  }
};

// Get a single job by ID
const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate(
      "postedBy",
      "name email"
    );

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    return res.status(200).json({
      message: "Job fetched successfully",
      job,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error fetching job",
      error: error.message,
    });
  }
};

// Get jobs posted by the logged-in recruiter
const getMyJobs = async (req, res) => {
  try {
    const jobs = await Job.find({
      postedBy: req.user._id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Your jobs fetched successfully",
      totalJobs: jobs.length,
      jobs,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch your jobs",
      error: error.message,
    });
  }
};  


// Update a job posted by the logged-in recruiter
const updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    // Verify job ownership
    if (job.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not authorized to update this job",
      });
    }

    const allowedFields = [
      "title",
      "company",
      "location",
      "description",
      "salaryMin",
      "salaryMax",
      "jobType",
      "experience",
      "skills",
      "status",
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        job[field] = req.body[field];
      }
    });

    if (
      job.salaryMin !== undefined &&
      job.salaryMax !== undefined &&
      job.salaryMin > job.salaryMax
    ) {
      return res.status(400).json({
        message: "Minimum salary cannot exceed maximum salary",
      });
    }

    await job.save();

    return res.status(200).json({
      message: "Job updated successfully",
      job,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to update job",
      error: error.message,
    });
  }
};



const deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    // Only recruiters must pass the ownership check.
    // Admins can delete any job.
    if (
      req.user.role === "recruiter" &&
      job.postedBy.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        message: "You are not authorized to delete this job",
      });
    }

    // Save activity before deleting the job.
    if (req.user.role === "admin") {
      await AdminActivity.create({
        admin: req.user._id,
        action: "JOB_DELETED",
        targetType: "Job",
        targetId: job._id,
        description: `Job "${job.title}" was deleted by admin`,
      });
    }

    await job.deleteOne();

    return res.status(200).json({
      message: "Job deleted successfully",
    });
  } catch (error) {
    console.error("Delete job error:", error.message);

    return res.status(500).json({
      message: "Failed to delete job",
    });
  }
};




module.exports = {
  createJob,
  getAllJobs,
  getJobById,
  updateJob,
  getMyJobs,
  deleteJob,
};
