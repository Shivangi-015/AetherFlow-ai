'use client'

import { useEffect, useRef, useState } from 'react'
import { CheckCircle2, Loader2, Sparkles, X } from 'lucide-react'

type DemoModalProps = {
  open: boolean
  onClose: () => void
}

const SUGGESTIONS = [
  'Sync Stripe payments to Snowflake every hour',
  'Clean and dedupe our CRM contacts nightly',
  'Stream IoT sensor data to a live dashboard',
]

const STEPS = [
  'Parsing your request',
  'Selecting connectors',
  'Generating transform steps',
  'Deploying pipeline',
]

export function DemoModal({ open, onClose }: DemoModalProps) {
  const [prompt, setPrompt] = useState('')
  const [running, setRunning] = useState(false)
  const [done, setDone] = useState(false)
  const [activeStep, setActiveStep] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 80)
    } else {
      // reset on close
      setPrompt('')
      setRunning(false)
      setDone(false)
      setActiveStep(-1)
    }
  }, [open])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (open) window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const build = () => {
    if (!prompt.trim() || running) return
    setRunning(true)
    setDone(false)
    setActiveStep(0)
    let step = 0
    const id = setInterval(() => {
      step += 1
      if (step >= STEPS.length) {
        clearInterval(id)
        setRunning(false)
        setDone(true)
      } else {
        setActiveStep(step)
      }
    }, 750)
  }

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-background/70 p-4 backdrop-blur-sm sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-label="AI pipeline demo"
      onClick={onClose}
    >
      <div
        className="glass-strong w-full max-w-lg rounded-2xl p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        style={{ animation: 'fade-up 0.3s cubic-bezier(0.22,1,0.36,1)' }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="size-4 text-primary" />
            <h2 className="font-heading text-base font-bold">AI pipeline builder</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close demo"
            className="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        </div>

        <p className="mt-3 text-sm text-muted-foreground">
          Describe a data workflow in plain English.
        </p>

        <div className="mt-4 flex gap-2">
          <input
            ref={inputRef}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && build()}
            placeholder="e.g. Load Shopify orders into BigQuery daily"
            className="min-w-0 flex-1 rounded-xl border border-border bg-background/60 px-4 py-2.5 text-sm text-foreground outline-none transition focus:border-primary/60 focus:ring-2 focus:ring-primary/20"
          />
          <button
            type="button"
            onClick={build}
            disabled={!prompt.trim() || running}
            className="shrink-0 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition disabled:opacity-50"
          >
            Build
          </button>
        </div>

        {!running && !done && (
          <div className="mt-4 flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setPrompt(s)}
                className="rounded-full border border-border bg-card/50 px-3 py-1.5 text-xs text-mint transition hover:border-primary/50"
              >
                {s}
              </button>
            ))}
          </div>
        )}

        {(running || done) && (
          <ul className="mt-5 space-y-2.5">
            {STEPS.map((label, i) => {
              const complete = done || i < activeStep
              const active = running && i === activeStep
              return (
                <li key={label} className="flex items-center gap-3 text-sm">
                  {complete ? (
                    <CheckCircle2 className="size-4 text-primary" />
                  ) : active ? (
                    <Loader2 className="size-4 animate-spin text-secondary" />
                  ) : (
                    <span className="size-4 rounded-full border border-border" />
                  )}
                  <span
                    className={
                      complete || active ? 'text-foreground' : 'text-muted-foreground'
                    }
                  >
                    {label}
                  </span>
                </li>
              )
            })}
          </ul>
        )}

        {done && (
          <div className="mt-5 rounded-xl border border-primary/30 bg-primary/10 px-4 py-3 text-sm text-foreground">
            <span className="font-semibold text-primary">Pipeline live.</span>{' '}
            Your workflow is deployed and orchestrating data. This is a demo —
            start free to build the real thing.
          </div>
        )}
      </div>
    </div>
  )
}
