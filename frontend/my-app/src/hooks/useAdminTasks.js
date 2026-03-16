import { useState } from 'react';
import { apiRequest } from '../lib/api';

const initialTaskForm = {
  title: '',
  description: '',
  projectId: '',
  dueDate: '',
  assignedTo: '',
};

export const useAdminTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [taskForm, setTaskForm] = useState(initialTaskForm);
  const [taskLoading, setTaskLoading] = useState(false);
  const [taskAssignLoadingId, setTaskAssignLoadingId] = useState(null);

  const loadTasks = async () => {
    const data = await apiRequest('/tasks/admin');
    setTasks(data.tasks || []);
  };

  const handleTaskInput = (event) => {
    setTaskForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const createTaskRequest = async () => {
    await apiRequest('/tasks', {
      method: 'POST',
      body: JSON.stringify({
        title: taskForm.title,
        description: taskForm.description,
        projectId: taskForm.projectId,
        dueDate: taskForm.dueDate || null,
        assignedTo: taskForm.assignedTo || null,
      }),
    });

    setTaskForm(initialTaskForm);
    return 'Task created successfully.';
  };

  const assignTaskRequest = async (taskId, assignedTo) => {
    await apiRequest(`/tasks/${taskId}/assign`, {
      method: 'PUT',
      body: JSON.stringify({ assignedTo: assignedTo || null }),
    });
    return 'Task assignment updated.';
  };

  return {
    tasks,
    taskForm,
    taskLoading,
    taskAssignLoadingId,
    setTaskLoading,
    setTaskAssignLoadingId,
    loadTasks,
    handleTaskInput,
    createTaskRequest,
    assignTaskRequest,
  };
};
