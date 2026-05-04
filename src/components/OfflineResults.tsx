import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell,
} from 'recharts'

function StatCard({
  label, value, sub, color, emoji, delay,
}: {
  label: string; value: string; sub: string; color: string; emoji: string; delay: number
}) {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect() } }, { threshold: 0.3 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const colorMap: Record<string, { bg: string; border: string; icon: string; text: string }> = {
    blue:   { bg: 'bg-blue-50 dark:bg-blue-500/10',   border: 'border-blue-200 dark:border-blue-500/30',   icon: 'bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400',   text: 'text-blue-700 dark:text-blue-300' },
    indigo: { bg: 'bg-indigo-50 dark:bg-indigo-500/10', border: 'border-indigo-200 dark:border-indigo-500/30', icon: 'bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400', text: 'text-indigo-700 dark:text-indigo-300' },
    green:  { bg: 'bg-green-50 dark:bg-green-500/10',  border: 'border-green-200 dark:border-green-500/30',  icon: 'bg-green-100 dark:bg-green-500/20 text-green-600 dark:text-green-400',  text: 'text-green-700 dark:text-green-300' },
  }
  const c = colorMap[color]

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -4 }}
      className={`rounded-2xl border ${c.border} ${c.bg} p-5 shadow-sm hover:shadow-lg transition-all duration-300`}
    >
      <div className={`w-10 h-10 rounded-xl ${c.icon} flex items-center justify-center text-xl mb-3`}>{emoji}</div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={visible ? { opacity: 1 } : {}}
        transition={{ duration: 0.3, delay: 0.1 }}
        className={`text-3xl font-bold font-mono mb-1 ${c.text}`}
      >
        {value}
      </motion.div>
      <div className="text-xs font-semibold text-slate-600 dark:text-slate-300 mb-0.5">{label}</div>
      <div className="text-xs text-slate-400 dark:text-slate-500 font-mono">{sub}</div>
    </motion.div>
  )
}

const sizeData = [
  { name: 'Raw KV', size: 571.5 },
  { name: 'CacheGen', size: 173.7 },
]
const pplData = [
  { name: 'Baseline', ppl: 33.028 },
  { name: 'CacheGen', ppl: 33.022 },
]

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-xl shadow-xl px-3 py-2 text-xs">
      <div className="font-semibold text-slate-700 dark:text-slate-200 mb-1">{label}</div>
      {payload.map((p: any) => (
        <div key={p.name} className="text-slate-600 dark:text-slate-300">
          {p.name}: <span className="font-mono font-bold">{p.value}</span>
        </div>
      ))}
    </div>
  )
}

export default function OfflineResults() {
  const ref = useScrollReveal()

  return (
    <section id="offline-results" className="py-24 px-4 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-5xl mx-auto">
        <div ref={ref} className="reveal">
          <div className="mb-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-slate-200 dark:bg-slate-800 rounded-full text-slate-500 dark:text-slate-400 text-xs font-medium mb-4"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
              06 · Offline Results
            </motion.div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight mb-4">
              Offline Claim Verified ✓
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl leading-relaxed">
              Strong compression with near-zero quality degradation on the tested workload.
            </p>
          </div>

          {/* Stat cards */}
          <div className="grid sm:grid-cols-3 gap-4 mb-10">
            <StatCard label="Compression Ratio"  value="3.29×"    sub="599 MiB → 174 MiB"       color="blue"   emoji="🗜️" delay={0} />
            <StatCard label="Payload Reduction"  value="397.8 MiB" sub="571.5 MiB → 173.7 MiB"  color="indigo" emoji="📦" delay={0.1} />
            <StatCard label="Perplexity Delta"   value="−0.019%"  sub="33.028 → 33.022"          color="green"  emoji="✅" delay={0.2} />
          </div>

          {/* Charts */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 shadow-sm"
            >
              <div className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1">KV Payload Size (MiB)</div>
              <div className="text-xs text-slate-400 dark:text-slate-500 mb-4">Raw tensor vs CacheGen compressed</div>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={sizeData} barSize={52}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148,163,184,0.2)" />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} unit=" MiB" />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="size" radius={[8, 8, 0, 0]} name="Size (MiB)">
                    <Cell fill="#94a3b8" />
                    <Cell fill="#3b82f6" />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 shadow-sm"
            >
              <div className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1">Perplexity (WikiText-2)</div>
              <div className="text-xs text-slate-400 dark:text-slate-500 mb-4">Baseline vs decoded KV — lower is better</div>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={pplData} barSize={52}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148,163,184,0.2)" />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[32.9, 33.1]} tickFormatter={v => v.toFixed(2)} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="ppl" radius={[8, 8, 0, 0]} name="Perplexity">
                    <Cell fill="#94a3b8" />
                    <Cell fill="#3b82f6" />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </motion.div>
          </div>

          {/* Interpretation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-green-300 dark:border-green-500/30 bg-green-50 dark:bg-green-500/10 p-5"
          >
            <div className="flex items-start gap-3">
              <div className="text-2xl">✅</div>
              <div>
                <div className="font-semibold text-green-800 dark:text-green-300 text-sm mb-1">Offline Claim Verified</div>
                <p className="text-green-700 dark:text-green-400 text-sm leading-relaxed">
                  Our CacheGen-style encode/decode pipeline achieved a <strong>3.29× compression ratio</strong> with
                  a perplexity delta of only <strong>−0.019%</strong> — effectively lossless for the tested workload.
                  The codec is correct and the compression is real.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
