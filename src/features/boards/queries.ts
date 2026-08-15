import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { boardsApi, type CreateBoardInput } from './api';
import { toast } from 'sonner';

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

export function useCreateBoard() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (body: CreateBoardInput) => boardsApi.create(body),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['boards', 'list'] });
      toast.success('Board created');
    }
  });
}
