import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useForm } from 'react-hook-form';
import { registerSchema, type RegisterInput } from '../schemas';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { authApi } from '../api';
import { toast } from 'sonner';
import { ApiError } from '@/lib/api';

const RegisterForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: '', surname: '', email: '', password: '' },
  });

  const mutation = useMutation({
    mutationFn: authApi.register,
    onSuccess: (data) => {
      toast.success(data.message ?? 'Account created. Please sign in.');
      reset();
    },
    onError: (error) => {
      if (error instanceof ApiError) {
        if (
          error.code === 'EMAIL_EXISTS' ||
          error.code === 'EMAIL_NOT_ENROLLED'
        ) {
          setError('email', { message: error.message });
        } else {
          toast.error(error.message);
        }
      } else {
        toast.error('Something went wrong');
      }
    },
  });

  return (
    <form
      onSubmit={handleSubmit((value) => mutation.mutate(value))}
      className="space-y-4"
      noValidate
    >
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          <Label htmlFor="name">First name</Label>
          <Input id="name" {...register('name')} />
          {errors.name && (
            <p className="text-sm text-destructive">{errors.name.message}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="surname">Last name</Label>
          <Input id="surname" {...register('surname')} />
          {errors.surname && (
            <p className="text-sm text-destructive">{errors.surname.message}</p>
          )}
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          placeholder="you@email.com"
          {...register('email')}
        />
        {errors.email && (
          <p className="text-sm text-destructive">{errors.email.message}</p>
        )}
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input id="password" type="password" {...register('password')} />
        {errors.password && (
          <p className="text-sm text-destructive">{errors.password.message}</p>
        )}
      </div>
      <Button type="submit" className="w-full">
        Create account
      </Button>
    </form>
  );
};
export default RegisterForm;
