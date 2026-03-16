import { useEffect, useState } from 'react';
import TaskManagementSection from '../components/admin/TaskManagementSection';
import { useAdminTasks } from '../hooks/useAdminTasks';
import { useAdminProjects } from '../hooks/useAdminProjects';
import { useAdminDevelopers } from '../hooks/useAdminDevelopers';

const AdminTasksPage = () => {
  const tasksState = useAdminTasks();
  const projectsState = useAdminProjects();
  const developersState = useAdminDevelopers();

  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const refresh = async () => {
    try {
      setError('');
      await Promise.all([
        tasksState.loadTasks(),
        projectsState.loadProjects(),
        developersState.loadDevelopersAndWorkload(),
      ]);
    } catch (refreshError) {
      setError(refreshError.message);
    }
  };

  useEffect(() => {
    refresh();
  }, []);

  const createTask = async (event) => {
    event.preventDefault();
    tasksState.setTaskLoading(true);
    setError('');
    setMessage('');

    try {
      const successMessage = await tasksState.createTaskRequest();
      setMessage(successMessage);
      await Promise.all([tasksState.loadTasks(), developersState.loadDevelopersAndWorkload()]);
    } catch (createError) {
      setError(createError.message);
    } finally {
      tasksState.setTaskLoading(false);
    }
  };

  const assignTask = async (taskId, assignedTo) => {
    tasksState.setTaskAssignLoadingId(taskId);
    setError('');
    setMessage('');

    try {
      const successMessage = await tasksState.assignTaskRequest(taskId, assignedTo);
      setMessage(successMessage);
      await Promise.all([tasksState.loadTasks(), developersState.loadDevelopersAndWorkload()]);
    } catch (assignError) {
      setError(assignError.message);
    } finally {
      tasksState.setTaskAssignLoadingId(null);
    }
  };

  return (
    <div>
      {error ? <p className="mb-4 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p> : null}
      {message ? (
        <p className="mb-4 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{message}</p>
      ) : null}

      <TaskManagementSection
        projects={projectsState.projects}
        developers={developersState.developers}
        tasks={tasksState.tasks}
        form={tasksState.taskForm}
        loading={tasksState.taskLoading}
        taskAssignLoadingId={tasksState.taskAssignLoadingId}
        onInput={tasksState.handleTaskInput}
        onSubmit={createTask}
        onAssignTask={assignTask}
      />
    </div>
  );
};

export default AdminTasksPage;
