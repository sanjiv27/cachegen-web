import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'

const bullets = [
  {
    icon: '📈',
    title: 'Grows with context length',
    desc: 'Every additional token adds K and V vectors across all layers and heads, making long-context inference especially memory-intensive.',
  },
  {
    icon: '🧩',
    title: 'Exists across layers and heads',
    desc: 'Structured as [layers × K/V × heads × seq_len × head_dim] — a high-dimensional tensor object that must be managed carefully.',
  },
  {
    icon: '🚀',
    title: 'A major serving bottleneck',
    desc: 'In distributed LLM serving, KV caches must be transferred between prefill and decode workers. At scale, this transfer dominates latency.',
  },
]

export default function KVCache() {
  const ref = useScrollReveal()

  return (
    <section id="kv-cache" className="py-24 px-4 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-5xl mx-auto">
        <div ref={ref} className="reveal">
          <div className="mb-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-slate-200 dark:bg-slate-800 rounded-full text-slate-500 dark:text-slate-400 text-xs font-medium mb-4"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
              02 · Background
            </motion.div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight mb-4">
              What Is the KV Cache?
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Explanation + code */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm"
            >
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
                During prefill and decoding, transformers store{' '}
                <span className="font-semibold text-slate-800 dark:text-white">Key (K)</span> and{' '}
                <span className="font-semibold text-slate-800 dark:text-white">Value (V)</span> tensors
                for all previous tokens across every layer and attention head. This stored attention
                state is the <span className="font-semibold text-blue-600 dark:text-blue-400">KV cache</span>.
              </p>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                It enables efficient autoregressive decoding by avoiding recomputation of past token
                representations — but at a significant memory and transfer cost.
              </p>

              {/* Code block */}
              <div className="relative rounded-xl overflow-hidden">
                <div className="bg-slate-900 dark:bg-black px-4 py-2 flex items-center gap-2 border-b border-slate-700">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/70" />
                    <div className="w-3 h-3 rounded-full bg-amber-500/70" />
                    <div className="w-3 h-3 rounded-full bg-green-500/70" />
                  </div>
                  <span className="text-slate-500 text-xs ml-2 font-mono">kv_cache_shape.py</span>
                </div>
                <div className="bg-slate-900 dark:bg-black p-4">
                  <code className="text-green-400 font-mono text-sm block">
                    KV ~ [layers, K/V, heads, seq_len, head_dim]
                  </code>
                  <div className="mt-3 space-y-1 font-mono text-xs">
                    <div><span className="text-blue-400">layers</span>   <span className="text-slate-500">=</span> <span className="text-amber-300">32</span>   <span className="text-slate-600"># Mistral-7B</span></div>
                    <div><span className="text-blue-400">K/V</span>      <span className="text-slate-500">=</span> <span className="text-amber-300">2</span>    <span className="text-slate-600"># key + value</span></div>
                    <div><span className="text-blue-400">heads</span>    <span className="text-slate-500">=</span> <span className="text-amber-300">8</span>    <span className="text-slate-600"># GQA</span></div>
                    <div><span className="text-blue-400">seq_len</span>  <span className="text-slate-500">=</span> <span className="text-amber-300">2048–8176</span> <span className="text-slate-600"># tokens</span></div>
                    <div><span className="text-blue-400">head_dim</span> <span className="text-slate-500">=</span> <span className="text-amber-300">128</span></div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Bullet cards */}
            <div className="space-y-4">
              {bullets.map((b, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ x: 4 }}
                  className="flex gap-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 shadow-sm hover:border-blue-300 dark:hover:border-blue-600 hover:shadow-md dark:hover:shadow-blue-500/10 transition-all duration-200 cursor-default"
                >
                  <div className="shrink-0 text-2xl">{b.icon}</div>
                  <div>
                    <div className="font-semibold text-slate-800 dark:text-white text-sm mb-1">{b.title}</div>
                    <div className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{b.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
