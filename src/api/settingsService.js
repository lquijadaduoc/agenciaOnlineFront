import apiClient from './apiClient';

export const getProfessionalSettings = async () => {
  const resp = await apiClient.get('/settings/professional');
  return resp.data;
};

export const updateProfessionalSettings = async (payload) => {
  const resp = await apiClient.put('/settings/professional', payload);
  return resp.data;
};

export default { getProfessionalSettings, updateProfessionalSettings };
