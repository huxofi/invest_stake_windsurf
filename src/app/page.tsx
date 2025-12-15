"use client";

import Image from "next/image";
import Link from "next/link";
import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";

import { Container } from "@/components/layout/container";
import { CountUp } from "@/components/motion/count-up";
import { Marquee } from "@/components/motion/marquee";
import { Reveal } from "@/components/motion/reveal";
import { Progress } from "@/components/ui/progress";
import { properties } from "@/data/properties";
import { testimonials } from "@/data/testimonials";
import { cn } from "@/lib/cn";

const featuredItems = [
  { label: "Featured in Bloomberg" },
  { label: "Featured in Forbes" },
  { label: "Featured in Financial Times" },
  { label: "Regulated by DFSA" },
  { label: "Regulated by CMA" },
];

type LoopStep = "Browse" | "Invest" | "Earn" | "Sell";

const loopSteps: Array<{ key: LoopStep; title: LoopStep; description: string }> = [
  { key: "Browse", title: "Browse", description: "Explore opportunities and compare yield vs appreciation." },
  { key: "Invest", title: "Invest", description: "Invest in minutes with clear pricing and funding progress." },
  { key: "Earn", title: "Earn", description: "Earn monthly rental income and track performance in one place." },
  { key: "Sell", title: "Sell", description: "Exit with liquidity options and transparent timelines." },
];

function formatAED(n: number) {
  return new Intl.NumberFormat("en-AE", {
    style: "currency",
    currency: "AED",
    maximumFractionDigits: 0,
  }).format(n);
}

