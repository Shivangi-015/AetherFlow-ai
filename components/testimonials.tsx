'use client'

import { useCallback, useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'

const TESTIMONIALS = [
  {
    quote:
      'We replaced three internal tools with AetherFlow. Our data team ships pipelines in an afternoon instead of a sprint.',
    name: 'Mara Lindqvist',
    role: 'VP Data, Northwind',
  },
  {
    quote:
      'The natural-language builder is genuinely magic. I described our reporting flow and it just… built it, correctly.',
    name: 'Devon Park',
    role: 'Analytics Lead, Brightloom',
  },
  {
    quote:
      'Observability and lineage out of the box saved us during an audit. Onboarding took under a day.',
    name: 'Priya Nair',
    role: 'Head of Platform, Cobalt',
  },
]

const LOGOS = ['Northwind', 'Brightloom', 'Cobalt', 'Helix', 'Vantage']

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  const next = useCallback(
    () => setIndex((i) => (i + 1) % TESTIMONIALS.length),
    [],
  )
  const prev = () =>
    setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)

  useEffect(() => {
    if (paused) return
    const id = setInterval(next, 5000)
    return () => clearInterval(id)
  }, [paused, next])

  return (
    <section id="testimonials" className="px-4 py-24">
      <div className="mx-auto max-w-4xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-secondary">
            Loved by data teams
          </p>
          <h2 className="font-heading mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            Trusted in production worldwide
          </h2>
        </div>

        {/* Carousel */}
        <div
          className="glass relative mt-12 overflow-hidden rounded-2xl p-8 sm:p-12"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <Quote className="size-9 text-primary/40" aria-hidden="true" />
          <div
            className="mt-4 flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${index * 100}%)` }}
            aria-live="polite"
          >
            {TESTIMONIALS.map((t) => (
              <figure key={t.name} className="w-full shrink-0 px-1">
                <div className="mb-3 flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-primary text-primary" />
                  ))}
                </div>
                <blockquote className="text-pretty text-lg font-medium leading-relaxed text-foreground sm:text-xl">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-5 text-sm">
                  <span className="font-semibold text-foreground">{t.name}</span>
                  <span className="text-muted-foreground"> — {t.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-between">
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === index ? 'w-6 bg-primary' : 'w-2 bg-border'
                  }`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Logo strip */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 opacity-70">
          {LOGOS.map((logo) => (
            <span
              key={logo}
              className="font-heading text-lg font-bold tracking-tight text-muted-foreground"
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
