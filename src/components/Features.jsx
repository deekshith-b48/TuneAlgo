import Reveal from './Reveal';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import {
  Timer,
  Target,
  RefreshCcw,
  BarChart3,
  Brain,
  Sparkles,
  ChevronRight,
  ThumbsUp,
  Minus,
  ThumbsDown,
  Ban,
  Zap,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

function NLCompilerVisual() {
  return (
    <div className="mt-5 space-y-3">
      <div className="rounded-xl border border-line bg-canvas-soft p-4">
        <div className="flex items-center justify-between">
          <div className="font-mono text-micro uppercase text-brand-600">User input</div>
          <span className="font-mono text-[10px] text-fg-faint">NL</span>
        </div>
        <p className="mt-2 min-h-[2.75rem] font-mono text-sm leading-relaxed text-ink-800">
          I have <span className="text-teal-600">25 minutes</span> to learn{' '}
          <span className="text-brand-600">React performance</span> at an{' '}
          <span className="font-semibold text-ink-900">intermediate</span> level —{' '}
          <span className="text-teal-700">practical</span> only,{' '}
          <span className="text-ink-500">no fluff</span>.
        </p>
      </div>

      <div className="flex items-center justify-center gap-2 text-xs text-fg-muted">
        <Zap className="h-3.5 w-3.5 text-brand-500" aria-hidden />
        <span className="font-mono">1 LLM call · Intent Compiler</span>
        <ChevronRight className="h-3.5 w-3.5 text-teal-600" aria-hidden />
      </div>

      <div className="code-box !p-4 !text-xs sm:!text-sm">
        <div className="mb-2 flex items-center justify-between">
          <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-teal-300">
            session_policy.json
          </span>
          <span className="rounded bg-teal-500/20 px-1.5 py-0.5 font-mono text-[10px] uppercase text-teal-300">
            compiled
          </span>
        </div>
        <div className="space-y-1.5">
          {[
            ['goal', '"React Performance"', 'text-brand-300'],
            ['topics', '["memoization","Suspense","RSC"]', 'text-ink-200'],
            ['duration', '25', 'text-teal-300'],
            ['difficulty', '"intermediate"', 'text-ink-100'],
            ['style', '["practical","no-fluff"]', 'text-teal-200'],
            ['avoid', '["motivational","beginner"]', 'text-ink-400'],
          ].map(([k, v, tone]) => (
            <div key={k} className="grid grid-cols-[7rem,1fr] items-start gap-2">
              <span className="font-mono text-ink-500">{k}:</span>
              <span className={`font-mono break-all ${tone}`}>{v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TimerVisual() {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [pct, setPct] = useState(0);
  const [sec, setSec] = useState(1500);

  useEffect(() => {
    if (!inView || reduce) {
      setPct(68);
      setSec(17 * 60 + 42);
      return;
    }
    const t = setTimeout(() => {
      setPct(68);
      setSec(17 * 60 + 42);
    }, 250);
    return () => clearTimeout(t);
  }, [inView, reduce]);

  const mm = String(Math.floor(sec / 60)).padStart(2, '0');
  const ss = String(sec % 60).padStart(2, '0');

  return (
    <div ref={ref} className="mt-5">
      <div className="flex items-end justify-between">
        <span className="font-mono text-3xl font-bold tracking-tight text-brand-600 tabular-nums">
          {mm}
          <span className="mx-0.5 animate-caret-blink">:</span>
          {ss}
        </span>
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-canvas-soft text-fg-sub">
          <Timer className="h-3.5 w-3.5" aria-hidden />
        </span>
      </div>
      <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-ink-100">
        <motion.div
          initial={{ width: '0%' }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="h-full rounded-full bg-signal-line"
        />
      </div>
      <div className="mt-2 flex justify-between font-mono text-[10px] text-fg-faint">
        <span>elapsed</span>
        <span>25 min budget</span>
      </div>
    </div>
  );
}

function RankingVisual() {
  const bars = [
    { label: 'Intent Match', value: 92 },
    { label: 'Content Quality', value: 81 },
    { label: 'Personal Pref', value: 76 },
    { label: 'Difficulty Fit', value: 84 },
    { label: 'Freshness', value: 70 },
    { label: '− Distraction', value: 12, negative: true },
  ];
  return (
    <div className="mt-5">
      <div className="rounded-xl border border-line bg-canvas-soft px-3.5 py-3 font-mono text-[11px] leading-relaxed text-ink-700 sm:text-xs">
        Score = Intent + Quality + Preference + Difficulty + Freshness − Distraction
      </div>
      <div className="mt-4 space-y-2.5">
        {bars.map((b) => (
          <div key={b.label}>
            <div className="flex items-center justify-between text-[11px]">
              <span className={`font-medium ${b.negative ? 'text-ink-500' : 'text-fg-sub'}`}>
                {b.label}
              </span>
              <span className="font-mono text-fg-muted">{b.value}</span>
            </div>
            <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-ink-100">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${b.value}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: 'easeOut', delay: 0.1 }}
                className={`h-full rounded-full ${b.negative ? 'bg-ink-400' : 'bg-brand-500'}`}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FeedbackVisual() {
  const chips = [
    { label: 'More like this', Icon: ThumbsUp },
    { label: 'Harder', Icon: Zap },
    { label: 'Simpler', Icon: Minus },
    { label: 'More recent', Icon: Sparkles },
    { label: 'Less like this', Icon: ThumbsDown },
    { label: 'Stop showing', Icon: Ban },
  ];
  const reduce = useReducedMotion();
  return (
    <div className="mt-5">
      <div className="flex flex-wrap gap-2">
        {chips.map(({ label, Icon }) => (
          <motion.button
            key={label}
            type="button"
            whileHover={reduce ? undefined : { scale: 1.04, y: -1 }}
            whileTap={reduce ? undefined : { scale: 0.97 }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-white px-3 py-1.5 text-xs font-semibold text-ink-800 transition hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700"
          >
            <Icon className="h-3.5 w-3.5" aria-hidden />
            {label}
          </motion.button>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between rounded-xl border border-line bg-canvas-soft px-3.5 py-2.5 text-[11px]">
        <div className="flex items-center gap-2 text-fg-sub">
          <RefreshCcw className="h-3.5 w-3.5 text-brand-600" aria-hidden />
          <span>Updating ranking…</span>
        </div>
        <div className="flex h-1.5 w-24 overflow-hidden rounded-full bg-ink-100">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '74%' }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="h-full bg-signal-line"
          />
        </div>
      </div>
    </div>
  );
}

function SummaryVisual() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <div ref={ref} className="mt-5 rounded-xl border border-line bg-canvas-soft p-4">
      <div className="flex items-center gap-4">
        <div className="relative h-16 w-16 flex-shrink-0">
          <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90" aria-hidden>
            <circle cx="18" cy="18" r="15" fill="none" stroke="rgba(12,18,32,0.08)" strokeWidth="3" />
            <motion.circle
              cx="18"
              cy="18"
              r="15"
              fill="none"
              strokeWidth="3"
              strokeLinecap="round"
              stroke="url(#summaryRing)"
              initial={{ pathLength: 0 }}
              animate={inView ? { pathLength: 0.87 } : {}}
              transition={{ duration: 1.2, ease: 'easeOut' }}
            />
            <defs>
              <linearGradient id="summaryRing" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0D9F8F" />
                <stop offset="100%" stopColor="#1B4DFF" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center font-mono text-xs font-bold text-ink-900">
            87%
          </div>
        </div>
        <div className="min-w-0 flex-1">
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
            Alignment
          </div>
          <div className="mt-0.5 text-sm font-bold text-ink-900">Intent-Aligned Consumption</div>
          <div className="mt-1 text-[11px] text-fg-muted">React perf · 30 min session</div>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2 text-center">
        <div className="rounded-lg border border-line bg-white py-2">
          <div className="font-mono text-sm font-bold text-teal-600">26m</div>
          <div className="text-[10px] text-fg-muted">aligned</div>
        </div>
        <div className="rounded-lg border border-line bg-white py-2">
          <div className="font-mono text-sm font-bold text-ink-500">4m</div>
          <div className="text-[10px] text-fg-muted">off-topic</div>
        </div>
        <div className="rounded-lg border border-line bg-white py-2">
          <div className="font-mono text-sm font-bold text-brand-600">5</div>
          <div className="text-[10px] text-fg-muted">tunings</div>
        </div>
      </div>
    </div>
  );
}

function GraphVisual() {
  const nodes = [
    { id: 'you', x: 50, y: 46, label: 'You', tone: '#1B4DFF', size: 56, hub: true },
    { id: 'ai', x: 20, y: 30, label: 'AI agents', tone: '#0D9F8F', size: 18 },
    { id: 'react', x: 80, y: 28, label: 'React', tone: '#4B78FF', size: 18 },
    { id: 'sys', x: 20, y: 70, label: 'System design', tone: '#2BC4A4', size: 18 },
    { id: 'rust', x: 80, y: 72, label: 'Rust', tone: '#8494B0', size: 16 },
    { id: 'prac', x: 50, y: 18, label: 'Practical', tone: '#0A7F73', size: 16 },
    { id: 'hard', x: 50, y: 78, label: 'Harder', tone: '#5B6B88', size: 16 },
  ];
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const edges = [
    ['you', 'ai'],
    ['you', 'react'],
    ['you', 'sys'],
    ['you', 'rust'],
    ['you', 'prac'],
    ['you', 'hard'],
    ['ai', 'prac'],
    ['react', 'prac'],
    ['sys', 'hard'],
  ];

  return (
    <div className="mt-5">
      <div
        className="relative h-[260px] w-full overflow-hidden rounded-xl border border-line bg-ink-950 sm:h-[280px]"
        role="img"
        aria-label="Preference graph connecting you to topics such as AI agents, React, system design, and style signals like practical and harder."
      >
        <div className="absolute inset-0 grid-lines opacity-30" aria-hidden />
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
          aria-hidden
        >
          {edges.map(([a, b], i) => (
            <motion.line
              key={`${a}-${b}`}
              x1={byId[a].x}
              y1={byId[a].y}
              x2={byId[b].x}
              y2={byId[b].y}
              stroke={i > 5 ? 'rgba(13,159,143,0.45)' : 'rgba(123,160,255,0.7)'}
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: i * 0.04 }}
            />
          ))}
        </svg>

        {nodes.map((n, i) => (
          <motion.div
            key={n.id}
            className="absolute z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
            style={{ left: `${n.x}%`, top: `${n.y}%` }}
            initial={{ opacity: 0, scale: 0.7 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.35 + i * 0.05 }}
          >
            <span
              className="inline-flex shrink-0 items-center justify-center rounded-full font-mono font-bold text-white"
              style={{
                width: n.size,
                height: n.size,
                background: n.tone,
                boxShadow: n.hub ? '0 0 0 7px rgba(27,77,255,0.28)' : '0 0 0 3px rgba(255,255,255,0.08)',
                fontSize: n.hub ? 12 : 0,
              }}
            >
              {n.hub ? 'You' : null}
            </span>
            {!n.hub && (
              <span className="mt-1.5 rounded-md bg-ink-950/85 px-1.5 py-0.5 text-center font-mono text-[11px] font-semibold leading-tight text-ink-50">
                {n.label}
              </span>
            )}
          </motion.div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between text-[11px] text-fg-muted">
        <span className="inline-flex items-center gap-1.5">
          <Brain className="h-3.5 w-3.5 text-brand-600" aria-hidden />
          <span>12 sessions</span>
        </span>
        <span className="font-mono">24 signals learned</span>
      </div>
    </div>
  );
}

const items = [
  {
    key: 'natural-language',
    title: 'Natural Language Intent',
    desc: 'No complex filters. Just type what you want. Our compiler understands goals, difficulty, style, and exclusions.',
    icon: Sparkles,
    colClass: 'md:col-span-6 lg:col-span-6 md:row-span-2',
    label: 'Intent Compiler',
    Visual: NLCompilerVisual,
  },
  {
    key: 'timer',
    title: 'Session Timer',
    desc: 'Time-boxed focus sessions with a visible countdown, progress bar, and pause/resume controls.',
    icon: Timer,
    colClass: 'md:col-span-3 lg:col-span-3',
    label: 'Focus',
    Visual: TimerVisual,
  },
  {
    key: 'ranking',
    title: 'Smart Ranking',
    desc: 'A transparent weighted formula combines 7 signals into one match score per content item.',
    icon: Target,
    colClass: 'md:col-span-3 lg:col-span-3',
    label: '7 signals',
    Visual: RankingVisual,
  },
  {
    key: 'feedback',
    title: 'Feedback Loop',
    desc: '"More like this", "Harder", "Stop showing this" — six explicit controls teach your algorithm in real time.',
    icon: RefreshCcw,
    colClass: 'md:col-span-3 lg:col-span-3',
    label: 'Real-time',
    Visual: FeedbackVisual,
  },
  {
    key: 'summary',
    title: 'Session Summary',
    desc: 'See your Intent-Aligned Consumption Rate. A neutral report of exactly what you got from your time.',
    icon: BarChart3,
    colClass: 'md:col-span-3 lg:col-span-3',
    label: 'Accountability',
    Visual: SummaryVisual,
  },
  {
    key: 'graph',
    title: 'Preference Graph',
    desc: 'Your algorithm remembers what you prefer across every session — growing more personal over time.',
    icon: Brain,
    colClass: 'md:col-span-6 lg:col-span-6',
    label: 'Long-term memory',
    Visual: GraphVisual,
  },
];

export default function Features() {
  const reduce = useReducedMotion();

  return (
    <section id="product" className="section relative overflow-hidden">
      <div className="absolute inset-0 bg-mesh-section" aria-hidden />
      <div className="container-page relative">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="eyebrow">Product</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-display text-h2 text-ink-900">
              Core features and capabilities
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-lede text-fg-sub">
              Six modules from natural-language intent through ranking, live feedback, and a
              preference graph — plus adapters that keep the intelligence layer independent of any
              single social platform.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid auto-rows-min gap-5 md:grid-cols-6">
          {items.map((it, i) => {
            const Icon = it.icon;
            const Visual = it.Visual;
            return (
              <Reveal key={it.key} delay={i * 0.04} className={it.colClass}>
                <motion.article
                  whileHover={reduce ? undefined : { y: -3 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                  className="surface group flex h-full min-h-[220px] flex-col p-6 transition-colors hover:border-ink-200 sm:p-7"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                      <Icon className="h-5 w-5" aria-hidden />
                    </div>
                    <span className="font-mono text-micro uppercase text-fg-muted">{it.label}</span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-ink-900">
                    {it.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-fg-sub">{it.desc}</p>

                  {Visual && (
                    <div className="mt-auto pt-4">
                      <Visual />
                    </div>
                  )}
                </motion.article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.08}>
          <div className="mt-12">
            <h3 className="text-center font-display text-lg font-bold text-ink-900 sm:text-xl">
              Platform capabilities
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-center text-sm text-fg-sub">
              Intelligence lives in the compiler, graph, and ranker. Adapters connect sources without
              cloning each app.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {[
                ['YouTube', 'Official Data API · current focus'],
                ['Instagram', 'Reels and creators · next adapter'],
                ['Reddit', 'Threads and communities'],
                ['X / Twitter', 'Signal over noise'],
                ['LinkedIn', 'Professional development'],
              ].map(([name, note]) => (
                <div key={name} className="rounded-xl border border-line bg-white px-4 py-3">
                  <div className="text-sm font-semibold text-ink-900">{name}</div>
                  <div className="mt-1 text-xs text-fg-muted">{note}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-y border-line py-5 text-sm text-fg-sub">
            {[
              ['Cheap-first pipeline', '< 5% LLM escalation'],
              ['One intent call', 'per session'],
              ['Official APIs', 'YouTube first, more adapters later'],
              ['Privacy-first', 'export and delete your graph'],
            ].map(([a, b]) => (
              <div key={a} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-500" aria-hidden />
                <span className="font-semibold text-ink-900">{a}</span>
                <span className="text-fg-muted">· {b}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
