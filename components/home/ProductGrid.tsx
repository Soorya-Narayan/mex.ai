import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { getAllProducts, type ContentItem, type ProductFrontmatter } from "@/lib/content";
import { getProductShowcaseMeta } from "@/lib/product-showcase";
import { MexHighlight } from "@/components/brand/MexHighlight";

const FLAGSHIP_SLUGS = ["crate-pouch-counting", "heatwatch"] as const;

function renderHighlightedTagline(slug: string, fallbackTagline: string) {
  const meta = getProductShowcaseMeta(slug);
  if (!meta) return fallbackTagline;

  const idx = meta.shortLead.indexOf(meta.highlightPhrase);
  if (idx === -1) return meta.shortLead;

  const before = meta.shortLead.slice(0, idx);
  const after = meta.shortLead.slice(idx + meta.highlightPhrase.length);

  return (
    <>
      {before}
      <MexHighlight tone={meta.accentTone}>{meta.highlightPhrase}</MexHighlight>
      {after}
    </>
  );
}

function FlagshipShowcase({
  product,
  reverse = false,
  priority = false,
}: {
  product: ContentItem<ProductFrontmatter>;
  reverse?: boolean;
  priority?: boolean;
}) {
  const p = product.frontmatter;
  const showcase = getProductShowcaseMeta(product.slug);

  return (
    <article className="mex-dark-stage group relative rounded-2xl sm:rounded-[28px] overflow-hidden border border-white/[0.11] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors duration-500 hover:border-brand-cyan/40">
      {/* Subtle MEX spectrum top hairline that illuminates on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 z-20 h-[2px] bg-gradient-to-r from-brand-magenta via-brand-blue to-brand-cyan opacity-50 transition-opacity duration-500 group-hover:opacity-100"
      />

      {/* Soft ambient MEX aura inside the glass card */}
      {showcase && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-16 bg-gradient-to-tr ${showcase.glowClass} blur-3xl opacity-35 transition-opacity duration-700 group-hover:opacity-60`}
        />
      )}

      <div className="relative grid grid-cols-1 lg:grid-cols-12 items-center min-h-[440px] lg:min-h-[520px]">
        {/* Standalone Transparent Studio Product Visual */}
        <Link
          href={`/products/${product.slug}`}
          tabIndex={-1}
          aria-hidden="true"
          className={`relative block w-full aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[500px] lg:col-span-7 overflow-hidden ${
            reverse ? "lg:order-2" : "lg:order-1"
          }`}
        >
          {showcase && (
            <Image
              src={showcase.image}
              alt={showcase.alt}
              fill
              priority={priority}
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-contain object-center p-14 sm:p-20 lg:p-24 drop-shadow-[0_24px_38px_rgba(0,0,0,0.55)] transition-transform duration-700 ease-out group-hover:scale-[1.035]"
            />
          )}
        </Link>

        {/* Centered Apple-style Editorial Copy & MEX Spectrum Action Buttons */}
        <div
          className={`relative z-10 lg:col-span-5 px-6 pt-10 pb-8 sm:px-10 lg:py-16 flex flex-col items-center text-center justify-center order-first ${
            reverse
              ? "lg:order-1 lg:pl-14 lg:pr-6"
              : "lg:order-2 lg:pr-14 lg:pl-6"
          }`}
        >
          <h2 className="text-3xl sm:text-5xl lg:text-[50px] font-bold tracking-[-0.03em] leading-[1.06] text-white">
            {p.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg lg:text-[19px] text-slate-300 leading-snug max-w-md">
            {renderHighlightedTagline(product.slug, p.tagline)}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={`/products/${product.slug}`}
              aria-label={`Learn more about ${p.title}`}
              className="mex-btn-primary px-6 py-3 text-sm sm:text-[15px] focus-visible:ring-2 focus-visible:ring-brand-cyan"
            >
              Learn more
            </Link>
            <Link
              href={`/contact?interest=${product.slug}`}
              aria-label={`Request Demo — ${p.title}`}
              className="mex-btn-secondary px-6 py-3 text-sm sm:text-[15px] focus-visible:ring-2 focus-visible:ring-brand-cyan"
            >
              Request Demo
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

function EditorialProductTile({
  product,
}: {
  product: ContentItem<ProductFrontmatter>;
}) {
  const p = product.frontmatter;
  const showcase = getProductShowcaseMeta(product.slug);

  return (
    <article className="mex-dark-stage group relative rounded-2xl sm:rounded-[28px] overflow-hidden border border-white/[0.11] shadow-[0_20px_50px_-24px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.06)] flex flex-col justify-between min-h-[510px] sm:min-h-[590px] transition-colors duration-500 hover:border-brand-cyan/40">
      {/* Subtle top MEX hairline glow on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 z-20 h-[2px] bg-gradient-to-r from-brand-magenta via-brand-blue to-brand-cyan opacity-40 transition-opacity duration-500 group-hover:opacity-100"
      />

      {/* Soft ambient MEX aura */}
      {showcase && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-16 bg-gradient-to-tr ${showcase.glowClass} blur-3xl opacity-30 transition-opacity duration-700 group-hover:opacity-55`}
        />
      )}

      {/* Top Editorial Header */}
      <div className="relative z-10 pt-10 sm:pt-12 pb-3 px-6 sm:px-10 text-center flex flex-col items-center">
        <h3 className="text-3xl sm:text-[38px] font-bold tracking-[-0.025em] leading-[1.08] text-white">
          {p.title}
        </h3>
        <p className="mt-3 text-base sm:text-[17px] text-slate-300 leading-snug max-w-md">
          {renderHighlightedTagline(product.slug, p.tagline)}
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

      {/* Bottom Standalone Transparent Studio Product Render */}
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
}

export function ProductGrid() {
  const products = getAllProducts();
  const flagshipProducts = FLAGSHIP_SLUGS.map((slug) =>
    products.find((item) => item.slug === slug)
  ).filter((item): item is ContentItem<ProductFrontmatter> => Boolean(item));

  const gridProducts = products.filter(
    (item) =>
      !FLAGSHIP_SLUGS.includes(item.slug as (typeof FLAGSHIP_SLUGS)[number])
  );

  return (
    <section id="products" aria-label="MEX Automation Products" className="pb-12 md:pb-16 relative">
      <div className="mx-auto max-w-[1440px] px-3 sm:px-4 space-y-3 sm:space-y-4">
        {/* Stacked Full-Width Flagship Showcases */}
        {flagshipProducts.map((product, index) => (
          <FlagshipShowcase
            key={product.slug}
            product={product}
            reverse={index % 2 === 1}
            priority={index === 0}
          />
        ))}

        {/* 2-Up Editorial Product Tile Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          {gridProducts.map((product) => (
            <EditorialProductTile key={product.slug} product={product} />
          ))}
        </div>

        {/* Minimal Catalog Link */}
        <div className="pt-8 text-center">
          <Link
            href="/products"
            className="mex-btn-secondary px-7 py-3.5 text-sm focus-visible:ring-2 focus-visible:ring-brand-cyan"
          >
            Compare All Products by Category
            <ArrowRight className="w-4 h-4 text-brand-cyan" />
          </Link>
        </div>
      </div>
    </section>
  );
}
