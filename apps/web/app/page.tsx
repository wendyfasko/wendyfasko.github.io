import { Section } from '@/components/Section';
import { freeFeatures, philosophy } from '@/lib/content';

export default function HomePage() {
  return (
    <>
      <header className="card">
        <h1 className="text-3xl font-bold">OrbitalKora</h1>
        <p className="mt-3 text-white/90">
          The World’s Most Inclusive Accessibility & Neuro‑Wellness Platform — radically inclusive, free-first,
          AI-powered, and designed so the world adapts to people.
        </p>
      </header>
      <Section title="Core Philosophy">
        <ul className="list-disc space-y-1 pl-5">
          {philosophy.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </Section>
      <Section title="Always Free">
        <ul className="list-disc space-y-1 pl-5">
          {freeFeatures.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </Section>
      <Section title="Ethical Monetization">
        <p>
          Optional subscription unlocks advanced AI insights, expanded content library, and deep personalization.
          Core tools, accessibility, mental health, reproductive health, and crisis support remain 100% free forever.
        </p>
      </Section>
    </>
  );
}
