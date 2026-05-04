import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function Methodology() {
  const ref = useScrollReveal()

  return (
    <section id="methodology" className="py-24 px-4 bg-white dark:bg-slate-900">
      <div className="max-w-5xl mx-auto">
        <div ref={ref} className="reveal">
          <div className="mb-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-500 dark:text-slate-400 text-xs font-medium mb-4"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
              05 · Verification Methodology
            </motion.div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight mb-4">
              How We Verified CacheGen
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl leading-relaxed">
              Two independent verification tracks: offline codec correctness and online end-to-end TTFT benchmarking inside vLLM.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Offline */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm hover:shadow-lg dark:hover:shadow-slate-900 transition-shadow overflow-hidden"
            >
              <div className="bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 px-6 py-5">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-slate-800 dark:bg-slate-700 text-white flex items-center justify-center text-lg">🔬</div>
                  <div>
                    <div className="font-semibold text-slate-800 dark:text-white">Offline Verification</div>
                    <div className="text-xs text-slate-400">Codec correctness</div>
                  </div>
                </div>
                <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-600 px-4 py-2.5">
                  <span className="text-xs text-slate-400 font-medium">Question: </span>
                  <span className="text-sm text-slate-700 dark:text-slate-300 italic">Can we compress and reconstruct KV tensors correctly?</span>
                </div>
              </div>
              <div className="px-6 py-5 space-y-4">
                <div>
                  <div className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">Pipeline</div>
                  <div className="flex flex-wrap gap-1.5">
                    {['Chunk', 'Quantize', 'Delta Encode', 'Entropy Compress', 'Decode'].map((s, i, arr) => (
                      <div key={s} className="flex items-center gap-1.5">
                        <span className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300">{s}</span>
                        {i < arr.length - 1 && <span className="text-slate-300 dark:text-slate-600 text-xs">→</span>}
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">Metrics</div>
                  <ul className="space-y-1.5">
                    {['Compression ratio', 'Perplexity delta (baseline vs decoded KV)', 'Reconstruction correctness'].map(m => (
                      <li key={m} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-400 shrink-0" />{m}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-3 text-sm text-slate-600 dark:text-slate-300">
                  WikiText-2 · GPT-2 · 64 windows × 192 tokens
                </div>
              </div>
            </motion.div>

            {/* Online */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl border border-blue-200 dark:border-blue-500/30 bg-white dark:bg-slate-900 shadow-sm hover:shadow-lg hover:shadow-blue-500/10 transition-shadow overflow-hidden"
            >
              <div className="bg-blue-50 dark:bg-blue-500/10 border-b border-blue-200 dark:border-blue-500/30 px-6 py-5">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center text-lg">⚡</div>
                  <div>
                    <div className="font-semibold text-slate-800 dark:text-white">Online Verification</div>
                    <div className="text-xs text-slate-400">End-to-end TTFT benchmark</div>
                  </div>
                </div>
                <div className="bg-white dark:bg-slate-900 rounded-xl border border-blue-200 dark:border-blue-500/30 px-4 py-2.5">
                  <span className="text-xs text-slate-400 font-medium">Question: </span>
                  <span className="text-sm text-slate-700 dark:text-slate-300 italic">Does CacheGen improve real serving latency inside vLLM?</span>
                </div>
              </div>
              <div className="px-6 py-5 space-y-4">
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { k: 'Model', v: 'Mistral-7B-Instruct-v0.3' },
                    { k: 'Hardware', v: 'NVIDIA A100 (Colab Pro)' },
                    { k: 'Prompt lengths', v: '2048 / 4096 / 8176 tokens' },
                    { k: 'Bandwidth', v: '100 / 300 / 1000 / 3000 Mbps' },
                    { k: 'Baseline', v: 'vLLM quantized FP8 KV cache' },
                    { k: 'Repeats', v: '5 per configuration' },
                  ].map(({ k, v }) => (
                    <div key={k} className="bg-slate-50 dark:bg-slate-800 rounded-xl p-2.5">
                      <div className="text-xs text-slate-400 mb-0.5">{k}</div>
                      <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">{v}</div>
                    </div>
                  ))}
                </div>
                <div className="bg-blue-50 dark:bg-blue-500/10 rounded-xl border border-blue-200 dark:border-blue-500/30 px-4 py-3">
                  <div className="font-mono text-sm text-blue-800 dark:text-blue-300 font-semibold">
                    Slowdown = TTFT(CacheGen) / TTFT(FP8)
                  </div>
                  <div className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                    &gt;1.0 = slower · =1.0 = parity · &lt;1.0 = CacheGen wins
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
