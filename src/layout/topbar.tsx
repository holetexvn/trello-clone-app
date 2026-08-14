import ThemeToggle from '@/components/theme-toggle';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAuthStore } from '@/features/auth/store';
import { useLogout } from '@/features/auth/use-logout';
import { LogOut } from 'lucide-react';

const Topbar = () => {
  const user: { name: string; surname: string } | null = useAuthStore(
    (s) => s.user,
  );

  const { logout } = useLogout();

  const initials = user ? `${user.name[0] ?? ''}${user.surname[0] ?? ''}` : '?';

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b px-4">
      <div className="text-sm font-medium text-muted-foreground">Workspace</div>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <DropdownMenu>
          <DropdownMenuTrigger className="flex items-center gap-2 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring">
            {user && (
              <span className="text-sm font-medium">
                {user.name} {user.surname}
              </span>
            )}
            <div
              className="flex size-8 items-center justify-center rounded-full bg-brand-600 text-xs font-medium text-white"
              aria-label="User"
            >
              {initials}
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={logout}>
              <LogOut className="size-4" />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};
export default Topbar;
