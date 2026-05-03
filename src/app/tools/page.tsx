import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ToolsCatalog from '@/components/ToolsCatalog'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Tool Catalog — Windows-MCP.Net',
  description: 'Browse all 14 MCP tools exposed by Windows-MCP.Net with parameters, return types, and JSON schema previews.',
}

export default function ToolsPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <div className="mb-12">
          <p className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-3">
            Tool Catalog
          </p>
          <h1 className="text-4xl font-bold tracking-tighter text-zinc-100 mb-4">
            14 tools. One .NET server.
          </h1>
          <p className="text-base text-zinc-400 leading-relaxed max-w-[52ch]">
            Every MCP tool exposed by Windows-MCP.Net, with full parameter schemas and
            JSON examples. Click any card to inspect the schema.
          </p>
        </div>
        <ToolsCatalog />
      </main>
      <Footer />
    </>
  )
}
