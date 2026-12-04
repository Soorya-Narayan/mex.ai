import React from "react";
import { Shield, Cpu, RefreshCw, FileCheck2 } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { MexHighlight, type MexColorTone } from "@/components/brand/MexHighlight";

const pillars: {
  title: string;
  tone: MexColorTone;
  description: React.ReactNode;
  icon: typeof Cpu;
}[] = [
  {
    title: "Edge-First Execution",
    tone: "magenta",
    description: (
      <>
        AI inference and alarms run{" "}
        <MexHighlight tone="magenta">locally on plant hardware</MexHighlight> — zero cloud lag or outage risk.
      </>
    ),
    icon: Cpu,
  },
  {
    title: "Built for Real Plant Floors",
    tone: "violet",
    description: (
      <>
        <MexHighlight tone="violet">Auto-start kiosk mode</MexHighlight>, flash-safe local storage, and self-healing services out of the box.
      </>
    ),
    icon: Shield,
  },
  {
    title: "Zero Rip-and-Replace",
    tone: "blue",
    description: (
      <>
        Plugs into existing PLCs and sensors over{" "}
        <MexHighlight tone="blue">Modbus TCP, EtherNet/IP, OPC UA</MexHighlight>, and REST APIs.
      </>
    ),
    icon: RefreshCw,
  },
  {
    title: "Audit-Ready in One Click",
    tone: "cyan",
    description: (
      <>
        Timestamped incident snapshots, shift totals, and instant{" "}
        <MexHighlight tone="cyan">PDF, Excel &amp; CSV</MexHighlight> exports.
      </>
    ),
    icon: FileCheck2,
  },
];

export function WhyMexSection() {
  return (
    <section className="py-20 md:py-28 bg-background relative overflow-hidden">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Heading & Value Proposition */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand-cyan mb-3">
              Why MEX
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground mb-5 leading-[1.15]">
              Industrial AI.{" "}
              <MexHighlight tone="gradient">Zero Cloud Dependency.</MexHighlight>
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-8">
              Purpose-built for the shop floor —{" "}
              <MexHighlight tone="magenta">edge vision</MexHighlight>,{" "}
              <MexHighlight tone="violet">live telemetry</MexHighlight>, and{" "}
              <MexHighlight tone="cyan">virtual commissioning</MexHighlight> that connect straight to your existing line.
            </p>

            {/* Stat callout card — gated behind SITE_CONFIG.showVerifiedCustomerData */}
            {SITE_CONFIG.showVerifiedCustomerData && (
              <div className="p-6 rounded-2xl border border-border/80 bg-card/60 backdrop-blur-md space-y-3">
                <div className="text-3xl font-extrabold text-brand-gradient">
                  1-Second Live Telemetry
                </div>
                <p className="text-xs text-muted-foreground leading-normal">
                  Continuous temperature alarms, PLC logging, and conveyor vision inspection for dairy and food plants.
                </p>
              </div>
            )}
          </div>

          {/* Right Column: 4 Pillars Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl border border-border/60 bg-card/40 hover:border-brand-cyan/40 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-background border border-border flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-brand-cyan" />
                  </div>
                  <h3 className="text-base font-bold text-foreground mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

