import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/effects/PageHeader";
import { SectionHeading } from "@/components/effects/SectionHeading";
import { Reveal } from "@/components/effects/Reveal";
import { CTASection } from "@/components/sections/CTASection";
import { HeroScene } from "@/components/3d/HeroSceneLazy";
import {
  Check,
  Stethoscope,
  CalendarCheck,
  FileText,
  Video,
  Pill,
  Activity,
  Building2,
  HeartPulse,
  ShieldCheck,
  Cloud,
  Sparkles,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "PiHMS — Hospital Management System",
  description:
    "PiHMS is the all-in-one subscription platform for modern hospitals. OPD, IPD, pharmacy, lab, billing, HR — beautifully integrated.",
};

const MODULES = [
  { icon: Stethoscope, name: "OPD", desc: "Out-patient consultation & queue management" },
  { icon: Building2, name: "IPD", desc: "In-patient wards, beds, discharge & transfers" },
  { icon: CalendarCheck, name: "Appointments", desc: "Smart slot booking & reminders" },
  { icon: FileText, name: "EHR", desc: "HL7/FHIR native digital records" },
  { icon: Pill, name: "Pharmacy", desc: "Inventory, dispensing & expiry tracking" },
  { icon: Activity, name: "Lab", desc: "Sample tracking, instruments, results" },
  { icon: Video, name: "Telemedicine", desc: "HIPAA-grade video consultations" },
  { icon: HeartPulse, name: "Billing", desc: "Insurance, TPA, multi-currency invoicing" },
];

const FEATURES = [
  "Multi-branch ready",
  "Mobile-first for staff",
  "AI-assisted clinical notes",
  "Patient self-service portal",
  "Insurance & TPA integrations",
  "WhatsApp & SMS notifications",
  "Custom reports & dashboards",
  "Open API for integrations",
];

export default function PiHMSPage() {
  return (
    <>
      <PageHeader
        eyebrow="PiHMS"
        title={
          <>
            The hospital OS,{" "}
            <span className="text-gradient">beautifully simple</span>
          </>
        }
        description="One subscription. Every department. From OPD to IPD to pharmacy to lab — all the software your hospital needs, integrated by design."
      />

      {/* Visual hero */}
      <section className="relative py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative max-w-5xl mx-auto rounded-3xl bg-gradient-soft border border-brand-100 overflow-hidden h-[420px]">
            <div className="absolute inset-0 bg-grid opacity-50" />
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-brand-200/40 rounded-full blur-3xl" />
            <div className="absolute inset-0">
              <HeroScene />
            </div>
            <div className="absolute bottom-6 left-6 right-6 sm:bottom-10 sm:left-10 sm:right-10">
              <div className="glass rounded-2xl p-4 sm:p-5 max-w-md">
                <div className="text-xs uppercase tracking-wider text-ink-500 font-semibold">
                  Live preview
                </div>
                <div className="mt-1 font-display text-lg font-bold text-brand-950">
                  PiHMS v2.0 — now in beta
                </div>
                <p className="mt-1 text-sm text-ink-500">
                  Be the first hospital in your region to deploy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modules */}
      <section className="relative py-24 sm:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Modules"
            title={
              <>
                Everything your hospital{" "}
                <span className="text-gradient">needs in one place</span>
              </>
            }
            description="Activate only what you need today. Add more modules as you grow. Always integrated, always simple."
          />

          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {MODULES.map((m, i) => {
              const Icon = m.icon;
              return (
                <Reveal key={m.name} delay={i * 0.04}>
                  <div className="group h-full bg-white rounded-2xl p-6 border border-ink-200/60 hover:border-brand-200 hover:shadow-soft transition-all">
                    <div className="w-11 h-11 rounded-xl bg-gradient-brand flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="mt-4 font-display text-base font-bold text-brand-950">
                      {m.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-ink-500 leading-relaxed">
                      {m.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features grid */}
      <section className="relative py-24 sm:py-32 bg-ink-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <Reveal>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-50 border border-brand-100">
                <Sparkles className="w-3.5 h-3.5 text-teal-500" />
                <span className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-700">
                  Why PiHMS
                </span>
              </span>
              <h2 className="mt-5 font-display text-4xl sm:text-5xl font-bold tracking-tight text-brand-950">
                Built for hospitals, by people who{" "}
                <span className="text-gradient">actually used one</span>
              </h2>
              <p className="mt-5 text-ink-500 leading-relaxed">
                Our team includes ex-clinicians and hospital admins. Every
                PiHMS feature solves a real pain we lived through. No bloat, no
                feature graveyards.
              </p>
              <Link
                href="/pricing"
                className="mt-7 group inline-flex items-center gap-2 bg-gradient-brand text-white text-sm font-semibold px-6 py-3.5 rounded-xl shadow-soft hover:shadow-elevated hover:scale-[1.02] transition-all"
              >
                See PiHMS pricing
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="grid grid-cols-2 gap-3">
                {FEATURES.map((f) => (
                  <div
                    key={f}
                    className="flex items-center gap-2.5 bg-white rounded-xl p-4 border border-ink-200/60"
                  >
                    <Check className="w-4 h-4 text-teal-500 flex-shrink-0" />
                    <span className="text-sm font-medium text-ink-700">
                      {f}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="relative py-24 sm:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-3 gap-5 max-w-4xl mx-auto">
            {[
              { icon: ShieldCheck, title: "HIPAA-ready", desc: "BAAs, encryption, audit logs" },
              { icon: Cloud, title: "Cloud or on-prem", desc: "Deploy where you need" },
              { icon: Sparkles, title: "Continuous updates", desc: "New features every month" },
            ].map((b, i) => {
              const Icon = b.icon;
              return (
                <Reveal key={b.title} delay={i * 0.08}>
                  <div className="text-center p-7 bg-white rounded-2xl border border-ink-200/60">
                    <div className="w-12 h-12 rounded-xl bg-gradient-brand mx-auto flex items-center justify-center">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="mt-4 font-display text-base font-bold text-brand-950">
                      {b.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-ink-500">{b.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
