'use client'

import * as Dialog from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import type { MCPTool } from '@/data/tools'
import CodeBlock from './CodeBlock'

type Props = {
  tool: MCPTool | null
  onClose: () => void
}

export default function ToolModal({ tool, onClose }: Props) {
  if (!tool) return null

  return (
    <Dialog.Root open={!!tool} onOpenChange={(o) => { if (!o) onClose() }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-zinc-950/80 backdrop-blur-sm" />
        <Dialog.Content className="fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl border border-zinc-700/60 bg-zinc-900 shadow-2xl p-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <code className="text-xl font-mono font-bold text-cyan-400">{tool.name}</code>
              <p className="text-sm text-zinc-400 mt-1">{tool.description}</p>
            </div>
            <Dialog.Close asChild>
              <button className="text-zinc-500 hover:text-zinc-100 transition-colors p-1">
                <X className="w-5 h-5" />
              </button>
            </Dialog.Close>
          </div>

          {tool.params.length > 0 && (
            <div className="mb-6">
              <p className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-3">Parameters</p>
              <div className="space-y-2">
                {tool.params.map((p) => (
                  <div key={p.name} className="flex items-start gap-3 py-2.5 border-b border-zinc-800/60 last:border-0">
                    <code className="text-sm font-mono text-zinc-200 min-w-[120px]">
                      {p.name}
                      {!p.required && <span className="text-zinc-600">?</span>}
                    </code>
                    <code className="text-xs font-mono text-amber-400/80 min-w-[140px]">{p.type}</code>
                    <span className="text-sm text-zinc-500">{p.description}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mb-6">
            <p className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-3">Returns</p>
            <code className="text-sm font-mono text-emerald-400">{tool.returns}</code>
          </div>

          <div>
            <p className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-3">Example</p>
            <CodeBlock code={tool.example} lang="json" />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
