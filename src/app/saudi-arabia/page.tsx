"use client";

import Image from "next/image";
import * as React from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/cn";

const partners = ["Saudi Aramco", "Mubadala", "PIF", "NEOM", "Diriyah"]; 

const fundTypes = [
  {
    title: "Income",
    description: "Target steady distributions designed for investors who want predictable cashflow.",
  },
  {
    title: "Development",
    description: "Target growth through value creation and development cycles aligned with Vision 2030.",
  },
  {
    title: "Fix n' Lease",
    description: "Upgrade and lease to enhance rental yield while keeping the experience hands-off.",
  },
];

export default function SaudiArabiaPage() {
  const ref = React.useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [0, 80]);

  return (
    <div className="bg-white">
      <section ref={ref} className="relative overflow-hidden bg-[color:var(--color-surface)]">
        <motion.div style={{ y }} className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=2400&q=80"
            alt="Saudi Arabia skyline"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/10" />
        </motion.div>

        <Container className="relative py-20 md:py-28">
          <Reveal>
            <div className="text-xs font-semibold tracking-wide text-white/80">Saudi Arabia</div>
            <h1 className="mt-3 text-balance text-4xl font-extrabold tracking-tight text-white md:text-6xl">
              Vision 2030 investing
            </h1>
            <p className="mt-4 max-w-2xl text-pretty text-lg leading-8 text-white/80">
              A market on the rise, with long-term tailwinds and institutional-grade ambition.
            </p>
          </Reveal>

          <Reveal transition={{ duration: 0.5, delay: 0.08 }}>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur">
                <div className="text-sm font-semibold text-white">Funds</div>
                <div className="mt-2 text-sm leading-6 text-white/80">
                  Diversified exposure managed with a defined strategy.
                </div>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur">
                <div className="text-sm font-semibold text-white">Properties</div>
                <div className="mt-2 text-sm leading-6 text-white/80">
                  Direct, asset-level opportunities with transparent return components.
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-[color:var(--color-surface-subtle)]">
        <Container className="py-14 md:py-20">
          <Reveal>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
              Fund types
            </h2>
            <p className="mt-3 max-w-2xl text-lg leading-8 text-slate-600">
              Three distinct strategies designed for different investor objectives.
            </p>
          </Reveal>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={{
              hidden: {},
              show: {
                transition: { staggerChildren: 0.1 },
              },
            }}
            className="mt-8 grid gap-4 md:grid-cols-3"
          >
            {fundTypes.map((f, idx) => (
              <motion.div
                key={f.title}
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  show: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.5, ease: "easeOut", delay: idx * 0.02 },
                  },
                }}
                className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm"
              >
                <div className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  {f.title}
                </div>
                <div className="mt-4 text-sm leading-6 text-slate-600">{f.description}</div>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </section>

      <section className="bg-white">
        <Container className="py-14 md:py-20">
          <Reveal>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">Partners</h2>
            <p className="mt-3 max-w-2xl text-lg leading-8 text-slate-600">
              A premium ecosystem of recognizable institutions.
            </p>
          </Reveal>

          <Reveal transition={{ duration: 0.5, delay: 0.08 }}>
            <div className="mt-8 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
              {partners.map((p) => (
                <div
                  key={p}
                  className={cn(
                    "flex h-14 items-center justify-center rounded-2xl border border-black/10 bg-white text-sm font-semibold text-slate-700 shadow-sm",
                  )}
                >
                  {p}
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
