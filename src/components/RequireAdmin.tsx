import { Navigate, Outlet } from "react-router-dom";

const RequireAdmin = () => {
  // Check if the admin token exists in local storage
  const token = localStorage.getItem("adminToken");
  
  if (!token) {
    // If no token, redirect to the admin login page
    return <Navigate to="/admin/login" replace />;
  }

  // If token exists, render the protected child route (The Dashboard)
  return <Outlet />;
};

export default RequireAdmin;