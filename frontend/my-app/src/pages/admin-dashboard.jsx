import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const sections = [
    {
      title: 'Projects',
      description: 'Create, update, and organize client projects and assignments.',
      to: '/admin/projects',
      action: 'Open Projects',
    },
    {
      title: 'Developers',
      description: 'Add developers, view team directory and monitor workload balance.',
      to: '/admin/developers',
      action: 'Open Developers',
    },
    {
      title: 'Tasks',
      description: 'Create tasks, assign owners, and track delivery progress.',
      to: '/admin/tasks',
      action: 'Open Tasks',
    },
  ];

  return (
    <div>
      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-red-600">Overview</p>
        <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">Administrative Control Hub</h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">
          Use focused pages for each responsibility. This keeps workflows fast, readable, and easier to maintain.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {sections.map((section) => (
          <article key={section.title} className="soft-panel flex flex-col p-4 sm:p-5">
            <h3 className="text-lg font-bold text-slate-900">{section.title}</h3>
            <p className="mt-2 flex-1 text-sm text-slate-600">{section.description}</p>
            <Link to={section.to} className="brand-btn mt-4 inline-flex w-fit rounded px-3 py-2 text-sm font-semibold">
              {section.action}
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
