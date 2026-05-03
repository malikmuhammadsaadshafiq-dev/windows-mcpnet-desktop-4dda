'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X, Terminal } from 'lucide-react'
import GitHubStarsBadge from './GitHubStarsBadge'

const NAV = [
  { href: '/docs', label: 'Docs' },
  { href: '/tools', label: 'Tools' },
  { href: '/playground', label: 'Playground' },
  { href: '/changelog', label: 'Changelog' },
  { href: '/blog/introducing-windows-mcp-net', label: 'Blog' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-800/60 bg-zinc-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-7 h-7 rounded-md bg-cyan-400/10 border border-cyan-400/30 flex items-center justify-center group-hover:bg-cyan-400/20 transition-colors duration-200">
              <Terminal className="w-3.5 h-3.5 text-cyan-400" />
            </div>
            <span className="font-semibold text-zinc-100 tracking-tight text-sm">
              Windows-MCP<span className="text-cyan-400">.Net</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-0.5">
            {NAV.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-1.5 text-sm text-zinc-400 hover:text-zinc-100 rounded-md hover:bg-zinc-800/60 transition-all duration-150"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <GitHubStarsBadge />
            <Link
              href="/docs"
              className="px-4 py-1.5 text-sm font-medium bg-cyan-400 text-zinc-950 rounded-md hover:bg-cyan-300 transition-colors duration-150 active:scale-[0.98]"
            >
              Get Started
            </Link>
          </div>

          <button
            className="md:hidden text-zinc-400 hover:text-zinc-100 transition-colors"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-zinc-800/60 bg-zinc-950/95 px-4 py-4 flex flex-col gap-1">
          {NAV.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="px-3 py-2 text-sm text-zinc-400 hover:text-zinc-100 rounded-md hover:bg-zinc-800/60 transition-all duration-150"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/docs"
            onClick={() => setOpen(false)}
            className="mt-2 px-4 py-2 text-sm font-medium bg-cyan-400 text-zinc-950 rounded-md text-center"
          >
            Get Started
          </Link>
        </div>
      )}
    </header>
  )
}
