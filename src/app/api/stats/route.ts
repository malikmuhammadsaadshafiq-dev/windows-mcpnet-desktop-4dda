import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const res = await fetch(
      'https://api.github.com/repos/windows-mcp/windows-mcp-net',
      {
        headers: { Accept: 'application/vnd.github.v3+json' },
        next: { revalidate: 3600 },
      }
    )
    if (res.ok) {
      const data = await res.json()
      return NextResponse.json({ stars: data.stargazers_count ?? 0 })
    }
  } catch {
    // fall through to mock
  }
  return NextResponse.json({ stars: 847 })
}
