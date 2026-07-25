import ThemeToggle from '@/components/theme-toggle';
import { useAuthStore } from '@/features/auth/store';

const Topbar = () => {
  const user: { name: string; surname: string } | null = useAuthStore(
    (s) => s.user,
  );

  const initials = user ? `${user.name[0] ?? ''}${user.surname[0] ?? ''}` : '?';

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b px-4">
      <div className="text-sm font-medium text-muted-foreground">Workspace</div>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <div
          className="flex size-8 items-center justify-center rounded-full bg-brand-600 text-xs font-medium text-white"
          aria-label="User"
        >
          {initials}
        </div>
      </div>
    </header>
  );
};
export default Topbar;
