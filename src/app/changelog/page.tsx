import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { changelog } from '@/data/changelog'
import { formatDate } from '@/lib/utils'
import type { Metadata } from 'next'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Changelog — Windows-MCP.Net',
  description: 'Release history for Windows-MCP.Net — every version, every change.',
}

const TYPE_STYLE: Record<string, string> = {
  added: 'text-emerald-400',
  changed: 'text-cyan-400',
  fixed: 'text-amber-400',
  removed: 'text-rose-400',
}

const TAG_STYLE: Record<string, string> = {
  major: 'bg-rose-400/10 text-rose-400 border-rose-400/20',
  minor: 'bg-cyan-400/10 text-cyan-400 border-cyan-400/20',
  patch: 'bg-zinc-700/60 text-zinc-400 border-zinc-600/40',
}

export default function ChangelogPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <div className="mb-14">
          <p className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-3">Changelog</p>
          <h1 className="text-4xl font-bold tracking-tighter text-zinc-100 mb-4">Release history</h1>
          <p className="text-base text-zinc-400 leading-relaxed">
            Every version, every change. Subscribe to{' '}
            <a
              href="https://github.com/windows-mcp/windows-mcp-net/releases.atom"
              className="text-cyan-400 hover:text-cyan-300 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              the Atom feed
            </a>{' '}
            to follow releases.
          </p>
        </div>

        <div className="space-y-14">
          {changelog.map((entry) => (
            <div key={entry.version}>
              <div className="flex items-baseline gap-4 mb-5">
                <h2 className="text-2xl font-bold font-mono text-zinc-100">v{entry.version}</h2>
                <span
                  className={cn(
                    'text-xs font-medium px-2 py-0.5 rounded-full border',
                    TAG_STYLE[entry.tag]
                  )}
                >
                  {entry.tag}
                </span>
                <span className="text-sm text-zinc-500 ml-auto">{formatDate(entry.date)}</span>
              </div>
              <p className="text-base text-zinc-300 mb-5 font-medium">{entry.summary}</p>
              <ul className="space-y-2.5">
                {entry.changes.map((c, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className={cn('text-xs font-semibold uppercase tracking-wide mt-0.5 min-w-[52px]', TYPE_STYLE[c.type])}>
                      {c.type}
                    </span>
                    <span className="text-sm text-zinc-400 leading-relaxed">{c.text}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 border-b border-zinc-800/60" />
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </>
  )
}
