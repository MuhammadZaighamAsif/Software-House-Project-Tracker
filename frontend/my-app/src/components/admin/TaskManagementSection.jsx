const TaskManagementSection = ({
  projects,
  developers,
  tasks,
  form,
  loading,
  taskAssignLoadingId,
  onInput,
  onSubmit,
  onAssignTask,
}) => {
  return (
    <div className="soft-panel p-4 sm:p-5 lg:col-span-2">
      <h2 className="mb-3 text-lg font-bold text-slate-900">Task Management</h2>

      <form onSubmit={onSubmit} className="mb-5 grid gap-3 lg:grid-cols-6">
        <input
          name="title"
          value={form.title}
          onChange={onInput}
          placeholder="Task title"
          className="input-shell px-3 py-2 text-sm outline-none lg:col-span-2"
          required
        />
        <select
          name="projectId"
          value={form.projectId}
          onChange={onInput}
          className="input-shell px-3 py-2 text-sm outline-none"
          required
        >
          <option value="">Select Project</option>
          {projects.map((project) => (
            <option key={project._id} value={project._id}>
              {project.name}
            </option>
          ))}
        </select>
        <select
          name="assignedTo"
          value={form.assignedTo}
          onChange={onInput}
          className="input-shell px-3 py-2 text-sm outline-none"
        >
          <option value="">Unassigned</option>
          {developers.map((developer) => (
            <option key={developer._id} value={developer._id}>
              {developer.name}
            </option>
          ))}
        </select>
        <input
          type="date"
          name="dueDate"
          value={form.dueDate}
          onChange={onInput}
          className="input-shell px-3 py-2 text-sm outline-none"
        />
        <button
          type="submit"
          disabled={loading}
          className="brand-btn rounded px-4 py-2 text-sm font-semibold disabled:opacity-60"
        >
          {loading ? 'Creating...' : 'Create Task'}
        </button>

        <textarea
          name="description"
          value={form.description}
          onChange={onInput}
          rows={2}
          placeholder="Task description"
          className="input-shell px-3 py-2 text-sm outline-none lg:col-span-6"
        />
      </form>

      {tasks.length === 0 ? (
        <p className="text-sm text-neutral-500">No tasks created yet.</p>
      ) : (
        <div className="space-y-2">
          {tasks.map((task) => (
            <div key={task._id} className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="font-semibold text-slate-900">{task.title}</h3>
                  <p className="text-xs text-slate-500">Project: {task.project?.name || 'N/A'}</p>
                  <p className="status-chip mt-1 inline-block bg-slate-100 text-slate-700">{task.status}</p>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={task.assignedTo?._id || ''}
                    onChange={(event) => onAssignTask(task._id, event.target.value)}
                    className="input-shell px-2 py-1 text-xs outline-none"
                    disabled={taskAssignLoadingId === task._id}
                  >
                    <option value="">Unassigned</option>
                    {developers.map((developer) => (
                      <option key={developer._id} value={developer._id}>
                        {developer.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              {task.description ? <p className="mt-2 text-sm text-slate-700">{task.description}</p> : null}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TaskManagementSection;
