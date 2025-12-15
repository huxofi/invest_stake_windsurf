"use client";

import * as React from "react";

import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/motion/reveal";
import { SegmentedToggle } from "@/components/ui/segmented-toggle";
import { cn } from "@/lib/cn";

type Inventory = "Off-plan" | "Ready";

type RowKey = "Commission" | "Paperwork" | "Transparency" | "Speed";

const rows: Array<{
  key: RowKey;
  stakeOne: string;
  traditional: string;
  positive?: boolean;
}> = [
  { key: "Commission", stakeOne: "Lower / transparent", traditional: "High / variable", positive: true },
  { key: "Paperwork", stakeOne: "Digital-first", traditional: "Manual / fragmented", positive: true },
  { key: "Transparency", stakeOne: "Live tracking", traditional: "Opaque", positive: true },
  { key: "Speed", stakeOne: "Fast reserve-to-close", traditional: "Slow timelines", positive: true },
];

export default function StakeOnePage() {
  const [inventory, setInventory] = React.useState<Inventory>("Off-plan");
  const [hovered, setHovered] = React.useState<RowKey | null>(null);

  return (
    <div className="bg-[color:var(--color-premium-navy)] text-white">
      <section>
        <Container className="py-16 md:py-20">
          <Reveal>
            <div className="text-xs font-semibold tracking-wide text-white/70">StakeOne</div>
            <h1 className="mt-3 text-balance text-4xl font-extrabold tracking-tight md:text-6xl">Own Full Properties</h1>
            <p className="mt-4 max-w-2xl text-pretty text-lg leading-8 text-white/70">
              Premium access for investors who want full ownership with a modern, streamlined experience.
            </p>
          </Reveal>

          <Reveal transition={{ duration: 0.5, delay: 0.08 }}>
            <div className="mt-10 overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur">
              <div className="grid grid-cols-3 border-b border-white/10 px-6 py-4 text-xs font-semibold text-white/70">
                <div>StakeOne vs Traditional Brokers</div>
                <div className="text-center">StakeOne</div>
                <div className="text-center">Traditional</div>
              </div>

              <div className="divide-y divide-white/10">
                {rows.map((r, idx) => {
                  const dim = hovered && hovered !== r.key;
                  return (
                    <div
                      key={r.key}
                      onMouseEnter={() => setHovered(r.key)}
                      onMouseLeave={() => setHovered(null)}
                      className={cn(
                        "grid grid-cols-3 px-6 py-4 transition",
                        idx % 2 === 1 && "bg-white/[0.04]",
                        dim && "opacity-50",
                      )}
                    >
                      <div className="text-sm font-semibold text-white">{r.key}</div>
                      <div className="text-center text-sm font-semibold text-emerald-300">✓ {r.stakeOne}</div>
                      <div className="text-center text-sm font-semibold text-white/60">✕ {r.traditional}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-black/10">
        <Container className="py-14 md:py-20">
          <div className="grid gap-8 md:grid-cols-2 md:items-start">
            <Reveal>
              <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">Process</h2>
              <div className="mt-6 grid gap-3">
                {["Reserve", "Confirm", "Track"].map((s, idx) => (
                  <div key={s} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                    <div className="text-xs font-semibold text-white/60">Step {idx + 1}</div>
                    <div className="mt-2 text-lg font-semibold text-white">{s}</div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal transition={{ duration: 0.5, delay: 0.08 }}>
              <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">Inventory</h2>
              <div className="mt-6">
                <SegmentedToggle
                  value={inventory}
                  onChange={setInventory}
                  options={[
                    { value: "Off-plan", label: "Off-plan" },
                    { value: "Ready", label: "Ready" },
                  ]}
                  className="bg-white/10 border-white/10"
                />
              </div>

              <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-6">
                <div className="text-sm font-semibold text-white">{inventory} opportunities</div>
                <div className="mt-3 text-sm leading-6 text-white/70">
                  {inventory === "Off-plan"
                    ? "Reserve premium off-plan units early with transparent timelines."
                    : "Browse ready properties with a fast reserve-to-close experience."}
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </div>
  );
}
