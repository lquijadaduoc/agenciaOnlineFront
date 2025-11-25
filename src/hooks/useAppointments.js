import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as appointmentsService from '../api/appointmentsService';
import { appointmentsKeys } from '../query/keys';

const emptyFilters = {};

export const useAppointments = (params) => {
  const filters = params || emptyFilters;
  return useQuery(appointmentsKeys.lists(filters), () => appointmentsService.listAppointments(filters));
};

export const useCreateAppointment = () => {
  const qc = useQueryClient();
  return useMutation((payload) => appointmentsService.createAppointment(payload), {
    onSuccess: () => qc.invalidateQueries(appointmentsKeys.all)
  });
};

export default { useAppointments, useCreateAppointment };
