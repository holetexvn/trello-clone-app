import ThemeToggle from '@/components/theme-toggle';
import { createFileRoute, Link } from '@tanstack/react-router';

export const Route = createFileRoute('/')({
  component: Home,
});

function Home() {
  return (
    <div>
      <p>Hello HOME PAGE!</p>
      <ThemeToggle />
      <Link to="/about">go to about </Link>
    </div>
  );
}
