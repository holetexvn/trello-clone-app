import { api, type ApiSuccess } from '@/lib/api';
import type { LoginInput, RegisterInput } from './schemas';
import type { User } from './store';

interface RegisterResult {
  message: string;
  email: string;
}

interface LoginResult {
  requiredOTP: boolean;
  email: string;
  message: string;
}

interface VerifyOtpResult {
  user: { _id: string; name: string; surname: string; email: string };
  accessToken: string;
  refreshToken: string;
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
  verifyOtp: (body: { email: string; otp: string }) =>
    api
      .post<unknown, ApiSuccess<VerifyOtpResult>>('/users/verify-otp', body)
      .then((result) => result.data),
  me: () => api.get<unknown, ApiSuccess<User>>('/users/me').then((r) => r.data),
  logout: () =>
    api.post<unknown, ApiSuccess<null>>('/users/logout').then((r) => r.data),
};

/*
api.post<unknown, KiểuMìnhMuốn>(url, body) — unknown là chỗ đệm, kiểu thật luôn nằm ở ô thứ 2.
*/
