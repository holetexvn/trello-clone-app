import { useBootstrapAuth } from '@/features/auth/queries';
import AppShell from '@/layout/app-shell';
import { tokenStore } from '@/lib/token';
import { createFileRoute, redirect } from '@tanstack/react-router';

export const Route = createFileRoute('/_app')({
  component: AppLayout,
  beforeLoad: () => {
    if (!tokenStore.getAccess()) {
      throw redirect({ to: '/login' });
    }
  },
});

function AppLayout() {
  const { isBootstrapping } = useBootstrapAuth();

  if (isBootstrapping) {
    return <div>Loading session...</div>;
  }

  return <AppShell />;
}
