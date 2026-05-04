import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'

const encodeSteps = [
  { num: '01', label: 'Raw KV Cache', desc: 'Full-precision tensors after prefill', emoji: '🗄️' },
  { num: '02', label: 'Chunk',        desc: 'Split into fixed-size chunks',         emoji: '✂️' },
  { num: '03', label: 'Quantize',     desc: 'INT8 with per-chunk scale factors',    emoji: '🔢' },
  { num: '04', label: 'Delta Encode', desc: 'Encode differences between values',    emoji: '📉' },
  { num: '05', label: 'Entropy Compress', desc: 'Zstandard coding',                emoji: '🗜️' },
  { num: '06', label: 'Bitstream',    desc: '3.29× smaller payload',               emoji: '⚡', highlight: true },
]

const decodeSteps = [
  'Compact Bitstream',
  'Entropy Decompress',
  'Delta Decode',
  'Dequantize',
  'Reconstructed KV',
]

export default function WhatCacheGenDoes() {
  const ref = useScrollReveal()

  return (
    <section id="what-cachegen-does" className="py-24 px-4 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-5xl mx-auto">
        <div ref={ref} className="reveal">
          <div className="mb-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-slate-200 dark:bg-slate-800 rounded-full text-slate-500 dark:text-slate-400 text-xs font-medium mb-4"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-violet-500" />
              04 · System Design
            </motion.div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight mb-4">
              What CacheGen Does
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl leading-relaxed">
              A structured encode/decode pipeline to reduce KV payload size while preserving model quality.
            </p>
          </div>

          {/* Encode pipeline */}
          <div className="mb-6">
            <div className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-4">
              Encode Path
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {encodeSteps.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className={`relative rounded-2xl border p-4 text-center transition-all duration-200 cursor-default ${
                    step.highlight
                      ? 'border-blue-400/50 dark:border-blue-500/50 bg-gradient-to-b from-blue-50 to-blue-100/50 dark:from-blue-500/20 dark:to-blue-600/10 shadow-md shadow-blue-500/10'
                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-blue-300 dark:hover:border-blue-600 hover:shadow-md'
                  }`}
                >
                  <div className="text-2xl mb-2">{step.emoji}</div>
                  <div className="text-xs font-mono text-slate-400 dark:text-slate-500 mb-1">{step.num}</div>
                  <div className={`text-xs font-semibold mb-1 ${step.highlight ? 'text-blue-700 dark:text-blue-300' : 'text-slate-700 dark:text-slate-200'}`}>
                    {step.label}
                  </div>
                  <div className="text-xs text-slate-400 dark:text-slate-500 leading-snug hidden sm:block">{step.desc}</div>
                  {step.highlight && (
                    <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-blue-500 animate-ping opacity-60" />
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Decode pipeline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 shadow-sm"
          >
            <div className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-4">
              Decode Path — runs on the critical serving path
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {decodeSteps.map((step, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className={`px-3 py-2 rounded-xl text-xs font-medium border transition-colors ${
                    i === 0
                      ? 'bg-blue-50 dark:bg-blue-500/15 border-blue-200 dark:border-blue-500/40 text-blue-700 dark:text-blue-300'
                      : i === decodeSteps.length - 1
                      ? 'bg-green-50 dark:bg-green-500/15 border-green-200 dark:border-green-500/40 text-green-700 dark:text-green-300'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300'
                  }`}>
                    {step}
                  </div>
                  {i < decodeSteps.length - 1 && (
                    <svg className="w-4 h-4 text-slate-300 dark:text-slate-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  )}
                </div>
              ))}
            </div>
            <p className="text-slate-400 dark:text-slate-500 text-xs mt-4">
              ⚠️ Decode latency adds directly to TTFT — this is where overhead can dominate in high-bandwidth environments.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
