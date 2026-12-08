import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Cpu, Zap, Activity } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { MexHighlight } from "@/components/brand/MexHighlight";

export function Hero() {
  return (
    <section className="relative overflow-x-clip pt-12 pb-12 md:pt-20 md:pb-16">
      {/* Subtle Logo Ribbon Motif in SVG background */}
      <div className="absolute inset-0 pointer-events-none -z-10 opacity-15 dark:opacity-20 flex items-center justify-center">
        <svg
          viewBox="0 0 1000 550"
          className="w-full max-w-5xl h-auto animate-ribbon-wave"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M 120 400 C 180 200, 320 180, 420 320 C 500 450, 620 450, 720 250 C 780 150, 880 280, 920 420"
            stroke="url(#heroRibbonGrad)"
            strokeWidth="38"
            strokeLinecap="round"
          />
          <circle cx="830" cy="130" r="32" fill="#12EEF5" />
          <defs>
            <linearGradient id="heroRibbonGrad" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#E81CE6" stopOpacity="0.4" />
              <stop offset="30%" stopColor="#8A0CF0" stopOpacity="0.5" />
              <stop offset="60%" stopColor="#1A2BDB" stopOpacity="0.5" />
              <stop offset="85%" stopColor="#1FA9F0" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#12EEF5" stopOpacity="0.6" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-[72px] font-bold tracking-[-0.035em] text-foreground leading-[1.05] mb-5">
            Autonomous Precision.{" "}
            <span className="text-brand-gradient">Zero Downtime.</span>
          </h1>

          {/* Subtext */}
          <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-8 font-normal">
            <MexHighlight tone="magenta">Vision AI</MexHighlight> counting,{" "}
            <MexHighlight tone="violet">24/7 temperature</MexHighlight> &amp;{" "}
            <MexHighlight tone="blue">PLC logging</MexHighlight>,{" "}
            <MexHighlight tone="cyan">energy dashboards</MexHighlight>, and{" "}
            <MexHighlight tone="blue">virtual commissioning</MexHighlight> — running on the edge for Indian plants.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              href="/contact?interest=request-demo"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#1A2BDB] hover:bg-[#2638EE] text-white font-semibold text-base shadow-lg shadow-brand-blue/30 transition-all focus-visible:ring-2 focus-visible:ring-brand-cyan"
            >
              Request a Live Demo
              <ArrowRight className="w-4 h-4 text-white/90" />
            </Link>

            <Link
              href="#products"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl border border-border/80 bg-card/55 backdrop-blur-md hover:bg-muted/80 text-foreground font-semibold text-base transition-all focus-visible:ring-2 focus-visible:ring-brand-cyan"
            >
              Explore Products
            </Link>
          </div>

          {/* Key Stats Bar / Trust Indicators — gated behind SITE_CONFIG.showVerifiedCustomerData */}
          {SITE_CONFIG.showVerifiedCustomerData && (
            <div className="mt-16 pt-10 border-t border-border/60 grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
              <div className="p-4 rounded-xl bg-card/40 border border-border/40 backdrop-blur-sm">
                <div className="flex items-center gap-2 text-xs font-semibold text-brand-cyan mb-1 uppercase tracking-wider">
                  <Cpu className="w-3.5 h-3.5" />
                  Vision Accuracy
                </div>
                <div className="text-2xl font-bold text-foreground">
                  98%+
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  Detection accuracy on held-out test data
                </div>
              </div>

              <div className="p-4 rounded-xl bg-card/40 border border-border/40 backdrop-blur-sm">
                <div className="flex items-center gap-2 text-xs font-semibold text-brand-magenta mb-1 uppercase tracking-wider">
                  <Activity className="w-3.5 h-3.5" />
                  Process Telemetry
                </div>
                <div className="text-2xl font-bold text-foreground">1-Second</div>
                <div className="text-xs text-muted-foreground mt-1">
                  High-frequency PLC &amp; transmitter logging
                </div>
              </div>

              <div className="p-4 rounded-xl bg-card/40 border border-border/40 backdrop-blur-sm">
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 mb-1 uppercase tracking-wider">
                  <Zap className="w-3.5 h-3.5" />
                  Temperature Alarms
                </div>
                <div className="text-2xl font-bold text-foreground">
                  24/7
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  Continuous multi-channel kiosk alerts
                </div>
              </div>

              <div className="p-4 rounded-xl bg-card/40 border border-border/40 backdrop-blur-sm">
                <div className="flex items-center gap-2 text-xs font-semibold text-brand-blue mb-1 uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Crate Audit Speed
                </div>
                <div className="text-2xl font-bold text-foreground">
                  &lt; 31ms
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  Instant underfill &amp; pack variant check
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

