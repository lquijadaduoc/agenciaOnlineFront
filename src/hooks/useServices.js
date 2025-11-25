import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as servicesService from '../api/servicesService';

export const useServices = () => {
  return useQuery(['services','list'], () => servicesService.listServices());
};

export const useCreateService = () => {
  const qc = useQueryClient();
  return useMutation((payload) => servicesService.createService(payload), {
    onSuccess: () => qc.invalidateQueries(['services','list'])
  });
};

export const useUpdateService = () => {
  const qc = useQueryClient();
  return useMutation(({ id, payload }) => servicesService.updateService(id, payload), {
    onSuccess: () => qc.invalidateQueries(['services','list'])
  });
};

export const useDeleteService = () => {
  const qc = useQueryClient();
  return useMutation((id) => servicesService.deleteService(id), {
    onMutate: async (id) => {
      await qc.cancelQueries(['services','list']);
      const prev = qc.getQueryData(['services','list']);
      qc.setQueryData(['services','list'], (old) => old?.filter((s) => s.id !== id));
      return { prev };
    },
    onError: (_err, _id, context) => {
      qc.setQueryData(['services','list'], context.prev);
    },
    onSettled: () => qc.invalidateQueries(['services','list'])
  });
};

export default { useServices, useCreateService, useUpdateService, useDeleteService };
