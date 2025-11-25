import apiClient from './apiClient';

export const listAppointments = async (params) => {
  const resp = await apiClient.get('/appointments', { params });
  return resp.data;
};

export const getAppointment = async (id) => {
  const resp = await apiClient.get(`/appointments/${id}`);
  return resp.data;
};

export const createAppointment = async (payload) => {
  const resp = await apiClient.post('/appointments', payload);
  return resp.data;
};

export const updateAppointment = async (id, payload) => {
  const resp = await apiClient.put(`/appointments/${id}`, payload);
  return resp.data;
};

export const cancelAppointment = async (id) => {
  const resp = await apiClient.post(`/appointments/${id}/cancel`);
  return resp.data;
};

export const completeAppointment = async (id) => {
  const resp = await apiClient.post(`/appointments/${id}/complete`);
  return resp.data;
};

export const cancelAppointmentPublic = async (token) => {
  const resp = await apiClient.post(`/appointments/cancel/${token}`);
  return resp.data;
};

export default {
  listAppointments,
  getAppointment,
  createAppointment,
  updateAppointment,
  cancelAppointment,
  completeAppointment,
  cancelAppointmentPublic
};
