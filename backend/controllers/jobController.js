
const Job = require("../models/Job");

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

module.exports = {
  createJob,
  getAllJobs,
  getJobById,
  getMyJobs,
};
