import { Button } from '@/components/ui/button';
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from '@/components/ui/input-otp';
import { Controller, useForm } from 'react-hook-form';
import { otpSchema, type OtpInput } from '../schemas';
import { zodResolver } from '@hookform/resolvers/zod';

const VerifyOtpForm = ({ email }: { email: string }) => {
  const {
    control,
    formState: { errors },
  } = useForm<OtpInput>({
    resolver: zodResolver(otpSchema),
    defaultValues: { otp: '' },
  });

  return (
    <form className="space-y-4">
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
