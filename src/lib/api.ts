import axios, { AxiosError } from 'axios';
import { env } from './env';
import { tokenStore } from './token';

export interface ApiSuccess<T> {
  success: true;
  data: T;
  message?: string;
}

export interface ApiPaginated<T> {
  success: true;
  data: T;
  pagination: Pagination;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ApiErrorEnvelope {
  success: false;
  error: {
    message: string;
    code?: string;
    status?: number;
  };
}

export type ApiResponse<T> = ApiSuccess<T> | ApiErrorEnvelope;

export const api = axios.create({
  baseURL: env.VITE_API_URL,
  headers: { 'Content-Type': 'application/json' },
});

export class ApiError extends Error {
  code?: string;
  status?: number;
  constructor(
    message: string,
    opts: {
      code?: string;
      status?: number;
    },
  ) {
    super(message);
    this.name = 'ApiError';
    this.code = opts.code;
    this.status = opts.status;
  }
}
 /*
  apiresponse = {
    "success": true,
    "data": {
      "message": "Account created successfully. Please login to verify your email.",
      "email": "user@example.com"
    },
    "message": "Account created successfully"
  }

   axios {
    data: apiresponse
   }
 */
api.interceptors.request.use((config) => {
  const token = tokenStore.getAccess();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
})

api.interceptors.response.use(
  (response) => response.data,
  (error: AxiosError<ApiErrorEnvelope>) => {
    const res = error.response?.data;

    if (res && res.success === false) {
      return Promise.reject(
        new ApiError(res.error.message, {
          code: res.error.code,
          status: res.error.status,
        }),
      );
    }

    return Promise.reject(
      new ApiError(error.message || 'Network error', {
        status: error.response?.status,
      }),
    );
  },
);
