import apiClient from './apiClient';

export const getPublicProfessional = async (slug) => {
  const resp = await apiClient.get(`/public/professionals/${slug}`);
  return resp.data;
};

export const listPublicServices = async (slug) => {
  const resp = await apiClient.get(`/public/professionals/${slug}/services`);
  return resp.data;
};

export const listPublicSlots = async (slug, params) => {
  const resp = await apiClient.get(`/public/professionals/${slug}/slots`, { params });
  return resp.data;
};

export const createPublicAppointment = async (slug, payload) => {
  const resp = await apiClient.post(`/public/professionals/${slug}/appointments`, payload);
  return resp.data;
};

export const getCancellationDetail = async (token) => {
  const resp = await apiClient.get(`/appointments/cancel/${token}`);
  return resp.data;
};

export default {
  getPublicProfessional,
  listPublicServices,
  listPublicSlots,
  createPublicAppointment,
  getCancellationDetail
};
