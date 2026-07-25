import VerifyOtpForm from '@/features/auth/components/verify-otp-form';
import { createFileRoute, redirect } from '@tanstack/react-router';
import z from 'zod';

const searchSchema = z.object({ email: z.email() });

export const Route = createFileRoute('/verify-otp')({
  component: VerifyOTPPage,
  validateSearch: (search: { email: string }) => {
    const result = searchSchema.safeParse(search);
    return result.success ? result.data : { email: '' };
  },

  beforeLoad: ({ search }) => {
    if (!search.email) throw redirect({ to: '/login' });
  },
});

function VerifyOTPPage() {
  const { email } = Route.useSearch();

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/30 p-4">
      <div className="w-full max-w-sm space-y-6 rounded-xl border bg-card p-6 shadow-sm">
        <div className="space-y-1 text-center">
          <h1 className="text-xl font-semibold">Verify OTP</h1>
          <p className="text-sm text-muted-foreground">Step 2 of 2</p>
        </div>
        <VerifyOtpForm email={email} />
      </div>
    </div>
  );
}
