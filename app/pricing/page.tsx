import type { Metadata } from "next";
import { PageHeader } from "@/components/effects/PageHeader";
import { SectionHeading } from "@/components/effects/SectionHeading";
import { Reveal } from "@/components/effects/Reveal";
import { CTASection } from "@/components/sections/CTASection";
import { Check, Sparkles, X, ArrowRight, Building2 } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent pricing for both project-based work and PiHMS subscriptions. Plans for every size of healthcare provider.",
};

const PROJECT_PLANS = [
  {
    name: "Starter",
    desc: "For small clinics & individual practices",
    price: "$2,500",
    suffix: "one-time",
    features: [
      "5-page responsive website",
      "Contact form & Google Maps",
      "Mobile-first design",
      "Basic SEO setup",
      "2 weeks delivery",
      "30 days support",
    ],
  },
  {
    name: "Growth",
    desc: "For multi-doctor clinics & diagnostic labs",
    price: "$6,500",
    suffix: "one-time",
    featured: true,
    features: [
      "Up to 15 pages",
      "Online appointment booking",
      "Doctor directory & profiles",
      "Blog/CMS integration",
      "Advanced SEO & analytics",
      "3 weeks delivery",
      "90 days support",
    ],
  },
  {
    name: "Enterprise",
    desc: "For hospitals & large healthcare networks",
    price: "Custom",
    suffix: "tailored quote",
    features: [
      "Unlimited pages",
      "Custom booking & patient flows",
      "Multi-language support",
      "Third-party integrations (HL7/FHIR)",
      "Dedicated project manager",
      "SLA & ongoing support",
    ],
  },
];

const HMS_PLANS = [
  {
    name: "HMS Starter",
    desc: "Small clinics (up to 10 doctors)",
    price: "$99",
    suffix: "/month",
    features: [
      "OPD module",
      "Appointments & scheduling",
      "Basic billing",
      "Patient records (EHR)",
      "Up to 5 staff accounts",
      "Email support",
    ],
  },
  {
    name: "HMS Professional",
    desc: "Hospitals up to 100 beds",
    price: "$299",
    suffix: "/month",
    featured: true,
    features: [
      "Everything in Starter",
      "IPD & discharge summary",
      "Pharmacy & lab modules",
      "Insurance & TPA billing",
      "SMS/Email notifications",
      "Unlimited staff accounts",
      "Priority support (24h)",
    ],
  },
  {
    name: "HMS Enterprise",
    desc: "Multi-branch hospital groups",
    price: "Custom",
    suffix: "per branch",
    features: [
      "Everything in Professional",
      "Multi-branch & central admin",
      "Custom reports & analytics",
      "API & third-party integrations",
      "Dedicated success manager",
      "On-prem deployment option",
      "SLA: 99.9% uptime",
    ],
  },
];

