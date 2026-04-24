import Link from 'next/link';

const routes = [
  ['Neurodivergent', '/neurodivergent'],
  ['Mental Health', '/mental-health'],
  ['Sensory', '/sensory'],
  ['Meditation', '/meditation'],
  ['Women\'s Health', '/womens-health'],
  ['Accessibility', '/accessibility'],
  ['Journey', '/journey'],
  ['Crisis', '/crisis'],
  ['Premium', '/premium'],
  ['Account', '/account']
] as const;

export function Nav() {
  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-cosmic-bg/90 p-3 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap gap-3 text-sm">
        <Link href="/" className="font-semibold text-cosmic-mint">OrbitalKora</Link>
        {routes.map(([label, path]) => (
          <Link key={path} href={path} className="text-white/80 hover:text-cosmic-mint">
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
