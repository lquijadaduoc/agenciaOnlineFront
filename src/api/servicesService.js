import apiClient from './apiClient';

export const listServices = async (params) => {
  const resp = await apiClient.get('/services', { params });
  return resp.data;
};

export const getService = async (id) => {
  const resp = await apiClient.get(`/services/${id}`);
  return resp.data;
};

export const createService = async (payload) => {
  const resp = await apiClient.post('/services', payload);
  return resp.data;
};

export const updateService = async (id, payload) => {
  const resp = await apiClient.put(`/services/${id}`, payload);
  return resp.data;
};

export const deleteService = async (id) => {
  const resp = await apiClient.delete(`/services/${id}`);
  return resp.data;
};

export default { listServices, getService, createService, updateService, deleteService };
