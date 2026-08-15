import {
  Outlet,
  createRootRouteWithContext,
} from '@tanstack/react-router';
import { Toaster } from 'sonner';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';
import { useThemeStore } from '@/stores/theme';
import type { QueryClient } from '@tanstack/react-query';

export interface RouterContext {
  queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<RouterContext>()({
  component: RootComponent,
});

function RootComponent() {
  const theme = useThemeStore((s) => s.theme);

  return (
    <>
      <Outlet />
      <Toaster theme={theme} richColors position="bottom-right" />
      <ReactQueryDevtools initialIsOpen={false} />
      <TanStackRouterDevtools position="bottom-right" />
    </>
  );
}
