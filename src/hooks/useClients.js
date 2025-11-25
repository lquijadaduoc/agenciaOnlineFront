import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as clientsService from '../api/clientsService';
import { clientsKeys } from '../query/keys';

const emptyFilters = {};

export const useClients = (params) => {
  const filters = params || emptyFilters;
  return useQuery(clientsKeys.lists(filters), () => clientsService.listClients(filters));
};

export const useCreateClient = () => {
  const qc = useQueryClient();
  return useMutation((payload) => clientsService.createClient(payload), {
    onSuccess: () => qc.invalidateQueries(clientsKeys.all)
  });
};

export const useUpdateClient = () => {
  const qc = useQueryClient();
  return useMutation(({ id, payload }) => clientsService.updateClient(id, payload), {
    onSuccess: () => qc.invalidateQueries(clientsKeys.all)
  });
};

export default { useClients, useCreateClient };
