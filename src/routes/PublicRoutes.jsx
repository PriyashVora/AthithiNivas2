// routes/PublicRoute.jsx
import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { AuthContext } from "../contextApi/AuthContext";

const PublicRoute = () => {
  const { isLoggedIn } = useContext(AuthContext);

  if (isLoggedIn) {
    // Already logged in → redirect to home (or dashboard)
    return <Navigate to="/" replace />;
  }

  // Not logged in → allow access
  return <Outlet />;
};

export default PublicRoute;
