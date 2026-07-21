import type { Metadata } from "next";
import { PageHeader } from "@/components/effects/PageHeader";
import { SectionHeading } from "@/components/effects/SectionHeading";
import { Reveal } from "@/components/effects/Reveal";
import { CTASection } from "@/components/sections/CTASection";
import {
  Globe,
  Code2,
  Smartphone,
  Palette,
  Cloud,
  ShieldCheck,
  ArrowRight,
  Check,
} from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web development, custom software, mobile apps, design, cloud and security — modern services for modern healthcare.",
};

const SERVICES = [
  {
    icon: Globe,
    title: "Web Development",
    color: "from-blue-500 to-cyan-500",
    desc: "Pixel-perfect, lightning-fast websites built with Next.js, React and modern tooling. SEO-optimized, accessibility-first, conversion-focused.",
    features: [
      "Marketing & corporate sites",
      "E-commerce platforms",
      "Web portals & dashboards",
      "Performance & SEO audits",
    ],
  },
  {
    icon: Code2,
    title: "Custom Software",
    color: "from-violet-500 to-indigo-500",
    desc: "Bespoke internal tools, ERPs, CRMs and SaaS products — designed around the way your team actually works, not the other way around.",
    features: [
      "Internal admin tools",
      "Workflow automation",
      "API & system integrations",
      "Legacy modernization",
    ],
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    color: "from-pink-500 to-rose-500",
    desc: "iOS and Android apps with React Native or native Swift/Kotlin. Single codebase, native feel, app store ready.",
    features: [
      "iOS & Android apps",
      "React Native & Flutter",
      "Offline-first design",
      "App store launch support",
    ],
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    color: "from-amber-500 to-orange-500",
    desc: "Research, wireframes, prototypes and design systems that turn complex healthcare workflows into delightful, intuitive experiences.",
    features: [
      "User research & testing",
      "Wireframes & prototypes",
      "Design systems",
      "Brand & identity",
    ],
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    color: "from-emerald-500 to-teal-500",
    desc: "AWS, GCP or Azure — we set up production-grade infrastructure with auto-scaling, monitoring, and 99.9% uptime SLAs.",
    features: [
      "AWS / GCP / Azure",
      "Kubernetes & serverless",
      "CI/CD pipelines",
      "Observability & alerting",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Security & Compliance",
    color: "from-brand-500 to-brand-700",
    desc: "HIPAA, GDPR, HL7, FHIR — we bake compliance into the architecture from day one, not as a bolt-on at the end.",
    features: [
      "HIPAA & GDPR audits",
      "HL7 / FHIR integration",
      "Penetration testing",
      "SOC 2 readiness",
    ],
  },
];

const PROCESS = [
  {
    step: "01",
    title: "Discovery",
    desc: "We dig in. Stakeholder interviews, technical audit, competitive analysis.",
  },
  {
    step: "02",
    title: "Strategy",
    desc: "Roadmap, architecture, success metrics — aligned before a single pixel.",
  },
  {
    step: "03",
    title: "Design & Build",
    desc: "Sprints of 2 weeks. Weekly demos. Continuous feedback.",
  },
  {
    step: "04",
    title: "Launch & Support",
    desc: "Smooth go-live. Monitoring. Continuous improvement.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title={
          <>
            End-to-end services,{" "}
            <span className="text-gradient">zero hand-offs</span>
          </>
        }
        description="Strategy, design, engineering, and post-launch care — from one team that understands healthcare deeply."
      />

      {/* Detailed service grid */}
      <section className="relative py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6">
            {SERVICES.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal key={s.title} delay={i * 0.05}>
                  <div className="group relative h-full bg-white rounded-2xl p-8 border border-ink-200/60 hover:border-brand-200 hover:shadow-elevated transition-all">
                    <div
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center shadow-soft group-hover:scale-110 transition-transform`}
                    >
                      <Icon className="w-7 h-7 text-white" strokeWidth={2.2} />
                    </div>
                    <h3 className="mt-6 font-display text-2xl font-bold text-brand-950">
                      {s.title}
                    </h3>
                    <p className="mt-3 text-ink-500 leading-relaxed">
                      {s.desc}
                    </p>
                    <ul className="mt-5 space-y-2.5">
                      {s.features.map((f) => (
                        <li
                          key={f}
                          className="flex items-start gap-2 text-sm text-ink-700"
                        >
                          <Check className="w-4 h-4 text-teal-500 mt-0.5 flex-shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/contact"
                      className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 group-hover:text-brand-900"
                    >
                      Discuss a project
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="relative py-24 sm:py-32 bg-ink-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How we work"
            title={
              <>
                A proven process,{" "}
                <span className="text-gradient">built for transparency</span>
              </>
            }
            description="No surprises. No scope creep. Just a clear, well-tested process refined across 120+ projects."
          />

          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS.map((p, i) => (
              <Reveal key={p.step} delay={i * 0.1}>
                <div className="relative h-full bg-white rounded-2xl p-7 border border-ink-200/60 hover:shadow-soft transition-all">
                  <div className="font-display text-5xl font-bold text-gradient">
                    {p.step}
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-brand-950">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink-500 leading-relaxed">
                    {p.desc}
                  </p>
                  {i < PROCESS.length - 1 && (
                    <ArrowRight className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-300" />
                  )}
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
