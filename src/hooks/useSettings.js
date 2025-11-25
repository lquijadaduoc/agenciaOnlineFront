import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import settingsService from '../api/settingsService';

export const useSettings = () => {
  return useQuery(['settings','professional'], () => settingsService.getProfessionalSettings());
};

export const useUpdateSettings = () => {
  const qc = useQueryClient();
  return useMutation((payload) => settingsService.updateProfessionalSettings(payload), {
    onSuccess: () => qc.invalidateQueries(['settings','professional'])
  });
};

export default { useSettings, useUpdateSettings };
