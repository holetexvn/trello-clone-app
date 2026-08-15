import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './lib/queryClient';
import { createRouter, RouterProvider } from '@tanstack/react-router';
import { routeTree } from './routeTree.gen';
import { ErrorBoundary } from 'react-error-boundary';
import ErrorFallback from './components/error-fallback';

const router = createRouter({
  routeTree: routeTree,
  context: { queryClient }, // loader: 
  defaultPreloadStaleTime: 0,
});

createRoot(document.getElementById('root')!, {
  onCaughtError: (error) => console.error('[onCaughtError]', error),
}).render(
  <StrictMode>
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </ErrorBoundary>
  </StrictMode>,
);