function PlanCard({ plan }: { plan: (typeof PROJECT_PLANS)[number] }) {
  return (
    <div
      className={`relative h-full rounded-2xl p-7 transition-all ${
        plan.featured
          ? "bg-gradient-brand text-white shadow-elevated scale-[1.02]"
          : "bg-white border border-ink-200/60 hover:border-brand-200 hover:shadow-soft"
      }`}
    >
      {plan.featured && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-white text-brand-900 text-xs font-bold flex items-center gap-1 shadow-soft">
          <Sparkles className="w-3 h-3 text-teal-500" />
          Most popular
        </div>
      )}

      <h3
        className={`font-display text-xl font-bold ${
          plan.featured ? "text-white" : "text-brand-950"
        }`}
      >
        {plan.name}
      </h3>
      <p
        className={`mt-1 text-sm ${
          plan.featured ? "text-white/80" : "text-ink-500"
        }`}
      >
        {plan.desc}
      </p>

      <div className="mt-6 flex items-baseline gap-1.5">
        <span
          className={`font-display text-4xl font-bold ${
            plan.featured ? "text-white" : "text-brand-950"
          }`}
        >
          {plan.price}
        </span>
        <span
          className={`text-sm ${
            plan.featured ? "text-white/70" : "text-ink-500"
          }`}
        >
          {plan.suffix}
        </span>
      </div>

      <ul className="mt-6 space-y-2.5">
        {plan.features.map((f) => (
          <li
            key={f}
            className={`flex items-start gap-2 text-sm ${
              plan.featured ? "text-white/90" : "text-ink-700"
            }`}
          >
            <Check
              className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                plan.featured ? "text-teal-200" : "text-teal-500"
              }`}
            />
            {f}
          </li>
        ))}
      </ul>

      <Link
        href="/contact"
        className={`mt-7 inline-flex w-full items-center justify-center gap-1.5 text-sm font-semibold px-5 py-3 rounded-xl transition-all ${
          plan.featured
            ? "bg-white text-brand-900 hover:scale-[1.02]"
            : "bg-brand-50 text-brand-900 hover:bg-brand-100"
        }`}
      >
        Get started
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}

export default function PricingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Pricing"
        title={
          <>
            Simple, transparent{" "}
            <span className="text-gradient">pricing</span>
          </>
        }
        description="One-time project builds for websites & apps. Predictable monthly subscriptions for our PiHMS platform. No hidden fees, ever."
      />

      {/* Project plans */}
      <section className="relative py-12 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-950">
              Custom projects
            </h2>
            <p className="mt-3 text-ink-500">
              Websites, mobile apps, custom software — one-time build.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {PROJECT_PLANS.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.1}>
                <PlanCard plan={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* HMS Subscription */}
      <section className="relative py-24 sm:py-32 bg-ink-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-50 border border-brand-100">
              <Building2 className="w-3.5 h-3.5 text-brand-700" />
              <span className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-700">
                PiHMS Subscriptions
              </span>
            </span>
            <h2 className="mt-5 font-display text-4xl sm:text-5xl font-bold text-brand-950 tracking-tight">
              The hospital OS, on a{" "}
              <span className="text-gradient">monthly plan</span>
            </h2>
            <p className="mt-4 text-ink-500 text-lg">
              All-in-one hospital management system. Cancel anytime, scale as you grow.
            </p>
          </div>

          <div className="mt-14 grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {HMS_PLANS.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.1}>
                <PlanCard plan={p} />
              </Reveal>
            ))}
          </div>

          <div className="mt-10 text-center text-sm text-ink-500">
            All plans include: free onboarding, 99.9% uptime, daily backups, SSL & HIPAA-ready infrastructure.
          </div>
        </div>
      </section>

      {/* Compare table */}
      <section className="relative py-24 sm:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Compare features"
            title="All plans at a glance"
            description="Everything you need to make the right call for your team."
          />

          <div className="mt-12 max-w-4xl mx-auto bg-white rounded-2xl border border-ink-200/60 overflow-hidden">
            <div className="grid grid-cols-4 text-sm">
              <div className="col-span-1 p-5 font-semibold text-brand-950 bg-ink-50">
                Feature
              </div>
              <div className="p-5 text-center font-semibold text-brand-950 bg-ink-50">
                Starter
              </div>
              <div className="p-5 text-center font-semibold text-white bg-gradient-brand">
                Professional
              </div>
              <div className="p-5 text-center font-semibold text-brand-950 bg-ink-50">
                Enterprise
              </div>

              {[
                ["OPD module", true, true, true],
                ["IPD & discharge", false, true, true],
                ["Pharmacy & lab", false, true, true],
                ["Multi-branch", false, false, true],
                ["Custom analytics", false, false, true],
                ["API integrations", false, "Limited", true],
                ["Support response", "48h", "24h", "4h SLA"],
              ].map(([feature, s, p, e], i) => (
                <div key={i} className="contents">
                  <div className="col-span-1 p-4 text-ink-700 font-medium border-t border-ink-100">
                    {feature as string}
                  </div>
                  {([s, p, e] as (boolean | string)[]).map((v, j) => (
                    <div
                      key={j}
                      className={`p-4 text-center border-t border-ink-100 ${
                        j === 1 ? "bg-brand-50/40" : ""
                      }`}
                    >
                      {typeof v === "boolean" ? (
                        v ? (
                          <Check className="w-5 h-5 text-teal-500 mx-auto" />
                        ) : (
                          <X className="w-5 h-5 text-ink-300 mx-auto" />
                        )
                      ) : (
                        <span className="text-xs font-semibold text-ink-700">
                          {v}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
