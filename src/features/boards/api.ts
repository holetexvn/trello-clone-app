import { api, type ApiPaginated, type ApiSuccess } from '@/lib/api';
import type { Board } from './types';

export interface CreateBoardInput {
  title: string;
  backgroundImageLink: string;
}

export const boardsApi = {
  list: (params: { page?: number; limit?: number }) =>
    api
      .get<unknown, ApiPaginated<Board[]>>('/boards', { params })
      .then((r) => ({ boards: r.data, pagination: r.pagination })),
  create: (body: CreateBoardInput) =>
    api.post<unknown, ApiSuccess<Board>>('/boards', body),
  getById: (id: string) =>
    api.get<unknown, ApiSuccess<Board>>(`/boards/${id}`).then((r) => r.data),
};
