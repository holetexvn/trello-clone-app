import { api, type ApiPaginated } from '@/lib/api';
import type { Board } from './types';

export const boardsApi = {
  list: (params: { page?: number; limit?: number }) =>
    api
      .get<unknown, ApiPaginated<Board[]>>('/boards', { params })
      .then((r) => ({ boards: r.data, pagination: r.pagination })),
};
