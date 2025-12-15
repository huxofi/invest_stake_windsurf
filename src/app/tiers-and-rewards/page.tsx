"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/motion/reveal";
import { Progress } from "@/components/ui/progress";
import { tiers, type Tier } from "@/data/tiers";
import { cn } from "@/lib/cn";

function formatAED(n: number) {
  return new Intl.NumberFormat("en-AE", {
    style: "currency",
    currency: "AED",
    maximumFractionDigits: 0,
  }).format(n);
}

export default function TiersAndRewardsPage() {
  const reduceMotion = useReducedMotion();
  const [selected, setSelected] = React.useState<Tier>(tiers[0]);
  const [invest, setInvest] = React.useState<number>(selected.thresholdAED);
  const [invites, setInvites] = React.useState<number>(3);

  React.useEffect(() => {
    setInvest(selected.thresholdAED);
  }, [selected.thresholdAED]);

  const next = tiers.find((t) => t.thresholdAED > selected.thresholdAED) ?? selected;
  const progress = next.thresholdAED === selected.thresholdAED ? 100 : Math.round((invest / next.thresholdAED) * 100);
  const referralEarned = Math.max(0, invites) * selected.referralBonusAED;

  return (
    <div className="bg-white">
      <section className="bg-[color:var(--color-surface)]">
        <Container className="py-14 md:py-20">
          <Reveal>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 md:text-6xl">Tiers & Rewards</h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
              Gamified progression from Intro to Prestige.
            </p>
          </Reveal>

          <motion.div layout className="mt-10 grid gap-4 md:grid-cols-5">
            {tiers.map((t) => {
              const isSelected = t.name === selected.name;
              return (
                <motion.button
                  key={t.name}
                  layout
                  type="button"
                  onClick={() => setSelected(t)}
                  className={cn(
                    "relative overflow-hidden rounded-3xl border border-black/10 p-5 text-left shadow-sm transition",
                    isSelected ? "bg-white" : "bg-[color:var(--color-surface-subtle)] hover:bg-white",
                  )}
                >
                  <div className={cn("pointer-events-none absolute inset-0 opacity-70", `bg-gradient-to-br ${t.gradient}`)} />
                  <div className="relative">
                    <div className="text-xs font-semibold text-slate-600">{t.name}</div>
                    <div className="mt-2 text-lg font-extrabold text-slate-900">{t.cashbackPercent}%</div>
                    <div className="mt-1 text-xs text-slate-600">Cashback</div>

                    <AnimatePresence>
                      {isSelected ? (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.2 }}
                          className="mt-4 text-xs leading-5 text-slate-600"
                        >
                          Invest {formatAED(t.thresholdAED)} to unlock.
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>

                  {!reduceMotion && t.name === "Prestige" && isSelected ? (
                    <div className="pointer-events-none absolute inset-0">
                      {[...Array(10)].map((_, i) => (
                        <motion.span
                          key={i}
                          className="absolute h-1.5 w-1.5 rounded-full bg-amber-300"
                          initial={{ opacity: 0, x: 0, y: 0, scale: 0.6 }}
                          animate={{
                            opacity: [0, 1, 0],
                            x: [0, (i % 2 === 0 ? 1 : -1) * (30 + i * 6)],
                            y: [0, -40 - i * 6],
                            scale: [0.6, 1, 0.8],
                          }}
                          transition={{ duration: 0.9, delay: i * 0.03, ease: "easeOut" }}
                          style={{ left: `${20 + (i * 7) % 70}%`, top: "75%" }}
                        />
                      ))}
                    </div>
                  ) : null}
                </motion.button>
              );
            })}
          </motion.div>
        </Container>
      </section>

      <section className="bg-[color:var(--color-surface-subtle)]">
        <Container className="py-14 md:py-20">
          <div className="grid gap-8 md:grid-cols-2 md:items-start">
            <Reveal>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">Benefits</h2>
              <p className="mt-3 text-lg leading-8 text-slate-600">A detailed list of perks that updates with tier selection.</p>

              <div className="mt-6 rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
                <div className="text-sm font-semibold text-slate-900">Selected tier: {selected.name}</div>
                <div className="mt-4 grid gap-2 text-sm text-slate-700">
                  <div className="flex items-center justify-between">
                    <span>Cashback</span>
                    <span className="font-semibold text-emerald-600">{selected.cashbackPercent}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Referral bonus</span>
                    <span className="font-semibold text-slate-900">{formatAED(selected.referralBonusAED)}</span>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={selected.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="mt-5 grid gap-2"
                  >
                    {selected.perks.map((p) => (
                      <div key={p} className="rounded-2xl bg-[color:var(--color-surface-subtle)] p-3 text-sm text-slate-700">
                        {p}
                      </div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>
            </Reveal>

            <Reveal transition={{ duration: 0.5, delay: 0.08 }}>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">Your journey</h2>
              <p className="mt-3 text-lg leading-8 text-slate-600">Invest X to reach Y.</p>

              <div className="mt-6 rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
                <div className="text-sm font-semibold text-slate-900">Current tier threshold</div>
                <div className="mt-2 text-2xl font-extrabold text-slate-900">{formatAED(selected.thresholdAED)}</div>

                <div className="mt-6 text-sm font-semibold text-slate-900">Set investment amount</div>
                <input
                  className="mt-3 h-12 w-full rounded-2xl border border-black/10 bg-white px-4 text-sm outline-none focus:ring-2 focus:ring-[color:var(--color-brand-teal)]"
                  inputMode="numeric"
                  value={invest}
                  onChange={(e) => setInvest(Number(e.target.value || 0))}
                />

                <div className="mt-5">
                  <div className="mb-2 flex items-center justify-between text-xs text-slate-600">
                    <span>Progress to {next.name}</span>
                    <span className="font-semibold text-slate-900">{Math.max(0, Math.min(100, progress))}%</span>
                  </div>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Progress value={progress} />
                  </motion.div>
                </div>
              </div>

              <div className="mt-6 rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
                <div className="text-sm font-semibold text-slate-900">Referral calculator</div>
                <p className="mt-2 text-sm leading-6 text-slate-600">Invite a friend, get AED X.</p>

                <div className="mt-4 grid gap-3">
                  <input
                    className="h-12 rounded-2xl border border-black/10 bg-white px-4 text-sm outline-none focus:ring-2 focus:ring-[color:var(--color-brand-teal)]"
                    inputMode="numeric"
                    value={invites}
                    onChange={(e) => setInvites(Number(e.target.value || 0))}
                    placeholder="Number of friends"
                  />
                  <div className="rounded-2xl bg-[color:var(--color-surface-subtle)] p-4">
                    <div className="text-xs font-medium text-slate-500">Estimated reward</div>
                    <div className="mt-1 text-xl font-extrabold text-slate-900">{formatAED(referralEarned)}</div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </div>
  );
}
