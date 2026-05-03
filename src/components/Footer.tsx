import Link from 'next/link'
import { Terminal, Github } from 'lucide-react'

const LINKS = {
  Product: [
    { href: '/docs', label: 'Documentation' },
    { href: '/tools', label: 'Tool Catalog' },
    { href: '/playground', label: 'Playground' },
    { href: '/changelog', label: 'Changelog' },
  ],
  Resources: [
    { href: '/blog/introducing-windows-mcp-net', label: 'Blog' },
    { href: 'https://github.com/windows-mcp/windows-mcp-net', label: 'GitHub' },
    { href: 'https://www.nuget.org/packages/Windows.MCP.Net', label: 'NuGet' },
    { href: 'https://modelcontextprotocol.io', label: 'MCP Spec' },
  ],
}

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800/60 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-md bg-cyan-400/10 border border-cyan-400/30 flex items-center justify-center">
                <Terminal className="w-3.5 h-3.5 text-cyan-400" />
              </div>
              <span className="font-semibold text-sm tracking-tight">
                Windows-MCP<span className="text-cyan-400">.Net</span>
              </span>
            </div>
            <p className="text-sm text-zinc-500 leading-relaxed max-w-[280px]">
              Open-source .NET MCP server for Windows desktop automation. MIT Licensed.
            </p>
            <a
              href="https://github.com/windows-mcp/windows-mcp-net"
              className="mt-4 inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-100 transition-colors duration-150"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="w-4 h-4" />
              windows-mcp/windows-mcp-net
            </a>
          </div>

          {Object.entries(LINKS).map(([section, links]) => (
            <div key={section}>
              <p className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-4">
                {section}
              </p>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-zinc-400 hover:text-zinc-100 transition-colors duration-150"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-zinc-800/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-zinc-600">
            &copy; {new Date().getFullYear()} Windows-MCP.Net contributors. MIT License.
          </p>
          <p className="text-sm text-zinc-600">
            Built for{' '}
            <a
              href="https://modelcontextprotocol.io"
              className="text-zinc-500 hover:text-zinc-300 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              Model Context Protocol
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
