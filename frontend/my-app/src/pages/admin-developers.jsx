import { useEffect, useState } from 'react';
import DeveloperFormSection from '../components/admin/DeveloperFormSection';
import WorkloadSection from '../components/admin/WorkloadSection';
import { useAdminDevelopers } from '../hooks/useAdminDevelopers';

const AdminDevelopersPage = () => {
  const developersState = useAdminDevelopers();
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const refresh = async () => {
    try {
      setError('');
      await developersState.loadDevelopersAndWorkload();
    } catch (refreshError) {
      setError(refreshError.message);
    }
  };

  useEffect(() => {
    refresh();
  }, []);

  const createDeveloper = async (event) => {
    event.preventDefault();
    developersState.setDeveloperLoading(true);
    setError('');
    setMessage('');

    try {
      const successMessage = await developersState.createDeveloperRequest();
      setMessage(successMessage);
      await developersState.loadDevelopersAndWorkload();
    } catch (createError) {
      setError(createError.message);
    } finally {
      developersState.setDeveloperLoading(false);
    }
  };

  return (
    <div>
      {error ? <p className="mb-4 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p> : null}
      {message ? (
        <p className="mb-4 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{message}</p>
      ) : null}

      <div className="mb-6 grid gap-6 lg:grid-cols-2">
        <DeveloperFormSection
          form={developersState.developerForm}
          loading={developersState.developerLoading}
          onInput={developersState.handleDeveloperInput}
          onSubmit={createDeveloper}
        />

        <div className="soft-panel p-4 sm:p-5">
          <h2 className="mb-3 text-lg font-bold text-slate-900">Developer Directory</h2>
          {developersState.developers.length === 0 ? (
            <p className="text-sm text-slate-500">No developers added yet.</p>
          ) : (
            <div className="space-y-2">
              {developersState.developers.map((developer) => (
                <div key={developer._id} className="rounded-xl border border-slate-200 bg-white p-2.5 shadow-sm">
                  <p className="text-sm font-semibold text-slate-900">{developer.name}</p>
                  <p className="text-xs text-slate-500">{developer.email}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <WorkloadSection workload={developersState.workload} />
    </div>
  );
};

export default AdminDevelopersPage;