export default function HomePage() {
  const [activeStep, setActiveStep] = React.useState<LoopStep>("Browse");
  const [activeTestimonial, setActiveTestimonial] = React.useState(0);

  React.useEffect(() => {
    const t = window.setInterval(() => {
      setActiveTestimonial((i) => (i + 1) % testimonials.length);
    }, 5000);
    return () => window.clearInterval(t);
  }, []);

  return (
    <div className="bg-white">
      <section className="bg-[color:var(--color-surface)]">
        <Container className="grid items-center gap-10 py-16 md:grid-cols-2 md:py-20">
          <div className="space-y-6">
            <Reveal>
              <h1 className="text-balance text-4xl font-extrabold leading-[1.05] tracking-tight text-[color:var(--color-foreground)] md:text-6xl">
                Invest in Dubai and Saudi Arabia Real Estate
              </h1>
            </Reveal>
            <Reveal transition={{ duration: 0.5, delay: 0.06 }}>
              <p className="max-w-xl text-pretty text-lg leading-8 text-slate-600">
                10.1% average returns. A premium, app-like experience for building a diversified real estate portfolio.
              </p>
            </Reveal>
            <Reveal transition={{ duration: 0.5, delay: 0.12 }}>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href="#download"
                  className="inline-flex h-12 items-center justify-center rounded-xl bg-[color:var(--color-brand-teal)] px-5 text-base font-semibold text-slate-950 shadow-sm transition hover:brightness-95"
                >
                  Download App
                </Link>
                <Link
                  href="#signup"
                  className="inline-flex h-12 items-center justify-center rounded-xl border border-black/10 bg-white px-5 text-base font-semibold text-slate-900 shadow-sm transition hover:bg-black/[0.03]"
                >
                  Sign Up
                </Link>
              </div>
            </Reveal>

            <Reveal transition={{ duration: 0.5, delay: 0.18 }}>
              <div className="grid grid-cols-3 gap-4 rounded-2xl border border-black/5 bg-[color:var(--color-surface-subtle)] p-4 shadow-sm">
                <div className="space-y-1">
                  <div className="text-xs font-medium text-slate-500">Average returns</div>
                  <div className="text-lg font-semibold text-slate-900">10.1%</div>
                </div>
                <div className="space-y-1">
                  <div className="text-xs font-medium text-slate-500">Minimum</div>
                  <div className="text-lg font-semibold text-slate-900">AED 500</div>
                </div>
                <div className="space-y-1">
                  <div className="text-xs font-medium text-slate-500">Payout cadence</div>
                  <div className="text-lg font-semibold text-slate-900">Monthly</div>
                </div>
              </div>
            </Reveal>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-3xl border border-black/10 bg-white shadow-[0_18px_60px_-25px_rgba(0,0,0,0.35)]">
              <div className="flex items-center justify-between border-b border-black/5 px-5 py-4">
                <div className="text-sm font-semibold text-slate-900">Portfolio</div>
                <div className="text-xs font-medium text-slate-500">Dashboard mock</div>
              </div>
              <div className="grid gap-4 p-5">
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-[color:var(--color-surface-subtle)] p-4">
                    <div className="text-xs font-medium text-slate-500">Invested</div>
                    <div className="mt-1 text-xl font-bold text-slate-900">AED 128,500</div>
                  </div>
                  <div className="rounded-2xl bg-[color:var(--color-surface-subtle)] p-4">
                    <div className="text-xs font-medium text-slate-500">Monthly income</div>
                    <div className="mt-1 text-xl font-bold text-slate-900">AED 1,240</div>
                  </div>
                </div>
                <div className="rounded-2xl bg-[color:var(--color-surface-subtle)] p-4">
                  <div className="flex items-center justify-between">
                    <div className="text-xs font-medium text-slate-500">Total return</div>
                    <div className="text-sm font-semibold text-emerald-600">+10.34%</div>
                  </div>
                  <div className="mt-3 h-28 overflow-hidden rounded-xl">
                    <Image
                      src="https://images.unsplash.com/photo-1559526324-593bc073d938?auto=format&fit=crop&w=1600&q=80"
                      alt="App mockup"
                      width={1200}
                      height={500}
                      className="h-full w-full object-cover"
                      priority
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="pointer-events-none absolute -inset-x-10 -top-12 -z-10 h-48 bg-gradient-to-r from-[color:var(--color-brand-teal)]/15 via-transparent to-[color:var(--color-brand-teal)]/10 blur-2xl" />
          </motion.div>
        </Container>
      </section>

      <section className="border-y border-black/5 bg-white">
        <Container className="py-6">
          <Marquee items={featuredItems} />
        </Container>
      </section>

      <section className="bg-[color:var(--color-surface-subtle)]">
        <Container className="py-14 md:py-20">
          <Reveal>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
              Built for scale, regulated for trust
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <Reveal className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
              <div className="text-sm font-medium text-slate-500">Users</div>
              <div className="mt-2 text-4xl font-extrabold text-slate-900">
                <CountUp value={500} format={(n) => `${n}K+`} />
              </div>
            </Reveal>
            <Reveal className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm" transition={{ duration: 0.5, delay: 0.05 }}>
              <div className="text-sm font-medium text-slate-500">Transactions</div>
              <div className="mt-2 text-4xl font-extrabold text-slate-900">
                <CountUp value={13} format={(n) => `AED ${n / 10}B+`} />
              </div>
            </Reveal>
            <Reveal className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm" transition={{ duration: 0.5, delay: 0.1 }}>
              <div className="text-sm font-medium text-slate-500">Nationalities</div>
              <div className="mt-2 text-4xl font-extrabold text-slate-900">
                <CountUp value={80} format={(n) => `${n}+`} />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-white">
        <Container className="py-14 md:py-20">
          <div className="grid gap-10 md:grid-cols-2 md:items-start">
            <Reveal>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
                The Loop
              </h2>
              <p className="mt-3 text-lg leading-8 text-slate-600">
                Browse, invest, earn, and sell with a fluid, app-like experience.
              </p>

              <div className="mt-6 inline-flex rounded-2xl border border-black/10 bg-white p-1 shadow-sm">
                {loopSteps.map((s) => (
                  <button
                    key={s.key}
                    type="button"
                    onClick={() => setActiveStep(s.key)}
                    className={cn(
                      "h-10 rounded-xl px-4 text-sm font-semibold transition",
                      activeStep === s.key
                        ? "bg-[color:var(--color-surface-subtle)] text-slate-900"
                        : "text-slate-500 hover:text-slate-700",
                    )}
                  >
                    {s.title}
                  </button>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-black/5 bg-[color:var(--color-surface-subtle)] p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="text-sm font-semibold text-slate-900">{activeStep}</div>
                    <div className="mt-2 text-sm leading-6 text-slate-600">
                      {loopSteps.find((s) => s.key === activeStep)?.description}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </Reveal>

            <Reveal className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
              <div className="text-sm font-semibold text-slate-900">Example opportunity</div>
              <div className="mt-4 grid gap-4">
                {properties.slice(0, 2).map((p) => (
                  <div key={p.id} className="overflow-hidden rounded-2xl border border-black/5 bg-white">
                    <div className="relative h-28">
                      <Image src={p.imageUrl} alt={p.name} fill className="object-cover" />
                    </div>
                    <div className="space-y-3 p-4">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="text-sm font-semibold text-slate-900">{p.name}</div>
                          <div className="text-xs text-slate-500">{p.location}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-bold text-emerald-600">{p.annualizedReturnPercent.toFixed(2)}%</div>
                          <div className="text-xs text-slate-500">Annualized</div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-xs text-slate-600">
                        <span>{formatAED(p.priceAED)}</span>
                        <span>
                          Yield {p.yieldPercent.toFixed(1)}% · App {p.appreciationPercent.toFixed(2)}%
                        </span>
                      </div>
                      <Progress value={p.fundingProgressPercent} />
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-[color:var(--color-surface-subtle)]">
        <Container className="py-14 md:py-20">
          <Reveal>
            <div className="flex items-end justify-between gap-6">
              <div>
                <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
                  Live properties
                </h2>
                <p className="mt-2 text-lg text-slate-600">
                  Horizontal scroll of active or funded properties with distinct stats.
                </p>
              </div>
              <Link href="/properties" className="hidden text-sm font-semibold text-slate-900 hover:underline md:block">
                View all
              </Link>
            </div>
          </Reveal>

          <div className="mt-8 flex gap-4 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {properties.map((p, idx) => (
              <Reveal
                key={p.id}
                transition={{ duration: 0.5, delay: Math.min(idx * 0.03, 0.18) }}
                className="min-w-[280px] snap-start rounded-3xl border border-black/5 bg-white shadow-sm"
              >
                <div className="relative h-36 overflow-hidden rounded-t-3xl">
                  <Image src={p.imageUrl} alt={p.name} fill className="object-cover" />
                </div>
                <div className="space-y-3 p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-sm font-semibold text-slate-900">{p.name}</div>
                      <div className="text-xs text-slate-500">{p.location}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-emerald-600">{p.yieldPercent.toFixed(1)}%</div>
                      <div className="text-xs text-slate-500">Yield</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-xs text-slate-600">Appreciation</div>
                    <div className="text-xs font-semibold text-slate-900">{p.appreciationPercent.toFixed(2)}%</div>
                  </div>
                  <Progress value={p.fundingProgressPercent} />
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white">
        <Container className="py-14 md:py-20">
          <Reveal>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
              What investors say
            </h2>
          </Reveal>

          <div className="mt-8 overflow-hidden rounded-3xl border border-black/10 bg-[color:var(--color-surface-subtle)] p-6 shadow-sm">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="grid gap-5 md:grid-cols-[auto_1fr] md:items-center"
              >
                <div className="flex items-center gap-3">
                  <div className="relative h-12 w-12 overflow-hidden rounded-full ring-2 ring-white">
                    <Image
                      src={testimonials[activeTestimonial].avatarUrl}
                      alt={testimonials[activeTestimonial].name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-900">
                      {testimonials[activeTestimonial].name}
                    </div>
                    <div className="text-xs text-slate-500">Verified investor</div>
                  </div>
                </div>
                <div className="text-lg leading-8 text-slate-700">
                  “{testimonials[activeTestimonial].quote}”
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 flex gap-2">
              {testimonials.map((t, idx) => (
                <button
                  key={t.name}
                  type="button"
                  onClick={() => setActiveTestimonial(idx)}
                  aria-label={`Show testimonial ${idx + 1}`}
                  className={cn(
                    "h-2 w-2 rounded-full transition",
                    idx === activeTestimonial ? "bg-[color:var(--color-brand-teal)]" : "bg-black/10 hover:bg-black/20",
                  )}
                />
              ))}
            </div>
          </div>

          <div id="download" className="mt-16 rounded-3xl border border-black/10 bg-white p-8 shadow-sm">
            <div className="grid gap-6 md:grid-cols-2 md:items-center">
              <div>
                <div className="text-sm font-semibold text-slate-900">Download</div>
                <div className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
                  Get the Invest app
                </div>
                <div className="mt-2 text-sm leading-6 text-slate-600">
                  App store links are placeholders in v1.
                </div>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                <a
                  href="#"
                  className="inline-flex h-12 items-center justify-center rounded-xl bg-[color:var(--color-surface-subtle)] px-5 text-sm font-semibold text-slate-900"
                >
                  App Store
                </a>
                <a
                  href="#"
                  className="inline-flex h-12 items-center justify-center rounded-xl bg-[color:var(--color-surface-subtle)] px-5 text-sm font-semibold text-slate-900"
                >
                  Google Play
                </a>
              </div>
            </div>
          </div>

          <div id="signup" className="mt-6 rounded-3xl border border-black/10 bg-[color:var(--color-surface-subtle)] p-8 shadow-sm">
            <div className="grid gap-6 md:grid-cols-2 md:items-center">
              <div>
                <div className="text-sm font-semibold text-slate-900">Sign up</div>
                <div className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
                  Create your account
                </div>
                <div className="mt-2 text-sm leading-6 text-slate-600">
                  This is a v1 marketing placeholder. Connect to your auth flow later.
                </div>
              </div>
              <form className="grid gap-3">
                <input
                  className="h-12 rounded-xl border border-black/10 bg-white px-4 text-sm outline-none focus:ring-2 focus:ring-[color:var(--color-brand-teal)]"
                  placeholder="Email"
                  type="email"
                />
                <button
                  type="button"
                  className="inline-flex h-12 items-center justify-center rounded-xl bg-[color:var(--color-brand-teal)] px-5 text-sm font-semibold text-slate-950 transition hover:brightness-95"
                >
                  Continue
                </button>
              </form>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
