import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as appointmentsService from '../api/appointmentsService';

export const useAppointment = (id) => {
  return useQuery(['appointments','detail', id], () => appointmentsService.getAppointment(id), {
    enabled: !!id
  });
};

export const useUpdateAppointment = (id) => {
  const qc = useQueryClient();
  return useMutation((payload) => appointmentsService.updateAppointment(id, payload), {
    onSuccess: () => {
      qc.invalidateQueries(['appointments','detail', id]);
      qc.invalidateQueries(['appointments','list']);
      qc.invalidateQueries(['appointments','calendar']);
    }
  });
};

export default { useAppointment, useUpdateAppointment };
