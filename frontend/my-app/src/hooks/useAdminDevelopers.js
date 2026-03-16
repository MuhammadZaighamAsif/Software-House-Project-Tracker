import { useState } from 'react';
import { apiRequest } from '../lib/api';

const initialDeveloperForm = {
  name: '',
  email: '',
  password: '',
};

export const useAdminDevelopers = () => {
  const [developers, setDevelopers] = useState([]);
  const [workload, setWorkload] = useState([]);
  const [developerForm, setDeveloperForm] = useState(initialDeveloperForm);
  const [developerLoading, setDeveloperLoading] = useState(false);

  const loadDevelopersAndWorkload = async () => {
    const [developerData, workloadData] = await Promise.all([
      apiRequest('/developers'),
      apiRequest('/developers/workload'),
    ]);

    setDevelopers(developerData.developers || []);
    setWorkload(workloadData.workload || []);
  };

  const handleDeveloperInput = (event) => {
    setDeveloperForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const createDeveloperRequest = async () => {
    await apiRequest('/developers', {
      method: 'POST',
      body: JSON.stringify(developerForm),
    });

    setDeveloperForm(initialDeveloperForm);
    return 'Developer added successfully.';
  };

  return {
    developers,
    workload,
    developerForm,
    developerLoading,
    setDeveloperLoading,
    loadDevelopersAndWorkload,
    handleDeveloperInput,
    createDeveloperRequest,
  };
};
