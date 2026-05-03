import { cn } from '@/lib/utils'
import type { MCPTool } from '@/data/tools'

const CATEGORY_COLORS: Record<string, string> = {
  Input: 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20',
  Vision: 'text-violet-400 bg-violet-400/10 border-violet-400/20',
  System: 'text-amber-400 bg-amber-400/10 border-amber-400/20',
  Accessibility: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
  Clipboard: 'text-rose-400 bg-rose-400/10 border-rose-400/20',
}

type Props = {
  tool: MCPTool
  onClick: () => void
}

export default function ToolCard({ tool, onClick }: Props) {
  const badgeClass = CATEGORY_COLORS[tool.category] ?? 'text-zinc-400 bg-zinc-800 border-zinc-700'

  return (
    <button
      onClick={onClick}
      className="group w-full text-left rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 hover:border-zinc-700 hover:bg-zinc-900 transition-all duration-150 active:scale-[0.99]"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <code className="text-sm font-mono font-semibold text-zinc-100 group-hover:text-cyan-400 transition-colors duration-150">
          {tool.name}
        </code>
        <span
          className={cn(
            'flex-shrink-0 text-xs font-medium px-2 py-0.5 rounded-full border',
            badgeClass
          )}
        >
          {tool.category}
        </span>
      </div>
      <p className="text-sm text-zinc-500 leading-relaxed line-clamp-2">{tool.description}</p>
      <div className="mt-3 flex items-center gap-1.5">
        {tool.params.slice(0, 3).map((p) => (
          <span
            key={p.name}
            className="text-xs font-mono text-zinc-600 bg-zinc-800/60 px-1.5 py-0.5 rounded"
          >
            {p.name}
            {p.required ? '' : '?'}
          </span>
        ))}
        {tool.params.length > 3 && (
          <span className="text-xs text-zinc-700">+{tool.params.length - 3} more</span>
        )}
      </div>
    </button>
  )
}
