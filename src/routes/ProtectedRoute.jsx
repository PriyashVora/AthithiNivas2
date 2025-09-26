// components/ProtectedRoute.jsx
import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { AuthContext } from "../contextApi/AuthContext";

const ProtectedRoute = ({ allowedRoles }) => {
  const { user, isLoggedIn,loading } = useContext(AuthContext);

  if (loading) {
    // Still checking localStorage → show nothing or a spinner
    return <div>Loading...</div>;
  }
  if (!isLoggedIn) {
    // Not logged in → redirect to login
    return <Navigate to="/auth" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Logged in but role not allowed → redirect to home or 403 page
    return <Navigate to="/" replace />;
  }

  // Allowed → render children
  return <Outlet />;
};

export default ProtectedRoute;
