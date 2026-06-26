import { MessageSquare, Settings2, Rocket } from 'lucide-react'
import { Reveal } from './reveal'

const STEPS = [
  {
    icon: MessageSquare,
    title: 'Describe it',
    body: 'Type what you want in plain language. AetherFlow understands sources, schedules, and transforms.',
  },
  {
    icon: Settings2,
    title: 'Review & refine',
    body: 'Inspect the auto-generated pipeline, tweak any step visually, and validate with sample data.',
  },
  {
    icon: Rocket,
    title: 'Ship & monitor',
    body: 'Deploy in one click. Watch live metrics, alerts, and lineage from a single dashboard.',
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-secondary">
            How it works
          </p>
          <h2 className="font-heading mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            From idea to pipeline in three steps
          </h2>
        </div>

        <div className="relative mt-14 grid gap-8 md:grid-cols-3">
          {/* connecting line */}
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-border to-transparent md:block"
          />
          {STEPS.map((step, i) => {
            const Icon = step.icon
            return (
              <Reveal key={step.title} delay={i * 120} className="relative text-center">
                <span className="relative z-10 mx-auto flex size-14 items-center justify-center rounded-2xl border border-border bg-card text-primary">
                  <Icon className="size-6" aria-hidden="true" />
                  <span className="font-mono absolute -right-2 -top-2 flex size-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {i + 1}
                  </span>
                </span>
                <h3 className="font-heading mt-5 text-lg font-semibold">
                  {step.title}
                </h3>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
                  {step.body}
                </p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
