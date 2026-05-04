import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { useScrollReveal } from '../hooks/useScrollReveal'

interface SimParams {
  rawKvMib: number
  compressionRatio: number
  bandwidthMbps: number
  reconstructionMs: number
  baselineOverheadMs: number
}

function compute(p: SimParams) {
  const rawBits          = p.rawKvMib * 1024 * 1024 * 8
  const compressedMib    = p.rawKvMib / p.compressionRatio
  const compressedBits   = compressedMib * 1024 * 1024 * 8
  const rawTransferMs    = (rawBits / (p.bandwidthMbps * 1_000_000)) * 1000
  const compTransferMs   = (compressedBits / (p.bandwidthMbps * 1_000_000)) * 1000
  const transferSavedMs  = rawTransferMs - compTransferMs
  const helps            = transferSavedMs > p.reconstructionMs
  return { rawTransferMs, compressedMib, compTransferMs, transferSavedMs, helps }
}

function Slider({ label, value, min, max, step, unit, onChange }: {
  label: string; value: number; min: number; max: number; step: number; unit: string
  onChange: (v: number) => void
}) {
  const pct = ((value - min) / (max - min)) * 100
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{label}</label>
        <span className="text-sm font-mono font-bold text-blue-600 dark:text-blue-400 tabular-nums">
          {value.toLocaleString()} <span className="text-xs font-normal text-slate-400">{unit}</span>
        </span>
      </div>
      <div className="relative">
        <input
          type="range" min={min} max={max} step={step} value={value}
          onChange={e => onChange(Number(e.target.value))}
          style={{ background: `linear-gradient(to right, #3b82f6 ${pct}%, #e2e8f0 ${pct}%)` }}
          className="w-full h-1.5 rounded-full appearance-none cursor-pointer dark:[background:linear-gradient(to_right,#3b82f6_var(--pct),#334155_var(--pct))]"
        />
      </div>
      <div className="flex justify-between text-xs text-slate-400 dark:text-slate-600">
        <span>{min.toLocaleString()}</span><span>{max.toLocaleString()}</span>
      </div>
    </div>
  )
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-xl shadow-xl px-3 py-2 text-xs">
      <div className="font-semibold text-slate-700 dark:text-slate-200 mb-1">{label}</div>
      {payload.map((p: any) => (
        <div key={p.name} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-sm" style={{ background: p.fill }} />
          <span className="text-slate-600 dark:text-slate-300">{p.name}:</span>
          <span className="font-mono font-bold">{p.value.toFixed(0)} ms</span>
        </div>
      ))}
    </div>
  )
}

