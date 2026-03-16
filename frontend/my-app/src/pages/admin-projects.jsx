import { useEffect, useState } from 'react';
import ProjectFormSection from '../components/admin/ProjectFormSection';
import ProjectsListSection from '../components/admin/ProjectsListSection';
import { useAdminProjects } from '../hooks/useAdminProjects';
import { useAdminDevelopers } from '../hooks/useAdminDevelopers';

const AdminProjectsPage = () => {
  const projectsState = useAdminProjects();
  const developersState = useAdminDevelopers();

  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const clearFeedback = () => {
    setError('');
    setMessage('');
  };

  const refresh = async () => {
    try {
      clearFeedback();
      await Promise.all([projectsState.loadProjects(), developersState.loadDevelopersAndWorkload()]);
    } catch (refreshError) {
      setError(refreshError.message);
    }
  };

  useEffect(() => {
    refresh();
  }, []);

  const submitProject = async (event) => {
    event.preventDefault();
    projectsState.setProjectLoading(true);
    clearFeedback();

    try {
      const successMessage = await projectsState.submitProjectRequest();
      projectsState.resetProjectForm();
      setMessage(successMessage);
      await projectsState.loadProjects();
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      projectsState.setProjectLoading(false);
    }
  };

  const deleteProject = async (projectId) => {
    const shouldDelete = window.confirm('Delete this project?');
    if (!shouldDelete) {
      return;
    }

    clearFeedback();
    try {
      const successMessage = await projectsState.deleteProjectRequest(projectId);
      setMessage(successMessage);
      await Promise.all([projectsState.loadProjects(), developersState.loadDevelopersAndWorkload()]);
    } catch (deleteError) {
      setError(deleteError.message);
    }
  };

  const saveProjectAssignments = async (projectId) => {
    projectsState.setAssignLoadingProjectId(projectId);
    clearFeedback();

    try {
      const successMessage = await projectsState.saveProjectAssignmentsRequest(projectId);
      setMessage(successMessage);
      await Promise.all([projectsState.loadProjects(), developersState.loadDevelopersAndWorkload()]);
    } catch (assignError) {
      setError(assignError.message);
    } finally {
      projectsState.setAssignLoadingProjectId(null);
    }
  };

  return (
    <div>
      {error ? <p className="mb-4 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p> : null}
      {message ? (
        <p className="mb-4 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{message}</p>
      ) : null}

      <div className="mb-6 grid gap-6 lg:grid-cols-2">
        <ProjectFormSection
          form={projectsState.projectForm}
          editingProjectId={projectsState.editingProjectId}
          loading={projectsState.projectLoading}
          onInput={projectsState.handleProjectInput}
          onSubmit={submitProject}
          onCancelEdit={projectsState.resetProjectForm}
        />
      </div>

      <ProjectsListSection
        projects={projectsState.projects}
        developers={developersState.developers}
        assignmentsByProject={projectsState.assignmentsByProject}
        assignLoadingProjectId={projectsState.assignLoadingProjectId}
        onEdit={projectsState.startProjectEdit}
        onDelete={deleteProject}
        onToggleAssignment={projectsState.toggleProjectAssignment}
        onSaveAssignments={saveProjectAssignments}
      />
    </div>
  );
};

export default AdminProjectsPage;
