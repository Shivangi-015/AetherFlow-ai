'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Sparkles, Zap } from 'lucide-react'
import { DemoModal } from './demo-modal'

export function Hero() {
  const counterRef = useRef<HTMLSpanElement>(null)
  const [demoOpen, setDemoOpen] = useState(false)

  // Live "pipelines running" counter — mutates textContent directly,
  // never triggers a React re-render.
  useEffect(() => {
    let current = 48213
    const node = counterRef.current
    if (node) node.textContent = current.toLocaleString()
    const id = setInterval(() => {
      current += Math.floor(Math.random() * 7) + 1
      if (counterRef.current) {
        counterRef.current.textContent = current.toLocaleString()
      }
    }, 1800)
    return () => clearInterval(id)
  }, [])

  return (
    <section
      id="top"
      className="relative overflow-hidden px-4 pt-36 pb-24 sm:pt-40 sm:pb-32"
    >
      {/* Animated background grid + glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(217,232,226,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(217,232,226,0.4) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
            maskImage:
              'radial-gradient(ellipse 70% 60% at 50% 0%, #000 40%, transparent 100%)',
            animation: 'grid-pan 18s linear infinite',
          }}
        />
        <div className="animate-float-slow absolute -top-20 left-1/4 size-72 rounded-full bg-primary/20 blur-3xl" />
        <div className="animate-float-slow absolute top-10 right-1/4 size-72 rounded-full bg-secondary/20 blur-3xl [animation-delay:3s]" />
      </div>

      <div className="relative mx-auto max-w-4xl text-center">
        <div className="reveal is-visible mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs font-medium text-mint backdrop-blur">
          <Sparkles className="size-3.5 text-primary" aria-hidden="true" />
          Now with natural-language pipeline generation
        </div>

        <h1 className="font-heading text-balance text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
          Turn plain English into{' '}
          <span className="text-primary">production data pipelines</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          AetherFlow AI ingests, transforms, and delivers your data
          automatically. Describe what you want and watch a fully orchestrated,
          observable pipeline build itself in seconds.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#pricing"
            className="group inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/30"
          >
            Start building free
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
          <button
            type="button"
            onClick={() => setDemoOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-card/60 px-6 py-3 text-sm font-semibold text-foreground backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50"
          >
            <Zap className="size-4 text-secondary" />
            Try AI demo
          </button>
        </div>

        {/* Live counter */}
        <div className="mt-12 inline-flex items-center gap-3 rounded-full border border-border bg-card/40 px-5 py-2.5 backdrop-blur">
          <span className="relative flex size-2.5">
            <span className="animate-pulse-glow absolute inline-flex size-full rounded-full bg-primary" />
            <span className="relative inline-flex size-2.5 rounded-full bg-primary" />
          </span>
          <span className="font-mono text-sm text-foreground">
            <span ref={counterRef} className="font-bold text-primary tabular-nums">
              48,213
            </span>{' '}
            <span className="text-muted-foreground">pipelines running now</span>
          </span>
        </div>
      </div>

      <DemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />
    </section>
  )
}
