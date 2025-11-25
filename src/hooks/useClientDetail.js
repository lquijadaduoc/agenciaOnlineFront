import { useQuery } from '@tanstack/react-query';
import * as clientsService from '../api/clientsService';

export const useClientDetail = (id) => {
  return useQuery(['clients','detail', id], () => clientsService.getClient(id), { enabled: !!id });
};

export default useClientDetail;
