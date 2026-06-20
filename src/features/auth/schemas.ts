import z from 'zod';

export const registerSchema = z.object({
  name: z.string().min(1, 'First name is required'),
  surname: z.string().min(1, 'Last name is required'),
  email: z.email('Invalid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export type RegisterInput = z.infer<typeof registerSchema>;

/*
type RegisterType = {
  name: string;
  surname: string;
  email: string;
  password: string
}
*/
