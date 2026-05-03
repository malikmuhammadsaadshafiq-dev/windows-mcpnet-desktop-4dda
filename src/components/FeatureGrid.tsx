import { Camera, Cpu, Terminal, MousePointer2, TreePine, Clipboard } from 'lucide-react'

type Feature = {
  icon: React.ComponentType<{ className?: string }>
  title: string
  body: string
  span?: 'full' | 'wide' | 'narrow'
  accent?: boolean
}

const FEATURES: Feature[] = [
  {
    icon: Camera,
    title: 'Screenshot & Vision',
    body: 'Capture any window or the full screen with one call. Returns base64 PNG/JPEG that Claude reads directly — no intermediate storage.',
    span: 'wide',
    accent: true,
  },
  {
    icon: Cpu,
    title: 'Process Control',
    body: 'List running processes, query CPU and memory, kill tasks. Full system visibility in a single tool call.',
    span: 'narrow',
  },
  {
    icon: Terminal,
    title: 'PowerShell Integration',
    body: 'Run arbitrary scripts with stdout, stderr, and exit code capture. Combine with click-and-type for mixed automation flows.',
    span: 'narrow',
  },
  {
    icon: MousePointer2,
    title: 'Native Input Injection',
    body: 'Click anywhere at pixel precision, type any Unicode text, send any keyboard shortcut. Built on Win32 SendInput — indistinguishable from a human.',
    span: 'wide',
    accent: true,
  },
  {
    icon: TreePine,
    title: 'Accessibility Tree',
    body: 'Traverse the full UIA accessibility tree. Find buttons, inputs, and labels by name or control type. Works on every Win32, WPF, and UWP application.',
    span: 'full',
  },
  {
    icon: Clipboard,
    title: 'Clipboard Access',
    body: 'Read and write the Windows clipboard. Pass data between the AI, the host system, and running applications instantly.',
    span: 'narrow',
  },
]

export default function FeatureGrid() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div className="mb-14">
        <p className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-3">Capabilities</p>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tighter text-zinc-100">
          Everything an agent needs to act.
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-zinc-800/60 rounded-2xl overflow-hidden border border-zinc-800/60">
        {FEATURES.map(({ icon: Icon, title, body, accent }) => (
          <div
            key={title}
            className={`bg-zinc-950 p-8 group hover:bg-zinc-900/60 transition-colors duration-200 ${
              accent ? 'lg:col-span-2' : ''
            }`}
          >
            <div className="w-9 h-9 rounded-lg bg-zinc-800 border border-zinc-700/60 flex items-center justify-center mb-5 group-hover:border-cyan-400/30 group-hover:bg-cyan-400/5 transition-all duration-200">
              <Icon className="w-4 h-4 text-zinc-400 group-hover:text-cyan-400 transition-colors duration-200" />
            </div>
            <h3 className="text-base font-semibold text-zinc-100 mb-2">{title}</h3>
            <p className="text-sm text-zinc-500 leading-relaxed">{body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
