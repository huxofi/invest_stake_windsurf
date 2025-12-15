"use client";

import Image from "next/image";
import * as React from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";

import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/motion/reveal";
import { Progress } from "@/components/ui/progress";
import { properties, type Property, type PropertyStatus } from "@/data/properties";
import { cn } from "@/lib/cn";

type LocationFilter = "All" | Property["location"];

type ViewMode = "List" | "Map";

function formatAED(n: number) {
  return new Intl.NumberFormat("en-AE", {
    style: "currency",
    currency: "AED",
    maximumFractionDigits: 0,
  }).format(n);
}

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function PropertiesPage() {
  const [location, setLocation] = React.useState<LocationFilter>("All");
  const [status, setStatus] = React.useState<"All" | PropertyStatus>("All");
  const [view, setView] = React.useState<ViewMode>("List");

  const filtered = React.useMemo(() => {
    return properties.filter((p) => {
      if (location !== "All" && p.location !== location) return false;
      if (status !== "All" && p.status !== status) return false;
      return true;
    });
  }, [location, status]);

  return (
    <div className="bg-[color:var(--color-surface-subtle)]">
      <section className="bg-white">
        <Container className="py-10 md:py-14">
          <Reveal>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl">Properties</h1>
            <p className="mt-3 max-w-2xl text-lg leading-8 text-slate-600">
              Browse opportunities and filter by location or status.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="sticky top-16 z-40 border-y border-black/5 bg-white/80 backdrop-blur">
        <Container className="flex flex-col gap-3 py-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <div className="text-xs font-semibold text-slate-500">Location</div>
            {(["All", "Dubai Marina", "Downtown", "Business Bay"] as LocationFilter[]).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLocation(l)}
                className={cn(
                  "h-9 rounded-full px-4 text-sm font-semibold transition",
                  l === location
                    ? "bg-[color:var(--color-surface-subtle)] text-slate-900"
                    : "bg-white text-slate-600 hover:bg-black/[0.03]",
                )}
              >
                {l}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="text-xs font-semibold text-slate-500">Status</div>
            {(["All", "Available", "Funded"] as Array<"All" | PropertyStatus>).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStatus(s)}
                className={cn(
                  "h-9 rounded-full px-4 text-sm font-semibold transition",
                  s === status
                    ? "bg-[color:var(--color-surface-subtle)] text-slate-900"
                    : "bg-white text-slate-600 hover:bg-black/[0.03]",
                )}
              >
                {s}
              </button>
            ))}

            <div className="ml-2 h-6 w-px bg-black/10" />
            {(["List", "Map"] as ViewMode[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setView(m)}
                className={cn(
                  "h-9 rounded-full px-4 text-sm font-semibold transition",
                  m === view
                    ? "bg-[color:var(--color-surface-subtle)] text-slate-900"
                    : "bg-white text-slate-600 hover:bg-black/[0.03]",
                )}
              >
                {m}
              </button>
            ))}
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-10 md:py-14">
          <AnimatePresence mode="wait">
            {view === "Map" ? (
              <motion.div
                key="map"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="grid gap-4 lg:grid-cols-[1fr_420px]"
              >
                <div className="relative min-h-[520px] overflow-hidden rounded-3xl border border-black/10 bg-white shadow-sm">
                  <div className="absolute inset-0 bg-gradient-to-b from-black/[0.03] to-transparent" />
                  <div className="absolute left-6 top-6 rounded-2xl bg-white/90 px-4 py-2 text-sm font-semibold text-slate-900 shadow-sm ring-1 ring-black/10">
                    Map view (v1 placeholder)
                  </div>
                  <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-white/90 p-4 text-sm text-slate-600 shadow-sm ring-1 ring-black/10">
                    Mapbox integration can be added later. Pins would link to property cards.
                  </div>
                </div>

                <div className="grid gap-3">
                  {filtered.slice(0, 5).map((p) => (
                    <div key={p.id} className="rounded-3xl border border-black/10 bg-white p-4 shadow-sm">
                      <div className="text-sm font-semibold text-slate-900">{p.name}</div>
                      <div className="mt-1 text-xs text-slate-500">{p.location}</div>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="text-sm font-bold text-emerald-600">{p.annualizedReturnPercent.toFixed(2)}%</div>
                        <div className="text-xs text-slate-500">Annualized</div>
                      </div>
                      <div className="mt-3">
                        <Progress value={p.fundingProgressPercent} />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="list"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="show"
                  className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
                >
                  <AnimatePresence>
                    {filtered.map((p) => (
                      <motion.div
                        key={p.id}
                        variants={cardVariants}
                        layout
                        exit={{ opacity: 0, scale: 0.96 }}
                        whileHover={{ scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 260, damping: 24 }}
                        className="overflow-hidden rounded-3xl border border-black/10 bg-white shadow-sm"
                      >
                        <div className="relative h-44">
                          <Image src={p.imageUrl} alt={p.name} fill className="object-cover" />
                          <div className="absolute left-4 top-4 flex gap-2">
                            {p.badges.map((b) => (
                              <span
                                key={b}
                                className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-900 ring-1 ring-black/10"
                              >
                                {b}
                              </span>
                            ))}
                          </div>
                          <div className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-900 ring-1 ring-black/10">
                            {p.status}
                          </div>
                        </div>

                        <div className="space-y-4 p-5">
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <div className="text-sm font-semibold text-slate-900">{p.name}</div>
                              <div className="mt-1 text-xs text-slate-500">{p.location}</div>
                            </div>
                            <div className="text-right">
                              <div className="text-lg font-extrabold text-emerald-600">
                                {p.annualizedReturnPercent.toFixed(2)}%
                              </div>
                              <div className="text-xs text-slate-500">Annualized</div>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <div className="text-xs font-medium text-slate-500">Price</div>
                              <div className="text-sm font-semibold text-slate-900">{formatAED(p.priceAED)}</div>
                            </div>
                            <div>
                              <div className="text-xs font-medium text-slate-500">Funding</div>
                              <div className="text-sm font-semibold text-slate-900">
                                {p.fundingProgressPercent}%
                              </div>
                            </div>
                          </div>

                          <Progress value={p.fundingProgressPercent} />

                          <div className="flex items-center justify-between border-t border-black/5 pt-4 text-xs text-slate-600">
                            {p.status === "Funded" ? (
                              <span>
                                Funded date: <span className="font-semibold text-slate-900">{p.fundedDate}</span>
                              </span>
                            ) : (
                              <span>
                                Investors: <span className="font-semibold text-slate-900">{p.investorsCount}</span>
                              </span>
                            )}
                            <span className="font-semibold text-emerald-600">
                              +{p.yieldPercent.toFixed(1)}% yield
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>

                {filtered.length === 0 ? (
                  <div className="mt-10 rounded-3xl border border-black/10 bg-white p-8 text-sm text-slate-600 shadow-sm">
                    No properties match your filters.
                  </div>
                ) : null}
              </motion.div>
            )}
          </AnimatePresence>
        </Container>
      </section>
    </div>
  );
}
