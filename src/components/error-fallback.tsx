import { useEffect } from 'react';
import type { FallbackProps } from 'react-error-boundary';
import { toast } from 'sonner';
import { Button } from './ui/button';

const ErrorFallback = ({ error, resetErrorBoundary }: FallbackProps) => {
  const message = error instanceof Error ? error.message : 'Unknown error';

  useEffect(() => {
    toast.error('Something went wrong', { description: message });
  }, [message]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-8 text-center">
      <h1 className="text-2xl font-bold">Oops, something wrong</h1>
      <p className="max-w-md text-sm text-muted-foreground">{message}</p>
      <Button onClick={resetErrorBoundary}>Try again</Button>
    </div>
  );
};
export default ErrorFallback;
