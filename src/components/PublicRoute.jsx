import { Navigate } from "react-router-dom";
const PublicRoute = ({ children }) =>
  localStorage.getItem("adminToken") ? <Navigate to="/admin/dashboard" replace /> : children;
export default PublicRoute;
