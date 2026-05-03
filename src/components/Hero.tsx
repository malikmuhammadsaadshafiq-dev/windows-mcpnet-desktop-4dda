import Link from 'next/link'
import { ArrowRight, Github, Zap, Shield, Box } from 'lucide-react'
import TerminalDemo from './TerminalDemo'

const STATS = [
  { icon: Box, label: '14 tools', sub: 'native Win32' },
  { icon: Zap, label: '.NET 8', sub: 'AOT-ready' },
  { icon: Shield, label: 'MIT', sub: 'open-source' },
]

const INSTALL = 'dotnet tool install -g windows-mcp-net'

export default function Hero() {
  return (
    <section className="min-h-[100dvh] flex items-center pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_480px] gap-12 lg:gap-20 items-center">
          {/* Left column */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-400/20 bg-cyan-400/5 text-xs font-mono text-cyan-400 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              v0.4.0 — System tools + clipboard
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter leading-none text-zinc-100 mb-6">
              Give your AI agent
              <br />
              <span className="text-cyan-400">a mouse and keyboard</span>
              <br />
              on Windows.
            </h1>

            <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-[52ch] mb-10">
              Windows-MCP.Net exposes 14 native automation tools — click, type, screenshot,
              run PowerShell — directly to Claude and other AI agents via the Model Context Protocol.
            </p>

            {/* Install command */}
            <div className="flex items-center gap-0 rounded-lg border border-zinc-700/60 bg-zinc-900 overflow-hidden mb-8 max-w-[480px]">
              <span className="px-4 py-3 text-xs font-mono text-zinc-500 border-r border-zinc-700/60 select-none">$</span>
              <code className="flex-1 px-4 py-3 text-sm font-mono text-zinc-200 truncate">{INSTALL}</code>
            </div>

            <div className="flex flex-wrap items-center gap-3 mb-14">
              <Link
                href="/docs"
                className="flex items-center gap-2 px-5 py-2.5 bg-cyan-400 text-zinc-950 text-sm font-semibold rounded-lg hover:bg-cyan-300 transition-colors duration-150 active:scale-[0.98]"
              >
                Read the docs <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://github.com/windows-mcp/windows-mcp-net"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 border border-zinc-700 text-zinc-300 text-sm font-medium rounded-lg hover:border-zinc-500 hover:text-zinc-100 transition-all duration-150"
              >
                <Github className="w-4 h-4" /> View on GitHub
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-8">
              {STATS.map(({ icon: Icon, label, sub }) => (
                <div key={label} className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 text-zinc-500" />
                  <div>
                    <p className="text-sm font-semibold text-zinc-200">{label}</p>
                    <p className="text-xs text-zinc-600">{sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column — terminal */}
          <div className="w-full">
            <TerminalDemo />
          </div>
        </div>
      </div>
    </section>
  )
}
