'use client'

import { useState } from 'react'
import CodeBlock from './CodeBlock'
import { cn } from '@/lib/utils'

const TABS = [
  {
    id: 'dotnet',
    label: 'dotnet tool',
    code: 'dotnet tool install -g windows-mcp-net',
    lang: 'powershell',
    note: 'Recommended. Requires .NET 8 SDK or Runtime.',
  },
  {
    id: 'nuget',
    label: 'NuGet package',
    code: 'Install-Package Windows.MCP.Net\n# or\ndotnet add package Windows.MCP.Net',
    lang: 'powershell',
    note: 'Embed the MCP server directly in your .NET project.',
  },
  {
    id: 'source',
    label: 'From source',
    code: 'git clone https://github.com/windows-mcp/windows-mcp-net\ncd windows-mcp-net\ndotnet build -c Release\ndotnet run --project src/Server',
    lang: 'powershell',
    note: 'Build from source. Requires .NET 8 SDK.',
  },
]

export default function InstallTabs() {
  const [active, setActive] = useState('dotnet')
  const tab = TABS.find((t) => t.id === active)!

  return (
    <div>
      <div className="flex items-center gap-1 mb-4 border-b border-zinc-800">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setActive(t.id)}
            className={cn(
              'px-4 py-2.5 text-sm font-medium border-b-2 -mb-px transition-all duration-150',
              active === t.id
                ? 'border-cyan-400 text-cyan-400'
                : 'border-transparent text-zinc-500 hover:text-zinc-300'
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      <CodeBlock code={tab.code} lang={tab.lang} />
      <p className="mt-3 text-xs text-zinc-600">{tab.note}</p>
    </div>
  )
}
