import { useMemo, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const navItems = [
  { to: '/admin', label: 'Overview', end: true },
  { to: '/admin/projects', label: 'Projects' },
  { to: '/admin/developers', label: 'Developers' },
  { to: '/admin/tasks', label: 'Tasks' },
];

const AdminLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeNavLabel = useMemo(() => {
    const activeNav = navItems.find((item) => {
      if (item.end) {
        return location.pathname === item.to;
      }
      return location.pathname.startsWith(item.to);
    });

    return activeNav?.label || 'Overview';
  }, [location.pathname]);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <section className="dashboard-bg min-h-screen p-4 sm:p-6">
      <div className="glass-panel mx-auto max-w-6xl p-4 sm:p-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">Admin Command Center</h1>
            <p className="text-sm text-slate-500">Welcome, {user?.name}. Plan, assign and monitor delivery.</p>
          </div>
          <button
            onClick={handleLogout}
            className="brand-btn rounded px-4 py-2 text-sm font-semibold"
            type="button"
          >
            Logout
          </button>
        </div>

        <div className="mb-4 flex items-center justify-between rounded-xl border border-slate-200 bg-white/80 px-3 py-2">
          <p className="text-sm text-slate-500">
            <span className="font-semibold text-slate-700">Admin</span>
            <span className="mx-2 text-slate-300">/</span>
            <span className="font-semibold text-slate-900">{activeNavLabel}</span>
          </p>
          <button
            type="button"
            className="ghost-btn rounded px-3 py-1.5 text-xs font-semibold md:hidden"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="admin-mobile-nav"
          >
            {mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
          </button>
        </div>

        <div className="mb-6 hidden flex-wrap gap-2 rounded-xl border border-slate-200 bg-white/80 p-2 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                [
                  'rounded-lg px-3 py-2 text-sm font-semibold transition',
                  isActive
                    ? 'bg-slate-900 text-white shadow'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
                ].join(' ')
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        {mobileMenuOpen ? (
          <div id="admin-mobile-nav" className="mb-6 grid gap-2 rounded-xl border border-slate-200 bg-white/90 p-2 md:hidden">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  [
                    'rounded-lg px-3 py-2 text-sm font-semibold transition',
                    isActive
                      ? 'bg-slate-900 text-white shadow'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
                  ].join(' ')
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        ) : null}

        <Outlet />
      </div>
    </section>
  );
};

export default AdminLayout;
