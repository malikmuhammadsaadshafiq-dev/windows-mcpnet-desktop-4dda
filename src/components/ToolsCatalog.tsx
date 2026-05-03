'use client'

import { useState } from 'react'
import { Search } from 'lucide-react'
import { tools, CATEGORIES } from '@/data/tools'
import type { MCPTool } from '@/data/tools'
import ToolCard from './ToolCard'
import ToolModal from './ToolModal'
import { cn } from '@/lib/utils'

export default function ToolsCatalog() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [selected, setSelected] = useState<MCPTool | null>(null)

  const filtered = tools.filter((t) => {
    const matchCat = category === 'All' || t.category === category
    const q = query.toLowerCase()
    const matchQ = !q || t.name.includes(q) || t.description.toLowerCase().includes(q)
    return matchCat && matchQ
  })

  return (
    <>
      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tools..."
            className="w-full pl-9 pr-4 py-2 text-sm bg-zinc-900 border border-zinc-800 rounded-lg text-zinc-200 focus:outline-none focus:border-zinc-600 placeholder:text-zinc-600 transition-colors"
          />
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={cn(
                'px-3 py-1.5 text-xs font-medium rounded-lg border transition-all duration-150',
                category === cat
                  ? 'bg-cyan-400/10 border-cyan-400/30 text-cyan-400'
                  : 'border-zinc-800 text-zinc-500 hover:border-zinc-700 hover:text-zinc-300'
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-24">
          <p className="text-zinc-500 text-sm">No tools match your search.</p>
          <button
            onClick={() => { setQuery(''); setCategory('All') }}
            className="mt-3 text-xs text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((tool) => (
            <ToolCard key={tool.id} tool={tool} onClick={() => setSelected(tool)} />
          ))}
        </div>
      )}

      <ToolModal tool={selected} onClose={() => setSelected(null)} />
    </>
  )
}
