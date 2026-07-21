import type { Metadata } from "next";
import { PageHeader } from "@/components/effects/PageHeader";
import { Reveal } from "@/components/effects/Reveal";
import { ContactForm } from "@/components/forms/ContactForm";
import { Mail, Phone, MapPin, Clock, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Pi Brains — book a free demo, request a quote, or just say hi. We respond within 24 hours.",
};

const CONTACT_INFO = [
  {
    icon: Mail,
    title: "Email",
    value: "hello@pibrains.com",
    href: "mailto:hello@pibrains.com",
    desc: "We reply within 24 hours",
  },
  {
    icon: Phone,
    title: "Phone",
    value: "+1 (234) 567-890",
    href: "tel:+1234567890",
    desc: "Mon–Fri, 9am – 6pm PT",
  },
  {
    icon: MapPin,
    title: "Office",
    value: "San Francisco, CA",
    href: "#",
    desc: "By appointment only",
  },
  {
    icon: Clock,
    title: "Support",
    value: "24/7 for PiHMS clients",
    href: "#",
    desc: "Critical incidents: <1h response",
  },
];

const FAQ = [
  {
    q: "How quickly can you start?",
    a: "Most projects kick off within 1–2 weeks of contract signing. For urgent PiHMS deployments, we can often start same-week.",
  },
  {
    q: "Do you work with small clinics?",
    a: "Absolutely. Our Starter plans are designed for individual practices and small clinics. Healthcare is healthcare, no matter the size.",
  },
  {
    q: "Is PiHMS a subscription or a one-time purchase?",
    a: "Subscription — you pay monthly, get continuous updates, hosting, and support. No huge upfront costs, no surprise fees.",
  },
  {
    q: "How do you handle PHI and compliance?",
    a: "We're HIPAA-native from day one. We sign BAAs, encrypt data at rest and in transit, and can deploy to your own VPC if needed.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get in touch"
        title={
          <>
            Let's build something{" "}
            <span className="text-gradient">meaningful</span> together
          </>
        }
        description="Tell us about your project, ask a question, or just say hi. Either way, you'll hear back from a real human within 24 hours."
      />

      {/* Contact grid */}
      <section className="relative py-12 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* Info column */}
            <div className="lg:col-span-2 space-y-4">
              {CONTACT_INFO.map((c, i) => {
                const Icon = c.icon;
                return (
                  <Reveal key={c.title} delay={i * 0.06}>
                    <a
                      href={c.href}
                      className="group block bg-white rounded-2xl p-5 border border-ink-200/60 hover:border-brand-200 hover:shadow-soft transition-all"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-11 h-11 rounded-xl bg-gradient-brand flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <div className="text-xs uppercase tracking-wider text-ink-500 font-semibold">
                            {c.title}
                          </div>
                          <div className="mt-0.5 font-semibold text-brand-950">
                            {c.value}
                          </div>
                          <div className="text-xs text-ink-500 mt-0.5">
                            {c.desc}
                          </div>
                        </div>
                      </div>
                    </a>
                  </Reveal>
                );
              })}

              <Reveal delay={0.3}>
                <div className="rounded-2xl p-6 bg-gradient-brand text-white relative overflow-hidden">
                  <div className="absolute inset-0 bg-grid opacity-10" />
                  <div className="relative">
                    <MessageCircle className="w-7 h-7" />
                    <h3 className="mt-3 font-display text-lg font-bold">
                      Prefer to chat?
                    </h3>
                    <p className="mt-1 text-sm text-white/85">
                      Live chat is available Mon–Fri, 9am – 6pm PT.
                    </p>
                    <button className="mt-4 inline-flex items-center gap-2 bg-white text-brand-900 text-sm font-semibold px-4 py-2 rounded-lg">
                      Start a chat →
                    </button>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Form column */}
            <div className="lg:col-span-3">
              <Reveal>
                <ContactForm />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative py-24 sm:py-32 bg-ink-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-950">
              Frequently asked
            </h2>
            <p className="mt-3 text-ink-500">
              Quick answers to questions we hear most often.
            </p>
          </div>

          <div className="mt-12 max-w-3xl mx-auto space-y-3">
            {FAQ.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.05}>
                <details className="group bg-white rounded-2xl border border-ink-200/60 hover:border-brand-200 transition-all">
                  <summary className="cursor-pointer list-none flex items-center justify-between p-5 font-semibold text-brand-950">
                    {f.q}
                    <span className="w-7 h-7 rounded-full bg-brand-50 flex items-center justify-center group-open:rotate-45 transition-transform text-brand-700">
                      +
                    </span>
                  </summary>
                  <div className="px-5 pb-5 text-ink-500 leading-relaxed">
                    {f.a}
                  </div>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
