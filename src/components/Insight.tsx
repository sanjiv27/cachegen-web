import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'

const cards = [
  {
    num: '01', emoji: '💻',
    title: 'Single-Node Colab Setup',
    desc: 'Our environment did not fully reproduce the distributed KV-transfer bottleneck where CacheGen is expected to help most. In a true disaggregated prefill/decode setup with slow inter-node links, transfer cost would dominate.',
    color: 'blue',
  },
  {
    num: '02', emoji: '⚡',
    title: 'High Bandwidth Effect',
    desc: 'At high bandwidth (3 Gbps), there is less transfer latency to save, so reconstruction overhead becomes more visible. CacheGen is most beneficial at low bandwidth where transfer is the dominant cost.',
    color: 'amber',
  },
  {
    num: '03', emoji: '⚙️',
    title: 'vLLM Integration Complexity',
    desc: 'Real serving systems involve scheduling, memory layout, and decode-path overhead. A correct codec does not automatically yield lower TTFT — the integration must be carefully optimized.',
    color: 'violet',
  },
]

const colorMap: Record<string, { bg: string; border: string; num: string }> = {
  blue:   { bg: 'bg-blue-50 dark:bg-blue-500/10',   border: 'border-blue-200 dark:border-blue-500/30',   num: 'text-blue-200 dark:text-blue-800' },
  amber:  { bg: 'bg-amber-50 dark:bg-amber-500/10',  border: 'border-amber-200 dark:border-amber-500/30',  num: 'text-amber-200 dark:text-amber-800' },
  violet: { bg: 'bg-violet-50 dark:bg-violet-500/10', border: 'border-violet-200 dark:border-violet-500/30', num: 'text-violet-200 dark:text-violet-800' },
}

export default function Insight() {
  const ref = useScrollReveal()

  return (
    <section id="insight" className="py-24 px-4 bg-white dark:bg-slate-900">
      <div className="max-w-5xl mx-auto">
        <div ref={ref} className="reveal">
          <div className="mb-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-500 dark:text-slate-400 text-xs font-medium mb-4"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-violet-500" />
              09 · Interpretation
            </motion.div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight mb-4">
              Key Systems Lessons
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl leading-relaxed">
              Three important insights about when and why CacheGen-style compression does or does not improve serving latency.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5 mb-10">
            {cards.map((card, i) => {
              const c = colorMap[card.color]
              return (
                <motion.div
                  key={card.num}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ y: -4 }}
                  className={`relative rounded-2xl border ${c.border} ${c.bg} p-5 hover:shadow-lg transition-all duration-300 overflow-hidden`}
                >
                  <div className={`absolute top-3 right-4 text-6xl font-black ${c.num} select-none pointer-events-none`}>
                    {card.num}
                  </div>
                  <div className="text-3xl mb-3">{card.emoji}</div>
                  <h3 className="font-semibold text-slate-800 dark:text-white text-sm mb-2">{card.title}</h3>
                  <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{card.desc}</p>
                </motion.div>
              )
            })}
          </div>

          {/* Final takeaway */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-2xl overflow-hidden"
          >
            {/* Animated gradient border */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 opacity-80 dark:opacity-60 rounded-2xl" style={{ padding: '2px' }} />
            <div className="relative bg-slate-900 dark:bg-slate-950 rounded-2xl p-8 text-center m-[2px]">
              <div className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-4">Final Takeaway</div>
              <p className="text-white text-2xl sm:text-3xl font-bold leading-snug max-w-2xl mx-auto mb-2">
                Compression is not automatically better.
              </p>
              <p className="text-slate-400 text-lg max-w-xl mx-auto mb-6">
                It depends entirely on where the real bottleneck is.
              </p>
              <div className="flex flex-wrap justify-center gap-3 text-sm">
                {[
                  { dot: 'bg-green-400', text: 'Codec correctness: verified' },
                  { dot: 'bg-red-400',   text: 'TTFT improvement: not observed' },
                  { dot: 'bg-amber-400', text: 'Root cause: reconstruction overhead' },
                ].map(b => (
                  <div key={b.text} className="flex items-center gap-2 px-3 py-1.5 bg-slate-800 rounded-lg text-slate-300">
                    <span className={`w-2 h-2 rounded-full ${b.dot}`} />
                    {b.text}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
