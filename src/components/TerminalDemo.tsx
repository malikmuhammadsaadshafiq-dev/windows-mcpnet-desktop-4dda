'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

type Line = { text: string; type: 'cmd' | 'out' | 'ok' | 'blank'; delay: number }

const LINES: Line[] = [
  { text: '$ windows-mcp screenshot', type: 'cmd', delay: 300 },
  { text: '  capturing 2560x1440...', type: 'out', delay: 950 },
  { text: '  saved: screenshot_143022.png (847 KB)', type: 'ok', delay: 1500 },
  { text: '', type: 'blank', delay: 1800 },
  { text: '$ windows-mcp focus_window "Notepad"', type: 'cmd', delay: 2100 },
  { text: '  focused: Untitled - Notepad', type: 'ok', delay: 2750 },
  { text: '', type: 'blank', delay: 3050 },
  { text: '$ windows-mcp type_text "Hello from Claude"', type: 'cmd', delay: 3300 },
  { text: '  typing 17 chars at 30ms/char...', type: 'out', delay: 3950 },
  { text: '  typed successfully', type: 'ok', delay: 4500 },
  { text: '', type: 'blank', delay: 4800 },
  { text: '$ windows-mcp key_press "ctrl+s"', type: 'cmd', delay: 5100 },
  { text: '  Ctrl+S sent — file saved', type: 'ok', delay: 5700 },
]

const CYCLE = 8200

export default function TerminalDemo() {
  const [visible, setVisible] = useState(0)
  const [epoch, setEpoch] = useState(0)

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = []
    LINES.forEach((line, i) => {
      timers.push(setTimeout(() => setVisible(i + 1), line.delay))
    })
    timers.push(setTimeout(() => { setVisible(0); setEpoch((e) => e + 1) }, CYCLE))
    return () => timers.forEach(clearTimeout)
  }, [epoch])

  return (
    <div className="rounded-xl border border-zinc-700/60 bg-zinc-900 overflow-hidden shadow-[0_20px_60px_-10px_rgba(0,0,0,0.6)]">
      {/* Title bar */}
      <div className="flex items-center gap-2 px-4 py-3 bg-zinc-800/80 border-b border-zinc-700/60">
        <span className="w-3 h-3 rounded-full bg-rose-500/70" />
        <span className="w-3 h-3 rounded-full bg-amber-500/70" />
        <span className="w-3 h-3 rounded-full bg-emerald-500/70" />
        <span className="ml-auto text-xs font-mono text-zinc-500">windows-mcp — bash</span>
      </div>

      {/* Terminal body */}
      <div className="p-5 min-h-[260px] font-mono text-sm leading-relaxed">
        {LINES.slice(0, visible).map((line, i) => (
          <div
            key={`${epoch}-${i}`}
            className={cn('transition-opacity duration-200', {
              'text-cyan-400 font-medium': line.type === 'cmd',
              'text-zinc-500': line.type === 'out',
              'text-emerald-400': line.type === 'ok',
              'h-3': line.type === 'blank',
            })}
          >
            {line.text}
          </div>
        ))}
        {/* Blinking cursor */}
        <span
          className="inline-block w-2 h-4 bg-cyan-400 align-middle"
          style={{ animation: 'cursor-blink 1s step-end infinite' }}
        />
      </div>
    </div>
  )
}