export default function Simulator() {
  const ref = useScrollReveal()
  const [params, setParams] = useState<SimParams>({
    rawKvMib: 571.5, compressionRatio: 3.29, bandwidthMbps: 3000,
    reconstructionMs: 1200, baselineOverheadMs: 0,
  })
  const r = useMemo(() => compute(params), [params])
  const set = (k: keyof SimParams) => (v: number) => setParams(p => ({ ...p, [k]: v }))

  const chartData = [
    { name: 'Baseline', transfer: +r.rawTransferMs.toFixed(1), overhead: +params.baselineOverheadMs.toFixed(1) },
    { name: 'CacheGen', transfer: +r.compTransferMs.toFixed(1), overhead: +params.reconstructionMs.toFixed(1) },
  ]

  return (
    <section id="simulator" className="py-24 px-4 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-6xl mx-auto">
        <div ref={ref} className="reveal">
          <div className="mb-10">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 dark:bg-blue-500/20 rounded-full text-blue-600 dark:text-blue-400 text-xs font-medium mb-4"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
              08 · Interactive Tool
            </motion.div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight mb-4">
              CacheGen Bottleneck Simulator
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl leading-relaxed">
              Adjust parameters to understand when CacheGen helps vs hurts.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Inputs */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm p-6 space-y-6"
            >
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <div className="text-sm font-semibold text-slate-700 dark:text-slate-200">Parameters</div>
                <button
                  onClick={() => setParams({ rawKvMib: 571.5, compressionRatio: 3.29, bandwidthMbps: 3000, reconstructionMs: 1200, baselineOverheadMs: 0 })}
                  className="text-xs text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Reset defaults
                </button>
              </div>
              <Slider label="Raw KV Size"              value={params.rawKvMib}          min={50}   max={2000}  step={10}  unit="MiB"  onChange={set('rawKvMib')} />
              <Slider label="Compression Ratio"        value={params.compressionRatio}  min={1.1}  max={8}     step={0.1} unit="×"    onChange={set('compressionRatio')} />
              <Slider label="Network Bandwidth"        value={params.bandwidthMbps}     min={100}  max={10000} step={100} unit="Mbps" onChange={set('bandwidthMbps')} />
              <Slider label="Reconstruction Overhead"  value={params.reconstructionMs}  min={0}    max={5000}  step={50}  unit="ms"   onChange={set('reconstructionMs')} />
              <Slider label="Baseline Extra Overhead"  value={params.baselineOverheadMs} min={0}   max={2000}  step={50}  unit="ms"   onChange={set('baselineOverheadMs')} />
            </motion.div>

            {/* Results */}
            <div className="space-y-4">
              {/* Verdict */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={r.helps ? 'helps' : 'hurts'}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  className={`rounded-2xl border-2 p-5 ${
                    r.helps
                      ? 'border-green-400/50 dark:border-green-500/40 bg-green-50 dark:bg-green-500/10'
                      : 'border-red-400/50 dark:border-red-500/40 bg-red-50 dark:bg-red-500/10'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl ${r.helps ? 'bg-green-100 dark:bg-green-500/20' : 'bg-red-100 dark:bg-red-500/20'}`}>
                      {r.helps ? '✅' : '❌'}
                    </div>
                    <div>
                      <div className={`text-2xl font-bold ${r.helps ? 'text-green-700 dark:text-green-300' : 'text-red-700 dark:text-red-300'}`}>
                        CacheGen {r.helps ? 'Helps' : 'Hurts'}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {r.helps
                          ? `Saves ${r.transferSavedMs.toFixed(0)} ms > ${params.reconstructionMs} ms overhead`
                          : `Overhead ${params.reconstructionMs} ms > ${r.transferSavedMs.toFixed(0)} ms saved`}
                      </div>
                    </div>
                  </div>
                  <div className={`font-mono text-sm rounded-xl px-3 py-2 border ${
                    r.helps
                      ? 'bg-green-100/50 dark:bg-green-500/10 border-green-200 dark:border-green-500/30 text-green-800 dark:text-green-300'
                      : 'bg-red-100/50 dark:bg-red-500/10 border-red-200 dark:border-red-500/30 text-red-800 dark:text-red-300'
                  }`}>
                    {r.transferSavedMs.toFixed(0)} ms saved{' '}
                    <span className="font-bold text-lg">{r.helps ? '>' : '<'}</span>{' '}
                    {params.reconstructionMs} ms overhead
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Metrics grid */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Raw Transfer Time',   value: `${r.rawTransferMs.toFixed(0)} ms`,    sub: `${params.rawKvMib} MiB @ ${params.bandwidthMbps} Mbps` },
                  { label: 'Compressed Size',     value: `${r.compressedMib.toFixed(1)} MiB`,   sub: `${params.compressionRatio}× compression` },
                  { label: 'Compressed Transfer', value: `${r.compTransferMs.toFixed(0)} ms`,   sub: 'after compression' },
                  { label: 'Transfer Saved',      value: `${r.transferSavedMs.toFixed(0)} ms`,  sub: 'raw − compressed' },
                ].map(m => (
                  <div key={m.label} className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 p-3 shadow-sm">
                    <div className="text-xs text-slate-400 dark:text-slate-500 mb-1">{m.label}</div>
                    <div className="font-mono font-bold text-slate-800 dark:text-white text-base">{m.value}</div>
                    <div className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{m.sub}</div>
                  </div>
                ))}
              </div>

              {/* Bar chart */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 p-4 shadow-sm">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">Total Latency Breakdown (ms)</div>
                <ResponsiveContainer width="100%" height={150}>
                  <BarChart data={chartData} barSize={44}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148,163,184,0.2)" />
                    <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} unit=" ms" />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="transfer" stackId="a" name="Transfer" fill="#93c5fd" radius={[0,0,0,0]} />
                    <Bar dataKey="overhead" stackId="a" name="Overhead" fill="#f87171" radius={[6,6,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
                <div className="flex gap-4 mt-2 justify-center">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <span className="w-3 h-3 rounded-sm bg-blue-300 inline-block" /> Transfer
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <span className="w-3 h-3 rounded-sm bg-red-400 inline-block" /> Overhead
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Formula reference */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 shadow-sm"
          >
            <div className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-3">Formulas</div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                { label: 'Size in bits',    formula: 'size_MiB × 1024² × 8' },
                { label: 'Transfer time',   formula: 'bits / (bw × 10⁶) × 1000' },
                { label: 'Compressed size', formula: 'raw_size / ratio' },
                { label: 'Verdict',         formula: 'saved_ms > recon_ms' },
              ].map(f => (
                <div key={f.label} className="bg-slate-50 dark:bg-slate-800 rounded-xl p-3">
                  <div className="text-xs text-slate-400 dark:text-slate-500 mb-1">{f.label}</div>
                  <code className="text-xs font-mono text-slate-700 dark:text-slate-300">{f.formula}</code>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
