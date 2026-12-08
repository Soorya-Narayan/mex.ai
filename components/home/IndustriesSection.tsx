import React from "react";
import Link from "next/link";
import { Utensils, Zap, Cpu, ArrowRight } from "lucide-react";
import { MexHighlight, type MexColorTone } from "@/components/brand/MexHighlight";

export const industries: {
  title: string;
  slug: string;
  badge: string;
  tone: MexColorTone;
  icon: typeof Utensils;
  summary: React.ReactNode;
  keyBenefit: string;
}[] = [
  {
    title: "Dairy & Food Processing",
    slug: "dairy-food",
    badge: "Primary Sector",
    tone: "magenta",
    icon: Utensils,
    summary: (
      <>
        <MexHighlight tone="magenta">Crate &amp; bottle counting</MexHighlight>,{" "}
        <MexHighlight tone="violet">24/7 RTD alarms</MexHighlight>, and{" "}
        <MexHighlight tone="blue">1-second PLC logs</MexHighlight> for packing and pasteurisation lines.
      </>
    ),
    keyBenefit: "Vision AI + Cold-Chain Telemetry",
  },
  {
    title: "Energy & Solar",
    slug: "energy",
    badge: "Primary Sector",
    tone: "blue",
    icon: Zap,
    summary: (
      <>
        Live <MexHighlight tone="blue">solar, grid, battery &amp; load</MexHighlight> power flow with inverter MPPT health and{" "}
        <MexHighlight tone="cyan">one-click reports</MexHighlight>.
      </>
    ),
    keyBenefit: "Real-Time Power Visibility",
  },
  {
    title: "Process Skids & OEMs",
    slug: "capabilities",
    badge: "Capabilities",
    tone: "cyan",
    icon: Cpu,
    summary: (
      <>
        Deterministic <MexHighlight tone="cyan">100 ms OPC UA</MexHighlight> simulation for PLC interlocks, fault injection, and{" "}
        <MexHighlight tone="violet">automated FAT</MexHighlight> before site install.
      </>
    ),
    keyBenefit: "Offline & HIL Virtual Commissioning",
  },
];

export function IndustriesSection() {
  return (
    <section className="py-20 md:py-28 border-y border-border/25">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand-cyan mb-3">
              Sectors
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-foreground">
              Built for{" "}
              <MexHighlight tone="magenta">Dairy</MexHighlight>,{" "}
              <MexHighlight tone="blue">Food</MexHighlight> &amp;{" "}
              <MexHighlight tone="cyan">Energy</MexHighlight>.
            </h2>
          </div>
          <Link
            href="/industries"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-cyan hover:underline"
          >
            All Sectors <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {industries.map((ind) => {
            const Icon = ind.icon;
            return (
              <div
                key={ind.slug}
                className="p-7 rounded-2xl sm:rounded-[24px] border border-border/60 bg-card/45 backdrop-blur-md hover:bg-card/70 hover:border-brand-blue/50 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-xl bg-card border border-border flex items-center justify-center group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5 text-brand-cyan" />
                    </div>
                    <MexHighlight tone={ind.tone} className="text-[11px] uppercase tracking-widest">
                      {ind.badge}
                    </MexHighlight>
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">
                    {ind.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                    {ind.summary}
                  </p>
                </div>
                <div className="pt-4 border-t border-border/40 flex items-center justify-between text-xs">
                  <MexHighlight tone={ind.tone}>{ind.keyBenefit}</MexHighlight>
                  <Link
                    href={`/industries#${ind.slug}`}
                    className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 font-medium"
                  >
                    View <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
