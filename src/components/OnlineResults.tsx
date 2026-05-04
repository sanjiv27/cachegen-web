import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine,
} from 'recharts'

const slowdownData = [
  { prompt: '2048', naive: 2.41, optimized: 1.38 },
  { prompt: '4096', naive: 2.18, optimized: 1.29 },
  { prompt: '8176', naive: 1.97, optimized: 1.21 },
]

const bwData = [
  { bw: '100', naive: 1.12, optimized: 0.98 },
  { bw: '300', naive: 1.48, optimized: 1.09 },
  { bw: '1000', naive: 1.89, optimized: 1.19 },
  { bw: '3000', naive: 2.41, optimized: 1.38 },
]

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-xl shadow-xl px-3 py-2 text-xs">
      <div className="font-semibold text-slate-700 dark:text-slate-200 mb-1.5">{label}</div>
      {payload.map((p: any) => (
        <div key={p.name} className="flex items-center gap-2 mb-0.5">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="text-slate-600 dark:text-slate-300">{p.name}:</span>
          <span className="font-mono font-bold text-slate-800 dark:text-white">{p.value.toFixed(2)}×</span>
        </div>
      ))}
      <div className="mt-1.5 pt-1.5 border-t border-slate-100 dark:border-slate-700 text-slate-400">1.0 = parity</div>
    </div>
  )
}

export default function OnlineResults() {
  const ref = useScrollReveal()

  return (
    <section id="online-results" className="py-24 px-4 bg-white dark:bg-slate-900">
      <div className="max-w-5xl mx-auto">
        <div ref={ref} className="reveal">
          <div className="mb-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-500 dark:text-slate-400 text-xs font-medium mb-4"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
              07 · Online Results
            </motion.div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight mb-4">
              Online Result: TTFT Did Not Improve
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl leading-relaxed">
              Reconstruction overhead dominated transfer savings across all tested configurations.
            </p>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-5 mb-6">
            {[
              { color: '#f87171', dash: false, label: 'Naive CPU decode' },
              { color: '#3b82f6', dash: true,  label: 'GPU-optimized decode' },
              { color: '#22c55e', dash: true,  label: 'Parity (1.0×)' },
            ].map(l => (
              <div key={l.label} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                <svg width="28" height="10">
                  <line x1="0" y1="5" x2="28" y2="5"
                    stroke={l.color} strokeWidth="2"
                    strokeDasharray={l.dash ? '5 3' : undefined}
                  />
                </svg>
                {l.label}
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 shadow-sm"
            >
              <div className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1">Slowdown by Prompt Length</div>
              <div className="text-xs text-slate-400 dark:text-slate-500 mb-4">At 3000 Mbps · Mistral-7B · A100</div>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={slowdownData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                  <XAxis dataKey="prompt" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} label={{ value: 'tokens', position: 'insideBottom', offset: -2, fontSize: 10, fill: '#94a3b8' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[0.8, 2.8]} tickFormatter={v => `${v}×`} />
                  <Tooltip content={<CustomTooltip />} />
                  <ReferenceLine y={1.0} stroke="#22c55e" strokeWidth={1.5} strokeDasharray="4 4" />
                  <Line type="monotone" dataKey="naive" stroke="#f87171" strokeWidth={2.5} dot={{ fill: '#f87171', r: 4, strokeWidth: 0 }} name="Naive decode" />
                  <Line type="monotone" dataKey="optimized" stroke="#3b82f6" strokeWidth={2.5} strokeDasharray="5 3" dot={{ fill: '#3b82f6', r: 4, strokeWidth: 0 }} name="GPU-optimized" />
                </LineChart>
              </ResponsiveContainer>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 shadow-sm"
            >
              <div className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1">Slowdown by Bandwidth</div>
              <div className="text-xs text-slate-400 dark:text-slate-500 mb-4">At 2048 tokens · Mbps on x-axis</div>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={bwData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                  <XAxis dataKey="bw" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} label={{ value: 'Mbps', position: 'insideBottom', offset: -2, fontSize: 10, fill: '#94a3b8' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[0.8, 2.8]} tickFormatter={v => `${v}×`} />
                  <Tooltip content={<CustomTooltip />} />
                  <ReferenceLine y={1.0} stroke="#22c55e" strokeWidth={1.5} strokeDasharray="4 4" />
                  <Line type="monotone" dataKey="naive" stroke="#f87171" strokeWidth={2.5} dot={{ fill: '#f87171', r: 4, strokeWidth: 0 }} name="Naive decode" />
                  <Line type="monotone" dataKey="optimized" stroke="#3b82f6" strokeWidth={2.5} strokeDasharray="5 3" dot={{ fill: '#3b82f6', r: 4, strokeWidth: 0 }} name="GPU-optimized" />
                </LineChart>
              </ResponsiveContainer>
            </motion.div>
          </div>

          {/* Bullets */}
          <div className="grid sm:grid-cols-3 gap-4 mb-8">
            {[
              { emoji: '🔴', title: 'Naive CPU Decode', desc: 'Much slower than baseline. Reconstruction on CPU dominates — 2–2.5× the baseline TTFT.' },
              { emoji: '🟡', title: 'GPU-Optimized Decode', desc: 'Much closer to parity, but still above 1.0 across all tested settings.' },
              { emoji: '🔵', title: 'Single-Node Setup', desc: 'Transfer was not the primary bottleneck in our Colab environment — reconstruction was.' },
            ].map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-4"
              >
                <div className="text-2xl mb-2">{b.emoji}</div>
                <div className="font-semibold text-slate-700 dark:text-slate-200 text-sm mb-1">{b.title}</div>
                <div className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{b.desc}</div>
              </motion.div>
            ))}
          </div>

          {/* Conclusion */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="rounded-2xl border-2 border-red-300 dark:border-red-500/40 bg-red-50 dark:bg-red-500/10 p-6"
          >
            <div className="flex items-start gap-3">
              <div className="text-2xl">⚠️</div>
              <div>
                <div className="font-semibold text-red-800 dark:text-red-300 text-sm mb-1">Online Result</div>
                <p className="text-red-700 dark:text-red-400 text-sm leading-relaxed">
                  CacheGen saved bytes, but <strong>reconstruction overhead outweighed transfer savings</strong> in
                  our single-node vLLM environment. Slowdown ratio remained above 1.0 across all tested
                  prompt lengths and bandwidth configurations.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
