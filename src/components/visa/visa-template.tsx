"use client";

import * as React from "react";

import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/motion/reveal";
import { Accordion } from "@/components/ui/accordion";
import { AnimatedCheck } from "@/components/visa/animated-check";
import { cn } from "@/lib/cn";

function formatAED(n: number) {
  return new Intl.NumberFormat("en-AE", {
    style: "currency",
    currency: "AED",
    maximumFractionDigits: 0,
  }).format(n);
}

export function VisaTemplate({
  eyebrow,
  title,
  subtitle,
  theme = "trust",
  benefits,
  requirements,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  theme?: "trust" | "teal";
  benefits: Array<{ title: string; description: string }>;
  requirements: Array<{ title: string; content: React.ReactNode }>;
}) {
  const [investment, setInvestment] = React.useState<number>(2000000);

  const traditionalCost = Math.round(investment * 0.06);
  const stakeCost = Math.round(investment * 0.03);
  const savings = Math.max(0, traditionalCost - stakeCost);

  const accent = theme === "trust" ? "var(--color-trust-blue)" : "var(--color-brand-teal)";

  return (
    <div className={cn("bg-white", theme === "trust" && "text-slate-900")}>
      <section className="relative overflow-hidden border-b border-black/5 bg-white">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/[0.02] to-transparent" />
        <Container className="relative py-14 md:py-20">
          <Reveal>
            <div className="text-xs font-semibold tracking-wide text-slate-600">{eyebrow}</div>
            <h1 className="mt-3 text-balance text-4xl font-extrabold tracking-tight text-slate-900 md:text-6xl">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-pretty text-lg leading-8 text-slate-600">
              {subtitle}
            </p>
          </Reveal>

          <Reveal transition={{ duration: 0.5, delay: 0.08 }}>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {benefits.map((b) => (
                <div
                  key={b.title}
                  className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm"
                >
                  <div
                    className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[color:var(--color-surface-subtle)]"
                    style={{ color: accent }}
                  >
                    <AnimatedCheck className="h-5 w-5" />
                  </div>
                  <div className="mt-4 text-sm font-semibold text-slate-900">{b.title}</div>
                  <div className="mt-2 text-sm leading-6 text-slate-600">{b.description}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-[color:var(--color-surface-subtle)]">
        <Container className="py-14 md:py-20">
          <Reveal>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
              Cost calculator
            </h2>
            <p className="mt-3 max-w-2xl text-lg leading-8 text-slate-600">
              Compare “Traditional Cost” vs “Stake Cost” and highlight potential savings.
            </p>
          </Reveal>

          <Reveal transition={{ duration: 0.5, delay: 0.08 }}>
            <div className="mt-8 grid gap-4 rounded-3xl border border-black/10 bg-white p-6 shadow-sm md:grid-cols-2">
              <div>
                <div className="text-sm font-semibold text-slate-900">Investment amount (AED)</div>
                <input
                  value={investment}
                  onChange={(e) => setInvestment(Number(e.target.value || 0))}
                  inputMode="numeric"
                  className="mt-3 h-12 w-full rounded-2xl border border-black/10 bg-white px-4 text-sm outline-none focus:ring-2"
                  style={{ boxShadow: "0 0 0 0 transparent" }}
                />
                <div className="mt-2 text-xs text-slate-500">This is a v1 illustrative calculator.</div>
              </div>

              <div className="grid gap-3">
                <div className="rounded-2xl bg-[color:var(--color-surface-subtle)] p-4">
                  <div className="text-xs font-medium text-slate-500">Traditional Cost</div>
                  <div className="mt-1 text-xl font-extrabold text-slate-900">{formatAED(traditionalCost)}</div>
                </div>
                <div className="rounded-2xl bg-[color:var(--color-surface-subtle)] p-4">
                  <div className="text-xs font-medium text-slate-500">Stake Cost</div>
                  <div className="mt-1 text-xl font-extrabold text-slate-900">{formatAED(stakeCost)}</div>
                </div>
                <div className="rounded-2xl p-4" style={{ backgroundColor: `color-mix(in srgb, ${accent} 12%, white)` }}>
                  <div className="text-xs font-medium text-slate-600">Savings</div>
                  <div className="mt-1 text-xl font-extrabold" style={{ color: accent }}>
                    {formatAED(savings)}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-white">
        <Container className="py-14 md:py-20">
          <Reveal>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
              Eligibility checklist
            </h2>
            <p className="mt-3 max-w-2xl text-lg leading-8 text-slate-600">
              Accordion list of requirements with smooth height animation.
            </p>
          </Reveal>

          <Reveal transition={{ duration: 0.5, delay: 0.08 }}>
            <div className="mt-8 grid gap-8 md:grid-cols-2 md:items-start">
              <Accordion items={requirements} />

              <div className="rounded-3xl border border-black/10 bg-[color:var(--color-surface-subtle)] p-6">
                <div className="text-sm font-semibold text-slate-900">Common requirements</div>
                <div className="mt-4 grid gap-3">
                  {["Valid passport", "Proof of funds", "Medical insurance"].map((t) => (
                    <div key={t} className="flex items-center gap-3 rounded-2xl bg-white p-4">
                      <div className="text-[color:var(--color-trust-blue)]">
                        <AnimatedCheck className="h-5 w-5" />
                      </div>
                      <div className="text-sm font-medium text-slate-700">{t}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
