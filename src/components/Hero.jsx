import { ArrowRight, Clock, Target, TrendingUp } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { staggerContainer, staggerItem } from './Reveal';

function HeroVisual() {
  const reduce = useReducedMotion();

  return (
    <div className="relative h-full min-h-[420px] w-full overflow-hidden bg-ink-950 text-fg-inverse sm:min-h-[520px] lg:min-h-full">
      <div className="absolute inset-0 bg-mesh-hero opacity-80" aria-hidden />
      <div className="absolute inset-0 grid-lines opacity-40" aria-hidden />
      <div
        className="absolute -right-24 top-16 h-72 w-72 rounded-full bg-brand-500/25 blur-3xl"
        aria-hidden
      />
      <div
        className="absolute -left-16 bottom-10 h-64 w-64 rounded-full bg-teal-500/20 blur-3xl"
        aria-hidden
      />

      <div className="relative flex h-full flex-col justify-between p-6 sm:p-8 lg:p-10">
        <div className="flex items-center justify-between">
          <span className="font-mono text-micro uppercase text-ink-300">session.tunealgo</span>
          <span className="font-mono text-xs text-teal-300">live</span>
        </div>

        <div className="mt-8 max-w-xl">
          <p className="font-mono text-micro uppercase tracking-[0.14em] text-brand-300">
            What do you want right now?
          </p>
          <motion.p
            className="mt-3 font-mono text-sm leading-relaxed text-ink-100 sm:text-base"
            initial={reduce ? false : 'hidden'}
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.012, delayChildren: 0.35 } },
            }}
          >
            {Array.from(
              'I have 30 minutes. I want intermediate AI agents content, practical explanations, recent information, and no entertainment.',
            ).map((c, i) => (
              <motion.span
                key={i}
                variants={{
                  hidden: { opacity: 0 },
                  visible: { opacity: 1 },
                }}
              >
                {c}
              </motion.span>
            ))}
            <span
              className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 bg-teal-400 animate-caret-blink"
              aria-hidden
            />
          </motion.p>
        </div>

        <div className="mt-8 grid grid-cols-3 gap-3">
          {[
            { Icon: Clock, label: 'Timer', value: '24:18', tone: 'text-teal-300' },
            { Icon: Target, label: 'Goal', value: 'AI Agents', tone: 'text-white' },
            { Icon: TrendingUp, label: 'Aligned', value: '87%', tone: 'text-teal-300' },
          ].map(({ Icon, label, value, tone }) => (
            <div
              key={label}
              className="rounded-xl border border-white/10 bg-white/[0.04] p-3 backdrop-blur-sm"
            >
              <div className="flex items-center gap-1.5 text-xs font-medium text-ink-300">
                <Icon className="h-3.5 w-3.5" aria-hidden />
                {label}
              </div>
              <div className={`mt-1 font-mono text-base font-semibold sm:text-lg ${tone}`}>
                {value}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full bg-signal-line"
            initial={reduce ? { width: '87%' } : { width: '0%' }}
            animate={{ width: '87%' }}
            transition={{ delay: 0.9, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>

        <ul className="mt-6 space-y-2.5">
          {[
            { title: 'Building Production AI Agents — Step-by-Step', meta: 'Fireship · 22m', match: '92%' },
            { title: 'Agentic Patterns: Routing, Memory & Tools', meta: 'DeepLearning.AI · 28m', match: '88%' },
            { title: 'From LangChain to Production: Lessons', meta: 'Simon Willison · 34m', match: '81%' },
          ].map((v, i) => (
            <motion.li
              key={v.title}
              initial={reduce ? false : { opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.1 + i * 0.12, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3"
            >
              <div className="relative h-12 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-signal-line">
                <div className="absolute inset-0 flex items-center justify-center font-mono text-xs font-semibold text-white/90">
                  {12 + i}:{40 + i}
                </div>
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-semibold text-white">{v.title}</div>
                <div className="truncate text-xs text-ink-300">{v.meta}</div>
              </div>
              <span className="font-mono text-xs font-semibold text-teal-300">{v.match}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section id="top" className="relative overflow-hidden pt-16 sm:pt-20">
      <div className="absolute inset-0 atmosphere" aria-hidden />
      <div className="absolute inset-0 noise-overlay opacity-60" aria-hidden />

      <div className="relative grid min-h-[calc(100svh-4rem)] lg:grid-cols-2">
        <motion.div
          className="container-page flex flex-col justify-center py-14 sm:py-20 lg:max-w-none lg:pl-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))] lg:pr-10"
          variants={reduce ? undefined : staggerContainer}
          initial={reduce ? false : 'hidden'}
          animate="show"
        >
          <motion.p
            variants={staggerItem}
            className="font-display text-5xl font-extrabold tracking-tightest text-ink-900 sm:text-6xl lg:text-7xl"
          >
            TuneAlgo
          </motion.p>

          <motion.h1
            variants={staggerItem}
            className="mt-5 max-w-xl font-display text-h2 text-ink-900"
          >
            Your personal algorithm for social media
          </motion.h1>

          <motion.p variants={staggerItem} className="mt-5 max-w-md text-lede text-fg-sub">
            Tell us what you want right now — get content that matches your goals, not the feed.
          </motion.p>

          <motion.div
            variants={staggerItem}
            className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center"
          >
            <motion.a
              href="#product"
              className="btn-accent group"
              whileHover={reduce ? undefined : { scale: 1.02 }}
              whileTap={reduce ? undefined : { scale: 0.98 }}
            >
              Explore the product
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </motion.a>
            <a
              href="#how"
              className="inline-flex items-center justify-center gap-2 px-2 py-3.5 text-sm font-semibold text-fg-sub transition-colors hover:text-ink-900"
            >
              See how it works
              <span aria-hidden>↓</span>
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="relative lg:min-h-[calc(100svh-4.5rem)]"
          initial={reduce ? false : { opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  );
}
