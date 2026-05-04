import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'

function FlowDiagram({
  title,
  steps,
  variant,
}: {
  title: string
  steps: { label: string; sub?: string }[]
  variant: 'default' | 'blue'
}) {
  const isBlue = variant === 'blue'
  return (
    <div className={`rounded-2xl border p-5 ${
      isBlue
        ? 'border-blue-500/30 bg-blue-500/5 dark:bg-blue-500/10'
        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50'
    }`}>
      <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold mb-4 ${
        isBlue
          ? 'bg-blue-600 text-white'
          : 'bg-slate-700 dark:bg-slate-600 text-white'
      }`}>
        {title}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {steps.map((step, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className={`px-3 py-2 rounded-xl border text-center shadow-sm ${
              isBlue
                ? 'bg-white dark:bg-slate-800 border-blue-200 dark:border-blue-700'
                : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-600'
            }`}>
              <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">{step.label}</div>
              {step.sub && <div className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{step.sub}</div>}
            </div>
            {i < steps.length - 1 && (
              <svg className={`w-4 h-4 shrink-0 ${isBlue ? 'text-blue-400' : 'text-slate-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Problem() {
  const ref = useScrollReveal()

  return (
    <section id="problem" className="py-24 px-4 bg-white dark:bg-slate-900">
      <div className="max-w-5xl mx-auto">
        <div ref={ref} className="reveal">
          <div className="mb-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-500 dark:text-slate-400 text-xs font-medium mb-4"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              01 · Problem & Motivation
            </motion.div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight mb-4">
              Why KV Cache Transfer Matters
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl leading-relaxed">
              Large language model serving increasingly depends on moving KV cache tensors efficiently.
              CacheGen addresses the systems bottleneck of transferring large KV caches by compressing
              them before transfer and reconstructing them before decode.
            </p>
          </div>

          <div className="space-y-4 mb-10">
            <FlowDiagram
              title="Without CacheGen"
              variant="default"
              steps={[
                { label: 'Long Prompt' },
                { label: 'Prefill', sub: 'expensive' },
                { label: 'Large KV Cache', sub: '~571 MiB' },
                { label: 'Transfer', sub: 'raw bytes' },
                { label: 'Decode' },
                { label: 'First Token', sub: 'TTFT' },
              ]}
            />
            <FlowDiagram
              title="With CacheGen"
              variant="blue"
              steps={[
                { label: 'Long Prompt' },
                { label: 'Prefill' },
                { label: 'Compress KV', sub: 'encode' },
                { label: 'Compact Bitstream', sub: '~174 MiB' },
                { label: 'Reconstruct KV', sub: 'decode' },
                { label: 'Decode' },
                { label: 'First Token', sub: 'TTFT' },
              ]}
            />
          </div>

          {/* Core equation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-2xl border-2 border-blue-500/40 dark:border-blue-500/30 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-violet-600/10 to-cyan-600/10 dark:from-blue-600/20 dark:via-violet-600/20 dark:to-cyan-600/20" />
            <div className="relative p-8 text-center">
              <p className="text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-widest mb-4">The Core Condition</p>
              <div className="font-mono text-xl sm:text-3xl font-bold text-slate-800 dark:text-white mb-3">
                transfer_time_saved{' '}
                <span className="gradient-text text-4xl">&gt;</span>{' '}
                reconstruction_overhead
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-sm max-w-lg mx-auto">
                CacheGen only helps when the time saved by transferring fewer bytes exceeds the cost of
                encoding and decoding the compressed representation.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
