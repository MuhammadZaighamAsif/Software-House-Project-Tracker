const WorkloadSection = ({ workload }) => {
  return (
    <div className="soft-panel p-4 sm:p-5">
      <h2 className="mb-3 text-lg font-bold text-slate-900">Developer Workload</h2>
      {workload.length === 0 ? (
        <p className="text-sm text-neutral-500">No developer workload data yet.</p>
      ) : (
        <div className="space-y-2">
          {workload.map((entry) => (
            <div key={entry._id} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-2.5 shadow-sm">
              <div>
                <p className="text-sm font-semibold text-slate-900">{entry.name}</p>
                <p className="text-xs text-slate-500">{entry.email}</p>
              </div>
              <span className="status-chip bg-amber-100 text-amber-700">
                {entry.projectCount} project{entry.projectCount === 1 ? '' : 's'}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WorkloadSection;
