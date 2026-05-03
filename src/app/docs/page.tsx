import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import InstallTabs from '@/components/InstallTabs'
import MCPConfigGenerator from '@/components/MCPConfigGenerator'
import CodeBlock from '@/components/CodeBlock'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Docs — Windows-MCP.Net',
  description: 'Quick-start guide: install Windows-MCP.Net, configure Claude Desktop, and run your first automation in under 5 minutes.',
}

const PREREQS = [
  { label: '.NET 8 Runtime', href: 'https://dotnet.microsoft.com/download/dotnet/8.0' },
  { label: 'Claude Desktop', href: 'https://claude.ai/download' },
  { label: 'Windows 10 or 11', href: '#' },
]

const FIRST_STEPS = `// In Claude Desktop, try:
// "Take a screenshot and describe what you see"
// "Open Notepad and type a short poem"
// "List the top 5 processes by CPU usage"`

export default function DocsPage() {
  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-12">
          {/* Sidebar */}
          <nav className="hidden lg:block">
            <div className="sticky top-24 space-y-1">
              {[
                { href: '#prereqs', label: 'Prerequisites' },
                { href: '#install', label: 'Installation' },
                { href: '#configure', label: 'Claude Desktop Config' },
                { href: '#first-run', label: 'First automation' },
                { href: '#next', label: 'Next steps' },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block px-3 py-1.5 text-sm text-zinc-500 hover:text-zinc-200 rounded-md hover:bg-zinc-800/60 transition-all duration-150"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>

          {/* Content */}
          <article className="max-w-2xl space-y-14">
            <div>
              <p className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-3">Quick Start</p>
              <h1 className="text-4xl font-bold tracking-tighter text-zinc-100 mb-4">
                Up and running in 5 minutes.
              </h1>
              <p className="text-base text-zinc-400 leading-relaxed">
                Install the MCP server, wire it into Claude Desktop, and send your first
                automation command — all in under five minutes.
              </p>
            </div>

            {/* Prerequisites */}
            <section id="prereqs">
              <h2 className="text-xl font-bold text-zinc-100 mb-4">Prerequisites</h2>
              <ul className="space-y-2">
                {PREREQS.map(({ label, href }) => (
                  <li key={label} className="flex items-center gap-3 text-sm text-zinc-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                    {href === '#' ? label : (
                      <a href={href} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 transition-colors">
                        {label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </section>

            {/* Installation */}
            <section id="install">
              <h2 className="text-xl font-bold text-zinc-100 mb-4">Installation</h2>
              <p className="text-sm text-zinc-400 mb-4 leading-relaxed">
                Choose your preferred installation method. The dotnet tool approach is
                recommended for most users.
              </p>
              <InstallTabs />
            </section>

            {/* Configure */}
            <section id="configure">
              <h2 className="text-xl font-bold text-zinc-100 mb-2">Configure Claude Desktop</h2>
              <p className="text-sm text-zinc-400 mb-6 leading-relaxed">
                Add Windows-MCP.Net to{' '}
                <code className="text-cyan-400 text-xs bg-zinc-800 px-1.5 py-0.5 rounded">
                  %APPDATA%\Claude\claude_desktop_config.json
                </code>
                {' '}using the generator below.
              </p>
              <MCPConfigGenerator />
              <div className="mt-6 rounded-lg border border-amber-400/20 bg-amber-400/5 p-4">
                <p className="text-sm text-amber-400 font-medium mb-1">Restart required</p>
                <p className="text-xs text-zinc-400">
                  After saving the config, fully quit and relaunch Claude Desktop for the
                  MCP server to load.
                </p>
              </div>
            </section>

            {/* First run */}
            <section id="first-run">
              <h2 className="text-xl font-bold text-zinc-100 mb-4">Your first automation</h2>
              <p className="text-sm text-zinc-400 mb-4 leading-relaxed">
                Open a new Claude Desktop conversation and try one of these prompts:
              </p>
              <CodeBlock code={FIRST_STEPS} lang="csharp" filename="First prompts" />
            </section>

            {/* Next steps */}
            <section id="next">
              <h2 className="text-xl font-bold text-zinc-100 mb-4">Next steps</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { href: '/tools', label: 'Browse all 14 tools', sub: 'Parameters, schemas, examples' },
                  { href: '/playground', label: 'Watch the demo', sub: 'Step-by-step automation replay' },
                  { href: '/changelog', label: 'Release notes', sub: 'What changed in v0.4.0' },
                  { href: '/blog/building-reliable-automation-sequences', label: 'Best practices', sub: 'Reliable automation patterns' },
                ].map(({ href, label, sub }) => (
                  <Link
                    key={href}
                    href={href}
                    className="group rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 hover:border-zinc-700 hover:bg-zinc-900 transition-all duration-150"
                  >
                    <p className="text-sm font-medium text-zinc-200 group-hover:text-cyan-400 transition-colors mb-0.5">{label}</p>
                    <p className="text-xs text-zinc-600">{sub}</p>
                  </Link>
                ))}
              </div>
            </section>
          </article>
        </div>
      </div>
      <Footer />
    </>
  )
}
