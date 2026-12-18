
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ allowedRoles }) {
  const { user, token } = useAuth();

  // Redirect users who are not logged in
  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  // Prevent access to unauthorized roles
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
