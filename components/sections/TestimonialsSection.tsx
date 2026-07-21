"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { SectionHeading } from "@/components/effects/SectionHeading";

const TESTIMONIALS = [
  {
    quote:
      "Pi Brains delivered our hospital portal in 8 weeks. Patient bookings are up 42% and our admin time dropped in half.",
    name: "Dr. Sarah Mitchell",
    role: "Chief of Operations, Westbrook Hospital",
    color: "from-blue-500 to-cyan-500",
  },
  {
    quote:
      "Their understanding of healthcare compliance is unmatched. PiHMS is the first system our staff actually enjoys using.",
    name: "Rajesh Kumar",
    role: "IT Director, CarePoint Multi-Specialty",
    color: "from-violet-500 to-indigo-500",
  },
  {
    quote:
      "From our marketing website to a fully custom patient portal — one team, one vision, flawless execution.",
    name: "Dr. Aisha Bello",
    role: "Founder, Vita Health Clinics",
    color: "from-teal-500 to-emerald-500",
  },
];

export function TestimonialsSection() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title={
            <>
              Trusted by{" "}
              <span className="text-gradient">healthcare leaders</span>
            </>
          }
          description="We measure success by the outcomes our clients see — and the smiles on their patients' faces."
        />

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative bg-white rounded-2xl p-7 border border-ink-200/60 shadow-soft hover:shadow-elevated transition-all"
            >
              <Quote className="w-8 h-8 text-brand-200" />
              <p className="mt-4 text-ink-700 leading-relaxed text-[15px]">
                "{t.quote}"
              </p>
              <div className="mt-5 flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star
                    key={j}
                    className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <div className="mt-5 flex items-center gap-3">
                <div
                  className={`w-11 h-11 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-bold text-sm`}
                >
                  {t.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <div className="text-sm font-semibold text-brand-950">
                    {t.name}
                  </div>
                  <div className="text-xs text-ink-500">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
