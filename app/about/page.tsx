import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ArrowRight, Cpu, ShieldCheck, Users, Wrench } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { MexHighlight, type MexColorTone } from "@/components/brand/MexHighlight";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about MEX Automation's mission, engineering philosophy, and team building industrial AI and automation systems for Indian manufacturing.",
  alternates: {
    canonical: "/about",
  },
};

const values: {
  icon: typeof Cpu;
  tone: MexColorTone;
  title: string;
  description: React.ReactNode;
}[] = [
  {
    icon: Cpu,
    tone: "magenta",
    title: "Edge-First Engineering",
    description: (
      <>
        <MexHighlight tone="magenta">On-site AI &amp; physics models</MexHighlight> that run deterministically without cloud lag.
      </>
    ),
  },
  {
    icon: ShieldCheck,
    tone: "violet",
    title: "Shop-Floor Reliability",
    description: (
      <>
        <MexHighlight tone="violet">Auto-start kiosks</MexHighlight>, flash-safe local storage, and self-healing services built for continuous lines.
      </>
    ),
  },
  {
    icon: Users,
    tone: "blue",
    title: "Operator-First Clarity",
    description: (
      <>
        Clean dashboards built for <MexHighlight tone="blue">control-room speed</MexHighlight> and one-click audit exports.
      </>
    ),
  },
  {
    icon: Wrench,
    tone: "cyan",
    title: "Built for Indian Plants",
    description: (
      <>
        <MexHighlight tone="cyan">Zero rip-and-replace</MexHighlight> integration with existing conveyors, sensors, and PLCs.
      </>
    ),
  },
];

// TODO: Populate with verified leadership names, titles, photos, and bios before enabling SITE_CONFIG.showVerifiedCustomerData
const team = [
  {
    name: "Executive Leadership",
    role: "Co-Founder & Chief Executive Officer",
    bio: "Industrial automation and systems engineering leadership focused on bringing autonomous edge intelligence to Indian manufacturing.",
  },
  {
    name: "AI & Systems Architecture",
    role: "Co-Founder & Chief Technology Officer",
    bio: "Leads edge AI, machine vision, and physics-informed neural network research and product engineering.",
  },
  {
    name: "Field Operations",
    role: "VP, Field Operations & Commissioning",
    bio: "Oversees SCADA, PLC, and instrumentation commissioning across process and discrete manufacturing plants.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative pt-20 pb-16 border-b border-border/40 overflow-hidden">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-sm text-muted-foreground mb-8"
          >
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-foreground">About</span>
          </nav>

          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-cyan mb-4">
              About MEX Automation
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.1] mb-6">
              Engineering the Autonomous{" "}
              <span className="text-brand-gradient">Industrial Future</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Practical <MexHighlight tone="magenta">vision AI</MexHighlight>,{" "}
              <MexHighlight tone="violet">24/7 temperature</MexHighlight> &amp;{" "}
              <MexHighlight tone="blue">PLC logging</MexHighlight>,{" "}
              <MexHighlight tone="cyan">energy dashboards</MexHighlight>, and virtual commissioning — built for Indian dairy, food, and energy plants.
            </p>
          </div>
        </div>
      </section>

      {/* Story & Mission */}
      <section className="py-20 border-b border-border/40">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-3xl font-bold text-foreground">Why We Exist</h2>
              <p className="text-base text-muted-foreground leading-relaxed">
                {/* TODO: Replace with verified founding story from MEX leadership */}
                Real factories run legacy PLCs, harsh floors, and tight margins — not pristine cloud demos.
              </p>
              <p className="text-base text-muted-foreground leading-relaxed">
                MEX bridges <MexHighlight tone="magenta">edge AI</MexHighlight> and{" "}
                <MexHighlight tone="cyan">shop-floor engineering</MexHighlight>: six focused products that count every pack, guard critical temperatures, log every PLC second, and test skids virtually before commissioning.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="glow-card rounded-2xl border border-border/60 bg-card/50 p-8">
                <p className="text-xs font-semibold uppercase tracking-widest text-brand-magenta mb-3">
                  Our Mission
                </p>
                <blockquote className="text-xl sm:text-2xl font-bold text-foreground leading-snug">
                  &ldquo;Make <MexHighlight tone="cyan">deterministic industrial AI</MexHighlight> practical for every plant in India.&rdquo;
                </blockquote>
                {/* TODO: Confirm official mission statement with MEX leadership */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 border-b border-border/40 bg-card/20">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-3">
              How We Engineer
            </h2>
            <p className="text-muted-foreground">
              Four rules behind every product we ship.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.title}
                  className="rounded-2xl border border-border/60 bg-background p-6 flex flex-col gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-brand-cyan/10 border border-brand-cyan/30 flex items-center justify-center text-brand-cyan">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">
                    {v.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {v.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Leadership Team — gated until verified bios are supplied */}
      {SITE_CONFIG.showVerifiedCustomerData && (
        <section className="py-20 border-b border-border/40">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-3">
                Leadership Team
              </h2>
              <p className="text-muted-foreground">
                {/* TODO: Replace team cards with real leadership photos and bios */}
                Multidisciplinary engineers and researchers across industrial
                automation, embedded systems, and machine learning.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {team.map((member, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-border/60 bg-card/40 p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-magenta/30 via-brand-blue/30 to-brand-cyan/30 border border-border/60 flex items-center justify-center text-lg font-bold text-foreground mb-4">
                      M{i + 1}
                    </div>
                    <h3 className="text-lg font-bold text-foreground">
                      {member.name}
                    </h3>
                    <p className="text-xs font-semibold text-brand-cyan mt-1 mb-3">
                      {member.role}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Want to build with us or tour a live deployment?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            Connect with our engineering team to discuss your plant&apos;s
            roadmap or explore open roles at MEX Automation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-gradient px-8 py-4 font-bold text-white shadow-lg hover:opacity-90 transition-opacity"
            >
              Contact Us <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/careers"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border/80 bg-card/40 hover:bg-muted/60 px-8 py-4 font-semibold text-foreground transition-colors"
            >
              View Open Roles
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

