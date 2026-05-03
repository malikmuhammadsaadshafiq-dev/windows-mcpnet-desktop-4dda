import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import DemoPlayer from '@/components/DemoPlayer'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Playground — Windows-MCP.Net',
  description: 'Watch a live replay of an AI agent opening Notepad, typing a report, and saving it using Windows-MCP.Net tools.',
}

export default function PlaygroundPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <div className="mb-12">
          <p className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-3">
            Playground
          </p>
          <h1 className="text-4xl font-bold tracking-tighter text-zinc-100 mb-4">
            Watch the agent work.
          </h1>
          <p className="text-base text-zinc-400 leading-relaxed max-w-[52ch]">
            A recorded automation session: open Notepad, type a report, save the file.
            Step through manually or press Play to watch it run.
          </p>
        </div>

        <DemoPlayer />

        <div className="mt-16 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-8">
          <p className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-4">
            How it works
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Claude calls a tool', body: 'The AI agent invokes a tool like focus_window or type_text using the MCP protocol over stdio.' },
              { step: '02', title: 'Server executes', body: 'Windows-MCP.Net receives the call, validates parameters, and executes the corresponding Win32 operation.' },
              { step: '03', title: 'Result returned', body: 'Structured JSON returns to Claude — coordinates, screenshots, process lists — for the agent to reason about next.' },
            ].map(({ step, title, body }) => (
              <div key={step}>
                <p className="text-3xl font-bold text-zinc-800 font-mono mb-3">{step}</p>
                <h3 className="text-sm font-semibold text-zinc-200 mb-1.5">{title}</h3>
                <p className="text-sm text-zinc-500 leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
