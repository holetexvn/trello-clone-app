import { Button } from '@/components/ui/button';
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from '@/components/ui/input-otp';
import { Controller, useForm } from 'react-hook-form';
import { otpSchema, type OtpInput } from '../schemas';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { authApi } from '../api';
import { tokenStore } from '@/lib/token';
import { toast } from 'sonner';
import { useNavigate } from '@tanstack/react-router';
import { ApiError } from '@/lib/api';

const VerifyOtpForm = ({ email }: { email: string }) => {
  const {
    control,
    formState: { errors },
    setError,
    handleSubmit,
  } = useForm<OtpInput>({
    resolver: zodResolver(otpSchema),
    defaultValues: { otp: '' },
  });

  const navigate = useNavigate();
  const mutation = useMutation({
    mutationFn: (otp: string) => authApi.verifyOtp({ email, otp }),
    onSuccess: (data) => {
      tokenStore.set(data.accessToken, data.refreshToken);
      toast.success('Signed in successfully');
      navigate({ to: '/' });
    },
    onError: (error) => {
      if (error instanceof ApiError && error.code === 'INVALID_OTP') {
        setError('otp', { message: 'OTP is invalid or expired' });
      } else {
        toast.error(
          error instanceof Error ? error.message : 'Something went wrong',
        );
      }
    },
  });

  return (
    <form
      className="space-y-4"
      onSubmit={handleSubmit((value) => mutation.mutate(value.otp))}
    >
      <div className="space-y-3">
        <p className="text-center text-sm text-muted-foreground">
          Enter the 6-digit code sent to{' '}
          <span className="font-medium text-foreground">{email}</span>
        </p>
        <Controller
          name="otp"
          control={control}
          render={({ field }) => (
            <InputOTP
              maxLength={6}
              containerClassName="justify-center"
              value={field.value}
              onChange={field.onChange}
            >
              <InputOTPGroup>
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <InputOTPSlot
                    key={i}
                    index={i}
                    className="size-11 text-base"
                  />
                ))}
              </InputOTPGroup>
            </InputOTP>
          )}
        />
        {errors.otp && (
          <p className="text-center text-sm text-destructive">
            {errors.otp.message}
          </p>
        )}
      </div>
      <Button type="submit" className="w-full">
        Verify
      </Button>
    </form>
  );
};
export default VerifyOtpForm;
