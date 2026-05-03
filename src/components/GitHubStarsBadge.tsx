'use client'

import { useEffect, useState } from 'react'
import { Star } from 'lucide-react'

export default function GitHubStarsBadge() {
  const [stars, setStars] = useState<number | null>(null)

  useEffect(() => {
    fetch('/api/stats')
      .then((r) => r.json())
      .then((d) => setStars(d.stars))
      .catch(() => setStars(847))
  }, [])

  return (
    <a
      href="https://github.com/windows-mcp/windows-mcp-net"
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-zinc-700/60 bg-zinc-900/60 hover:border-zinc-600 hover:bg-zinc-800/60 transition-all duration-150 text-sm text-zinc-300"
    >
      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400/50" />
      <span className="font-mono text-xs">
        {stars === null ? '···' : stars.toLocaleString()}
      </span>
    </a>
  )
}
