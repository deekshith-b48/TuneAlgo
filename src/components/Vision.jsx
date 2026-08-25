import Reveal from './Reveal';
import { Compass, Flag, Layers } from 'lucide-react';

const pillars = [
  {
    Icon: Compass,
    title: 'Mission',
    body: 'Give every person a personal algorithm they control — so time on social media follows an explicit goal instead of a platform’s engagement objective.',
  },
  {
    Icon: Layers,
    title: 'Value proposition',
    body: 'TuneAlgo sits between you and algorithmic media. It is not another social network. It compiles intent, filters content across adapters, and proves whether the session matched what you asked for.',
  },
  {
    Icon: Flag,
    title: 'Long-term goals',
    body: 'A portable preference graph, adapters for every major platform, on-device inference, and an open adapter SDK — a personal algorithm OS rather than a single-app feed.',
  },
];

const horizons = [
  {
    when: 'Near term',
    title: 'YouTube-first intelligence',
    items: [
      'Official Data API adapter',
      'Natural language intent compiler',
      'Time-boxed sessions and alignment summaries',
    ],
  },
  {
    when: 'Next horizon',
    title: 'Cross-platform memory',
    items: [
      'Instagram and Reddit adapters',
      'Richer preference graph and sync',
      'Mobile PWA with the same ranking core',
    ],
  },
  {
    when: 'North star',
    title: 'Personal algorithm OS',
    items: [
      'X, LinkedIn, and open adapters',
      'User-owned preference portability',
      'On-device inference and creator tools',
    ],
  },
];

export default function Vision() {
  return (
    <section id="vision" className="section relative overflow-hidden">
      <div className="absolute inset-0 bg-mesh-section" aria-hidden />
      <div className="container-page relative">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="eyebrow">Vision</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-display text-h2 text-ink-900">
              Every platform has an algorithm.{' '}
              <span className="text-signal">You should have one too.</span>
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <article className="surface h-full p-6 sm:p-7">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <p.Icon className="h-5 w-5" aria-hidden />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-ink-900">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-fg-sub sm:text-base">{p.body}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.08}>
          <div className="mt-16">
            <h3 className="font-display text-xl font-bold tracking-tight text-ink-900 sm:text-2xl">
              How the project grows
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-fg-sub sm:text-base">
              Design principles stay fixed: platform-independent core, privacy-first data, and
              intentionality over engagement. Adapters and surfaces expand around that core.
            </p>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {horizons.map((h) => (
                <div key={h.title} className="border-t border-line pt-5">
                  <div className="font-mono text-micro uppercase text-brand-600">{h.when}</div>
                  <div className="mt-2 text-lg font-bold text-ink-900">{h.title}</div>
                  <ul className="mt-4 space-y-2">
                    {h.items.map((it) => (
                      <li key={it} className="flex items-start gap-2 text-sm text-fg-sub">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-500"
                          aria-hidden
                        />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-14 grid gap-4 border-y border-line py-8 sm:grid-cols-3">
            {[
              ['Platform-independent', 'One intent travels across adapters'],
              ['Privacy-first', 'Intent is not sold or used for ads'],
              ['Intentional by design', 'Success is alignment, not time-on-feed'],
            ].map(([t, d]) => (
              <div key={t}>
                <div className="text-sm font-bold text-ink-900">{t}</div>
                <div className="mt-1 text-sm text-fg-muted">{d}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
