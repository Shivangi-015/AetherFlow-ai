'use client'

import { useEffect, useRef, useState } from 'react'
import { Check } from 'lucide-react'

/* ---- Multi-dimensional configuration matrix (no hardcoded final prices) ---- */
const PRICING_CONFIG = {
  // base price is monthly, in USD
  tiers: [
    {
      id: 'starter',
      name: 'Starter',
      baseMonthlyUSD: 29,
      tagline: 'For solo builders and small experiments.',
      features: ['5 active pipelines', '50 GB processed / mo', 'Community support', 'Daily scheduling'],
      popular: false,
    },
    {
      id: 'pro',
      name: 'Pro',
      baseMonthlyUSD: 79,
      tagline: 'For growing teams shipping in production.',
      features: ['Unlimited pipelines', '1 TB processed / mo', 'Priority support', 'Minute-level scheduling', 'Git versioning', 'Live observability'],
      popular: true,
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      baseMonthlyUSD: 249,
      tagline: 'For organizations with scale & compliance needs.',
      features: ['Everything in Pro', 'Unlimited processing', 'SSO & SAML', 'Dedicated support', 'Custom connectors', 'SOC 2 & audit logs'],
      popular: false,
    },
  ],
  currencies: {
    USD: { symbol: '$', rate: 1, locale: 'en-US' },
    EUR: { symbol: '€', rate: 0.92, locale: 'de-DE' },
    INR: { symbol: '₹', rate: 83, locale: 'en-IN' },
  },
  billing: {
    monthly: { factor: 1, discount: 0 },
    annual: { factor: 0.8, discount: 0.2 }, // 20% off
  },
} as const

type CurrencyKey = keyof typeof PRICING_CONFIG.currencies
type BillingKey = keyof typeof PRICING_CONFIG.billing

const CURRENCY_KEYS = Object.keys(PRICING_CONFIG.currencies) as CurrencyKey[]
const CURRENCY_FLAG: Record<CurrencyKey, string> = {
  USD: '🇺🇸',
  EUR: '🇪🇺',
  INR: '🇮🇳',
}

function computePrice(baseMonthlyUSD: number, currency: CurrencyKey, billing: BillingKey) {
  const { rate } = PRICING_CONFIG.currencies[currency]
  const { factor } = PRICING_CONFIG.billing[billing]
  return Math.round(baseMonthlyUSD * factor * rate)
}

function formatPrice(value: number, currency: CurrencyKey) {
  const { symbol, locale } = PRICING_CONFIG.currencies[currency]
  return `${symbol}${value.toLocaleString(locale)}`
}

export function Pricing() {
  const [currency, setCurrency] = useState<CurrencyKey>('USD')
  const [billing, setBilling] = useState<BillingKey>('monthly')

  // One ref per tier price node — we mutate textContent directly so a
  // currency/billing change updates ONLY the price text, with no re-render.
  const priceRefs = useRef<Record<string, HTMLSpanElement | null>>({})

  useEffect(() => {
    for (const tier of PRICING_CONFIG.tiers) {
      const node = priceRefs.current[tier.id]
      if (node) {
        const value = computePrice(tier.baseMonthlyUSD, currency, billing)
        node.textContent = formatPrice(value, currency)
      }
    }
  }, [currency, billing])

  return (
    <section id="pricing" className="px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-secondary">
            Pricing
          </p>
          <h2 className="font-heading mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            Simple pricing that scales with you
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            Switch billing or currency — prices update instantly.
          </p>
        </div>

        {/* Controls */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
          {/* Billing toggle */}
          <div
            className="relative flex items-center rounded-full border border-border bg-card/60 p-1 backdrop-blur"
            role="group"
            aria-label="Billing cycle"
          >
            {(['monthly', 'annual'] as BillingKey[]).map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setBilling(b)}
                aria-pressed={billing === b}
                className={`relative rounded-full px-4 py-2 text-sm font-medium capitalize transition-colors duration-200 ${
                  billing === b
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {b}
                {b === 'annual' && (
                  <span
                    className={`ml-1.5 rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                      billing === b ? 'bg-primary-foreground/15' : 'bg-secondary/20 text-secondary'
                    }`}
                  >
                    -20%
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Currency selector */}
          <div
            className="flex items-center gap-1 rounded-full border border-border bg-card/60 p-1 backdrop-blur"
            role="group"
            aria-label="Currency"
          >
            {CURRENCY_KEYS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCurrency(c)}
                aria-pressed={currency === c}
                className={`flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                  currency === c
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <span aria-hidden="true">{CURRENCY_FLAG[c]}</span>
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Tiers */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {PRICING_CONFIG.tiers.map((tier) => (
            <div
              key={tier.id}
              className={`glass relative flex flex-col rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 ${
                tier.popular
                  ? 'border-primary/60 shadow-2xl shadow-primary/10 lg:-translate-y-3'
                  : ''
              }`}
            >
              {tier.popular && (
                <span className="font-mono absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase tracking-wide text-primary-foreground">
                  Most popular
                </span>
              )}

              <h3 className="font-heading text-lg font-bold">{tier.name}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{tier.tagline}</p>

              <div className="mt-6 flex items-end gap-1.5">
                <span
                  ref={(el) => {
                    priceRefs.current[tier.id] = el
                  }}
                  className="font-heading text-4xl font-extrabold tabular-nums text-foreground"
                >
                  {formatPrice(
                    computePrice(tier.baseMonthlyUSD, 'USD', 'monthly'),
                    'USD',
                  )}
                </span>
                <span className="mb-1.5 text-sm text-muted-foreground">/ mo</span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                billed {billing === 'annual' ? 'annually' : 'monthly'}
              </p>

              <a
                href="#"
                className={`mt-6 rounded-xl px-4 py-2.5 text-center text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 ${
                  tier.popular
                    ? 'bg-primary text-primary-foreground hover:shadow-lg hover:shadow-primary/30'
                    : 'border border-border bg-card text-foreground hover:border-primary/50'
                }`}
              >
                {tier.id === 'enterprise' ? 'Contact sales' : 'Start free trial'}
              </a>

              <ul className="mt-7 space-y-3">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span className="text-mint">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
