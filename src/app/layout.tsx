import type { Metadata } from 'next'
import { Space_Grotesk } from 'next/font/google'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Windows-MCP.Net — Desktop Automation for AI Agents',
  description:
    'Give your AI agent a mouse and keyboard on Windows. A .NET MCP server exposing 14 native automation tools via the Model Context Protocol.',
  keywords: 'MCP, Windows automation, AI agent, Claude Desktop, .NET, PowerShell',
  openGraph: {
    title: 'Windows-MCP.Net',
    description: 'Give your AI agent a mouse and keyboard on Windows.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} font-sans bg-zinc-950 text-zinc-100 antialiased`}
      >
        {children}
      </body>
    </html>
  )
}
