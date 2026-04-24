import { ReactNode } from 'react';

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="card">
      <h2 className="mb-3 text-xl font-semibold text-cosmic-mint">{title}</h2>
      <div className="space-y-2 text-white/90">{children}</div>
    </section>
  );
}
