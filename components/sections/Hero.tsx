"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, PlayCircle, Sparkles, Star } from "lucide-react";
import { HeroScene } from "@/components/3d/HeroSceneLazy";

export function Hero() {
  return (
    <section className="relative pt-32 sm:pt-40 pb-20 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-gradient-soft" />
      <div className="absolute inset-0 bg-grid opacity-50" />
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-brand-200/40 rounded-full blur-3xl animate-blob" />
      <div className="absolute top-20 -right-40 w-96 h-96 bg-teal-400/30 rounded-full blur-3xl animate-blob [animation-delay:4s]" />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left content */}
          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-brand-100 shadow-soft"
            >
              <Sparkles className="w-3.5 h-3.5 text-teal-500" />
              <span className="text-xs font-semibold text-brand-800">
                Now launching PiHMS — Hospital Management System
              </span>
              <span className="px-1.5 py-0.5 text-[10px] font-bold rounded bg-gradient-brand text-white">
                NEW
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-6 font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] text-brand-950"
            >
              Digital solutions{" "}
              <span className="text-gradient">built for healthcare</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-lg text-ink-700 leading-relaxed max-w-xl"
            >
              We design and develop modern websites, custom software, and the
              PiHMS hospital management platform — purpose-engineered for
              hospitals, clinics, and healthcare startups.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-col sm:flex-row gap-3"
            >
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 bg-gradient-brand text-white text-sm font-semibold px-6 py-3.5 rounded-xl shadow-elevated hover:scale-[1.02] transition-transform"
              >
                Book a Free Demo
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                href="/healthcare-solutions"
                className="group inline-flex items-center justify-center gap-2 bg-white text-brand-900 text-sm font-semibold px-6 py-3.5 rounded-xl border border-ink-200 hover:border-brand-300 hover:shadow-soft transition-all"
              >
                <PlayCircle className="w-4 h-4 text-teal-500" />
                Explore Solutions
              </Link>
            </motion.div>

            {/* Trust row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-10 flex flex-wrap items-center gap-6"
            >
              <div className="flex -space-x-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className="w-9 h-9 rounded-full bg-gradient-brand border-2 border-white flex items-center justify-center text-white text-xs font-bold"
                    style={{
                      background: `linear-gradient(135deg, hsl(${
                        200 + i * 12
                      }, 60%, 45%), hsl(${170 + i * 8}, 60%, 45%))`,
                    }}
                  >
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                  <span className="ml-1.5 text-sm font-semibold text-brand-900">
                    4.9
                  </span>
                </div>
                <p className="text-xs text-ink-500">
                  Trusted by 50+ healthcare providers
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right 3D scene */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[420px] sm:h-[520px] lg:h-[600px]"
          >
            <div className="absolute inset-0 rounded-3xl overflow-hidden">
              <HeroScene />
            </div>
            {/* Decorative stat cards floating around the scene */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="absolute top-10 -left-2 sm:left-4 glass rounded-2xl px-4 py-3 shadow-elevated"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-teal-500/15 flex items-center justify-center">
                  <span className="text-teal-600 text-lg font-bold">+</span>
                </div>
                <div>
                  <div className="text-xs text-ink-500 font-medium">
                    Active Patients
                  </div>
                  <div className="text-sm font-bold text-brand-950">12,480</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="absolute bottom-12 right-2 sm:right-6 glass rounded-2xl px-4 py-3 shadow-elevated"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-brand-100 flex items-center justify-center">
                  <span className="text-brand-700 text-lg">✓</span>
                </div>
                <div>
                  <div className="text-xs text-ink-500 font-medium">
                    HIPAA Compliant
                  </div>
                  <div className="text-sm font-bold text-brand-950">100% Secure</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
