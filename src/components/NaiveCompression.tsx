import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'

const columns = [
  {
    title: 'FP16 → FP8 / INT8 Quantization',
    emoji: '⚡',
    verdict: 'Partial',
    verdictColor: 'amber',
    pros: ['Reduces tensor size 2×'],
    cons: [
      'Attention is sensitive to KV perturbations',
      'Errors accumulate over long contexts',
      'Not designed for transfer optimization',
    ],
  },
  {
    title: 'Generic Tensor Compression',
    emoji: '📦',
    verdict: 'Risky',
    verdictColor: 'orange',
    pros: ['May reduce byte count'],
    cons: [
      'Decompression on critical path can worsen TTFT',
      'Not KV-structure-aware',
      'Overhead not accounted for in naive benchmarks',
    ],
  },
  {
    title: 'CacheGen',
    emoji: '✦',
    verdict: 'Conditional',
    verdictColor: 'blue',
    pros: [
      'Specialized for KV cache structure',
      'Targets transfer bottlenecks explicitly',
      'Structured encode/decode pipeline',
    ],
    cons: ['Only helps when transfer savings exceed reconstruction cost'],
  },
]

const verdictStyles: Record<string, { badge: string; glow: string; border: string }> = {
  amber: { badge: 'bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300', glow: '', border: 'border-amber-200 dark:border-amber-500/30' },
  orange: { badge: 'bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300', glow: '', border: 'border-orange-200 dark:border-orange-500/30' },
  blue: { badge: 'bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300', glow: 'hover:shadow-blue-500/20 dark:hover:shadow-blue-500/20', border: 'border-blue-300 dark:border-blue-500/40' },
}

export default function NaiveCompression() {
  const ref = useScrollReveal()

  return (
    <section id="naive-compression" className="py-24 px-4 bg-white dark:bg-slate-900">
      <div className="max-w-5xl mx-auto">
        <div ref={ref} className="reveal">
          <div className="mb-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-500 dark:text-slate-400 text-xs font-medium mb-4"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
              03 · Approach Comparison
            </motion.div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight mb-4">
              Why Naive Compression Is Not Enough
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl leading-relaxed">
              Not all compression strategies are equal when applied to KV caches on the serving critical path.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {columns.map((col, i) => {
              const s = verdictStyles[col.verdictColor]
              return (
                <motion.div
                  key={col.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ y: -4 }}
                  className={`rounded-2xl border ${s.border} bg-white dark:bg-slate-900 shadow-sm hover:shadow-xl ${s.glow} transition-all duration-300 overflow-hidden card-hover`}
                >
                  <div className={`px-5 py-4 border-b ${s.border} bg-slate-50 dark:bg-slate-800/50`}>
                    <div className="text-3xl mb-2">{col.emoji}</div>
                    <h3 className="font-semibold text-slate-800 dark:text-white text-sm leading-snug mb-2">{col.title}</h3>
                    <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold ${s.badge}`}>
                      {col.verdict}
                    </span>
                  </div>
                  <div className="px-5 py-4 space-y-4">
                    {col.pros.length > 0 && (
                      <div>
                        <div className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">Advantages</div>
                        <ul className="space-y-1.5">
                          {col.pros.map((p, j) => (
                            <li key={j} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
                              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-400 shrink-0" />
                              {p}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    <div>
                      <div className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">Limitations</div>
                      <ul className="space-y-1.5">
                        {col.cons.map((c, j) => (
                          <li key={j} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-400 shrink-0" />
                            {c}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
