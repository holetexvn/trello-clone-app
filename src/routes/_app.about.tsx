import { createFileRoute, Link } from '@tanstack/react-router';

export const Route = createFileRoute('/_app/about')({
  component: About,
});

function About() {
  return (
    <div>
      <p>Hello ABOUT PAGE!</p>
      <Link to="/">back to home page </Link>
    </div>
  );
}
