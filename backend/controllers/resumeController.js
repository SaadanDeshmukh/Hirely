
const cloudinary = require("../config/cloudinary");
const User = require("../models/user");
const { Readable } = require("stream");

const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "Please select a PDF resume",
      });
    }

    const uploadStream = cloudinary.uploader.upload_stream(
      {
        resource_type: "raw",
        folder: "hirely/resumes",
        public_id: `${req.user._id}-${Date.now()}.pdf`,
      },
      async (error, result) => {
        if (error) {
          return res.status(500).json({
            message: "Resume upload failed",
          });
        }

        try {
          const user = await User.findByIdAndUpdate(
            req.user._id,
            {
              resume: {
                url: result.secure_url,
                publicId: result.public_id,
                originalName: req.file.originalname,
              },
            },
            { new: true }
          ).select("-password");

          return res.status(200).json({
            message: "Resume uploaded successfully",
            resume: user.resume,
          });
        } catch (dbError) {
          // Remove uploaded file if database update fails
          await cloudinary.uploader.destroy(result.public_id, {
            resource_type: "raw",
          });

          return res.status(500).json({
            message: "Failed to save resume details",
          });
        }
      }
    );

    Readable.from(req.file.buffer).pipe(uploadStream);
  } catch (error) {
    res.status(500).json({
      message: "Resume upload failed",
      error: error.message,
    });
  }
};

const getMyResume = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("resume");

    if (!user || !user.resume || !user.resume.url) {
      return res.status(404).json({
        message: "No resume found. Please upload your resume first.",
      });
    }

    res.status(200).json({
      message: "Resume fetched successfully",
      resume: user.resume,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch resume",
      error: error.message,
    });
  }
};

const viewMyResume = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("resume");

    if (!user || !user.resume?.publicId) {
      return res.status(404).json({
        message: "No resume found",
      });
    }

    const signedUrl = cloudinary.utils.private_download_url(
      user.resume.publicId,
      null,
      {
        resource_type: "raw",
        type: "upload",
        expires_at: Math.floor(Date.now() / 1000) + 300,
      }
    );

    return res.status(200).json({
      message: "Secure resume URL generated",
      url: signedUrl,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to generate resume URL",
      error: error.message,
    });
  }
};

const deleteMyResume = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user || !user.resume || !user.resume.publicId) {
      return res.status(404).json({
        message: "No resume found",
      });
    }

    await cloudinary.uploader.destroy(user.resume.publicId, {
      resource_type: "raw",
    });

    user.resume = {
      url: "",
      publicId: "",
      originalName: "",
    };

    await user.save();

    res.status(200).json({
      message: "Resume deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete resume",
      error: error.message,
    });
  }
};

module.exports = { uploadResume, getMyResume, viewMyResume, deleteMyResume };
