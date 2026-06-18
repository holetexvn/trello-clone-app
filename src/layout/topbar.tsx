import ThemeToggle from '@/components/theme-toggle';

const Topbar = () => {
  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b px-4">
      <div className="text-sm font-medium text-muted-foreground">Workspace</div>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <div
          className="size-8 rounded-full bg-muted"
          aria-label="User"
          role="img"
        ></div>
      </div>
    </header>
  );
};
export default Topbar;
