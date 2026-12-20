
import { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";

function MyResume() {
  const [resume, setResume] = useState(null);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [viewing, setViewing] = useState(false);
  const [message, setMessage] = useState("");

  const fetchResume = async () => {
    try {
      const response = await API.get("/resumes/my-resume");
      setResume(response.data.resume);
    } catch (error) {
      if (error.response?.status === 404) {
        setResume(null);
      } else {
        setMessage(
          error.response?.data?.message || "Failed to fetch resume."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResume();
  }, []);

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!file) {
      setMessage("Please select a PDF file.");
      return;
    }

    if (
      file.type !== "application/pdf" ||
      !file.name.toLowerCase().endsWith(".pdf")
    ) {
      setMessage("Only PDF files are allowed.");
      return;
    }

    const formData = new FormData();
    formData.append("resume", file);

    try {
      setUploading(true);
      setMessage("");

      const response = await API.post("/resumes/upload", formData);

      setResume(response.data.resume);
      setFile(null);
      e.target.reset();

      setMessage("Resume uploaded successfully!");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Resume upload failed."
      );
    } finally {
      setUploading(false);
    }
  };

  const handleViewResume = async () => {
    const newTab = window.open("about:blank", "_blank");

    try {
      setViewing(true);
      setMessage("");

      const response = await API.get("/resumes/view");

      if (!response.data.url) {
        throw new Error("Resume URL was not returned.");
      }

      if (newTab) {
        newTab.location.href = response.data.url;
      } else {
        window.location.href = response.data.url;
      }
    } catch (error) {
      if (newTab) {
        newTab.close();
      }

      setMessage(
        error.response?.data?.message ||
          error.message ||
          "Failed to open resume."
      );
    } finally {
      setViewing(false);
    }
  };

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete your resume?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete("/resumes/my-resume");

      setResume(null);
      setFile(null);
      setMessage("Resume deleted successfully!");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to delete resume."
      );
    }
  };

  if (loading) {
    return <p>Loading resume...</p>;
  }

  return (
    <div className="my-resume-page">
      <Link to="/dashboard">← Back to Dashboard</Link>

      <h1>My Resume</h1>
      <p>Upload and manage your professional resume.</p>

      {resume && (
        <div className="resume-card">
          <h3>Current Resume</h3>

          <p>{resume.originalName}</p>

          <button
            type="button"
            onClick={handleViewResume}
            disabled={viewing}
          >
            {viewing ? "Opening..." : "View Resume"}
          </button>

          <button type="button" onClick={handleDelete}>
            Delete Resume
          </button>
        </div>
      )}

      <form onSubmit={handleUpload}>
        <h3>{resume ? "Replace Resume" : "Upload Resume"}</h3>

        <input
          type="file"
          name="resume"
          id="resume"
          accept=".pdf,application/pdf"
          onChange={(e) => {
            const selectedFile = e.target.files?.[0] || null;

            setFile(selectedFile);
            setMessage(
              selectedFile ? `Selected: ${selectedFile.name}` : ""
            );
          }}
        />

        <button type="submit" disabled={uploading}>
          {uploading
            ? "Uploading..."
            : resume
              ? "Replace Resume"
              : "Upload Resume"}
        </button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}

export default MyResume;
