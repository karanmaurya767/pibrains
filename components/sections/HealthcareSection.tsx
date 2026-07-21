"use client";

import { motion } from "framer-motion";
import {
  Stethoscope,
  CalendarCheck,
  FileText,
  Video,
  Pill,
  Activity,
  ArrowRight,
} from "lucide-react";
import { SectionHeading } from "@/components/effects/SectionHeading";
import Link from "next/link";

const FEATURES = [
  {
    icon: CalendarCheck,
    title: "Smart Appointments",
    desc: "Online booking, automated reminders, no-show reduction by 38%.",
  },
  {
    icon: FileText,
    title: "Digital Records (EHR)",
    desc: "HL7 & FHIR compatible — paperless, searchable, shareable.",
  },
  {
    icon: Video,
    title: "Telemedicine Suite",
    desc: "HIPAA-grade video consultations with prescription workflows.",
  },
  {
    icon: Pill,
    title: "Pharmacy & Inventory",
    desc: "Real-time stock tracking, expiry alerts, automatic reordering.",
  },
  {
    icon: Activity,
    title: "Analytics & Reports",
    desc: "Live dashboards for admin, finance, and clinical KPIs.",
  },
  {
    icon: Stethoscope,
    title: "Patient Portal",
    desc: "Self-service for patients — labs, billing, history, follow-ups.",
  },
];

export function HealthcareSection() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-ink-50" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-brand-100/30 rounded-full blur-3xl" />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Healthcare solutions"
          title={
            <>
              One platform,{" "}
              <span className="text-gradient">every department</span>
            </>
          }
          description="PiHMS is our flagship subscription platform — designed from the ground up for the way modern hospitals actually work."
        />

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="group relative bg-white rounded-2xl p-6 border border-ink-200/60 hover:border-teal-200 hover:shadow-elevated transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-teal-400 to-brand-500 flex items-center justify-center shadow-soft group-hover:scale-110 transition-transform">
                  <Icon className="w-5 h-5 text-white" strokeWidth={2.2} />
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-brand-950">
                  {f.title}
                </h3>
                <p className="mt-1.5 text-sm text-ink-500 leading-relaxed">
                  {f.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <Link
            href="/healthcare-solutions"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-900 transition-colors"
          >
            Explore all PiHMS modules
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
