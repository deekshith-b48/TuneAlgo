import Reveal from './Reveal';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { Clock, Target, Shield, SlidersHorizontal, Brain, BarChart3 } from 'lucide-react';

function Counter({ to, suffix = '%', duration = 1400 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reduce = useReducedMotion();
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView || reduce) {
      setV(to);
      return;
    }
    let start = performance.now();
    let raf;
    const tick = (t) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setV(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration, reduce]);
  return (
    <span ref={ref}>
      {v}
      {suffix}
    </span>
  );
}

const gains = [
  {
    Icon: Clock,
    title: 'Time that matches the plan',
    outcome: 'Sessions stay inside the budget you set.',
    detail:
      'A visible timer and time-aware ranking reduce the 17 minutes per session many learners lose to off-goal recommendations.',
  },
  {
    Icon: Target,
    title: 'Content that matches the ask',
    outcome: 'Candidates are scored against explicit intent.',
    detail:
      'Difficulty, style, freshness, and exclusions are compiled into a policy, so “intermediate, practical, no entertainment” is enforced rather than inferred.',
  },
  {
    Icon: Brain,
    title: 'An algorithm that remembers you',
    outcome: 'Preferences compound across sessions.',
    detail:
      'The preference graph stores topics, difficulty, and feedback. Later sessions start closer to what you actually like, without rebuilding filters from scratch.',
  },
  {
    Icon: SlidersHorizontal,
    title: 'Control instead of a black box',
    outcome: 'Six explicit tunings update ranking live.',
    detail:
      '“More like this,” “harder,” “simpler,” “more recent,” “less like this,” and “stop showing” teach the model in language you choose.',
  },
  {
    Icon: BarChart3,
    title: 'Proof the session was useful',
    outcome: 'Alignment is a number, not a feeling.',
    detail:
      'Intent-Aligned Consumption Rate = minutes aligned with intent ÷ total session minutes. You see on-goal versus off-topic time after every session.',
  },
  {
    Icon: Shield,
    title: 'Ownership of sensitive intent',
    outcome: 'Your goals are not an ad product.',
    detail:
      'Minimum collection, export and delete, encryption in transit and at rest. Entertainment is a valid intent — TuneAlgo optimizes for intentionality, not guilt.',
  },
];

export default function Benefits() {
  return (
    <section id="benefits" className="section relative overflow-hidden">
      <div className="container-page relative">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="eyebrow">Benefits</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-display text-h2 text-ink-900">
              What you actually gain
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-lede text-fg-sub">
              TuneAlgo is built so a session can be judged by whether you got what you came for —
              not by how long a feed kept you watching.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {gains.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.04}>
              <article className="surface flex h-full flex-col p-6 sm:p-7">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <g.Icon className="h-5 w-5" aria-hidden />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-ink-900">
                  {g.title}
                </h3>
                <p className="mt-2 text-sm font-semibold text-ink-800">{g.outcome}</p>
                <p className="mt-2 text-sm leading-relaxed text-fg-sub">{g.detail}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="relative mt-16 overflow-hidden rounded-panel bg-ink-900 px-6 py-12 text-fg-inverse sm:px-10">
          <div className="absolute inset-0 bg-mesh-hero opacity-70" aria-hidden />
          <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="font-mono text-micro uppercase text-teal-300">
                Primary outcome metric
              </span>
              <h3 className="mt-3 font-display text-h3 text-white sm:text-3xl">
                Intent-Aligned Consumption Rate
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-ink-200 sm:text-base">
                Minutes aligned with your stated intent divided by total session minutes. Illustrative
                comparison of a typical unguided feed versus an intent-compiled session.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
                <div className="font-mono text-micro uppercase text-ink-300">Unguided feed</div>
                <div className="mt-3 font-display text-5xl font-extrabold tracking-tight text-ink-200">
                  <Counter to={31} />
                </div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '31%' }}
                    viewport={{ once: true }}
                    className="h-full rounded-full bg-ink-400"
                    transition={{ duration: 1.1 }}
                  />
                </div>
              </div>
              <div className="rounded-xl border border-teal-400/25 bg-teal-500/10 p-5">
                <div className="font-mono text-micro uppercase text-teal-300">With TuneAlgo</div>
                <div className="mt-3 font-display text-5xl font-extrabold tracking-tight text-teal-300">
                  <Counter to={78} />
                </div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '78%' }}
                    viewport={{ once: true }}
                    className="h-full rounded-full bg-signal-line"
                    transition={{ duration: 1.1 }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
