import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { env } from './env';
import { tokenStore } from './token';
import { useAuthStore } from '@/features/auth/store';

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
function toApiError(error: AxiosError<ApiErrorEnvelope>): ApiError {
  const res = error.response?.data;

  if (res && res.success === false) {
    return new ApiError(res.error.message, {
      code: res.error.code,
      status: res.error.status,
    });
  }

  return new ApiError(error.message || 'Network error', {
    status: error.response?.status,
  });
}

async function doRefresh(refreshToken: string): Promise<string> {
  const { data } = await axios.post<
    ApiSuccess<{ accessToken: string; refreshToken: string }>
  >(`${env.VITE_API_URL}/users/refresh`, { refreshToken });

  tokenStore.set(data.data.accessToken, data.data.refreshToken);
  return data.data.accessToken;
}

function forceLogout() {
  tokenStore.clear();
  useAuthStore.getState().clearAuth();
}

api.interceptors.request.use((config) => {
  const token = tokenStore.getAccess();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

type RetryConfig = InternalAxiosRequestConfig & { _retry?: boolean };

api.interceptors.response.use(
  (response) => response.data,
  async (error: AxiosError<ApiErrorEnvelope>) => {
    const original = error.config as RetryConfig | undefined;
    const status = error.response?.status;

    if (status === 401 && original && !original._retry) {
      original._retry = true;
      const refreshToken = tokenStore.getRefresh();

      if (!refreshToken) {
        forceLogout();
        return Promise.reject(toApiError(error));
      }

      try {
        const newToken = await doRefresh(refreshToken);
        original.headers.Authorization = `Bearer ${newToken}`;
        return api(original); // retry request cu voi token moi
      } catch {
        forceLogout();
        return Promise.reject(toApiError(error));
      } 
    }

    return Promise.reject(toApiError(error));
  },
);
