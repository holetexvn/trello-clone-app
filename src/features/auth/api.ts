import { api, type ApiSuccess } from '@/lib/api';
import type { LoginInput, RegisterInput } from './schemas';

interface RegisterResult {
  message: string;
  email: string;
}

interface LoginResult {
  requiredOTP: boolean;
  email: string;
  message: string;
}

export const authApi = {
  register: (body: RegisterInput) =>
    api
      .post<unknown, ApiSuccess<RegisterResult>>('/users/register', body)
      .then((result) => result.data),
  login: (body: LoginInput) =>
    api
      .post<unknown, ApiSuccess<LoginResult>>('/users/login', body)
      .then((result) => result.data),
};

/*
api.post<unknown, KiểuMìnhMuốn>(url, body) — unknown là chỗ đệm, kiểu thật luôn nằm ở ô thứ 2.
*/
