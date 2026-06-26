import { ArrowRight, Workflow } from 'lucide-react'
import { Reveal } from './reveal'

const FOOTER_LINKS = [
  {
    heading: 'Product',
    links: ['Features', 'Pricing', 'Integrations', 'Changelog'],
  },
  {
    heading: 'Company',
    links: ['About', 'Blog', 'Careers', 'Contact'],
  },
  {
    heading: 'Resources',
    links: ['Docs', 'API', 'Status', 'Security'],
  },
]

export function CtaFooter() {
  return (
    <footer className="px-4 pb-10">
      {/* Final CTA */}
      <Reveal className="mx-auto max-w-6xl">
        <div className="glass-strong relative overflow-hidden rounded-3xl px-6 py-16 text-center sm:px-12">
          <div
            aria-hidden="true"
            className="animate-pulse-glow pointer-events-none absolute left-1/2 top-0 size-80 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl"
          />
          <div className="relative">
            <h2 className="font-heading mx-auto max-w-2xl text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              Start automating your data in minutes
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-muted-foreground">
              Join thousands of teams shipping reliable pipelines with AetherFlow
              AI. No credit card required.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#pricing"
                className="group inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/30"
              >
                Get started free
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-card/60 px-6 py-3 text-sm font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50"
              >
                Book a demo
              </a>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Footer */}
      <div className="mx-auto mt-16 max-w-6xl">
        <div className="grid gap-10 border-t border-border pt-12 md:grid-cols-[1.5fr_repeat(3,1fr)]">
          <div>
            <a href="#top" className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Workflow className="size-5" aria-hidden="true" />
              </span>
              <span className="font-heading text-lg font-bold tracking-tight">
                AetherFlow<span className="text-primary">.AI</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Intelligent data automation that turns natural language into
              production-grade pipelines.
            </p>
          </div>

          {FOOTER_LINKS.map((col) => (
            <div key={col.heading}>
              <h3 className="font-heading text-sm font-semibold">{col.heading}</h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} AetherFlow AI. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="transition-colors hover:text-foreground">
              Privacy
            </a>
            <a href="#" className="transition-colors hover:text-foreground">
              Terms
            </a>
            <a href="#" className="transition-colors hover:text-foreground">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
