import SignInForm from '@/features/auth/components/sign-in-form';
import { createFileRoute, Link } from '@tanstack/react-router';

export const Route = createFileRoute('/login')({
  component: LoginPage,
});

function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/30 p-4">
      <div className="w-full max-w-sm space-y-6 rounded-xl border bg-card p-6 shadow-sm">
        <div className="space-y-1 text-center">
          <div className="mx-auto mb-2 size-8 rounded bg-brand-600" />
          <h1 className="text-xl font-semibold">Sign in</h1>
          <p className="text-sm text-muted-foreground">Trello Clone</p>
        </div>
        <SignInForm />
        <p className="text-center text-sm text-muted-foreground">
          No account yet?{' '}
          <Link
            to="/register"
            className="font-medium text-brand-600 hover:underline"
          >
            Create account
          </Link>
        </p>
      </div>
    </div>
  );
}
