import apiClient from './apiClient';

export const getDashboardSummary = async () => {
  const resp = await apiClient.get('/dashboard/summary');
  return resp.data;
};

export default { getDashboardSummary };
