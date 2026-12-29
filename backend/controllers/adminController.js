const User = require("../models/user");
const Job = require("../models/Job");
const AdminActivity = require("../models/AdminActivity");
const Application = require("../models/Application");


const getAdminStats = async (req, res) => {
  try {
    const [
      totalUsers,
      totalCandidates,
      totalRecruiters,
      totalJobs,
      totalOpenJobs,
      totalClosedJobs,
      totalApplications,
      applicationStatusResults,
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ role: "candidate" }),
      User.countDocuments({ role: "recruiter" }),
      Job.countDocuments(),
      Job.countDocuments({ status: "open" }),
      Job.countDocuments({ status: "closed" }),
      Application.countDocuments(),

      Application.aggregate([
        {
          $group: {
            _id: "$status",
            count: { $sum: 1 },
          },
        },
      ]),
    ]);

    const applicationStatusCounts = {
      Pending: 0,
      Reviewed: 0,
      Shortlisted: 0,
      Rejected: 0,
      Accepted: 0,
    };

    applicationStatusResults.forEach((item) => {
      if (item._id in applicationStatusCounts) {
        applicationStatusCounts[item._id] = item.count;
      }
    });

    return res.status(200).json({
      message: "Admin statistics fetched successfully",
      stats: {
        totalUsers,
        totalCandidates,
        totalRecruiters,
        totalJobs,
        totalOpenJobs,
        totalClosedJobs,
        totalApplications,
        applicationStatusCounts,
      },
    });
  } catch (error) {
    console.error("Admin stats error:", error.message);

    return res.status(500).json({
      message: "Server error while fetching admin statistics",
    });
  }
};


const getAllUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select("-password -resume")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Users fetched successfully",
      totalUsers: users.length,
      users,
    });
  } catch (error) {
    console.error("Get all users error:", error.message);

    return res.status(500).json({
      message: "Server error while fetching users",
    });
  }
};

const getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find()
      .populate("postedBy", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Jobs fetched successfully",
      totalJobs: jobs.length,
      jobs,
    });
  } catch (error) {
    console.error("Get all jobs error:", error.message);

    return res.status(500).json({
      message: "Server error while fetching jobs",
    });
  }
};

// Update job status (Admin only)
const updateJobStatus = async (req, res) => {
  try {
    const { jobId } = req.params;
    const { status } = req.body;

    if (!["open", "closed"].includes(status)) {
      return res.status(400).json({
        message: "Status must be open or closed",
      });
    }

    if (!require("mongoose").Types.ObjectId.isValid(jobId)) {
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

    job.status = status;
    await job.save();

    await AdminActivity.create({
  admin: req.user._id,
  action: status === "closed" ? "JOB_CLOSED" : "JOB_REOPENED",
  targetType: "Job",
  targetId: job._id,
  description: `Job "${job.title}" was ${
    status === "closed" ? "closed" : "reopened"
  } by admin`,
  });

    return res.status(200).json({
      message: `Job ${status} successfully`,
      job,
    });
  } catch (error) {
    console.error("Update job status error:", error.message);

    return res.status(500).json({
      message: "Server error while updating job status",
    });
  }
};


const updateUserStatus = async (req, res) => {
  try {
    const { isActive } = req.body;
    const { userId } = req.params;

    if (typeof isActive !== "boolean") {
      return res.status(400).json({
        message: "isActive must be true or false",
      });
    }

    if (!require("mongoose").Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        message: "Invalid user ID",
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // Prevent admins from changing another admin's status
    if (user.role === "admin") {
      return res.status(403).json({
        message: "Admin accounts cannot be blocked or modified here",
      });
    }

    user.isActive = isActive;
    await user.save();

    await AdminActivity.create({
  admin: req.user._id,
  action: isActive ? "USER_UNBLOCKED" : "USER_BLOCKED",
  targetType: "User",
  targetId: user._id,
  description: `${user.name} was ${
    isActive ? "unblocked" : "blocked"
  } by admin`,
});

    return res.status(200).json({
      message: isActive
        ? "User activated successfully"
        : "User blocked successfully",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        isActive: user.isActive,
      },
    });
  } catch (error) {
    console.error("Update user status error:", error.message);

    return res.status(500).json({
      message: "Server error while updating user status",
    });
  }
};

// Get recent admin activities
const getAdminActivities = async (req, res) => {
  try {
    const activities = await AdminActivity.find()
      .populate("admin", "name email")
      .sort({ createdAt: -1 })
      .limit(20);

    return res.status(200).json({
      message: "Admin activities fetched successfully",
      totalActivities: activities.length,
      activities,
    });
  } catch (error) {
    console.error("Get admin activities error:", error.message);

    return res.status(500).json({
      message: "Server error while fetching admin activities",
    });
  }
};


module.exports = { getAdminStats, getAllUsers, getAllJobs, updateUserStatus, updateJobStatus, getAdminActivities };