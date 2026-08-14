import { useQuery } from '@tanstack/react-query';
import { boardsApi } from './api';

export const boardKeys = {
  list: (params: { page?: number; limit?: number }) => [
    'boards',
    'list',
    params,
  ],
};

export function useBoards(params: { page?: number; limit?: number } = {}) {
  return useQuery({
    queryKey: boardKeys.list(params),
    queryFn: () => boardsApi.list(params),
  });
}
