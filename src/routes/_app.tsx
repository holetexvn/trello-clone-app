import { useBootstrapAuth } from '@/features/auth/queries';
import AppShell from '@/layout/app-shell';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_app')({
  component: AppLayout,
});

function AppLayout() {
  const { isBootstrapping } = useBootstrapAuth();

  if (isBootstrapping) {
    return <div>Loading session...</div>;
  }

  return <AppShell />;
}
