import { useEffect, useState } from 'react';
import { useAdminProjects } from './useAdminProjects';
import { useAdminDevelopers } from './useAdminDevelopers';
import { useAdminTasks } from './useAdminTasks';

export const useAdminManagement = () => {
  const projectsState = useAdminProjects();
  const developersState = useAdminDevelopers();
  const tasksState = useAdminTasks();

  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const clearFeedback = () => {
    setError('');
    setMessage('');
  };

  const loadProjects = async () => {
    const data = await apiRequest('/projects');
    setProjects(data.projects || []);

    const assignmentMap = {};
    (data.projects || []).forEach((project) => {
      assignmentMap[project._id] = (project.assignedDevelopers || []).map((developer) => developer._id);
    });
    setAssignmentsByProject(assignmentMap);
  };

  const loadDevelopersAndWorkload = async () => {
    const [developerData, workloadData] = await Promise.all([
      apiRequest('/developers'),
      apiRequest('/developers/workload'),
    ]);

    setDevelopers(developerData.developers || []);
    setWorkload(workloadData.workload || []);
  };

  const loadTasks = async () => {
    const data = await apiRequest('/tasks/admin');
    setTasks(data.tasks || []);
  };

  const refreshAll = async () => {
    try {
      clearFeedback();
      await Promise.all([
        projectsState.loadProjects(),
        developersState.loadDevelopersAndWorkload(),
        tasksState.loadTasks(),
      ]);
    } catch (refreshError) {
      setError(refreshError.message);
    }
  };

  useEffect(() => {
    refreshAll();
  }, []);

  const submitProject = async (event) => {
    event.preventDefault();
    projectsState.setProjectLoading(true);
    clearFeedback();

    try {
      const successMessage = await projectsState.submitProjectRequest();
      projectsState.resetProjectForm();
      setMessage(successMessage);
      await Promise.all([projectsState.loadProjects(), tasksState.loadTasks()]);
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

    try {
      clearFeedback();
      const successMessage = await projectsState.deleteProjectRequest(projectId);
      setMessage(successMessage);
      await Promise.all([
        projectsState.loadProjects(),
        tasksState.loadTasks(),
        developersState.loadDevelopersAndWorkload(),
      ]);
    } catch (deleteError) {
      setError(deleteError.message);
    }
  };

  const createDeveloper = async (event) => {
    event.preventDefault();
    developersState.setDeveloperLoading(true);
    clearFeedback();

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

  const createTask = async (event) => {
    event.preventDefault();
    tasksState.setTaskLoading(true);
    clearFeedback();

    try {
      const successMessage = await tasksState.createTaskRequest();
      setMessage(successMessage);
      await Promise.all([tasksState.loadTasks(), developersState.loadDevelopersAndWorkload()]);
    } catch (taskError) {
      setError(taskError.message);
    } finally {
      tasksState.setTaskLoading(false);
    }
  };

  const assignTask = async (taskId, assignedTo) => {
    tasksState.setTaskAssignLoadingId(taskId);
    clearFeedback();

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

  return {
    projects: projectsState.projects,
    developers: developersState.developers,
    workload: developersState.workload,
    tasks: tasksState.tasks,
    projectForm: projectsState.projectForm,
    developerForm: developersState.developerForm,
    taskForm: tasksState.taskForm,
    editingProjectId: projectsState.editingProjectId,
    assignmentsByProject: projectsState.assignmentsByProject,
    projectLoading: projectsState.projectLoading,
    developerLoading: developersState.developerLoading,
    taskLoading: tasksState.taskLoading,
    assignLoadingProjectId: projectsState.assignLoadingProjectId,
    taskAssignLoadingId: tasksState.taskAssignLoadingId,
    error,
    message,
    handleProjectInput: projectsState.handleProjectInput,
    handleDeveloperInput: developersState.handleDeveloperInput,
    handleTaskInput: tasksState.handleTaskInput,
    submitProject,
    resetProjectForm: projectsState.resetProjectForm,
    startProjectEdit: projectsState.startProjectEdit,
    deleteProject,
    createDeveloper,
    toggleProjectAssignment: projectsState.toggleProjectAssignment,
    saveProjectAssignments,
    createTask,
    assignTask,
    refreshAll,
  };
};
