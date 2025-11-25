import apiClient from './apiClient';

export const listBlocks = async (params) => {
  const resp = await apiClient.get('/availability/blocks', { params });
  return resp.data;
};

export const createBlock = async (payload) => {
  const resp = await apiClient.post('/availability/blocks', payload);
  return resp.data;
};

export const updateBlock = async (id, payload) => {
  const resp = await apiClient.put(`/availability/blocks/${id}`, payload);
  return resp.data;
};

export const deleteBlock = async (id) => {
  const resp = await apiClient.delete(`/availability/blocks/${id}`);
  return resp.data;
};

export default {
  listBlocks,
  createBlock,
  updateBlock,
  deleteBlock
};
