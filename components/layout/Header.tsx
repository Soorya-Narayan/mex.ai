"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ChevronDown,
  Menu,
  X,
  Eye,
  Activity,
  Cpu,
  ArrowRight,
} from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { SITE_CONFIG } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import type { ProductCategory, ProductNavItem } from "@/lib/content";

const CATEGORY_ICON_MAP: Record<
  ProductCategory,
  React.ComponentType<{ className?: string }>
> = {
  "Vision AI": Eye,
  "Monitoring & Data": Activity,
  Simulation: Cpu,
};

const navLinks = [
  { name: "Industries", href: "/industries" },
  { name: "Case Studies", href: "/case-studies" },
  { name: "About", href: "/about" },
  { name: "Insights", href: "/insights" },
  { name: "Contact", href: "/contact" },
];

export interface HeaderProps {
  productGroups: {
    category: ProductCategory;
    products: ProductNavItem[];
  }[];
}

export function Header({ productGroups }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const showHeaderDemoCta = pathname !== "/" || scrolledPastHero;

  const openDropdown = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setProductsDropdownOpen(true);
  };

  const scheduleCloseDropdown = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setProductsDropdownOpen(false);
      closeTimerRef.current = null;
    }, 140);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      setScrolledPastHero(window.scrollY > 360);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setProductsDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };
    const handlePointerDown = (e: PointerEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setProductsDropdownOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setProductsDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300",
          scrolled || mobileMenuOpen
            ? "bg-background/95 backdrop-blur-md border-b border-border/60 shadow-lg shadow-black/5"
            : "bg-background/60 backdrop-blur-sm border-b border-border/30"
        )}
      >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <Logo variant="lockup" height={38} priority />

        {/* Desktop Navigation */}
        <nav
          className="hidden lg:flex items-center gap-1 xl:gap-2"
          aria-label="Main navigation"
        >
          {/* Products Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={openDropdown}
            onMouseLeave={scheduleCloseDropdown}
          >
            <button
              type="button"
              className={cn(
                "flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg transition-colors focus-visible:ring-2 focus-visible:ring-brand-cyan",
                pathname.startsWith("/products") || productsDropdownOpen
                  ? "text-brand-cyan font-semibold"
                  : "text-foreground/80 hover:text-foreground hover:bg-muted/60"
              )}
              aria-expanded={productsDropdownOpen}
              aria-haspopup="true"
              onClick={() =>
                productsDropdownOpen
                  ? setProductsDropdownOpen(false)
                  : openDropdown()
              }
            >
              Products
              <ChevronDown
                className={cn(
                  "w-4 h-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  productsDropdownOpen && "rotate-180"
                )}
              />
            </button>

            {/* Animated Dropdown Menu Panel — grouped by category from MDX */}
            <AnimatePresence>
              {productsDropdownOpen && (
                <motion.div
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -10, scale: 0.96 }
                  }
                  animate={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 1, y: 0, scale: 1 }
                  }
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -6, scale: 0.97 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0.12 : 0.28,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute top-full left-0 pt-2.5 w-[640px] origin-top-left z-50"
                >
                  <div className="relative overflow-hidden p-5 bg-card/95 backdrop-blur-xl border border-border/80 rounded-2xl shadow-2xl shadow-black/25 space-y-4">
                    {/* MEX spectrum top accent line sweeps in */}
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      exit={{ scaleX: 0 }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.36,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="absolute top-0 inset-x-0 h-[2px] origin-left bg-gradient-to-r from-brand-magenta via-brand-blue to-brand-cyan"
                    />

                    <div className="pb-2 border-b border-border/50 flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Products by Category
                      </span>
                      <Link
                        href="/products"
                        onClick={() => setProductsDropdownOpen(false)}
                        className="text-xs font-medium text-brand-cyan hover:underline inline-flex items-center gap-1"
                      >
                        View All Products <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>

                    <div className="space-y-4">
                      {productGroups.map((group, groupIdx) => {
                        const GroupIcon =
                          CATEGORY_ICON_MAP[group.category] ?? Cpu;
                        return (
                          <motion.div
                            key={group.category}
                            initial={
                              prefersReducedMotion
                                ? { opacity: 1 }
                                : { opacity: 0, y: 6 }
                            }
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              duration: prefersReducedMotion ? 0 : 0.24,
                              delay: prefersReducedMotion
                                ? 0
                                : 0.04 + groupIdx * 0.045,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                          >
                            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-brand-cyan mb-2 px-1">
                              <GroupIcon className="w-3.5 h-3.5" />
                              <span>{group.category}</span>
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                              {group.products.map((product) => (
                                <Link
                                  key={product.slug}
                                  href={`/products/${product.slug}`}
                                  onClick={() => setProductsDropdownOpen(false)}
                                  className="group p-2.5 rounded-xl hover:bg-muted/60 transition-all duration-200 flex flex-col justify-between border border-transparent hover:border-border/60"
                                >
                                  <div className="text-sm font-semibold text-foreground group-hover:text-brand-cyan transition-colors">
                                    {product.title}
                                  </div>
                                  <div className="text-xs text-muted-foreground line-clamp-2 mt-0.5">
                                    {product.tagline}
                                  </div>
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Standard Navigation Links */}
          {navLinks.map((link) => {
            const isActive = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-3.5 py-2 text-sm font-medium rounded-lg transition-colors focus-visible:ring-2 focus-visible:ring-brand-cyan",
                  isActive
                    ? "text-brand-cyan font-semibold"
                    : "text-foreground/80 hover:text-foreground hover:bg-muted/60"
                )}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Actions (Theme toggle + scroll-revealed Request a Demo CTA on homepage) */}
        <div className="hidden lg:flex items-center justify-end gap-3 min-w-[176px]">
          {SITE_CONFIG.enableLightMode && <ThemeToggle />}
          <AnimatePresence>
            {showHeaderDemoCta && (
              <motion.div
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: -8, scale: 0.94 }
                }
                animate={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 1, y: 0, scale: 1 }
                }
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: -6, scale: 0.95 }
                }
                transition={{
                  duration: prefersReducedMotion ? 0.12 : 0.28,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Link
                  href="/contact?interest=request-demo"
                  className="group mex-btn-secondary px-5 py-2.5 text-sm focus-visible:ring-2 focus-visible:ring-brand-cyan"
                >
                  Request a Demo
                  <ArrowRight className="w-4 h-4 text-brand-cyan transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex lg:hidden items-center gap-2">
          {SITE_CONFIG.enableLightMode && <ThemeToggle />}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-xl border border-border bg-background/80 text-foreground focus-visible:ring-2 focus-visible:ring-brand-cyan"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>
      </header>

      {/* Mobile Drawer — rendered outside <header> so backdrop-filter never clips fixed positioning */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: prefersReducedMotion ? 0.12 : 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden fixed inset-x-0 top-20 bottom-0 z-50 bg-background/95 backdrop-blur-xl p-6 pb-10 overflow-y-auto overscroll-contain border-t border-border/60 flex flex-col justify-between"
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-2 border-b border-border/50">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Products
                </span>
                <Link
                  href="/products"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-xs font-semibold text-brand-cyan inline-flex items-center gap-1"
                >
                  View All <ArrowRight className="w-3 h-3" />
                </Link>
              </div>

              {productGroups.map((group) => (
                <div key={group.category}>
                  <div className="text-xs font-semibold uppercase tracking-wider text-brand-cyan mb-2">
                    {group.category}
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    {group.products.map((p) => (
                      <Link
                        key={p.slug}
                        href={`/products/${p.slug}`}
                        className="flex flex-col p-3 rounded-xl bg-card/80 border border-border/60 hover:border-brand-cyan/50 transition-colors"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <span className="font-semibold text-sm text-foreground">
                          {p.title}
                        </span>
                        <span className="text-xs text-muted-foreground mt-0.5">
                          {p.tagline}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}

              <div className="pt-4 border-t border-border/60">
                <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                  Navigation
                </div>
                <div className="flex flex-col gap-1.5">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="px-3 py-2.5 text-base font-medium rounded-lg text-foreground hover:bg-muted transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-border/80">
              <Link
                href="/contact?interest=request-demo"
                className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-gradient-to-r from-brand-magenta via-brand-blue to-brand-cyan text-white font-bold text-base shadow-lg shadow-brand-blue/20"
                onClick={() => setMobileMenuOpen(false)}
              >
                Request a Demo
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
