'use client'

import { useEffect, useState } from 'react'
import { Play, Pause, RotateCcw, ChevronRight } from 'lucide-react'

type Step = { id: number; command: string; label: string; notepadText: string; showDialog: boolean }

const STEPS: Step[] = [
  { id: 0, command: '', label: 'Ready', notepadText: '', showDialog: false },
  { id: 1, command: 'focus_window "Notepad"', label: 'Focused Notepad', notepadText: '', showDialog: false },
  { id: 2, command: 'type_text "Automation report\\nby Windows-MCP.Net"', label: 'Text typed', notepadText: 'Automation report\nby Windows-MCP.Net', showDialog: false },
  { id: 3, command: 'key_press "ctrl+s"', label: 'Save dialog opened', notepadText: 'Automation report\nby Windows-MCP.Net', showDialog: true },
  { id: 4, command: 'type_text "report" then key_press "enter"', label: 'File saved', notepadText: 'Automation report\nby Windows-MCP.Net', showDialog: false },
]

export default function DemoPlayer() {
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (!playing) return
    if (step >= STEPS.length - 1) { setPlaying(false); return }
    const t = setTimeout(() => setStep((s) => s + 1), 2200)
    return () => clearTimeout(t)
  }, [playing, step])

  const current = STEPS[step]
  const reset = () => { setStep(0); setPlaying(false) }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
      {/* Simulated Windows desktop */}
      <div className="rounded-xl border border-zinc-700/60 overflow-hidden bg-[#1a1f36] shadow-2xl aspect-video relative">
        {/* Desktop bg */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1e2a4a] to-[#0f1628]" />

        {/* Notepad window — shown from step 1 */}
        {step >= 1 && (
          <div className="absolute top-8 left-8 right-8 bottom-12 bg-white rounded-sm shadow-2xl overflow-hidden transition-all duration-500">
            <div className="flex items-center justify-between px-3 py-1.5 bg-[#f0f0f0] border-b border-gray-300">
              <div className="flex items-center gap-1">
                <div className="w-2.5 h-2.5 bg-[#e81123] rounded-sm" />
                <span className="text-xs text-gray-700 ml-1">Untitled — Notepad</span>
              </div>
              <div className="flex items-center gap-1 text-[10px] text-gray-500">
                <span className="px-2">_</span>
                <span className="px-2">&#9633;</span>
                <span className="px-2 text-red-600">&#10005;</span>
              </div>
            </div>
            <div className="px-1 py-0.5 bg-[#f9f9f9] border-b border-gray-200">
              {['File', 'Edit', 'Format', 'View', 'Help'].map((m) => (
                <span key={m} className="text-[10px] text-gray-600 px-2 py-0.5 hover:bg-gray-200 cursor-default">{m}</span>
              ))}
            </div>
            <div className="p-3 font-mono text-xs text-gray-800 whitespace-pre-line leading-relaxed">
              {current.notepadText}
              {step === 2 && <span className="border-r-2 border-gray-800 animate-pulse">&nbsp;</span>}
            </div>
          </div>
        )}

        {/* Save As dialog */}
        {current.showDialog && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/30">
            <div className="w-72 bg-[#f0f0f0] rounded shadow-2xl border border-gray-400">
              <div className="flex items-center justify-between px-3 py-2 bg-[#0078d4] rounded-t">
                <span className="text-xs text-white font-medium">Save As</span>
                <span className="text-white text-xs">&#10005;</span>
              </div>
              <div className="p-4 space-y-2">
                <div>
                  <p className="text-[10px] text-gray-600 mb-1">File name:</p>
                  <input readOnly value="report_2024-04-28" className="w-full px-2 py-1 text-xs border border-[#0078d4] bg-white rounded outline-none" />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button className="px-4 py-1 text-xs bg-[#0078d4] text-white rounded">Save</button>
                  <button className="px-3 py-1 text-xs bg-gray-200 rounded">Cancel</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Taskbar */}
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-[#000000cc] flex items-center px-3 gap-2 backdrop-blur-sm">
          <div className="w-5 h-5 bg-[#0078d4] rounded-sm flex items-center justify-center">
            <span className="text-[8px] text-white font-bold">W</span>
          </div>
          {step >= 1 && (
            <div className="px-2 py-1 bg-white/10 rounded text-[9px] text-white border-b-2 border-[#0078d4]">Notepad</div>
          )}
        </div>
      </div>

      {/* Step panel */}
      <div className="flex flex-col gap-4">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
          <p className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-3">Steps</p>
          <div className="space-y-1">
            {STEPS.map((s, i) => (
              <button
                key={s.id}
                onClick={() => { setStep(i); setPlaying(false) }}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-all duration-150 ${
                  i === step ? 'bg-cyan-400/10 border border-cyan-400/20' : 'hover:bg-zinc-800/60 border border-transparent'
                }`}
              >
                <span className={`text-xs font-mono w-4 ${i === step ? 'text-cyan-400' : 'text-zinc-600'}`}>
                  {i === step ? <ChevronRight className="w-3 h-3" /> : i}
                </span>
                <span className={`text-xs ${i === step ? 'text-zinc-200' : 'text-zinc-500'}`}>{s.label}</span>
              </button>
            ))}
          </div>
        </div>

        {current.command && (
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
            <p className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-2">Command</p>
            <code className="text-xs font-mono text-cyan-400 leading-relaxed">{current.command}</code>
          </div>
        )}

        <div className="flex items-center gap-2">
          <button
            onClick={() => setPlaying((p) => !p)}
            disabled={step === STEPS.length - 1 && !playing}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-cyan-400 text-zinc-950 text-sm font-semibold rounded-lg hover:bg-cyan-300 transition-colors duration-150 active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {playing ? 'Pause' : 'Play'}
          </button>
          <button
            onClick={reset}
            className="px-3 py-2.5 border border-zinc-700 text-zinc-400 rounded-lg hover:border-zinc-500 hover:text-zinc-200 transition-all duration-150"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
