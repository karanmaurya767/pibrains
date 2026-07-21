"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Brain, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  {
    href: "/healthcare-solutions",
    label: "Healthcare",
  },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/pricing", label: "Pricing" },
  { href: "/blog", label: "Blog" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "py-3" : "py-5"
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <nav
          className={cn(
            "flex items-center justify-between rounded-2xl px-4 sm:px-6 py-3 transition-all duration-300",
            scrolled
              ? "glass shadow-soft"
              : "bg-transparent"
          )}
        >
          <Link
            href="/"
            className="flex items-center gap-2.5 group"
            aria-label="Pi Brains home"
          >
            <div className="relative w-9 h-9 rounded-xl bg-gradient-brand flex items-center justify-center shadow-soft group-hover:scale-105 transition-transform">
              <Brain className="w-5 h-5 text-white" strokeWidth={2.2} />
              <span className="absolute -inset-0.5 rounded-xl bg-gradient-brand opacity-0 group-hover:opacity-30 blur-md transition-opacity" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-display font-bold text-lg tracking-tight text-brand-950">
                Pi Brains
              </span>
              <span className="text-[10px] uppercase tracking-[0.18em] text-brand-600 font-medium -mt-0.5">
                Healthcare Tech
              </span>
            </div>
          </Link>

          <ul className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "relative px-3.5 py-2 text-sm font-medium rounded-lg transition-colors",
                      active
                        ? "text-brand-900"
                        : "text-ink-700 hover:text-brand-900"
                    )}
                  >
                    {link.label}
                    {active && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-lg bg-brand-50 -z-10"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:flex items-center gap-2">
            <Link
              href="/contact"
              className="text-sm font-medium text-ink-700 hover:text-brand-900 px-4 py-2 transition-colors"
            >
              Sign in
            </Link>
            <Link
              href="/contact"
              className="group relative inline-flex items-center gap-1.5 bg-gradient-brand text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-soft hover:shadow-elevated transition-all"
            >
              Book a Demo
              <span className="text-base group-hover:translate-x-0.5 transition-transform">
                →
              </span>
            </Link>
          </div>

          <button
            onClick={() => setOpen((s) => !s)}
            className="lg:hidden p-2 rounded-lg text-ink-900 hover:bg-ink-100 transition-colors"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="lg:hidden mt-2 glass rounded-2xl shadow-soft overflow-hidden"
            >
              <ul className="flex flex-col p-2">
                {NAV_LINKS.map((link) => {
                  const active =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href);
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className={cn(
                          "block px-4 py-3 text-sm font-medium rounded-lg transition-colors",
                          active
                            ? "bg-brand-50 text-brand-900"
                            : "text-ink-700 hover:bg-ink-50"
                        )}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
                <li className="pt-2 pb-1">
                  <Link
                    href="/contact"
                    className="block text-center bg-gradient-brand text-white text-sm font-semibold px-5 py-3 rounded-xl"
                  >
                    Book a Demo
                  </Link>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
