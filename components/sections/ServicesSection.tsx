"use client";

import { motion } from "framer-motion";
import {
  Globe,
  Code2,
  Smartphone,
  Palette,
  Cloud,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";
import { SectionHeading } from "@/components/effects/SectionHeading";

const SERVICES = [
  {
    icon: Globe,
    title: "Web Development",
    desc: "High-performance websites with modern frameworks, blazing fast load times and SEO baked in.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Code2,
    title: "Custom Software",
    desc: "Tailor-made web apps and internal tools designed around your unique workflows.",
    color: "from-violet-500 to-indigo-500",
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    desc: "Native and cross-platform iOS & Android apps with beautiful, intuitive interfaces.",
    color: "from-pink-500 to-rose-500",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    desc: "Research-driven design systems that delight patients and clinicians alike.",
    color: "from-amber-500 to-orange-500",
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    desc: "Scalable, HIPAA-ready cloud infrastructure with 99.9% uptime guarantees.",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: ShieldCheck,
    title: "Security & Compliance",
    desc: "HIPAA, GDPR, HL7 & FHIR — we keep your data and your patients safe.",
    color: "from-brand-500 to-brand-700",
  },
];

export function ServicesSection() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What we do"
          title={
            <>
              Full-stack services for{" "}
              <span className="text-gradient">modern healthcare</span>
            </>
          }
          description="From the first pixel to production deployment — we handle every layer of your digital product so you can focus on patient care."
        />

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="group relative bg-white rounded-2xl p-7 border border-ink-200/70 hover:border-brand-200 hover:shadow-elevated transition-all duration-300"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center shadow-soft group-hover:scale-110 transition-transform`}
                >
                  <Icon className="w-6 h-6 text-white" strokeWidth={2.2} />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-brand-950">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm text-ink-500 leading-relaxed">
                  {service.desc}
                </p>
                <div className="mt-5 flex items-center gap-1 text-sm font-semibold text-brand-700 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all">
                  Learn more
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
