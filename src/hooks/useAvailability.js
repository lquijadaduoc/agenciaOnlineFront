import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as availabilityService from '../api/availabilityService';

export const useBlocks = (params) => {
  return useQuery(['availability','blocks'], () => availabilityService.listBlocks(params));
};

export const useCreateBlock = () => {
  const qc = useQueryClient();
  return useMutation((payload) => availabilityService.createBlock(payload), {
    onSuccess: () => qc.invalidateQueries(['availability','blocks'])
  });
};

export default { useBlocks, useCreateBlock };
