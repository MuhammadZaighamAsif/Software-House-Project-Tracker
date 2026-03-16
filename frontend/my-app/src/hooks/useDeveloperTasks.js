import { useEffect, useState } from 'react';
import { apiRequest } from '../lib/api';

export const useDeveloperTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const loadTasks = async () => {
    setLoading(true);
    setError('');

    try {
      const data = await apiRequest('/tasks/my');
      setTasks(data.tasks || []);
    } catch (loadError) {
      setError(loadError.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const updateTaskStatus = async (taskId, status) => {
    setError('');
    setMessage('');

    try {
      await apiRequest(`/tasks/${taskId}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
      setMessage('Task status updated.');
      await loadTasks();
    } catch (updateError) {
      setError(updateError.message);
    }
  };

  return {
    tasks,
    loading,
    error,
    message,
    updateTaskStatus,
    reloadTasks: loadTasks,
  };
};
