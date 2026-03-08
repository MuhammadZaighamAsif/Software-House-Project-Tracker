import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const DeveloperDashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <section className="min-h-screen bg-neutral-100 p-6">
      <div className="mx-auto max-w-3xl rounded-lg bg-white p-6 shadow">
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Developer Dashboard</h1>
          <button
            onClick={handleLogout}
            className="rounded bg-red-500 px-4 py-2 text-sm font-medium text-white hover:bg-red-600"
            type="button"
          >
            Logout
          </button>
        </div>
        <p className="text-neutral-700">Welcome, {user?.name}.</p>
        <p className="mt-2 text-sm text-neutral-500">
          Role-based access active: only developers can view this page.
        </p>
      </div>
    </section>
  );
};

export default DeveloperDashboard;
