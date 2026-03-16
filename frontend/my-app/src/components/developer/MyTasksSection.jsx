const statuses = ['todo', 'in-progress', 'blocked', 'completed'];

const MyTasksSection = ({ tasks, loading, onStatusChange }) => {
  if (loading) {
    return <p className="text-sm text-neutral-500">Loading your tasks...</p>;
  }

  if (tasks.length === 0) {
    return <p className="text-sm text-neutral-500">No tasks assigned to you yet.</p>;
  }

  return (
    <div className="grid gap-3 md:grid-cols-2">
      {tasks.map((task) => (
        <div key={task._id} className="soft-panel p-4">
          <div className="mb-2 flex items-start justify-between gap-2">
            <h3 className="text-base font-semibold text-slate-900">{task.title}</h3>
            <span className="status-chip bg-slate-100 text-slate-700">{task.status}</span>
          </div>

          {task.description ? <p className="mb-2 text-sm text-slate-700">{task.description}</p> : null}

          <p className="text-xs text-slate-500">Project: {task.project?.name || 'N/A'}</p>
          <p className="text-xs text-slate-500">
            Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No due date'}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <select
              value={task.status}
              onChange={(event) => onStatusChange(task._id, event.target.value)}
              className="input-shell px-2 py-1 text-xs outline-none"
            >
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
            {task.status !== 'completed' ? (
              <button
                type="button"
                onClick={() => onStatusChange(task._id, 'completed')}
                className="ghost-btn rounded px-2 py-1 text-xs font-semibold text-emerald-700"
              >
                Mark Completed
              </button>
            ) : null}
          </div>
        </div>
      ))}
    </div>
  );
};

export default MyTasksSection;
