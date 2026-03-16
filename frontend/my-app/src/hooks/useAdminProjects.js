import { useState } from 'react';
import { apiRequest } from '../lib/api';

const initialProjectForm = {
  name: '',
  client: '',
  description: '',
  status: 'planning',
  startDate: '',
  endDate: '',
};

export const useAdminProjects = () => {
  const [projects, setProjects] = useState([]);
  const [projectForm, setProjectForm] = useState(initialProjectForm);
  const [editingProjectId, setEditingProjectId] = useState(null);
  const [assignmentsByProject, setAssignmentsByProject] = useState({});
  const [projectLoading, setProjectLoading] = useState(false);
  const [assignLoadingProjectId, setAssignLoadingProjectId] = useState(null);

  const loadProjects = async () => {
    const data = await apiRequest('/projects');
    const projectList = data.projects || [];
    setProjects(projectList);

    const assignmentMap = {};
    projectList.forEach((project) => {
      assignmentMap[project._id] = (project.assignedDevelopers || []).map((developer) => developer._id);
    });
    setAssignmentsByProject(assignmentMap);
  };

  const handleProjectInput = (event) => {
    setProjectForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const resetProjectForm = () => {
    setProjectForm(initialProjectForm);
    setEditingProjectId(null);
  };

  const startProjectEdit = (project) => {
    setEditingProjectId(project._id);
    setProjectForm({
      name: project.name || '',
      client: project.client || '',
      description: project.description || '',
      status: project.status || 'planning',
      startDate: project.startDate ? project.startDate.slice(0, 10) : '',
      endDate: project.endDate ? project.endDate.slice(0, 10) : '',
    });
  };

  const submitProjectRequest = async () => {
    const payload = {
      ...projectForm,
      startDate: projectForm.startDate || null,
      endDate: projectForm.endDate || null,
    };

    if (editingProjectId) {
      await apiRequest(`/projects/${editingProjectId}`, {
        method: 'PUT',
        body: JSON.stringify(payload),
      });
      return 'Project updated successfully.';
    }

    await apiRequest('/projects', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    return 'Project created successfully.';
  };

  const deleteProjectRequest = async (projectId) => {
    await apiRequest(`/projects/${projectId}`, { method: 'DELETE' });
    if (editingProjectId === projectId) {
      resetProjectForm();
    }
    return 'Project deleted successfully.';
  };

  const toggleProjectAssignment = (projectId, developerId, checked) => {
    setAssignmentsByProject((prev) => {
      const existing = prev[projectId] || [];
      const next = checked
        ? [...new Set([...existing, developerId])]
        : existing.filter((id) => id !== developerId);

      return { ...prev, [projectId]: next };
    });
  };

  const saveProjectAssignmentsRequest = async (projectId) => {
    await apiRequest(`/developers/project/${projectId}/assign`, {
      method: 'PUT',
      body: JSON.stringify({ developerIds: assignmentsByProject[projectId] || [] }),
    });
    return 'Project assignments updated successfully.';
  };

  return {
    projects,
    projectForm,
    editingProjectId,
    assignmentsByProject,
    projectLoading,
    assignLoadingProjectId,
    setProjectLoading,
    setAssignLoadingProjectId,
    loadProjects,
    handleProjectInput,
    resetProjectForm,
    startProjectEdit,
    submitProjectRequest,
    deleteProjectRequest,
    toggleProjectAssignment,
    saveProjectAssignmentsRequest,
  };
};
