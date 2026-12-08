import React from "react";
import Link from "next/link";
import Image from "next/image";
import { getProductGroups, type ProductCategory } from "@/lib/content";
import { getProductShowcaseMeta } from "@/lib/product-showcase";
import { MexHighlight, type MexColorTone } from "@/components/brand/MexHighlight";
import { JsonLd, getBreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { ArrowRight, ChevronRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore MEX Automation products across Vision AI, Monitoring & Data, and Simulation — built for dairy, food processing, and industrial plants.",
  alternates: {
    canonical: "/products",
  },
};

const GROUP_TONE_MAP: Record<ProductCategory, MexColorTone> = {
  "Vision AI": "magenta",
  "Monitoring & Data": "blue",
  Simulation: "cyan",
};

export default function ProductsPage() {
  const groups = getProductGroups();

  return (
    <main className="min-h-screen">
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
        ])}
      />
      {/* Hero */}
      <section className="relative pt-16 pb-12 sm:pt-20 sm:pb-16">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-sm text-muted-foreground mb-8">
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-foreground">Products</span>
          </nav>

          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] text-foreground leading-[1.08] mb-5">
              Purpose-Built for{" "}
              <span className="text-brand-gradient">Indian Industry</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              <MexHighlight tone="magenta">Vision AI</MexHighlight> counting,{" "}
              <MexHighlight tone="violet">24/7 temperature</MexHighlight> &amp;{" "}
              <MexHighlight tone="blue">PLC logging</MexHighlight>,{" "}
              <MexHighlight tone="cyan">energy dashboards</MexHighlight>, and{" "}
              <MexHighlight tone="cyan">virtual commissioning</MexHighlight>.
            </p>
          </div>
        </div>
      </section>

      {/* Grouped Apple-Style Standalone Product Showcases */}
      <section className="pb-24">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-8 space-y-16">
          {groups.map((group) => {
            const groupTone = GROUP_TONE_MAP[group.category] ?? "cyan";
            const isSingle = group.products.length === 1;

            return (
              <div key={group.category} className="space-y-6">
                <div className="flex items-baseline justify-between gap-3 border-b border-border/50 pb-4 px-1">
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                    {group.category}
                  </h2>
                  <MexHighlight
                    tone={groupTone}
                    className="text-xs uppercase tracking-widest"
                  >
                    {group.products.length}{" "}
                    {group.products.length === 1 ? "Product" : "Products"}
                  </MexHighlight>
                </div>

                <div
                  className={
                    isSingle
                      ? "grid grid-cols-1"
                      : "grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4"
                  }
                >
                  {group.products.map((product, index) => {
                    const p = product.frontmatter;
                    const showcase = getProductShowcaseMeta(product.slug);
                    const isWideFeature =
                      isSingle || (group.products.length === 3 && index === 0);

                    if (isWideFeature) {
                      return (
                        <article
                          key={product.slug}
                          className="mex-dark-stage md:col-span-2 group relative rounded-2xl sm:rounded-[28px] overflow-hidden border border-white/[0.11] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors duration-500 hover:border-brand-cyan/40"
                        >
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute top-0 inset-x-0 z-20 h-[2px] bg-gradient-to-r from-brand-magenta via-brand-blue to-brand-cyan opacity-45 transition-opacity duration-500 group-hover:opacity-100"
                          />
                          <div className="grid grid-cols-1 lg:grid-cols-12 items-center min-h-[440px]">
                            <div className="relative z-10 lg:col-span-5 px-6 pt-10 pb-8 sm:px-10 lg:py-14 lg:pl-14 lg:pr-6 text-center flex flex-col items-center justify-center">
                              <h3 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-[-0.025em] leading-[1.08] text-white">
                                {p.title}
                              </h3>
                              <p className="mt-3 text-base sm:text-lg text-slate-300 leading-snug max-w-md">
                                {p.tagline}
                              </p>
                              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                                <Link
                                  href={`/products/${product.slug}`}
                                  aria-label={`Learn more about ${p.title}`}
                                  className="mex-btn-primary px-6 py-3 text-sm focus-visible:ring-2 focus-visible:ring-brand-cyan"
                                >
                                  Learn more
                                </Link>
                                <Link
                                  href={`/contact?interest=${product.slug}`}
                                  aria-label={`Request Demo — ${p.title}`}
                                  className="mex-btn-secondary px-6 py-3 text-sm focus-visible:ring-2 focus-visible:ring-brand-cyan"
                                >
                                  Request Demo
                                </Link>
                              </div>
                            </div>

                            <Link
                              href={`/products/${product.slug}`}
                              tabIndex={-1}
                              aria-hidden="true"
                              className="relative block w-full aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[440px] lg:col-span-7 overflow-hidden"
                            >
                              {showcase && (
                                <Image
                                  src={showcase.image}
                                  alt={showcase.alt}
                                  fill
                                  sizes="(max-width: 1024px) 100vw, 58vw"
                                  className="object-contain object-center p-14 sm:p-20 lg:p-24 drop-shadow-[0_24px_38px_rgba(0,0,0,0.55)] transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                                />
                              )}
                            </Link>
                          </div>
                        </article>
                      );
                    }

                    return (
                      <article
                        key={product.slug}
                        className="mex-dark-stage group relative rounded-2xl sm:rounded-[28px] overflow-hidden border border-white/[0.11] shadow-[0_20px_50px_-24px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.06)] flex flex-col justify-between min-h-[500px] sm:min-h-[560px] transition-colors duration-500 hover:border-brand-cyan/40"
                      >
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute top-0 inset-x-0 z-20 h-[2px] bg-gradient-to-r from-brand-magenta via-brand-blue to-brand-cyan opacity-40 transition-opacity duration-500 group-hover:opacity-100"
                        />

                        <div className="relative z-10 pt-10 sm:pt-12 pb-3 px-6 sm:px-10 text-center flex flex-col items-center">
                          <h3 className="text-3xl sm:text-[36px] font-bold tracking-[-0.025em] leading-[1.08] text-white">
                            {p.title}
                          </h3>
                          <p className="mt-3 text-base text-slate-300 leading-snug max-w-md">
                            {p.tagline}
                          </p>
                          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                            <Link
                              href={`/products/${product.slug}`}
                              aria-label={`Learn more about ${p.title}`}
                              className="mex-btn-primary px-5 py-2.5 text-sm focus-visible:ring-2 focus-visible:ring-brand-cyan"
                            >
                              Learn more
                            </Link>
                            <Link
                              href={`/contact?interest=${product.slug}`}
                              aria-label={`Request Demo — ${p.title}`}
                              className="mex-btn-secondary px-5 py-2.5 text-sm focus-visible:ring-2 focus-visible:ring-brand-cyan"
                            >
                              Request Demo
                            </Link>
                          </div>
                        </div>

                        <Link
                          href={`/products/${product.slug}`}
                          tabIndex={-1}
                          aria-hidden="true"
                          className="relative block w-full aspect-[4/3] mt-auto overflow-hidden"
                        >
                          {showcase && (
                            <Image
                              src={showcase.image}
                              alt={showcase.alt}
                              fill
                              sizes="(max-width: 768px) 100vw, 50vw"
                              className="object-contain object-center px-14 pb-16 pt-8 sm:px-24 sm:pb-20 sm:pt-10 drop-shadow-[0_22px_34px_rgba(0,0,0,0.55)] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                            />
                          )}
                        </Link>
                      </article>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {/* Demo CTA */}
          <div className="pt-8 text-center">
            <p className="text-muted-foreground mb-5">
              Not sure which product is right for your process line?
            </p>
            <Link
              href="/contact?interest=request-demo"
              className="mex-btn-primary px-8 py-4 text-base focus-visible:ring-2 focus-visible:ring-brand-cyan outline-none"
            >
              Book a free scoping call <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
