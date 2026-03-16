const ProjectFormSection = ({
  form,
  editingProjectId,
  loading,
  onInput,
  onSubmit,
  onCancelEdit,
}) => {
  return (
    <div className="soft-panel p-4 sm:p-5">
      <h2 className="mb-3 text-lg font-bold text-slate-900">{editingProjectId ? 'Edit Project' : 'Create Project'}</h2>

      <form onSubmit={onSubmit} className="space-y-3">
        <input
          name="name"
          value={form.name}
          onChange={onInput}
          placeholder="Project Name"
          className="input-shell w-full px-3 py-2 text-sm outline-none"
          required
        />
        <input
          name="client"
          value={form.client}
          onChange={onInput}
          placeholder="Client Name"
          className="input-shell w-full px-3 py-2 text-sm outline-none"
          required
        />
        <textarea
          name="description"
          value={form.description}
          onChange={onInput}
          placeholder="Description"
          rows={3}
          className="input-shell w-full px-3 py-2 text-sm outline-none"
        />
        <select
          name="status"
          value={form.status}
          onChange={onInput}
          className="input-shell w-full px-3 py-2 text-sm outline-none"
        >
          <option value="planning">Planning</option>
          <option value="in-progress">In Progress</option>
          <option value="on-hold">On Hold</option>
          <option value="completed">Completed</option>
        </select>
        <div className="grid gap-3 sm:grid-cols-2">
          <input
            type="date"
            name="startDate"
            value={form.startDate}
            onChange={onInput}
            className="input-shell w-full px-3 py-2 text-sm outline-none"
          />
          <input
            type="date"
            name="endDate"
            value={form.endDate}
            onChange={onInput}
            className="input-shell w-full px-3 py-2 text-sm outline-none"
          />
        </div>

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={loading}
            className="brand-btn rounded px-4 py-2 text-sm font-semibold disabled:opacity-60"
          >
            {loading ? 'Saving...' : editingProjectId ? 'Update Project' : 'Create Project'}
          </button>
          {editingProjectId ? (
            <button
              type="button"
              onClick={onCancelEdit}
              className="ghost-btn rounded px-4 py-2 text-sm font-semibold"
            >
              Cancel Edit
            </button>
          ) : null}
        </div>
      </form>
    </div>
  );
};

export default ProjectFormSection;
