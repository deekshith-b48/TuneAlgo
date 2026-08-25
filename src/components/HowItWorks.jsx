import Reveal from './Reveal';
import {
  MessageSquareText,
  Cpu,
  Database,
  Filter,
  Gauge,
  RefreshCcw,
  PieChart,
  ArrowRight,
} from 'lucide-react';

const journey = [
  {
    n: '01',
    title: 'State an intent',
    desc: 'Describe the next session in natural language: time budget, topic, difficulty, style, and what to avoid. No filter panels required.',
  },
  {
    n: '02',
    title: 'Compile a session policy',
    desc: 'A single LLM call turns that sentence into a structured policy — goal, topics, duration, difficulty, style tags, and exclusions.',
  },
  {
    n: '03',
    title: 'Retrieve and rank',
    desc: 'Platform adapters fetch candidates. A cheap-first pipeline scores quality, then the ranking engine weighs seven signals against the policy.',
  },
  {
    n: '04',
    title: 'Tune in real time',
    desc: 'Watch with a visible timer. Feedback like “more like this” or “harder” updates ranking immediately and writes into the preference graph.',
  },
  {
    n: '05',
    title: 'See alignment',
    desc: 'When the session ends, TuneAlgo reports minutes on-goal versus off-topic and an Intent-Aligned Consumption Rate for that window of time.',
  },
];

const pipeline = [
  { Icon: MessageSquareText, title: 'Natural language', detail: 'Session prompt in plain English' },
  { Icon: Cpu, title: 'Intent compiler', detail: 'One LLM call → JSON policy' },
  { Icon: Database, title: 'Adapters', detail: 'Official APIs, not scrapers' },
  { Icon: Filter, title: 'Cheap-first filter', detail: '< 5% LLM escalation' },
  { Icon: Gauge, title: 'Ranking engine', detail: 'Intent, quality, pref, fit' },
  { Icon: RefreshCcw, title: 'Preference graph', detail: 'Signals persist across sessions' },
  { Icon: PieChart, title: 'Alignment summary', detail: 'Minutes aligned ÷ total' },
];

export default function HowItWorks() {
  return (
    <section id="how" className="section">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="eyebrow">How it works</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-display text-h2 text-ink-900">
              From a sentence to a measurable session
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-lede text-fg-sub">
              TuneAlgo is a recommendation intelligence layer: it compiles intent, retrieves
              candidates through adapters, ranks them against an explicit policy, and accounts for
              how the session actually went.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-5">
          {journey.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.04}>
              <article className="surface flex h-full flex-col p-5 sm:p-6">
                <span className="font-mono text-micro uppercase text-brand-600">Step {s.n}</span>
                <h3 className="mt-3 font-display text-lg font-bold tracking-tight text-ink-900">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-sub">{s.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.08}>
          <div className="mt-16">
            <h3 className="font-display text-xl font-bold tracking-tight text-ink-900 sm:text-2xl">
              Technical path
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-fg-sub sm:text-base">
              The core is platform-agnostic. Only adapters change when a source is added. Ranking
              formula: Intent + Quality + Preference + Difficulty + Freshness − Distraction.
            </p>
            <div className="mt-8 overflow-x-auto scrollbar-none">
              <ol className="flex min-w-[720px] items-stretch gap-3 sm:min-w-0 sm:flex-wrap lg:flex-nowrap">
                {pipeline.map(({ Icon, title, detail }, i) => (
                  <li key={title} className="flex flex-1 items-stretch gap-3">
                    <div className="flex min-w-[9.5rem] flex-1 flex-col rounded-xl border border-line bg-white p-4">
                      <Icon className="h-4 w-4 text-brand-600" aria-hidden />
                      <span className="mt-3 text-sm font-semibold text-ink-900">{title}</span>
                      <span className="mt-1 text-xs text-fg-muted">{detail}</span>
                    </div>
                    {i < pipeline.length - 1 && (
                      <ArrowRight
                        className="mt-8 hidden h-4 w-4 flex-shrink-0 text-fg-faint lg:block"
                        aria-hidden
                      />
                    )}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="surface mt-12 p-6 sm:p-8">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <div>
                <div className="font-mono text-micro uppercase text-brand-600">
                  Example session policy
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink-900">
                  One prompt, one compiled contract
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-fg-sub sm:text-base">
                  “I have 30 minutes to learn AI agents at an intermediate level, practical
                  explanations, recent information, no entertainment.” becomes a ranking contract
                  the rest of the stack must honor.
                </p>
              </div>
              <div className="code-box">
                <div className="mb-3 font-mono text-[10px] font-bold uppercase tracking-widest text-teal-300">
                  session_policy.json
                </div>
                <div className="space-y-1.5 text-xs sm:text-sm">
                  {[
                    ['goal', '"AI Agents"'],
                    ['duration', '30'],
                    ['difficulty', '"intermediate"'],
                    ['style', '["practical","recent"]'],
                    ['avoid', '["entertainment"]'],
                  ].map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[6.5rem,1fr] gap-2">
                      <span className="font-mono text-ink-500">{k}</span>
                      <span className="font-mono text-ink-100">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
