import apiClient from './apiClient';

export const listClients = async (params) => {
  const resp = await apiClient.get('/clients', { params });
  return resp.data;
};

export const getClient = async (id) => {
  const resp = await apiClient.get(`/clients/${id}`);
  return resp.data;
};

export const createClient = async (payload) => {
  const resp = await apiClient.post('/clients', payload);
  return resp.data;
};

export const updateClient = async (id, payload) => {
  const resp = await apiClient.put(`/clients/${id}`, payload);
  return resp.data;
};

export default {
  listClients,
  getClient,
  createClient,
  updateClient
};
