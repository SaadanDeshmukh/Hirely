
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CandidateDashboard from "./pages/CandidateDashboard";
import RecruiterDashboard from "./pages/RecruiterDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import JobDetails from "./pages/JobDetails";
import MyApplications from "./pages/MyApplications";
import MyResume from "./pages/MyResume";
import PostJob from "./pages/PostJob";
import MyJobs from "./pages/MyJobs";
import JobApplicants from "./pages/JobApplicants";
import EditJob from "./pages/EditJob";
import AdminDashboard from "./pages/AdminDashboard";
import AdminJobs from "./pages/AdminJobs";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/jobs/:id" element={<JobDetails />} />

        <Route path="/my-applications" element={<MyApplications />}/>

        <Route path="/recruiter/jobs/:id/edit" element={<EditJob />} />

        <Route path="/my-resume" element={<MyResume />} />

        <Route path="/recruiter/post-job" element={<PostJob />}/>

        <Route path="/recruiter/my-jobs" element={<MyJobs />} />

        <Route path="/recruiter/jobs/:jobId/applicants" element={<JobApplicants />} />

    
        


        /* Candidate Routes */
<Route element={<ProtectedRoute allowedRoles={["candidate"]} />}>
  <Route
    path="/dashboard"
    element={<CandidateDashboard />}
  />
</Route>

/* Recruiter Routes */
<Route element={<ProtectedRoute allowedRoles={["recruiter"]} />}>
  <Route
    path="/recruiter/dashboard"
    element={<RecruiterDashboard />}
  />
</Route>

/* Admin Routes */
<Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
  <Route path="/admin/dashboard" element={<AdminDashboard />} />

  <Route path="/admin/jobs" element={<AdminJobs />} />
</Route>



         
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;
