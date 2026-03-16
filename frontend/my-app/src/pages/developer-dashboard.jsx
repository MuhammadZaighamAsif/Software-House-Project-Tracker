import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import MyTasksSection from '../components/developer/MyTasksSection';
import { useDeveloperTasks } from '../hooks/useDeveloperTasks';

const DeveloperDashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { tasks, loading, error, message, updateTaskStatus } = useDeveloperTasks();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <section className="dashboard-bg min-h-screen p-4 sm:p-6">
      <div className="glass-panel mx-auto max-w-5xl p-4 sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">Developer Workspace</h1>
          <button
            onClick={handleLogout}
            className="brand-btn rounded px-4 py-2 text-sm font-semibold"
            type="button"
          >
            Logout
          </button>
        </div>
        <p className="text-slate-700">Welcome, {user?.name}.</p>
        <p className="mt-2 text-sm text-slate-500">
          Track your assigned work and update task progress from here.
        </p>

        {error ? <p className="mt-4 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p> : null}
        {message ? (
          <p className="mt-4 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
            {message}
          </p>
        ) : null}

        <div className="mt-6">
          <h2 className="mb-3 text-lg font-semibold">My Tasks</h2>
          <MyTasksSection tasks={tasks} loading={loading} onStatusChange={updateTaskStatus} />
        </div>
      </div>
    </section>
  );
};

export default DeveloperDashboard;
