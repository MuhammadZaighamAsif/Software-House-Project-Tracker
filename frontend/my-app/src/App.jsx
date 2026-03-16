import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/login';
import Register from './pages/register';
import AdminLayout from './components/admin/AdminLayout';
import AdminDashboard from './pages/admin-dashboard';
import AdminProjectsPage from './pages/admin-projects';
import AdminDevelopersPage from './pages/admin-developers';
import AdminTasksPage from './pages/admin-tasks';
import DeveloperDashboard from './pages/developer-dashboard';

const HomeRedirect = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="p-6 text-center">Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Navigate to={user.role === 'admin' ? '/admin' : '/developer'} replace />;
};

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeRedirect />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="projects" element={<AdminProjectsPage />} />
        <Route path="developers" element={<AdminDevelopersPage />} />
        <Route path="tasks" element={<AdminTasksPage />} />
      </Route>
      <Route
        path="/developer"
        element={
          <ProtectedRoute allowedRoles={['developer']}>
            <DeveloperDashboard />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
