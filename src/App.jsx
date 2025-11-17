import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import AdminLayout from "@/components/layouts/AdminLayout";
import LoginPage from "@/pages/LoginPage";
import DashboardPage from "@/pages/DashboardPage";
import NewsManagementPage from "@/pages/NewsManagementPage";
import UserManagementPage from "@/pages/UserManagementPage";
import ContactSubmissionsPage from "@/pages/ContactSubmissionsPage";
import CoursesManagementPage from "@/pages/CoursesManagementPage";
import JobsManagementPage from "@/pages/JobsManagementPage";
import SettingsPage from "@/pages/SettingsPage";
import { Toaster } from "@/components/ui/toaster";
import { Loader2 } from "lucide-react";

// Protected Route Wrapper
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, isLoading } = useAdminAuth();

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

// Public Route Wrapper (redirects to dashboard if authenticated)
const PublicRoute = ({ children }) => {
  const { isAuthenticated, isLoading } = useAdminAuth();

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return !isAuthenticated ? children : <Navigate to="/dashboard" replace />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route
          path="/login"
          element={
            <PublicRoute>
              <LoginPage />
            </PublicRoute>
          }
        />

        {/* Protected Routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="news" element={<NewsManagementPage />} />
          <Route path="users" element={<UserManagementPage />} />
          <Route path="contacts" element={<ContactSubmissionsPage />} />
          <Route path="courses" element={<CoursesManagementPage />} />
          <Route path="jobs" element={<JobsManagementPage />} />        {/* ✅ NEW */}
          <Route path="settings" element={<SettingsPage />} />          {/* ✅ NEW */}
        </Route>


        {/* 404 Fallback */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
      <Toaster />
    </BrowserRouter>
  );
}

export default App;