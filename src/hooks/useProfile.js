import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import apiClient from '../api/apiClient';

export const fetchProfile = async () => {
  const resp = await apiClient.get('/professionals/me');
  return resp.data;
};

export const useProfile = () => {
  return useQuery(['professional','me'], fetchProfile, { staleTime: 1000 * 60 * 5 });
};

export const useUpdateProfile = () => {
  const qc = useQueryClient();
  return useMutation((payload) => apiClient.put('/professionals/me', payload), {
    onSuccess: () => qc.invalidateQueries(['professional','me'])
  });
};

export default { useProfile, useUpdateProfile };
