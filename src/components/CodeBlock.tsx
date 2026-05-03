import { cn } from '@/lib/utils'

type Props = {
  code: string
  lang?: string
  filename?: string
  className?: string
}

const LANG_LABELS: Record<string, string> = {
  powershell: 'PowerShell',
  csharp: 'C#',
  json: 'JSON',
  bash: 'Bash',
  sh: 'Shell',
}

export default function CodeBlock({ code, lang = 'text', filename, className }: Props) {
  const label = LANG_LABELS[lang] ?? lang.toUpperCase()

  return (
    <div
      className={cn(
        'rounded-xl border border-zinc-800 bg-zinc-900/80 overflow-hidden',
        className
      )}
    >
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-zinc-800 bg-zinc-900">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
        </div>
        <span className="text-xs font-mono text-zinc-500">
          {filename ?? label}
        </span>
        <span className="w-16" />
      </div>
      <pre className="overflow-x-auto p-5 text-sm font-mono leading-relaxed">
        <code className="text-zinc-200 whitespace-pre">{code}</code>
      </pre>
    </div>
  )
}
