import { Navigate } from "react-router-dom";
const ProtectedRoute = ({ children }) =>
  localStorage.getItem("adminToken") ? children : <Navigate to="/login" replace />;
export default ProtectedRoute;
