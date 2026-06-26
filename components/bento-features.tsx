'use client'

import { useEffect, useRef, useState } from 'react'
import {
  ChevronDown,
  Database,
  GitBranch,
  Gauge,
  Lock,
  Sparkles,
  Workflow,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

type Tone = 'featured' | 'highlight' | 'default'

type Feature = {
  id: string
  title: string
  description: string
  icon: LucideIcon
  /** tailwind placement on the lg bento grid */
  span: string
  tone: Tone
  /** short stat shown as an eyebrow on emphasis cards */
  stat?: string
}

const FEATURES: Feature[] = [
  {
    id: 'nl',
    title: 'Natural-language builder',
    description:
      'Describe outcomes in plain English. AetherFlow drafts connectors, transforms, and schedules automatically.',
    icon: Sparkles,
    span: 'lg:col-span-8 lg:row-span-2',
    tone: 'featured',
  },
  {
    id: 'connectors',
    title: '300+ connectors',
    description:
      'Databases, warehouses, SaaS apps, and streaming sources — wired up in clicks.',
    icon: Database,
    span: 'lg:col-span-4',
    tone: 'highlight',
    stat: 'Integrations',
  },
  {
    id: 'orchestration',
    title: 'Smart orchestration',
    description:
      'Dependency-aware scheduling with automatic retries and backfills.',
    icon: Workflow,
    span: 'lg:col-span-4',
    tone: 'default',
  },
  {
    id: 'versioning',
    title: 'Git-style versioning',
    description:
      'Branch, review, and roll back pipelines with full lineage history.',
    icon: GitBranch,
    span: 'lg:col-span-4',
    tone: 'default',
  },
  {
    id: 'observability',
    title: 'Live observability',
    description:
      'Real-time metrics, anomaly alerts, and cost insights on every run.',
    icon: Gauge,
    span: 'lg:col-span-4',
    tone: 'default',
  },
  {
    id: 'security',
    title: 'Enterprise security',
    description:
      'SOC 2 Type II, end-to-end encryption, and granular role-based access.',
    icon: Lock,
    span: 'lg:col-span-4',
    tone: 'highlight',
    stat: 'Compliance',
  },
]

export function BentoFeatures() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isMobile, setIsMobile] = useState(false)
  const [openId, setOpenId] = useState<string>(FEATURES[0].id)
  // Tracks the last card the user hovered/focused on desktop.
  const lastInteractedRef = useRef<string>(FEATURES[0].id)

  // ResizeObserver drives the bento <-> accordion switch and
  // persists the user's last-interacted card into the accordion.
  useEffect(() => {
    const node = sectionRef.current
    if (!node) return
    let wasMobile = window.innerWidth < 768
    setIsMobile(wasMobile)

    const observer = new ResizeObserver(() => {
      const nowMobile = window.innerWidth < 768
      if (nowMobile !== wasMobile) {
        if (nowMobile) {
          // Switching to mobile: open whichever card was last hovered.
          setOpenId(lastInteractedRef.current)
        }
        wasMobile = nowMobile
        setIsMobile(nowMobile)
      }
    })
    observer.observe(document.documentElement)
    return () => observer.disconnect()
  }, [])

  const noteInteraction = (id: string) => {
    lastInteractedRef.current = id
  }

  return (
    <section
      id="features"
      className="relative px-4 py-24"
      ref={sectionRef}
    >
      {/* ambient section lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/3 -z-10 mx-auto h-[420px] max-w-4xl rounded-full bg-primary/5 blur-[120px]"
      />
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
            Platform
          </p>
          <h2 className="font-heading mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            Everything you need to move data
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            One intelligent platform replaces the tangle of scripts, schedulers,
            and monitoring tools.
          </p>
        </div>

        {/* Desktop / tablet: asymmetric bento grid */}
        {!isMobile && (
          <div className="mt-14 grid auto-rows-[minmax(180px,auto)] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
            {FEATURES.map((f, i) => (
              <BentoCard
                key={f.id}
                feature={f}
                index={i}
                onInteract={() => noteInteraction(f.id)}
              />
            ))}
          </div>
        )}

        {/* Mobile: accordion */}
        {isMobile && (
          <div className="mt-10 flex flex-col gap-3">
            {FEATURES.map((f) => (
              <AccordionItem
                key={f.id}
                feature={f}
                open={openId === f.id}
                onToggle={() =>
                  setOpenId((cur) => (cur === f.id ? '' : f.id))
                }
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

function BentoCard({
  feature,
  index,
  onInteract,
}: {
  feature: Feature
  index: number
  onInteract: () => void
}) {
  if (feature.tone === 'featured') {
    return <FeaturedCard feature={feature} index={index} onInteract={onInteract} />
  }

  const Icon = feature.icon
  const isHighlight = feature.tone === 'highlight'

  return (
    <article
      onMouseEnter={onInteract}
      onFocus={onInteract}
      tabIndex={0}
      style={{
        animation: 'fade-up 0.6s cubic-bezier(0.22,1,0.36,1) both',
        animationDelay: `${index * 70}ms`,
      }}
      className={`group bento-surface gradient-ring relative flex flex-col overflow-hidden rounded-[26px] p-6 outline-none transition-[transform,box-shadow] duration-[400ms] ease-out hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-30px_rgba(0,0,0,0.85)] focus-visible:-translate-y-1.5 ${feature.span}`}
    >
      {/* corner glow — brighter on highlight cards */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-12 -top-12 size-44 rounded-full blur-3xl transition-all duration-500 ${
          isHighlight
            ? 'bg-primary/10 group-hover:bg-primary/20'
            : 'bg-primary/0 group-hover:bg-primary/12'
        }`}
      />
      <div className="relative flex h-full flex-col">
        <div className="flex items-center justify-between">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-muted text-primary ring-1 ring-inset ring-border transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:ring-primary/40">
            <Icon
              className="size-5 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
              aria-hidden="true"
            />
          </span>
          {feature.stat && (
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-secondary">
              {feature.stat}
            </span>
          )}
        </div>
        <h3 className="font-heading mt-5 text-lg font-semibold tracking-tight">
          {feature.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {feature.description}
        </p>
      </div>
    </article>
  )
}

function FeaturedCard({
  feature,
  index,
  onInteract,
}: {
  feature: Feature
  index: number
  onInteract: () => void
}) {
  const Icon = feature.icon
  const particles = [
    { top: '18%', left: '12%', dx: '10px', dy: '-14px', delay: '0s', size: 'size-1.5' },
    { top: '30%', left: '82%', dx: '-12px', dy: '10px', delay: '1.2s', size: 'size-1' },
    { top: '68%', left: '20%', dx: '8px', dy: '12px', delay: '0.6s', size: 'size-1' },
    { top: '74%', left: '74%', dx: '-10px', dy: '-10px', delay: '1.8s', size: 'size-1.5' },
    { top: '46%', left: '8%', dx: '12px', dy: '8px', delay: '2.4s', size: 'size-1' },
  ]

  return (
    <article
      onMouseEnter={onInteract}
      onFocus={onInteract}
      tabIndex={0}
      style={{
        animation: 'fade-up 0.6s cubic-bezier(0.22,1,0.36,1) both',
        animationDelay: `${index * 70}ms`,
      }}
      className={`group bento-surface gradient-ring gradient-ring-strong relative flex flex-col justify-between overflow-hidden rounded-[28px] p-8 outline-none transition-[transform,box-shadow] duration-[450ms] ease-out hover:-translate-y-1.5 hover:shadow-[0_40px_90px_-40px_rgba(0,0,0,0.9)] focus-visible:-translate-y-1.5 ${feature.span}`}
    >
      {/* layered ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 size-72 rounded-full bg-primary/15 blur-[90px] transition-all duration-700 group-hover:bg-primary/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 size-72 rounded-full bg-secondary/15 blur-[90px] transition-all duration-700 group-hover:bg-secondary/22"
      />

      {/* orbit + glowing core, echoing the reference orb */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-6 top-1/2 hidden size-64 -translate-y-1/2 items-center justify-center sm:flex lg:right-10"
      >
        <div className="animate-orbit absolute inset-0 rounded-full border border-border" />
        <div className="animate-orbit-reverse absolute inset-6 rounded-full border border-border/70" />
        <div className="animate-orbit absolute inset-12 rounded-full border border-primary/20" />
        {/* core */}
        <div className="animate-core-pulse relative size-28 rounded-full bg-[radial-gradient(circle_at_35%_30%,#ffd34d,#ff9932_42%,rgba(255,153,50,0)_72%)] blur-[2px]" />
        <div className="absolute size-10 rounded-full bg-primary/90 blur-md" />
        {/* orbiting dot */}
        <div className="animate-orbit absolute inset-0">
          <span className="absolute -top-1 left-1/2 size-2.5 -translate-x-1/2 rounded-full bg-primary shadow-[0_0_12px_rgba(255,200,1,0.9)]" />
        </div>
      </div>

      {/* floating particles */}
      {particles.map((p, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={`animate-drift pointer-events-none absolute rounded-full bg-mint/60 ${p.size}`}
          style={{
            top: p.top,
            left: p.left,
            // @ts-expect-error custom props consumed by the drift keyframes
            '--dx': p.dx,
            '--dy': p.dy,
            animationDelay: p.delay,
          }}
        />
      ))}

      <div className="relative max-w-sm">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/60 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
          <Sparkles className="size-3" aria-hidden="true" />
          Featured
        </span>
        <span className="mt-6 flex size-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-[0_0_30px_-6px_rgba(255,200,1,0.6)] transition-transform duration-300 group-hover:scale-105">
          <Icon className="size-7" aria-hidden="true" />
        </span>
      </div>

      <div className="relative mt-8 max-w-md">
        <h3 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
          {feature.title}
        </h3>
        <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
          {feature.description}
        </p>
        <p className="mt-5 font-mono text-xs text-secondary">
          {'> aetherflow build "sync stripe to snowflake nightly"'}
        </p>
      </div>
    </article>
  )
}

function AccordionItem({
  feature,
  open,
  onToggle,
}: {
  feature: Feature
  open: boolean
  onToggle: () => void
}) {
  const Icon = feature.icon
  const panelRef = useRef<HTMLDivElement>(null)
  return (
    <div className="bento-surface gradient-ring overflow-hidden rounded-[22px]">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center gap-3 px-5 py-4 text-left"
      >
        <span
          className={`flex size-10 items-center justify-center rounded-xl transition-colors duration-300 ${
            open
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted text-primary'
          }`}
        >
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <span className="font-heading flex-1 font-semibold tracking-tight">
          {feature.title}
        </span>
        <ChevronDown
          className={`size-5 text-muted-foreground transition-transform duration-300 ${
            open ? 'rotate-180 text-primary' : ''
          }`}
        />
      </button>
      <div
        ref={panelRef}
        style={{
          maxHeight: open ? `${panelRef.current?.scrollHeight ?? 200}px` : '0px',
        }}
        className="overflow-hidden transition-[max-height] duration-[400ms] ease-in-out"
      >
        <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">
          {feature.description}
        </p>
      </div>
    </div>
  )
}
