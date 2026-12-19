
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

    res.status(201).json({
      message: "Job created successfully",
      job,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create job",
      error: error.message,
    });
  }
};

// Get all open jobs

const getAllJobs = async (req, res) => {
  try {
    const {
      keyword,
      location,
      jobType,
      skills,
    } = req.query;

    let filter = { status: "open" };

    // Search by title or company
    if (keyword) {
      filter.$or = [
        { title: { $regex: keyword, $options: "i" } },
        { company: { $regex: keyword, $options: "i" } },
      ];
    }

    // Filter by location
    if (location) {
      filter.location = {
        $regex: location,
        $options: "i",
      };
    }

    // Filter by job type
    if (jobType) {
      filter.jobType = jobType;
    }

    // Filter by skills
    if (skills) {
      const skillList = skills.split(",").map(skill => skill.trim());

      filter.skills = {
        $in: skillList.map(skill => new RegExp(skill, "i")),
      };
    }

    const jobs = await Job.find(filter)
      .populate("postedBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Jobs fetched successfully",
      totalJobs: jobs.length,
      jobs,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch jobs",
      error: error.message,
    });
  }
};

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

    res.status(200).json({
      message: "Job fetched successfully",
      job,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching job",
      error: error.message,
    });
  }
};


module.exports = {
  createJob,
  getAllJobs,
  getJobById,

};
