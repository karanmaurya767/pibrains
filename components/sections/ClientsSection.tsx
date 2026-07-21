"use client";

import { motion } from "framer-motion";
import { Building2, FlaskConical, HeartPulse, Stethoscope, Microscope, Activity } from "lucide-react";
import { SectionHeading } from "@/components/effects/SectionHeading";

const LOGOS = [
  { name: "Westbrook Hospital", icon: Building2 },
  { name: "CarePoint", icon: HeartPulse },
  { name: "Vita Health", icon: Stethoscope },
  { name: "PathLab+", icon: FlaskConical },
  { name: "MediScan", icon: Microscope },
  { name: "PulseCare", icon: Activity },
];

export function ClientsSection() {
  return (
    <section className="relative py-20 border-y border-ink-200/60 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-ink-500">
          Powering digital transformation for healthcare leaders
        </p>
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {LOGOS.map((l, i) => {
            const Icon = l.icon;
            return (
              <motion.div
                key={l.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="flex flex-col items-center gap-2 text-ink-500 hover:text-brand-700 transition-colors"
              >
                <Icon className="w-7 h-7" />
                <span className="text-sm font-semibold">{l.name}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
