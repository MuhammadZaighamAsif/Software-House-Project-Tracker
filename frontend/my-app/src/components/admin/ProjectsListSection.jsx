const ProjectsListSection = ({
  projects,
  developers,
  assignmentsByProject,
  assignLoadingProjectId,
  onEdit,
  onDelete,
  onToggleAssignment,
  onSaveAssignments,
}) => {
  return (
    <div className="soft-panel p-4 sm:p-5">
      <h2 className="mb-3 text-lg font-bold text-slate-900">View All Projects</h2>
      {projects.length === 0 ? (
        <p className="text-sm text-neutral-500">No projects found. Create your first project.</p>
      ) : (
        <div className="space-y-3">
          {projects.map((project) => (
            <div key={project._id} className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-semibold text-slate-900">{project.name}</h3>
                  <p className="text-sm text-slate-600">Client: {project.client}</p>
                  <p className="status-chip mt-1 inline-block bg-slate-100 text-slate-700">{project.status}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => onEdit(project)}
                    className="ghost-btn rounded px-2 py-1 text-xs font-semibold text-blue-700"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(project._id)}
                    className="ghost-btn rounded px-2 py-1 text-xs font-semibold text-red-700"
                  >
                    Delete
                  </button>
                </div>
              </div>

              {project.description ? <p className="mt-2 text-sm text-slate-700">{project.description}</p> : null}

              <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50/70 p-2.5">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Assign Developers</p>
                {developers.length === 0 ? (
                  <p className="text-xs text-neutral-500">No developers available yet.</p>
                ) : (
                  <div className="grid gap-1 sm:grid-cols-2">
                    {developers.map((developer) => {
                      const selected = (assignmentsByProject[project._id] || []).includes(developer._id);
                      return (
                        <label key={`${project._id}-${developer._id}`} className="flex items-center gap-2 text-xs">
                          <input
                            type="checkbox"
                            checked={selected}
                            onChange={(event) =>
                              onToggleAssignment(project._id, developer._id, event.target.checked)
                            }
                          />
                          <span>{developer.name}</span>
                        </label>
                      );
                    })}
                  </div>
                )}

                <div className="mt-2 flex items-center justify-between">
                  <p className="text-xs text-slate-500">Assigned: {(assignmentsByProject[project._id] || []).length}</p>
                  <button
                    type="button"
                    disabled={assignLoadingProjectId === project._id}
                    onClick={() => onSaveAssignments(project._id)}
                    className="brand-btn rounded px-2 py-1 text-xs font-semibold disabled:opacity-60"
                  >
                    {assignLoadingProjectId === project._id ? 'Saving...' : 'Save Assignments'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectsListSection;
