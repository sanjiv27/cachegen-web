import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Problem from './components/Problem'
import KVCache from './components/KVCache'
import NaiveCompression from './components/NaiveCompression'
import WhatCacheGenDoes from './components/WhatCacheGenDoes'
import Methodology from './components/Methodology'
import OfflineResults from './components/OfflineResults'
import OnlineResults from './components/OnlineResults'
import Simulator from './components/Simulator'
import Insight from './components/Insight'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 transition-colors duration-300">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <KVCache />
        <NaiveCompression />
        <WhatCacheGenDoes />
        <Methodology />
        <OfflineResults />
        <OnlineResults />
        <Simulator />
        <Insight />
      </main>
      <Footer />
    </div>
  )
}
