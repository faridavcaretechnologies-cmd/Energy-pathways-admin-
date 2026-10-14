import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/auth/Login";
import Dashboard from "./pages/dashboard/Dashboard";
import DataUpload from "./pages/data/DataUpload";
import DataUpdate from "./pages/data/DataUpdate";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";

const App = () => (
  <Routes>
    <Route
      path="/login"
      element={
        <PublicRoute>
          <Login />
        </PublicRoute>
      }
    />
    <Route
      path="/admin/data-upload"
      element={
        <ProtectedRoute>
          <DataUpload />
        </ProtectedRoute>
      }
    />
    <Route
      path="/admin/dashboard"
      element={
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      }
    />
    <Route
      path="/admin/data-update"
      element={
        <ProtectedRoute>
          <DataUpdate />
        </ProtectedRoute>
      }
    />
    <Route
      path="/admin/data-add"
      element={
        <ProtectedRoute>
          <DataUpdate />
        </ProtectedRoute>
      }
    />
    <Route path="*" element={<Navigate to="/admin/data-upload" replace />} />
  </Routes>
);

export default App;
