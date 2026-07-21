import type { Metadata } from "next";
import { PageHeader } from "@/components/effects/PageHeader";
import { SectionHeading } from "@/components/effects/SectionHeading";
import { Reveal } from "@/components/effects/Reveal";
import { CTASection } from "@/components/sections/CTASection";
import {
  Stethoscope,
  CalendarCheck,
  FileText,
  Video,
  Pill,
  Activity,
  Globe,
  HeartPulse,
  Brain,
  FlaskConical,
  Building2,
  Microscope,
  ArrowRight,
  Check,
} from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Healthcare Solutions",
  description:
    "Hospital websites, patient portals, telemedicine, EHR, PiHMS and more — purpose-built for healthcare providers.",
};

const SOLUTIONS = [
  {
    icon: Globe,
    title: "Hospital Websites",
    desc: "Beautiful, fast, accessible hospital marketing sites with doctor profiles, departments, and online appointments built in.",
    bullets: ["Doctor directories", "Department pages", "Online appointments", "Multilingual support"],
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: CalendarCheck,
    title: "Appointment Booking",
    desc: "Self-service patient booking with smart slot allocation, automated SMS/email reminders, and calendar sync.",
    bullets: ["Real-time availability", "SMS & email reminders", "No-show reduction", "Doctor calendar sync"],
    color: "from-teal-500 to-emerald-500",
  },
  {
    icon: FileText,
    title: "Electronic Health Records",
    desc: "Modern, HL7/FHIR-native EHR that clinicians actually want to use — with voice input and offline mode.",
    bullets: ["HL7 & FHIR native", "Voice-to-text notes", "Offline-first", "Audit trail"],
    color: "from-violet-500 to-indigo-500",
  },
  {
    icon: Video,
    title: "Telemedicine",
    desc: "HIPAA-grade video consultations with screen sharing, digital prescriptions, and post-visit summaries.",
    bullets: ["HD video & audio", "Digital Rx", "Recording & transcripts", "In-app payments"],
    color: "from-pink-500 to-rose-500",
  },
  {
    icon: HeartPulse,
    title: "Patient Portal",
    desc: "Self-service portal where patients view records, pay bills, message doctors, and book follow-ups.",
    bullets: ["Lab results & history", "Bill payment", "Secure messaging", "Family accounts"],
    color: "from-amber-500 to-orange-500",
  },
  {
    icon: Pill,
    title: "Pharmacy & Inventory",
    desc: "Real-time stock, expiry tracking, automatic reordering, and supplier integrations.",
    bullets: ["Barcode scanning", "Expiry alerts", "Auto reordering", "Supplier API"],
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: Activity,
    title: "Lab Information System",
    desc: "Sample tracking, instrument integration, automated reporting, and result delivery to patients.",
    bullets: ["Sample tracking", "Instrument integration", "Auto validation", "Patient SMS"],
    color: "from-brand-500 to-brand-700",
  },
  {
    icon: Building2,
    title: "Hospital Management (PiHMS)",
    desc: "Our flagship — a complete subscription platform for hospitals: OPD, IPD, billing, HR, accounts, and more.",
    bullets: ["All departments", "Multi-branch", "Subscription pricing", "On-prem or cloud"],
    color: "from-brand-600 to-teal-500",
  },
];

const COMPLIANCE = [
  { name: "HIPAA", desc: "US healthcare data privacy" },
  { name: "GDPR", desc: "EU data protection" },
  { name: "HL7", desc: "Clinical data exchange" },
  { name: "FHIR", desc: "Modern API standard" },
  { name: "SOC 2", desc: "Enterprise security audit" },
  { name: "ISO 27001", desc: "InfoSec management" },
];

export default function HealthcareSolutionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Healthcare Solutions"
        title={
          <>
            The full digital stack for{" "}
            <span className="text-gradient">modern healthcare</span>
          </>
        }
        description="From your hospital's first website to a fully integrated HMS — we cover every product a healthcare provider needs to deliver world-class patient care."
      />

      {/* Solutions grid */}
      <section className="relative py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SOLUTIONS.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal key={s.title} delay={i * 0.04}>
                  <div className="group h-full bg-white rounded-2xl p-7 border border-ink-200/60 hover:border-brand-200 hover:shadow-elevated transition-all">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center shadow-soft group-hover:scale-110 transition-transform`}
                    >
                      <Icon className="w-6 h-6 text-white" strokeWidth={2.2} />
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold text-brand-950">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm text-ink-500 leading-relaxed">
                      {s.desc}
                    </p>
                    <ul className="mt-4 space-y-1.5">
                      {s.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-center gap-1.5 text-xs text-ink-700"
                        >
                          <Check className="w-3.5 h-3.5 text-teal-500 flex-shrink-0" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* PiHMS highlight */}
      <section className="relative py-24 sm:py-32 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-brand-950 overflow-hidden p-10 sm:p-14 lg:p-20">
            <div className="absolute inset-0 bg-grid opacity-10" />
            <div className="absolute -top-32 -right-32 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-brand-500/20 rounded-full blur-3xl" />

            <div className="relative grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15">
                  <Brain className="w-3.5 h-3.5 text-teal-400" />
                  <span className="text-xs font-semibold uppercase tracking-[0.15em] text-white">
                    Flagship product
                  </span>
                </span>
                <h2 className="mt-5 font-display text-4xl sm:text-5xl font-bold text-white tracking-tight">
                  PiHMS — one platform, every department
                </h2>
                <p className="mt-5 text-lg text-white/75 leading-relaxed">
                  A complete subscription-based hospital management system. From
                  OPD and IPD to pharmacy, billing, and HR — everything your
                  hospital needs, beautifully integrated.
                </p>

                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <Link
                    href="/pricing"
                    className="group inline-flex items-center justify-center gap-2 bg-white text-brand-900 text-sm font-bold px-6 py-3.5 rounded-xl hover:scale-[1.02] transition-transform"
                  >
                    See PiHMS pricing
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 text-white text-sm font-semibold px-6 py-3.5 rounded-xl border border-white/20 hover:bg-white/10 transition-colors"
                  >
                    Book a live demo
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Departments", value: "12+" },
                  { label: "Modules", value: "40+" },
                  { label: "Avg. setup", value: "2 wks" },
                  { label: "Uptime SLA", value: "99.9%" },
                ].map((m) => (
                  <div
                    key={m.label}
                    className="glass-dark rounded-2xl p-6"
                  >
                    <div className="font-display text-3xl font-bold text-white">
                      {m.value}
                    </div>
                    <div className="mt-1 text-xs text-white/70 uppercase tracking-wider">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compliance */}
      <section className="relative py-24 sm:py-32 bg-ink-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Compliance-ready"
            title={
              <>
                Built on the standards{" "}
                <span className="text-gradient">regulators trust</span>
              </>
            }
            description="Healthcare data is sensitive. We design for compliance from the first commit — not as an afterthought."
          />

          <div className="mt-14 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {COMPLIANCE.map((c, i) => (
              <Reveal key={c.name} delay={i * 0.05}>
                <div className="text-center p-6 bg-white rounded-2xl border border-ink-200/60 hover:shadow-soft transition-all">
                  <div className="font-display text-2xl font-bold text-gradient">
                    {c.name}
                  </div>
                  <p className="mt-2 text-xs text-ink-500 leading-relaxed">
                    {c.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
