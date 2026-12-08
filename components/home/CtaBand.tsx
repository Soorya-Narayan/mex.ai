import React from "react";
import Link from "next/link";
import { ArrowRight, PhoneCall, FileText } from "lucide-react";
import { MexHighlight } from "@/components/brand/MexHighlight";

export function CtaBand() {
  return (
    <section className="py-20 md:py-28 relative overflow-x-clip">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl border border-white/[0.1] bg-[#070913]/52 backdrop-blur-xl p-10 sm:p-16 lg:p-20 text-center overflow-hidden shadow-2xl shadow-black/25">
          {/* Subtle gradient accent along top border */}
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-brand-magenta via-brand-blue to-brand-cyan" />

          <div className="max-w-3xl mx-auto space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand-cyan">
              Get Started
            </div>

            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-foreground leading-[1.12]">
              See MEX Live on{" "}
              <MexHighlight tone="gradient">Your Plant Line.</MexHighlight>
            </h2>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto">
              Book a{" "}
              <MexHighlight tone="cyan">live product demo</MexHighlight> or{" "}
              <MexHighlight tone="magenta">plant scoping walk</MexHighlight> with a MEX engineer.
            </p>

            <div className="pt-5 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Link
                href="/contact?interest=request-demo"
                className="w-full sm:w-auto mex-btn-primary px-8 py-4 text-base focus-visible:ring-2 focus-visible:ring-brand-cyan"
              >
                <PhoneCall className="w-4 h-4 text-white" />
                Book a Live Demo
                <ArrowRight className="w-4 h-4 text-white" />
              </Link>

              <Link
                href="/contact?interest=catalog"
                className="w-full sm:w-auto mex-btn-secondary px-8 py-4 text-base focus-visible:ring-2 focus-visible:ring-brand-cyan"
              >
                <FileText className="w-4 h-4 text-brand-cyan" />
                Request Spec Sheets
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

