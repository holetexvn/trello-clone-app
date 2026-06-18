import { Link } from '@tanstack/react-router';
import { Info, LayoutDashboard } from 'lucide-react';

const NAV = [
  { to: '/', label: 'Boards', Icon: LayoutDashboard },
  { to: '/about', label: 'About', Icon: Info },
];

const Sidebar = () => {
  return (
    <aside className="flex w-60 shrink-0 flex-col border-r bg-sidebar text-sidebar-foreground">
      <div className="flex h-14 items-center gap-2 px-4 font-semibold">
        <div className="size-6 rounded bg-brand-600" />
        Trello Clone
      </div>
      <nav className="flex flex-col gap-1 p-2">
        {NAV.map(({ to, label, Icon }) => {
          return (
            <Link
              key={to}
              to={to}
              className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              activeProps={{
                className:
                  'bg-sidebar-accent font-medium text-sidebar-accent-foreground',
              }}
            >
              <Icon className='size-4'/> {label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};
export default Sidebar;
