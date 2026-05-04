const LINKS = {
  github: 'https://github.com/placeholder/cachegen',
  paper:  'https://arxiv.org/abs/2310.07240',
  slides: '#',
  report: '#',
}

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-16 px-4 border-t border-slate-800">
      <div className="max-w-5xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-blue-500/30">C</div>
              <span className="text-white font-semibold text-lg">CacheGen</span>
            </div>
            <p className="text-sm leading-relaxed mb-4 max-w-xs">
              Reproducing and Verifying CacheGen: KV Cache Compression and Streaming for LLM Serving.
              A systems research project at UMass Amherst.
            </p>
            <div className="flex items-center gap-2 text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
              <span>Offline codec verified</span>
              <span className="text-slate-700">·</span>
              <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
              <span>Online TTFT not improved</span>
            </div>
          </div>

          {/* Resources */}
          <div>
            <div className="text-white text-sm font-semibold mb-4">Resources</div>
            <ul className="space-y-2.5 text-sm">
              {[
                { href: LINKS.github, label: 'GitHub Repository', external: true, emoji: '🐙' },
                { href: LINKS.paper,  label: 'Original Paper',    external: true, emoji: '📄' },
                { href: LINKS.slides, label: 'Slides (soon)',      external: false, emoji: '📊', dim: true },
                { href: LINKS.report, label: 'Report (soon)',      external: false, emoji: '📝', dim: true },
              ].map(l => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target={l.external ? '_blank' : undefined}
                    rel={l.external ? 'noopener noreferrer' : undefined}
                    className={`flex items-center gap-2 hover:text-white transition-colors ${l.dim ? 'opacity-50' : ''}`}
                  >
                    <span>{l.emoji}</span>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Authors */}
          <div>
            <div className="text-white text-sm font-semibold mb-4">Authors</div>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center text-white font-bold text-xs">KL</div>
                <div>
                  <div className="text-white text-sm font-medium">Khiem Le</div>
                  <div className="text-xs">UMass Amherst</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center text-white font-bold text-xs">SK</div>
                <div>
                  <div className="text-white text-sm font-medium">Sanjiv Kumaran Mohanraj</div>
                  <div className="text-xs">UMass Amherst</div>
                </div>
              </div>
              <div className="text-xs pt-1 text-slate-500">CS690AB · Spring 2025</div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div>
            Original CacheGen paper by Liu et al., 2023 ·{' '}
            <a href={LINKS.paper} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors underline underline-offset-2">
              arXiv:2310.07240
            </a>
          </div>
          <a href="#hero" className="hover:text-white transition-colors">Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}
