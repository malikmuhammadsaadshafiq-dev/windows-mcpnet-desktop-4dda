'use client'

import { useState } from 'react'
import { Copy, Check } from 'lucide-react'
import CodeBlock from './CodeBlock'

export default function MCPConfigGenerator() {
  const [serverPath, setServerPath] = useState('C:\\Users\\you\\.dotnet\\tools\\windows-mcp-net.exe')
  const [copied, setCopied] = useState(false)

  const config = JSON.stringify(
    {
      mcpServers: {
        'windows-mcp': {
          command: serverPath || 'windows-mcp-net',
          args: [],
          env: {},
        },
      },
    },
    null,
    2
  )

  const handleCopy = () => {
    navigator.clipboard.writeText(config).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6">
      <h3 className="text-base font-semibold text-zinc-100 mb-1">Config Generator</h3>
      <p className="text-sm text-zinc-500 mb-6">
        Paste the output into{' '}
        <code className="text-cyan-400 text-xs bg-zinc-800 px-1.5 py-0.5 rounded">
          claude_desktop_config.json
        </code>
      </p>

      <div className="mb-4">
        <label className="block text-xs font-medium text-zinc-400 mb-1.5">
          Server executable path
        </label>
        <input
          type="text"
          value={serverPath}
          onChange={(e) => setServerPath(e.target.value)}
          className="w-full px-3 py-2 text-sm font-mono bg-zinc-950 border border-zinc-700/60 rounded-lg text-zinc-200 focus:outline-none focus:border-cyan-400/50 transition-colors placeholder:text-zinc-600"
          placeholder="windows-mcp-net"
        />
        <p className="mt-1.5 text-xs text-zinc-600">
          Leave as-is if installed via dotnet tool (available on PATH).
        </p>
      </div>

      <div className="relative">
        <CodeBlock code={config} lang="json" filename="claude_desktop_config.json" />
        <button
          onClick={handleCopy}
          className="absolute top-3 right-3 flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-md bg-zinc-800 border border-zinc-700/60 text-zinc-400 hover:text-zinc-100 hover:border-zinc-500 transition-all duration-150 active:scale-[0.97]"
        >
          {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
    </div>
  )
}
