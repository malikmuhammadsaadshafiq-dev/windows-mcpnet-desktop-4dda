import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Hero from '@/components/Hero'
import FeatureGrid from '@/components/FeatureGrid'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FeatureGrid />

        {/* CTA band */}
        <section className="border-t border-zinc-800/60 bg-zinc-900/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tighter text-zinc-100 mb-4">
                Ready to automate?
              </h2>
              <p className="text-zinc-400 text-base leading-relaxed max-w-[44ch]">
                Install in 30 seconds. Add to Claude Desktop. Your AI agent can click, type,
                and script its way through any Windows workflow.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/docs"
                className="flex items-center justify-center gap-2 px-6 py-3 bg-cyan-400 text-zinc-950 font-semibold rounded-lg hover:bg-cyan-300 transition-colors duration-150 active:scale-[0.98]"
              >
                Quick-start guide <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/tools"
                className="flex items-center justify-center gap-2 px-6 py-3 border border-zinc-700 text-zinc-300 font-medium rounded-lg hover:border-zinc-500 hover:text-zinc-100 transition-all duration-150"
              >
                Browse 14 tools
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
