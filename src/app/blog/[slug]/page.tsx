import { notFound } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import CodeBlock from '@/components/CodeBlock'
import { blogPosts } from '@/data/blog'
import { formatDate } from '@/lib/utils'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import type { Metadata } from 'next'

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = blogPosts.find((p) => p.slug === params.slug)
  if (!post) return {}
  return { title: `${post.title} — Windows-MCP.Net`, description: post.summary }
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug)
  if (!post) notFound()

  const otherPosts = blogPosts.filter((p) => p.slug !== post.slug)

  return (
    <>
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <Link
          href="/blog/introducing-windows-mcp-net"
          className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-200 transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" /> All posts
        </Link>

        <header className="mb-12">
          <div className="flex items-center gap-3 mb-5">
            <span className="text-xs font-mono text-zinc-500">{formatDate(post.date)}</span>
            <span className="text-zinc-700">·</span>
            <span className="text-xs text-zinc-500">{post.readTime} min read</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tighter text-zinc-100 mb-5 leading-tight">
            {post.title}
          </h1>
          <p className="text-base text-zinc-400 leading-relaxed mb-6">{post.summary}</p>
          <div className="flex items-center gap-3 pt-5 border-t border-zinc-800">
            <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-xs font-bold text-zinc-400">
              {post.author.split(' ').map((n) => n[0]).join('')}
            </div>
            <div>
              <p className="text-sm font-medium text-zinc-200">{post.author}</p>
              <p className="text-xs text-zinc-600">{post.authorRole}</p>
            </div>
          </div>
        </header>

        <article className="space-y-8">
          {post.sections.map((section, i) => (
            <div key={i}>
              {section.heading && (
                <h2 className="text-xl font-bold text-zinc-100 mb-3 mt-10">{section.heading}</h2>
              )}
              {section.body && (
                <p className="text-base text-zinc-400 leading-relaxed">{section.body}</p>
              )}
              {section.code && (
                <CodeBlock code={section.code} lang={section.lang ?? 'text'} className="mt-3" />
              )}
            </div>
          ))}
        </article>

        {otherPosts.length > 0 && (
          <div className="mt-16 pt-10 border-t border-zinc-800">
            <p className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-5">More posts</p>
            <div className="space-y-4">
              {otherPosts.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="group flex items-start gap-4 p-4 rounded-xl border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900/40 transition-all duration-150"
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-zinc-200 group-hover:text-cyan-400 transition-colors line-clamp-1">
                      {p.title}
                    </p>
                    <p className="text-xs text-zinc-600 mt-0.5">{formatDate(p.date)} · {p.readTime} min read</p>
                  </div>
                  <ArrowLeft className="w-4 h-4 text-zinc-700 rotate-180 flex-shrink-0 mt-0.5 group-hover:text-cyan-400 transition-colors" />
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  )
}
