import { api, type ApiSuccess } from '@/lib/api';
import type { RegisterInput } from './schemas';

interface RegisterResult {
  message: string;
  email: string;
}

export const authApi = {
  register: (body: RegisterInput) =>
    api
      .post<unknown, ApiSuccess<RegisterResult>>('/users/register', body)
      .then((result) => {
        console.log({ result });
        return result.data;
      }),
};

/*
api.post<unknown, KiểuMìnhMuốn>(url, body) — unknown là chỗ đệm, kiểu thật luôn nằm ở ô thứ 2.
*/
