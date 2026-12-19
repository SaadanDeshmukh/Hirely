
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

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/jobs/:id" element={<JobDetails />} />

        <Route path="/my-applications" element={<MyApplications />}/>

        <Route path="/my-resume" element={<MyResume />} />

        <Route element={<ProtectedRoute allowedRoles={["candidate"]} />}>
          <Route
            path="/dashboard"
            element={<CandidateDashboard />}
          />
        </Route>

        <Route element={<ProtectedRoute allowedRoles={["recruiter"]} />}>
          <Route
            path="/recruiter/dashboard"
            element={<RecruiterDashboard />}

            
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
