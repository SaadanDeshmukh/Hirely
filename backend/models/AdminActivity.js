const mongoose = require("mongoose");

const adminActivitySchema = new mongoose.Schema(
  {
    admin: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    action: {
      type: String,
      required: true,
      enum: [
        "USER_BLOCKED",
        "USER_UNBLOCKED",
        "JOB_CLOSED",
        "JOB_REOPENED",
        "JOB_DELETED",
      ],
    },

    targetType: {
      type: String,
      required: true,
      enum: ["User", "Job"],
    },

    targetId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("AdminActivity", adminActivitySchema);